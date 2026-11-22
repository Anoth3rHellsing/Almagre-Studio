/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · LAS COSAS: la utilería, la plaza de Almagre con el puesto de flores y los insertos de pantalla (agente H)
   Todo lleva el sufijo MT; las ayudas internas de este archivo empiezan por «cos». En el mundo, `y` es la ALTURA en cm (hacia arriba) y (x, y, z)
   es el punto de apoyo (el centro de la base); `o.k` escala, `o.a` alfa. Quien no lleva `t` en la firma lee el tiempo de T_TP o de `o.t`.
   Todo es función de t; nada guarda estado. Sin ctx.filter, sin capas de luz, sin multiply. Lo que se pinta una vez (las flores, los ramos del
   puesto, la pizarra, las dos notas, el papel del avión, la caja, la circular n.º 4) vive en COS_MT y se pinta en la carga; el papel de una
   circular con otro título se pinta la primera vez que se pide (unos 3 ms) y se guarda (hasta ocho).
   EN REJILLA TODO ESTO VA EN COLOR: se pinta después del gris (en el `color(put_, t)` de los decorados de B). Está probado sobre gris oscuro.

   EL PROTAGONISTA
   · vasoMT(x, y, z, o) → { flor, boca, agua, cabo, cuello: [x, y, z], nivel }. El vaso de cristal (9 × 12 cm) con el clavel.
       o.nivel 0…1 (el agua: .09 casi vacío; .55 por defecto; la vieja es verdosa y la nueva, azul clara: cambia sola con el nivel) ·
       o.clavel: false (el vaso solo) · o.mustio 0…1 (0 de pie, .55 mustio, 1 caído sobre el borde) · o.lado (1: se vence a la derecha; −1) ·
       o.endereza 0…1 (lo deshace) · o.tallo (1 entero, con el cabo viejo, recto y pardo; .8 con un dedo menos: la flor baja 4,4 cm y el
       cabo queda EN BIES, verde claro) · o.petalos (los que le faltan: 0…4) · o.cae (instante, o lista, en que se le suelta un pétalo:
       baja meciéndose y se queda junto al vaso; DESDE ESE INSTANTE LA FLOR TIENE UNO MENOS: no lo sumes tú en o.petalos) · o.caidos (n
       pétalos que ya había junto al vaso) · o.caeA ([x, y, z]: dónde cae, si no es al lado) · o.caeDur (1.7 s) · o.gota (instante, o lista:
       una gota cae dentro: salpica y hace ondas 1,3 s; o.gotaDe: desde qué altura se la ve caer las dos décimas de antes, en cm sobre la
       base: 17; 0 = solo las ondas, si la gota ya la pinta el decorado) · o.llena 0…1 (le cae un chorro: burbujas y la superficie
       revuelta) · o.fino (true: dibujo fino, para el plano corto; false: en pixel, como el elenco; sin dar: fino desde 10 unidades por cm)
       · o.rot (.1: lo que se inclina el tallo) · o.sombra: false · o.t, o.k, o.a.
       Ej.: vasoMT(vx, top, vz, { nivel: .09, mustio: .55, petalos: 1, caidos: 1, cae: S.petalo, endereza: e })
   · clavelMT(x, y, z, o) → { flor, cuello, cabo: [x, y, z] }. El clavel solo (fuera del vaso, en la mano): (x, y, z) es EL CABO del tallo.
       o.mustio, o.lado, o.endereza, o.tallo (.8: el tallo mide 4,4 cm menos POR ARRIBA: para que la flor no se mueva al cortarlo, sube el
       cabo 4,4 × k), o.petalos, o.fino, o.rot (la inclinación de todo él; 0 = derecho), o.largo (22: cm de tallo, del cabo al cuello).
       Ej.: clavelMT(mx, my, mz, { tallo: .8, mustio: .5, petalos: 2, rot: -.2, fino: true })
   · petaloMT(t, t0, de, a, o) → { x, y, z, posado }: un pétalo que cae meciéndose de `de` a `a` ([x, y, z]) y se queda. o.dur (1.7), o.seed,
       o.antes (true: antes de t0 se ve quieto en `de`), o.rot (cómo queda), o.k, o.a. Ej.: petaloMT(t, S.petalo, F.flor, [fx + 14, 0, fz], {})
   · petalosMT(x, y, z, n, o): n pétalos caídos alrededor de (x, y, z). o.ancho (7 cm), o.seed, o.k, o.a. Ej.: petalosMT(sx, 0, sz, 3)
   · tallitoMT(t, t0, x, y, z, o) → { x, y, z, suelo }: el dedo de tallo (4 cm): cae desde (x, y, z) hasta o.suelo (0), bota y rueda (o.rueda:
       6 cm; negativo, hacia la izquierda). Arriba, el corte nuevo, en bies; abajo, el cabo viejo. Ej.: tallitoMT(t, T.corta, cx, 14, cz, {})
   LA FUENTE
   · fuenteMT(x, y, z, o) → { nota, torrija, pano: [x, y, z], alto }. La fuente ovalada de loza (40 × 11 cm) con su filete azul.
       o.n (0…6 torrijas: 6; 0 = vacía y limpia; se quitan de arriba abajo: 6 = 3 + 2 + 1) · o.pano 0…1 (el paño de cuadros rojos: 1 tapada,
       0 quitado; entre medias se levanta hacia la derecha) · o.panoLado 0…1 (el paño, doblado a su derecha) · o.notas (0, 1, 2 papeles
       doblados bajo el borde, delante a la izquierda) · o.vapor 0…1 · o.funda (true: dentro, tumbada, la funda con los tres pétalos) ·
       o.mordida (0…2: la última torrija, mordida) · o.t, o.k, o.a. `torrija`: lo alto de la última (de donde se coge); `nota`: dónde asoman.
       Ej.: fuenteMT(ex, ey, ez, { n: 6, pano: 1 - sm(seg(t, T.destapa, T.destapa + .4)), notas: 2, vapor: .6 })
   · torrijaMT(x, y, z, o): una torrija (9,8 × 5,7 cm). o.mordida 0…2 (cada entero, un bocado, por la derecha), o.plato (true: en su
       platito), o.vapor, o.rot, o.k, o.a. Ej.: torrijaMT(px, 0, pz, { plato: true })
   LA UTILERÍA MENOR
   · cafeVasoMT(x, y, z, o) → { boca }: el vaso de cartón del café (8 × 11 cm), sin tapa. o.lleno 0…1 (1), o.vapor 0…1, o.altoVapor (15), o.t.
   · cajaBlasMT(x, z, o) → { top: [x, y, z], alto }: su caja de archivo (o.ancho 46 × o.alto 34 × o.fondo 36). Ordénala por z − 18.
       o.etiqueta ('BLAS'), o.y. Ej.: put_(cz - 18, () => cajaBlasMT(cx, cz, { alto: MTV.CIEN.altoCaja }))
   · avionMT(x, y, z, o): el avión de papel plastificado (36 × 21 cm × k): EL CENTRO en (x, y, z). o.rot, o.escrito (true: con rayas de boli),
       o.posado (tumbado en una mesa: o.rot gira sobre la vertical), o.brillo.
   · fundaPetalosMT(x, y, z, o): la funda de tarjeta (11 × 7,5 cm) con los pétalos: EL CENTRO en (x, y, z). o.n (3), o.rot, o.posada (tumbada).
   · macetaMT(x, y, z, o) → { brote, top: [x, y, z] }: la maceta de barro (15 × 13 cm) con su plato, tierra, un esqueje de clavel y una
       tablilla. o.brote 0…1 (lo crecido que está; desde .6, un capullo), o.etiqueta ('clavel' | false), o.plato: false.
   · panAyerMT(x, y, z, o): la barra de ayer (34 cm), tumbada: el centro de la base. o.rot (−.1), o.golpe (instante o lista: toc: salta y
       suelta migas; o.migasX: de dónde, en cm desde el centro), o.sombra: false, o.k.
   · cestaPanMT(x, y, z, o): la cesta de mimbre de Rosa (24 × 11) con su paño y o.n barras (2). o.asa: false.
   · bancoParadaMT(x, z) → { asiento: 34, sitio, lado, suelo: [x, y, z] }: el banco de la parada (120 de ancho; el asiento a 34, el respaldo
       a 64). Ordénalo por z + 16; quien se sienta, en `sitio` (ramiroCV con sentado: 1, y: 34); `lado`: a su derecha, en el asiento.
   EL PUESTO Y LA PLAZA
   · puestoFloresMT(t, x, z, o) → { mesa, clavel, cubo: [x, y, z], carmen: [x, z], pizarra: [x, z], alto }. El puesto de Carmen: mesa de
       tablas (160 × 48, a 42) con faldón verde, tres cubos de cinc encima y tres delante, en el suelo, con claveles rojos, blancos y rosas,
       margaritas y verde; toldo de rayas amarillas (204 de ancho, a 150: no tapa a nadie) y la pizarra «CLAVELES · HOY ·», a su izquierda.
       Ocupa x ± 150, z − 64…+ 38. o.dia ('martes': cambian dos cubos), o.sinClavel (true: el clavel que asoma del cubo de delante ya
       no está: lo tiene Carmen), o.toldo ([[r, g, b], [r, g, b]]). Se llama dentro de un put_(z − 62, …). `mesa`: el hueco del tablero, a
       la derecha (la maceta); `clavel`: la flor del que asoma; `carmen`: dónde se pone ella (a la derecha, fuera del toldo).
   · plazaMT(t, o) → { puesto, parada: { poste, bus, puerta: [x, z] }, banco, sitios: PLAZA_MT }. La Plaza Mayor a las diez, con sol y sin San
       Valentín: plazaNC('manana') + el puesto (o.puesto: [x, z] | false; de serie PLAZA_MT.puesto) + la parada con su banco (o.banco: [x, z]
       | false) + tres gorriones. o.dia ('lunes' | 'martes'), o.bus ({ x, z, puerta, luces, dentro, v, dir, encima }: como plazaNC), o.items
       (put_, t), o.fx(t), o.hour (10: el reloj de la torre), o.gente, o.velador (false), o.sinClavel, o.gorriones: false.
       Ej.: const R = plazaMT(t, { dia: 'martes', bus: { puerta: 1 }, items: put_ => { … } }); postFx(t, tonoPlazaMT());
   · PLAZA_MT: los sitios probados desde cámara (el puesto, los cuatro, el banco) y sus cámaras (cEnc(...PLAZA_MT.cam.grupo)).
   EN PANTALLA (después de postFx; k = H / 1000; o.x, o.y: el centro, 0…1; o.k: tamaño (o o.w: ancho en milésimas del alto); o.rot; o.a;
   o.t0: entra en ese instante, en tres décimas; o.velo 0…1: oscurece lo de detrás). Devuelven su caja { x, y, w, h, rot, a } en px.
   · notaPantMT(t, o). o.de: 'rosa' (a boli azul, en hoja de cuadros, con su mancha de aceite: «PARA BLAS · Pan de ayer, leche, huevo, azúcar
       y canela. · No preguntes. Come. · —Rosa») | 'carmen' (a lápiz, con el dibujo del tallo y la raya del corte en diagonal: «Un dedo de
       tallo. En bies. · Agua nueva. · Todos los días. · —Carmen»). Ej.: notaPantMT(t, { de: 'carmen', t0: S.carmen, a, velo: .5 })
   · avionPantMT(t, o). El avión de Blas, desplegado y plastificado. o.cara: 'preguntas' («Pregunta 434, por escrito: ¿Qué es una torrija? ·
       El clavel está mustio. ¿Se plastifica? · —Blas (oposición)») | 'gracias' («Gracias, Rosa.», la firma «Ramiro Lagos (copia)» con su
       sello COMPULSADA y «Pregunta 442: ¿Mañana hay ayer?»; o.firma, o.sello 0…1). o.escribe ([t0, t1]: se escribe entre esos dos
       instantes; o un instante por línea), o.plastico: false (todavía sin funda), o.boli (true: el boli, mientras escribe).
   · circularPantMT(t, o) → la caja más { firma: [x, y] (el centro de la línea de firma, en px), punta: [x, y] | null (la del boli, mientras
       escribe), u }. La circular de Sinergia, plastificada. o.titulo (cadena: en una línea si cabe a buen tamaño; si no, la parte sola en dos;
       o una lista de líneas: ['SIN TIEMPO PARA', 'MARCHITARSE']), o.cabecera (una línea centrada sobre el título: 'RAMIRO LAGOS EN'; false:
       ni esa ni «A todas las plantas:»), o.numero ('CIRCULAR N.º 4'), o.cuerpo ([líneas] pequeñas bajo el título; de serie, «ENTRA EN VIGOR
       CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.»; []: nada), o.pie (una línea legible abajo, en lugar del «Mod. C-4»), o.tacha { t0,
       palabra, dur: .5 } (una raya de boli sobre esa palabra del título), o.encima { t0, txt, ts: [un instante por letra], px, dy } (a mano,
       encima de la palabra tachada), o.anade { t0, txt, dur, y: 792, px: 80 } (a mano, centrado, bajo la raya doble), o.firma { t0, txt:
       'Ramiro Lagos (copia)', dur: 2.2 } (de un trazo, en su línea), o.sello { t0, txt: 'COMPULSADA', col, sub, x, y, w, rot } (cae de
       golpe, a la derecha de la firma; x, y en px del papel de 1400 × 990), o.pendiente (true | 0…1: el sello gris «PENDIENTE DE FIRMA»,
       que se va al llegar o.firma.t0), o.petalo (t0, o { t0, dur: 1.8, en: [u, v] (dónde se posa, 0…1 del papel: [.8, .6]), rot, k }: un
       pétalo rojo cae sobre el plástico y se queda), o.boli (false: sin bolígrafo), o.fondo (true | 0…1: la mesa gris, opaca, detrás:
       para títulos y cartel), o.plastico: false, o.brillo (false: sin la banda que la recorre cada 6,2 s).
       Ej. (el inserto): circularPantMT(t, { pendiente: true, tacha: { t0: Z.tacha, palabra: 'CONSERVACIÓN' }, encima: { txt: 'RIEGO', ts:
         Z.escribe }, anade: { t0, txt: 'TODOS LOS DÍAS. A LAS SEIS.' }, firma: { t0: Z.firma[0], dur: Z.firma[1] - Z.firma[0] }, sello: { t0: Z.sello } })
       Ej. (los títulos): circularPantMT(t, { fondo: true, cabecera: 'RAMIRO LAGOS EN', titulo: ['SIN TIEMPO PARA', 'MARCHITARSE'], cuerpo: [],
         sello: { t0, txt: 'PENDIENTE DE FIRMA', col: [150, 44, 50], sub: false }, petalo: t1, boli: false })
       Ej. (el cartel): circularPantMT(t, { fondo: true, cabecera: false, titulo: 'RAMIRO LAGOS VOLVERÁ', cuerpo: [], sello: { t0 }, anade:
         { t0: t1, txt: '(a las diez de la noche)' }, pie: 'SIN TIEMPO PARA MARCHITARSE · ALMAGRE STUDIOS' })
   · fundaPantMT(t, o). La funda de tarjeta con los pétalos y su etiqueta a boli «PÉTALOS 1, 2 Y 3». o.n (3; con decimales, el siguiente va
       entrando por arriba), o.etiqueta (0…1: lo que lleva escrito; 1).

   CÁMARAS PROBADAS (dist/capturas/h_*.jpg; las pruebas, en dist/h_*.js). Plaza: PLAZA_MT.cam (grupo: el puesto y los cuatro; puesto; carmen;
   parada; banco; general; generalParada: la plaza con el banco de la parada dentro). El vaso: a 15 por cm, fino, sobre la mesa y en la moqueta
   de la planta 100 (h_cien); a 9 y a 3, en pixel. La fuente: a 13 y a 7.
   LO QUE CUESTA (1280 × 720, sin GPU, mínimos alternando): plazaMT sobre la plaza pelada, +1…3 ms (el puesto son seis copias y una veintena de
   polígonos); vasoMT fino a 15 por cm, 1,3 ms (en pixel, 0,3); fuenteMT, 2,5; notaPantMT, 3; fundaPantMT, 3,5; avionPantMT, 7; circularPantMT a
   pantalla completa, 6 con su funda y de 8 a 11 con el fondo, lo escrito, el boli y el pétalo (la funda de plFundaTN costaba 5 ms más y el fondo
   en degradado radial, 3,5: por eso van cosPlasticoMT y un fondo liso con dos franjas).
   ===================================================================== */
const COS_MT = {};
/* LA PLAZA: los sitios probados desde cámara. El puesto NO cabe en (−520, 720): ahí está el banco de la plaza de (−560, 760), girado. Va a su
   izquierda; Carmen, a la derecha del puesto, donde ya estaba. El banco de la parada, a la derecha del poste (1180, 520) */
const PLAZA_MT = { puesto: [-770, 716], carmen: [-600, 690], alba: [-470, 700], rosa: [-330, 690], ramiro: [-190, 700], banco: [1300, 566],
  cam: { grupo: [-470, 700, 1.75, -62, 70, 80, -130], puesto: [-700, 700, 2.7, -62, 90, 150, -120], carmen: [-640, 690, 4.4, -52, 90, 250, -100], parada: [1250, 640, 1.6, -80, 60, 100, -140], banco: [1290, 566, 3.2, -44, 80, 150, -110], general: [0, 1000, .62, -420, 40, -900, -260], generalParada: [640, 1000, .62, -420, 40, -900, -260] } };

/* ===================================================================== AYUDAS ===================================================================== */
const cosOpMT = (v, d) => v == null ? d : v === true ? 1 : v === false ? 0 : typeof v === 'object' ? 1 : +v;
/* los instantes de v (un número o una lista) que ya han pasado en t, en orden */
function cosPasadosMT(v, t) { if (v == null || v === false) return []; const L = typeof v === 'number' ? [v] : Array.isArray(v) ? v : []; return L.filter(q => typeof q === 'number' && t >= q).sort((a, b) => a - b); }
/* dibuja alrededor de un punto del mundo (x, altura y, z), en centímetros: dentro de f(g, u) el origen es ese punto, +y va hacia ABAJO y una unidad
   es 1 cm × o.k (u: px por cm). o.rot, o.flip, o.a, o.margen (cm que puede salirse del cuadro: 70). Devuelve si ha pintado */
function cosEnMT(x, y, z, o, f) { if (z - CAM.z < 15) return false; const a = o.a ?? 1; if (a <= .01) return false; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1), m = (o.margen ?? 70) * u;
  if (p[0] < -m || p[0] > W + m || p[1] < -m || p[1] > H + m) return false;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.imageSmoothingEnabled = true; f(ctx, u); ctx.restore(); T0(); return true; }
/* la letra de mano (Caveat) en el contexto g: escribe txt desde (x, y) (y: la línea base) hasta la fracción f, destapándola de izquierda a
   derecha. o.max (ancho máximo: se estrecha), o.centro / o.dcha (x es el centro / el final), o.rot, o.skew (para enderezarla: la letra redonda
   de Blas), o.peso (700), o.gordo (trazo de más, en fracción del cuerpo), o.alfa. Devuelve { w, x0, punta: [x, y] } */
function cosManoMT(g, txt, x, y, px, f, col, o = {}) { g.save(); g.font = `${o.peso ?? 700} ${px}px "Caveat", cursive`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const w = g.measureText(txt).width || 1, kx = o.max ? Math.min(1, o.max / w) : 1, x0 = o.centro ? x - w * kx / 2 : o.dcha ? x - w * kx : x, rot = o.rot ?? 0; f = clamp(f ?? 1);
  const n = txt.length, fn = f * n, ni = Math.min(n, Math.floor(fn)), wi = g.measureText(txt.slice(0, ni)).width, wj = ni < n ? g.measureText(txt.slice(0, ni + 1)).width : wi, wx = lerp(wi, wj, fn - ni) * kx;
  const R = { w: w * kx, x0, punta: [x0 + Math.cos(rot) * wx, y + Math.sin(rot) * wx - px * .12] }; if (f <= 0) { g.restore(); return R; }
  g.translate(x0, y); if (rot) g.rotate(rot); if (f < 1) { g.beginPath(); g.rect(-px, -px * 1.5, wx + px, px * 2.6); g.clip(); } if (o.skew) g.transform(1, 0, o.skew, 1, 0, 0); g.scale(kx, 1);
  g.fillStyle = g.strokeStyle = cssc(col, o.alfa ?? .94); g.fillText(txt, 0, 0); if (o.gordo) { g.lineWidth = px * o.gordo; g.lineJoin = 'round'; g.strokeText(txt, 0, 0); }
  g.restore(); return R; }
/* cuánto lleva escrito un texto en t: con ts (un instante por letra, sin contar espacios, o uno por carácter), o desde t0 a cps letras por segundo */
function cosEscritoMT(txt, t, t0, ts, cps = 9) { const N = txt.length || 1; if (Array.isArray(ts) && ts.length) { let c = 0, ult = -1e9; for (const q of ts) if (t >= q) { c++; if (q > ult) ult = q; } if (!c) return 0;
    let ne = 0; for (const ch of txt) if (ch !== ' ') ne++; let n = c; if (ts.length !== N && ts.length === ne) { n = 0; let q = c; for (let j = 0; j < N && q > 0; j++) { if (txt[j] !== ' ') q--; n = j + 1; } } else if (ts.length !== N) n = c / ts.length * N;
    return clamp((n - 1 + clamp((t - ult) / .14)) / N); }
  return clamp((t - (t0 ?? 0)) * cps / N); }
/* LA LETRA LIGADA de la Copia (la de urEscribeSV) con lo que le faltaba para firmar «Ramiro Lagos (copia)»: la c, la p y los paréntesis (estos,
   levantando la punta). Devuelve los trazos ({ S: [[x, y]…], L: largo acumulado }), los puntos de las íes, el ancho y el largo total */
const COS_LIGA_MT = { c: { w: .92, p: [[.42, .58], [.74, .86], [.52, 1.0], [.2, .74], [.15, .3], [.36, .03], [.64, .06], [.92, .14]] },
  p: { w: 1.06, p: [[.16, .5], [.27, 1.0], [.3, .2], [.3, -.95], [.31, .3], [.42, .84], [.64, 1.0], [.86, .72], [.83, .28], [.58, .04], [.36, .18], [.72, .06], [1.06, .14]] },
  '(': { w: .7, suelto: true, p: [[.56, 2.1], [.26, 1.45], [.16, .6], [.3, -.2], [.54, -.6]] }, ')': { w: .7, suelto: true, p: [[.12, 2.1], [.42, 1.45], [.52, .6], [.38, -.2], [.14, -.6]] } };
function cosLigaMT(txt) { const K = COS_MT.liga || (COS_MT.liga = {}); if (K[txt]) return K[txt]; const T = [], dots = []; let cur = null, x = 0, alto = false;
  const G = ch => COS_LIGA_MT[ch] || (typeof LIGA_SV !== 'undefined' ? LIGA_SV[ch] : null), cierra = () => { if (cur && cur.length > 1) T.push(cur); cur = null; };
  for (const ch of txt) { const gl = G(ch); if (!gl) { x += .62; continue; }
    if (gl.suelto) { cierra(); cur = gl.p.map(([px, py]) => [x + px + py * .2, py]); cierra(); x += gl.w; alto = false; continue; }
    let pts = gl.p; if (alto && cur) { let i = 0; while (i < pts.length - 2 && pts[i][1] < .6) i++; pts = pts.slice(i); } if (!cur) cur = [];
    for (const [px, py] of pts) cur.push([x + px + py * .2, py]); if (ch === 'i') dots.push([x + .33 + 1.52 * .2, 1.52]); x += gl.w; alto = !!gl.alto; }
  cierra(); let len = 0; const R = T.map(P => { const S = [], n = P.length; for (let i = 0; i < n - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
      for (let j = 0; j < 8; j++) { const u = j / 8, u2 = u * u, u3 = u2 * u, q = d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u3); S.push([q(0), q(1)]); } }
    S.push(P[n - 1]); const L = [len]; for (let i = 1; i < S.length; i++) { len += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); L.push(len); } return { S, L }; });
  return K[txt] = { T: R, dots, w: x + .2, len }; }
/* firma txt con esa letra hasta la fracción u, desde x con la línea base en y y la altura de la x en `em` (unidades del contexto). El último 6 %,
   los puntos de las íes. o.col, o.lw. Devuelve la punta [x, y, alto] */
function cosFirmaMT(g, txt, x, y, em, u = 1, o = {}) { const T = cosLigaMT(txt), nd = T.dots.length, fr = nd ? .94 : 1, d = clamp(u / fr) * T.len, lw = o.lw ?? Math.max(1, em * .085); let tip = [x, y, 0];
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = cssc(o.col || [22, 26, 60], o.alfa ?? .95); g.lineWidth = lw;
  for (const { S, L } of T.T) { if (L[0] >= d && d < T.len) break; const pt = i => [x + S[i][0] * em, y - S[i][1] * em]; let q = pt(0); g.beginPath(); g.moveTo(q[0], q[1]); tip = [q[0], q[1], 0];
    for (let i = 1; i < S.length; i++) { const p = pt(i); if (L[i] > d) { const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); tip = [lerp(q[0], p[0], f), lerp(q[1], p[1], f), 0]; g.lineTo(tip[0], tip[1]); break; } g.lineTo(p[0], p[1]); q = p; tip = [p[0], p[1], 0]; }
    g.stroke(); }
  if (nd && u > fr) { const e = clamp((u - fr) / (1 - fr)) * nd, k = Math.min(nd - 1, Math.floor(e)), D = i => [x + T.dots[i][0] * em, y - T.dots[i][1] * em];
    for (let i = 0; i < nd; i++) if (e - i >= .6) { const q = D(i); g.beginPath(); g.arc(q[0], q[1], lw * .66, 0, TAU); g.fill(); }
    const de = k ? D(k - 1) : tip, a = D(k), f = clamp((e - k) / .6); tip = [lerp(de[0], a[0], sm(f)), lerp(de[1], a[1], sm(f)), Math.sin(f * PI) * em * .5]; }
  g.restore(); return tip; }
/* una funda de plastificar de cara, en px: el centro en (X, Y), w × h px. o.rot, o.aplasta (tumbada: la altura por ese factor), y lo de plFundaTN */
function cosFundaMT(X, Y, w, h, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(X, Y); if (o.aplasta) ctx.scale(1, o.aplasta); if (o.rot) ctx.rotate(o.rot); ctx.imageSmoothingEnabled = true;
  if (typeof plFundaTN === 'function') plFundaTN(ctx, w, h, { t: T_TP, ...o }); else { ctx.globalAlpha = o.a ?? 1; ctx.fillStyle = 'rgba(214,230,248,.3)'; ctx.fillRect(-w / 2, -h / 2, w, h); if (o.dentro) o.dentro(ctx, w, h, Math.min(w, h) / 21); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, w * .012); ctx.strokeRect(-w / 2, -h / 2, w, h); }
  ctx.restore(); T0(); }
/* LA FUNDA DE UN INSERTO GRANDE, barata: el mismo material que plFundaTN (el canto blanco, la línea del sellado, dos reflejos fijos y la banda de
   brillo que la recorre), pero sin rellenos de pantalla entera: el plástico lechoso solo se pinta en el margen (lo de dentro lo tapa el papel) y
   cada reflejo, en su franja. En el contexto g, centrada en (0, 0), w × h px. o.m (el margen que le saca al papel), o.cel, o.a, o.sombra, o.leche,
   o.dentro(g), o.encima(g), o.brillo (false: sin banda; 0…1: su posición; sin dar, pasa sola cada o.cada s), o.t, o.fase */
function cosPlasticoMT(g, w, h, o = {}) { const c = o.cel ?? Math.min(w, h) / 21, r = Math.min(2.3 * c, w / 2, h / 2), A = o.a ?? 1, m = o.m ?? c, Ld = Math.hypot(w, h);
  const camino = (d = 0) => { g.beginPath(); g.roundRect(-w / 2 + d, -h / 2 + d, w - 2 * d, h - 2 * d, Math.max(.5, r - d)); };
  g.save(); g.globalAlpha = A; g.lineJoin = 'round'; g.lineCap = 'round';
  if (o.sombra) { g.save(); g.translate(.55 * c, .75 * c); camino(); g.fillStyle = `rgba(18,20,36,${o.sombra})`; g.fill(); g.restore(); }
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, r); g.rect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m); g.fillStyle = `rgba(206,224,244,${(o.leche ?? .16) + .1})`; g.fill('evenodd');
  if (o.dentro) { g.save(); o.dentro(g, w, h, c); g.restore(); g.globalAlpha = A; }
  { const lw = Math.max(1, .13 * c), d = .62 * c; camino(d + lw); g.strokeStyle = 'rgba(30,50,84,.2)'; g.lineWidth = lw; g.stroke(); camino(d); g.strokeStyle = 'rgba(255,255,255,.62)'; g.lineWidth = lw; g.stroke(); }
  if (o.encima) { g.save(); o.encima(g, w, h, c); g.restore(); g.globalAlpha = A; }
  { const banda = (p, an, al) => { const q = clamp((p + .5) / 2), d = an * Ld, gr = g.createLinearGradient(-d, 0, d, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${al})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.save(); g.translate((2 * q - 1) * w, (2 * q - 1) * h); g.rotate(Math.atan2(h, w)); g.fillStyle = gr; g.fillRect(-d, -Ld, 2 * d, 2 * Ld); g.restore(); };
    let p = null; if (typeof o.brillo === 'number') p = lerp(-.3, 1.3, o.brillo); else if (o.brillo !== false) { const u = ((((o.t ?? 0) / (o.cada ?? 4.4) + .15 + (o.fase ?? 0)) % 1) + 1) % 1; if (u < .24) p = lerp(-.3, 1.3, u / .24); }
    g.save(); camino(); g.clip(); banda(.17, .06, .2); banda(.29, .025, .14); if (p !== null && p > -.3 && p < 1.3) { banda(p, .065, .56); banda(p - .13, .025, .3); } g.restore(); }
  { const lo = Math.max(1, .1 * c), lb = Math.max(1, .2 * c); camino(); g.strokeStyle = 'rgba(30,46,74,.6)'; g.lineWidth = lo; g.stroke(); camino(lo * .5 + lb * .5); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = lb; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = lb * .8; g.beginPath(); g.arc(-w / 2 + r, -h / 2 + r, Math.max(.5, r - lb * 2.1), PI + .25, PI * 1.5 - .25); g.stroke(); }
  g.restore(); }
/* el vaho: volutas que suben y se deshacen (dentro de cosEnMT), desde (x, y), hasta `alto` cm */
function cosVahoMT(g, t, x, y, a, alto = 13, seed = 0) { if (a <= .02) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const gr = g.createLinearGradient(0, y, 0, y - alto); gr.addColorStop(0, 'rgba(246,248,252,0)'); gr.addColorStop(.25, `rgba(246,248,252,${.42 * a})`); gr.addColorStop(.7, `rgba(246,248,252,${.2 * a})`); gr.addColorStop(1, 'rgba(246,248,252,0)'); g.strokeStyle = gr;
  for (let i = 0; i < 3; i++) { const x0 = x + (i - 1) * alto * .2, ph = t * (1 + i * .23) + i * 2.4 + seed * 9, n = 12; g.lineWidth = .34 + (i % 2) * .16; g.beginPath();
    for (let j = 0; j <= n; j++) { const u = j / n, xx = x0 + Math.sin(u * (4.4 + i) - ph) * alto * .05 * (.3 + u * 1.3) + (i - 1) * u * alto * .06; j ? g.lineTo(xx, y - u * alto) : g.moveTo(xx, y - u * alto); } g.stroke(); }
  g.restore(); }

/* ===================================================================== EL CLAVEL ===================================================================== */
/* las flores, pintadas una vez: cinco estados (le faltan de 0 a 4 pétalos), cada uno fresco y quemado (para mezclar según se pone mustio), en fino
   (440 × 330; el cuello, abajo, en (220, 318); 32,8 px por cm) y en pixel (9 × 8 celdas de 1,3 cm; el cuello abajo, en medio) */
function cosFloresMT() { if (COS_MT.flores) return COS_MT.flores; const R = { fino: [], finoM: [], px: [], pxM: [] };
  const QUITA = [[], [[0, 6], [1, 5]], [[0, 2], [1, 1]], [[0, 8], [1, 6], [2, 4]], [[0, 0], [0, 4], [1, 3], [2, 0]]];
  for (let n = 0; n <= 4; n++) { const c = mk(440, 330), g = c.getContext('2d'), B = [220, 262], fuera = new Set(), kl = 1 - .03 * n; g.lineCap = 'round'; g.lineJoin = 'round'; for (let j = 1; j <= n; j++) for (const [a, b] of QUITA[j]) fuera.add(a * 10 + b);
    const petalo = (an, L, hw, col, borde) => { const sx = Math.sin(an), cy = -Math.cos(an), px = cy * -1, py = sx, T = [B[0] + sx * L, B[1] + cy * L], m = 6; g.beginPath(); g.moveTo(B[0], B[1]); g.quadraticCurveTo(B[0] + sx * L * .5 - px * hw * .9, B[1] + cy * L * .5 - py * hw * .9, T[0] - px * hw, T[1] - py * hw);
      for (let i = 1; i <= m * 2; i++) { const v = i / (m * 2), d = (i % 2 ? L * .075 : 0) + Math.sin(v * PI) * L * .06; g.lineTo(T[0] + px * hw * (v * 2 - 1) + sx * d, T[1] + py * hw * (v * 2 - 1) + cy * d); }
      g.quadraticCurveTo(B[0] + sx * L * .5 + px * hw * .9, B[1] + cy * L * .5 + py * hw * .9, B[0], B[1]); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = borde; g.lineWidth = 2.2; g.stroke(); };
    /* (los que quedan junto a un hueco se abren un poco: la flor se descompone) */ const ab = (i, c0) => (i - c0) * (1 + .05 * n);
    for (let i = 0; i < 9; i++) if (!fuera.has(i)) petalo(ab(i, 4) * .36, (176 - Math.abs(i - 4) * 9) * kl, 40, i % 2 ? 'rgb(158,18,38)' : 'rgb(176,22,42)', 'rgb(110,8,26)');
    for (let i = 0; i < 7; i++) if (!fuera.has(10 + i)) petalo(ab(i, 3) * .37 + .05, (150 - Math.abs(i - 3) * 9) * kl, 38, i % 2 ? 'rgb(214,34,50)' : 'rgb(202,28,46)', 'rgb(136,12,32)');
    for (let i = 0; i < 5; i++) if (!fuera.has(20 + i)) petalo(ab(i, 2) * .4 - .04, (116 - Math.abs(i - 2) * 9) * kl, 36, i % 2 ? 'rgb(232,58,70)' : 'rgb(240,76,86)', 'rgb(164,20,40)');
    for (let i = 0; i < 3; i++) petalo((i - 1) * .42 + .06, 80 * kl, 30, 'rgb(246,104,110)', 'rgb(190,36,54)');
    /* el cáliz, con sus puntas */ g.beginPath(); [[-12, 54], [-22, -4], [-14, -24], [-7, -8], [0, -28], [7, -8], [14, -24], [22, -4], [12, 54]].forEach(([dx, dy], i) => i ? g.lineTo(B[0] + dx, B[1] + dy) : g.moveTo(B[0] + dx, B[1] + dy)); g.quadraticCurveTo(B[0], B[1] + 62, B[0] - 12, B[1] + 54); g.closePath();
    g.fillStyle = 'rgb(84,160,88)'; g.fill(); g.strokeStyle = 'rgb(34,92,56)'; g.lineWidth = 2.4; g.stroke(); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(B[0] - 8, B[1] + 18, 4, 22, .1, 0, TAU); g.fill();
    const m = mk(440, 330), q = m.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(96,44,36,.44)'; q.fillRect(0, 0, 440, 238); q.fillStyle = 'rgba(128,112,48,.34)'; q.fillRect(0, 238, 440, 92);
    R.fino.push(c); R.finoM.push(m); }
  const PXF = [['..R.R.R..', '.RLRRRLR.', 'RRLRDRRRR', 'RDRRLRDRD', '.RRDRRRD.', '..DRRRD..'], ['..R.R....', '.RLRRRL..', 'RRLRDRRR.', 'RDRRLRDRD', '.RRDRRRD.', '..DRRRD..'], ['....R....', '..LRRRL..', '.RLRDRRR.', 'RDRRLRDRD', '.RRDRRRD.', '..DRRRD..'],
    ['....R....', '..LRRR...', '.RLRDRR..', 'RDRRLRDR.', '.RRDRRRD.', '..DRRRD..'], ['.........', '...RRR...', '..LRDRR..', '.DRRLRD..', '.RRDRRR..', '..DRRD...']], CAL = ['...GGG...', '...gGg...'];
  const COL = [{ R: 'rgb(222,34,50)', D: 'rgb(150,16,36)', L: 'rgb(248,106,112)', G: 'rgb(74,150,76)', g: 'rgb(40,104,58)' }, { R: 'rgb(168,36,44)', D: 'rgb(110,20,32)', L: 'rgb(204,100,98)', G: 'rgb(104,142,70)', g: 'rgb(66,100,52)' }];
  for (let n = 0; n <= 4; n++) COL.forEach((C, m) => { const c = mk(9, 8), q = c.getContext('2d'); PXF[n].concat(CAL).forEach((r, j) => r.split('').forEach((ch, i) => { if (C[ch]) { q.fillStyle = C[ch]; q.fillRect(i, j, 1, 1); } })); (m ? R.pxM : R.px).push(c); });
  return COS_MT.flores = R; }
/* la geometría del clavel, en cm, con el cabo en (0, 0) y +y hacia ARRIBA: el tallo va recto, inclinado `rot`, hasta sB; de ahí al cuello se vence
   (más cuanto más arriba). Devuelve los puntos del tallo P = [x, y, ángulo, s], at(s), el cuello, el ángulo de la flor y su centro */
function cosClavelGeoMT(o, rot, sB0) { const mu = clamp(cosOpMT(o.mustio, 0)) * (1 - clamp(cosOpMT(o.endereza, 0))), lado = (o.lado ?? 1) < 0 ? -1 : 1, L = (o.largo ?? 22) * clamp(o.tallo ?? 1, .3, 1.3), kf = o.kFlor ?? 1.08;
  const sB = clamp(sB0 != null ? lerp(Math.max(sB0, L - 8.5), sB0, sm((mu - .35) / .5)) : L - 8.5 - 3 * mu, 0, L - 2.5), dob = mu * 2.5 * lado, N = 24, P = [], th = s => rot + dob * Math.pow(clamp((s - sB) / (L - sB)), 1.3); let x = 0, y = 0;
  for (let i = 0; i <= N; i++) { const s = L * i / N; P.push([x, y, th(s), s]); const tm = th(L * (i + .5) / N); x += Math.sin(tm) * L / N; y += Math.cos(tm) * L / N; }
  const at = s => { const f = clamp(s / L) * N, i = Math.min(N - 1, Math.floor(f)), q = f - i, a = P[i], b = P[i + 1]; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q)]; };
  const fin = P[N], ang = fin[2] + mu * .3 * lado; return { mu, lado, L, P, at, N, kf, cuello: fin, ang, flor: [fin[0] + Math.sin(ang) * 4.4 * kf, fin[1] + Math.cos(ang) * 4.4 * kf], bies: (o.tallo ?? 1) < .995 }; }
/* un tramo del tallo (de s0 a s1), de w cm de grueso, desplazado dx (lo que quiebra el agua). El contexto, en cm con +y hacia abajo y el origen en el cabo */
function cosTramoMT(g, G, s0, s1, w, col, dx = 0) { if (s1 - s0 < .01) return; const a = G.at(s0), b = G.at(s1); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath(); g.moveTo(a[0] + dx, -a[1]); for (const p of G.P) if (p[3] > s0 && p[3] < s1) g.lineTo(p[0] + dx, -p[1]); g.lineTo(b[0] + dx, -b[1]); g.stroke(); }
/* el tallo de s0 a s1, con sus dos tonos (fino) o de un color (pixel); `agua`: visto a través del agua (más claro y más gordo) */
function cosTalloMT(g, G, s0, s1, fino, agua, dx = 0) { const am = G.mu, os = mixc([34, 92, 56], [70, 96, 44], am * .6), cl = mixc([86, 160, 94], [128, 152, 78], am * .6);
  if (fino) { cosTramoMT(g, G, s0, s1, agua ? .78 : .64, cssc(agua ? mixc(os, [150, 196, 200], .35) : os), dx); cosTramoMT(g, G, s0, s1, agua ? .46 : .36, cssc(agua ? mixc(cl, [190, 226, 226], .4) : cl), dx - .04); }
  else cosTramoMT(g, G, s0, s1, agua ? 1.5 : 1.3, cssc(agua ? [108, 168, 132] : mixc([74, 150, 76], [110, 140, 70], am * .6)), dx); }
/* EL CABO: recto, viejo y pardo (tallo entero), o recién cortado EN BIES (un dedo menos): la punta en diagonal y la cara del corte, verde clara */
function cosCaboMT(g, G, fino, agua, dx = 0) { const a = G.P[0], w = fino ? (agua ? .78 : .64) : (agua ? 1.5 : 1.3), h0 = w * (G.bies ? 1.7 : 1.2); g.save(); g.translate(a[0] + dx, -a[1]); g.rotate(a[2]);
  if (G.bies) { g.fillStyle = cssc(fino ? [34, 92, 56] : [74, 150, 76]); g.beginPath(); g.moveTo(-w / 2, -h0 - .06); g.lineTo(w / 2, -h0 - .06); g.lineTo(w / 2, 0); g.lineTo(-w / 2, -h0); g.closePath(); g.fill();
    g.save(); g.translate(0, -h0 / 2); g.rotate(Math.atan2(h0, w)); g.fillStyle = 'rgb(218,240,182)'; g.beginPath(); g.ellipse(0, 0, Math.hypot(w, h0) / 2, w * (fino ? .3 : .32), 0, 0, TAU); g.fill(); if (fino) { g.strokeStyle = 'rgba(34,92,56,.9)'; g.lineWidth = .07; g.stroke(); g.fillStyle = 'rgba(120,170,96,.7)'; g.beginPath(); g.ellipse(0, 0, Math.hypot(w, h0) / 5, w * .09, 0, 0, TAU); g.fill(); } g.restore(); }
  else { g.fillStyle = cssc(fino ? [34, 92, 56] : [74, 150, 76]); g.fillRect(-w / 2, -h0 - .06, w, h0 + .06); g.fillStyle = 'rgb(124,98,56)'; g.fillRect(-w / 2, -.5, w, .5); if (fino) { g.fillStyle = 'rgb(92,70,40)'; g.beginPath(); g.ellipse(0, 0, w / 2, w * .16, 0, 0, TAU); g.fill(); } }
  g.restore(); return h0; }
/* lo de fuera: el tallo desde sA, las hojas y la flor (mismo contexto) */
function cosClavelPintaMT(g, G, o, sA, fino) { const F = cosFloresMT(), mu = G.mu, n = G.falta ?? 0, A = g.globalAlpha;
  /* las hojas: una a cada lado, en sus nudos; mustias, cuelgan */
  const hoja = (s, sg, largo) => { if (s < sA + .5) return; const p = G.at(s), an = p[2] + sg * (.7 + mu * 1.15), dx = Math.sin(an), dy = -Math.cos(an), nx = -dy, ny = dx, X = p[0], Y = -p[1];
    if (!fino) { g.strokeStyle = cssc(mixc([40, 104, 58], [72, 100, 50], mu * .7)); g.lineWidth = 1.3; g.lineCap = 'butt'; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + dx * 2.8, Y + dy * 2.8); g.stroke(); return; }
    const tx = X + dx * largo, ty = Y + dy * largo + mu * 1.2, mx = X + dx * largo * .5, my = Y + dy * largo * .5; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(mx + nx * .95, my + ny * .95, tx, ty); g.quadraticCurveTo(mx - nx * .7, my - ny * .7, X, Y); g.closePath();
    g.fillStyle = cssc(mixc([70, 142, 86], [122, 138, 70], mu * .6)); g.fill(); g.strokeStyle = cssc(mixc([34, 92, 56], [70, 90, 44], mu * .6)); g.lineWidth = .11; g.stroke(); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(mx + nx * .1, my + ny * .1, tx, ty); g.stroke(); };
  hoja(G.L - 7.4, -G.lado, 5.4); hoja(G.L - 4.1, G.lado, 4.8);
  cosTalloMT(g, G, sA, G.L, fino, false);
  if (fino) for (const s of [G.L - 7.4, G.L - 4.1]) if (s > sA + .3) { const p = G.at(s); g.fillStyle = cssc(mixc([58, 128, 74], [100, 120, 60], mu * .6)); g.beginPath(); g.ellipse(p[0], -p[1], .42, .28, p[2], 0, TAU); g.fill(); }
  /* la flor: gira sobre el cuello */
  g.save(); g.translate(G.cuello[0], -G.cuello[1]); g.rotate(G.ang); const dos = (c0, c1, pinta) => { g.globalAlpha = A; pinta(c0); if (mu > .04) { g.globalAlpha = A * Math.min(1, mu * 1.25); pinta(c1); } g.globalAlpha = A; };
  if (fino) { const f = G.kf / 32.82; g.imageSmoothingEnabled = true; dos(F.fino[n], F.finoM[n], c => g.drawImage(c, -220 * f, -319 * f, 440 * f, 330 * f)); }
  else { g.imageSmoothingEnabled = false; dos(F.px[n], F.pxM[n], c => g.drawImage(c, -5.85, -10.2, 11.7, 10.4)); g.imageSmoothingEnabled = true; }
  g.restore(); }
/* abre un contexto en cm con el origen en el px (X, Y): en fino, a u px por cm; en pixel, a celdas enteras (1,3 cm = una celda) */
function cosClavelCtxMT(X, Y, u, z, k, fino, a, f) { const uF = fino ? u : (typeof carCelCV === 'function' ? carCelCV(z, k) : Math.max(1, Math.round(1.3 * u))) / 1.3;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(fino ? X : Math.round(X), fino ? Y : Math.round(Y)); ctx.scale(uF, uF); ctx.globalAlpha = a; ctx.lineJoin = 'round'; f(ctx, uF); ctx.restore(); T0(); }
/* EL CLAVEL SOLO (ver la cabecera): (x, y, z) es el cabo del tallo */
function clavelMT(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, G = cosClavelGeoMT(o, o.rot ?? 0), a = o.a ?? 1; G.falta = clamp(Math.round(o.petalos ?? 0), 0, 4);
  const R = { flor: [x + G.flor[0] * k, Y + G.flor[1] * k, z], cuello: [x + G.cuello[0] * k, Y + G.cuello[1] * k, z], cabo: [x, Y, z] }; if (z - CAM.z < 15 || a <= .01) return R;
  const p = toPx(PJ(x, -Y, z)), u = PS(z) * U * k, fino = o.fino ?? PS(z) * k >= 10; if (p[0] < -40 * u || p[0] > W + 40 * u || p[1] < -40 * u || p[1] > H + 40 * u) return R;
  cosClavelCtxMT(p[0], p[1], u, z, k, fino, a, g => { const h0 = cosCaboMT(g, G, fino, false); cosClavelPintaMT(g, G, o, h0, fino); }); return R; }

/* ===================================================================== EL VASO ===================================================================== */
function cosCristalMT(g, hV) { g.beginPath(); g.moveTo(-4.5, -hV); g.lineTo(-3.78, -1); g.quadraticCurveTo(-3.7, 0, -2.9, 0); g.lineTo(2.9, 0); g.quadraticCurveTo(3.7, 0, 3.78, -1); g.lineTo(4.5, -hV); g.closePath(); }
/* un pétalo suelto (en cm, dentro de cosEnMT): en (px, py), girado r2 y aplastado ap (1 de cara; .42 tumbado). s: tamaño; nunca menos de 2,6 px */
function cosPetaloMT(g, u, px, py, r2, ap, s = 1) { s = Math.max(s, 2.6 / (2.7 * u)); g.save(); g.translate(px, py); g.rotate(r2); g.scale(s, s * ap);
  g.beginPath(); g.moveTo(0, 1.25); g.bezierCurveTo(-1.5, .7, -1.9, -.5, -1.35, -1.15); g.lineTo(-.85, -.8); g.lineTo(-.45, -1.35); g.lineTo(0, -.9); g.lineTo(.5, -1.35); g.lineTo(.9, -.8); g.lineTo(1.35, -1.15); g.bezierCurveTo(1.9, -.5, 1.5, .7, 0, 1.25); g.closePath();
  g.fillStyle = 'rgb(212,28,46)'; g.fill(); if (u * s > 5) { g.strokeStyle = 'rgba(128,10,30,.75)'; g.lineWidth = .11; g.stroke(); }
  g.fillStyle = 'rgba(248,108,114,.85)'; g.beginPath(); g.ellipse(-.25, -.2, .78, .5, .3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,214,206,.8)'; g.beginPath(); g.ellipse(0, .92, .3, .26, 0, 0, TAU); g.fill();
  if (u * s > 9) { g.strokeStyle = 'rgba(150,14,34,.45)'; g.lineWidth = .07; for (const d of [-.5, 0, .5]) { g.beginPath(); g.moveTo(d * .3, .8); g.quadraticCurveTo(d * .9, 0, d * 1.5, -.85); g.stroke(); } }
  g.restore(); }
/* la caída de un pétalo: q 0…1 → [x, y, giro, aplastado] entre (x0, y0) y (x1, y1) (cm del contexto, +y hacia abajo) */
function cosCaidaMT(q, x0, y0, x1, y1, seed = 0) { if (q >= 1) return [x1, y1, .5 + seed * 2.3, .5]; const e = q * q * (3 - 2 * q);
  return [lerp(x0, x1, q) + Math.sin(q * 9 + seed * 5) * 2.8 * (1 - q), lerp(y0, y1, e * .55 + q * q * .45), q * 5 + seed * 3, .5 + .5 * Math.abs(Math.cos(q * 8 + seed))]; }
/* EL VASO CON EL CLAVEL (ver la cabecera) */
function vasoMT(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, t = o.t ?? T_TP, hV = 12, nv = clamp(o.nivel ?? .55), yw = .8 + (hV - 1.8) * nv, hay = o.clavel !== false, a = o.a ?? 1;
  const mu0 = clamp(cosOpMT(o.mustio, 0)) * (1 - clamp(cosOpMT(o.endereza, 0))), lado = (o.lado ?? 1) < 0 ? -1 : 1, rot = lado * ((o.rot ?? .1) + .26 * mu0), bx = -lado * (1.2 + 1.2 * mu0), cr = Math.cos(rot), sRim = (hV - .8) / cr, sW = clamp((yw - .8) / cr, 0, sRim);
  const caidas = cosPasadosMT(o.cae, t), G = hay ? cosClavelGeoMT(o, rot, sRim + .5) : null; if (G) G.falta = clamp(Math.round(o.petalos ?? 0) + caidas.length, 0, 4);
  const R = { boca: [x, Y + hV * k, z], agua: [x, Y + yw * k, z], nivel: nv, flor: [x, Y + 26 * k, z], cabo: [x + bx * k, Y + .8 * k, z], cuello: [x, Y + 22 * k, z] };
  if (G) { R.flor = [x + (bx + G.flor[0]) * k, Y + (.8 + G.flor[1]) * k, z]; R.cuello = [x + (bx + G.cuello[0]) * k, Y + (.8 + G.cuello[1]) * k, z]; }
  if (z - CAM.z < 15 || a <= .01) return R; const p0 = toPx(PJ(x, -Y, z)), u0 = PS(z) * U * k, fino = o.fino ?? PS(z) * k >= 10, wc = mixc([150, 170, 146], [116, 190, 240], sm((nv - .08) / .45)), ll = clamp(cosOpMT(o.llena, 0));
  const rxw = lerp(3.7, 4.5, yw / hV) - .22, gotas = cosPasadosMT(o.gota, t), bamb = gotas.length && t - gotas[gotas.length - 1] < .9 ? Math.sin((t - gotas[gotas.length - 1]) * 22) * .12 * (1 - (t - gotas[gotas.length - 1]) / .9) : 0, ys = yw + bamb + (ll > 0 ? Math.sin(t * 13) * .12 * ll : 0);
  /* 1 · la sombra, el cristal por detrás y el agua */
  const visto = cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.1, .9 / u);
    if (o.sombra !== false) { g.fillStyle = 'rgba(30,24,32,.26)'; g.beginPath(); g.ellipse(.7, .4, 5.2, 1.25, 0, 0, TAU); g.fill(); }
    cosCristalMT(g, hV); g.fillStyle = 'rgba(214,232,246,.2)'; g.fill(); g.strokeStyle = 'rgba(150,186,208,.6)'; g.lineWidth = lw; g.beginPath(); g.ellipse(0, -hV, 4.5, .9, 0, PI, TAU); g.stroke();
    g.save(); cosCristalMT(g, hV); g.clip(); const gw = g.createLinearGradient(0, -ys, 0, 0); gw.addColorStop(0, cssc(wc, .42)); gw.addColorStop(1, cssc(shc(wc, -.12), .6)); g.fillStyle = gw; g.fillRect(-5, -ys, 10, ys);
    g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(-5, -ys, 2.2, ys); g.restore(); });
  if (!visto) return R;
  /* 2 · el tallo, dentro: quebrado por el agua */
  if (G) cosClavelCtxMT(p0[0] + bx * u0, p0[1] - .8 * u0, u0, z, k, fino, a, g => { const h0 = cosCaboMT(g, G, fino, sW > .3, sW > .3 ? -.7 * lado : 0);
      if (sW > h0) cosTalloMT(g, G, h0, sW, fino, true, -.7 * lado); cosTalloMT(g, G, Math.max(h0, sW), sRim + .05, fino, false); });
  /* 3 · la superficie, las ondas y el cristal por delante */
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.1, .9 / u);
    g.fillStyle = cssc(shc(wc, .5), .72); g.beginPath(); g.ellipse(0, -ys, rxw, .72, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = lw * .8; g.beginPath(); g.ellipse(0, -ys, rxw, .72, 0, .15, PI - .15); g.stroke();
    if (ll > 0) for (let i = 0; i < 9; i++) { const ph = (((t * (1.3 + hsh(i, 5) * .9) + hsh(i, 7)) % 1) + 1) % 1; g.fillStyle = `rgba(240,250,255,${.75 * ll * (1 - ph)})`; g.beginPath(); g.arc((hsh(i, 3) - .5) * 5.6 * (1 - ph * .3), -ys * (.15 + .8 * ph), .2 + hsh(i, 9) * .32, 0, TAU); g.fill(); }
    if (ll > 0) { g.strokeStyle = `rgba(255,255,255,${.8 * ll})`; g.lineWidth = lw * 1.2; g.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -rxw + 2 * rxw * i / 10, yy = -ys - .35 - Math.abs(Math.sin(t * 17 + i * 1.7)) * .5 * ll; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
    for (const tg of gotas) { const ag = t - tg; if (ag > 1.3) continue;
      for (let i = 0; i < 3; i++) { const q = ag / 1.3 - i * .2; if (q <= 0 || q >= 1) continue; g.strokeStyle = `rgba(255,255,255,${.9 * (1 - q)})`; g.lineWidth = lw * 1.3; g.beginPath(); g.ellipse(0, -ys, rxw * (.12 + .88 * q), .72 * (.12 + .88 * q), 0, 0, TAU); g.stroke(); }
      if (ag < .3) { const q = ag / .3; g.fillStyle = `rgba(228,244,255,${.95 * (1 - q)})`; for (const sx of [-1, 0, 1]) { g.beginPath(); g.arc(sx * (.4 + q * 1.5), -ys - Math.sin(q * PI) * (2.4 - Math.abs(sx) * .8), .34 * (1 - q * .5), 0, TAU); g.fill(); } } }
    /* (la gota, cayendo: las dos décimas de antes) */ { const hG = o.gotaDe ?? 17, Lg = o.gota == null ? [] : typeof o.gota === 'number' ? [o.gota] : o.gota; if (hG > yw + 1) for (const tg of Lg) { const dq = (tg - t) / .2; if (dq > 0 && dq <= 1) { const yy = lerp(hG, yw, Math.pow(1 - dq, 1.5)); g.fillStyle = 'rgba(206,232,252,.95)'; g.beginPath(); g.moveTo(0, -yy - 1.25); g.quadraticCurveTo(.62, -yy - .2, 0, -yy + .46); g.quadraticCurveTo(-.62, -yy - .2, 0, -yy - 1.25); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(-.14, -yy - .05, .14, 0, TAU); g.fill(); } } }
    /* el culo del vaso, macizo */ g.save(); cosCristalMT(g, hV); g.clip(); g.fillStyle = 'rgba(206,228,242,.55)'; g.fillRect(-5, -.85, 10, .9); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-5, -.95, 10, .14); g.restore();
    cosCristalMT(g, hV); g.strokeStyle = 'rgba(168,204,226,.95)'; g.lineWidth = lw; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.62)'; g.beginPath(); g.moveTo(-3.6, -hV + 1.5); g.lineTo(-2.75, -hV + 1.5); g.lineTo(-2.3, -1.9); g.lineTo(-2.98, -1.9); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(2.55, -hV + 2, .5, hV - 4.6);
    if (fino) { g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-1.7, -hV + 1.2, .35, hV - 3.4); g.strokeStyle = 'rgba(90,130,160,.3)'; g.lineWidth = lw; g.beginPath(); g.moveTo(-4.2, -hV + .3); g.lineTo(-3.52, -1.2); g.moveTo(4.2, -hV + .3); g.lineTo(3.52, -1.2); g.stroke(); } });
  /* 4 · lo de fuera: el tallo, las hojas y la flor */
  if (G) cosClavelCtxMT(p0[0] + bx * u0, p0[1] - .8 * u0, u0, z, k, fino, a, g => cosClavelPintaMT(g, G, o, sRim - .4, fino));
  /* 5 · el borde de delante (el tallo sale por dentro) y los pétalos */
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.1, .9 / u); g.strokeStyle = 'rgba(240,248,252,.98)'; g.lineWidth = lw * 1.3; g.beginPath(); if (G && mu0 > .8) g.ellipse(0, -hV, 4.5, .9, 0, lado > 0 ? PI * .5 : 0, lado > 0 ? PI : PI * .5); else g.ellipse(0, -hV, 4.5, .9, 0, 0, PI); g.stroke();
    const n0 = Math.max(0, Math.round(o.caidos ?? 0)), sitio = i => [lado * (8 + i * 3.3 + hsh(i, 96) * 1.6), .3 + (i % 2) * .5]; for (let i = 0; i < n0; i++) { const s = sitio(i); cosPetaloMT(g, u, s[0], s[1], hsh(i, 97) * 3, .5); }
    if (G) caidas.forEach((tc, j) => { const i = n0 + j, s = o.caeA ? [(o.caeA[0] - x) / k, -(o.caeA[1] - Y) / k] : sitio(i), f0 = [bx + G.flor[0], -(.8 + G.flor[1]) + 1.5], c = cosCaidaMT(clamp((t - tc) / (o.caeDur ?? 1.7)), f0[0], f0[1], s[0], s[1], hsh(i, 98)); cosPetaloMT(g, u, c[0], c[1], c[2], c[3]); }); });
  return R; }
/* UN PÉTALO QUE CAE de `de` a `a` ([x, y, z]) y se queda (ver la cabecera) */
function petaloMT(t, t0, de, a, o = {}) { const q = clamp((t - t0) / (o.dur ?? 1.7)), z = lerp(de[2], a[2], q), R = { x: a[0], y: a[1], z: a[2], posado: q >= 1 }; if (t < t0 && !o.antes) { R.x = de[0]; R.y = de[1]; R.z = de[2]; return R; }
  const k = o.k ?? 1, c = cosCaidaMT(q, 0, 0, (a[0] - de[0]) / k, (de[1] - a[1]) / k, o.seed ?? 0); R.x = de[0] + c[0] * k; R.y = de[1] - c[1] * k; R.z = z;
  cosEnMT(de[0], de[1], z, { k, a: o.a, margen: 400 }, (g, u) => { if (q >= 1) { g.fillStyle = 'rgba(30,22,28,.2)'; g.beginPath(); g.ellipse(c[0] + .3, c[1] + .3, 1.5, .5, 0, 0, TAU); g.fill(); } cosPetaloMT(g, u, c[0], c[1], q >= 1 ? (o.rot ?? c[2]) : c[2], c[3]); }); return R; }
/* n PÉTALOS CAÍDOS alrededor de (x, y, z) */
function petalosMT(x, y, z, n, o = {}) { n = Math.max(0, Math.round(n ?? 1)); if (!n) return; const an = o.ancho ?? 7, sd = o.seed ?? 0;
  cosEnMT(x, y, z, o, (g, u) => { for (let i = 0; i < n; i++) { const px = n === 1 ? 0 : (hsh(i + sd, 31) - .5) * 2 * an * (.5 + .5 * i / n) + (i - (n - 1) / 2) * 1.6, py = (hsh(i + sd, 33) - .5) * 1.6; g.fillStyle = 'rgba(30,22,28,.2)'; g.beginPath(); g.ellipse(px + .3, py + .3, 1.5, .5, 0, 0, TAU); g.fill(); cosPetaloMT(g, u, px, py, hsh(i + sd, 35) * 3 - 1.5, .5); } }); }
/* EL DEDO DE TALLO: 4 cm; cae desde (x, y, z), bota y rueda un poco. Arriba, el corte nuevo, en bies; abajo, el cabo viejo */
function tallitoMT(t, t0, x, y, z, o = {}) { const y1 = o.suelo ?? 0, h = Math.max(0, (y || 0) - y1), tf = Math.sqrt(2 * h / 620) || .001, e = t - t0, rd = o.rueda ?? 6, R = { x, y: y || 0, z, suelo: false }; if (e < 0 && !o.antes) return R;
  let yy = y || 0, xx = x, rot = o.rot ?? .15; if (e >= tf) { const b = e - tf, tb = .22, q = clamp(b / .7); yy = y1 + (b < tb ? Math.sin(b / tb * PI) * Math.min(3, h * .14) : 0); xx = x + rd * (1 - (1 - q) * (1 - q)); rot = PI / 2 + .08 + (1 - q) * (1 - q) * 2.4 * Math.sign(rd || 1); R.suelo = b >= tb; } else if (e > 0) { yy = (y || 0) - 310 * e * e; rot += e / tf * 1.1; }
  R.x = xx; R.y = yy;
  cosEnMT(xx, yy + .35, z, { k: o.k, a: o.a }, (g, u) => { const fino = o.fino ?? u / U >= 8, w = fino ? .64 : 1.2, L = 4; if (e >= tf) { g.fillStyle = 'rgba(30,22,28,.22)'; g.beginPath(); g.ellipse(.2, .5, 2.4, .5, 0, 0, TAU); g.fill(); }
    g.rotate(rot); g.fillStyle = 'rgb(34,92,56)'; g.beginPath(); g.moveTo(-w / 2, L / 2); g.lineTo(w / 2, L / 2); g.lineTo(w / 2, -L / 2 + w * .1); g.lineTo(-w / 2, -L / 2 + w * 1.3); g.closePath(); g.fill(); g.fillStyle = 'rgb(88,162,96)'; g.fillRect(-w * .26, -L / 2 + w * 1.2, w * .5, L - w * 1.5);
    g.save(); g.translate(0, -L / 2 + w * .7); g.rotate(-Math.atan2(w * 1.2, w)); g.fillStyle = 'rgb(218,240,182)'; g.beginPath(); g.ellipse(0, 0, w * .78, w * .2, 0, 0, TAU); g.fill(); g.restore(); g.fillStyle = 'rgb(124,98,56)'; g.fillRect(-w / 2, L / 2 - .45, w, .45); }); return R; }

/* ===================================================================== LA FUENTE DE TORRIJAS ===================================================================== */
/* una torrija (dentro de cosEnMT): una rebanada gorda y ovalada (9,8 × 5,7 cm, vista un poco desde arriba), con el pie en (cx, cy). Frita y dorada,
   con su corteza tostada alrededor, azúcar y canela por encima, el brillo del almíbar y una gota que le resbala. m: mordida 0…2 (por la derecha:
   se le ve la miga, cremosa) */
function cosTorrijaMT(g, cx, cy, u, sd, m = 0) { const rx = 4.9 + (hsh(sd, 60) - .5) * .5, ry = 1.7, hh = 2.3, yB = cy - ry, yT = yB - hh, px = Math.max(.14, 1 / u), B = []; if (m > 0) B.push([cx + 5.6, yT - .2, 3.1 * sm(clamp(m))]); if (m > 1) B.push([cx + 4.3, yT + .2, 3.1 + 1.7 * sm(clamp(m - 1))]);
  const cuerpo = () => { g.beginPath(); g.moveTo(cx - rx, yT); g.ellipse(cx, yT, rx, ry, 0, PI, TAU); g.lineTo(cx + rx, yB); g.ellipse(cx, yB, rx, ry, 0, 0, PI); g.closePath(); }, sinBocados = () => { g.beginPath(); g.rect(cx - 9, cy - 11, 18, 13); for (const [bx, by, br] of B) { g.moveTo(bx + br, by); g.arc(bx, by, br, 0, TAU); } g.clip('evenodd'); };
  g.fillStyle = 'rgba(96,48,10,.3)'; g.beginPath(); g.ellipse(cx + .3, yB + .25, rx * 1.02, ry * 1.04, 0, 0, TAU); g.fill();
  g.save(); if (B.length) sinBocados();
  /* el canto: la corteza frita */ let gr = g.createLinearGradient(0, yT, 0, cy); gr.addColorStop(0, 'rgb(226,146,52)'); gr.addColorStop(.6, 'rgb(200,118,40)'); gr.addColorStop(1, 'rgb(150,80,26)'); g.fillStyle = gr; cuerpo(); g.fill();
  g.fillStyle = 'rgba(255,214,130,.3)'; g.fillRect(cx - rx * .7, yT + ry * .95, rx * 1.1, .5); g.fillStyle = 'rgba(110,54,16,.3)'; for (let i = 0; i < 7; i++) g.fillRect(cx - rx + .5 + hsh(i + sd * 5, 57) * (rx * 2 - 1), yT + ry * .6 + hsh(i + sd * 5, 58) * hh, px * 1.4, px * 2.2);
  /* la cara de arriba: la corteza alrededor y el centro, amarillo de huevo */ g.fillStyle = 'rgb(204,122,40)'; g.beginPath(); g.ellipse(cx, yT, rx, ry, 0, 0, TAU); g.fill();
  gr = g.createRadialGradient(cx - 1, yT - .3, .3, cx, yT, rx); gr.addColorStop(0, 'rgb(255,222,120)'); gr.addColorStop(.7, 'rgb(248,188,80)'); gr.addColorStop(1, 'rgb(230,156,60)'); g.fillStyle = gr; g.beginPath(); g.ellipse(cx, yT, rx - .5, ry - .26, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(200,112,36,.4)'; g.beginPath(); g.ellipse(cx + 2.3 + hsh(sd, 61) * 1.1, yT + .55, 1.4, .34, .1, 0, TAU); g.fill();
  /* canela y azúcar */ g.save(); g.beginPath(); g.ellipse(cx, yT, rx - .3, ry - .16, 0, 0, TAU); g.clip(); g.fillStyle = 'rgba(150,76,26,.28)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(cx - rx * .6 + hsh(i + sd * 3, 55) * rx * 1.2, yT - ry * .4 + hsh(i + sd * 3, 56) * ry * .9, .7 + hsh(i, sd) * .8, .22 + hsh(i, sd + 1) * .2, hsh(i, 5) - .5, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(96,44,16,.9)'; for (let i = 0; i < 16; i++) g.fillRect(cx - rx + hsh(i + sd * 9, 51) * rx * 2, yT - ry + hsh(i + sd * 9, 52) * ry * 2, px * 1.15, px * 1.15);
  g.fillStyle = 'rgba(255,255,250,.96)'; for (let i = 0; i < 14; i++) g.fillRect(cx - rx + hsh(i + sd * 7, 53) * rx * 2, yT - ry + hsh(i + sd * 7, 54) * ry * 2, px * 1.1, px * 1.1); g.restore();
  /* el brillo del almíbar */ g.fillStyle = 'rgba(255,253,236,.85)'; g.beginPath(); g.ellipse(cx - 1.9, yT - .62, 1.9, .3, -.06, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,253,236,.6)'; g.beginPath(); g.ellipse(cx + 2.4, yT - .9, .6, .16, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(255,236,170,.55)'; g.lineWidth = Math.max(.12, .8 / u); g.beginPath(); g.ellipse(cx, yT, rx - .1, ry - .06, 0, PI * .1, PI * .9); g.stroke(); g.strokeStyle = 'rgba(130,66,20,.55)'; g.beginPath(); g.ellipse(cx, yB, rx, ry, 0, PI * .08, PI * .92); g.stroke();
  /* el almíbar, que le resbala */ g.fillStyle = 'rgba(236,160,48,.92)'; g.beginPath(); g.moveTo(cx - 3.3, yT + 1.1); g.quadraticCurveTo(cx - 3.55, yT + 2.5, cx - 3.05, yT + 2.9); g.quadraticCurveTo(cx - 2.6, yT + 2.5, cx - 2.75, yT + 1.25); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,246,206,.85)'; g.fillRect(cx - 3.22, yT + 2.1, px, px * 1.7);
  g.restore();
  /* la miga del bocado: cremosa, con sus ojos */ if (B.length) { g.save(); cuerpo(); g.clip(); sinBocados(); for (const [bx, by, br] of B) { if (br < .2) continue; g.strokeStyle = 'rgb(255,238,186)'; g.lineWidth = 1.1; g.beginPath(); g.arc(bx, by, br + .5, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(176,104,40,.7)'; g.lineWidth = .14; g.beginPath(); g.arc(bx, by, br + 1.06, 0, TAU); g.stroke();
      g.fillStyle = 'rgba(226,176,96,.85)'; for (let i = 0; i < 9; i++) { const an = PI * .45 + i * .2; g.beginPath(); g.arc(bx + Math.cos(an) * (br + .5), by + Math.sin(an) * (br + .5), .13, 0, TAU); g.fill(); } } g.restore(); } }
/* el paño de cuadros rojos y blancos (dentro de cosEnMT): tapa la fuente como una carpa, hasta el pico pk (cm, negativo hacia arriba) */
function cosPanoMT(g, u, pk) { const techo = dy => { g.moveTo(-22.6, 1 + dy); g.bezierCurveTo(-20, -4 + dy, -9, pk - .5 + dy, 0, pk + dy); g.bezierCurveTo(9, pk - .5 + dy, 20, -4 + dy, 22.6, 1 + dy); };
  g.fillStyle = 'rgba(30,22,26,.24)'; g.beginPath(); g.ellipse(1, 5.4, 22.5, 2.2, 0, 0, TAU); g.fill();
  g.beginPath(); techo(0); g.quadraticCurveTo(21.6, 4.8, 16.5, 5.3); g.quadraticCurveTo(12, 6.5, 8, 5.6); g.quadraticCurveTo(4, 4.8, 0, 6.1); g.quadraticCurveTo(-4, 7, -8, 5.7); g.quadraticCurveTo(-12, 4.8, -16.5, 5.5); g.quadraticCurveTo(-21.6, 4.8, -22.6, 1); g.closePath();
  g.save(); g.fillStyle = 'rgb(252,248,240)'; g.fill(); g.clip(); g.fillStyle = 'rgba(208,34,46,.6)'; for (let i = -11; i <= 11; i++) g.fillRect(i * 2.1 - .52, pk - 2, 1.04, 30);
  g.strokeStyle = 'rgba(208,34,46,.6)'; g.lineWidth = 1.04; g.lineCap = 'butt'; for (let j = 0; j < 12; j++) { g.beginPath(); techo(1 + j * 2.1); g.stroke(); }
  /* los pliegues y la luz */ g.strokeStyle = 'rgba(96,20,30,.16)'; g.lineWidth = 1.5; for (const [x0, x1] of [[-6, -12], [3, 5], [9, 15]]) { g.beginPath(); g.moveTo(x0, pk + 1.5); g.quadraticCurveTo((x0 + x1) / 2 - 1, (pk + 6) / 2, x1, 6); g.stroke(); }
  const gl = g.createLinearGradient(-22, 0, 22, 0); gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(.35, 'rgba(255,255,255,.06)'); gl.addColorStop(.7, 'rgba(60,10,20,0)'); gl.addColorStop(1, 'rgba(60,10,20,.2)'); g.fillStyle = gl; g.fillRect(-24, pk - 2, 48, 30); g.restore();
  g.strokeStyle = 'rgba(130,34,44,.55)'; g.lineWidth = Math.max(.12, .8 / u); g.stroke(); }
/* el paño, doblado (8 × 3 cm de canto) */
function cosPanoDobladoMT(g, u, cx, cy) { g.fillStyle = 'rgba(30,22,26,.22)'; g.beginPath(); g.ellipse(cx + .5, cy + .4, 6.2, 1.3, 0, 0, TAU); g.fill(); for (let j = 0; j < 3; j++) { const y0 = cy - 1.1 * (j + 1), w = 5.6 - j * .25; g.beginPath(); g.roundRect(cx - w, y0, w * 2, 1.25, .5);
    g.save(); g.fillStyle = 'rgb(252,248,240)'; g.fill(); g.clip(); g.fillStyle = 'rgba(208,34,46,.6)'; for (let i = -4; i <= 4; i++) g.fillRect(cx + i * 1.5 - .36, y0, .72, 1.3); g.fillRect(cx - 6, y0 + .3, 12, .5); g.restore(); g.strokeStyle = 'rgba(130,34,44,.5)'; g.lineWidth = Math.max(.1, .7 / u); g.stroke(); } }
/* LA FUENTE (ver la cabecera) */
function fuenteMT(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, n = clamp(Math.round(o.n ?? 6), 0, 6), pano = clamp(cosOpMT(o.pano, 0)), nn = clamp(Math.round(cosOpMT(o.notas, 0)), 0, 2), t = o.t ?? T_TP, filas = n >= 6 ? 3 : n >= 4 ? 2 : n >= 1 ? 1 : 0, pk = [-3.4, -7.6, -10.2, -12.8][filas];
  const POS = [[0, -1], [-9.9, -1.2], [9.9, -1.2], [-4.95, -3.6], [4.95, -3.6], [0, -6.2]], ult = n ? POS[n - 1] : [0, -2], R = { nota: [x - 9 * k, Y, z - 5], torrija: [x + ult[0] * k, Y + (-ult[1] + 4) * k, z], pano: [x, Y - pk * k, z], alto: -pk * k };
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.12, .9 / u);
    g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(1, 1.1, 20.9, 5.9, 0, 0, TAU); g.fill();
    /* las notas, dobladas, metidas bajo el borde */ [[-12.2, 4.3, -.16, [252, 250, 244], 'rgba(40,70,170,.6)'], [-3.6, 5.3, .1, [244, 236, 214], 'rgba(86,88,96,.6)']].slice(0, nn).forEach(([nx, ny, r, col, tin], i) => { g.save(); g.translate(nx, ny); g.rotate(r); g.transform(1, 0, -.25, .62, 0, 0);
      g.fillStyle = 'rgba(30,22,26,.2)'; g.fillRect(-3.4, -3.6, 7.6, 7.8); g.fillStyle = cssc(col); g.fillRect(-3.8, -4, 7.6, 7.8); g.fillStyle = cssc(shc(col, -.07)); g.fillRect(-3.8, -.2, 7.6, 4); g.strokeStyle = 'rgba(120,112,96,.5)'; g.lineWidth = lw; g.strokeRect(-3.8, -4, 7.6, 7.8); g.beginPath(); g.moveTo(-3.8, -.2); g.lineTo(3.8, -.2); g.stroke();
      g.strokeStyle = tin; g.lineWidth = Math.max(lw, .22); for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(-2.8, .9 + j * 1); g.lineTo(-2.8 + 3.2 + hsh(i * 5 + j, 71) * 2.2, .9 + j * 1); g.stroke(); } g.restore(); });
    g.fillStyle = 'rgb(196,194,188)'; g.beginPath(); g.ellipse(0, .6, 19.4, 5.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(252,251,247)'; g.beginPath(); g.ellipse(0, -2, 20, 5.6, 0, 0, TAU); g.fill();
    const gp = g.createLinearGradient(0, -5.8, 0, 2.6); gp.addColorStop(0, 'rgb(218,222,228)'); gp.addColorStop(.6, 'rgb(246,246,244)'); gp.addColorStop(1, 'rgb(255,255,253)'); g.fillStyle = gp; g.beginPath(); g.ellipse(0, -1.6, 16.6, 4.2, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgb(62,102,184)'; g.lineWidth = Math.max(lw, .34); g.beginPath(); g.ellipse(0, -2, 18.9, 5.1, 0, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(62,102,184,.5)'; g.lineWidth = Math.max(lw * .7, .14); g.beginPath(); g.ellipse(0, -2, 17.9, 4.72, 0, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = Math.max(lw, .5); g.beginPath(); g.ellipse(0, -2, 19.5, 5.35, 0, 2.5, 3.5); g.stroke();
    if (n > 0) { g.fillStyle = 'rgba(232,168,64,.4)'; g.beginPath(); g.ellipse(0, -1.4, 13.6, 3.2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,190,.5)'; g.beginPath(); g.ellipse(-8, -.2, 3, .5, .1, 0, TAU); g.fill(); }
    else if (!o.funda) { g.fillStyle = 'rgba(255,255,255,.9)'; for (const [sx, sy, s] of [[-9.5, -2.6, 1], [6, -.4, .6]]) { g.beginPath(); g.moveTo(sx - 1.3 * s, sy); g.quadraticCurveTo(sx, sy, sx, sy - 1.1 * s); g.quadraticCurveTo(sx, sy, sx + 1.3 * s, sy); g.quadraticCurveTo(sx, sy, sx, sy + 1.1 * s); g.quadraticCurveTo(sx, sy, sx - 1.3 * s, sy); g.fill(); } }
    if (pano < .999) { for (let i = 0; i < n; i++) cosTorrijaMT(g, POS[i][0], POS[i][1], u, i + 1, i === n - 1 ? (o.mordida ?? 0) : 0);
      if (n > 0) cosVahoMT(g, t, 0, pk - 1, clamp(cosOpMT(o.vapor, 0)), 14, x * .01); }
    if (pano > .001) { g.save(); const q = 1 - pano; g.globalAlpha *= clamp(pano * 2.6); g.translate(q * 15, -q * 20); g.rotate(q * .5); cosPanoMT(g, u, pk); g.restore(); }
    const pl = clamp(cosOpMT(o.panoLado, 0)); if (pl > .01) { g.save(); g.globalAlpha *= pl; cosPanoDobladoMT(g, u, 29, 2.2); g.restore(); } });
  if (o.funda && pano < .5) fundaPetalosMT(x + 1.5 * k, Y + 1.2 * k, z, { k: k * 1.25, posada: true, rot: -.12, n: typeof o.funda === 'number' ? o.funda : 3, a: o.a });
  return R; }
/* UNA TORRIJA (ver la cabecera) */
function torrijaMT(x, y, z, o = {}) { cosEnMT(x, y, z, o, (g, u) => { if (o.plato) { g.fillStyle = 'rgba(30,22,26,.24)'; g.beginPath(); g.ellipse(.6, .8, 8.9, 2.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,198,192)'; g.beginPath(); g.ellipse(0, .4, 8.2, 2.3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(252,251,247)'; g.beginPath(); g.ellipse(0, -.5, 8.6, 2.4, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgb(236,238,240)'; g.beginPath(); g.ellipse(0, -.3, 6.4, 1.6, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(62,102,184,.8)'; g.lineWidth = Math.max(.12, .8 / u); g.beginPath(); g.ellipse(0, -.5, 7.9, 2.12, 0, 0, TAU); g.stroke(); }
    cosTorrijaMT(g, 0, o.plato ? .7 : 0, u, o.seed ?? 3, o.mordida ?? 0); if (o.vapor) cosVahoMT(g, o.t ?? T_TP, 0, -6, clamp(o.vapor), 11, x * .01); }); }

/* ===================================================================== LA UTILERÍA MENOR ===================================================================== */
/* EL VASO DE CARTÓN DEL CAFÉ (8 × 11 cm), sin tapa: se le ve el café y humea */
function cafeVasoMT(x, y, z, o = {}) { const k = o.k ?? 1, ll = clamp(cosOpMT(o.lleno, 1)), t = o.t ?? T_TP, R = { boca: [x, (y || 0) + 11 * k, z] };
  cosEnMT(x, y, z, o, (g, u) => { const lw = Math.max(.1, .8 / u); g.fillStyle = 'rgba(30,22,28,.24)'; g.beginPath(); g.ellipse(.5, .3, 3.7, 1, 0, 0, TAU); g.fill();
    const gr = g.createLinearGradient(-4, 0, 4, 0); gr.addColorStop(0, 'rgb(236,232,222)'); gr.addColorStop(.35, 'rgb(252,250,244)'); gr.addColorStop(1, 'rgb(200,194,186)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-4, -11); g.lineTo(4, -11); g.lineTo(2.9, -.3); g.quadraticCurveTo(0, .5, -2.9, -.3); g.closePath(); g.fill();
    g.fillStyle = 'rgb(176,128,84)'; g.beginPath(); g.moveTo(-3.72, -8.2); g.lineTo(3.72, -8.2); g.lineTo(3.25, -3.4); g.lineTo(-3.25, -3.4); g.closePath(); g.fill(); g.fillStyle = 'rgba(120,80,44,.5)'; for (let i = 0; i < 7; i++) g.fillRect(-3.2 + i * 1.0, -8.2, .16, 4.8); g.fillStyle = 'rgba(70,40,20,.28)'; g.beginPath(); g.moveTo(1.8, -8.2); g.lineTo(3.72, -8.2); g.lineTo(3.25, -3.4); g.lineTo(1.5, -3.4); g.closePath(); g.fill();
    g.fillStyle = 'rgb(214,208,198)'; g.beginPath(); g.ellipse(0, -11, 4, .95, 0, 0, TAU); g.fill(); if (ll > .02) { g.fillStyle = 'rgb(70,42,26)'; g.beginPath(); g.ellipse(0, -11 + .25 + (1 - ll) * .5, 3.5 - (1 - ll) * .3, .72, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(214,170,120,.6)'; g.beginPath(); g.ellipse(-1, -11 + .1 + (1 - ll) * .5, 1.1, .2, 0, 0, TAU); g.fill(); } else { g.fillStyle = 'rgb(150,140,128)'; g.beginPath(); g.ellipse(0, -10.8, 3.4, .7, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgb(255,254,250)'; g.lineWidth = Math.max(lw, .34); g.beginPath(); g.ellipse(0, -11, 4, .95, 0, 0, TAU); g.stroke(); cosVahoMT(g, t, .3, -11.6, clamp(cosOpMT(o.vapor, 0)), o.altoVapor ?? 15, x * .013); }); return R; }
/* LA CAJA DE ARCHIVO DE BLAS: de cartón, con su cinta, el sello ARCHIVO y su nombre a rotulador. El frente se pinta una vez por medida y etiqueta */
function cosCajaPaintMT(w, h, etq) { const K = COS_MT.cajas || (COS_MT.cajas = {}), key = w + '|' + h + '|' + etq; if (K[key]) return K[key]; const T = tex(w, h, 8), g = T.g;
  if (typeof urCartonSV === 'function') urCartonSV(g, 0, 0, w, h, 470 + etq.length, [196, 152, 98]); else { g.fillStyle = 'rgb(196,152,98)'; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(92,62,30,.3)'; g.fillRect(0, 5.6, w, .3); g.fillStyle = 'rgba(226,210,160,.78)'; g.fillRect(w / 2 - 3, 0, 6, 9); g.fillStyle = 'rgba(255,250,226,.3)'; g.fillRect(w / 2 - 3, 0, 1.2, 9);
  g.save(); g.translate(w * .34, h * .46); g.rotate(-.08); g.strokeStyle = g.fillStyle = 'rgba(196,40,46,.9)'; g.lineWidth = 1.1; g.strokeRect(-12.5, -5, 25, 10); g.font = '8.4px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO', 0, .5, 22); g.restore();
  g.save(); g.translate(w * .72, h * .74); g.rotate(.03); g.fillStyle = 'rgba(60,40,20,.3)'; g.fillRect(-10.6, -4.2, 22, 9); g.fillStyle = 'rgb(248,246,238)'; g.fillRect(-11, -4.6, 22, 9); g.fillStyle = 'rgb(120,122,134)'; g.font = '700 1.5px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('CONTENIDO:', -10, -3);
  g.fillStyle = 'rgb(36,44,120)'; g.font = '700 7px "Caveat", cursive'; g.textAlign = 'center'; g.fillText(etq, 0, 1.2, 20); g.restore(); return K[key] = T; }
function cajaBlasMT(x, z, o = {}) { const h = o.alto ?? 34, w = o.ancho ?? 46, d = o.fondo ?? 36, y = o.y ?? 0, z0 = z - d / 2, z1 = z + d / 2, R = { top: [x, y + h, z], x, z, alto: h }; if (z0 - CAM.z < 24) return R;
  if (y < 1) sombraContacto(x - w / 2, x + w / 2, z0, z1, { r: 10, a: .42 });
  box3({ x0: x - w / 2, x1: x + w / 2, y0: -(y + h), y1: -y, z0, z1 }, { front: cosCajaPaintMT(w, h, o.etiqueta ?? 'BLAS'), top: [214, 172, 116], left: [160, 118, 72], right: [150, 110, 66], bottom: [120, 88, 54] });
  if (CAM.y < -(y + h)) { const P = poly3([[x - 3, -(y + h) - .05, z0], [x + 3, -(y + h) - .05, z0], [x + 3, -(y + h) - .05, z1], [x - 3, -(y + h) - .05, z1]]); if (P) { ctx.fillStyle = 'rgba(230,214,170,.9)'; ctx.fill(P); } } return R; }
/* el avión de papel aplastado, visto desde arriba (685 × 350; el morro a la derecha): con lo escrito (rayitas de boli) o en blanco */
function cosAvionPaintMT(escrito) { const key = escrito ? 'avionE' : 'avion'; if (COS_MT[key]) return COS_MT[key]; const c = mk(685, 350), g = c.getContext('2d'), N = [661, 175], T1 = [25, 23], T2 = [25, 327], C1 = [72, 159], C2 = [72, 191];
  const tri = (P, col) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (col) { g.fillStyle = col; g.fill(); } }; g.lineJoin = 'round'; g.lineCap = 'round';
  g.save(); g.translate(7, 10); tri([N, T1, T2], 'rgba(20,24,44,.2)'); g.restore(); tri([N, T1, C1], 'rgb(250,248,242)'); tri([N, C2, T2], 'rgb(236,234,228)'); tri([N, C1, C2], 'rgb(206,204,200)');
  if (escrito) { g.strokeStyle = 'rgba(36,44,120,.85)'; g.lineWidth = 3.2; const raya = (x0, y0, L, an, sd) => { g.beginPath(); for (let i = 0; i <= 12; i++) { const s = i / 12 * L, w = Math.sin(i * 2.3 + sd) * 3.2 * (i % 2 ? 1 : -1); const px = x0 + Math.cos(an) * s - Math.sin(an) * w, py = y0 + Math.sin(an) * s + Math.cos(an) * w; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); };
    raya(150, 84, 250, .23, 1); raya(140, 118, 190, .2, 2); raya(150, 226, 240, -.22, 3); raya(150, 262, 150, -.2, 4); raya(330, 292, 90, -.22, 5); }
  g.strokeStyle = 'rgba(120,122,142,.5)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(40, 75); g.moveTo(N[0], N[1]); g.lineTo(40, 275); g.stroke();
  g.strokeStyle = 'rgba(90,92,112,.6)'; g.lineWidth = 1.8; tri([N, T1, C1]); g.stroke(); tri([N, C2, T2]); g.stroke(); g.strokeStyle = 'rgba(60,62,82,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(N[0], N[1]); g.lineTo(C1[0], C1[1]); g.moveTo(N[0], N[1]); g.lineTo(C2[0], C2[1]); g.stroke();
  return COS_MT[key] = c; }
/* EL AVIÓN PLASTIFICADO (ver la cabecera) */
function avionMT(x, y, z, o = {}) { const k = o.k ?? 1, w = 36 * k, h = 21 * k, a = o.a ?? 1; if (a <= .01 || z - CAM.z < 24) return; const C = cosAvionPaintMT(o.escrito !== false);
  const funda = (wp, hp, cel) => { const F = { t: T_TP, fase: hsh(x * .0137 + 1.7, z * .0071), a, brillo: o.brillo, sombra: .3, leche: .2, cel, dentro: g => g.drawImage(C, -wp * .45, -wp * .45 * 350 / 685, wp * .9, wp * .9 * 350 / 685) };
    if (typeof plFundaTN === 'function') plFundaTN(ctx, wp, hp, F); else { ctx.globalAlpha = a; ctx.fillStyle = 'rgba(214,230,248,.3)'; ctx.fillRect(-wp / 2, -hp / 2, wp, hp); F.dentro(ctx); } };
  if (o.posado && typeof plTumbadoTN === 'function') { plTumbadoTN(x, (y || 0) + .3, z, w, h, o.rot ?? .3, (wp, hp, S) => { ctx.translate(wp / 2, hp / 2); funda(wp, hp, 1.1 * k * S); }); return; }
  const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.imageSmoothingEnabled = true; funda(w * u, h * u, 1.1 * k * u); ctx.restore(); T0(); }
/* lo de dentro de la funda de los pétalos: los pétalos en fila (y la etiqueta), en el contexto g, con la funda de w × h centrada en (0, 0) */
function cosFundaDentroMT(g, w, h, n, o = {}) { n = clamp(n ?? 3, 0, 3); const N = 3, s = h * .125, u = s; for (let i = 0; i < Math.ceil(n - .001); i++) { const e = clamp(n - i), cx = (i - (N - 1) / 2) * w * .24 + (hsh(i, 21) - .5) * w * .03, cy = -h * (o.etq ? .1 : .02) + (hsh(i, 22) - .5) * h * .08 - (1 - sm(e)) * h * .9, r = [-.5, .25, .8][i % 3];
    g.save(); g.translate(cx, cy); g.scale(s, s); g.fillStyle = 'rgba(30,22,40,.18)'; g.beginPath(); g.ellipse(.15, .2, 1.5, 1.3, r, 0, TAU); g.fill(); cosPetaloMT(g, u, 0, 0, r, 1, 1); g.restore(); } }
/* LA FUNDA DE TARJETA CON LOS PÉTALOS (ver la cabecera) */
function fundaPetalosMT(x, y, z, o = {}) { const k = o.k ?? 1, a = o.a ?? 1; if (a <= .01 || z - CAM.z < 20) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * k, w = 11 * u, h = 7.5 * u; if (p[0] < -w || p[0] > W + w || p[1] < -w || p[1] > H + w) return;
  cosFundaMT(p[0], p[1], w, h, { a, rot: o.rot ?? 0, aplasta: o.posada ? .4 : 0, sombra: .3, leche: .3, cel: .5 * u, fase: hsh(x * .013, z * .007), brillo: o.brillo, dentro: g => cosFundaDentroMT(g, w, h, o.n ?? 3) }); }
/* LA MACETA (ver la cabecera) */
function macetaMT(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, br = clamp(cosOpMT(o.brote, .3)), hp = o.plato === false ? 0 : 1.2, hT = 8 + br * 4.5, R = { brote: [x, Y + (hp + 12.4 + hT) * k, z], top: [x, Y + (hp + 12.6) * k, z] };
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.1, .8 / u), fino = u / U > 5; g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(.8, .5, 9, 2, 0, 0, TAU); g.fill();
    const barro = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgb(190,96,56)'); gr.addColorStop(.3, 'rgb(226,132,82)'); gr.addColorStop(.62, 'rgb(202,106,62)'); gr.addColorStop(1, 'rgb(146,66,40)'); return gr; };
    if (hp) { g.fillStyle = barro(-8.4, 8.4); g.beginPath(); g.moveTo(-8.4, -hp - .2); g.lineTo(8.4, -hp - .2); g.lineTo(7.2, 0); g.quadraticCurveTo(0, .7, -7.2, 0); g.closePath(); g.fill(); g.fillStyle = 'rgb(232,146,96)'; g.beginPath(); g.ellipse(0, -hp - .2, 8.4, 1.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(160,78,46)'; g.beginPath(); g.ellipse(0, -hp - .1, 7.4, 1.15, 0, 0, TAU); g.fill(); }
    g.translate(0, -hp); g.fillStyle = barro(-7, 7); g.beginPath(); g.moveTo(-6.6, -10); g.lineTo(6.6, -10); g.lineTo(5.1, -.2); g.quadraticCurveTo(0, .7, -5.1, -.2); g.closePath(); g.fill();
    g.fillStyle = 'rgba(110,44,26,.3)'; g.beginPath(); g.moveTo(-6.6, -10); g.lineTo(6.6, -10); g.lineTo(6.45, -9.1); g.lineTo(-6.45, -9.1); g.closePath(); g.fill();
    g.fillStyle = barro(-7.6, 7.6); g.beginPath(); g.roundRect(-7.6, -12.6, 15.2, 2.9, .5); g.fill(); g.fillStyle = 'rgba(255,214,170,.35)'; g.fillRect(-7.4, -12.4, 14.8, .4);
    if (fino) { g.fillStyle = 'rgba(255,236,214,.22)'; for (let i = 0; i < 7; i++) g.fillRect(-5 + hsh(i, 81) * 10, -8.6 + hsh(i, 82) * 7.4, .5 + hsh(i, 83), .22); g.fillStyle = 'rgba(244,240,230,.28)'; g.beginPath(); g.ellipse(2.4, -2.2, 2.2, .8, .1, 0, TAU); g.fill(); }
    g.fillStyle = 'rgb(232,146,96)'; g.beginPath(); g.ellipse(0, -12.6, 7.6, 1.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(66,44,32)'; g.beginPath(); g.ellipse(0, -12.45, 6.7, 1.08, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(98,68,46)'; for (let i = 0; i < 10; i++) g.fillRect(-5.6 + hsh(i, 84) * 11.2, -12.9 + hsh(i, 85) * .9, Math.max(.3, 1.2 / u), Math.max(.2, 1 / u));
    /* la etiqueta: una tablilla clavada en la tierra */ if (o.etiqueta !== false) { g.save(); g.translate(-3.9, -12.3); g.rotate(-.16); g.fillStyle = 'rgb(240,232,208)'; g.beginPath(); g.moveTo(-1.5, -7.4); g.lineTo(1.5, -7.4); g.lineTo(1.5, -1.2); g.lineTo(0, .5); g.lineTo(-1.5, -1.2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,100,70,.7)'; g.lineWidth = lw; g.stroke();
      if (fino) { g.rotate(-PI / 2); g.fillStyle = 'rgb(60,62,74)'; g.font = '700 2.3px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.etiqueta ?? 'clavel', 4.2, .1, 5.6); } else { g.fillStyle = 'rgba(60,62,74,.7)'; g.fillRect(-.3, -6.6, .6, 4.6); } g.restore(); }
    /* el esqueje: un tallo con sus pares de hojas estrechas, verde azulado; con brote 1, un capullo */ { const oscuro = 'rgb(46,108,74)', claro = 'rgb(108,172,128)', bx = 1.2, by = -12.5; g.strokeStyle = oscuro; g.lineWidth = fino ? .62 : 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + .5, by - hT * .5, bx + .2, by - hT); g.stroke(); if (fino) { g.strokeStyle = claro; g.lineWidth = .3; g.stroke(); }
      const pares = 2 + Math.round(br * 2); for (let i = 0; i < pares; i++) { const f = (i + .7) / (pares + .4), hx = bx + .45 * Math.sin(f * 2.4), hy = by - hT * f, L = (4.6 - i * .5) * (.7 + .3 * br); for (const sg of [-1, 1]) { const an = sg * (.62 + .1 * i), tx = hx + Math.sin(an) * L, ty = hy - Math.cos(an) * L;
          g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx + Math.sin(an) * L * .5 + sg * .75, hy - Math.cos(an) * L * .5 + .5, tx, ty); g.quadraticCurveTo(hx + Math.sin(an) * L * .5 - sg * .2, hy - Math.cos(an) * L * .5 - .5, hx, hy); g.closePath(); g.fillStyle = claro; g.fill(); if (fino) { g.strokeStyle = oscuro; g.lineWidth = .1; g.stroke(); } } }
      if (br > .6) { const e = clamp((br - .6) / .4), tx = bx + .2, ty = by - hT; g.fillStyle = 'rgb(84,160,96)'; g.beginPath(); g.ellipse(tx, ty - .9 * e, .75 * e + .2, 1.3 * e + .2, 0, 0, TAU); g.fill(); if (e > .6) { g.fillStyle = 'rgb(214,34,50)'; g.beginPath(); g.ellipse(tx, ty - 2.05 * e, .42, .36, 0, 0, TAU); g.fill(); } } } });
  return R; }
/* LA BARRA DE AYER: dura, pálida, con su greña y una grieta (ver la cabecera) */
function panAyerMT(x, y, z, o = {}) { const t = o.t ?? T_TP, gs = cosPasadosMT(o.golpe, t), ag = gs.length ? t - gs[gs.length - 1] : 9, sal = ag < .16 ? Math.sin(ag / .16 * PI) * 1.2 : 0, k = o.k ?? 1;
  cosEnMT(x, (y || 0) + sal * k, z, { ...o, rot: (o.rot ?? -.1) + (ag < .16 ? Math.sin(ag * 60) * .02 : 0) }, (g, u) => { const L = 17, r = 3.3, lw = Math.max(.12, .8 / u);
    if (o.sombra !== false) { g.fillStyle = 'rgba(40,26,20,.24)'; g.beginPath(); g.ellipse(.6, .5 + sal, L * 1.02, 1.5, 0, 0, TAU); g.fill(); }
    const gr = g.createLinearGradient(0, -2 * r - 1, 0, .4); gr.addColorStop(0, 'rgb(236,202,148)'); gr.addColorStop(.6, 'rgb(208,164,108)'); gr.addColorStop(1, 'rgb(158,114,70)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(-L, -r); g.quadraticCurveTo(-L * .55, -2 * r - .9, 0, -2 * r - .7); g.quadraticCurveTo(L * .55, -2 * r - .9, L, -r); g.quadraticCurveTo(L * .6, .4, 0, .4); g.quadraticCurveTo(-L * .6, .4, -L, -r); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,78,40,.7)'; g.lineWidth = lw; g.stroke();
    for (let i = 0; i < 4; i++) { const xi = -10.2 + i * 6.8; g.strokeStyle = 'rgb(248,232,196)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xi - 1.9, -2 * r + .9); g.lineTo(xi + 2.3, -r * .75); g.stroke(); g.strokeStyle = 'rgba(130,84,44,.7)'; g.lineWidth = lw; g.beginPath(); g.moveTo(xi - 1.3, -2 * r + 1.9); g.lineTo(xi + 2.9, -r * .45); g.stroke(); }
    g.strokeStyle = 'rgba(96,60,34,.85)'; g.lineWidth = lw; g.beginPath(); g.moveTo(6.4, -.2); g.lineTo(7.2, -1.8); g.lineTo(6.6, -2.6); g.lineTo(7.6, -3.6); g.stroke(); g.fillStyle = 'rgba(255,250,240,.5)'; for (let i = 0; i < 12; i++) g.fillRect(-14 + hsh(i, 41) * 28, -2 * r + .6 + hsh(i, 42) * 3, Math.max(.4, 1 / u), Math.max(.4, 1 / u));
    /* las migas del golpe */ if (ag < .5 && o.migas !== false) { g.fillStyle = `rgba(236,206,150,${1 - ag / .5})`; for (let i = 0; i < 7; i++) { const vx = (hsh(i, 43) - .5) * 26, vy = 10 + hsh(i, 44) * 14; g.fillRect((o.migasX ?? L * .7) + vx * ag, .2 - vy * ag + 44 * ag * ag, Math.max(.35, 1.2 / u), Math.max(.35, 1.2 / u)); } } }); }
/* LA CESTA DEL PAN: de mimbre, con su paño de cuadros y las barras asomando */
function cestaPanMT(x, y, z, o = {}) { const n = clamp(Math.round(o.n ?? 2), 0, 3);
  cosEnMT(x, y, z, o, (g, u) => { const lw = Math.max(.12, .8 / u); g.fillStyle = 'rgba(30,22,26,.26)'; g.beginPath(); g.ellipse(.8, .5, 13.5, 2.2, 0, 0, TAU); g.fill();
    if (o.asa !== false) { g.strokeStyle = 'rgb(150,104,58)'; g.lineWidth = 1.3; g.beginPath(); g.ellipse(0, -11, 11.4, 12.5, 0, PI, TAU); g.stroke(); g.strokeStyle = 'rgba(96,60,30,.6)'; g.lineWidth = .25; for (let i = 1; i < 12; i++) { const an = PI + i / 12 * PI; g.beginPath(); g.moveTo(Math.cos(an) * 10.8, -11 + Math.sin(an) * 11.9); g.lineTo(Math.cos(an + .05) * 12, -11 + Math.sin(an + .05) * 13.1); g.stroke(); } }
    /* las barras: asoman en diagonal */ for (let i = 0; i < n; i++) { g.save(); g.translate(-4 + i * 4.2, -9.5); g.rotate([-.5, .34, -.12][i]); const gr = g.createLinearGradient(-3, 0, 3, 0); gr.addColorStop(0, 'rgb(226,186,128)'); gr.addColorStop(.5, 'rgb(240,206,150)'); gr.addColorStop(1, 'rgb(176,130,82)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-3, 4); g.lineTo(-3, -13); g.quadraticCurveTo(0, -18.5, 3, -13); g.lineTo(3, 4); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,78,40,.7)'; g.lineWidth = lw; g.stroke();
      g.strokeStyle = 'rgb(250,236,200)'; g.lineWidth = 1.1; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(-1.6, -12.4 + j * 4.6); g.lineTo(1.7, -10.2 + j * 4.6); g.stroke(); } g.restore(); }
    /* el paño, que cuelga por delante */ g.beginPath(); g.moveTo(-10.6, -11); g.lineTo(10.6, -11); g.lineTo(8.2, -6.4); g.lineTo(4, -8); g.lineTo(-1, -5.6); g.lineTo(-6, -8); g.lineTo(-9.4, -6.6); g.closePath(); g.save(); g.fillStyle = 'rgb(252,248,240)'; g.fill(); g.clip(); g.fillStyle = 'rgba(208,34,46,.6)'; for (let i = -6; i <= 6; i++) g.fillRect(i * 1.8 - .4, -12, .8, 8); for (let j = 0; j < 4; j++) g.fillRect(-12, -10.6 + j * 1.8, 24, .8); g.restore(); g.strokeStyle = 'rgba(130,34,44,.5)'; g.lineWidth = lw; g.stroke();
    /* el mimbre */ const gm = g.createLinearGradient(-12, 0, 12, 0); gm.addColorStop(0, 'rgb(172,122,68)'); gm.addColorStop(.35, 'rgb(206,158,96)'); gm.addColorStop(1, 'rgb(134,90,48)'); g.fillStyle = gm; g.beginPath(); g.moveTo(-11.6, -10.4); g.lineTo(11.6, -10.4); g.lineTo(9.6, -.3); g.quadraticCurveTo(0, .8, -9.6, -.3); g.closePath(); g.save(); g.fill(); g.clip();
    g.strokeStyle = 'rgba(92,56,26,.5)'; g.lineWidth = .28; for (let j = 0; j < 6; j++) { g.beginPath(); for (let i = -12; i <= 12; i++) { const yy = -9.4 + j * 1.75 + ((i + j) % 2 ? .35 : -.35); i === -12 ? g.moveTo(i, yy) : g.lineTo(i, yy); } g.stroke(); } g.strokeStyle = 'rgba(255,226,170,.3)'; for (let i = -10; i <= 10; i += 2) { g.beginPath(); g.moveTo(i, -10.4); g.lineTo(i * .84, 0); g.stroke(); } g.restore();
    g.strokeStyle = 'rgb(120,78,38)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-11.8, -10.5); g.lineTo(11.8, -10.5); g.stroke();
    g.beginPath(); g.moveTo(-9, -10.6); g.lineTo(-6, -10.6); g.lineTo(-7, -7.6); g.lineTo(-8.8, -8.4); g.closePath(); g.moveTo(3, -10.6); g.lineTo(8.4, -10.6); g.lineTo(7.4, -7.8); g.lineTo(5, -8.6); g.closePath(); g.save(); g.fillStyle = 'rgb(252,248,240)'; g.fill(); g.clip(); g.fillStyle = 'rgba(208,34,46,.6)'; for (let i = -6; i <= 6; i++) g.fillRect(i * 1.8 - .4, -12, .8, 8); for (let j = 0; j < 3; j++) g.fillRect(-12, -10.6 + j * 1.8, 24, .8); g.restore(); }); }
/* EL BANCO DE LA PARADA: de listones, con pies de hierro; mira a la cámara. El asiento, a 34. Devuelve dónde se sienta uno y dónde se deja algo */
function bancoParadaMT(x, z) { const R = cosBancoSitiosMT(x, z); if (z - 20 - CAM.z < 20) return R; const m = [172, 114, 66], hi = [42, 40, 44];
  sombraContacto(x - 60, x + 60, z - 14, z + 16, { r: 10, a: .4 });
  for (const sx of [-1, 1]) { box3({ x0: x + sx * 52 - 3, x1: x + sx * 52 + 3, y0: -64, y1: 0, z0: z + 12, z1: z + 16 }, { front: hi, left: hi, right: hi }); box3({ x0: x + sx * 52 - 3, x1: x + sx * 52 + 3, y0: -30, y1: 0, z0: z - 13, z1: z - 9 }, { front: hi, left: hi, right: hi }); }
  box3({ x0: x - 60, x1: x + 60, y0: -64, y1: -42, z0: z + 10, z1: z + 13 }, { front: shc(m, .04), top: shc(m, .14), left: shc(m, -.2), right: shc(m, -.2) });
  box3({ x0: x - 60, x1: x + 60, y0: -34, y1: -30, z0: z - 14, z1: z + 12 }, { front: shc(m, -.12), top: shc(m, .1), left: shc(m, -.2), right: shc(m, -.2) });
  /* los listones, pintados */ ctx.strokeStyle = 'rgba(60,34,18,.5)'; ctx.lineWidth = Math.max(.6 / U, .9 * PS(z)); ctx.beginPath(); for (const yy of [-53]) { const a = PJ(x - 60, yy, z + 10), b = PJ(x + 60, yy, z + 10); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } for (const zz of [z - 5, z + 4]) { const a = PJ(x - 60, -34, zz), b = PJ(x + 60, -34, zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); return R; }

/* ===================================================================== EL PUESTO DE FLORES ===================================================================== */
/* los ramos en sus cubos de cinc, pintados una vez (6 px por cm; 46 × 74 cm; el pie del cubo, abajo en medio): c.ax, c.ay (el pie, en px), c.D */
function cosRamosMT() { if (COS_MT.ramos) return COS_MT.ramos; const D = 6, Wc = 64, Hc = 84, R = {};
  const clavel = (g, cx, cy, r, col, sd) => { g.fillStyle = 'rgb(70,140,84)'; g.beginPath(); g.moveTo(cx - r * .3, cy + r * 1.2); g.lineTo(cx + r * .3, cy + r * 1.2); g.lineTo(cx + r * .5, cy + r * .2); g.lineTo(cx - r * .5, cy + r * .2); g.closePath(); g.fill();
    const capa = (rr, c, nn, ph) => { g.fillStyle = cssc(c); g.beginPath(); for (let i = 0; i <= nn * 2; i++) { const an = i / (nn * 2) * TAU + ph, q = rr * (i % 2 ? .8 : 1.04); const px = cx + Math.cos(an) * q, py = cy + Math.sin(an) * q * .82; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); };
    capa(r, shc(col, col[0] > 245 && col[1] > 240 ? -.3 : -.24), 9, sd); capa(r * .78, col, 8, sd + .4); capa(r * .5, shc(col, .2), 6, sd + .9); capa(r * .22, shc(col, .36), 4, sd); };
  const margarita = (g, cx, cy, r, sd) => { g.fillStyle = 'rgb(252,252,246)'; for (let i = 0; i < 11; i++) { const an = i / 11 * TAU + sd; g.beginPath(); g.ellipse(cx + Math.cos(an) * r * .6, cy + Math.sin(an) * r * .52, r * .5, r * .2, an, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(150,150,170,.5)'; g.lineWidth = .1; g.beginPath(); g.ellipse(cx, cy, r * 1.05, r * .92, 0, 0, TAU); g.stroke(); g.fillStyle = 'rgb(244,190,50)'; g.beginPath(); g.ellipse(cx, cy, r * .32, r * .28, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(214,140,30)'; g.beginPath(); g.ellipse(cx + r * .06, cy + r * .06, r * .16, r * .14, 0, 0, TAU); g.fill(); };
  const helecho = (g, x0, y0, an, L, col) => { g.strokeStyle = col; g.lineWidth = .5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); const tx = x0 + Math.sin(an) * L, ty = y0 - Math.cos(an) * L; g.quadraticCurveTo(x0 + Math.sin(an) * L * .5 - Math.cos(an) * 2, y0 - Math.cos(an) * L * .5, tx, ty); g.stroke(); g.lineWidth = .9; for (let i = 2; i < 10; i++) { const f = i / 10, px = lerp(x0, tx, f), py = lerp(y0, ty, f), l = 3.4 * (1 - f * .6); for (const sg of [-1, 1]) { g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(an) * sg * l + Math.sin(an) * l * .5, py + Math.sin(an) * sg * l - Math.cos(an) * l * .5); g.stroke(); } } };
  const ROJO = [214, 30, 46], BLANCO = [250, 246, 238], ROSA = [240, 128, 160], AMAR = [248, 204, 70];
  const TIPOS = { rojo: [[ROJO, 15]], blanco: [[BLANCO, 14]], rosa: [[ROSA, 13]], mixto: [[ROJO, 7], [BLANCO, 7]], margaritas: [['m', 17]], verde: [[AMAR, 6]], vacio: [] };
  Object.keys(TIPOS).forEach((tipo, ti) => { const c = mk(Wc * D, Hc * D), g = c.getContext('2d'), r = mulberry32(900 + ti * 13), cx = Wc / 2, hb = 26, rt = 12, rb = 9.2, yb = Hc - 1.5, yt = yb - hb; g.scale(D, D); g.lineJoin = 'round';
    /* el cubo: por detrás (la boca) */ g.fillStyle = 'rgb(54,58,64)'; g.beginPath(); g.ellipse(cx, yt, rt, rt * .26, 0, 0, TAU); g.fill();
    /* el verde de relleno y las flores */ const F = []; for (const [col, nn] of TIPOS[tipo]) for (let i = 0; i < nn; i++) F.push([col, r()]); F.sort((a, b) => a[1] - b[1]); const nF = F.length;
    for (let i = 0; i < (tipo === 'vacio' ? 0 : tipo === 'verde' ? 13 : 8); i++) helecho(g, cx + (r() - .5) * 14, yt + 1, (r() - .5) * 1.7, 22 + r() * 20, i % 2 ? 'rgb(52,120,70)' : 'rgb(84,150,84)');
    const P = F.map(([col], i) => { const fila = i % 2, m = Math.ceil(nF / 2), f = m > 1 ? Math.floor(i / 2) / (m - 1) : .5, an = lerp(-.72, .72, f) * (fila ? 1 : .8) + (r() - .5) * .14, Ls = (fila ? 19 : 31) + r() * 7 + (1 - Math.abs(f - .5) * 2) * 7; return { col, x0: cx + (f - .5) * 15, an, Ls, tx: cx + (f - .5) * 15 + Math.sin(an) * Ls, ty: yt - Math.cos(an) * Ls, sd: r() * 6 }; }).sort((a, b) => a.ty - b.ty);
    for (const q of P) { g.strokeStyle = 'rgb(50,116,66)'; g.lineWidth = .7; g.beginPath(); g.moveTo(q.x0, yt + 1); g.lineTo(q.tx, q.ty + 2); g.stroke(); g.strokeStyle = 'rgb(86,150,96)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(lerp(q.x0, q.tx, .5), lerp(yt, q.ty, .5)); g.lineTo(lerp(q.x0, q.tx, .5) + (q.an > 0 ? 3 : -3), lerp(yt, q.ty, .5) - 3.4); g.stroke(); }
    for (const q of P) { if (q.col === 'm') margarita(g, q.tx, q.ty, 4, q.sd); else if (tipo === 'verde') { g.fillStyle = cssc(q.col); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(q.tx + (r() - .5) * 8, q.ty + (r() - .5) * 9, 1 + r() * .7, 0, TAU); g.fill(); } } else clavel(g, q.tx, q.ty, 4.9, q.col, q.sd); }
    /* el cubo, por delante: cinc con sus aros y sus orejetas */ const gr = g.createLinearGradient(cx - rt, 0, cx + rt, 0); gr.addColorStop(0, 'rgb(118,124,132)'); gr.addColorStop(.28, 'rgb(212,218,224)'); gr.addColorStop(.55, 'rgb(164,170,178)'); gr.addColorStop(1, 'rgb(94,98,106)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(cx - rt, yt); g.ellipse(cx, yt, rt, rt * .26, 0, PI, 0, true); g.lineTo(cx + rb, yb); g.ellipse(cx, yb, rb, rb * .26, 0, 0, PI); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(70,74,80,.6)'; g.lineWidth = .4; for (const v of [.3, .72]) { const rr = lerp(rt, rb, v); g.beginPath(); g.ellipse(cx, yt + hb * v, rr, rr * .26, 0, 0, PI); g.stroke(); } g.strokeStyle = 'rgb(224,230,236)'; g.lineWidth = .55; g.beginPath(); g.ellipse(cx, yt, rt, rt * .26, 0, 0, PI); g.stroke();
    g.fillStyle = 'rgb(80,84,90)'; for (const sd of [-1, 1]) g.fillRect(cx + sd * rt - 1.2, yt + 1, 2.4, 2.6); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(cx - rt * .62, yt + 3, 1.4, hb - 6);
    c.ax = cx * D; c.ay = yb * D; c.D = D; c.alto = hb; R[tipo] = c; });
  return COS_MT.ramos = R; }
/* la pizarra de caballete (38 × 62 cm; 8 px por cm): «CLAVELES · HOY», a tiza */
function cosPizarraMT() { if (COS_MT.pizarra) return COS_MT.pizarra; const D = 8, Wc = 38, Hc = 62, c = mk(Wc * D, Hc * D), g = c.getContext('2d'); g.scale(D, D); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = 'rgb(126,86,50)'; g.beginPath(); g.moveTo(3, 62); g.lineTo(6.5, 4); g.lineTo(9.5, 4); g.lineTo(7, 62); g.closePath(); g.fill(); g.beginPath(); g.moveTo(35, 62); g.lineTo(31.5, 4); g.lineTo(28.5, 4); g.lineTo(31, 62); g.closePath(); g.fill();
  g.fillStyle = 'rgb(164,116,70)'; g.beginPath(); g.roundRect(3.5, 2, 31, 46, 1.2); g.fill(); g.fillStyle = 'rgb(38,54,50)'; g.fillRect(6, 4.5, 26, 41); const r = mulberry32(77); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(230,236,230,${.02 + r() * .05})`; g.fillRect(6 + r() * 24, 4.5 + r() * 40, 1 + r() * 5, .3 + r() * .5); }
  const tiza = (txt, y, px, col) => { g.font = `700 ${px}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, 19, y, 24.5); g.strokeStyle = col; g.lineWidth = px * .03; g.strokeText(txt, 19, y, 24.5); };
  tiza('CLAVELES', 13.4, 8.6, 'rgba(248,246,236,.96)'); g.strokeStyle = 'rgba(248,246,236,.8)'; g.lineWidth = .4; g.beginPath(); g.moveTo(8, 19.2); g.quadraticCurveTo(19, 18, 30, 19.4); g.stroke(); tiza('· HOY ·', 27, 9.4, 'rgba(255,224,130,.96)');
  /* un clavelito, a tiza */ g.strokeStyle = 'rgba(160,220,160,.9)'; g.lineWidth = .5; g.beginPath(); g.moveTo(19, 43.4); g.quadraticCurveTo(19.6, 39.6, 19, 36.6); g.moveTo(19.2, 40.2); g.quadraticCurveTo(21.6, 39.6, 22.6, 37.6); g.stroke(); g.strokeStyle = 'rgba(255,130,130,.95)'; g.lineWidth = .6; g.beginPath(); for (let i = 0; i <= 10; i++) { const an = PI + i / 10 * PI, q = i % 2 ? 2.2 : 3.2; i ? g.lineTo(19 + Math.cos(an) * q, 36.4 + Math.sin(an) * q) : g.moveTo(19 + Math.cos(an) * q, 36.4 + Math.sin(an) * q); } g.closePath(); g.stroke();
  c.ax = Wc * D / 2; c.ay = Hc * D; c.D = D; return COS_MT.pizarra = c; }
/* los sitios del puesto: dónde cabe algo en la mesa, el cubo de delante y el clavel que asoma, dónde se pone Carmen, la pizarra */
const cosPuestoSitiosMT = (x, z) => ({ mesa: [x + 62, 42, z - 10], cubo: [x + 58, 0, z - 46], clavel: [x + 76, 43, z - 46], carmen: [x + 170, z - 26], pizarra: [x - 128, z - 44], alto: 150, x, z });
const cosBancoSitiosMT = (x, z) => ({ asiento: 34, sitio: [x - 24, 34, z], lado: [x + 26, 34, z], suelo: [x + 86, 0, z - 6], x, z });
/* EL PUESTO DE CARMEN (ver la cabecera). Se llama dentro de un put_ (por z − 62) */
function puestoFloresMT(t, x, z, o = {}) { const top = 42, hw = 80, hd = 24, z0 = z - hd, z1 = z + hd, mar = o.dia === 'martes', TA = 150, TB = 184, tx0 = x - 102, tx1 = x + 102, tz0 = z - 64, tz1 = z + 38;
  const R = cosPuestoSitiosMT(x, z); if (tz1 - CAM.z < 60) return R;
  const S = cosRamosMT(), col = o.toldo || [[244, 196, 64], [253, 248, 234]], arriba = -CAM.y > (TA + TB) / 2 + 12, mad = [150, 106, 66];
  const spr = (c, sx, sy, sz, k = 1) => { const p = PJ(sx, -sy, sz), s = PS(sz) * k / c.D; ctx.imageSmoothingEnabled = true; ctx.drawImage(c, p[0] - c.ax * s, p[1] - c.ay * s, c.width * s, c.height * s); };
  const palo = (px, pz, alto) => cil3([px, 0, pz], [px, -alto, pz], 1.9, [168, 124, 80], { shine: .2 });
  const toldo = () => { const n = 12; for (let i = 0; i < n; i++) { const xa = lerp(tx0, tx1, i / n), xb = lerp(tx0, tx1, (i + 1) / n), P = poly3([[xa, -TB, tz1], [xb, -TB, tz1], [xb, -TA, tz0], [xa, -TA, tz0]]); if (P) { ctx.fillStyle = cssc(shc(col[i % 2], arriba ? 0 : -.3)); ctx.fill(P); } }
    if (!arriba) { const P = poly3([[tx0, -TB, tz1], [tx1, -TB, tz1], [tx1, -TA, tz0], [tx0, -TA, tz0]]); if (P) { ctx.fillStyle = 'rgba(70,40,30,.14)'; ctx.fill(P); } } };
  /* la sombra del toldo en el adoquín */ pzSombra(tx0 + 16, tx1 + 30, tz0 + 10, tz1 + 10, { r: 26, a: .22, col: [52, 34, 60] });
  palo(tx0 + 4, tz1 - 3, TB); palo(tx1 - 4, tz1 - 3, TB); if (!arriba) toldo();
  /* la mesa de tablas, con su faldón verde */
  sombraContacto(x - hw, x + hw, z0, z1, { r: 10, a: .36 });
  for (const sx of [-1, 1]) for (const zz of [z0 + 4, z1 - 4]) box3({ x0: x + sx * (hw - 8) - 3, x1: x + sx * (hw - 8) + 3, y0: -top + 4, y1: 0, z0: zz - 3, z1: zz + 3 }, { front: shc(mad, -.2), left: shc(mad, -.3), right: shc(mad, -.3) });
  { const a = PJ(x - hw + 3, -top + 4, z0 + .5), b = PJ(x + hw - 3, -9, z0 + .5), n = 9, w = (b[0] - a[0]) / n; ctx.fillStyle = 'rgb(62,124,84)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1] - w * .3); for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(a[0] + (i + .5) * w, b[1] - w * .3, w / 2, 0, PI); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < n; i++) ctx.fillRect(a[0] + i * w, a[1], w * .12, b[1] - a[1] - w * .3); ctx.fillStyle = 'rgb(246,238,214)'; ctx.fillRect(a[0], a[1] + (b[1] - a[1]) * .12, b[0] - a[0], (b[1] - a[1]) * .07); }
  box3({ x0: x - hw, x1: x + hw, y0: -top, y1: -top + 5, z0, z1 }, { front: shc(mad, -.06), top: shc(mad, .2), left: shc(mad, -.25), right: shc(mad, -.25) });
  { ctx.strokeStyle = 'rgba(70,44,24,.45)'; ctx.lineWidth = Math.max(.6 / U, .7 * PS(z)); ctx.beginPath(); for (const zz of [z - 8, z + 8]) { const a = PJ(x - hw, -top, zz), b = PJ(x + hw, -top, zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
  /* los cubos de encima de la mesa y los de delante, en el suelo */
  spr(S.blanco, x - 54, top, z + 4, .82); spr(mar ? S.margaritas : S.rosa, x - 4, top, z + 6, .82); spr(S.mixto, x + 44, top, z + 4, .82);
  sombraContacto(x - 76, x - 44, z - 54, z - 38, { r: 8, a: .32, round: true }); sombraContacto(x - 14, x + 14, z - 50, z - 36, { r: 8, a: .32, round: true }); sombraContacto(x + 44, x + 72, z - 54, z - 38, { r: 8, a: .32, round: true });
  spr(mar ? S.rosa : S.margaritas, x - 60, 0, z - 46); spr(S.verde, x, 0, z - 42, .84); spr(S.rojo, x + 58, 0, z - 46);
  /* el clavel que Carmen saca: asoma del cubo de delante */ if (!o.sinClavel) clavelMT(x + 66, 25, z - 46, { largo: 15, rot: .42, fino: false });
  /* la pizarra */ sombraContacto(x - 144, x - 112, z - 50, z - 40, { r: 7, a: .3 }); spr(cosPizarraMT(), x - 128, 0, z - 44);
  palo(tx0 + 4, tz0 + 3, TA); palo(tx1 - 4, tz0 + 3, TA); if (arriba) toldo();
  /* la cenefa del toldo: festones de rayas */ { const n = 12, s = PS(tz0), dr = 15 * s; for (let i = 0; i < n; i++) { const a = PJ(lerp(tx0, tx1, i / n), -TA - 1, tz0), b = PJ(lerp(tx0, tx1, (i + 1) / n), -TA - 1, tz0), w = b[0] - a[0]; ctx.fillStyle = cssc(col[i % 2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0], a[1] + dr - w * .3); ctx.arc(a[0] + w / 2, a[1] + dr - w * .3, w / 2, 0, PI); ctx.closePath(); ctx.fill(); }
    const a = PJ(tx0, -TA - 1, tz0), b = PJ(tx1, -TA - 1, tz0); ctx.fillStyle = 'rgba(120,70,30,.28)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, 1.6 * s)); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(a[0], a[1] + dr * .34, b[0] - a[0], Math.max(.8 / U, 1 * s)); }
  return R; }

/* ===================================================================== LA PLAZA ===================================================================== */
const tonoPlazaMT = () => ({ tone: [255, 250, 236], vig: .34 });
/* tres o cuatro gorriones que picotean y dan saltitos (pixel art de 5 × 4; función de t) */
function cosGorrionesMT(put_, t, L) { L.forEach(([x0, z0], i) => { const ph = t * .5 + i * 1.7, paso = Math.floor(ph), f = ph - paso, x = x0 + (hsh(paso, i * 3 + 1) - .5) * 60 * (f < .25 ? sm(f / .25) : 1) + (hsh(paso - 1, i * 3 + 1) - .5) * 60 * (f < .25 ? 1 - sm(f / .25) : 0), salto = f < .25 ? Math.sin(f / .25 * PI) * 5 : 0, pica = f > .5 && Math.sin(f * 40) > .3, dir = hsh(paso, i + 9) < .5 ? -1 : 1;
    put_(z0, () => { if (z0 - CAM.z < 40) return; const p = toPx(PJ(x, -salto, z0)), c = Math.max(1, Math.round(2.4 * PS(z0) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.scale(dir, 1);
      ctx.fillStyle = 'rgba(30,24,34,.25)'; ctx.fillRect(-2 * c, salto * PS(z0) * U, 4 * c, Math.max(1, c * .5)); ctx.fillStyle = 'rgb(130,96,66)'; ctx.fillRect(-2 * c, -3 * c, 4 * c, 2 * c); ctx.fillStyle = 'rgb(196,180,160)'; ctx.fillRect(-1 * c, -2 * c, 3 * c, c); ctx.fillStyle = 'rgb(110,78,54)'; ctx.fillRect(c, (pica ? -3 : -4) * c, 2 * c, 2 * c); ctx.fillStyle = 'rgb(40,34,30)'; ctx.fillRect(2 * c, (pica ? -3 : -4) * c + Math.round(c * .5), Math.max(1, c * .5), Math.max(1, c * .5)); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(3 * c, (pica ? -2 : -3) * c, c, Math.max(1, c * .5)); ctx.fillStyle = 'rgb(96,66,46)'; ctx.fillRect(-3 * c, -3 * c, c, c); ctx.fillStyle = 'rgb(60,50,44)'; ctx.fillRect(-c, -c, Math.max(1, c * .4), c); ctx.fillRect(c, -c, Math.max(1, c * .4), c); ctx.restore(); T0(); }); }); }
/* LA PLAZA MAYOR A LAS DIEZ, CON SOL (ver la cabecera) */
function plazaMT(t, o = {}) { const P = o.puesto === false ? null : (o.puesto || PLAZA_MT.puesto), B = o.banco === false ? null : (o.banco || PLAZA_MT.banco), V = typeof CVV !== 'undefined' ? CVV.PARADA : { poste: [1180, 520], bus: [1430, 720] }, bus = o.bus || null, bx = bus ? bus.x ?? V.bus[0] : V.bus[0], bz = bus ? bus.z ?? V.bus[1] : V.bus[1], Lb = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, db = bus && bus.dir > 0 ? 1 : -1;
  const R = { puesto: P ? cosPuestoSitiosMT(P[0], P[1]) : null, parada: { poste: V.poste, bus: [bx, bz], puerta: [bx + db * (Lb / 2 - 86), bz - 30] }, banco: B ? cosBancoSitiosMT(B[0], B[1]) : null, sitios: PLAZA_MT };
  const dentro = (put_, tt) => { if (P) put_(P[1] - 62, () => puestoFloresMT(t, P[0], P[1], { dia: o.dia, sinClavel: o.sinClavel, toldo: o.toldo })); if (B) put_(B[1] + 16, () => bancoParadaMT(B[0], B[1]));
    if (o.gorriones !== false) cosGorrionesMT(put_, t + (o.dia === 'martes' ? 40 : 0), [[-420, 560], [-250, 600], [760, 620], [1120, 600]].slice(0, o.dia === 'martes' ? 4 : 3)); if (o.items) o.items(put_, tt); };
  if (typeof plazaNC === 'function') plazaNC(t, { hora: 'manana', hour: o.hour ?? 10, buzon: false, corazones: false, altavoces: false, velador: o.velador ?? false, parada: o.parada ?? true, bus, gente: o.gente, kiosco: o.kiosco, wet: o.wet, fx: o.fx, items: dentro });
  else if (typeof plazaRR === 'function') plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: (o.hour ?? 10) - t / 3600, night: 0, fx: o.fx, items: dentro });
  return R; }

/* ===================================================================== EN PANTALLA ===================================================================== */
/* la caja de un inserto: w0 (ancho en px/k) × asp, con su entrada desde o.t0 (sube un poco y se asienta). { k, w, h, x, y, rot, a } */
function cosInsMT(t, o, w0, asp, rot0 = 0) { const k = H / 1000, e = o.t0 == null ? 1 : sm(clamp((t - o.t0) / .32)), w = (o.w ?? w0) * (o.k ?? 1) * k * lerp(1.05, 1, e); return { k, w, h: w * asp, x: (o.x ?? .5) * W, y: (o.y ?? .5) * H + (1 - e) * 46 * k, rot: (o.rot ?? rot0) + (1 - e) * .03, a: clamp(o.a ?? 1) * (o.t0 == null ? 1 : clamp((t - o.t0) / .16)) }; }
function cosAbreMT(R) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = R.a; ctx.translate(R.x, R.y); ctx.rotate(R.rot); ctx.imageSmoothingEnabled = true; }
function cosVeloMT(a, col = '12,12,18') { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
const cosGiraMT = (R, lx, ly) => [R.x + lx * Math.cos(R.rot) - ly * Math.sin(R.rot), R.y + lx * Math.sin(R.rot) + ly * Math.cos(R.rot)];
/* una hoja de papel con su grano: [lienzo, contexto] */
function cosPapelMT(w, h, col, seed) { if (typeof urPapelSV === 'function') return urPapelSV(w, h, col, seed); const c = mk(w, h), g = c.getContext('2d'); g.fillStyle = cssc(col); g.fillRect(0, 0, w, h); return [c, g]; }
/* los dobleces de un papel que ha viajado doblado: una raya de luz y otra de sombra */
function cosDoblezMT(g, x0, y0, x1, y1, a = 1) { const an = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(an), ny = Math.cos(an); g.save(); g.lineCap = 'butt'; g.strokeStyle = `rgba(110,104,96,${.3 * a})`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = `rgba(255,255,255,${.7 * a})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 + nx * 2.4, y0 + ny * 2.4); g.lineTo(x1 + nx * 2.4, y1 + ny * 2.4); g.stroke();
  const gr = g.createLinearGradient(x0 - nx * 26, y0 - ny * 26, x0 + nx * 4, y0 + ny * 4); gr.addColorStop(0, 'rgba(90,84,76,0)'); gr.addColorStop(1, `rgba(90,84,76,${.1 * a})`); g.fillStyle = gr; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x1 - nx * 26, y1 - ny * 26); g.lineTo(x0 - nx * 26, y0 - ny * 26); g.closePath(); g.fill(); g.restore(); }
/* LAS DOS NOTAS, pintadas una vez (900 × 700). La de Rosa: hoja de cuadros arrancada de un bloc, a boli azul, con su mancha de aceite. La de Carmen:
   papel de envolver flores, a lápiz, con el dibujo: el tallo, la raya del corte en diagonal y una flechita */
function cosNotaMT(de) { const key = 'nota|' + de; if (COS_MT[key]) return COS_MT[key]; const Wc = 900, Hc = 700, rosa = de !== 'carmen', [c, g] = cosPapelMT(Wc, Hc, rosa ? [252, 251, 245] : [240, 230, 206], rosa ? 2501 : 2502), r = mulberry32(rosa ? 31 : 32); g.lineCap = 'round'; g.lineJoin = 'round';
  if (rosa) { g.strokeStyle = 'rgba(110,156,214,.3)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 30; x < Wc; x += 30) { g.moveTo(x, 0); g.lineTo(x, Hc); } for (let y = 26; y < Hc; y += 30) { g.moveTo(0, y); g.lineTo(Wc, y); } g.stroke();
    /* el borde de arriba, arrancado de la espiral */ g.globalCompositeOperation = 'destination-out'; for (let x = 22; x < Wc; x += 44) { g.beginPath(); g.arc(x, 0, 11 + r() * 3, 0, TAU); g.fill(); } g.globalCompositeOperation = 'source-over';
    /* la mancha de aceite: el papel se vuelve translúcido */ for (const [mx, my, mr] of [[716, 520, 96], [806, 446, 34], [640, 610, 22]]) { g.save(); g.translate(mx, my); g.scale(1, .86); const gr = g.createRadialGradient(0, 0, mr * .2, 0, 0, mr); gr.addColorStop(0, 'rgba(226,196,112,.3)'); gr.addColorStop(.78, 'rgba(206,170,84,.36)'); gr.addColorStop(.93, 'rgba(170,132,56,.44)'); gr.addColorStop(1, 'rgba(170,132,56,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, mr, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,250,226,.2)'; g.beginPath(); g.ellipse(-mr * .25, -mr * .3, mr * .32, mr * .2, -.5, 0, TAU); g.fill(); g.restore(); }
    const az = [30, 58, 168]; cosManoMT(g, 'PARA BLAS', 78, 138, 112, 1, az, { gordo: .022 }); g.strokeStyle = cssc(az, .9); g.lineWidth = 5; g.beginPath(); g.moveTo(74, 160); g.quadraticCurveTo(250, 172, 452, 156); g.stroke();
    cosManoMT(g, 'Pan de ayer, leche, huevo,', 78, 276, 80, 1, az, { max: 760, gordo: .016 }); cosManoMT(g, 'azúcar y canela.', 78, 366, 80, 1, az, { max: 760, gordo: .016 });
    cosManoMT(g, 'No preguntes. Come.', 78, 500, 100, 1, az, { max: 720, gordo: .02 }); cosManoMT(g, '—Rosa', 560, 634, 96, 1, az, { dcha: false, gordo: .02, rot: -.04 });
    cosDoblezMT(g, 0, 400, Wc, 396, .9); cosDoblezMT(g, 452, 0, 448, Hc, .7); }
  else { /* fibras del papel de estraza y un borde rasgado a la derecha */ for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(${r() < .5 ? '150,120,70' : '255,250,230'},${.06 + r() * .1})`; g.lineWidth = 1; const x = r() * Wc, y = r() * Hc, an = r() * PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * (4 + r() * 12), y + Math.sin(an) * (4 + r() * 12)); g.stroke(); }
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(Wc + 2, 0); for (let y = 0; y <= Hc; y += 14) g.lineTo(Wc - 4 - r() * 9, y); g.lineTo(Wc + 2, Hc); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over';
    /* a lápiz: en una capa aparte, para comerle grafito */ const Lc = mk(Wc, Hc), q = Lc.getContext('2d'), gf = [58, 58, 68]; q.lineCap = 'round'; q.lineJoin = 'round';
    cosManoMT(q, 'Un dedo de tallo.', 60, 136, 92, 1, gf, { max: 540, gordo: .014 }); cosManoMT(q, 'En bies.', 60, 238, 100, 1, gf, { gordo: .02 }); q.strokeStyle = cssc(gf, .85); q.lineWidth = 4; q.beginPath(); q.moveTo(58, 258); q.quadraticCurveTo(170, 268, 290, 254); q.stroke();
    cosManoMT(q, 'Agua nueva.', 60, 376, 92, 1, gf, { gordo: .014 }); cosManoMT(q, 'Todos los días.', 60, 496, 92, 1, gf, { gordo: .014 }); cosManoMT(q, '—Carmen', 330, 632, 96, 1, gf, { gordo: .018, rot: -.03 });
    /* el dibujo: la flor, el tallo con su nudo y su hoja, LA RAYA DEL CORTE EN DIAGONAL y la flechita */ { const X = 730, lap = (w, al = .88) => { q.strokeStyle = cssc(gf, al); q.lineWidth = w; };
      lap(4.5); q.beginPath(); for (let i = 0; i <= 12; i++) { const an = PI * 1.02 + i / 12 * PI * .96, rr = i % 2 ? 46 : 66; i ? q.lineTo(X + Math.cos(an) * rr, 128 + Math.sin(an) * rr) : q.moveTo(X + Math.cos(an) * rr, 128 + Math.sin(an) * rr); } q.stroke(); q.beginPath(); q.moveTo(X - 46, 124); q.quadraticCurveTo(X - 34, 176, X - 14, 184); q.lineTo(X + 14, 184); q.quadraticCurveTo(X + 34, 176, X + 46, 124); q.stroke(); lap(3, .6); q.beginPath(); q.moveTo(X - 20, 96); q.lineTo(X - 12, 122); q.moveTo(X + 4, 84); q.lineTo(X + 4, 118); q.moveTo(X + 26, 98); q.lineTo(X + 18, 122); q.stroke();
      lap(4.5); q.beginPath(); q.moveTo(X - 14, 184); q.lineTo(X - 15, 440); q.moveTo(X + 14, 184); q.lineTo(X + 15, 410); q.stroke(); q.beginPath(); q.ellipse(X, 300, 19, 9, 0, 0, TAU); q.stroke(); q.beginPath(); q.moveTo(X + 16, 298); q.quadraticCurveTo(X + 74, 262, X + 104, 208); q.quadraticCurveTo(X + 62, 258, X + 18, 306); q.stroke();
      /* lo que se quita: a trazos */ lap(3.5, .6); q.setLineDash([12, 10]); q.beginPath(); q.moveTo(X - 15, 452); q.lineTo(X - 15, 530); q.lineTo(X + 15, 530); q.lineTo(X + 15, 424); q.stroke(); q.setLineDash([]);
      /* el corte: en diagonal, de lado a lado, repasado */ lap(7, .95); q.beginPath(); q.moveTo(X - 62, 478); q.lineTo(X + 62, 380); q.stroke(); lap(3, .7); q.beginPath(); q.moveTo(X - 58, 484); q.lineTo(X + 64, 388); q.stroke();
      /* la flechita */ lap(4.5); q.beginPath(); q.moveTo(X - 148, 372); q.quadraticCurveTo(X - 110, 392, X - 74, 420); q.stroke(); q.beginPath(); q.moveTo(X - 104, 426); q.lineTo(X - 70, 424); q.lineTo(X - 78, 392); q.stroke();
      /* un sombreado, a rayitas */ lap(2, .4); q.beginPath(); for (let i = 0; i < 9; i++) { q.moveTo(X + 4, 200 + i * 22); q.lineTo(X + 12, 192 + i * 22); } q.stroke(); }
    q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9000; i++) { q.fillStyle = `rgba(0,0,0,${.2 + r() * .5})`; q.fillRect(r() * Wc, r() * Hc, 1 + r() * 2.2, 1); } g.drawImage(Lc, 0, 0);
    /* una huella verde de savia, del pulgar */ g.save(); g.translate(96, 610); g.rotate(-.4); for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(92,150,84,${.13 + r() * .08})`; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 8 + i * 5.4, 11 + i * 6.8, 0, .3 + r(), 5.4 + r()); g.stroke(); } g.restore();
    cosDoblezMT(g, 0, 330, Wc, 334, .8); }
  return COS_MT[key] = c; }
/* LA NOTA, EN PANTALLA (ver la cabecera) */
function notaPantMT(t, o = {}) { const de = o.de === 'carmen' ? 'carmen' : 'rosa', C = cosNotaMT(de), R = cosInsMT(t, o, 900, C.height / C.width, de === 'rosa' ? -.03 : .025); if (R.a <= .01) return R; if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  cosAbreMT(R); const u = R.w / C.width; ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.globalAlpha = R.a * .4; ctx.fillStyle = 'rgb(8,8,16)'; ctx.beginPath(); ctx.rect(16, 22, C.width, C.height); ctx.fill(); ctx.globalAlpha = R.a; ctx.drawImage(C, 0, 0);
  /* el papel no es plano: la mitad de abajo, un pelo más oscura */ const gr = ctx.createLinearGradient(0, C.height * .46, 0, C.height); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(.08, 'rgba(60,50,40,.07)'); gr.addColorStop(1, 'rgba(60,50,40,.02)'); ctx.fillStyle = gr; ctx.fillRect(0, C.height * .46, C.width - 14, C.height * .54);
  ctx.restore(); T0(); return R; }
/* el papel del avión, desplegado (1240 × 780): un formulario viejo de Sinergia por detrás, con los dobleces del avión */
function cosAvionPapelMT() { if (COS_MT.avionPapel) return COS_MT.avionPapel; const Wc = 1240, Hc = 780, [c, g] = cosPapelMT(Wc, Hc, [251, 250, 245], 2510);
  /* lo impreso del otro lado, que se transparenta */ g.save(); g.globalAlpha = .075; g.fillStyle = 'rgb(60,62,80)'; g.translate(Wc, 0); g.scale(-1, 1); g.font = '64px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 70, 110); g.fillRect(70, 132, 1100, 5); for (let i = 0; i < 12; i++) g.fillRect(70, 190 + i * 44, 400 + hsh(i, 5) * 600, 10); g.restore();
  const N = [Wc, Hc / 2]; cosDoblezMT(g, 0, Hc / 2 + 2, Wc, Hc / 2 - 2, 1); cosDoblezMT(g, 0, 0, N[0], N[1], .7); cosDoblezMT(g, N[0], N[1], 0, Hc, .7); cosDoblezMT(g, Wc * .5, 0, N[0], N[1], .5); cosDoblezMT(g, N[0], N[1], Wc * .5, Hc, .5); cosDoblezMT(g, 0, Hc * .25, N[0], N[1], .4); cosDoblezMT(g, N[0], N[1], 0, Hc * .75, .4);
  return COS_MT.avionPapel = c; }
const COS_AVION_MT = { preguntas: [['Pregunta 434, por escrito:', 96, 178, 80], ['¿Qué es una torrija?', 96, 300, 104], ['El clavel está mustio.', 96, 450, 84], ['¿Se plastifica?', 96, 566, 104], ['—Blas (oposición)', 1150, 700, 78, 'dcha']],
  gracias: [['Gracias, Rosa.', 110, 210, 128], ['Pregunta 442:', 110, 560, 82], ['¿Mañana hay ayer?', 110, 690, 112]] };
/* EL AVIÓN DE BLAS, DESPLEGADO, EN PANTALLA (ver la cabecera) */
function avionPantMT(t, o = {}) { const C = cosAvionPapelMT(), cara = o.cara === 'gracias' ? 'gracias' : 'preguntas', Lz = COS_AVION_MT[cara], R = cosInsMT(t, o, 1180, C.height / C.width, -.025); if (R.a <= .01) return R; if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  const u = R.w / C.width, m = R.w * .028, E = o.escribe, tot = Lz.reduce((s, l) => s + l[0].length, 0), tin = [34, 40, 96]; let punta = null;
  /* cuánto lleva escrito cada línea */ const fr = Lz.map((l, i) => { if (!Array.isArray(E) || !E.length) return 1; if (E.length === 2) { let antes = 0; for (let j = 0; j < i; j++) antes += Lz[j][0].length; return clamp(((t - E[0]) / Math.max(.01, E[1] - E[0]) * tot - antes) / l[0].length); } const a = E[Math.min(i, E.length - 1)], b = i + 1 < E.length ? E[i + 1] : a + l[0].length / 11; return i < E.length ? clamp((t - a) / Math.max(.05, Math.min(b - a - .15, l[0].length / 9))) : (t >= E[E.length - 1] ? 1 : 0); });
  const dentro = g => { g.save(); g.scale(u, u); g.translate(-C.width / 2, -C.height / 2); g.fillStyle = 'rgba(20,28,50,.25)'; g.fillRect(10, 14, C.width, C.height); g.drawImage(C, 0, 0);
    Lz.forEach((l, i) => { const M = cosManoMT(g, l[0], l[1], l[2], l[3], fr[i], tin, { peso: 600, skew: .1, max: 1040, dcha: l[4] === 'dcha', gordo: .012, rot: -.012 }); if (fr[i] > 0 && fr[i] < 1) punta = M.punta; });
    if (cara === 'gracias') { /* debajo, a boli, la firma de la Copia y su sello pequeño */ const f = clamp(cosOpMT(o.firma, 1)); cosFirmaMT(g, 'Ramiro Lagos (copia)', 150, 388, 32, f, { col: [22, 26, 60], lw: 3.4 }); g.fillStyle = 'rgba(40,42,60,.5)'; g.fillRect(140, 408, 520, 2.5);
      const se = clamp(cosOpMT(o.sello, 1)); if (se > 0 && typeof urTamponSV === 'function') { const T = urTamponSV('COMPULSADA', 'morado', 520), q = clamp(se / .5), sc = lerp(1.7, 1, q * q), tw = 290, th = tw * T.height / T.width; g.save(); g.translate(960, 372); g.rotate(-.1); g.scale(sc, sc); g.globalAlpha *= clamp(q * 2.4); g.drawImage(T, -tw / 2, -th / 2, tw, th); g.restore(); } }
    g.restore(); };
  cosAbreMT(R); if (o.plastico !== false) cosPlasticoMT(ctx, R.w + 2 * m, R.h + 2 * m, { t, a: R.a, sombra: .4, leche: .12, cel: R.w / 46, m, brillo: o.brillo, cada: 5.2, dentro }); else { ctx.fillStyle = 'rgba(8,8,16,.4)'; ctx.fillRect(-R.w / 2 + 12 * R.k, -R.h / 2 + 16 * R.k, R.w, R.h); dentro(ctx); }
  if (o.boli && punta && typeof urBoliSV === 'function') { ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); urBoliSV(ctx, punta[0], punta[1], .74, 1.5, { alto: 0, L: 430 }); }
  ctx.restore(); T0(); return R; }
/* un sello rectangular de tinta (doble recuadro y letras gordas; debajo, una línea pequeña), pintado una vez por texto y color */
function cosSelloMT(txt, col = [98, 60, 160], sub) { const K = COS_MT.sellos || (COS_MT.sellos = {}), key = txt + '|' + col.join() + '|' + (sub ?? ''); if (K[key]) return K[key]; const w = 640, h = sub === false ? 190 : 218, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(txt.length * 911 + col[0]);
  const pinta = () => { g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = cssc(col, .93); g.lineWidth = h * .058; g.beginPath(); g.roundRect(h * .06, h * .06, w - h * .12, h * .88, h * .09); g.stroke(); g.lineWidth = h * .018; g.beginPath(); g.roundRect(h * .155, h * .155, w - h * .31, h * .69, h * .04); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${h * (sub === false ? .58 : .5)}px "Bebas Neue", sans-serif`; const tw = g.measureText(txt).width, kx = Math.min(1.2, (w - h * .56) / tw); g.save(); g.translate(w / 2, h * (sub === false ? .53 : .45)); g.scale(kx, 1); g.fillText(txt, 0, 0); g.restore();
    if (sub !== false) { g.font = `700 ${h * .084}px "Space Mono", monospace`; g.fillText(sub ?? '★ SINERGIA S.A. · DIRECCIÓN ★', w / 2, h * .765, w - h * .52); } };
  g.save(); g.globalAlpha = .2; g.translate(h * .012, -h * .014); pinta(); g.restore(); pinta(); if (typeof urTintaSV === 'function') urTintaSV(g, w, h, r, 1);
  return K[key] = c; }
/* EL PAPEL DE LA CIRCULAR (1400 × 990: un A4 apaisado), pintado una vez por cada título: membrete, número, DIRECCIÓN, la cabecera, el título en
   grande (una o dos líneas), el cuerpo, la línea de firma y el pie. c.lineas = [{ txt, x, y, px, kx }] (cada línea del título: su principio, su línea
   base, su cuerpo y lo que se ha estrechado), c.firma = [x0, x1, y] */
function cosCircularMT(o) { const K = COS_MT.circ || (COS_MT.circ = {}), cuerpo = o.cuerpo || ['ENTRA EN VIGOR CON LA FIRMA DE DIRECCIÓN. SIN FIRMA, ESPERA.'], tit0 = o.titulo ?? 'CONSERVACIÓN DEL CLAVEL', num = o.numero ?? 'CIRCULAR N.º 4';
  const key = [Array.isArray(tit0) ? tit0.join('¦') : tit0, o.cabecera === false ? '-' : o.cabecera ?? '', num, cuerpo.join('¦'), o.pie ?? ''].join('|'); if (K[key]) return K[key]; const ks = Object.keys(K); if (ks.length > 7) delete K[ks[0]];
  const Wc = 1400, Hc = 990, [c, g] = cosPapelMT(Wc, Hc, [236, 237, 234], 4004), tin = 'rgb(48,50,62)', gris = 'rgb(116,118,130)', r = mulberry32(4005), BEB = px => `${px}px "Bebas Neue", sans-serif`;
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = BEB(88); g.fillText('SINERGIA S.A.', 64, 122); g.font = '700 21px "Space Mono", monospace'; g.fillText('TORRE CENTRAL · CIUDAD REJILLA', 67, 154);
  g.lineWidth = 5; g.strokeStyle = tin; g.strokeRect(1004, 52, 332, 102); g.textAlign = 'center'; g.font = '700 33px "Space Mono", monospace'; g.fillText(num, 1170, 115, 304); g.fillRect(64, 180, 1272, 6);
  g.font = '700 33px "Space Mono", monospace'; g.fillText('D I R E C C I Ó N', 700, 244);
  if (o.cabecera) { g.font = '700 44px "Space Mono", monospace'; g.fillText(o.cabecera, 700, 318, 1180); } else if (o.cabecera !== false) { g.textAlign = 'left'; g.font = '24px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('A todas las plantas:', 96, 300); g.fillStyle = tin; }
  /* el título: en una línea si cabe a buen tamaño; si no, en dos, partido por el espacio que mejor las iguala */
  const mide = (s, px) => { g.font = BEB(px); return g.measureText(s).width; }, MAXW = 1210; let L = Array.isArray(tit0) ? tit0.slice() : [tit0];
  if (!Array.isArray(tit0) && MAXW / mide(tit0, 100) * 100 < 118) { let mejor = null; for (let i = 0; i < tit0.length; i++) if (tit0[i] === ' ') { const a = tit0.slice(0, i), b = tit0.slice(i + 1), d = Math.max(mide(a, 100), mide(b, 100)); if (!mejor || d < mejor[0]) mejor = [d, a, b]; } if (mejor) L = [mejor[1], mejor[2]]; }
  const nl = L.length, pxMax = nl > 1 ? (o.cabecera ? 150 : 158) : 200, px = Math.min(pxMax, ...L.map(s => MAXW / mide(s, 100) * 100)), cap = px * .72, bloque = nl * cap + (nl - 1) * px * .26, yc = o.cabecera ? 494 : 500, y0 = yc - bloque / 2; c.lineas = [];
  L.forEach((s, i) => { const w = mide(s, px), x = 700 - w / 2, y = y0 + cap + i * (cap + px * .26); g.font = BEB(px); g.textAlign = 'left'; g.fillStyle = tin; g.fillText(s, x, y); c.lineas.push({ txt: s, x, y, px, kx: 1, w }); });
  g.fillStyle = tin; g.fillRect(64, 664, 1272, 6); g.fillRect(64, 676, 1272, 2);
  g.textAlign = 'center'; g.font = '700 22px "Space Mono", monospace'; g.fillStyle = gris; cuerpo.forEach((s, i) => g.fillText(s, 700, 718 + i * 34, 1240));
  g.textAlign = 'left'; g.fillStyle = tin; g.font = '700 29px "Space Mono", monospace'; g.fillText('Firma de Dirección:', 96, 890); g.fillRect(444, 894, 560, 3.6); g.font = '16px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('(firma y sello de quien manda)', 560, 920);
  if (o.pie) { g.textAlign = 'center'; g.fillStyle = tin; g.font = '700 27px "Josefin Sans", sans-serif'; try { g.letterSpacing = '4px'; } catch (e) { /* (sin espaciado) */ } g.fillText(o.pie, 700, 964, 1240); try { g.letterSpacing = '0px'; } catch (e) { /* */ } } else g.fillText('Mod. C-4 · Cúmplase · NO DOBLAR', 96, 956);
  /* unas motas de fotocopia */ for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(40,42,54,${.05 + r() * .12})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2.2, 1 + r() * 1.6); } g.fillStyle = 'rgba(40,42,54,.05)'; g.fillRect(0, 0, 9, Hc);
  c.firma = [444, 1004, 894]; c.tit = { px, cap, top: y0, bot: y0 + bloque }; return K[key] = c; }
/* LA CIRCULAR, EN PANTALLA (ver la cabecera). Lo que se le hace encima (la tachadura, lo escrito, la firma, el sello) va a boli SOBRE EL PLÁSTICO */
function circularPantMT(t, o = {}) { const C = cosCircularMT(o), R = cosInsMT(t, o, 1240, C.height / C.width, -.012); if (o.fondo) { const af = clamp(typeof o.fondo === 'number' ? o.fondo : 1) * clamp(o.fondoA ?? o.a ?? 1); if (af > .005) { /* la mesa: gris, más oscura hacia los lados (un relleno liso y dos franjas: un degradado radial a toda pantalla costaba 3,5 ms) */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = af; ctx.fillStyle = 'rgb(54,56,63)'; ctx.fillRect(0, 0, W, H); for (const sx of [0, 1]) { const x0 = sx ? W * .8 : 0, gr = ctx.createLinearGradient(sx ? W : 0, 0, sx ? W * .8 : W * .2, 0); gr.addColorStop(0, 'rgba(12,12,17,.8)'); gr.addColorStop(1, 'rgba(12,12,17,0)'); ctx.fillStyle = gr; ctx.fillRect(x0, 0, W * .2, H); } ctx.restore(); T0(); } }
  const u = R.w / C.width, m = R.w * .03; R.u = u; R.firma = cosGiraMT(R, ((C.firma[0] + C.firma[1]) / 2 - C.width / 2) * u, (C.firma[2] - C.height / 2) * u); R.punta = null; if (R.a <= .01) return R;
  const azul = [26, 44, 150], Lq = C.lineas, T = o.tacha, E = o.encima, A = o.anade, F = o.firma, Se = o.sello; let punta = null, palabra = null;
  if (T || E) { const pal = (T && T.palabra) || (E && E.sobre) || (Lq[0].txt.split(' ')[0]); for (const l of Lq) { const i = l.txt.indexOf(pal); if (i < 0) continue; const gm = COS_MT.medir || (COS_MT.medir = mk(4, 4).getContext('2d')); gm.font = `${l.px}px "Bebas Neue", sans-serif`; palabra = { x0: l.x + gm.measureText(l.txt.slice(0, i)).width, x1: l.x + gm.measureText(l.txt.slice(0, i + pal.length)).width, y: l.y, px: l.px }; break; } }
  const encima = g => { g.save(); g.scale(u, u); g.translate(-C.width / 2, -C.height / 2); g.lineCap = 'round'; g.lineJoin = 'round';
    /* PENDIENTE DE FIRMA: un sello gris, que se va al firmar */ { const pe = clamp(cosOpMT(o.pendiente, 0)) * (F && F.t0 != null ? 1 - clamp((t - F.t0 + .3) / .3) : 1); if (pe > .01) { const S = cosSelloMT('PENDIENTE DE FIRMA', [104, 106, 118], false), tw = 470, th = tw * S.height / S.width; g.save(); g.translate(742, 842); g.rotate(-.07); g.globalAlpha *= pe * .9; g.drawImage(S, -tw / 2, -th / 2, tw, th); g.restore(); } }
    /* la tachadura: una raya de boli, de un tirón */ if (T && palabra && t >= (T.t0 ?? 0)) { const e = clamp((t - (T.t0 ?? 0)) / (T.dur ?? .5)), xa = palabra.x0 - 16, xb = palabra.x1 + 18, yy = palabra.y - palabra.px * .33, n = 26, ne = Math.max(1, Math.round(n * e)); g.strokeStyle = cssc(azul, .95); g.lineWidth = Math.max(8, palabra.px * .07); g.beginPath();
      for (let i = 0; i <= ne; i++) { const f = Math.min(e, i / n), px = lerp(xa, xb, f), py = yy + Math.sin(f * 8.2) * 5 - f * 9; i ? g.lineTo(px, py) : g.moveTo(px, py); if (i === ne && e < 1) punta = [px, py]; } g.stroke(); }
    /* lo escrito encima, a mano */ if (E && palabra && t >= (E.t0 ?? (E.ts ? E.ts[0] : 0))) { const f = cosEscritoMT(E.txt, t, E.t0, E.ts, E.cps ?? 6), px = Math.min(E.px ?? 136, (C.tit.top - 318) / .66), M = cosManoMT(g, E.txt, palabra.x0 + 14, C.tit.top - 18 - (E.dy ?? 0), px, f, azul, { gordo: .03, rot: -.035, max: (palabra.x1 - palabra.x0) * 1.05 }); if (f > 0 && f < 1) punta = M.punta; }
    /* lo añadido, debajo */ if (A && t >= (A.t0 ?? 0)) { const f = clamp((t - (A.t0 ?? 0)) / (A.dur ?? Math.max(.4, A.txt.length * .06))), M = cosManoMT(g, A.txt, 700, A.y ?? 792, A.px ?? 80, f, azul, { centro: true, gordo: .024, rot: -.014, max: 1180 }); if (f > 0 && f < 1) punta = M.punta; }
    /* la firma, en su línea */ if (F && t >= (F.t0 ?? 0)) { const f = clamp((t - (F.t0 ?? 0)) / (F.dur ?? 2.2)), txt = F.txt ?? 'Ramiro Lagos (copia)', em = Math.min(30, 500 / cosLigaMT(txt).w), tp = cosFirmaMT(g, txt, 462, 886, em, f, { col: [20, 24, 58], lw: 3.2 }); if (f > 0 && f < 1) punta = [tp[0], tp[1] - (tp[2] || 0)]; }
    /* el sello */ if (Se && t >= (Se.t0 ?? 0)) { const e = clamp((t - (Se.t0 ?? 0)) / .12), txt = Se.txt ?? 'COMPULSADA', S = typeof urTamponSV === 'function' && /COMPULSADA/.test(txt) && !Se.col ? urTamponSV(txt, 'morado', 640) : cosSelloMT(txt, Se.col || [98, 60, 160], Se.sub), tw = Se.w ?? 330, th = tw * S.height / S.width, sc = lerp(1.8, 1, e * e) * (1 + (t - (Se.t0 ?? 0) > .12 && t - (Se.t0 ?? 0) < .3 ? Math.sin((t - (Se.t0 ?? 0) - .12) / .18 * PI) * .03 : 0));
      g.save(); g.translate(Se.x ?? 1178, Se.y ?? 836); g.rotate(Se.rot ?? -.1); g.scale(sc, sc); g.globalAlpha *= clamp(e * 2.4); g.drawImage(S, -tw / 2, -th / 2, tw, th); g.restore(); }
    g.restore(); };
  cosAbreMT(R); const dentro = g => { g.fillStyle = 'rgba(14,18,34,.3)'; g.fillRect(-R.w / 2 + R.w * .008, -R.h / 2 + R.w * .011, R.w, R.h); g.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h); };
  if (o.plastico !== false) cosPlasticoMT(ctx, R.w + 2 * m, R.h + 2 * m, { t, a: R.a, sombra: .42, leche: .16, cel: R.w / 40, m, brillo: o.brillo, cada: 6.2, fase: .3, dentro, encima });
  else { ctx.fillStyle = 'rgba(8,8,16,.4)'; ctx.fillRect(-R.w / 2 + 12 * R.k, -R.h / 2 + 16 * R.k, R.w, R.h); dentro(ctx); encima(ctx); }
  /* el pétalo: cae sobre el papel y se queda (lo único en color) */ if (o.petalo != null) { const P = typeof o.petalo === 'object' ? o.petalo : { t0: o.petalo }, e = t - (P.t0 ?? 0); if (e >= 0) { const en = P.en || [.8, .6], q = clamp(e / (P.dur ?? 1.8)), x1 = (en[0] - .5) * C.width, y1 = (en[1] - .5) * C.height, s = P.k ?? 46, c = cosCaidaMT(q, (x1 - 140) / s, (y1 - C.height * .95) / s, x1 / s, y1 / s, .37);
      ctx.save(); ctx.scale(u * s, u * s); const alto = (1 - q) * 3; ctx.fillStyle = `rgba(14,16,30,${.3 * (.4 + .6 * q)})`; ctx.beginPath(); ctx.ellipse(c[0] + .16 + alto * .25, c[1] + .22 + alto * .3, 1.5, 1.3 * Math.max(.5, c[3]), c[2], 0, TAU); ctx.fill(); cosPetaloMT(ctx, u * s, c[0], c[1], q >= 1 ? (P.rot ?? .7) : c[2], q >= 1 ? 1 : Math.max(.45, c[3]), 1); ctx.restore(); } }
  /* el bolígrafo, mientras escribe */ if (punta && o.boli !== false && typeof urBoliSV === 'function') { ctx.save(); ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); urBoliSV(ctx, punta[0], punta[1], .74, 1.35, { alto: 0, L: 430 }); ctx.restore(); }
  ctx.restore(); T0(); if (punta) R.punta = cosGiraMT(R, (punta[0] - C.width / 2) * u, (punta[1] - C.height / 2) * u); return R; }
/* LA FUNDA DE LOS PÉTALOS, EN PANTALLA (ver la cabecera) */
function fundaPantMT(t, o = {}) { const R = cosInsMT(t, o, 860, .64, .03); if (R.a <= .01) return R; if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5)); const et = clamp(cosOpMT(o.etiqueta, 1));
  cosAbreMT(R); const dentro = g => { /* una cartulina blanca detrás, para que se lean */ g.fillStyle = 'rgba(250,249,244,.94)'; g.beginPath(); g.roundRect(-R.w * .45, -R.h * .43, R.w * .9, R.h * .86, R.w * .012); g.fill(); cosFundaDentroMT(g, R.w, R.h, o.n ?? 3, { etq: true });
    /* la etiqueta: una tira de papel con lo escrito a boli */ g.save(); g.translate(0, R.h * .29); g.rotate(-.012); g.fillStyle = 'rgba(30,30,50,.2)'; g.fillRect(-R.w * .33 + 3, -R.h * .085 + 4, R.w * .66, R.h * .17); g.fillStyle = 'rgb(255,254,246)'; g.fillRect(-R.w * .33, -R.h * .085, R.w * .66, R.h * .17); g.strokeStyle = 'rgba(200,60,60,.5)'; g.lineWidth = Math.max(1, R.w * .003); g.strokeRect(-R.w * .33 + R.w * .008, -R.h * .085 + R.w * .008, R.w * .66 - R.w * .016, R.h * .17 - R.w * .016);
      cosManoMT(g, 'PÉTALOS 1, 2 Y 3', 0, R.h * .042, R.h * .15, et, [34, 40, 96], { centro: true, peso: 700, max: R.w * .6, gordo: .015 }); g.restore(); };
  if (typeof plFundaTN === 'function') plFundaTN(ctx, R.w, R.h, { t, a: R.a, sombra: .42, leche: .16, cel: R.w / 42, brillo: o.brillo, cada: 5, dentro }); else dentro(ctx);
  ctx.restore(); T0(); return R; }

LOAD_MO.push(['Cortando claveles y friendo torrijas…', () => { cosFloresMT(); cosRamosMT(); cosPizarraMT(); cosNotaMT('rosa'); cosNotaMT('carmen'); cosAvionPapelMT(); cosAvionPaintMT(true); cosAvionPaintMT(false); cosCajaPaintMT(46, 34, 'BLAS'); cosCircularMT({}); cosSelloMT('PENDIENTE DE FIRMA', [104, 106, 118], false); cosLigaMT('Ramiro Lagos (copia)'); }]);
