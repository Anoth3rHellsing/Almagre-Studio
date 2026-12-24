/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» (cuarto de la segunda temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas.
   Las marcas (SKTOC, SKPAS, SKBLA…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKTOC !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* las voces nuevas (cps: igual que CPS de dialogos.py) */
for (const [k, v] of Object.entries({
  calma: { cps: 14, every: 2, pitch: .72, wave: 'triangle', vol: .055, dur: .13, glide: .96 },            // Doña Calma: grave y redonda, con sitio entre palabras
  sosiego: { cps: 2, every: 1, pitch: .46, wave: 'triangle', vol: .055, dur: .55, glide: .98 },           // Don Sosiego: una nota larguísima
  mozo: { cps: 17, every: 2, pitch: 1.05, wave: 'triangle', vol: .045, dur: .07, glide: 1.02 },           // Enseguida: servicial, medio tono tarde
  nina: { cps: 18, every: 2, pitch: 1.5, wave: 'sine', vol: .05, dur: .07, glide: 1.04 },                 // Prisa: rápida para un caracol
  huesped: { cps: 15, every: 2, pitch: .84, wave: 'triangle', vol: .045, dur: .1, glide: .98 },           // los huéspedes
  cuenta: { cps: 18, every: 3, pitch: .5, wave: 'triangle', vol: .022, dur: .09, glide: .96 } })) if (!MOODS[k]) MOODS[k] = v;
const b12Cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), b12Su = u => { u = b12Cl(u); return u * u * (3 - 2 * u); }, b12Tr = (t, a, b) => b12Su((t - a) / (b - a));
function b12Keys(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * b12Su((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }

/* LA CONTINUIDAD DE SKI: las opciones que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   ski12SK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, … }): la máscara (sin casco), Ganga templada, los trece parches de los capítulos 1 a 11 (las DOS piernas y
   TODO el brazo derecho son de éter) y, desde SKBLA.gira, EL BRAZO IZQUIERDO DE HOMBRO A CODO (`brazoI`; `brazoIU` 0…1: brazoSK(t)).
   LA MANO IZQUIERDA ES SUYA (carne y guante) hasta el capítulo 16: nunca se pinta negra.
   `capaRota` y `bocados`: la capa viene rota del 10 y con dos mordiscos del 11. `sal` 0…1: cubierto de sal blanca (salSK(t)). `cuchara`: 'cinto' cuando la lleva al cinto (cucharaSK(t)).
   `bota` true: lleva la bota de Eyvind (la derecha) bajo el brazo o en la mano; cada escena decide dónde. */
const PARCHES_T11_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta', 'espalda', 'piernaI'];
function skiEstadoSK(t, extra) {
  const u = brazoSK(t), q = { casco: false, espada: 'ganga', templada: true, parches: PARCHES_T11_SK.concat(u > 0 ? ['brazoI'] : []),
    piernaU: 1, piernaIU: 1, orejaU: 1, gargantaU: 1, espaldaU: 1, humea: 0, bolsas: 0, burbuja: 0, agua: false, relieve: 0, zapatilla: false, libro: false, pizarra: false, farol: null, escarcha: 0,
    capaRota: 1, bocados: 2, sal: Math.round(salSK(t) * 8) / 8, cuchara: cucharaSK(t) === 'cinto' ? 1 : 0 };
  if (u > 0) q.brazoIU = Math.round(u * 16) / 16;
  return extra ? { ...q, ...extra } : q; }
/* EL BRAZO IZQUIERDO, de hombro a codo (0…1): se le va con la sal desde que se pone del lado del viento. */
function brazoSK(t) { const B = SKBLA; return t < B.gira + 2 ? 0 : b12Keys([[B.gira + 2, 0], [B.quele, .12], [B.manga, .4], [B.manga + 5.6, 1]], t); }
/* LA SAL que lleva encima (0…1). En la posada lo barren. */
function salSK(t) { const P = SKPAS, B = SKBLA, S = SKSOP; return t < P.saltos || t >= S.cenan ? 0 : t < S.A ? b12Keys([[P.saltos, 0], [P.n290, .2], [P.END, .4], [SKPER.A, .5], [B.llega, .5], [B.manga, .9], [B.piernas, 1]], t) : b12Keys([[S.A, 1], [S.madre, .5], [S.pica, .2], [S.cenan, 0]], t); }

/* LOS DOS TOQUES, cinco veces: [{ t (segundo exacto), f (fuerza 0…1), sitio, n (1 o 2) }]. La mano los clava y la música los toca.
   sitio: 'calma' (los nudillos negros en la concha) · 'puerta' (en mitad de la nada: suena a MADERA) · 'nina' (Doña Calma en la concha de su hija) · 'suya' (SKI, con la IZQUIERDA) · 'cristal' (desde detrás del espejo, torpe).
   Los que NO suenan: el del dibujo de plata (SKTOC.seva) y el de Prisa en el aire (SKPER.asi): toquesMudosSK(). */
function toquesSK() { const L = [], P = (a, d, f, sitio) => L.push({ t: a, f, sitio, n: 1 }, { t: a + d, f: f * .9, sitio, n: 2 });
  P(SKTOC.toc + .7, .42, .8, 'calma'); P(SKBLA.toc + .5, .46, 1, 'puerta'); P(SKSOP.tocnina + .8, .4, .5, 'nina'); P(SKCOM.toc + .8, .42, .7, 'suya'); P(SKFIN.toc + .5, 1.15, .45, 'cristal'); return L; }
function toquesMudosSK() { return [{ t: SKTOC.seva + .7, n: 1 }, { t: SKTOC.seva + 1.12, n: 2 }, { t: SKPER.asi + .6, n: 1 }, { t: SKPER.asi + 1.0, n: 2 }]; }
/* 0…1…0 alrededor de cada toque: cuánto están los nudillos contra la concha (antes, la mano se echa un poco atrás: negativo) */
function nudilloSK(t) { let v = 0; for (const q of toquesSK().concat(toquesMudosSK())) { const d = t - q.t; if (d > -.16 && d < 0) v = Math.min(v, -.6 * Math.sin((d + .16) / .16 * Math.PI)); else if (d >= 0 && d < .14) v = Math.max(v, 1 - d / .14); } return v; }

/* LOS PASOS: cada pisada de SKI en la sal. [{ t, n (el número que lleva Grímr), pie: 'D' | 'I', modo }]
   modo: 'salto' (de losa en losa, a trancos) · 'anda' (las piernas saben: cadencia de alguien más alto) · 'crac' (sal limpia: la 313 y las siguientes; la huella que deja es negra) · 'vuelta' (en la Blanca, cargado) · 'solas' (las piernas solas, largas y tranquilas).
   LA HUELLA n está a n × 98 cm de la última tabla de la posada. Las losas negras van de la 1 a la 312; impar, pie derecho. La otra orilla está en la 624. */
const ZANCADA_SK = 98, HUELLA_FIN_SK = 312;
let PASOS_CACHE_SK = null;
function pasosSK() { if (PASOS_CACHE_SK) return PASOS_CACHE_SK; const P = SKPAS, B = SKBLA, L = [], pon = (t, n, modo) => L.push({ t, n, pie: n % 2 ? 'D' : 'I', modo });
  let n = 7; for (let t = P.saltos + .5; t < P.anda - .1; t += .82) pon(t, n++, 'salto');
  n = 41; for (let t = P.anda; t < P.cuenta; t += .66) pon(t, n++, 'anda');
  const q0 = P.cuenta + .3, q1 = P.n310 - .3, m = Math.floor((q1 - q0) / .7), num = t => Math.round(b12Lin([[q0, 286], [P.n290, 290], [P.n300, 300], [q1, 309]], t)); for (let i = 0; i < m; i++) { const t = q0 + i * .7; pon(t, num(t), 'anda'); L[L.length - 1].pie = (m - 1 - i) % 2 ? 'I' : 'D'; /* un pie y otro, aunque el número que lleva Grímr salte */ }
  const w = P.n310E - .4 - P.n310; pon(P.n310 + w * .52, 310, 'anda'); pon(P.n310 + w * .8, 311, 'anda'); pon(P.doce + .35, 312, 'anda');
  pon(P.crac + 1.3, 313, 'crac'); pon(P.otro + .5, 314, 'crac'); pon(P.otro + 1.6, 315, 'crac'); n = 316; for (let t = P.n313E + .3; t < P.END; t += .8) pon(t, n++, 'crac');
  n = 610; for (let t = B.carga + .6; t < B.nove + 1.6; t += .74) pon(t, Math.max(330, n--), 'vuelta');
  n = 60; for (let t = B.piernas; t < B.mano + .4; t += .9) pon(t, Math.max(1, n--), 'solas');
  return PASOS_CACHE_SK = L.sort((a, b) => a.t - b.t); }
function b12Lin(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[K.length - 1][1]; }
/* DÓNDE VA SKI entre dos pisadas: andaSK(t) → null si no anda, o { n (huella en la que está), sig (la siguiente), u (0…1 del camino), pie (el que está en el aire), modo, alto (0…1, el salto), s (huellas, con decimales) } */
function andaSK(t) { const L = pasosSK(); for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1]; if (t < a.t || t >= b.t) continue; const d = b.t - a.t; if (d > 1.6 || a.modo !== b.modo) return { n: a.n, sig: a.n, u: 0, pie: null, modo: a.modo, alto: 0, s: a.n, quieto: true };
    const sal = a.modo === 'salto' ? .3 : 0, u = b12Cl(((t - a.t) / d - sal) / (1 - sal)); return { n: a.n, sig: b.n, u, pie: b.pie, modo: a.modo, alto: a.modo === 'salto' ? Math.sin(u * Math.PI) : 0, s: a.n + Math.sign(b.n - a.n) * b12Su(u) }; } return null; }

/* LA HORA (0 tarde de oro · .5 sol en el horizonte · .75 anochecer · 1 noche cerrada) */
function horaSK(t) { return b12Keys([[SKOTR.A, 0], [SKSIE.END, .16], [SKFAL.END, .28], [SKTOC.END, .4], [SKPAS.anda, .46], [SKPAS.END, .56], [SKPER.END, .68], [SKBLA.END, .82], [SKSOP.END, .95], [SKCOM.A, 1]], t); }
/* LA BLANCA, el viento de sal (0 nada · .1 una franja gris en el horizonte · .5 media pared que se come el horizonte · 1 encima: no se ve nada a dos metros). blancaFSK(t): cuánto sopla (sonido y cosas que ondean) */
function blancaSK(t) { const P = SKPAS, R = SKPER, B = SKBLA, S = SKSOP; return t < P.A ? 0 : t >= SKCOM.A ? 0 : t >= S.A ? .9 * (1 - b12Tr(t, S.A, S.cenan)) : b12Keys([[P.A, .08], [P.orillas, .2], [P.END, .3], [R.A, .34], [R.runas, .42], [R.END, .62], [B.A, .66], [B.llega, .74], [B.llega + 2.6, 1]], t); }
function blancaFSK(t) { const b = blancaSK(t), B = SKBLA; return b <= 0 ? 0 : (.1 + .9 * b * b) * (t > B.A && t < B.END ? .92 + .08 * Math.sin(t * 1.7) * Math.sin(t * .61) : 1); }
/* LA SOMBRA DEL OTRO (0…1): durante un momento, la sombra que hace SKI lleva un abrigo hasta los pies y mide 191 */
function sombraAltaSK(t) { const B = SKBLA; return b12Tr(t, B.sombra - .3, B.sombra + .5) * (1 - b12Tr(t, B.sombra + 2, B.sombra + 2.8)); }
/* LA PUERTA DE ATRÁS (0 cerrada … 1 abierta del todo): un caracol siempre tarda */
function puertaSK(t) { const P = SKPAS, B = SKBLA; return t < P.A ? 0 : t < P.END ? 1 : t < B.rendija ? 0 : t < SKSOP.A ? b12Lin([[B.rendija, 0], [B.rendijaE ?? B.masrapido, .13], [B.bandeja, .24], [B.abierta, .34], [B.abierta + 2.6, 1]], t) : 0; }

/* EL DIBUJO DE PLATA de Doña Calma (SKTOC): cuánto de cada trazo está hecho (0…1). nina: la niña con el cesto · prado: la línea del prado y el agua · nx: por dónde va la niña (0 la posada … 1 la otra orilla)
   seca: el lago se seca por detrás de ella · sal: el blanco entre las dos orillas · hombre: Eyvind de espaldas · mesa: la mesa puesta · toca: da los dos toques · camino: anda por la sal (0…1; el 1 es LA MITAD del dibujo) · hx: igual, para su figura */
function plataSK(t) { const T_ = SKTOC, p = (a, d) => b12Tr(t, a, a + d); return { prado: p(T_.plata, 2.4), nina: p(T_.plata + 1.2, 2.2), nx: b12Tr(t, T_.plata + 3, T_.lamandeE - .4), seca: b12Tr(t, T_.lamande + 2.6, T_.lamandeE + .6), sal: p(T_.orillas, 2.6),
  hombre: p(T_.alto, 3), mesa: p(T_.noquiso + 1.4, 3), toca: t >= T_.seva + .5 && t < T_.seva + 1.6 ? 1 : 0, camino: b12Cl((t - (T_.seva + 2)) / (T_.acaba + 3.4 - (T_.seva + 2))) }; }
/* EL DIBUJO DEL ESCALÓN (SKCOM.sigue): un hombre que se ríe, de espaldas (0…1) */
const rieSK = t => b12Tr(t, SKCOM.siga + .6, SKCOM.sigue + 5.4);

/* LAS COSAS: dónde está cada una */
function cucharaSK(t) { return t < SKPRE.coge + .9 ? 'caja' : t < SKPRE.guarda + .9 ? 'mano' : t < SKTOC.cuchara + 1 ? 'cinto' : t < SKBLA.dentro ? 'mesa' : t < SKSOP.pica ? 'calma' : t < SKSOP.END ? 'cena' : 'gancho'; }   /* SKFAL.tiene: se la toca en el cinto */
function botaSK(t) { return t < SKPAS.limpia + 1.8 ? 'sal' : t < SKFIN.bota + 1.4 ? 'ski' : 'hueco'; }                                                /* la DERECHA, la que quedó en la sal; la izquierda está en la caja */
function letreroSK(t) { return t < SKSOP.letrero + 1.8 ? 'entero' : 'mordido'; }                                                                  /* AQUÍ NO TENEMOS PRISA. → AQUÍ TENEMOS PRISA. */
