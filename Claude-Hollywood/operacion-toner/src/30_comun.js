/* =====================================================================
   OPERACIÓN TÓNER · LO QUE COMPARTEN LAS ESCENAS (integración)
   TNV: las posiciones acordadas (PRODUCCION.md). copiaTN / blasTN / duplexTN / ramiroCajaTN: la Copia plastificada (con su sello), Blas (con
   su nombre), Madame Dúplex (que se gira sola) y Ramiro en su caja, siempre iguales en todas las escenas. Lo que escriben otros módulos
   (copiaDueloTN, florPlastTN…) se llama con guarda.
   ===================================================================== */
if (!MOODS.copia) MOODS.copia = { cps: 12, every: 1, pitch: .62, wave: 'square', vol: .03, dur: .066, plano: true };
/* la megafonía no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
const TNV = {
  /* la copistería de la planta 50 (CP5 de desde-rejilla: x ±760, z −200…1000; filas de copiadoras en x ±560, z 420 y 640; la puerta, a la derecha,
     en x ≈ 700, z ≈ 344; como la dejó «Solo para tus votos» (COP_SV): la mesa del encargado (−330, 548), la plastificadora (0, 800), el dispensador
     de agua (250, 760), el perchero (400, 660)) */
  PLA: [0, 800],                                         // la plastificadora (plastificadoraSV): la bandeja de entrada a la izquierda (x −153), la de salida a la derecha (x +153)
  ENCHUFE: { x: -200, y: 30, z: 992 },                   // el enchufe de la plastificadora, en la pared del fondo, a la izquierda de la máquina
  BLAS: [-196, 742],                                     // Blas, de pie junto a la bandeja de entrada (y tumbado en ella: x −153, z 800, a la altura de PLAST_SV.bandeja)
  OPERARIO: [-330, 690],                                 // el encargado de la visera, con su lista
  CAJA: [[640, 380], [520, 940], [-140, 955]],           // el camino de la caja de Ramiro: de la puerta al fondo, y pegada a la pared del fondo hasta el enchufe
  PUERTA: [700, 344],
  MIRAN: { duplex: [-470, 350], lina: [-360, 330], alba: [-275, 350], blas: [-195, 335] },   // los que miran el duelo, delante a la izquierda (fuera de la línea de la pelea)
  /* el duelo: el pasillo central, entre las filas de copiadoras */
  DUE: { R0: [-60, 440], C0: [160, 440],                // en guardia, a 220 cm: Ramiro a la izquierda, la Copia a la derecha (entra por la puerta)
    PALE: [-330, 610],                                   // el palé de folios contra el que vuela Ramiro (golpe2)
    DIS: [250, 760], CHARCO: [150, 600],                 // el dispensador y el charco que deja la garrafa
    CALOR: [150, 735],                                   // delante de la bandeja de salida de la plastificadora, junto a los rodillos calientes: aquí se le levanta la esquina a la Copia
    RF: [-40, 610], CF: [70, 610] },                     // el final: Ramiro, rodilla en tierra; la Copia, de pie a su lado («Ese no soy yo»). TNARC empieza con los dos aquí
  ARC: { becarios: [[330, 470], [440, 480]], caja: [385, 430], duplex: [-150, 470] },   // los dos de la caja de ARCHIVO, que entran por la puerta; Dúplex da un paso al frente
  /* el vestíbulo (VE: el arco en (0, 520), ancho 120; el reloj de fichar en MNV.RELOJ (−150, 860); los ascensores en x 260…440; SVV de «Solo para tus votos») */
  PLASTI: { x: -62, z: 852 },                            // la plastificadora de tarjetas, a la derecha del reloj de fichar
  UMBRAL: { prospero: [70, 380], ramiro: [-50, 390] },   // el lado de fuera del arco (hacia cámara): aquí espera Don Próspero y aquí acaba Ramiro
  DENTRO: { blas: [-60, 660], alba: [70, 690], lina: [180, 660], copia: [300, 770] },   // el lado de dentro: Blas delante de la cola; la Copia, camino del ascensor (SVV.ASCENSOR)
  /* la planta 30 (OF, MNV): la ventana abierta de «El mañana nunca muere» es el paño x −860…−660 de la pared del fondo (z 1000), junto a la máquina de café */
  VENTANA: { x0: -860, x1: -660, y0: 110, y1: 250, z: 1000 },
  PASO30: { lina: [-640, 880], alba: [-540, 900], caja: [-740, 860] },
  /* la planta 100 (CLB; FIN_SV de «Solo para tus votos»: el ventanal en la pared derecha (x 699, z 608…1000), la Copia ante él en (628, 800), la silla de Dirección en (520, 640)) */
  CIEN: { copia: [628, 800], silla: [520, 640], mesa: [380, 760], radiador: [690, 760] },
  /* A.L.M.A. (AL de agua-pasada: la nave x ±760, z 120…1200; el corcho en la pared del fondo, x −220…220; la mesa de Ramiro en (−20, 530); el cajón de inventos de la Tetera en (400, 600)) */
  ALMA: { ramiro: [-40, 1090], rosa: [-190, 1040], tetera: [400, 640], duplex: [220, 880], puerta: [-700, 330], alba: [-420, 520], lina: [-540, 480] },
};
const CP_TN = { spy: true, shades: true };
/* LA COPIA PLASTIFICADA, con su sello COMPULSADA, igual en todas las escenas (fuera del duelo): las opciones de copiaSV (o.f, o.flip, o.y,
   o.anda, o.fase, o.tumba, o.gotas, o.brillo, o.esquina 0…1: la esquina de arriba levantada, o.encima) */
function copiaTN(put_, t, x, z, o = {}) { return copiaSV(put_, t, x, z, { sello: 1, ...o }); }
/* BLAS, con su nombre en la pegatina: f.flor === false → sin la flor en la diadema (la lleva en la mano o se la han plastificado) */
function blasTN(put_, t, f, x, z, o = {}) { const { flor, ...ff } = f || {}; blasSV(put_, t, { nombre: true, ...(flor === false ? { sinFlor: true } : {}), ...ff }, x, z, o); }
/* RAMIRO DENTRO DE SU CAJA de cartón con dos agujeros (ramiroCaja, de «Desde Rejilla con amor») */
function ramiroCajaTN(put_, t, x, z, o = {}) { if (typeof ramiroCaja === 'function') ramiroCaja(put_, t, x, o.y ?? 0, z, { walk: o.walk, quack: o.quack ?? hablaTP('ramiro', t), flip: o.flip }); else vecTP(put_, t, 'ramiro', ramTP(t), x, z, o); }
/* MADAME DÚPLEX, con sus dos caras: enseña la de atrás (BANDEJA 2) mientras dice una línea escrita con `back` en el guion de ESTA película y se
   da la vuelta sola (0,3 s) cada vez que cambia. o.f (opciones extra de cara), o.flip, o.y, o.back (fuerza la cara) */
const DUP_TN = (() => { const L = DLG.filter(d => d.who === 'duplex').map(d => [d.t - .12, !!(d.face && d.face.back)]), C = []; let prev = false;
  for (const [t0, b] of L) { if (b !== prev) C.push([t0, b]); prev = b; } return { L, C }; })();
function duplexCaraTN(t) { let b = false, tc = -99; for (const [t0, v] of DUP_TN.L) if (t >= t0) b = v; for (const [t0] of DUP_TN.C) if (t >= t0) tc = t0;
  const d = DLG.filter(q => q.who === 'duplex' && q.t - .12 <= t).pop(); if (d && b && d.end != null && t > d.end + .5) { b = false; tc = d.end + .5; }
  return { back: b, giro: clamp((t - tc) / .3) }; }
function duplexTN(put_, t, x, z, o = {}) { const K = duplexCaraTN(t), back = o.back ?? K.back, g = o.back != null ? 1 : K.giro, enGiro = g < 1, cara = enGiro && g < .5 ? !back : back, sx = enGiro ? Math.max(.08, Math.abs(Math.cos(g * PI))) : 1;
  const f = { blink: blinkAt(t, 5), ...(cara ? { back: true, angry: true } : {}), talk: hablaTP('duplex', t), ...(o.f || {}) };
  if (enGiro && typeof luchador === 'function') luchador(put_, 'duplex', f, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04, flip: o.flip }); else actor(put_, 'duplex', f, x, o.y ?? 0, z, { flip: o.flip }); }
