/* =====================================================================
   ALTA VOZ · EL SONIDO DEL EPÍLOGO Y LA CANCIÓN FINAL, «LO QUE NO SE APAGA» (24:19–32:30) · agente C4
   Va detrás de 65_musica.js (C) y 67_musica3.js (C3) y usa su infraestructura tal cual: los buses (busAV: 'humedo', 'mojado', 'catedral'… con LA SALA
   LARGA de C), las capas (capaAV y CAPA_AV: el nivel de cada pieza sin tocar sus notas), el agache (MUS_AV.duck), los lugares (SON_AV.lugares), los
   silencios (SON_AV.mudos) y los instrumentos de C (pianoAV, coroGospelAV, hammondAV, guitarraAV, la batería grande, bajoAV, cuerdasMN…). Se engancha
   por GANCHOS_AV, como C3: eventos (eventos4AV), arranque (arranque4AV) y lechos (lechos4AV).
   · POR LA MAÑANA (AVPOR): el amanecer en la plaza (pájaros, la fuente, el reloj del Ayuntamiento que da LAS SIETE mientras llegan LOS SIETES) · los
     sietes que llegan y frenan · los pasos de cientos de becarios que bajan, con sus cajas · Ramiro, el último · el farol en el banco · EL ABRAZO: entra
     EL VALS DE ROSA Y RAMIRO (valsNC, VALS_NC: la melodía no se toca) al piano de balada, en mi mayor; la segunda vuelta, con cuerdas que lo cantan ·
     Piloto vuelve a su ventanita: su motivo en caja de música (mi · sol# · si · mi) y su crepitar · LAS PUERTAS QUE SE ABREN UNA A UNA, cada una una
     campanilla que sube por el acorde, a tiempo de vals · las tijeras de Lina y el sello de Beige, en los tiempos del vals · el acorde final con la
     campana de Severino (doy fe).
   · UN MES DESPUÉS (AVIMP): EL SWING DE TEO Y VALERIA (swingOC de «Vive y deja arder», datos copiados: SWING_AV4) con el tema de Valeria (VALERIA_AV) como
     segunda parte, a ♩ = 112, en fa mayor: vibráfono, contrabajo que camina, escobillas, piano a contratiempo; y LA PERCUSIÓN ES EL RELOJ DE SEVERINO,
     relajado (tic en el uno y el tres, tac en el dos y el cuatro); cuando se sienta, de vacaciones, el tictac va a la mitad · las persianas · el
     rodillo de pintura · la pala, el árbol y el riego · la campanilla de la puerta de Molienda · la cafetera · la silla · la taza · los tipos de Cícero
     en las negras · la prensa en el acorde final.
   · LAS DIEZ Y UNO (AVBAR): EL TEMA DEL BAR (TEMASON_MQ, «Panorama para mordisquear») SOLO AL PIANO DE BALADA, MUY BAJO: los acordes de novena por debajo
     del monólogo; la melodía solo asoma en los huecos (nunca bajo una letra) y deja los silencios largos en silencio · «No se controla.»: nada · «Se
     cuida.»: un acorde cálido (la bemol con séptima mayor) · los dos vasos que deslizan (el grande y el dedal) · el guiño del tema y el acorde de
     «casi sonríe» (do menor con sexta y novena) · UN SEGUNDO DE SILENCIO TOTAL · EL TAC DEL MINUTERO, seco, sin sala · el reloj que anda por primera
     vez: tic… tic…, uno por segundo; ESE TIC ES EL PULSO DE LA CANCIÓN: sigue en la intro · Tequila narra sobre sus acordes; en «...las once», por
     primera vez, el acorde de do MAYOR.
   · «LO QUE NO SE APAGA» (AVFIN): mi mayor, 4/4, ♩ ≈ 64 (ver la rejilla abajo). Una balada de piano que crece SUMANDO CAPAS hasta la catarsis y se
     deshace. Sin palabras: la voz solista es un «oh» (vozOhAV4: glotis por cuatro formantes, portamento, vibrato tarde, falsete arriba).
       intro       piano solo latiendo en corcheas (Mi · La/Mi); asoma la cabeza del tema de Rosa (si · mi · fa# · sol#); el tic del bar, que se va
       estrofa1    + la voz, grave, con el tema de Rosa en 4/4 (Mi · La/Mi · Mi · Si/Mi · Do#m7 · La · Mi/Sol# · Si4 Si); cuerdas muy bajas desde el 5.º
       estribillo1 la voz sube: el MOTIVO DE PILOTO (mi · sol# · si · mi) como cabeza (La · Mi/Sol# · Do#m7 · Si4 Si · La · Fa#m7 · Si7sus4 Si7 · Mi);
                   + cuerdas; el motivo en caja de música al cerrar
       estrofa2    + bajo y batería suave (bombo, aro, charles); calderón en Si7sus4
       hola        PIANO SOLO (hablan): Si7sus4… y EN «manos» (1748,28) EL ACORDE QUE RESUELVE: mi mayor con novena, el mi grave
       puente      Mim · Re/Fa# · Do · Do (el riff de Ramiro, que bajaba) y DO · RE · DO · RE que suben, con órgano Hammond, el coro con la boca cerrada,
                   timbales, toms, el redoble y el plato al revés que se cortan EN 1782. La voz se queda en un mi agudo que, al llegar, ES el Mi
       estribillo2 1782: EL MI. EL CORO GÓSPEL Y LA BATERÍA GRANDE ENTRAN A LA VEZ (Piloto enciende la farola). El coro canta el motivo de Piloto; la voz,
                   arriba; órgano, cuerdas, bajo
       solo        LA GUITARRA SOLISTA (La · Mi/Sol# · Fa#m7 · Si4 Si · Do#m7 · La · DO · RE) que acaba gritando en el mi agudo del clímax
       climax      todo a la vez y las palmas de todo el pueblo; la voz en falsete (hasta el si5) y EL MANTRA: DO · RE · MI, dos veces; el coro contesta mi ·
                   sol# · si
       coda        Do · Re · Mi otra vez, sin batería: el coro sostiene, timbales y platos que crecen; la última frase de la guitarra; la voz baja
       apaga       sobre un pedal de mi (Mi · Do/Mi · Re/Mi · Mi · La/Mi · Si4/Mi): se van la guitarra y la voz, el bajo, el órgano, las cuerdas, el coro y
                   el pulso del piano, uno por compás (SON_AV.AVFIN.apagan), ritardando; el motivo de Piloto en caja; el último acorde y la cola de la sala
       cartel      silencio: el neón que se enciende y zumba, y el crepitar de Piloto (la farola, encendida)
     Lo que no se toma de «Sign of the Times»: ni su melodía, ni sus acordes, ni su tonalidad, ni su letra. Lo que sí: la paciencia, el piano de himno, la
     sala grande, el coro que entra tarde, la guitarra que llora, el mantra y el final que se deshace.
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS, picos, envolvente) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
/* ===================================================================== LOS INSTANTES DEL EPÍLOGO (para G1, G2 y G3) =====================================================================
   SON_AV.AVPOR … SON_AV.AVFIN (segundos de película). LOS NOMBRES NO CAMBIAN; si se mueve un tiempo, se mueve aquí. Se leen AL DIBUJAR (este módulo va
   después de las escenas), con guarda y respaldo:  const S = (typeof SON_AV !== 'undefined' && SON_AV.AVFIN) || {};  const C = S.compases || [...];
   [de, a] = un tramo · [t…] = instantes · { a0, q, compas, … } = la rejilla de una pieza (a0, su compás 0; q, la negra; compas, lo que dura un compás).
   NÚMERO = un instante; [t…] = una lista de instantes; [de, a] = un tramo. Los que vienen en el contrato (PRODUCCION.md, «C4 · lo que publica») son NÚMEROS salvo
   persianas, puertas, tijeras, compases y golpes (listas).
   AVPOR · campanadas [7] (el reloj del Ayuntamiento da las siete, lejos) · sietes [3] (cada siete empieza a llegar: frenos − 2,8) · frenos [3] (el freno de
     aire: se paran) · puertasBus [3] (se abren: frenos + 0,45) · bajan (empiezan a bajar cientos de becarios, con sus cajas) · bajanHasta · ramiro (baja el
     último) · cierra [de, a] (la puerta del primer siete se cierra: pff) · seVa (el primer siete arranca hacia la izquierda; a los 3 s ya casi no se oye) ·
     pasosRamiro [t…] · farol (lo suelta en el banco) · ABRAZO (el abrazo: AQUÍ ENTRA EL VALS) · aprieta (ella le aprieta la gabardina) · vals
     { bpm, q, compas, a0 (= abrazo), compases (24: dos vueltas de 12), fin } · farolAbre (Teo levanta la tapa del farol) · horno (PILOTO SALTA A SU VENTANITA:
     su motivo en caja, en las negras del vals) · puertas [4] (CADA PUERTA, en una negra del vals: puertasQuien = hotel · molienda (con su campanilla) · bar ·
     ayuntamiento; cada una, una campanilla que sube por el acorde) · entran [de, a] (los pasos de los becarios que entran) · tijeras [3] (cada corte de
     Lina) · sello (el golpe del sello de Beige) · fin (el acorde final, con la campana de Severino).
   AVIMP · swing { bpm, q, compas, a0 (= persianas), compases (22), fin } · persianas [4] (cada una empieza a subir) · persianasArriba [4] (el tope) · pintura
     (la primera pasada del rodillo) · pinceladas [2] · notaria [3] (¡PAM! ¡PAM! ¡PAM!: los tres sellos, en negras) · palas [3] (Hortensia cava) · arbol (el
     cepellón entra en el hoyo) · tierra [2] · riego (Pipa empieza a regar) · riegoFin · ayuntamiento (Severino sale: la puerta) · pasos [t…] (con la maleta)
     · campanilla (la de la puerta de Molienda) · cafetera · silla (se sienta en la cuarta: desde aquí el tictac del swing va a la mitad) · taza (la deja en
     el plato) · componen (el primer tipo) · tipos [8] (cada tipo en el componedor, en las negras) · prensa (el golpe de la prensa, en el acorde final) · fin.
   AVBAR · piano { q, compas, a0, fin } (el tema del bar, solo piano) · posavasos (Paz deja a Artabán) · pasosPaz [t…] · sillaPaz · vasos [empuja, para el
     dedal, para el vaso] (Tequila los desliza a la vez; el dedal frena antes) · intentos [2] (el segundero que lo intenta y no da el tac: el reloj parado de
     «Las diez») · sonrie (el acorde de «casi sonríe») · silencio [de, a] (UN SEGUNDO SIN NADA) · TAC (EL MINUTERO: la aguja grande salta a las diez y
     uno) · reloj [t…] (tic… tic…: el reloj anda, uno por segundo; sigue en SON_AV.AVFIN.tics, porque es el pulso de la canción) · narra [[t, acorde]…] ('m'
     do menor con novena; 'M' DO MAYOR, en la palabra «once»).
   AVFIN · secciones { intro, estrofa1, estribillo1, estrofa2, hola, puente, estribillo2, solo, climax, coda, apaga, cartel: [de, a] } (LAS DE LA TABLA DE
     PRODUCCION.md, exactas) · compases [t…] (TODOS LOS INICIOS DE COMPÁS, 73: corta ahí, nunca a mitad de frase) · compasesSec { sección: [t…] } · negras
     [t…] (todos los tiempos) · golpes [t…] (LOS ACENTOS GRANDES: 1782 el primero = la farola; 1812, 1842, los dos «MI» del mantra (1864,8 y 1876,2), 1880) ·
     manos (el acorde que resuelve) · farola (= 1782) · tics [t…] (el reloj del bar, que se va en la intro) · piloto [3] (el motivo de Piloto en caja: al
     cerrar los dos estribillos y al apagarse) · apagan [[t, capa]…] (cada capa que se va: LAS LUCES QUE SE APAGAN UNA A UNA; la de Piloto no está) · ultimo
     (el último acorde) · parpadeos [3] (el neón que duda) · zumbido (el neón prende: el transformador y su zumbido, que se queda) · neon [18] (cada letra de
     RAMIRO LAGOS VOLVERÁ que se enciende) · sub [9] (las de «(con alma)») · temporada (FIN DE LA SEGUNDA TEMPORADA) · crepita [de, a] (el crepitar de la
     farola de Piloto, que no se apaga) · fin.
   ===================================================================== */
/* ---------- LA REJILLA DE LA CANCIÓN: las secciones de la tabla, cada una con sus compases. Los segundos cuadran exactos: dentro de una sección los
   compases son iguales y de una a otra el tempo apenas se mueve (la intro a ♩ = 60, que es el tic del reloj; casi todo a 64; el puente y la coda a 64,6;
   el clímax a 63,2, ensanchado; y un ritardando al apagarse). El último compás de estrofa2 lleva calderón (su cuarto tiempo dura hasta «hola»). ---------- */
const CAN_AV4 = (() => { const F = AVFIN, rep = (n, d) => Array(n).fill(d);
  const SEC = [['intro', F.cancion, [F.montaje1 - F.cancion, 1660 - F.montaje1]], ['estrofa1', 1660, rep(8, 3.75)], ['estribillo1', 1690, rep(8, 3.75)],
    ['estrofa2', 1720, rep(5, 3.75).concat([F.hola - 1738.75])], ['hola', F.hola, [F.manos - F.hola, F.subida - F.manos]], ['puente', F.subida, rep(8, (1782 - F.subida) / 8)],
    ['estribillo2', 1782, rep(8, 3.75)], ['solo', 1812, rep(8, 3.75)], ['climax', 1842, rep(10, 3.8)], ['coda', 1880, rep(6, (F.apaga - 1880) / 6)],
    ['apaga', F.apaga, [3.75, 3.85, 3.95, 4.05, 4.15, 4.3, F.cartel - F.apaga - 24.05]]];
  const sec = {}; for (const [nombre, t0, ds] of SEC) { let t = t0; const bars = ds.map((d, i) => { const b = { t, d, q: nombre === 'estrofa2' && i === 5 ? 3.75 / 4 : nombre === 'apaga' && i === 6 ? 1 : d / 4 }; t += d; return b; }); sec[nombre] = { a: t0, b: t, bars }; }
  /* el segundo de un pulso de la sección (0 = su primer tiempo; 4 por compás): los tres primeros tiempos de cada compás son iguales y el cuarto se lleva lo que
     sobre (en un compás normal, lo mismo; en el del calderón, el calderón) */
  const ts = (s, p) => { const S = sec[s], i = Math.max(0, Math.min(S.bars.length - 1, Math.floor(p / 4 + 1e-9))), B = S.bars[i], x = p - 4 * i;
    return x <= 3 ? B.t + x * B.q : B.t + 3 * B.q + Math.min(1, x - 3) * (B.d - 3 * B.q); };
  return { sec, ts, orden: SEC.map(s => s[0]) }; })();
/* LOS ACORDES DE LA CANCIÓN: b el bajo (mi2 = 40) · p la mano derecha del piano · c el coro (de sol3 a sol5) · s las cuerdas */
const ACORDES_AV4 = { E: { b: 40, p: [59, 64, 66, 68], c: [52, 59, 64, 68, 71], s: [52, 59, 64, 68] }, 'A/E': { b: 40, p: [57, 61, 64, 71], c: [57, 61, 64, 69, 73], s: [57, 61, 64, 69] },
  'B/E': { b: 40, p: [54, 59, 63, 66], c: [54, 59, 63, 66, 71], s: [54, 59, 63, 66] }, 'C#m7': { b: 37, p: [56, 59, 64, 68], c: [56, 61, 64, 68, 71], s: [49, 56, 61, 64] },
  A: { b: 33, p: [57, 59, 61, 64], c: [57, 61, 64, 69, 73], s: [57, 61, 64, 69] }, 'E/G#': { b: 44, p: [59, 64, 68, 71], c: [56, 59, 64, 68, 71], s: [56, 64, 68, 71] },
  'F#m7': { b: 42, p: [57, 61, 64, 66], c: [57, 61, 64, 66, 69], s: [54, 61, 64, 69] }, Bsus4: { b: 35, p: [54, 59, 64, 66], c: [54, 59, 64, 66, 71], s: [54, 59, 64, 66] },
  B: { b: 35, p: [54, 59, 63, 66], c: [54, 59, 63, 66, 71], s: [54, 59, 63, 66] }, B7sus4: { b: 35, p: [57, 59, 64, 66], c: [57, 59, 64, 66, 69], s: [57, 59, 64, 66] },
  B7: { b: 35, p: [57, 59, 63, 66], c: [57, 59, 63, 66, 69], s: [57, 59, 63, 66] }, C: { b: 36, p: [55, 60, 62, 64], c: [55, 60, 64, 67, 72], s: [55, 60, 64, 67] },
  D: { b: 38, p: [57, 62, 64, 66], c: [57, 62, 66, 69, 74], s: [57, 62, 66, 69] }, Em: { b: 40, p: [55, 59, 64, 66], c: [55, 59, 64, 67, 71], s: [55, 59, 64, 67] },
  'D/F#': { b: 42, p: [57, 62, 66, 69], c: [54, 57, 62, 66, 69], s: [54, 62, 66, 69] }, 'C/E': { b: 40, p: [55, 60, 64, 67], c: [55, 60, 64, 67, 72], s: [55, 60, 64, 67] },
  'D/E': { b: 40, p: [57, 62, 66, 69], c: [57, 62, 66, 69, 74], s: [57, 62, 66, 69] }, 'Bsus4/E': { b: 40, p: [54, 59, 64, 66], c: [54, 59, 64, 66, 71], s: [54, 59, 64, 66] } };
/* LA FORMA: un acorde por compás ('X,Y': uno en cada mitad) */
const FORMA_AV4 = { intro: ['E', 'A/E'], estrofa1: ['E', 'A/E', 'E', 'B/E', 'C#m7', 'A', 'E/G#', 'Bsus4,B'], estribillo1: ['A', 'E/G#', 'C#m7', 'Bsus4,B', 'A', 'F#m7', 'B7sus4,B7', 'E'],
  estrofa2: ['E', 'A/E', 'E', 'B/E', 'C#m7', 'A,B7sus4'], hola: ['B7sus4', 'E'], puente: ['Em', 'D/F#', 'C', 'C', 'C', 'D', 'C', 'D'],
  estribillo2: ['E', 'E/G#', 'C#m7', 'Bsus4,B', 'A', 'F#m7', 'B7sus4,B7', 'E'], solo: ['A', 'E/G#', 'F#m7', 'Bsus4,B', 'C#m7', 'A', 'C', 'D'],
  climax: ['E', 'E/G#', 'C#m7', 'Bsus4,B', 'C', 'D', 'E', 'C', 'D', 'E'], coda: ['C', 'D', 'E', 'C', 'D', 'E'], apaga: ['E', 'C/E', 'D/E', 'E', 'A/E', 'Bsus4/E', 'E'] };
function acordeAV4(s, p) { const L = FORMA_AV4[s], i = Math.max(0, Math.min(L.length - 1, Math.floor(p / 4 + 1e-9))), x = L[i].split(','); return x[x.length > 1 && p - 4 * i >= 2 - 1e-9 ? 1 : 0]; }
/* LA VOZ: [pulso de la sección, nota, pulsos, { abre (la vocal va hacia «a»), falsete }]. La estrofa es el tema de Rosa (truco-o-pato: do fa sol la·· sol fa·· re
   mi···, aquí en mi y en 4/4: si mi fa# sol#… fa# mi…); el estribillo arranca con el motivo de Piloto (la · do# · mi · la → mi · sol# · si · mi); el puente
   sube Do · Re · Do · Re y se queda en el mi que, al llegar el acorde, ES el Mi; el clímax es el estribillo una octava arriba, con el falsete en los si5, y el
   mantra (sol mi sol · la fa# la · si) */
const VOZ_AV4 = {
  estrofa1: [[1, 59, .5], [1.5, 64, .5], [2, 66, 1], [3, 68, 2], [5, 66, 1], [6, 64, 2], [9, 61, .5], [9.5, 63, .5], [10, 64, 1], [11, 66, 3], [14, 63, 1], [15, 59, 1],
    [17, 59, .5], [17.5, 64, .5], [18, 68, 1], [19, 71, 2], [21, 69, 1], [22, 68, .5], [22.5, 66, .5], [23, 64, 1], [24.5, 64, .5], [25, 66, 1], [26, 68, 1], [27, 69, 1.5], [28.5, 68, .5], [29, 66, 3]],
  estribillo1: [[0, 64, 1], [1, 68, 1], [2, 71, 2], [4, 76, 3, { abre: .4 }], [7, 75, .5], [7.5, 73, .5], [8, 71, 1.5], [9.5, 69, .5], [10, 68, 1], [11, 69, 1], [12, 66, 3],
    [16, 64, 1], [17, 68, 1], [18, 71, 2], [20, 73, 3, { abre: .3 }], [23, 71, 1], [24, 69, 2], [26, 71, 2], [28, 68, 4]],
  estrofa2: [[1, 59, .5], [1.5, 64, .5], [2, 66, 1], [3, 68, 2], [5, 66, 1], [6, 64, 2], [9, 61, .5], [9.5, 63, .5], [10, 64, 1], [11, 66, 3], [14, 63, 1], [15, 59, 1],
    [17, 59, .5], [17.5, 64, .5], [18, 68, 1], [19, 71, 2], [21, 69, 1], [22, 66, 2]],
  puente: [[0, 71, 2, { voc: 'u' }], [2, 67, 2, { voc: 'u' }], [4, 69, 2, { voc: 'u' }], [6, 66, 2, { voc: 'u' }], [8, 67, 2, { voc: 'u' }], [10, 64, 2, { voc: 'u' }], [12, 64, 3, { voc: 'u' }],
    [16, 64, 1], [17, 67, 1], [18, 72, 2], [20, 66, 1], [21, 69, 1], [22, 74, 2], [24, 67, 1], [25, 72, 1], [26, 74, 2], [28, 69, 1], [29, 74, 1], [30, 76, 2, { abre: .5, v: .75 }]],
  estribillo2: [[0, 76, 4, { abre: 1 }], [4, 76, 3, { abre: .5 }], [7, 75, .5], [7.5, 73, .5], [8, 71, 1.5], [9.5, 69, .5], [10, 68, 1], [11, 69, 1], [12, 66, 3],
    [16, 64, 1], [17, 68, 1], [18, 71, 2], [20, 73, 3, { abre: .4 }], [23, 71, 1], [24, 69, 2], [26, 71, 2], [28, 68, 4]],
  climax: [[0, 71, 1], [1, 76, 1, { abre: .4 }], [2, 80, 2, { abre: .7 }], [4, 83, 3, { falsete: 1, abre: 1 }], [7, 81, .5, { abre: .5 }], [7.5, 80, .5],
    [8, 80, 1.5, { abre: .5 }], [9.5, 78, .5], [10, 76, 1], [11, 78, 1, { abre: .4 }], [12, 76, 2, { abre: .5 }], [14, 75, 2],
    [16, 79, 1, { abre: .6 }], [17, 76, 1], [18, 79, 2, { abre: .6 }], [20, 81, 1, { abre: .6 }], [21, 78, 1], [22, 81, 2, { abre: .7 }], [24, 83, 4, { falsete: 1, abre: 1 }],
    [28, 79, 1, { abre: .6 }], [29, 76, 1], [30, 79, 2, { abre: .6 }], [32, 81, 1, { abre: .6 }], [33, 78, 1], [34, 81, 2, { abre: .7 }], [36, 83, 2, { falsete: 1, abre: 1 }], [38, 80, 1, { falsete: 1 }], [39, 76, 1]],
  coda: [[0, 79, 2, { abre: .4 }], [2, 76, 2], [4, 78, 2, { abre: .3 }], [6, 74, 2], [8, 76, 4, { abre: .3 }], [12, 72, 2, { voc: 'u' }], [14, 71, 2, { voc: 'u' }], [16, 69, 2, { voc: 'u' }], [18, 66, 2, { voc: 'u' }], [20, 68, 4, { voc: 'u' }]] };
/* LA GUITARRA SOLISTA: [pulso, nota, pulsos, { desde (semitonos: llega deslizándose), bend [cents, de, a], vib }] */
const GUITARRA_AV4 = {
  solo: [[0, 76, 1.5, { desde: -2 }], [1.5, 78, .5], [2, 76, 1], [3, 73, 1], [4, 71, 2], [6, 73, .5], [6.5, 76, .5], [7, 78, 1], [8, 81, 2, { desde: -2 }], [10, 80, .5], [10.5, 78, .5], [11, 76, 1],
    [12, 78, 3, { vib: 40 }], [15, 75, 1], [16, 80, 1.5, { desde: -1 }], [17.5, 83, .5], [18, 85, 2, { desde: -2, vib: 40 }], [20, 83, 1], [21, 81, 1], [22, 80, 1], [23, 76, 1],
    [24, 79, 2, { desde: -2 }], [26, 76, 1], [27, 79, 1], [28, 81, 2, { bend: [200, .9, 1.6] }], [30, 86, 2, { desde: -2, vib: 45 }]],
  climax: [[0, 88, 3.5, { desde: -2, vib: 50 }], [7, 83, .5], [7.5, 85, .5, { desde: -1 }], [11, 80, .5], [11.5, 83, .5], [12, 83, 2, { desde: -2 }], [14, 81, 1], [15, 80, 1],
    [16, 88, 4, { desde: -2, vib: 45 }], [20, 90, 4, { desde: -2, vib: 45 }], [24, 88, 4, { bend: [200, 1.5, 2.5], vib: 50 }], [28, 88, 4, { vib: 45 }], [32, 90, 4, { desde: -2, vib: 45 }], [36, 88, 4, { desde: -1, vib: 55 }]],
  coda: [[0, 83, 3, { desde: -2, vib: 40 }], [3, 81, 1], [4, 81, 2, { bend: [200, .8, 1.4] }], [6, 78, 2], [8, 76, 4, { vib: 35 }]] };
/* EL SWING DE TEO Y VALERIA (vive-y-deja-arder/src/65_musica.js:112–113, SWG_B_OC, SWG_CH_OC, SWG_MEL_OC: copiados tal cual; fa mayor, 4 compases) */
const SWING_AV4 = { bajo: [[53, 57, 60, 62], [50, 53, 57, 60], [55, 58, 62, 64], [48, 52, 55, 58]], ch: [[64, 69, 72], [65, 69, 72], [65, 70, 74], [64, 67, 70]],
  mel: [[0, 77, 1.5], [1.5, 76, .5], [2, 74, 1], [3, 72, 1], [4, 74, 2], [6, 77, 1], [7, 81, 1], [8, 79, 1.5], [9.5, 77, .5], [10, 74, 1], [11, 70, 1], [12, 72, 3]] };
/* ===================================================================== SON_AV: LO QUE PUBLICO ===================================================================== */
Object.assign(SON_AV, (() => { const r2 = r2AV, mas = (t0, L) => L.map(d => r2(t0 + d)), cada = (t0, n, p) => Array.from({ length: n }, (_, k) => r2(t0 + k * p));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), palabra = (t, w, fin = false) => { const d = linea(t); if (!d) return t; const i = d.txt.indexOf(w); return i < 0 ? t : r2(t + revLineaMT(d.txt, d.mood)[i + (fin ? w.length : 0)]); };
  /* POR LA MAÑANA · 7:00 */
  const P = AVPOR, qV = .55, cV = 3 * qV, v0 = r2(P.abrazo + 1.8), vb = k => r2(v0 + k * qV);
  const frenos = mas(P.llegan, [2.9, 3.6, 4.2]);
  const AVPOR_ = { campanadas: cada(r2(P.A + .45), 7, 1.45), sietes: frenos.map(t => r2(t - 2.8)), frenos, puertasBus: frenos.map(t => r2(t + .45)),
    bajan: r2(P.bajan + .1), bajanHasta: r2(P.abrazo - .2), ramiro: r2(P.ramiro + .4), pasosRamiro: cada(r2(P.ramiro + .5), 5, .52).concat(cada(r2(P.abrazo + .55), 3, .45)), farol: r2(P.abrazo + .3),
    cierra: [r2(P.ramiro + .9), r2(P.ramiro + 1.35)], seVa: r2(P.ramiro + 1.45), abrazo: v0,   /* el primer siete se va: tb = la marca ramiro (= SON_AV.AVPOR.ramiro − 0,4, como lo cuenta G1 en mnaBusAV) */
    aprieta: r2(v0 + 3.6), vals: { bpm: r2(60 / qV), q: qV, compas: r2(cV), a0: v0, compases: 24, fin: vb(72) },
    farolAbre: r2(vb(23) - 1), horno: vb(23), puertas: [41, 43, 45, 47].map(vb), puertasQuien: ['hotel', 'molienda', 'bar', 'ayuntamiento'], entran: [vb(42), vb(54)], tijeras: [52, 53, 54].map(vb), sello: vb(59), fin: vb(72) };
  /* UN MES DESPUÉS · la calle de la imprenta */
  const I = AVIMP, qS = 60 / 112, cS = 4 * qS, s0 = I.persianas, sb = (c, b = 0) => r2(s0 + c * cS + b * qS);
  const AVIMP_ = { swing: { bpm: 112, q: r2(qS * 1e4) / 1e4, compas: r2(cS * 1e4) / 1e4, a0: s0, compases: 22, fin: sb(22) }, persianas: [sb(1), sb(1, 2), sb(2), sb(2, 2)].map(t => r2(t - 1.8)),
    persianasArriba: [sb(1), sb(1, 2), sb(2), sb(2, 2)], pintura: sb(3, 3), pinceladas: [sb(3, 3), sb(4, 1)], notaria: [sb(4, 3), sb(5), sb(5, 1)], palas: [sb(8, 2), sb(9), sb(9, 2)], arbol: sb(10), tierra: [sb(10, 1), sb(10, 1.5)],
    riego: sb(10, 2.5), riegoFin: r2(I.severino + .05), ayuntamiento: sb(11, 1), pasos: [sb(11, 2), sb(11, 3), sb(12), sb(12, 1), sb(12, 2)], campanilla: sb(12, 3), cafetera: r2(I.tomar + .85),
    silla: sb(15, 1), taza: sb(15, 3), componen: sb(19), tipos: [sb(19), sb(19, 1), sb(19, 2), sb(19, 3), sb(20), sb(20, 1), sb(21, 2), sb(21, 3)], prensa: sb(22), fin: sb(22) };
  /* LAS DIEZ Y UNO · el Bar Tequila, 22:00. El tac cae quince tics antes de que empiece la canción: el tic del reloj ES su pulso */
  const B = AVBAR, tac = r2(AVFIN.cancion - 15), reloj = []; for (let t = tac + 1; t < B.END - .05; t += 1) reloj.push(r2(t));
  const AVBAR_ = { piano: { q: .9, compas: 3.6, a0: r2(B.A + .4), fin: r2(tac - 1.05) }, posavasos: r2(B.barra + 2.4), pasosPaz: cada(r2(B.barra + 2.9), 5, .55), sillaPaz: r2(B.barra + 5.7),
    vasos: mas(B.vasos, [.25, 1.25, 1.55]), intentos: mas(B.sesenta, [.55, 1.75]), sonrie: B.sonrie, silencio: [r2(tac - 1), tac], tac, reloj,
    narra: [[r2(B.fueron - .15), 'm'], [palabra(B.once, 'once'), 'M']] };
  /* «LO QUE NO SE APAGA» */
  const C = CAN_AV4, S = C.sec, ts = C.ts, secciones = {}, compasesSec = {}, compases = [], negras = [];
  for (const k of C.orden) { secciones[k] = [r2(S[k].a), r2(S[k].b)]; compasesSec[k] = S[k].bars.map(b => r2(b.t)); compases.push(...compasesSec[k]); S[k].bars.forEach((b, i) => { for (let j = 0; j < 4; j++) negras.push(r2(ts(k, 4 * i + j))); }); }
  secciones.cartel = [r2(AVFIN.cartel), r2(AVFIN.END)];
  const tics = []; for (let p = 0; p < 7.5; p++) tics.push(r2(ts('intro', p)));
  const A = S.apaga.bars, AVFIN_ = { secciones, compases, compasesSec, negras, golpes: [1782, 1812, 1842, r2(ts('climax', 24)), r2(ts('climax', 36)), 1880], manos: AVFIN.manos, farola: 1782, tics,
    piloto: [r2(ts('estribillo1', 28.5)), r2(ts('estribillo2', 28.5)), r2(ts('apaga', 21))],
    apagan: [[r2(A[0].t), 'guitarra'], [r2(A[0].t), 'voz'], [r2(A[1].t), 'bajo'], [r2(A[2].t), 'organo'], [r2(A[3].t), 'cuerdas'], [r2(A[4].t), 'coro'], [r2(A[5].t), 'pulso'], [r2(A[6].t), 'piano']],
    ultimo: r2(A[6].t), parpadeos: mas(AVFIN.cartel, [.3, .48, .6]), zumbido: r2(AVFIN.cartel + .8), crepita: [r2(AVFIN.apaga), r2(AVFIN.END)], fin: AVFIN.END };
  AVFIN_.neon = cada(r2(AVFIN_.zumbido + .5), 18, .2); AVFIN_.sub = cada(r2(AVFIN_.neon[17] + .9), 9, .09); AVFIN_.temporada = r2(AVFIN_.sub[8] + 2.4);
  return { AVPOR: AVPOR_, AVIMP: AVIMP_, AVBAR: AVBAR_, AVFIN: AVFIN_ }; })());
/* LA MEZCLA DE LA CANCIÓN: base (lo de cada capa en lo grande) y, por sección, lo que se mueve (el piano y la voz llevan las secciones solas y se apartan cuando
   entra la banda; las cuerdas y el órgano se oyen cuando son lo que se suma). LA CANCIÓN NO VA EN LA VENTANA DE −14 A −16 DE LOS DIÁLOGOS (lo pidió el director):
   abre de verdad, de unos −20 LUFS en la intro a −13 en el clímax, y todo AVFIN integra cerca de −15. Lo tranquilo se consigue bajando el piano y la voz de
   las secciones tranquilas (por debajo del umbral del compresor del máster, que ahí no trabaja); lo grande, con más capas (arriba, el compresor cobra caro
   cada décima: por eso sus números suben tanto). Medido por sección: intro −19,7 · estrofa1 −19,1 · estribillo1 −16,7 · estrofa2 −15,9 · hola −18,5 ·
   puente −15,0 (de −16 a −14) · estribillo2 −13,4 · solo −13,3 · clímax −12,9 · coda −13,8 · apaga −17,2 (hasta −34) · cartel −27,9 */
const MEZCLA_AV4 = { base: { piano4: .28, voz4: .32, coro4: .24, cuerdas4: .56, organo4: .49, bajo4: .5, bateria4: .29, guitarra4: .6, caja4: .7 },
  intro: { piano4: 1.65 }, estrofa1: { piano4: 1.16, voz4: 1.16, cuerdas4: .95 }, estribillo1: { piano4: .93, voz4: .8, cuerdas4: 1.33, caja4: .8 }, estrofa2: { piano4: 1.07, voz4: 1.12, cuerdas4: 1.08, bajo4: .92, bateria4: .78 },
  hola: { piano4: 2.35 }, puente: { piano4: 1.5, voz4: 1.45, organo4: 1.45, coro4: 1.05, bajo4: 1.05, bateria4: 1.05, cuerdas4: 1.35 },
  estribillo2: { piano4: 1.4, voz4: 1.4, coro4: 1.4, cuerdas4: 1.4, organo4: 1.4, bajo4: 1.4, bateria4: 1.4, caja4: 1.2 }, solo: { piano4: 1.45, coro4: 1.4, cuerdas4: 1.45, organo4: 1.45, bajo4: 1.45, bateria4: 1.45, guitarra4: 1.5 },
  climax: { piano4: 1.1, voz4: 1.35, coro4: 1.26, cuerdas4: 1.58, organo4: 1.58, bajo4: 1.58, bateria4: 1.35, guitarra4: 1.35 },
  coda: { piano4: 1.2, voz4: 1.25, coro4: 1, organo4: 1, cuerdas4: 1.1, bajo4: 1.2, bateria4: 1.2, guitarra4: 1.2 }, apaga: { piano4: 1.9, coro4: 1.1, organo4: 1.1, cuerdas4: 1.2 } };
/* ===================================================================== DÓNDE ESTAMOS, LOS LECHOS, EL AGACHE Y LAS CAPAS DEL EPÍLOGO ===================================================================== */
(() => { const S = SON_AV;
  S.lugares.push([AVPOR.END, 'plazaAlba'], [AVIMP.END, 'calleImprenta'], [AVBAR.END, 'barNoche4'], [AVFIN.cartel, 'cancion'], [AVFIN.END + 5, 'cartel4']);
  S.mudos.push([S.AVBAR.silencio[0], S.AVBAR.silencio[1], true]);
  const pon = (bed, tabla) => { AMB_AV[bed] = AMB_AV[bed] || {}; Object.assign(AMB_AV[bed], tabla); };
  pon('room', { barNoche4: .008, cartel4: .002 }); pon('calle', { plazaAlba: .004, calleImprenta: .006 }); pon('viento', { plazaAlba: .003 }); pon('gente', { calleImprenta: .003 });
  pon('agua', { plazaAlba: .01 }); pon('aguaAlta', { plazaAlba: .002 }); pon('zumbido', { barNoche4: .0012 }); pon('hiss', { cancion: .0006, cartel4: .0008 });
  Object.assign(AGACHE_AV, { plazaAlba: .27, calleImprenta: .36, barNoche4: .5, cancion: .3, cartel4: .3 });
  /* el nivel de cada capa (las piezas enteras se igualan aquí, sin tocar sus notas) */
  Object.assign(CAPA_AV, { vals4: .9, swing4: .85, bar4: .8 });
  /* la canción: el nivel de cada capa en cada sección (MEZCLA_AV4: lo de base por lo de la sección). Con el compresor del máster encima, esto no es «más fuerte»: es
     quién se aparta cuando entra la banda. El crecimiento lo hacen las capas */
  for (const s of CAN_AV4.orden) for (const c in MEZCLA_AV4.base) CAPA_AV[c + '.' + s] = MEZCLA_AV4.base[c] * ((MEZCLA_AV4[s] || {})[c] ?? 1); })();
/* ===================================================================== LOS INSTRUMENTOS DE C4 ===================================================================== */
/* pone f a su hora exacta dentro de su capa (CAPA_AV[capa]), solo si cae en [a, b) */
function ponAV4(E, capa, a = -1e9, b = 1e9) { return (t, f) => { if (t >= a - .001 && t < b - .001) E.push([t, x => capaAV(capa, () => f(x))]); }; }
/* LA VOZ SOLISTA, SIN PALABRAS: un «oh». La glotis (dos ondas de armónicos que caen a unos −7 dB por octava, desafinadas ±5 cents) por cuatro formantes de
   «o» abierta (500 · 860 · 2650 · 3350 Hz), más el pecho (la fundamental, que los formantes se comerían). Portamento desde la nota anterior (o.desde, la
   nota MIDI de la que viene; la tercera y la cuarta formantes, juntas, son el «formante del cantante», lo que hace que la voz pase por encima de la banda), vibrato que llega tarde y se ensancha en las notas largas, una deriva lenta de afinación (no es una máquina) y el aire al
   empezar cada frase. o.abre (0…1: la vocal se abre hacia «a» a lo largo de la nota) · o.voc ('o' | 'u' | 'a') · o.falsete (menos armónicos, la primera
   formante más alta: el registro frágil) · o.crece (la nota sube un poco al final) · o.dest */
const GLOTIS_AV4 = Array.from({ length: 36 }, (_, i) => Math.pow(i + 1, -.92) * (i % 2 ? .9 : 1)), GLOTIS_F_AV4 = Array.from({ length: 16 }, (_, i) => Math.pow(i + 1, -2.1));
const FORM_AV4 = { o: [[500, 1, 8], [860, .5, 9], [2700, .5, 8], [3300, .26, 10]], a: [[760, 1, 7], [1180, .6, 8], [2650, .55, 8], [3400, .28, 10]], u: [[370, 1, 7], [720, .3, 8], [2550, .26, 9], [3300, .12, 11]] };
function vozOhAV4(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), d = Math.max(.15, dur), dest = o.dest || busAV('mojado'), fin = at + d + .7, fal = !!o.falsete;
  const src = ac.createGain(), out = ac.createGain(), lp = ac.createBiquadFilter(), cu = ac.createBiquadFilter(), cg = ac.createGain();
  const V0 = FORM_AV4[o.voc || 'o'], V1 = FORM_AV4.a, k = clamp(o.abre ?? 0), tA = at + Math.max(.25, d * .7);
  V0.forEach(([ff, gn, q], i) => { const bp = ac.createBiquadFilter(), gg = ac.createGain(), f0 = ff * (fal && i === 0 ? 1.1 : 1); bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f0, at); gg.gain.setValueAtTime(gn, at); if (k > 0) { bp.frequency.linearRampToValueAtTime(f0 + (V1[i][0] - ff) * k, tA); gg.gain.linearRampToValueAtTime(gn + (V1[i][1] - gn) * k, tA); }
    src.connect(bp); bp.connect(gg); gg.connect(lp); });
  cu.type = 'lowpass'; cu.frequency.value = Math.min(1500, f * 2.2); cu.Q.value = .5; cg.gain.value = fal ? .5 : .3; src.connect(cu); cu.connect(cg); cg.connect(lp);
  lp.type = 'lowpass'; lp.frequency.value = fal ? 3800 : 5400; lp.Q.value = .4; lp.connect(out); out.connect(dest);
  const w = ondaAV(fal ? 'glotisF4' : 'glotis4', fal ? GLOTIS_F_AV4 : GLOTIS_AV4), vib = ac.createOscillator(), vg = ac.createGain(), der = ac.createOscillator(), dg = ac.createGain();
  vib.frequency.value = 5.1 + .5 * hsh(n, 711); vg.gain.setValueAtTime(0, at); vg.gain.setValueAtTime(0, at + Math.min(.32, d * .45)); vg.gain.linearRampToValueAtTime(d > .7 ? (o.vib ?? 24) : 8, at + Math.min(d, 1.5)); vib.connect(vg);
  der.frequency.value = .63 + .3 * hsh(n, 713); dg.gain.value = 5; der.connect(dg);
  const f0 = o.desde != null ? NT(o.desde) : f * Math.pow(2, -.4 / 12);
  for (const [dt, a] of [[-5, 1], [5, .6]]) { const os = ac.createOscillator(), og = ac.createGain(); os.setPeriodicWave(w); os.frequency.setValueAtTime(f0, at); os.frequency.setTargetAtTime(f, at + .012, o.desde != null ? .05 : .035);
    os.detune.value = dt; vg.connect(os.detune); dg.connect(os.detune); og.gain.value = a; os.connect(og); og.connect(src); os.start(at); os.stop(fin); }
  vib.start(at); vib.stop(fin); der.start(at); der.stop(fin);
  const pk = .087 * v * (fal ? .8 : 1), atk = o.atk ?? (o.desde != null ? .06 : .11), rel = o.rel ?? .16, top = pk * (o.crece ? 1.2 : 1);
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(pk * .8, at + atk); out.gain.linearRampToValueAtTime(top, at + Math.max(atk + .02, d * .7)); out.gain.setValueAtTime(top, at + d); out.gain.linearRampToValueAtTime(0, at + d + rel);
  if (o.desde == null) noiseHit(at, .2, { type: 'bandpass', f: 1500, q: .8, vol: .008 * v, atk: .06, dest: src }); }
/* canta una lista de notas (la de VOZ_AV4) en una sección: las que se tocan van ligadas (portamento y se funden) */
function cantaAV4(put, s, notas, v = 1, o = {}) { const ts = CAN_AV4.ts; let prev = null, fin0 = -9;
  notas.forEach(([p, n, d, oo = {}], i) => { const t = ts(s, p), tf = ts(s, p + d), sig = notas[i + 1], liga = sig && Math.abs(ts(s, sig[0]) - tf) < .06, desde = Math.abs(t - fin0) < .06 ? prev : null;
    const vv = v * (oo.v ?? 1) * (o.vf ? o.vf(t) : 1); put(t, x => vozOhAV4(n, x, tf - t + (liga ? .05 : 0), vv, { ...o, ...oo, desde, rel: liga ? .09 : (oo.rel ?? o.rel) })); prev = n; fin0 = tf; }); }
/* EL MOTIVO DE PILOTO en caja de música (vive-y-deja-arder/src/65_musica.js:121: la · do# · mi · la, a 0 · 0,42 · 0,84 · 1,4 s; aquí en mi), con su campanilla
   y la sala; o.sube (semitonos) */
function cajaPilotoAV4(at, v = 1, o = {}) { const up = o.sube ?? 0, d = busAV('mojado'), tt = (dt, j) => at + (o.q ? j * o.q : dt * (o.lento ?? 1));
  porAV(d, () => FOSFORO_AV.piloto.forEach(([dt, n], j) => mbox(n + 7 + up, tt(dt, j), .62 * v))); campanillaAV(88 + up, tt(1.4, 3), .5 * v, d); }
/* el aro de la caja (el golpe en el borde, con la baqueta tumbada): madera seca */
function rimAV4(at, v = 1, dest) { const d = dest || busAV('humedo'); noiseHit(at, .03, { type: 'bandpass', f: 2300, q: 3, vol: .09 * v, dest: d }); tone(820, at, .05, .03 * v, 'triangle', 700, d, .001); }
/* las palmas del pueblo entero: n personas, cada una un pelo antes o después (determinista) */
function palmasGenteAV4(at, v = 1, n = 6, k = 0) { for (let j = 0; j < n; j++) palmasAV(at + .03 * (hsh(j + k * 13, 721) - .5), v * (.55 + .45 * hsh(j, 723))); }
/* ===================================================================== LOS EFECTOS DE C4 ===================================================================== */
/* un pájaro del amanecer: dos a cuatro píos que suben o bajan (k: cuál, siempre el mismo) */
function pajaroAV4(at, v = 1, k = 0) { const n = 2 + Math.floor(hsh(k, 701) * 3), f0 = 2500 + 1700 * hsh(k, 703), sube = hsh(k, 705) > .4, g = .085 + .05 * hsh(k, 709);
  for (let j = 0; j < n; j++) { const f = f0 * (1 + .08 * (hsh(k * 7 + j, 707) - .5)); tone(f, at + j * g, .055 + .03 * hsh(j, k), .009 * v, 'sine', sube ? f * 1.28 : f * .8, AU.bA, .004); } }
/* un paso de pato (palmípedo, mojado de rocío): la pata que pisa la piedra */
function pasoPatoAV4(at, v = 1, k = 0) { const p = 1 + .15 * (hsh(k, 731) - .5); noiseHit(at, .05, { type: 'lowpass', f: 900 * p, vol: .07 * v, brown: true }); tone(210 * p, at, .06, .02 * v, 'sine', 140); noiseHit(at + .01, .02, { type: 'bandpass', f: 1800 * p, q: 2, vol: .015 * v }); }
/* el farol que se deja en el banco: la madera, el cristal, el asa de latón que se queda temblando y la llama que se asusta */
function farolBancoAV4(at, v = 1) { thump(at, .3 * v, 170); noiseHit(at, .05, { type: 'bandpass', f: 800, q: 1.4, vol: .07 * v }); tone(3150, at + .005, .35, .006 * v, 'sine', 3120); tone(4700, at + .01, .2, .003 * v, 'sine');
  for (let j = 0; j < 4; j++) noiseHit(at + .06 + j * .045, .015, { type: 'bandpass', f: 2600, q: 4, vol: .02 * v * (1 - j * .2) }); for (let j = 0; j < 5; j++) crepitaAV(at + .1 + j * .07, .9 * v, j + 1500); }
/* la puerta del siete que se cierra (dur): el pff neumático que se suelta y la goma que golpea al cerrar */
function puertaNeumaticaAV4(at, dur, v = 1) { const d = lejosAV(3400); noiseHit(at, dur * .9, { type: 'highpass', f: 2600, f2: 1500, vol: .05 * v, atk: .03, dest: d }); noiseHit(at + .05, dur * .7, { type: 'bandpass', f: 900, q: .8, vol: .02 * v, atk: .1, dest: d });
  porAV(d, () => thump(at + dur, .22 * v, 130), 'bS'); noiseHit(at + dur, .05, { type: 'bandpass', f: 700, q: 1.4, vol: .05 * v, dest: d }); }
/* EL SIETE QUE ARRANCA Y SE VA hacia la izquierda (dur): el freno que se suelta, el motor que sube de vueltas con el arranque y se aleja (más grave, más
   oscuro, más bajo) y el paneo que se va a la izquierda; las ruedas en el adoquín. En 3 s ya casi no se oye */
function sieteSeVaAV4(at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner ? ac.createStereoPanner() : null, z = at + dur, pk = .03 * v;
  lp.type = 'lowpass'; lp.Q.value = .8; lp.frequency.setValueAtTime(520, at); lp.frequency.linearRampToValueAtTime(900, at + .7); lp.frequency.exponentialRampToValueAtTime(240, z);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .45); g.gain.setTargetAtTime(0, at + .8, .75); lp.connect(g);
  if (pan) { pan.pan.setValueAtTime(.05, at); pan.pan.linearRampToValueAtTime(-.85, at + 2.6); g.connect(pan); pan.connect(AU.bS); } else g.connect(AU.bS);
  for (const [m, tp, k] of [[1, 'sawtooth', 1], [1.5, 'square', .35], [2.02, 'sawtooth', .3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; og.gain.value = k;
    os.frequency.setValueAtTime(52 * m, at); os.frequency.linearRampToValueAtTime(88 * m, at + 1.6); os.frequency.linearRampToValueAtTime(74 * m, z); os.connect(og); og.connect(lp); os.start(at); os.stop(z + .05); }
  noiseHit(at, .6, { type: 'highpass', f: 2400, f2: 1400, vol: .04 * v, atk: .02, dest: lejosAV(3000) }); ruidoMN(at + .2, dur - .2, { type: 'lowpass', f: 320, f2: 160, brown: true, vol: .03 * v, vol2: .001, atk: .3, rel: .3, dest: lejosAV(1000) }); }
/* una puerta de Almagre que se abre (el pestillo, el gozne y la madera) y su campanilla (n: la nota, que sube por el acorde con cada puerta) */
function puertaCasaAV4(at, v = 1, k = 0, n = 76) { const p = 1 + .2 * (hsh(k, 741) - .5); noiseHit(at, .012, { type: 'bandpass', f: 2800 * p, q: 3, vol: .05 * v }); tone(1700 * p, at, .025, .006 * v, 'square');
  noiseHit(at + .04, .35, { type: 'bandpass', f: 900 * p, f2: 650 * p, q: 3, vol: .018 * v, atk: .08 }); thump(at + .38, .08 * v, 160 * p); campanillaAV(n, at + .02, .55 * v, busAV('mojado')); }
/* las tijeras de Lina en el cartón de su caja: las dos hojas que se cruzan y el cartón que cede */
function tijeraAV4(at, v = 1, k = 0) { noiseHit(at, .04, { type: 'highpass', f: 5200, vol: .04 * v }); noiseHit(at + .01, .03, { type: 'bandpass', f: 3300 + 300 * hsh(k, 751), q: 5, vol: .03 * v });
  noiseHit(at + .02, .09, { type: 'bandpass', f: 1300, q: 1.2, vol: .035 * v }); tone(5200, at + .03, .05, .003 * v, 'sine', 4800); }
/* el sello de Beige en la placa de cartón: el golpe, la goma que se despega */
function selloCartonAV4(at, v = 1) { thump(at, .45 * v, 140); noiseHit(at, .05, { type: 'bandpass', f: 950, q: 1.2, vol: .08 * v }); noiseHit(at + .16, .03, { type: 'bandpass', f: 2200, q: 2, vol: .025 * v }); tone(420, at, .05, .02 * v, 'triangle', 300); }
/* el rodillo de pintura por la pared (dur): lo húmedo, que se pega y despega en granos */
function rodilloAV4(at, dur = .8, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 700, f2: 950, q: .9, vol: .03 * v, atk: .08, rel: .2 }); for (let j = 0; j < dur * 30; j++) noiseHit(at + j / 30 + .02 * hsh(j, 761), .012, { type: 'bandpass', f: 1800 + 900 * hsh(j, 763), q: 2, vol: .012 * v }); }
/* la pala en la tierra (y la tierra que cae) · la tierra que se aprieta con la mano */
function palaAV4(at, v = 1, k = 0) { noiseHit(at, .12, { type: 'lowpass', f: 650, vol: .1 * v, brown: true }); thump(at, .2 * v, 90 + 20 * hsh(k, 771)); noiseHit(at + .03, .05, { type: 'bandpass', f: 2600, q: 2, vol: .02 * v });
  for (let j = 0; j < 6; j++) noiseHit(at + .25 + j * .04 + .02 * hsh(j + k, 773), .03, { type: 'bandpass', f: 1200 + 700 * hsh(j, 775), q: 1.5, vol: .02 * v }); }
/* la regadera de Pipa: el chorrito sobre la tierra y las gotas del final */
function riegoAV4(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 2400, f2: 1700, q: 1, vol: .028 * v, atk: .15, rel: .3 }); ruidoMN(at, dur, { type: 'lowpass', f: 500, brown: true, vol: .02 * v, atk: .2, rel: .3 });
  for (let j = 0; j < 4; j++) gotaSV(at + dur + .1 + j * .23, .25 * v); }
/* la campanilla de la puerta de Molienda: dos campanitas que bailan en su muelle, y la puerta */
function campanillaTiendaAV4(at, v = 1) { const d = busAV('humedo'); for (let j = 0; j < 6; j++) { const a = at + j * .075 + .015 * hsh(j, 781), w = v * Math.pow(.72, j); tone(2320, a, .5, .012 * w, 'sine', 2310, d, .001); tone(3480, a + .004, .35, .007 * w, 'sine', null, d, .001); tone(5600, a, .12, .003 * w, 'sine', null, d, .001); }
  creak(at + .05, .3 * v); }
/* la cafetera de Valeria: el vapor que sale y el borboteo */
function cafeteraAV4(at, v = 1) { ruidoMN(at, .9, { type: 'highpass', f: 3400, vol: .02 * v, atk: .05, rel: .3 }); for (let j = 0; j < 8; j++) tone(500 + 300 * hsh(j, 791), at + .3 + j * .07, .05, .006 * v, 'sine', 900); }
/* la silla de la terraza: las patas que arrastran, la madera que cruje y el que se sienta */
function sillaAV4(at, v = 1) { noiseHit(at, .32, { type: 'bandpass', f: 650, f2: 950, q: 2, vol: .04 * v, atk: .04 }); creak(at + .3, .35 * v); thump(at + .45, .25 * v, 120); }
/* la taza en el plato: la loza */
function tazaAV4(at, v = 1) { for (const [f, a, d] of [[2950, .012, .3], [4150, .006, .2], [1720, .005, .12]]) tone(f, at, d, a * v, 'sine', f * .998); noiseHit(at, .01, { type: 'bandpass', f: 3500, q: 3, vol: .03 * v }); }
/* un tipo de plomo que entra en el componedor (k: cada uno distinto) · la prensa de mano que baja */
function tipoAV4(at, v = 1, k = 0) { const p = 1 + .2 * (hsh(k, 801) - .5); noiseHit(at, .012, { type: 'bandpass', f: 4300 * p, q: 4, vol: .05 * v }); tone(3300 * p, at, .03, .005 * v, 'square'); thump(at, .03 * v, 400); }
function prensaAV4(at, v = 1) { thump(at, .55 * v, 80); noiseHit(at, .08, { type: 'bandpass', f: 700, q: 1.2, vol: .08 * v }); paperFlip(at + .35, .5 * v); }
/* Artabán en el posavasos: una figurita de roscón sobre cartón */
function posavasosAV4(at, v = 1) { noiseHit(at, .015, { type: 'bandpass', f: 2200, q: 2, vol: .03 * v }); tone(900, at, .03, .006 * v, 'triangle'); }
/* un vaso que desliza por la barra (dur) hasta pararse: el cristal en la madera; o.dedal (el de Artabán: más agudo y más pequeño) */
function vasoDeslizaAV4(at, dur, v = 1, o = {}) { const k = o.dedal ? 1.8 : 1, z = at + dur; ruidoMN(at, dur, { type: 'bandpass', f: 1300 * k, f2: 1050 * k, q: 1.6, vol: .022 * v / Math.sqrt(k), atk: .04, rel: .12 });
  for (let j = 0; j < dur * 18; j++) noiseHit(at + j / 18 + .02 * hsh(j * k, 811), .01, { type: 'bandpass', f: 2800 * k, q: 3, vol: .006 * v }); thump(z, .12 * v / k, 280 * k); tone(1900 * k, z, .25 / k, .006 * v, 'sine', 1890 * k); }
/* EL TAC DEL MINUTERO: el sonido más importante del bloque. Seco, sin sala (va directo al máster): el escape que suelta, la aguja que cae un minuto, la
   chapa de la esfera que lo nota y un muelle muy corto que tiembla. Nada más */
function tacMinuteroAV4(at, v = 1) { const ac = AU.ac, g = ac.createGain(); g.gain.value = 1; g.connect(AU.master); const d = g;
  noiseHit(at, .025, { type: 'bandpass', f: 1650, q: 2.6, vol: .2 * v, dest: d }); noiseHit(at, .008, { type: 'highpass', f: 4200, vol: .07 * v, dest: d }); tone(190, at, .1, .12 * v, 'sine', 120, d, .001);
  tone(1240, at + .002, .16, .02 * v, 'triangle', 1210, d, .001); tone(2630, at + .003, .09, .006 * v, 'sine', null, d, .001); noiseHit(at + .035, .05, { type: 'bandpass', f: 900, q: 4, vol: .02 * v, dest: d }); }
/* un tic del reloj del bar (k par: tic; impar: tac, más grave): el péndulo y la caja de madera */
function ticRelojAV4(at, v = 1, k = 0) { const p = k % 2 ? .82 : 1; noiseHit(at, .014, { type: 'bandpass', f: 2900 * p, q: 3.5, vol: .05 * v }); tone(1450 * p, at, .035, .006 * v, 'triangle', null, AU.bS, .001); tone(420 * p, at, .05, .012 * v, 'sine', 300 * p); }
/* EL TICTAC DE SEVERINO, RELAJADO: el reloj de bolsillo como platillo del swing (tic agudo en el uno y el tres, tac en el dos y el cuatro) */
function tictacRelajadoAV4(at, v = 1, tac = false, dest) { const d = dest || AU.bM, f = tac ? 1850 : 2450; tone(f, at, .025, .022 * v, 'square', null, d, .001); noiseHit(at, .012, { type: 'highpass', f: 5200, vol: .02 * v, dest: d }); tone(f * 2.1, at, .04, .003 * v, 'sine', null, d, .001); }
/* el neón del cartel: el cebador que duda (parpadeos) y, al prender, el golpe del gas y el zumbido que se queda (el lecho 'zumbido') */
function neonAV4(at, v = 1, prende = false) { noiseHit(at, .02, { type: 'bandpass', f: 3000, q: 3, vol: .03 * v }); tone(100, at, prende ? .5 : .12, .03 * v, 'sawtooth', null, AU.bS, .002); tone(1180, at, prende ? .4 : .1, .004 * v, 'square');
  if (prende) { thump(at, .12 * v, 110); noiseHit(at, .25, { type: 'highpass', f: 6000, vol: .006 * v, atk: .02 }); } }
/* una letra de neón que prende (k: cada una con su tono): el chasquido del gas y un zumbido corto que se queda dentro del de todo el cartel */
function neonLetraAV4(at, v = 1, k = 0) { const p = 1 + .12 * (hsh(k, 851) - .5); noiseHit(at, .012, { type: 'bandpass', f: 3600 * p, q: 3, vol: .025 * v }); tone(100, at, .18, .012 * v, 'sawtooth', null, AU.bS, .002); tone(1180 * p, at, .1, .002 * v, 'square'); }
/* ===================================================================== POR LA MAÑANA ===================================================================== */
/* EL VALS DE ROSA Y RAMIRO, remasterizado (nunca-digas-cuac-jamas/src/65_musica.js:133–141, VALS_NC: el riff de Ramiro reagrupado 3 + 3 + 2, en mi mayor; la
   melodía y la armonía no se tocan). Primera vuelta: el piano de balada solo (la melodía una octava abajo, en el registro de la voz), la caja de música
   de antes como un hilo muy bajo, y unas cuerdas que llegan despacio; la melodía se calla en los compases 8 y 9, donde suena el motivo de Piloto.
   Segunda vuelta: las cuerdas cantan la melodía, el piano acompaña (bajo y el dos y el tres), contrabajo pellizcado; las puertas y las tijeras caen en
   sus negras. Bajo las voces, la melodía baja (y además se agacha la música entera) */
function valsAbrazoAV4(E, X) { const V = VALS_NC, Z = X.vals, q = Z.q, a0 = Z.a0, put = ponAV4(E, 'vals4'), hum = () => busAV('humedo'), moj = () => busAV('mojado');
  const VOZ = { E: [56, 59, 64], 'C#m': [56, 61, 64], A: [57, 61, 64], B: [54, 59, 63] }, baja = t => hablaAV(t, .3) ? .45 : 1;
  for (let c = 0; c < 24; c++) { const k = c % 12, ar = V.arm[k], [bs] = V.ac[ar], t0 = a0 + c * 3 * q, seg = c >= 12, w = seg ? 1 : .85;
    put(t0, x => { pianoAV(bs, x, 3 * q, .7 * w, { vel: .32 }); pianoAV(bs - 12, x, 3 * q, .35 * w, { vel: .25 }); });
    for (const j of [1, 2]) put(t0 + j * q, x => pianoAcAV(VOZ[ar], x, q * .95, (j === 1 ? .34 : .28) * w * baja(t0 + j * q), { vel: .22, arp: .015 }));
    if (c >= 4 && c < 12) put(t0, x => porAV(moj(), () => cuerdasMN([bs + 12, ...VOZ[ar]], x, 3 * q, .38 * (c - 3) / 8, { atk: 1.2, rel: .9, f: 1500 })));
    if (seg) { put(t0, x => { porAV(moj(), () => cuerdasMN([bs + 12, ...VOZ[ar]], x, 3 * q, .42, { atk: .5, rel: .8, f: 1700 })); porAV(hum(), () => pizzMN(bs - 12, x, .55, q * 1.6)); }); } }
  /* la melodía */
  for (let vuelta = 0; vuelta < 2; vuelta++) for (const [b, n, d] of V.mel) { const t = a0 + (vuelta * 36 + b) * q, dur = d * q, w = baja(t), c = Math.floor(b / 3);
    if (vuelta === 0) { if (c === 7 || c === 8) continue; put(t, x => { pianoAV(n - 12, x, dur * 1.1, .8 * w, { vel: .42 }); if (w === 1) porAV(moj(), () => mbox(n, x, .16)); }); }
    else put(t, x => { porAV(moj(), () => cuerdasMN([n - 12, n], x, dur * .98, .72 * w, { atk: .14, rel: .35, f: 2600 })); pianoAV(n, x, dur, .32 * w, { vel: .3 }); }); }
  /* el acorde final (mi mayor), con la campana de Severino: doy fe */
  put(Z.fin, x => { pianoAcAV([28, 40, 47, 56, 59, 64, 68, 71], x, 3, .62, { vel: .32, arp: .06 }); porAV(moj(), () => cuerdasMN([52, 59, 64, 68, 71], x, 2.6, .5, { atk: .3, rel: 1.4, f: 1700 })); porAV(moj(), () => campanaTP(76, x + .4, .35)); }); }
function musPorAV4(E, at) { const X = SON_AV.AVPOR, P = AVPOR;
  /* el amanecer: los pájaros (cada uno, siempre el mismo), y el reloj del Ayuntamiento que da las siete, lejos, mientras llegan los sietes */
  for (let t = P.A + .3, k = 0; t < P.END; k++) { const tt = t; at(tt, x => pajaroAV4(x, .7 + .5 * hsh(k, 811), k)); t += .7 + 1.3 * hsh(k, 813); }
  X.campanadas.forEach((t, k) => at(t, x => sonCampanaMQ(x, .55, { lejos: .65, grave: k === 0 })));
  X.sietes.forEach((t, k) => at(r2AV(t - .6), x => porAV(lejosAV(1700 + 500 * k), () => sonSieteDN(x, X.frenos[k] - t + 2.0, .85 - .12 * k), 'bS'))); X.frenos.forEach((t, k) => at(t, x => frenoAireAV(x, .55 - .1 * k, lejosAV(3200 - 300 * k))));
  X.puertasBus.forEach(t => at(t, x => porAV(lejosAV(2600), () => puertaBusJ(x, .6), 'bS')));
  /* EL PRIMER SIETE SE VA (vacío, en cuanto baja Ramiro): al ralentí, la puerta que se cierra con su pff y el arranque hacia la izquierda, que se aleja antes del abrazo */
  at(r2AV(X.frenos[0] + .3), x => porAV(lejosAV(900), () => sonSieteDN(x, X.seVa - X.frenos[0] + .1, .32), 'bS'));
  at(X.cierra[0], x => puertaNeumaticaAV4(x, X.cierra[1] - X.cierra[0], .8)); at(X.seVa, x => sieteSeVaAV4(x, 4.2, .9));
  at(X.bajan, x => { sonPasosMuchosDN(x, X.bajanHasta - X.bajan, .6, false, 21); sonMurmulloBecasDN(x + .4, X.bajanHasta - X.bajan, .5, 160); });
  for (let k = 0; k < 9; k++) { const t = X.bajan + .4 + k * .62 + .2 * hsh(k, 815); at(t, x => boxThud(x, .25 + .15 * hsh(k, 817))); }
  X.pasosRamiro.forEach((t, k) => at(t, x => pasoPatoAV4(x, .8, k))); at(X.farol, x => farolBancoAV4(x, .9)); at(X.aprieta, x => cloth(x, .9, .55));
  valsAbrazoAV4(E, X);
  /* Piloto vuelve a su ventanita: la puertecita del farol, la llama que salta y su motivo en caja de música */
  at(X.farolAbre, x => { creak(x, .25); noiseHit(x + .25, .02, { type: 'bandpass', f: 3000, q: 3, vol: .03 }); for (let j = 0; j < 6; j++) crepitaAV(x + .1 + j * .08, .8, j + 1520); });
  at(r2AV(X.horno - .2), x => { whoosh(x, .35, .45, 400, 2000); prendeAV(x + .15, .35); }); E.push([X.horno, x => capaAV('caja4', () => cajaPilotoAV4(x, .9, { q: X.vals.q }))]);
  for (let t = X.horno + .3, k = 0; t < P.paz - .2; k++) { const tt = t; at(tt, x => crepitaAV(x, .25 + .25 * hsh(k, 819), k + 1540)); t += .18 + .45 * hsh(k, 821); }   /* en la cocina, hasta que cortamos a la calle */
  /* las puertas, una a una: cada campanilla sube por el acorde del compás */
  const NP = [76, 80, 83, 88]; X.puertas.forEach((t, k) => at(t, x => { puertaCasaAV4(x, k === 3 ? 1.1 : .8, k, NP[k]); if (X.puertasQuien[k] === 'molienda') campanillaTiendaAV4(x + .08, .8); if (k === 3) doorStop(x + .5, .3); }));
  at(X.entran[0], x => sonPasosMuchosDN(x, X.entran[1] - X.entran[0], .45, false, 29));
  X.tijeras.forEach((t, k) => at(t, x => tijeraAV4(x, 1, k))); at(r2AV(X.tijeras[2] + .35), x => noiseHit(x, .25, { type: 'bandpass', f: 900, f2: 600, q: 1, vol: .03, atk: .05 }));
  at(X.sello, x => selloCartonAV4(x, 1)); }
/* ===================================================================== UN MES DESPUÉS ===================================================================== */
/* EL SWING DE TEO Y VALERIA, con la percusión del reloj de Severino. Forma (compases de 4/4 a ♩ = 112): 0–1 intro (las persianas) · 2–5 A (el swing, al
   vibráfono) · 6–9 B (el tema de Valeria, al piano) · 10–13 A (vibráfono y piano a la octava) · 14–17 B (Valeria, al vibráfono: es su terraza) · 18–21 A
   (los tipos de Cícero en las negras) · 22 el acorde de fa con sexta y novena y la prensa. Bajo las voces la melodía se aparta (y la música se agacha) */
function swingImprentaAV4(E, X) { const Z = X.swing, q = Z.q, a0 = Z.a0, put = ponAV4(E, 'swing4'), hum = () => busAV('humedo'), sw = s => (s % 1 ? Math.floor(s) + .67 : s) * q, baja = (t, d = .3) => hablaAV(t, d) ? .5 : 1;
  const forma = ['i', 'i', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'A', 'A', 'A', 'A'], VA = VALERIA_AV, relaja = X.silla;
  for (let c = 0; c < 22; c++) { const t0 = a0 + c * 4 * q, f = forma[c], i = c % 4, BB = f === 'B' ? VA.bajo[i] : SWING_AV4.bajo[i], CH = f === 'B' ? VA.ch[i] : SWING_AV4.ch[i];
    for (let k = 0; k < 4; k++) { const t = t0 + k * q; put(t, x => porAV(hum(), () => musBajoMQ(BB[k] - 12, x, .75, q * .85))); put(t, x => porAV(hum(), () => musEscobillaMQ(x, .7, 'barre')));
      if (k % 2) put(t, x => porAV(hum(), () => musEscobillaMQ(x, .8, 'golpe')));
      /* el tictac: en todas las negras y en la corchea de swing del dos y el cuatro; desde que Severino se sienta, solo en el uno y el tres */
      if (t < relaja || k % 2 === 0) put(t, x => tictacRelajadoAV4(x, t < relaja ? .8 : .65, k % 2 === 1, hum()));
      if (t < relaja && k % 2) put(t0 + sw(k + .5), x => tictacRelajadoAV4(x, .45, false, hum())); }
    for (const d of [1.5, 3.5]) { const w = baja(t0 + sw(d)); put(t0 + sw(d), x => porAV(hum(), () => { for (const n of CH) vibes(n, x, .9, .4 * w); })); }
    { const w = baja(t0 + sw(2.5)); put(t0 + sw(2.5), x => pianoAcAV(CH.map(n => n - 12), x, q * .5, .26 * w, { vel: .25, pedal: false })); }
    if (f === 'i') continue;
    const M = f === 'B' ? VA.mel : SWING_AV4.mel, conPiano = f === 'B' ? c < 10 : c >= 10 && c < 14, vib = f === 'A' || c >= 14;
    for (const [s, n, d] of M) { if (Math.floor(s / 4) !== i) continue; const t = t0 + sw(s % 4), dur = d * q, w = baja(t, Math.min(dur, .5));
      if (vib) put(t, x => porAV(hum(), () => vibes(n + 12, x, Math.max(.5, dur * 1.3), .95 * w)));
      if (conPiano) put(t, x => pianoAV(f === 'B' ? n : n - 12, x, dur * 1.05, .55 * w, { vel: .4 })); } }
  put(Z.fin, x => { porAV(hum(), () => { for (const n of [65, 69, 74, 79, 81]) vibes(n, x, 2.6, .5); musBajoMQ(41, x, .9, 2); musEscobillaMQ(x, .9, 'golpe'); }); pianoAcAV([41, 53, 57, 62, 67, 69], x, 2.4, .45, { vel: .3, arp: .03 }); tictacRelajadoAV4(x, .8, false, hum()); }); }
function musImpAV4(E, at) { const X = SON_AV.AVIMP, I = AVIMP;
  for (let t = I.A + .5, k = 0; t < I.END; k++) { const tt = t; at(tt, x => pajaroAV4(x, .45, k + 300)); t += 1.6 + 2.6 * hsh(k, 831); }
  swingImprentaAV4(E, X);
  X.persianas.forEach((t, k) => at(t, x => persianaAV(x, X.persianasArriba[k] - t, .75 - .08 * k))); X.pinceladas.forEach((t, k) => at(t, x => rodilloAV4(x, .85, .9)));
  X.notaria.forEach((t, k) => at(t, x => selloSalaMN(x, .55, 1 + .1 * k))); X.palas.forEach((t, k) => at(t, x => palaAV4(x, .9, k))); at(X.arbol, x => { thump(x, .4, 75); noiseHit(x, .3, { type: 'lowpass', f: 500, vol: .08, brown: true }); cloth(x + .1, .4, .4); });
  X.tierra.forEach(t => at(t, x => { thump(x, .15, 110); noiseHit(x, .06, { type: 'lowpass', f: 700, vol: .04, brown: true }); })); at(X.riego, x => riegoAV4(x, X.riegoFin - X.riego, 1));
  at(r2AV(X.ayuntamiento - .3), x => creak(x, .3)); at(X.ayuntamiento, x => doorSlam(x, .2)); X.pasos.forEach((t, k) => at(t, x => { stepTap(x, .7, 1400); if (k % 2) thump(x + .05, .08, 200); }));
  at(X.campanilla, x => campanillaTiendaAV4(x, 1)); at(X.cafetera, x => cafeteraAV4(x, .8)); at(X.silla, x => sillaAV4(x, 1)); at(X.taza, x => tazaAV4(x, 1)); at(r2AV(X.taza + 1.1), x => tazaAV4(x, .5));
  X.tipos.forEach((t, k) => at(t, x => tipoAV4(x, .9, k))); at(r2AV(X.prensa - .35), x => creak(x, .32)); at(X.prensa, x => prensaAV4(x, .8)); }
/* ===================================================================== LAS DIEZ Y UNO ===================================================================== */
/* EL TEMA DEL BAR SOLO AL PIANO (panorama-para-mordisquear/src/65_musica.js:33, TEMASON_MQ: los doce compases de do menor, la negra a 0,9 s, en tresillos;
   la melodía no se toca). Muy bajo: la mano izquierda (la fundamental, larga), los acordes sin fundamental en el uno y, flojitos, en el 2y; la melodía SOLO
   donde no hay ninguna letra escribiéndose (y ni un tresillo encima: si no cabe entera, no suena), y con los silencios largos se calla. La forma se rompe
   donde manda el guion: «No se controla.» y «...No.», nada; «Se cuida.», el la bemol con séptima mayor; el guiño (el relleno del compás 8) después de
   «Del estanque.»; y el acorde de «casi sonríe», que se apaga antes del silencio */
function barPianoAV4(E, X) { const T = TEMASON_MQ, q = T.q, tr = q / 3, cp = 4 * q, Z = X.piano, a0 = Z.a0, B = AVBAR, put = ponAV4(E, 'bar4'), hum = () => busAV('humedo');
  const libre = (t, d) => !hablaAV(t - .15, d + .45), corte = B.nosecontrola - .3;
  for (let k = 0; ; k++) { const t0 = a0 + k * cp; if (t0 >= corte - .2) break; const ix = k % 12, ch = T.acordes[ix], R = T.raiz[ch], fin = Math.min(t0 + cp, corte);
    put(t0, x => { pianoAV(R - 12, x, fin - t0, .55, { vel: .22 }); pianoAV(R, x, fin - t0, .3, { vel: .2 }); });
    put(t0 + .04, x => pianoAcAV(T.comp[ch], x, Math.min(cp * .9, fin - t0 - .04), .3, { vel: .2, arp: .04 }));
    if (t0 + 5 * tr < corte - .3) put(t0 + 5 * tr, x => pianoAcAV(T.comp[ch], x, tr * 2, .16, { vel: .16, arp: .015, pedal: false }));
    for (const [s, n, dt] of T.mel) { if (Math.floor(s / 12) !== ix) continue; const t = t0 + (s % 12) * tr, dur = dt * tr; if (t + dur > corte || !libre(t, dur)) continue;
      put(t, x => pianoAV(n, x, dur * 1.3, .55, { vel: .34 })); } }
  /* «Se cuida.»: la bemol con séptima mayor (la primera luz del tema) */
  const cuida = B.secuida + .75; put(cuida, x => { pianoAV(32, x, 2.6, .5, { vel: .22 }); pianoAcAV([55, 60, 63, 70], x, 2.6, .5, { vel: .26, arp: .07 }); });
  /* el guiño después de «Del estanque.» (el relleno del compás 8, adelantado al acorde) y el acorde de «casi sonríe»: do menor con sexta y novena */
  T.relleno.forEach(([p, n, d], j) => put(X.sonrie - (4 - j) * .2, x => pianoAV(n, x, j === 4 ? Z.fin - X.sonrie + .8 : .5, .55 - .03 * j, { vel: .32 })));
  put(X.sonrie, x => { pianoAV(36, x, Z.fin - X.sonrie, .5, { vel: .22 }); pianoAcAV([51, 57, 62, 67, 74], x, Z.fin - X.sonrie, .58, { vel: .28, arp: .08 }); });
  /* Tequila narra: do menor con novena; «...las once»: do MAYOR, por primera vez */
  const [n1, n2] = X.narra; put(n1[0], x => { pianoAV(36, x, 4.2, .45, { vel: .2 }); pianoAcAV(T.narra.m.slice(1), x, 4.2, .6, { vel: .25, arp: .09 }); });
  put(n2[0], x => { pianoAV(36, x, 5.5, .5, { vel: .24 }); pianoAV(24, x, 5.5, .3, { vel: .2 }); pianoAcAV([55, 59, 62, 64, 67, 71, 76], x, 5.5, .62, { vel: .3, arp: .1 }); }); }
function musBarAV4(E, at) { const X = SON_AV.AVBAR, B = AVBAR;
  barPianoAV4(E, X);
  at(X.posavasos, x => posavasosAV4(x, 1)); X.pasosPaz.forEach((t, k) => at(t, x => stepTap(x, .45, 1100 + 100 * (k % 2)))); at(X.sillaPaz, x => sillaAV4(x, .6));
  const [em, pD, pV] = X.vasos; at(em, x => { vasoDeslizaAV4(x, pV - em, 1); vasoDeslizaAV4(x + .02, pD - em, .8, { dedal: true }); }); X.intentos.forEach(t => at(t, x => relojParadoAV(x, .5)));
  /* EL TAC, y el reloj que anda por primera vez */
  at(X.tac, x => tacMinuteroAV4(x, 1)); X.reloj.forEach((t, k) => at(t, x => ticRelojAV4(x, .75 + .2 * clamp(k / 4), k))); }
/* ===================================================================== «LO QUE NO SE APAGA» ===================================================================== */
/* LAS CAPAS, sección a sección (lo que suma; nada sube de volumen por subir): piano siempre · voz desde estrofa1 · cuerdas muy bajas desde el 5.º compás de
   estrofa1, enteras desde estribillo1 · caja de música (Piloto) al cerrar cada estribillo · bajo y batería suave desde estrofa2 · el hola, piano solo ·
   órgano desde el puente; el coro con la boca cerrada, timbales y toms en su segunda mitad · EN 1782, EL CORO GÓSPEL Y LA BATERÍA GRANDE · la guitarra
   desde el solo · las palmas en el clímax · y al apagarse, una capa menos por compás */
function cancionAV4(E, X) { const C = CAN_AV4, S = C.sec, ts = C.ts, AC = ACORDES_AV4, ac = (s, p) => AC[acordeAV4(s, p)], cache = {};
  /* cada capa, en su sección (CAPA_AV['piano4.estrofa1']…: la mezcla de MEZCLA_AV4); lo que suena en una sección se queda en su capa aunque suene después */
  const L = (capa, s) => cache[capa + s] || (cache[capa + s] = ponAV4(E, capa + '.' + s));
  const hum = () => busAV('humedo'), moj = () => busAV('mojado'), cat = () => busAV('catedral'), nb = s => S[s].bars.length;
  /* EL PIANO DE HIMNO: la mano derecha en corcheas (el pulso), la izquierda en octavas en el uno (y en el tres si cambia el acorde o si o.tres) */
  const pulso = (s, i0, i1, v, o = {}) => { const P = L('piano4', s); for (let i = i0; i < i1; i++) for (let e = 0; e < 8; e++) { const p = 4 * i + e / 2, t = ts(s, p), te = ts(s, p + .5), A = ac(s, p), acc = [1, .55, .72, .55, .85, .55, .72, .62][e] * (o.vf ? o.vf(i, e) : 1); if (acc <= 0) continue;
      P(t, x => pianoAcAV(o.oct && e % 2 === 0 ? A.p.concat([A.p[A.p.length - 1] + 12]) : A.p, x, (te - t) * .92, v * acc, { vel: (o.vel ?? .32) * (.85 + .15 * acc), arp: .008 }));
      if (e === 0 || (e === 4 && (o.tres || acordeAV4(s, p) !== acordeAV4(s, p - 2)))) { const tf = Math.min(o.hasta ?? Infinity, ts(s, e === 0 && !(o.tres || acordeAV4(s, p + 2) !== acordeAV4(s, p)) ? p + 4 : p + 2));
        P(t, x => { pianoAV(A.b, x, tf - t, .62 * v / .55, { vel: (o.vel ?? .32) + .05 }); pianoAV(A.b - 12, x, tf - t, .42 * v / .55, { vel: .28 }); }); } } };
  /* recorre los acordes de un tramo (uno por compás, o uno por mitad) */
  const porAcorde = (s, i0, i1, fn, corta = Infinity) => { for (let i = i0; i < i1; i++) for (const h of [0, 2]) { const p = 4 * i + h, nm = acordeAV4(s, p); if (h === 2 && nm === acordeAV4(s, p - 2)) continue;
      const mitad = acordeAV4(s, p + 2) !== nm && h === 0, t = ts(s, p); fn(i, t, Math.max(t + .1, Math.min(ts(s, p + (mitad ? 2 : 4 - h)), corta)), AC[nm]); } };
  /* las cuerdas, legato · el órgano (o.reg los tiradores, o.lento el Leslie despacio) · el coro (o.de la vocal; o.a a la que se abre) */
  const cuerdas = (s, i0, i1, v, o = {}) => { const P = L('cuerdas4', s); porAcorde(s, i0, i1, (i, t, tf, A) => { const w = v * (o.vf ? o.vf(i) : 1);
      P(t, x => porAV(moj(), () => cuerdasMN(o.alto ? A.s.concat([A.s[A.s.length - 1] + 12]) : A.s, x, tf - t + .1, w, { atk: o.atk ?? .5, rel: .7, f: o.f ?? 1900, v0: o.v0 ?? .3 }))); }, o.hasta); };
  const organo = (s, i0, i1, v, o = {}) => { const P = L('organo4', s); porAcorde(s, i0, i1, (i, t, tf, A) => { const reg = typeof o.reg === 'function' ? o.reg(i) : o.reg || '838000000', w = v * (o.vf ? o.vf(i) : 1);
      P(t, x => { hammondAV(A.c, x, tf - t - .03, w, { reg, lento: !!o.lento, sucio: o.sucio, dest: cat() }); hammondAV([A.b], x, tf - t - .03, w * .7, { reg: '800000000', lento: !!o.lento, dest: cat() }); }); }, o.hasta); };
  const coro = (s, i0, i1, v, o = {}) => { const P = L('coro4', s); porAcorde(s, i0, i1, (i, t, tf, A) => { const w = v * (o.vf ? o.vf(i) : 1);
      P(t, x => coroGospelAV(o.alto ? A.c.concat([A.c[1] + 12]) : A.c, x, tf - t, w, { voc: o.de || 'oo', a: o.a, atk: o.atk ?? .35, rel: o.rel ?? .45, dest: moj() })); }, o.hasta); };
  /* el bajo: la fundamental en el uno (larga) y, si o.mov, la corchea del dos y la del cuatro y medio que lleva al siguiente */
  const bajo = (s, i0, i1, v, o = {}) => { const P = L('bajo4', s); for (let i = i0; i < i1; i++) { const A0 = ac(s, 4 * i), A2 = ac(s, 4 * i + 2), Sg = i + 1 < nb(s) ? ac(s, 4 * i + 4) : A0;
      if (!o.mov) { P(ts(s, 4 * i), x => bajoAV(A0.b, x, ts(s, 4 * i + (A2 !== A0 ? 2 : 4)) - ts(s, 4 * i) - .05, v)); if (A2 !== A0) P(ts(s, 4 * i + 2), x => bajoAV(A2.b, x, ts(s, 4 * i + 4) - ts(s, 4 * i + 2) - .05, v)); continue; }
      for (const [p, nn, d, w] of [[0, A0.b, 1.4, 1], [1.5, A0.b, .45, .7], [2, A2.b, 1.4, .9], [3.5, A2.b, .4, .6], [3.75, Sg.b + (Sg.b > A2.b ? -1 : 1), .22, .5]]) { const t = ts(s, 4 * i + p), tf = ts(s, 4 * i + p + d);
        P(t, x => { bajoAV(nn, x, tf - t, v * w); if (o.oct && p === 0) bajoAV(nn - 12, x, tf - t, v * .5); }); } } };
  /* la batería grande, a medio tiempo: bombo en el uno y el dos y medio, caja en el tres (con mucha sala), charles en corcheas, platos donde caen */
  const bateria = (s, i0, i1, v, o = {}) => { const P = L('bateria4', s); for (let i = i0; i < i1; i++) { const T = p => ts(s, 4 * i + p);
      for (const [p, w] of [[0, 1], [1.5, .7]].concat(o.lleno ? [[3.5, .55]] : [])) P(T(p), x => bomboAV(x, v * w));
      P(T(2), x => cajaAV(x, v * .95)); if (o.lleno) P(T(3.75), x => cajaAV(x, v * .25));
      for (let e = 0; e < 8; e++) P(T(e / 2), x => charlesAV(x, v * (e % 2 ? .38 : .6) * (o.charles ?? 1), (e === 7 && !!o.abierto) || (!!o.brillo && e % 2 === 1)));
      if (o.plato && o.plato(i)) P(T(0), x => platoAV(x, v * .8, 3.2));
      if (o.relleno && o.relleno(i)) for (let e = 0; e < 8; e++) { const p = 2 + e / 4; P(T(p), x => tomAV([52, 50, 47, 45, 43, 41, 40, 38][e], x, v * (.45 + .07 * e))); } } };
  const guitarra = (s, notas, v) => { const P = L('guitarra4', s), q = S[s].bars[0].q; notas.forEach(([p, n, d, o = {}]) => P(ts(s, p), x => guitarraAV(n, x, ts(s, p + d) - ts(s, p), v, { desde: o.desde, vib: o.vib, bend: o.bend ? [o.bend[0], o.bend[1] * q, o.bend[2] * q] : undefined, dest: moj() }))); };
  const canta = (s, v, o) => cantaAV4(L('voz4', s), s, VOZ_AV4[s], v, o);
  /* ---------- intro: el piano solo, y la cabeza del tema de Rosa que asoma ---------- */
  pulso('intro', 0, 2, .42, { vel: .26, vf: (i, e) => i === 0 ? .7 + .3 * e / 8 : 1 });
  [[4.5, 71, .5], [5, 76, .5], [5.5, 78, .5], [6, 80, 2]].forEach(([p, n, d]) => L('piano4', 'intro')(ts('intro', p), x => pianoAV(n, x, ts('intro', p + d) - ts('intro', p) + .4, .5, { vel: .36 })));
  /* ---------- estrofa1: + la voz; las cuerdas, muy bajas, desde el 5.º compás ---------- */
  pulso('estrofa1', 0, 8, .46, { vel: .28 }); canta('estrofa1', .95); cuerdas('estrofa1', 4, 8, .22, { atk: 1.5, f: 1300, v0: 0 });
  /* ---------- estribillo1: el motivo de Piloto arriba; cuerdas; la caja al cerrar ---------- */
  pulso('estribillo1', 0, 8, .54, { vel: .34 }); canta('estribillo1', 1.05); cuerdas('estribillo1', 0, 8, .5, { atk: .9, f: 2100, alto: true });
  L('cuerdas4', 'estribillo1')(ts('estribillo1', 0) - 1.6, x => porAV(moj(), () => platoRevesAV(x, 1.6, .25))); L('caja4', 'estribillo1')(X.piloto[0], x => cajaPilotoAV4(x, .9));
  /* ---------- estrofa2: + bajo y batería suave (bombo, aro, charles); el calderón en Si7sus4 ---------- */
  { const P = L('piano4', 'estrofa2'), B = L('bateria4', 'estrofa2'); pulso('estrofa2', 0, 5, .5, { vel: .3 });
    for (let e = 0; e < 6; e++) { const p = 20 + e / 2, t = ts('estrofa2', p), A = ac('estrofa2', p), d = e === 5 ? ts('estrofa2', 24) - t : ts('estrofa2', p + .5) - t;
      P(t, x => pianoAcAV(A.p, x, d * .92, .5 * [1, .55, .72, .55, .85, .6][e] * (e === 5 ? 1.2 : 1), { vel: .3, arp: e === 5 ? .05 : .008 }));
      if (e % 4 === 0) P(t, x => { pianoAV(A.b, x, ts('estrofa2', p + 2) - t + (e ? 1.5 : 0), .56, { vel: .37 }); pianoAV(A.b - 12, x, ts('estrofa2', p + 2) - t + (e ? 1.5 : 0), .38, { vel: .28 }); }); }
    canta('estrofa2', 1); cuerdas('estrofa2', 0, 6, .3, { atk: 1, f: 1600 }); bajo('estrofa2', 0, 6, .55);
    for (let i = 0; i < 6; i++) { const T = p => ts('estrofa2', 4 * i + p); B(T(0), x => bomboAV(x, .42)); if (i < 5) { B(T(1.5), x => bomboAV(x, .26)); B(T(2), x => rimAV4(x, .55)); for (let e = 0; e < 8; e++) B(T(e / 2), x => charlesAV(x, e % 2 ? .18 : .28)); } }
    B(ts('estrofa2', 22), x => porAV(moj(), () => platoAV(x, .25, 4))); }
  /* ---------- hola: piano solo (hablan). Si7sus4… y en «manos», EL ACORDE QUE RESUELVE ---------- */
  { const H = S.hola.bars, P = L('piano4', 'hola'); P(H[0].t, x => { pianoAV(35, x, H[0].d, .55, { vel: .24 }); pianoAV(47, x, H[0].d, .3, { vel: .2 }); pianoAcAV([57, 59, 64, 66], x, H[0].d, .3, { vel: .22, arp: .12 }); });
    for (const p of [2, 3]) P(ts('hola', p), x => pianoAcAV([59, 64, 66], x, 1.1, .16, { vel: .18, arp: .03 }));
    P(H[1].t, x => { pianoAV(28, x, H[1].d + .8, .6, { vel: .3 }); pianoAV(40, x, H[1].d + .8, .5, { vel: .28 }); pianoAcAV([52, 59, 64, 66, 68, 71], x, H[1].d + .8, .42, { vel: .32, arp: .07 }); });
    [[6.5, 71, 1], [7, 76, 1.5]].forEach(([p, n, d]) => P(ts('hola', p), x => pianoAV(n, x, d * H[1].q + .5, .3, { vel: .26 }))); }
  /* ---------- puente: el riff de Ramiro que bajaba (Mim · Re/Fa# · Do) y Do · Re · Do · Re, que suben; órgano; el coro con la boca cerrada; timbales y toms;
     el redoble y el trémolo de las cuerdas que crecen y, en la última corchea, EL RESPIRO: se calla todo menos la voz, que sostiene el mi, y el plato al revés,
     que inhala hasta 1782 ---------- */
  const resp = 1782 - CAN_AV4.sec.puente.bars[7].q / 2;   /* EL RESPIRO: la última corchea del puente */
  pulso('puente', 0, 8, .44, { vel: .28, hasta: resp - .12, vf: (i, e) => i === 7 && e === 7 ? 0 : i < 4 ? .8 : .85 + .1 * (i - 4) });
  canta('puente', .9, { vf: t => t < ts('puente', 16) ? .85 : .95 + .1 * clamp((t - ts('puente', 16)) / 14) });
  organo('puente', 0, 8, .5, { lento: true, reg: i => ['808000000', '808000000', '808400000', '808400000', '838400000', '848600000', '868606000', '888606000'][i], vf: i => .7 + .06 * i, hasta: resp });
  coro('puente', 4, 8, .55, { de: 'mm', atk: 1.2, vf: i => .6 + .1 * (i - 4), hasta: resp }); bajo('puente', 4, 7, .6); L('bajo4', 'puente')(ts('puente', 28), x => bajoAV(38, x, resp - ts('puente', 28) - .03, .6)); cuerdas('puente', 4, 7, .3, { atk: 1.5, f: 1500, vf: i => .8 + .2 * (i - 4) });
  { const B = L('bateria4', 'puente'), Cu = L('cuerdas4', 'puente');
    for (const [i, n] of [[4, 36], [5, 38], [6, 36], [7, 38]]) { B(ts('puente', 4 * i), x => timbalRR(x, .6 + .1 * (i - 4), n)); B(ts('puente', 4 * i + 2), x => timbalRR(x, .45 + .1 * (i - 4), n + 7)); }
    for (let e = 0; e < 8; e++) B(ts('puente', 24 + e / 2), x => tomAV([45, 45, 43, 43, 45, 47, 48, 50][e], x, .3 + .04 * e));
    const t8 = ts('puente', 28), z = 1782; B(t8, x => redobleAV(x, resp - t8, .1, .6, null)); B(resp - 2.2, x => platoRevesAV(x, 2.2, .5)); Cu(t8, x => tremoloAV([50, 57, 62, 66, 69], x, resp - t8, .5, { atk: resp - t8 - .3, rel: .03, f: 3000 }));
    B(t8 + .01, x => { for (let k = 0; k < 12; k++) timbalRR(x + k * (resp - t8) / 12, .15 + .35 * k / 12, 38); }); }
  /* ---------- estribillo2 · 1782: EL MI. El coro góspel y la batería grande, a la vez (la farola). El coro canta el motivo de Piloto ---------- */
  { const s = 'estribillo2', Co = L('coro4', s); L('bateria4', s)(1782, x => { platoAV(x, 1.1, 4.5); platoAV(x + .012, .7, 3); bomboAV(x, 1.2); timbalRR(x, 1, 40); });
    pulso(s, 0, 8, .62, { vel: .42, oct: true }); canta(s, 1.1); bajo(s, 0, 8, .8, { mov: true }); bateria(s, 0, 8, .8, { plato: i => i === 4, relleno: i => i === 7, brillo: true }); organo(s, 0, 8, .55, { reg: '888000000' }); cuerdas(s, 0, 8, .55, { atk: .4, f: 2300, alto: true });
    [[0, [52, 64, 76], 1], [1, [56, 68, 80], 1], [2, [59, 71, 83], 2]].forEach(([p, ns, d]) => Co(ts(s, p), x => coroGospelAV(ns, x, ts(s, p + d) - ts(s, p) + .1, 1.1, { voc: 'aa', atk: .08, rel: .3, dest: moj() })));
    coro(s, 1, 8, .9, { de: 'oo', a: 'aa', atk: .3 }); for (const i of [1, 3, 5, 7]) Co(ts(s, 4 * i + 3), x => coroGospelAV(AC[acordeAV4(s, 4 * i + 3)].c, x, .8, .7, { voc: 'aa', atk: .12, rel: .3, dest: moj() }));
    L('caja4', s)(X.piloto[1], x => cajaPilotoAV4(x, .9)); }
  /* ---------- solo: LA GUITARRA ---------- */
  pulso('solo', 0, 8, .6, { vel: .4, oct: true }); bajo('solo', 0, 8, .8, { mov: true }); bateria('solo', 0, 8, .8, { plato: i => i % 2 === 0, relleno: i => i === 7, abierto: true, brillo: true });
  organo('solo', 0, 8, .55, { reg: '888000000' }); cuerdas('solo', 0, 8, .48, { atk: .5, f: 2100 }); coro('solo', 0, 8, .6, { de: 'oo', atk: .5 }); guitarra('solo', GUITARRA_AV4.solo, 1);
  /* ---------- climax · 1842: TODO, las palmas del pueblo; la voz en falsete y el mantra Do · Re · Mi; el coro contesta mi · sol# · si ---------- */
  { const s = 'climax', B = L('bateria4', s), Co = L('coro4', s), Cu = L('cuerdas4', s); B(1842, x => { platoAV(x, 1.2, 4.5); timbalRR(x, 1, 40); });
    pulso(s, 0, 10, .68, { vel: .5, oct: true, tres: true }); canta(s, 1.15); bajo(s, 0, 10, .9, { mov: true, oct: true }); bateria(s, 0, 10, .9, { lleno: true, plato: i => i % 2 === 0 || i === 6 || i === 9, relleno: i => i === 3 || i === 8, charles: 1.1, brillo: true });
    organo(s, 0, 10, .62, { reg: '888808000', sucio: .25 }); cuerdas(s, 0, 10, .6, { atk: .3, f: 2600, alto: true }); coro(s, 0, 10, 1, { de: 'aa', atk: .2, alto: true });
    for (let i = 0; i < 10; i++) for (const b of [1, 3]) B(ts(s, 4 * i + b), x => palmasGenteAV4(x, .9, 4 + Math.min(6, i), i * 2 + b));
    for (const i of [6, 9]) [[0, [52, 64], 1], [1, [56, 68], 1], [2, [59, 71], 2]].forEach(([p, ns, d]) => Co(ts(s, 4 * i + p), x => coroGospelAV(ns, x, ts(s, 4 * i + p + d) - ts(s, 4 * i + p), 1.2, { voc: 'aa', atk: .06, rel: .3, dest: moj() })));
    VOZ_AV4.climax.forEach(([p, n, d]) => { if (p >= 16) Cu(ts(s, p), x => porAV(moj(), () => cuerdasMN([n - 12], x, ts(s, p + d) - ts(s, p), .5, { atk: .08, rel: .3, f: 2800 }))); });
    guitarra(s, GUITARRA_AV4.climax, .95); }
  /* ---------- coda: Do · Re · Mi otra vez, sin batería; el coro sostiene; timbales y platos que crecen; la última frase de la guitarra; la voz baja ---------- */
  { const s = 'coda', B = L('bateria4', s); B(1880, x => { platoAV(x, .9, 5); timbalRR(x, .9, 36); bomboAV(x, .8); }); pulso(s, 0, 6, .58, { vel: .42, vf: i => 1 - .06 * i }); canta(s, 1, { vf: t => 1 - .35 * clamp((t - 1880) / 22) });
    coro(s, 0, 6, 1, { de: 'aa', a: 'oo', atk: .5, rel: .8, vf: i => 1 - .07 * i }); organo(s, 0, 6, .55, { lento: true, reg: '868606000', vf: i => 1 - .08 * i }); cuerdas(s, 0, 6, .55, { atk: .8, f: 2200, alto: true, vf: i => 1 - .07 * i });
    bajo(s, 0, 6, .7); for (let i = 0; i < 6; i++) { const A = ac(s, 4 * i), T = p => ts(s, 4 * i + p); B(T(0), x => { timbalRR(x, .6 - .05 * i, A.b); bomboAV(x, .5 - .05 * i); }); if (i % 3 === 2 && i < 5) B(T(4) - 2.4, x => platoRevesAV(x, 2.4, .5)); }
    guitarra(s, GUITARRA_AV4.coda, .8); }
  /* ---------- apaga: una capa menos por compás, sobre el pedal de mi; el motivo de Piloto; el último acorde y la sala ---------- */
  { const s = 'apaga', A = S.apaga.bars, P = L('piano4', s);
    pulso(s, 0, 5, .5, { vel: .32, vf: (i, e) => (1 - .1 * i) * (i >= 4 && e % 2 ? 0 : 1) }); bajo(s, 0, 1, .5); organo(s, 0, 2, .45, { lento: true, reg: '808400000', vf: i => 1 - .3 * i });
    cuerdas(s, 0, 3, .45, { atk: .8, f: 1700, vf: i => 1 - .25 * i }); coro(s, 0, 4, .8, { de: 'oo', a: 'mm', atk: .8, rel: 1, vf: i => 1 - .18 * i });
    P(A[5].t, x => { pianoAV(28, x, A[5].d, .4, { vel: .22 }); pianoAV(40, x, A[5].d, .35, { vel: .22 }); pianoAcAV([54, 59, 64, 66], x, A[5].d, .3, { vel: .22, arp: .1 }); });
    L('caja4', s)(X.piloto[2], x => cajaPilotoAV4(x, .85, { lento: 1.4 }));
    P(A[6].t, x => { pianoAV(28, x, 6.4, .62, { vel: .3 }); pianoAV(40, x, 6.4, .5, { vel: .28 }); pianoAcAV([47, 56, 59, 64, 66, 68, 71, 76], x, 6.4, .4, { vel: .3, arp: .11 }); campanillaAV(88, x + 1.4, .35, moj()); }); } }
function musFinAV4(E, at) { const X = SON_AV.AVFIN, F = AVFIN;
  /* el reloj del bar sigue en la intro: es el pulso de la canción, y se va */
  X.tics.forEach((t, k) => at(t, x => ticRelojAV4(x, .7 * (1 - k / X.tics.length), k + 15)));
  cancionAV4(E, X);
  /* la farola de Piloto, que no se apaga: su crepitar desde que se apagan las capas hasta el final */
  for (let t = X.crepita[0], k = 0; t < X.crepita[1] - .3; k++) { const tt = t, u = clamp((tt - X.crepita[0]) / 20); at(tt, x => crepitaAV(x, (.15 + .3 * u) * (.6 + .4 * hsh(k, 841)), k + 1600)); t += .16 + .5 * hsh(k, 843); }
  /* el cartel: el neón que duda y prende */
  X.parpadeos.forEach(t => at(t, x => neonAV4(x, .7))); at(X.zumbido, x => neonAV4(x, 1, true)); X.neon.forEach((t, k) => at(t, x => neonLetraAV4(x, .7, k))); X.sub.forEach((t, k) => at(t, x => neonLetraAV4(x, .4, k + 40))); }
/* ===================================================================== LOS GANCHOS ===================================================================== */
function eventos4AV(E, at) { const parte = (n, fn) => { try { fn(E, at); } catch (e) { console.warn('música · ' + n, e); } };
  parte('AVPOR', musPorAV4); parte('AVIMP', musImpAV4); parte('AVBAR', musBarAV4); parte('AVFIN', musFinAV4); }
function arranque4AV() { }
/* lo que cambia con el tiempo en el epílogo (después de filmBedsAV y de lechos3AV):
   · 67_musica3.js apaga TODOS los lechos desde el silencio del final de Rejilla (SON_AV.AVSOL.silencio[0]) sin tope de fin (su `fin` no se acaba en
     AVSOL.END): aquí se vuelven a poner los de cada lugar, y el ambiente vuelve a su agache;
   · el agache sostenido de C3 (la música no vuelve hasta medio segundo después de la última letra) se alarga al epílogo;
   · el horno de Brasa y Bruma, desde que Piloto vuelve hasta que la escena sale a la calle (la marca paz); EL SEGUNDO DE SILENCIO antes del tac (ni lechos ni ambiente); el neón del cartel */
function lechos4AV(t, n, P) { if (t < AVPOR.A - .5) return; const S = SON_AV, L = S.lugares, tc = L.some(([x]) => Math.abs(t - x) < .7) ? .05 : .4, ha = hablaAV(t + .1);
  const mudo = S.mudos.find(([a, b]) => t >= a && t < b), kb = mudo && mudo[2] ? 0 : 1;
  for (const k in AMB_AV) bedSet(k, (AMB_AV[k][P] ?? (k === 'hiss' ? .0012 : 0)) * kb, n, mudo ? .03 : tc);
  if (MUS_AV.duckA) MUS_AV.duckA.gain.setTargetAtTime(mudo ? 0 : ha ? AGACHE_AMB_AV : 1, n, mudo ? .02 : ha ? .1 : .4);
  if (MUS_AV.duck && !mudo) { const sigue = !ha && hablaAV(t - .5, .6); if (sigue) MUS_AV.duck.gain.setTargetAtTime(AGACHE_AV[P] ?? AGACHE_AV.def, n, .09); }
  const X = S.AVPOR; if (P === 'plazaAlba') bedSet('horno', t > X.horno - .5 && t < AVPOR.paz ? .0025 : 0, n, .3);
  const F = S.AVFIN; if (P === 'cartel4' || (t >= AVFIN.cartel && t < AVFIN.END)) { const u = t < F.zumbido ? 0 : t < F.neon[17] ? .6 : 1; bedSet('zumbido', .0032 * u, n, .12); bedSet('barraLuz', .0005 * u, n, .2); } }
GANCHOS_AV.eventos.push(['epílogo', eventos4AV]); GANCHOS_AV.init.push(arranque4AV); GANCHOS_AV.lechos.push(lechos4AV);
