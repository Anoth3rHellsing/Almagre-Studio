/* =====================================================================
   SKI · CAPÍTULO 4 · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LA BURBUJA DE SKI, el reloj del capítulo: su tamaño en cada instante de la película (0: sin burbuja; 1: recién puesta; .1: una pompa pegada a la nariz;
   1.15: la de larga duración que paga la Recolectora). La usan todas las escenas (skiSK con o.burbuja) para que encoja igual en todas partes.
   Las marcas se leen dentro de la función (07_dialogos.js ya está cargado cuando se llama). */
function burbujaSK(t) {
  if (t < SKMAR.pop) return 0;
  if (t >= SKPER.burbuja) return Math.min(1.15, .1 + 1.05 * Math.min(1, (t - SKPER.burbuja) / .5));
  if (t >= SKSEL.pompa) return .1;
  const pasos = [[SKMAR.pop, 1], [SKMAR.encoge, .94], [SKBAJ.A, .9], [SKBAS.A, .82], [SKBAS.calla, .74], [SKBAS.calla + 2.4, .68], [SKREC.A, .64], [SKVEN.A, .52], [SKVEN.balda, .44], [SKDUE.A, .36], [SKDUE.vacia, .28], [SKSEL.A, .24], [SKSEL.sinaire, .18], [SKSEL.pompa, .1]];
  let i = 0; while (i < pasos.length - 2 && t >= pasos[i + 1][0]) i++;
  const [t0, v0] = pasos[i], [t1, v1] = pasos[i + 1], u = Math.max(0, Math.min(1, (t - t0) / Math.max(.01, t1 - t0)));
  return v0 + (v1 - v0) * u;
}
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes:
   la máscara (sin casco), Ganga, los parches de los capítulos 1 a 3 (pecho, antebrazo, hombro, mano e índice derechos) y, desde SKSEL.eter, el PIE IZQUIERDO
   (con DENEGADO en relieve hasta que Grímr lo alisa en SKSEL.alisa); la burbuja (burbujaSK) y su POP; la ropa flotando mientras está bajo el agua (desde el ¡chof!
   hasta que cae al almacén en SKSAL.cae; allí ya no hay burbuja); y la etiqueta del LOTE 31 colgada de la capucha desde que don Lenguado se la cuelga hasta que se la descuelga. */
function skiEstadoSK(t, extra) {
  const pie = t >= SKSEL.eter, q = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD'].concat(pie ? ['pieI'] : []),
    burbuja: t < SKSAL.cae ? burbujaSK(t) : 0, agua: t >= SKMAR.chof && t < SKSAL.cae };
  if (pie) q.relieve = Math.round(Math.max(0, Math.min(1, 1 - (t - SKSEL.alisa) / 1.6)) * 8) / 8;
  if (t < SKMAR.END) q.pop = SKMAR.pop;
  if (t >= SKBAS.etiqueta + .65 && t < SKPER.sella + .6) q.etiqueta = 1;
  return extra ? { ...q, ...extra } : q;
}
