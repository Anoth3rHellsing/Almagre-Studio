/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · LOS PRÉSTAMOS DE ALMAGRE (la fachada)
   Los decorados y los personajes de las películas de Ramiro Lagos viven en la caja ALMAGRE (build.py los mete en su propio ámbito para
   que sus nombres no choquen con los de SKI). AQUÍ ESTÁ LO ÚNICO QUE LAS ESCENAS DEL ESPECIAL TIENEN QUE CONOCER: funciones con el sufijo
   CR. Nadie llama a ALMAGRE.x desde una escena: si falta algo, se añade aquí (y, si hace falta, a EXPORTA en build.py).

   CÓMO SE USA UN DECORADO (todos igual):
       camCR('barGeneral');                                   // o camSet(cEnc(…)): la cámara la pone la escena; las probadas, en CAM_CR
       const R = barCR((put_, t, A) => {                      // `pon`: lo que va DENTRO del decorado, ordenado por z con sus muebles
         ramiroCR(put_, t, 'taburete', ...A.ramiro);          //   A = los sitios del decorado (las anclas), en cm de mundo
         skiSK(put_, t, A.taburetes[2][0], A.taburetes[2][2], { ...skiEstadoSK(t), k: SKI_K_CR, anim: 'reposo', dir: -1 });
       }, t, { lampara: 1 });                                 // las opciones del decorado
       postFx(t, R.tono);                                     // el tono de ese decorado
   El decorado pinta el fondo, ordena y vacía la lista (flush) y, si es de los grises (el bar, Rejilla), pone ÉL el gris y después repinta
   en color lo que diga o.color(put_, t) (ese put_ PINTA EN EL ACTO, por delante de todo). Todo es función de t; nada guarda estado.
   En las firmas, `y` es la ALTURA en cm (hacia arriba) y los sitios son [x, y, z] o [x, z].

   LA ESCALA (medida con regla en el mundo; viñeta «escala» de pruebas/prestamos.js, hoja pruebas/out/prestamos.png):
       SKI (ELENCO.ski4, la rejilla grande: pásale `grande: true`): 62 px de alto × 2,6 cm = 161 cm de pie.
       Ramiro: 19 px × 2,6 cm = 49 cm con la fedora. Los dos tienen EL MISMO PÍXEL (2,6 cm): juntos parecen del mismo dibujo.
       SKI mide 3,26 patos: «un señor» al lado de un pato, sin tocar nada. Por eso SKI_K_CR = 1 (el factor recomendado).
       NO SE ESCALA A SKI: pxCell redondea el píxel de sprite a píxeles enteros de pantalla, así que con k = 1 la proporción SKI/Ramiro
       es la misma a cualquier zoom, y con otra k (1,15, 1,3) salta de un plano a otro (a muchos zooms 1,15 se ve igual que 1).
       Por el mismo redondeo, según el zoom SKI se ve de 148 a 172 cm y Ramiro de 45 a 53: si algo tiene que casar al centímetro (la mano
       en el cristal, el vaso en la barra), ancla al sprite (lo que devuelven skiSK y ramiroCR), no a la altura nominal.
       Los demás: Brusca (la cabra) 127 cm · Pliego (el cofre) 86 · Doña Paz 87 · el becario 63 · Carmen 59 · Tequila 40 · un patito 21.
       El mobiliario de Almagre está a tamaño real: la barra del bar (100) le llega a SKI al pecho; el taburete (62) y los bancos (34 el de
       la parada, 44 los del parque) le quedan bajos; cabe por las puertas (250). A Ramiro la barra le tapa: por eso va en su taburete.
       El reparto de SKI, con la misma k: monstruoSK(put_, t, 'brusca' | 'pliego', x, z, { k: SKI_K_CR }). Grímr no tiene cuerpo: es la
       máscara de SKI (su bocadillo sale de POS.ski).

   SKI EN LOS DECORADOS GRISES (el bar, la planta cien, la oficina, el tejado, la calle de Rejilla): lo que va en `pon` sale EN GRIS, como
   el decorado. Para que SKI (o su éter, o el vaso) vaya en color, píntalo OTRA VEZ, igual, en o.color(put_, t): ese put_ pinta en el acto,
   encima del gris. Lo que solo va en o.color no se ordena con los muebles (queda por delante de todo): por eso se pinta en los dos sitios.

   LOS BOCADILLOS conviven solos: los dos mundos usan bocPrep/bocDraw y BOCADILLOS (escenarios/src/17_bocadillos.js). Los `who` de Almagre:
       'ramiro' (ficha de A.G.U.A.) · 'copia' (cartulina plastificada, COMPULSADA) · 'megafonia' (pantalla LED fría, sin retrato) ·
       'tequila' (neón) · 'paz' · 'carmen' · 'rosa' · 'becario' · 'patitoKF' (los patitos). Cada personaje de aquí apunta POS[who] al
       pintarse (como los de SKI), y con eso su bocadillo va arriba o abajo. La megafonía no tiene cuerpo: megafoniaCR(x, y, z) apunta su
       sitio (la bocina, la consola), o no se apunta y sale abajo.
   ===================================================================== */
const SKI_K_CR = 1;   /* la k de SKI y de su reparto en Almagre (ver LA ESCALA) */

/* ---------- las voces que no venían en lo prestado ---------- */
if (!MOODS.megafonia) MOODS.megafonia = { cps: 14, every: 2, pitch: .7, wave: 'square', vol: .03, dur: .05 };   /* la de «El mañana nunca muere» (su 10_alba.js no se trae) */

/* ---------- la carga: las pinturas de los mapas y, de LOAD_MO (la lista de lo prestado), solo lo que estos decorados usan ---------- */
const PRESTAMOS_CR = { sinCargar: /foto de 1962|horno de Brasa|farolillos de Brasa|bajos de la calle de la imprenta/ };
LOAD_SK.push(
  ['Amueblando las ventanas de Almagre…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))],
  ['Pidiendo prestados la calle y el parque del estanque…', () => { ALMAGRE.callePaint(); ALMAGRE.parquePaint(); }],
  ['Pidiendo prestada la Plaza Mayor…', () => { ALMAGRE.hotelFachadaCR(); ALMAGRE.ciudadPaint(); ALMAGRE.plazaPaint(); }],
  ['Pidiendo prestada Ciudad Rejilla…', () => { ALMAGRE.rejillaFSPaint(); ALMAGRE.oficinaPaint(); ALMAGRE.tejadoPaint(); ALMAGRE.ssBusPaint(); }],
  ...ALMAGRE.LOAD_MO.filter(([n]) => !PRESTAMOS_CR.sinCargar.test(n)));

/* ---------- las cámaras probadas (argumentos de cEnc: x, z, px por cm, altura que se centra, sy, z de la cámara, altura de la cámara) ---------- */
const CAM_CR = {
  estanque: [3000, 1100, 1.0, -150, 30, 300, -150], estanqueDos: [3030, 800, 2.6, -20, 150, 380, -90], estanqueRamiro: [3200, 900, 4.5, -10, 110, 500, -60], estanqueOrilla: [3030, 800, 2.0, -40, 130, 300, -100],
  plaza: [0, 1000, .62, -420, 40, -900, -260], fuente: [0, 1000, .95, -250, 60, -500, -220], fuenteCerca: [-100, 760, 1.9, -150, 60, -100, -160], puesto: [-700, 700, 2.7, -62, 90, 150, -120], banco: [1290, 566, 3.2, -44, 80, 150, -110],
  barGeneral: [-30, 900, 2.1, -140, 30, -100, -130], barBarra: [0, 720, 3.4, -118, 110, 150, -125], barRamiro: [-20, 640, 6.2, -86, 60, 330, -105], barTequila: [40, 790, 7, -118, 50, 400, -125], barReloj: [20, 960, 9, -262, 0, 700, -230], barPuerta: [330, 560, 2.0, -130, 40, -200, -130],
  cien: [395, 565, 2.0, -70, 60, -150, -110], cienAncho: [200, 700, 1.3, -120, 40, -250, -150],
  oficina: [-560, 930, 1.75, -92, 40, -450, -150], oficinaAncha: [-700, 900, 1.3, -110, 40, -400, -150], cafetera: [-800, 870, 4.6, -92, 0, -790, 520, -112],
  tele: [1520, 2220, 1.5, -150, 60, 1300, -150], teleCerca: [1520, 2220, 3.2, -150, 20, 1700, -150],
  tejado: [-60, 760, 1.25, -200, 10, -350, -200], tejadoAncho: [-100, 800, .95, -170, 40, -500, -170], tejadoMedio: [-260, 640, 2.0, -80, 50, -100, -110], escaner: [200, 900, 1.5, -280, 20, 0, -230], consola: [-330, 640, 4.4, -90, 40, 250, -110],
  siete: [15, 420, 2.9, -86, -10, -60, -140], sieteDos: [-106, 420, 5, -74, 30, -60, -125],
  rejilla: [1500, 700, 1.25, -150, 0, 60, -150], rejillaMarquesina: [1530, 700, 2.0, -110, 0, 150, -130],
};
/* una cámara de ocho números mira de lado (las de «Las burbujas son eternas»: xs, z, px por cm, altura, sy, x de la cámara, su z y su altura) */
const cEncXCR = (xs, z, ps, yc, sy, cx, cz, cy) => ({ x: cx, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps, tx: -(xs - cx) * ps });
function camCR(c) { const a = Array.isArray(c) ? c : CAM_CR[c]; camSet(a.length > 7 ? cEncXCR(...a) : cEnc(...a)); return a; }

/* ---------- ayudas internas ---------- */
function crItemsCR(pon, o, A) { return (put_, t) => { if (pon) pon(put_, t, A); if (o.items) o.items(put_, t, A); }; }

/* =====================================================================
   LOS DECORADOS
   ===================================================================== */
/* EL ESTANQUE DEL PARQUE DE ALMAGRE, al amanecer o de día, sin nieve. De «Dr. No Consta» (estanqueDN), que es el parque de «Un pato nunca
   es suficiente» y de «Entre el vapor y el bit».
   pon(put_, t, A): los personajes. o.hora: 'amanecer' (de serie: sol bajo y rosado, bruma baja) | 'dia' (la mañana normal, sin niebla) ·
   o.niebla 0…1 y o.amanece 0…1 mandan sobre o.hora · o.patos: [{ x, z, dir, cria, cuac }] | false (los que nadan; de serie, los tres patitos
   en fila detrás de donde flota Ramiro) · o.ondas: [{ x, z, t0, k }] (anillos en el agua: uno por chof) · o.palomas · o.fx(t).
   ANCLAS (A y lo que devuelve): ramiro [x, y, z] (donde flota: y −10) · orilla [x, z] · salto [x, z] (por donde se sale del agua) ·
     sendero [[x, z]…] · arco [x, y, z] (el arco de piedra del fondo, que da a la plaza) · agua (la altura del agua: −6) ·
     enAgua(put_, z) → un put_ que recorta por la superficie lo que se dibuje (para quien está metido en el agua, con y negativa) ·
     chof [[x, z]…] (tres sitios de agua libre para las tres caídas) · tono.
   CÁMARA: camCR('estanque') el general · 'estanqueDos' dos en el agua · 'estanqueRamiro' Ramiro flotando · 'estanqueOrilla' la orilla. */
function estanqueCR(pon, t, o = {}) { const dia = o.hora === 'dia', S = ALMAGRE.SITIOS2_DN.sitios.ESTANQUE, A = { ...S, chof: [[3040, 880], [3120, 960], [2960, 940]], tono: ALMAGRE.SITIOS2_DN.tono.estanque };
  const patos = o.patos ?? [0, 1, 2].map(i => ({ x: 3330 + i * 44 + Math.sin(t * .5 + i * .7) * 5, z: 930 + i * 6, dir: -1, cria: true }));
  const R = ALMAGRE.estanqueDN(t, { niebla: o.niebla ?? (dia ? 0 : .45), amanece: o.amanece ?? (dia ? 0 : 1), vecinos: 0, ...o, patos, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* LA PLAZA MAYOR DE ALMAGRE: la fuente, el puesto de flores de Carmen, el reloj de la torre, la parada del siete con su banco y la casa del
   Bar Tequila. De «Panorama para mordisquear» (plazaMQ; el mapa es mapas/10_plaza.js).
   pon(put_, t, A) · o.hora (10 de serie; de 10 a 22, con decimales: la luz y el reloj van con ella) · o.puesto (true: el puesto de Carmen) ·
   o.local ('neon': el bar con su letrero; ver localMQ) · o.bus (false de serie; { x, z, puerta… }: el siete en la parada) · o.gente 0…1 (.5) ·
   o.banco, o.kiosco, o.wet, o.fx(t).
   ANCLAS: fuente { x, z, r (230: el borde), h (50: el pretil, donde se sienta uno) } · puesto [x, z] y carmen [x, z] (donde atiende) ·
     banco [x, z] (el de la parada; asiento a 34) · bancos [[x, z, giro]…] (los de la plaza) · local (la puerta del bar: R.local.puerta) ·
     tele { x0, x1, z, acera } (EL ESCAPARATE DE KRONOTEK, la tienda de electrónica del lado este de la plaza, entre el Ayuntamiento y el
       Bar Tequila: dentro se ve la pared de teles; `acera` [x, z]: donde se planta quien la mira) · tono.
   CÁMARA: camCR('plaza') general · 'fuente' · 'fuenteCerca' (dos junto al pretil) · 'puesto' · 'banco' (el banco de la parada) ·
     'tele' (el escaparate de Kronotek con quien lo mira) · 'teleCerca'. */
function plazaCR(pon, t, o = {}) { const hora = o.hora ?? 10, P = ALMAGRE.MTV.PLAZA, A = { fuente: ALMAGRE.PZ.FU, puesto: P.puesto, carmen: P.carmen, banco: ALMAGRE.MQV.PARADA.banco, bancos: ALMAGRE.PZ.BENCHES, tele: { x0: 1100, x1: 1934, z: 2220, acera: [1520, 2100] }, tono: ALMAGRE.tonoPlazaMQ(hora) };
  const R = ALMAGRE.plazaMQ(t, { hora, puesto: true, local: 'neon', bus: false, gente: .5, ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, banco: A.banco, tono: A.tono }; }

/* EL BAR TEQUILA POR DENTRO, en cine negro (blanco y negro con contraste; el reloj, siempre parado a las diez). De «Panorama para
   mordisquear» (barMQ).
   pon(put_, t, A): lo que va EN GRIS con el decorado · o.color(put_, t): lo que se repinta EN COLOR encima (el vaso, el éter de SKI) ·
   o.gris (1; con 0, el bar en color) · o.lampara 0…1 · o.lamas (1) · o.ventilador · o.humo · o.lleno 0…1 (más mesas y taburetes) · o.neon · o.fx(t).
   ANCLAS: barra { x0, x1, z, alto (100), frente } · tequila [x, y, z] (su tarima, detrás de la barra) · taburetes [[x, 62, z]…] ·
     ramiro [x, 62, z] (su taburete, el del medio) · puerta [x, 0, z] (por donde entra SKI: la puerta de la calle está en la PARED DERECHA,
     x 560, z 300…420; el ancla es el primer paso dentro) · reloj [x, y, z] ·
     lampara, piano, ventana { x0, x1, h0, h1, z }, mesas, sillas · tono.
   CÁMARA: camCR('barGeneral') · 'barBarra' (la barra con los tres taburetes) · 'barRamiro' · 'barTequila' · 'barReloj' ·
     'barPuerta' (la puerta de la calle a la derecha y la barra al fondo: la entrada de SKI). */
function barCR(pon, t, o = {}) { const D = ALMAGRE.BAR_MQ.dentro, A = { barra: { x0: D.barra.x0, x1: D.barra.x1, z: 705, alto: D.barra.alto, frente: D.barra.z0 }, tequila: [D.tequila[0], D.tarima, D.tequila[1]], taburetes: D.taburetes.map(([x, z]) => [x, D.asiento, z]),
    ramiro: [D.taburetes[1][0], D.asiento, D.taburetes[1][1]], puerta: [D.X1 - 30, 0, 360], reloj: [D.reloj[0], D.reloj[1], D.Z1], tono: ALMAGRE.BAR_MQ.tono };
  const R = ALMAGRE.barMQ(t, { ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, puerta: A.puerta, tono: A.tono }; }

/* LA PLANTA CIEN DE LA TORRE SINERGIA (Ciudad Rejilla), de noche, en gris y con lluvia en el ventanal: el Club de 1962, a oscuras, con una
   sola luz (la lámpara sobre la mesa redonda). De «Sin tiempo para marchitarse» (cienMT), que es el Club de «Las burbujas son eternas».
   ESTÁ A OSCURAS A PROPÓSITO: quien tenga que verse, DENTRO DEL CONO DE LA LÁMPARA (A.visita, A.copia).
   pon(put_, t, A): en gris · o.color(put_, t): en color, encima · o.gris (.9) · o.lamp (1.3 aquí) · o.luzSuelo (.8 aquí: la claridad de la
   moqueta delante de la mesa) · o.vaso (false de serie aquí) · o.orden (false) · o.silla (false | { x, z, giro }: la de Dirección) ·
   o.lluvia 0…1 · o.luces 0…1 · o.fx(t).
   ANCLAS: mesa { x, z, r, top } · visita [x, z] (delante de la mesa, a la izquierda, en la luz) · copia [x, z] (a la derecha, en la luz) ·
     megafonia [x, y, z] (no tiene cuerpo: su voz sale de la lámpara) · barra { x0, x1, z, alto } y taburetes (al fondo) · tono (algo
     más claro que el de su película).
   CÁMARA: camCR('cien') la mesa y los dos · 'cienAncho' la sala. */
function cienCR(pon, t, o = {}) { const C = ALMAGRE.MTV.CIEN, B = ALMAGRE.CLB, A = { visita: [300, 640], copia: C.copia, megafonia: [B.LAMP.x, -B.LAMP.y, B.LAMP.z], barra: { x0: B.BAR.x0, x1: B.BAR.x1, z: B.BAR.z0, alto: -B.BAR.top }, taburetes: B.TABURETES, tono: { tone: [236, 236, 244], vig: .5 } };
  const R = ALMAGRE.cienMT(t, { vaso: false, orden: false, lamp: 1.3, luzSuelo: .8, ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* LA OFICINA DE SINERGIA (la planta 30 de la Torre): mesas con ordenador, el tablón, la máquina de café, la ventana plastificada con la
   lluvia. De «Sin tiempo para marchitarse» (treintaMT), que es la oficina de «Sin sustos». AQUÍ FICHA EL SKI GRIS (la planta cien es un
   club: no tiene mesas). OJO: el rótulo de la pared dice «PLANTA 30».
   pon(put_, t, A): en gris · o.color: en color, encima · o.noche (0 aquí: con luz; .84: a oscuras, como en su película) · o.luz (1.5) ·
   o.cafetera { piloto, vapor, sirve } · o.ventana { lluvia, agujero: 0… } · o.cajas (false aquí) · o.gris (.9) · o.fx(t).
   ANCLAS: cafetera [x, y, z] (donde se pone el vaso) · piloto · mesa [x, z] (la mesa del becario, la de delante) · ascensor [x, z] ·
     ventana { x0, x1, y0, y1, z } · megafonia [x, y, z] · tono.
   CÁMARA: camCR('oficina') general · 'oficinaAncha' · 'cafetera'. */
function oficinaCR(pon, t, o = {}) { const T = ALMAGRE.MTV.TREINTA, A = { mesa: [-560, 930], ascensor: T.ascensor, ventana: T.ventana, megafonia: [-400, 260, 1000], tono: ALMAGRE.TONO_MT.treinta };
  const R = ALMAGRE.treintaMT(t, { noche: 0, luz: 1.5, cajas: false, ventana: { lluvia: 1, agujero: 0 }, ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* EL TEJADO DE LA TORRE CON EL GRAN ESCÁNER, de día, gris y con lluvia fina. De «Dr. No Consta» (tejadoDN), que es el de «Desde Rejilla
   con amor».
   pon(put_, t, A): en gris · o.color(put_, t): en color, encima · o.gris (.9) · o.pct (el porcentaje de la consola) · o.atasco: t0 (el
   escáner se atasca: ¡PFFFT!) · o.lluvia 0…1.5 (.8) · o.haz 0…1 (el haz hacia Almagre; 0 de serie aquí) · o.puerta 0…1 (la de la caseta) · o.fx(t).
   ANCLAS: escaner (el Gran Escáner) · barra (la barra de luz) · consola · pantalla · puerta (la caseta de la escalera) · copia, ramiro,
     reserva (sitios probados para tres personajes) · tono.
   CÁMARA: camCR('tejado') general · 'tejadoAncho' · 'tejadoMedio' (dos personajes) · 'escaner' · 'consola'. */
function tejadoCR(pon, t, o = {}) { const T = ALMAGRE.SITIOS_DN.sitios.TEJADO, A = { ...T, tono: ALMAGRE.TONO_DN.tejado };
  const R = ALMAGRE.tejadoDN(t, { haz: 0, ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* EL SIETE POR DENTRO (el autobús de Almagre a Rejilla), con la lluvia en el cristal y Rejilla gris por la ventanilla. De «Dr. No Consta»
   (sieteDN), que es el de «El mañana nunca muere».
   pon(put_, t, A) · o.lluvia (1) · o.paisaje 0…1 · o.vel · o.luz · o.gris (0: el interior en color) · o.color · o.fx(t).
   ANCLAS: ventanilla [x, y, z] y pasillo [x, y, z] (los dos asientos de la fila 2: y = el cojín) · asiento(fila, 'v' | 'p') → [x, y, z] (los
     demás) · bote (súmalo a la y: el traqueteo) · tono.
   CÁMARA: camCR('siete') la fila entera · 'sieteDos' los dos asientos. */
function sieteCR(pon, t, o = {}) { const B = ALMAGRE.BUS_MN, sitio = (fila, lado) => { const q = B.asiento(fila, lado); return [q[0], B.Y, q[1]]; };
  const A = { ventanilla: sitio(2, 'v'), pasillo: sitio(2, 'p'), asiento: sitio, bote: ALMAGRE.busBoteMN(t) * Math.min(1, Math.abs(o.vel ?? 1.2)), tono: ALMAGRE.TONO_DN.siete };
  const R = ALMAGRE.sieteDN(t, { ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* LA CALLE DE REJILLA, gris, recta y con lluvia: la marquesina de la parada y el siete. De «Sin tiempo para marchitarse» (paradaMT).
   pon(put_, t, A): en gris · o.color: en color, encima · o.bus ({ llega: 0…1, sale: 0…1, puerta: 0…1 } | nada: la calle sola) ·
   o.letrero ('7  REJILLA') · o.lluvia 0…1.5 · o.charcos · o.gris (.9) · o.fx(t).
   ANCLAS: marquesina [x, 0, z] · puerta [x, 0, z] (el bordillo, delante de la puerta del siete) · espera [x, z] (bajo la marquesina, por
     delante del banco) · bus (si lo hay) · tono.
   CÁMARA: camCR('rejilla') general · 'rejillaMarquesina'. */
function rejillaCR(pon, t, o = {}) { const P = ALMAGRE.MTV.PARADA, A = { espera: P.blas, tono: ALMAGRE.TONO_MT.parada };
  const R = ALMAGRE.paradaMT(t, { ...o, items: crItemsCR(pon, o, A) });
  return { ...A, ...R, tono: A.tono }; }

/* LA TORRE SINERGIA POR FUERA, de noche o al alba, con lluvia (un plano de situación). PONE ELLA LA CÁMARA. De «Sin tiempo para
   marchitarse» (torreMT), que es la de «El mañana nunca muere».
   o.planta (100: su banda encendida) · o.hora ('noche' | 'alba') · o.lluvia · o.gris (.8) · o.items, o.color, o.fx.
   Devuelve { ventana: [x, y] (en pantalla, 0…1: dónde queda la planta cien), tono }. */
function torreCR(t, o = {}) { const R = ALMAGRE.torreMT(t, { planta: 100, hora: 'alba', ...o }); return { ...R, tono: ALMAGRE.TONO_MT.torre }; }

/* =====================================================================
   LOS PERSONAJES
   ===================================================================== */
/* RAMIRO LAGOS (el pato con gabardina y fedora) con los pies en (x, o.y, z). De «Un pato nunca es suficiente» (ramiroCV), «Operación
   Tóner» (ramDueloTN), «Cuac-fu» (las posturas) y «Panorama para mordisquear» (ramiroMQ).
   pose:
     'pie' (de serie) · 'anda' · 'banco' (sentado en un banco: o.y = el asiento, 34 de serie) · 'taburete' (en el del bar: y 62) ·
     'vaso' (en el taburete con el vaso; o.bebe 0…1) · 'duerme' (o.u 0…1) · 'flota' (boca arriba en el agua, dormido: dale el put_ de
     A.enAgua(put_, z); la altura la pone sola) · 'sombrero' (se lo quita y lo lleva al pecho: o.u 0…1) ·
     DE PELEA: 'guardia' · 'patada' · 'voladora' (la patada, en el aire: o.y la altura) · 'giro' (la patada giratoria) · 'ala' (el canto
     de ala, de arriba abajo) · 'alaArriba' · 'bloqueo' · 'grulla' · 'salto' · 'reverencia' · 'saludo' · 'tumbado'
     y cualquier postura de KFPOSE por su nombre ('punchN', 'crouch', 'tuck', 'horse'…).
   o.flip (true: mira a la izquierda) · o.y · o.eye ('f' ceño · 'w' sorpresa · 's' cerrados · 'o' normales) · o.hat (0: sin sombrero) ·
   o.mojado 0…1 · o.cansado 0…1 · o.rot · o.sx, o.sy · o.a · o.shadow · o.f (la cara: quack, blink, angry…).
   Apunta POS.ramiro. Devuelve { cabeza: [x, y, z] (aproximada: 49 cm sobre los pies; 40 sentado), pose }. */
const RAMIRO_POSES_CR = { guardia: 'guard', patada: 'kick', voladora: 'kick', giro: 'spinK', ala: 'chop', alaArriba: 'chopUp', bloqueo: 'block', grulla: 'crane', salto: 'salto', reverencia: 'reverencia', saludo: 'saludo' };
function ramiroCR(put_, t, pose, x, z, o = {}) { const A = ALMAGRE; let y = o.y ?? 0, alto = 49, R = null;
  if (pose === 'flota') { y = (o.y ?? -16) + Math.sin(t * 1.3) * 1.6; A.ramDueloTN(put_, t, x, y, z, { p: 'float', eye: o.eye ?? 's', shadow: false, ...o, y: undefined }); return { cabeza: [x, y + 34, z], pose }; }
  if (pose === 'tumbado') { A.ramDueloTN(put_, t, x, y, z, { p: 'stand', eye: 's', ...o, tumbado: o.u ?? 1 }); return { cabeza: [x, y + 14, z], pose }; }
  if (pose === 'banco') y = o.y ?? 34, alto = 40, R = A.ramiroMQ(put_, t, x, z, { banco: true, ...o, y });
  else if (pose === 'taburete') y = o.y ?? 62, alto = 40, R = A.ramiroMQ(put_, t, x, z, { taburete: true, ...o, y });
  else if (pose === 'vaso') y = o.y ?? 62, alto = 40, R = A.ramiroMQ(put_, t, x, z, { taburete: true, vaso: true, ...o, y });
  else if (pose === 'duerme') R = A.ramiroMQ(put_, t, x, z, { duerme: o.u ?? 1, ...o });
  else if (pose === 'sombrero') R = A.ramiroCV(put_, t, x, z, { sombrero: 'ala', quita: o.u ?? 1, ...o });
  else if (pose === 'anda') R = A.ramiroCV(put_, t, x, z, { anda: true, ...o });
  else if (!pose || pose === 'pie') R = A.ramiroCV(put_, t, x, z, o);
  else { const p = RAMIRO_POSES_CR[pose] || pose; R = A.ramiroCV(put_, t, x, z, { pose: p, eye: 'f', ...(pose === 'voladora' ? { rot: (o.flip ? 1 : -1) * .3 } : {}), ...o }); }
  return { ...R, cabeza: [x, y + alto, z], pose }; }

/* LA COPIA (la cartulina plastificada con el pato impreso y el sello COMPULSADA) en (x, z). De «Sin tiempo para marchitarse» (copiaMT),
   que suma lo de «Un pato nunca es suficiente» y «Operación Tóner».
   o.flip (true de serie: mira a la izquierda) · o.pose / o.poseDe (la postura impresa: un nombre de KFPOSE) · o.scan 0…1 (LA BARRA DEL
   ESCÁNER le baja por la cartulina y le imprime la postura nueva; con la misma postura, pasa y no cambia nada: cuando «devuelve») ·
   o.anda + o.fase (anda a «tacs») · o.rot · o.y · o.golpe 0…1 · o.mojada 0…1 · o.firma · o.a · o.k.
   Apunta POS.copia. Devuelve la caja en pantalla y { filo, punta… } (ver copiaMT). */
function copiaCR(put_, t, x, z, o = {}) { return ALMAGRE.copiaMT(put_, t, x, z, o); }

/* TEQUILA (el conejo cabeza de león, barman y narrador) en (x, z). De «Panorama para mordisquear» (tequilaMQ).
   o.f (la cara: tq —la de siempre—, happy, sad, wide, blink) · o.y (detrás de la barra, su tarima: A.tequila ya la trae) · o.flip (mira a
   la derecha) · o.sentado · o.delantal (true de serie aquí) · o.desliza 0…1 (empuja el vaso) · o.orejas −1…1 · o.capa / o.enColor · o.k.
   OJO: mide 40 cm; detrás de la barra (100), subido a su tarima (72), en los planos generales solo le asoma la melena. Para que se le
   vea la cara: o.erguido: true (se pone de pie en la tarima) o camCR('barTequila').
   Apunta POS.tequila. Devuelve { boca, pata, cabeza, vaso… } en [x, y, z]. */
function tequilaCR(put_, t, x, z, o = {}) { return ALMAGRE.tequilaMQ(put_, t, o.f || {}, x, z, { delantal: true, ...o }); }

/* UN VECINO DE ALMAGRE en (x, z): id = 'paz' (Doña Paz, el ovillo lila del Medialuna) · 'carmen' (la del puesto de flores) · 'rosa' (el
   pancito, Rosa Mijares) · 'becario' · 'teo' · 'tetera'… (cualquiera de ELENCO). De «Truco o pato» (vecTP).
   o.f (la cara y las patas del sprite: wide, happy…; para andar, o.anda: true) · o.flip · o.y · o.a · o.k · o.who (de quién es la boca).
   Apunta POS[id]. */
function vecinoCR(put_, t, id, x, z, o = {}) { ALMAGRE.vecTP(put_, t, id, { ...(o.anda ? ALMAGRE.andarTP(t) : {}), ...(o.f || {}) }, x, z, o); return { cabeza: [x, (o.y ?? 0) + 50, z] }; }

/* LOS PATITOS en fila: n (3) patitos, el primero en (x, z) y los demás detrás, cada o.paso cm (26). De «Cuac-fu» (el cuadro de Ramiro con
   `chick`, a escala 0,55). o.flip (miran a la izquierda) · o.y · o.anda · o.pio (true: abren el pico a la vez).
   Apuntan POS.patitoKF (el primero). */
function patitosCR(put_, t, x, z, o = {}) { const n = o.n ?? 3, dir = o.flip ? 1 : -1;
  for (let i = n - 1; i >= 0; i--) ALMAGRE.vecTP(put_, t, 'patitoKF', { chick: true, ...(o.anda ? ALMAGRE.andarTP(t + i * .1, .22) : {}), ...(o.pio ? { quack: Math.floor(t * 8) % 2 === 0 } : {}), ...(o.f || {}) }, x + dir * i * (o.paso ?? 26), z + i * .2, { ...o, y: (o.y ?? 0) + (o.bob ? Math.sin(t * 2.2 + i * 1.3) : 0), noMark: i > 0 }); }

/* UN SKI GRIS (PROVISIONAL): el cuadro de SKI pasado por la fotocopiadora de «Dr. No Consta» (grisDN): gris de tóner, con rayas y el borde
   comido; nace de un folio que cae (o.nace: t0), se deshace con el agua (o.moja: t0: la tinta chorrea y queda un folio mojado) o se queda
   en blanco y se dobla en un folio (o.blanco: t0). Sirve tal cual para probar el plano y los tiempos. LO QUE FALTA ES DEL RIG DE SKI: los
   agujeros donde iban las piezas de éter (hombros, mano, pie, pecho) y el andar a la pata coja; cuando el rig tenga ese cuadro, se le pasa
   en o.f (las opciones del cuadro de ELENCO.ski4) y esto no cambia.
   o.f ({ vista, anim, i… }: el cuadro; de serie, de pie con Ganga) · o.flip · o.k (SKI_K_CR) · o.y · o.a · o.nace, o.moja, o.blanco.
   Devuelve { x, y, cabeza, mano, folio, estado: 'antes' | 'nace' | 'de pie' | 'moja' | 'blanco' | 'folio' }. */
function skiGrisCR(put_, t, x, z, o = {}) { const E = ELENCO.ski4, k = o.k ?? SKI_K_CR, f = { vista: 'tres4', anim: 'reposo', i: 0, espada: 'ganga', ...(o.f || {}) }, c = elencoCanvas('ski4', f);
  const bajo = (c.grid ? c.grid.length : c.height) - 1 - (E.suelo ?? 0);   /* las filas que el cuadro grande deja por debajo de los pies */
  return ALMAGRE.grisDN(put_, t, 'ski4', f, x, z, { ...o, k, y: (o.y ?? 0) - bajo * E.cell * k }); }

/* LA MEGAFONÍA DE SINERGIA no tiene cuerpo: esto solo apunta de dónde sale su voz (para que su pantalla LED vaya arriba o abajo). */
function megafoniaCR(x, y, z) { ALMAGRE.posMark('megafonia', x, y, z, 0); }

/* =====================================================================
   LA UTILERÍA (se llama DENTRO de un put_: put_(z, () => vasoCR(…)))
   ===================================================================== */
/* el vaso de agua con gas (7,5 × 9,5 cm), en color. o.desliza: { t0, de, a, dur } (resbala por la barra y frena solo) · o.gas · o.lleno. «Panorama para mordisquear» */
function vasoCR(x, y, z, o = {}) { return ALMAGRE.vasoBarMQ(x, y, z, o); }
/* una torrija (9,8 × 5,7 cm). o.mordida 0…2 · o.plato · o.vapor · o.k. «Sin tiempo para marchitarse» */
function torrijaCR(x, y, z, o = {}) { return ALMAGRE.torrijaMT(x, y, z, o); }
/* la fedora de Ramiro, suelta: el centro del ala en (x, y, z). rot, k. «Operación Tóner» */
function sombreroCR(x, y, z, rot = 0, k = 1) { return ALMAGRE.sombreroTN(x, y, z, rot, k); }
/* la bocina de la megafonía (40 cm), en una pared: el centro en (x, y, z). o.suena 0…1 · o.off. «El mañana nunca muere» */
function bocinaCR(t, x, y, z, o = {}) { return ALMAGRE.bocinaMN(t, x, y, z, o); }
/* EFECTOS DE PELEA (fuera de la lista: después del decorado). «Operación Tóner»
   impactoCR(t, t0, x, y, z, k, { txt: '¡PAF!', col }): la estrella del golpe que llega · boingCR(t, t0, x, y, z, k): el que rebota ·
   estelaCR(t, t0, a, b, o): las rayas de quien sale despedido de a a b ([x, y, z]) · lluviaCR(t, k, { viento, a, suelo }): lluvia en pantalla */
function impactoCR(t, t0, x, y, z, k = 1, o = {}) { return ALMAGRE.impactoTN(t, t0, x, y, z, k, o); }
function boingCR(t, t0, x, y, z, k = 1) { return ALMAGRE.boingTN(t, t0, x, y, z, k); }
function estelaCR(t, t0, a, b, o = {}) { return ALMAGRE.estelaTN(t, t0, a, b, o); }
function lluviaCR(t, k = 1, o = {}) { return ALMAGRE.lluviaTN(t, k, o); }
/* LA LLUVIA DE FOLIOS EN BLANCO, en el mundo: folios A4 que planean y se quedan en el suelo (lo que queda de los SKI grises). Dentro de `pon`:
   foliosCR(t, t0, { put_ }) (cada folio en su z); sin put_, por delante de todo. o.n (170) · o.dur (8 s) · o.x0, o.x1 · o.z0, o.z1 · o.alto
   ([h0, h1]: de dónde salen; si la cámara se mueve mientras caen, pásalo con o.x0/o.x1) · o.k (1.25) · o.suelo: false · o.a. «Dr. No Consta» */
function foliosCR(t, t0, o = {}) { return ALMAGRE.foliosDN(t, t0, o); }
