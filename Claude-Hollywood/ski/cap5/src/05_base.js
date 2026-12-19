/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes: la máscara (sin casco), Ganga, los parches de los
   capítulos 1 a 4 (pecho, antebrazo, hombro izquierdo, mano e índice derechos, pie izquierdo; la bota izquierda con la suela DENEGADO) y, desde SKVUE.eter,
   el HOMBRO DERECHO (`hombroU` 0…1 es cuánto ha subido ya el éter por la tela: 0 en SKVUE.crac, 1 al cerrarse). Aquí no hay agua ni burbuja. */
function skiEstadoSK(t, extra) {
  const hom = t >= SKVUE.crac, q = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'].concat(hom ? ['hombroD'] : []), burbuja: 0, agua: false, relieve: 0 };
  if (hom) q.hombroU = Math.round(Math.max(0, Math.min(1, (t - SKVUE.eter) / 2.2)) * 16) / 16;
  return extra ? { ...q, ...extra } : q;
}
/* EL DOMINÓ, el reloj del capítulo. SKI tira una estantería en SKINV.clac y caen en fila por un pasillo que es redondo: el ruido se aleja por DETRÁS
   (por donde se fue) hasta SKPAS.escucha, y desde ahí vuelve por DELANTE hasta que llega a la nave en SKVUE.llegan y la última ficha cae en SKVUE.clac2.
   dominoSK(t) → { activo, L, lado }: L es lo lejos que está la ola (0: encima; 1: en la otra punta del anillo); lado −1 = suena por donde se fue, +1 = por donde vuelve.
   clacsSK() → [{ t, L, lado }]: el instante de CADA clac, para el sonido (el clac es el metrónomo de la música) y para lo que se vea caer.
     · de SKINV.clac a SKVUE.llegan: uno cada 0,40 s (cerca) … 0,64 s (lejos);
     · de SKVUE.llegan a SKVUE.clac1: las fichas que se ven llegar, cada vez más juntas, y la que le cae encima a SKI justo en clac1;
     · SKVUE.nobasta + 0,9: otra sobre el montón; SKVUE.clac2: la última. Después, silencio… y uno solo, muy lejos, en SKFIN.clac.
   Las marcas se leen dentro de las funciones (07_dialogos.js se carga después de este archivo). */
function dominoSK(t) {
  const a = SKINV.clac, m = SKPAS.escucha, b = SKVUE.clac1, c = SKVUE.clac2;
  if (t < a) return { activo: false, L: 0, lado: -1 };
  if (t >= c) return { activo: false, L: t >= SKFIN.clac && t < SKFIN.clac + .6 ? 1 : 0, lado: 1 };
  if (t >= b) return { activo: true, L: 0, lado: 1 };
  if (t < m) { const u = (t - a) / (m - a); return { activo: true, L: 1 - Math.pow(1 - u, 2.6), lado: -1 }; }
  const u = (t - m) / (b - m); return { activo: true, L: Math.pow(1 - u, 1.7), lado: 1 };
}
let CLACS_CACHE_SK = null;
function clacsSK() {
  if (CLACS_CACHE_SK) return CLACS_CACHE_SK; const R = [];
  let t = SKINV.clac; while (t < SKVUE.llegan - .3) { const d = dominoSK(t); R.push({ t: +t.toFixed(3), L: d.L, lado: d.lado }); t += .40 + .24 * d.L; }
  const n = 9, t0 = SKVUE.llegan + .5, t1 = SKVUE.clac1; for (let i = 0; i <= n; i++) { const u = i / n; R.push({ t: +(t0 + (t1 - t0) * (1 - Math.pow(1 - u, 1.5))).toFixed(3), L: .12 * (1 - u), lado: 1 }); }
  R.push({ t: SKVUE.nobasta + .9, L: 0, lado: 1 }, { t: SKVUE.clac2, L: 0, lado: 1 }, { t: SKFIN.clac, L: 1, lado: 1, solo: true });
  return (CLACS_CACHE_SK = R);
}
