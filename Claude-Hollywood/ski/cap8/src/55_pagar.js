/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · director D16 · 55_pagar.js (prefijo abo / ABO_ · sufijo SK)
   · scenePagarSK(t)  SKABO 353,5–464,4  PAGAR. La ventanilla. El ábaco de frascos; «Total...» y el papel que gira hacia SKI (el público ve
                       primero el reverso); la lengua de Pliego que se cae; «pago en especie» y el hambre educadísima; las dos bolsas de Brann
                       volcadas en el mostrador; la moneda mordida (inserto); las tres pilas y las tres últimas; PAGADO (inserto); el impreso del
                       dos por ciento; «De usted.»; el silencio; el impreso, el pasillo y el contrato; elegir: las manos, los pies, la cara por
                       debajo de la máscara; «La oreja izquierda.»
   · sceneVerloSK(t)  SKVER 464,4–499,8  VERLO. Un plano quieto y cerrado: la cabeza que gira, el hilo negro por el cuello, el chasquido casi
                       educado. Después, el mostrador desde arriba: la Recolectora desliza un frasco vacío por la rendija y SKI lo ve llenarse
                       solo (lo rosa, la tapa, la etiqueta «Oreja izq.», inserto); lo coge, le da la vuelta (el reverso: tapado por el cristal
                       gordo y su pulgar), lo deja con muchísimo cuidado. «Están aquí. Todas.»
   Todos los planos son de fuera (la vista 'dentro' queda en aboReparteSK por si hace falta: lo espeja solo). SKI se pone a la izquierda del
   hueco, de perfil hacia la derecha, y la Recolectora (cara en x ≈ 1015…1050) en la mitad derecha: así ninguno tapa al otro.
   · aboTiemposSK()   los instantes finos para la música: { SKABO: {…}, SKVER: {…} } (ver la ficha al final)
   · ABO_SK           los sitios (coordenadas de la nave, vista de fuera de venVentanillaSK, E7) con que acaban estas escenas: SKPRE empieza aquí
                       (SKI ante el mostrador, el frasco de la oreja en el mostrador junto al impreso, la Recolectora detrás).
   Cada escena: el ESTADO del mundo en t (aboEstAboSK / aboEstVerSK: dónde está cada uno y qué hace) y la LISTA DE PLANOS ([t0, plano, empuje])
   con su cámara; el plano solo elige la cámara, la vista (fuera / dentro) y los insertos, así lo que pasa entre dos cortes casa.
   Todo es función de t y de las marcas de 07_dialogos.js. El nombre de antes de SKI no se escribe aquí: en el inserto del frasco lo tapan el
   cristal gordo (lo deforma) y el pulgar de éter de SKI.
   ===================================================================== */
const ABO_SK = {
  ski: [935, 1598], pliego: [885, 1562], brusca: [1128, 1500], rec: [1110, 1760],
  monedas: [978, 96, 1624], pilas: [[-6, 21], [2, 24], [10, 21]], lleva: [0, 14],
  pedido: [1058, 96, 1638], pedidoDentro: [1058, 96, 1684], frasco: [977, 96, 1619], frascoDentro: [985, 96, 1692],
  hoja: [990, 140, 1680], abaco: [1035, 96, 1684] };
const aboTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const aboEnSK = (t, a, b) => t >= a && t < b;
function aboPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano (C[n].c: un encuadre [x, z, ps, yc, sy, cz, cy, tx] o una función (t, P)), con un empuje lento hasta el corte */
function aboCamSK(t, P, C) { let c0 = C[P.n].c; if (typeof c0 === 'function') c0 = c0(t, P); const c = venCamSK(c0), k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
function aboHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1) - .2) return true; return false; }
function aboVeloSK(a, col = '6,5,10') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   EL REPARTO EN LA VENTANILLA: un estado st (coordenadas de fuera, A) → todos pintados con la luz del decorado; en la vista de dentro se espeja solo
   st = { ski {anim, u, t0, dir, expr…}, pliego, brusca, rec {anim, u, t0, dur, haciaA [x, alto, z] (A)…}, hoja {giro, y} | null,
          monedas {boca?} | null, moneda (la mordida en el seudópodo: true) , pedido {x, alto, z} | null, frasco {x, alto, z, …opciones} | null, pelusas }
   ===================================================================== */
function aboReparteSK(p_, t, D, st) {
  const B = D.vistaVen === 'dentro', mx = x => B ? -x : x, mz = z => B ? VEN_V_SK.ZB - z : z, m3 = p => [mx(p[0]), p[1], mz(p[2])], md = d => B ? -(d || 1) : (d || 1);
  const pd = D.putDentro(p_), pon = z => z > VEN_V_SK.ZF ? pd : p_, R = {};
  /* el mostrador: el timbre (K8), el cartel del cristal (desde fuera, el de K8; desde dentro, el reverso de E7), el ábaco y la factura por el suelo */
  if (typeof papTimbreSK === 'function') papTimbreSK(p_, t, ...D.timbre, {});
  if (!B && typeof papInsertoMundoSK === 'function') { const S = papSitiosSK(D); papInsertoMundoSK(p_, 'vuelvo', S.papel[0], S.papel[1], S.papel[2], { cm: S.papelCm, rot: S.papelRot }); }
  if (typeof papAbacoSK === 'function') papAbacoSK(pd, t, ...m3(ABO_SK.abaco), {});
  if (typeof papFacturaRuedaSK === 'function') papFacturaRuedaSK(p_, t, { camino: D.factura, putDentro: pd });
  /* la Recolectora, detrás del mostrador (recortada por el hueco de la ventanilla) */
  if (st.rec && typeof rec8SK === 'function') { const [x, z] = [mx(ABO_SK.rec[0]), mz(ABO_SK.rec[1])], q = { ...st.rec };
    if (q.haciaA) { q.haciaM = m3(q.haciaA); delete q.haciaA; }
    R.rec = rec8SK(pd, t, x, z, { ...D.opcSK(x, z), y: 0, k: .6, chistera: false, ...q, dir: md(-1) }); }
  /* el papel de la cuenta: de pie detrás del cristal; giro 0 = de cara a ella, 1 = de cara a SKI (papFacturaHojaSK cuenta el giro desde la cámara) */
  if (st.hoja && typeof papFacturaHojaSK === 'function') { const h = st.hoja, g = h.giro ?? 0, y = h.y ?? ABO_SK.hoja[1];
    if (y > 60) R.hoja = papFacturaHojaSK(pd, t, mx(ABO_SK.hoja[0]), y, mz(ABO_SK.hoja[2]), { giro: B ? g : 1 - g, pagado: h.pagado }); }
  /* SKI */
  if (st.ski) { const q = { ...st.ski }, x = mx(q.x ?? ABO_SK.ski[0]), z = mz(q.z ?? ABO_SK.ski[1]); delete q.x; delete q.z;
    const w = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q, dir: md(q.dir) }; if (!w.expr) delete w.expr;
    R.ski = (typeof ski8SK === 'function' ? ski8SK : skiSK)(p_, t, x, z, w); }
  for (const id of ['pliego', 'brusca']) if (st[id]) { const q = { ...st[id] }, x = mx(q.x ?? ABO_SK[id][0]), z = mz(q.z ?? ABO_SK[id][1]); delete q.x; delete q.z;
    R[id] = monstruoSK(p_, t, id, x, z, { ...D.opcSK(x, z), ...q, dir: md(q.dir) }); }
  /* las monedas de Hvítmark (K8): caen de las bocas de las bolsas, el montón, las tres pilas, las tres últimas */
  if (st.monedas && typeof papMonedasSK === 'function') { const M = ABO_SK.monedas, boca = st.monedas.boca || (R.ski && R.ski.mano ? [R.ski.mano[0], R.ski.mano[1], R.ski.mano[2] + (B ? -6 : 6)] : null);
    R.monedas = papMonedasSK(p_, t, ...m3(M), { boca: boca || undefined, pilas: ABO_SK.pilas.map(([a, b]) => [B ? -a : a, B ? -b : b]), lleva: [0, B ? -ABO_SK.lleva[1] : ABO_SK.lleva[1]] }); }
  /* la moneda mordida: en el montón hasta que la coge el seudópodo, en el seudópodo mientras la muerde (K8 la quita del montón de muerde − 0,5 a + 1,5) */
  if (st.moneda && R.monedas && typeof papInsertoMundoSK === 'function') { const A = SKABO, en = R.rec && R.rec.moneda && aboEnSK(t, A.muerde - .5 + .5, A.muerde + 1.2);
    const p = en ? R.rec.moneda : R.monedas.mordida; if (p && aboEnSK(t, A.muerde - .5, A.muerde + 1.5)) papInsertoMundoSK(en ? pd : p_, 'moneda', p[0], p[1] + (en ? 0 : 1.5), p[2], { cm: .03, zs: p[2] - 2, que: { mordida: t > A.muerde + .3 ? 1 : 0 } }); }
  /* el impreso del pedido, tumbado en el mostrador (desde dentro, del revés) */
  if (st.pedido && typeof papInsertoPlanoSK === 'function') { const P = st.pedido, p = m3([P.x, P.alto ?? 96, P.z]); papInsertoPlanoSK(pon(P.z), 'pedido', p[0], p[1], p[2], { cm: .1, rot: B ? Math.PI : 0, que: { blanco: true } }); }
  /* el frasco de la oreja (K8): en el mostrador, o en las manos de SKI */
  if (st.frasco && typeof papFrascoOrejaSK === 'function') { const F = st.frasco, p = m3([F.x, F.alto ?? 96, F.z]), o = { ...F }; delete o.x; delete o.alto; delete o.z;
    R.frasco = papFrascoOrejaSK(pon(F.z), t, p[0], p[1], p[2], o); }
  if (st.pelusas !== false) aboPelusasSK(p_, t, D, st.pelusas || {});
  return R; }
/* las pelusas de la ratonera de debajo del mostrador (D.bajos): cada una se asoma, mira y se esconde, en bucle; o.quietas: asomadas y sin moverse
   (los silencios); o.esconde: desde ese t se esconden todas */
function aboPelusasSK(put_, t, D, o) { if (typeof huePelusaSK !== 'function' || !D.bajos) return;
  D.bajos.forEach((p, i) => { const per = 6.5 + hsh(i, 21) * 5, ph = ((t + hsh(i, 22) * per) % per) / per;
    let u = ph < .5 ? (ph < .08 ? sm(ph / .08) : ph > .42 ? 1 - sm((ph - .42) / .08) : 1) : 0;
    if (o.quietas && i < 2) u = 1; if (o.esconde != null && t >= o.esconde) u *= 1 - clamp((t - o.esconde - hsh(i, 3) * .2) / .18);
    if (u <= 0) return; huePelusaSK(put_, t, p[0], p[2], { anim: 'asoma', u, tam: 1 + (i % 2), sem: 30 + i, y: Math.max(0, p[1] - 70), mira: o.quietas ? (i % 2 ? -1 : 1) : Math.sin(t * .6 + i) > 0 ? 1 : -1, sale: 9 }); }); }
/* la ventanilla con su reparto y la cámara del plano; dentro: el contraplano (vista 'dentro'); extra(p_, t, D, R) pinta además */
function aboVentanaSK(t, cam, dentro, st, extra) { camSet(cam); let R = {};
  /* las motas del haz se pintan en cuadraditos (almMotasSK): con la cámara a menos de ~4 m del cristal salen motas cálidas enormes; se apagan */
  venVentanillaSK(put, t, { vista: dentro ? 'dentro' : 'fuera', timbre: false, papel: !!dentro, motas: dentro ? 1 : clamp((1330 - CAM.z) / 250), items: (p_, tt, D) => { R = aboReparteSK(p_, tt, D, st); R.D = D; if (extra) extra(p_, tt, D, R); } });
  return R; }

/* =====================================================================
   ESCENA 4 · PAGAR (SKABO)
   ===================================================================== */
function aboEstAboSK(t) { const S = SKABO, A = ABO_SK, st = { monedas: t >= S.vuelca ? {} : null, moneda: true, pelusas: {} };
  /* SKI, ante el mostrador, de cara a la ventanilla */
  const k = { anim: 'reposo', dir: 1 };
  if (t < S.gira) k.anim = 'brazosMostrador';
  else if (aboEnSK(t, S.lee, S.notengo)) { k.anim = 'leePapel'; k.t0 = S.lee; k.papel = false; }
  else if (aboEnSK(t, S.notengo, S.especie)) k.expr = 'punto';
  else if (aboEnSK(t, S.hambre, S.saca)) k.expr = t < S.espera ? 'alarma' : 'neutro';
  else if (aboEnSK(t, S.saca, S.muerde + .4)) { k.anim = 'vuelca'; k.u = aboTSK(t, S.saca, S.saca + 2.2); }
  else if (aboEnSK(t, S.legal, S.enserio)) k.anim = 'brazosMostrador';
  else if (aboEnSK(t, S.enserio, S.piedra)) k.expr = 'alarma';
  else if (aboEnSK(t, S.tresmonedas, S.ocho)) k.expr = 'triste';
  else if (aboEnSK(t, S.unsalto, S.sello)) k.expr = 'sarcasmo';
  else if (aboEnSK(t, S.deque, S.deusted)) k.expr = 'alarma';
  else if (aboEnSK(t, S.deusted, S.quelopague)) k.expr = t < S.silencio ? 'punto' : 'neutro';
  else if (aboEnSK(t, S.mira, S.mirapasillo)) k.expr = 'abajo';
  else if (aboEnSK(t, S.mirapasillo, S.miracontrato)) k.dir = -1;
  else if (aboEnSK(t, S.miracontrato, S.odio)) { k.dir = -1; k.expr = 'abajo'; }
  else if (aboEnSK(t, S.odio, S.elegir)) k.expr = 'sarcasmo';
  else if (aboEnSK(t, S.elegir, S.manos)) { k.dir = t < S.elegir2 ? -1 : 1; k.expr = t < S.elegir2 ? 'abajo' : 'alarma'; }
  else if (aboEnSK(t, S.manos, S.cara)) { k.anim = 'miraManos'; k.u = aboTSK(t, S.manos + .1, S.cara - .1); }
  else if (aboEnSK(t, S.cara, S.oreja)) { k.anim = 'tocaCara'; k.u = aboTSK(t, S.cara, S.baja + 1.1); }
  else if (t >= S.oreja) k.expr = t < S.porque ? 'neutro' : t < S.eselado ? 'triste' : 'sarcasmo';
  st.ski = k;
  /* la Recolectora: el ábaco, girar el papel, el hambre, morder, contar, llevarse las tres, sellar, el impreso, «De usted.» */
  const r = { anim: aboHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  if (t < S.total) { r.anim = 'abaco'; r.haciaA = A.abaco; }
  else if (aboEnSK(t, S.gira - .5, S.gira + 1.1)) { r.anim = 'impreso'; r.u = Math.min(aboTSK(t, S.gira - .5, S.gira + .1) * .99 + .01, 1 - aboTSK(t, S.gira + .7, S.gira + 1.1)); r.haciaA = [A.hoja[0] + 14, 140, A.hoja[2]]; }
  else if (aboEnSK(t, S.hambre, S.espera + .3)) r.anim = 'hambre';
  else if (aboEnSK(t, S.muerde - .5, S.muerde + 1.5)) { r.anim = 'muerde'; r.t0 = S.muerde - .5; r.dur = 2; r.haciaA = [A.monedas[0], 98, A.monedas[2]]; }
  else if (aboEnSK(t, S.cuenta, S.tresmonedas)) { r.anim = 'cuenta'; r.t0 = S.cuenta; r.dur = S.tresmonedas - S.cuenta; r.haciaA = [A.monedas[0], 98, A.monedas[2]]; }
  else if (aboEnSK(t, S.tresmonedas, S.selleva + 1)) { r.anim = 'impreso'; r.u = Math.max(.01, Math.min(aboTSK(t, S.tresmonedas, S.selleva), 1 - aboTSK(t, S.selleva + .2, S.selleva + 1))); r.haciaA = [A.monedas[0], 98, A.monedas[2]]; }
  else if (aboEnSK(t, S.sello - .54, S.sello + .9)) { r.anim = 'sella'; r.t0 = S.sello - .54; r.dur = 1.2; r.haciaA = [A.hoja[0] + 10, 146, A.hoja[2]]; }
  else if (aboEnSK(t, S.impreso, S.impreso + 1.8)) { r.anim = 'impreso'; r.u = Math.min(aboTSK(t, S.impreso, S.impreso + 1.4), 1 - aboTSK(t, S.impreso + 1.4, S.impreso + 1.8)); r.haciaA = [A.pedido[0] + 8, 97, A.pedido[2]]; }
  else if (aboEnSK(t, S.deusted - .1, S.quelopague)) r.anim = 'apoyada';
  else if (aboEnSK(t, S.oreja + .5, S.porque + .4)) r.anim = 'hambre';
  st.rec = r;
  /* el papel de la cuenta: de cara a ella hasta que gira; de cara a SKI; PAGADO; se lo lleva por debajo del mostrador al decir «Ahora, el pedido.» */
  const tb = S.alcorriente + .9; if (t < tb + .8) st.hoja = { giro: sm(aboTSK(t, S.gira, S.gira + .8)), y: lerp(A.hoja[1], 20, sm(aboTSK(t, tb, tb + .8))) };
  /* el impreso: entra por la rendija con el seudópodo y se queda */
  if (t >= S.impreso + .25) { const u = sm(aboTSK(t, S.impreso + .25, S.impreso + 1.1)); st.pedido = { x: A.pedido[0], z: lerp(A.pedidoDentro[2], A.pedido[2], u) }; }
  /* Pliego, en el suelo a la izquierda: la lengua que se cae al leer el total; «Siete.»; «Puedes elegir cuál.» */
  const p = { anim: aboHablaSK('pliego', t) ? 'hablar' : 'reposo', dir: 1 };
  if (aboEnSK(t, S.lenguacae, S.especie)) { p.anim = 'lenguaCae'; p.t0 = S.lenguacae; }
  st.pliego = p;
  /* Brusca, tumbada a la derecha, mascando lo que sea */
  st.brusca = { anim: 'tumbada', dir: -1 };
  st.pelusas = { quietas: aboEnSK(t, S.silencio, S.quelopague) };
  return st; }
let ABO_ABO_K_SK = null;
function aboAboPlanosSK() { const S = SKABO; return ABO_ABO_K_SK || (ABO_ABO_K_SK = [
  [S.A, 'abaco', 1.05], [S.total, 'recM', 1.04], [S.gira - .3, 'recC', 1.03], [S.lee, 'dosC', 1.03], [S.lenguacae, 'pliego', 1.03],
  [S.notengo, 'ski', 1.03], [S.especie, 'recM', 1.03], [S.hambre, 'recC', 1.08], [S.espera, 'skiC', 1.02], [S.saca - .2, 'vuelca', 1.04],
  [S.muerde - .3, 'recC', 1.03], [S.legal, 'insMoneda', 1], [S.legal + 2.3, 'recM', 1.03], [S.enserio, 'dosC', 1.04], [S.piedra, 'recC', 1.04],
  [S.cuenta - .4, 'cuenta', 1.04], [S.elpolvo, 'recC', 1.03], [S.ocho, 'skiC', 1.04], [S.sietecap, 'pliego', 1.02], [S.unsalto, 'skiC', 1.03],
  [S.sello - .9, 'recM', 1.02], [S.sello - .05, 'insPagado', 1], [S.alcorriente, 'dos', 1.03], [S.impreso + .3, 'impreso', 1.03], [S.dosporciento, 'recM', 1.03],
  [S.dosporciento + 2.2, 'insImpreso', 1], [S.deque, 'skiC', 1.03], [S.deusted, 'recC', 1.05], [S.silencio, 'tres', 1], [S.quelopague, 'ski', 1.03],
  [S.conque, 'skiC', 1.04], [S.principio, 'recC', 1.03], [S.principio + 4.3, 'dos', 1.04], [S.mira, 'insImpreso2', 1], [S.mirapasillo, 'pasillo', 1.02],
  [S.miracontrato, 'insContrato', 1], [S.odio, 'skiC', 1.03], [S.elegir, 'dosPliego', 1.03], [S.elegir2, 'ski', 1.03], [S.manos, 'manosC', 1.05], [S.cara - 1.05, 'pies', 1.03], [S.cara, 'caraC', 1.06], [S.baja, 'recC', 1.04],
  [S.oreja - .15, 'skiC', 1.03], [S.porque, 'recM', 1.03], [S.eselado, 'skiC2', 1.04]]); }
/* las cámaras, todas de fuera: SKI a la izquierda de la ventanilla mirando a la derecha y la Recolectora dentro, con la cara (x ≈ 1015…1050)
   en la mitad derecha del hueco; así nunca se tapan. pos: el ancla de los bocadillos (.3 abajo, .7 arriba) */
const ABO_CAM_SK = {
  dos: venEncSK(1000, 140, 1300, 990, 140, 1660, 3.0, 0, 0),
  dosC: venEncSK(1005, 145, 1370, 992, 140, 1650, 3.9, 0, -36),
  recM: venEncSK(985, 145, 1420, 1035, 150, 1760, 3.4, 130, -76),
  recC: venEncSK(1050, 150, 1480, 1030, 152, 1760, 5.0, 0, 10),
  ski: venEncSK(1015, 130, 1280, 935, 120, 1598, 5.0, -120, -50),
  skiC: venEncSK(995, 150, 1400, 935, 124, 1598, 6.4, -170, -58),
  skiC2: venEncSK(990, 150, 1430, 935, 124, 1598, 8.0, -130, -56),
  cuerpo: venEncSK(995, 110, 1280, 935, 65, 1598, 4.4, -80, 10),
  vuelca: venEncSK(985, 125, 1450, 962, 105, 1610, 8, 40, 20),
  cuenta: venEncSK(980, 170, 1470, 980, 97, 1626, 11.5, 215, 190),
  pliego: venEncSK(850, 60, 1380, 885, 40, 1562, 6.0, -40, 60),
  /* elegir, a trozos: las manos (una de cada color), las botas (igual), la cara; y ella, que mira */
  manosC: venEncSK(985, 100, 1330, 948, 102, 1598, 9.5, -30, -30), pies: venEncSK(985, 40, 1330, 938, 24, 1598, 9.5, 0, 90), caraC: venEncSK(985, 126, 1330, 938, 122, 1598, 10, -60, -10),
  dosPliego: venEncSK(860, 100, 1250, 912, 100, 1582, 2.7, 0, 20),
  tres: venEncSK(990, 130, 980, 1000, 110, 1600, 1.8, 0, 20),
  impreso: venEncSK(1040, 170, 1470, 1052, 97, 1640, 10, 0, 40),
  general: VEN_ENC_SK.ventanilla.general };
const ABO_ABO_CAM_SK = {
  abaco: { c: ABO_CAM_SK.dos }, dos: { c: ABO_CAM_SK.dos }, dosC: { c: ABO_CAM_SK.dosC }, recM: { c: ABO_CAM_SK.recM }, recC: { c: ABO_CAM_SK.recC },
  ski: { c: ABO_CAM_SK.ski }, skiC: { c: ABO_CAM_SK.skiC }, skiC2: { c: ABO_CAM_SK.skiC2 }, cuerpo: { c: ABO_CAM_SK.cuerpo }, manosC: { c: ABO_CAM_SK.manosC }, pies: { c: ABO_CAM_SK.pies }, caraC: { c: ABO_CAM_SK.caraC },
  vuelca: { c: ABO_CAM_SK.vuelca, pos: .7 }, cuenta: { c: ABO_CAM_SK.cuenta, pos: .7 }, pliego: { c: ABO_CAM_SK.pliego, pos: .7 }, dosPliego: { c: ABO_CAM_SK.dosPliego, pos: .7 },
  impreso: { c: ABO_CAM_SK.impreso, pos: .7 }, tres: { c: ABO_CAM_SK.tres }, pasillo: { c: ABO_CAM_SK.general },
  insMoneda: { c: ABO_CAM_SK.recC, pos: .7 }, insPagado: { c: ABO_CAM_SK.recM, pos: .7 }, insImpreso: { c: ABO_CAM_SK.recM, pos: .7 },
  insImpreso2: { c: ABO_CAM_SK.skiC, pos: .7 }, insContrato: { c: ABO_CAM_SK.skiC, pos: .7 } };
function scenePagarSK(t) { const S = SKABO, P = aboPlanoSK(t, aboAboPlanosSK()), n = P.n, C = ABO_ABO_CAM_SK[n], st = aboEstAboSK(t);
  aboVentanaSK(t, aboCamSK(t, P, ABO_ABO_CAM_SK), !!C.dentro, st);
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (C.pos ?? .3);
  /* los insertos: la moneda mordida, PAGADO, el impreso, el contrato */
  const e = aboTSK(t, P.a, P.a + .2);
  if (n === 'insMoneda') { aboVeloSK(.6 * e); papInsertoPintaSK('moneda', { x: .5, y: .58 + .02 * (1 - e), esc: 4.2, a: e, que: { mordida: 1 } }); }
  if (n === 'insPagado') { aboVeloSK(.55 * e); papFacturaPintaSK(t, { x: .5, y: .58 + .02 * (1 - e), esc: 2.6, a: e, lee: false, lengua: false }); }
  if (n === 'insImpreso' || n === 'insImpreso2') { aboVeloSK(.55 * e); papInsertoPintaSK('pedido', { x: .5, y: .66 + .02 * (1 - e), esc: 2.7, rot: -.03, a: e, que: { blanco: true } }); }
  if (n === 'insContrato') { aboVeloSK(.55 * e); papInsertoPintaSK('contrato8', { x: .5, y: .58 + .02 * (1 - e), esc: 2.3, rot: .02, a: e, que: { ...papTiemposSK(t).contrato1, firma: 1, runa: 1 } }); }
  fadeTo('#000', 1 - aboTSK(t, S.A, S.A + .45)); }

/* =====================================================================
   ESCENA 5 · VERLO (SKVER)
   ===================================================================== */
function aboEstVerSK(t) { const V = SKVER, A = ABO_SK, st = { monedas: null, moneda: false, pelusas: {} };
  const k = { anim: 'reposo', dir: 1 };
  if (t < V.frasco) { k.anim = 'oreja'; k.t0 = V.gira;
    /* se hace el valiente; el hilo sube y ya no; el chasquido; abre los ojos (¿ya está?); y Grímr le habla por la oreja nueva, desde dentro: el susto */
    const T = V.oreja; k.expr = t < V.gira + .9 ? 'sarcasmo' : t < V.hilo + .3 ? 'neutro' : t < T - 1.1 ? 'alarma' : t < T + .55 ? 'dolor' : t < V.seanota + .12 ? 'punto' : t < V.seanota + 1.1 ? 'alarma' : t < V.seanota + 2.2 ? 'punto' : 'sarcasmo';
    const tie = t < T ? clamp((t - V.hilo - .4) / 1.6) : Math.exp(-(t - T) * 5) * 2.4 + (t > V.seanota ? Math.exp(-(t - V.seanota) * 7) * 1.6 : 0); k.x = A.ski[0] + tie * .8 * Math.sin(t * 74); }
  else if (t < V.alarga) k.expr = t < V.rosa + .4 ? 'abajo' : t < V.etiqueta + 1 ? 'punto' : 'abajo';
  else if (t < V.deja) { k.anim = 'alarga'; k.u = aboTSK(t, V.alarga, V.alarga + 1.8); }
  else if (t < V.deja + 2.2) { k.anim = 'deja'; k.u = aboTSK(t, V.deja, V.deja + 2.0); }
  else k.expr = t < V.no ? 'abajo' : t < V.todas2 ? 'triste' : 'abajo';
  st.ski = k;
  /* la Recolectora: mira; desliza el frasco vacío por la rendija */
  const r = { anim: 'reposo' };
  if (aboEnSK(t, V.frasco - .3, V.frasco + 1.9)) { r.anim = 'impreso'; r.u = Math.min(aboTSK(t, V.frasco - .3, V.frasco + 1.1), 1 - aboTSK(t, V.frasco + 1.3, V.frasco + 1.9)); r.haciaA = [A.frasco[0] + 9, 100, A.frasco[2]]; }
  st.rec = r;
  st.pedido = { x: A.pedido[0], z: A.pedido[2] };
  /* el frasco: entra por la rendija, se llena solo (K8, por las marcas), SKI lo coge, le da la vuelta y lo deja */
  if (t >= V.frasco - .1) { const u = sm(aboTSK(t, V.frasco - .1, V.frasco + 1.0)); let x = lerp(A.frascoDentro[0], A.frasco[0], u), z = lerp(A.frascoDentro[2], A.frasco[2], u), alto = 96;
    st.frasco = { x, z, alto }; st.frascoMano = aboEnSK(t, V.alarga + .55, V.deja + 1.25); }
  st.pliego = { anim: 'reposo', dir: 1 }; st.brusca = { anim: 'tumbada', dir: -1 };
  st.pelusas = { quietas: t >= V.oreja && t < V.frasco };
  return st; }
let ABO_VER_K_SK = null;
function aboVerPlanosSK() { const V = SKVER; return ABO_VER_K_SK || (ABO_VER_K_SK = [
  [V.A, 'oreja', 1.07], [V.seanota, 'skiC', 1.03], [V.frasco - .4, 'picado', 1.05], [V.tapa - .3, 'frascoC', 1.04], [V.etiqueta, 'insFrasco', 1],
  [V.alarga, 'alarga', 1.03], [V.elnombre, 'insNombre', 1], [V.deja, 'deja', 1.04], [V.nosepierden, 'dos', 1.03], [V.todas, 'tres', 1.02], [V.todas2, 'skiO', 1.05]]); }
const ABO_VER_CAM_SK = {
  oreja: { c: venEncSK(995, 150, 1430, 937, 124, 1598, 9, -60, -40) },
  skiC: { c: ABO_CAM_SK.skiC }, dos: { c: ABO_CAM_SK.dos }, tres: { c: ABO_CAM_SK.tres },
  picado: { c: venEncSK(1002, 140, 1480, 978, 100, 1622, 11.5, 215, 190), pos: .7 },
  frascoC: { c: venEncSK(995, 112, 1490, 977, 108, 1619, 30, 0, 20), pos: .7 },
  insFrasco: { c: venEncSK(995, 112, 1490, 977, 108, 1619, 30, 0, 20), pos: .7 },
  alarga: { c: venEncSK(1030, 125, 1380, 945, 112, 1600, 7, -40, -30) },
  insNombre: { c: venEncSK(1030, 125, 1380, 945, 112, 1600, 7, -40, -30), pos: .7 },
  deja: { c: venEncSK(985, 125, 1450, 965, 102, 1612, 7, 20, 30), pos: .7 },
  skiO: { c: venEncSK(990, 150, 1430, 937, 124, 1598, 7.8, -100, -54) } };
function sceneVerloSK(t) { const V = SKVER, P = aboPlanoSK(t, aboVerPlanosSK()), n = P.n, C = ABO_VER_CAM_SK[n], st = aboEstVerSK(t);
  /* el frasco en la mano: se ancla a las manos de SKI (lo que da skiSK este cuadro), así que se pinta después, con su propio put */
  const mano = st.frascoMano; if (mano) st.frasco = null;
  aboVentanaSK(t, aboCamSK(t, P, ABO_VER_CAM_SK), !!C.dentro, st, (p_, tt, D, R) => {
    if (!mano || !R.ski || typeof papFrascoOrejaSK !== 'function') return; const m = R.ski.mano || R.ski.cara, mi = R.ski.manoI || m, c = [(m[0] + mi[0]) / 2, (m[1] + mi[1]) / 2 - 7, m[2] - 2];
    const A = ABO_SK.frasco, B = D.vistaVen === 'dentro', ax = B ? -A[0] : A[0], az = B ? VEN_V_SK.ZB - A[2] : A[2];
    /* cogerlo y dejarlo: del mostrador a la mano en 0,25 s y de la mano al mostrador */
    const f = Math.min(sm(aboTSK(tt, V.alarga + .55, V.alarga + .8)), 1 - sm(aboTSK(tt, V.deja + 1.0, V.deja + 1.25)));
    R.frasco = papFrascoOrejaSK(p_, tt, lerp(ax, c[0], f), lerp(96, c[1], f), lerp(az, c[2], f), {}); });
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (C.pos ?? .3);
  const e = aboTSK(t, P.a, P.a + .2);
  if (t >= V.oreja && t < V.oreja + .7) tinte8SK([168, 112, 255], .75 * Math.exp(-(t - V.oreja) * 7), 1);   /* el chasquido */
  if (n === 'insFrasco') { aboVeloSK(.2 * e); papFrascoPintaSK(t, { esc: 3, a: e }); }
  if (n === 'insNombre') { aboVeloSK(.2 * e); papFrascoPintaSK(t, { esc: 3, vuelta: 1 }); aboPulgarSK(t, 3); }
  }
/* el pulgar de éter de SKI sobre el cristal, tapando la mitad del reverso de la etiqueta (en el inserto del frasco, esc como el de papFrascoPintaSK) */
function aboPulgarSK(t, esc) { if (typeof papPulgarSprSK !== 'function') return; const e = Math.max(1, Math.round(esc * H / 720)), c = papPulgarSprSK(15, -.35), cx = Math.round(W * .5), cy = Math.round(H * .52);
  const x = cx + (44 - 60) * e + Math.round(Math.sin(t * 1.3) * e * .5), y = cy + (126 - 95) * e; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(c, Math.round(x - c.width * e / 2), Math.round(y - c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (C8): aboTiemposSK() → { SKABO: {…}, SKVER: {…} } (segundos de película)
   SKABO: abacoPasadas [18 t] (cada cuenta del ábaco) · gira (el papel empieza a girar) · lengua (cae la lengua) · bolsas (salen del cinto) ·
          monedas [t0, t1] (la primera y la última que caen) · muerde (el mordisco) · pilas [3 t] (cada pila apartada) · tres (se lleva las tres) ·
          sello (el golpe de PAGADO) · impreso (el papel toca el mostrador) · silencio [t0, t1]
   SKVER: hilo [t0, t1] · chasquido · frasco (el frasco toca el mostrador) · rosa / tapa / etiqueta (las de K8) · coge (lo levanta) ·
          vuelta [t0, t1] · deja (vuelve a tocar el mostrador, con mucho cuidado)
   ===================================================================== */
function aboTiemposSK() { const S = SKABO, V = SKVER, r = v => +v.toFixed(2);
  return { SKABO: { abacoPasadas: Array.from({ length: 18 }, (_, j) => r(S.abaco + (S.total - .1 - S.abaco) * (j + .5) / 18)), gira: r(S.gira), lengua: r(S.lenguacae + .2),
      bolsas: r(S.saca + .4), monedas: [r(S.vuelca + .12), r(S.vuelca + .9)], muerde: r(S.muerde + .5), pilas: [r(S.cuenta + .2), r(S.pila2 + .2), r(S.pila3 + .2)],
      tres: r(S.selleva + .3), sello: r(S.sello), hojaFuera: r(S.alcorriente + .9), impreso: r(S.impreso + 1.1), silencio: [r(S.silencio), r(S.quelopague)] },
    SKVER: { hilo: [r(V.hilo), r(V.oreja)], chasquido: r(V.oreja), frasco: r(V.frasco + 1.0), rosa: r(V.rosa), tapa: r(V.tapa), etiqueta: r(V.etiqueta),
      coge: r(V.alarga + .55), vuelta: [r(V.alarga + .4), r(V.alarga + 1.5)], deja: r(V.deja + 1.15) } }; }
