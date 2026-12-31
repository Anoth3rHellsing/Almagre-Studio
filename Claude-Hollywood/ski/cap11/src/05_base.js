/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» (tercero de la segunda temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKANT, SKRDJ, SKBRR…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKRDJ !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* las voces nuevas (cps: igual que CPS de dialogos.py) */
for (const [k, v] of Object.entries({
  dama: { cps: 13, every: 2, pitch: .8, wave: 'triangle', vol: .05, dur: .1, glide: .97 },                // la Condesa: grave, despacio, sin una nota de más
  noble: { cps: 19, every: 2, pitch: 1.12, wave: 'sawtooth', vol: .03, dur: .055, glide: 1.03 },          // los nobles: nasal (la floritura del final la pone la música)
  seda: { cps: 20, every: 2, pitch: 1.62, wave: 'sine', vol: .045, dur: .06, glide: 1.02 },               // Gasa: casi un soplo
  lacayo: { cps: 17, every: 2, pitch: 1.28, wave: 'triangle', vol: .045, dur: .07, glide: 1.0 },          // Dobladillo: plateada y ceremoniosa
  coro: { cps: 12, every: 1, pitch: .9, wave: 'triangle', vol: .07, dur: .2, glide: .95 },                // el salón entero
  cuenta: { cps: 18, every: 3, pitch: .5, wave: 'triangle', vol: .022, dur: .09, glide: .96 } })) if (!MOODS[k]) MOODS[k] = v;
const b11Cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), b11Su = u => { u = b11Cl(u); return u * u * (3 - 2 * u); }, b11Tr = (t, a, b) => b11Su((t - a) / (b - a));
function b11Keys(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * b11Su((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }

/* LA CONTINUIDAD DE SKI: las opciones de SKI que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   ski11SK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, … }): la máscara (sin casco), Ganga templada, los trece parches de los capítulos 1 a 10 y, desde
   SKBRR.quema, EL RESTO DE LA PIERNA IZQUIERDA (`piernaI`; `piernaIU` 0…1: piernaSK(t), un trozo más en cada vuelta del vals).
   `capaRota`: la capa viene rota por detrás del capítulo 10. `bocados` 0…2: los mordiscos que le han dado en este (bocadosSK(t)).
   `gotea` 0…1: cuánto le chorrea el éter por la manga DERECHA (nervioSK(t)). `polvo` 0…1: el brazo empolvado de blanco (solo en SKGRN). */
const PARCHES_T10_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta', 'espalda'];
function skiEstadoSK(t, extra) {
  const pi = t >= SKBRR.quema, q = { casco: false, espada: 'ganga', templada: true, parches: PARCHES_T10_SK.concat(pi ? ['piernaI'] : []),
    piernaU: 1, orejaU: 1, gargantaU: 1, espaldaU: 1, humea: 0, bolsas: 0, burbuja: 0, agua: false, relieve: 0, zapatilla: false, libro: false, pizarra: false, farol: null, escarcha: 0,
    capaRota: 1, bocados: bocadosSK(t), gotea: Math.round(nervioSK(t) * 8) / 8, polvo: t >= SKGRN.polvos + 1.4 && t < SKGRN.estornudo + .5 ? 1 : 0 };
  if (pi) q.piernaIU = Math.round(piernaSK(t) * 16) / 16;
  return extra ? { ...q, ...extra } : q; }
/* EL NERVIO (0 seco … 1 a chorro): lo que se le nota. Es el chiste del capítulo y también su verdad: se seca DE GOLPE cuando lo dice en voz alta (SKQEM.sequeman) y no vuelve.
   Lo ve en la manga en SKQEM.seca, pero ya no gotea desde que termina de decirlo: quien se fije, lo ve antes que él. */
function nervioSK(t) { const N = SKANT, D = SKGRD, G = SKGRN, V = SKVLS, B = SKBLC, R = SKRDJ, Q = SKQEM; if (t < N.firma || t >= Q.sequemanE) return 0;
  return b11Keys([[N.firma, 0], [N.ploc, .3], [N.END, .15], [D.A, .2], [D.nollevo, .25], [D.perchero, .5], [D.noestoy, .6], [D.estira, .9], [D.dentro, .5], [D.END, .35],
    [G.A, .3], [G.anuncia, .5], [G.polvos, .4], [G.estornudo + 1, .5], [G.biombo, .55], [G.planta, .5], [G.escalera, .7], [G.escalera + 3, 1], [G.moda, .7], [G.nohevisto, .75], [G.sobras, .5], [G.capa, .6], [G.calla, .8], [G.END, .4],
    [V.A, .5], [V.nose, .6], [V.vals + 4, .7], [V.perfecto + 2, .35], [V.bailan + 3, .12], [V.retratos, .15], [V.clavo, .3], [V.END, .35],
    [B.A, .3], [B.madre, .35], [B.entiende, .5], [B.contrato, .6], [B.entretenidas, .7], [B.chorro, .85], [B.chorro + 1.2, 1], [B.charco, 1], [B.catorce, .7], [B.END, .6],
    [R.A, .6], [R.panuelos, .7], [R.nolodice, .8], [R.primera, .95], [Q.sequeman, .95], [Q.sequemanE, .6]], t); }
/* LOS PLOC: [segundo, fuerza 0…1]. Cada gota que se oye caer. Los lee la música (a contratiempo del vals) y las escenas los clavan. */
let PLOC_CACHE_SK = null;
function plocsSK() { if (PLOC_CACHE_SK) return PLOC_CACHE_SK; const L = [[SKANT.ploc + .5, 1]]; let t = SKGRD.A + .8;
  while (t < SKQEM.A) { const n = nervioSK(t); const v = valsSK(t); if (t > SKBLC.entretenidas - 6 && t < SKBLC.entretenidasE) { t = SKBLC.entretenidasE; continue; }   /* antes de mentir, silencio: el PLOC cae justo después */
    if (n > .1) L.push([t, .35 + .65 * n]); let d = 3.6 - 3.2 * n; if (v) { d = Math.max(1, Math.round(d / v.compas)) * v.compas; const u = (t - v.t0) / v.compas, q = Math.floor(u) + .5; if (L.length && Math.abs(u - q) > .02) { t = v.t0 + (q + (q > u ? 0 : 1)) * v.compas; continue; } } t += Math.max(.42, d); }
  L.push([SKBLC.chorro + .1, 1]); return PLOC_CACHE_SK = L.filter(q => q[0] < SKQEM.A).sort((a, b) => a[0] - b[0]); }
/* los mordiscos de la capa: 1 desde la palmada del Barón; 2 desde el baile (alguien más ha charlado) */
function bocadosSK(t) { return t < SKGRN.palmada + .6 ? 0 : t < SKVLS.retratos ? 1 : 2; }
/* PLIEGO lleva el jarrón encima desde SKGRN.jarron hasta el final de SKNTB */
function jarronSK(t) { return t >= SKGRN.jarron + 1.1 && t < SKNTB.END; }

/* EL VALS, UNA SOLA REJILLA para quien baila y para quien toca. valsSK(t) → null si no suena, o { cual, t0, t1, compas (s), n (compás, desde 0), u (0…1 dentro del compás), b (tiempo: 0, 1, 2), ub (0…1 dentro del tiempo) }.
   cual: 'cojo' (SKVLS y, desde el balcón, SKBLC) · 'gala' (SKRDJ, hasta que SKI habla) · 'barra' (los dos solos: SKBRR.vals → ultima; los ocho últimos compases empiezan exactos en SKBRR.ocho) · 'lejos' (SKSPR: abajo).
   giroSK(t, sentido): el ángulo de una pareja que da una vuelta cada dos compases. */
let VALS_CACHE_SK = null;
function valsesSK() { if (VALS_CACHE_SK) return VALS_CACHE_SK; const c = 1.5, n = Math.floor((SKBRR.ultima - SKBRR.vals) / c), g = SKQEM.A - SKRDJ.suben, ng = Math.round(g / 1.2);
  return VALS_CACHE_SK = [{ cual: 'cojo', t0: SKVLS.vals, t1: SKRDJ.A, compas: 1.2 }, { cual: 'gala', t0: SKRDJ.suben, t1: SKQEM.A, compas: g / ng }, { cual: 'barra', t0: SKBRR.ultima - n * c, t1: SKBRR.ultima, compas: c }, { cual: 'lejos', t0: SKSPR.A, t1: SKFIN.A, compas: 1.2 }]; }
function valsSK(t) { for (const v of valsesSK()) if (t >= v.t0 && t < v.t1) { const q = (t - v.t0) / v.compas, n = Math.floor(q + 1e-6), u = Math.max(0, q - n), b = Math.min(2, Math.floor(u * 3)); return { ...v, n, u, b, ub: u * 3 - b }; } return null; }
function giroSK(t, s = 1) { const v = valsSK(t); if (!v) return 0; const pasos = v.n * 3 + v.b + b11Su(b11Cl(v.ub * 1.5)); return s * pasos / 6 * Math.PI * 2; }

/* LA RENDIJA (0 cerrada … 1 abierta un dedo). Se abre en SKRDJ.abre y se va cerrando con los ocho últimos compases; en SKBRR.clonc, cerrada. */
function rendijaSK(t) { const R = SKRDJ, B = SKBRR; return t < R.abre || t >= B.clonc + .12 ? 0 : t < B.vuelven ? b11Tr(t, R.abre, R.abre + 1.6) : t < B.ultima ? 1 - .72 * b11Cl((t - B.vuelven) / (B.ultima - B.vuelven)) : .28 * (1 - b11Cl((t - B.ultima) / (B.clonc + .12 - B.ultima)) ** 2); }
/* LAS VELAS (0…1): la luz cálida del armario. Se apagan en SKRDJ.crujido; vuelven de una en una en SKNTB. */
function velasSK(t) { const P = SKPCH, R = SKRDJ, N = SKNTB; if (t < P.cuelgan) return t < P.clac1 ? 0 : .12 + .06 * (t >= P.clac2) + .06 * (t >= P.clac3); if (t < R.crujido + .5) return t < SKANT.A ? .6 : 1; if (t < N.A) return 0;
  return b11Keys([[N.A, .06], [N.monton + 1.4, .12], [N.monton + 2.8, .3], [N.escalon, .45], [N.todos, .8], [N.END, 1]], t); }
/* EL ZUMBIDO de fuera (0…1): la bombilla. Suena desde que se abre la Rendija hasta que se cierra. */
const zumbaSK = t => rendijaSK(t) > 0 ? .3 + .7 * rendijaSK(t) : 0;

/* EL BAILE EN LA BARRA. barraSK(t) → { s: 0 (donde está Gasa al empezar) … 1 (el borde, en la Rendija), ang: el giro de la pareja (radianes), borde: 0…1 quietos en el borde }.
   SKI va siempre del lado de la luz. Vuelven de espaldas a ella hasta s = .3, donde les coge la última nota. */
function barraSK(t) { const B = SKBRR, v0 = valsesSK()[2].t0, s = t < v0 ? 0 : t < B.borde ? .94 * b11Cl((t - v0) / (B.borde - v0)) : t < B.velo ? .94 + .06 * b11Tr(t, B.borde, B.borde + 2) : t < B.volvemosE ? 1 : 1 - .7 * b11Cl((t - B.volvemosE) / (B.ultima - B.volvemosE));
  const q = t < B.borde + 1 ? 1 : t < B.volvemosE ? 0 : 1; return { s, ang: q ? giroSK(Math.min(t, B.ultima - .01)) : 0, borde: b11Tr(t, B.borde, B.borde + 1.2) * (1 - b11Tr(t, B.volvemosE, B.volvemosE + 1)) }; }
/* LA PIERNA IZQUIERDA (0…1): se le va en cada vuelta que pasa por la raya blanca, desde SKBRR.quema hasta la última nota. destellosSK(): esos segundos (la música y la escena los clavan). */
let DEST_CACHE_SK = null;
function destellosSK() { if (DEST_CACHE_SK) return DEST_CACHE_SK; const v = valsesSK()[2], L = []; for (let t = v.t0 + v.compas; t < v.t1; t += 2 * v.compas) if (t >= SKBRR.quema - .8 && (t < SKBRR.borde || t > SKBRR.vuelven)) L.push(t); return DEST_CACHE_SK = L; }
function piernaSK(t) { const D = destellosSK(), n = D.length; let u = 0; for (let i = 0; i < n; i++) u += b11Tr(t, D[i], D[i] + .5) * (.9 / n); return t >= SKBRR.ultima ? .9 + .1 * b11Tr(t, SKBRR.ultima, SKBRR.ultima + 1) : u; }
/* EL VELO (0…1): el éter que sube solo y se abre delante de los dos como un cristal ahumado. Con él la luz pasa de blanca a morada y luego a ámbar: tonoLuzSK(t) → [r, g, b]. */
function veloSK(t) { const B = SKBRR; return b11Tr(t, B.velo + .6, B.velo + 4.6) * (1 - b11Tr(t, B.volvemosE, B.volvemosE + 2.4)); }
function tonoLuzSK(t) { const u = veloSK(t), M = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), W0 = [246, 250, 255], MO = [176, 128, 232], AM = [255, 190, 104]; return u < .5 ? M(W0, MO, u * 2) : M(MO, AM, u * 2 - 1); }
/* LOS TACONES de la sombra (SKFIN): segundos y fuerza. Tac, tac-tac: uno, dos, tres. */
function taconesSK() { const L = []; for (let i = 0; i < 2; i++) { const a = SKFIN.talon + .35 + i * 1.5; L.push([a, 1], [a + .5, .6], [a + .78, .6]); } return L; }
