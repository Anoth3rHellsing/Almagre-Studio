/* =====================================================================
   ALTA VOZ · LA MÚSICA Y EL SONIDO DEL ACTO III (Rejilla, 14:15–24:19) · agente C3
   Va detrás de 65_musica.js (C) y usa su infraestructura tal cual: los buses (busAV), las capas (capaAV y CAPA_AV: así se iguala una pieza sin tocar sus
   notas), el agache (MUS_AV.duck), los lugares (SON_AV.lugares), los silencios (SON_AV.mudos), sus instrumentos nuevos (pianoAV, coroGospelAV, hammondAV,
   guitarraAV, la batería grande, bajoAV, metalesAV, cuerdaAV/rasgueoAV…) y el analizador de partituras del juego (temaTxtAV, cancionAV). Se engancha por
   GANCHOS_AV (65_musica.js): eventos (eventos3AV), arranque (arranque3AV: sus lechos nuevos) y lechos (lechos3AV: lo que cambia con el tiempo).
   Remasters: la melodía no se toca (los datos se copian de su fuente, citada al lado); el arreglo crece por secciones y capas; la utilería es la percusión.
   · LAS DIEZ: el tema del bar («Panorama»: musTemaBarMQ) con Tequila narrando · EL ARMERO: el vals del Conde (temaCondeCB) con percusión de sifón (chss-chss
     en el dos y el tres, ¡PSSST! de platillo) · el equipo (cada uno su firma) y la marcha de A.L.M.A., bajita · LA DESPEDIDA: el tema de Rosa al piano de
     balada, muy íntimo · Fermín y Lina · el siete que llega a las diez · el reloj que no anda.
   · EL SIETE: el tema de Lina (temaLinaMN) lento, con lluvia en los cristales y el motor; SILENCIO en el segundo «...Sí.»; la contestación sobre las luces.
   · SINERGIA: EL THRILLER. El tema de Ramiro a medio tiempo, oscuro: guitarra surf, bajo sintético, batería seca; la percusión es el sifón (cada ¡PSSST! y
     cada ¡CHOF! en la rejilla); dos cámaras lentas; la B del juego; el atrio; VACÍO; los rodean.
   · PLANTILLA: EL TEMA DE BLAS (nuevo): fa · la · sol · ¿do?, cuatro veces con cuatro armonías (sola · cruel · miedo · cálida), los recuerdos de los becarios
     (el coro con la boca cerrada), tres mil aviones, el avión rosa (LINA_T en caja de música) y «No. No es una pregunta.»: EL FA. Los ¡CREC! (una escala que
     sube) · LA LLUVIA QUE ENTRA: la música se para · la pelea de los becarios, en mayor y épica, con el coro góspel.
   · PROTOCOLO 7: la sirena roja · las persianas de acero · LA BOSSA DE BOTONES A DOBLE TIEMPO (JEFE_TEMAS.botones del juego), un ding por planta ·
     silencio en «Con ellos. Por favor.» · el ascensor, con su hilo musical a tempo normal.
   · PLANTA 100: el órgano de la Junta y la cinta de la voz (la bocina de siempre y, cerca, la cinta que tiembla) · Clavija por el teléfono de la barra.
   · LA CÚPULA: LA PELEA GORDA COMPLETA (48 compases a ♩ ≈ 169, que empiezan cuando la Copia 3 levanta la vista) · «MIL GRADOS» (la música de jefe del
     Octavo, remasterizada, en sus tres fases) cuando prende la tinta · UN SEGUNDO DE SILENCIO TOTAL · la explosión · la voz que muere (la cinta cada vez más
     lenta y más grave) · el depósito, la caída (surf) y el Gran Sifón con su vals, en mayor.
   · REJILLA, SOLA: el hilo musical que se apaga para siempre con la Torre · la ciudad que se apaga manzana a manzana (cada manzana se lleva una voz del
     acorde) · deja de llover · casi silencio, y UN ACORDE NUEVO, LIMPIO (mi mayor con novena y oncena aumentada), cuando salen las estrellas · la última
     bocina, con la batería, y el silencio.
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS, picos, bandas) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
/* ===================================================================== LOS INSTANTES DEL ACTO III (para las escenas) =====================================================================
   SON_AV.AVDIE … SON_AV.AVSOL (segundos de película), como las de C: LOS NOMBRES NO CAMBIAN; si se mueve un tiempo, se mueve aquí. Las escenas los leen AL
   DIBUJAR (este módulo va después de las escenas), con guarda y respaldo:  const S = (typeof SON_AV !== 'undefined' && SON_AV.AVSIN) || {};
   [de, a] = un tramo · [t…] = instantes · { a0, q, compas } = la rejilla de una pieza (a0, su compás 0; q, la negra; compas, lo que dura un compás).
   AVDIE · bar { a0, q, compas, fin } (el tema del bar) · narra [de, a] (Tequila) · reloj [3] (el reloj del bar intenta el tic y no da el tac) · vals { bpm, a0, q,
     compas, compases, fin } (el vals del Conde: el armero) · sifones [6] (cada sifón que deja en la barra, en el uno de cada compás) · psst [3] (¡PSSST!, el
     platillo del vals; el tercero, el acorde final) · agita [2] (Ramiro agita el suyo: chss · chss) · sellos [6] (Beige reparte por orden alfabético) ·
     equipo [[t, quién]…] (ramiro · copia · piloto · lina · duplex · botones: cada uno suena con su firma) · marcha { a0, q, compas, fin } (A.L.M.A., bajito) ·
     copa (el Conde mira a la playa: el Gran Sifón) · moneda (Tarifa paga) · rosa [de, a] (su tema, al piano) · cuello (le endereza el cuello) · rosaFinal
     (el acorde) · fermin (sus dos notas) · vaso (el vaso de papel) · lina (su motivo) · siete { llega [de, a], bocina, freno, puerta } · mira · fin.
   AVSIE · motor [de, a] · lina { vel, a0, q, compas, fin } · silencio [de, a] (el segundo «...Sí.»: nada) · lina2 { vel, a0, forma, fin } (la contestación) ·
     limpia [t…] (el limpiaparabrisas) · baches [t…] (el siete bota: tiembla la cámara) · luces [t…] (las luces de Rejilla que pasan por los cristales) ·
     pedal [de, a] (el frío de Rejilla, que se acerca).
   AVSIN · pulso { bpm, q, compas, a0 (= sifon: el compás 0), intro, atrio (= el compás 24) } · escaner [de, a] · expulsa [6] (el arco: EXPULSADO, EXPULSADA) ·
     imprime [t…] (cada Ramiro gris que imprime el arco) · disparos [t…] (los ¡PSSST! de Ramiro: EL INSTANTE EN QUE SALE EL CHORRO) · disparosCopia [t…]
     (los de la Copia) · disparosTodos [[t, quién]…] · chofs [t…] (uno por disparo, en el mismo orden que disparosTodos: el gris que se deshace) · agita [t…],
     agitaCopia [t…] (recargan: chss-chss) · patadas [[t, quién]…] · rasgaDos [t…] (la patada que rasga a un gris en dos) · giros [t…] (vueltas sobre el
     charco) · lentas [[de, a]…] (CÁMARA LENTA: la música se queda en un latido; los disparos de dentro suenan estirados) · nivel [[t, valor]…] (la ventanita
     de Ramiro: 1 · ½ · ¼ · 0, en esos instantes) · nivelCopia [[t, valor]…] · pfff [2] (Ramiro, la Copia: VACÍO) · vacio · rodean [de, a] · grises [t…] (los
     pasos de los que los rodean: doce, veinte, más) · golpeFinal (después de «...Son demasiados.»).
   AVPLA · voz [t…] (el órgano bajo de la voz) · blas { q, preguntas [[t, armonía]…] (EL TEMA DE BLAS: cuatro veces fa · la · sol · ¿do?; armonía: sola · cruel ·
     miedo · calida), dos (cuándo cae el ¿do? de cada pregunta), respuestas [[t, acorde]…] (la voz contesta con el órgano), ecos [[t, acorde, voz]…] (los
     recuerdos de los becarios: el coro con la boca cerrada y el ¿do? de la pregunta al final de cada uno), afirma (EL FA: medio segundo después de «No. No es una pregunta.», resuelve) } · aviones { uno, cien, tresmil, fin } ·
     rosa [de, a] (el avión rosa: LINA_T en caja de música) · ventana · crecs [t…] (las esquinas que saltan: cada una, una nota que sube) · lluvia (LA MÚSICA
     SE PARA: entra la lluvia) · chofs [t…] (los grises que se deshacen) · bajan [de, a] · pelea { bpm, q, compas, a0, fin } · golpes [t…], golpesK (los ocho
     tipos de C, nunca dos iguales seguidos), golpesCopia (+ 0,07), rasgas, rasgasTipo · golpesBec [[t, 'caja'|'paraguas'|'carpeta']…] (los becarios) ·
     chofs2 [t…] (los grises que deshacen los aviones mojados) · paradas [3] · final.
   AVPR7 · sirena { a, b, periodo } (la luz roja late con la sirena: fase 0 en a) · persianas [t…] (cada persiana de acero que cae) · bossa { bpm, q, compas, a0, fin }
     (la bossa de Botones a doble tiempo) · dings [5] (treinta · cuarenta · cincuenta · baja · ¡Ding!) · pantalla [[t, 'planta']…] (la pantallita de Botones) ·
     abren [t…] (las persianas que suben) · pasos [de, a] (los becarios, en fila) · poraqui · silencio [de, a] («Con ellos. Por favor.») · esquina (se le
     levanta: el plástico) · crepita [t…] (el farol) · ascensor (DING) · puertas [de, a] · muzak { a0, fin } (el hilo del ascensor) · sube [de, a].
   AVCIE · llega · puertas [de, a] · telefono [2] (el de la barra) · descuelga · espejo [de, a] (el espejo de botellas se abre: maquinaVozAV o.espejo de 0 a 1) ·
     botellas [t…] · maquina (aparece: el acorde) · bobinas [de, a] (giran) · clics [t…] (el cabezal, antes de cada frase de la voz) · organo [t…] (cada acorde
     del órgano de la Junta) · porque [de, a] (el órgano se calla) · nadacambie · spy (el acorde de Ramiro, en «Todo cambia.») · noconsta (el órgano entero) ·
     copia3 (= el compás −10 de LA PELEA GORDA: empieza aquí) · cuec3.
   AVCUP · gorda { bpm, q, compas, a0 (= pelea: el compás 0), inicio (el −10, en la planta 100), fin (= llama) } · secciones { intro1, intro2, A, A2, B, B2, caida,
     respiro, subida } (compases [de, a]) · golpes [t…] (Ramiro: el impacto, en negras), golpesK · golpes3 [t…] (LA COPIA 3: CAE UNA CORCHEA ANTES, el mismo
     tipo, mejor) · golpes3K · aciertos [bool por golpe] (cuando Ramiro da: ella se rasga) · rasgas [t…], rasgasTipo · cristal [t…] (Ramiro contra el cristal) ·
     levanta [t…] · pisa (94 %) · pct [[t, %]…] (la consola: un pitido por cada punto) · farol [de, a] (rueda) · abre · llama { a, azul, amarilla, blanca,
     barriles } · mil { bpm, a0, fases [[t, fase]…] (la 3 entra en la puerta, con la Copia), fin } («MIL GRADOS») · moja { sale, vuelve } · salta, salta3 · arde [de, a] (la Copia 3 arde sin un ruido:
     la música se queda sin batería) · cuec3 · puerta · calor [de, a] · tira · plaf (al depósito) · consola (99 %) · cierra (el farol) · silencio [de, a] (UN
     SEGUNDO SIN NADA: ni música, ni lluvia, ni fuego) · explosion · cristales [t…] · chispas [de, a] · folios [de, a] · bobinas [de, a] (arden: la cinta cada
     vez más despacio) · cintaSuelta [t…] (el cabo de la cinta, que golpea) · deposito { cruje, revienta, ola [de, a] } · caen [de, a] · surf { bpm, a0, fin } ·
     sifon { recoge, vals { bpm, q, compas, a0, fin } }.
   AVSOL · hilo [de, a] (el hilo musical de la Torre, que se apaga) · plantas [t…] (cada planta que se apaga, de arriba abajo) · derrumbe [de, a] · ding ·
     apagaIni · manzanas [t…] (cada manzana que se apaga: se lleva una voz del acorde de la ciudad) · gente [de, a] · puertas [t…] · sietes [3] · bocinas [3] ·
     lluvia [de, a] (DEJA DE LLOVER: rejillaApagaAV o.lluvia de 1 a 0 en ese tramo) · gotas [t…] (las últimas) · acorde (el acorde nuevo) · estrellas [9] (cada
     estrella, una campanilla) · marquesina · chispas [t…] (la batería de la bocina) · apaga (la bocina muere) · silencio [de, a].
   ===================================================================== */
/* el patrón de LA SECUENCIA DE LOS SIFONES, compás a compás (24 compases, ocho corcheas cada uno): R Ramiro dispara · C la Copia · B los dos (ella, 0,07 s
   después) · K patada de Ramiro · k de la Copia · D la patada que rasga a un gris en dos · A Ramiro agita (recarga) · a la Copia · G un giro sobre el charco.
   Los compases 8–9 y 18 son de cámara lenta (SON_AV.AVSIN.lentas) */
const PATRON_SIN_AV = ['........', '....R...', '..C.K.R.', 'C..CR.B.', 'A.C.R.k.', 'R.G.R.C.', 'a.D.R.C.', 'R.C.R..C', '....R...', '..C...K.', 'B.R.C.K.', 'Aa..R.C.', 'R.C..RC.', 'K.R.C.R.',
  'R......C', 'A..R.C.R', 'RC.k.R.G', 'C.R.B.R.', '..R...C.', 'R.C.R.K.', 'Aa.R.C.R', 'C.R.C.R.', 'R.C.R.C.', 'R...C...'];
Object.assign(SON_AV, (() => { const r2 = r2AV, mas = (t0, L) => L.map(d => r2(t0 + d)), cada = (t0, n, p) => Array.from({ length: n }, (_, k) => r2(t0 + k * p));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), palabra = (t, w, fin = false) => { const d = linea(t); if (!d) return t; const i = d.txt.indexOf(w); return i < 0 ? t : r2(t + revLineaMT(d.txt, d.mood)[i + (fin ? w.length : 0)]); };
  const acel = (t0, t1, d0, k, dmin) => { const L = []; for (let t = t0, d = d0; t < t1 - .01; t += d, d = Math.max(dmin, d * k)) L.push(r2(t)); return L; };
  /* LAS DIEZ · el Bar Tequila, 21:50 */
  const D = AVDIE, qV = VALS_CB.q, cV = 3 * qV, v0 = r2(D.sifones), bt = t => r2(v0 + Math.ceil((t - v0) / qV - 1e-6) * qV), agB = bt(D.agita + .05), reB = bt(D.reparte + .1), qB = TEMASON_MQ.q;
  const AVDIE_ = { bar: { q: qB, compas: 4 * qB, a0: r2(D.A + .4), fin: r2(D.A + .4 + 12 * qB) }, narra: [r2(D.diez - .1), r2(D.diezE + .2)], reloj: mas(D.reloj, [.5, 1.7, 2.9]),
    vals: { bpm: 84, q: qV, compas: cV, a0: v0, compases: 8, fin: r2(v0 + 8 * cV) }, sifones: cada(v0, 6, cV), psst: [r2(v0 + 3 * cV + 2 * qV), r2(v0 + 7 * cV + 2 * qV), r2(v0 + 8 * cV)],
    agita: [agB, r2(agB + qV / 2)], sellos: cada(reB, 6, qV), equipo: [['ramiro', .1], ['copia', .65], ['piloto', 1.2], ['lina', 1.75], ['duplex', 2.3], ['botones', 2.85]].map(([q, d]) => [r2(D.equipo + d), q]),
    marcha: { bpm: 120, q: .5, compas: 2, a0: r2(D.equipo + 3.4), fin: r2(D.despedida - .3) }, copa: r2(D.luegoE + .1), moneda: r2(D.pagoE + .02),
    rosa: [r2(D.despedida + .25), r2(D.vaso - .1)], cuello: r2(D.despedida + .9), rosaFinal: r2(D.vuelvoE + .25), fermin: r2(D.vaso + .15), vaso: r2(D.vaso + .35), lina: r2(D.guardoE + .1),
    siete: { llega: [r2(D.siete - 2.2), r2(D.siete + 2.6)], bocina: r2(D.siete + .3), freno: r2(D.siete + 1.4), puerta: r2(D.siete + 2.3) }, mira: r2(D.mira + .4), fin: r2(D.END - 2.9) };
  /* EL SIETE · 22:00 */
  const S = AVSIE, qL = LINA_MN.q / .8, limpia = []; for (let t = S.A + .6; t < S.END - .2; t += 1.2) limpia.push(r2(t));
  const AVSIE_ = { motor: [S.A, S.END], lina: { vel: .8, q: r2(qL * 1000) / 1000, compas: r2(4 * qL * 100) / 100, a0: r2(S.A + 1.1), fin: r2(S.si2 - .3) }, silencio: [r2(S.si2 - .3), r2(S.si2E + .45)],
    lina2: { vel: .86, a0: r2(S.luces + .35), forma: [4, 5, 7], fin: S.END }, limpia, baches: mas(S.A, [3.4, 8.7, 13.9, 19.6, 24.4]), luces: cada(r2(S.luces + 1.2), 9, .9), pedal: [S.luces, S.END] };
  /* SINERGIA · 23:20: EL THRILLER (24 compases de sifon a atrio) */
  const N = AVSIN, sA = N.sifon, cpS = (N.atrio - sA) / 24, qS = cpS / 4, e8S = qS / 2, tS = (c, e) => r2(sA + c * cpS + e * e8S);
  const lentas = [[tS(8, 0), tS(10, 0)], [tS(18, 0), tS(19, 0)]], enLenta = t => lentas.some(([a, b]) => t >= a - .01 && t < b - .01);
  const dis = [], disC = [], todos = [], agR = [], agC = [], pat = [], dos = [], gir = [];
  PATRON_SIN_AV.forEach((s, c) => [...s].forEach((ch, e) => { const t = tS(c, e);
    if (ch === 'R' || ch === 'B') { dis.push(t); todos.push([t, 'ramiro']); } if (ch === 'C') { disC.push(t); todos.push([t, 'copia']); } if (ch === 'B') { disC.push(r2(t + .07)); todos.push([r2(t + .07), 'copia']); }
    if (ch === 'A') agR.push(t); if (ch === 'a') agC.push(r2(t + e8S * .5)); if (ch === 'K' || ch === 'D') pat.push([t, 'ramiro']); if (ch === 'k') pat.push([t, 'copia']); if (ch === 'D') dos.push(t); if (ch === 'G') gir.push(t); }));
  todos.sort((a, b) => a[0] - b[0]);
  const medio = r2(tS(7, 7) + e8S * .6), cuarto = r2(tS(17, 7) + e8S * .6), pfff = [r2(N.vacio + .15), r2(N.vacio + .95)];
  const imprime = cada(r2(sA - 5 * qS), 5, qS).concat([2, 4, 6, 11, 13, 15, 17, 20, 22].map(c => tS(c, 1)));
  const AVSIN_ = { pulso: { bpm: r2(240 / cpS), q: r2(qS * 1e4) / 1e4, compas: r2(cpS * 1e4) / 1e4, a0: sA, intro: tS(-9, 0), atrio: N.atrio }, escaner: [r2(N.cupula + .2), r2(N.vestibulo + .6)],
    expulsa: cada(tS(-5, 0), 6, qS), imprime, disparos: dis, disparosCopia: disC, disparosTodos: todos, chofs: todos.map(([t]) => r2(t + (enLenta(t) ? .75 : .28))), agita: agR, agitaCopia: agC,
    patadas: pat, rasgaDos: dos, giros: gir, lentas, nivel: [[N.A, 1], [medio, .5], [cuarto, .25], [pfff[0], 0]], nivelCopia: [[N.A, 1], [r2(medio + .25), .5], [r2(cuarto + .25), .25], [pfff[1], 0]],
    pfff, vacio: N.vacio, rodean: [N.rodean, N.demasiados], grises: acel(r2(N.rodean + .3), N.demasiados, .5, .93, .22), golpeFinal: r2(N.demasiadosE + .25) };
  /* PLANTILLA · 23:31 */
  const PL = AVPLA, qQ = .6, do2 = r2(PL.somosE + .03), do3 = r2(PL.tambienE + .03), q4 = r2(PL.triplicadoE + .25), qP = .375, cpP = 1.5, p0 = PL.pelea, nP = k => r2(p0 + k * qP);
  const gk = [1, 3, 6, 8, 11, 14, 17, 19, 22, 25, 27, 30, 33, 35, 38, 41, 43, 46, 49, 51], gK = [0, 3, 1, 4, 5, 7, 2, 6, 0, 3, 1, 4, 5, 7, 2, 6, 0, 3, 1, 4], golP = gk.map(nP);
  const chP = []; { let t = PL.lluvia + .5, k = 0; while (t < PL.bajan - .4) { chP.push(r2(t)); t += .22 + .45 * hsh(k, 611) + .02 * k; k++; } }
  const AVPLA_ = { voz: [PL.fase2, PL.originales], blas: { q: qQ, preguntas: [[r2(PL.silencio + .35), 'sola'], [r2(do2 - 3 * qQ), 'cruel'], [r2(do3 - 3 * qQ), 'miedo'], [q4, 'calida']],
      dos: [r2(PL.silencio + .35 + 3 * qQ), do2, do3, r2(q4 + 3 * qQ)], respuestas: [[PL.consta, 'Cm'], [PL.triplicado, 'Ab'], [r2(PL.triplicado + 2.4), 'G']],
      ecos: [[r2(PL.aviones + .2), 'Dm', 'pizz'], [r2(PL.despacio + .2), 'Bb', 'vibes'], [r2(PL.mar + .1), 'C', 'voz'], [r2(PL.torrija + .3), 'F6', 'piano']], afirma: r2(PL.afirmaE + .55) },
    aviones: { uno: r2(PL.avioneS + .3), cien: r2(PL.avioneS + 2.5), tresmil: PL.tresmil, fin: PL.recuerdo }, rosa: [PL.recuerdo, PL.ventana], ventana: r2(PL.ventana + .3),
    crecs: acel(r2(PL.crec + .15), r2(PL.lluvia - .1), .55, .87, .16), lluvia: PL.lluvia, chofs: chP, bajan: [PL.bajan, p0],
    pelea: { bpm: 160, q: qP, compas: cpP, a0: p0, fin: r2(p0 + 15 * cpP) }, golpes: golP, golpesK: gK, golpesCopia: golP.map(t => r2(t + .07)), rasgas: golP.map(t => r2(t + .02)),
    rasgasTipo: golP.map((t, i) => [0, 2, 1, 0, 1, 2, 2, 0, 1][i % 9]), golpesBec: [2.5, 5.5, 9.5, 12.5, 15.5, 18.5, 21.5, 24.5, 28.5, 31.5, 36.5, 39.5, 44.5, 47.5].map((k, i) => [nP(k), ['caja', 'paraguas', 'carpeta'][i % 3]]),
    chofs2: [4, 10, 16, 20, 26, 32, 37, 42, 48, 52].map(k => r2(nP(k) + .25)), paradas: [nP(56), nP(57.5), nP(59)], final: nP(60) };
  /* PROTOCOLO 7 · 23:40 */
  const R = AVPR7, qB2 = 60 / 208, cpB2 = 4 * qB2, bA = r2(R.sesaleE + .1), dingF = palabra(R.fuera, 'Ding'), b1 = bA + Math.ceil((R.abren - bA) / cpB2) * cpB2;
  const dW = [palabra(R.bajando, 'treinta'), palabra(R.bajando, 'cuarenta'), palabra(R.bajando, 'cincuenta'), palabra(R.fuera, 'baja'), dingF];
  const pant = dW.map((t, i) => [t, ['30', '40', '50', 'PB', 'PB'][i]]).concat(['90', '80', '70', '60', '50', '40', '30', '20', '10', 'PB'].map((p, k) => [r2(b1 + k * cpB2), p]).filter(([t]) => t < R.porfavor - .2));
  const AVPR7_ = { sirena: { a: r2(R.A + .1), b: dingF, periodo: 1.3 }, persianas: mas(r2(R.persianas + .15), [0, .75, 1.4, 1.95, 2.45, 2.9, 3.3]), bossa: { bpm: 208, q: r2(qB2 * 1e4) / 1e4, compas: r2(cpB2 * 1e4) / 1e4, a0: bA, fin: r2(R.porfavor - .1) },
    dings: dW, pantalla: pant, abren: mas(r2(R.abren + .1), [0, .45, .9, 1.35, 1.8]), pasos: [r2(R.abren + 1.2), r2(R.esquina - .2)], poraqui: R.poraqui, silencio: [r2(R.porfavor - .12), r2(R.esquina + .3)],
    esquina: r2(R.esquina + .5), crepita: cada(r2(R.esquina + .2), 8, .3), ascensor: r2(R.ascensor + .25), puertas: [r2(R.ascensor + .6), r2(R.ascensor + 1.4)], muzak: { bpm: 104, a0: r2(R.ascensor + 1.6), fin: r2(AVCIE.A + .2) }, sube: [r2(R.ultimaE + .15), R.END] };
  /* LA CÚPULA · 23:52 (se calcula antes que la planta 100: LA PELEA GORDA empieza allí) */
  const K = AVCUP, g0 = K.pelea, cpG = (K.llama - g0) / 38, qG = cpG / 4, nG = (b, beat = 0) => r2(g0 + b * cpG + beat * qG);
  const bG = [2, 6, 9, 11, 14, 18, 21, 23, 26, 30, 33, 35, 38, 41, 43, 46, 49, 51, 54, 57, 59, 62, 65, 67, 70, 73, 75, 78, 81, 83, 86, 89, 91, 94, 97, 99, 102];
  const KG = [0, 3, 1, 4, 5, 7, 2, 6, 3, 0, 4, 1, 7, 5, 6, 2, 1, 4, 0, 3, 6, 2, 7, 5, 4, 1, 3, 0, 2, 6, 5, 7, 0, 3, 1, 4, 5], golG = bG.map(b => nG(0, b)), acG = bG.map((b, i) => [2, 5, 9, 13, 18, 22, 28].includes(i));
  const crist = [4, 10, 15, 21, 27, 32, 36].map(i => r2(golG[i] + qG)), m1 = K.llama, mq = f => 60 / 150 / Math.pow(1.06, f - 1), m2 = r2(m1 + 7 * 4 * mq(1)), m3 = r2(K.puerta);   /* la fase 3 entra con la Copia, en la puerta (la 2 se corta ahí) */
  const flap = []; { let t = K.muere3E + .9, d = .11; while (t < K.deposito - .3 && d < .9) { flap.push(r2(t)); t += d; d *= 1.09; } }
  const AVCUP_ = { gorda: { bpm: r2(240 / cpG * 100) / 100, q: r2(qG * 1e4) / 1e4, compas: r2(cpG * 1e4) / 1e4, a0: g0, inicio: nG(-10), fin: K.llama },
    secciones: { intro1: [-10, -6], intro2: [-6, 0], A: [0, 8], A2: [8, 16], B: [16, 20], B2: [20, 26], caida: [26, 30], respiro: [30, 34], subida: [34, 38] },
    golpes: golG, golpesK: KG, golpes3: golG.map(t => r2(t - qG / 2)), golpes3K: KG, aciertos: acG, rasgas: golG.filter((t, i) => acG[i]).map(t => r2(t + .02)), rasgasTipo: [1, 0, 2, 1, 0, 2, 1],
    cristal: crist, levanta: crist.map(t => r2(t + 3 * qG)), pisa: nG(26, 3),
    pct: [[r2(K.dentro + .2), 88], [nG(2), 89], [nG(7), 90], [nG(12), 91], [nG(17), 92], [nG(22), 93], [nG(26, 3), 94], [r2(K.llama + 3.2), 95], [r2(K.salta + 2.4), 96], [r2(K.cuec3 + 1.2), 97], [r2(K.estasiE + .2), 98], [r2(K.consola + .1), 99]],
    farol: [r2(K.farol + .1), r2(K.farol + 1.7)], abre: r2(K.abre + .3), llama: { a: K.llama, azul: r2(K.llama + .15), amarilla: r2(K.llama + 2.15), blanca: r2(K.llama + 4.15), barriles: r2(K.llama + 5.5) },
    mil: { bpm: 150, a0: m1, fases: [[m1, 1], [m2, 2], [m3, 3]], fin: K.silencio }, moja: { sale: r2(K.moja + .15), vuelve: r2(K.moja + 2.5) }, salta: r2(K.salta + .25), salta3: r2(K.salta + .37),
    arde: [K.arde, r2(K.cuec3 + .6)], cuec3: r2(K.cuec3 + .05), puerta: r2(K.puerta + .1), calor: [r2(K.puerta + .4), r2(K.tira + 1.2)], tira: K.tira, plaf: r2(K.tira + 1.6), consola: r2(K.consola + .1),
    cierra: r2(K.cierra + .55), silencio: [K.silencio, K.explosion], explosion: K.explosion, cristales: mas(K.explosion, [.05, .2, .4, .65, .9]), chispas: [r2(K.explosion + .15), K.bobinas],
    folios: [r2(K.explosion + 1.2), r2(K.bobinas + 1.5)], bobinas: [K.bobinas, r2(K.muere3E + .8)], cintaSuelta: flap,
    deposito: { cruje: r2(K.deposito + .15), revienta: r2(K.deposito + 1.6), ola: [r2(K.deposito + 1.6), r2(K.caen + 1.2)] }, caen: [K.caen, K.sifon], surf: { bpm: 168, a0: K.caen, fin: r2(K.sifon + .3) },
    sifon: { recoge: r2(K.sifon + .35), vals: { bpm: 84, q: qV, compas: cV, a0: r2(K.sifon + .4), fin: r2(K.END - .2) } } };
  /* PLANTA 100 · 23:47 */
  const C = AVCIE, clics = ['agente', 'procedimientos', 'causa', 'consta', 'nadacambie', 'noconsta'].map(k => r2(C[k] - .18)), org = []; for (let t = C.maquina + .3; t + 2.4 <= C.porque + .05; t += 2.4) org.push(r2(t));
  const AVCIE_ = { llega: r2(C.A + .15), puertas: [r2(C.A + .4), r2(C.A + 1.2)], telefono: [r2(C.club + 1.6), r2(C.club + 3.0)], descuelga: r2(C.lepongo - .35), espejo: [C.empuja, C.maquina],
    botellas: cada(r2(C.empuja + .1), 8, .22), maquina: r2(C.maquina + .2), bobinas: [C.maquina, C.END], clics, organo: org, porque: [r2(C.porque - .1), C.nadacambie], nadacambie: C.nadacambie,
    spy: r2(C.todocambia + .1), noconsta: C.noconsta, copia3: AVCUP_.gorda.inicio, cuec3: r2(C.cuec3 + .05) };
  /* REJILLA, SOLA · 0:00 */
  const L = AVSOL, plantas = acel(r2(L.torre + .6), r2(L.torre + 7.0), .5, .9, .16), manz = acel(r2(L.apaga + 1.2), r2(L.gente - .4), 1.25, .955, .75);
  const chis = []; for (let t = L.marquesina + .2, k = 0; t < L.ciudadE; k++) { chis.push(r2(t)); t += .35 + .9 * hsh(k, 613); }
  const AVSOL_ = { hilo: [r2(L.A + .3), r2(L.torre + 7.0)], plantas, derrumbe: [r2(L.torre + 7.3), r2(L.tresmil - .3)], ding: palabra(L.tresmil, 'Ding'), apagaIni: r2(L.tresmilE + .25), manzanas: manz,
    gente: [L.gente, L.sietes], puertas: cada(r2(L.gente + .4), 5, 1.3), sietes: mas(L.sietes, [.2, 1.7, 3.2]), bocinas: mas(L.sietes, [.7, 2.2, 3.7]), lluvia: [r2(L.cielo - .4), r2(L.cielo + 4.6)],
    gotas: mas(L.cielo + 4.8, [0, .7, 1.6, 2.4, 3.9, 5.1, 6.8]), acorde: r2(L.cielo + 3.0), estrellas: cada(r2(L.cielo + 3.2), 9, .52), marquesina: r2(L.marquesina + .15), chispas: chis,
    apaga: r2(L.ciudadE + .3), silencio: [r2(L.ciudadE + 2.0), L.END] };
  return { AVDIE: AVDIE_, AVSIE: AVSIE_, AVSIN: AVSIN_, AVPLA: AVPLA_, AVPR7: AVPR7_, AVCIE: AVCIE_, AVCUP: AVCUP_, AVSOL: AVSOL_ }; })());
/* ===================================================================== DÓNDE ESTAMOS, LOS LECHOS, EL AGACHE Y LAS CAPAS DEL ACTO III ===================================================================== */
/* los lugares (siguen a los de C: [hasta, lugar], en orden) y los silencios ([de, a, también los lechos]) */
(() => { const S = SON_AV, K = AVCUP;
  S.lugares.push([AVDIE.END, 'barNoche'], [AVSIE.END, 'siete3'], [AVSIN.vestibulo, 'calleTorre'], [AVSIN.atrio, 'vestibuloS'], [AVPLA.lluvia, 'atrio'], [AVPR7.ascensor + .5, 'atrioLluvia'], [AVPR7.END, 'ascensor3'],
    [AVCIE.END, 'cien3'], [K.dentro, 'tejadoFuera'], [K.explosion, 'cupula'], [K.bobinas, 'tejadoFuego'], [K.deposito, 'cienArde'], [K.caen, 'tejadoFuera'], [K.sifon, 'fachada'], [K.END, 'granSifon'],
    [AVSOL.vacia, 'calleSola'], [AVSOL.END, 'vacia']);
  S.mudos.push([S.AVSIE.silencio[0], S.AVSIE.silencio[1], false], [r2AV(AVPLA.lluvia - .02), AVPLA.bajan, false], [S.AVPR7.silencio[0], S.AVPR7.silencio[1], false], [K.silencio, K.explosion, true], [S.AVSOL.silencio[0], AVSOL.END, true]);
  const A = AMB_AV, pon = (bed, tabla) => { A[bed] = A[bed] || {}; Object.assign(A[bed], tabla); };
  pon('room', { barNoche: .009, siete3: .006, vestibuloS: .012, atrio: .012, atrioLluvia: .01, ascensor3: .008, cien3: .01, cupula: .008, cienArde: .006, granSifon: .005, vacia: .002 });
  pon('calle', { calleTorre: .007, calleSola: .006, tejadoFuera: .003 }); pon('viento', { tejadoFuera: .012, fachada: .02, tejadoFuego: .008, granSifon: .004, calleSola: .002 });
  pon('gente', { barNoche: .006, atrioLluvia: .004, calleSola: .003 }); pon('agua', { atrioLluvia: .006 }); pon('cae', { fachada: .012 });
  pon('lluSorda', { siete3: .006, vestibuloS: .009, atrio: .008, ascensor3: .004, cien3: .009, cupula: .006, cienArde: .008, granSifon: .006 });
  pon('lluPlast', { siete3: .009, cien3: .004, cupula: .009, granSifon: .012 }); pon('lluMedia', { calleTorre: .016, atrioLluvia: .012, tejadoFuera: .02, tejadoFuego: .016, fachada: .018, calleSola: .014 });
  pon('lluClara', { calleTorre: .004, atrioLluvia: .004, tejadoFuera: .006, tejadoFuego: .005, fachada: .006, calleSola: .004 });
  pon('zumbido', { vestibuloS: .002, atrio: .0015, cien3: .0018, cienArde: .001 });
  pon('motor3', { siete3: .012 }); pon('escaner3', {}); pon('cinta3', {}); pon('cintaSiseo3', {}); pon('fuego3', {}); pon('llamas3', {}); pon('cascada3', { fachada: .014 });
  Object.assign(ECO_AV, { vestibuloS: .1, atrio: .14, atrioLluvia: .12 });
  Object.assign(AGACHE_AV, { barNoche: .4, siete3: .2, calleTorre: .34, vestibuloS: .3, atrio: .17, atrioLluvia: .17, ascensor3: .4, cien3: .38, cupula: .2, tejadoFuera: .3, tejadoFuego: .3, cienArde: .42, fachada: .3, granSifon: .3, calleSola: .3, vacia: .4 });
  Object.assign(CAPA_AV, { bar3: .8, conde3: .8, marcha3: .55, lina3: .9, lina3b: .9, firma: .8, thriller: .85, lenta: .9, rodean: .9, blas: .9, mayor3: .7, bossa3: .7, muzak: .55, dron3: 1, cien3: .9,
    gorda3: .62, milgrados: .7, chispas3: .8, surf3: .75, conde4: .8, hilo3: 1, ciudad: .9, estrellas: .9 }); })();
/* ===================================================================== LOS DATOS (la melodía no se toca) ===================================================================== */
/* «HILO MUSICAL DE LA PLANTA 99» (Monsieur Botones): archivos-agua/src/72_musica.js:707 (JEFE_TEMAS.botones, la A, fa mayor), a doble tiempo (208) y, en el
   ascensor, a su tempo (104) */
const BOSSA_BOT_AV = temaTxtAV({ bpm: 208, div: 4, bar: 16, partes: { A: { ac: 'Fmaj7 Fmaj7 Gm7 C7 Am7 D7 Gm7 C7', bajo: '0-----5-0-----5-', acP: 'x..x..x...x.x...',
  bat: { a: 'x..x..x...x..x..', h: 'oooooooooooooooo', k: 'o.......o.......' },
  mel: 'a5:6 g5:2 f5:8 | e5:4 f5 a5 c6 | bb5:6 a5:2 g5:8 | e5:12 r:4 | c6:6 b5:2 a5:8 | f#5:4 a5 c6 d6 | bb5:6 a5:2 g5:4 f5 | e5:4 g5 c6:8' } } });
const BOSSA_ASC_AV = temaTxtAV({ bpm: 104, div: 4, bar: 16, partes: { A: BOSSA_BOT_AV.partes.A } });
/* «MIL GRADOS» (la música de jefe del Octavo): vive-y-deja-arder/src/65_musica.js:73–74 (JEF_MEL_OC, en corcheas, 4 compases; JEF_ARP_OC) y :51 (FOS_B_OC,
   el bajo de la cadencia andaluza: la · sol · fa · mi). 150; cada fase, medio tono arriba y un 6 % más deprisa */
const MIL_AV = { mel: [[0, 81, 2], [2, 80, 1], [3, 74, 3], [6, 76, 1], [7, 77, 1], [8, 79, 2], [10, 77, 1], [11, 76, 1], [12, 74, 2], [14, 71, 2], [16, 72, 1], [17, 74, 1], [18, 77, 2], [20, 76, 1], [21, 74, 1],
  [22, 72, 2], [24, 71, 1], [25, 72, 1], [26, 74, 1], [27, 77, 1], [28, 76, 4]], arp: [[57, 60, 64, 69], [55, 59, 62, 67], [53, 57, 60, 65], [52, 56, 59, 64]], bajo: [45, 43, 41, 40] };
/* EL TEMA DE BLAS (nuevo): sus cuatro notas (solo-para-tus-votos/src/65_musica.js:103, BLAS_SV: fa · la · sol · ¿do?) y las armonías de cada vez: por
   nota, [bajo, acorde]. sola (re menor con novena: nadie contesta) · cruel (si♭ → do suspendido: la voz lo «resuelve» en do menor) · miedo (sol menor → la♭) ·
   calida (fa · la menor · si♭ · do: la de los recuerdos). Y los ecos (la pregunta otra vez, en otra voz, sobre otro acorde) */
const BLAS_ARM_AV = { sola: [[38, [50, 53, 57, 64]]], cruel: [[46, [53, 57, 62]], [46, [53, 57, 62]], [48, [53, 55, 60]], [48, [53, 55, 60]]], miedo: [[43, [50, 55, 58]], [43, [50, 55, 58]], [44, [51, 56, 60]], [44, [51, 56, 60]]],
  calida: [[41, [53, 57, 60, 64]], [45, [52, 57, 60]], [46, [53, 58, 62]], [48, [52, 55, 58, 60]]],
  eco: { Fmaj7: [41, [53, 57, 60, 64]], Dm: [38, [50, 53, 57, 62]], Bb: [46, [50, 53, 58, 62]], C: [48, [52, 55, 60, 64]], F6: [41, [53, 57, 60, 62]] },
  voz: { Cm: [36, 48, 51, 55, 60, 63], Ab: [32, 44, 48, 51, 56, 60], G: [31, 43, 47, 50, 55, 59] } };
/* ===================================================================== LOS INSTRUMENTOS Y LOS EFECTOS NUEVOS ===================================================================== */
/* pon(t, fn) dentro de una capa (y solo entre a y b) */
function ponAV(E, capa, a = -1e9, b = 1e9) { return (t, f) => { if (t >= a - .001 && t < b - .001) E.push([r2AV(t), x => capaAV(capa, () => f(x))]); }; }
/* el bajo sintético del thriller: dos sierras desafinadas y la cuadrada una octava abajo, por un paso bajo resonante que se cierra deprisa */
function bajoSinteAV(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.06, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = dest || AU.bM, pk = .045 * v;
  lp.type = 'lowpass'; lp.Q.value = 5; lp.frequency.setValueAtTime(Math.min(3200, f * 14), at); lp.frequency.exponentialRampToValueAtTime(Math.max(140, f * 2.4), at + Math.min(.22, d));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .004); g.gain.setValueAtTime(pk * .85, at + d * .85); g.gain.linearRampToValueAtTime(0, at + d); lp.connect(g); g.connect(dd);
  for (const [tp, m, dt] of [['sawtooth', 1, -7], ['sawtooth', 1, 7], ['square', .5, 0]]) { const o = ac.createOscillator(); o.type = tp; o.frequency.value = f * m; o.detune.value = dt; o.connect(lp); o.start(at); o.stop(at + d + .05); }
  if (f > 55) tone(f, at, d, .04 * v, 'sine', null, dd, .004); }
/* la caja seca del thriller (el aro y un chasquido, sin sala) */
function cajaSecaAV(at, v = 1, dest) { const d = dest || busAV('seco'); noiseHit(at, .07, { type: 'bandpass', f: 2400, q: 1.2, vol: .12 * v, dest: d }); tone(330, at, .04, .05 * v, 'triangle', 220, d, .001); noiseHit(at, .012, { type: 'highpass', f: 5000, vol: .06 * v, dest: d }); }
/* ¡PSSST!: el sifón del Conde como pistola. La válvula (el golpe del gas), el chorro (un siseo que baja) y la espuma. o.lento: la cámara lenta (más grave y
   más largo) · o.flojo (0…1: cuando se va vaciando) · o.dest */
function psstAV(at, v = 1, o = {}) { const L = o.lento ? 2.6 : 1, d = (o.dur ?? .32) * L, k = o.flojo ?? 1, dd = o.dest || AU.bS, p = 1 + .08 * (hsh(at * 3.3, 501) - .5);
  noiseHit(at, .012, { type: 'bandpass', f: 1500 * p / L, q: 2, vol: .09 * v * k, dest: dd }); tone(160 * p / L, at, .07 * L, .05 * v * k, 'sine', 90 / L, dd);
  noiseHit(at + .005, d, { type: 'bandpass', f: 5200 * p / L, f2: 2600 * p / L, q: 1.1, vol: .16 * v * k, atk: .01, dest: dd }); noiseHit(at + .01, d * .9, { type: 'highpass', f: 6500 / L, vol: .05 * v * k, atk: .01, dest: dd });
  for (let j = 0; j < 6; j++) noiseHit(at + d * .6 + j * .028 * L, .02, { type: 'bandpass', f: (2800 + 2200 * hsh(j, at)) / L, q: 3, vol: .025 * v * k, dest: dd }); }
/* chss-chss: agitar el sifón (el agua y el gas, adelante y atrás, y el vidrio) */
function chssAV(at, v = 1, dest) { const dd = dest || AU.bS; for (const [d, f] of [[0, 900], [.15, 1200]]) { noiseHit(at + d, .12, { type: 'bandpass', f, q: 1.2, vol: .05 * v, atk: .02, dest: dd });
  noiseHit(at + d + .02, .1, { type: 'highpass', f: 5200, vol: .03 * v, atk: .01, dest: dd }); tone(1700 + 1300 * d, at + d, .05, .004 * v, 'sine', null, dd); } }
/* pfff: el sifón vacío (un soplo flojo, tres toses y el vidrio hueco) */
function pfffAV(at, v = 1, k = 0) { noiseHit(at, .45, { type: 'bandpass', f: 1900, f2: 700, q: .9, vol: .07 * v, atk: .03 }); for (let j = 0; j < 3; j++) noiseHit(at + .1 + j * (.09 + .03 * k), .04, { type: 'bandpass', f: 1200, q: 2, vol: .04 * v * (1 - j * .2) });
  tone(180 - 20 * k, at + .4, .08, .02 * v, 'sine', 120); }
/* un sifón que el Conde deja en la barra: el culo de vidrio en la madera y la soda que se mece */
function sifonBarraAV(at, v = 1, k = 0) { thump(at, .3 * v, 170 + 10 * k); tone(1250 + 60 * k, at, .25, .008 * v, 'sine', 1240 + 60 * k); noiseHit(at + .03, .25, { type: 'bandpass', f: 800, q: 1.4, vol: .03 * v, atk: .05 }); }
/* el reloj del bar, parado a las diez: el segundero lo intenta (el tic) y no da el tac */
function relojParadoAV(at, v = 1) { noiseHit(at, .008, { type: 'bandpass', f: 3200, q: 5, vol: .05 * v }); tone(1900, at, .02, .008 * v, 'square'); tone(2600, at + .01, .25, .002 * v, 'sine', 2550); }
/* el paraguas ignífugo de Lina que se abre · la bocina del siete (dos tonos) · el freno de aire · el limpiaparabrisas · un bache */
function paraguasAV(at, v = 1) { whoosh(at, .25, .4 * v, 700, 2600); noiseHit(at + .24, .02, { type: 'highpass', f: 3000, vol: .07 * v }); thump(at + .24, .12 * v, 300); cloth(at + .26, .3, .4 * v); }
function bocinaSieteAV(at, v = 1, dest) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), dd = dest || AU.bS, pk = .03 * v, d = .55; lp.type = 'lowpass'; lp.frequency.value = 2200; lp.Q.value = 1.2;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .03); g.gain.setValueAtTime(pk, at + d - .08); g.gain.linearRampToValueAtTime(0, at + d); lp.connect(g); g.connect(dd);
  for (const f of [330, 415, 331.5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .97, at); o.frequency.linearRampToValueAtTime(f, at + .05); o.connect(lp); o.start(at); o.stop(at + d + .05); } }
function frenoAireAV(at, v = 1, dest) { noiseHit(at, .7, { type: 'highpass', f: 2800, f2: 1800, vol: .08 * v, atk: .01, dest: dest || AU.bS }); noiseHit(at, .05, { type: 'bandpass', f: 1200, q: 2, vol: .06 * v, dest: dest || AU.bS }); }
function limpiaAV(at, v = 1) { tone(820, at, .18, .003 * v, 'sawtooth', 640); thump(at + .18, .05 * v, 140); }
function bacheAV(at, v = 1) { thump(at, .25 * v, 70); frameRattle(at + .03, .35 * v, 6); noiseHit(at, .15, { type: 'lowpass', f: 400, vol: .05 * v, brown: true }); }
/* el crepitar del farol de Piloto (como efecto, no como música) */
function crepitaAV(at, v = 1, s = 0) { noiseHit(at, .012 + hsh(s, 1.7) * .015, { type: 'highpass', f: 2500 + hsh(s, 2.3) * 3500, vol: .03 * v }); }
/* el arco del vestíbulo imprime un Ramiro gris: el rodillo, el tambor, la hoja que sale y el gris que se levanta */
function imprimeGrisAV(at, v = 1, k = 0) { ruidoMN(at, .45, { type: 'bandpass', f: 1300, q: 1.4, vol: .03 * v, atk: .05, rel: .1 }); tone(95, at, .45, .02 * v, 'sawtooth'); noiseHit(at + .42, .012, { type: 'highpass', f: 4000, vol: .04 * v });
  paperFlip(at + .45, .5 * v); sonNaceDN(at + .5, .5 * v, k + 90); }
/* la sirena roja del Protocolo 7: un aullido que sube (uno por periodo) */
function sirenaRojaAV(at, v = 1, dur = 1.0) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), pk = .016 * v; lp.type = 'lowpass'; lp.frequency.value = 3200; lp.Q.value = .8;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .06); g.gain.setValueAtTime(pk, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bS);
  for (const [tp, m] of [['square', 1], ['sawtooth', 1.005]]) { const o = ac.createOscillator(); o.type = tp; o.frequency.setValueAtTime(480 * m, at); o.frequency.exponentialRampToValueAtTime(1180 * m, at + dur * .8); o.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* una persiana de acero que cae (las lamas y el ¡CLANG! de chapa gruesa) · sube: se recoge y da un tope menor */
function persianaAceroAV(at, v = 1, sube = false) { const d = sube ? .9 : .5;
  for (let j = 0, x = 0; x < d; j++) { noiseHit(at + x, .03, { type: 'bandpass', f: (sube ? 1500 : 1100) + 500 * hsh(j, 521), q: 2.4, vol: .05 * v }); x += .035 + .02 * hsh(j, 523); }
  const z = at + d, w = sube ? .5 : 1; thump(z, .7 * v * w, 62); noiseHit(z, .3, { type: 'bandpass', f: 800, q: .9, vol: .16 * v * w });
  for (const [f, a, l] of [[231, .03, 1.1], [367, .022, .9], [612, .014, .6], [983, .008, .45], [1571, .004, .3]]) tone(f * (1 + .03 * hsh(at, 525)), z, l, a * v * w, 'sine', f * .985);
  ruidoMN(z, 1.2, { type: 'lowpass', f: 220, vol: .03 * v * w, brown: true, atk: .01, rel: .9 }); }
/* el espejo de botellas del Club se abre como una puerta (las bisagras, las botellas que tintinean, el peso del cristal) */
function espejoBotellasAV(at, dur, v = 1) { creak(at, .4 * v); creak(at + dur * .55, .35 * v); noiseHit(at, dur, { type: 'bandpass', f: 900, q: .8, vol: .02 * v, atk: dur * .3 }); thump(at + dur, .2 * v, 120);
  for (let j = 0; j < 10; j++) tone(2000 + 2400 * hsh(j, 531), at + j * dur / 10 + .05 * hsh(j, 533), .35, .006 * v, 'sine', 1990 + 2400 * hsh(j, 531)); }
/* LA MÁQUINA DE LA VOZ (1962) en marcha: el motor, las bobinas que ruedan y la cinta por los cabezales. o.muere: cada vez más despacio, hasta pararse */
function bobinasAV(at, dur, v = 1, o = {}) { const ac = AU.ac, z = at + dur, m = ac.createOscillator(), mg = ac.createGain(), lp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), pk = .012 * v;
  m.type = 'sawtooth'; m.frequency.setValueAtTime(52, at); lp.type = 'lowpass'; lp.frequency.setValueAtTime(380, at); lp.Q.value = 1.4; l.frequency.setValueAtTime(1.6, at); lg.gain.value = .35; am.gain.value = .65; l.connect(lg); lg.connect(am.gain);
  if (o.muere) { m.frequency.setValueAtTime(52, at + dur * .15); m.frequency.exponentialRampToValueAtTime(9, z); l.frequency.setValueAtTime(1.6, at + dur * .15); l.frequency.exponentialRampToValueAtTime(.12, z); lp.frequency.exponentialRampToValueAtTime(90, z); }
  mg.gain.setValueAtTime(0, at); mg.gain.linearRampToValueAtTime(pk, at + .4); mg.gain.setValueAtTime(pk, z - (o.muere ? dur * .3 : .3)); mg.gain.linearRampToValueAtTime(0, z); m.connect(lp); lp.connect(am); am.connect(mg); mg.connect(AU.bS); m.start(at); l.start(at); m.stop(z + .05); l.stop(z + .05);
  ruidoMN(at, dur, { type: 'bandpass', f: 230, q: 1.2, vol: .02 * v, vol2: o.muere ? .002 * v : .02 * v, brown: true, atk: .3, rel: .4 }); ruidoMN(at, dur, { type: 'highpass', f: 6500, vol: .004 * v, vol2: o.muere ? .0005 : .004 * v, atk: .3, rel: .3 }); }
/* el cabezal que se engancha antes de cada frase (el relé y el rodillo) · el cabo de la cinta suelta, golpeando */
function clicCabezalAV(at, v = 1) { noiseHit(at, .012, { type: 'bandpass', f: 2600, q: 3, vol: .06 * v }); thump(at, .1 * v, 210); tone(720, at, .03, .008 * v, 'square'); noiseHit(at + .03, .15, { type: 'bandpass', f: 600, q: 1, vol: .015 * v }); }
function flapCintaAV(at, v = 1) { noiseHit(at, .025, { type: 'bandpass', f: 1300, q: 1.5, vol: .05 * v }); tone(140, at, .03, .02 * v, 'sine', 100); }
/* LA VOZ, CERCA: la cinta que la reproduce (un doble que tiembla, sin agudos). o.cae: la cinta se arrastra (la nota cae dentro de cada letra) */
function vozCintaAV(at, b, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(), d = b.dur * 1.4, pk = b.vol * 1.3 * v;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(b.f, at); if (o.cae) os.frequency.linearRampToValueAtTime(b.f * (1 - o.cae), at + d); w.frequency.value = .9; wg.gain.value = 22 + 40 * (o.cae ?? 0); w.connect(wg); wg.connect(os.detune);
  lp.type = 'lowpass'; lp.frequency.value = 1700; lp.Q.value = .8; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .01); g.gain.setValueAtTime(pk, at + d * .7); g.gain.linearRampToValueAtTime(0, at + d);
  os.connect(lp); lp.connect(g); g.connect(AU.bV); os.start(at); w.start(at); os.stop(at + d + .05); w.stop(at + d + .05); }
/* Ramiro contra el cristal de la cúpula: el cuerpo, el golpe sordo y el cristal que canta y tiembla */
function cristalGolpeAV(at, v = 1) { thump(at, .6 * v, 85); noiseHit(at, .08, { type: 'lowpass', f: 900, vol: .14 * v, brown: true }); cloth(at - .05, .2, .4 * v); noiseHit(at, .4, { type: 'highpass', f: 5000, vol: .02 * v, atk: .01 });
  for (const [f, a, l] of [[1870, .02, .9], [2710, .014, .7], [4130, .008, .5], [5600, .004, .35]]) tone(f, at + .005, l, a * v, 'sine', f * .997); }
/* el pie de papel de la Copia 3 que pisa · el farol que rueda · la llama que corre por la tinta · el barril que prende */
function pisaPapelAV(at, v = 1) { thump(at, .5 * v, 80); noiseHit(at, .12, { type: 'bandpass', f: 1800, q: 1, vol: .09 * v }); papelJ(at + .02, .25, .5 * v); noiseHit(at, .05, { type: 'lowpass', f: 500, vol: .1 * v, brown: true }); }
function farolRuedaAV(at, dur, v = 1) { for (let x = 0, j = 0; x < dur; j++) { const u = x / dur; tone(2400 + 900 * hsh(j, 541), at + x, .12, .007 * v * (1 - .6 * u), 'sine'); noiseHit(at + x, .02, { type: 'bandpass', f: 1600, q: 2, vol: .03 * v * (1 - .5 * u) }); x += .1 + .12 * u + .04 * hsh(j, 543); }
  ruidoMN(at, dur, { type: 'bandpass', f: 500, q: 1, vol: .015 * v, atk: .05, rel: dur * .5 }); for (let k = 0; k < 6; k++) crepitaAV(at + k * dur / 6, .6 * v, k + 940); }
function llamaCorreAV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'lowpass', f: 300, f2: 2600, brown: true, vol: .04 * v, vol2: .09 * v, atk: .2, rel: .3 }); noiseHit(at, .6, { type: 'bandpass', f: 400, f2: 1800, q: .7, vol: .12 * v, atk: .1 });
  for (let k = 0; k < dur * 30; k++) crepitaAV(at + k / 30 + .02 * hsh(k, 551), (.3 + .7 * k / (dur * 30)) * v, k + 900); }
function prendeAV(at, v = 1) { noiseHit(at, 1.0, { type: 'lowpass', f: 700, f2: 180, brown: true, vol: .22 * v, atk: .03 }); tone(62, at, .8, .18 * v, 'sine', 36); whoosh(at - .15, .5, .6 * v, 300, 1800); noiseHit(at + .05, .5, { type: 'bandpass', f: 2200, q: .7, vol: .06 * v, atk: .02 }); }
/* la Copia al depósito: ¡PLAF! */
function zambullidaAV(at, v = 1) { splash(at, 1.6 * v); splash(at + .06, 1.2 * v); thump(at, .45 * v, 100); bubbles(at + .2, 1.2, .8 * v); noiseHit(at, .7, { type: 'lowpass', f: 900, vol: .14 * v, brown: true }); ruidoMN(at + .2, 1.5, { type: 'bandpass', f: 1400, q: .7, vol: .03 * v, atk: .05, rel: 1 }); }
/* LA EXPLOSIÓN DE TINTA: el golpe, el cristal de la cúpula que sale hacia arriba, las chispas, los folios que arden y el retumbar que se queda */
function explosionTintaAV(at, v = 1) { thump(at, 1.1 * v, 48); tone(55, at, 2.4, .2 * v, 'sine', 28); noiseHit(at, .12, { type: 'lowpass', f: 3000, vol: .25 * v }); noiseHit(at, 2.6, { type: 'lowpass', f: 900, f2: 90, vol: .26 * v, brown: true, atk: .02 });
  ruidoMN(at + .3, 7.5, { type: 'lowpass', f: 160, vol: .05 * v, vol2: .005 * v, brown: true, atk: .3, rel: 3 }); whoosh(at + .05, 1.2, .9 * v, 200, 3200);
  for (let k = 0; k < 26; k++) { const a = at + .03 + .9 * hsh(k, 561) * hsh(k, 563); noiseHit(a, .05, { type: 'highpass', f: 3500 + 4000 * hsh(k, 565), vol: .05 * v * (1 - .6 * hsh(k, 567)) }); tone(2200 + 3800 * hsh(k, 569), a, .3 + .4 * hsh(k, 571), .006 * v, 'sine'); }
  for (let k = 0; k < 90; k++) { const a = at + .4 + k * .075 + .05 * hsh(k, 573), u = k / 90; noiseHit(a, .01 + .015 * hsh(k, 575), { type: 'highpass', f: 2600 + 4200 * hsh(k, 577), vol: .04 * v * (1 - u) * (.4 + .6 * hsh(k, 579)) }); }
  papelJ(at + 1.2, 3.5, .5 * v); }
/* el depósito que revienta: la chapa que gime, los remaches que saltan, el reventón y la ola */
function depositoAV(at, v = 1) { creak(at, .6 * v); creak(at + .5, .55 * v); creak(at + .95, .5 * v); const s = planoSV(48, at, 1.4, .012 * v, 'sawtooth'); s.frequency.setValueAtTime(44, at); s.frequency.linearRampToValueAtTime(66, at + 1.4);
  [.3, .62, .86, 1.05, 1.2, 1.32].forEach((d, k) => { thump(at + d, .18 * v, 160 + 30 * k); tone(1400 + 300 * k, at + d, .2, .008 * v, 'sine', 1300 + 300 * k); });
  boom(at + 1.45, 1.0 * v); ruidoMN(at + 1.45, 5.2, { type: 'lowpass', f: 700, brown: true, vol: .16 * v, vol2: .05 * v, atk: .05, rel: 2 }); ruidoMN(at + 1.5, 4.5, { type: 'bandpass', f: 1500, q: .6, vol: .07 * v, vol2: .02 * v, atk: .1, rel: 1.6 }); }
/* la caída por la fachada (el viento, la cascada y las ventanas que pasan) · el Gran Sifón los recoge (la burbuja de vidrio, las burbujas y el plop) */
function caidaAV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 600, f2: 1900, q: .6, vol: .05 * v, vol2: .09 * v, atk: .3, rel: .4 }); ruidoMN(at, dur, { type: 'lowpass', f: 500, brown: true, vol: .05 * v, atk: .2, rel: .5 });
  for (let d = .5; d < dur - .3; d += .9) whoosh(at + d, .4, .35 * v, 500, 2200); }
function recogeSifonAV(at, v = 1) { thump(at, .3 * v, 140); splash(at, .8 * v); for (const [f, a] of [[620, .012], [930, .008], [1490, .004]]) tone(f, at + .02, 1.2, a * v, 'sine', f * .99); bubbles(at + .1, 1.4, .7 * v); }
/* el interruptor general de una planta o de una manzana: el golpe, el zumbido de la red que se muere y el tic del fluorescente */
function breakerAV(at, v = 1, k = 0) { thump(at, .3 * v, 110 + 20 * hsh(k, 581)); noiseHit(at, .03, { type: 'bandpass', f: 1500, q: 2, vol: .07 * v }); const s = planoSV(100, at, .5, .006 * v, 'sawtooth'); s.frequency.setValueAtTime(100, at); s.frequency.exponentialRampToValueAtTime(40, at + .5);
  tone(2400, at + .02, .05, .004 * v, 'square'); }
/* la Torre se derrumba hacia dentro: el retumbar, los golpes, los escombros y los folios */
function derrumbeAV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'lowpass', f: 90, f2: 320, brown: true, vol: .04 * v, vol2: .12 * v, atk: .8, rel: 1.2 }); for (let k = 0; k < 6; k++) boom(at + .6 + k * dur / 6 + .3 * hsh(k, 583), .45 * v);
  for (let k = 0; k < 30; k++) noiseHit(at + .4 + k * dur / 30 + .1 * hsh(k, 585), .06, { type: 'bandpass', f: 600 + 1800 * hsh(k, 587), q: 1.4, vol: .04 * v }); sonFoliosDN(at + 1, dur, .8 * v); }
/* la batería de la última bocina, que chisporrotea */
function chispaBateriaAV(at, v = 1, k = 0) { for (let j = 0; j < 5; j++) noiseHit(at + j * .018 * (1 + hsh(j, k)), .008, { type: 'highpass', f: 2500 + 3000 * hsh(j, k + 591), vol: .05 * v }); tone(120, at, .06, .01 * v, 'square'); }
/* un pitido de la consola del Escáner (cada punto del porcentaje; el 99, largo) */
function pctBeepAV(at, p = 90, v = 1) { const n = p >= 99; tone(n ? 1760 : 1568, at, n ? .9 : .07, (n ? .012 : .009) * v, 'square'); if (n) tone(1764, at, .9, .006 * v, 'square'); }
/* el ascensor que sube solo (el motor y el cable) */
function subeAscensorAV(at, dur, v = 1) { const s = planoSV(80, at, dur, .007 * v, 'sawtooth'); s.frequency.setValueAtTime(70, at); s.frequency.exponentialRampToValueAtTime(140, at + dur); ruidoMN(at, dur, { type: 'bandpass', f: 400, f2: 1100, q: 1, vol: .02 * v, atk: .4, rel: .3 }); }
/* el latido de la cámara lenta (en la capa, sin sala) */
function latidoAV(at, v = 1) { tone(56, at, .2, .16 * v, 'sine', 40, busAV('seco')); tone(50, at + .19, .2, .11 * v, 'sine', 36, busAV('seco')); }
/* LA FIRMA DE CADA UNO (el equipo, en el bar): ramiro (la cabeza de su riff) · copia (su tac y su nota cuadrada) · piloto (el crepitar y su motivo) · lina (el
   paraguas) · duplex (el chuc) · botones (el ding) */
function firmaAV(at, quien) { if (quien === 'ramiro') [[0, 64], [.09, 67], [.18, 69], [.27, 71]].forEach(([d, n]) => surf(n, at + d, .12, .5, false));
  else if (quien === 'copia') { tacSV(at, .5, 0, .2); notaCopiaSV(62, at + .05, .3, .35); }
  else if (quien === 'piloto') { for (let k = 0; k < 4; k++) crepitaAV(at + k * .07, .8, k + 960); [[0, 81], [.14, 85], [.28, 88]].forEach(([d, n]) => mbox(n, at + .1 + d, .3)); }
  else if (quien === 'lina') paraguasAV(at, .8);
  else if (quien === 'duplex') chucJ(at, .6);
  else timbreBotonesAV(at, .5); }
/* ===================================================================== LAS VOCES DEL ACTO III ===================================================================== */
/* (las de la megafonía ya las pasa vocesAV de C por la bocina; aquí, lo que cambia): Clavija por el teléfono de la barra · la voz cara a cara en la planta 100
   (la cinta, cerca) · LA VOZ QUE MUERE (cada letra más grave y más larga, y la cinta que se arrastra) · la última bocina (la batería se agota) */
function voces3AV(E, at) { const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => BL.filter(b => b.who === d.who && b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001), K = AVCUP, L = AVSOL;
  for (const d of DLG) { if (d.t < AVDIE.A || d.t >= AVSOL.END) continue; const B = deLinea(d); if (!B.length) continue;
    if (d.who === 'clavija' && d.t >= AVCIE.A && d.t < AVCIE.END) for (const b of B) { b.mute = true; at(b.t, a => porAV(busAV('vozTel'), () => bleep(a, b), 'bV')); }
    else if (d.who === 'megafonia' && d.t >= AVCIE.A && d.t < AVCIE.END) for (const b of B) at(r2AV(b.t + .015), a => vozCintaAV(a, b, .55));
    else if (d.who === 'megafonia' && d.t >= K.muere1 - .01 && d.t < K.END) for (const b of B) { b.f0 = b.f0 ?? b.f; b.dur0 = b.dur0 ?? b.dur; const u = clamp((b.t - K.muere1) / (K.muere3E - K.muere1)), k = 1 - .5 * u;
      b.vol0 = b.vol0 ?? b.vol; b.f = b.f0 * k; b.dur = b.dur0 / Math.max(.62, k); b.vol = b.vol0 * (1 - .3 * u); at(r2AV(b.t + .01), a => vozCintaAV(a, b, .5, { cae: .08 + .22 * u })); }
    else if (d.who === 'megafonia' && d.t >= L.A) for (const b of B) { b.f0 = b.f0 ?? b.f; const u = clamp((b.t - L.cierre) / (L.ciudadE - L.cierre)); b.f = b.f0 * (1 - .1 * u - .04 * Math.sin(b.t * 9));
      if (hsh(b.t * 7.7, 619) < .25 + .3 * u) at(r2AV(b.t + .02), a => chispaBateriaAV(a, .35 + .4 * u, Math.round(b.t * 10))); } } }
/* ===================================================================== LAS PIEZAS ===================================================================== */
/* EL TEMA DEL BAR (Panorama: musTemaBarMQ, do menor, blues de 12/8) con Tequila narrando encima (su acorde de novena, como allí). Su agache propio lee el guion
   de «Panorama» (DLG_MQ): se apaga (bajoVoz 1, bajoTodo 1) y lo hace el de esta película */
function barDiezAV(E, X) { const B = X.bar, E2 = []; musTemaBarMQ(E2, B.a0, B.fin, { bus: 'mus', bajoVoz: 1, bajoTodo: 1, calla: [[X.narra[0], X.narra[1], 'narra']], v: .9 });
  E2.forEach(([t, f]) => E.push([r2AV(t), x => capaAV('bar3', () => f(x))])); E.push([r2AV(X.narra[0]), x => capaAV('bar3', () => sonNarraMQ(x, X.narra[1] - X.narra[0] + 1.2, 'm', .8))]); }
/* EL ARMERO: el vals del Conde (las-burbujas-son-eternas/src/65_musica.js:51, VALS_CB, mi menor, 84) con su trompeta con sordina, sus copas y su PSSHH, y
   la percusión de sifón: chss-chss en el dos y el tres; cada sifón que deja en la barra, en el uno; y un acorde final con el ¡PSSST! grande */
function armeroAV(E, X) { const V = X.vals, q = V.q, put = ponAV(E, 'conde3'), E2 = []; temaCondeCB(E2, V.a0, V.fin, { v: .85, cuerdas: true }); E2.forEach(([t, f]) => put(t, f));
  for (let c = 0; c < V.compases; c++) for (const k of [1, 2]) put(V.a0 + c * V.compas + k * q, x => chssAV(x, k === 1 ? .5 : .36, AU.bM));
  put(X.psst[2], x => { psstAV(x, .9, { dest: AU.bM, dur: .8 }); copasSndCB([64, 67, 71, 76], x, .9, .05); contrabajoCB(28, x, 1.8, 1); pad([52, 55, 59, 64], x, 2.4, .6); trompetaCB(76, x, 1.6, .8); });
  X.sifones.forEach((t, k) => E.push([t, x => sifonBarraAV(x, .9 - .05 * k, k)])); X.agita.forEach(t => E.push([t, x => chssAV(x, 1)])); X.sellos.forEach((t, k) => E.push([t, x => pamMN(x, .45 - .03 * k)])); }
/* EL EQUIPO: cada uno con su firma y, debajo, la marcha de A.L.M.A. (agua-pasada/src/65_musica.js:26: MA_B, MA_CH, MA_MEL), bajita: caja, glockenspiel y bajo */
function equipoAV(E, X) { for (const [t, quien] of X.equipo) E.push([t, x => capaAV('firma', () => firmaAV(x, quien))]);
  const M = X.marcha, put = ponAV(E, 'marcha3', M.a0, M.fin); for (let bar = 0; ; bar++) { const t0 = M.a0 + bar * M.compas; if (t0 >= M.fin - .05) break; const i = bar % 4;
    for (let k = 0; k < 8; k++) { const t = t0 + k * M.q / 2; put(t, x => cajaAV(x, k % 2 ? .12 : .22, busAV('humedo'))); if (k % 4 === 0) put(t, x => bajoAV(MA_B[i] - 12, x, M.q * 1.6, .45)); }
    if (i < 2) for (const [d, n] of MA_MEL) { if (Math.floor(d / 8) !== i) continue; put(t0 + (d % 8) * M.q / 2, x => mbox(n + 12, x, .4)); } else put(t0, x => pad(MA_CH[i], x, M.compas, .35)); }
  E.push([X.copa, x => { copaSndCB(88, x, .6); copaSndCB(83, x + .18, .45); bubbles(x + .3, .6, .4); }]); E.push([X.moneda, x => monedaSV(x, .8)]); }
/* EL TEMA DE LINA en el siete (el-manana-nunca-muere/src/65_musica.js:43, LINA_MN), lento: pizzicato y la voz suave, la caja de música encima; se calla en el
   segundo «...Sí.»; la contestación (los compases 4, 5 y 7) sobre las luces de Rejilla, con el frío de Rejilla debajo (un pedal de mi y el cristal) */
function linaSieteAV(E, X) { const put = ponAV(E, 'lina3'), put2 = ponAV(E, 'lina3b'), E2 = [], E3 = []; temaLinaMN(E2, X.lina.a0, X.lina.fin, { v: .7, vel: X.lina.vel, forma: [0, 1, 2, 3], una: true, caja: .35, cuerdas: .45 });
  temaLinaMN(E3, X.lina2.a0, X.lina2.fin, { v: .7, vel: X.lina2.vel, forma: X.lina2.forma, una: true, caja: .4, cuerdas: .55 }); E2.forEach(([t, f]) => put(t, f)); E3.forEach(([t, f]) => put2(t, f));
  const [p0, p1] = X.pedal; put2(p0, x => { cuerdasMN([28, 40], x, p1 - p0 + .3, .5, { atk: 4, rel: .5, f: 700 }); dronAV(x, p1 - p0 + .2, .3, { sube: .3 }); });
  X.luces.forEach((t, k) => put2(t, x => campanillaAV(96 - (k % 3), x, .1))); }
/* EL THRILLER (Sinergia): el tema de Ramiro (RRIFF) A MEDIO TIEMPO (cada corchea del riff, una negra), oscuro: guitarra surf y, una octava abajo, la solista
   casi limpia; el bajo sintético en corcheas; la batería seca (sin sala); el Hammond oscuro a contratiempo; dos cámaras lentas (un latido, un acorde que se
   queda, la guitarra que se estira); la B del juego (la · do · re · si7) y su subida; el atrio (un golpe y el pulso); VACÍO (nada); los rodean */
function thrillerAV(E, X) { const P = X.pulso, a0 = P.a0, cp = P.compas, q = P.q, e8 = q / 2, s16 = q / 4, put = ponAV(E, 'thriller'), seco = () => busAV('seco'), hum = () => busAV('humedo'), tB = (c, b = 0) => a0 + c * cp + b * q;
  const enL = t => X.lentas.some(([a, b]) => t >= a - .01 && t < b - .01), RCHd = [[40, [52, 55, 59]], [38, [50, 54, 57]], [36, [48, 52, 55]]], BCH = [[45, [57, 60, 64]], [48, [60, 64, 67]], [50, [62, 66, 69]], [47, [59, 63, 66]]];
  const riffA = c => c < 0 ? null : c < 8 ? Math.floor(c / 2) : c < 10 ? null : c < 14 ? Math.floor((c - 10) / 2) : null, arm = c => { const r = riffA(c); if (r != null) return [[40, [52, 55, 59]], [40, [52, 55, 59]], RCHd[1], RCHd[2]][r];
    if (c >= 15 && c < 18) return BCH[c < 17 ? 0 : 1]; if (c === 18) return BCH[1]; if (c >= 19 && c < 23) return BCH[c < 21 ? 2 : 3]; if (c === 23) return BCH[3]; return [40, [52, 55, 59]]; };
  for (let c = -9; c < 24; c++) { const t0 = tB(c), [r, ch] = arm(c), L = enL(t0 + .01);
    if (L) { if (X.lentas.some(([a]) => Math.abs(a - t0) < .02)) { const [, b] = X.lentas.find(([a]) => Math.abs(a - t0) < .02), d = b - t0;
        put(t0, x => { thump(x, .7, 42); cuerdasMN([28, 40, 47, 52, 55], x, d + .4, .75, { atk: .6, rel: .8, f: 900 }); guitarraAV(64, x, d * .9, .35, { drive: 2.5, dest: busAV('mojado'), vib: 18 }); bajoSinteAV(28, x, d, .5, hum()); });
        for (let t = t0; t < b - .1; t += 2 * q) put(t, x => latidoAV(x, .9)); put(b - .7, x => platoRevesAV(x, .7, .7)); } continue; }
    /* el bajo sintético: el pulso (solo la tónica) en la intro; luego el ostinato oscuro */
    const pat = c < 0 ? [0, 0, 0, 0, 0, 0, 0, 0] : [0, 0, 12, 0, 0, 7, 12, 0], w = c < -7 ? .45 : c < 0 ? .55 + .03 * (c + 7) : c === 14 ? .55 : .8;
    for (let j = 0; j < 8; j++) put(t0 + j * e8, x => bajoSinteAV(r - 12 + pat[j], x, e8 * .85, w, seco()));
    /* la batería seca */
    if (c < 0) { for (let j = 0; j < 16; j++) put(t0 + j * s16, x => charlesAV(x, (j % 4 === 0 ? .25 : .12) * (c < -7 ? .7 : 1), false, seco())); if (c >= -4) put(t0, x => bomboAV(x, .6, seco()));
      if (c === -1) { for (let j = 8; j < 16; j++) put(t0 + j * s16, x => tomAV(50 - (j - 8) * 1.5, x, .5 + .04 * (j - 8), seco())); put(t0 + 2 * q, x => platoRevesAV(x, 2 * q, .9)); } }
    else if (c === 14) { for (let j = 0; j < 16; j += 2) put(t0 + j * s16, x => charlesAV(x, .2, false, seco())); put(t0, x => bomboAV(x, .7, seco())); }
    else { const fuerte = c >= 10, B = c >= 15; for (let j = 0; j < 8; j++) { const t = t0 + j * e8; if (j === 0 || j === 3 || (fuerte && j === 5)) put(t, x => bomboAV(x, j ? .8 : 1, seco())); if (j === 4) put(t, x => cajaSecaAV(x, .9));
        if (B && j === 7) put(t, x => cajaSecaAV(x, .35)); if (j === 7) put(t, x => charlesAV(x, .4, true, seco())); }
      for (let j = 0; j < 16; j++) put(t0 + j * s16, x => charlesAV(x, (j % 4 === 0 ? .45 : j % 2 ? .14 : .24) * (fuerte ? 1.15 : 1), false, seco()));
      if (B && (c - 15) % 4 === 0) put(t0, x => platoAV(x, .55, 1.8, seco())); }
    /* el colchón: cuerdas graves al principio; en la segunda parte, el trémolo; el Hammond oscuro a contratiempo */
    if (c >= -7 && c < 0 && c % 2 === 1) put(t0, x => cuerdasMN([40, 47, 54, 55], x, 2 * cp, .45, { atk: 1.5, rel: .5, f: 900 }));
    if (c >= 0 && c < 8 && c % 2 === 0) put(t0, x => cuerdasMN([r - 12, r, ch[1]], x, 2 * cp, .5, { atk: .6, rel: .4, f: 900 }));
    if ((c >= 10 && c < 14) || (c >= 15 && c < 23)) for (const j of [3, 7]) put(t0 + j * e8, x => hammondAV(ch.map(n => n - 12), x, e8 * .8, .45, { reg: '808000000', sucio: .35, dest: seco() }));
    if (c >= 15 && c < 23) put(t0, x => tremoloAV(ch, x, cp, .4, { atk: .2, rel: .2, f: 1700 }));
    if (c === 10 || c === 15 || c === 19) put(t0, x => { metalesAV(ch.map(n => n - 12), x, .25, .8, { sfz: true }); timbalRR(x, .6, r); });
    /* la melodía: el riff a medio tiempo */
    const R = riffA(c); if (R != null) for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== R || (s % 8 >= 4) !== (c % 2 === 1)) continue; const t = t0 + (s % 4) * q, dur = d * q * .95;
      put(t, x => { surf(n, x, dur, .7, d > 1); guitarraAV(n - 12, x, dur, .26, { drive: 3, lp: 2600 }); }); }
    if (c >= 15 && c < 23 && c !== 18) { const p = c < 18 ? c - 15 : c - 19 + 4; for (const [s, n, d] of RAMIRO_B_AV.riff) { if (Math.floor(s / 4) !== p) continue; const t = t0 + (s % 4) * q, dur = d * q * .95;
      put(t, x => { surf(n, x, dur, .72, d > 1); guitarraAV(n - 12, x, dur, .3, { drive: 4, lp: 2800 }); }); } }
    if (c === 23) { RAMIRO_B_AV.sube.forEach((n, k) => put(t0 + k * e8, x => { surf(n, x, e8 * .95, .75, false); cuerdasMN([n - 12, n], x, e8 * .9, .7, { atk: .02, rel: .1 }); })); put(t0, x => redobleAV(x, cp, .2, 1, seco())); put(t0 + 2 * q, x => platoRevesAV(x, 2 * q, 1)); } }
  /* EL ATRIO: el golpe; el pulso, bajito, debajo del «¿Cuánto te queda?»; VACÍO: se corta */
  put(P.atrio, x => { metalesAV([40, 52, 55, 59], x, .5, 1, { sfz: true }); bomboAV(x, 1.1); timbalRR(x, .8, 40); platoAV(x, .7, 2.4); });
  for (let t = P.atrio + cp; t < X.vacio - .05; t += e8) put(t, x => bajoSinteAV(28, x, e8 * .8, .4, seco()));
  for (let t = P.atrio + cp; t < X.vacio - .05; t += q) put(t, x => charlesAV(x, .12, false, seco())); put(P.atrio + cp, x => tremoloAV([40, 47], x, X.vacio - P.atrio - cp, .45, { atk: 1, rel: .1, f: 700 }));
  corteCapaAV(E, 'thriller', X.vacio);
  /* LOS RODEAN: el pulso de la Copia 3 (el tema de la Copia por el bus gris, con cuadros que faltan), el trémolo que crece y el golpe del final */
  const [r0, r1] = X.rodean, pr = ponAV(E, 'rodean'); temaCopia3AV(E, r0, X.golpeFinal, { v: .5, faltan: .22 }); pr(r0, x => { tremoloAV([28, 34, 40, 46], x, X.golpeFinal - r0, .6, { atk: 4, rel: .1, f: 900 }); dronAV(x, X.golpeFinal - r0 + 1, .7, { sube: 1 }); });
  pr(X.golpeFinal, x => { timbalRR(x, 1, 40); metalesAV([28, 40, 47], x, .8, 1.1, { sfz: true }); bomboAV(x, 1.2); platoAV(x, .5, 2.6); cuerdasMN([28, 40], x, 1.6, .9, { atk: .01, rel: 1.4, f: 600 }); }); }
/* EL TEMA DE BLAS (nuevo): la pregunta cuatro veces, con cuatro armonías (sola · cruel · miedo · calida); la voz contesta con el órgano; los recuerdos, con el
   coro de los becarios con la boca cerrada (y el ¿do? de la pregunta, en otra voz, al final de cada uno); los aviones (una
   flauta; cien: las cuerdas y el coro; TRES MIL: el coro entero, «aa», la pregunta en notas largas sobre fa · re menor · si♭ · do); el avión rosa (LINA_T,
   desde-rejilla/src/65_musica.js:10, en caja de música); la ventana (el trémolo en do, la pregunta sin su do) y EL FA; los ¡CREC!, una escala que sube */
function blasTemaAV(E, X) { const B = X.blas, q = B.q, put = ponAV(E, 'blas'), NOTAS = BLAS_SV.mel, hum = () => busAV('humedo');
  B.preguntas.forEach(([t0, tipo], j) => { const A = BLAS_ARM_AV[tipo]; NOTAS.forEach((n, k) => { const t = t0 + k * q, ult = k === 3, d = ult ? q * 3 : q * .95, [bs, ch] = A[k % A.length];
    put(t, x => { mbox(n, x, ult ? .95 : .8); if (tipo === 'calida') pianoAV(n, x, d, .45, { vel: .4 });
      if (tipo === 'sola') { if (k === 0) { pianoAV(bs, x, 4 * q, .5, { vel: .3 }); pad(ch, x, 4 * q, .4); } }
      else if (tipo === 'cruel') { if (k % 2 === 0) pianoAcAV([bs, ...ch], x, 2 * q, .35, { vel: .3, arp: .03 }); }
      else if (tipo === 'miedo') { if (k % 2 === 0) { cuerdasMN([bs - 12, ...ch], x, 2 * q, .55, { atk: .3, rel: .3, f: 1100 }); pianoAV(bs, x, 2 * q, .45, { vel: .3 }); } }
      else { pianoAcAV([bs, ...ch], x, q * (ult ? 3 : 1), .32, { vel: .3, arp: .02 }); cuerdasMN([bs, ...ch], x, q * (ult ? 3 : 1), .45, { atk: .2, rel: .5, f: 1600 }); } }); }); });
  /* la voz contesta: el órgano de la Junta (do menor · la♭ · sol) */
  B.respuestas.forEach(([t, c]) => put(t, x => { hammondAV(BLAS_ARM_AV.voz[c], x, 2.3, .8, { reg: '808604000', lento: true, dest: busAV('catedral') }); hammondAV([BLAS_ARM_AV.voz[c][0] - 12], x, 2.3, .5, { reg: '800000000', lento: true, dest: busAV('catedral') }); }));
  /* los recuerdos: el coro con la boca cerrada sostiene el acorde de cada uno y la pregunta vuelve en otra voz */
  { const t0 = B.dos[3], [, ch] = BLAS_ARM_AV.calida[3]; put(t0, x => coroGospelAV(ch, x, B.ecos[0][0] - t0 + .2, .5, { voc: 'mm', atk: .6, rel: .5 })); }
  B.ecos.forEach(([t0, c, voz], j) => { const [bs, ch] = BLAS_ARM_AV.eco[c], t1 = j + 1 < B.ecos.length ? B.ecos[j + 1][0] : X.aviones.uno, d = t1 - t0, qe = .42;
    put(t0, x => { coroGospelAV(ch, x, d + .2, .42, { voc: j === 3 ? 'oo' : 'mm', atk: .5, rel: .5 }); pianoAV(bs, x, d, .35, { vel: .3 }); });
    /* la pregunta, en otra voz, solo en la última sílaba de cada recuerdo (las líneas van seguidas: la melodía entera tapaba las voces bajitas) */
    put(t1 - .5, x => { const n = NOTAS[3]; if (voz === 'pizz') pizzMN(n, x, .5, .5); else if (voz === 'vibes') vibes(n, x, .9, .45); else if (voz === 'voz') cantaMN(n, x, .6, .35); else mbox(n + 12, x, .3); }); });
  /* los aviones: uno (una flauta que sube), cien (cuerdas y coro «oo»), TRES MIL (todo: el coro «aa», timbales y la pregunta en notas largas) */
  const Av = X.aviones; [77, 81, 84, 89].forEach((n, k) => put(Av.uno + k * .45, x => lead(n, x, .5, .45, 'triangle')));
  put(Av.cien, x => { cuerdasMN([53, 57, 60, 65], x, Av.tresmil - Av.cien + .3, .7, { atk: 1.5, rel: .4 }); coroGospelAV([53, 57, 60, 65], x, Av.tresmil - Av.cien + .2, .5, { voc: 'oo', atk: 1.2 }); });
  const TM = [[41, [53, 57, 60, 65]], [38, [50, 53, 57, 62]], [46, [50, 53, 58, 65]], [48, [52, 55, 60, 64]]], dT = (Av.fin - Av.tresmil) / 4;
  TM.forEach(([bs, ch], k) => { const t = Av.tresmil + k * dT, n = NOTAS[k]; put(t, x => { cuerdasMN([bs - 12, bs, ...ch, n], x, dT + .05, .9, { atk: .25, rel: .4, v0: k ? .6 : 0 }); coroGospelAV([...ch, n], x, dT, .8, { voc: k ? 'aa' : 'oo', a: 'aa', atk: .3 });
    pianoAcAV([bs - 12, ...ch], x, dT, .45, { vel: .55, arp: .02 }); chaTrompetaCV(n, x, dT * .95, .5, { dest: hum(), suave: true }); timbalRR(x, .75, bs); if (k === 0) platoAV(x, .8, 2.6); }); });
  put(Av.tresmil, x => redobleAV(x, 4 * dT - .3, .1, .45));
  /* el avión rosa: el tema de la becaria 47 (la mayor) en caja de música; el pad, muy bajo */
  { const E2 = []; motivo(E2, X.rosa[0] + .1, X.rosa[1] - .05, LINA_T, { v: .55, bass: false }); E2.forEach(([t, f]) => put(t, f)); put(X.rosa[0] + .1, x => pad([57, 61, 64, 69], x, X.rosa[1] - X.rosa[0], .4)); }
  /* la ventana: el trémolo en do (la dominante) y la pregunta sin su do; «No. No es una pregunta.»: la pregunta entera y EL FA */
  put(X.ventana, x => tremoloAV([48, 55, 60, 64], x, B.afirma - X.ventana, .6, { atk: .8, rel: .1, f: 1500 }));
  [77, 81, 79].forEach((n, k) => put(X.ventana + .4 + k * .5, x => mbox(n, x, .7))); NOTAS.forEach((n, k) => put(B.afirma - 4 * .38 + k * .38, x => { mbox(n, x, .75); if (k === 3) pianoAcAV([36, 48, 52, 55, 58], x, .4, .4, { vel: .4 }); }));
  put(B.afirma, x => { pianoAcAV([29, 41, 53, 57, 60, 65, 69], x, 4, .9, { vel: .6, arp: .03 }); coroGospelAV([53, 57, 60, 65, 69], x, 3.8, .9, { voc: 'aa', atk: .12, rel: 1.2 }); cuerdasMN([41, 53, 57, 60, 65, 69, 72], x, 4, 1, { atk: .05, rel: 1.4 });
    timbalRR(x, .9, 41); mbox(77, x, 1); mbox(89, x + .02, .5); campanillaAV(89, x, .5); platoAV(x, .6, 3); });
  /* los ¡CREC!: cada esquina, una nota de la escala de fa que sube (y el acorde de fa, sostenido) */
  const ESC = [65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88, 89]; X.crecs.forEach((t, k) => put(t, x => { pizzMN(ESC[k % ESC.length], x, .9, .4); sonXiloCV(ESC[k % ESC.length] + 12, x, .45); }));
  put(X.crecs[0], x => cuerdasMN([41, 53, 60, 65, 69], x, X.lluvia - X.crecs[0], .55, { atk: .3, rel: .05, f: 2200 })); corteCapaAV(E, 'blas', r2AV(X.lluvia - .02)); }
/* LA PELEA DE LOS BECARIOS, en mayor y épica: el tema de Ramiro en MI MAYOR (aMayorCB; acordes y bajo de musAccionDN o.mayorDesde) con la guitarra surf, la
   trompeta, las cuerdas y EL CORO GÓSPEL («aa»), batería grande y timbales; a la mitad, medio tono arriba (fa mayor: el fa de Blas) con palmas en el dos y el
   cuatro; tres paradas y el acorde final */
function peleaMayorAV(E, X) { const G = X.pelea, a0 = G.a0, q = G.q, e8 = q / 2, cp = G.compas, put = ponAV(E, 'mayor3'), hum = () => busAV('humedo');
  const CHM = [[52, 56, 59], [52, 56, 59], [51, 54, 59], [49, 52, 57]], RZM = [40, 40, 47, 45], BM = [0, 0, 7, 0, 12, 0, 4, 7];
  for (let c = -4; c < 0; c++) { const t0 = a0 + c * cp; for (let j = 0; j < 8; j++) put(t0 + j * e8, x => bajoAV(40, x, e8 * .8, .5 + .1 * (c + 4))); put(t0, x => coroGospelAV([52, 56, 59, 64], x, cp * .98, .25 + .06 * (c + 4), { voc: 'oo', atk: .4 })); }
  const L1 = AVPLA.asisi - .1, L2 = AVPLA.asisiE + .05; put(a0 - 4 * cp, x => redobleAV(x, L1 - (a0 - 4 * cp), .1, .4)); put(L2, x => redobleAV(x, a0 - L2, .4, .8)); put(a0 - cp, x => platoRevesAV(x, cp, .8));   /* el redoble se calla en «¡Becarios! ¡Así sí!» */
  for (let c = 0; c < 14; c++) { const t0 = a0 + c * cp, up = c >= 8 ? 1 : 0, i = c % 4, ch = CHM[i].map(n => n + up), rz = RZM[i] + up;
    for (let j = 0; j < 8; j++) { const t = t0 + j * e8; if (j === 0 || j === 4 || j === 5) put(t, x => bomboAV(x, j === 5 ? .7 : 1)); if (j === 2 || j === 6) put(t, x => { cajaAV(x, .85); if (up) palmasAV(x, 1); }); put(t, x => charlesAV(x, j % 2 ? .4 : .7));
      put(t, x => bajoAV(rz + BM[j], x, e8 * .85, .75)); }
    if (i === 0) put(t0, x => { platoAV(x, c === 0 || c === 8 ? 1.1 : .7); timbalRR(x, .7, rz); });
    put(t0, x => { coroGospelAV(ch.map(n => n + 12), x, cp * .98, up ? .8 : .6, { voc: 'aa', atk: .1, rel: .25 }); cuerdasMN([rz, ...ch], x, cp, .7, { atk: .08, rel: .3, v0: c ? .6 : 0 }); });
    for (const j of [3, 7]) put(t0 + j * e8, x => metalesAV(ch.map(n => n + 12), x, e8 * .9, .8, { sfz: true }));
    for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== i) continue; const t = t0 + (s % 8) * e8, dur = d * e8, m = aMayorCB(n) + up;
      put(t, x => { surf(m, x, dur, .75, d > 1); chaTrompetaCV(m, x, dur * .9, .55, { dest: hum() }); if (up) cuerdasMN([m, m - 12], x, dur * .95, .7, { atk: .03, rel: .15, f: 3200 }); }); } }
  X.golpes.forEach((t, i) => { const c = Math.floor((t - a0) / cp + 1e-6), up = c >= 8 ? 1 : 0; put(t, x => acentoGolpeAV(x, X.golpesK[i], CHM[c % 4].map(n => n + up), .7)); });
  X.paradas.forEach((t, k) => put(t, x => { metalesAV([53, 60, 65, 69], x, .2, 1.2, { sfz: true }); bomboAV(x, 1.1); cajaAV(x, .9); bajoAV(41, x, .2, 1); coroGospelAV([65, 69, 72], x, .25, .7, { voc: 'aa', atk: .02, rel: .1 }); }));
  put(X.final, x => { metalesAV([53, 60, 65, 69, 72], x, 1.1, 1.3, {}); coroGospelAV([65, 69, 72, 77], x, 1.1, 1, { voc: 'aa', atk: .03, rel: .9 }); cuerdasMN([29, 41, 53, 60, 65, 69, 72], x, 1.1, 1.2, { atk: .01, rel: 1.2 });
    bomboAV(x, 1.2); timbalRR(x, 1, 41); platoAV(x, 1.1, 3); surf(77, x, 1, .8, true); }); }
/* LA BOSSA DE BOTONES A DOBLE TIEMPO (BOSSA_BOT_AV): el primer pase, ligero (vibráfono, bajo, aro y charles); el segundo, entero (metales con la melodía, el
   Hammond, bombo a negras); un ding en cada planta que canta y en cada ascensor que llega abajo */
function bossaDobleAV(E, X) { const Bs = X.bossa, J = BOSSA_BOT_AV, hum = () => busAV('humedo');
  const I1 = { mel: (n, at, d, v) => vibes(n, at, Math.max(.35, d * 1.4), .9 * v), bajo: (n, at, d, v) => bajoAV(n - 12, at, d, .6 * v), ac: (ns, at, d, v) => pad(ns, at, Math.min(d, .25) + .05, .3 * v),
    bat: { a: (at, v) => noiseHit(at, .03, { type: 'bandpass', f: 1800, q: 3, vol: .05 * v, dest: AU.bM }), h: (at, v) => charlesAV(at, .3 * v), k: (at, v) => bomboAV(at, .5 * v) } };
  const I2 = { ...I1, mel: (n, at, d, v) => { vibes(n, at, Math.max(.35, d * 1.4), .9 * v); metalesAV([n], at, d * .9, .5 * v); chaTrompetaCV(n - 12, at, d * .9, .35 * v, { dest: hum() }); },
    ac: (ns, at, d, v) => { pad(ns, at, Math.min(d, .25) + .05, .35 * v); hammondAV(ns, at, Math.min(d, .3), .45 * v, { reg: '806600000', perc: true }); }, bat: { ...I1.bat, k: (at, v) => bomboAV(at, .7) } };
  cancionAV(E, J, Bs.a0, Bs.a0, Bs.fin, I1, { forma: [[0, 'A', 0, 8]], capa: 'bossa3' }); cancionAV(E, J, Bs.a0, Bs.a0, Bs.fin, I2, { forma: [[8, 'A', 0, 8]], capa: 'bossa3' });
  for (let k = 0; k < 16; k++) { const t = Bs.a0 + k * Bs.compas; if (k >= 8 && t < Bs.fin) E.push([r2AV(t), x => capaAV('bossa3', () => { for (let j = 0; j < 4; j++) bomboAV(x + j * Bs.q, .6); })]); }
  corteCapaAV(E, 'bossa3', r2AV(Bs.fin + .02)); }
/* el hilo musical del ascensor (la misma bossa, a su tempo, por un altavoz pequeño): Ramiro sube solo */
function muzakAV(E, X) { const M = X.muzak, J = BOSSA_ASC_AV, bo = () => busAV('bocina');
  const I = { mel: (n, at, d, v) => porAV(bo(), () => vibes(n, at, Math.max(.4, d * 1.3), .8 * v)), bajo: (n, at, d, v) => porAV(bo(), () => tri(n - 12, at, d * .9, .6 * v)), ac: (ns, at, d, v) => porAV(bo(), () => pad(ns, at, Math.min(d, .3), .3 * v)),
    bat: { h: (at, v) => porAV(bo(), () => nhat(at, .25 * v)) } };
  cancionAV(E, J, M.a0, M.a0, M.fin, I, { forma: [[0, 'A', 0, 4]], capa: 'muzak' }); corteCapaAV(E, 'muzak', M.fin); }
/* LA PELEA GORDA, COMPLETA (archivos-agua/src/72_musica.js:230, JEFE_M; 48 compases a ♩ ≈ 169, el compás 0 = pelea, el 38 = llama): intro 1 (el ostinato solo,
   en la planta 100, desde que la Copia 3 levanta la vista) · intro 2 (por el cristal, con la lluvia; dentro: el acorde de espías, el golpe) · A (la guitarra
   solista en notas largas que bajan) · A' (+ golpes de Hammond sucio y metales en 3+3+2, timbales, las cuerdas doblan) · B (el riff de Ramiro sobre el
   ostinato; LA COPIA 3 LO TOCA UNA CORCHEA ANTES, en cuadrada y por el bus gris) · B' (medio tono arriba, el coro; ella, una octava abajo y más fuerte: gana)
   · la caída (pisa: 94 %; medio tiempo, pesado) · el respiro (toms, el acorde de espías, el pedal: «¿Enciendo?») · la subida («Hoy sí»: redoble, plato al
   revés y, dos compases antes de la llama, el tutti un tono arriba) */
function gordaEnteraAV(E, X) { const G = X.gorda, a0 = G.a0, cp = G.compas, q = G.q, s16 = q / 4, J = GORDA_AV, put = ponAV(E, 'gorda3'), hum = () => busAV('humedo'), lej = () => busAV('lejos'), gris = () => busAV('gris');
  const sec = c => c < -6 ? 'intro1' : c < 0 ? 'intro2' : c < 8 ? 'A' : c < 16 ? 'A2' : c < 20 ? 'B' : c < 26 ? 'B2' : c < 30 ? 'caida' : c < 34 ? 'respiro' : 'subida', dentro = AVCUP.dentro;
  for (let c = -10; c < 38; c++) { const t0 = a0 + c * cp, s = sec(c), b4 = ((c % 4) + 4) % 4, up = s === 'B2' ? 1 : s === 'subida' && c >= 36 ? 2 : 0;
    const dst = t => s === 'intro1' || t < dentro - .02 ? lej() : AU.bM;
    if (s === 'intro1' || s === 'intro2' || s === 'A' || s === 'A2' || s === 'B' || s === 'B2' || (s === 'subida' && c >= 36)) {
      for (let j = 0; j < 8; j++) { const n = J.bajo[j] + up + (b4 === 3 && j >= 4 ? 2 : 0), t = t0 + j * q / 2; put(t, x => { const d = dst(t); bajoAV(n, x, q * .42, s === 'intro1' ? .7 : .85, d); if (s !== 'intro1' && t >= dentro) bajoAV(n + 12, x, q * .3, .3, d); }); } }
    /* la Copia 3, en la intro: su nota cuadrada, por el bus gris, en el uno y el tres (le faltan cuadros) */
    if (c < -3) for (const j of [0, 2]) if (hsh(c * 4 + j, 671) > .2) put(t0 + j * q, x => porAV(gris(), () => notaCopiaSV(40, x, q * .9, s === 'intro1' ? .4 : .5)));
    if (s === 'intro1') continue;
    if (s === 'intro2') { if (t0 >= dentro - .02 || t0 + cp > dentro) { for (let j = 0; j < 16; j++) { const t = t0 + j * s16; if (t >= dentro) put(t, x => charlesAV(x, j % 4 ? .25 : .5)); } }
      if (c === -4) put(dentro, x => { metalesAV([40, 52, 59, 64], x, .45, 1.1, { sfz: true }); timbalRR(x, .9, 40); bomboAV(x, 1.1); spyChord(x + .2, .55, 3.2); });
      if (c === -1) { for (let j = 8; j < 16; j++) put(t0 + j * s16, x => tomAV(52 - (j - 8), x, .55 + .05 * (j - 8))); put(t0, x => platoRevesAV(x, cp, 1.1)); } continue; }
    if (s === 'caida') { if (c === 26) put(X.pisa, x => { metalesAV([28, 40, 46, 52], x, .6, 1.2, { sfz: true }); timbalRR(x, 1, 34); bomboAV(x, 1.2); platoAV(x, .8, 2.6); cuerdasMN([28, 34, 40], x, 3 * cp, .8, { atk: .02, rel: .8, f: 700 }); });
      for (let j = 0; j < 4; j++) { const t = t0 + j * q; if (t <= X.pisa + .05) continue; put(t, x => { bajoAV(J.bajo[j * 2] - 12, x, q * .8, .8); if (j % 2 === 0) bomboAV(x, .9); else cajaAV(x, .5); }); } continue; }
    if (s === 'respiro') { for (let j = 0; j < 4; j++) put(t0 + j * q, x => tomAV(48 - j * 3 - (c - 30) * 2, x, .7)); if (c >= 32) for (let j = 0; j < 8; j++) put(t0 + j * q / 2, x => cajaAV(x, .25 + (c - 32) * .2 + j * .02));
      if (c === 30) put(t0, x => pad([52, 55, 59, 63, 66], x, 4 * cp, 1.2, 'sawtooth')); for (let j = 0; j < 4; j++) put(t0 + j * q, x => { for (const n of [55, 59, 63, 66]) lead(n + 12, x, q * .6, .16, 'pulse12'); });
      for (let j = 0; j < 4; j += 2) put(t0 + j * q, x => bajoAV(40, x, q * 1.6, .7)); continue; }
    if (s === 'subida' && c < 36) { if (c === 34) put(t0, x => { redobleAV(x, 2 * cp, .2, 1.1); tremoloAV([52, 59, 64, 67, 71], x, 2 * cp, .8, { atk: 2, rel: .1, f: 2600 }); });
      for (let j = 0; j < 8; j++) put(t0 + j * q / 2, x => bajoAV(40, x, q * .4, .6 + .15 * (c - 34))); if (c === 35) put(t0, x => platoRevesAV(x, cp, 1.2)); continue; }
    /* la batería: bombo en 0, 6, 8 (y 14 en los impares); caja en 4 y 12; charles en semicorcheas; plato cada cuatro compases */
    for (let st = 0; st < 16; st++) { const t = t0 + st * s16; if (st === 0 || st === 6 || st === 8 || (c % 2 && st === 14)) put(t, x => bomboAV(x, 1.05)); if (st === 4 || st === 12) put(t, x => cajaAV(x, 1)); put(t, x => charlesAV(x, st % 4 === 0 ? .8 : st % 2 ? .3 : .5)); }
    if (b4 === 0) put(t0, x => platoAV(x, 1, 2.4));
    if (s !== 'A') for (const st of [0, 3, 6]) put(t0 + st * s16, x => { hammondAV([52 + up, 59 + up, 64 + up], x, s16 * 2.2, .9, { reg: '888800000', sucio: .8 }); if (s !== 'B') metalesAV([52 + up, 59 + up, 64 + up], x, q * .35, .8, { sfz: true }); });
    if ((s === 'A2' || c >= 36) && (b4 === 0 || b4 === 2)) put(t0, x => timbalRR(x, .8, [40, 43, 45, 46][((c % 4) + 4) % 4] + up));
    if (s === 'A' || s === 'A2' || c >= 36) { const cc = c >= 36 ? c - 36 : c; for (const [p0, n, d] of J.mel) { if (Math.floor(p0 / 16) !== cc) continue; const t = t0 + (p0 % 16) * s16, dur = d * s16;
        put(t, x => { guitarraAV(n + up, x, dur * .96, .9, { desde: p0 % 32 === 0 ? -2 : 0, vib: 30 }); if (s !== 'A') cuerdasMN([n + up - 12, n + up - 24], x, dur * .95, .8, { atk: .1, rel: .3 }); if (c >= 36) coroGospelAV([n + up - 12, n + up], x, dur * .95, .6, { voc: 'aa', atk: .1 }); }); } }
    else for (const [st, n, d] of RRIFF) { if (Math.floor(st / 8) !== b4) continue; const t = t0 + (st % 8) * q / 2, dur = d * q / 2, nn = n + up;
      put(t, x => { surf(nn, x, dur, .85, d > 1); lead(nn + 12, x, dur * .9, .3, 'pulse'); if (s === 'B2') guitarraAV(nn - 12, x, dur * .95, .45, { drive: 5 }); });
      put(t - q / 2, x => porAV(gris(), () => notaCopiaSV(nn - (s === 'B2' ? 24 : 12), x, dur * .9, s === 'B2' ? .7 : .45))); }
    if (s === 'B2') put(t0, x => coroGospelAV(RCH[b4].map(n => n + 12 + up), x, cp * .98, .55, { voc: 'aa', atk: .12, rel: .25 })); }
  X.golpes.forEach((t, i) => { const c = Math.floor((t - a0) / cp + 1e-6), up = sec(c) === 'B2' ? 1 : 0; put(t, x => acentoGolpeAV(x, X.golpesK[i], [52 + up, 55 + up, 59 + up], .6)); });
  put(X.llama.a, x => { metalesAV([57, 64, 69, 72], x, .5, 1.2, { sfz: true }); platoAV(x, 1, 2.6); bomboAV(x, 1); timbalRR(x, .85, 45);   /* bajado: llegaba a 0,86 de pico */ }); }
/* «MIL GRADOS», remasterizada (MIL_AV): el bajo de pulso en corcheas, ahora bajo eléctrico; los arpegios de 16 bits en semicorcheas; el rasgueo de rumba de
   «Fósforo» en los acordes de la cadencia andaluza; la melodía de jefe en la guitarra saturada con los metales debajo (y su eco); la batería grande con
   palmas; el crepitar como percusión; en la tercera fase, el coro y la melodía doblada arriba. Los colores de la llama (azul, amarilla, blanca) y los barriles
   tienen su golpe; cuando arde la Copia 3, la batería se calla dos compases (sin un ruido); y se corta en seco en el silencio */
function milGradosAV(E, X) { const M = X.mil, put = ponAV(E, 'milgrados', M.a0, M.fin), hum = () => busAV('humedo'), F = M.fases, A = X.arde;
  F.forEach(([f0, fase], i) => { const f1 = i + 1 < F.length ? F[i + 1][0] : M.fin, up = fase - 1, q = 60 / 150 / Math.pow(1.06, fase - 1), e = q / 2, s16 = q / 4;
    for (let bar = 0; ; bar++) { const t0 = f0 + bar * 4 * q; if (t0 >= f1 - .05) break; const ib = bar % 4, r = MIL_AV.bajo[ib] + up, ar = MIL_AV.arp[ib].map(n => n + up + 12), ch = FOSFORO_AV.ch[ib].map(n => n + up), mudo = t0 >= A[0] - .05 && t0 < A[1] - .05;
      for (let k = 0; k < 8; k++) { const t = t0 + k * e, n = r - 12 + (k % 2 ? 12 : 0) + (k === 7 ? 7 : 0); if (!mudo) put(t, x => { bajoAV(n, x, e * .9, .8); tone(NT(n + 12), x, e * .8, .018, 'pulse', null, AU.bM); }); }
      if (!mudo) { put(t0, x => tri(r - 12, x, q * 1.8, .8)); put(t0 + 2 * q, x => tri(r - 12, x, q * 1.8, .7)); }
      for (let k = 0; k < 16; k++) { const t = t0 + k * s16, n = ar[[0, 1, 2, 3, 2, 1][k % 6]] + (fase >= 2 && k % 4 === 3 ? 12 : 0); put(t, x => tone(NT(n), x, s16 * .9, .011, 'pulse12', null, AU.bM)); }
      if (!mudo) { put(t0, x => rasgueoAV(ch, x, .55, 5, 1)); put(t0 + q * 1.5, x => rasgueoAV(ch, x, .35, 1, -1, .18)); put(t0 + 2 * q, x => rasgueoAV(ch, x, .45, 1, 1, .22)); put(t0 + 3 * q, x => rasgueoAV(ch, x, .5, 3, 1, .26)); }
      if (!mudo) for (let k = 0; k < 16; k++) { const t = t0 + k * s16; if (k === 0 || k === 6 || k === 8 || k === 11) put(t, x => bomboAV(x, 1.05)); if (k === 4 || k === 12) put(t, x => { cajaAV(x, .95); palmasAV(x + .004, .8); }); put(t, x => charlesAV(x, k % 4 === 2 ? .7 : k % 2 ? .3 : .45)); }
      if (!mudo && ib === 3) for (let k = 0; k < 4; k++) put(t0 + 3 * q + k * s16, x => cajaAV(x, .45 + k * .14));
      if (!mudo && ib === 0) put(t0, x => platoAV(x, .9, 2));
      if (mudo && t0 < A[0] + 4 * q) put(t0, x => { cuerdasMN([ch[0] + 12, ch[2] + 12, ch[3] + 12], x, A[1] - t0, .6, { atk: .4, rel: .6, f: 3600 }); tremoloAV([ch[0] + 24, ch[1] + 24], x, A[1] - t0, .25, { atk: .8, hz: 13, f: 5000 }); });
      for (let k = 0; k < 16; k++) { const h = hsh(bar * 16 + k + fase * 100, 4.4); if (h > .55) put(t0 + k * s16, x => chasquidoSonAV(x, .4 + .6 * h, bar * 16 + k)); }
      if (fase === 3) put(t0, x => coroGospelAV(ch.slice(1).map(n => n + 12), x, 4 * q * .98, .55, { voc: 'aa', atk: .1, rel: .2 }));
      if (!mudo) for (const [s, n, d] of MIL_AV.mel) { if (Math.floor(s / 8) !== ib) continue; const t = t0 + (s % 8) * e, dd = d * e * .92, m = n + up;
        put(t, x => { guitarraAV(m, x, dd, .8, { drive: 8, vib: 26 }); metalesAV([m - 12], x, dd, .4); if (fase === 3) lead(m + 12, x, dd, .18, 'pulse12'); }); put(t + e * .75, x => guitarraAV(m, x, Math.min(dd, e), .2, { drive: 6 })); } } });
  const Ll = X.llama; [Ll.azul, Ll.amarilla, Ll.blanca].forEach((t, k) => put(t, x => { metalesAV([57 + k, 64 + k, 69 + k], x, .3, .9 + .15 * k, { sfz: true }); platoAV(x, .6 + .2 * k, 1.8); }));
  put(Ll.barriles, x => { bomboAV(x, 1.2); timbalRR(x, 1, 45); metalesAV([45, 57, 64, 69], x, .6, 1.2, { sfz: true }); });
  put(X.consola, x => { metalesAV([57, 64, 69, 72, 76], x, .9, 1.1, {}); platoAV(x, 1, 2); });
  corteCapaAV(E, 'milgrados', r2AV(M.fin - .03)); }
/* LA CAÍDA: el surf de Ramiro, deprisa (♩ = 168: el riff entero en cuatro compases), con batería de persecución, mientras surfean por la fachada */
function surfCaidaAV(E, X) { const S = X.surf, q = 60 / S.bpm, e8 = q / 2, put = ponAV(E, 'surf3', S.a0, S.fin);
  for (let c = 0; c < 5; c++) { const t0 = S.a0 + c * 4 * q, i = c % 4; for (let j = 0; j < 8; j++) { const t = t0 + j * e8; put(t, x => { bajoAV(RBASS[j] + (i === 2 ? -2 : i === 3 ? -4 : 0), x, e8 * .8, .8); charlesAV(x, .5); if (j % 2 === 0) bomboAV(x, .9); else cajaAV(x, .7); }); }
    if (c === 0) put(t0, x => { platoAV(x, 1.1, 2.4); metalesAV([52, 59, 64], x, .3, 1, { sfz: true }); });
    if (c < 4) for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== i) continue; put(t0 + (s % 8) * e8, x => { surf(n, x, d * e8, .85, true); surf(n + 12, x, d * e8 * .9, .3, true); }); } } }
/* EL HILO MUSICAL QUE SE APAGA PARA SIEMPRE (hiloPasoMN, por la bocina de la Torre): cada planta que se apaga se lleva un poco; la cinta baja de tono y de
   tempo; y la megafonía de la Torre se va con su quejido */
function hiloFinAV(E, X) { const [a, b] = X.hilo, e0 = HILO_MN.q / 4, bus = () => busAV('bocina');
  let t = a, s = 0; while (t < b - .02) { const u = clamp((t - a) / (b - a)), k = 1 - .38 * u * u, v = .5 * (1 - .7 * u), tt = t, ss = s, kk = k;
    if (hsh(s, 601) > .2 * u) E.push([r2AV(tt), x => capaAV('hilo3', () => porAV(bus(), () => hiloPasoMN(ss, x, v, kk, 1 / kk, tt)))]); s++; t += e0 / k; }
  E.push([r2AV(b), x => megaOffMN(x)]); }
/* LA CIUDAD QUE SE APAGA: el acorde del hilo musical (do con séptima mayor y novena), sostenido por todas las bocinas de Rejilla; cada manzana que se apaga se
   lleva una voz, de arriba abajo, hasta que no queda ninguna */
function ciudadAcordeAV(E, X) { const VOC = [36, 43, 48, 52, 55, 59, 62, 64, 67, 71, 74], a = X.apagaIni, M = X.manzanas, put = ponAV(E, 'ciudad');
  VOC.forEach((n, j) => { const fin = M[Math.min(M.length - 1, VOC.length - 1 - j)] ?? (a + 10); put(a, x => porAV(busAV('bocina'), () => cuerdasMN([n], x, fin - a, .32, { atk: 1.5, rel: .15, f: 1800 }))); }); }
/* EL ACORDE NUEVO, LIMPIO (mi mayor con novena y oncena aumentada: no ha sonado en toda la serie): las cuerdas que entran despacio, el coro muy lejos, el piano
   que lo dice nota a nota, y una campanilla por estrella; se apaga con la bocina */
function estrellasAcordeAV(E, X) { const a = X.acorde, b = X.apaga, put = ponAV(E, 'estrellas'), AC = [40, 47, 54, 56, 63, 66, 70, 71, 78];
  put(a, x => { cuerdasMN(AC.slice(0, 7), x, b - a, .5, { atk: 3.5, rel: 1.6, f: 2400 }); coroGospelAV(AC.slice(3, 8), x, b - a, .25, { voc: 'oo', atk: 3, rel: 1.6 }); });
  AC.forEach((n, k) => put(a + .5 + k * .9, x => pianoAV(n + 12, x, 5, .24, { vel: .25, dest: busAV('mojado') })));
  X.estrellas.forEach((t, k) => put(t, x => campanillaAV([83, 87, 90, 94, 95, 99, 102, 106, 107][k % 9], x, .4, busAV('mojado')))); }
/* ===================================================================== LAS ESCENAS DEL ACTO III ===================================================================== */
/* LAS DIEZ · el tema del bar; el reloj que no anda; el armero (el vals con los sifones); el equipo; la despedida de Rosa al piano; Fermín y Lina; el siete */
function musDieAV(E, at) { const X = SON_AV.AVDIE;
  barDiezAV(E, X); X.reloj.forEach(t => at(t, x => relojParadoAV(x, .8))); armeroAV(E, X); equipoAV(E, X);
  rosaPianoAV(E, X.rosa[0], X.rosa[1], { v: .48, vel: .9, cuerdas: .25, final: X.rosaFinal }); at(X.cuello, x => cloth(x, .4, .35));
  at(X.fermin, x => { for (let k = 0; k < 8; k++) mbox(k % 2 ? 73 : 72, x + k * .1, .28); }); at(X.vaso, x => { paperFlip(x, .5); noiseHit(x + .1, .1, { type: 'bandpass', f: 1500, q: 1.4, vol: .02 }); });
  at(X.lina, x => { [79, 83, 86, 84, 83, 79].forEach((n, k) => mbox(n, x + k * .26, .5)); pad([67, 71, 74], x, 2.4, .3); });
  const S = X.siete; at(S.llega[0], x => porAV(lejosAV(1400), () => sonSieteDN(x, S.llega[1] - S.llega[0], 1.1), 'bS')); at(S.bocina, x => bocinaSieteAV(x, .7, lejosAV(2200)));
  at(S.freno, x => frenoAireAV(x, .6, lejosAV(3000))); at(S.puerta, x => porAV(lejosAV(2000), () => puertaBusJ(x, .7), 'bS'));
  at(X.mira, x => { relojParadoAV(x, 1); relojParadoAV(x + 1.2, .7); }); E.push([X.fin, x => capaAV('bar3', () => musFinalMQ(x, .7, AU.bM, 72))]); }
/* EL SIETE · el motor, la lluvia en los cristales, el limpiaparabrisas, los baches, el farol de Piloto; el tema de Lina; el silencio del segundo «...Sí.» */
function musSieAV(E, at) { const X = SON_AV.AVSIE, S = AVSIE;
  linaSieteAV(E, X); X.limpia.forEach((t, k) => at(t, x => limpiaAV(x, .7))); X.baches.forEach(t => at(t, x => bacheAV(x, .8)));
  for (let t = S.A + .3, k = 0; t < S.END; k++) { const h = hsh(k, 621), tt = t; if (h > .4 && !(tt > X.silencio[0] && tt < X.silencio[1])) at(tt, x => crepitaAV(x, .3 + .3 * h, k + 1000)); t += .15 + .3 * hsh(k, 623); }
  corteCapaAV(E, 'lina3', X.silencio[0]); }
/* SINERGIA · la calle (la lluvia, el Escáner arriba); el vestíbulo (el arco que pita); EL THRILLER y sus sifones; el atrio; VACÍO; los rodean */
function musSinAV(E, at) { const X = SON_AV.AVSIN, enL = t => X.lentas.some(([a, b]) => t >= a - .01 && t < b - .01);
  at(X.escaner[0], x => escanerSubeAV(x, X.escaner[1] - X.escaner[0], .6)); X.expulsa.forEach(t => at(t, x => sonArcoDN(x, .8))); X.imprime.forEach((t, k) => at(t, x => imprimeGrisAV(x, .65, k)));
  thrillerAV(E, X);
  X.disparosTodos.forEach(([t, quien], i) => { const L = enL(t), fl = t > X.nivel[2][0] ? .7 : 1; at(t, x => psstAV(x, quien === 'copia' ? .85 : 1, { lento: L, flojo: fl, dur: .3 + .06 * hsh(i, 511) })); });
  X.chofs.forEach((t, i) => at(t, x => sonChofDN(x, .65, i + 600))); X.agita.concat(X.agitaCopia).forEach(t => at(t, x => chssAV(x, .9)));
  X.patadas.forEach(([t]) => at(t, x => { sonAireDN(x - .2, .6, 1); kick3(x, .55); })); X.rasgaDos.forEach((t, i) => at(r2AV(t + .03), x => rasgaAV(x, 1.2, 700 + i, 0)));
  X.giros.forEach(t => at(t, x => { whoosh(x - .1, .5, .5, 500, 1800); splash(x + .2, .6); })); X.pfff.forEach((t, k) => at(t, x => pfffAV(x, 1 - .2 * k, k)));
  X.grises.forEach((t, k) => at(t, x => pasoPapelAV(x, .45 + .02 * k, k + 50))); }
/* PLANTILLA · la voz (el órgano bajo, el miedo); EL TEMA DE BLAS; los aviones; el avión rosa; EL FA; los ¡CREC!; LA LLUVIA QUE ENTRA (la música, parada);
   los becarios que bajan; la pelea en mayor, con el coro góspel */
function musPlaAV(E, at) { const X = SON_AV.AVPLA, P = AVPLA;
  E.push([r2AV(P.A + .2), x => capaAV('dron3', () => dronAV(x, X.blas.preguntas[0][0] - P.A + .3, .7, { sube: .5 }))]);
  X.voz.forEach(t => E.push([r2AV(t), x => capaAV('blas', () => { hammondAV([36, 48, 51, 55], x, 2.6, .55, { reg: '808400000', lento: true, dest: busAV('catedral') }); hammondAV([24], x, 2.6, .4, { reg: '800000000', lento: true, dest: busAV('catedral') }); })]));
  blasTemaAV(E, X); at(X.aviones.uno, x => avionSndMN(x, .8)); at(X.aviones.cien, x => sonAvionesDN(x, X.aviones.fin - X.aviones.cien + 1, .8));
  at(X.ventana, x => { nicSV(x, .8); creak(x + .3, .4); }); X.crecs.forEach((t, k) => at(t, x => sonCrecDN(x, .9, k)));
  at(X.lluvia, x => sonLluviaEntraDN(x, 1.1)); X.chofs.forEach((t, k) => at(t, x => sonChofDN(x, .6 + .2 * hsh(k, 631), k + 640)));
  at(X.bajan[0], x => sonPasosMuchosDN(x, X.bajan[1] - X.bajan[0] + 2, .6, true, 13)); at(X.bajan[0] + 1, x => sonMurmulloBecasDN(x, X.bajan[1] - X.bajan[0], .7, 140));
  peleaMayorAV(E, X); peleaSonAV(E, { golpes: X.golpes, golpesK: X.golpesK, golpesCopia: X.golpesCopia, rasgas: X.rasgas, rasgasTipo: X.rasgasTipo, plafs: [] }, { copia: true, v: .65 });
  X.golpesBec.forEach(([t, tipo], k) => at(t, x => { if (tipo === 'caja') boxThud(x, .7); else if (tipo === 'paraguas') { whoosh(x - .15, .2, .4, 600, 2200); thump(x, .3, 230); cloth(x, .2, .4); } else { noiseHit(x, .05, { type: 'bandpass', f: 1900, q: 1.2, vol: .1 }); papelJ(x + .02, .2, .4); thump(x, .2, 300); } }));
  X.chofs2.forEach((t, k) => at(t, x => sonChofDN(x, .6, k + 680))); }
/* PROTOCOLO 7 · la sirena roja; las persianas de acero; LA BOSSA DE BOTONES A DOBLE TIEMPO y sus dings; las persianas que suben; los tres mil, en fila; «Por
   aquí»; el silencio de «Con ellos. Por favor.»; la esquina; el ascensor, con su hilo musical */
function musPr7AV(E, at) { const X = SON_AV.AVPR7, R = AVPR7, Sr = X.sirena;
  for (let t = Sr.a; t < Sr.b - .2; t += Sr.periodo) at(t, x => sirenaRojaAV(x, .9, 1.0)); X.persianas.forEach((t, k) => at(t, x => persianaAceroAV(x, 1 - .06 * k)));
  E.push([r2AV(R.A + .3), x => capaAV('dron3', () => dronAV(x, R.sesaleE - R.A, .6, { sube: .8 }))]);
  at(r2AV(R.sesale - .4), x => { thump(x, .3, 160); noiseHit(x, .04, { type: 'bandpass', f: 2200, q: 2, vol: .06 }); tone(1200, x + .05, .3, .006, 'square', 1900); });   /* Botones se enchufa al cuadro */
  bossaDobleAV(E, X); X.dings.forEach((t, k) => at(t, x => timbreBotonesAV(x, k === 4 ? 1.1 : .8))); X.pantalla.forEach(([t], k) => { if (k >= 5) at(t, x => timbreBotonesAV(x, .45)); });
  X.abren.forEach((t, k) => at(t, x => persianaAceroAV(x, .75, true))); at(X.pasos[0], x => sonPasosMuchosDN(x, X.pasos[1] - X.pasos[0], .8, true, 17));
  at(r2AV(X.poraqui + 1.3), x => { notaCopiaSV(62, x, .3, .5); notaCopiaSV(67, x + .3, .5, .5); });
  at(X.esquina, x => { nicSV(x, .7); nicSV(x + .25, .5, 1.1); }); X.crepita.forEach((t, k) => at(t, x => crepitaAV(x, .6, k + 1100)));
  at(X.ascensor, x => timbreBotonesAV(x, .7)); at(X.puertas[0], x => sonAscensorCierraDN(x, .8)); muzakAV(E, X); at(X.sube[0], x => subeAscensorAV(x, X.sube[1] - X.sube[0] + 1.2, .9)); }
/* PLANTA 100 · el ascensor llega; el Club a oscuras (el miedo); el teléfono de la barra (Clavija); el espejo de botellas; LA MÁQUINA (el acorde y la cinta);
   el diálogo tú a tú sobre el órgano de la Junta; «¿Por qué?»: nada; «Para que nada cambie.»; «Todo cambia.» (el acorde de Ramiro); «No consta.» (el órgano
   entero); la Copia 3 levanta la vista: empieza LA PELEA GORDA; su Cuec */
function musCieAV(E, at) { const X = SON_AV.AVCIE, C = AVCIE, cat = () => busAV('catedral');
  at(X.llega, x => { thump(x, .3, 110); timbreBotonesAV(x + .15, .6); }); at(X.puertas[0], x => noiseHit(x, X.puertas[1] - X.puertas[0], { type: 'bandpass', f: 700, f2: 1100, q: 1, vol: .04, atk: .2 }));
  E.push([r2AV(X.puertas[1]), x => capaAV('dron3', () => dronAV(x, X.maquina - X.puertas[1] + .5, .75, { sube: .4 }))]);
  X.telefono.forEach((t, k) => at(t, x => timbreTelefonoAV(x, .7 - .1 * k))); at(X.descuelga, x => { noiseHit(x, .03, { type: 'bandpass', f: 1500, q: 2, vol: .06 }); thump(x, .12, 260); });
  at(X.espejo[0], x => espejoBotellasAV(x, X.espejo[1] - X.espejo[0], 1));
  at(X.maquina, x => { clicCabezalAV(x - .2, .9); capaAV('cien3', () => { hammondAV([36, 48, 51, 55, 60, 63], x, 5, .9, { reg: '868808060', lento: true, dest: cat() }); hammondAV([24], x, 5, .6, { reg: '800000000', lento: true, dest: cat() }); timbalRR(x, .8, 36); gong(x); }); });
  at(X.bobinas[0], x => bobinasAV(x, X.bobinas[1] - X.bobinas[0], .9)); X.clics.forEach(t => at(t, x => clicCabezalAV(x, .6)));
  organoJuntaAV(E, X.organo.slice(1), { v: .5, reg0: 1, paso: 1 });
  at(X.nadacambie, x => capaAV('cien3', () => { hammondAV([36, 48, 51, 55, 60], x, 2.4, .8, { reg: '868808060', lento: true, dest: cat() }); hammondAV([24], x, 2.4, .6, { reg: '800000000', lento: true, dest: cat() }); }));
  at(X.spy, x => capaAV('cien3', () => spyChord(x, .4, 1.3)));
  at(X.noconsta, x => capaAV('cien3', () => { hammondAV([36, 48, 51, 55, 60, 63, 67, 72], x, 1.8, 1.1, { reg: '888808080', lento: true, dest: cat() }); timbalRR(x, 1, 36); timbalRR(x + .02, .7, 43); thump(x, .5, 50); platoAV(x, .6, 2.6); }));
  at(X.cuec3, x => cuecSecoAV(x, 1)); }
/* LA CÚPULA · LA PELEA GORDA COMPLETA y la pelea; la consola; el farol; «MIL GRADOS»; el fuego; la Copia 3 arde; la Copia; el depósito; UN SEGUNDO DE SILENCIO;
   la explosión; la voz que muere; el depósito revienta; la caída; el Gran Sifón con su vals, en mayor */
function musCupAV(E, at) { const X = SON_AV.AVCUP, K = AVCUP;
  gordaEnteraAV(E, X);
  X.golpes.forEach((t, i) => { const k = X.golpesK[i]; at(r2AV(t - .22), x => sonAireDN(x, .55, Math.min(2, k))); at(t, x => golpeTipoAV(x, k, X.aciertos[i] ? .8 : .4, 'ramiro', i + 400)); });
  X.golpes3.forEach((t, i) => { at(r2AV(t - .2), x => sonAireDN(x, .5, Math.min(2, X.golpes3K[i]))); at(t, x => golpeTipoAV(x, X.golpes3K[i], .7, 'gris', i + 300)); });
  X.rasgas.forEach((t, i) => at(t, x => rasgaAV(x, .9, i + 800, X.rasgasTipo[i % X.rasgasTipo.length]))); X.cristal.forEach((t, i) => at(t, x => cristalGolpeAV(x, .75 - .04 * i))); X.levanta.forEach(t => at(t, x => cloth(x, .35, .4)));
  at(X.pisa, x => pisaPapelAV(x, 1.2)); X.pct.forEach(([t, p]) => at(t, x => pctBeepAV(x, p)));
  at(X.farol[0], x => farolRuedaAV(x, X.farol[1] - X.farol[0], 1)); at(X.abre, x => { noiseHit(x, .02, { type: 'bandpass', f: 2600, q: 3, vol: .05 }); creak(x + .05, .3); for (let k = 0; k < 6; k++) crepitaAV(x + .2 + k * .06, .9, k + 1200); });
  at(X.llama.a, x => llamaCorreAV(x, X.llama.barriles - X.llama.a, 1)); at(X.llama.barriles, x => { prendeAV(x, 1); prendeAV(x + .6, .7); });
  milGradosAV(E, X);
  at(X.moja.sale, x => { noiseHit(x, .15, { type: 'highpass', f: 3500, vol: .05 }); cloth(x, .3, .5); }); at(X.moja.vuelve, x => { splash(x, .7); for (let k = 0; k < 8; k++) gotaSV(x + .2 + k * .17, .3); });
  at(X.salta, x => { whoosh(x - .2, .4, .8, 400, 2200); prendeAV(x + .15, .55); }); at(X.salta3, x => whoosh(x - .2, .4, .6, 450, 2400));
  at(X.cuec3, x => cuecSecoAV(x, .6, { p: .8, d: .32 })); at(X.puerta, x => { thump(x, .18, 130); creak(x + .1, .3); });   /* el pico de la película (0,78–0,90 según el ruido): un poco más bajo */
  for (let t = X.calor[0], k = 0; t < X.calor[1]; k++) { const tt = t; at(tt, x => nicSV(x, .45, .9 + .2 * hsh(k, 641))); t += .5 + .5 * hsh(k, 643); }
  at(X.plaf, x => zambullidaAV(x, 1)); at(X.cierra, x => { noiseHit(x, .03, { type: 'bandpass', f: 2400, q: 3, vol: .06 }); thump(x, .15, 280); tone(3200, x, .3, .006, 'sine'); });
  /* después del silencio: la explosión; la flor de chispas (una lluvia de notas que caen) y el acorde que queda */
  at(X.explosion, x => explosionTintaAV(x, 1)); X.cristales.forEach((t, k) => at(t, x => cristalGolpeAV(x, .4 - .05 * k)));
  const pc = ponAV(E, 'chispas3'); for (let k = 0; k < 28; k++) pc(X.explosion + .5 + k * .13, x => mbox(100 - k * .9 - (k % 3) * 2, x, .3 * (1 - k / 32)));
  pc(r2AV(X.explosion + 1.2), x => { cuerdasMN([40, 47, 52, 56, 59], x, X.bobinas[0] - X.explosion - .6, .5, { atk: 1.5, rel: 1.5, f: 1800 }); coroGospelAV([52, 56, 59, 64], x, X.bobinas[0] - X.explosion - 1, .3, { voc: 'oo', atk: 2, rel: 1.4 }); });
  for (let t = X.chispas[0], k = 0; t < X.chispas[1]; k++) { const tt = t; at(tt, x => crepitaAV(x, .5 + .5 * hsh(k, 651), k + 1300)); t += .06 + .25 * hsh(k, 653) + .02 * k * .05; }
  /* la voz que muere: las bobinas, cada vez más despacio; luego el cabo de la cinta, que golpea cada vez menos */
  at(X.bobinas[0], x => bobinasAV(x, X.bobinas[1] - X.bobinas[0], 1.1, { muere: true })); X.cintaSuelta.forEach((t, k) => at(t, x => flapCintaAV(x, .8 - .02 * k)));
  pc(X.bobinas[0], x => dronAV(x, K.nadie - X.bobinas[0] + 2, .45, { sube: 0 }));
  at(X.deposito.cruje, x => depositoAV(x, 1)); at(X.caen[0], x => caidaAV(x, X.caen[1] - X.caen[0] + .4, 1)); surfCaidaAV(E, X);
  const Sv = X.sifon; at(Sv.recoge, x => recogeSifonAV(x, 1)); { const E2 = [], V = Sv.vals; temaCondeCB(E2, V.a0, V.fin, { v: .85, mayor: true, cuerdas: true }); E2.forEach(([t, f]) => E.push([r2AV(t), x => capaAV('conde4', () => f(x))]));
    E.push([r2AV(V.a0 + 4 * V.compas - .02), x => capaAV('conde4', () => { copasSndCB([64, 68, 71, 76], x, .9, .05); contrabajoCB(28, x, 2, 1); pad([52, 56, 59, 64], x, 2.6, .6); psshCB(x + .3, .8, .25); })]); }
  for (let t = Sv.recoge + .5, k = 0; t < K.END; k++) { const tt = t; at(tt, x => bubbles(x, .4, .25)); t += .9 + .6 * hsh(k, 661); } }
/* REJILLA, SOLA · el hilo musical que se apaga con la Torre; las plantas; el derrumbe; ¡Ding!; la ciudad que se apaga manzana a manzana; la gente gris; los
   sietes; deja de llover; el acorde nuevo y las estrellas; la última bocina; el silencio */
function musSolAV(E, at) { const X = SON_AV.AVSOL;
  hiloFinAV(E, X); X.plantas.forEach((t, k) => at(t, x => breakerAV(x, .9 - .02 * k, k))); at(X.derrumbe[0], x => derrumbeAV(x, X.derrumbe[1] - X.derrumbe[0], 1)); at(X.ding, x => timbreBotonesAV(x, 1));
  ciudadAcordeAV(E, X); X.manzanas.forEach((t, k) => at(t, x => porAV(lejosAV(1600), () => breakerAV(x, .9, k + 40), 'bS')));
  at(X.gente[0], x => sonMurmulloGrisDN(x, X.gente[1] - X.gente[0] + 2, .5)); X.puertas.forEach((t, k) => at(t, x => porAV(lejosAV(1500), () => doorSlam(x, .25), 'bS')));
  X.sietes.forEach((t, k) => { at(t, x => porAV(lejosAV(1300), () => sonSieteDN(x, 3.6, .9 - .1 * k), 'bS')); at(r2AV(t + 1.6), x => frenoAireAV(x, .5, lejosAV(2600))); }); X.bocinas.forEach(t => at(t, x => bocinaSieteAV(x, .5, lejosAV(2000))));
  X.gotas.forEach((t, k) => at(t, x => gotaP(x, .5 - .04 * k))); estrellasAcordeAV(E, X);
  at(X.marquesina, x => { noiseHit(x, .02, { type: 'bandpass', f: 2200, q: 3, vol: .05 }); thump(x, .1, 160); }); X.chispas.forEach((t, k) => at(t, x => chispaBateriaAV(x, .7, k)));
  at(X.apaga, x => megaOffMN(x)); }
/* ===================================================================== LOS GANCHOS ===================================================================== */
function eventos3AV(E, at) { const parte = (n, fn) => { try { fn(E, at); } catch (e) { console.warn('música · ' + n, e); } };
  parte('voces3', voces3AV); parte('AVDIE', musDieAV); parte('AVSIE', musSieAV); parte('AVSIN', musSinAV); parte('AVPLA', musPlaAV); parte('AVPR7', musPr7AV); parte('AVCIE', musCieAV); parte('AVCUP', musCupAV); parte('AVSOL', musSolAV); }
/* los lechos nuevos: el motor del siete, el zumbido del Escáner, la máquina de cinta, el fuego y la cascada */
function arranque3AV() { const ac = AU.ac;
  const tonal = (nombre, parciales, f, tipo = 'lowpass', q = .7, lfo) => { const g = ac.createGain(), fl = ac.createBiquadFilter(); g.gain.value = 0; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; fl.connect(g); g.connect(AU.amb);
    parciales.forEach(([fr, k, w], i) => { const o = ac.createOscillator(), og = ac.createGain(); o.type = w || 'sine'; o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(fl); o.start(0);
      if (lfo) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = lfo[0] * (1 + .13 * i); lg.gain.value = fr * lfo[1]; l.connect(lg); lg.connect(o.frequency); l.start(0); } }); AU.bedL[nombre] = { g, fl }; };
  tonal('motor3', [[58, 1, 'sawtooth'], [87, .35, 'square'], [116.5, .25, 'sawtooth']], 260, 'lowpass', 1.1, [.31, .03]);
  tonal('escaner3', [[60, 1, 'sawtooth'], [120, .45, 'square'], [180.4, .25, 'sawtooth'], [1860, .02]], 520, 'lowpass', .9, [.07, .004]);
  tonal('cinta3', [[50, .8, 'sawtooth'], [100, .4], [150.3, .2]], 340, 'lowpass', .8, [1.3, .01]);
  auBed('cintaSiseo3', AU.white, 'highpass', 6200, .5); auBed('fuego3', AU.brown, 'lowpass', 420, .7); auBed('llamas3', AU.white, 'bandpass', 1700, .6); auBed('cascada3', AU.white, 'bandpass', 900, .5); }
/* lo que cambia con el tiempo (después de filmBedsAV, que ya ha puesto cada lecho según el lugar): el Escáner que sube; la cinta; el fuego; deja de llover; los
   silencios totales */
function lechos3AV(t, n, P) { if (t < AVDIE.A - 1) return; const K = AVCUP, Ls = AVSOL, S = SON_AV;
  /* EL AGACHE, SOSTENIDO: la música no vuelve hasta medio segundo después de la última letra (las de «bajito» se quedaban debajo de la vuelta); y los
     efectos se apartan un poco más que en el resto de la película */
  if (t < Ls.END && MUS_AV.duck) { const mudo = S.mudos.some(([a, b]) => t >= a && t < b), ha = hablaAV(t + .1), sigue = !ha && hablaAV(t - .5, .6);
    if (!mudo && sigue) MUS_AV.duck.gain.setTargetAtTime(AGACHE_AV[P] ?? AGACHE_AV.def, n, .09); if (MUS_AV.duckS && (ha || sigue)) MUS_AV.duckS.gain.setTargetAtTime(.38, n, .08); }
  /* el Escáner: desde la calle se oye arriba; en la cúpula, sube con el porcentaje */
  let es = 0; if (P === 'calleTorre') es = .0025; else if (P === 'tejadoFuera') es = .003; else if (P === 'cupula') es = t < K.llama ? .004 + .004 * clamp((t - K.dentro) / (K.llama - K.dentro)) : .009;
  bedSet('escaner3', es, n, .4);
  /* la máquina de cinta: desde que se abre el espejo; en la cúpula ya no; en la planta 100 que arde, se muere con la voz */
  let ci = 0; if (P === 'cien3' && t >= AVCIE.empuja + 1) ci = .003; else if (P === 'cienArde') ci = .003 * (1 - clamp((t - K.muere1) / (K.muere3E + .8 - K.muere1)));
  bedSet('cinta3', ci, n, .3); bedSet('cintaSiseo3', ci * .5, n, .3);
  /* el fuego: nada hasta que prende la tinta; crece con la llama; después de la explosión, lo que queda; en la planta 100, las bobinas */
  let fu = 0, ll = 0; if (t >= K.llama && t < K.silencio) { const u = clamp((t - K.llama) / 6); fu = .006 + .014 * u; ll = .003 + .006 * u; if (t > K.salta) { fu = .02; ll = .009; } }
  else if (t >= K.explosion && t < K.bobinas) { const u = clamp((t - K.explosion) / 8); fu = .026 * (1 - .5 * u); ll = .011 * (1 - .4 * u); } else if (t >= K.bobinas && t < K.deposito) { fu = .011; ll = .006; }
  else if (t >= K.deposito && t < K.caen) { fu = .006 * (1 - clamp((t - K.deposito) / 3)); }
  bedSet('fuego3', fu, n, .25); bedSet('llamas3', ll, n, .25);
  /* deja de llover (Rejilla, sola): la lluvia de 1 a 0 en SON_AV.AVSOL.lluvia */
  if (t >= Ls.A && t < Ls.END) { const [a, b] = S.AVSOL.lluvia, k = 1 - sm((t - a) / (b - a)); for (const x of ['lluMedia', 'lluClara', 'lluSorda', 'lluPlast']) bedSet(x, ((AMB_AV[x] || {})[P] ?? 0) * k, n, .3); }
  /* LOS SILENCIOS TOTALES: el segundo antes de la explosión (nada: ni lluvia, ni fuego) y el final de Rejilla */
  const tot = t >= K.silencio && t < K.explosion, fin = t >= S.AVSOL.silencio[0];
  if (tot || fin) { for (const x in AU.bedL) bedSet(x, fin && x === 'hiss' ? .0006 : 0, n, tot ? .03 : .8); if (MUS_AV.duckA) MUS_AV.duckA.gain.setTargetAtTime(tot ? 0 : .5, n, tot ? .02 : .5); } }
GANCHOS_AV.eventos.push(['acto III', eventos3AV]); GANCHOS_AV.init.push(arranque3AV); GANCHOS_AV.lechos.push(lechos3AV);
