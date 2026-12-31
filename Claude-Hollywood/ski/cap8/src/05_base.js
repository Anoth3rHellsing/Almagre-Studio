/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» (final de la primera temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKHUE, SKCOT, SKVER…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKCOT !== 'undefined'.
   EL NOMBRE DE ANTES DE SKI NO ESTÁ AQUÍ NI EN NINGÚN OTRO SITIO: en pantalla siempre lo tapa un pulgar, el polvo o el borde del plano.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LAS BOLSAS DE PAGA. bolsasSK(t) → 2 (las tres pagas de Brann y la paga del centinela) hasta SKABO.vuelca, cuando las vuelca en el mostrador; después, 0. */
function bolsasSK(t) { return t < SKABO.vuelca ? 2 : 0; }
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes: la máscara (sin casco), Ganga templada, los parches de
   los capítulos 1 a 7 (pecho, antebrazo y hombro izquierdos, mano e índice derechos, pie izquierdo, hombro y antebrazo derechos y la pierna derecha entera:
   `piernaU` 1, ya no humea) y, desde SKVER.oreja (el chasquido), la OREJA IZQUIERDA (`orejaI`; `orejaU` 0…1 es cuánto se ha cerrado ya el éter: 1 a los 1,6 s).
   `bolsas`: bolsasSK(t). La espada va como 'ganga'; la lleva envainada hasta SKSAL.desenvaina (eso lo pone cada escena). */
function skiEstadoSK(t, extra) {
  const ore = t >= SKVER.oreja, q = { casco: false, espada: 'ganga', templada: true,
    parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD'].concat(ore ? ['orejaI'] : []),
    piernaU: 1, humea: 0, bolsas: bolsasSK(t), burbuja: 0, agua: false, relieve: 0 };
  if (ore) q.orejaU = Math.round(Math.max(0, Math.min(1, (t - SKVER.oreja) / 1.6)) * 16) / 16;
  return extra ? { ...q, ...extra } : q;
}
/* LA FACTURA. facturaSK() → las DIEZ líneas, en el orden en que están escritas y en que Pliego las lee (es la temporada entera, contada por piezas):
     { n (1…10), pieza, texto (como va escrito en la factura), etiqueta (la del frasco, por delante), mundo, cap (el capítulo en que la perdió: para los
       cuatro compases del tema de ese mundo), motivo (la columna que abre Pliego: 'Un cañón', 'Un cactus' o 'Por otro'), por (por quién, cuando es por otro),
       t (el instante en que Pliego la lee: SE ILUMINA la línea), t2 (el instante en que SKI la da por buena: se enciende su frasco) }
   Las dos primeras van en la misma frase de Pliego (SKCOT.costado y, dentro de ella, SKCOT.piernaizq) y SKI las da por buenas a la vez («Presentes.»).
   Pliego sale tres veces en la columna. La oreja no está en la factura: se paga después, por adelantado (es el frasco número once).
   frascosSK(t) → cuántos frascos hay encendidos: 0…10 durante el cotejo (uno más en cada t2) y 11 desde SKVER.etiqueta (el de la oreja, ya etiquetado). */
let FACTURA_CACHE_SK = null;
function facturaSK() {
  if (!FACTURA_CACHE_SK) { const C = SKCOT, H = 'Hvítmark';
    FACTURA_CACHE_SK = [
      ['Costado derecho', 'Costado derecho', 'Costado dcho.', H, 1, 'Un cañón', null, C.costado, C.presentes],
      ['Pierna izquierda', 'Pierna izquierda, parcial', 'Pierna izq. (parcial)', H, 1, 'Un cañón', null, C.piernaizq, C.presentes],
      ['Antebrazo izquierdo', 'Antebrazo izquierdo', 'Antebrazo izq.', H, 1, 'Por otro', 'Pim', C.antebrazoizq, C.porpim],
      ['Hombro izquierdo', 'Hombro izquierdo', 'Hombro izq.', 'Las setas', 2, 'Por otro', 'Pliego', C.hombroizq, C.porti],
      ['Índice derecho', 'Índice derecho', 'Índice dcho.', 'Las dunas', 3, 'Un cactus', null, C.indice, C.cactus],
      ['Mano derecha', 'Mano derecha, entera', 'Mano dcha.', 'Las dunas', 3, 'Por otro', 'una caravana', C.mano, C.caravana],
      ['Pie izquierdo', 'Pie izquierdo. Con sello', 'Pie izq.', 'Bajamar', 4, 'Por otro', 'Pliego', C.pie, C.margenes],
      ['Hombro derecho', 'Hombro derecho', 'Hombro dcho.', 'Este almacén', 5, 'Por otro', 'nueve señores', C.hombrodcho, C.senores],
      ['Antebrazo derecho', 'Antebrazo derecho', 'Antebrazo dcho.', 'La Casa', 6, 'Por otro', 'Pliego', C.antebrazodcho, C.otravez],
      ['Pierna derecha', 'Pierna derecha, entera', 'Pierna dcha.', 'La Fragua', 7, 'Por otro', 'Brann', C.piernadcha, C.porbrann],
    ].map(([pieza, texto, etiqueta, mundo, cap, motivo, por, t, t2], i) => ({ n: i + 1, pieza, texto, etiqueta, mundo, cap, motivo, por, t, t2 })); }
  return FACTURA_CACHE_SK;
}
function frascosSK(t) { if (t >= SKVER.etiqueta) return 11; let n = 0; for (const l of facturaSK()) if (t >= l.t2) n++; return n; }
/* LA GRIETA del bocadillo de piedra de Grímr. grietaGrimrSK(t) → 0…1…2 (grietaSK ya es la de la nieve del capítulo 1, en ../../src/20_decorados.js):
     0 hasta SKHUE.crac (el instante en que acaba de escribirse «...Por favor.») · 1 después (sale en 0,3 s) · y de 1 a 2 al abrirse la respuesta
     «Para que no se pierdan.» (SKPRE.pierdan; crece en 1,2 s). No se cierra nunca: sigue en 2 hasta el final. */
function grietaGrimrSK(t) { const a = SKHUE.crac, b = SKPRE.pierdan; return t < a ? 0 : t < b ? Math.min(1, (t - a) / .3) : 1 + Math.min(1, (t - b) / 1.2); }
/* LA OREJA EN LA MEZCLA. sordoSK(t) → 0…1: cuánto se ensordece el lado IZQUIERDO de la mezcla (todo menos Grímr, que desde ahí suena más cerca por ese
   lado: SKVER.cerca). 0 hasta SKVER.oreja · sube a 1 en 0,5 s (para que no chasquee) · 1 hasta el final, tarjeta y espejo incluidos. */
function sordoSK(t) { return Math.max(0, Math.min(1, (t - SKVER.oreja) / .5)); }
