/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKREG, SKENR…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LOS ÁNIMOS NUEVOS (provisionales: quien haga las voces los pasa a ../../src/05_voces.js y los afina; el cps tiene que seguir siendo el de CPS de dialogos.py).
   hojalata: el Coronel, marcial · biscuit: la Marquesa, medida · fieltro: Serrín, grave y blando · cuerda: un juguete al que le queda poca cuerda (la tropa, siempre). */
for (const [k, v] of Object.entries({
  hojalata: { cps: 19, every: 2, pitch: .8, wave: 'square', vol: .045, dur: .04 },
  biscuit: { cps: 16, every: 3, pitch: 1.5, wave: 'triangle', vol: .045, dur: .09 },
  fieltro: { cps: 13, every: 2, pitch: .55, wave: 'sine', vol: .06, dur: .12, glide: .92 },
  cuerda: { cps: 9, every: 2, pitch: .7, wave: 'triangle', vol: .05, dur: .14, glide: .8 },
})) if (!MOODS[k]) MOODS[k] = v;
/* QUEDARSE SIN CUERDA (los campos `frena` y `para` de las líneas de DLG; ver la cabecera de dialogos.py).
   cuerdaFrenoSK(d, i) → cuántas veces más lenta que su ánimo va la letra i de la línea d: 1 + (frena − 1) · (i / (n − 1))²  (1 si la línea no se frena).
   cuerdaAfinaSK(D, BL): se llama UNA VEZ, después de bocPrep(D) (que ha puesto tiempos de velocidad constante). En cada línea con `frena` rehace d.rev
     (el instante de cada letra), d.tw y d.end con la misma cuenta que tw() de dialogos.py (así las marcas k, kP y kE cuadran con lo que se ve), y mueve
     sus bleeps a su letra: más graves (f / freno), más largos (dur · freno) y con b.cuerda = 1 / freno (1: con cuerda … hacia 0: parándose), para el timbre.
     En las líneas con `para` le quita al último bleep la marca de fin de frase (b.fin) y le pone b.para = true: ahí se acaba la cuerda.
   Para pintarlo: una línea con d.para está CONGELADA desde d.t + d.tw hasta d.end (todo el texto escrito, a media palabra; nada se mueve). */
function cuerdaFrenoSK(d, i) { const n = d.txt.length; return d.frena && n > 1 ? 1 + (d.frena - 1) * Math.pow(i / (n - 1), 2) : 1; }
function cuerdaAfinaSK(D, BL) {
  for (const d of D) { if ((!d.frena && !d.para) || !d.rev) continue;
    const M = MOODS[d.mood || 'normal'] || MOODS.normal, s = d.txt, viejo = d.rev, mios = BL.filter(b => b.who === d.who && b.t >= d.t - 1e-6 && b.t <= d.t + d.tw + 1e-6);
    if (d.frena) { const rev = [], pa = M.pause || 1; let tt = 0;
      for (let i = 0; i < s.length; i++) { const ch = s[i], f = cuerdaFrenoSK(d, i); rev.push(tt); tt += f / M.cps; if (ch === ',') tt += .14 * f * pa; if ('.!?'.includes(ch) && s[i + 1] === ' ') tt += .3 * f * pa; }
      for (const b of mios) { let k = 0, mejor = 1e9; for (let i = 0; i < viejo.length; i++) { const e = Math.abs(viejo[i] - (b.t - d.t)); if (e < mejor) { mejor = e; k = i; } }
        const f = cuerdaFrenoSK(d, k); b.t = d.t + rev[k]; b.f /= f; b.dur *= f; b.cuerda = 1 / f; }
      d.rev = rev; d.tw = tt; d.end = d.t + tt + (d.hold ?? 1.6); }
    if (d.para && mios.length) { const u = mios[mios.length - 1]; delete u.fin; u.para = true; }
  }
}
/* EL MONTAPLATOS. viajesSK() → [{ n, t, dur, dir, pago }]: TODOS los viajes del capítulo, en orden. n: su número (1…28); t: cuando Serrín tira de la cuerda;
   dur: lo que tarda; dir: +1 sube, −1 baja; pago: el instante en que SKI paga su botón (el de ese viaje).
     · 1: SKCOR.tira (sube hasta SKCOR.llegan; lo paga en SKCOR.paga) · 2–5: SKENR.baja1, sube1, baja2, sube2
     · 6–22: la ráfaga de SKENR.rafaga: 17 viajes, cada uno más corto (de 0,60 a 0,15 s), baja, sube, baja… y acaba abajo
     · 23–28: SKENR.sube3, baja3, sube4, baja4, sube5 y baja5. */
let VIAJES_CACHE_SK = null;
function viajesSK() {
  if (VIAJES_CACHE_SK) return VIAJES_CACHE_SK; const R = [], E = SKENR, v = (t, dur, dir, pago) => R.push({ n: R.length + 1, t: +t.toFixed(3), dur: +dur.toFixed(3), dir, pago: +(pago ?? t).toFixed(3) });
  v(SKCOR.tira, SKCOR.llegan - SKCOR.tira, 1, SKCOR.paga);
  v(E.baja1, E.revista1 - E.baja1, -1); v(E.sube1, E.merienda1 - E.sube1, 1); v(E.baja2, E.revista2 - E.baja2, -1); v(E.sube2, E.merienda2 - E.sube2, 1);
  const N = 17, u = (E.gastados - E.rafaga - .4) / N; let t = E.rafaga; for (let i = 0; i < N; i++) { const w = (1.6 - 1.2 * i / (N - 1)) * u; v(t, w, i % 2 ? 1 : -1); t += w; }
  v(E.sube3, E.revistacabra - E.sube3, 1); v(E.baja3, E.recoge - E.baja3, -1); v(E.sube4, E.error1 - E.sube4, 1); v(E.baja4, E.error2 - E.baja4, -1); v(E.sube5, E.cojin - E.sube5, 1); v(E.baja5, E.END - E.baja5, -1);
  return (VIAJES_CACHE_SK = R);
}
/* LA BOLSA. botonesSK(t) → cuántos botones lleva SKI en la bolsa: 0 hasta SKREG.anticipo (20) · 19 al pagar el primer viaje · 39 con el anticipo de la
   Marquesa (SKCOR.anticipo) · uno menos en cada viaje del montaplatos (35 antes de la ráfaga, 18 después: los «veintidós en transporte» de Pliego; 12 al
   acabar el enredo) · 0 desde SKTES.echa (se los echa al Ratón) y en el rellano (SKREL.bolsa: ninguno).
   sacosSK(t) → cuántos sacos de botones hay ya a los pies de SKI y de Pliego en la paga: SKCOB.saco1 … saco4 (los impares los trae un ordenanza; los pares,
   una muñeca) y, desde SKCOB.montana, la puja: uno más cada 0,3 s hasta SKCOB.bonito (12) y uno cada 0,6 s hasta que caen (SKCOB.caen: 44).
   No llegan a contarse: no entran en botonesSK. */
function botonesSK(t) {
  if (t < SKREG.anticipo || t >= SKTES.echa) return 0;
  let n = 20 + (t >= SKCOR.anticipo ? 20 : 0); for (const v of viajesSK()) if (t >= v.pago) n--;
  return n;
}
function sacosSK(t) { const C = SKCOB; if (t < C.saco1) return 0; if (t < C.montana) return 1 + (t >= C.saco2) + (t >= C.saco3) + (t >= C.saco4);
  const n = 5 + Math.floor((Math.min(t, C.bonito) - C.montana) / .3); return t < C.bonito ? n : n + Math.floor((Math.min(t, C.caen) - C.bonito) / .6); }
/* EL ENREDO: qué lleva puesto SKI. atuendoSK(t) → 'gorro' (el gorro de papel de periódico del Regimiento), 'tapete' (el tapete de ganchillo de la Corte, de
   capa) o null. Abajo toca gorro y arriba, tapete; se cambia en la cesta, a mitad de cada viaje.
     · gorro desde SKREG.gorro; se lo quita y se lo guarda subiendo, en SKCOR.quita · tapete desde SKCOR.tapete
     · viajes 2 a 22: gorro al bajar, tapete al subir (acaba la ráfaga abajo, con gorro) · SKENR.cabra: le pone el gorro a Brusca (él, nada)
     · viaje 23 (sube3): tapete · viaje 24 (baja3): nada · SKENR.recoge: le quita el gorro a Brusca y se lo pone
     · viaje 25 (sube4): NO se cambia → SKENR.error1: en el Salón de Té con el gorro · viaje 26 (baja4): se pone el tapete → SKENR.error2: en la revista con el tapete
     · viaje 27 (sube5): sigue con el tapete (esta vez acierta) · viaje 28 (baja5): se quita todo; ya no lleva nada en el resto del capítulo.
   gorroBruscaSK(t) → true mientras el gorro lo lleva Brusca (de SKENR.cabra a SKENR.recoge). */
let ATUENDO_CACHE_SK = null;
function atuendoSK(t) {
  if (!ATUENDO_CACHE_SK) { const V = viajesSK(), E = SKENR, A = [[SKREG.gorro, 'gorro'], [SKCOR.quita, null], [SKCOR.tapete, 'tapete']], medio = n => V[n - 1].t + V[n - 1].dur / 2;
    for (let n = 2; n <= 22; n++) A.push([medio(n), V[n - 1].dir < 0 ? 'gorro' : 'tapete']);
    A.push([E.cabra, null], [medio(23), 'tapete'], [medio(24), null], [E.recoge, 'gorro'], [medio(26), 'tapete'], [medio(28), null]);
    ATUENDO_CACHE_SK = A.sort((a, b) => a[0] - b[0]); }
  let q = null; for (const [t0, a] of ATUENDO_CACHE_SK) { if (t < t0) break; q = a; }
  return q;
}
function gorroBruscaSK(t) { return t >= SKENR.cabra && t < SKENR.recoge; }
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes: la máscara (sin casco), Ganga, los parches de los
   capítulos 1 a 5 (pecho, antebrazo y hombro izquierdos, mano e índice derechos, pie izquierdo, hombro derecho) y, desde SKTES.crac, el ANTEBRAZO DERECHO
   (`antebrazoU` 0…1 es cuánto ha subido ya el éter por la manga: 0 en SKTES.crac, 1 a los 2,2 s de SKTES.eter). `gorro` y `tapete` salen de atuendoSK(t). */
function skiEstadoSK(t, extra) {
  const ant = t >= SKTES.crac, at = atuendoSK(t), q = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD'].concat(ant ? ['antebrazoD'] : []),
    gorro: at === 'gorro', tapete: at === 'tapete', burbuja: 0, agua: false, relieve: 0 };
  if (ant) q.antebrazoU = Math.round(Math.max(0, Math.min(1, (t - SKTES.eter) / 2.2)) * 16) / 16;
  return extra ? { ...q, ...extra } : q;
}
/* LA CUERDA, el reloj del capítulo. A todos los juguetes se les está acabando: hablan y se mueven cada vez más despacio, y la música con ellos.
   cuerdaSK(t) → 1…0: cuánta les queda de la que tenían al empezar (que ya era poca: desfilan a cámara lenta). Baja durante todo el capítulo, con un
     escalón cada vez que alguien se para (SKREG.undosP: el soldado; SKREG.sepaP: el Coronel; SKENR.desmayo: la muñeca), llega a 0 en SKREL.paran
     (se paran todos) y vuelve a 1 con la cuerda general (de SKREL.gira3 a SKREL.musica). Sirve de velocidad de los juguetes y de tempo y tono de la música.
   cuerdaGeneralSK(t) → 0…1: las tres vueltas de la Llave en la pared (un tercio por vuelta: SKREL.gira1, gira2, gira3). Con 1 la casa tiene cuerda de
     verdad por primera vez en años: lo de después (el vals, el rellano que gira) va más vivo que nada de lo anterior. */
let CUERDA_CACHE_SK = null;
function cuerdaSK(t) {
  if (!CUERDA_CACHE_SK) { const R = SKREG, E = SKENR, L = SKREL;
    CUERDA_CACHE_SK = [[R.A, 1], [R.undosP, .93], [R.undosP + .3, .89], [R.sepaP, .8], [R.sepaP + .3, .77], [SKCOR.A, .72], [E.A, .58], [E.desmayo, .47], [E.desmayo + .3, .43],
      [SKROD.A, .36], [SKTES.A, .3], [L.A, .16], [L.cargan, .08], [L.paran, 0], [L.gira3, 0], [L.musica, 1]]; }
  const C = CUERDA_CACHE_SK; if (t <= C[0][0]) return 1; if (t >= C[C.length - 1][0]) return 1;
  let i = 0; while (t >= C[i + 1][0]) i++; const [a, va] = C[i], [b, vb] = C[i + 1];
  return va + (vb - va) * (t - a) / (b - a);
}
function cuerdaGeneralSK(t) { const L = SKREL, T = [L.gira1, L.gira2, L.gira3, L.musica]; if (t < T[0]) return 0; if (t >= T[3]) return 1;
  let i = 0; while (t >= T[i + 1]) i++; const u = (t - T[i]) / (T[i + 1] - T[i]); return (i + u * u * (3 - 2 * u)) / 3; }
