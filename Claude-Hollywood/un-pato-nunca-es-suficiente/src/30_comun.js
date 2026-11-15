/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · LO QUE COMPARTEN LAS ESCENAS (integración)
   CVV: los sitios acordados de la Plaza Mayor (PRODUCCION.md): varias escenas de autores distintos pasan en ella y tienen que casar.
   duplexCV: Madame Dúplex, que se gira sola según la cara que habla. Lo que escriben otros módulos (copiaCV, ramiroCV, disfrazCV, visionCV,
   plazaCV…) se llama con guarda.
   ===================================================================== */
/* la megafonía de Rejilla no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
/* la cocina de Brasa y Bruma se pintaba en un paso de carga de «Roscón Royale» que esta película se salta */
LOAD_MO.push(['Encendiendo el horno de Brasa y Bruma…', () => { if (typeof KIX !== 'undefined' && !KIX.floor && typeof cocinaPaint === 'function') cocinaPaint(); }]);
const CVV = {
  /* LA PLAZA MAYOR (PZ de mapas/src/10_plaza.js: la fuente en (0, 1000), r 230; el quiosco de la música en (−1500, 1250), r 260, tarima a 70; el
     Ayuntamiento al fondo (z 1800) con su balcón (quien sale a él: y 640, z 1720); la gente, de pie, entre z 400 y 900; farolas en (±1000, 600)).
     La banda de delante, de izquierda a derecha: la terraza · el corro (la Copia) · la parada del siete. Por la tarde, delante de la fuente: el tablado. */
  CENTRO: [420, 640],                                    // donde se planta la Copia al bajar del autobús y donde se queda toda la mañana (mira hacia la izquierda, a la plaza)
  ESPEJO: [200, 640],                                    // Ramiro, a 220 cm, a su izquierda: el espejo, el saludo, el buñuelo
  CORRO: 300,                                            // el radio del corro de vecinos alrededor de los dos
  TERRAZA: { mesa: [-560, 520], sillas: [[-700, 500], [-640, 590], [-480, 600], [-420, 500]] },   // el velador de A.L.M.A.: desde aquí se ve a la Copia, a la derecha
  PUESTO: [-1180, 880],                                  // el puesto de Madame Dúplex: «DISFRACES · COPIAS AL MOMENTO»
  TABLADO: { x0: -430, x1: 430, z0: 730, z1: 870, alto: 60 },   // el tablado del concurso: se monta por la tarde, delante de la fuente (detrás de ella no se ve: la tapan el pilón y los chorros). Quien sube: y 60, z 800
  BALCON: { x: 10, y: 640, z: 1720 },                    // el alcalde da el bando desde el balcón
  PARADA: { poste: [1180, 520], bus: [1430, 720] },      // la parada del siete, a la derecha: el poste y dónde para el autobús (ssBus con dir −1: viene de la derecha)
  /* EL PARQUE DEL ESTANQUE (drawParque, de vapor-y-bit: el agua, de z 780 a 1700, a y 6; bancos en z 700, en x = …, −1100, 700, 2500; no tiene `items`:
     los personajes se pintan después) */
  PARQUE: { banco: [700, 700], orilla: 780 },
  /* LA COCINA DE BRASA Y BRUMA (KI de vapor-y-bit/45_cocina.js: el fogón, x −420…380, z 700…880; el pase, x −300…500, z 420…560, de 95 de alto;
     la ventanita de Piloto: pilotoOC(t, 260, -40, 690)) */
  COCINA: { piloto: [260, -40, 690] },
  /* LA PLANTA 100 (CLB; FIN_SV: el ventanal en la pared derecha; la Copia ante él en (628, 800); la mesa en (380, 760)) */
  CIEN: { copia: [628, 800], mesa: [380, 760], blas: [300, 620] },
};
const CP_CV = { spy: true, shades: true };
/* MADAME DÚPLEX, con sus dos caras: enseña la de atrás (BANDEJA 2) mientras dice una línea escrita con `back` en el guion y se da la vuelta sola
   (0,3 s) al empezarla y medio segundo después de acabarla. Fuera de esas líneas está siempre de frente: no arrastra nada de una escena a otra.
   o.f (opciones extra de cara), o.flip, o.y, o.back (fuerza la cara, sin giro) */
let DUP_CV = null;   // los tramos [desde, hasta] en que enseña la cara de atrás (se calculan la primera vez, cuando dlgPrep ya ha puesto el final de cada línea)
function duplexCaraCV(t) { if (!DUP_CV || !DUP_CV.ok) { const B = []; let ok = true; for (const d of DLG) if (d.who === 'duplex' && d.face && d.face.back) { if (d.end == null) ok = false; const a = d.t - .12, b = (d.end ?? d.t + 3) + .5; if (B.length && a <= B[B.length - 1][1] + .3) B[B.length - 1][1] = b; else B.push([a, b]); } DUP_CV = { B, ok }; }
  let back = false, tc = -99; for (const [a, b] of DUP_CV.B) { if (t >= a && t < b) { back = true; tc = a; } else if (t >= b && b > tc) tc = b; }
  return { back, giro: clamp((t - tc) / .3) }; }
function duplexCV(put_, t, x, z, o = {}) { const K = duplexCaraCV(t), back = o.back ?? K.back, g = o.back != null ? 1 : K.giro, enGiro = g < 1, cara = enGiro && g < .5 ? !back : back, sx = enGiro ? Math.max(.08, Math.abs(Math.cos(g * PI))) : 1;
  const f = { blink: blinkAt(t, 5), ...(cara ? { back: true, angry: true } : {}), talk: hablaTP('duplex', t), ...(o.f || {}) };
  if (enGiro && typeof luchador === 'function') luchador(put_, 'duplex', f, x, o.y ?? 0, z, { sx, sy: 1 + (1 - sx) * .04, flip: o.flip }); else actor(put_, 'duplex', f, x, o.y ?? 0, z, { flip: o.flip }); }
/* ALBA (la becaria 48, con su lazo y sin corbata) y BLAS (con su nombre), como en las películas anteriores */
function albaCV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
function blasCV(put_, t, f, x, z, o = {}) { if (typeof blasTN === 'function') blasTN(put_, t, f, x, z, o); else vecTP(put_, t, 'blas', f || {}, x, z, o); }
/* DON PRÓSPERO, de alcalde: con su banda */
function alcaldeCV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'prospero', { sash: true, ...(f || {}) }, x, z, o); }
