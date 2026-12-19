/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» (el cruce con Ramiro Lagos) · LO QUE COMPARTEN LOS MÓDULOS DEL ESPECIAL
   LOAD_SK: las cargas de este especial (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
       OJO: es EL MISMO POS que usan los personajes prestados de Almagre (build.py les quita el suyo): ramiroCR, copiaCR, tequilaCR, vecinoCR…
       anotan POS.ramiro, POS.copia, POS.tequila, POS.paz… ellos solos (posMark), igual que skiSK anota POS.ski.
   T_TP: el segundo de película del cuadro que se está pintando. También es EL MISMO que leen los prestados (hablaTP abre el pico de quien
       tiene una línea de DLG escribiéndose en T_TP; vasoBarMQ, cosas de «Panorama»…). Lo pone FILM.draw (99_pelicula.js).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Este archivo y 07_dialogos.js se concatenan ANTES que lo prestado (el ámbito ALMAGRE de build.py), que los lee al cargar.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LA CONTINUIDAD DE SKI en el especial: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas
   pintan a SKI con skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes. Cae entre los capítulos
   5 y 6: la máscara (sin casco), Ganga y los parches hasta el hombro derecho, que NO cambian en todo el especial (lo que pasa aquí no se anota).
   Lo que sí cambia:
   · mojado (0…1, en pasos de 1/16): 1 desde el primer chof del estanque (SKEST.chof1) hasta que pisa la orilla (SKEST.orilla); se seca en ~40 s.
       Un poco (.5) bajo la lluvia de Rejilla (SKNOV.rejilla), que se seca en la planta cien. Otra vez 1 al caer en la fuente (SKTRE.chof): en
       el banco sigue chorreando (≈.8) y llega al tejado húmedo (≈.3: la marquesina lo tapa). Y 1 desde el placaje (SKRET.placaje), que lo
       saca a la lluvia, hasta el final.
   · nenufar (true | false): lo lleva en la cabeza desde que sale a la superficie (SKEST.sale) hasta que se le cae (SKEST.nenufar).
   skiSK todavía no dibuja ni `mojado` ni `nenufar` (las ignora): es trabajo del agente del rig. Las marcas se leen dentro de la función
   (07_dialogos.js se carga después de este archivo). */
const SKI_PARCHES_CR = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD'];
function skiMojadoSK(t) {
  const seca = (t0, v0, tau) => v0 * Math.exp(-Math.max(0, t - t0) / tau); let m = 0;
  if (t >= SKEST.chof1) m = t < SKEST.orilla ? 1 : seca(SKEST.orilla, 1, 16);
  if (t >= SKNOV.rejilla) m = Math.max(m, t < SKNOV.cien ? .5 : seca(SKNOV.cien, .5, 14));
  if (t >= SKTRE.chof) m = Math.max(m, t < SKTRE.banco ? 1 : seca(SKTRE.banco, 1, 150));
  if (t >= SKRET.placaje) m = 1;
  return Math.round(Math.max(0, Math.min(1, m)) * 16) / 16;
}
function skiEstadoSK(t, extra) {
  const q = { casco: false, espada: 'ganga', parches: SKI_PARCHES_CR, hombroU: 1, burbuja: 0, agua: false, relieve: 0, mojado: skiMojadoSK(t), nenufar: t >= SKEST.sale && t < SKEST.nenufar };
  return extra ? { ...q, ...extra } : q;
}
