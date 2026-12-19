/* =====================================================================
   SKI · capítulo 6 «Paga doble» · director D8 · 59_rellano.js (prefijo rel / REL_, sufijo SK)
   · sceneRellanoSK(t)  SKREL 496,8–602,5  el rellano: salen con la Llave a rastras, los dos ejércitos, «¡Mi Llave!», la paga doble, cargan, SE PARAN
                         (la taza parada en el aire), el cero de la bolsa, tres vueltas de llave y tres palabras, la tira de papel, la placa, el ariete,
                         una, dos, tres vueltas a la cuerda general, el mecanismo, el clic y el vals de la casa
   · scenePagaSK(t)     SKCOB 602,5–649,2  la paga: «¿A quién?», la seña, los sacos, la montaña, el brillo, la Durmiente cierra el ojo, caen
   · sceneSaltoSK(t)    SKSAL 649,2–667,5  el siguiente salto: el almacén de pasada (Antebrazo dcho.), la pelusa los ve pasar, la Fragua, los
                         martinetes y Brann de espaldas (el último plano casa con `cornisa.silueta` del capítulo 7)
   · sceneFinSK(t)      SKFIN 667,5–685,3  la losa: ÉTER: 13 % · Se anota. · el martillazo lejano · los créditos (6 · Paga doble)
   · relTiemposSK()     los instantes finos para la música y el sonido ({ SKREL, SKCOB, SKSAL, SKFIN })
   · REL_SK, REL_SAL_SK los sitios (REL_SAL_SK: dónde quedan todos al final, en coordenadas de la Fragua y del capítulo 7)
   Decorados de E4 (../src/29_tabique.js): tabRellanoSK, tabPasadaSK, tabForjaSK, tabBrillaSK, tabLluviaSK, tabCaidaSK; de E3 (28_casa.js) la Durmiente
   (casPraderaSK, plano 'ojo'). Los juguetes de K3 (17_juguetes.js) y la Llave grande; SKI, Brusca y Pliego de K4.
   LA NOCHE, UNA VEZ: en el rellano el velo de E4 no tiñe a nadie: a los juguetes, o.noche = 1 − dia; a SKI, Brusca y Pliego, o.luz más baja.
   LA ESCALA (Llave 160 cm, SKI 122): la Llave va a su tamaño en todas partes (k 1) y la placa se queda como la pintó E4, con la cerradura del tamaño de
   una puerta (el ojo a 300 cm). SKI no llega al ojo: mete la Llave por EL PIE DE LA RANURA (a 150 cm) y la gira desde abajo, colgado de la anilla.
   Es el chiste: una llave enorme y una cerradura más enorme todavía. La anilla, de frente ('frente') en R.sitio.eje; la caña, un trazo de latón
   de la anilla a la ranura (se ve de punta, corta). A los jefes se les da cuerda con la Llave de lado ('pared'), la punta en su llave de la espalda.
   ===================================================================== */
const relTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const relEnSK = (t, a, b) => t >= a && t < b;
function relPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = [x, z, ps, yc, sy, cz, cy, tx] (cEnc) o una función (t, P) que lo da; empuje lento hasta el corte; o.tiembla (px de 720) */
function relCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? tabCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function relLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function relHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function relVeloSK(a, col = '6,8,20') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una ruta en el tiempo: R = [[t, x, z], …] → [x, z, se mueve, hacia (−1 | 0 | 1)] (tramos rectos; quieto en los extremos) */
function relRutaSK(t, R) { if (t <= R[0][0]) return [R[0][1], R[0][2], false, 0]; for (let i = 1; i < R.length; i++) if (t < R[i][0]) { const a = R[i - 1], b = R[i], u = (t - a[0]) / Math.max(1e-3, b[0] - a[0]), dx = b[1] - a[1], dz = b[2] - a[2];
    return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), Math.hypot(dx, dz) > 1, Math.abs(dx) > 1 ? Math.sign(dx) : 0]; } const L = R[R.length - 1]; return [L[1], L[2], false, 0]; }
/* una onomatopeya en el mundo (letras de píxel, encima de todo) */
function relOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(clamp(p[1], 9 * px, H - 4 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#1c1010'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff4d8');
  ctx.restore(); T0(); }
/* un foco: oscurece todo menos un óvalo alrededor de un punto del mundo */
function relFocoSK(p3, k, r = .55) { if (!p3 || k < .01) return; const p = toPx(PJ(p3[0], -p3[1], p3[2])), R = H * r; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(1.35, 1);
  const g = ctx.createRadialGradient(0, 0, R * .35, 0, 0, R); g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(1, `rgba(4,6,14,${k})`); ctx.fillStyle = g; ctx.fillRect(-W, -H * 2, W * 2, H * 4); ctx.restore(); T0(); }

/* =====================================================================
   EL REPARTO, con la luz del decorado (D.opcSK). q: { x, z, dir, anim, … }. luz: 1 de día; de noche, más baja (el velo de E4 no los tiñe).
   ===================================================================== */
function relSkiSK(put_, t, D, q, dia = 1) { if (!q || typeof skiSK !== 'function') return null; const ex = relLineaSK('ski', t, .3), o = { ...skiEstadoSK(t), ...(D && D.opcSK ? D.opcSK(q.x, q.z) : {}), ...q }; delete o.x; delete o.z;
  if (o.expr === undefined && ex && ex.face && ex.face.expr) o.expr = ex.face.expr; if (!o.expr) delete o.expr; if (dia < 1 && q.luz === undefined) o.luz = .7 + .3 * dia; return skiSK(put_, t, q.x, q.z, o) || null; }
function relMonSK(put_, t, D, id, q, dia = 1) { if (!q) return null; const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  const o = { ...(D && D.opcSK ? D.opcSK(q.x, q.z) : {}), ...q }; delete o.x; delete o.z; if (dia < 1 && q.luz === undefined) o.luz = .7 + .3 * dia; return f(put_, t, id, q.x, q.z, o) || { cabeza: [q.x, 60, q.z] }; }
/* LA LLAVE GRANDE (K3) en las manos de SKI: la anilla en R.llave.anilla, la caña hacia R.llave.dir (de lado, sin aplastar) */
function relLlaveManoSK(put_, t, R, o = {}) { if (!R || !R.llave || typeof jugLlaveGrandeSK !== 'function') return; const L = R.llave, a = L.anilla, dx = L.dir[0], dy = L.dir[1], dl = dx < 0 ? -1 : 1;
  jugLlaveGrandeSK(put_, t, a[0], a[2], { modo: 'mano', y: a[1], dir: dl, rot: Math.atan2(-dy, Math.abs(dx) + 1e-6), ancla: [-20, 0], zs: L.zs, noche: o.noche, sombra: false }); }
/* la Llave tirada en el suelo al lado de quien la ha soltado */
function relLlaveSueloSK(put_, t, x, z, dir, noche) { if (typeof jugLlaveGrandeSK === 'function') jugLlaveGrandeSK(put_, t, x, z, { modo: 'suelo', dir, noche }); }
/* dar cuerda a un juguete por la espalda: la punta en su llave (p = [x, alto, z] del mundo), la anilla 130 cm detrás (modo 'pared'); SKI en 'gira' con el eje en la anilla */
function relLlaveEspaldaSK(put_, t, p, dir, giro, noche, zs) { if (typeof jugLlaveGrandeSK === 'function') jugLlaveGrandeSK(put_, t, p[0], p[2], { modo: 'pared', dir, y: p[1], giro, noche, zs }); }
/* LA LLAVE EN LA CERRADURA: la anilla de frente (en el eje de SKI) y la caña hasta el pie de la ranura de la placa */
const REL_LLAVE_SK = { eje: [-700, 100, 1640], ranura: [-700, 150, 1749] };
function relLlaveCerraduraSK(put_, t, giro, noche, zs) { const E = REL_LLAVE_SK.eje, Rn = REL_LLAVE_SK.ranura;
  put_(E[2] + 2, () => { if (E[2] - CAM.z < 20) return; const a = PJ(E[0], -E[1], E[2]), b = PJ(Rn[0], -Rn[1], Rn[2]), s = PS(E[2]); ctx.lineCap = 'round';
    ctx.strokeStyle = noche > .5 ? 'rgb(96,74,40)' : 'rgb(146,102,32)'; ctx.lineWidth = Math.max(1 / U, 11 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = noche > .5 ? 'rgb(170,140,80)' : 'rgb(240,206,110)'; ctx.lineWidth = Math.max(.6 / U, 3 * s); ctx.beginPath(); ctx.moveTo(a[0] - 3 * s, a[1]); ctx.lineTo(b[0] - 3 * s, b[1]); ctx.stroke(); });
  if (typeof jugLlaveGrandeSK === 'function') jugLlaveGrandeSK(put_, t, E[0], E[2], { modo: 'frente', y: E[1], giro, noche, zs: zs ?? E[2] - .6 }); }

/* =====================================================================
   LOS SITIOS (cm del rellano de E4: el disco en (0, 900), radio 690; la pared en z 1750; el agujero en x −1240; la placa en x −700)
   ===================================================================== */
const REL_SK = { agujero: [-1240, 1745], ski: [-1020, 860], pliego: [-1110, 760], brusca: [-1150, 990],
  coronelLlave: [-33.8, 80.6], marquesaLlave: [-27.6, 80.6],                 /* la llave de la espalda de cada jefe (dx con dir 1, alto) */
  vueltaC: [-245, 900], vueltaM: [239, 900],                                 /* SKI dándoles cuerda (eje 26 cm por delante, a 78 de alto) */
  pared: { ski: [-880, 1430], pliego: [-520, 1612], brusca: [-860, 1640] }, carrera: [-1000, 1330], gira: [-772, 1622],
  monton: { ski: [-1010, 430], pliego: [-760, 440], brusca: [-1170, 540], montana: [-885, 520] }, OMEGA: .35 };
/* lo que gira (todo función de t): el disco, las tapas, la lámpara */
function relGiroSK(t) { const a = t - SKREL.gira, w = REL_SK.OMEGA; return a <= 0 ? 0 : a < 2 ? w * a * a / 4 : w * (a - 1); }
function relMecSK(t) { return sm(relTSK(t, SKREL.musica, SKREL.musica + 1.4)); }
function relDiaSK(t) { const a = t - SKREL.clic; return a < 0 ? 0 : a < .04 ? .85 : a < .1 ? .2 : .8 + .2 * sm((a - .1) / .5); }
/* la vuelta de llave de SKI: i (0…7) de 'gira'. En las tres vueltas a los jefes, una vuelta entera en 1 s; en la cuerda general, cuerdaGeneralSK × 24 */
function relVueltaISK(t, t0) { const u = relTSK(t, t0 + .1, t0 + 1.1); return u <= 0 || u >= 1 ? 0 : Math.floor(u * 8) % 8; }

/* =====================================================================
   LOS DOS EJÉRCITOS Y LOS JEFES. Antes del vals: en sus filas (D.filas), a la carga a un centímetro por minuto (la cuerda de cuerdaSK los frena y los
   para en SKREL.paran: el reloj es el de K3). En SKREL.giran se vuelven hacia SKI; en .cargan avanzan un palmo. Desde SKREL.gira, cada uno resbala
   en 1,5 s de su sitio a su pareja (la pareja i = soldado i+1 con muñeca i+1; la 19, los jefes) y bailan ('baila', cada vez más sueltos).
   ===================================================================== */
const relSueltoSK = t => clamp((t - SKREL.bailan) / 40);
function relDesfaseSK(i) { return hsh(i, 61) * .5; }
function relEjercitosSK(put_, t, D, dia, o = {}) { const L = SKREL, noche = 1 - dia, F = D.filas, Pj = D.parejas, sl = relSueltoSK(t), musica = t >= L.musica;
  const lleg = i => sm(relTSK(t, L.gira + .1 + relDesfaseSK(i), L.gira + 1.6 + relDesfaseSK(i)));
  const avance = 22 * relTSK(t, L.cargan, L.paran), gir = t >= L.giran + .15;
  /* lo que no se pinta: lo que queda pegado a la cámara (saldría enorme y borroso) y, en los planos cortos (REL_X_SK.cull = [z, medio ancho]), las filas de delante */
  const cu = REL_X_SK.cull, fuera = (x, z) => z - CAM.z < 330 || (cu && z < cu[0] && Math.abs(x - CAM.x) < cu[1]);
  for (let i = 1; i < 20; i++) { if (o.solo && !o.solo(i)) continue; const s = F.soldados[i], m = F.munecas[i], P = Pj[i - 1];
    /* el soldado */ { let x = s[0], z = s[1], dir = s[2], anim = 'carga';
      if (gir) { dir = -1; x -= avance; } if (musica) anim = 'oooh';
      const u = lleg(i); if (u > 0) { x = lerp(x, P.s[0], u); z = lerp(z, P.s[1], u); dir = u < 1 ? (P.s[0] < x ? -1 : 1) : P.s[2]; anim = u < 1 ? 'anda' : 'baila'; }
      if (!fuera(x, z)) jugSoldadoSK(put_, t, x, z, { ...D.opcSK(x, z), anim, dir, sem: i * 5, noche, desfase: relDesfaseSK(i) * 3, suelto: sl, fusil: i % 3 !== 0, pos: false }); }
    /* la muñeca */ { let x = m[0], z = m[1], dir = m[2], anim = 'carga';
      if (gir) x -= avance * .6; if (musica) anim = 'enPie';
      const u = lleg(i + 30); if (u > 0) { x = lerp(x, P.m[0], u); z = lerp(z, P.m[1], u); dir = u < 1 ? (P.m[0] < x ? -1 : 1) : P.m[2]; anim = u < 1 ? 'anda' : 'baila'; }
      if (!fuera(x, z)) jugMunecaSK(put_, t, x, z, { ...D.opcSK(x, z), anim, dir, sem: i % 12, noche, desfase: relDesfaseSK(i + 7) * 3, suelta: sl, mira: gir && !musica ? -1 : 0, pos: false }); } } }
/* los jefes: el Coronel (dir 1, a la izquierda) y la Marquesa, nariz con nariz en el centro del disco. Devuelve { cor, mar } (sus R). */
function relJefesSK(put_, t, D, dia) { const L = SKREL, C = SKCOB, noche = 1 - dia, J = D.jefes, P = D.parejas[19], sl = relSueltoSK(t), u = sm(relTSK(t, L.gira + .2, L.gira + 1.4));
  let c = { x: J.coronel[0], z: J.coronel[1], dir: 1, anim: 'carga' }, m = { x: J.marquesa[0], z: J.marquesa[1], dir: -1, anim: 'carga' };
  if (t >= L.ven) { c.dir = -1; c.anim = 'reposo'; m.anim = 'enPie'; m.mira = -1; }
  if (relEnSK(t, L.millave, L.entreguela)) { c.anim = 'senala'; c.t0 = L.millave; c.ang = .1; }
  if (t >= L.millave2 && t < L.entreguela) { m.anim = 'senala'; m.t0 = L.millave2; m.ang = .1; }
  if (relEnSK(t, L.entreguela, L.semiran)) { c.anim = 'habla'; }
  if (relEnSK(t, L.semiran, L.lomiran)) { c.dir = 1; m.mira = 0; }
  if (relEnSK(t, L.traicion, L.giran)) { c.anim = 'senala'; c.t0 = L.traicion; c.ang = -.2; }
  if (t >= L.giran) { c.dir = 1; c.anim = 'carga'; m.mira = 0; m.anim = 'carga'; }
  /* las tres vueltas: cuerda para tres palabras, y se paran a media palabra (su P) */
  const cuerda = (q, t0, tp) => { if (t < t0 + .35) return false; if (t < tp) { q.cuerda = .5; q.t0c = t0 + .35; return true; } q.cuerda = 0; q.anim = 'sinCuerda'; q.u = relTSK(t, tp, tp + .7); return true; };
  if (t >= L.paran && t < L.gira3) { c.cuerda = 0; m.cuerda = 0; c.t0c = m.t0c = L.paran;
    if (t >= L.vuelta1 && t < L.vuelta3) { if (cuerda(c, L.vuelta1, L.rindaseP) && t < L.rindaseP) c.anim = 'habla'; }
    if (t >= L.vuelta3) { if (cuerda(c, L.vuelta3, L.rompasP) && t < L.rompasP) c.anim = 'habla'; else if (t < L.vuelta3 + .35) { c.anim = 'sinCuerda'; c.u = 1; } }
    if (t >= L.vuelta2) { if (cuerda(m, L.vuelta2, L.rompP) && t < L.rompP) m.anim = 'enPie'; } }
  if (t >= L.musica && t < L.gira) { c.anim = 'reposo'; m.anim = 'enPie'; c.dir = 1; m.dir = -1; }
  if (u > 0) { c = { x: lerp(c.x, P.s[0], u), z: lerp(c.z, P.s[1], u), dir: P.s[2], anim: 'baila' }; m = { x: lerp(m.x, P.m[0], u), z: lerp(m.z, P.m[1], u), dir: P.m[2], anim: 'baila' };
    /* la paga: las señas sin dejar de bailar */
    for (const s of [C.sena, C.sena2]) if (relEnSK(t, s, s + .8)) { c.anim = 'senala'; c.t0 = s; c.ang = -.3; m.anim = 'senala'; m.t0 = s + .1; m.ang = -.3; } }
  const oc = { ...D.opcSK(c.x, c.z), ...c, noche, suelto: sl }; delete oc.x; delete oc.z; const om = { ...D.opcSK(m.x, m.z), ...m, noche, suelta: sl }; delete om.x; delete om.z;
  const cor = jugCoronelSK(put_, t, c.x, c.z, oc), mar = jugMarquesaSK(put_, t, m.x, m.z, om); return { cor, mar, c, m }; }
/* la taza que lanza una muñeca al cargar: vuela con el reloj de los juguetes (se queda parada en el aire en SKREL.paran y sigue con la música) */
const REL_TAZA_SK = { de: [260, 110, 820], a: [-430, 0, 720], alto: 210, vuela: .45 };
function relTazaUSK(t) { const L = SKREL, t0 = L.giran + 1.0; if (t < t0) return -1; if (typeof jugTicSK !== 'function') return clamp((t - t0) / 6);
  const a = jugTicSK(t0), F = (jugTicSK(L.paran) - a) / REL_TAZA_SK.vuela; return F > 1e-4 ? clamp((jugTicSK(t) - a) / F) : 0; }
function relTazaSK(put_, t, noche) { const w = relTazaUSK(t); if (w < 0 || typeof jugUtilSK !== 'function') return null; const Q = REL_TAZA_SK, x = lerp(Q.de[0], Q.a[0], w), z = lerp(Q.de[2], Q.a[2], w), y = lerp(Q.de[1], Q.a[1], w) + Q.alto * 4 * w * (1 - w);
  if (w >= 1) { jugUtilSK(put_, 'taza', x, z, { y: 0, noche, rot: 1.4, ancla: [0, 4] }); return [x, 0, z]; }
  jugUtilSK(put_, 'taza', x, z, { y, noche, rot: w * 9, ancla: [0, 4], sombra: false }); return [x, y, z]; }

/* =====================================================================
   ESCENA 7 · EL RELLANO (SKREL)
   ===================================================================== */
function relRutasRelSK() { const L = SKREL, Q = REL_SK, P = Q.pared;
  return REL_X_SK.rutas || (REL_X_SK.rutas = {
    ski: [[L.A + .2, ...Q.agujero], [L.ejercitos, -1130, 1480], [L.ven - .6, ...Q.ski], [L.mira, ...Q.ski], [L.bolsa - .1, ...Q.vueltaC], [L.tresE + .1, ...Q.vueltaC], [L.general + 2.3, ...P.ski],
      [L.comunitaria + .5, ...P.ski], [L.ariete - .15, ...Q.carrera], [L.ariete + 1.4, -760, 1600]],
    skiMonton: [[L.clic + .8, ...Q.gira], [L.END - 2.9, ...Q.monton.ski]],
    pliego: [[L.A + .6, ...Q.agujero], [L.ejercitos + .6, -1200, 1520], [L.ven + .2, ...Q.pliego], [L.vuelta1, ...Q.pliego], [L.papel + .8, ...P.pliego], [L.gira + .4, ...P.pliego], [L.END - 2.6, ...Q.monton.pliego]],
    brusca: [[L.A + 1.0, ...Q.agujero], [L.ejercitos + 1.0, -1250, 1550], [L.ven + .6, ...Q.brusca], [L.vuelta1, ...Q.brusca], [L.papel - 1.2, ...P.brusca], [L.gira + .9, ...P.brusca], [L.END - 2.2, ...Q.monton.brusca]] }); }
const REL_X_SK = {};
/* EL COSTE DEL DISCO QUE GIRA (integración): las seis columnas de luz dorada que suben del mecanismo (tabGloSK de E4, aditivas, de 360 cm) llenan
   la pantalla en los planos cortos y cuestan ~10 ms por cuadro sin leerse: lavan de oro a los que bailan. Mientras se pinta el rellano se apagan las
   que quedan cerca de la cámara (fundido de 500 a 1200 cm); en los generales siguen ahí. (El arreglo de fondo sería en 29_tabique.js.) */
const relGloOrigSK = typeof tabGloSK === 'function' ? tabGloSK : null;
function relGloLejosSK(x, y, z, r, col, a, ky) { const k = a * clamp((z - CAM.z - 500) / 700); if (k >= .035) relGloOrigSK(x, y, z, r, col, k, ky); }
function relConGloSK(f) { if (!relGloOrigSK) return f(); tabGloSK = relGloLejosSK; try { return f(); } finally { tabGloSK = relGloOrigSK; } }
function relEstSkiRelSK(t) { const L = SKREL, Q = REL_SK, Rt = relRutasRelSK(); let [x, z, mov, hacia] = relRutaSK(t, Rt.ski); const s = { x, z, dir: 1, anim: 'reposo' }; let llave = 'suelo';
  if (t < L.ven - .6) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.mira) { s.dir = 1; if (relEnSK(t, L.lomiran, L.lomiran + 1.2)) s.expr = 'alarma'; }
  else if (t < L.bolsa - .1) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.vuelta1) { s.anim = 'cuentaBotones'; s.t0 = L.bolsa; s.una = true; if (t >= L.cumplo) { s.anim = 'reposo'; delete s.t0; delete s.una; } }
  else if (t < L.tres) { llave = 'espalda'; s.anim = 'gira';
    if (t >= L.vuelta2 && t < L.vuelta3) { s.x = Q.vueltaM[0]; s.z = Q.vueltaM[1]; s.dir = -1; s.i = relVueltaISK(t, L.vuelta2); }
    else s.i = relVueltaISK(t, t >= L.vuelta3 ? L.vuelta3 : L.vuelta1); }
  else if (t < L.tresE + .1) { s.anim = 'reposo'; }
  else if (t < L.general + 2.3) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.comunitaria + .5) { s.anim = 'reposo'; }
  else if (t < L.ariete - .15) { s.anim = 'ariete'; s.i = 0; llave = 'mano'; }
  else if (t < L.ariete + 1.4) { s.anim = 'ariete'; llave = 'mano'; }
  else if (t < L.clic + .8) { s.x = Q.gira[0]; s.z = Q.gira[1]; s.anim = 'gira'; llave = 'cerradura';
    const cg = typeof cuerdaGeneralSK === 'function' ? cuerdaGeneralSK(t) : relTSK(t, L.gira1, L.musica); s.i = Math.floor(cg * 24 + 1e-6) % 8; if (t >= L.musica) s.i = 0; }
  else { [x, z, mov, hacia] = relRutaSK(t, Rt.skiMonton); s.x = x; s.z = z; s.anim = mov ? 'andar' : 'reposo'; s.dir = mov ? -1 : 1; llave = 'cerradura'; }
  if (mov && hacia) s.dir = hacia; if (s.anim === 'ariete' && t < L.ariete) s.dir = 1;
  if (t >= L.ariete + 1.4) llave = 'cerradura';
  return { s, llave }; }
function relEstPliRelSK(t) { const L = SKREL, [x, z, mov, hacia] = relRutaSK(t, relRutasRelSK().pliego), p = { x, z, dir: hacia || 1, anim: mov ? 'saltitos' : relHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  if (!mov) p.dir = t < L.vuelta1 ? 1 : t < L.gira + .4 ? -1 : 1;
  if (relEnSK(t, L.clausulas, L.clausulasE)) { p.anim = 'leeLengua'; p.t0 = L.clausulas; }
  if (relEnSK(t, L.giran, L.irnos) && !mov) p.anim = 'asustado';
  return p; }
function relEstBruRelSK(t) { const L = SKREL, [x, z, mov, hacia] = relRutaSK(t, relRutasRelSK().brusca), b = { x, z, dir: hacia || 1, anim: mov ? 'andar' : 'masticar' };
  if (!mov) b.dir = 1;
  if (relEnSK(t, L.papel, L.papel + 2.2)) { b.anim = 'arrancaPapel'; b.i = Math.min(9, Math.floor(relTSK(t, L.papel, L.papel + 2.0) * 10)); }
  else if (relEnSK(t, L.giran, L.irnos) && !mov) b.anim = 'mirar';
  return b; }
/* la tira: 0 → 1 se despega hacia arriba mientras Brusca tira; 1 → 2 cae hecha un gurruño */
function relPapelSK(t) { const L = SKREL; return t < L.papel + .5 ? 0 : t < L.papel + 2.0 ? relTSK(t, L.papel + .5, L.papel + 2.0) : 1 + relTSK(t, L.papel + 2.6, L.papel + 3.3); }
function relBocaSK(b) { return [b.x + 63.7 * (b.dir || 1), 76, b.z - 1]; }
let REL_REL_K_SK = null;
function relRelPlanosSK() { const L = SKREL; return REL_REL_K_SK || (REL_REL_K_SK = [[L.A, 'agujero', 1.02], [L.ejercitos, 'ejercitos', 1.03], [L.carga, 'tropa', 1.03], [L.carga + 2.2, 'corte', 1.03],
  [L.ven, 'jefes', 1.04], [L.millave, 'cor', 1.03], [L.millave2, 'mar', 1.03], [L.entreguela, 'jefes', 1.03], [L.lomiran, 'skiM', 1.04], [L.paraellos, 'mar', 1.03], [L.pagadoble, 'skiM', 1.03],
  [L.clausulas, 'pliC', 1.04], [L.traicion, 'cor', 1.05], [L.doble, 'mar', 1.04], [L.giran, 'giran', 1.03], [L.cargan, 'cargan', 1.04], [L.paran, 'giran', 1.0], [L.silencio, 'taza', 1.03],
  [L.silencio + 1.8, 'narices', 1.04], [L.irnos, 'skiM', 1.03], [L.cobrado, 'pliC', 1.03], [L.ya, 'skiC', 1.04], [L.mira, 'mira', 1], [L.bolsa, 'bolsa', 1.05], [L.cumplo, 'skiV', 1.03],
  [L.vuelta1, 'vueltaC', 1.03], [L.rindase, 'cor', 1.03], [L.vuelta2, 'vueltaM', 1.03], [L.romp, 'mar', 1.03], [L.vuelta3, 'vueltaC', 1.03], [L.rompas, 'cor', 1.04], [L.tres, 'skiV', 1.03],
  [L.papel, 'papel', 1.02], [L.placa, 'placa', 1.04], [L.general, 'pliPlaca', 1.03], [L.pausa, 'pared', 1.02], [L.comunitaria, 'pliC2', 1.04], [L.ariete, 'ariete', 1.0], [L.ariete + 1.4, 'cerradura', 1.02],
  [L.gira1, 'giraC', 1.03], [L.gira2, 'cerradura', 1.02], [L.gira3, 'giraC', 1.04], [L.musica, 'mecanismo', 1.03], [L.clic, 'general', 1.0], [L.gira, 'gira', 1.04], [L.bailan, 'jefesB', 1.03],
  [L.nada, 'jefesC', 1.03], [L.paso, 'jefesB', 1.03], [L.vals, 'vals', 1.06]]); }
const REL_REL_CAM_SK = {
  agujero: [-1180, 1640, 2.0, -80, 60, 900, -110], ejercitos: [-250, 900, .85, -140, 60, -500, -420], tropa: [-470, 900, 1.7, -75, 70, 150, -110], corte: [470, 900, 1.7, -65, 70, 150, -110],
  jefes: [-10, 900, 2.4, -90, 60, 250, -260], cor: [-50, 900, 3.4, -110, 50, 420, -230], mar: [50, 900, 3.4, -105, 50, 420, -225],
  skiM: [-1050, 820, 2.3, -60, 70, 150, -90], skiC: [-1000, 860, 3.8, -95, 30, 350, -110], pliC: [-1105, 760, 6.0, -28, -20, 400, -45], pliC2: [-520, 1612, 6.0, -28, -20, 1250, -45],
  giran: [-420, 880, .92, -110, 80, -500, -300], cargan: [-620, 860, 1.35, -70, 90, -150, -60], taza: [-80, 860, 2.0, -170, 40, 200, -280], narices: [0, 900, 4.6, -125, 40, 560, -210],
  mira: (t, P) => [lerp(-820, -320, sm(P.u)), 900, 1.9, -75, 60, 250, -200], bolsa: [-240, 900, 4.6, -75, 20, 520, -180], skiV: [-250, 900, 3.6, -95, 30, 450, -190],
  vueltaC: [-150, 900, 2.4, -80, 60, 300, -240], vueltaM: [150, 900, 2.4, -80, 60, 300, -240],
  papel: [-760, 1700, .95, -300, 0, 400, -180], placa: [-700, 1750, 1.55, -390, 0, 900, -360], pliPlaca: [-620, 1650, .7, -483, 0, 900, -150], pared: [-720, 1690, 1.25, -190, 60, 700, -140],
  ariete: [-860, 1480, 1.3, -80, 90, 650, -110], cerradura: [-720, 1700, 1.45, -190, 50, 1000, -140], giraC: [-735, 1622, 3.0, -95, 40, 1150, -110],
  mecanismo: [0, 470, 1.9, 60, 120, -150, -460], general: [0, 900, .58, -260, 80, -1300, -820], gira: [0, 900, .68, 40, 30, -500, -1500],
  jefesB: [0, 900, 2.2, -85, 60, 250, -260], jefesC: [0, 900, 3.2, -110, 50, 420, -240], vals: [0, 900, .72, 40, 30, -500, -1500] };
/* hacia dónde va el bocadillo de cada plano: arriba (.3) o abajo (.7) para no tapar lo que se nombra */
const REL_REL_POS_SK = { pliPlaca: .7 };
/* los planos cortos en el disco: no se pintan las filas de delante (z < 870) en el medio ancho del plano */
const REL_CULL_SK = { jefes: [870, 420], cor: [870, 300], mar: [870, 300], narices: [870, 300], taza: [870, 420], mira: [870, 520], bolsa: [870, 320], skiV: [870, 360], vueltaC: [870, 420], vueltaM: [870, 420], jefesB: [860, 520], jefesC: [860, 420] };
function sceneRellanoSK(t) { const L = SKREL, P = relPlanoSK(t, relRelPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  const dia = relDiaSK(t), noche = 1 - dia, giro = relGiroSK(t), mec = relMecSK(t), papel = relPapelSK(t), Es = relEstSkiRelSK(t), pl = relEstPliRelSK(t), br = relEstBruRelSK(t);
  const golpe = (a, k, d = 6) => t >= a && t < a + 1 ? k * Math.exp(-(t - a) * d) : 0, imp = L.ariete + 1.4;
  const cam = relCamSK(t, P, REL_REL_CAM_SK, { tiembla: golpe(imp, 7) + golpe(L.gira1 + 1.1, 1.5) + golpe(L.gira2 + 1.1, 2) + golpe(L.gira3 + 1.1, 3) + golpe(L.musica, 2.5, 3) });
  camSet(cam); REL_X_SK.cull = REL_CULL_SK[n] || null; const lz = typeof jugPlacaLienzoSK === 'function' ? jugPlacaLienzoSK(noche) : undefined; const out = {};
  relConGloSK(() => tabRellanoSK(put, t, { giro, mec, dia, papel, boca: relBocaSK(br), placaLz: lz, motas: n === 'cenital' || n === 'gira' || n === 'general' ? 1 : .5,
    items: (put_, tt, D) => {
      relEjercitosSK(put_, tt, D, dia); out.J = relJefesSK(put_, tt, D, dia);
      out.taza = relTazaSK(put_, tt, noche);
      const R = relSkiSK(put_, tt, D, Es.s, dia); out.ski = R; const s = Es.s;
      if (Es.llave === 'mano') relLlaveManoSK(put_, tt, R, { noche });
      else if (Es.llave === 'suelo') relLlaveSueloSK(put_, tt, s.x + 70, s.z + 6, 1, noche);
      else if (Es.llave === 'espalda' && out.J) { const marq = s.dir < 0, J = marq ? out.J.m : out.J.c, A = marq ? REL_SK.marquesaLlave : REL_SK.coronelLlave, jd = marq ? -1 : 1;
        relLlaveEspaldaSK(put_, tt, [J.x + jd * A[0], A[1], J.z - .5], s.dir, R && R.llave ? R.llave.giro : 0, noche, R && R.llave ? R.llave.zs : undefined); }
      if (Es.llave === 'cerradura') { const enMano = s.anim === 'gira', g = enMano && R && R.llave ? R.llave.giro : 6 * PI + Math.max(0, tt - L.musica) * .6; relLlaveCerraduraSK(put_, tt, g, noche); }
      out.pli = relMonSK(put_, tt, D, 'pliego', pl, dia); out.bru = relMonSK(put_, tt, D, 'brusca', br, dia); } }));
  /* las onomatopeyas */
  relOnoSK('¡CLONC!', t, imp, -700, 180, 1745, { k: 1.1, max: 1.2 });
  for (const [g, s] of [[L.gira1, 'CRIC'], [L.gira2, 'CRIC'], [L.gira3, '¡CRAC!']]) relOnoSK(s, t, g + 1.1, -640, 230, 1745, { k: .7, rot: .08, dur: .6 });
  if (n === 'narices' || n === 'taza') relVeloSK(.18, '4,6,16');
  if (n === 'bolsa' && out.ski) relFocoSK(out.ski.cara, .35, .6);
  const pos = REL_REL_POS_SK[n] ?? .3; POS.ski = POS.pliego = POS.coronel = POS.marquesa = POS.tropa = POS.grimr = H * pos;
  fadeTo('#000', 1 - relTSK(t, L.A, L.A + .4)); }

/* =====================================================================
   ESCENA 8 · LA PAGA (SKCOB) · el disco sigue girando; SKI y Pliego al pie de la montaña
   ===================================================================== */
/* cuándo llega cada saco a la montaña (los de sacosSK: saco1…saco4, luego cada 0,3 s hasta bonito y cada 0,6 s hasta caen) */
function relSacosTSK() { if (REL_X_SK.sacos) return REL_X_SK.sacos; const C = SKCOB, T = [C.saco1, C.saco2, C.saco3, C.saco4];
  for (let k = 1; ; k++) { const v = C.montana + k * .3 - .3; if (v >= C.bonito - 1e-6) break; T.push(v); } for (let k = 1; ; k++) { const v = C.bonito + k * .6; if (v >= C.caen - 1e-6) break; T.push(v); }
  return (REL_X_SK.sacos = T); }
function relEstCobSK(t) { const C = SKCOB, Q = REL_SK.monton, st = {};
  const s = { x: Q.ski[0], z: Q.ski[1], dir: 1, anim: 'reposo' };
  if (relEnSK(t, C.casa, C.casa + 1.0)) { s.anim = 'senala'; s.t0 = C.casa; s.una = true; }
  if (relEnSK(t, C.montana + .8, C.brilla + .6)) { s.anim = 'llora'; }
  if (t >= C.brilla + .6) { s.anim = 'susto'; s.t0 = C.brilla + .6; s.una = true; s.expr = 'alarma'; }
  if (relEnSK(t, C.mordido, C.mordidoE + .4)) { s.anim = 'miraMano'; s.t0 = C.mordido; s.una = true; }
  st.ski = s;
  const p = { x: Q.pliego[0], z: Q.pliego[1], dir: -1, anim: relHablaSK('pliego', t) ? 'hablar' : 'reposo' };
  if (relEnSK(t, C.montana + .5, C.brilla + .6) && !relHablaSK('pliego', t)) p.anim = 'llora';
  if (relEnSK(t, C.bonito, C.bonitoE)) p.anim = 'llora';
  if (t >= C.brilla + .6) p.anim = 'asustado';
  st.pliego = p;
  st.brusca = { x: Q.brusca[0], z: Q.brusca[1], dir: 1, anim: t > C.brilla + .4 ? 'mirar' : 'masticar' };
  return st; }
/* los que traen los sacos: el ordenanza (saco1, saco3) y una muñeca (saco2, saco4), andando desde la derecha; después, sacos que vuelan a la montaña */
function relTraenSK(put_, t, D) { const C = SKCOB, M = REL_SK.monton.montana, ida = 2.2;
  [[C.saco1, 'o'], [C.saco2, 'm'], [C.saco3, 'o'], [C.saco4, 'm']].forEach(([ta, q], k) => { const a = t - (ta - ida); if (a < 0 || a > ida + 2.0) return; const vuelta = a > ida, x0 = M[0] + 560, x1 = M[0] + 90, z = M[1] - 60 - k * 12;
    const x = vuelta ? lerp(x1, x0, (a - ida) / 2.0) : lerp(x0, x1, a / ida), dir = vuelta ? 1 : -1;
    if (q === 'o') jugOrdenanzaSK(put_, t, x, z, { ...D.opcSK(x, z), anim: vuelta ? 'anda' : 'traeSaco', dir, pos: false });
    else jugMunecaSK(put_, t, x, z, { ...D.opcSK(x, z), anim: vuelta ? 'anda' : 'traeSaco', dir, sem: 9, pos: false }); });
  /* desde montana: los sacos llegan volando desde fuera de cuadro (los tira una cadena de ordenanzas) */
  const T = relSacosTSK(); for (let k = 4; k < T.length; k++) { const a = t - (T[k] - .7); if (a < 0 || a >= .7) continue; const w = a / .7, h = q => hsh(k, q + 70);
    const x = lerp(M[0] + 620 + h(1) * 120, M[0] + (h(2) - .5) * 80, w), z = lerp(M[1] - 100, M[1] - 10, w), y = lerp(60, 60 + Math.min(110, (k - 4) * 3), w) + 220 * 4 * w * (1 - w);
    jugUtilSK(put_, 'saco', x, z, { y, sem: k * 3, rot: w * 4 * (h(3) < .5 ? -1 : 1), ancla: [0, 7], sombra: false }); }
  if (t >= C.montana - 1) for (const [dx, f] of [[640, 0], [760, .45]]) { const x = M[0] + dx, z = M[1] - 120; jugOrdenanzaSK(put_, t, x, z, { ...D.opcSK(x, z), anim: 'sacude', dir: -1, fase: f, pos: false }); } }
let REL_COB_K_SK = null;
function relCobPlanosSK() { const C = SKCOB; return REL_COB_K_SK || (REL_COB_K_SK = [[C.A, 'tres', 1.03], [C.aquien, 'jefesB', 1.03], [C.casa, 'skiC', 1.03], [C.cumplido, 'pliC', 1.03], [C.sena, 'jefesB', 1.03],
  [C.saco1 - .9, 'trae', 1.02], [C.ellas, 'jefesC', 1.03], [C.ellos, 'jefesC', 1.03], [C.semiran, 'jefesB', 1.03], [C.saco3 - .6, 'trae', 1.02], [C.montana, 'monton', 1.04], [C.bonito, 'pliC', 1.04],
  [C.brilla, 'brilla', 1.03], [C.pujando, 'skiC', 1.04], [C.deuda, 'tres', 1.03], [C.mordido, 'skiC', 1.05], [C.pared, 'general', 1.02], [C.durmiente, 'ojo', 1.02], [C.caen, 'abre', 1.0], [C.caen + 1.1, 'tunel', 1]]); }
const REL_COB_CAM_SK = {
  tres: [-890, 450, 1.9, -75, 70, -350, -110], skiC: [-1000, 430, 3.8, -95, 30, -80, -110], pliC: [-765, 440, 6.0, -28, -20, 40, -45],
  jefesB: [0, 900, 2.2, -85, 60, 250, -260], jefesC: [0, 900, 3.2, -110, 50, 420, -240], trae: [-700, 470, 1.7, -80, 70, -150, -120],
  monton: [-850, 480, 1.6, -100, 80, -200, -140], brilla: [-880, 470, 1.6, -60, 60, -200, -200], general: [0, 900, .58, -260, 80, -1300, -820],
  abre: [-880, 470, 1.35, -40, 60, -360, -230] };
const REL_COB_POS_SK = {};
function relTunelSK(t, t0, dur) { tabCaidaSK(t, t0, { dur }); const a = t - t0, k = lerp(1.3, 2.6, clamp(a / 1.4)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0));
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + j) + j * 2; relMonSK(put, t, null, id, { x: 420 * Math.cos(ang), z: 1000 + j, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.6 + j, sombra: false, pos: false }); }
  relSkiSK(put, t, null, { x: Math.sin(a * 2) * 90, z: 1002, anim: 'caida', i: Math.floor(a * 6) % 2, expr: 'alarma', y: -150 * k * .5 - 30, k, rot: a * 2.2, sombra: false, pos: false }); flush(); }
function scenePagaSK(t) { const C = SKCOB, P = relPlanoSK(t, relCobPlanosSK()), n = P.n; SHX = 0; SHY = 0; const Q = REL_SK.monton, M = Q.montana;
  if (n === 'ojo') { if (typeof casPraderaSK === 'function' && typeof CAS_ENC_SK !== 'undefined') { camSet(casCamSK(CAS_ENC_SK.pradera.ojo)); casPraderaSK(put, t, { dia: 1, cierra: C.durmiente + .9, items: () => { } }); } else fill('#000'); }
  else if (n === 'tunel') relTunelSK(t, C.caen + 1.1, C.END - C.caen - 1.1);
  else { const giro = relGiroSK(t), st = relEstCobSK(t), cae = C.caen + .45, out = {};
    const cam = relCamSK(t, P, REL_COB_CAM_SK, { tiembla: relEnSK(t, C.caen, C.caen + 1.1) ? 3 : relEnSK(t, C.brilla, C.durmiente) ? .6 : 0 }); camSet(cam); REL_X_SK.cull = REL_CULL_SK[n] || null;
    const lz = typeof jugPlacaLienzoSK === 'function' ? jugPlacaLienzoSK(0) : undefined;
    relConGloSK(() => tabRellanoSK(put, t, { giro, mec: 1, dia: 1, papel: 2, placaLz: lz, items: (put_, tt, D) => {
      const B = tabBrillaSK(put_, tt, { x: M[0] - 20, z: M[1] - 50, R: 260, brilla: C.brilla, abre: C.caen, durAbre: .6, cae, quedan: [[Q.ski[0], Q.ski[1], 40], [Q.pliego[0], Q.pliego[1], 30], [Q.brusca[0], Q.brusca[1], 46]] }); out.B = B;
      const yc = tt > cae ? -.5 * 1500 * (tt - cae) * (tt - cae) : 0, ycM = tt > C.caen + .2 ? -.5 * 1500 * Math.pow(tt - C.caen - .2, 2) : 0;
      relEjercitosSK(put_, tt, D, 1); relJefesSK(put_, tt, D, 1); relLlaveCerraduraSK(put_, tt, 6 * PI + (tt - SKREL.musica) * .6, 0);
      if (typeof jugMontanaSK === 'function' && tt >= C.saco1) jugMontanaSK(put_, tt, M[0], M[1], { ...D.opcSK(M[0], M[1]), y: ycM, n: typeof sacosSK === 'function' ? sacosSK(tt) : 0, sombra: ycM === 0 });
      relTraenSK(put_, tt, D);
      const sk = { ...st.ski }; if (yc) { sk.y = yc; sk.anim = 'caida'; sk.i = Math.floor(tt * 6) % 2; sk.sombra = false; } out.ski = relSkiSK(put_, tt, D, sk);
      const pq = { ...st.pliego }; if (yc) { pq.y = yc; pq.anim = 'cerrado'; pq.sombra = false; } out.pli = relMonSK(put_, tt, D, 'pliego', pq);
      const bq = { ...st.brusca }; if (yc) { bq.y = yc * 1.05; bq.sombra = false; } relMonSK(put_, tt, D, 'brusca', bq);
      if (typeof tabLluviaSK === 'function') tabLluviaSK(put_, tt, { t0: C.caen - .2, x0: -1400, x1: -400, z0: 250, z1: 750, techo: 900, n: 60, suelo: null, sem: 3 }); } }));
    /* la luz verde de abajo, en la cara (barato: un degradado) */
    const kb = out.B ? out.B.k : 0; if (kb > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .35); g.addColorStop(0, `rgba(120,255,170,${.22 * kb})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    if (n === 'skiC' && t >= C.pujando && out.ski) relFocoSK(out.ski.cara, .3, .6); }
  const pos = REL_COB_POS_SK[n] ?? .3; POS.ski = POS.pliego = POS.coronel = POS.marquesa = POS.grimr = H * pos;
  if (n === 'tunel') fadeTo('#fff', 1 - relTSK(t, C.caen + 1.1, C.caen + 1.35)); }

/* =====================================================================
   ESCENA 9 · EL SIGUIENTE SALTO (SKSAL) · el almacén de pasada y la Fragua
   REL_SAL_SK: dónde aterrizan y se quedan (cm de la Fragua de E4, con Brann en (140, 1780)); son los de `cornisa.silueta` del capítulo 7 trasladados
   (allí Brann en (0, 430): SKI (−300, 200), Brusca (−520, 40), Pliego (−420, −120)). El último plano es esa misma cámara (REL_SAL_SK.cam).
   ===================================================================== */
const REL_SAL_SK = { brann: [140, 1780], ski: [-160, 1550], brusca: [-380, 1390], pliego: [-280, 1230], dir: 1, cap7: { dx: -140, dz: -1350 },
  cam: [140, 1780, .9, -120, 120, 650, -60] };
/* los tres cayendo por delante de un plano (en pantalla, de arriba abajo y de izquierda a derecha) */
function relCaenSK(t, t0, dur, o = {}) { const a = t - t0; if (a < 0 || a > dur) return; camSet(cEnc(0, 1000, 1, 0, 0, 0, 0)); const u = a / dur, k = o.k ?? 1;
  for (const [id, d, x0] of [['ski', 0, -260], ['brusca', .14, -40], ['pliego', .26, 120]]) { const v = u * 1.4 - d; if (v < 0 || v > 1) continue; const x = x0 + (o.dx ?? 300) * v, y = lerp(560, -620, v), rot = v * 4 + d * 9;
    if (id === 'ski') relSkiSK(put, t, null, { x, z: 1000, anim: 'caida', i: Math.floor(a * 6) % 2, expr: 'alarma', y, k, rot, sombra: false, pos: false });
    else relMonSK(put, t, null, id, { x, z: 1000 + d, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y, k: k * .9, rot: -rot, sombra: false, pos: false }); }
  flush(); }
function relSalAterrizaSK(t) { return SKSAL.aterrizan + .45; }
function relEstSalSK(t) { const Z = SKSAL, Q = REL_SAL_SK, ta = relSalAterrizaSK(t), y0 = ta - t > 0 ? Math.min(900, 2400 * (ta - t) * (ta - t)) : 0, st = {};
  const s = { x: Q.ski[0], z: Q.ski[1], dir: 1, anim: 'reposo', y: y0 };
  if (t < ta) { s.anim = 'caida'; s.i = Math.floor(t * 6) % 2; s.sombra = false; } else if (t < ta + .9) { s.anim = 'levantarse'; s.t0 = ta; s.una = true; }
  if (t >= Z.silueta + .6 && t < Z.brann) { s.anim = 'miraArriba'; s.t0 = Z.silueta + .6; }
  st.ski = s;
  const yb = ta + .08 - t > 0 ? Math.min(900, 2400 * Math.pow(ta + .08 - t, 2)) : 0, yp = ta + .16 - t > 0 ? Math.min(900, 2400 * Math.pow(ta + .16 - t, 2)) : 0;
  st.brusca = { x: Q.brusca[0], z: Q.brusca[1], dir: 1, anim: t > Z.silueta + .3 ? 'mirar' : 'reposo', y: yb, sombra: yb < 1 };
  st.pliego = { x: Q.pliego[0], z: Q.pliego[1], dir: 1, anim: t < ta + .16 ? 'cerrado' : t > Z.silueta + .2 ? 'asustado' : 'reposo', y: yp, sombra: yp < 1 };
  return st; }
let REL_SAL_K_SK = null;
function relSalPlanosSK() { const Z = SKSAL; return REL_SAL_K_SK || (REL_SAL_K_SK = [[Z.A, 'frascos', 1.02], [Z.frasco, 'antebrazo', 1.04], [Z.pelusa, 'vacias', 1.02], [Z.pelusa + .95, 'pelusa', 1.04],
  [Z.aterrizan, 'aterrizan', 1.03], [Z.martillos, 'yunque', 1.03], [Z.martillos + 1.2, 'forjaG', 1.02], [Z.silueta, 'brann', 1.06], [Z.reconoce, 'cornisa', 1.02], [Z.brann, 'skiCara', 1.04], [Z.brann + 1.5, 'cornisa', 1.0]]); }
const REL_SAL_CAM_SK = { frascos: (t, P) => { const c = TAB_ENC_SK.pasada.frascos.slice(); c[4] += lerp(-40, 40, P.u); return c; }, antebrazo: TAB_ENC_SK.pasada.antebrazo, vacias: TAB_ENC_SK.pasada.vacias, pelusa: TAB_ENC_SK.pasada.pelusa,
  aterrizan: [-260, 1400, 1.45, -60, 90, 620, -90], yunque: TAB_ENC_SK.forja.yunque, forjaG: TAB_ENC_SK.forja.general, brann: TAB_ENC_SK.forja.brann,
  cornisa: REL_SAL_SK.cam, skiCara: [-150, 1550, 4.0, -100, 20, 1150, -110] };
/* los soplos de ceniza al aterrizar, en los sitios de REL_SAL_SK */
function relCenizaSK(put_, t, t0) { const a = t - t0; if (a < 0 || a >= 1.6) return; const Q = REL_SAL_SK;
  for (const [sx, sz] of [Q.ski, Q.brusca, Q.pliego]) put_(sz - 30, () => { for (let i = 0; i < 14; i++) { const h = q => hsh(i + sx * .01, q + 3), an = h(1) * PI, v = 140 + h(2) * 160, d = v * (1 - Math.exp(-a * 3)) / 3 * 2.2, p = PJ(sx + Math.cos(an) * d * 1.6 * (h(3) < .5 ? -1 : 1), -10 - Math.sin(an) * d * .5 - a * 30, sz + (h(4) - .5) * 80), r = (16 + a * 30) * PS(sz);
    ctx.fillStyle = `rgba(70,58,56,${.5 * (1 - a / 1.6)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); } }); }
/* LOS MARTINETES EMPIEZAN EN `martillos` (petición de los directores; integración): tabForjaSK cuenta los golpes desde o.t0 hacia los dos lados, así que
   antes de t0 ya golpeaban. Hasta 0,132 s antes de t0 se quedan QUIETOS en la fase que tendrán entonces (los pares arriba del todo, a punto de caer; con un
   bpm de 1e-4 la fase no se mueve y no hay fogonazo); desde ahí, el compás de verdad: el primer golpe cae en t0, sin salto. Los golpes del sonido
   (relTiemposSK) también empiezan en t0 */
const REL_FORJA_BPM_SK = 100;
function relForjaSK(t) { const t0 = SKSAL.martillos, bpm = REL_FORJA_BPM_SK, tc = t0 - .22 * 60 / bpm; if (t >= tc) return { t0, bpm };
  const b = 1e-4; return { t0: t + .22 * 60 / b, bpm: b }; }
function sceneSaltoSK(t) { const Z = SKSAL, P = relPlanoSK(t, relSalPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  const cam = relCamSK(t, P, REL_SAL_CAM_SK, { tiembla: relEnSK(t, relSalAterrizaSK(t), relSalAterrizaSK(t) + .5) ? 4 * Math.exp(-(t - relSalAterrizaSK(t)) * 6) : 0 }); camSet(cam);
  if (n === 'frascos' || n === 'antebrazo') { tabPasadaSK(put, t, { sitio: 'frascos', llena: Z.frasco - .1, escribe: Z.frasco + .5, items: () => { } }); tabLluviaPlanoSK(t, Z.A - 1.2, { n: 16, vel: 1.3, a: .9 }); }
  else if (n === 'vacias' || n === 'pelusa') { tabPasadaSK(put, t, { sitio: 'vacias', pasa: [Z.pelusa + .2, Z.aterrizan - .2], items: () => { } }); if (n === 'vacias') relCaenSK(t, Z.pelusa + .05, .9); else tabLluviaPlanoSK(t, Z.pelusa + .9, { n: 8, vel: 1.6, a: .7 }); }
  else { const st = relEstSalSK(t), kB = sm(relTSK(t, Z.silueta - .2, Z.silueta + 1.3)), ta = relSalAterrizaSK(t);
    tabForjaSK(put, t, { ...relForjaSK(t), brann: kB, calor: .72 + .28 * kB, items: (put_, tt, D) => { relCenizaSK(put_, tt, ta);
      const R = relSkiSK(put_, tt, D, st.ski); relMonSK(put_, tt, D, 'brusca', st.brusca); relMonSK(put_, tt, D, 'pliego', st.pliego);
      if (R && n === 'skiCara') REL_X_SK.cara = R.cara; } });
    if (n === 'skiCara' && REL_X_SK.cara) relFocoSK(REL_X_SK.cara, .3, .55); }
  POS.ski = POS.grimr = POS.pliego = H * (n === 'skiCara' ? .7 : .3);
  if (n === 'frascos') fadeTo('#fff', 1 - relTSK(t, Z.A, Z.A + .3)); }

/* =====================================================================
   TARJETA FINAL · SE ANOTA (SKFIN) · la losa tallada de los capítulos 1 a 5 (de ../cap5/src/58_vuelta.js, con nombres de aquí)
   ÉTER: 13 % · Se anota. · el martillazo lejano (SKFIN.martillo: la losa da un respingo y suelta polvo) · los créditos (6 · Paga doble)
   ===================================================================== */
function relRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function relMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function relLosaPintaSK() { if (REL_X_SK.losa) return REL_X_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 21) * w, y = hsh(i, 22) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 23) - .5) * 30; y += (hsh(i, k + 29) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (REL_X_SK.losa = c); }
function relTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
const REL_REPARTO_SK = ['el Coronel Hojalata', 'la Marquesa de Biscuit', 'Serrín', 'el Tentetieso', 'el Ratón', 'la Durmiente'];
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, L = relLosaPintaSK(); fill('#000');
  const cred = relTSK(t, S.creditos - .2, S.creditos + .8), ac = t - S.martillo, golpe = ac >= 0 && ac < 1.2 ? Math.exp(-ac * 7) : 0, sx = Math.round(Math.sin(t * 93) * golpe * H / 200), sy = Math.round(Math.abs(Math.cos(t * 71)) * golpe * H / 260);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(relTSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2 + sx, H / 2 - H * z / 2 + sy, W * z, H * z);
    const n = 22, u = relTSK(t, S.piedra, S.eter13 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)) + sx, y = (side ? H * .1 : H * .66) + sy, R = relRunaSK(610 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    /* el martillazo lejano: la losa da un respingo y suelta polvo por arriba (y una chispa naranja, lejos, abajo) */
    if (ac >= 0 && ac < 2.2) { const e = H / 360; for (let k = 0; k < 34; k++) { const h = q => hsh(k + 400, q), a = ac - h(1) * .25; if (a < 0) continue; const x = W * (.06 + .88 * h(2)), y = H * .03 + a * a * H * (.25 + .2 * h(3)) + a * H * .05, r = Math.max(1, Math.round(e * (1 + h(4) * 2)));
      ctx.fillStyle = `rgba(150,158,178,${clamp(1 - a / 2.2) * .7})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3) + .3 * golpe;
    relTalladoSK('ÉTER: 13 %', W / 2 + sx, H * .31 + sy, H * .13, sm(relTSK(t, S.eter13, S.eter13 + 1.4)), 1 - cred, pul);
    relTalladoSK('Se anota.', W / 2 + sx, H * .49 + sy, H * .08, sm(relTSK(t, S.seanota, S.seanota + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', (.22 * sm(relTSK(t, S.eter13, S.eter13 + 1.4)) + .25 * golpe) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const c0 = S.creditos, a1 = sm(relTSK(t, c0 + .3, c0 + 1.3)), a2 = sm(relTSK(t, c0 + 1.2, c0 + 2.2)), a3 = sm(relTSK(t, c0 + 4.4, c0 + 5.4));
    if (a1 > 0) relMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('6  ·  Paga doble', W / 2, H * .445);
    ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = sm(relTSK(t, c0 + 2.0, c0 + 2.8)) * .9; ctx.fillText('con', W / 2, H * .56);
    ctx.font = `${H * .032}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; REL_REPARTO_SK.forEach((s, i) => { const r = Math.floor(i / 3), j = i % 3; ctx.globalAlpha = sm(relTSK(t, c0 + 2.3 + i * .32, c0 + 3.0 + i * .32)); ctx.fillText(s, W * (.5 + (j - 1) * .29), H * (.63 + r * .065)); });
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .84);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .2;   /* el bocadillo, abajo: la talla y sus dos filas de runas quedan por encima */
  fadeTo('#000', 1 - relTSK(t, S.A, S.piedra + .2)); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (léelos con guarda: typeof relTiemposSK === 'function')
   ===================================================================== */
function relTiemposSK() { const L = SKREL, C = SKCOB, Z = SKSAL, F = SKFIN, r = v => +(+v).toFixed(2);
  let golpes = []; try { if (typeof tabForjaSK === 'function') { const Q = TAB_FORJA_SK, t0 = Z.martillos, bpm = REL_FORJA_BPM_SK, R = [];   /* desde t0: antes, los martinetes están quietos (relForjaSK) */
      Q.YUNQUES.forEach(([x, z], k) => { const off = (k % 2 ? .5 : 0) + (k === 4 ? .25 : 0); for (let nn = Math.ceil((t0 - t0) * bpm / 60 + off); ; nn++) { const tg = t0 + (nn - off) * 60 / bpm; if (tg >= Z.END) break; if (tg >= t0 - 1e-6) R.push([r(tg), k]); } });
      golpes = R.sort((a, b) => a[0] - b[0]); } } catch (e) { }
  const tz0 = L.giran + 1.0;
  return {
    SKREL: { salen: r(L.A + .2), arrastra: [[r(L.A + .2), r(L.ven - .6)], [r(L.mira), r(L.bolsa - .1)], [r(L.tresE + .1), r(L.general + 2.3)]], taza: [r(tz0), r(L.paran), r(L.musica + 1.6)],
      cuentaBotones: [r(L.bolsa), r(L.bolsa + 1.6)], vueltas: [r(L.vuelta1 + .1), r(L.vuelta2 + .1), r(L.vuelta3 + .1)], seParan: [r(L.rindaseP), r(L.rompP), r(L.rompasP)],
      papel: [r(L.papel + .5), r(L.papel + 2.0)], gurruno: r(L.papel + 3.3), placa: r(L.papel + 2.0), carrera: [r(L.ariete), r(L.ariete + 1.4)], clonc: r(L.ariete + 1.4),
      giras: [r(L.gira1 + 1.1), r(L.gira2 + 1.1), r(L.gira3 + 1.1)], tapas: [r(L.musica), r(L.musica + 1.4)], musica: r(L.musica), clic: r(L.clic), gira: r(L.gira), parejas: [r(L.gira + .1), r(L.gira + 2.1)], bailan: r(L.bailan) },
    SKCOB: { senas: [r(C.sena), r(C.sena2)], sacos: relSacosTSK().map(r), brilla: r(C.brilla), ojo: r(C.durmiente + .9), abre: r(C.caen), caen: r(C.caen + .45), tunel: [r(C.caen + 1.1), r(C.END)] },
    SKSAL: { llena: r(Z.frasco - .1), escribe: [r(Z.frasco + .5), r(Z.frasco + 2.7)], pasan: [r(Z.pelusa + .05), r(Z.pelusa + .95)], aterriza: r(Z.aterrizan + .45), compas: { bpm: 100, t0: r(Z.martillos) }, golpes,
      silueta: [r(Z.silueta - .2), r(Z.silueta + 1.3)], brann: r(Z.brann) },
    SKFIN: { losa: r(F.piedra), martillo: r(F.martillo) } }; }

LOAD_SK.push(['El rellano…', () => { REL_REL_K_SK = REL_COB_K_SK = REL_SAL_K_SK = null; try { relLosaPintaSK(); } catch (e) { }
  const P0 = POS; for (const t of [SKREL.ejercitos + 1, SKREL.paran + 2, SKREL.placa + 1, SKREL.gira + 3, SKCOB.montana + 1, SKCOB.durmiente + .5, SKSAL.frasco + .5, SKSAL.pelusa + .3, SKSAL.silueta + .5, SKFIN.piedra + .2]) {
    try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
