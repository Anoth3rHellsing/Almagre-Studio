/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · LO QUE COMPARTEN LAS ESCENAS (integración)
   NCV: los sitios acordados (PRODUCCION.md). duplexNC: Madame Dúplex, que se gira sola según la cara que habla (lee el guion de ESTA película).
   Lo que escriben otros módulos (plazaNC, terrazaNC, registroNC…) se llama con guarda.
   ===================================================================== */
/* la megafonía de Rejilla no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
/* Brasa y Bruma por fuera (la terraza): su pintura iba en un paso de carga de «El mañana nunca muere» que esta película se salta */
LOAD_MO.push(['Encendiendo los farolillos de Brasa y Bruma…', () => { if (typeof BRX !== 'undefined' && !BRX.deck && typeof brumaPaint === 'function') brumaPaint(); }]);
const NCV = {
  /* LA PLAZA MAYOR (PZ: la fuente en (0, 1000), r 230; la gente, de pie, entre z 400 y 900; farolas en (±1000, 600); el banco de (560, 760) tapa
     a quien se ponga detrás). Los sitios de «Un pato nunca es suficiente» siguen valiendo (CVV: TERRAZA, PARADA…) */
  BUZON: [-250, 700],                                    // el buzón de San Valentín, delante de la fuente, a la izquierda
  NOTARIO: [-130, 705],                                  // Severino, junto al buzón, con su sello
  COLA: [[-400, 690], [-520, 700], [-640, 690], [-760, 705]],   // los que esperan para echar su carta
  ALTAVOCES: [[-1000, 300, 596], [1000, 300, 596]],      // en lo alto de las dos farolas de delante: Radio Medialuna
  /* A.L.M.A. (AL: la nave x ±760, z 120…1200; la mesa plegable T1 en (−20, 530), tablero a 50; su silla en (−40, 608), asiento a 30;
     el cajón de la Tetera en (400, 600), a 82; la puerta de la calle, en la pared izquierda) */
  ALMA: { mesa: [-20, 530], alto: 50, ramiro: [-40, 600], asiento: 30, tetera: [400, 600], lina: [150, 560], alba: [260, 590], rosa: [-230, 520], duplex: [-330, 640], copia: [110, 640] },
  /* EL ESTANQUE (parqueCV: el agua, de z 780 a 1700; lejos del banco, en x ≈ 1400…1800) */
  ESTANQUE: { ramiro: [1560, 742], copia: [1690, 742], duplex: [1290, 730], lina: [1400, 715], alba: [1180, 715], patos: [[1500, 850], [1580, 880], [1650, 845]] },
  /* LA TERRAZA DE BRASA Y BRUMA (BRU.TER: la tarima, x 420…1900, z 1080…1420, a 30 de alto; barandilla al mar en z 1420; quien está encima
     va con y 30 (de pie) y zs: BRU.TER.z0 − 1; sentado, y 76) */
  TERRAZA: { fondo: [1620, 1335],                        // LA MESA DEL FONDO, junto a la barandilla: Ramiro a la izquierda, Rosa a la derecha
    ramiro: [1560, 1335], rosa: [1682, 1335], copia: [1620, 1330],   // la Copia: debajo de la mesa hasta `mantel`; después, de pie en (1500, 1330)
    copiaFuera: [1490, 1330], altavoz: [1880, 1100],
    parejas: { lina: [920, 1300], fermin: [1040, 1300], teo: [560, 1200], valeria: [680, 1200], prospero: [1280, 1190], clemencia: [1400, 1190] },   // las otras mesas
    miran: { duplex: [1250, 1120], alba: [1130, 1110] } },   // de pie, junto a la entrada de la terraza
  /* LA PLANTA 100 (CLB; el ventanal en la pared derecha; la Copia ante él en (628, 800); la mesa en (380, 760)) */
  CIEN: { copia: [628, 800], mesa: [380, 760], blas: [300, 620] },
};
const CP_NC = { spy: true, shades: true };
/* MADAME DÚPLEX, con sus dos caras: enseña la de atrás (BANDEJA 2) mientras dice una línea escrita con `back` en el guion y se da la vuelta sola
   (0,3 s) al empezarla y medio segundo después de acabarla. Fuera de esas líneas está siempre de frente. o.f, o.flip, o.y, o.back (fuerza la cara) */
let DUP_NC = null;
function duplexCaraNC(t) { if (!DUP_NC || !DUP_NC.ok) { const B = []; let ok = true; for (const d of DLG) if (d.who === 'duplex' && d.face && d.face.back) { if (d.end == null) ok = false; const a = d.t - .12, b = (d.end ?? d.t + 3) + .5; if (B.length && a <= B[B.length - 1][1] + .3) B[B.length - 1][1] = b; else B.push([a, b]); } DUP_NC = { B, ok }; }
  let back = false, tc = -99; for (const [a, b] of DUP_NC.B) { if (t >= a && t < b) { back = true; tc = a; } else if (t >= b && b > tc) tc = b; }
  return { back, giro: clamp((t - tc) / .3) }; }
function duplexNC(put_, t, x, z, o = {}) { const K = duplexCaraNC(t), back = o.back ?? K.back, g = o.back != null ? 1 : K.giro, enGiro = g < 1, cara = enGiro && g < .5 ? !back : back, sx = enGiro ? Math.max(.08, Math.abs(Math.cos(g * PI))) : 1;
  const f = { blink: blinkAt(t, 5), ...(cara ? { back: true, angry: true } : {}), talk: hablaTP('duplex', t), ...(o.f || {}) };
  if (enGiro && typeof luchador === 'function') luchador(put_, 'duplex', f, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04, flip: o.flip, zs: o.zs }); else actor(put_, 'duplex', f, x, o.y ?? 0, z, { flip: o.flip, zs: o.zs }); }
/* ALBA (con su lazo y sin corbata), BLAS (con su nombre) y DON PRÓSPERO (con la banda de alcalde) */
function albaNC(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
function blasNC(put_, t, f, x, z, o = {}) { if (typeof blasTN === 'function') blasTN(put_, t, f, x, z, o); else vecTP(put_, t, 'blas', f || {}, x, z, o); }
function alcaldeNC(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'prospero', { sash: true, ...(f || {}) }, x, z, o); }
