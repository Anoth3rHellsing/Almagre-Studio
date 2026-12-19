/* =====================================================================
   SKI · capítulo 5 «Los Huecos» · director D3 · 58_vuelta.js (prefijo vue)
   · sceneVueltaSK(t)  SKVUE  492,5–595,9  la vuelta: llegan las estanterías, SKI aguanta, Ganga recta y ¡boing!, el topetazo, el calzo, los nueve
                                           Huecos que caen de la balda y encajan de puntal, el ¡blup! del pequeño, los diez en fila, el crac del
                                           hombro, el viaje de la cámara sola a los frascos, «Hace frío» y el silencio
   · sceneNueveSK(t)   SKNUE  595,9–670,8  nueve bultos: el montaje (de dos en dos a sus nichos, las pelusas levantan las estanterías), el pequeño,
                                           la mesa, el contrato, la vergüenza, el tarro (6,3 → 7,1 kg), la mesa plegada, se va por debajo de la puerta,
                                           PEDIDOS · CERRADO, la puerta sin pomo
   · sceneDecimoSK(t)  SKDEC  670,8–734,2  el décimo sitio: la etiqueta skuggi, SKI / NO HAY PRISA con el dedo, sentado en la balda, Brusca en el
                                           hombro y en la pierna, la página de Pliego (ENTRA / SALE)
   · sceneSaltoSK(t)   SKSAL  734,2–777,5  el siguiente salto: el suelo brilla, se abre, mirar atrás, la caída y la cara de porcelana (el CLIC)
   · sceneFinSK(t)     SKFIN  777,5–795,6  la losa: ÉTER: 11 % · Se anota. · el último clac · los créditos (5 · Los Huecos)
   · vueTiemposSK()    los instantes finos para la música ({ SKVUE: {…}, SKNUE: {…}, SKDEC: {…}, SKSAL: {…}, SKFIN: {…} })
   Todo es función de t y de las marcas de 07_dialogos.js. Cada escena: el ESTADO del mundo en t y la LISTA DE PLANOS ([t0, 'plano', empuje]).
   EL MONTÓN (vista B, 'domino', de E2): domLlegaSK / domLevantaSK con fila = VUE_FILA_SK (en qué sitio encaja cada Hueco por orden de llegada) y
   VUE_ORDEN_SK (qué Hueco llega en cada orden): el de guardia (1) el primero, en el sitio 1; los siete que tira Brusca, de izquierda a derecha de la
   balda (0, 2…7), cada uno delante de su nicho (el 4, en el 9, porque en el 4 está SKI); el pequeño (8) el último, en el 8.
   En la vista A la fila no se pinta (E1): los planos de la balda durante el montón no enseñan el montón.
   ===================================================================== */
const vueTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const vueEnSK = (t, a, b) => t >= a && t < b;
function vuePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre de E1 ([x, z, ps, yc, sy, cz, cy, tx]) o una función (t, P) que lo da; empuje lento hasta el corte; o.tiembla (px de 720) */
function vueCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? almCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function vueKfSK(t, K, s) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = (t - K[i - 1][0]) / Math.max(1e-3, K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], s ? sm(u) : u); } return K[K.length - 1][1]; }
function vueLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function vueHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function vueVeloSK(a, col = '4,8,16') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una onomatopeya en el mundo (encima de todo) */
function vueOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(clamp(p[1], 9 * px, H - 4 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#0c1222'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }
/* el golpe de luz ámbar de «Hace frío» (k 0…2, de runasFrioSK): la sala se calienta y un halo en la cara de SKI */
function vueFrioLuzSK(t, k, cara) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = `rgba(255,170,80,${Math.min(1, k) * .07 + Math.max(0, k - 1) * .22})`; ctx.fillRect(0, 0, W, H);
  if (cara) { const p = toPx(PJ(cara[0], -cara[1], cara[2])), R = H * (.25 + .5 * Math.max(0, k - 1)), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); g.addColorStop(0, `rgba(255,210,140,${.35 * Math.min(1, k)})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); }
  ctx.restore(); T0(); }
/* detrás de un papel a pantalla entera: la luz de la nave desenfocada (un degradado y motas: barato) */
function vueFondoSK(t, col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .46, H * .3, 0, W * .5, H * .5, W * .7), c = col || [84, 110, 150]; g.addColorStop(0, cssc(c)); g.addColorStop(.45, cssc(c.map(v => v * .36))); g.addColorStop(1, 'rgb(8,10,18)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = .5; for (let k = 0; k < 26; k++) { const x = ((hsh(k, 2) * W + t * (8 + 14 * hsh(k, 3))) % (W + 40)) - 20, y = hsh(k, 4) * H, r = 2 + hsh(k, 5) * 5; ctx.fillStyle = 'rgba(190,214,255,.35)'; ctx.fillRect(x, y, r, r); } ctx.restore(); T0(); }
/* un foco: oscurece todo menos un óvalo alrededor de un punto del mundo */
function vueFocoSK(p3, k, r = .55) { if (!p3 || k < .01) return; const p = toPx(PJ(p3[0], -p3[1], p3[2])), R = H * r; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(1.35, 1);
  const g = ctx.createRadialGradient(0, 0, R * .35, 0, 0, R); g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(1, `rgba(4,6,14,${k})`); ctx.fillStyle = g; ctx.fillRect(-W, -H * 2, W * 2, H * 4); ctx.restore(); T0(); }

/* =====================================================================
   EL REPARTO: cada uno con la luz de la sala (D.opcSK). En la vista B las coordenadas A se espejan solas (vueReparteSK).
   ===================================================================== */
function vueOpcSK(D, x, z, sinLuz) { if (!D || !D.opcSK) return {}; const q = { ...D.opcSK(x, z, {}) }; if (sinLuz) delete q.luz; return q; }
function vueSkiSK(put_, t, x, z, D, o = {}) { if (typeof skiSK !== 'function') return null; const ex = vueLineaSK('ski', t, .3), w = { ...skiEstadoSK(t), ...vueOpcSK(D, x, z), ...o };
  if (w.expr === undefined && ex && ex.face && ex.face.expr) w.expr = ex.face.expr; if (!w.expr) delete w.expr; if (o.y === undefined && D && D.altoSK) w.y = D.altoSK(x, z); return skiSK(put_, t, x, z, w) || null; }
function vueMonSK(put_, t, id, x, z, D, o = {}) { const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  const w = { ...vueOpcSK(D, x, z), ...o }; if (o.y === undefined && D && D.altoSK) w.y = D.altoSK(x, z); return f(put_, t, id, x, z, w) || { cabeza: [x, 80, z] }; }
function vueRecSK(put_, t, x, z, D, o = {}) { if (typeof recolectoraSK !== 'function') return null; const L = vueOpcSK(D, x, z); return recolectoraSK(put_, t, x, z, { luz: clamp(L.luz ?? .8), ...o }) || null; }
/* las pelusas de debajo de la balda: se asoman, miran y se esconden, en bucle */
function vuePelusasSK(put_, t, D) { if (typeof huePelusaSK !== 'function' || !D.bajos) return;
  D.bajos.forEach((p, i) => { if (i % 2) return; const per = 5.5 + hsh(i, 11) * 5, ph = ((t + hsh(i, 12) * per) % per) / per; if (ph >= .62) return;
    const u = ph < .08 ? sm(ph / .08) : ph > .54 ? 1 - sm((ph - .54) / .08) : 1; if (u <= 0) return;
    huePelusaSK(put_, t, p[0], p[2], { anim: 'asoma', u, tam: 1 + (i % 3), sem: i, y: Math.max(0, p[1] - 70), mira: Math.sin(t * .7 + i) > 0 ? 1 : -1, sale: 10 }); }); }
/* st (coordenadas A): { nichos: [9 × (false | true | {opciones de huecoSK})], huecos: [{ i, x, z, y, …opciones }], mesa: {…} | false,
     ski, pliego, brusca, rec ({ x, z, dir, …opciones }), runa: { colgada, vuelta, y }, cajon: {x0, x1, z0, z1, a0, a1}, pelusas: 'vida' | 'nada', balda (B: pinta los nichos) } */
function vueReparteSK(put_, t, D, st) {
  const B = D.vista === 'domino', mx = x => B ? -x : x, mz = z => B ? 1560 - z : z, md = d => B ? -(d || 1) : (d || 1), R = {};
  const sin = q => { const w = { ...q }; delete w.x; delete w.z; delete w.dir; return w; }, at = (q, fn) => q ? fn(mx(q.x), mz(q.z), md(q.dir), sin(q)) : null;
  if (st.nichos && (!B || st.balda) && typeof huecoSK === 'function') { const L = lotesSK(t), nido = nidoSK(t);
    for (let i = 0; i < 9; i++) { const p = D.nichos[i], h = st.nichos[i];
      if (typeof hueSiluetaSK === 'function') hueSiluetaSK(put_, t, i, p[0], p[1], mz(1648), { dir: md(1), a: h ? .35 : .55 });
      if (h) huecoSK(put_, t, i, p[0], p[2], { y: p[1], dir: md(1), lote: L[i] ? i + 1 : 0, nido: i === 0 && nido, ...vueOpcSK(D, p[0], p[2], true), sombra: false, ...(typeof h === 'object' ? h : {}) }); } }
  if (st.huecos && typeof huecoSK === 'function') for (const h of st.huecos) at(h, (x, z, d, q) => { delete q.i; huecoSK(put_, t, h.i, x, z, { dir: d, ...vueOpcSK(D, x, z, true), ...q }); });
  if (st.runa && st.runa.colgada !== false && D.clavo && typeof hueUtilSK === 'function') { const c = D.clavo; hueUtilSK(put_, t, 'runa', c[0], st.runa.y ?? c[1] - 44, c[2] - 3, { vuelta: !!st.runa.vuelta, dir: md(1), ...vueOpcSK(D, c[0], c[2], true), sombra: false }); }
  if (st.cajon && typeof almCajonSK === 'function') almCajonSK(put_, t, st.cajon, { tono: 'viejo', sem: 5 });
  if (st.mesa && typeof hueMesaSK === 'function') { const [x, z] = D.mesa; R.mesa = hueMesaSK(put_, t, x, z, { ...vueOpcSK(D, x, z, true), dir: md(1), ...st.mesa }); }
  if (st.rec) R.rec = at(st.rec, (x, z, d, q) => { if (q.haciaMesa) { delete q.haciaMesa; if (R.mesa) q.haciaM = R.mesa.tablero; }
    else if (st.ski && !q.haciaM && ['reposo', 'hablar', undefined].includes(q.anim)) q.haciaM = [mx(st.ski.x), (st.ski.y ?? 0) + 118, mz(st.ski.z)];
    return vueRecSK(put_, t, x, z, D, { ...q, dir: d }); });
  if (st.ski) R.ski = at(st.ski, (x, z, d, q) => vueSkiSK(put_, t, x, z, D, { ...q, dir: d }));
  for (const id of ['pliego', 'brusca']) if (st[id]) R[id] = at(st[id], (x, z, d, q) => vueMonSK(put_, t, id, x, z, D, { ...q, dir: d }));
  if (st.pelusas === 'vida' && !B) vuePelusasSK(put_, t, D);
  if (st.extra) st.extra(put_, t, D, R);
  return R; }
/* la nave (E1) con el reparto y la cámara del plano; o: opciones de almNaveSK */
function vueNaveSK(t, cam, st, o = {}) { camSet(cam); let R = {}; almNaveSK(put, t, { haces: 1, ...o, items: (put_, tt, D) => { R = vueReparteSK(put_, tt, D, st); R.D = D; } }); return R; }

/* =====================================================================
   EL MONTÓN (vista B): la fila de E2 con NUESTRA fila de llegadas; los Huecos de puntal, de pie (de frente se leen rectos)
   ===================================================================== */
const VUE_FILA_SK = [1, 0, 2, 3, 9, 5, 6, 7, 8];     /* el sitio (0…9) de cada llegada */
const VUE_ORDEN_SK = [1, 0, 2, 3, 4, 5, 6, 7, 8];    /* el Hueco de cada llegada */
const VUE_SKKB_SK = k => [-SKK.nave[k][0], 1560 - SKK.nave[k][1]];
const VUE_REC_B_SK = [-390, 120];                    /* donde se pone la Recolectora para el ¡blup! (vista B) */
function vueDomOSK(D, ex) { const f = D.fila(0); return { x: f.x, z: f.z, desde: [-f.hacia[0], -f.hacia[1]], ancho: f.ancho, niebla: D.niebla ? (x, z) => D.niebla(z) : undefined, nieblaCol: D.nieblaCol, fila: VUE_FILA_SK, ...(ex || {}) }; }
/* un Hueco de puntal en su sitio s (de domMontonSK): casi recto, el pie en s.pie; o.u / o.desde: cae rígido desde ahí y encaja */
function vuePuntalSK(put_, t, id, s, D, o = {}) { if (typeof huePuntalSK !== 'function') return null; const dir = s.i < 4 ? -1 : 1, lado = dir, G = huePuntalGeoSK(id, 999, { lado, dir });
  const z = lerp(s.pie[2], s.apoyo[2], .8); return huePuntalSK(put_, t, id, s.pie[0] + G.dx, 999, z, { lado, dir, ...vueOpcSK(D, s.pie[0], z, true), ...o }); }
/* SKI en el montón (vista B) */
function vueSkiBSK(t, M) { const U = SKVUE, s0 = VUE_SKKB_SK('ski'), p = M.ski.pie, q = { dir: -1, anim: 'reposo', y: 0 }; let x = p[0], z = p[2]; const tr = U.planta - 1.75;
  if (t < tr) { x = s0[0]; z = s0[1]; q.dir = 1; q.expr = t > U.llegan + .4 ? 'alarma' : undefined; }
  else if (t < U.planta) { const u = vueTSK(t, tr, U.planta), m = [-330, 225], v = u < .4 ? u / .4 : (u - .4) / .6, a = u < .4 ? s0 : m, b = u < .4 ? m : [p[0], p[2]]; x = lerp(a[0], b[0], v); z = lerp(a[1], b[1], v); q.anim = 'correr'; q.dir = 1; q.expr = 'alarma'; }
  else { q.anim = 'aguanta'; if (vueEnSK(t, U.clac1, U.clac1 + .9)) q.expr = 'dolor';
    if (t >= U.ganga) { q.anim = 'aguantaClava'; q.u = vueTSK(t, U.ganga, U.ganga + 1.08); }
    if (t >= U.ganga + 1.08) { q.anim = 'aguantaPuntal'; delete q.u; q.recta = t < U.boing ? sm(vueTSK(t, U.recta - .6, U.recta)) : 0; }
    if (t >= U.crac - .1) { q.anim = 'aguantaCrac'; q.t0 = U.crac - .1; delete q.recta; if (t < U.crac + 1.2) q.expr = 'dolor'; }
    if (t >= U.mueve) { q.anim = 'aguantaHombros'; q.u = vueTSK(t, U.mueve, U.mueve + 1.8); delete q.t0; }
    if (t >= U.mueve + 1.9) { q.anim = 'aguantaRespira'; delete q.u; q.t0 = U.mueve + 1.9; }
    const I = M.I; for (const [a, d] of [[I.clac1, .5], [I.boing, .6], [I.otra, .7]]) if (t >= a && t < a + d) { q.resbala = .06; q.expr = q.expr || 'alarma'; } }
  return { x, z, ...q }; }
function vueBruBSK(t, M) { const U = SKVUE, I = M.I, b0 = VUE_SKKB_SK('brusca'), xe = M.embiste[0] - 61, ze = M.embiste[2] - 6;
  if (t < U.topetazo) return { x: b0[0], z: b0[1], dir: 1, anim: t > U.llegan + .8 ? 'mirar' : 'reposo' };
  if (t < I.tope - .6) return { x: xe - 480, z: ze, dir: 1, anim: 'carrerilla', t0: U.topetazo };
  if (t < I.tope) return { x: lerp(xe - 480, xe, vueTSK(t, I.tope - .6, I.tope)), z: ze, dir: 1, anim: 'embiste', t0: I.tope - .6 };
  if (t < I.tope + 1.2) return { x: xe, z: ze, dir: 1, anim: 'topetazo', t0: I.tope };
  if (t < U.tiralos + 1) { const u = vueTSK(t, I.tope + 1.2, I.tope + 2.6); return { x: lerp(xe, -560, u), z: lerp(ze, 430, u), dir: -1, anim: u < 1 ? 'andar' : 'digna', t0: I.tope + 2.6 }; }
  if (t < U.falta) return null;   /* en la balda: vista A */
  return { x: -640, z: 380, dir: 1, anim: vueEnSK(t, U.polvo, U.somos) ? 'asco' : 'mirar', t0: U.polvo }; }
function vuePliBSK(t, M) { const U = SKVUE, p0 = VUE_SKKB_SK('pliego'), pt = M.pata(1).p, xc = pt[0] - 14, zc = pt[2] + 2;
  if (t < U.calzo) return { x: p0[0], z: p0[1], dir: 1, anim: 'reposo' };
  if (t < U.calzo + .55) { const u = vueTSK(t, U.calzo, U.calzo + .55); return { x: lerp(p0[0], xc, u), z: lerp(p0[1], zc, u), dir: 1, anim: 'saltitos' }; }
  return { x: xc, z: zc, dir: 1, anim: vueHablaSK('pliego', t) ? 'hablar' : 'calzo', t0: U.calzo + .55 }; }
function vueRecBSK(t) { const U = SKVUE, r0 = VUE_SKKB_SK('rec'), rb = VUE_REC_B_SK, tb = U.blup - .55 * 1.6, ta = U.permitame + .2, tl = ta + 2.3, tv = U.nada - 1.6, tv1 = tv + 2.4;
  const q = { dir: 1, anim: vueHablaSK('recolectora', t) ? 'hablar' : 'reposo', dentro: t < tb + 1.6 };
  if (t < ta) return { x: r0[0], z: r0[1], ...q };
  if (t < tl) { const u = sm(vueTSK(t, ta, tl)); return { x: lerp(r0[0], rb[0], u), z: lerp(r0[1], rb[1], u), ...q, anim: 'desliza' }; }
  if (t >= tb && t < tb + 1.6) return { x: rb[0], z: rb[1], ...q, anim: 'blup', u: vueTSK(t, tb, tb + 1.6) };
  if (t < tv) return { x: rb[0], z: rb[1], ...q };
  const u = sm(vueTSK(t, tv, tv1)); return { x: lerp(rb[0], r0[0], u), z: lerp(rb[1], r0[1], u), ...q, anim: u < 1 ? 'desliza' : q.anim }; }
/* los nueve Huecos de puntal (vista B): cada uno cae rígido y encaja en su instante (M.sitios[i].t0) */
function vueHuecosBSK(put_, t, D, M) { const L = lotesSK(t);
  for (const s of M.sitios) { if (s.quien === 'ski') continue; const id = VUE_ORDEN_SK[s.quien], te = s.t0, d = id === 8 ? .18 : .32; if (t < te - d) continue;
    const de = id === 8 ? [VUE_REC_B_SK[0] + 307, 78] : [s.pie[0], 330];
    if (t >= te && !vueVisibleSK(s.pie[0], lerp(s.pie[2], s.apoyo[2], .8), 140 + Math.abs(s.apoyo[0] - s.pie[0]))) continue;
    vuePuntalSK(put_, t, id, s, D, { u: vueTSK(t, te - d, te), desde: de, lote: L[id] ? id + 1 : 0, baba: id === 8 ? 1 - .65 * vueTSK(t, SKVUE.blup + .8, SKVUE.diez + .3) : undefined }); } }
/* ¿cae algo de ancho ±m (cm) alrededor de x en el encuadre? (para no encolar los Huecos que quedan fuera en los planos cerrados) */
function vueVisibleSK(x, z, m) { if (z - CAM.z < 20) return false; const s = PS(z), px = (x - CAM.x) * s + CAM.tx; return px + m * s > 0 && px - m * s < W; }
/* la vista B entera del montón: la fila, la mesa, la gente, el polvo; devuelve R (R.M, R.ski, R.rec…) */
function vueMontonBSK(t, cam, o = {}) { camSet(cam); const R = {};
  almNaveSK(put, t, { vista: 'domino', fila: 0, haces: 1, items: (put_, tt, D) => { R.D = D; const dom = domLlegaSK(put_, tt, vueDomOSK(D)), M = dom.M; R.dom = dom; R.M = M;
    if (typeof hueMesaSK === 'function') { const [x, z] = D.mesa; R.mesa = hueMesaSK(put_, tt, x, z, { servida: true, ...vueOpcSK(D, x, z, true), dir: -1, salto: [SKVUE.clac1, M.I.boing, M.I.otra, M.I.ultima] }); }
    const { x, z, ...q } = vueSkiBSK(tt, M); R.ski = vueSkiSK(put_, tt, x, z, D, q); R.skiP = [x, z, q.dir];
    const b = vueBruBSK(tt, M); if (b) { const { x: bx, z: bz, ...bq } = b; R.brusca = vueMonSK(put_, tt, 'brusca', bx, bz, D, { ...bq, y: 0 }); }
    { const { x: px, z: pz, ...pq } = vuePliBSK(tt, M); R.pliego = vueMonSK(put_, tt, 'pliego', px, pz, D, { ...pq, y: 0 }); }
    { const { x: rx, z: rz, ...rq } = vueRecBSK(tt); if (!rq.haciaM && R.skiP && rq.anim !== 'blup') rq.haciaM = [R.skiP[0], 118, R.skiP[1]]; R.rec = vueRecSK(put_, tt, rx, rz, D, rq); R.recP = [rx, rz]; }
    vueHuecosBSK(put_, tt, D, M);
    /* la pelusa que cae del montón y se le queda en la cabeza a SKI */
    if (tt >= SKVUE.polvo + .3 && typeof huePelAterrizaSK === 'function' && R.skiP) { const cb = R.ski && R.ski.cabeza; huePelAterrizaSK(put_, tt, SKVUE.polvo + .6, cb ? cb[0] : R.skiP[0] - R.skiP[2] * 2, cb ? cb[1] + 16 : 146, R.skiP[1] - .5, { sem: 5 }); }
    if (o.extra) o.extra(put_, tt, D, R); } });
  return R; }
/* =====================================================================
   ESCENA 7 · LA VUELTA (SKVUE)
   ===================================================================== */
const vueNichoXSK = i => -890 + 120 * i;
/* los encajes de los nueve (los de domMontonTiemposSK: el de guardia, los siete que tira Brusca y el pequeño) */
function vueEncajesSK() { return typeof domMontonTiemposSK === 'function' ? domMontonTiemposSK({ fila: VUE_FILA_SK }).puntal : [SKVUE.guardia + 1.3].concat([0, 1, 2, 3, 4, 5, 6].map(k => SKVUE.caen + .6 + k * .66), [SKVUE.blup + .9]); }
/* Brusca por la balda empujando (vista A): llega a cada nicho medio segundo antes de que su Hueco encaje abajo */
function vueBruAXSK(t) { const E = vueEncajesSK(), K = [[SKVUE.caen - .9, -1040]]; for (let k = 1; k <= 7; k++) K.push([E[k] - .62, vueNichoXSK(VUE_ORDEN_SK[k]) - 80]); K.push([E[7] + .4, vueNichoXSK(8) - 60]); return vueKfSK(t, K, false); }
/* un Hueco que se cae de la balda (vista A): se inclina, sale hasta el canto y cae; te = cuando encaja abajo */
function vueCaidaASK(t, i, te) { const a0 = te - .62; if (t < a0) return { i, en: true }; if (t >= te - .05) return null;
  const v = sm(vueTSK(t, a0, a0 + .25)) * .3, zz = lerp(1622, 1566, sm(vueTSK(t, a0 + .1, te - .3))), dt = Math.max(0, t - (te - .32));
  return { i, x: vueNichoXSK(i), z: zz, y: 135 - 1900 * dt * dt, vuelco: v, hacia: 1, sombra: false, lote: lotesSK(t)[i] ? i + 1 : 0 }; }
function vueEstVueASK(t) { const U = SKVUE, K = SKK.nave, E = vueEncajesSK(), st = { mesa: { servida: true }, pelusas: 'vida', nichos: [1, 1, 1, 1, 1, 1, 1, 1, 0].map(Boolean), huecos: [] };
  st.ski = { x: K.ski[0], z: K.ski[1], dir: -1, anim: 'reposo', expr: t > U.llegan + .4 ? 'alarma' : undefined }; st.pliego = { x: K.pliego[0], z: K.pliego[1], dir: -1, anim: 'reposo' };
  st.brusca = { x: K.brusca[0], z: K.brusca[1], dir: 1, anim: t > U.llegan + .8 ? 'mirar' : 'masticar' }; st.rec = { x: K.rec[0], z: K.rec[1], dir: K.rec[2], anim: 'reposo', dentro: true };
  if (t >= U.planta - 1.75) { st.ski = st.pliego = st.brusca = st.rec = null; st.mesa = false; }
  for (let k = 0; k < 8; k++) { const id = VUE_ORDEN_SK[k], c = vueCaidaASK(t, id, E[k]); if (c && c.en) continue; st.nichos[id] = false; if (c) st.huecos.push(c); }
  if (vueEnSK(t, U.caen - .3, E[7] + .6)) st.brusca = { x: vueBruAXSK(t), z: 1592, y: 135, dir: 1, anim: 'empuja', t0: U.caen };
  return st; }
let VUE_VUE_K_SK = null;
function vueVuePlanosSK() { const U = SKVUE; return VUE_VUE_K_SK || (VUE_VUE_K_SK = [[U.A, 'reac', 1.03], [U.llegan + 1.6, 'llegan', 1.02], [U.planta - 1.75, 'corre', 1.02], [U.planta, 'sujeta', 1.03], [U.ganga, 'ganga', 1.04],
  [U.boing, 'sujeta', 1.02], [U.topetazo, 'bru', 1.02], [U.calzo, 'pliC', 1.04], [U.nobasta, 'contra', 1.02], [U.guardia, 'guardia', 1.03], [U.guardia + .95, 'encaja', 1.03], [U.lomira, 'dos', 1.03],
  [U.entiende, 'skiC', 1.04], [U.tiralos, 'skiC2', 1.03], [U.caen, 'caen', 1], [U.caen + 3.0, 'fila', 1.02], [U.falta, 'hueco', 1.05], [U.permitame, 'rec', 1.02], [U.blup - 1.2, 'blup', 1.03],
  [U.diez, 'fila', 1.06], [U.clac2, 'contra', 1.02], [U.polvo, 'skiC', 1.04], [U.nada, 'fila', 1.02], [U.eso, 'skiC', 1.03], [U.crac, 'hombro', 1.05], [U.hombro + 1.2, 'skiC', 1.03], [U.mueve, 'sujeta', 1.03],
  [U.duele, 'skiC', 1.03], [U.momento, 'fila', 1.02], [U.bueno, 'skiC', 1.04], [U.simetrico, 'dos', 1.02], [U.viaje, 'viaje', 1], [U.eco, 'contra', 1.02], [U.quehasido, 'skiC', 1.03], [U.frio6, 'skiC2', 1.05],
  [U.siempre, 'skiC', 1.03], [U.correcto, 'fila', 1.02], [U.quepasa, 'skiC', 1.03], [U.frio7, 'skiC2', 1.05], [U.calla, 'alto', 1.03]]); }
const VUE_VUE_A_SK = new Set(['reac', 'guardia', 'caen']);
const VUE_VUE_CAM_SK = {
  reac: [380, 1010, 1.5, -125, 30, 150, -110],
  llegan: [-700, 520, .5, -150, 60, -420, -100, -500], corre: [100, 350, 1.0, -110, 40, -420, -110], sujeta: [380, 280, 2.1, -105, 50, -280, -115],
  ganga: [395, 225, 2.8, -85, 30, -150, -90], bru: [-260, 280, 1.3, -90, 50, -380, -100], pliC: [-262, 326, 5.2, -25, 40, 120, -35], contra: [-560, 520, .78, -160, 40, -260, -40, -470],
  guardia: [-770, 1620, 2.6, -220, 0, 1000, -200], encaja: [760, 170, 2.2, -100, 40, -200, -110], dos: [590, 190, 2.0, -100, 40, -250, -110],
  skiC: [410, 205, 3.4, -115, -10, -120, -118], skiC2: [412, 205, 4.4, -118, -30, -60, -120], hombro: [418, 205, 5.4, -112, -40, -40, -114],
  caen: (t, P) => [vueBruAXSK(t) + 130, 1610, 2.3, -215, 10, 1000, -205],
  fila: [350, 160, 1.42, -90, 70, -470, -170], hueco: [-70, 170, 2.4, -110, 40, -200, -120], rec: [-400, 250, 1.2, -150, 20, -500, -140], blup: [-250, 200, 1.6, -110, 40, -350, -120],
  alto: [350, 400, .7, -120, 20, -700, -560] };
const VUE_VUE_POS_SK = { alto: .3, fila: .3 };
function sceneVueltaSK(t) { const U = SKVUE, P = vuePlanoSK(t, vueVuePlanosSK()), n = P.n; SHX = 0; SHY = 0; let R = {};
  if (n === 'viaje') { if (typeof almViajeSK === 'function') almViajeSK(put, t, { t0: U.viaje, dur: U.plop - U.viaje, llena: U.plop, escribe: U.escribe, items: () => { } }); else fill('#000'); }
  else { const E = vueEncajesSK(), I = typeof domMontonTiemposSK === 'function' ? domMontonTiemposSK({ fila: VUE_FILA_SK }) : { tope: U.topetazo + 1.15, otra: U.nobasta + .9 };
    const golpe = (a, k, d = 5) => t >= a && t < a + 1 ? k * Math.exp(-(t - a) * d) : 0;
    const sh = (typeof domTiembleSK === 'function' ? domTiembleSK(t) * 9 : 0) + golpe(I.tope, 6) + golpe(U.crac, 4, 7) + golpe(U.boing, 3);
    const cam = vueCamSK(t, P, VUE_VUE_CAM_SK, { tiembla: VUE_VUE_A_SK.has(n) ? sh * .5 : sh });
    if (VUE_VUE_A_SK.has(n)) R = vueNaveSK(t, cam, vueEstVueASK(t), { vista: 'balda', tiembla: n === 'caen' ? 1.5 : 0 });
    else { R = vueMontonBSK(t, cam);
      const M = R.M; if (M) { const c = M.G.cima || [350, -250, 300], sk = R.skiP || [410, 205, 1];
        vueOnoSK('¡CLAC!', t, U.clac1, c[0] + 120, -c[1] + 20, c[2], { k: 1.1 }); vueOnoSK('¡CLAC!', t, I.otra, c[0] - 200, -c[1] + 60, c[2], { k: 1.1, rot: .08 }); vueOnoSK('¡CLAC!', t, U.clac2, c[0] + 260, -c[1] + 60, c[2], { k: 1.2 });
        vueOnoSK('¡BOING!', t, U.boing, M.ganga.punta[0], -M.ganga.punta[1] + 30, M.ganga.punta[2], { k: .8, rot: .12 }); vueOnoSK('¡PUM!', t, I.tope, M.embiste[0], -M.embiste[1] + 50, M.embiste[2], { k: .9 });
        vueOnoSK('¡CRAC!', t, U.crac, sk[0] + 30, 150, sk[1] - 5, { k: .55, max: .9, rot: .08 });
        if (R.recP) vueOnoSK('¡BLUP!', t, U.blup, R.recP[0] + 200, 150, R.recP[1], { k: .7 }); }
      const ru = runasFrioSK(t); if (ru > .02 && R.ski) vueFrioLuzSK(t, ru, R.ski.cara);
      if (n === 'fila' && vueEnSK(t, U.diez, U.clac2) && R.ski) vueFocoSK(R.ski.cabeza || R.ski.cara, .22 * vueTSK(t, U.diez, U.diez + 1.5), .9);
      if (n === 'alto') vueVeloSK(.25 * vueTSK(t, U.calla, U.calla + 1.5), '6,8,20'); } }
  const pos = VUE_VUE_POS_SK[n] ?? .3; POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * pos;
  fadeTo('#000', 1 - vueTSK(t, U.A, U.A + .3)); fadeTo('#000', vueTSK(t, U.END - .4, U.END)); }

/* =====================================================================
   ESCENA 8 · NUEVE BULTOS (SKNUE)
   ===================================================================== */
const vueSubeSK = () => { const N = SKNUE; return [N.montaje + 2.2, N.montaje + 4.0, N.montaje + 5.8, N.montaje + 7.6]; };
const vueLevantaOSK = () => ({ t0: SKNUE.montaje + 1.5, cada: 2.3, dur: 2.0, endereza: SKNUE.montaje, durE: 1.2, k: 1.5 });
const VUE_NUE_SK = { puerta: [830, 1600], skiP: [792, 1592], pliP: [940, 1530], bruP: [680, 1505] };
function vueEstNueSK(t) { const N = SKNUE, K = SKK.nave, Q = VUE_NUE_SK, S = vueSubeSK(), Y = 135, st = { mesa: { servida: true }, pelusas: 'vida' };
  const tin = [S[0], S[0], S[1], S[1], S[2], S[2], S[3], S[3], N.pequeno + 1.9];
  st.nichos = tin.map((a, i) => t >= a ? (i === 8 ? { baba: .35 * (1 - vueTSK(t, N.pequeno + 2.0, N.pequeno + 3.4)) } : true) : false); st.tin = tin;
  /* SKI */
  const s = { x: K.ski[0], z: K.ski[1], dir: 1, anim: 'reposo' };
  if (t < N.pequeno) { const j = S.findIndex(a => t < a); s.y = Y; s.z = 1595;
    if (j >= 0) { const m = -830 + 240 * j, u = vueTSK(t, S[j] - 1.0, S[j]); s.x = lerp(m + 150, m + 80, u); s.dir = -1; s.anim = 'carga2Anda'; s.t0 = S[j] - 1; s.carga = [2 * j, 2 * j + 1]; s.cargaOp = { nido: false, lote: false }; }
    else { s.x = lerp(-120, 18, vueTSK(t, S[3], N.pequeno)); s.anim = 'cargaAnda'; s.t0 = S[3]; s.carga = 8; s.cargaOp = { baba: .35, lote: false }; } }
  else if (t < N.mesa) { s.y = Y; s.z = 1595; s.x = 18;
    if (t < N.pequeno + 1.9) { s.anim = 'ponePie'; s.u = vueTSK(t, N.pequeno, N.pequeno + 1.9); s.carga = 8; s.cargaOp = { baba: .35, lote: false }; }
    else { s.x = 13; s.anim = 'limpia'; s.t0 = N.pequeno + 2.0; } }
  else if (t < N.mesa + 1.4) { const u = vueTSK(t, N.mesa, N.mesa + 1.35); s.x = 240; s.z = 1556; s.anim = 'bajaBalda'; s.u = u; s.y = skiBajaYSK(u, Y); }
  else if (t < N.llevados + .5) { const u = vueTSK(t, N.mesa + 1.4, N.llevados + .5); s.x = lerp(250, K.ski[0], u); s.z = lerp(1470, K.ski[1], u); s.anim = 'andar'; s.dir = -1; }
  else if (t >= N.seva + 1.2) { const u = vueTSK(t, N.seva + 1.2, N.palpa - .3); s.x = lerp(K.ski[0], Q.skiP[0], u); s.z = lerp(K.ski[1], Q.skiP[1], u); s.anim = u < 1 ? 'andar' : 'reposo';
    if (t >= N.palpa) { s.vista = 'espalda'; s.anim = 'palpa'; s.t0 = N.palpa; } }
  st.ski = s;
  /* Pliego y Brusca: en la mesa; luego, a la puerta detrás de SKI */
  const p = { x: K.pliego[0], z: K.pliego[1], dir: 1, anim: vueHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  if (vueEnSK(t, N.lee, N.tarda)) { p.anim = 'leeLengua'; p.t0 = N.lee; }
  if (t >= N.seva + 1.6) { const u = vueTSK(t, N.seva + 1.6, N.palpa); p.x = lerp(K.pliego[0], Q.pliP[0], u); p.z = lerp(K.pliego[1], Q.pliP[1], u); p.anim = u < 1 ? 'saltitos' : 'reposo'; p.dir = u < 1 ? 1 : -1; }
  st.pliego = p;
  const b = { x: K.brusca[0], z: K.brusca[1], dir: 1, anim: 'masticar' };
  if (t >= N.seva + 1.4) { const u = vueTSK(t, N.seva + 1.4, N.palpa - .4); b.x = lerp(K.brusca[0], Q.bruP[0], u); b.z = lerp(K.brusca[1], Q.bruP[1], u); b.anim = u < 1 ? 'andar' : 'mirar'; }
  st.brusca = b;
  /* la Recolectora: la vergüenza, el tarro, la mesa plegada, se va */
  const r = { x: K.rec[0], z: K.rec[1], dir: K.rec[2], anim: vueHablaSK('recolectora', t) ? 'hablar' : 'reposo' };
  const vg = Math.min(vueTSK(t, N.verguenza, N.verguenza + 1.2), 1 - vueTSK(t, N.seanota + .3, N.seanota + 1.3)); if (vg > 0) { r.anim = 'verguenza'; r.u = vg; }
  if (vueEnSK(t, N.tarro, N.tarro + 1.1)) { r.anim = 'tarro'; r.u = vueTSK(t, N.tarro, N.tarro + 1.1); r.tarro = r.u; }
  else if (vueEnSK(t, N.tarro + 1.1, N.tarro + 3.3)) { r.anim = 'lapiz'; r.u = vueTSK(t, N.tarro + 1.1, N.tarro + 1.4); r.tarro = 1; }
  if (t >= N.tarro && t < N.revaloriza + 2.4) { r.tarro = r.tarro ?? 1 - vueTSK(t, N.revaloriza + 1.2, N.revaloriza + 2.4); r.kg = '6,3 kg'; r.kg2 = '7,1 kg'; r.tacha = vueTSK(t, N.tarro + 1.1, N.tarro + 1.6); r.escribe = vueTSK(t, N.tarro + 1.6, N.tarro + 2.7); }
  let pl = -1; if (t >= N.pliega) { pl = vueTSK(t, N.pliega, N.pliega + 2.6); if (pl < 1) { r.anim = 'pliega'; r.u = pl; r.haciaMesa = true; } else r.mesa = true; }
  st.mesa = pl < .45 ? { servida: true } : pl < .6 ? { plegada: true } : false;
  if (t >= N.seva) { const u = vueTSK(t, N.seva, N.seva + 1.8); r.mesa = true; r.x = lerp(K.rec[0], Q.puerta[0], sm(u)); r.z = lerp(K.rec[1], Q.puerta[1], sm(u)); r.anim = 'desliza'; r.dir = 1;
    if (t >= N.seva + 1.8) { r.x = Q.puerta[0]; r.z = Q.puerta[1]; r.anim = 'aplana'; r.u = vueTSK(t, N.seva + 1.8, N.pedidos - .1); } }
  st.rec = r.anim === 'aplana' && r.u >= 1 ? null : r;
  return st; }
let VUE_NUE_K_SK = null;
function vueNuePlanosSK() { const N = SKNUE, S = vueSubeSK(); return VUE_NUE_K_SK || (VUE_NUE_K_SK = [[N.A, 'mEnd', 1.02], [N.montaje + 1.2, 'mPar0', 1.02], [S[0], 'mLev', 1.02], [S[0] + .8, 'mPar1', 1.02], [S[1], 'mFila', 1.02],
  [S[1] + .8, 'mPar2', 1.02], [S[2], 'mLev2', 1.02], [S[2] + .8, 'mPar3', 1.02], [S[3], 'mBal', 1.03], [N.pequeno, 'pequeno', 1.03], [N.pequeno + 2.4, 'nido', 1], [N.mesa, 'baja', 1.02], [N.mesa + 1.4, 'llega', 1.02],
  [N.llevados + .8, 'skiB', 1.03], [N.lee, 'tres', 1.02], [N.lee + .5, 'insContrato', 1], [N.cumplido + 1.0, 'pliC', 1.04], [N.tarda, 'recC', 1.03], [N.verguenza, 'rec', 1.02], [N.aprendiendo, 'ski', 1.03],
  [N.bien, 'skiC', 1.04], [N.seanota, 'ski', 1.02], [N.tarro, 'rec', 1.02], [N.tarro + .9, 'insTarro', 1], [N.tarro + 3.3, 'recC', 1.03], [N.decimo, 'skiB', 1.04], [N.espero, 'recC', 1.04], [N.pliega, 'dos', 1.02],
  [N.cuidese, 'recC', 1.03], [N.seva, 'sale', 1.02], [N.seva + 1.8, 'puerta', 1.03], [N.pedidos, 'pedidos', 1.0], [N.palpa, 'palpa', 1.03], [N.pomo, 'palpaC', 1.04], [N.pordentro, 'puertaG', 1.03]]); }
const VUE_NUE_B_SK = new Set(['mEnd', 'mLev', 'mLev2', 'mFila', 'skiB']);
const vueParCamSK = j => [-830 + 240 * j + 110, 1600, 2.4, -225, 10, 1050, -215];
const VUE_NUE_CAM_SK = {
  mEnd: [350, 400, .7, -120, 20, -700, -560], mLev: [-700, 520, .5, -150, 60, -420, -100, -500], mLev2: [-560, 520, .78, -160, 40, -260, -40, -470], mFila: [350, 160, 1.42, -90, 70, -470, -170],
  mPar0: vueParCamSK(0), mPar1: vueParCamSK(1), mPar2: vueParCamSK(2), mPar3: vueParCamSK(3), mBal: [-350, 1600, 1.25, -200, 0, 300, -120], pequeno: [40, 1605, 3.2, -230, -10, 1050, -228],
  nido: [40, 1605, 3.2, -230, -10, 1050, -228], baja: [230, 1556, 2.6, -140, 30, 1200, -130], llega: [360, 1100, 1.5, -115, 40, 250, -110],
  skiB: [-420, 540, 1.6, -120, 20, -380, -120], tres: [410, 1000, 2.2, -110, 20, 350, -110], insContrato: [410, 1000, 2.2, -110, 20, 350, -110], pliC: [380, 950, 4.6, -45, 40, 640, -55],
  recC: [650, 1080, 3.0, -230, -60, 450, -210], rec: [740, 1080, 2.0, -175, -20, 250, -150], insTarro: [740, 1080, 2.0, -175, -20, 250, -150], ski: [370, 1010, 3.4, -110, -60, 450, -120],
  skiC: [300, 1010, 5.2, -125, -90, 560, -125], dos: [440, 1050, 2.0, -190, -40, 250, -170], sale: (t, P) => [lerp(640, 760, sm(P.u)), 1300, 1.05, -170, 10, -150, -150],
  puerta: [860, 1650, 2.4, -110, 20, 1250, -100], pedidos: [1010, 1650, 6.5, -190, 0, 1250, -170], palpa: [860, 1640, 2.3, -120, 20, 1150, -110], palpaC: [820, 1630, 3.6, -120, -10, 1300, -118],
  puertaG: (t, P) => [lerp(840, 700, sm(P.u)), 1600, lerp(1.9, 1.5, sm(P.u)), -150, 10, 900, -130] };
function sceneNueveSK(t) { const N = SKNUE, P = vuePlanoSK(t, vueNuePlanosSK()), n = P.n, st = vueEstNueSK(t); SHX = 0; SHY = 0; let R = {};
  if (n === 'nido') { if (typeof hueNidoSK === 'function') hueNidoSK(t, { asoman: vueTSK(t, N.pequeno + 2.6, N.pequeno + 3.3), mira: t < N.pequeno + 3.4 ? 0 : 1 }); else fill('#000'); }
  else { const cam = vueCamSK(t, P, VUE_NUE_CAM_SK), vB = VUE_NUE_B_SK.has(n);
    if (vB) { /* la vista B: la fila que levantan las pelusas y, en el montaje, los Huecos que aún esperan */
      const tin = st.tin; st.ski = n === 'skiB' ? st.ski : null;
      st.extra = (put_, tt, D, RR) => { const dom = domLevantaSK(put_, tt, vueDomOSK(D, { levanta: vueLevantaOSK() })), M = dom.M; RR.M = M; if (n === 'skiB') return;
        for (const s of M.sitios) { if (s.quien === 'ski') { if (n === 'mEnd') { RR.ski = vueSkiSK(put_, tt, s.pie[0], s.pie[2], D, { anim: 'aguanta', dir: -1, y: 0 }); } continue; }
          const id = VUE_ORDEN_SK[s.quien]; if (tt >= tin[id] - (n === 'mEnd' ? 0 : 1.0)) continue;
          if (n === 'mEnd') vuePuntalSK(put_, tt, id, s, D, { lote: false, baba: id === 8 ? .35 : undefined });
          else if (typeof huecoSK === 'function') huecoSK(put_, tt, id, s.pie[0], s.pie[2] - 20, { dir: s.i < 4 ? -1 : 1, ...vueOpcSK(D, s.pie[0], s.pie[2], true), baba: id === 8 ? .35 : undefined }); } };
      R = vueNaveSK(t, cam, st, { vista: 'domino', fila: 0 }); }
    else R = vueNaveSK(t, cam, st, { vista: 'balda', rendija: ['puerta', 'palpa', 'palpaC', 'pedidos'].includes(n) ? .8 : .5 });
    if (n === 'insContrato' && typeof hueInsertoPintaSK === 'function') { const e = vueTSK(t, P.a, P.a + .2); vueVeloSK(.55 * e); hueInsertoPintaSK('contrato', { x: .5, y: .38 + .02 * (1 - e), esc: 2.3, rot: -.03, a: e, que: { firma: 1 } }); }
    if (n === 'insTarro' && typeof recTarroSK === 'function') { const e = vueTSK(t, P.a, P.a + .2); vueVeloSK(.6 * e); const k = Math.max(3, Math.round(8 * H / 720));
      if (e > .02) { recTarroSK(put, t, 0, 1000, { kg: '6,3 kg', kg2: '7,1 kg', tacha: vueTSK(t, N.tarro + 1.1, N.tarro + 1.6), escribe: vueTSK(t, N.tarro + 1.6, N.tarro + 2.7), a: e, pantalla: [W * .5, H * .93, k] }); flush(); } }
  }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * .3;
  fadeTo('#000', 1 - vueTSK(t, N.A, N.A + .25)); fadeTo('#000', vueTSK(t, N.END - .4, N.END)); }

/* =====================================================================
   ESCENA 9 · EL DÉCIMO SITIO (SKDEC) · todo en la balda, vista A
   ===================================================================== */
const VUE_DEC_SK = { xs: 146, zs: 1595, borde: [170, 1558], bruH: [256, 1560], bruP: [276, 1546], pli: [40, 1480], cajon: { x0: 232, x1: 322, z0: 1516, z1: 1556, a0: 0, a1: 57 } };
function vueEstDecSK(t) { const C = SKDEC, Q = VUE_DEC_SK, Y = 135, st = { mesa: false, pelusas: 'vida', nichos: new Array(9).fill(true), runa: { vuelta: t >= C.cuelga + .7, colgada: !vueEnSK(t, C.descuelga + .7, C.cuelga + .7) }, cajon: Q.cajon };
  const s = { x: Q.xs, z: Q.zs, y: Y, dir: 1, anim: 'reposo' };
  if (t < C.ve - .3) { s.x = lerp(-640, 110, vueTSK(t, C.A + .2, C.ve - .3)); s.anim = 'andar'; }
  else if (t < C.descuelga) { s.x = 110; if (t > C.ve + .2) s.anim = 'leeEtiqueta', s.u = vueTSK(t, C.ve + .2, C.ve + 1.4); }
  else if (t < C.escribe) { s.anim = 'descuelga'; s.u = vueTSK(t, C.descuelga, C.descuelga + 1.44); }
  else if (t < C.piensa) { s.anim = 'escribeDedo'; s.tinta = 1; s.t0 = C.escribe; }
  else if (t < C.nohayprisa) { s.anim = 'piensa'; s.t0 = C.piensa; }
  else if (t < C.cuelga) { s.anim = 'escribeDedo'; s.tinta = 2; s.t0 = C.nohayprisa; }
  else if (t < C.sienta) { s.anim = 'cuelga'; s.u = vueTSK(t, C.cuelga, C.cuelga + 1.44); if (t > C.cuelga + 1.6) { s.anim = 'reposo'; delete s.u; } }
  else { s.x = Q.borde[0]; s.z = Q.borde[1]; s.anim = 'sentadoBalda'; if (vueEnSK(t, C.pierna + 1, C.anota)) { s.anim = 'rasca'; s.t0 = C.pierna + 1; } }
  st.ski = s;
  /* Brusca: abajo; en el hombro; en la pierna (subida a un cajón) */
  const b = { x: 340, z: 1440, dir: -1, anim: 'masticar' };
  if (vueEnSK(t, C.hombro, C.pierna)) { b.x = Q.bruH[0]; b.z = Q.bruH[1]; b.y = Y; b.anim = t < C.hombro + 1.6 ? 'apoyaHombro' : 'duermeHombro'; b.t0 = t < C.hombro + 1.6 ? C.hombro : C.hombro + 1.6; }
  else if (t >= C.pierna) { b.x = Q.bruP[0]; b.z = Q.bruP[1]; b.y = Q.cajon.a1; b.anim = t < C.pierna + 1.6 ? 'apoyaPierna' : 'duermePierna'; b.t0 = t < C.pierna + 1.6 ? C.pierna : C.pierna + 1.6; }
  st.brusca = b;
  const p = { x: Q.pli[0], z: Q.pli[1], dir: 1, anim: vueHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  if (vueEnSK(t, C.anota, C.cierra)) { p.anim = 'escribe'; p.libroEsc = vueTSK(t, C.anota, C.pagina + 3); p.t0 = C.anota; }
  else if (vueEnSK(t, C.cierra, C.cierra + 1)) { p.anim = 'cierra'; p.t0 = C.cierra; }
  st.pliego = p;
  return st; }
let VUE_DEC_K_SK = null;
function vueDecPlanosSK() { const C = SKDEC; return VUE_DEC_K_SK || (VUE_DEC_K_SK = [[C.A, 'balda', 1.02], [C.ve, 'decimo', 1.04], [C.ve + 1.1, 'insSkuggi', 1], [C.descuelga, 'decimoS', 1.03], [C.escribe, 'skiE', 1.03],
  [C.escribe + 1.0, 'insRev', 1], [C.piensa, 'skiE', 1.04], [C.nohayprisa + .3, 'insRev', 1], [C.cuelga - .2, 'decimoS', 1.03], [C.valido, 'decimo', 1.03], [C.doble, 'skiE', 1.03], [C.sienta, 'contra', 1.03],
  [C.nombres, 'skiS', 1.03], [C.si1, 'medio', 1.02], [C.elmio, 'skiS', 1.04], [C.si2, 'medio', 1.02], [C.noapuntes, 'skiS', 1.03], [C.apuntado, 'contra', 1.02], [C.tachalo, 'skiS', 1.04], [C.seanota, 'medio', 1.02],
  [C.hombro, 'hombro', 1.03], [C.espera, 'contra', 1.02], [C.pierna, 'pierna', 1.03], [C.anota, 'anota', 1.02], [C.pagina, 'insLibro', 1], [C.cierra, 'anota', 1.02], [C.apuntas, 'skiS', 1.03], [C.gastos, 'pliD', 1.04]]); }
const VUE_DEC_CAM_SK = {
  balda: (t, P) => [lerp(-560, -40, sm(P.u)), 1600, 1.25, -200, 0, 350, -130], decimo: [150, 1622, 3.4, -235, 0, 1100, -225], decimoS: [160, 1610, 3.8, -230, -10, 1150, -225],
  insSkuggi: [150, 1622, 3.4, -235, 0, 1100, -225], insRev: [146, 1595, 5.0, -245, -50, 1180, -245], skiE: [146, 1595, 5.0, -245, -50, 1180, -245],
  contra: (t, P) => [lerp(-330, -260, sm(P.u)), 1580, 1.0, -300, -60, 450, -25], skiS: [180, 1558, 3.8, -195, -40, 1150, -190], medio: [80, 1570, 2.2, -200, 0, 950, -175],
  hombro: [215, 1560, 3.2, -200, -20, 1150, -195], pierna: [230, 1545, 2.6, -130, -10, 1050, -115], anota: [140, 1500, 2.0, -120, 20, 950, -120], insLibro: [140, 1500, 2.0, -120, 20, 950, -120],
  pliD: [40, 1480, 3.8, -45, 30, 1200, -50] };
function sceneDecimoSK(t) { const C = SKDEC, P = vuePlanoSK(t, vueDecPlanosSK()), n = P.n, st = vueEstDecSK(t); SHX = 0; SHY = 0;
  if (n === 'insSkuggi' || n === 'insRev') { const e = vueTSK(t, P.a, P.a + .2); vueFondoSK(t);
    if (typeof hueInsertoPintaSK === 'function') { if (n === 'insSkuggi') hueInsertoPintaSK('skuggi', { x: .5, y: .5, esc: 4, rot: .04 * Math.sin(t * .8), a: e, que: { lee: vueTSK(t, P.a + .2, P.a + 1.0), sem: 9 } });
      else { const u = t < C.piensa ? .36 * vueTSK(t, C.escribe, C.piensa - .3) : t < C.nohayprisa ? .36 + .14 * vueTSK(t, C.piensa, C.nohayprisa) : .5 + .5 * vueTSK(t, C.nohayprisa, C.cuelga - .3);
        hueInsertoPintaSK('reverso', { x: .5, y: .5, esc: 4, rot: -.02 + .02 * Math.sin(t * .7), a: e, que: { u } }); } } }
  else { const cam = vueCamSK(t, P, VUE_DEC_CAM_SK); const R = vueNaveSK(t, cam, st, { vista: 'balda', lampara: .6 });
    if (n === 'insLibro' && typeof hueInsertoPintaSK === 'function') { const e = vueTSK(t, P.a, P.a + .2); vueVeloSK(.55 * e); hueInsertoPintaSK('libro', { x: .5, y: .45, esc: 2.4, rot: .02, a: e, que: { u: vueTSK(t, C.pagina + .2, C.cierra - .4) } }); }
    if (['skiS', 'skiE', 'decimoS'].includes(n) && R.ski) vueFocoSK(R.ski.cara, .35, .6); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * .3;
  fadeTo('#000', 1 - vueTSK(t, C.A, C.A + .3)); fadeTo('#000', vueTSK(t, C.END - .2, C.END) * .6); }

/* =====================================================================
   ESCENA 10 · EL SIGUIENTE SALTO (SKSAL) · el suelo delante de la balda brilla y se abre
   ===================================================================== */
const VUE_SAL_SK = { c: [165, 1440], ski: [170, 1452], brusca: [300, 1440], pliego: [40, 1455] };
const vueSalBajaSK = () => SKSAL.cuadra + .6;
function vueEstSalSK(t) { const Z = SKSAL, Q = VUE_SAL_SK, D_ = VUE_DEC_SK, tb = vueSalBajaSK(), st = { mesa: false, pelusas: 'nada', nichos: new Array(9).fill(true), runa: { vuelta: true }, cajon: D_.cajon };
  const s = { x: D_.borde[0], z: D_.borde[1], y: 135, dir: 1, anim: 'sentadoBalda' };
  if (vueEnSK(t, tb, tb + 1.6)) { s.anim = 'bajaBalda'; s.u = vueTSK(t, tb, tb + 1.5); s.x = 210; s.z = 1556; s.y = skiBajaYSK(s.u, 135); }
  else if (t >= tb + 1.6) { s.x = Q.ski[0]; s.z = Q.ski[1]; s.y = 0; s.anim = 'reposo'; if (vueEnSK(t, Z.atras, Z.cuanto)) { s.anim = 'miraAtras'; s.t0 = Z.atras; } if (vueEnSK(t, Z.comode, Z.atras)) s.expr = 'alarma'; }
  st.ski = s;
  st.brusca = t < tb + .4 ? { x: D_.bruP[0], z: D_.bruP[1], y: D_.cajon.a1, dir: -1, anim: 'duermePierna', t0: SKDEC.pierna + 1.6 } : { x: Q.brusca[0], z: Q.brusca[1], dir: -1, anim: t > Z.abre ? 'mirar' : 'reposo' };
  st.pliego = { x: Q.pliego[0], z: Q.pliego[1], dir: 1, anim: vueHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  st.extra = (put_, tt, D, R) => { if (typeof domBrillaSK !== 'function' || D.vista === 'domino') return; R.brilla = domBrillaSK(put_, tt, { x: Q.c[0], z: Q.c[1], R: 170, quedan: [[Q.ski[0], Q.ski[1], 32], [Q.brusca[0], Q.brusca[1], 46], [Q.pliego[0], Q.pliego[1], 30]] }); };
  return st; }
let VUE_SAL_K_SK = null;
function vueSalPlanosSK() { const Z = SKSAL; return VUE_SAL_K_SK || (VUE_SAL_K_SK = [[Z.A, 'quieto', 1.02], [Z.cuadra, 'cuadra', 1], [Z.brilla, 'brilla', 1.04], [Z.espera, 'skiS', 1.03], [Z.nodeuda, 'tres', 1.02],
  [Z.deuda, 'pliS', 1.04], [Z.lado, 'skiS', 1.03], [Z.papel, 'pliS', 1.04], [Z.munecas, 'tres', 1.03], [Z.trampa, 'skiS', 1.03], [Z.grande, 'tres', 1.02], [Z.comode, 'skiS', 1.05], [Z.abre, 'abre', 1.03],
  [Z.atras, 'skiS', 1.03], [Z.atras + 1.1, 'pov', 1.03], [Z.cuanto, 'skiS', 1.03], [Z.nocontesta, 'mascara', 1.06], [Z.cae, 'tunel', 1], [Z.porcelana, 'porc', 1]]); }
const VUE_SAL_CAM_SK = {
  quieto: (t, P) => [lerp(-200, -120, sm(P.u)), 1580, 1.0, -300, -60, 450, -25], cuadra: (t, P) => [lerp(-800, -320, sm(P.u)), 1620, 2.2, -235, 0, 900, -200],
  brilla: [150, 1450, 1.45, -90, 40, 600, -140], skiS: [170, 1452, 3.4, -110, -20, 900, -115], tres: [160, 1450, 2.2, -100, 20, 850, -110], pliS: [40, 1455, 3.6, -45, 30, 1100, -50],
  abre: [165, 1440, 1.25, -60, 110, 470, -190], pov: [-350, 1600, 1.15, -230, 0, 500, -170], mascara: (t, P) => [170, 1452, lerp(5.0, 6.0, sm(P.u)), -125, -90, 1050, -125] };
function vueTunelSK(t, t0) { if (typeof domCaidaSK === 'function') domCaidaSK(t, t0, {}); else fill('rgb(250,248,240)'); const a = t - t0, k = lerp(1.3, 2.6, clamp(a / 1.4)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0));
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + j) + j * 2; vueMonSK(put, t, id, 420 * Math.cos(ang), 1000 + j, null, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.6 + j, sombra: false, pos: false }); }
  vueSkiSK(put, t, Math.sin(a * 2) * 90, 1002, null, { anim: 'caida', i: Math.floor(a * 6) % 2, expr: 'alarma', y: -150 * k * .5 - 30, k, rot: a * 2.2, sombra: false, pos: false });
  flush(); }
function sceneSaltoSK(t) { const Z = SKSAL, P = vuePlanoSK(t, vueSalPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  if (n === 'porc') { if (typeof domPorcelanaSK === 'function') domPorcelanaSK(t, Z.porcelana, {}); else fill('#f4efe6'); }
  else if (n === 'tunel') vueTunelSK(t, Z.cae);
  else { const st = vueEstSalSK(t), cam = vueCamSK(t, P, VUE_SAL_CAM_SK, { tiembla: vueEnSK(t, Z.abre, Z.abre + 1.6) ? 2.5 : 0 }), R = vueNaveSK(t, cam, st, { vista: 'balda', lampara: .5 });
    /* la luz verde de abajo, en la cara (barato: un degradado) */
    const kb = R.brilla ? R.brilla.k : 0; if (kb > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .35); g.addColorStop(0, `rgba(120,255,170,${.22 * kb})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    if (n === 'mascara') vueFocoSK(R.ski && R.ski.cara, .5 * vueTSK(t, P.a, P.a + 1.5), .5); }
  POS.ski = POS.grimr = POS.recolectora = POS.pliego = H * .3;
  if (n !== 'porc' && n !== 'tunel') fadeTo('#000', .6 * (1 - vueTSK(t, Z.A, Z.A + .25)));
  if (n === 'tunel') fadeTo('#fff', 1 - vueTSK(t, Z.cae, Z.cae + .25)); }

/* =====================================================================
   ESCENA 11 · SE ANOTA (SKFIN) · la losa tallada (la misma tarjeta de los capítulos 1 a 4: portada de ../cap4/src/58_queda.js, con nombres de aquí)
   ÉTER: 11 % · Se anota. · el último clac (SKFIN.clac: la losa da un respingo y suelta polvo) · los créditos (5 · Los Huecos)
   ===================================================================== */
const VUE_X_SK = {};
function vueRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function vueMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function vueLosaPintaSK() { if (VUE_X_SK.losa) return VUE_X_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (VUE_X_SK.losa = c); }
function vueTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
const VUE_REPARTO_SK = ['la Recolectora', 'los nueve Huecos', 'las pelusas'];
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = vueLosaPintaSK(); fill('#000');
  const cred = vueTSK(t, S.creditos - .2, S.creditos + .8), ac = t - S.clac, clac = ac >= 0 && ac < 1.2 ? Math.exp(-ac * 7) : 0, sx = Math.round(Math.sin(t * 93) * clac * H / 180), sy = Math.round(Math.abs(Math.cos(t * 71)) * clac * H / 240);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(vueTSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2 + sx, H / 2 - H * z / 2 + sy, W * z, H * z);
    const n = 22, u = vueTSK(t, S.piedra, S.eter11 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)) + sx, y = (side ? H * .1 : H * .66) + sy, R = vueRunaSK(510 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    /* el último clac: el polvo que suelta la losa por arriba */
    if (ac >= 0 && ac < 2.2) { const e = H / 360; for (let k = 0; k < 34; k++) { const h = q => hsh(k + 300, q), a = ac - h(1) * .25; if (a < 0) continue; const x = W * (.06 + .88 * h(2)), y = H * .03 + a * a * H * (.25 + .2 * h(3)) + a * H * .05, r = Math.max(1, Math.round(e * (1 + h(4) * 2)));
      ctx.fillStyle = `rgba(150,158,178,${clamp(1 - a / 2.2) * .7})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    vueTalladoSK('ÉTER: 11 %', W / 2 + sx, H * .31 + sy, H * .13, sm(vueTSK(t, S.eter11, S.eter11 + 1.4)), 1 - cred, pul);
    vueTalladoSK('Se anota.', W / 2 + sx, H * .49 + sy, H * .08, sm(vueTSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(vueTSK(t, S.eter11, S.eter11 + 1.4)) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = sm(vueTSK(t, c0 + .3, c0 + 1.3)), a2 = sm(vueTSK(t, c0 + 1.2, c0 + 2.2)), a3 = sm(vueTSK(t, c0 + 4.4, c0 + 5.4));
    if (a1 > 0) vueMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('5  ·  Los Huecos', W / 2, H * .445);
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = sm(vueTSK(t, c0 + 2.0, c0 + 2.8)) * .9; ctx.fillText('con', W / 2, H * .56);
    ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; VUE_REPARTO_SK.forEach((s, i) => { const r = Math.floor(i / 3), j = i % 3; ctx.globalAlpha = sm(vueTSK(t, c0 + 2.3 + i * .32, c0 + 3.0 + i * .32)); ctx.fillText(s, W * (.5 + (j - 1) * .25), H * (.63 + r * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;   /* el bocadillo, abajo: la talla y sus dos filas de runas quedan por encima */
  fadeTo('#000', 1 - vueTSK(t, S.A, S.piedra + .2)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (las claves que lee m5TiemposSK de 65_musica.js)
   ===================================================================== */
function vueTiemposSK() { const U = SKVUE, N = SKNUE, C = SKDEC, Z = SKSAL, F = SKFIN, r = v => +(+v).toFixed(2), E = vueEncajesSK(), S = vueSubeSK(), L = vueLevantaOSK(), I = typeof domMontonTiemposSK === 'function' ? domMontonTiemposSK({ fila: VUE_FILA_SK }) : { clac1: U.clac1, boing: U.boing, otra: U.nobasta + .9, tope: U.topetazo + 1.15 };
  const lev = []; for (let k = 0; k < 9; k++) { const v = L.t0 + k * L.cada; if (v < N.llevados + 6) lev.push(r(v)); }
  return {
    SKVUE: { planta: r(U.planta), puntal: r(U.ganga + .7), recta: [r(U.recta), r(U.boing)], boing: r(U.boing), resbala: [r(I.clac1 + .1), r(I.boing + .15), r(I.otra + .15)], topetazo: r(I.tope), calzo: r(U.calzo + .5),
      huecos: E.map(r), falta: r(U.falta), blup: r(U.blup), polvo: r(U.polvo), crac: r(U.crac), eter: [r(U.eter), r(U.eter + 2.2)], mueve: [r(U.mueve + .3), r(U.mueve + 1.2)], viaje: [r(U.viaje), r(U.plop)],
      plop: r(U.plop), escribe: [r(U.escribe + .2), r(U.pareja - .3)], pareja: r(U.pareja), eco: r(U.eco) },
    SKNUE: { sube: S.concat([N.pequeno + 1.2]).map(r), levantan: lev, manga: r(N.pequeno + 2.0), vuelven: r(N.pequeno + 2.6), mesa: [r(N.mesa + .5), r(N.mesa + 1.1)], verguenza: r(N.verguenza),
      tarro: [r(N.tarro), r(N.tarro + 1.1), r(N.tarro + 1.6), r(N.tarro + 2.7)], pliega: r(N.pliega), seva: [r(N.seva), r(N.seva + 1.8)], aplana: [r(N.seva + 1.8), r(N.pedidos - .1)], pedidos: r(N.pedidos),
      palpa: [r(N.palpa + .3), r(N.palpa + .9), r(N.palpa + 1.4)] },
    SKDEC: { descuelga: r(C.descuelga), escribe: [r(C.escribe), r(C.piensa - .3)], nohayprisa: [r(C.nohayprisa), r(C.cuelga - .3)], cuelga: r(C.cuelga), sienta: r(C.sienta), hombro: r(C.hombro),
      pierna: r(C.pierna), rasca: [r(C.pierna + 1), r(C.anota)], anota: [r(C.anota), r(C.pagina - .1)], cierra: r(C.cierra) },
    SKSAL: { cuadra: r(Z.cuadra + 1.3), baja: [r(vueSalBajaSK()), r(vueSalBajaSK() + 1.5)], brilla: [r(Z.brilla), r(Z.abre)], abre: r(Z.abre), atras: r(Z.atras), cae: [r(Z.cae), r(Z.porcelana)], ojo: r(Z.porcelana + (typeof DOM_PORC_SK !== 'undefined' ? DOM_PORC_SK.CLIC : 1.7)) },
    SKFIN: { losa: r(F.piedra), clac: r(F.clac) } }; }

LOAD_SK.push(['Volviendo a la balda…', () => { VUE_VUE_K_SK = VUE_NUE_K_SK = VUE_DEC_K_SK = VUE_SAL_K_SK = null; try { vueLosaPintaSK(); } catch (e) { }
  const P0 = POS; for (const t of [SKVUE.diez + 1, SKNUE.tarro + 1.5, SKDEC.pagina + 1, SKSAL.abre + .5, SKFIN.piedra + .2]) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
