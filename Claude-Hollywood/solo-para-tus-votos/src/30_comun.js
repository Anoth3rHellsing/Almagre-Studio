/* =====================================================================
   SOLO PARA TUS VOTOS · LO QUE COMPARTEN LAS ESCENAS (integración)
   SVV: las posiciones acordadas (PRODUCCION.md). copiaSV / blasSV / obsSV: la Copia plastificada, Blas y los observadores, siempre iguales en
   todas las escenas. vestibuloSV(t, o): el vestíbulo de la Torre vestido de colegio electoral. Lo que escriben otros módulos
   (copiaPlastSV, brazaleteSV, pizarraSV, urnaCartelSV…) se llama con guarda.
   ===================================================================== */
/* provisional por si los módulos de personajes todavía no existen (allí se definen los buenos) */
if (!MOODS.copia) MOODS.copia = { cps: 12, every: 2, pitch: .62, wave: 'square', vol: .034, dur: .06 };
if (!ALTO.blas) Object.assign(ALTO, { blas: 56 });
if (!ALTO.copia) Object.assign(ALTO, { copia: 46 });
/* el retrato de Don Tarifa en la caja de diálogo: solo la parte de arriba (la pantalla con sus ojos); entero mide 46 celdas de alto y se salía de la caja */
if (ELENCO.tarifa && !ELENCO.tarifa.faceRect) ELENCO.tarifa.faceRect = [1, 0, 28, 24];
/* la megafonía no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
const SVV = {
  /* el vestíbulo (VE: x ±700, z −200…900; el arco del escáner en (0, 520); el mostrador en x −560…−330, z 560…640, alto 60; los ascensores en la
     pared del fondo, x 260…440; el reloj de fichar en MNV.RELOJ (−150, 860), con sus tarjeteros de −290 a −10; la bocina en x 170) */
  MESA: { x: -445, z: 600, y: 60 },                     // la mesa de la junta electoral: el mostrador. Severino va SUBIDO al mostrador
  TURNO: { x: -445, z: 470 },                           // donde se planta el candidato que habla con Severino (de cara al mostrador)
  FILA: [[-330, 440], [-215, 425], [-100, 415]],        // los que esperan detrás, hacia el centro
  OBS: { ramiro: [140, 430], lina: [245, 450], alba: [345, 470] },   // los observadores y Alba, a la derecha del arco
  PROSPERO: { x: 0, z: 455 },                           // Don Próspero, en el umbral del arco (no pasa)
  PIZARRA: { x: 178, z: 800, w: 150 },                  // la pizarra del recuento, en un caballete, entre el reloj y los ascensores (a la derecha del arco visto desde la cámara general)
  ASCENSOR: { x: 350, z: 890 },                         // la puerta del ascensor por la que se va la Copia
  /* la planta 30 (OF: x ±900, z −200…1000; mesas en z 400, 620, 840 y x −600, −300, 0, 300, 600) */
  ATRIL: { duplex: [-300, 250], tarifa: [-120, 245], blas: [120, 250], copia: [300, 250] },   // los cuatro atriles del debate, delante de la primera fila (hueco en el centro: por él se ve a Lola)
  LOLA: { x: -50, z: 400, y: 58 },                      // Lola, subida a la mesa central de la primera fila (MNV.FERMIN)
  RELOJERO: { x: 62, z: 400, y: 58 },                   // Severino, subido a la misma mesa, cronometrando
  PUBLICO: { ramiro: [640, 300], lina: [745, 320], alba: [540, 315] },   // de pie, a la derecha, delante de la última columna
  /* la máquina de café y la ventana abierta (MNV.CAFE (−830, 900), MNV.VENTANA x −560, z 1000) */
  VISPERA: { alba: [-640, 850], blas: [-510, 860], ramiro: [-250, 930], lina: [-140, 905] },
  /* la planta 100 (CLB de «Las burbujas son eternas»: x ±700, z 150…1400; la mesa de la Junta en (380, 760); el hueco de la cuarta silla en CLB.SILLAS[3] = (520, 640)) */
  CIEN: { copia: [300, 520], silla: [520, 640] },
};
const CP_SV = { spy: true, shades: true };   // la Copia, vestida (gabardina, fedora, gafas)
/* LA COPIA PLASTIFICADA, igual en todas las escenas: o.f (cara), o.flip, o.y, o.anda (0…1: se balancea de esquina a esquina: tac, tac),
   o.tumba (0…1: se tumba hacia delante como una cartulina), o.sello (0…1: el sello COMPULSADA sobre el plástico), o.brillo (fase del reflejo), o.who */
function copiaSV(put_, t, x, z, o = {}) { if (typeof copiaPlastSV === 'function') return copiaPlastSV(put_, t, x, z, o);
  vecTP(put_, t, 'copia', { ...CP_SV, ...(o.f || {}) }, x, z, { flip: o.flip, y: (o.y ?? 0) + (o.anda ? Math.abs(Math.sin(t * 7)) * 3 : 0), rot: o.anda ? Math.sin(t * 7) * .08 : 0 }); }
/* BLAS, el becario sin nombre (con el sprite `blas` cuando exista; si no, un becario): f.nombre = la pegatina ya escrita */
function blasSV(put_, t, f, x, z, o = {}) { vecTP(put_, t, ELENCO.blas ? 'blas' : 'becario', f, x, z, { who: 'blas', ...o }); }
/* UN OBSERVADOR (Ramiro o Lina) con su brazalete: id 'ramiro' | 'lina'; f son las opciones de cara (a Ramiro se le pone la gabardina) */
function obsSV(put_, t, id, f, x, z, o = {}) { const ff = id === 'ramiro' ? ramTP(t, f) : f;
  vecTP(put_, t, id, ff, x, z, { ...o, after: () => { if (typeof brazaleteSV === 'function') brazaleteSV(id, ff, x, o.y ?? 0, z, { flip: o.flip }); if (o.after) o.after(); } }); }
/* EL VESTÍBULO VESTIDO DE COLEGIO ELECTORAL: todo lo de vestibuloMN (o.cola, o.avance, o.quietos, o.reloj, o.bocina, o.bocinaOff, o.colaF, o.hueco,
   o.items, o.fx) y además o.pancarta (texto de la pancarta colgada: '¿QUÉ ES VOTAR?', 'CANDIDATURAS'…), o.mesa (true: el rótulo de la junta
   electoral en el mostrador), o.urna (true: el cartón URNA sobre el reloj), o.pizarra (objeto para pizarraSV: la pizarra del recuento en su
   caballete), o.arcoRojo (0…1: el arco pita en rojo: EXPULSADO) */
/* cómo se cuelga cada pancarta para que tape entero el rótulo SINERGIA S.A. de la pared (medido por el agente B) */
const PANCARTA_SV = { '¿QUÉ ES VOTAR?': { dx: -120, dy: -8, k: 1.85, comba: 3 }, 'EL VIERNES SE VOTA': { dx: -120, dy: -18, k: 1.38, comba: 3 }, 'SE VOTA': { dx: -120, dy: -14, k: 1.6, w: 196, comba: 3 } };
function vestibuloSV(t, o = {}) { const R = MNV.RELOJ, P = SVV.PIZARRA, M = SVV.MESA;
  vestibuloMN(t, { ...o, bocinaOff: o.bocinaOff ?? true, set: { ...(o.set || {}), arco: { ...((o.set || {}).arco || {}) } }, items: (put_, tt) => {
    if (o.pancarta && typeof pancartaSV === 'function') put_(VE.ZB - 3, () => pancartaSV(t, 0, 318, VE.ZB - 2, o.pancarta, o.pancartaO || PANCARTA_SV[o.pancarta] || { dx: -120, dy: -12, k: 1.5, comba: 3 }));
    if (o.mesa && typeof rotuloMesaSV === 'function') put_(VE.DESK.z0 - 2, () => rotuloMesaSV(M.x, 0, VE.DESK.z0 - 1, o.mesa === true ? 'JUNTA ELECTORAL' : o.mesa));
    if (o.urna && typeof urnaCartelSV === 'function') put_(R.z - 31, () => urnaCartelSV(t, R.x, R.z, o.urna === true ? {} : o.urna));
    if (o.pizarra && typeof pizarraSV === 'function') put_(P.z, () => pizarraSV(t, P.x, P.z, o.pizarra));
    if (o.arcoRojo && typeof arcoRojoSV === 'function') put_(VE.ARCO.z - 1, () => arcoRojoSV(t, o.arcoRojo));
    if (o.items) o.items(put_, tt); } }); }
/* MADAME DÚPLEX, con sus dos caras: enseña la de atrás (BANDEJA 2) mientras dice una línea escrita con `back` en el guion, y se da la vuelta
   sola (un giro de 0,3 s: se estrecha y se abre) cada vez que cambia. o.f (opciones extra de cara), o.flip, o.y, o.back (fuerza la cara: true/false) */
const DUP_SV = (() => { const L = DLG.filter(d => d.who === 'duplex').map(d => [d.t - .12, !!(d.face && d.face.back)]), C = []; let prev = false;
  for (const [t0, b] of L) { if (b !== prev) C.push([t0, b]); prev = b; } return { L, C }; })();
function duplexCaraSV(t) { let b = false, tc = -99; for (const [t0, v] of DUP_SV.L) if (t >= t0) b = v; for (const [t0] of DUP_SV.C) if (t >= t0) tc = t0;
  /* después de su última línea de espaldas vuelve a la cara de delante al cerrarse la caja */ const d = DLG.filter(q => q.who === 'duplex' && q.t - .12 <= t).pop(); if (d && b && d.end != null && t > d.end + .5) { b = false; tc = d.end + .5; }
  return { back: b, giro: clamp((t - tc) / .3) }; }
function duplexSV(put_, t, x, z, o = {}) { const K = duplexCaraSV(t), back = o.back ?? K.back, g = o.back != null ? 1 : K.giro, enGiro = g < 1, cara = enGiro && g < .5 ? !back : back, sx = enGiro ? Math.max(.08, Math.abs(Math.cos(g * PI))) : 1;
  const f = { blink: blinkAt(t, 5), ...(cara ? { back: true, angry: true } : {}), talk: hablaTP('duplex', t), ...(o.f || {}) };
  if (enGiro && typeof luchador === 'function') luchador(put_, 'duplex', f, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04, flip: o.flip }); else actor(put_, 'duplex', f, x, o.y ?? 0, z, { flip: o.flip }); }
