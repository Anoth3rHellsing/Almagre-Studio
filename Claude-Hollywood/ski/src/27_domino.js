/* =====================================================================
   SKI · EL DOMINÓ, EL MONTÓN, EL SALTO Y LA CARA DE PORCELANA (capítulo 5, «Los Huecos») · agente E2 · prefijo dom / DOM_
   Las estanterías exentas del almacén que caen en fila. Se dibujan con el kit de E1 (almEstanteSK, almPolvoSK: 26_almacen.js) y, si no está
   (o con o.respaldo: true), con un respaldo propio de la misma ficha (300 × 56 × 250 cm, a 200 de paso). Nada de aquí pinta su propio fondo
   (salvo el banco de pruebas y domPorcelanaSK / domCaidaSK, que son planos enteros): todo recibe put_ y coordenadas del mundo, para dibujarse
   DENTRO de las salas de E1 (almVaciasSK, almNaveSK). x a lo ancho, z hacia el fondo, y hacia abajo (suelo = 0); los «altos», en cm hacia arriba.
   TODO es función de t. Nada se pinta en la carga de los capítulos 1 a 4 (la porcelana se pinta en la carga solo con typeof SKBUL !== 'undefined').

   1 · LA FÍSICA (sin dibujar)
     Una fila son n estanterías iguales a `paso` cm, que caen hacia `hacia` [dx, dz], cada una sobre la siguiente. Giran RÍGIDAS sobre la arista de
     su base del lado hacia el que caen (como almEstanteSK). El CLAC es cuando la cima de una toca a la siguiente, aún de pie: ángulo
     golpe = asin((paso − fondo) / alto) (35,2°). Después las dos siguen cayendo juntas, la primera APOYADA en la segunda (domApoyoSK: el
     ángulo de la de atrás en función del de la de delante), hasta el reposo acos(fondo / paso) (73,7°). La cadena es exacta: nada se atraviesa.
     domFilaSK(o) → F · domAngulosSK(F, T, t, o) → [ángulo de cada una] · domClavesSK(F, A) → [profundidad de pintado de cada una]
   2 · LA IDA · domCaeSK(put_, t, o) → D        (SKINV.clac: la de SKI se vence y la fila se va cayendo hacia la niebla)
   3 · EL MONTÓN · domMontonSK(t, o) → M        (sin dibujar: el ángulo de la que sujeta SKI, cuánto resbala, los DIEZ SITIOS de los puntales)
   4 · LA VUELTA · domLlegaSK(put_, t, o) → D   (SKVUE.llegan → clac1: llegan cayendo; clac1, nobasta + 0,9 y clac2: el montón) · D.M = el montón
   5 · LAS PELUSAS LAS LEVANTAN · domLevantaSK(put_, t, o) → D (SKNUE.montaje: las mismas opciones que domLlegaSK)
   6 · EL SALTO · domBrillaSK(put_, t, o) → B (el suelo brilla, SKSAL.brilla, y se abre, SKSAL.abre) · domCaidaSK(t, t0, o) (el túnel)
   7 · LA CARA DE PORCELANA · domPorcelanaSK(t, t0, o) (SKSAL.porcelana; el clic del ojo en t0 + DOM_PORC_SK.CLIC)
   8 · domTiembleSK(t, o) → 0…1 (lo que tiembla la cámara con los clacs) · domPruebaSK(caso, t, o) (banco de pruebas; hoja: cap5/pruebas/domino.js)
   Cada apartado lleva su ficha delante.
   DENTRO DE LAS SALAS DE E1 (así lo hace domPruebaSK):
     la ida:    almVaciasSK(put, t, { sinFila: 0, items: (put_, tt, S) => { const f = S.fila(0, 0); D = domCaeSK(put_, tt, { x: f.x, z: f.z, hacia: f.hacia,
                  ancho: f.ancho, tono: f.tono, sem: f.sem, niebla: (x, z) => S.niebla(z), nieblaCol: S.nieblaCol }); … SKI en D.ski, hombro en D.apoyo() } })
     la vuelta: almNaveSK(put, t, { vista: 'domino', fila: 0, items: (put_, tt, S) => { const f = S.fila(0); D = domLlegaSK(put_, tt, { x: f.x, z: f.z,
                  desde: [-f.hacia[0], -f.hacia[1]], ancho: f.ancho, niebla: (x, z) => S.niebla(z), nieblaCol: S.nieblaCol }); … los diez en D.M.sitios } })
     el salto:  almNaveSK(put, t, { items: (put_, tt, S) => { B = domBrillaSK(put_, tt, { x: S.suelo.ski[0], z: S.suelo.ski[1] }); … } })
   ===================================================================== */
const DOM_SK = {};                                   /* lo pintado (perezoso; la porcelana, en la carga del capítulo 5) */
const domEsCap5SK = () => typeof SKBUL !== 'undefined';
const DOM_EST_SK = { ANCHO: 300, FONDO: 56, ALTO: 250, PASO: 200, BALDAS: [10, 58, 106, 154, 202], TARJETA: 170 };
const domKitSK = o => typeof almEstanteSK === 'function' && !(o && o.respaldo);
function domMedSK(o = {}) { const E = typeof ALM_EST_SK !== 'undefined' ? ALM_EST_SK : DOM_EST_SK; return { ancho: o.ancho ?? E.ANCHO, fondo: o.fondo ?? E.FONDO, alto: o.alto ?? E.ALTO, paso: o.paso ?? DOM_EST_SK.PASO }; }
/* las marcas del capítulo 5 (07_dialogos.js); fuera de él, unas de respaldo para que nada falle */
const DOM_MARCAS0_SK = { INV: { clac: 72.08 }, VUE: { llegan: 492.72, planta: 496.92, clac1: 498.72, ganga: 499.92, recta: 501.92, boing: 503.63, topetazo: 504.83, calzo: 506.83, nobasta: 510.68, guardia: 513.08, caen: 522.28, blup: 533.1, diez: 534.9, clac2: 538.9 }, NUE: { montaje: 596.05 }, SAL: { brilla: 735.41, abre: 759.51, cae: 768.12, porcelana: 769.92 } };
const domMarcasSK = () => ({ INV: typeof SKINV !== 'undefined' ? SKINV : DOM_MARCAS0_SK.INV, VUE: typeof SKVUE !== 'undefined' ? SKVUE : DOM_MARCAS0_SK.VUE, NUE: typeof SKNUE !== 'undefined' ? SKNUE : DOM_MARCAS0_SK.NUE, SAL: typeof SKSAL !== 'undefined' ? SKSAL : DOM_MARCAS0_SK.SAL });
const domClacsSK = () => typeof clacsSK === 'function' ? clacsSK() : [];

/* =====================================================================
   LA ESTANTERÍA · domMuebleSK(put_, t, x, z, o) → G: la de E1 (almEstanteSK) si existe; si no (o con o.respaldo), la de respaldo. MISMA ficha y
   mismas opciones que almEstanteSK: (x, z) el centro de la base; o.hacia [dx, dz]; o.vuelco 0…1 × o.ang (PI/2); o.ancho, o.alto, o.fondo, o.y,
   o.sem, o.tono ('gris' | 'pino' | 'viejo' | 'hielo'), o.niebla 0…1 + o.nieblaCol, o.osc, o.a, o.sombra, o.sombraA, o.zPut, o.tiras (false: sin la vía rápida).
   domPtoSK(x, z, o) → G sin dibujar: { P(l, f, h) → [x, y, z] del mundo (l a lo largo, f a lo ancho −fondo/2 (cara A, la de atrás, la que queda
   ARRIBA al volcarse) … +fondo/2 (cara B, la que mira a o.hacia y queda DEBAJO), h alto), ang, cima, pie, zPut… } (igual que almEstPtoSK).
   ===================================================================== */
function domPtoSK(x, z, o = {}) {
  const m = domMedSK(o), A2 = m.ancho / 2, F2 = m.fondo / 2, al = m.alto, hh = o.hacia || [0, 1], hn = Math.hypot(hh[0], hh[1]) || 1, hx = hh[0] / hn, hz = hh[1] / hn, lx = hz, lz = -hx;
  const ang = clamp(o.vuelco ?? 0) * (o.ang ?? PI / 2), ca = Math.cos(ang), sa = Math.sin(ang), y0 = o.y ?? 0;
  const P = (l, f, h) => { const df = f - F2, f2 = F2 + df * ca + h * sa, h2 = -df * sa + h * ca; return [x + l * lx + f2 * hx, y0 - h2, z + l * lz + f2 * hz]; };
  return { P, ang, ca, sa, A2, F2, al, hx, hz, lx, lz, y0, x, z, cima: P(0, F2, al), pie: [x + F2 * hx, z + F2 * hz], zPut: o.zPut ?? z };
}
/* la madera del respaldo: la del almacén de siempre (PAL_SK.tabla), con el tono de cada sección como en 26_almacen.js */
const DOM_TONO_SK = { pino: [0, 1, [0, 0, 0], 0], gris: [.62, 1.06, [150, 160, 182], .3], viejo: [.2, .6, [70, 34, 22], .22], hielo: [.5, .86, [84, 124, 190], .36] };
function domMaderaSK(tono = 'gris') { const key = 'mad' + tono; if (DOM_SK[key]) return DOM_SK[key]; const Q = DOM_TONO_SK[tono] || DOM_TONO_SK.pino;
  const f = c => { const g = c[0] * .3 + c[1] * .55 + c[2] * .15, d = mixc(c, [g, g, g], Q[0]).map(v => v * Q[1]); return mixc(d, Q[2], Q[3] * (.35 + .65 * g / 255)).map(v => Math.round(clamp(v, 0, 255))); };
  return (DOM_SK[key] = { canto: f([150, 114, 78]), polvo: f([196, 176, 156]), marco: f([108, 78, 54]), lado: f([88, 62, 44]), fondo: f([36, 26, 23]), medio: f([72, 53, 40]), tapa: f([170, 138, 104]), base: f([44, 30, 24]), papel: f([232, 222, 192]), laton: f([150, 136, 96]) }); }
function domRespaldoDibujaSK(G, o = {}) {
  const { P, A2, F2, al, ca, sa, hx, hz, lx, lz } = G; if (Math.max(G.z, G.cima[2]) + A2 + al - CAM.z < 20) return;
  const M = domMaderaSK(o.tono || 'gris'), E = DOM_EST_SK, sem = o.sem ?? 0, ve = (c, n) => (CAM.x - c[0]) * n[0] + (CAM.y - c[1]) * n[1] + (CAM.z - c[2]) * n[2] > 0;
  const nF = [ca * hx, sa, ca * hz], nH = [sa * hx, -ca, sa * hz], nL = [lx, 0, lz], neg = n => [-n[0], -n[1], -n[2]];
  const px = PS(Math.max(CAM.z + 60, Math.min(G.z, G.cima[2]))) * al * U, det = px > 150 ? 2 : px > 30 ? 1 : 0, polys = [], a0 = o.a ?? 1;
  ctx.save(); if (a0 < 1) ctx.globalAlpha = a0;
  const cara = (pts, col, guarda) => { const Pq = poly3(pts); if (!Pq) return null; ctx.fillStyle = cssc(col); ctx.fill(Pq); if (guarda) polys.push(Pq); return Pq; };
  if (ve(P(0, 0, 0), neg(nH))) cara([P(-A2, -F2, 0), P(A2, -F2, 0), P(A2, F2, 0), P(-A2, F2, 0)], M.base, 1);
  if (ve(P(0, 0, al), nH)) cara([P(-A2, -F2, al), P(A2, -F2, al), P(A2, F2, al), P(-A2, F2, al)], M.tapa, 1);
  const nb = Math.max(1, Math.round(A2 * 2 / 150)), wb = A2 * 2 / nb;
  for (const [f, n, s] of [[-F2, neg(nF), -1], [F2, nF, 1]]) { if (!ve(P(0, f, al / 2), n)) continue;
    /* la cara que queda debajo al volcarse se queda sin luz; la de arriba la recibe */
    const k = s > 0 ? -.5 * sa : .1 * sa, R = (l0, l1, h0, h1, col, g) => cara([P(l0, f, h1), P(l1, f, h1), P(l1, f, h0), P(l0, f, h0)], shc(col, k), g);
    R(-A2, A2, 0, al, det ? M.fondo : M.medio, 1); if (!det) continue;
    for (const b of E.BALDAS) { R(-A2, A2, b - 6, b, M.canto); if (det > 1) R(-A2, A2, b - 1.6, b, M.polvo); }
    R(-A2, A2, al - 7, al, M.canto); R(-A2, A2, 0, 9, M.base);
    for (let i = 0; i <= nb; i++) { const l = -A2 + i * wb; R(Math.max(-A2, l - 5), Math.min(A2, l + 5), 9, al - 7, M.marco); }
    if (det > 1) for (let i = 0; i < nb; i++) for (let b = 0; b < 5; b++) for (let j = 0; j < 2; j++) { if (hsh(sem * 7 + i * 5 + b, j + 3 + (s > 0 ? 9 : 0)) < .16) continue; const cx = -A2 + i * wb + 40 + j * 70 + (hsh(sem + b, j + i) - .5) * 8, yb = E.BALDAS[b]; R(cx - 9, cx + 9, yb - 10, yb - 1, M.papel); } }
  for (const [l, n] of [[-A2, neg(nL)], [A2, nL]]) { if (!ve(P(l, 0, al / 2), n)) continue;
    cara([P(l, -F2, al), P(l, F2, al), P(l, F2, 0), P(l, -F2, 0)], M.lado, 1);
    if (det > 1) { cara([P(l, -12, E.TARJETA + 9), P(l, 12, E.TARJETA + 9), P(l, 12, E.TARJETA - 9), P(l, -12, E.TARJETA - 9)], M.laton); cara([P(l, -9.5, E.TARJETA + 6.5), P(l, 9.5, E.TARJETA + 6.5), P(l, 9.5, E.TARJETA - 6.5), P(l, -9.5, E.TARJETA - 6.5)], M.papel); } }
  const osc = clamp(o.osc ?? 0), nb_ = clamp(o.niebla ?? 0);
  if (osc > .01) { ctx.fillStyle = `rgba(5,4,9,${osc})`; for (const Pq of polys) ctx.fill(Pq); }
  if (nb_ > .01) { ctx.fillStyle = cssc(o.nieblaCol || [122, 128, 146], nb_); for (const Pq of polys) ctx.fill(Pq); }
  ctx.restore();
}
function domRespaldoSK(put_, t, x, z, o = {}) {
  const G = domPtoSK(x, z, o);
  if (o.sombra !== false && put_) put_(o.sombraZ ?? 5e5, () => { const { A2, F2, al, ca, sa, hx, hz, lx, lz } = G; if (Math.max(G.z, G.cima[2]) + A2 + al - CAM.z < 20) return;
    const f0 = Math.min(-F2, F2 - 2 * F2 * ca), f1 = Math.max(F2, F2 + al * sa, F2 - 2 * F2 * ca + al * sa), k = (o.sombraA ?? .3) * (o.a ?? 1) * (1 - clamp(o.niebla ?? 0));
    for (const [e, a] of [[22, .4], [8, .6]]) { const Pq = poly3([[-A2 - e, f0 - e * .7], [A2 + e, f0 - e * .7], [A2 + e, f1 + e * .7], [-A2 - e, f1 + e * .7]].map(([l, f]) => [x + l * lx + f * hx, G.y0 - .3, z + l * lz + f * hz])); if (Pq) { ctx.fillStyle = `rgba(8,6,12,${k * a})`; ctx.fill(Pq); } } });
  const f = () => domRespaldoDibujaSK(G, o); if (put_) put_(G.zPut, f); else f(); return G;
}
/* LA VÍA RÁPIDA DE LAS VOLCADAS. El kit pinta las caras inclinadas con quad3T (triángulos recortados): una fila de 1200 cm volcada en primer
   plano costaba 18–22 ms. Si la fila cae hacia la cámara o hacia el fondo (hacia [0, ±1]), las aristas de arriba y de abajo de cada cara son
   paralelas a la pantalla y la cara se puede pintar por tiras horizontales, sin recortes (2–4 ms). El resto (base, tapa, testeros, sombra de
   la cara de abajo, velos) es el dibujo del kit tal cual. Se quita con o.tiras: false o DOM_SK.tiras = false (vuelve almEstanteSK entero). */
function domCaraTirasSK(T, A, B, C, D) {
  const c = T.c || T; if (Math.min(A[2], D[2]) - CAM.z < 14) return false;
  const pa = PJ(A[0], A[1], A[2]), pb = PJ(B[0], B[1], B[2]), pc = PJ(C[0], C[1], C[2]), pd = PJ(D[0], D[1], D[2]);
  if (Math.max(pa[0], pb[0], pc[0], pd[0]) < -SW / 2 - 4 || Math.min(pa[0], pb[0], pc[0], pd[0]) > SW / 2 + 4 || Math.max(pa[1], pd[1]) < -520 || Math.min(pa[1], pd[1]) > 520) return true;
  const n = clamp(Math.ceil(Math.abs(pd[1] - pa[1]) * U / 5), 1, c.height), fx = pb[0] < pa[0] ? -1 : 1, fy = pd[1] < pa[1] ? -1 : 1, r = v => Math.round(v * U) / U, cw = c.width, ch = c.height / n;
  ctx.save(); if (fx < 0 || fy < 0) ctx.scale(fx, fy); let y0 = r(pa[1] * fy);
  for (let i = 0; i < n; i++) { const v1 = (i + 1) / n, vm = (i + .5) / n, y1 = r(PJ(lerp(A[0], D[0], v1), lerp(A[1], D[1], v1), lerp(A[2], D[2], v1))[1] * fy);
    if (y1 > y0 && y1 > -520 && y0 < 520) { const ym = lerp(A[1], D[1], vm), zm = lerp(A[2], D[2], vm), x0 = r(PJ(lerp(A[0], D[0], vm), ym, zm)[0] * fx), x1 = r(PJ(lerp(B[0], C[0], vm), ym, zm)[0] * fx); if (x1 > x0) ctx.drawImage(c, 0, i * ch, cw, ch, x0, y0, x1 - x0, y1 - y0); }
    y0 = y1; }
  ctx.restore(); return true;
}
function domKitTirasSK(G, o = {}) {
  const tono = o.tono || 'gris', Tx = almEstPintaSK(tono), { P, A2, F2, al, ca, sa, hx, hz, lx, lz } = G, sem = o.sem ?? 0, E = ALM_EST_SK;
  if (Math.max(G.z, G.cima[2]) + A2 + al - CAM.z < 20) return;
  const eye = [CAM.x, CAM.y, CAM.z], ve = (c, n) => (eye[0] - c[0]) * n[0] + (eye[1] - c[1]) * n[1] + (eye[2] - c[2]) * n[2] > 0;
  const nF = [ca * hx, sa, ca * hz], nH = [sa * hx, -ca, sa * hz], nL = [lx, 0, lz], neg = n => [-n[0], -n[1], -n[2]];
  const nb = Math.max(1, Math.round(A2 * 2 / E.CUERPO)), wb = A2 * 2 / nb, polys = [], a0 = o.a ?? 1;
  ctx.save(); ctx.imageSmoothingEnabled = PS(G.z) < .8; if (a0 < 1) ctx.globalAlpha = a0;
  const lisa = (pts, col) => { const Pq = poly3(pts); if (!Pq) return; ctx.fillStyle = cssc(col); ctx.fill(Pq); polys.push(Pq); };
  if (ve(P(0, 0, 0), neg(nH))) lisa([P(-A2, -F2, 0), P(A2, -F2, 0), P(A2, F2, 0), P(-A2, F2, 0)], Tx.base);
  if (ve(P(0, 0, al), nH)) lisa([P(-A2, -F2, al), P(A2, -F2, al), P(A2, F2, al), P(-A2, F2, al)], mixc(Tx.tapa, ALM_POLVO_SK, .35));
  for (const [f, n, s] of [[-F2, neg(nF), -1], [F2, nF, 1]]) { if (!ve(P(0, f, al / 2), n)) continue;
    for (let i = 0; i < nb; i++) { const l0 = -A2 + i * wb, l1 = l0 + wb, T = Tx.cuerpos[(sem + i * 3 + (s > 0 ? 1 : 0)) & 3], a = P(l0, f, al), b = P(l1, f, al), c = P(l1, f, 0), d = P(l0, f, 0); if (!domCaraTirasSK(T, a, b, c, d)) almCaraSK(T, a, b, c, d); }
    const Pq = poly3([P(-A2, f, al), P(A2, f, al), P(A2, f, 0), P(-A2, f, 0)]); if (Pq) { polys.push(Pq); if (sa > .02) { ctx.fillStyle = s > 0 ? `rgba(6,5,10,${.5 * sa})` : `rgba(255,246,230,${.07 * sa})`; ctx.fill(Pq); } } }
  for (const [l, n] of [[-A2, neg(nL)], [A2, nL]]) { if (!ve(P(l, 0, al / 2), n)) continue; const sg = l < 0 ? -1 : 1;
    almCaraSK(Tx.lado, P(l, -F2 * sg, al), P(l, F2 * sg, al), P(l, F2 * sg, 0), P(l, -F2 * sg, 0)); const Pq = poly3([P(l, -F2, al), P(l, F2, al), P(l, F2, 0), P(l, -F2, 0)]); if (Pq) polys.push(Pq); }
  const osc = clamp(o.osc ?? 0), nb_ = clamp(o.niebla ?? 0);
  if (osc > .01) { ctx.fillStyle = `rgba(5,4,9,${osc})`; for (const Pq of polys) ctx.fill(Pq); }
  if (nb_ > .01) { ctx.fillStyle = cssc(o.nieblaCol || [122, 128, 146], nb_); for (const Pq of polys) ctx.fill(Pq); }
  ctx.restore();
}
function domMuebleSK(put_, t, x, z, o = {}) {
  if (!domKitSK(o)) return domRespaldoSK(put_, t, x, z, o);
  const hh = o.hacia || [0, 1], vol = clamp(o.vuelco ?? 0) * (o.ang ?? PI / 2);
  if (!put_ || o.tiras === false || DOM_SK.tiras === false || Math.abs(hh[0]) > 1e-6 * Math.abs(hh[1]) || Math.abs(vol) < .002 || typeof almEstPintaSK !== 'function' || typeof almCaraSK !== 'function' || typeof ALM_EST_SK === 'undefined' || typeof ALM_POLVO_SK === 'undefined') return almEstanteSK(put_, t, x, z, o);
  /* la sombra la pone el kit; su dibujo (lo último que apunta en la lista) se cambia por el de tiras */
  const Q = []; const G = almEstanteSK((zk, f) => Q.push([zk, f]), t, x, z, o); if (!Q.length) return G;
  for (let i = 0; i < Q.length - 1; i++) put_(Q[i][0], Q[i][1]); put_(Q[Q.length - 1][0], () => domKitTirasSK(G, o)); return G;
}
/* una estantería por su POSTURA en el plano de caída: (xp, zp) el punto del suelo bajo la arista sobre la que gira, alza (cm sobre el suelo de esa
   arista), ang (rad desde la vertical, hacia o.hacia; puede pasar de PI/2). Así se pintan las que vuelan y las que quedan encima del montón. */
function domPosturaSK(put_, t, xp, zp, alza, ang, o = {}) { const m = domMedSK(o), hh = o.hacia || [0, 1], hn = Math.hypot(hh[0], hh[1]) || 1; return domMuebleSK(put_, t, xp - m.fondo / 2 * hh[0] / hn, zp - m.fondo / 2 * hh[1] / hn, { ...o, vuelco: 1, ang, y: -(alza || 0) + (o.y ?? 0) }); }

/* =====================================================================
   EL POLVO Y LO QUE SALTA
   domPolvoSK: almPolvoSK (E1) si existe; si no, una nube de respaldo con las mismas opciones ({ t0, y, r, n, dur, largo, eje, hacia, fuerza, col, a, sem, zPut }).
   domEtiquetasSK: las etiquetas EN BLANCO que saltan de un golpe (o.t0) en (x, alto, z), revolotean, caen y SE QUEDAN en el suelo (Brusca se las puede comer).
   domPelusaSK(put_, t, x, alto, z, r, o): una pelusa (bola de polvo con dos ojos) de radio r cm. La de K1 (huePelusaSK, anim 'anda') si existe; si no
   (o con o.respaldo), la de respaldo. o: sem, a, dir, bote, ojos ('c' cerrados), zPut, pelusa: (put_, t, x, alto, z, r, o) => {…} la pinta otro.
   ===================================================================== */
function domPolvoSK(put_, t, x, z, o = {}) {
  if (domKitSK(o) && typeof almPolvoSK === 'function') return almPolvoSK(put_, t, x, z, o);
  if (o.t0 == null) return; const a = t - o.t0, dur = o.dur ?? 2.6; if (a < 0 || a > dur) return;
  const n = o.n ?? 9, R = o.r ?? 110, y0 = o.y ?? 0, col = o.col || [204, 196, 190], A = o.a ?? .5, eje = o.eje || [1, 0], L = o.largo ?? 0, ha = o.hacia || [0, 0], fz = o.fuerza ?? 1, sem = o.sem ?? 0;
  const f = () => { const img = decTintadoSK(col); ctx.save();
    for (let i = 0; i < n; i++) { const h = q => hsh(i + sem * 37, q + 11), a2 = a - h(1) * .12; if (a2 <= 0) continue; const u = a2 / (dur * (.6 + .4 * h(2))); if (u >= 1) continue;
      const e = 1 - Math.exp(-3.2 * a2), l = (i / Math.max(1, n - 1) - .5 + (h(3) - .5) * .2) * L, an = h(4) * TAU, sp = (40 + 70 * h(5)) * fz;
      const px = x + eje[0] * l + (Math.cos(an) * sp * .7 + ha[0] * 120 * fz) * e, pz = z + eje[1] * l + (Math.sin(an) * sp * .4 + ha[1] * 120 * fz) * e, py = y0 - 14 - (30 + 60 * h(6)) * fz * e - a2 * 9;
      if (pz - CAM.z < 30) continue; const p = PJ(px, py, pz), r = R * (.3 + .7 * Math.sqrt(clamp(u * 2.2))) * (.7 + .5 * h(7)) * PS(pz);
      ctx.globalAlpha = A * clamp(a2 / .07) * Math.pow(1 - u, 1.4); ctx.drawImage(img, p[0] - r, p[1] - r * .8, r * 2, r * 1.6); }
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n * 2; i++) { const h = q => hsh(i + sem * 53, q + 40), u = a / (dur * (.4 + .5 * h(1))); if (u >= 1) continue; const e = 1 - Math.exp(-2.6 * a), an = h(2) * TAU, sp = (80 + 160 * h(3)) * fz, l = (h(4) - .5) * L;
      const px = x + eje[0] * l + (Math.cos(an) * sp + ha[0] * 90) * e, pz = z + eje[1] * l + (Math.sin(an) * sp * .5 + ha[1] * 90) * e, py = y0 - 6 - (60 + 150 * h(5)) * fz * e + a * a * 26; if (pz - CAM.z < 30 || py > y0) continue;
      const p = PJ(px, py, pz), q = Math.max(1 / U, 1.8 * PS(pz)); ctx.fillStyle = cssc(shc(col, .4), .5 * A * (1 - u)); ctx.fillRect(p[0], p[1], q, q); }
    ctx.restore(); };
  if (put_) put_(o.zPut ?? z - 2, f); else f();
}
function domEtiquetasSK(put_, t, x, alto, z, o = {}) {
  if (o.t0 == null || t < o.t0) return; const a = t - o.t0, n = o.n ?? 3, sem = o.sem ?? 0, eje = o.eje || [1, 0], L = o.largo ?? 240, ha = o.hacia || [0, 0], col = o.col || [226, 228, 236], zk = o.zPut ?? z - 3;
  put_(zk, () => { ctx.save();
    for (let i = 0; i < n; i++) { const h = q => hsh(i + sem * 29, q + 90), l = (h(1) - .5) * L, vx = (h(2) - .5) * 90 + ha[0] * (60 + 80 * h(3)), vz = (h(4) - .5) * 60 + ha[1] * (60 + 80 * h(3)), h0 = Math.max(8, alto * (.35 + .6 * h(5)));
      /* sube un poco, y luego cae revoloteando (frenada por el aire) hasta el suelo */
      const tc = .5 + Math.sqrt(h0) * .09 + h(6) * .5, u = clamp(a / tc), e = 1 - Math.exp(-2.4 * a), hy = u >= 1 ? .4 : h0 * (1 - u * u) + 26 * Math.sin(u * PI) * (1 - u), fl = u >= 1 ? 0 : Math.sin(a * (9 + 5 * h(7)) + h(8) * 6) * (1 - u);
      const px = x + eje[0] * l + vx * e + fl * 14 * eje[0], pz = z + eje[1] * l + vz * e + fl * 14 * eje[1]; if (pz - CAM.z < 30) continue;
      const s = PS(pz), p = PJ(px, -hy, pz), w = 17 * s, hh = (u >= 1 ? 4.5 : 9 * Math.abs(Math.cos(a * 11 + h(9) * 5)) + 1.5) * s; if (w < .5 / U) continue;
      ctx.fillStyle = cssc(shc(col, u >= 1 ? -.16 : fl * .12), o.a ?? 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u >= 1 ? (h(10) - .5) * .9 : fl * 1.2 + (h(10) - .5)); ctx.fillRect(-w / 2, -hh / 2, w, hh); ctx.restore(); }
    ctx.restore(); });
}
function domPelusaLzSK() { if (DOM_SK.pelusa) return DOM_SK.pelusa;
  const mk1 = (sem, ojos) => decPixSK(14, 12, (x, y) => { const dx = (x - 6.5) / 6.6, dy = (y - 6.2) / 5.4, r = Math.hypot(dx, dy) + (hsh(x + sem * 13, y) - .5) * .34 + Math.sin(Math.atan2(dy, dx) * 5 + sem) * .08; if (r > 1) return null;
    if (ojos && y === 5 && (x === 4 || x === 8)) return [255, 250, 226]; if (ojos && y === 6 && (x === 4 || x === 8)) return [70, 66, 84];
    const v = .62 - dy * .3 - dx * .12 + (hsh(x * 3 + sem, y * 7) - .5) * .3 - (r > .78 ? .16 : 0); return v > .74 ? [200, 194, 204] : v > .5 ? [150, 144, 158] : v > .3 ? [112, 106, 122] : [78, 72, 90]; });
  return (DOM_SK.pelusa = [mk1(1, 1), mk1(2, 1), mk1(3, 1), mk1(4, 0)]); }
function domPelusaSK(put_, t, x, alto, z, r, o = {}) {
  if (z - CAM.z < 20 || (o.a ?? 1) <= .01) return; if (typeof o.pelusa === 'function') return o.pelusa(put_, t, x, alto, z, r, o);
  if (typeof huePelusaSK === 'function' && !o.respaldo) return huePelusaSK(put_, t, x, z, { y: alto, tam: r < 7 ? 0 : r < 10.5 ? 1 : 2, anim: o.anim || 'anda', sem: o.sem ?? 0, a: o.a, dir: o.dir, sombra: alto < 4 ? undefined : false, zs: o.zPut, ojos: o.ojos });
  put_(o.zPut ?? z - .2, () => { const L = domPelusaLzSK(), sem = o.sem ?? 0, par = ((t * .7 + hsh(sem, 5) * 9) % 3.1) < .12, img = L[par || o.ojos === 'c' ? 3 : sem % 3], s = PS(z), p = PJ(x, -alto, z), bo = 1 + (o.bote ?? 0) * .22, w = r * 2.3 * s / bo, h = r * 2 * s * bo;
    ctx.save(); ctx.imageSmoothingEnabled = false; if (o.a != null) ctx.globalAlpha = o.a; if (o.dir === -1) { ctx.translate(p[0], 0); ctx.scale(-1, 1); ctx.drawImage(img, -w / 2, p[1] - h, w, h); } else ctx.drawImage(img, p[0] - w / 2, p[1] - h, w, h); ctx.restore(); });
}

/* =====================================================================
   1 · LA FÍSICA DE LA FILA (sin dibujar)
   domFilaSK(o) → F: { x, z (el centro de la base de la PRIMERA en caer), ux, uz (hacia dónde caen, unitario: la fila avanza por ahí), n, paso, alto,
     fondo, ancho, golpe (rad: el ángulo del CLAC), reposo (rad), tono, sem }. o: x, z, hacia ([0, 1]), n (12), paso (200), ancho, alto, fondo, tono, sem.
   domSitioSK(F, i) → [x, z] del centro de la base de la estantería i (0 = la primera en caer).
   domApoyoSK(F, th) → el ángulo de una estantería APOYADA en la siguiente cuando esa está a th (th = 0 → golpe; th = reposo → reposo).
   domAngulosSK(F, T, t, o) → { A: [rad de cada una], ola: índice de la que está cayendo (−1: ninguna) }. T[i] = el instante en que la i recibe el golpe
     y empieza a caer (T[0]: cuando empieza a vencerse la primera); la i golpea a la i + 1 en T[i + 1]. o.fin: 'sigue' (la fila continúa más allá de n,
     de serie) | 'suelo' (la última cae al suelo y rebota) | 'sujeta' (la última la sujeta alguien: su ángulo es o.sujeta, rad). o.cede: la primera
     empieza despacio (se vence).
   domClavesSK(F, A) → la profundidad de pintado (zPut) de cada una, para que la que queda ENCIMA se pinte después según desde dónde mire la cámara.
   ===================================================================== */
function domFilaSK(o = {}) { const m = domMedSK(o), hh = o.hacia || [0, 1], hn = Math.hypot(hh[0], hh[1]) || 1;
  return { x: o.x ?? 0, z: o.z ?? 0, ux: hh[0] / hn, uz: hh[1] / hn, n: o.n ?? 12, ancho: m.ancho, alto: m.alto, fondo: m.fondo, paso: m.paso, golpe: Math.asin(clamp((m.paso - m.fondo) / m.alto)), reposo: Math.acos(clamp(m.fondo / m.paso)), tono: o.tono, sem: o.sem ?? 0, anchos: null }; }
const domSitioSK = (F, i) => [F.x + F.ux * F.paso * i, F.z + F.uz * F.paso * i];
const domApoyoSK = (F, th) => th + Math.asin(clamp((F.paso * Math.cos(th) - F.fondo) / F.alto, -1, 1));
function domAngulosSK(F, T, t, o = {}) {
  const fin = o.fin || 'sigue', nv = F.n + (fin === 'sigue' ? 8 : 0), A = new Array(nv).fill(0); let j = -1; for (let i = 0; i < nv && i < T.length; i++) { if (T[i] <= t) j = i; else break; }
  if (j < 0) return { A: A.slice(0, F.n), ola: -1 };
  const dt = i => Math.max(.05, (T[i + 1] ?? (T[i] + (i > 0 ? T[i] - T[i - 1] : .5))) - T[i]);
  for (let i = j; i >= 0; i--) {
    if (i === nv - 1) { const a = t - T[i], d = dt(i);
      if (fin === 'sujeta') A[i] = o.sujeta ?? 0;
      else if (fin === 'suelo') { const d2 = Math.max(.3, d * 2.1), u = a / d2; A[i] = u < 1 ? PI / 2 * (.22 * u + .78 * u * u) : PI / 2 - .09 * Math.abs(Math.sin((a - d2) * 10)) * Math.exp(-(a - d2) * 5); }
      else { const u = clamp(a / d); A[i] = a < d ? F.golpe * (.3 * u + .7 * u * u) : F.golpe + (F.reposo - F.golpe) * (1 - Math.exp(-2.2 * (a - d))); } }
    else if (i === j) { const u = clamp((t - T[i]) / dt(i)); A[i] = F.golpe * (i === 0 && o.cede ? Math.pow(u, 2.4) : .3 * u + .7 * u * u); }
    else { A[i] = domApoyoSK(F, A[i + 1]); if (i === j - 1) { const a = t - T[j]; A[i] += .014 * Math.exp(-12 * a) * Math.sin(55 * a); } } }
  return { A: A.slice(0, F.n), ola: Math.min(j, F.n) };
}
const domAnchoSK = (F, i) => F.anchos ? F.anchos(i) : F.ancho;
function domClavesSK(F, A) {
  const n = F.n, r = new Array(n), zc = i => F.z + F.uz * F.paso * i; r[n - 1] = 0;
  for (let i = n - 2; i >= 0; i--) { const s = i + 1, [x, z] = domSitioSK(F, s), G = domPtoSK(x, z, { hacia: [F.ux, F.uz], vuelco: 1, ang: A[s], ancho: F.ancho, alto: F.alto, fondo: F.fondo }), c = G.P(0, -G.F2, G.al / 2);
    /* ¿la cámara ve la cara de ARRIBA (la A) de la que hace de apoyo? Entonces la que se apoya en ella se pinta después */
    const fuera = (CAM.x - c[0]) * -G.ca * G.hx + (CAM.y - c[1]) * -G.sa + (CAM.z - c[2]) * -G.ca * G.hz > 0; r[i] = r[s] + (fuera ? 1 : -1); }
  const idx = Array.from({ length: n }, (_, i) => i).sort((a, b) => r[a] - r[b] || zc(b) - zc(a)), K = new Array(n); let prev = Infinity; for (const i of idx) { K[i] = Math.min(zc(i), prev - .01); prev = K[i]; }
  return K;
}
/* la niebla que se come a una estantería en (x, z): o.niebla = número fijo | función (x, z) → 0…1 | { d0 (900), d1 (2700), max (.97), col }: por distancia a la cámara */
function domNieblaSK(o, x, z) { const nb = o.niebla; if (typeof nb === 'function') return clamp(nb(x, z)); if (typeof nb === 'number') return clamp(nb); const q = nb || {}, d0 = q.d0 ?? 900, d = Math.hypot(x - CAM.x, z - CAM.z); return clamp((d - d0) / Math.max(1, (q.d1 ?? 2700) - d0)) * (q.max ?? .97); }
function domPintaFilaSK(put_, t, F, A, o = {}) { const K = domClavesSK(F, A), G = [], N = [], col = o.nieblaCol ?? (o.niebla && o.niebla.col);
  for (let i = 0; i < F.n; i++) { const [x, z] = domSitioSK(F, i), nb = domNieblaSK(o, x, z); N.push(nb);
    const oo = { hacia: [F.ux, F.uz], vuelco: A[i] > 1e-4 ? 1 : 0, ang: A[i], ancho: domAnchoSK(F, i), alto: F.alto, fondo: F.fondo, sem: F.sem + i, tono: o.tonos ? o.tonos[i % o.tonos.length] : F.tono, niebla: nb, nieblaCol: col, zPut: K[i] + (o.dz ?? 0), respaldo: o.respaldo, osc: o.osc, sombra: o.sombra !== false && nb < .9, sombraZ: o.sombraZ, sombraA: o.sombraA };
    G.push(nb >= .995 ? domPtoSK(x, z, oo) : domMuebleSK(put_, t, x, z, oo)); }
  return { G, K, N }; }
/* lo que salta en cada golpe de la fila: polvo arriba (donde chocan) y abajo (el pie que rasca), etiquetas en blanco y pelusas que huyen */
function domEfectosSK(put_, t, F, T, Q, o = {}) {
  const sT = Math.sin(F.golpe), cT = Math.cos(F.golpe), eje = [F.uz, -F.ux], ha = [F.ux, F.uz], n = F.n, golpes = [];
  for (let i = 0; i < n - 1; i++) { const t0 = T[i + 1]; if (t0 == null || t < t0) break; const a = t - t0, nb = Q.N[i + 1]; if (nb > .93) continue;
    const [x, z] = domSitioSK(F, i), cx = x + F.ux * (F.fondo / 2 + F.alto * sT), cz = z + F.uz * (F.fondo / 2 + F.alto * sT), alto = F.alto * cT, an = Math.min(domAnchoSK(F, i), domAnchoSK(F, i + 1)), kz = Math.min(Q.K[i], Q.K[i + 1]) - .004, fu = o.fuerza ?? 1;
    golpes.push({ i, t0, a, x: cx, alto, z: cz });
    if (a < 2.6 && o.polvo !== false) { domPolvoSK(put_, t, cx, cz, { t0, y: -alto * .94, r: 78 * fu, n: 6, largo: an * .8, eje, hacia: ha, fuerza: .8 * fu, a: .46 * (1 - nb), sem: i + F.sem, zPut: kz, respaldo: o.respaldo });
      domPolvoSK(put_, t, x + F.ux * (F.paso + F.fondo / 2), z + F.uz * (F.paso + F.fondo / 2), { t0: t0 + .05, r: 96 * fu, n: 5, largo: an * .9, eje, hacia: ha, fuerza: .55 * fu, a: .36 * (1 - nb), sem: i + 40 + F.sem, zPut: kz - .001, respaldo: o.respaldo }); }
    if (o.etiquetas !== false && nb < .8) domEtiquetasSK(put_, t, cx, alto, cz, { t0, n: o.etiquetas ?? 3, sem: i + F.sem, eje, largo: an * .8, hacia: ha, zPut: kz - .002, a: 1 - nb });
    if (o.pelusas !== false && a < 2.4 && nb < .8) for (let k = 0; k < 2; k++) { const sg = k ? 1 : -1, h = q => hsh(i * 3 + k + F.sem, q + 60), e = 1 - Math.exp(-1.9 * a), l = sg * (an / 2 - 30 + (70 + 130 * h(1)) * e), v = F.paso * (.55 + .3 * h(2)), bo = Math.abs(Math.sin(a * (8 + 3 * h(3)))) * Math.exp(-a * 1.1);
      domPelusaSK(put_, t, x + F.ux * v + eje[0] * l, 20 * bo * (a < .25 ? a / .25 : 1) + (a < .3 ? 60 * Math.sin(a / .3 * PI) : 0), z + F.uz * v + eje[1] * l, 8 + 5 * h(4), { sem: i * 2 + k, bote: bo - .4, dir: sg * (eje[0] || 1) < 0 ? -1 : 1, a: (1 - nb) * clamp((2.4 - a) / .4), pelusa: o.pelusa, respaldo: o.respaldo, zPut: kz - .003 }); } }
  return golpes;
}

/* =====================================================================
   2 · LA IDA · domCaeSK(put_, t, o) → D
   La primera estantería (en (o.x, o.z): la de SKI) se vence y cae hacia o.hacia sobre la siguiente, y esa sobre la otra, en fila, hacia la niebla.
   o: x, z (el centro de la base de la PRIMERA) · hacia ([0, 1]: hacia el fondo; [1, 0]: la fila se ve de canto y cae hacia la derecha) · n (14) ·
      paso (200) · ancho (300) · tono ('gris') · sem · t0 (SKINV.clac: EL PRIMER CLAC, la primera contra la segunda) · cede (1,1 s: cuánto antes de t0
      empieza a vencerse, muy despacio) · apoya (instante en que SKI se apoya: un crujido, cabecea medio grado) · clacs ([instantes] de los golpes
      siguientes; de serie los de clacsSK(): uno cada 0,40…0,64 s) · fin ('sigue' | 'suelo') · niebla (ver domNieblaSK) + nieblaCol ·
      polvo, etiquetas, pelusas (false los quita) · fuerza (1: el polvo) · respaldo (true: sin el kit de E1) · sombraZ.
   D: { F, T, A (rad de cada una), G (la geometría de cada una: G[i].P, .cima…), K (zPut), ola (la que está cayendo), ang0 (rad de la primera),
        cede 0…1 (cuánto se ha vencido ya antes del clac), golpes [{ i, t0, a (s desde el golpe), x, alto, z }],
        apoyo(alto = 104, l = 0) → [x, y, z]: el punto de la cara de atrás de la primera donde SKI apoya el hombro (se mueve con ella),
        ski: [x, z] donde se planta SKI para apoyarse (a 15 cm de la cara, del lado contrario a o.hacia) }
   ===================================================================== */
function domCaeSK(put_, t, o = {}) {
  const M = domMarcasSK(), t0 = o.t0 ?? M.INV.clac, cede = o.cede ?? 1.1, F = domFilaSK({ n: 14, ...o });
  const cl = o.clacs || domClacsSK().map(c => c.t).filter(c => c >= t0 - .01 && c < M.VUE.llegan), T = [t0 - cede]; for (let i = 0; i < F.n + 9; i++) T.push(cl[i] ?? (T[T.length - 1] + (i ? .44 : cede)));
  const R = domAngulosSK(F, T, t, { fin: o.fin || 'sigue', cede: true });
  if (o.apoya != null && t >= o.apoya && t < T[0]) { const a = t - o.apoya; R.A[0] += .011 * Math.exp(-3 * a) * Math.abs(Math.sin(13 * a)); }
  const Q = domPintaFilaSK(put_, t, F, R.A, o), golpes = domEfectosSK(put_, t, F, T, Q, o), G0 = Q.G[0], F2 = F.fondo / 2;
  return { F, T, A: R.A, G: Q.G, K: Q.K, ola: R.ola, ang0: R.A[0], cede: clamp((t - T[0]) / cede), golpes, apoyo: (h = 104, l = 0) => G0.P(l, -F2, h), ski: [F.x - F.ux * (F2 + 15), F.z - F.uz * (F2 + 15)] };
}

/* =====================================================================
   3 · EL MONTÓN (sin dibujar) · domMontonSK(t, o) → M
   La última estantería en pie, la que sujeta SKI con la espalda. Cae hacia −o.desde (o.desde = hacia dónde se aleja la fila, de dónde viene el
   dominó) girando sobre la arista de su base del lado de SKI. Su cara B (la que mira a SKI) es la que sujetan los diez.
   o: x, z (el centro de su base) · desde ([0, 1]: el dominó viene del fondo y ella cae hacia la CÁMARA; [−1, 0]: viene de la izquierda y cae
      hacia la derecha: de canto, que es como encajan los puntales de K1) · ancho (1200: la de la nave de E1) · sep (cm entre sitios: min(120, ancho / 10); con x = 350, desde [0, 1] y ancho 1200 el sitio i cae en x = 890 − 120·i, los nichos de E1) ·
      ski (4: el sitio de SKI, 0…9) · fila (DOM_FILA10_SK: en qué sitio encaja cada Hueco, por orden de llegada) · hombro (112: alto del hombro
      de SKI) · largo (150: lo que mide un puntal de pie a tope) · instantes ({ clac1, recta, boing, tope, calzo, otra, ultima, puntal: [9] })
      · grados (número: fuerza el ángulo, para pruebas) · kAng (1: multiplica el ángulo) · resbala (cm: fuerza el resbalón) · w (cm que se suman al pie de cada puntal).
   LOS INSTANTES (domMontonTiemposSK(o), M.I): clac1 = SKVUE.clac1 (le cae encima: 0 → 10°, con rebote hasta 12,7°) · recta = SKVUE.recta (Ganga
     recta: la endereza 1,5°) · boing = SKVUE.boing (→ 18°, rebota) · tope = SKVUE.topetazo + 1,15 (el topetazo de Brusca: una sacudida y −0,6°) ·
     calzo = SKVUE.calzo + 0,55 (Pliego de calzo: −0,8°) · otra = SKVUE.nobasta + 0,9 (otra encima: → 26°) · puntal[k]: cuándo ENCAJA cada Hueco
     (el de guardia en SKVUE.guardia + 1,3; siete más desde SKVUE.caen + 0,6, uno cada 0,66 s; el pequeño en SKVUE.blup + 0,9): cada uno la
     endereza 0,22° y le quita temblor · ultima = SKVUE.clac2 (la última: solo un estremecimiento, +0,5°; se queda en 24,5°).
   M: { I, grados, ang (rad), G (domPtoSK de la estantería ya inclinada: G.P(l, f, h), G.cima…), hacia [dx, dz] (hacia dónde cae: hacia SKI),
        resbala (cm de los talones de SKI a la línea del pie de la estantería: 12 plantado · 31,7 tras clac1 · 48,4 tras el boing («un palmo») ·
        66,6 tras la otra («otro palmo»); cada resbalón dura 0,5…0,7 s), resbalaU (0…1), tiembla (0…1: el esfuerzo), carga (1…3 estanterías
        encima), puestos (cuántos Huecos han encajado ya), golpe (0…1: el último golpe, se apaga en ~0,6 s),
        cara(l, alto) → [x, y, z]: el punto de la cara B a ese alto sobre el suelo (l: a lo largo, −ancho/2…ancho/2),
        suelo(l, v) → [x, 0, z]: el punto del suelo a v cm por delante de la línea del pie,
        sitios[0…9]: { i, l, quien ('ski' | 0…8: el orden de llegada del Hueco), t0 (cuándo encaja), puesto (ya está), w (cm del pie del puntal
           a la línea), pie [x, 0, z], apoyo [x, y, z] (donde su tope toca la cara), beta (rad: lo que se inclina el puntal hacia la estantería),
           cara(alto) → [x, y, z] (para huePuntalSK: su xT, yT), tope(largo) → { p, beta } },
        ski (= sitios[o.ski], con apoyo = el hombro en la cara y pie = los talones, a M.resbala), ganga: { pie, punta } (la espada de puntal),
        pata(lado = 1) → { p [x, y, z] (la esquina de ATRÁS de la base, que se levanta: ahí se mete Pliego), alto (cm que se levanta), suelo [x, 0, z] },
        embiste [x, y, z] (donde Brusca da el topetazo: a 62 cm de alto, hacia la derecha de la fila) }
   ===================================================================== */
const DOM_FILA10_SK = [5, 3, 2, 7, 1, 8, 0, 9, 6];   /* el sitio (0…9) en que encaja cada Hueco, por orden de llegada (el pequeño, el último, en el 6: «donde la madera cruje») */
function domMontonTiemposSK(o = {}) { const V = domMarcasSK().VUE, I = { clac1: V.clac1, recta: V.recta, boing: V.boing, tope: V.topetazo + 1.15, calzo: V.calzo + .55, otra: V.nobasta + .9, ultima: V.clac2, puntal: [V.guardia + 1.3] };
  for (let k = 0; k < 7; k++) I.puntal.push(V.caen + .6 + k * .66); I.puntal.push(V.blup + .9); return Object.assign(I, o.instantes || {}); }
function domMontonGradosSK(t, I, liso) {
  if (t < I.clac1) return 0; const e = (t0, f, w) => { const x = t - t0; return x < 0 ? 0 : 1 - Math.exp(-f * x) * Math.cos(w * x); };
  let a = 10 * e(I.clac1, 5, 12) - 1.5 * (sm((t - I.recta) / .45) - sm((t - I.boing) / .08)) + 8 * e(I.boing, 4, 15), x = t - I.tope;
  if (x > 0) a -= 2.6 * Math.exp(-3.5 * x) * Math.sin(9 * x) + .6 * sm(x / .3);
  a += 9.4 * e(I.otra, 5, 12) - .8 * sm((t - I.calzo) / .5); let np = 0; for (const tp of I.puntal) { a -= .22 * sm((t - tp) / .4); if (t >= tp) np++; }
  x = t - I.ultima; if (x > 0) a += 1.5 * Math.exp(-2.2 * x) * Math.sin(14 * x) + .5 * sm(x / .2);
  if (!liso) a += .3 * (t < I.otra ? 1 : t < I.ultima ? 2 : 3) / (1 + np * .8) * Math.sin(t * 37) * Math.sin(t * 5.3 + 1);
  return a;
}
function domMontonSK(t, o = {}) {
  const I = domMontonTiemposSK(o), gr = (o.grados ?? domMontonGradosSK(t, I)) * (o.kAng ?? 1), ang = gr * PI / 180, de = o.desde || [0, 1], dn = Math.hypot(de[0], de[1]) || 1, hacia = [-de[0] / dn, -de[1] / dn];
  const m = domMedSK({ ancho: 1200, ...o }), G = domPtoSK(o.x ?? 0, o.z ?? 0, { ancho: m.ancho, alto: m.alto, fondo: m.fondo, hacia, vuelco: 1, ang }), ta = Math.tan(ang), sa = G.sa, ca = G.ca, F2 = G.F2, HS = o.hombro ?? 112, R = PI / 180;
  const res = o.resbala ?? 12 + HS * (Math.tan(10 * R) * sm((t - I.clac1) / .5) + (Math.tan(18 * R) - Math.tan(10 * R)) * sm((t - I.boing) / .6) + (Math.tan(26 * R) - Math.tan(18 * R)) * sm((t - I.otra) / .7));
  const cara = (l, alto) => G.P(l, F2, alto / Math.max(.2, ca)), suelo = (l, v) => [G.pie[0] + l * G.lx + v * G.hx, G.y0, G.pie[1] + l * G.lz + v * G.hz];
  const np = I.puntal.filter(tp => t >= tp).length, carga = t < I.clac1 ? 0 : t < I.otra ? 1 : t < I.ultima ? 2 : 3, L0 = o.largo ?? 150, sep = o.sep ?? Math.min(120, m.ancho / 10), sk = o.ski ?? 4, fila = o.fila || DOM_FILA10_SK, sitios = [];
  for (let i = 0; i < 10; i++) { const l = (i - 4.5) * sep, k = fila.indexOf(i), es = i === sk, w = es ? res : 104 + 22 * hsh(i, 7) + (o.w ?? 0);
    const tope = (largo = L0) => { const s = Math.min(G.al, w * sa + Math.sqrt(Math.max(0, largo * largo - w * w * ca * ca))); return { p: G.P(l, F2, s), beta: Math.atan2(w - s * sa, s * ca) }; }, tp = es ? null : tope();
    sitios.push({ i, l, quien: es ? 'ski' : k, t0: es ? I.clac1 : I.puntal[k], puesto: es ? true : t >= I.puntal[k], w, pie: suelo(l, w), apoyo: es ? cara(l, HS) : tp.p, beta: es ? Math.atan2(w - HS * ta, HS) : tp.beta, cara: alto => cara(l, alto), tope }); }
  let ga = 1e9; for (const tg of [I.clac1, I.boing, I.tope, I.otra, I.ultima]) if (t >= tg) ga = Math.min(ga, t - tg);
  const lg = (sk - 4.5) * sep + 27, pata = (lado = 1) => { const p = G.P(lado * G.A2, -F2, 0); return { p, alto: -(p[1] - G.y0), suelo: [p[0], G.y0, p[2]] }; };
  return { I, grados: gr, ang, G, hacia, resbala: res, resbalaU: clamp((res - 12) / (HS * Math.tan(26 * R))), tiembla: carga ? clamp(carga / 3 / (1 + np * .5) + .1) : 0, carga, puestos: np, golpe: Math.exp(-ga * 5), cara, suelo, sitios, ski: sitios[sk],
    ganga: { pie: suelo(lg, 98), punta: cara(lg, 94) }, pata, embiste: cara(3.7 * sep, 62) };
}

/* =====================================================================
   4 · LA VUELTA · domLlegaSK(put_, t, o) → D
   De la niebla llegan cayendo, una sobre otra, HACIA la última en pie (la de SKI), cada una más grande en cuadro. La n − 2 le cae encima en
   SKVUE.clac1; otra VUELA por encima del abanico y cae sobre el montón en SKVUE.nobasta + 0,9; la última, en SKVUE.clac2.
   o: x, z (el centro de la base de LA ÚLTIMA EN PIE, la que sujeta SKI) · desde ([0, 1]: llegan del fondo hacia la cámara; [−1, 0]: de la
      izquierda hacia la derecha, de canto) · n (10, contando la de SKI) · paso (220: el de la nave) · ancho (1200: las que llegan) · anchoUltima (= ancho: la de SKI) ·
      anchoExtra (min(600, ancho): las dos que caen encima) · tono ('hielo') · sem · clacs ([instantes]: de serie los diez de clacsSK() entre SKVUE.llegan y clac1; las de más lejos
      caen antes, al mismo compás) · ultimaPinta (false: NO pinta la de SKI, por si la pinta la sala: usa D.M.grados para su vuelco) ·
      extras (false: sin las dos que caen encima) · levanta ({ t0, cada, dur, endereza }: ver domLevantaSK) · niebla, nieblaCol, polvo, etiquetas,
      pelusas, fuerza, respaldo, sombraZ, y todo lo de domMontonSK (ski, sep, fila, instantes…).
   D: { F, T, A, G, K, ola, golpes, I, M (= domMontonSK(t, o): el ángulo, el resbalón y LOS DIEZ SITIOS), ultima (G de la de SKI),
        extras: [{ t0, u (0…1 del vuelo), puesta, xp, zp, alza, ang }], tiemble (0…1: para la cámara) }
   Orden de pintado: la de SKI se pinta en su z (o.z); lo que esté delante de su centro (SKI, los puntales) se pinta encima.
   ===================================================================== */
function domLlegaSK(put_, t, o = {}) {
  const V = domMarcasSK().VUE, de = o.desde || [0, 1], dn = Math.hypot(de[0], de[1]) || 1, dx = de[0] / dn, dz = de[1] / dn, n = o.n ?? 10, m = domMedSK({ ancho: 1200, paso: 220, ...o }), aU = o.anchoUltima ?? m.ancho, aE = o.anchoExtra ?? Math.min(600, m.ancho), tono = o.tono || 'hielo';
  const F = domFilaSK({ ...o, ancho: m.ancho, paso: m.paso, tono, n, x: (o.x ?? 0) + dx * m.paso * (n - 1), z: (o.z ?? 0) + dz * m.paso * (n - 1), hacia: [-dx, -dz] }); F.anchos = i => i === n - 1 ? aU : m.ancho;
  const Mo = domMontonSK(t, { ...o, ancho: aU }), I = Mo.I, L = o.levanta;
  let cl = o.clacs || domClacsSK().map(c => c.t).filter(c => c >= V.llegan && c <= V.clac1 + .01); if (cl.length < 2) { cl = []; for (let i = 0; i <= 9; i++) cl.push(V.llegan + .5 + (V.clac1 - V.llegan - .5) * (1 - Math.pow(1 - i / 9, 1.5))); }
  const T = new Array(n); for (let r = n - 1; r >= 0; r--) { const k = cl.length - 1 - (n - 1 - r); T[r] = k >= 0 ? cl[k] : T[r + 1] - (cl[1] - cl[0]); } T[n - 1] = I.clac1;
  /* cuando la enderezan (domLevantaSK), la de SKI vuelve a 0 y las demás se van levantando por orden, de la más lejana a la más cercana */
  const kE = L ? 1 - sm((t - (L.endereza ?? L.t0 - 1.5)) / (L.durE ?? 1.2)) : 1, sujeta = Mo.ang * kE, R = domAngulosSK(F, T, t, { fin: 'sujeta', sujeta }), A = R.A, sube = [];
  if (L) for (let r = 0; r < n - 1; r++) { const t1 = L.t0 + r * (L.cada ?? 3.4), d = L.dur ?? 2.2, a = t - t1, u = a / d; sube.push({ r, t1, u, ang0: A[r] }); if (u > 0) A[r] = u < 1 ? A[r] * (1 - eio(u)) : .022 * Math.exp(-5 * (a - d)) * Math.sin(17 * (a - d)); }
  F.n = o.ultimaPinta === false ? n - 1 : n; const Q = domPintaFilaSK(put_, t, F, A, o); F.n = n; if (o.ultimaPinta === false) { const [x, z] = domSitioSK(F, n - 1); Q.G.push(domPtoSK(x, z, { hacia: [F.ux, F.uz], vuelco: 1, ang: A[n - 1], ancho: aU, alto: F.alto, fondo: F.fondo })); Q.K.push(z); Q.N.push(0); }
  const golpes = L ? [] : domEfectosSK(put_, t, F, T, Q, { ...o, fuerza: (o.fuerza ?? 1) * 1.25 });
  /* las dos que caen encima: vuelan desde atrás dando media vuelta, y quedan apoyadas en la de detrás y asomando por encima de la de SKI */
  const extras = [], al = F.alto, d = F.fondo, p = F.paso, pv = [F.x + F.ux * (p * (n - 1) + d / 2), F.z + F.uz * (p * (n - 1) + d / 2)], th1 = A[n - 2], al0 = A[n - 1];
  if (o.extras !== false) { const q = [-p - d * Math.cos(th1) + .62 * al * Math.sin(th1), d * Math.sin(th1) + .62 * al * Math.cos(th1)], ta = [al * Math.sin(al0) - d * Math.cos(al0), al * Math.cos(al0) + d * Math.sin(al0)], fi = Math.atan2(ta[0] - q[0], ta[1] - q[1]);
    const Gu = Q.G[n - 1], cu = Gu.P(0, -Gu.F2, al / 2), fuera = (CAM.x - cu[0]) * -Gu.ca * Gu.hx + (CAM.y - cu[1]) * -Gu.sa + (CAM.z - cu[2]) * -Gu.ca * Gu.hz > 0, kmin = Math.min(...Q.K);
    [[I.otra, -(aU - aE) * .3 - 20], [I.ultima, (aU - aE) * .36 + 30]].forEach(([tl, lo], k) => { const dv = 1.05, u = (t - (tl - dv)) / dv; if (u <= 0) return; const a = t - tl;
      let v = q[0] + (k ? -d * Math.cos(fi) + 46 * Math.sin(fi) : 0), h = q[1] + (k ? d * Math.sin(fi) + 46 * Math.cos(fi) : 0), ang = fi;
      if (u < 1) { const v0 = -p * 4.4, h0 = 130; v = lerp(v0, v, u); h = lerp(h0, h, u) + 250 * 4 * u * (1 - u); ang = fi - (1 - u) * PI * 1.35; }
      else ang -= .1 * Math.exp(-6 * a) * Math.abs(Math.sin(13 * a));
      if (L) { const w = sm((t - ((L.endereza ?? L.t0 - 1.5) - 2.6 + k * .7)) / 2.4); if (w >= 1) return; v -= 1100 * w * w; h = lerp(h, 96, sm(w * 3)); ang = lerp(ang, PI / 2, sm(w * 3)); }
      const xp = pv[0] + F.ux * v + F.uz * lo, zp = pv[1] + F.uz * v - F.ux * lo, nb = domNieblaSK(o, xp, zp);
      extras.push({ t0: tl, u: clamp(u), puesta: u >= 1, xp, zp, alza: h, ang }); if (nb > .99) return;
      domPosturaSK(put_, t, xp, zp, h, ang, { hacia: [F.ux, F.uz], ancho: aE, alto: al, fondo: d, tono, sem: F.sem + 31 + k * 7, niebla: nb, nieblaCol: o.nieblaCol ?? (o.niebla && o.niebla.col), respaldo: o.respaldo, sombra: false, zPut: fuera ? kmin - .02 * (k + 1) : Q.K[n - 1] + .004 * (2 - k) });
      /* el golpe: polvo por arriba y polvo que cae de la cara sobre los que sujetan */
      if (a >= 0 && a < 3 && o.polvo !== false) { const c = Gu.cima; domPolvoSK(put_, t, c[0], c[2], { t0: tl, y: c[1], r: 120, n: 9, largo: aU * .7, eje: [F.uz, -F.ux], hacia: [F.ux * .6, F.uz * .6], fuerza: 1.2, a: .6, sem: 70 + k, dur: 3, zPut: Q.K[n - 1] - 40, respaldo: o.respaldo }); } }); }
  /* clac1: el golpe gordo (arriba, donde chocan, y el polvo que cae) */
  if (!L && t >= I.clac1 && t < I.clac1 + 3 && o.polvo !== false) { const c = Q.G[n - 1].cima; domPolvoSK(put_, t, c[0], c[2], { t0: I.clac1, y: c[1] + 20, r: 110, n: 8, largo: aU * .8, eje: [F.uz, -F.ux], hacia: [F.ux * .5, F.uz * .5], fuerza: 1.1, a: .55, sem: 66, dur: 3, zPut: Q.K[n - 1] - 40, respaldo: o.respaldo }); }
  /* las pelusas que las levantan, en cuadrilla: columnas de pelusas subidas unas en otras, empujando la cara de abajo */
  if (L && o.pelusas !== false) for (const S of sube) { const d2 = L.dur ?? 2.2, a = t - S.t1; if (a < -1.2 || a > d2 + 1.6 || Q.N[S.r] > .9) continue; const [x, z] = domSitioSK(F, S.r), an = domAnchoSK(F, S.r), th = A[S.r], nc = L.columnas ?? 7, info = { r: S.r, u: S.u, x, z, ang: th, ancho: an, hacia: [F.ux, F.uz], zPut: Q.K[S.r] - .003 };
    if (typeof o.cuadrilla === 'function') { o.cuadrilla(put_, t, info); continue; }
    const llega0 = sm((a + 1.2) / .7), huye0 = sm((a - d2 - .2) / .9), lx_ = F.uz, lz_ = -F.ux;
    if (typeof huePelCuadrillaSK === 'function' && !o.respaldo) { /* las de K1: montones repartidos a lo largo, que crecen a medida que la levantan */
      const u = clamp(S.u), hC = (34 + 78 * sm(u)) * llega0 * (1 - huye0), v = F.fondo / 2 + Math.min(F.paso - F.fondo - 12, hC * Math.tan(Math.max(0, th)) + 10), np = Math.max(2, Math.round(an / 240)), cx = x + F.ux * v, cz = z + F.uz * v, e = an / 2 - 60;
      if (hC > 6) huePelCuadrillaSK(put_, t, cx - lx_ * e, cz - lz_ * e, hC, { hasta: [cx + lx_ * e, cz + lz_ * e, hC], pilas: np, ancho: 46 + 30 * sm(u), a: (1 - Q.N[S.r]) * llega0 * (1 - huye0), sem: S.r * 5, zs: info.zPut, vienen: huye0 > 0 ? 0 : 3, k: L.k });
      /* y un montón en cada punta, sujetando el costado: es lo que se ve cuando la fila tapa las de debajo */
      if (L.puntas !== false) { const hP = Math.max(30, F.alto * Math.cos(Math.max(0, th)) * .5) * llega0 * (1 - huye0), vP = F.fondo / 2 + F.alto * Math.sin(Math.max(0, th)) * .42; for (const sg of [-1, 1]) huePelCuadrillaSK(put_, t, x + F.ux * vP + lx_ * sg * (an / 2 + 24), z + F.uz * vP + lz_ * sg * (an / 2 + 24), hP, { pilas: 1, ancho: 40, k: L.k, a: (1 - Q.N[S.r]) * llega0 * (1 - huye0), sem: S.r * 5 + 2 + sg, zs: Math.min(info.zPut, z + F.uz * vP) - .004 }); }
      continue; }
    const hP_ = Math.max(30, F.alto * Math.cos(Math.max(0, th)) * .5), vP_ = F.fondo / 2 + F.alto * Math.sin(Math.max(0, th)) * .42;
    for (let c = 0; c < nc + (L.puntas !== false ? 2 : 0); c++) { const pta = c >= nc, h = q => hsh(S.r * 11 + c, q + 20), rr = 9 + 4 * h(1), nk = pta ? Math.max(2, Math.round(hP_ / (rr * 1.7))) : 1 + Math.floor(h(2) * 3), l0 = pta ? (c - nc - .5) * 2 * (an / 2 + 22) : (c / (nc - 1) - .5) * (an - 50), llega = sm((a + 1.2 - h(3) * .5) / .7), huye = sm((a - d2 - .15 - h(4) * .5) / .9);
      const l = l0 + (h(5) < .5 ? -1 : 1) * ((1 - llega) * (an * .6 + 80) + huye * (an * .7 + 120)), Hc = nk * rr * 1.7, v = pta ? vP_ : F.fondo / 2 + Math.min(F.paso - F.fondo - rr, Hc * Math.tan(Math.max(0, th)) + rr) * (huye > 0 ? 1 + huye * .5 : 1);
      for (let k = 0; k < nk; k++) { const bo = Math.sin(t * (13 + 4 * h(6)) + k * 1.7 + c), salto = huye > 0 ? Math.abs(Math.sin(a * 9 + c)) * 14 * (1 - huye) : 0;
        domPelusaSK(put_, t, x + F.ux * v + lx_ * l, k * rr * 1.7 + salto, z + F.uz * v + lz_ * l, rr, { sem: S.r * 7 + c * 3 + k, bote: S.u > 0 && S.u < 1 ? bo * .5 : 0, a: (1 - Q.N[S.r]) * llega * (1 - huye), pelusa: o.pelusa, respaldo: true, zPut: (pta ? Math.min(info.zPut, z + F.uz * v) - .004 : info.zPut) - k * .0001, ojos: S.u > 0 && S.u < 1 && bo > .3 ? 'c' : 'a' }); } } }
  return { F, T, A, G: Q.G, K: Q.K, ola: R.ola, golpes, I, M: Mo, ultima: Q.G[n - 1], extras, sube, tiemble: domTiembleSK(t, o) };
}
/* =====================================================================
   5 · LAS PELUSAS LAS LEVANTAN · domLevantaSK(put_, t, o) → D
   Las mismas opciones que domLlegaSK (misma fila, mismo sitio), más o.levanta: { t0 (SKNUE.montaje + 1,5: cuándo empieza a subir la primera, la
   MÁS LEJANA), cada (3,4 s entre una y otra), dur (2,2 s lo que tarda cada una), endereza (t0 − 1,5: SKI y los nueve enderezan la suya de un
   empujón, en 1,2 s; las dos de encima se las llevan las pelusas justo antes, hacia la niebla), columnas (7 columnas de pelusas por estantería) }.
   Las pelusas: una cuadrilla por estantería (llegan, empujan subidas unas en otras, y se van). Son las de K1 (huePelCuadrillaSK: montones a lo
   largo de la cara de abajo, que crecen de 34 a 112 cm, y uno en cada punta sujetando el costado, que es el que se ve cuando la fila tapa lo
   demás; levanta.puntas: false los quita; levanta.k: la escala de las pelusas, por si al fondo no se leen) y, si no están (o con o.respaldo),
   columnas de pelusas de respaldo. Con o.cuadrilla: (put_, t, info) => {…} las pinta otro (info: { r, u 0…1, x, z, ang, ancho, hacia, zPut });
   con o.pelusa: (put_, t, x, alto, z, r, o) => {…}, cada pelusa del respaldo. De frente (la fila cae hacia la cámara) la de SKI, ya en pie, tapa
   casi todo: se ve mejor desde arriba o de lado (DOM_ENC_SK.vuelta.domAlto / domLlegan) o con la fila al fondo del plano.
   D.sube: [{ r, t1, u }] (u < 0: aún no; 0…1: subiendo; > 1: ya en pie).
   ===================================================================== */
function domLevantaSK(put_, t, o = {}) { const N = domMarcasSK().NUE, L = { t0: N.montaje + 1.5, cada: 3.4, dur: 2.2, ...(o.levanta || {}) }; return domLlegaSK(put_, t, { ...o, levanta: L }); }
/* lo que tiembla la cámara con los clacs (0…1): los de la fila que llega, cada vez más fuerte, y los tres del montón. o.clacs: [{ t, L }] */
function domTiembleSK(t, o = {}) { const C = o.clacsL || domClacsSK(); let k = 0; for (let i = C.length - 1; i >= 0; i--) { const a = t - C[i].t; if (a < 0) continue; if (a > .7) break; k = Math.max(k, Math.pow(1 - clamp(C[i].L / .14), 2) * Math.exp(-a * 6)); } return k; }

/* =====================================================================
   6 · EL SALTO · domBrillaSK(put_, t, o) → B   (el suelo brilla, late, y se abre)
   El mismo brillo de almacenSK con o.brilla (la luz verde menta por las rendijas de las tablas, el charco, las motas que suben), pero aquí
   ESPERA (late despacio y crece de SKSAL.brilla a SKSAL.abre) y luego SE ABRE: las tablas se caen de dentro afuera (trozos de 64 cm) y queda
   el pozo: el canto de las tablas rotas, la pared que baja de lo negro a la luz y los anillos del túnel de mundos bajando. Se pinta sobre el
   suelo de la sala (no pinta suelo). ~+1…4 ms.
   o: x, z (el centro) · R (170: el radio del agujero) · brilla (SKSAL.brilla) · abre (SKSAL.abre) · durAbre (1,6 s) · cae (SKSAL.cae) ·
      tablas ('z': las tablas van a lo largo de z, como en almacenSK; 'x') · tabla (22 cm de ancho) · fase (0: dónde cae la primera rendija) ·
      quedan ([[x, z, r]…]: islas de tablas que NO se caen hasta o.cae: debajo de los pies de quien aún no ha saltado) · col ([150, 255, 190]) ·
      zPut (z + R + 10: la profundidad de lo que va en el suelo) · motas (30) · columna (false quita el haz de luz que sube).
   B: { k (0…1 el brillo), r (cm: el radio del brillo ahora), abierto (0…1), cae, hueco(x, z) → true si ahí YA no hay suelo,
        luz(x, y, z) → { k, col } (para sumar a la luz de la sala: lo que alumbra el brillo desde abajo) }
   domCaidaSK(t, t0, o): la caída por el túnel de mundos (tunelMundosSK, plano entero) y, al final, las florecitas del papel pintado que vienen
   de frente (el mundo que viene). o: dur (SKSAL.porcelana − SKSAL.cae = 1,8) · vel · cx, cy · flores (false las quita). Los personajes, encima
   (como en cap4/58_queda.js: skiSK con anim 'caida', sombra: false).
   ===================================================================== */
function domBrillaSK(put_, t, o = {}) {
  const S = domMarcasSK().SAL, t0 = o.brilla ?? S.brilla, ta = o.abre ?? S.abre, tc = o.cae ?? S.cae, x = o.x ?? 0, z = o.z ?? 0, R = o.R ?? 170, col = o.col || [150, 255, 190], an = o.tabla ?? 22, eZ = (o.tablas || 'z') === 'z', fase = o.fase ?? 0, dA = o.durAbre ?? 1.6, LS = 64;
  const nada = { k: 0, r: 0, abierto: 0, cae: tc, hueco: () => false, luz: () => ({ k: 0, col }) }; if (t < t0) return nada;
  const a = t - t0, kb = sm(a / 1.2), cr = sm(a / Math.max(1.2, ta - t0)), ab = t - ta, late = .84 + .16 * Math.sin(a * 2.3), ki = kb * (.55 + .45 * cr) * (ab > 0 ? 1 : late), Rr = R * (.3 + .28 * kb + .42 * cr), cu = eZ ? x : z, cw = eZ ? z : x, Wd = (u, w, y) => eZ ? [u, y, w] : [w, y, u];
  /* cuándo se cae cada trozo de tabla (k: la tabla, j: el trozo): de dentro afuera, con su desorden; las islas, en o.cae */
  const off = k => hsh(k, 17) * LS, cuando = (k, j) => { const um = fase + (k + .5) * an, wm = off(k) + (j + .5) * LS, d = Math.hypot(um - cu, wm - cw) / R; if (o.quedan) for (const q of o.quedan) { const qu = eZ ? q[0] : q[1], qw = eZ ? q[1] : q[0]; if (Math.hypot(um - qu, wm - qw) < (q[2] ?? 40)) return tc + .14 * hsh(k, j + 9); } return ta + dA * (.08 + .7 * d + .22 * hsh(k, j + 5)); };
  const hueco = (px, pz) => { if (ab <= 0) return false; const u = eZ ? px : pz, w = eZ ? pz : px; if (Math.hypot(u - cu, w - cw) >= R) return false; const k = Math.floor((u - fase) / an); return t >= cuando(k, Math.floor((w - off(k)) / LS)); };
  const luz = (px, py, pz) => ({ k: ki * clamp(1.25 - Math.hypot(px - x, pz - z) / (R * 1.9)) * (ab > 0 ? 1.25 : 1), col });
  const zk = o.zPut ?? z + R + 10, k0 = Math.floor((cu - R - fase) / an), k1 = Math.floor((cu + R - fase) / an); let nT = 0, nC = 0;
  put_(zk, () => { if (z + R - CAM.z < 40) return; const c = PJ(x, 0, z), s = PS(Math.max(z, CAM.z + 60));
    decCharcoSK(x, 0, z, Rr * 1.7, col, .62 * ki);
    /* la luz que sale por las rendijas */
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = cssc(mixc(col, [255, 255, 255], .2), .9 * ki);
    for (let k = k0; k <= k1 + 1; k++) { const u = fase + k * an, du = u - cu; if (Math.abs(du) >= Rr) continue; const hw = Math.sqrt(Rr * Rr - du * du) * .94, Pq = poly3([Wd(u - 1.2, cw - hw, -.4), Wd(u + 1.2, cw - hw, -.4), Wd(u + 1.2, cw + hw, -.4), Wd(u - 1.2, cw + hw, -.4)]); if (Pq) ctx.fill(Pq); }
    ctx.restore();
    /* el agujero: lo que ya se ha caído */
    if (ab > 0) { const Hq = new Path2D(), cayendo = []; let hay = false;
      for (let k = k0; k <= k1; k++) { const u0 = fase + k * an, um = u0 + an / 2, du = um - cu; if (Math.abs(du) >= R) continue; const hw = Math.sqrt(R * R - du * du), j0 = Math.floor((cw - hw - off(k)) / LS), j1 = Math.floor((cw + hw - off(k)) / LS); let run = null;
        for (let j = j0; j <= j1 + 1; j++) { const w0 = Math.max(cw - hw, off(k) + j * LS), w1 = Math.min(cw + hw, off(k) + (j + 1) * LS), td = j <= j1 ? cuando(k, j) : Infinity, caido = t >= td; if (j <= j1) { nT++; if (caido) nC++; }
          if (caido) { if (!run) run = [w0, w1]; else run[1] = w1; if (t - td < .75) cayendo.push([u0, w0, w1, t - td, k * 7 + j]); }
          if (!caido && run) { const Pq = poly3([Wd(u0, run[0], -.35), Wd(u0 + an, run[0], -.35), Wd(u0 + an, run[1], -.35), Wd(u0, run[1], -.35)]); if (Pq) { Hq.addPath(Pq); hay = true; } run = null; } } }
      if (hay) { const rx = R * s, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, z - CAM.z) * 1.05, .05, 1);
        ctx.save(); ctx.clip(Hq);
        /* el canto de las tablas rotas (7 cm de suelo) y, debajo, el pozo: la pared del fondo sube de lo negro a la luz, con los anillos de mundos bajando */
        ctx.fillStyle = cssc(shc([74, 58, 48], -.1 + .25 * ki)); ctx.fill(Hq); ctx.save(); ctx.translate(0, 7 * s); ctx.fillStyle = cssc([5, 12, 13]); ctx.fill(Hq); ctx.restore();
        const K = typeof decTunelPaintSK === 'function' ? (decTunelPaintSK(), DEC_SK.tunel) : null, NA = 7, gira = ab * .5; ctx.imageSmoothingEnabled = false;
        for (let i = 0; i < NA; i++) { const f = (i + (ab * .7) % 1) / NA, y = 14 + f * f * 560, rr = rx * (1 - .34 * f), ey = c[1] + y * s, kr = ry / rx;
          ctx.fillStyle = cssc(mixc([5, 12, 13], mixc(col, [255, 255, 255], .3 + .5 * f), clamp(.1 + 1.7 * f) * (.55 + .45 * ki))); ctx.beginPath(); ctx.ellipse(c[0], ey, rr, rr * kr, 0, 0, TAU); ctx.fill();
          if (K) { const n0 = Math.floor(ab * .7), img = K[(((i - n0) % K.length) + K.length) % K.length]; ctx.save(); ctx.translate(c[0], ey); ctx.scale(1, kr); ctx.rotate(gira * (i % 2 ? 1 : -1) + i); ctx.globalAlpha = .62 * (1 - f * .6) * clamp(f * 5); ctx.drawImage(img, -rr, -rr, rr * 2, rr * 2); ctx.restore(); } }
        const g2 = DOM_SK.foco || (DOM_SK.foco = decLienzoSK(96, 96, g => { const gr = g.createRadialGradient(48, 48, 0, 48, 48, 48); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(236,255,244,.75)'); gr.addColorStop(1, 'rgba(200,255,224,0)'); g.fillStyle = gr; g.fillRect(0, 0, 96, 96); }));
        /* la luz viene de abajo: se ve en el borde de acá de la boca */
        ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .95; ctx.drawImage(g2, c[0] - rx * 1.05, c[1] + ry * .15, rx * 2.1, ry * 1.9 + 60 * s); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        /* las tablas que caen, a contraluz */
        for (const [u0, w0, w1, e, sem] of cayendo) { const y = 30 + e * e * 900, gi = (hsh(sem, 3) - .5) * e * 60, Pq = poly3([Wd(u0 + 1, w0 + gi, y), Wd(u0 + an - 1, w0 - gi, y), Wd(u0 + an - 1, w1 - gi, y + e * 40), Wd(u0 + 1, w1 + gi, y + e * 40)]); if (Pq) { ctx.fillStyle = cssc([52, 40, 34], 1 - e / .75); ctx.fill(Pq); } }
        ctx.restore(); ctx.save(); ctx.strokeStyle = cssc(mixc(col, [255, 255, 255], .7), .8); ctx.lineWidth = 1.6; ctx.stroke(Hq); ctx.restore(); } }
    LGT(c[0], c[1], R * 3 * s, col.join(','), (ab > 0 ? .7 : .55) * ki); });
  /* por delante: el haz que sube y las motas */
  put_(o.zPutHaz ?? z - R - 4, () => { if (z - CAM.z < 60) return; const sA = ab > 0 ? clamp(ab / dA) : 0; ctx.save();
    if (o.columna !== false && sA > 0) { const hz = DOM_SK.haz || (DOM_SK.haz = decLienzoSK(64, 128, g => { const gr = g.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, 'rgba(255,255,255,.85)'); gr.addColorStop(.35, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 128); const g3 = g.createLinearGradient(0, 0, 64, 0); g3.addColorStop(0, 'rgba(0,0,0,1)'); g3.addColorStop(.25, 'rgba(0,0,0,0)'); g3.addColorStop(.75, 'rgba(0,0,0,0)'); g3.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g3; g.fillRect(0, 0, 64, 128); }));
      const p0 = PJ(x - R, 0, z), p1 = PJ(x + R, -420, z); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .42 * sA * (.9 + .1 * Math.sin(t * 5)); ctx.drawImage(hz, p0[0], p1[1], p1[0] - p0[0], p0[1] - p1[1]); }
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; const nm = o.motas ?? 30, vel = ab > 0 ? 2.2 : 1;
    for (let i = 0; i < nm; i++) { const per = (1.2 + hsh(i, 1)) / vel, u = ((t + hsh(i, 2) * per) % per) / per, an2 = hsh(i, 3) * TAU, rr = Rr * .92 * Math.sqrt(hsh(i, 4)), mz = z + Math.sin(an2) * rr * .8; if (mz - CAM.z < 30) continue; const p = PJ(x + Math.cos(an2) * rr, -u * (ab > 0 ? 300 : 160), mz), sz = Math.max(1 / U, 2.4 * PS(mz)); ctx.fillStyle = cssc(mixc(col, [255, 255, 255], .25), ki * (1 - u)); ctx.fillRect(p[0], p[1], sz, sz); }
    ctx.restore(); });
  const abierto = ab <= 0 ? 0 : clamp(ab / (dA * 1.02));
  return { k: ki, r: Rr, abierto, cae: tc, hueco, luz };
}
/* la florecita del papel pintado (la misma del cielo de la porcelana): (lx, ly) desde su centro, v 0…1 la variedad → [r, g, b] o null */
function domFlorPixSK(lx, ly, v) {
  const r = Math.hypot(lx, ly), an = Math.atan2(ly, lx), ch = v > .8, rp = (ch ? 3.1 : 4.7) + (ch ? .9 : 1.5) * Math.cos(5 * an + v * 40);
  if (r < (ch ? 1 : 1.6)) return v < .5 ? [252, 226, 150] : ch ? [252, 244, 200] : [236, 150, 150];
  if (r < rp) { const luzP = (lx + ly) < -1 ? .16 : (lx + ly) > 2 ? -.14 : 0, c = v < .5 ? [226, 138, 152] : ch ? [156, 182, 216] : [246, 234, 208]; return shc(c, luzP - (r > rp - 1 ? .1 : 0)); }
  /* dos hojitas y el rabito */
  for (const sg of [-1, 1]) { const hx = lx - sg * 6.4, hy = ly - 4.6, q = (hx * .8 + sg * hy * .6) ** 2 / 9 + (-sg * hx * .6 + hy * .8) ** 2 / 2.6; if (q < 1) return q < .35 ? [124, 158, 122] : [88, 124, 100]; }
  if (Math.abs(lx) < .6 && ly > 4 && ly < 9) return [88, 124, 100];
  return null;
}
function domFlorSK(v = .2) { const key = 'flor' + v; return DOM_SK[key] || (DOM_SK[key] = decPixSK(19, 19, (x, y) => domFlorPixSK(x - 9, y - 8, v))); }
function domCaidaSK(t, t0, o = {}) {
  const S = domMarcasSK().SAL, dur = o.dur ?? Math.max(.6, S.porcelana - S.cae), a = Math.max(0, t - t0);
  if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t0, { dur, vel: o.vel, cx: o.cx, cy: o.cy }); else fill('rgb(250,248,240)');
  const kf = o.flores === false ? 0 : clamp((a - (dur - 1.25)) / .8) * clamp((dur - a) / .12); if (kf <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const cx = W * (o.cx ?? .5), cy = H * (o.cy ?? .5), R0 = Math.hypot(W, H) * .56, px = Math.max(2, Math.round(H / 360));
  for (let i = 0; i < 30; i++) { const h = q => hsh(i, q + 200), p = ((a * (.7 + .5 * h(1)) + h(2)) % 1), an = h(3) * TAU + a * (.3 + h(4)) * (i % 2 ? 1 : -1), r = p * p * R0 * 1.15, sz = Math.round(px * 19 * (.3 + p * 1.9) / px) * px / 19, img = domFlorSK([.2, .65, .9][i % 3]);
    ctx.globalAlpha = kf * clamp(p * 5) * clamp((1 - p) * 4); ctx.save(); ctx.translate(Math.round(cx + Math.cos(an) * r), Math.round(cy + Math.sin(an) * r)); ctx.rotate(Math.round((a * (1 + h(5)) + h(6) * 6) * 4 / PI) * PI / 4); ctx.drawImage(img, -9.5 * sz, -9.5 * sz, 19 * sz, 19 * sz); ctx.restore(); }
  ctx.restore(); T0();
}

/* =====================================================================
   7 · LA CARA DE PORCELANA · domPorcelanaSK(t, t0, o) → { a, abre (0…1 el párpado), clic (ya ha sonado), mira [dx, dy] }
   El vistazo del capítulo 6 (SKSAL.porcelana, 3,6 s): plano ENTERO (pinta todo el cuadro). Una cara de muñeca de porcelana del tamaño de una
   luna, sobre un cielo de papel pintado con florecitas (con sus juntas, una mancha de humedad y una esquina despegada). Craquelado fino, una
   grieta que le cruza el ojo, colorete, las pestañas pintadas, los labios de piñón. Abajo suben los tejados de un pueblo de juguete; ellos tres
   caen hacia allí, diminutos. El ojo izquierdo (de cristal, de los que se cierran al tumbarlas) tiembla y SE ABRE de golpe: CLIC. Y los mira.
   Todo se compone a 640 × 360 y se amplía sin suavizar (×2 a 720p, ×3 a 1080p). Lo pintado, en la carga del capítulo 5 (0,37 s); fuera, perezoso.
   LOS INSTANTES (s desde t0; DOM_PORC_SK): 0…0,45 sale del blanco del túnel · TIEMBLA 1,30 · CLIC 1,70 (el sonido va AQUÍ: t0 + DOM_PORC_SK.CLIC;
     se abre en 0,08 s, con rebote) · MIRA 2,05…2,45 (el iris baja hacia ellos y los sigue) · PARPADEO 2,95 (0,2 s) · DUR 3,6.
   o: blanco (false: no pinta el fundido desde blanco del principio) · caen (false: sin las tres motas que caen) · tejados (false).
   ===================================================================== */
const DOM_PORC_SK = { W: 640, H: 360, TIEMBLA: 1.3, CLIC: 1.7, MIRA: 2.05, PARPADEO: 2.95, DUR: 3.6, CX: 392, CY: 180, FW: 300, FH: 336, OJO: [-57, -5], OW: 29, OA: 23, OB: 20 };
const DOM_PORC_PAL_SK = [[52, 56, 94], [86, 90, 130], [132, 130, 162], [184, 174, 188], [222, 208, 208], [242, 232, 224], [254, 250, 242]];
/* la almendra de la cuenca: (dx, dy) px desde el centro del ojo → dentro */
const domPorcCuencaSK = (dx, dy) => { const C = DOM_PORC_SK, q = 1 - (dx / C.OW) ** 2; return q > 0 && dy > -C.OA * Math.pow(q, .55) && dy < C.OB * Math.pow(q, .7); };
function domPorcCieloSK() {
  const C = DOM_PORC_SK, HT = C.H + 16, G = [[0, [40, 52, 82]], [.42, [84, 108, 124]], [.78, [190, 164, 150]], [1, [236, 190, 148]]];
  return decPixSK(C.W, HT, (x, y) => { const v = y / (HT - 1); let i = 0; while (i < G.length - 2 && v > G[i + 1][0]) i++; const f = clamp((v - G[i][0]) / (G[i + 1][0] - G[i][0]) + (decDitSK(x, y) - .5) * .09);
    let c = mixc(G[i][1], G[i + 1][1], f), k = 0; const tira = Math.floor(x / 160), yy = y + tira * 5;
    /* las rayas del papel, el grano, las juntas de las tiras (un poco descasadas) */
    k += ((x >> 4) & 1 ? .028 : -.028) - (x % 32 === 0 ? .05 : 0) + (hsh(x, y) - .5) * .035; if (x % 160 === 0) k -= .1; else if (x % 160 === 1) k += .07;
    /* la luna: el halo de la cara */
    const dl = Math.hypot(x - C.CX, (y - 8 - C.CY) * 1.04), halo = Math.exp(-1 * ((dl - 150) / 95) ** 2) * (dl > 120 ? 1 : 0) + Math.exp(-1 * ((dl - 150) / 210) ** 2) * .35; c = mixc(c, [255, 240, 214], clamp(halo * .34));
    /* las florecitas, al tresbolillo */
    const cx = Math.floor(x / 40), y2 = yy + (cx & 1) * 22, cy = Math.floor(y2 / 44), fl = domFlorPixSK(x - cx * 40 - 20, y2 - cy * 44 - 21, hsh(cx * 7 + tira, cy * 3)), lum = (c[0] * .3 + c[1] * .55 + c[2] * .15) / 255;
    if (fl) c = mixc(mixc(fl, c, .3).map(q => q * (.5 + .62 * lum)), [255, 240, 214], clamp(halo * .2));
    else { const px2 = (x + 20) % 40, py2 = (y2 + 22) % 44; if ((px2 === 0 && py2 < 2) || (py2 === 0 && px2 < 2)) k += .09; }
    /* la humedad arriba a la izquierda, y la viñeta */
    const man = clamp(FBM(x * .012 + 3, y * .016 + 7) * 1.5 + .2 - Math.hypot(x - 60, y - 30) / 260); c = mixc(c, [118, 96, 82], man * .38); if (man > .02 && man < .06) k -= .06;
    k -= Math.pow(Math.hypot((x - 320) / 400, (y - 190) / 260), 2.4) * .3; c = shc(c, clamp(k, -1, 1));
    /* la esquina despegada, arriba a la derecha: detrás, las tablas */
    const e = (x - 566) - (y - 4) * 1.25; if (e > 0 && y < 62) { if (e < 9) return shc([226, 214, 192], -.02 * e + (decDitSK(x, y) > .5 ? .04 : 0)); if (e < 12) return [26, 22, 34]; const tb = (x + y * .15) % 26 < 1.5; return tb ? [20, 16, 26] : shc([58, 44, 46], (hsh(x >> 2, y) - .5) * .12 - .1); }
    return c.map(q => Math.round(clamp(q, 0, 255))); });
}
function domPorcCaraSK() {
  const C = DOM_PORC_SK, FW = C.FW, FH = C.FH, hw = FW / 2, hh = FH / 2, Rm = DOM_PORC_PAL_SK, G2 = (u, v, cx, cy, sx, sy) => Math.exp(-(((u - cx) / sx) ** 2 + ((v - cy) / (sy ?? sx)) ** 2));
  const wv = v => v < 0 ? 1 : 1 - .2 * Math.pow(v, 2.2), dome = (u, v) => { const q = 1 - (u / wv(v)) ** 2 - v * v; return q > 0 ? Math.sqrt(q) : 0; }, ex = -C.OJO[0] / hw, ey = C.OJO[1] / hh;
  const alt = (u, v) => dome(u, v) * .92 + .1 * (G2(u, v, -.47, .3, .26) + G2(u, v, .47, .3, .26)) + .14 * G2(u, v, 0, .1, .06, .15) + .11 * G2(u, v, 0, .215, .075) - .085 * (G2(u, v, -ex, ey, .21, .13) + G2(u, v, ex, ey, .21, .13)) + .05 * G2(u, v, 0, .5, .11, .05) - .025 * G2(u, v, 0, .375, .03, .06) + .06 * G2(u, v, 0, .76, .17, .1);
  const Lz = [-.5, -.52, .69], Hn = Math.hypot(Lz[0], Lz[1], Lz[2] + 1), Hv = [Lz[0] / Hn, Lz[1] / Hn, (Lz[2] + 1) / Hn], rim = [.72, .64, .26];
  /* el craquelado: celdas de Voronoi sobre una rejilla desordenada (dos tamaños) y la grieta grande, que le cruza el ojo que se abre */
  const vor = (x, y, cel, sem) => { const gx = Math.floor(x / cel), gy = Math.floor(y / cel); let d1 = 1e9, d2 = 1e9; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const qx = gx + i, qy = gy + j, d = Math.hypot((qx + hsh(qx + sem, qy)) * cel - x, (qy + hsh(qx, qy + sem + 5)) * cel - y); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return d2 - d1; };
  const grieta = [[-73, -152], [-66, -118], [-70, -86], [-60, -52], [-63, -28], [-52, 15], [-58, 44], [-46, 78], [-52, 104], [-40, 131]], dG = (x, y) => { let m = 1e9; for (let i = 0; i < grieta.length - 1; i++) { const a = grieta[i], b = grieta[i + 1], vx = b[0] - a[0], vy = b[1] - a[1], q = clamp(((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy)); m = Math.min(m, Math.hypot(x - a[0] - vx * q, y - a[1] - vy * q)); } return m; };
  const parpado = (dx, dy, x, y) => { const q = 1 - (dx / C.OW) ** 2, bo = C.OB * Math.pow(Math.max(0, q), .7); if (dy > bo - 2.6) return [54, 34, 44]; const v = .8 - (dy + C.OA) / (C.OA + C.OB) * .34 - Math.abs(dx) / C.OW * .12 + (dx < -4 && dx > -17 && dy < -6 && dy > -13 ? .2 : 0); return mixc(decRampaSK(Rm, v, x, y), [230, 170, 178], .22); };
  const c = decPixSK(FW, FH, (x, y) => { const px = x - hw + .5, py = y - hh + .5, u = px / hw, v = py / hh, d0 = dome(u, v); if (d0 <= 0) return null;
    const e = .012, hx_ = (alt(u + e, v) - alt(u - e, v)) / (2 * e), hy_ = (alt(u, v + e) - alt(u, v - e)) / (2 * e) * (hw / hh), nn = Math.hypot(hx_, hy_, 1), n = [-hx_ / nn, -hy_ / nn, 1 / nn];
    const dif = Math.max(0, n[0] * Lz[0] + n[1] * Lz[1] + n[2] * Lz[2]), sp = Math.pow(Math.max(0, n[0] * Hv[0] + n[1] * Hv[1] + n[2] * Hv[2]), 70), rm = Math.pow(Math.max(0, n[0] * rim[0] + n[1] * rim[1] + n[2] * rim[2]), 2.2);
    let val = .1 + .9 * Math.pow(dif, .82), col;
    /* el pelo, moldeado y pintado: flequillo de ondas y raya en medio */
    const lin = -.6 + .075 * Math.abs(Math.sin(u * 8.5)) + .34 * u * u, pelo = v < lin;
    if (pelo) { const on = Math.sin(u * 30 * (1 + .3 * Math.abs(u)) + v * 9 + Math.sin(v * 14) * .8), R2 = [[70, 44, 34], [118, 78, 46], [168, 120, 66], [214, 170, 98], [244, 216, 150]]; col = decRampaSK(R2, val * .8 + on * .12 + (Math.abs(px) < 1.2 ? -.3 : 0) - (lin - v < .012 ? .22 : 0), x, y); if (sp > .5) col = [255, 244, 206]; }
    else { col = decRampaSK(Rm, val, x, y);
      /* el colorete, tramado */
      for (const sg of [-1, 1]) { const dc = Math.hypot(u - sg * .5, (v - .31) * 1.1) / .25; if (dc < 1) { const m = Math.pow(1 - dc, 1.3) * .78, mq = Math.floor(m * 4 + decDitSK(x, y)) / 4; col = mixc(col, [236, 112, 128], clamp(mq * .72)); } }
      col = mixc(col, [255, 176, 140], clamp(rm * .5 * (1 - val)));
      /* el vidriado: los brillos duros y el reflejo de una ventana en la frente */
      const wa = (u + .33) / .12 + (v + .44) * 1.6, wb = (v + .43) / .085 - (u + .33) * .9; if (Math.abs(wa) < 1 && Math.abs(wb) < 1 && Math.abs(wa) > .14 && Math.abs(wb) > .14 && val > .5) col = mixc(col, [255, 255, 255], .5);
      if (sp > .55) col = [255, 255, 255];
      /* el craquelado */
      const mk1 = FBM(px * .016 + 9, py * .016 + 2) + .12 + (u > .2 ? .1 : 0), f1 = vor(px + 400, py + 400, 17, 3), f2 = vor(px + 400, py + 400, 7.5, 11), mk2 = FBM(px * .03 + 40, py * .03 + 5);
      if (f1 < .95 && mk1 > 0) col = mixc(col, [96, 84, 110], .42 * clamp(mk1 * 5)); else if (f2 < .8 && mk2 > .12) col = mixc(col, [110, 98, 120], .2);
      const g = dG(px + N2(py * .12, 3) * 3, py); if (g < 1.3) col = [58, 46, 66]; else if (g < 2.4 && px > grieta[0][0]) col = mixc(col, [255, 255, 255], .35);
      /* el desconchón de la mandíbula, hueco y negro por dentro */
      const dd = Math.hypot(px + 38, (py - 136) * 1.2) + N2(px * .3, py * .3) * 3; if (dd < 9) col = dd > 7 ? (px + py * .4 < -34 + 136 * .4 ? [255, 250, 240] : [150, 140, 160]) : [20, 14, 28];
      /* la nariz (dos puntos) y la boca de piñón */
      for (const sg of [-1, 1]) if (Math.hypot(px - sg * 6.5, (py - 41.5) * 1.3) < 2.3) col = [164, 100, 110];
      const bx = px, by = py - 84, sup = (Math.hypot(Math.abs(bx) - 6.5, (by + 2.4) * 1.25) < 7.4 || (Math.abs(bx) < 18.5 && by > -3.6 * (1 - (bx / 18.5) ** 2))) && by <= 0, inf = by > 0 && (bx / 15.5) ** 2 + (by / 8.2) ** 2 < 1;
      if (sup || inf) { col = decRampaSK([[112, 30, 48], [160, 44, 62], [196, 64, 80], [226, 104, 116]], val * .9 + (inf ? .12 : -.06), x, y); if (inf && Math.hypot(bx + 3.5, by - 3.2) < 2.1) col = [250, 190, 196]; if (Math.abs(by) < .8) col = [96, 24, 40]; }
      else if (Math.abs(by) < .8 && Math.abs(bx) < 21 && Math.abs(bx) > 17) col = [150, 70, 86];
      /* las cejas, finas y altas */
      for (const sg of [-1, 1]) { const cxp = px - sg * 57, yc = -48 + .012 * cxp * cxp - sg * cxp * .05; if (Math.abs(cxp) < 31 && Math.abs(py - yc) < 1.1 - Math.abs(cxp) / 62) col = [120, 82, 62]; }
      /* los ojos: el derecho (el suyo izquierdo) cerrado para siempre; el otro es un agujero (el párpado y el globo van debajo) */
      for (const sg of [-1, 1]) { const dx = px - sg * 57, dy = py - C.OJO[1]; if (domPorcCuencaSK(dx, dy)) { if (sg < 0) return null; col = parpado(-dx, dy, x, y); }
        else if (domPorcCuencaSK(dx * .93, dy * .91 + .6)) col = mixc(col, [126, 96, 112], .55); } }
    /* el borde de la cara, limpio */
    if (dome(u + 1.6 / hw, v) <= 0 || dome(u - 1.6 / hw, v) <= 0 || dome(u, v + 1.6 / hh) <= 0 || dome(u, v - 1.6 / hh) <= 0) col = pelo ? [50, 32, 30] : mixc(col, [44, 46, 84], .6);
    return col.map(q => Math.round(clamp(q, 0, 255))); });
  /* las pestañas pintadas (arriba, cortas y abiertas; abajo, largas) en los dos ojos */
  const g = c.getContext('2d'), raya = (x0, y0, x1, y1, col) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); g.fillStyle = col; for (let i = 0; i <= n; i++) g.fillRect(Math.round(lerp(x0, x1, i / Math.max(1, n))), Math.round(lerp(y0, y1, i / Math.max(1, n))), 1, 1); };
  for (const sg of [-1, 1]) { const cx = hw + sg * 57, cy = hh + C.OJO[1];
    for (let k = -4; k <= 4; k++) { const dx = k * 6.1, q = 1 - (dx / C.OW) ** 2, yb = C.OB * Math.pow(q, .7) + 2, yt = -C.OA * Math.pow(q, .55) - 2;
      raya(cx + dx, cy + yb, cx + dx * 1.22, cy + yb + 7 - Math.abs(k) * .6, 'rgb(70,44,52)'); if (k % 2 === 0 || Math.abs(k) === 3) raya(cx + dx, cy + yt, cx + dx * 1.2, cy + yt - 5 + Math.abs(k) * .4, 'rgb(104,74,70)'); } }
  /* el párpado del ojo que se abre (igual que el del cerrado, en espejo), con su fila de pestañas de verdad */
  const lid = decPixSK(C.OW * 2 + 2, C.OA + C.OB + 6, (x, y) => { const dx = x - C.OW - .5, dy = y - C.OA - .5; if (domPorcCuencaSK(dx, dy)) return parpado(dx, dy, x, y); const q = 1 - (dx / C.OW) ** 2; if (q > .04 && dy >= C.OB * Math.pow(q, .7) && dy < C.OB * Math.pow(q, .7) + 3.4 && ((x + (x >> 2)) % 3 === 0)) return [40, 26, 34]; return null; });
  /* el globo de cristal, el iris y el brillo */
  const ow = C.OW * 2 + 2, oh = C.OA + C.OB + 2, globo = decPixSK(ow, oh, (x, y) => { const dx = x - C.OW - .5, dy = y - C.OA - .5, r = Math.hypot(dx / (C.OW + 4), dy / (C.OA + 6)), v = .96 - r * r * .5 - clamp((-dy - 4) / 20) * .5; return decRampaSK([[70, 76, 112], [128, 138, 170], [190, 198, 214], [232, 236, 240], [250, 250, 248]], v, x, y); });
  const IR = 15, iris = decPixSK(IR * 2 + 1, IR * 2 + 1, (x, y) => { const dx = x - IR, dy = y - IR, r = Math.hypot(dx, dy); if (r > IR + .3) return null; if (r > IR - 1.5) return [30, 44, 70]; if (r < 6.3) return r > 5.3 ? [20, 26, 44] : [8, 6, 14];
    const an = Math.atan2(dy, dx), fib = hsh(Math.floor(an * 9.5), 7) * .5 + hsh(Math.floor(an * 23), 2) * .3, v = .25 + fib * .5 + (r < 8.5 ? .2 : 0) + clamp((dx + dy) / IR) * .32 - clamp(-(dx + dy) / IR) * .18; return decRampaSK([[36, 62, 98], [62, 104, 146], [104, 152, 190], [160, 204, 226], [214, 240, 246]], v, x, y); });
  return { cara: c, lid, globo, iris, IR };
}
function domPorcelanaPintaSK() {
  if (DOM_SK.porc) return DOM_SK.porc; const C = DOM_PORC_SK, lienzo = mk(C.W, C.H), P = { lienzo, g: lienzo.getContext('2d'), cielo: domPorcCieloSK(), ...domPorcCaraSK() };
  /* las nubes de algodón (tres), los tejados de juguete y las tres motas que caen */
  P.nubes = [0, 1, 2].map(s => { const w = [150, 110, 190][s], h = [52, 40, 62][s], B = Array.from({ length: 7 }, (_, i) => [w * (.12 + .76 * i / 6) + (hsh(i, s) - .5) * 10, h * (.62 - .2 * Math.sin(i / 6 * PI) - hsh(i, s + 3) * .12), h * (.26 + .2 * Math.sin(i / 6 * PI) + hsh(i, s + 5) * .08)]);
    return decPixSK(w, h, (x, y) => { let m = -1, top = 0; for (const b of B) { const d = Math.hypot((x - b[0]) / 1.5, y - b[1]) / b[2]; if (d < 1 && 1 - d > m) { m = 1 - d; top = (b[1] - y) / b[2]; } } if (m < 0 || y > h * .82 + Math.sin(x * .3) * 2) return null; const v = .5 + top * .42 + (hsh(x >> 1, y >> 1) - .5) * .1 - (m < .16 ? .2 : 0); return decRampaSK([[112, 104, 150], [170, 150, 186], [226, 196, 206], [250, 232, 226], [255, 250, 244]], v, x, y); }); });
  P.tejados = decPixSK(C.W, 64, (x, y) => { const casa = Math.floor((x + 9) / 34), h = q => hsh(casa, q + 300), bx = casa * 34 - 9 + 17, w = 13 + h(1) * 5, alt = 20 + h(2) * 22, pico = 10 + h(3) * 12, Y = 64 - y, dx = Math.abs(x - bx), torre = casa % 7 === 3;
    const techo = Y > alt && Y < alt + pico * (torre ? 2.3 : 1) * (1 - dx / (torre ? w * .5 : w + 2)), muro = Y <= alt && dx < (torre ? w * .45 : w), chim = !torre && Y > alt && Y < alt + pico * .9 && x - bx > w * .35 && x - bx < w * .35 + 3;
    if (!(techo || muro || chim) && Y > 9 + Math.sin(x * .05) * 3) return null;
    if (muro && Y > 6 && Y < alt - 3 && ((dx > 2.5 && dx < 6.5 && (Y % 11) > 4 && (Y % 11) < 9 && h(4 + Math.floor(Y / 11)) > .45))) return (x + Y) % 5 === 0 ? [255, 236, 170] : [250, 204, 112];
    if (techo) return (Y - alt) % 4 < 1 || dx > (torre ? w * .5 : w + 2) * (1 - (Y - alt) / (pico * (torre ? 2.3 : 1))) - 1.4 ? [70, 44, 74] : h(6) > .5 ? [112, 60, 80] : [88, 62, 104];
    return muro ? (dx > (torre ? w * .45 : w) - 1.3 ? [34, 28, 54] : [50, 42, 74]) : [34, 28, 54]; });
  const mota = (R, pal) => decPixSK(R[0].length, R.length, (x, y) => pal[R[y][x]] || null);
  P.motas = [mota(['..kk....', '.kkkk.c.', '.kmmk.cc', 'kkkkkkcc', 'kkkkkkc.', '.kkkk.c.', '.k..k...', 'k....k..'], { k: [22, 16, 34], m: [226, 220, 204], c: [86, 54, 150] }),
    mota(['h....h.', '.gggg..', 'gggggg.', 'gwggggb', '.gggg..', '.g..g..'], { g: [150, 146, 150], w: [240, 236, 226], h: [90, 80, 76], b: [214, 210, 204] }),
    mota(['.mmmm.', 'mllllm', 'mrrrrm', 'mmmmmm', '.m..m.'], { m: [112, 72, 44], l: [190, 150, 84], r: [206, 70, 84] })];
  return (DOM_SK.porc = P);
}
function domPorcelanaSK(t, t0, o = {}) {
  const P = domPorcelanaPintaSK(), C = DOM_PORC_SK, a = Math.max(0, t - t0), g = P.g, R = Math.round;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false;
  /* caemos: el cielo casi no se mueve (está lejos), la cara sube un pelo, las nubes pasan hacia arriba, los tejados asoman */
  const sub = sm(a / C.DUR), fx = C.CX - C.FW / 2, fy = R(C.CY - C.FH / 2 + 9 * (1 - sub)), ox = fx + C.FW / 2 + C.OJO[0], oy = fy + C.FH / 2 + C.OJO[1];
  g.drawImage(P.cielo, 0, -16 + R(10 * sub));
  const nube = (i, x0, vel, fase, al) => { const img = P.nubes[i], rec = C.H + img.height + 60, y = C.H + 20 - ((a * vel + fase) % rec); g.globalAlpha = al; g.drawImage(img, R(x0 + Math.sin(a * .6 + i) * 3), R(y)); g.globalAlpha = 1; };
  nube(1, 96, 74, 250, .8); nube(0, 470, 58, 120, .7); nube(1, 250, 66, 30, .65);
  /* el ojo de cristal, debajo de la cara: globo, iris (mira), brillo de ventana y el párpado, que sube */
  const q = a - C.CLIC, tiem = a > C.TIEMBLA && q < 0 ? .05 * Math.abs(Math.sin((a - C.TIEMBLA) * 46)) * (a - C.TIEMBLA) / (C.CLIC - C.TIEMBLA) : 0;
  let abre = q < 0 ? tiem : q < .08 ? .05 + .95 * (1 - Math.pow(1 - q / .08, 2)) : 1 + .1 * Math.exp(-(q - .08) * 16) * Math.cos((q - .08) * 42); const pq = (a - C.PARPADEO) / .2; if (pq > 0 && pq < 1) abre *= Math.abs(1 - 2 * pq);
  /* las tres motas que caen (ellos), alejándose hacia los tejados: el iris las sigue */
  const cu = clamp((a - .35) / (C.DUR - .35)), mx = 150 + 26 * cu + Math.sin(a * 2) * 3, my = -14 + 250 * (1 - Math.pow(1 - cu, 1.8)), mk_ = sm((a - C.MIRA) / .4);
  let dxm = mx - ox, dym = my - oy; const dm = Math.hypot(dxm, dym) || 1, gx = R(dxm / dm * 6.5 * mk_), gy = R(dym / dm * 5.5 * mk_ + (1 - mk_) * 1);
  g.drawImage(P.globo, ox - C.OW - 1, oy - C.OA - 1); g.drawImage(P.iris, ox - P.IR + gx, oy - P.IR + gy);
  g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(ox - 8, oy - 10, 4, 5); g.fillRect(ox - 3, oy - 10, 2, 5); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(ox + 6 + gx, oy + 6 + gy, 2, 2);
  /* la sombra del párpado sobre el cristal */
  g.fillStyle = 'rgba(30,26,60,.34)'; g.fillRect(ox - C.OW - 1, oy - C.OA - 1, C.OW * 2 + 2, R(7 + (1 - Math.min(1, abre)) * 30));
  g.drawImage(P.lid, ox - C.OW - 1, R(oy - C.OA - 1 - abre * (C.OA + C.OB + 2)));
  g.drawImage(P.cara, fx, fy);
  /* el destello del clic */
  if (q >= 0 && q < .3) { const k = 1 - q / .3, L = R(3 + 9 * k); g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(ox - 6 - L, oy - 8, L * 2 + 1, 1); g.fillRect(ox - 6, oy - 8 - L, 1, L * 2 + 1); g.fillRect(ox - 7, oy - 9, 3, 3); }
  if (o.caen !== false && a > .35) { const sz = lerp(2.6, .7, Math.pow(cu, .7)); P.motas.forEach((img, i) => { const px = mx + [0, 13, -11][i] * sz * .6 + Math.sin(a * 3 + i * 2) * 2, py = my + [0, -9, 7][i] * sz * .7, w = Math.max(2, R(img.width * sz)), h = Math.max(2, R(img.height * sz)); g.save(); g.translate(R(px), R(py)); g.rotate(R((a * (2.2 + i * .7) + i) * 2 / PI) * PI / 2); g.drawImage(img, -w >> 1, -h >> 1, w, h); g.restore();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(R(px), R(py - h - 3 - 8 * (1 - cu)), 1, R(3 + 8 * (1 - cu))); }); }
  nube(2, -40, 150, 300, .95); nube(0, 540, 128, 60, .95);
  if (o.tejados !== false) g.drawImage(P.tejados, 0, R(C.H - 58 * sm((a - .5) / 2.6)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; ctx.drawImage(P.lienzo, 0, 0, C.W, C.H, 0, 0, W, H); ctx.restore(); T0();
  if (o.blanco !== false && a < .45) fadeTo('rgb(250,248,240)', 1 - a / .45);
  return { a, abre: Math.min(1, abre), clic: q >= 0, mira: [gx, gy] };
}
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(['Cociendo una cara de porcelana…', () => { if (domEsCap5SK()) domPorcelanaPintaSK(); }]);

/* =====================================================================
   8 · BANCO DE PRUEBAS · domPruebaSK(caso, t, o)  (window.__prueba; hoja: cap5/pruebas/domino.js → out/hoja_domino.png)
   caso: 'ida' (en almVaciasSK) | 'vuelta' | 'levanta' (en almNaveSK, vista 'domino') | 'brilla' (en almNaveSK) | 'caida' | 'porcelana'.
   o.plano: nombre de un encuadre de ALM_ENC_SK (vacias / naveB / nave) o de DOM_ENC_SK, o el encuadre [x, z, ps, yc, sy, cz, cy, tx];
   o.dom: opciones para la función del caso; o.t0 (caida, porcelana); o.sala: false → sin las salas de E1 (un suelo y niebla: lo único que pinta
   fondo propio); o.sitios: false → sin los diez; o.ejes: true → marca los anclajes (ganga, embiste, patas).
   ===================================================================== */
const DOM_ENC_SK = {
  ida: { general: [420, 900, .95, -140, 60, -250, -260], canto: [520, 1000, .5, -140, 60, -560, -170], ski: [120, 560, 1.5, -110, 40, -160, -130] },
  vuelta: { domLlegan: [-700, 520, .5, -150, 60, -420, -100, -500], domContra: [-560, 520, .78, -160, 40, -260, -40, -470], domAlto: [350, 400, .7, -120, 20, -700, -560], domFrente: [350, 160, 1.0, -120, 70, -640, -150], canto: [-260, 900, .6, -140, 60, -560, -170], cerca: [300, 300, 1.7, -110, 60, -330, -120] },
  brilla: { general: [0, 640, 1.25, -60, 110, -330, -190] } };
function domCamSK(e) { const c = cEnc(...e.slice(0, 7)); c.tx = e[7] || 0; return c; }
function domPruebaSK(caso, t, o = {}) {
  if (caso === 'porcelana') { domPorcelanaSK(t, o.t0 ?? domMarcasSK().SAL.porcelana, o.dom || {}); return; }
  if (caso === 'caida') { domCaidaSK(t, o.t0 ?? domMarcasSK().SAL.cae, o.dom || {}); return; }
  DOM_SK.tiras = o.tiras !== false;   /* o.tiras: false → las volcadas, con el dibujo del kit (para comparar) */
  const sala = o.sala !== false && typeof almNaveSK === 'function' && typeof almVaciasSK === 'function' && typeof ALM_ENC_SK !== 'undefined', vuelta = caso === 'vuelta' || caso === 'levanta', V = domMarcasSK().VUE;
  const E = sala ? { ...DOM_ENC_SK[vuelta ? 'vuelta' : caso], ...(ALM_ENC_SK[caso === 'ida' ? 'vacias' : vuelta ? 'naveB' : 'nave'] || {}) } : DOM_ENC_SK[vuelta ? 'vuelta' : caso] || DOM_ENC_SK.ida, pl = Array.isArray(o.plano) ? o.plano : E[o.plano] || Object.values(E)[0];
  camSet(domCamSK(pl)); const ski = (put_, x, z, q) => { if (typeof skiSK === 'function') skiSK(put_, t, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(t) : {}), anim: 'reposo', ...q }); }, marca = (put_, pts, zk, col) => put_(zk, () => { for (const pt of pts) { const p = PJ(pt[0], pt[1], pt[2]); ctx.fillStyle = col; ctx.fillRect(p[0] - 2.5, p[1] - 2.5, 5, 5); } });
  /* lo de cada caso, dentro de la sala (S = lo que devuelve la sala; null en el banco pelado) */
  const escena = (put_, S) => { if (o.sinDomino) return; const nie = S && S.niebla ? { niebla: (x, z) => S.niebla(z), nieblaCol: S.nieblaCol } : { niebla: { d0: 1000, d1: 3000, col: [106, 112, 132] } }, luzO = (x, z) => S && S.opcSK ? S.opcSK(x, z) : {};
    if (caso === 'ida') { const f = S && S.fila ? S.fila(0, 0) : { x: 0, z: 500, hacia: [0, 1] }, D = domCaeSK(put_, t, { x: f.x, z: f.z, hacia: f.hacia, ancho: f.ancho, tono: f.tono, n: S ? 10 : 14, ...nie, ...(o.dom || {}) }); ski(put_, D.ski[0] + 40, D.ski[1], { dir: 1, ...luzO(D.ski[0] + 40, D.ski[1]) }); if (o.ejes) marca(put_, [D.apoyo(104, 40)], D.ski[1] - 1, 'rgba(255,90,90,.95)'); }
    else if (vuelta) { const f = S && S.fila ? S.fila(0) : { x: 0, z: 700, ancho: 1200, hacia: [0, -1] }, q = { x: f.x, z: f.z, desde: [-f.hacia[0], -f.hacia[1]], ancho: f.ancho, ...nie, ...(o.dom || {}) }, D = caso === 'levanta' ? domLevantaSK(put_, t, q) : domLlegaSK(put_, t, q), M = D.M;
      /* los diez sitios: SKI y, de los Huecos, un listón del pie al tope (y el Hueco de K1, de pie, si existe) */
      if (o.sitios !== false && t >= V.planta - 1 && caso === 'vuelta') for (const s of M.sitios) { if (!s.puesto) continue;
        if (s.quien === 'ski') { ski(put_, s.pie[0], s.pie[2], { dir: 1, ...luzO(s.pie[0], s.pie[2]) }); if (o.ejes) marca(put_, [s.apoyo], s.pie[2] - 2, 'rgba(255,90,90,.95)'); continue; }
        if (typeof huecoSK === 'function' && o.listones !== true) { huecoSK(put_, t, s.quien, s.pie[0], s.pie[2], { dir: s.i % 2 ? -1 : 1, ...luzO(s.pie[0], s.pie[2]) }); continue; }
        put_(s.pie[2] - .5, () => { const e = [M.G.lx * 13, M.G.lz * 13], Pq = poly3([[s.pie[0] - e[0], 0, s.pie[2] - e[1]], [s.pie[0] + e[0], 0, s.pie[2] + e[1]], [s.apoyo[0] + e[0], s.apoyo[1], s.apoyo[2] + e[1]], [s.apoyo[0] - e[0], s.apoyo[1], s.apoyo[2] - e[1]]]); if (Pq) { ctx.fillStyle = 'rgb(30,22,54)'; ctx.fill(Pq); ctx.strokeStyle = 'rgb(150,120,255)'; ctx.lineWidth = 1.2; ctx.stroke(Pq); } }); }
      if (o.ejes) marca(put_, [M.ganga.pie, M.ganga.punta, M.embiste, M.pata(1).p, M.pata(-1).p, ...M.sitios.map(s => s.pie), ...M.sitios.map(s => s.apoyo)], CAM.z + 21, 'rgba(90,255,120,.95)'); }
    else if (caso === 'brilla') { const c = S && S.suelo ? S.suelo.ski : [0, 640], gente = o.gente || [[c[0] - 40, c[1] + 10], [c[0] + 70, c[1] - 30]], B = domBrillaSK(put_, t, { x: c[0], z: c[1], ...(o.dom || {}), quedan: o.islas ? gente.map(g => [g[0], g[1], 34]) : undefined }); for (const [x, z] of gente) if (!B.hueco(x, z)) ski(put_, x, z, { dir: x < c[0] ? 1 : -1, ...luzO(x, z) }); } };
  if (sala) { const fn = caso === 'ida' ? almVaciasSK : almNaveSK, q = o.sinDomino ? (vuelta ? { vista: 'domino' } : {}) : caso === 'ida' ? { sinFila: 0 } : vuelta ? { vista: 'domino', fila: 0 } : {}; fn(put, t, { ...q, ...(o.salaO || {}), items: (put_, tt, S) => escena(put_, S) }); return; }
  const nc = [106, 112, 132]; fill(cssc(nc)); lightsBegin(); T0();
  const P0 = poly3([[-9000, 0, 9000], [9000, 0, 9000], [9000, 0, CAM.z + 20], [-9000, 0, CAM.z + 20]]); if (P0) { const h = PJ(0, 0, 1e6)[1], gr = ctx.createLinearGradient(0, h, 0, 500); gr.addColorStop(0, cssc(nc)); gr.addColorStop(.12, 'rgb(96,98,112)'); gr.addColorStop(1, 'rgb(74,70,76)'); ctx.fillStyle = gr; ctx.fill(P0); }
  escena(put, null); flush(); postFx(t, { tone: [236, 240, 255], vig: .7, paper: .03 });
}
