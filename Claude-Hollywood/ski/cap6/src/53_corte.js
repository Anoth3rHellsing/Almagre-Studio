/* =====================================================================
   SKI · capítulo 6 «Paga doble» · director D5 · 53_corte.js (prefijo cor / COR_, sufijo SK)
   · sceneArribaSK(t)   SKCOR 154,9–287,7  «Las de arriba»: la escalera y el montaplatos de Serrín (viaje 1), el Tentetieso, el Salón de Té
                         y la conversación seria de la Marquesa con SKI (de SKCOR.toctoc a SKCOR.manonegra), el contrato, el tapete y el clic.
   · corTiemposSK()     los instantes finos para la música y el sonido (C6): { SKCOR: {…} }
   · COR_SK             los sitios de continuidad (dónde acaba cada uno: lo lee D6 para empezar SKENR)
   Dos decorados de E3 (28_casa.js): casEscaleraSK (de SKCOR.A a SKCOR.salon) y casSalonSK (de SKCOR.salon al final). De día (la lámpara encendida)
   hasta SKCOR.clic; ahí se apaga (o.clic) y es de noche: el velo azul lo pone D.fin() a todo (a los juguetes no se les pasa o.noche).
   Cada parte tiene el ESTADO del mundo en t (corEstEscSK / corEstSalSK: dónde está cada uno) y la LISTA DE PLANOS ([t0, 'plano', empuje]) con su
   cámara: el plano solo elige la cámara y los insertos; lo que pasa entre dos cortes casa.
   LA MESA: la Marquesa preside en su sillón (D.marquesa). SKI no se sienta en la silla de invitado de E3 (a 320 cm de ella no le llegaría la
   mano): se sienta a su derecha, en la cabecera, en una silla de invitado que pinto yo con el mismo sprite (COR_SAL_SK.ski), a un palmo de
   su mano; la silla de E3 la ocupa Brusca para comerse la servilleta, y Pliego está de pie a su lado. La muñeca de al lado (la de los nudillos)
   es la primera de la Corte, sentada en la esquina de la mesa junto a SKI (COR_SAL_SK.vecina); su silla de la fila queda vacía.
   ===================================================================== */
const corTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const corEnSK = (t, a, b) => t >= a && t < b;
function corPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre de E3 ([x, z, ps, yc, sy, cz, cy, tx]) o una función (t, P) que lo da; empuje lento hasta el corte; o.tiembla (px de 720) */
function corCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = casCamSK(c0), k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function corLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function corHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function corVeloSK(a, col = '6,8,20') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un camino de puntos [[x, z]…] recorrido con v 0…1 (tramos iguales) */
function corCaminoSK(P, v) { const n = P.length - 1, f = Math.min(n - 1e-6, Math.max(0, v) * n), i = Math.floor(f), w = f - i; return [lerp(P[i][0], P[i + 1][0], w), lerp(P[i][1], P[i + 1][1], w)]; }
/* una onomatopeya en el mundo (toc, bong): letras de píxel encima de todo */
function corOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 14)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 60 * (o.max ?? 1)), Math.round(u * 1.6 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#24140e'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff6e0');
  ctx.restore(); T0(); }
/* SKI con la continuidad del capítulo (skiEstadoSK) y la expresión de su línea; q: {x, z, dir, anim, …} */
function corSkiSK(put_, t, D, q, extra) { if (!q) return null; const ex = corLineaSK('ski', t, .3), o = { ...skiEstadoSK(t), ...D.opcSK(q.x, q.z), ...q, ...(extra || {}) }; delete o.x; delete o.z;
  if (o.expr === undefined && ex && ex.face && ex.face.expr) o.expr = ex.face.expr; if (!o.expr) delete o.expr; return skiSK(put_, t, q.x, q.z, o); }
function corMonSK(put_, t, D, id, q) { if (!q) return null; const o = { ...D.opcSK(q.x, q.z), ...q }; delete o.x; delete o.z; return monstruoSK(put_, t, id, q.x, q.z, o) || { cabeza: [q.x, 80, q.z] }; }

/* =====================================================================
   1 · LA ESCALERA Y EL MONTAPLATOS (de SKCOR.A a SKCOR.salon) · casEscaleraSK
   Al pie: SKI, Brusca y Pliego en D.suelo, delante de la cesta; Serrín en la cesta (D.cesta.serrin) con la zarpa en la soga.
   El VIAJE 1 (viajesSK()[0]): Serrín tira en SKCOR.tira; la cesta sale a los 0,25 s y llega a ras del rellano en SKCOR.llegan (u 0 → 1, suave).
   Arriba: salen de la cesta (D.llegada) y, después del corte, el Tentetieso (D.tentetieso, alto D.alto) delante de la puerta de la Corte.
   ===================================================================== */
const COR_ESC_SK = { TOP: 3640, TENTE: [0, 7440], SKI0: [-96, 7380], BRUSCA0: [-230, 7330], PLIEGO0: [-330, 7300], ZPASO: 7500, PIE: { brusca: [-1720, 4650], pliego: [-1560, 4600] } };
function corViajeSK(t) { const S = SKCOR, a = S.tira + .25, b = S.llegan, r = .7, L = b - a, v = clamp((t - a) / L), e = r / L;   /* arranca y frena en 0,7 s; en medio, a velocidad constante */
  const f = x => x < e ? x * x / (2 * e) : x > 1 - e ? 1 - e - (1 - x) * (1 - x) / (2 * e) + e / 2 : x - e / 2; return f(v) / (1 - e); }
/* el ángulo del Tentetieso (rad, + hacia la derecha) y lo que necesita jugTentetiesoSK: los dos empujones (lado +1: SKI está a su izquierda) y lo que devuelve */
function corTenteSK(t) { const S = SKCOR;
  if (t < S.empujon1 + .05) return { anim: 'quieto' };
  if (t < S.vuelve1) return { anim: 'empujado', lado: 1, fuerza: 1, u: sm(corTSK(t, S.empujon1 + .1, S.empujon1 + .75)) };
  if (t < S.empujon2 + .05) return { anim: 'vuelve', t0: S.vuelve1, desde: 1.35, lado: 1 };
  if (t < S.vuelve2) return { anim: 'empujado', lado: 1, fuerza: 1.15, u: sm(corTSK(t, S.empujon2 + .1, S.empujon2 + .6)) };
  /* el segundo vuelve con más fuerza; luego se queda meciéndose, tieso, delante de la puerta (no reacciona a quien no empuja) */
  return { anim: 'vuelve', t0: S.vuelve2, desde: 1.55, lado: 1 }; }
/* el instante del cabezazo de cada vuelta (π / ω del péndulo de K3: 0,4545 s; con poca cuerda el reloj del juguete va algo más lento) */
let COR_GOLPES_SK = null;
function corGolpesSK() { if (COR_GOLPES_SK) return COR_GOLPES_SK; const S = SKCOR;
  const pico = (t0, desde) => { const o = { anim: 'vuelve', t0, desde, lado: 1 }; let mn = 9, tm = t0 + .45; if (typeof jugTentetiesoAngSK !== 'function') return tm;
    for (let t = t0; t < t0 + 1.3; t += .005) { const a = jugTentetiesoAngSK(t, o); if (a < mn) { mn = a; tm = t; } } return tm; };
  return (COR_GOLPES_SK = [pico(S.vuelve1, 1.35), pico(S.vuelve2, 1.55)].map(v => +v.toFixed(3))); }
function corEstEscSK(t) { const S = SKCOR, Q = COR_ESC_SK, st = {}, est = skiEstadoSK(t), bol = botonesSK(t);
  const D0 = { suelo: CAS_ESC_SK.SUELO, llegada: CAS_ESC_SK.LLEGADA }, C = CAS_ESC_SK.CESTA, cesta = { ski: [C.x - 170, C.z - 30], brusca: [C.x - 20, C.z + 70], pliego: [C.x + 150, C.z - 90] };
  st.u = t < S.tira ? 0 : corViajeSK(t); st.serrin = { anim: 'espera' };
  if (corEnSK(t, S.paga - .1, S.paga + 1.6)) st.serrin = { anim: 'cobra', t0: S.paga - .1, dur: 1.6 };
  else if (corEnSK(t, S.tira, S.llegan - .1)) st.serrin = { anim: 'tira' };
  if (corEnSK(t, S.montaplatos - .3, S.quita)) st.serrin.serrin = .25;   /* se le escapa un hilillo: le hace gracia su propia respuesta */
  if (t < S.paga + .55) { /* al pie: llegan andando desde la izquierda (vienen del campamento) y se paran delante de la cesta */
    const v = corTSK(t, S.A, S.A + 2.1), w2 = corTSK(t, S.A + .3, S.A + 2.5), w3 = corTSK(t, S.A + .5, S.A + 2.9);
    st.ski = { x: lerp(D0.suelo.ski[0] - 520, D0.suelo.ski[0], v), z: D0.suelo.ski[1], dir: 1, anim: v < 1 ? 'andar' : 'miraArriba' };
    if (t >= S.cesta) { st.ski.anim = 'reposo'; st.ski.dir = -1; }
    if (corEnSK(t, S.paga - .2, S.paga + .55)) { st.ski.anim = 'mano'; st.ski.t0 = S.paga - .2; }
    st.brusca = { x: lerp(COR_ESC_SK.PIE.brusca[0] - 620, COR_ESC_SK.PIE.brusca[0], w2), z: COR_ESC_SK.PIE.brusca[1], dir: 1, anim: w2 < 1 ? 'andar' : 'masticar' };
    st.pliego = { x: lerp(COR_ESC_SK.PIE.pliego[0] - 660, COR_ESC_SK.PIE.pliego[0], w3), z: COR_ESC_SK.PIE.pliego[1], dir: w3 < 1 ? 1 : -1, anim: w3 < 1 ? 'saltitos' : 'reposo' };
    if (t >= S.cesta) st.pliego.dir = -1;
  } else if (t < S.llegan + .25) { /* dentro de la cesta (se han subido durante el inserto de la zarpa) */
    st.ski = { x: cesta.ski[0], z: cesta.ski[1], dir: 1, anim: 'reposo' };
    if (corEnSK(t, S.bando, S.montaplatosE)) st.ski.dir = 1;
    if (corEnSK(t, S.quita, S.quita + 1.35)) { st.ski.anim = 'cambia'; st.ski.u = .45 * corTSK(t, S.quita + .05, S.quita + 1.2); st.ski.gorro = false; st.ski.tapete = false; }
    st.brusca = { x: cesta.brusca[0], z: cesta.brusca[1], dir: 1, anim: 'masticar' };
    st.pliego = { x: cesta.pliego[0], z: cesta.pliego[1], dir: -1, anim: corEnSK(t, S.suben, S.bando) ? 'asustado' : 'reposo' };
  } else if (t < S.empujon1) { /* arriba: se bajan de la cesta al rellano */
    const v = corTSK(t, S.llegan + .25, S.llegan + 1.5);
    st.ski = { x: lerp(cesta.ski[0], D0.llegada.ski[0] + 250, v), z: lerp(cesta.ski[1], D0.llegada.ski[1] + 120, v), dir: 1, anim: v < 1 ? 'andar' : 'reposo' };
    st.brusca = { x: lerp(cesta.brusca[0], D0.llegada.brusca[0] + 200, v), z: lerp(cesta.brusca[1], D0.llegada.brusca[1] + 100, v), dir: 1, anim: v < 1 ? 'andar' : 'masticar' };
    st.pliego = { x: lerp(cesta.pliego[0], D0.llegada.pliego[0] + 220, v), z: lerp(cesta.pliego[1], D0.llegada.pliego[1] + 80, v), dir: 1, anim: v < 1 ? 'saltitos' : 'reposo' };
  } else { /* EL TENTETIESO */
    const [g1, g2] = corGolpesSK(), s = { x: Q.SKI0[0], z: Q.SKI0[1], dir: 1, anim: 'reposo' };
    if (corEnSK(t, S.empujon1, S.vuelve1)) { s.anim = 'empuja'; s.t0 = S.empujon1; }
    else if (corEnSK(t, g1 - .08, S.empujon2)) { s.anim = 'cabezazo'; s.t0 = g1 - .08; s.x -= 10 * sm(corTSK(t, g1, g1 + .5)); s.expr = 'dolor'; }
    if (t >= S.empujon2) s.x -= 10;
    if (corEnSK(t, S.empujon2, S.vuelve2)) { s.anim = 'empuja'; s.t0 = S.empujon2 - .05; s.x += 6; }
    else if (t >= g2 - .08 && t < S.brusca + .3) { s.anim = 'cabezazo'; s.t0 = g2 - .08; s.x -= 46 * sm(corTSK(t, g2, g2 + .6)); s.expr = 'dolor'; }
    if (t >= S.brusca + .3) { s.x -= 46; s.anim = 'reposo'; s.expr = t < S.debajo ? 'alarma' : undefined; s.dir = 1; }
    /* SKI la mira pasar, y pasa por debajo igual que ella (agachado, por detrás del Tentetieso, hacia la puerta) */
    if (t >= S.debajo + .35) { const v = corTSK(t, S.debajo + .35, S.salon - .1), P = [[s.x, s.z], [-60, Q.ZPASO], [70, Q.ZPASO + 30], [40, 7700]], p = corCaminoSK(P, v);
      s.x = p[0]; s.z = p[1]; s.anim = v < 1 ? 'agachadoAnda' : 'reposo'; s.dir = v < .8 ? 1 : -1; delete s.expr; }
    st.ski = s;
    const b = { x: Q.BRUSCA0[0], z: Q.BRUSCA0[1], dir: 1, anim: 'masticar' };
    if (t >= S.brusca) { const v = corTSK(t, S.brusca + .1, S.debajo + .6), P = [[b.x, b.z], [-80, Q.ZPASO], [60, Q.ZPASO + 10], [180, 7720]], p = corCaminoSK(P, v);
      b.x = p[0]; b.z = p[1]; b.anim = v < 1 ? 'agachada' : 'masticar'; b.dir = v < 1 ? 1 : -1; }
    st.brusca = b;
    st.pliego = { x: Q.PLIEGO0[0], z: Q.PLIEGO0[1], dir: 1, anim: t >= S.debajo + 1.2 ? 'saltitos' : 'reposo' };
    if (t >= S.debajo + 1.2) { const v = corTSK(t, S.debajo + 1.2, S.salon); st.pliego.x = lerp(Q.PLIEGO0[0], -150, v); st.pliego.z = lerp(Q.PLIEGO0[1], 7650, v); }
    if (corEnSK(t, g2, g2 + .9)) { st.pliego.anim = 'asustado'; }
    st.tente = corTenteSK(t);
  }
  if (corEnSK(t, S.paga - .6, S.paga + .3)) st.ski.bolsa = bol; void est;
  return st; }
let COR_ESC_K_SK = null;
function corEscPlanosSK() { const S = SKCOR, [g1, g2] = corGolpesSK(); return COR_ESC_K_SK || (COR_ESC_K_SK = [[S.A, 'pared', 1], [S.escalera + 1.2, 'general', 1.04], [S.cesta, 'pie', 1.03], [S.sube, 'skiPie', 1.04],
  [S.unboton, 'oso', 1.04], [S.paga - .1, 'zarpa', 1.05], [S.tira, 'cesta', 1], [S.suben + .4, 'viaje', 1], [S.bando, 'cesta', 1], [S.montaplatos, 'osoC', 1.03], [S.quita, 'skiC', 1.02],
  [S.llegan, 'arriba', 1.03], [S.empujon1, 'puerta', 1.02], [g1 - .25, 'golpe', 1.04], [S.empujon2, 'puerta', 1.02], [g2 - .25, 'golpe', 1.06], [g2 + .7, 'puerta', 1.0], [S.debajo + .1, 'mira', 1.03], [S.debajo + .9, 'puerta', 1.0]]); }
/* las cámaras de la escalera (las de E3 y las mías: [x, z, ps, yc, sy, cz, cy]) */
const COR_ESC_CAM_SK = {
  pared: (t, P) => casSubeSK([-1200, 2600, .34, -260, 160, -1800, -200], 1900 * sm(P.u)),            /* «la escalera es una pared»: de los tres, chiquitos al pie, hasta arriba */
  general: CAS_ENC_SK.escalera.general,
  pie: [-2030, 4700, 1.9, -120, 90, 3500, -150],
  skiPie: [-1970, 4560, 4.4, -112, -10, 3600, -130], oso: [-2110, 5180, 3.6, -110, 20, 4000, -400],
  zarpa: [-2075, 5170, 4.6, -92, 10, 4500, -360],
  cesta: (t, P) => casSubeSK([-2290, 5080, 2.8, -92, 30, 3700, -440], COR_ESC_SK.TOP * corViajeSK(t)),
  viaje: CAS_ENC_SK.escalera.viaje,
  osoC: (t, P) => casSubeSK([-2130, 5150, 4.4, -100, 0, 3900, -430], COR_ESC_SK.TOP * corViajeSK(t)),
  skiC: (t, P) => casSubeSK([-2440, 5070, 4.7, -92, 40, 3900, -440], COR_ESC_SK.TOP * corViajeSK(t)),
  arriba: [-1750, 5700, .95, -3740, 110, 4000, -3880],
  puerta: [-60, 7440, 2.1, -3740, 60, 6400, -3752],
  golpe: [-70, 7420, 3.6, -3760, 10, 6800, -3764],
  mira: [-120, 7400, 3.0, -3726, 30, 6700, -3745] };
const COR_ESC_POS_SK = { pared: .7, general: .7, pie: .75, skiPie: .3, oso: .3, zarpa: .3, cesta: .3, viaje: .3, osoC: .3, skiC: .3, arriba: .7, puerta: .3, golpe: .3, mira: .3 };
function corEscaleraSK(t) { const S = SKCOR, P = corPlanoSK(t, corEscPlanosSK()), n = P.n, st = corEstEscSK(t), [g1, g2] = corGolpesSK();
  const tiembla = n === 'golpe' ? 5 * Math.exp(-Math.max(0, t - (t > g2 - .5 ? g2 : g1)) * 7) * (t > (t > g2 - .5 ? g2 : g1) ? 1 : 0) : 0;
  camSet(corCamSK(t, P, COR_ESC_CAM_SK, { tiembla })); let R = {};
  casEscaleraSK(put, t, { grado: GRADO6_SK, u: st.u, dir: 1, serrin: false, items: (put_, tt, D) => {
    const ce = D.cesta; R.serrin = jugSerrinSK(put_, tt, ce.serrin[0], ce.serrin[1], { ...D.opcSK(ce.serrin[0], ce.serrin[1]), dir: -1, ...st.serrin });
    R.ski = corSkiSK(put_, tt, D, st.ski); R.brusca = corMonSK(put_, tt, D, 'brusca', st.brusca); R.pliego = corMonSK(put_, tt, D, 'pliego', st.pliego);
    if (st.tente) { const [x, z] = COR_ESC_SK.TENTE; R.tente = jugTentetiesoSK(put_, tt, x, z, { ...D.opcSK(x, z), ...st.tente }); }
    /* el botón: de la mano de SKI a la zarpa de Serrín */
    if (corEnSK(tt, S.paga - .1, S.paga + .9) && R.ski && R.ski.mano && R.serrin && R.serrin.mano) { const v = sm(corTSK(tt, S.paga + .05, S.paga + .55)), a = R.ski.mano, b = R.serrin.mano;
      if (v < 1) jugUtilSK(put_, 'boton', lerp(a[0], b[0], v), lerp(a[2], b[2], v) - .5, { y: lerp(a[1], b[1], v) + 90 * Math.sin(v * Math.PI) - 4, c: 2, canto: v > .2 && v < .8 ? 1 : 0 }); }
  } });
  /* los bocadillos: arriba o abajo según el plano (ninguno tapa la cara de quien habla) */
  const pos = COR_ESC_POS_SK[n] ?? .3; POS.ski = POS.serrin = POS.pliego = POS.grimr = H * pos;
  /* el BONG del cabezazo y el toc del empujón */
  if (['puerta', 'golpe'].includes(n)) { const [x, z] = COR_ESC_SK.TENTE; for (const g of [g1, g2]) corOnoSK('BONG', t, g, x - 60, COR_ESC_SK.TOP + 170, z - 40, { k: g === g2 ? 1.3 : 1, dur: .65 }); }
  return R; }

/* =====================================================================
   2 · EL SALÓN DE TÉ (de SKCOR.salon al final) · casSalonSK
   Sitios (cm, los de E3 y los míos): la Marquesa en su sillón D.marquesa [−1150, 900] (dir 1); SKI SENTADO a su derecha en COR_SAL_SK.ski
   (dir −1, mirándola; asiento D.asiento 41,6) en mi silla; Pliego de pie a su lado (COR_SAL_SK.pliego); Brusca en la silla de invitado de E3,
   junto a la servilleta (D.servilleta). La vecina (muñeca 0) en la esquina de la mesa (COR_SAL_SK.vecina), las otras once en D.sillas[1…11].
   La taza de SKI en la esquina de la mesa (COR_SAL_SK.taza): en su mano entre SKCOR.mirataza y el final de SKCOR.bebe.
   ===================================================================== */
const COR_SAL_SK = { ski: [-1097, 893], silla: [-1095, 902], vecina: [-1050, 908], pliego: [-955, 722], brusca: [-835, 700], taza: [-985, 54, 846],
  ENTRA: { ski: [-1430, 1250], brusca: [-1560, 1330], pliego: [-1300, 1300] } };
function corEstSalSK(t) { const S = SKCOR, Q = COR_SAL_SK, st = {}, asiento = CAS_SAL_SK.ASIENTO;
  /* SKI: entra, se queda en la puerta (y saluda: «no gesticule»), va a su silla y se sienta */
  const ss = { x: Q.ENTRA.ski[0], z: Q.ENTRA.ski[1], dir: 1, anim: 'reposo' };
  if (t < S.salon + 1.6) { const v = corTSK(t, S.salon, S.salon + 1.5); ss.x = lerp(Q.ENTRA.ski[0] - 160, Q.ENTRA.ski[0], v); ss.z = lerp(Q.ENTRA.ski[1] + 120, Q.ENTRA.ski[1], v); ss.anim = v < 1 ? 'andar' : 'reposo'; }
  if (corEnSK(t, S.puertaE - .2, S.gesticule + 1.1)) { ss.anim = 'mano'; ss.t0 = S.puertaE - .2; }
  if (corEnSK(t, S.gesticule + 1.1, S.gesticule + 2)) { ss.anim = 'reposo'; ss.expr = 'alarma'; }
  const ta = S.gesticuleE - 1.9, tb = S.sienta + .45;
  if (t >= ta) { const v = corTSK(t, ta, tb), p = corCaminoSK([Q.ENTRA.ski, [-1330, 1000], [-1300, 830], [-1180, 815], [Q.ski[0] + 20, Q.ski[1] - 30]], v); ss.x = p[0]; ss.z = p[1]; ss.anim = v < 1 ? 'andar' : 'reposo'; ss.dir = v < .55 ? -1 : 1; }
  if (t >= tb) { ss.x = Q.ski[0]; ss.z = Q.ski[1]; ss.dir = -1; ss.y = asiento; ss.anim = 'sentadoMesa'; ss.sentado = 1;
    /* la taza: la coge, la mira (con el meñique), «Está vacía», «Bébaselo», bebe nada y la deja */
    if (corEnSK(t, S.mirataza, S.bebe)) { ss.anim = 'taza'; ss.taza = 1; }
    if (corEnSK(t, S.bebe, S.bebe + 1.7)) { ss.anim = 'bebe'; ss.t0 = S.bebe; ss.taza = 1; }
    /* toc, toc: mira el pecho, la Marquesa le toca el hombro: lo mira */
    if (corEnSK(t, S.toctoc + .9, S.toc)) ss.expr = 'alarma';
    /* los nudillos: se vuelve hacia la vecina (dir 1), toc, y se le va la mano de golpe */
    if (corEnSK(t, S.nudillos, S.huecasE + .2)) { ss.anim = 'nudillos'; ss.t0 = S.nudillos + .15; ss.dir = 1; }
    if (corEnSK(t, S.huecasE + .2, S.porcelana + 1)) ss.dir = 1;
    /* la mano negra */
    if (corEnSK(t, S.manonegra, S.llave + 1.2)) { ss.anim = 'miraManoSentado'; ss.t0 = S.manonegra; }
    /* SKI y Pliego se miran; el contrato (la lengua de Pliego hasta su mano), firma */
    if (corEnSK(t, S.semiran, S.firma + 1.25)) ss.dir = 1;
    if (t >= S.firma + 1.25) ss.dir = -1; }
  st.ski = ss;
  /* Pliego: entra, se pone de pie junto a SKI; se miran; la lengua del contrato de «Redacta» a la firma */
  const pp = { x: Q.ENTRA.pliego[0], z: Q.ENTRA.pliego[1], dir: 1, anim: 'reposo' };
  if (t < S.salon + 1.9) { const v = corTSK(t, S.salon + .2, S.salon + 1.8); pp.x = lerp(Q.ENTRA.pliego[0] - 180, Q.ENTRA.pliego[0], v); pp.z = lerp(Q.ENTRA.pliego[1] + 100, Q.ENTRA.pliego[1], v); pp.anim = v < 1 ? 'saltitos' : 'reposo'; }
  const pa = S.salon + 1.9, pm = S.puertaE - .3, pb = S.gesticule + 1.4, P1 = [-1270, 770];
  if (t >= pa) { const v = corTSK(t, pa, pm), p = corCaminoSK([Q.ENTRA.pliego, [-1290, 980], P1], v); pp.x = p[0]; pp.z = p[1]; pp.anim = v < 1 ? 'saltitos' : 'reposo'; pp.dir = -1; }
  if (t >= pm) { const v = corTSK(t, pm, pb), p = corCaminoSK([P1, [-1100, 700], Q.pliego], v); pp.x = p[0]; pp.z = p[1]; pp.anim = v < 1 ? 'saltitos' : 'reposo'; pp.dir = 1; }
  if (t >= pb) { pp.x = Q.pliego[0]; pp.z = Q.pliego[1]; pp.dir = -1; pp.anim = corHablaSK('pliego', t) ? 'hablar' : 'reposo';
    if (corEnSK(t, S.toctoc, S.toc + 1.2)) pp.anim = 'asustado';
    if (corEnSK(t, S.llave, S.llaveE)) pp.anim = 'emocionado';
    if (corEnSK(t, S.redactaE - .1, S.firma + 1.25)) { pp.lengua = true; pp.firma = clamp((t - S.firma - .15) / 1.0); } }
  st.pliego = pp;
  /* Brusca: entra, va a la silla de invitado de E3 (junto a la servilleta) y se la come */
  const bb = { x: Q.ENTRA.brusca[0], z: Q.ENTRA.brusca[1], dir: 1, anim: 'masticar' };
  if (t < S.salon + 2.2) { const v = corTSK(t, S.salon + .4, S.salon + 2.1); bb.x = lerp(Q.ENTRA.brusca[0] - 200, Q.ENTRA.brusca[0], v); bb.z = lerp(Q.ENTRA.brusca[1] + 100, Q.ENTRA.brusca[1], v); bb.anim = v < 1 ? 'andar' : 'masticar'; }
  /* cruza en dos tramos, antes de que SKI vaya a sentarse: por la izquierda mientras habla la Marquesa, y por delante en el plano de la puerta */
  const ba = S.salon + 2.2, bm = S.puertaE - .3, bz = S.gesticule + 1.4, B1 = [-1330, 690];
  if (t >= ba) { const v = corTSK(t, ba, bm), p = corCaminoSK([Q.ENTRA.brusca, [-1400, 900], B1], v); bb.x = p[0]; bb.z = p[1]; bb.anim = v < 1 ? 'andar' : 'masticar'; bb.dir = -1; }
  if (t >= bm) { const v = corTSK(t, bm + .1, bz), p = corCaminoSK([B1, [-1060, 640], Q.brusca], v); bb.x = p[0]; bb.z = p[1]; bb.anim = v < 1 ? 'andar' : 'masticar'; bb.dir = 1; }
  if (t >= bz) { bb.x = Q.brusca[0]; bb.z = Q.brusca[1]; bb.dir = 1; bb.anim = 'masticar';
    if (corEnSK(t, S.servilleta - .2, S.servilleta + 1.4)) { bb.anim = 'comeServilleta'; bb.t0 = S.servilleta - .2; bb.servilleta = 1; }
    if (corEnSK(t, S.ojos, S.grieta)) bb.anim = 'mirar'; }
  st.brusca = bb;
  st.servilleta = t < S.servilleta + .1;
  st.taza = !(t >= S.mirataza && t < S.bebe + 1.7) && t >= S.sirven - 2;
  /* la Marquesa: solo mueve los ojos (o.mira) y, muy de vez en cuando, una mano, despacísimo */
  const mq = { anim: 'sentada', mira: t < tb ? -1 : 1 };
  if (corEnSK(t, S.mano, S.toctoc)) { mq.anim = 'alarga'; mq.u = .9 * sm(corTSK(t, S.mano, S.toctoc)); }
  if (corEnSK(t, S.toctoc, S.relleno + 1.4)) { mq.anim = 'toca'; mq.t0 = S.toctoc; mq.dur = 1.6; }
  if (corEnSK(t, S.relleno + 1.4, S.toc - .25)) { mq.anim = 'alarga'; mq.u = .9; }
  if (corEnSK(t, S.toc - .25, S.toc + .38)) { mq.anim = 'toca'; mq.t0 = S.toc - .25; mq.dur = 1.6; mq.y = 8; }   /* un solo toc en el hombro */
  if (corEnSK(t, S.toc + .38, S.tambien)) { mq.anim = 'alarga'; mq.u = .9 * (1 - sm(corTSK(t, S.toc + .6, S.tambien - .2))); mq.y = 8 * (1 - corTSK(t, S.toc + .38, S.toc + .8)); }   /* y la retira, despacio */
  if (corEnSK(t, S.grieta, S.queriaE - 1.2)) { mq.anim = 'tocaGrieta'; mq.t0 = S.grieta; mq.dur = 2.4; }
  if (corEnSK(t, S.nudillos + .3, S.porcelana)) mq.mira = 1;
  if (corEnSK(t, S.tapete - .1, S.anticipo)) { mq.anim = 'poneTapete'; mq.t0 = S.tapete - .1; mq.dur = 2.0; }
  if (corEnSK(t, S.anticipo, S.clic + .4)) { mq.anim = 'daBotones'; mq.t0 = S.anticipo; mq.dur = 1.8; }
  st.marquesa = mq;
  /* la Corte: doce pares de ojos. Miran a la puerta cuando entran, luego a la Marquesa (que habla), y en «ojos» a SKI de golpe, todas a la vez */
  let mira = t < S.salon + .7 ? 0 : t < tb ? -1 : 0;
  if (corEnSK(t, S.sienta + .5, S.ojos)) mira = corHablaSK('marquesa', t) ? -1 : corHablaSK('ski', t) ? -1 : 0;
  if (t >= S.ojos + .35) mira = -1;
  if (corEnSK(t, S.nudillos + .25, S.porcelana + .6)) mira = -1;
  if (t >= S.clic) mira = 0;
  st.corte = { mira, parp: corEnSK(t, S.ojos + .3, S.ojos + .42) ? 1 : undefined };
  /* la vecina: mira a SKI; en los nudillos no se mueve (es lo que tiene la porcelana); en «Están huecas» mueve los ojos hacia él, despacio */
  st.vecina = { mira: corEnSK(t, S.huecas, S.porcelanaE) ? -1 : st.corte.mira };
  return st; }
/* EL TECHO DEL SALÓN (integración): casSalonSK (28_casa.js) no pinta nada por encima de la pared (ALTO 760) y en el plano general, que mira desde abajo,
   quedaba una franja negra encima de la cornisa. Aquí, un techo liso de yeso a 760 (el velo de la noche lo tiñe como a lo demás), con una sombra junto a la
   pared. También lo usa el enredo (55_enredo.js) en el mismo salón. Arreglo de fondo: el techo en casSalonSK */
function corTechoSK(put_) { const Q = CAS_SAL_SK, y = -Q.ALTO, z1 = Q.ZW, z0 = Math.max(Q.Z0, CAM.z + 80);
  if (CAM.y < y || z1 - z0 < 10) return;   /* desde encima del techo no se ve */
  put_(z1 + 2, () => { decPolySK([[Q.X0, y, z0], [Q.X1, y, z0], [Q.X1, y, z1], [Q.X0, y, z1]], 'rgb(118,96,84)');
    const zs = Math.max(z0, z1 - 180); decPolySK([[Q.X0, y, zs], [Q.X1, y, zs], [Q.X1, y, z1], [Q.X0, y, z1]], 'rgb(92,74,66)'); }); }
/* los planos del salón */
let COR_SAL_K_SK = null;
/* cobertura de escena a dos: general de situación, plano y contraplano (marS: la Marquesa, con el hombro de SKI delante; skiS: SKI, con ella en primer
   término) e insertos de lo que importa (la taza, el toc, la grieta, la mano negra). En los planos cortos no se pinta a la vecina, que se metía en medio. */
function corSalPlanosSK() { const S = SKCOR; return COR_SAL_K_SK || (COR_SAL_K_SK = [[S.salon, 'ojosA', 1], [S.salon + 1.5, 'puerta', 1.05], [S.puerta, 'marquesa', 1.05], [S.puerta + 2.2, 'skiP', 1.04], [S.puertaE - .3, 'puerta', 1.03],
  [S.gesticule + 1.3, 'marquesaL', 1.06], [S.sienta, 'dos', 1.04], [S.sirven, 'tetera', 1.04], [S.mirataza, 'skiS', 1.03], [S.visita - .1, 'marS', 1.03], [S.bebe, 'skiS', 1.05],
  [S.servilleta, 'brusca', 1.05], [S.mano, 'mano', 1.05], [S.toctoc, 'toc', 1.03], [S.relleno - .1, 'marS', 1.03], [S.toc - .3, 'toc2', 1.03], [S.toc + .55, 'skiS', 1.04], [S.juntas - .1, 'marP', 1.05],
  [S.tambien - .1, 'skiS', 1.03], [S.ojos, 'ojosB', 1.06], [S.grieta, 'grieta', 1.1], [S.queria + 2.6, 'marS', 1.03], [S.queriaE - .35, 'skiS', 1.05], [S.seanota - .1, 'skiS2', 1.05],
  [S.nudillos, 'nudillos', 1.04], [S.porcelana - .1, 'marS', 1.03], [S.porcelana + 3.2, 'vecina', 1.05], [S.importa - .1, 'skiS', 1.03], [S.elegido - .1, 'marP', 1.12], [S.manonegra, 'manonegra', 1.1],
  [S.llave - .1, 'dos', 1.04], [S.llave + 3.4, 'marP', 1.04], [S.deque - .1, 'skiS', 1.03], [S.ellos - .1, 'marS', 1.03], [S.semiran, 'pareja', 1.03], [S.redactaE - .2, 'lengua', 1.03], [S.peligro + 2.2, 'insContrato', 1],
  [S.alegra - .1, 'skiS2', 1.03], [S.observacion + 1.4, 'lengua', 1.02], [S.firma, 'insFirma', 1], [S.tapete, 'tapete', 1.04], [S.anticipo, 'dos', 1.05], [S.clic - .25, 'mesa', 1.02], [S.noche, 'general', 1.05]]); }
const COR_SAL_CAM_SK = {
  mesa: CAS_ENC_SK.salon.mesa, general: [-500, 1130, .82, -110, 90, -700, -120],
  ojosA: (t, P) => [lerp(250, -350, sm(P.u)), 1130, 2.3, -112, 0, 0, -112], ojosB: [-560, 1130, 4.0, -110, 0, 400, -108],
  puerta: [-1390, 1280, 2.1, -100, 50, 0, -112], skiP: [-1430, 1250, 4.2, -112, -10, 400, -112],
  marquesa: [-1120, 900, 4.6, -100, -40, 200, -112], marquesaL: [-1140, 900, 5.4, -104, -50, 300, -112], marS: [-1122, 900, 6.8, -100, -60, 250, -110], vecina: [-1050, 908, 6.6, -104, -20, 300, -108],
  grieta: (t, P) => [-1140, 900, lerp(6.4, 9.5, sm(P.u)), -98, lerp(-20, -70, sm(P.u)), 400, -108],
  marP: [-1126, 900, 8.2, -98, -74, 350, -106],
  dos: [-1085, 897, 3.4, -94, 0, -50, -108],
  skiS: [-1085, 893, 6.0, -112, -44, 250, -114], skiS2: [-1092, 893, 8.0, -120, -34, 350, -118],
  tetera: [-985, 846, 8, -60, 40, 400, -110],
  brusca: [-850, 720, 3.8, -56, 30, 0, -92],
  mano: [-1120, 897, 5.2, -92, 0, 200, -108], tapete: [-1112, 897, 4.4, -100, 10, 100, -110], toc: [-1112, 897, 8.0, -88, 0, 350, -104], toc2: [-1112, 897, 8.0, -106, 0, 350, -112],
  nudillos: [-1070, 900, 5.6, -92, 0, 250, -108],
  manonegra: (t, P) => [-1100, 893, lerp(6.0, 9, sm(P.u)), lerp(-92, -80, sm(P.u)), 0, 350, -108],
  pareja: [-1025, 820, 3.6, -80, 20, 0, -104], lengua: [-1030, 820, 3.2, -80, 20, -50, -106],
  insContrato: [-1030, 820, 2.6, -74, 40, -50, -110], insFirma: [-1030, 820, 2.6, -74, 40, -50, -110] };
const COR_SAL_POS_SK = { mesa: .7, general: .7, ojosA: .7, ojosB: .7, tetera: .7, brusca: .3 };
function corSalonSK(t) { const S = SKCOR, Q = COR_SAL_SK, P = corPlanoSK(t, corSalPlanosSK()), n = P.n, st = corEstSalSK(t), asiento = CAS_SAL_SK.ASIENTO;
  camSet(corCamSK(t, P, COR_SAL_CAM_SK)); let R = {};
  const pl = st.pliego, lengua = pl.lengua;
  casSalonSK(put, t, { grado: GRADO6_SK, clic: S.clic + .25, dia: 1, tazaSki: false, servilleta: st.servilleta, velas: 1, puerta: 1, items: (put_, tt, D) => { corTechoSK(put_);
    /* mi silla de invitado para SKI (el sprite de la de E3) y la de la vecina, en la esquina */
    const K = typeof CAS_SK !== 'undefined' && CAS_SK.sal; if (K && K.sillaSki) put_(Q.silla[1] + 10, () => decBillSK(K.sillaSki, Q.silla[0] - 34, 0, Q.silla[1] + 10));
    if (K && K.silla && !['marS', 'skiS', 'skiS2', 'grieta', 'marP', 'manonegra'].includes(n)) put_(Q.vecina[1] + 30, () => decBillSK(K.silla, Q.vecina[0], 0, Q.vecina[1] + 30));
    /* la Marquesa */
    const m = st.marquesa; R.marq = jugMarquesaSK(put_, tt, D.marquesa[0], D.marquesa[1], { ...D.opcSK(D.marquesa[0], D.marquesa[1]), dir: 1, asiento: D.asiento, ...m, y: m.y || 0 });
    /* la Corte: la vecina en la esquina, las once en sus sillas (la silla 0 queda vacía) */
    R.corte = jugCorteSK(put_, tt, D.sillas, { vista: 'frente', anim: 'sentada', asiento: D.asiento, mira: st.corte.mira, parp: st.corte.parp, pos: false, cada: i => i === 0 ? null : { desfase: i * .37 } });
    const corto = { marS: 1, skiS: 1, skiS2: 1, grieta: 1, marP: 1, manonegra: 1 }[n], hombro = n === 'marS';
    if (corto) R.vecina = null; else R.vecina = jugMunecaSK(put_, tt, Q.vecina[0], Q.vecina[1], { ...D.opcSK(Q.vecina[0], Q.vecina[1]), sem: 0, vista: 'frente', anim: 'sentada', asiento: D.asiento, mira: st.vecina.mira, pos: false });
    /* la taza de SKI, en la mesa (cuando no la tiene en la mano) */
    if (st.taza && K && K.taza) put_(Q.taza[2], () => decBillSK(K.taza, Q.taza[0], -Q.taza[1], Q.taza[2]));
    /* SKI, Brusca y Pliego */
    R.ski = corSkiSK(put_, tt, D, n === 'grieta' ? null : hombro ? { ...st.ski, x: Q.ski[0] + 32, z: Q.ski[1] - 90, y: -6, vista: 'espalda', anim: 'reposo', t0: undefined, taza: undefined, expr: undefined } : st.ski, { tapete: t >= S.tapete + 1.15, ...(corEnSK(t, S.anticipo + .9, S.clic + .4) ? { bolsa: botonesSK(tt) } : {}) });
    R.brusca = corMonSK(put_, tt, D, 'brusca', st.brusca);
    if (lengua && R.ski) { const mn = [Q.ski[0] + 22, asiento + 16, Q.ski[1] - 12];
      R.pliego = pliegoLenguaSK(put_, tt, pl.x, pl.z, mn, { ...D.opcSK(pl.x, pl.z), anim: 'contrato', t0: S.redactaE - .1, dir: -1, firma: pl.firma }); }
    else R.pliego = corMonSK(put_, tt, D, 'pliego', pl);
    /* la tetera que entra por arriba y no echa nada (el inserto del té de visita) */
    if (n === 'tetera') { const v = corTSK(tt, S.sirven + .15, S.sirven + .8), w = 1 - corTSK(tt, S.mirataza - .35, S.mirataza); const rot = -.9 * sm(corTSK(tt, S.sirven + .7, S.sirven + 1.1)) * w;
      jugUtilSK(put_, 'tetera', Q.taza[0] + 13 + 26 * (1 - v), Q.taza[2] - 2, { y: Q.taza[1] + 12 + 26 * (1 - v), rot, ancla: [-6, 6], sombra: false, k: .34 }); }
  } });
  /* los bocadillos: según el plano */
  const pos = COR_SAL_POS_SK[n] ?? .3; POS.ski = POS.grimr = POS.pliego = POS.marquesa = H * pos;
  if (n === 'dos' || n === 'pareja' || n === 'lengua') POS.marquesa = H * .3;
  /* los toques: toc, toc (lleno), toc (otra cosa), toc (hueca) */
  const T = corTiemposSK().SKCOR; if (['toc', 'mano', 'dos'].includes(n) && R.ski) for (const tq of T.toctoc) corOnoSK('toc', t, tq, Q.ski[0] - 18, asiento + 34, Q.ski[1] - 20, { k: .8, dur: .5 });
  if (n === 'toc2' && R.ski) corOnoSK('toc', t, T.toc, Q.ski[0] - 34, asiento + 90, Q.ski[1] - 20, { k: .8, dur: .55, col: '#d8ccff' });
  if (n === 'nudillos') corOnoSK('toc', t, T.nudillos, Q.vecina[0] + 22, asiento + 86, Q.vecina[1] - 40, { k: .8, dur: .55, col: '#f4f4ff' });
  /* los insertos del contrato: lo que escribe la lengua (se lee) y la firma */
  if (n === 'insContrato' || n === 'insFirma') { const e = corTSK(t, P.a, P.a + .2); corVeloSK(.55 * e);
    jugInsertoPintaSK('contrato', { x: .5, y: .42 + .02 * (1 - e), esc: 3, rot: -.03, a: e, que: { cual: 'marquesa', u: n === 'insFirma' ? 1 : jugQSK(clamp((t - P.a - .1) / 1.9), 24), firma: n === 'insFirma' ? jugQSK(clamp((t - P.a - .15) / 1.0), 24) : 0 } }); }
  return R; }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneArribaSK(t) { const S = SKCOR;
  if (t < S.salon) corEscaleraSK(t); else corSalonSK(t);
  fadeTo('#000', 1 - corTSK(t, S.A, S.A + .4)); fadeTo('#000', .6 * corTSK(t, S.END - .35, S.END)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (C6 los lee con guarda): corTiemposSK() → { SKCOR: {…} }
   pasos: SKI, Brusca y Pliego llegan andando al pie (de/a) · boton: el botón cae en la zarpa · tira: Serrín empieza a tirar · viaje: [sale, llega] (la
   polea y la cuerda) · gorro: SKI se quita el gorro · cesta: la cesta toca el rellano · empuja: [1, 2] (SKI empuja) · cabezazo: [1, 2] (el BONG que vuelve) ·
   pasa: [Brusca, SKI] (por debajo, agachados) · puerta: entran al salón · ojosPuerta: las doce miran a la puerta · tetera: [se inclina, se endereza] (no sale
   nada) · taza / bebe: SKI coge la taza / bebe nada · servilleta: Brusca empieza a comérsela · toctoc: [toc, toc] (lleno) · toc: el del hombro (éter) ·
   ojos: doce pares de ojos que se giran a la vez (un clic de porcelana) · grieta: la Marquesa se toca la grieta · nudillos: el toc hueco · manonegra ·
   lengua: [sale, firma] · tapete: [lo levanta, puesto] · botones: la bolsa en la mano de SKI · clic: se apaga la lámpara (la luz cae) · noche.
   ===================================================================== */
function corTiemposSK() { const S = SKCOR, r = v => +(+v).toFixed(2), [g1, g2] = corGolpesSK();
  return { SKCOR: { pasos: [r(S.A), r(S.A + 2.9)], boton: r(S.paga + .55), tira: r(S.tira), viaje: [r(S.tira + .25), r(S.llegan)], gorro: r(S.quita + .4), cesta: r(S.llegan),
    empuja: [r(S.empujon1 + .3), r(S.empujon2 + .3)], cabezazo: [r(g1), r(g2)], pasa: [r(S.brusca + .1), r(S.debajo + .35)], puerta: r(S.salon), ojosPuerta: r(S.salon + .7),
    tetera: [r(S.sirven + .7), r(S.mirataza - .2)], taza: r(S.mirataza), bebe: r(S.bebe + .5), servilleta: r(S.servilleta), toctoc: [r(S.toctoc + .25), r(S.toctoc + 1.0)], toc: r(S.toc),
    ojos: r(S.ojos + .35), grieta: r(S.grieta + .9), nudillos: r(S.nudillos + .15 + .24), manonegra: r(S.manonegra), lengua: [r(S.redactaE - .1), r(S.firma + .15)],
    tapete: [r(S.tapete), r(S.tapete + 1.15)], botones: r(S.anticipo + .9), clic: r(S.clic + .25), noche: r(S.noche) } }; }
/* LOS SITIOS DE CONTINUIDAD: dónde acaba cada uno en SKCOR.END (salón, noche; SKI sentado a la derecha de la Marquesa, con el tapete y 39 botones) */
const COR_SK = { salon: { ski: [-1097, 893, -1, 'sentado'], pliego: [-955, 722, -1], brusca: [-835, 700, 1], marquesa: [-1150, 900, 1], vecina: [-1050, 908], sillaVacia: 0 } };
