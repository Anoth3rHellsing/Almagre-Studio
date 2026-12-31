/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
/* LOS SITIOS ACORDADOS de la nave (vista A de almNaveSK, cm). Alrededor de la mesa de té (D.mesa = [480, 1040]): es donde está cada uno cuando no hace otra cosa,
   y donde D2 deja a todos al acabar SKDOC y D3 los recoge al empezar SKVUE (y adonde vuelven en SKNUE). `dir` es hacia donde miran.
   En la vista B de la nave (la cámara al otro lado) las coordenadas cambian: mira la ficha de E1 (mesa (−480, 520), fila k (350, 300 + 220·k)…). */
const SKK = { nave: { mesa: [480, 1040], rec: [760, 1080, -1], ski: [300, 1010, 1], pliego: [390, 940, 1], brusca: [180, 960, 1] },
  /* quién es quién entre los Huecos (índices de huecoSK): 0 'reposo' es el que SKI se carga, mira por dentro (lleva el NIDO de pelusas) y pone de pie; 1 'guardia' es el
     primero que cae de puntal; 8 'pequeno' es el que la Recolectora lleva dentro (su nicho, el 8, solo tiene la silueta limpia) y sale con el ¡blup!; el nicho 9 es el de SKI. */
  hueco: { carga: 0, nido: 0, guardia: 1, dentro: 8 } };
/* LOS LOTES: la etiqueta LOTE i+1 pegada en la frente del Hueco i (0…7). Brusca se come la 1, la 2 y la 3 en SKDOC.lote1…3 (la arranca 0,42 s después de la marca:
   `comeEtiqueta`); las otras cinco desaparecen en el montaje de SKNUE (D3 decide cómo: vuelven a su balda sin ella). El pequeño (8) no lleva: sale con baba.
   lotesSK(t) → [9 booleanos] para o.lote de huecoSK: `lote: lotesSK(t)[i] ? i + 1 : 0`. */
function lotesSK(t) { const R = []; for (let i = 0; i < 9; i++) R.push(i < 3 ? t < SKDOC['lote' + (i + 1)] + .42 : i < 8 ? t < SKNUE.A : false); return R; }
/* LAS PELUSAS DEL NIDO (la familia que vive en el pecho del Hueco 0): en casa hasta la estampida (SKDOC.estampida) y otra vez desde que SKI lo devuelve a su balda en SKNUE
   (vuelven cuando SKI coloca al pequeño y le quita el polvo, SKNUE.pequeno + 2,6; D3 anima la vuelta). */
function nidoSK(t) { return t < SKDOC.estampida || t >= SKNUE.pequeno + 2.6; }
/* «HACE FRÍO»: el golpe de runas de la máscara. friosSK() → [{ t, k, n }] con cada «Hace frío» de Grímr (n = 2 en SKVIS.FRIO, el enorme; n = .6 en el que SKI le corta,
   frio5). runasFrioSK(t) → 0…2 para o.runas de skiSK: sube en 0,08 s y se apaga en 1,3 s (el enorme aguanta 1,6 s y se apaga en 1,6 s). skiEstadoSK(t) ya lo lleva. */
let FRIOS_CACHE_SK = null;
function friosSK() { if (FRIOS_CACHE_SK) return FRIOS_CACHE_SK; const R = [];
  for (const S of [SKINV, SKPAR, SKPAS, SKVIS, SKBUL, SKDOC, SKVUE, SKNUE, SKDEC, SKSAL]) for (const k in S) { if (/^frio\d$/.test(k)) R.push({ t: S[k], k, n: k === 'frio5' ? .6 : 1 }); else if (k === 'FRIO') R.push({ t: S[k], k, n: 2 }); }
  return FRIOS_CACHE_SK = R.sort((a, b) => a.t - b.t); }
function runasFrioSK(t) { let r = 0; for (const f of friosSK()) { const e = t - f.t; if (e < 0 || e > 3.4) continue; const sube = Math.min(1, e / .08), ten = f.n > 1 ? 1.6 : f.n < 1 ? .25 : .12, cae = f.n > 1 ? 1.6 : f.n < 1 ? .3 : 1.3;
    r = Math.max(r, f.n * sube * (e < ten ? 1 : Math.max(0, 1 - (e - ten) / cae))); } return r; }
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes: la máscara (sin casco), Ganga, los parches de los
   capítulos 1 a 4 (pecho, antebrazo, hombro izquierdo, mano e índice derechos, pie izquierdo; la bota izquierda con la suela DENEGADO) y, desde SKVUE.eter,
   el HOMBRO DERECHO (`hombroU` 0…1 es cuánto ha subido ya el éter por la tela: 0 en SKVUE.crac, 1 al cerrarse). Aquí no hay agua ni burbuja. */
function skiEstadoSK(t, extra) {
  const hom = t >= SKVUE.crac, q = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'].concat(hom ? ['hombroD'] : []), burbuja: 0, agua: false, relieve: 0 };
  if (hom) q.hombroU = Math.round(Math.max(0, Math.min(1, (t - SKVUE.eter) / 2.2)) * 16) / 16;
  const ru = runasFrioSK(t); if (ru > 0) q.runas = Math.round(ru * 16) / 16;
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
