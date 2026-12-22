/* =====================================================================
   SKI · capítulo 5 «Los Huecos» · director D2 · 54_visita.js (prefijo vis)
   · sceneVisitaSK(t)        SKVIS  232,4–324,3  la visita: la mesa de té en mitad de la nave, «HACE FRÍO», los dos a la vez, el contrato
   · sceneBultosSK(t)        SKBUL  324,3–421,9  los bultos: la balda, el Hueco a la espalda, el nido, las dos manos, el silencio, skuggi
   · sceneDocumentacionSK(t) SKDOC  421,9–492,5  documentación: Brusca se come los lotes, el lametón, la estampida, la tapa
   · visTiemposSK()          los instantes finos para la música ({ SKVIS: {…}, SKBUL: {…}, SKDOC: {…} })
   Todo pasa en la nave (almNaveSK, vista A; los contraplanos en la vista B, 'domino'). Todo es función de t y de las marcas de 07_dialogos.js.
   Cada escena tiene DOS cosas: el ESTADO del mundo en t (dónde está cada uno: visEstVisSK / visEstBulSK / visEstDocSK) y la LISTA DE PLANOS
   ([t0, 'plano', empuje]) con su cámara: el plano solo elige la cámara y los insertos; así lo que pasa entre dos cortes casa.
   Continuidad acordada (05_base.js): SKK.nave al acabar SKDOC; Huecos 0…7 en sus nichos al empezar y acabar SKBUL y SKDOC; el 8 dentro de la
   Recolectora; lotesSK(t), nidoSK(t); el golpe de runas de cada «Hace frío» lo lleva skiEstadoSK(t).
   ===================================================================== */
const visTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const visEnSK = (t, a, b) => t >= a && t < b;
function visPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre de E1 ([x, z, ps, yc, sy, cz, cy, tx]) o una función (t, P) que lo da; empuje lento hasta el corte; o.tiembla (px de 720) */
function visCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? almCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function visKfSK(t, K, s) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = (t - K[i - 1][0]) / Math.max(1e-3, K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], s ? sm(u) : u); } return K[K.length - 1][1]; }
function visLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function visHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function visVeloSK(a, col = '4,8,16') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una onomatopeya en el mundo (encima de todo) */
function visOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#0c1222'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }
/* el golpe de luz ámbar de «Hace frío» en la sala (k 0…2, de runasFrioSK): un halo en la cara de SKI (si se ve) y la sala entera calentándose */
function visFrioLuzSK(t, k, cara) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const a = Math.min(1, k) * .07 + Math.max(0, k - 1) * .22; ctx.fillStyle = `rgba(255,170,80,${a})`; ctx.fillRect(0, 0, W, H);
  if (cara) { const p = toPx(PJ(cara[0], -cara[1], cara[2])), R = H * (.25 + .5 * Math.max(0, k - 1)), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); g.addColorStop(0, `rgba(255,210,140,${.35 * Math.min(1, k)})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); }
  ctx.restore(); T0(); }

/* =====================================================================
   EL REPARTO EN LA NAVE: un estado st (coordenadas A) → todos pintados con la luz de la sala. En la vista B se espeja solo.
   st = { ski: {x, z, dir, anim, u, t0, y, …opciones de skiSK}, pliego, brusca (monstruoSK + y), rec (recolectoraSK; con `lengua` para Pliego…),
          mesa: { opciones de hueMesaSK } | false, h0: null (en su nicho) | {x, y, z, dir} | 'carga', fuera: [i…] (nichos vacíos además), pelusas: 'vida' | 'esconde' | 'nada' }
   ===================================================================== */
const VIS_NAVE_SK = { ZB: 1560, YB: 135, ZN: 1622, ZP: 1648 };
function visOpcSK(D, x, z, sinLuz) { if (!D || !D.opcSK) return {}; const q = { ...D.opcSK(x, z, {}) }; if (sinLuz) delete q.luz; return q; }
function visReparteSK(put_, t, D, st, o = {}) {
  const B = D.vista === 'domino', mx = x => B ? -x : x, mz = z => B ? VIS_NAVE_SK.ZB - z : z, md = d => B ? -(d || 1) : (d || 1), R = {};
  const at = (q, fn) => { if (!q) return null; const x = mx(q.x), z = mz(q.z); return fn(x, z, md(q.dir)); };
  /* las siluetas limpias de los nueve nichos y los Huecos en los suyos */
  const fuera = new Set([8].concat(st.fuera || [])); if (st.h0) fuera.add(0); const L = lotesSK(t), nido = nidoSK(t);
  if (typeof huecoSK === 'function') for (let i = 0; i < 9; i++) { const p = D.nichos[i];
    if (typeof hueSiluetaSK === 'function') hueSiluetaSK(put_, t, i, p[0], p[1], mz(VIS_NAVE_SK.ZP), { dir: md(1), a: fuera.has(i) ? .55 : .35 });
    if (!fuera.has(i) && o.huecos !== false) huecoSK(put_, t, i, p[0], p[2], { y: p[1], dir: md(1), lote: L[i] ? i + 1 : 0, nido: i === 0 && nido, ...visOpcSK(D, p[0], p[2], true), sombra: false }); }
  /* el Hueco 0 fuera de su nicho, de pie (el que SKI pone delante de él) */
  if (st.h0 && st.h0 !== 'carga' && typeof huecoSK === 'function') R.h0 = at(st.h0, (x, z, d) => huecoSK(put_, t, 0, x, z, { y: st.h0.y ?? VIS_NAVE_SK.YB, dir: d, lote: L[0] ? 1 : 0, nido, ...visOpcSK(D, x, z, true), sombraA: .4, ...(st.h0.o || {}) }));
  /* la mesa de té */
  if (st.mesa !== false && typeof hueMesaSK === 'function') { const [x, z] = D.mesa; R.mesa = hueMesaSK(put_, t, x, z, { tapa: false, ...visOpcSK(D, x, z, true), dir: md(1), ...(st.mesa || {}) }); }
  /* el rastro que acaba en la mesa y las huellas de DENEGADO */
  if (o.suelo !== false) { if (typeof recRastroSK === 'function') recRastroSK(put_, t, D.rastro, { ancho: 90, a: .42 }); if (typeof huellaSK === 'function') for (const [x, z, an] of D.huellas) huellaSK(put_, t, x, z, { ang: an, largo: 34, a: .7, col: [200, 210, 226] }); }
  /* la Recolectora (lleva dentro al pequeño hasta el ¡blup! de SKVUE) */
  if (st.rec && typeof recolectoraSK === 'function') R.rec = at(st.rec, (x, z, d) => { const q = { ...st.rec }; delete q.x; delete q.z; const L2 = visOpcSK(D, x, z);
    if (q.anim === 'sirve' && R.mesa) { q.haciaM = R.mesa.tetera; q.hacia2M = R.mesa.taza1; } else if (q.anim === 'tapa' && R.mesa) q.haciaM = R.mesa.tapa;
    else if (st.ski && !q.haciaM && ['reposo', 'hablar', 'inclina', 'chistera', undefined].includes(q.anim)) q.haciaM = [mx(st.ski.x), (st.ski.y ?? 0) + 118, mz(st.ski.z)];
    return recolectoraSK(put_, t, x, z, { dentro: true, luz: clamp(L2.luz ?? .8), ...q, dir: d }); });
  /* SKI */
  if (st.ski) R.ski = at(st.ski, (x, z, d) => { const q = { ...st.ski }; delete q.x; delete q.z; const ex = visLineaSK('ski', t, .3), w = { ...skiEstadoSK(t), ...visOpcSK(D, x, z), ...q, dir: d };
    if (w.expr === undefined && ex && ex.face && ex.face.expr) w.expr = ex.face.expr; if (!w.expr) delete w.expr; if (q.y === undefined && D.altoSK) w.y = D.altoSK(x, z); return skiSK(put_, t, x, z, w); });
  for (const id of ['pliego', 'brusca']) if (st[id]) R[id] = at(st[id], (x, z, d) => { const q = { ...st[id] }; delete q.x; delete q.z; const w = { ...visOpcSK(D, x, z), ...q, dir: d };
    if (q.y === undefined && D.altoSK) w.y = D.altoSK(x, z);
    if (id === 'pliego' && q.lengua) { delete w.lengua; return pliegoLenguaSK(put_, t, x, z, q.lengua, w); } return monstruoSK(put_, t, id, x, z, w) || { cabeza: [x, 80, z] }; });
  if (st.pelusas !== 'nada') visPelusasSK(put_, t, D, st.pelusas === 'esconde' ? st.escondeT : null);
  return R; }
/* las pelusas de debajo de la balda: cada una se asoma, mira un rato y se esconde, en bucle (función de t). escondeT: desde ahí, todas se esconden y no vuelven */
function visPelusasSK(put_, t, D, escondeT) { if (typeof huePelusaSK !== 'function' || !D.bajos) return;
  D.bajos.forEach((p, i) => { if (i % 2) return; const per = 5.5 + hsh(i, 11) * 5, ph = ((t + hsh(i, 12) * per) % per) / per, dentro = ph < .62;
    let u = dentro ? (ph < .08 ? sm(ph / .08) : ph > .54 ? 1 - sm((ph - .54) / .08) : 1) : 0;
    if (escondeT != null && t >= escondeT) { const e = t - escondeT - hsh(i, 3) * .25; u = e < 0 ? u : Math.max(0, u * (1 - e / .18)); }
    if (u <= 0) return; huePelusaSK(put_, t, p[0], p[2], { anim: 'asoma', u, tam: 1 + (i % 3), sem: i, y: Math.max(0, p[1] - 70), mira: Math.sin(t * .7 + i) > 0 ? 1 : -1, sale: 10 }); }); }
/* la nave con su reparto y la cámara del plano; o: opciones de almNaveSK; antes: (put_, t, D) se pinta además */
function visNaveSK(t, cam, st, o = {}, extra) { camSet(cam); let R = {};
  almNaveSK(put, t, { ...o, items: (put_, tt, D) => { if (D.vista !== 'domino') teNaveLuzSK(put_, st, D); R = visReparteSK(put_, tt, D, st, o); R.D = D; if (extra) extra(put_, tt, D, R); } }); return R; }

/* =====================================================================
   ESCENA 4 · LA VISITA (SKVIS)
   ===================================================================== */
const VIS_N_SK = SKK.nave;
function visEstVisSK(t) { const S = SKVIS, N = VIS_N_SK, st = { mesa: {}, pelusas: 'vida' };
  /* la llegada: por el camino de las huellas (D.huellas), del fondo derecho hasta su sitio */
  const ta = S.A, tb = S.chistera + .5, u = visTSK(t, ta, tb);
  const camino = [[560, 560], [470, 760], [380, 900], [N.ski[0], N.ski[1]]], pto = (P, v) => { const n = P.length - 1, f = Math.min(n - 1e-6, Math.max(0, v) * n), i = Math.floor(f), w = f - i; return [lerp(P[i][0], P[i + 1][0], w), lerp(P[i][1], P[i + 1][1], w)]; };
  const ps = pto(camino, u), anda = u < 1;
  st.ski = { x: ps[0], z: ps[1], dir: anda ? -1 : 1, anim: anda ? 'andar' : 'reposo' };
  const up = visTSK(t, ta + .3, tb + .5), pp = pto([[640, 380], [560, 640], [470, 820], [N.pliego[0], N.pliego[1]]], up);
  st.pliego = { x: pp[0], z: pp[1], dir: up < 1 ? -1 : 1, anim: up < 1 ? 'saltitos' : 'reposo' };
  const ub = visTSK(t, ta + .6, tb + 1.4), pb = pto([[700, 300], [600, 560], [380, 800], [N.brusca[0], N.brusca[1]]], ub);
  st.brusca = { x: pb[0], z: pb[1], dir: ub < 1 ? -1 : 1, anim: ub < 1 ? 'andar' : 'masticar' };
  /* SKI: mira a quien habla; en «¿Hay PUERTA?» grita hacia arriba; en los dos a la vez, a uno y a otro */
  if (!anda) { const q = st.ski; q.anim = 'reposo';
    if (visEnSK(t, S.haypuerta + .8, S.frio3)) { q.anim = 'senala'; q.t0 = S.haypuerta + .8; q.expr = 'alarma'; }
    if (visEnSK(t, S.frio4, S.cabeza)) { q.dir = t < S.frio4 + .7 ? 1 : t < S.frio4 + 1.4 ? -1 : 1; q.expr = 'alarma'; }
    if (visEnSK(t, S.cabeza, S.compartida)) { q.anim = 'senalaAtras'; q.t0 = S.cabeza + .3; q.expr = 'alarma'; }
    if (visEnSK(t, S.porte + 1.2, S.firma)) { q.anim = 'mano'; q.t0 = S.porte + 1.2; }
    if (visEnSK(t, S.firma, S.firma + 2)) q.anim = 'firma'; }
  /* Pliego: se vuelve hacia SKI cuando le toca; la lengua con el contrato de lengua a cumplo */
  if (up >= 1) { const q = st.pliego; if (t >= S.clientes) q.dir = -1;
    if (visEnSK(t, S.lengua, S.cumplo + 1.4)) { q.anim = 'contrato'; q.t0 = S.lengua; q.firma = clamp((t - S.firma - .2) / 1.5); q.lenguaSK = true; }
    else if (visHablaSK('pliego', t)) q.anim = 'hablar'; }
  if (ub >= 1) { const q = st.brusca; q.anim = visEnSK(t, S.FRIO, S.silencio + 2) ? 'mirar' : 'masticar'; if (visEnSK(t, S.silencio, S.silencio + 2.6)) q.anim = 'digna'; }
  /* la Recolectora: la chistera, la reverencia, servir, los costados */
  const r = { x: N.rec[0], z: N.rec[1], dir: N.rec[2], anim: 'reposo' };
  if (visEnSK(t, S.chistera, S.chistera + 1.4)) { r.anim = 'chistera'; r.u = visTSK(t, S.chistera, S.chistera + 1.4); }
  else if (visEnSK(t, S.inclina, S.FRIO)) { r.anim = 'inclina'; r.u = Math.min(visTSK(t, S.inclina, S.inclina + 1.2), 1 - visTSK(t, S.cascarasE - .5, S.FRIO)); }
  else if (visEnSK(t, S.sirve, S.sirve + 3)) { r.anim = 'sirve'; r.u = visTSK(t, S.sirve, S.sirve + 3); }
  else if (visEnSK(t, S.costados, S.bultos + 1)) { r.anim = 'costados'; r.u = Math.min(visTSK(t, S.costados, S.costados + .9), 1 - visTSK(t, S.bultos + .3, S.bultos + 1)); }
  else if (visHablaSK('recolectora', t)) r.anim = 'hablar';
  st.rec = r;
  /* la mesa: la taza que tiembla en el silencio; servida desde que sirve */
  const sv = r.anim === 'sirve' ? r.u : t >= S.sirve + 3 ? 1 : 0;
  st.mesa = { tiembla: visEnSK(t, S.silencio + .4, S.nolosabe) ? 1 : 0, servida: sv > .7, tetera: !(sv > .2 && sv < .9) };
  st.pelusas = t >= S.FRIO ? 'esconde' : 'vida'; st.escondeT = S.silencio + .55; if (t >= S.mozo) st.pelusas = 'vida';
  return st; }
let VIS_VIS_K_SK = null;
function visVisPlanosSK() { const S = SKVIS; return VIS_VIS_K_SK || (VIS_VIS_K_SK = [[S.A, 'entra', 1.04], [S.chistera, 'recBajo', 1.04], [S.puntualidad + 3.1, 'recC', 1.04], [S.entrado, 'ski', 1.03], [S.puerta, 'recC', 1.02], [S.puerta + 1.2, 'puerta', 1.06],
  [S.haypuerta - .13, 'skiPuerta', 1.0], [S.frio3, 'skiC', 1.04], [S.dentro, 'dentro', 1.12], [S.inclina, 'dos', 1.05], [S.cascaras + 2.6, 'invade', 1.05], [S.FRIO, 'FRIO', 1.12], [S.silencio, 'esconden', 1.03], [S.silencio + 1.3, 'taza', 1.05],
  [S.nolosabe - .14, 'ojo', 1], [S.quenose, 'skiC', 1.03], [S.torpeza, 'recC', 1.05], [S.frio4, 'frio4', 1.02], [S.cabeza, 'skiGrita', 1.05], [S.compartida, 'mascara', 1.05], [S.sirve, 'sirve', 1.03],
  [S.inversion, 'ski', 1.03], [S.mozo, 'hombro', 1.03], [S.mozo + 2.9, 'balda', 1.03], [S.costados - .3, 'costados', 1.03], [S.bultos, 'ski', 1.03], [S.rigidos, 'recC', 1.05], [S.clientes, 'tres', 1.02],
  [S.lengua, 'contrato', 1.03], [S.porte + 1.6, 'insContrato', 1], [S.firma, 'firma', 1.04], [S.firma + 1.1, 'insFirma', 1], [S.noleido, 'pliC', 1.05], [S.cumplo, 'tres', 1.04]]); }
/* los planos que se pintan en la nave de verdad (la balda, la puerta); los demás, a contraluz (teNaveSK) */
const VIS_VIS_NAVE_SK = new Set(['entra', 'puerta', 'esconden', 'balda']);
const VIS_VIS_CAM_SK = {
  entra: (t, P) => { const u = sm(P.u); return [lerp(300, 420, u), 1650, lerp(.66, .78, u), lerp(-440, -380, u), -150, lerp(-620, -420, u), lerp(-22, -50, u)]; },
  recBajo: [610, 1080, 1.95, -178, 0, 230, -34], recC: [600, 1080, 3.6, -238, -90, 450, -200],
  skiPuerta: (t, P) => [300, 1010, t < SKVIS.haypuerta + 1.05 ? 3.2 : 6.6, t < SKVIS.haypuerta + 1.05 ? -108 : -128, -60, 470, -120], mascara: [306, 1010, 9.6, -128, -90, 600, -128],
  invade: [330, 1010, 4.4, -122, -70, 520, -118], hombro: [470, 1060, 2.7, -170, 0, 330, -150],
  ski: [370, 1010, 3.4, -110, -60, 450, -120], skiC: [300, 1010, 5.2, -125, -90, 560, -125], skiGrita: [320, 1010, 3.0, -105, -40, 400, -100],
  skiArriba: [300, 1010, 2.6, -90, 60, 760, -460],
  puerta: [880, 1650, 2.6, -110, 20, 1300, -100],
  dentro: [680, 1080, 4.4, -120, -30, 640, -120],
  dos: [440, 1050, 2.0, -190, -40, 250, -170],
  FRIO: (t, P) => [300, 1010, lerp(3.0, 4.0, sm(visTSK(t, P.a, P.a + .25))), -120, -40, 450, -70],
  esconden: [-430, 1600, 2.4, -60, 40, 900, -45], taza: [505, 1040, 7.4, -85, 10, 760, -85],
  frio4: [420, 1010, 2.05, -165, 0, 300, -60],
  sirve: [520, 1045, 3.0, -120, 0, 520, -120],
  balda: (t, P) => [lerp(-560, -380, sm(P.u)), 1600, 1.4, -220, -20, 400, -140],
  costados: [700, 1080, 1.7, -150, 10, 0, -120],
  tres: [410, 1000, 2.2, -110, 20, 350, -110],
  contrato: [350, 990, 3.2, -85, 0, 470, -95], firma: [335, 990, 3.6, -85, 0, 520, -95], insContrato: [350, 990, 3.2, -85, 0, 470, -95], insFirma: [335, 990, 3.6, -85, 0, 520, -95],
  pliC: [380, 950, 4.6, -45, 40, 640, -55] };
const VIS_VIS_POS_SK = { entra: .3, rec: .3, recC: .3, ski: .3, skiC: .3, skiGrita: .3, skiArriba: .7, puerta: .3, dentro: .3, dos: .3, FRIO: .3, esconden: .3, taza: .7, frio4: .3, sirve: .3, balda: .3, costados: .3, tres: .3, contrato: .3, firma: .3, insContrato: .3, insFirma: .3, pliC: .3 };
function sceneVisitaSK(t) { const S = SKVIS, P = visPlanoSK(t, visVisPlanosSK()), n = P.n, st = visEstVisSK(t), ru = runasFrioSK(t);
  const cam = visCamSK(t, P, VIS_VIS_CAM_SK, { tiembla: n === 'FRIO' ? 6 * Math.exp(-(t - S.FRIO) * 2.2) : 0 });
  const pl = st.pliego; if (pl.lenguaSK) st.pliego = null;
  const extra = (put_, tt, D, R) => {
    /* la lengua del contrato, hasta la mano de SKI (se pinta con la cámara de ahora) */
    if (pl.lenguaSK && R.ski) { const m = R.ski.manoI || R.ski.mano || [VIS_N_SK.ski[0] + 30, 70, VIS_N_SK.ski[1]]; R.pliego = pliegoLenguaSK(put_, tt, pl.x, pl.z, [m[0], m[1] - 6, m[2]], { ...visOpcSK(D, pl.x, pl.z), anim: 'contrato', t0: S.lengua, dir: -1, firma: pl.firma, y: 0 }); }
  };
  if (n === 'ojo') { teOjoSK(t, P.a, P.b); POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * .3; return; }
  /* la Recolectora se mete en su sitio: las antenas, una a cada lado de la cara de SKI */
  if (n === 'invade') { st.rec = { ...st.rec, x: 640, z: 1035, anim: 'examina', u: sm(visTSK(t, P.a - .3, P.a + 1.1)), hacia: [250, 128], haciaM: null }; st.brusca = null; st.ski.expr = 'alarma'; }
  const R = VIS_VIS_NAVE_SK.has(n) ? visNaveSK(t, cam, st, { haces: 1, rendija: n === 'puerta' ? .8 : .5 }, extra) : teNaveSK(t, cam, st, extra);
  const pos = VIS_VIS_POS_SK[n] ?? .3; POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * pos;
  if (n === 'frio4') { POS.grimr = H * .7; }
  /* el golpe de luz de las runas en la sala (FRIO: enorme) */
  if (ru > .02 && R.ski) visFrioLuzSK(t, ru, R.ski.cara);
  if (n === 'FRIO') visFrioLuzSK(t, 1.2 * Math.exp(-Math.max(0, t - S.FRIO - .8) * 1.4) * visTSK(t, S.FRIO, S.FRIO + .1), null);
  /* los insertos: el contrato en la lengua (se lee) y la firma */
  if (n === 'insContrato' || n === 'insFirma') { const e = visTSK(t, P.a, P.a + .2); visVeloSK(.55 * e); hueInsertoPintaSK('contrato', { x: .5, y: .36 + .02 * (1 - e), esc: 2.3, rot: -.03, a: e, que: { firma: n === 'insFirma' ? clamp((t - P.a - .1) / .8) : 0 } }); }
  fadeTo('#000', 1 - visTSK(t, S.A, S.A + .5)); fadeTo('#000', visTSK(t, S.END - .3, S.END)); }
/* el Hueco 0 «a contraluz»: para que el fondo de los planos cortos de la visita no se coma a la Recolectora (nada) */

/* =====================================================================
   ESCENA 5 · LOS BULTOS (SKBUL) · en la balda: SKI en z 1595 (entre el canto, 1560, y los nichos, 1622), a 135 de alto
   ===================================================================== */
const VIS_BUL_SK = { Z: 1595, XS: -861, XF: -880, XS2: -960, XC: -1040, ZP: 1578 };
/* la pareja de pie está 70 cm a la izquierda de donde cargó: delante de su nicho vacío, lejos del Hueco 1 */
function visBulDxSK(t) { return t >= SKBUL.parece && t < SKBUL.facil ? -70 : 0; }
/* dónde está SKI leyendo las etiquetas: de la del Hueco 0 a la del 7, cada vez más deprisa (los instantes de la música) */
function visEtiquetasSK() { const B = SKBUL; return [B.etiqueta + .3, B.skuggi].concat([0, 1, 2, 3, 4, 5, 6].map(k => +(B.todos + (B.igual - .5 - B.todos) * (1 - Math.pow(1 - k / 7, 1.7))).toFixed(2))); }
function visEstBulSK(t) { const B = SKBUL, Q = VIS_BUL_SK, N = VIS_N_SK, Y = VIS_NAVE_SK.YB, st = { mesa: {}, pelusas: 'vida' };
  st.rec = { x: N.rec[0], z: N.rec[1], dir: N.rec[2], anim: visHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  st.pliego = { x: N.pliego[0], z: N.pliego[1], dir: 1, anim: 'reposo' }; st.brusca = { x: N.brusca[0], z: N.brusca[1], dir: 1, anim: 'masticar' };
  const s = { z: Q.Z, dir: 1, anim: 'reposo', y: Y };
  if (t < B.balda) { /* trepa: por los cajones, de la escalera a la balda */ const u = visTSK(t, B.trepa + .2, B.trepa + 2.6); s.x = Q.XC; s.z = 1560; s.anim = 'trepa'; s.u = u; s.y = skiTrepaYSK(u, Y);
    if (t >= B.trepa + 2.6) { const w = visTSK(t, B.trepa + 2.6, B.balda); s.anim = 'andar'; s.x = lerp(Q.XC + 40, Q.XS, w); s.z = lerp(1570, Q.Z, w); s.y = Y; } }
  else if (t < B.carga) { s.x = Q.XS; s.anim = t < B.balda + 1.2 ? 'reposo' : 'escucha'; }
  else if (t < B.depie) { s.x = Q.XS; s.carga = 0; s.cargaOp = { lote: 1, nido: nidoSK(t) };
    if (t < B.carga + 2.1) { s.anim = 'carga'; s.u = visTSK(t, B.carga, B.carga + 2.1); }
    else { s.anim = 'carga'; s.u = 1; } st.h0 = 'carga'; }
  else if (t < B.depie + 2.8) { s.x = Q.XS; s.anim = 'ponePie'; s.u = visTSK(t, B.depie, B.depie + 2.6); s.carga = 0; s.cargaOp = { lote: 1, nido: nidoSK(t) }; st.h0 = 'carga'; }
  else { /* de pie, uno frente a otro: la misma altura, los mismos hombros */ s.x = Q.XS2; s.z = Q.ZP; st.h0 = { x: Q.XF, z: Q.ZP, dir: -1 };
    if (visEnSK(t, B.silencio, B.etiqueta)) { s.anim = 'miraMano'; s.u = visTSK(t, B.silencio + .2, B.silencio + 3.2); }
    else if (visEnSK(t, B.etiqueta, B.skuggi + 2.2)) { s.anim = 'leeEtiqueta'; s.u = visTSK(t, B.etiqueta + .1, B.etiqueta + 1.6); s.x = Q.XF - 30; s.z = Q.ZP - 10; }
    if (t >= B.todos) { /* de nicho en nicho, cada vez más deprisa */ const E = visEtiquetasSK().slice(2); let k = 0; while (k < E.length - 1 && t >= E[k + 1] - .12) k++;
      const x0 = k === 0 ? Q.XF - 30 : D_NICHO_X_SK(k) - 44, x1 = D_NICHO_X_SK(k + 1) - 44, ts = E[k] + .1, te = (E[k + 1] ?? E[k] + .5) - .12;
      s.x = t < ts ? x0 : lerp(x0, x1, sm(visTSK(t, ts, te))); s.z = Q.Z - 18; s.anim = 'leeRapido'; s.t0 = B.todos; if (t >= B.igual) { s.x = D_NICHO_X_SK(7) - 44; s.anim = 'reposo'; } }
    if (t >= B.facil) { /* lo ha devuelto a su nicho (en el primer plano de facil, fuera de cuadro) y le quita el polvo */ st.h0 = null; s.x = -890 - 58; s.z = Q.Z - 12; s.anim = t >= B.mio ? 'limpia' : 'reposo'; s.dir = 1;
      if (t >= B.acorteE + .3) s.anim = 'reposo'; if (t >= B.abajo) { s.anim = 'reposo'; s.dir = 1; } } }
  if (visEnSK(t, B.pecho, B.mano)) s.cargaOp = { ...(s.cargaOp || {}), nido: true };
  st.ski = s;
  /* abajo, la mesa: el té servido; la Recolectora llama */
  st.mesa = { servida: true };
  if (t >= B.te) st.rec.mira = [-.6, -1];
  return st; }
const D_NICHO_X_SK = i => -890 + 120 * i;
let VIS_BUL_K_SK = null;
function visBulPlanosSK() { const B = SKBUL; return VIS_BUL_K_SK || (VIS_BUL_K_SK = [[B.A, 'trepa', 1.03], [B.balda, 'nichos', 1], [B.carga, 'carga', 1.04], [B.nopesa, 'skiB', 1.03], [B.vacio, 'skiBC', 1.04],
  [B.deque, 'skiB', 1.03], [B.lodemas, 'skiBC', 1.05], [B.pecho, 'nido', 1], [B.vive, 'skiLado', 1.04], [B.mano, 'manos', 1], [B.depie, 'pone', 1.03], [B.parece, 'frenteA', 1.06], [B.estaba, 'h0T', 1.08],
  [B.conozco, 'skiT', 1.03], [B.frio5, 'masT', 1.02], [B.friono, 'skiT2', 1.04], [B.para, 'para', 1.03], [B.portadores, 'fila', 1], [B.paso, 'skiT', 1.03], [B.terminaron, 'h0TT', 1.08],
  [B.murieron, 'skiT', 1.03], [B.muerte, 'paraB', 1.03], [B.silencio, 'frenteA', 1.06], [B.silencio + 3.0, 'manos2', 1], [B.etiqueta, 'etiqT', 1.04], [B.skuggi, 'skuggi', 1.02], [B.todos, 'todos', 1],
  [B.igual, 'igual', 1.04], [B.facil, 'skiBC2', 1.03], [B.mio, 'limpia', 1.03], [B.nomio, 'skiBC', 1.02], [B.acorte, 'limpia2', 1.04], [B.abajo, 'abajo', 1.04], [B.teE - 1.2, 'skiMira', 1.03]]); }
const VIS_BUL_CAM_SK = {
  trepa: (t, P) => [lerp(-1030, -950, sm(P.u)), 1580, 3.0, -115, 20, 1020, -105],
  nichos: (t, P) => [lerp(-700, -60, sm(P.u)), 1620, 2.3, -235, 10, 900, -205],
  carga: [-850, 1595, 2.7, -205, 10, 900, -200],
  skiB: [-840, 1595, 3.6, -235, -30, 1020, -235], skiBC: t => [-870 + visBulDxSK(t), 1595, 5.0, -255, -60, 1120, -255], skiBC2: t => [-880 + visBulDxSK(t), 1595, 5.4, -260, -70, 1150, -255],
  skiLado: [-830, 1595, 3.4, -230, -20, 1000, -232],
  pone: [-830, 1595, 2.9, -215, 10, 960, -210],
  dosB: [-931, 1578, 3.4, -218, 0, 1010, -218], h0C: [-900, 1578, 5.0, -255, -60, 1130, -255],
  frenteA: [-920, 1578, 3.5, -226, 0, 1010, -205], h0T: [-876, 1578, 5.6, -255, -70, 1130, -250], h0TT: [-866, 1578, 8.4, -262, -70, 1180, -262], skiT: [-944, 1578, 5.6, -255, -70, 1130, -250], skiT2: [-950, 1578, 7.0, -258, -80, 1160, -256], masT: [-952, 1578, 9.6, -262, -90, 1190, -262],
  etiqT: [-905, 1578, 4.8, -222, -30, 1110, -220], igual: [-140, 1595, 4.2, -240, -50, 1080, -235],
  para: [-760, 1600, 1.3, -300, -60, 700, -25], paraB: [-700, 1600, 1.25, -280, -40, 600, -30],
  fila: (t, P) => [lerp(-800, -420, sm(P.u)), 1620, 2.9, -240, 0, 960, -170],
  miraMano: (t, P) => [-931, 1578, lerp(3.6, 4.2, sm(P.u)), -225, -10, 1040, -225],
  etiq: [-915, 1578, 4.4, -215, -10, 1110, -215],
  todos: (t, P) => { const s = visEstBulSK(t).ski; return [s.x + 70, 1600, 2.6, -235, 10, 960, -215]; },
  limpia: [-905, 1600, 3.2, -225, 0, 1020, -220], limpia2: [-905, 1600, 3.8, -235, -20, 1060, -230],
  abajo: (t, P) => [lerp(-520, -600, sm(P.u)), 520, 1.75, -80, -30, -420, -470],
  skiMira: [-950, 1595, 3.3, -230, -10, 1000, -232] };
/* en la balda, mirando hacia fuera: el almacén entero detrás de los dos */
const VIS_BUL_TE_SK = new Set(['frenteA', 'h0T', 'h0TT', 'skiT', 'skiT2', 'masT', 'etiqT']);
const VIS_BUL_POS_SK = { abajo: .3, para: .3, paraB: .3 };
function sceneBultosSK(t) { const B = SKBUL, P = visPlanoSK(t, visBulPlanosSK()), n = P.n, st = visEstBulSK(t);
  const vB = n === 'abajo', solo = ['nido', 'manos', 'manos2', 'skuggi'].includes(n);
  if (!solo) { const cam = visCamSK(t, P, VIS_BUL_CAM_SK);
    /* el silencio: la luz baja un poco y se queda azul; la campana de la mesa, apenas */
    const sil = visEnSK(t, B.para, B.igual) ? 1 : 0;
    const R = VIS_BUL_TE_SK.has(n) ? teBaldaSK(t, cam, st) : visNaveSK(t, cam, st, { vista: vB ? 'domino' : 'balda', balda: vB, lampara: sil ? .55 : 1, haces: 1 }, null);
    if (n === 'todos') visTodosSK(t);
    /* los dos de pie: la luz se cierra sobre ellos (los demás Huecos, detrás, se apagan un poco) */
    if (R.ski && R.h0 && ['miraMano', 'skiBC', 'skiBC2'].includes(n) && !VIS_BUL_TE_SK.has(n)) visFocoSK(R.ski.cara, R.h0.cabeza, .4);
    if (R.ski) { const ru = runasFrioSK(t); if (ru > .02) visFrioLuzSK(t, ru, R.ski.cara); } }
  /* los insertos de pantalla entera */
  if (n === 'nido') hueNidoSK(t, { asoman: visTSK(t, B.pecho + .5, B.pecho + 2.2), mira: t < B.pecho + 1.6 ? 0 : 1 });
  if (n === 'manos') hueManosSK(t, { u: sm(visTSK(t, B.mano + .3, B.mano + 1.9)), entra: 1, flex: 0, brillo: 0 });
  if (n === 'manos2') { const u = visTSK(t, P.a, B.etiqueta); hueManosSK(t, { u: 1, entra: 1, flex: Math.round(visKfSK(t, [[P.a + .6, 0], [P.a + 1.4, .3], [P.a + 2.2, .3], [P.a + 2.8, 0]], 1) * 10) / 10, brillo: u > .1 && u < .9 ? visTSK(t, P.a + .3, B.etiqueta - .2) : 0, pan: 6 * u }); }
  if (n === 'skuggi') { const e = visTSK(t, P.a, P.a + .2); visNaveFondoSK(t); hueInsertoPintaSK('skuggi', { x: .5, y: .5, esc: 4, rot: .04 * Math.sin(t * .8), a: e, que: { lee: visTSK(t, P.a + .3, P.a + 1.8), sem: 0 } }); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (VIS_BUL_POS_SK[n] ?? .3);
  fadeTo('#000', 1 - visTSK(t, B.A, B.A + .3)); fadeTo('#000', visTSK(t, B.END - .3, B.END)); }
/* un foco: oscurece todo menos un óvalo entre dos puntos del mundo (barato: un degradado) */
function visFocoSK(a, b, k) { if (!a || !b) return; const p = toPx(PJ((a[0] + b[0]) / 2, -(a[1] + b[1]) / 2 + 30, (a[2] + b[2]) / 2)), r = H * .55;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(1.35, 1); const g = ctx.createRadialGradient(0, 0, r * .35, 0, 0, r); g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(1, `rgba(4,6,14,${k})`);
  ctx.fillStyle = g; ctx.fillRect(-W, -H * 2, W * 2, H * 4); ctx.restore(); T0(); }
/* detrás de un papel a pantalla entera: la luz de la nave, desenfocada (un degradado: barato) */
function visNaveFondoSK(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .46, H * .3, 0, W * .5, H * .5, W * .7); g.addColorStop(0, 'rgb(84,110,150)'); g.addColorStop(.45, 'rgb(30,40,62)'); g.addColorStop(1, 'rgb(8,10,18)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = .5; for (let k = 0; k < 26; k++) { const x = ((hsh(k, 2) * W + t * (8 + 14 * hsh(k, 3))) % (W + 40)) - 20, y = hsh(k, 4) * H, r = 2 + hsh(k, 5) * 5; ctx.fillStyle = 'rgba(190,214,255,.35)'; ctx.fillRect(x, y, r, r); } ctx.restore(); T0(); }
/* las etiquetas, una tras otra, cada vez más deprisa: van cayendo encima del plano y todas dicen lo mismo */
function visTodosSK(t) { const E = visEtiquetasSK().slice(2), B = SKBUL;
  E.forEach((te, k) => { const e = t - te; if (e < 0) return; const a = Math.min(1, e * 10) * (1 - visTSK(t, B.igual - .25, B.igual)), x = .2 + .6 * hsh(k, 21), y = .3 + .4 * hsh(k, 22);
    hueInsertoPintaSK('skuggi', { x, y: y - .04 * Math.exp(-e * 14), esc: 1.5 + .25 * k / 6, rot: (hsh(k, 23) - .5) * .5, a, que: { lee: 1, sem: k + 1 } }); }); }

/* =====================================================================
   ESCENA 6 · DOCUMENTACIÓN (SKDOC)
   ===================================================================== */
function visEstDocSK(t) { const D_ = SKDOC, N = VIS_N_SK, Y = VIS_NAVE_SK.YB, st = { mesa: { servida: true }, pelusas: 'vida' };
  /* SKI baja de la balda (por su borde derecho, delante del nicho limpio) y va a la mesa */
  const s = { x: N.ski[0], z: N.ski[1], dir: 1, anim: 'reposo' };
  if (t < D_.baja + 2.4) { const u = visTSK(t, D_.baja, D_.baja + 2.2); s.x = 230; s.z = 1556; s.anim = 'bajaBalda'; s.u = u; s.y = skiBajaYSK(u, Y); s.dir = 1; }
  else if (t < D_.nollevo) { const w = visTSK(t, D_.baja + 2.4, D_.nollevo); s.x = lerp(240, N.ski[0], w); s.z = lerp(1500, N.ski[1], w); s.anim = 'andar'; }
  if (visEnSK(t, D_.lado, D_.ladoE + .3)) { s.anim = 'senala'; s.t0 = D_.lado + .2; }
  if (visEnSK(t, D_.peligro + .45, D_.paraquien)) { s.anim = 'miraAtras'; s.t0 = D_.peligro + .3; }
  if (visEnSK(t, D_.parami, D_.paramiE + .5)) s.expr = 'alarma';
  st.ski = s;
  st.pliego = { x: N.pliego[0], z: N.pliego[1], dir: visEnSK(t, D_.lado, D_.genero) ? -1 : 1, anim: visHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  /* Brusca: en la mesa; sube a la balda (fuera de cuadro) y se come LOTE 1, 2 y 3; baja, se lo piensa, lametón, asco; vuelve a su sitio */
  const b = { x: N.brusca[0], z: N.brusca[1], dir: 1, anim: 'masticar' }, L = [D_.lote1, D_.lote2, D_.lote3];
  if (visEnSK(t, D_.lote1 - 2.6, D_.lameton + .9)) { b.y = Y; b.z = 1586; let k = 0; while (k < 2 && t >= L[k + 1] - .9) k++; const xk = i => D_NICHO_X_SK(i) - 78;
    if (t < L[0]) { b.x = xk(0); b.anim = 'subida'; }
    else if (t >= L[k] - .9 && t < L[k]) { b.x = lerp(xk(k - 1), xk(k), sm(visTSK(t, L[k] - .9, L[k] - .2))); b.anim = 'andar'; }
    else { b.x = xk(k); const e = t - L[k]; b.anim = e < 1.4 ? 'comeEtiqueta' : 'masticaMira'; b.t0 = e < 1.4 ? L[k] : L[k] + 1.4; }
    if (t >= D_.lameton) { b.x = xk(2) + 60 * visTSK(t, D_.lameton, D_.lameton + .5); b.anim = 'andar'; } }
  else if (visEnSK(t, D_.lameton + .9, D_.chillido + .4)) { const tl = D_.lameton + 2.2; b.y = 0; b.z = 1066; b.dir = 1;
    b.x = lerp(380, 520, sm(visTSK(t, D_.lameton + .9, D_.lameton + 1.6)));
    if (t < D_.lameton + 1.6) b.anim = 'andar'; else if (t < tl) { b.anim = 'estira'; b.t0 = D_.lameton + 1.6; } else if (t < tl + 1.04) { b.anim = 'lameton'; b.t0 = tl; } else { b.anim = 'asco'; b.t0 = tl + 1.04; } }
  else if (visEnSK(t, D_.chillido + .4, D_.peligro)) { b.anim = 'mirar'; b.x = 520; b.z = 1066; b.dir = -1; }
  st.brusca = b;
  /* la Recolectora: mira a SKI todo el rato; se señala la copia; le pone la tapa a la tetera */
  const r = { x: N.rec[0], z: N.rec[1], dir: N.rec[2], anim: visHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  if (visEnSK(t, D_.lameton, D_.chillido + .6)) { r.anim = 'senalaFrasco'; r.u = visTSK(t, D_.lameton, D_.lameton + 1.4); r.copia = true; }
  if (t >= D_.tapa) { r.anim = 'tapa'; r.u = visTSK(t, D_.tapa, D_.tapa + 1.5); if (t >= D_.nocorro + .3) { r.anim = visHablaSK('recolectora', t) ? 'hablar' : 'reposo'; } }
  st.rec = r;
  const tu = r.anim === 'tapa' ? r.u : t >= D_.tapa ? 1 : 0;
  st.mesa = { servida: true, tapa: tu >= .7 ? undefined : false, salto: [D_.estampida + .9, D_.estampida + 1.7, D_.estampida + 2.4] };
  st.pelusas = t >= D_.chillido ? 'esconde' : 'vida'; st.escondeT = D_.chillido + 99;
  if (t >= D_.chillido + .4) st.pelusas = 'nada';
  return st; }
let VIS_DOC_K_SK = null;
function visDocPlanosSK() { const D_ = SKDOC, e = D_.estampida; return VIS_DOC_K_SK || (VIS_DOC_K_SK = [[D_.A, 'baja', 1.03], [D_.nollevo, 'mesaT', 1.03], [D_.firmado, 'recC', 1.03], [D_.firmado2, 'pliB', 1.04], [D_.lado, 'dosSP', 1.03],
  [D_.gente, 'skiD', 1.04], [D_.genero, 'recC', 1.03], [D_.genero + 1.3, 'genero', 1.1], [D_.lote31, 'skiCC', 1.05], [D_.sentaba, 'recC', 1.05], [D_.lote1, 'brusca', 1.03], [D_.lote1 + 1.45, 'brC', 1.04], [D_.vacie, 'recBajo', 1.03],
  [D_.quien, 'skiCC', 1.03], [D_.lote2, 'brC', 1.04], [D_.lote2 + 1.6, 'recArr2', 1.02], [D_.lote3, 'brC', 1.03], [D_.copia, 'recC', 1.03], [D_.lameton, 'lameton', 1.05],
  [D_.lameton + 3.25, 'asco', 1.05], [D_.chillido, 'chillido', 1.04], [e, 'frente', 1], [e + 1.1, 'lado', 1], [e + 2.45, 'rio', 1.03], [D_.peligro, 'skiD', 1.03], [D_.peligro + 1.1, 'llega', 1.05], [D_.paraquien, 'skiCC', 1.04],
  [D_.inventario, 'ojosD', 1.06], [D_.parami, 'skiGrita', 1.08], [D_.anotaria, 'ojosD', 1.06], [D_.tapa, 'tapa', 1.04], [D_.nocorro, 'recBajo', 1.03]]); }
const VIS_DOC_CAM_SK = {
  baja: [230, 1556, 2.6, -140, 30, 1200, -130], baja2: [-560, 1580, 2.0, -200, 20, 800, -170],
  mesaT: [440, 1010, 2.1, -160, 0, 300, -60], recC: [600, 1080, 3.6, -238, -90, 450, -200], recBajo: [560, 1080, 1.95, -178, 0, 230, -34], pliB: [385, 940, 4.4, -50, 40, 640, -55],
  genero: [745, 1080, 5.0, -120, -40, 520, -120], dosSP: [345, 980, 3.6, -84, -10, 460, -84], skiD: [310, 1010, 4.6, -118, -70, 500, -110], skiCC: [306, 1010, 6.8, -126, -80, 560, -124], ojosD: [306, 1010, 9.8, -128, -90, 600, -128],
  skiGrita: [310, 1010, 3.6, -108, -50, 440, -70],
  brusca: [-640, 1500, 1.7, -230, -40, 500, -80], brC: (t, P) => { const b = visEstDocSK(t).brusca; return [b.x + 40, 1586, 3.8, -205, 0, 1100, -200]; },
  recArr2: [600, 1080, 4.4, -262, -90, 520, -240],
  lameton: [560, 1066, 3.0, -110, 0, 480, -90], asco: [560, 1066, 5.4, -70, 20, 700, -70],
  chillido: [470, 1000, 9.5, -20, 10, 700, -22],
  frente: [470, 900, 2.0, -56, 40, 260, -26], lado: (t, P) => [600 + (t - P.a) * PEL_V_SK, 1000, 6.6, -34, 30, 600, -26], rio: [400, 1010, 2.4, -92, 60, 360, -56],
  llega: [400, 1000, 2.5, -112, 0, 260, -80],
  tapa: [505, 1040, 5.4, -95, 20, 680, -95] };
/* los que se pintan en la nave de verdad (la balda); los demás, a contraluz */
const VIS_DOC_NAVE_SK = new Set(['baja', 'brusca', 'brC']);
const VIS_DOC_POS_SK = {};
function sceneDocumentacionSK(t) { const D_ = SKDOC, P = visPlanoSK(t, visDocPlanosSK()), n = P.n, st = visEstDocSK(t);
  const e = D_.estampida, cam = visCamSK(t, P, VIS_DOC_CAM_SK, { tiembla: ['frente', 'lado', 'rio'].includes(n) ? 2.4 : n === 'llega' ? 1.6 : 0 }), ON = [], ndA = VIS_DOC_NAVE_SK.has(n);
  if (n === 'frente' || n === 'lado' || n === 'chillido') st.ski = st.pliego = st.brusca = st.rec = null, st.mesa = false;
  if (n === 'rio') { st.ski = { ...st.ski, ...pelSkiSK(t, P.a) }; st.brusca = { x: lerp(120, 1050, visTSK(t, P.a, P.b + .25)), z: 965, y: 30 + 7 * Math.sin(t * 13), dir: -1, anim: 'digna', t0: P.a }; st.pliego = { ...st.pliego, y: 30 + 6 * Math.sin(t * 11 + 1), x: lerp(400, 520, P.u) }; }
  if (n === 'llega') { st.ski.dir = 1; st.ski.anim = 'miraAtras'; st.ski.t0 = P.a; }
  const R = ndA ? visNaveSK(t, cam, st, { vista: 'balda', haces: 1 }, null) : teNaveSK(t, cam, st, (put_, tt, D, R) => {
    if (n === 'frente') pelFrenteSK(put_, tt, e); if (n === 'lado') pelLadoSK(put_, tt, P.a); if (n === 'rio') pelRioSK(put_, tt, P.a, {});
    /* las últimas, pequeñas, que pasan corriendo por delante de SKI */
    if (n === 'skiD' && t >= D_.peligro && t < D_.peligro + 1.1) for (let k = 0; k < 3; k++) { const b = pelBrincoSK(tt, k, 3); pelUnaSK(put_, tt, 210 + (tt - D_.peligro - .16 * k) * 330, 84 + b.y * 12, 985, k ? 1 : 2, { sem: k, sq: b.sq, sombra: false }); }
    /* un chillido: una pelusa, tan tranquila; y de pronto, no */
    if (n === 'chillido') { const a = tt - D_.chillido, w = a < .3, b = w ? 0 : Math.abs(Math.sin(a * 19)) * 5; pelUnaSK(put_, tt, 470, w ? 0 : b + 5 * Math.exp(-(a - .3) * 6), 1000, 4, { sem: 4, k: 1.35, fase: w ? Math.floor(tt * 2) % 3 : undefined, mira: w ? -1 : a < .62 ? 1 : 0, ojos: w ? 'a' : 's', sq: w ? 0 : a < .4 ? -1 : 0 }); if (a > .55) pelUnaSK(put_, tt, 436, Math.abs(Math.sin(a * 17)) * 4, 1015, 2, { sem: 1, ojos: 's', mira: 1 }); if (a > .68) pelUnaSK(put_, tt, 505, Math.abs(Math.sin(a * 15)) * 4, 1020, 3, { sem: 2, ojos: 's', mira: -1 }); }
    /* lo que viene: al fondo, el polvo de cada clac, más cerca cada vez */
    if (n === 'llega') for (let k = 0; k < 5; k++) { olaPolvoSK(put_, tt, P.a + .1 + .36 * k, 60 + 60 * k, 1960 - 120 * k, { y: 60, r: 190, n: 6, dur: 1.6, sem: 30 + k, a: .85 }); olaAstillasSK(put_, tt, P.a + .1 + .36 * k, 60 + 60 * k, 260, 1960 - 120 * k, { n: 14, sem: k }); }
  }, n === 'frente' ? { sol: [.5, .4, .9], brillo: 1 } : n === 'genero' ? { calido: .5 } : {});
  /* las onomatopeyas */
  [D_.lote1, D_.lote2, D_.lote3].forEach((tl, k) => ON.push(['¡ÑAM!', tl + .42, D_NICHO_X_SK(k) - 30, 280, 1586, { k: .7 }]));
  ON.push(['¡LAMP!', D_.lameton + 2.45, 580, 110, 1066, { k: .6 }], ['¡IIIK!', D_.chillido + .3, 470, 40, 1000, { k: 1 }], ['¡IIK!', D_.chillido + .62, 505, 32, 1000, { k: .7, rot: .08 }]);
  if (n === 'llega') for (let k = 0; k < 5; k++) visOnoSK('clac', t, P.a + .1 + .36 * k, 80 + 40 * k, 190, 1700 - 100 * k, { k: .5 + .14 * k, dur: .4, rot: k % 2 ? .06 : -.06 });
  for (const [s, t0, x, h, z, o] of ON) visOnoSK(s, t, t0, x, h, z, o);
  if (R.ski) { const ru = runasFrioSK(t); if (ru > .02) visFrioLuzSK(t, ru, R.ski.cara); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * (VIS_DOC_POS_SK[n] ?? .3);
  fadeTo('#000', 1 - visTSK(t, D_.A, D_.A + .3)); fadeTo('#000', visTSK(t, D_.END - .25, D_.END)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (las claves que lee m5TiemposSK de 65_musica.js)
   ===================================================================== */
function visTiemposSK() { const V = SKVIS, B = SKBUL, D_ = SKDOC, r = v => +(+v).toFixed(2);
  return {
    SKVIS: { entra: r(V.A + .2), chistera: r(V.chistera + .5), inclina: r(V.inclina + .4), esconden: r(V.silencio + .15), tiembla: [r(V.silencio + .4), r(V.nolosabe)], sirve: [r(V.sirve + .6), r(V.sirve + 1.9)],
      costados: r(V.costados + .2), lengua: r(V.lengua), firma: [r(V.firma + .2), r(V.firma + 1.7)] },
    SKBUL: { trepa: [r(B.trepa + .2), r(B.trepa + 2.6)], carga: r(B.carga + 1.1), pecho: r(B.pecho + .5), mano: r(B.mano + .4), depie: r(B.depie + 2.2), etiquetas: visEtiquetasSK(), te: r(B.te) },
    SKDOC: { baja: [r(D_.baja + 1.1), r(D_.baja + 1.9)], lotes: [D_.lote1, D_.lote2, D_.lote3].map(v => r(v + .42)), lameton: r(D_.lameton + 2.45), chillidos: [r(D_.chillido), r(D_.chillido + .55)],
      estampida: [r(D_.estampida), r(D_.peligro - .2)], saltan: [r(D_.estampida + .9), r(D_.estampida + 1.7), r(D_.estampida + 2.4)], tapa: r(D_.tapa + 1.05) } }; }
