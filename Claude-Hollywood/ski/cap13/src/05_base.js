/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» (quinto de la segunda temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas.
   Las marcas (SKAIR, SKCAD, SKTAL…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKAIR !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* las voces nuevas (cps: igual que CPS de dialogos.py). Los pequeños: una nota de celesta cada uno; la música las toca (m13BleepSK) en NOTAS_PEQUES_SK */
for (const [k, v] of Object.entries({
  reco: { cps: 16, every: 2, pitch: .56, wave: 'sine', vol: .06, dur: .12, glide: .9 },               // la Recolectora en su casa: la de siempre, un pelo más suelta
  bruto: { cps: 16, every: 2, pitch: .75, wave: 'sine', vol: .055, dur: .13, glide: .97 },            // Bruto: la nota más baja, llorosa
  neto: { cps: 18, every: 2, pitch: 1.0, wave: 'sine', vol: .05, dur: .07 },                          // Neto: exacta
  tara: { cps: 19, every: 2, pitch: 1.26, wave: 'sine', vol: .05, dur: .06, glide: 1.05 },            // Tara: se le escapa la risa
  merma: { cps: 12, every: 2, pitch: 1.5, wave: 'sine', vol: .03, dur: .12, glide: .99 },             // Merma: la más alta, muy floja
  pequenos: { cps: 16, every: 1, pitch: 1.0, wave: 'sine', vol: .06, dur: .1 } })) if (!MOODS[k]) MOODS[k] = v;
const b13Cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), b13Su = u => { u = b13Cl(u); return u * u * (3 - 2 * u); }, b13Tr = (t, a, b) => b13Su((t - a) / (b - a));
function b13Keys(K, t, lin) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (lin ? u : b13Su(u)); } return K[K.length - 1][1]; }

/* ===================== LA CONTINUIDAD DE SKI =====================
   Todas las escenas pintan a SKI con ski13SK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, … }): la máscara (sin casco), Ganga templada y los catorce parches de los capítulos 1 a 12
   (las DOS piernas, TODO el brazo derecho y el izquierdo de hombro a codo son de éter). LOS PULMONES (`pulmones`) son de éter desde que se rompen, en lo oscuro (SKCAD.oscuro): se le ven en SKTAL.
   LA MANO IZQUIERDA ES SUYA (carne y guante, del codo a los dedos) hasta el capítulo 16: nunca se pinta negra.
   `capaRota`, `bocados`: del 10 y del 11. `cuchara` 1: al cinto lleva LA NUEVA, de madera clara, con SKI en el mango. `sinCapa` 1: la capa la tiene Merma por encima (capaSK). `espada: 'ninguna'`: Ganga la tiene Brusca (gangaSK). */
const PARCHES_T12_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta', 'espalda', 'piernaI', 'brazoI'];
function skiEstadoSK(t, extra) { const u = pulmonesSK(t), con = capaSK(t) === 'ski', g = gangaSK(t) === 'ski';
  const q = { casco: false, espada: g ? 'ganga' : 'ninguna', templada: true, parches: PARCHES_T12_SK.concat(u > 0 ? ['pulmones'] : []),
    piernaU: 1, piernaIU: 1, orejaU: 1, gargantaU: 1, espaldaU: 1, brazoIU: 1, humea: 0, bolsas: 0, burbuja: 0, agua: false, relieve: 0, zapatilla: false, libro: false, pizarra: false, farol: null, escarcha: 0,
    capaRota: con ? 1 : 0, bocados: con ? 2 : 0, sinCapa: con ? 0 : 1, sal: 0, cuchara: 1 };
  if (!g) q.vaina = false;
  if (u > 0) q.pulmonesU = Math.round(u * 16) / 16;
  return extra ? { ...q, ...extra } : q; }
/* LOS PULMONES (0…1): se rompen sin que lo veamos, en lo oscuro; en SKTAL.fondo ya se han cerrado casi del todo */
function pulmonesSK(t) { return t < SKCAD.oscuro + 2 ? 0 : t < SKTAL.A ? .6 : b13Keys([[SKTAL.A, .7], [SKTAL.quehecho, 1]], t); }

/* LAS COSAS: quién tiene cada una */
function capaSK(t) { return t < SKHAS.capa + 1.2 ? 'ski' : t < SKMEL.capa + 2.2 ? 'merma' : 'ski'; }                       /* se la echa por encima a Merma; la recoge en la alcoba */
function gangaSK(t) { return t < SKHAS.capa + 2.6 ? 'ski' : t < SKCAR.te ? 'brusca' : 'ski'; }                              /* Brusca la sujeta con los dientes */
/* 'mano' (de ella) · 'puesta' · 'silla' · 'ski' (la coge para sentarse) · 'peina' (en su seudópodo, SKTAL) · 'tapon' (copa abajo en el agujero, para siempre) */
function chisteraSK(t) { const E = SKENT, L = SKTAL; return t < SKSEN.A ? 'mano' : t < E.A ? 'puesta' : t < E.chistera + 1 ? 'silla' : t < E.quita + 1 ? 'ski' : t < E.pone + .9 ? 'mano' : t < L.quita + 1 ? 'puesta' : t < L.clop + .5 ? 'peina' : 'tapon'; }
function dedalSK(t) { return t < SKCAR.dedal + 2.4 ? 'neto' : t < SKMEL.suelo + 1 ? 'recolectora' : t < SKARO.A ? 'manoReco' : 'recolectora'; }
function cartelSK(t) { return t < SKTAL.come + .9 ? 'entero' : 'comido'; }                                                  /* NO TIRAR DE LA CADENA. Queda el palo con una astilla */
/* MERMA: mate 0…1 (0 brilla · 1 apagada del todo) y dónde está: 'suelo' · 'platillo' · 'palma' (la IZQUIERDA de SKI) · 'cojin' (el tarro grande, con la capa por encima) */
function mateSK(t) { return b13Keys([[SKPOS.A, .4], [SKENT.merma, .6], [SKAIR.END, .72], [SKHAS.END, .9], [SKTAL.clop, .92], [SKCAR.gota, .88], [SKCAR.te, .5], [SKMEL.duerme, .06]], t); }
function mermaSK(t) { return t < SKENT.merma ? 'suelo' : t < SKENT.mira + 1 ? 'platillo' : t < SKAPR.palma + 2.6 ? 'suelo' : t < SKHAS.cuna + 3 ? 'palma' : t < SKTAL.cadena ? 'cojin' : t < SKMEL.duerme - 1 ? 'suelo' : t < SKMEL.despedida ? 'cojin' : 'suelo'; }

/* ===================== LA RESPIRACIÓN =====================
   Un ciclo dura RESP_SK = 3,6 s: dos compases del vals (♩ = 100: la negra .6, el compás 1.8): mete aire en el primero y lo echa en el segundo. La rejilla es global y empieza en SKCNF.A,
   así que la música y los hombros van juntos sin hacer nada: ciclo n = floor((t − SKCNF.A) / RESP_SK).
   respirosSK(): [{ t (empieza a meter aire), sale (empieza a echarlo), fin, f (0…1: lo que se oye), modo }]  modo: 'normal' · 'bajito' (con Merma dormida) · 'aro' (el del aro: hondo, y lo sopla) · 'coge' (el último: mete aire y NO lo echa).
   Desde SKHAS.coge no hay más aire que ese; desde SKCAD.burbuja no hay ninguno, nunca más. En el espejo: respiraEspejoSK(t). */
const RESP_SK = 3.6;
let RESPIROS_CACHE_SK = null;
function respirosSK() { if (RESPIROS_CACHE_SK) return RESPIROS_CACHE_SK; const L = [], A = SKAIR;
  for (let t = SKCNF.A; t < SKHAS.coge - 3; t += RESP_SK) { if (t + 1.6 > A.aro - .4 && t < A.aro + 4.4) continue; const baj = t > SKAPR.nota && t < SKAPR.END; L.push({ t, sale: t + 1.6, fin: t + 3.1, f: baj ? .4 : t > SKAPR.END ? .8 : .7, modo: baj ? 'bajito' : 'normal' }); }
  L.push({ t: A.aro + .2, sale: A.aro + 1.9, fin: A.aro + 3.1, f: 1, modo: 'aro' }, { t: SKHAS.coge + .5, sale: 1e9, fin: SKHAS.coge + 2.7, f: 1, modo: 'coge' });
  return RESPIROS_CACHE_SK = L.sort((a, b) => a.t - b.t); }
/* respiraSK(t) → { aire 0…1 (lo que tiene dentro), sale 0…1 (cuánto está echando), mete 0…1, hombros 0…1 (cuánto suben), f, modo, aguanta }. Muerto (sin aire): todo 0 y para: true */
function respiraSK(t) { const N = { aire: 0, sale: 0, mete: 0, hombros: 0, f: 0, modo: null, aguanta: false, para: false };
  if (t >= SKCAD.oscuro + 2) { const S = SKARO.suspiro, h = Math.sin(b13Cl((t - S - .8) / 1.8) * Math.PI); return { ...N, para: true, hombros: h > 0 ? h * .9 : 0 }; }   /* el suspiro del almacén: los hombros, y nada más */
  let r = null; for (const q of respirosSK()) if (t >= q.t) r = q; else break; if (!r) return N;
  const d = t - r.t, m = (r.modo === 'coge' ? r.fin : r.sale) - r.t, up = b13Su(d / m);
  if (r.modo === 'coge') return { ...N, aire: up, mete: d < m ? Math.sin(d / m * Math.PI) : 0, hombros: up, f: 1, modo: 'coge', aguanta: d >= m };
  if (d < m) return { ...N, aire: up, mete: Math.sin(d / m * Math.PI), hombros: up, f: r.f, modo: r.modo };
  const e = b13Cl((t - r.sale) / (r.fin - r.sale)); return { ...N, aire: 1 - b13Su(e), sale: e < 1 ? Math.sin(Math.min(1, e * 1.15) * Math.PI) : 0, hombros: 1 - b13Su(e), f: r.f, modo: r.modo }; }
/* EL VAHO: las nubecitas vivas en t: [{ u 0…1 (su vida), f, id }]. Solo en el Poso (hace fresco) y mientras hay aire. No se comenta hasta SKAIR. El del aro no está aquí: es un aro */
function vahoSK(t) { if (t < SKPOS.A || t > SKHAS.END) return []; const L = []; respirosSK().forEach((r, i) => { if (r.modo === 'aro' || r.modo === 'coge') return; const u = (t - r.sale - .1) / 2.2; if (u > 0 && u < 1) L.push({ u, f: r.f, id: i }); }); return L; }
/* LOS AROS. id: 'ski' (el de los pequeños: lo sopla de verdad) · 'espejo' (el del final, por dentro del cristal). aroSK(t, id) → null o { u 0…1 (su vida), r 0…1 (lo que se ensancha), sube 0…1, a (alfa), grueso } */
const arosSK = () => ({ ski: { t: SKAIR.aro + 2.1, dur: 4.6 }, espejo: { t: SKARO.aro + 1.5, dur: 4.8 } });
function aroSK(t, id = 'ski') { const q = arosSK()[id], u = (t - q.t) / q.dur; if (!(u > 0 && u < 1)) return null; return { u, r: 1 - Math.pow(1 - u, 2.2), sube: 1 - Math.pow(1 - u, 1.6), a: Math.min(1, u * 9) * (1 - b13Tr(u, .62, 1)), grueso: 1 - .7 * u }; }
/* LOS «PFFF»: [{ t, quien, sale }]: hinchan los carrillos en t − .8 y soplan en t. sale: 0 no sale nada · 1 un hilito de vaho de verdad (Merma, el del final) */
function pfffSK() { const A = SKAIR.pfff, M = SKMEL; return [{ t: A + 1.0, quien: 'tara', sale: 0 }, { t: A + 1.25, quien: 'neto', sale: 0 }, { t: A + 1.6, quien: 'bruto', sale: 0 }, { t: A + 2.3, quien: 'merma', sale: 0 },
  { t: M.sopla + 2.2, quien: 'ski', sale: 0 }, { t: M.nada + 1.7, quien: 'ski', sale: 0 }, { t: M.hilito + 1.8, quien: 'merma', sale: 1 }]; }
/* EL ESPEJO RESPIRA: { vaho 0…1 (lo empañado que está el cristal, por dentro), t0s } el mismo ciclo de 3,6 s. Antes del aro coge aire (se aclara del todo) */
function respiraEspejoSK(t) { const E = SKARO.empana, d = t - E, fin = SKARO.aro + 1.5; if (d < 0 || t > SKARO.piedra) return { vaho: 0, sale: 0 }; if (t >= SKARO.aro) return { vaho: .35 * (1 - b13Tr(t, SKARO.aro, fin)), sale: 0 };
  const c = d / RESP_SK, n = Math.floor(c), q = (c - n) * RESP_SK, e = q < .5 ? 0 : b13Su((q - .5) / 1.1), a = b13Su((q - 1.9) / 1.7), k = n === 0 ? .8 : 1; return { vaho: k * e * (1 - a), sale: q > .5 && q < 1.7 ? Math.sin((q - .5) / 1.2 * Math.PI) : 0 }; }

/* ===================== EL PANTANO =====================
   LAS GOTAS que caen de los caños: [{ t (el segundo en que TOCA el agua), nota 0…3 (la del pequeño que corre a por ella), k (0…1, dónde cae), f }]. Cada vez tarda más la siguiente; en la alcoba y en «Hasta cuándo», NINGUNA; después del tapón, vuelven, y cada vez más. */
function gotasSK() { const P = SKPOS, E = SKENT, A = SKAIR, C = SKCAR, M = SKMEL, L = [], pon = (t, nota, k, f = 1) => L.push({ t, nota, k, f });
  pon(P.gota + 1.6, 2, .5); pon(P.oncemilE + .1, 0, .3, .6); pon(P.antesE - 1.2, 3, .7, .5); pon(P.yanoE + .1, 1, .4, .6);
  pon(E.casa + 1.6, 0, .6, .5); pon(E.notieneE + .1, 2, .35, .4); pon(E.cuidenseE + .1, 3, .5, .6); pon(A.fila + 2.2, 1, .45, .6); pon(A.vuelven + 1, 3, .55, .6); pon(A.nunca + 1.2, 2, .4, .5); pon(A.runas + 1.4, 0, .5, .5);
  pon(C.gota + .7, 0, .5, 1); pon(C.calla + 2.4, 1, .35, .7); pon(C.te + 1.9, 2, .6, .5); pon(C.tiembla + .9, 0, .4, .4); pon(C.copia + 2.4, 3, .55, .4); pon(C.manos + 2.2, 1, .5, .5); pon(C.bebe + 1.6, 2, .45, .5);
  for (let t = M.despedida + .8, i = 0; t < M.caen; t += 3.6 - Math.min(1.4, i * .12), i++) pon(t, [0, 2, 1, 3][i % 4], .3 + (i * .37 % .4), .5);
  return L.sort((a, b) => a.t - b.t); }
/* 0…1…0 al caer cada gota: { u (0…1: las ondas que se abren), nota, k, f, cae (0…1: bajando por el aire, el segundo antes) } de las vivas */
function gotaVivaSK(t) { const L = []; for (const g of gotasSK()) { const d = t - g.t; if (d > -1.1 && d < 3.2) L.push({ ...g, cae: d < 0 ? 1 + d / 1.1 : 1, u: d < 0 ? 0 : d / 3.2 }); } return L; }
/* EL NIVEL del agua: 1 = lo que cubría el barro seco cuando estaba lleno; hoy, un charco. La vara lo mide. Baja todo el capítulo hasta el CLOP; con la gota de SKCAR sube UN DEDO (el éter nuevo de SKI: solo lo ve ella) */
function nivelSK(t) { return b13Keys([[SKPOS.A, .3], [SKENT.END, .275], [SKAIR.END, .255], [SKHAS.A, .205], [SKHAS.END, .19], [SKTAL.clop, .165], [SKTAL.clop + 1, .165], [SKCAR.gota, .165], [SKCAR.undedo, .185], [SKMEL.despedida, .2], [SKMEL.END, .21]], t); }
/* EL REMOLINO: remolinoSK(t) → { v 0…1 (cuánto gira), ang (rad, continuo) }. Se nota por primera vez en SKHAS.gira; se para con el CLOP */
function remolinoSK(t) { const v = t < SKHAS.A ? .12 : t < SKTAL.clop + .5 ? b13Keys([[SKHAS.A, .3], [SKHAS.gira, .55], [SKCAD.A, .7], [SKTAL.quita, 1]], t) : 1 - b13Tr(t, SKTAL.clop + .5, SKTAL.clop + 1.6), t1 = Math.min(t, SKTAL.clop + 1.1); return { v, ang: t1 * .55 }; }
/* LAS LUCES DEL PANTANO: +1 caen hacia el agujero · 0 quietas · −1 suben, como nieve al revés */
function lucesSK(t) { const L = SKTAL; return t < L.clop + .5 ? (t < SKHAS.A ? .25 : 1) : t < L.nieve ? 1 - b13Tr(t, L.clop + .5, L.clop + 1.2) : t < SKCAR.A ? -b13Tr(t, L.nieve, L.nieve + 1.6) : -.35; }
/* los golpes que comparten imagen y sonido */
const clopSK = () => SKTAL.clop + .5, blupSK = () => SKTAL.blup + .35, popSK = () => SKCAD.pop + .1;
/* LOS CLIN, CLIN de la mano en el aro, y los TIRONES de todos en la orilla (el último, el bueno) */
const clinesSK = () => [SKTAL.anilla + .5, SKTAL.anilla + .84], tironesSK = () => [SKTAL.tiran + .5, SKTAL.tiran + 1.6, SKTAL.tiran + 2.7, SKTAL.tiran + 3.7];

/* ===================== EL DESCENSO (SKCAD) =====================
   Metros bajo la superficie. La cadena mide 20 m y acaba en un aro; ella está a 24, en el fondo del embudo. Lo que flota: la corona a 6 m, el zapato a 9, el piano a 13 (a la bajada, al revés que la burbuja al subir). */
const FONDO_SK = { corona: 6, zapato: 9, piano: 13, aro: 20, ella: 24 };
function hondoSK(t) { const C = SKCAD; return b13Keys([[C.A, .6], [C.cosas, 5], [C.veinte, 10.5], [C.corriente, 15], [C.aro, 18.6], [C.ella, 20], [C.oscuro, 20.2], [C.oscuro + 3.6, 23.6]], t, true); }
/* LAS MANOS en la cadena: brazadaSK(t) → { u 0…1 (la fase de la brazada), n, mano 'D' | 'I' } mientras baja; null si está parado */
function brazadaSK(t) { const C = SKCAD; if (t < C.A || t > C.ella) return null; const c = (t - C.A) / 1.1, n = Math.floor(c); return { u: c - n, n, mano: n % 2 ? 'I' : 'D' }; }
/* EL CORAZÓN: los latidos (segundo del «pum»; el «pum-pum» lo hace quien lo use con +.16). De 56 a 150 por minuto; el último, al soltar la cadena. Con la burbuja no suena nada. No vuelve a oírse en el capítulo */
let LATIDOS_CACHE_SK = null;
function latidosSK() { if (LATIDOS_CACHE_SK) return LATIDOS_CACHE_SK; const C = SKCAD, L = []; let t = C.A + .5; while (t < C.oscuro + 1.8) { L.push(t); t += 60 / b13Keys([[C.A, 56], [C.corriente, 66], [C.estira, 84], [C.herida, 100], [C.masabajo, 118], [C.corazon, 132], [C.suelta, 150], [C.oscuro, 150]], t, true); } return LATIDOS_CACHE_SK = L; }
function latidoSK(t) { let v = 0; for (const q of latidosSK()) { const d = t - q; if (d >= 0 && d < .5) v = Math.max(v, Math.exp(-d * 9), d > .16 ? .7 * Math.exp(-(d - .16) * 9) : 0); } return v; }
/* LA BURBUJA: { m (metros de hondo), r (cm), x (cm, el vaivén), viva }. Sale de lo oscuro, pasa el piano, el zapato y la corona, y llega al agua quieta; en popSK() se rompe */
function burbujaSK(t) { const C = SKCAD, u = (t - C.burbuja - .4) / (C.quieta + 1.2 - C.burbuja - .4); if (u < 0 || t > popSK()) return null; const q = b13Cl(u); return { m: 23 * (1 - (q * .7 + q * q * .3)), r: 26 + 20 * q + (u > 1 ? 1.5 * Math.sin((t - C.quieta) * 5) : 0), x: Math.sin(t * 1.7) * 14 * (1 - q * .5), viva: true }; }

/* ===================== EL BRAZO QUE SE ALARGA Y EL CUERPO QUE ENCOGE =====================
   «Lo que pone por un lado lo quita del otro.» estiraSK(t) → { sitio: null | 'alcoba' | 'fondo', brazo 0…1 (lo que ha andado hacia su destino), encoge 0…1, mano: 'abierta' | 'coge' | 'taza' | 'mecha' | 'aro' }
   encoge: 0 entero · .35 le faltan dos palmos de pierna · .7 sin piernas · 1 la capucha en el suelo, con la máscara a la altura de Merma (LA MÁSCARA NUNCA ENCOGE: es de piedra; el que se pliega es él). */
function estiraSK(t) { const A = SKAPR, L = SKTAL, C = SKCAR, N = { sitio: null, brazo: 0, encoge: 0, mano: 'abierta' };
  if (t >= A.cae && t < A.vuelvenp + 3) { const br = b13Keys([[A.cae + .3, 0], [A.cruza + .35, 1], [A.apaga + 1.1, 1], [A.apaga + 2.5, 0]], t); return { sitio: 'alcoba', brazo: br, encoge: b13Keys([[A.cae + .3, 0], [A.cruza + .5, .38], [A.vuelvenp, .38], [A.vuelvenp + 2.4, 0]], t), mano: t < A.cruza + .35 ? 'abierta' : t < A.coloca + 1.2 ? 'coge' : t < A.apaga ? 'taza' : t < A.apaga + 1.1 ? 'mecha' : 'abierta' }; }
  if (t >= L.brazo && t < L.cadena) return { sitio: 'fondo', brazo: b13Keys([[L.brazo + .3, 0], [L.sinti, .55], [L.quelouse, .7], [L.anilla + .5, 1]], t), encoge: b13Keys([[L.brazo + .4, 0], [L.sinti, .5], [L.quelouse, .72], [L.anilla + .5, 1]], t), mano: t < L.anilla + .5 ? 'abierta' : 'aro' };
  if (t >= L.cadena && t < C.te) return { ...N, sitio: t < C.A ? 'fondo' : null, brazo: t < C.A ? 1 : 0, encoge: 1, mano: 'aro' };
  return N; }
/* EL TARRO DE TARA: { fuera 0…1 (cuánto asoma de la balda; a 1 vuelca), cae 0…1 (0 en la balda … 1 a un palmo del suelo), mano: true mientras lo tiene el brazo negro, sube 0…1 (de vuelta a su sitio) } */
function tarroTaraSK(t) { const A = SKAPR; return { fuera: b13Keys([[A.tarro + 1.2, 0], [A.tarro + 1.6, .16], [A.tarro + 2.6, .16], [A.tarro + 3, .34], [A.mira, .5], [A.puedesE, .62], [A.cae + .15, 1]], t), cae: b13Cl((t - A.cae - .1) / (A.cruza + .35 - A.cae - .1)) ** 1.7, mano: t >= A.cruza + .35 && t < A.coloca + 1.2, sube: b13Tr(t, A.cruza + .8, A.coloca + 1) }; }
/* LOS NOMBRES: las nueve veces que se encienden las runas (SKMEL.nueve). El 1.º, Eyvind; el 2.º, Sixten (los dos que se leen, en `giran`); los otros siete no se ven nunca */
function nombresSK() { const M = SKMEL, L = []; for (let i = 0; i < 9; i++) L.push(M.nueve + .5 + i * (M.anotas - M.nueve - 1.2) / 8); return L; }
function nombreSK(t) { let v = 0; for (const q of nombresSK()) { const d = t - q; if (d > -.12 && d < .6) v = Math.max(v, d < 0 ? 1 + d / .12 : 1 - d / .6); } return v; }
/* LA ETIQUETA del tarro grande: { ski 0…1 (cuánto está tachado «SKI»), merma 0…1 (cuánto está escrito «MERMA») } */
function etiquetaSK(t) { const M = SKMEL; return { ski: b13Tr(t, M.tacha + 1, M.tacha + 1.9), merma: b13Cl((t - M.tacha - 2.5) / 2) }; }
