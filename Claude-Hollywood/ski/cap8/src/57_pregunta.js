/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · director D17 · 57_pregunta.js (prefijo pre / PRE_ · sufijo SK)
   · scenePreguntaSK(t)  SKPRE 499,8–606,4  LA PREGUNTA. Sin música. SKI se pasea por delante de la ventanilla contando sus tres preguntas con los
                         dedos; la Recolectora se apoya, encantada; Pliego abre el acta. Se para ante el frasco de la oreja y pregunta. EL PLANO DE LA
                         ESCENA: desde dentro del despacho, a ras del mostrador, el frasco en la rendija y, encima, detrás del cristal, la máscara que
                         va a contestar (la pregunta se le hace a un frasco y contesta la cara de quien pregunta). Los silencios se sostienen quietos:
                         las pelusas que no respiran (un plano a ras de suelo, solas), la espera en un primer plano vacío.
                         «...Es una respuesta.» queda por escrito en el acta (inserto). La boca abierta, mirar arriba, «Me ha hecho un SKI.».
                         LOS SIETE SEGUNDOS: un solo plano por encima del hombro de la Recolectora, SKI al fondo en la ventanilla con la cabeza baja;
                         en SKPRE.seria a ella se le caen los ojos. Luego el contrato nuevo, dictado andando (uno, dos, tres con los dedos) mientras
                         Pliego lo escribe en la lengua; la pausa de Grímr en un general pequeño; «No quiero contestar.»; la firma y la runa (inserto).
   · scenePedidoSK(t)    SKPED 606,4–642,0  EL PEDIDO. El impreso y el lápiz por la rendija (falso picado del mostrador); SKI escribe (inserto: «Un espejo.»,
                         «De cuerpo entero.»); se ríe y ella no (los dos en el plano); lo lee, lo sella (ADMITIDO), lo mira un segundo de más (primer
                         plano que se acerca); «Al fondo. Con los frascos.»: el fondo del pasillo, los once encendidos y el sitio vacío donde irá el
                         espejo (SKESP); «Presumida.».
   · preTiemposSK()      los instantes finos para la música y el sonido: { SKPRE: {…}, SKPED: {…} } (ficha al final)
   · PRE_SK              los sitios (coordenadas de la nave, vista de fuera de venVentanillaSK, E7). Empiezan donde acaba SKVER (ABO_SK de D16, si está) y
                         acaban así: SKI ante el mostrador, a la izquierda del impreso (PRE_SK.mostrador), el frasco de la oreja donde lo dejó, el impreso
                         ya DENTRO (sellado), Pliego y Brusca en sus sitios, la Recolectora detrás. SKSIT empieza en otro sitio (la nave de los Huecos).
   Igual que 55_pagar.js: el ESTADO del mundo en t (preEstPreSK / preEstPedSK: dónde está cada uno y qué hace) y la LISTA DE PLANOS ([t0, plano, empuje]).
   El plano solo elige la cámara, la vista (fuera / dentro) y los insertos; lo que pasa entre dos cortes casa. Todo es función de t y de las marcas.
   El nombre de antes de SKI no sale en estas escenas.
   ===================================================================== */
/* los sitios: los de D16 (ABO_SK) si están, y lo mío sacado de ellos (así, si D16 mueve el frasco o el impreso, esto le sigue) */
const PRE_ABO_SK = typeof ABO_SK !== 'undefined' ? ABO_SK : {};
const PRE_SK = (() => { const A = PRE_ABO_SK, fr = A.frasco || [974, 96, 1618], pe = A.pedido || [1058, 96, 1638], pl = A.pliego || [898, 1566];
  return { ski: A.ski || [950, 1598], pliego: pl, brusca: A.brusca || [1128, 1500], rec: A.rec || [1110, 1760], frasco: fr, pedido: pe, abaco: A.abaco || [1035, 96, 1684],
    frente: [fr[0] + 16, 1593],                      /* SKI delante del frasco de la oreja (lo tiene delante, a su derecha desde dentro) */
    firma: [pl[0] + 50, 1590],                       /* SKI firmando en la lengua de Pliego */
    mostrador: [pe[0] - 47, 1598],                   /* SKI escribiendo en el impreso (escribeLapiz: el papel a 47 cm por delante) */
    pedidoSKI: [pe[0], 96, pe[2] - 8],               /* el impreso, empujado hacia SKI */
    pedidoDentro: [pe[0] - 6, 96, 1684],             /* el impreso, dentro: lo lee y lo sella */
    lapizDentro: [pe[0] - 30, 96, 1684], lapiz: [pe[0] - 26, 96, 1626], lapizDeja: [pe[0] - 30, 96, 1620] }; })();
const preTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const preEnSK = (t, a, b) => t >= a && t < b;
function prePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano (C[n].c: un encuadre [x, z, ps, yc, sy, cz, cy, tx] o una función (t, P) → encuadre), con el empuje lento hasta el corte */
function preCamSK(t, P, C) { let c0 = C[P.n].c; if (typeof c0 === 'function') c0 = c0(t, P); const c = venCamSK(c0), k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
function preLineaSK(who, t, cola = .25) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function preHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1) - .2) return true; return false; }
function preVeloSK(a, col = '6,5,10') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   LOS PASEOS DE SKI: [t, x, z, dir, modo] (coordenadas de fuera). Entre dos puntos con distinto sitio anda: 'andar', o 'pasea' (dicta contando con los
   dedos; la cuenta la pone preCuentaSK). La cadencia sale de la velocidad del tramo (andar avanza 3,25 px de 2,6 cm cada 0,11 s; pasea, cada 0,14 s),
   así no patina. Un tramo de menos de 10 cm se hace sin andar (un paso). La dirección del punto de llegada vale hasta el siguiente punto.
   ===================================================================== */
let PRE_RUTA_SK = null;
function preRutaSK() { if (PRE_RUTA_SK) return PRE_RUTA_SK; const S = SKPRE, Pd = SKPED, F = PRE_SK.frente, Fi = PRE_SK.firma, M = PRE_SK.mostrador, s0 = PRE_SK.ski;
  const xI = Math.max(PRE_SK.pliego[0] + 58, F[0] - 14), xD = Math.min(PRE_SK.brusca[0] - 70, F[0] + 88);   /* los dos extremos del paseo (entre Pliego y Brusca) */
  return (PRE_RUTA_SK = [
    [S.A, s0[0], s0[1], 1],
    [S.pasea + .1, s0[0], s0[1], 1], [S.pasea + 2.4, xD, 1598, 1, 'andar'],             /* se pasea por delante de la ventanilla: a la derecha… */
    [S.pasea + 2.7, xD, 1598, -1], [S.tres + 2.4, xI, 1596, -1, 'pasea'],                /* …y vuelta, contando: «Tengo tres.» (uno, dos…) */
    [S.tres + 2.7, xI, 1596, 1], [S.ya, xD - 8, 1598, 1, 'pasea'],                       /* (…tres) y otra vez a la derecha: «Has pagado una.» «Ya.» */
    [S.para + .05, xD - 8, 1598, -1], [S.para + 1.7, F[0], F[1], -1, 'andar'],           /* se para delante del frasco de la oreja */
    [S.buena - .1, F[0], F[1], -1], [S.buena + .2, F[0], F[1], 1],                     /* «Vale. Esa ha sido buena.» */
    [S.nuevo + .3, F[0], F[1], 1], [S.nuevo + .55, F[0], F[1], -1],                    /* «Pliego. Contrato nuevo.» */
    [S.dicta + .1, F[0], F[1], 1], [S.uno + 1.7, xD, 1596, 1, 'pasea'],                /* dicta andando: «Uno.» */
    [S.uno + 2.1, xD, 1596, -1], [S.dos + 5.2, xI - 10, 1592, -1, 'pasea'],            /* «Dos.» */
    [S.dos + 5.6, xI - 10, 1592, 1], [S.plaza + 3.4, xD - 25, 1596, 1, 'pasea'],       /* «Tres.» */
    [S.acambio + .3, xD - 25, 1596, 1], [S.acambio + .6, xD - 25, 1596, -1],           /* «¿A cambio de qué?»: se vuelve */
    [S.funciona + .6, xD - 25, 1596, -1], [S.firma - .05, Fi[0], Fi[1], -1, 'andar'],  /* a la lengua de Pliego, a firmar */
    [Pd.A, Fi[0], Fi[1], -1], [Pd.impreso + .1, Fi[0], Fi[1], 1], [Pd.impreso + 1.3, M[0], M[1], 1, 'andar']]); }   /* al impreso */
/* → { x, z, dir, modo (null si está quieto), t0, lento } */
function preSkiPosSK(t) { const R = preRutaSK(); if (t <= R[0][0]) return { x: R[0][1], z: R[0][2], dir: R[0][3], modo: null };
  for (let i = 1; i < R.length; i++) { const a = R[i - 1], b = R[i]; if (t >= b[0] && i < R.length - 1) continue;
    if (t >= b[0]) return { x: b[1], z: b[2], dir: b[3], modo: null };
    const d = Math.hypot(b[1] - a[1], b[2] - a[2]), u = preTSK(t, a[0], b[0]);
    if (d < 10 || !b[4]) return { x: lerp(a[1], b[1], sm(u)), z: lerp(a[2], b[2], sm(u)), dir: a[3], modo: null };
    const v = d / Math.max(.1, b[0] - a[0]), paso = b[4] === 'pasea' ? 3.25 * 2.6 / .14 : 3.25 * 2.6 / .11;
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dir: Math.sign(b[1] - a[1]) || a[3], modo: b[4], t0: a[0], lento: clamp(paso / v, .7, 3.2) }; }
  const L = R[R.length - 1]; return { x: L[1], z: L[2], dir: L[3], modo: null }; }
/* la cuenta de los dedos mientras pasea (1, 2 o 3): «Tengo tres.» (tres) «¿Cuánto me queda?» (uno) «¿Puedo volver a casa?» (dos) «Y la otra.» (tres);
   y el contrato: «Uno.» «Dos.» «Tres.» */
function preCuentaSK(t) { const S = SKPRE;
  if (t < S.dicta) { const u = preTSK(t, S.tres, S.tresE); return u < .19 ? 3 : u < .48 ? 1 : u < .83 ? 2 : 3; }
  return t < S.dos ? 1 : t < S.plaza ? 2 : 3; }
/* la x de SKI suavizada (para que la cámara le siga sin dar tirones): la media de su sitio en el último segundo y medio */
function preSkiXSuaveSK(t, ven = 1.5) { let s = 0; for (let j = 0; j < 6; j++) s += preSkiPosSK(t - ven * j / 5).x; return s / 6; }

/* =====================================================================
   EL REPARTO EN LA VENTANILLA: el estado st (coordenadas de fuera) → todos pintados con la luz del decorado; en la vista de dentro se espeja solo
   st = { ski {x, z, anim, i, u, t0, dir, expr, lento…}, pliego {x?, z?, anim, …, lenguaA? (SKI: la lengua va a su mano)}, brusca, rec {anim, u, t0, dur,
          haciaA [x, alto, z] (fuera)…}, pedido {x, alto, z, que} | null, frasco true | null, lapiz {x, z, rot} | null, pelusas {quietas} }
   ===================================================================== */
function preReparteSK(p_, t, D, st) {
  const B = D.vistaVen === 'dentro', mx = x => B ? -x : x, mz = z => B ? VEN_V_SK.ZB - z : z, m3 = p => [mx(p[0]), p[1], mz(p[2])], md = d => B ? -(d || 1) : (d || 1);
  const pd = D.putDentro(p_), pon = z => z > VEN_V_SK.ZF ? pd : p_, R = {};
  /* el mostrador: el timbre, el cartel del cristal (desde fuera, el de K8), el ábaco, la factura por el suelo de la nave */
  if (typeof papTimbreSK === 'function') papTimbreSK(p_, t, ...D.timbre, {});
  if (!B && typeof papInsertoMundoSK === 'function' && typeof papSitiosSK === 'function') { const S = papSitiosSK(D); papInsertoMundoSK(p_, 'vuelvo', S.papel[0], S.papel[1], S.papel[2], { cm: S.papelCm, rot: S.papelRot }); }
  if (typeof papAbacoSK === 'function') papAbacoSK(pd, t, ...m3(PRE_SK.abaco), {});
  if (typeof papFacturaRuedaSK === 'function') papFacturaRuedaSK(p_, t, { camino: D.factura, putDentro: pd });
  /* la Recolectora, detrás del mostrador (la recorta el hueco de la ventanilla) */
  if (st.rec && typeof rec8SK === 'function') { const [x, z] = [mx(PRE_SK.rec[0]), mz(PRE_SK.rec[1])], q = { ...st.rec };
    if (q.haciaA) { q.haciaM = m3(q.haciaA); delete q.haciaA; }
    R.rec = rec8SK(pd, t, x, z, { ...D.opcSK(x, z), y: 0, k: .6, chistera: false, ...q, dir: md(-1) }); }
  /* SKI (ski8SK: la vaina, la oreja de éter) */
  if (st.ski) { const q = { ...st.ski }, x = mx(q.x), z = mz(q.z); delete q.x; delete q.z;
    const w = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q, dir: md(q.dir) }; if (!w.expr) delete w.expr;
    R.ski = (typeof ski8SK === 'function' ? ski8SK : skiSK)(p_, t, x, z, w); }
  /* Pliego (con la lengua hasta la mano de SKI cuando firma) y Brusca */
  for (const id of ['pliego', 'brusca']) if (st[id]) { const q = { ...st[id] }, x = mx(q.x ?? PRE_SK[id][0]), z = mz(q.z ?? PRE_SK[id][1]); delete q.x; delete q.z;
    const w = { ...D.opcSK(x, z), ...q, dir: md(q.dir) };
    if (id === 'pliego' && q.aSki && R.ski && typeof pliegoLenguaSK === 'function') { const m = R.ski.manoI || R.ski.mano || [x + 40, 80, z]; delete w.aSki; R[id] = pliegoLenguaSK(p_, t, x, z, [m[0], m[1] - 4, m[2]], { ...w, y: 0 }); }
    else R[id] = monstruoSK(p_, t, id, x, z, w); }
  /* el impreso del pedido, tumbado en el mostrador (desde dentro, del revés) */
  if (st.pedido && typeof papInsertoPlanoSK === 'function') { const P = st.pedido, p = m3([P.x, P.alto ?? 96, P.z]); papInsertoPlanoSK(pon(P.z), 'pedido', p[0], p[1], p[2], { cm: .1, rot: B ? Math.PI : 0, que: P.que || { blanco: true } }); }
  /* el frasco de la oreja (K8): en el mostrador, donde lo dejó SKI; lleno, tapado y etiquetado (sus marcas son las de SKVER) */
  if (st.frasco && typeof papFrascoOrejaSK === 'function') { const F = PRE_SK.frasco, p = m3(F); R.frasco = papFrascoOrejaSK(pon(F[2]), t, p[0], p[1], p[2], st.frasco === 'luz' ? { luz: 1, cm: .125 } : {}); }
  /* el lápiz de la Recolectora */
  if (st.lapiz && typeof papLapizSK === 'function') { const L = st.lapiz, p = m3([L.x, 96, L.z]); papLapizSK(pon(L.z), t, p[0], p[1] + .4, p[2], { rot: (L.rot ?? 0) + (B ? Math.PI : 0), dir: B ? -1 : 1 }); }
  if (st.pelusas !== false) prePelusasSK(p_, t, D, st.pelusas || {});
  return R; }
/* las pelusas de la ratonera de debajo del mostrador (D.bajos): cada una se asoma, mira y se esconde, en bucle. o.quietas: todas fuera, sin respirar,
   con los ojos como platos (los silencios: el tiempo se para para ellas); o.fuera: las de la ratonera, sentadas delante (el plano de las pelusas) */
function prePelusasSK(put_, t, D, o) { if (typeof huePelusaSK !== 'function' || !D.bajos) return;
  const B = D.vistaVen === 'dentro';
  D.bajos.forEach((p, i) => { const per = 6.5 + hsh(i, 21) * 5, ph = ((t + hsh(i, 22) * per) % per) / per;
    if (o.quietas) { if (B) return; const tf = o.quietas; huePelusaSK(put_, tf, p[0] + (i === 3 ? 10 : (i - 1) * 4), p[2] - 6 - (i % 2) * 5, { tam: 1 + (i % 2), sem: 30 + i, ojos: 's', sq: 0, mira: i === 3 ? 1 : i === 2 ? -1 : 0, y: 0 }); return; }
    let u = ph < .5 ? (ph < .08 ? sm(ph / .08) : ph > .42 ? 1 - sm((ph - .42) / .08) : 1) : 0; if (u <= 0) return;
    huePelusaSK(put_, t, p[0], p[2], { anim: 'asoma', u, tam: 1 + (i % 2), sem: 30 + i, y: Math.max(0, p[1] - 70), mira: Math.sin(t * .6 + i) > 0 ? 1 : -1, sale: 9 }); }); }
/* la ventanilla con su reparto y la cámara del plano; dentro: el contraplano (vista 'dentro'); extra(p_, t, D, R) pinta además */
function preVentanaSK(t, cam, dentro, st, extra) { camSet(cam); let R = {};
  /* las motas del haz se pintan en cuadraditos (almMotasSK): con la cámara a menos de ~4 m del cristal salen motas cálidas enormes; se apagan */
  venVentanillaSK(put, t, { vista: dentro ? 'dentro' : 'fuera', timbre: false, papel: !!dentro, motas: dentro ? 1 : clamp((1330 - CAM.z) / 250), items: (p_, tt, D) => { R = preReparteSK(p_, tt, D, st); R.D = D; if (extra) extra(p_, tt, D, R); } });
  return R; }
/* la cara de SKI según su línea (si el estado no dice otra) */
function preCaraSKI(t, k) { if (k.expr) return k; const d = preLineaSK('ski', t, .35); if (d && d.face && d.face.expr) k.expr = d.face.expr; return k; }

/* =====================================================================
   ESCENA 6 · LA PREGUNTA (SKPRE)
   ===================================================================== */
function preEstPreSK(t) { const S = SKPRE, st = { frasco: true, pedido: { x: PRE_SK.pedido[0], z: PRE_SK.pedido[2] }, pelusas: {} };
  /* SKI: dónde está (los paseos) y qué hace */
  const P = preSkiPosSK(t), k = { x: P.x, z: P.z, dir: P.dir, anim: 'reposo' };
  if (P.modo === 'andar') { k.anim = 'andar'; k.t0 = P.t0; k.lento = P.lento; }
  else if (P.modo === 'pasea') { const T = .14 * P.lento, fi = Math.floor(Math.max(0, t - P.t0) / T) % 8; k.anim = 'pasea'; k.i = (preCuentaSK(t) - 1) * 8 + fi; }
  else if (preEnSK(t, S.para + 1.7, S.pierdan)) k.expr = 'abajo';                                      /* mira el frasco: la pregunta, el silencio */
  else if (preEnSK(t, S.pierdan, S.noes)) k.expr = t < S.espera + .4 ? 'neutro' : 'abajo';              /* la respuesta; espera: no hay más */
  else if (preEnSK(t, S.pliego, S.bocaabierta)) k.expr = t < S.pliegoE + .3 ? 'alarma' : 'neutro';
  else if (preEnSK(t, S.bocaabierta, S.unski)) { k.anim = 'mudo'; k.u = preTSK(t, S.bocaabierta, S.unski - .1); }   /* la boca abierta; mira a Pliego; arriba, a la máscara */
  else if (preEnSK(t, S.aprendido, S.calla)) k.expr = 'punto';
  else if (preEnSK(t, S.calla, S.buena)) { k.anim = 'calla'; k.t0 = S.calla; }                              /* LOS SIETE SEGUNDOS: quieto, la cabeza baja; respira */
  else if (preEnSK(t, S.buena, S.nuevo)) k.expr = t < S.buena + .5 ? 'abajo' : 'triste';
  else if (preEnSK(t, S.acambio, S.ono)) k.expr = 'neutro';
  else if (preEnSK(t, S.calla2, S.presupuesto)) k.expr = t < S.calla2 + 1.2 ? 'neutro' : 'abajo';
  else if (preEnSK(t, S.pausa, S.noquiero)) k.expr = 'neutro';
  else if (preEnSK(t, S.noquiero, S.funciona)) k.expr = t < S.noquieroE ? 'punto' : 'sarcasmo';
  else if (preEnSK(t, S.firma - .05, S.END + 1)) { k.anim = 'firma'; k.t0 = S.firma - .05; }
  st.ski = preCaraSKI(t, k);
  /* Pliego: el acta (la abre, espera con la pluma, apunta la pregunta, la respuesta y «Es una respuesta.»); el contrato nuevo en la lengua; la firma */
  const p = { anim: preHablaSK('pliego', t) ? 'hablar' : 'reposo', dir: 1 };
  if (preEnSK(t, S.acta, S.acta + 1.12)) { p.anim = 'acta'; p.t0 = S.acta; }
  else if (preEnSK(t, S.acta + 1.12, S.dicta)) { const esc = preEnSK(t, S.acta + 1.12, S.acta + 5) || preEnSK(t, S.paraque + .1, S.paraque + 1.5) || preEnSK(t, S.pierdan + .1, S.pierdan + 1.5) || preEnSK(t, S.sies, S.sies + 1.3);
    p.anim = esc ? 'escribe' : 'pluma'; if (preEnSK(t, S.malpreguntado, S.malpreguntadoE - .2)) p.anim = 'hablar'; if (preEnSK(t, S.quienes, S.quienesE - .1)) p.anim = 'hablar'; }
  else if (preEnSK(t, S.dicta, S.acambio)) { p.anim = 'escribir'; p.t0 = S.dicta; p.lengua = 1; p.escrito = preTSK(t, S.uno, S.plazaE); }
  else if (preEnSK(t, S.acambio, S.funciona + .6)) { p.anim = 'reposo'; p.lengua = .5; }
  else if (t >= S.funciona + .6) { p.anim = 'contrato'; p.t0 = S.funciona + .6; p.aSki = true; p.firma = preTSK(t, S.firma + .25, S.firma + 1.5); }
  if (preEnSK(t, S.calla, S.buena)) p.expr = 'abajo';
  st.pliego = p;
  /* Brusca, tumbada; en el silencio levanta la cabeza (no hace nada más) */
  st.brusca = { anim: 'tumbada', dir: -1 };
  /* la Recolectora: se apoya, encantada; en SKPRE.seria deja de sonreír */
  const r = { anim: preHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  if (preEnSK(t, S.apoya, S.seria)) r.anim = 'apoyada';
  else if (preEnSK(t, S.seria, S.dicta)) r.anim = 'seria';
  else if (t >= S.firma - .4) r.anim = 'apoyada';
  st.rec = r;
  /* las pelusas: en el silencio de la pregunta y en los siete segundos, quietas y sin respirar */
  if (preEnSK(t, S.silencio, S.pierdanE)) st.pelusas = { quietas: S.silencio + .3 };
  else if (preEnSK(t, S.calla, S.buena + .4)) st.pelusas = { quietas: S.calla + .3 };
  return st; }
let PRE_PRE_K_SK = null;
function prePrePlanosSK() { const S = SKPRE; return PRE_PRE_K_SK || (PRE_PRE_K_SK = [
  [S.A, 'abre', 1.03], [S.pasea, 'paseo', 1], [S.pagadouna, 'pliego', 1.03], [S.ya, 'skiC', 1.03], [S.para + .15, 'llega', 1.02],
  [S.paraque - .5, 'pregunta', 1.05], [S.silencio + 1.3, 'pelusas', 1.02], [S.silencio + 3.4, 'pregunta2', 1.03], [S.espera, 'espera', 1.04],
  [S.sies, 'insActa', 1], [S.pliego, 'dosPliego', 1.02], [S.malpreguntado + 2.4, 'pliegoC', 1.04], [S.bocaabierta, 'mudo', 1.03], [S.aprendido, 'mascara', 1.04],
  [S.calla, 'calla', 1.09], [S.buena, 'contra', 1.03], [S.nuevo + .2, 'tres', 1.02], [S.dicta, 'dicta', 1], [S.dos + 2.3, 'pliegoEscribe', 1.03],
  [S.plaza - .4, 'dicta2', 1], [S.acambio, 'skiD', 1.03], [S.calla2, 'contraD', 1.03], [S.presupuesto, 'skiD', 1.03], [S.pausa, 'general', 1.02],
  [S.noquiero, 'mascaraD', 1.03], [S.funciona, 'firma', 1.03], [S.firma + 1.1, 'insContrato', 1]]); }
/* las cámaras: venEncSK(cámara x, alto, z, punto x, alto, z, escala, sx, sy) (E7: el punto queda en (sx, sy) de pantalla, en unidades de 720 desde el
   centro, con «escala» unidades por cm a su profundidad); las de dentro, en las coordenadas espejadas (xB = −x, zB = 1560 − z). La cara de SKI está a
   unos 124 cm; el frasco, de 96 a 111. pos: dónde va el bocadillo (.3 abajo, .7 arriba: lo contrario de donde quede la cara) */
const PRE_CAMS_SK = (() => { const S = PRE_SK, F = S.frente, fr = S.frasco, pl = S.pliego, Fi = S.firma, M = S.mostrador, R = S.rec, pe = S.pedido;
  const skiC = (t, esc = 6.2, dx = 60, sx = -70) => { const P = preSkiPosSK(t); return venEncSK(P.x + dx, 140, 1400, P.x, 124, P.z, esc, sx, -58); };
  return {
    abre: { c: venEncSK(fr[0] + 40, 126, 1370, fr[0] + 6, 118, 1600, 4.3, -30, -50), pos: .3 },
    llega: { c: venEncSK(fr[0] + 40, 126, 1370, fr[0] + 6, 118, 1600, 4.3, -30, -50), pos: .3 },
    paseo: { c: t => { const x = preSkiXSuaveSK(t); return venEncSK(x + 40, 136, 1260, x, 116, 1598, 3.3, 0, -40); }, pos: .3 },
    pliego: { c: venEncSK(pl[0] - 20, 70, 1360, pl[0] + 20, 66, pl[1], 3.4, -40, 60), pos: .7 },
    skiC: { c: t => skiC(t), pos: .3 },
    /* a ras de la rendija: el frasco de la oreja, enorme, delante; detrás, la cara que va a contestar */
    pregunta: { c: venEncSK(-F[0], 118, -88, -fr[0], 103, 1560 - fr[2], 15, 170, 232), dentro: true, pos: .7 },
    pregunta2: { c: venEncSK(-F[0], 118, -88, -fr[0], 103, 1560 - fr[2], 16.5, 176, 246), dentro: true, pos: .7 },
    pelusas: { c: venEncSK(1096, 14, 1548, 1056, 9, 1634, 10.5, 20, 110), pos: .7 },
    espera: { c: venEncSK(F[0], 136, 1420, F[0], 124, F[1], 7.6, 0, -34), pos: .3 },
    insActa: { c: venEncSK(pl[0] - 20, 70, 1360, pl[0] + 20, 66, pl[1], 3.4, -40, 60), pos: .7 },
    dosPliego: { c: venEncSK((pl[0] + F[0]) / 2, 104, 1250, (pl[0] + F[0]) / 2, 96, 1585, 2.9, 0, 30), pos: .7 },
    pliegoC: { c: venEncSK(pl[0] - 10, 64, 1410, pl[0] + 4, 56, pl[1], 6.6, 84, 90), pos: .7 },
    mudo: { c: t => skiC(t, 6.4, 50, -60), pos: .3 },
    mascara: { c: venEncSK(F[0] + 16, 136, 1470, F[0], 124, F[1], 9.6, -10, 30), pos: .7 },
    calla: { c: venEncSK(-F[0] + 74, 146, -330, -F[0], 124, 1560 - F[1], 5.0, 190, 0), dentro: true, pos: .3 },
    contra: { c: venEncSK(-F[0] - 6, 150, -176, -F[0] - 8, 120, 1560 - F[1] - 12, 6.0, 0, -56), dentro: true, pos: .3 },
    tres: { c: venEncSK((pl[0] + S.brusca[0]) / 2, 128, 1120, (pl[0] + S.brusca[0]) / 2 - 10, 112, 1600, 2.3, 0, 30), pos: .7 },
    dicta: { c: t => { const x = preSkiXSuaveSK(t, 2.2); return venEncSK(x + 10, 136, 1150, x, 108, 1594, 2.6, 0, -40); }, pos: .3 },
    dicta2: { c: t => { const x = preSkiXSuaveSK(t, 1.6); return venEncSK(x + 40, 140, 1300, x, 120, 1594, 3.8, -10, -58); }, pos: .3 },
    pliegoEscribe: { c: venEncSK(pl[0] - 10, 74, 1390, pl[0] + 20, 50, pl[1], 3.1, -90, 170), pos: .7 },
    skiD: { c: t => skiC(t), pos: .3 },
    contraD: { c: t => { const P = preSkiPosSK(t); return venEncSK(-P.x - 6, 152, -176, -P.x - 8, 120, 1560 - P.z - 12, 5.8, 0, -56); }, dentro: true, pos: .3 },
    general: { c: venEncSK(1000, 175, 640, 1000, 120, 1600, 1.05, 0, -40), pos: .3 },
    mascaraD: { c: t => { const P = preSkiPosSK(t); return venEncSK(P.x + 16, 136, 1470, P.x, 124, P.z, 8.2, -10, 40); }, pos: .7 },
    firma: { c: venEncSK(Fi[0] - 10, 100, 1320, Fi[0] - 12, 86, 1580, 3.6, -10, -20), pos: .3 },
    insContrato: { c: venEncSK(Fi[0] - 10, 100, 1320, Fi[0] - 12, 86, 1580, 3.6, -10, 30), pos: .7 },
    /* el pedido */
    picado: { c: venEncSK(pe[0] - 10, 245, 1400, pe[0] - 34, 96, 1634, 4.6, 40, 120), pos: .7 },
    contraP: { c: venEncSK(-M[0] - 6, 152, -180, -M[0] - 8, 120, 1560 - M[1] - 12, 5.2, 30, -56), dentro: true, pos: .3 },
    contraP2: { c: venEncSK(-M[0] - 6, 152, -176, -M[0] - 8, 120, 1560 - M[1] - 12, 6.0, 0, -56), dentro: true, pos: .3 },
    insPedido: { c: venEncSK(-M[0] - 26, 134, -180, -M[0] - 20, 116, 1560 - M[1], 5.0, 30, 0), dentro: true, pos: .7 },
    skiP: { c: venEncSK(M[0] + 60, 140, 1400, M[0], 124, M[1], 6.2, -70, -58), pos: .3 },
    dosRec: { c: venEncSK(M[0] - 40, 132, 1270, M[0] + 40, 130, 1650, 2.9, 0, -10), pos: .7 },
    rieC: { c: venEncSK(M[0] + 20, 138, 1390, M[0] + 34, 126, 1610, 5.6, 0, -30), pos: .7 },
    recSella: { c: venEncSK(-R[0] + 170, 180, -330, -pe[0] + 6, 100, -124, 4.4, 20, 70), dentro: true, pos: .3 },
    insSello: { c: venEncSK(-R[0] + 170, 180, -330, -pe[0] + 6, 100, -124, 4.4, 20, 70), dentro: true, pos: .7 },
    recMira: { c: venEncSK(R[0] - 80, 215, 1440, R[0] - 45, 140, R[1], 5.6, 0, -10), pos: .3 },
    fondo: { c: VEN_ENC_SK.fondo.general, pasillo: true, pos: .3 },
    skiFin: { c: venEncSK(M[0] + 60, 140, 1400, M[0], 124, M[1], 6.2, -70, -58), pos: .3 } }; })();
const PRE_PRE_CAM_SK = PRE_CAMS_SK, PRE_PED_CAM_SK = PRE_CAMS_SK;
function scenePreguntaSK(t) { const S = SKPRE, P = prePlanoSK(t, prePrePlanosSK()), n = P.n, C = PRE_PRE_CAM_SK[n], st = preEstPreSK(t);
  /* el plano de las pelusas, a ras de suelo: SKI queda a medio metro de la cámara y sale como un borrón marrón y gris arriba a la izquierda: fuera */
  if (n === 'pelusas') st.ski = null; if (n === 'pregunta' || n === 'pregunta2') st.frasco = 'luz';
  preVentanaSK(t, preCamSK(t, P, PRE_PRE_CAM_SK), !!C.dentro, st);
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (C.pos ?? .3);
  const e = preTSK(t, P.a, P.a + .2);
  /* el acta: «...Es una respuesta.» queda por escrito */
  if (n === 'insActa') { preVeloSK(.55 * e); papInsertoPintaSK('acta8', { x: .5, y: .57 + .02 * (1 - e), esc: 2.3, rot: -.02, a: e, que: papTiemposSK(t).acta }); }
  /* el contrato nuevo: la firma de SKI (ya puesta) y la runa que sale sola, un poco más deprisa que la primera vez */
  if (n === 'insContrato') { preVeloSK(.55 * e); papInsertoPintaSK('contrato8', { x: .5, y: .56 + .02 * (1 - e), esc: 2.1, rot: .015, a: e, que: { ...papTiemposSK(t).contrato2, firma: 1 } }); }
  }

/* =====================================================================
   ESCENA 7 · EL PEDIDO (SKPED)
   ===================================================================== */
function preEstPedSK(t) { const S = SKPED, A = PRE_SK, st = { frasco: true, pelusas: {} };
  const P = preSkiPosSK(t), k = { x: P.x, z: P.z, dir: P.dir, anim: 'reposo' };
  if (P.modo === 'andar') { k.anim = 'andar'; k.t0 = P.t0; k.lento = P.lento; }
  else if (preEnSK(t, S.lapiz + .8, S.escribe)) { k.anim = 'escribeLapiz'; k.i = 0; }                       /* coge el lápiz; «Dicta.» con la punta en el papel */
  else if (preEnSK(t, S.escribe, S.cabeza)) { k.anim = 'escribeLapiz'; k.t0 = S.escribe; }                   /* «Un espejo.» */
  else if (preEnSK(t, S.cabeza, S.todoesto)) k.expr = 'alarma';
  else if (preEnSK(t, S.cuerpoentero, S.nocuerpo)) k.expr = 'punto';
  else if (preEnSK(t, S.prisaE - .3, S.rie)) k.expr = 'neutro';
  else if (preEnSK(t, S.rie, S.escribe2)) { k.anim = 'rie'; k.t0 = S.rie; }                                  /* se ríe */
  else if (preEnSK(t, S.escribe2, S.escribe2 + 1.6)) { k.anim = 'escribeLapiz'; k.t0 = S.escribe2; }         /* «De cuerpo entero.» */
  else if (preEnSK(t, S.sella, S.donde)) k.expr = t < S.mira + 1.2 ? 'neutro' : 'punto';
  st.ski = preCaraSKI(t, k);
  /* el impreso: empujado hacia SKI; escrito (K8: papTiemposSK.pedido); dentro, leído y sellado (ADMITIDO) */
  const pq = papTiemposSK(t).pedido, ui = sm(preTSK(t, S.impreso, S.impreso + .8)), ud = sm(preTSK(t, S.sella - .9, S.sella - .3));
  st.pedido = { x: lerp(lerp(A.pedido[0], A.pedidoSKI[0], ui), A.pedidoDentro[0], ud), z: lerp(lerp(A.pedido[2], A.pedidoSKI[2], ui), A.pedidoDentro[2], ud), que: { blanco: false, u: pq.u, sello: pq.sello } };
  /* el lápiz: lo pasa por la rendija; SKI lo coge (en la mano no se pinta: lo lleva escribeLapiz); lo deja al acabar */
  const ul = sm(preTSK(t, S.lapiz, S.lapiz + .7));
  if (t < S.lapiz + .8) st.lapiz = { x: lerp(A.lapizDentro[0], A.lapiz[0], ul), z: lerp(A.lapizDentro[2], A.lapiz[2], ul), rot: .3 };
  else if (t >= S.escribe2 + 1.7) st.lapiz = { x: A.lapizDeja[0], z: A.lapizDeja[2], rot: -.2 };
  /* la Recolectora: empuja el impreso y el lápiz; mira (encantada) cómo escribe; no se ríe; lo recoge, lo lee, lo sella; lo mira a él un segundo de más */
  const r = { anim: preHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  if (preEnSK(t, S.impreso - .3, S.impreso + 1.1)) { r.anim = 'impreso'; r.u = Math.min(preTSK(t, S.impreso - .3, S.impreso + .5) * .99 + .01, 1 - preTSK(t, S.impreso + .7, S.impreso + 1.1)); r.haciaA = [A.pedidoSKI[0] + 8, 97, A.pedidoSKI[2]]; }
  else if (preEnSK(t, S.lapiz - .2, S.lapiz + 1.1)) { r.anim = 'impreso'; r.u = Math.min(preTSK(t, S.lapiz - .2, S.lapiz + .6) * .99 + .01, 1 - preTSK(t, S.lapiz + .7, S.lapiz + 1.1)); r.haciaA = [A.lapiz[0] + 6, 97, A.lapiz[2]]; }
  else if (preEnSK(t, S.dicta, S.rie)) r.anim = 'apoyada';
  else if (preEnSK(t, S.rie, S.sella - 1.2)) r.anim = 'seria';                                                     /* él se ríe; ella no */
  else if (preEnSK(t, S.sella - 1.2, S.sella - .54)) { r.anim = 'impreso'; r.u = Math.min(preTSK(t, S.sella - 1.2, S.sella - .9) * .99 + .01, 1 - preTSK(t, S.sella - .8, S.sella - .54)); r.haciaA = [A.pedidoSKI[0] + 8, 97, A.pedidoSKI[2]]; }
  else if (preEnSK(t, S.sella - .54, S.sella + .9)) { r.anim = 'sella'; r.t0 = S.sella - .54; r.dur = 1.2; r.haciaA = [A.pedidoDentro[0], 98, A.pedidoDentro[2]]; }
  else if (preEnSK(t, S.mira, S.donde)) r.anim = 'mira';                                                           /* un segundo de más */
  else if (t >= S.presumida) r.anim = 'seria';
  st.rec = r;
  /* Pliego levanta acta de esto también (escribe cuando SKI escribe); Brusca, tumbada */
  const p = { anim: 'pluma', dir: 1 }; if (preEnSK(t, S.escribe, S.cabeza) || preEnSK(t, S.escribe2, S.escribe2 + 1.6) || preEnSK(t, S.sella, S.sella + 1.2)) p.anim = 'escribe';
  st.pliego = p; st.brusca = { anim: 'tumbada', dir: -1 };
  return st; }
let PRE_PED_K_SK = null;
function prePedPlanosSK() { const S = SKPED; return PRE_PED_K_SK || (PRE_PED_K_SK = [
  [S.A, 'picado', 1.04], [S.dicta, 'contraP', 1.03], [S.escribe + .1, 'insPedido', 1], [S.cabeza, 'skiP', 1.03], [S.nocuerpo, 'contraP2', 1.03],
  [S.prisa, 'dosRec', 1.03], [S.rie - .1, 'rieC', 1.04], [S.escribe2 + .1, 'insPedido', 1], [S.sella - .5, 'recSella', 1.02], [S.sella + .25, 'insSello', 1], [S.mira, 'recMira', 1.12],
  [S.alfondo, 'fondo', 1.07], [S.presumida - .25, 'skiFin', 1.04]]); }
function scenePedidoSK(t) { const S = SKPED, P = prePlanoSK(t, prePedPlanosSK()), n = P.n, C = PRE_PED_CAM_SK[n];
  if (C.pasillo) { /* «Al fondo. Con los frascos.»: el fondo del pasillo, los once encendidos y, al final, el sitio (vacío) donde irá el espejo */
    camSet(preCamSK(t, P, PRE_PED_CAM_SK)); venFondoSK(put, t, { espejo: false, items: () => {} }); }
  else preVentanaSK(t, preCamSK(t, P, PRE_PED_CAM_SK), !!C.dentro, preEstPedSK(t));
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (C.pos ?? .3);
  const e = preTSK(t, P.a, P.a + .2);
  if (n === 'insPedido') { preVeloSK(.5 * e); papInsertoPintaSK('pedido', { x: .5, y: .57 + .02 * (1 - e), esc: 2.6, rot: -.02, a: e, que: { blanco: false, ...papTiemposSK(t).pedido } }); }
  if (n === 'insSello') { preVeloSK(.5 * e); papInsertoPintaSK('pedido', { x: .5, y: .57 + .02 * (1 - e), esc: 2.6, rot: .02, a: e, que: { blanco: false, ...papTiemposSK(t).pedido } }); } }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (C8): preTiemposSK() → { SKPRE: {…}, SKPED: {…} } (segundos de película)
   SKPRE (sin música: solo el aire del almacén y estos sonidos): pasos [[t0, t1, ritmo (s por paso)]…] (los paseos de SKI) · acta (Pliego abre el libro) ·
          pluma [[t0, t1]…] (Pliego escribe en el acta) · silencios [[t0, t1]…] (los largos: la pregunta, la espera, los siete segundos, la pausa) ·
          grieta (la grieta del bocadillo crece) · lengua [t0, t1] (Pliego escribe el contrato en la lengua) · lenguaFuera (desenrolla la lengua con el
          contrato hacia la mano de SKI) · firma [t0, t1] · runa (aparece sola)
   SKPED: impreso (el impreso se arrastra hacia SKI) · lapiz [t0, t1] (el lápiz cruza la rendija) · coge (SKI lo coge) · escribe [t0, t1] · escribe2 [t0, t1]
          · rie [t0, t1] · recoge (el impreso vuelve dentro) · sello (el golpe de ADMITIDO) · deja (SKI deja el lápiz) · fondo (corte al pasillo) · vuelve
   ===================================================================== */
function preTiemposSK() { const S = SKPRE, Pd = SKPED, r = v => +v.toFixed(2), R = preRutaSK(), pasos = [];
  for (let i = 1; i < R.length; i++) if (R[i][4]) { const a = R[i - 1], b = R[i], d = Math.hypot(b[1] - a[1], b[2] - a[2]), v = d / Math.max(.1, b[0] - a[0]), paso = b[4] === 'pasea' ? 3.25 * 2.6 / .14 : 3.25 * 2.6 / .11;
    const T = (b[4] === 'pasea' ? .14 : .11) * clamp(paso / v, .7, 3.2); pasos.push([r(a[0]), r(b[0]), r(T * 4)]); }
  return { SKPRE: { pasos, acta: r(S.acta + .3), pluma: [[r(S.acta + 1.12), r(S.acta + 5)], [r(S.paraque + .1), r(S.paraque + 1.5)], [r(S.pierdan + .1), r(S.pierdan + 1.5)], [r(S.sies), r(S.sies + 1.3)]],
      silencios: [[r(S.paraqueE), r(S.pierdan)], [r(S.pierdanE), r(S.noes)], [r(S.aprendidoE), r(S.buena)], [r(S.presupuestoE), r(S.noquiero)]], grieta: r(S.pierdan),
      lengua: [r(S.dicta), r(S.acambio)], lenguaFuera: r(S.funciona + .6), firma: [r(S.firma), r(S.firma + 1.5)], runa: r(S.runa) },
    SKPED: { impreso: r(Pd.impreso + .1), lapiz: [r(Pd.lapiz), r(Pd.lapiz + .7)], coge: r(Pd.lapiz + .8), escribe: [r(Pd.escribe), r(Pd.cabeza)], escribe2: [r(Pd.escribe2), r(Pd.escribe2 + 1.6)],
      rie: [r(Pd.rie), r(Pd.escribe2)], recoge: r(Pd.sella - .6), sello: r(Pd.sella), deja: r(Pd.escribe2 + 1.7), fondo: r(Pd.alfondo), vuelve: r(Pd.presumida - .25) } }; }
