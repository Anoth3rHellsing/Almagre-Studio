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
/* el halo: una mancha de luz detrás de SKI, para que su negro se recorte en cualquier fondo */
function relHaloSK(put_, x, y, z, dia) { put_(z, () => (relGloOrigSK || tabGloSK)(x, -y, z, 118, dia > .5 ? [255, 206, 130] : [138, 168, 255], dia > .5 ? .3 : .42, 1.05)); }
function relSkiSK(put_, t, D, q, dia = 1) { if (!q || typeof skiSK !== 'function') return null; const ex = relLineaSK('ski', t, .3), o = { ...skiEstadoSK(t), ...(D && D.opcSK ? D.opcSK(q.x, q.z) : {}), ...q }; delete o.x; delete o.z;
  if (o.expr === undefined && ex && ex.face && ex.face.expr) o.expr = ex.face.expr; if (!o.expr) delete o.expr; if (dia < 1 && q.luz === undefined) o.luz = .96; if (q.borde === undefined) o.borde = { col: mixc([176, 206, 255], [255, 222, 160], dia), a: .5, lado: 'arriba' }; if (D && q.halo !== false) relHaloSK(put_, q.x, (q.y || 0) + 74, q.z + 5, dia); return skiSK(put_, t, q.x, q.z, o) || null; }
function relMonSK(put_, t, D, id, q, dia = 1) { if (!q) return null; const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  const o = { ...(D && D.opcSK ? D.opcSK(q.x, q.z) : {}), ...q }; delete o.x; delete o.z; if (dia < 1 && q.luz === undefined) o.luz = .95; return f(put_, t, id, q.x, q.z, o) || { cabeza: [q.x, 60, q.z] }; }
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
  pared: { ski: [-880, 1430], pliego: [-520, 1612], brusca: [-860, 1640] }, carrera: [-1000, 1330], gira: [-736, 1622],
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
/* cuánto han avanzado (0…1) desde que se vuelven hacia SKI hasta que se paran, con el reloj de los juguetes: cada vez menos y a tirones. La última fila
   (i 17…19) recorre REL_CARGA_SK: la bayoneta del 18 se queda a un palmo de la máscara. */
const REL_CARGA_SK = 214;
function relCargaUSK(t) { const L = SKREL, t0 = L.giran + .5; if (t <= t0) return 0; if (t >= L.paran) return 1; if (typeof jugTicSK !== 'function') return clamp((t - t0) / (L.paran - t0)); const a = jugTicSK(t0); return clamp((jugTicSK(t) - a) / Math.max(1e-4, jugTicSK(L.paran) - a)); }
const relFilaSK = i => Math.floor((i - 1) / 4) / 4;
const relSueltoSK = t => clamp((t - SKREL.bailan) / 40);
/* en el silencio, SKI aparta la bayoneta con un dedo: el soldado se mece, tieso, y vuelve (rad) */
function relToqueSK(t) { const a = t - SKREL.irnosE - .1; return a < 0 || a > 1.4 ? 0 : -.07 * Math.sin(clamp(a / .35) * PI / 2) * Math.exp(-Math.max(0, a - .35) * 3) * Math.cos(Math.max(0, a - .35) * 11); }
function relDesfaseSK(i) { return hsh(i, 61) * .5; }
function relEjercitosSK(put_, t, D, dia, o = {}) { const L = SKREL, noche = (1 - dia) * REL_NOCHE_SK, F = D.filas, Pj = D.parejas, sl = relSueltoSK(t), musica = t >= L.musica;
  const lleg = i => sm(relTSK(t, L.gira + .1 + relDesfaseSK(i), L.gira + 1.6 + relDesfaseSK(i)));
  const av = relCargaUSK(t), avance = REL_CARGA_SK * av, gir = t >= L.giran + .15, toque = relToqueSK(t);
  /* lo que no se pinta: lo que queda pegado a la cámara (saldría enorme y borroso) y, en los planos cortos (REL_X_SK.cull = [z, medio ancho]), las filas de delante */
  const cu = REL_X_SK.cull, fuera = (x, z) => z - CAM.z < 330 || (cu && z < cu[0] && Math.abs(x - CAM.x) < cu[1]);
  for (let i = 1; i < 20; i++) { if (o.solo && !o.solo(i)) continue; const s = F.soldados[i], m = F.munecas[i], P = Pj[i - 1];
    /* el soldado */ { let x = s[0], z = s[1], dir = s[2], anim = 'carga';
      if (gir) { dir = -1; x -= avance * relFilaSK(i); } if (musica) anim = 'oooh';
      const u = lleg(i); if (u > 0) { x = lerp(x, P.s[0], u); z = lerp(z, P.s[1], u); dir = u < 1 ? (P.s[0] < x ? -1 : 1) : P.s[2]; anim = u < 1 ? 'anda' : 'baila'; }
      if (!fuera(x, z)) jugSoldadoSK(put_, t, x, z, { ...D.opcSK(x, z), anim, dir, sem: i * 5, noche, desfase: relDesfaseSK(i) * 3, suelto: sl, fusil: i === 18 || i % 3 !== 0, pos: false, ...(i === 18 && toque ? { rot: toque } : {}) }); }
    /* la muñeca */ { let x = m[0], z = m[1], dir = m[2], anim = 'carga';
      if (gir) x -= 26 * av; if (musica) anim = 'enPie';
      const u = lleg(i + 30); if (u > 0) { x = lerp(x, P.m[0], u); z = lerp(z, P.m[1], u); dir = u < 1 ? (P.m[0] < x ? -1 : 1) : P.m[2]; anim = u < 1 ? 'anda' : 'baila'; }
      if (!fuera(x, z)) jugMunecaSK(put_, t, x, z, { ...D.opcSK(x, z), anim, dir, sem: i % 12, noche, desfase: relDesfaseSK(i + 7) * 3, suelta: sl, mira: gir && !musica ? -1 : 0, pos: false }); } } }
/* los jefes: el Coronel (dir 1, a la izquierda) y la Marquesa, nariz con nariz en el centro del disco. Devuelve { cor, mar } (sus R). */
function relJefesSK(put_, t, D, dia) { const L = SKREL, C = SKCOB, noche = (1 - dia) * REL_NOCHE_SK, J = D.jefes, P = D.parejas[19], sl = relSueltoSK(t), u = sm(relTSK(t, L.gira + .2, L.gira + 1.4));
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
  const rt = w * 11.4; jugUtilSK(put_, 'taza', x, z, { y, noche, rot: rt, k: 1.7, ancla: [0, 4], sombra: false, borde: { col: [214, 230, 255], a: .8, lado: 'arriba' } });
  /* el té, en el aire con ella: una lengua y sus gotas, detrás de la taza */
  if (w > .03) put_(z - .5, () => { const s = PS(z), q = Math.max(1 / U, 2.6 * s); for (let i = 0; i < 26; i++) { const u = i / 26, h = n => hsh(i + 3, n), at = u * .34 * clamp(w * 5), w2 = Math.max(0, w - at * .5), px = lerp(Q.de[0], Q.a[0], w2) + 14 + u * 34 + (h(1) - .5) * 16 * u, py = lerp(Q.de[1], Q.a[1], w2) + Q.alto * 4 * w2 * (1 - w2) + 12 + Math.sin(u * 4.4) * 20 + (h(2) - .5) * 26 * u, p = PJ(px, -py, z), n = u < .3 ? 3 : h(3) < .4 ? 2 : 1;
      ctx.fillStyle = 'rgb(176,96,50)'; ctx.fillRect(p[0] - n * q / 2, p[1] - n * q / 2, n * q, n * q); ctx.fillStyle = 'rgb(255,220,160)'; ctx.fillRect(p[0] - n * q / 2, p[1] - n * q / 2, q, q); } });
  return [x, y, z]; }

/* =====================================================================
   ESCENA 7 · EL RELLANO (SKREL)
   ===================================================================== */
function relRutasRelSK() { const L = SKREL, Q = REL_SK, P = Q.pared;
  return REL_X_SK.rutas || (REL_X_SK.rutas = {
    ski: [[L.A + .2, ...Q.agujero], [L.ejercitos, -1130, 1480], [L.ven - .6, ...Q.ski], [L.mira, ...Q.ski], [L.mira + 1.49, -965, 862], [L.mira + 1.5, -565, 784], [L.bolsa - .1, -425, 786], [L.bolsa - .09, ...Q.vueltaC], [L.tresE + .1, ...Q.vueltaC], [L.general + 2.3, ...P.ski],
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
/* LA NOCHE DE CUENTO (revisión): a tope, el azul de la noche dejaba a todos en la misma silueta. Los juguetes conservan su color (REL_NOCHE_SK: el
   primer nivel del horneado), el velo del decorado se aclara mientras se pinta el rellano y lo que se oscurece es el FONDO, detrás de la gente
   (relTelonSK: un óvalo de luna alrededor de lo que se mira). */
const REL_NOCHE_SK = .12, relTintOrigSK = tint;
function relTintSK(c, a, m) { return Array.isArray(c) && c[0] === 84 && c[1] === 100 ? relTintOrigSK([124, 140, 214], a * .62, m) : relTintOrigSK(c, a, m); }
const relCharcoOrigSK = decCharcoSK;
/* f: lo que pinta el decorado; kc: cuánto queda de los charcos de luz del suelo (aditivos: en los planos cortos lavan las caras) */
function relConGloSK(f, kc = 1) { if (!relGloOrigSK) return f(); tabGloSK = relGloLejosSK; tint = relTintSK; decCharcoSK = (x, y, z, R, c, a) => relCharcoOrigSK(x, y, z, R, c, a * kc); try { return f(); } finally { tabGloSK = relGloOrigSK; tint = relTintOrigSK; decCharcoSK = relCharcoOrigSK; } }
const REL_CORTOS_SK = ['jefesB', 'corB', 'marB', 'vals', 'abren', 'jefesP', 'jefesPC'];
/* el telón: oscurece la pared y el suelo (no a la gente) fuera de un óvalo. p: [x, alto, z] del mundo; r: su radio (partes de H); k: cuánto; col */
function relTelonSK(put_, p, r, k, col = '8,10,34') { if (k < .01) return; put_(5000, () => { const q = toPx(PJ(p[0], -p[1], p[2])), R = H * r; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const x = q[0], y = q[1], g = ctx.createRadialGradient(x, y / .72, R * .25, x, y / .72, R); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.55, `rgba(${col},${k * .62})`); g.addColorStop(1, `rgba(${col},${k})`); ctx.scale(1, .72); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H / .7); ctx.restore(); T0(); }); }
function relEstSkiRelSK(t) { const L = SKREL, Q = REL_SK, Rt = relRutasRelSK(); let [x, z, mov, hacia] = relRutaSK(t, Rt.ski); const s = { x, z, dir: 1, anim: 'reposo' }; let llave = 'suelo';
  if (t < L.ven - .6) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.mira) { s.dir = 1; s.lx = 56; s.lz = 70; if (relEnSK(t, L.lomiran, L.lomiran + 1.2)) s.expr = 'alarma'; if (relEnSK(t, L.pagadoble, L.pagadobleE)) s.anim = 'firme';
    if (relEnSK(t, L.giran + .2, L.giran + 1.1)) { s.anim = 'susto'; s.t0 = L.giran + .2; } else if (relEnSK(t, L.giran + 1.1, L.irnosE)) { s.anim = 'encogido'; if (t >= L.paran) { s.i = t < L.silencio + 3 ? 3 : 0; } }
    else if (relEnSK(t, L.irnosE, L.cobrado)) { s.anim = 'dedo'; s.t0 = L.irnosE - .3; } else if (relEnSK(t, L.ya, L.mira)) { s.anim = 'suspira'; s.t0 = L.ya; } }
  else if (t < L.bolsa - .1) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.vuelta1) { s.anim = 'cuentaBotones'; s.t0 = L.bolsa; s.una = true; if (t >= L.cumplo) { s.anim = 'suspira'; s.t0 = L.cumplo + .9; } }
  else if (t < L.tres) { llave = 'espalda'; s.anim = 'gira';
    if (t >= L.vuelta2 && t < L.vuelta3) { s.x = Q.vueltaM[0]; s.z = Q.vueltaM[1]; s.dir = -1; s.i = relVueltaISK(t, L.vuelta2); }
    else s.i = relVueltaISK(t, t >= L.vuelta3 ? L.vuelta3 : L.vuelta1); }
  else if (t < L.tresE + .1) { s.anim = 'reposo'; }
  else if (t < L.general + 2.3) { s.anim = 'arrastra'; llave = 'mano'; }
  else if (t < L.comunitaria + .5) { s.anim = 'reposo'; }
  else if (t < L.ariete - .15) { s.anim = 'ariete'; s.i = 0; llave = 'mano'; }
  else if (t < L.ariete + 1.4) { s.anim = 'ariete'; llave = 'mano'; }
  else if (t < L.clic + .8) { s.x = Q.gira[0]; s.z = Q.gira[1]; s.anim = 'gira'; llave = 'cerradura';
    const cg = typeof cuerdaGeneralSK === 'function' ? cuerdaGeneralSK(t) : relTSK(t, L.gira1, L.musica); s.anim = 'forcejea'; const v = (cg * 3) % 1; s.i = t >= L.musica ? 6 : t < L.gira1 ? 0 : Math.floor(v * 8) % 8; }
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
  if (relEnSK(t, L.papel, L.papel + 2.2)) { b.anim = 'arrancaPapel'; b.i = Math.min(9, Math.floor(relTSK(t, L.papel, L.papel + 1.6) * 10)); }
  else if (relEnSK(t, L.giran, L.irnos) && !mov) b.anim = 'mirar';
  return b; }
/* la tira: 0 → 1 se despega hacia arriba mientras Brusca tira; 1 → 2 cae hecha un gurruño */
function relPapelSK(t) { const L = SKREL; return t < L.papel + .4 ? 0 : t < L.papel + 1.4 ? relTSK(t, L.papel + .4, L.papel + 1.4) : 1 + relTSK(t, L.papel + 1.5, L.papel + 1.95); }
function relBocaSK(b, t) { return t > SKREL.placa - .02 ? [-9000, 0, 1740] : [b.x + 63.7 * (b.dir || 1), 76, b.z - 1]; }   /* el gurruño no se queda delante de la placa */
let REL_REL_K_SK = null;
/* LOS PLANOS. La carga se cuenta cerca (la punta que se acerca), se para en seco y el silencio se queda mirando: la punta, la taza en el aire y la casa entera.
   La decisión, en la cara de SKI; las vueltas a la cuerda general, con el cuerpo; y el vals, desde dentro del baile y por encima del hombro de SKI. */
function relRelPlanosSK() { const L = SKREL; return REL_REL_K_SK || (REL_REL_K_SK = [[L.A, 'agujero', 1.06], [L.ejercitos, 'ejercitos', 1.06], [L.carga, 'tropa', 1.04], [L.carga + 2.2, 'corte', 1.04],
  [L.ven, 'jefes', 1.04], [L.millave, 'cor', 1.05], [L.millave2, 'mar', 1.05], [L.entreguela, 'jefesJ', 1.05], [L.lomiran, 'solo', 1.05], [L.paraellos, 'mar', 1.04], [L.pagadoble, 'skiC', 1.04],
  [L.clausulas, 'pliC', 1.04], [L.traicion, 'cor', 1.07], [L.doble, 'mar', 1.05], [L.giran, 'giran', 1.04], [L.giran + 1.1, 'acosados', 1.03], [L.cargan, 'cargan', 1.0], [L.cargan + 2.0, 'punta', 1.12], [L.silencio, 'taza', 1.0],
  [L.silencio + 2.0, 'casa', 1.0], [L.irnos, 'punta2', 1.02], [L.cobrado, 'pliC', 1.03], [L.ya, 'skiC', 1.04], [L.mira, 'vase', 1.02], [L.mira + 1.5, 'mira', 1], [L.bolsa, 'bolsa', 1.05], [L.cumplo, 'skiV', 1.05],
  [L.vuelta1, 'vueltaC', 1.03], [L.rindase, 'corV', 1.05], [L.vuelta2, 'vueltaM', 1.03], [L.romp, 'marV', 1.05], [L.vuelta3, 'vueltaC2', 1.05], [L.rompas, 'corV', 1.07], [L.tres, 'skiV', 1.03],
  [L.papel, 'papel', 1.02], [L.placa, 'placa', 1.05], [L.general, 'pliPlaca', 1.03], [L.pausa, 'pared', 1.03], [L.comunitaria, 'pliC2', 1.05], [L.ariete, 'ariete', 1.0], [L.ariete + 1.4, 'cerradura', 1.03],
  [L.gira1, 'giraC', 1.04], [L.gira2, 'giraP', 1.05], [L.gira3, 'giraX', 1.08], [L.musica, 'mecanismo', 1.03], [L.musica + 1.7, 'abren', 1.05], [L.clic, 'general', 1.0], [L.gira, 'gira', 1.04], [L.bailan, 'jefesB', 1.05],
  [L.nada, 'corB', 1.04], [L.paso, 'marB', 1.04], [L.vals, 'vals', 1.0], [L.vals + 3.4, 'miran', 1.0]]); }
const REL_REL_CAM_SK = {
  agujero: [-1190, 1640, 2.5, -78, 70, 1000, -60], ejercitos: [-250, 900, .8, -170, 60, -500, -300], tropa: [-420, 835, 3.1, -112, -10, 250, -120], corte: [420, 835, 3.1, -100, 0, 250, -120],
  jefes: [-10, 900, 2.9, -112, 40, 330, -150], jefesJ: [0, 900, 3.6, -122, 10, 330, -150], cor: [-40, 900, 6.0, -136, -40, 420, -150], mar: [44, 900, 6.0, -120, -50, 420, -140],
  corV: [-60, 900, 5.4, -128, -50, 420, -140], marV: [62, 900, 5.4, -116, -50, 420, -130],
  solo: [-960, 860, 1.55, -100, 90, 150, -330], skiC: [-1003, 860, 5.6, -96, 6, 350, -110], pliC: [-1062, 800, 3.6, -72, 66, 300, -80], pliC2: [-560, 1612, 4.2, -62, 0, 1150, -60],
  giran: [-560, 900, 2.6, -122, 50, 250, -140], acosados: [-1000, 860, 1.75, -82, 90, 250, -120], cargan: (t, P) => [lerp(-560, -850, sm(P.u)), 850, 2.3, -90, 60, 280, -70], punta: (t, P) => [lerp(-958, -985, sm(P.u * 1.3)), 855, lerp(4.4, 5.6, sm(P.u * 1.2)), -100, 0, 330, -104],
  punta2: [-965, 855, 4.4, -98, 0, 330, -104],
  taza: (t, P) => [lerp(-85, -20, P.u), 775, 4.8, -262, 10, 330, -230], casa: (t, P) => { const u = sm(P.u); return [lerp(-330, -170, u), 900, lerp(.86, .56, u), lerp(-190, -300, u), 60, lerp(-800, -1700, u), lerp(-420, -900, u)]; },
  vase: [-985, 860, 3.0, -78, 50, 330, -90], mira: (t, P) => [lerp(-560, -440, P.u), 880, 2.7, -92, 40, 330, -120], bolsa: [-232, 900, 6.0, -84, 20, 520, -110], skiV: [-240, 900, 5.6, -96, 6, 480, -110],
  vueltaC: [-140, 900, 2.9, -92, 50, 330, -150], vueltaC2: [-200, 900, 4.6, -92, 20, 420, -120], vueltaM: [140, 900, 2.9, -92, 50, 330, -150],
  papel: (t, P) => [-770, 1700, lerp(2.0, 1.25, sm(P.u * 1.2)), lerp(-120, -260, sm(P.u * 1.2)), 20, 700, -110], placa: [-700, 1750, 1.5, -385, 0, 900, -260], pliPlaca: [-660, 1650, .95, -330, -10, 900, -60], pared: [-720, 1690, 1.15, -190, 60, 700, -110],
  ariete: (t, P) => [lerp(-930, -760, P.u * P.u), 1540, lerp(2.2, 2.9, P.u), -92, 70, 760, -80], cerradura: [-720, 1700, 1.75, -170, 50, 1000, -110], giraC: [-712, 1622, 4.4, -86, 20, 1150, -80], giraP: [-718, 1622, 6.4, -112, 0, 1150, -100], giraX: [-712, 1622, 5.2, -84, 10, 1150, -84],
  mecanismo: [0, 470, 1.9, 60, 120, -150, -460], abren: [0, 900, 5.0, -146, 0, 420, -150], general: [0, 900, .58, -260, 80, -1300, -820], gira: [0, 900, .68, 40, 30, -500, -1500],
  jefesB: [0, 900, 3.7, -100, 20, 380, -66], corB: [0, 900, 5.2, -128, -60, 430, -110], marB: [0, 900, 5.2, -122, -60, 430, -110],
  vals: (t, P) => { const u = sm(P.u); return [lerp(-90, 60, u), 900, lerp(2.5, 3.5, u), lerp(-112, -106, u), 34, lerp(160, 330, u), lerp(-34, -70, u)]; }, miran: (t, P) => { const u = sm(P.u); return [lerp(-40, 0, u), 900, lerp(1.2, 1.0, u), lerp(-128, -150, u), 40, -330, lerp(-120, -150, u)]; } };
/* hacia dónde va el bocadillo de cada plano: arriba (.7) o abajo (.3) para no tapar lo que se nombra */
const REL_REL_POS_SK = { pliPlaca: .7, pliC: .7 };
/* los planos cortos en el disco: no se pintan las filas de delante (z < 870) en el medio ancho del plano */
const REL_CULL_SK = { jefes: [870, 420], jefesJ: [870, 420], cor: [870, 300], mar: [870, 300], corV: [870, 300], marV: [870, 300], abren: [870, 300], bolsa: [870, 320], skiV: [870, 360], vueltaC: [870, 420], vueltaC2: [870, 420], vueltaM: [870, 420], papel: [1230, 1200], placa: [1230, 1200], pliPlaca: [1230, 1200], pared: [1230, 1200], pliC2: [1230, 1200], ariete: [1230, 900], cerradura: [1230, 900], giraC: [1500, 900], giraP: [1500, 900], giraX: [1500, 900], jefesP: [860, 420], jefesPC: [860, 420], jefesB: [840, 460], corB: [860, 420], marB: [860, 420], vals: [700, 700] };
/* el telón de cada plano de noche: [lo que se mira [x, alto, z], radio (H), cuánto oscurece] */
const REL_TELON_SK = { agujero: [[-1190, 60, 1700], .8, .8], ejercitos: [[0, 60, 900], .85, .8], tropa: [[-420, 110, 835], .8, .62], corte: [[420, 110, 835], .8, .62], jefes: [[0, 110, 900], .75, .66], jefesJ: [[0, 120, 900], .7, .66], cor: [[-40, 140, 900], .7, .6], mar: [[40, 140, 900], .7, .6],
  solo: [[-1010, 70, 860], .55, .86], skiC: [[-1000, 90, 860], .62, .6], pliC: [[-1060, 60, 800], .7, .6], pliC2: [[-560, 60, 1612], .7, .5], giran: [[-560, 100, 900], .8, .7], acosados: [[-1010, 70, 860], .7, .8], cargan: [[-800, 90, 860], .75, .74], punta: [[-990, 100, 860], .62, .74], punta2: [[-990, 95, 860], .65, .68],
  taza: [[-50, 262, 775], .6, .8], casa: [[-40, 90, 900], .8, .86], vase: [[-985, 70, 860], .7, .7], mira: [[-460, 80, 880], .7, .72], bolsa: [[-225, 85, 900], .55, .7], skiV: [[-240, 95, 900], .6, .62], vueltaC: [[-140, 90, 900], .7, .66], vueltaC2: [[-200, 90, 900], .65, .66], vueltaM: [[140, 90, 900], .7, .66], corV: [[-50, 130, 900], .7, .62], marV: [[50, 130, 900], .7, .62],
  papel: [[-720, 260, 1740], .85, .7], placa: [[-700, 390, 1750], .8, .6], pliPlaca: [[-690, 330, 1750], .8, .66], pared: [[-720, 170, 1700], .8, .7], ariete: [[-800, 90, 1500], .8, .66], cerradura: [[-710, 150, 1700], .75, .7], giraC: [[-720, 90, 1640], .7, .6], giraP: [[-740, 40, 1640], .7, .6], giraX: [[-730, 95, 1640], .65, .62], mecanismo: [[0, 0, 600], .9, .5], abren: [[0, 140, 900], .8, .55], general: [[0, 60, 900], .8, .5] };
/* el resplandor que sube del mecanismo a las caras (de abajo arriba, en oro) */
function relSubeOroSK(k) { if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .15); g.addColorStop(0, `rgba(255,176,70,${k})`); g.addColorStop(1, 'rgba(255,176,70,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* LOS QUE MIRAN: SKI, Brusca y Pliego de espaldas, en primer término, contra la luz del baile */
function relMiranSK(put_, t, D) { const b = { col: [255, 214, 140], a: .95, lado: 'arriba' }, B = [b, { ...b, lado: 'der', a: .7 }], L = SKREL, a = t - L.vals - 3.4;
  relSkiSK(put_, t, null, { x: -150, z: 60, dir: 1, vista: 'espalda', anim: 'reposo', y: a > 2.3 ? Math.abs(Math.sin((a - 2.3) * PI * 1.25)) * 3.2 : 0, luz: .55, borde: B, sombraCol: '30,14,6', pos: false, dy: 0 });
  relMonSK(put_, t, null, 'brusca', { x: -268, z: 90, dir: 1, anim: a > 1.4 ? 'mirar' : 'masticar', luz: .62, borde: B, pos: false });
  relMonSK(put_, t, null, 'pliego', { x: -52, z: 40, dir: 1, anim: 'reposo', luz: .62, borde: B, y: Math.abs(Math.sin(t * PI * 1.25)) * 5 * clamp((a - 1) / .6), pos: false }); }
/* el telón del baile: la pared se va a la sombra, y detrás de los que bailan sube el oro (la caja de música encendida) */
function relTelonBaileSK(put_, t, lejos) { relTelonSK(put_, [0, lejos ? 110 : 140, 900], lejos ? 1.05 : .95, .8, '52,16,10'); put_(1600, () => { if (!relGloOrigSK) return; const p = .9 + .1 * Math.sin(t * PI * 1.25); relGloOrigSK(0, -120, 1590, 620, [255, 176, 84], .42 * p, .7); }); }
function sceneRellanoSK(t) { const L = SKREL, P = relPlanoSK(t, relRelPlanosSK()), n = P.n; SHX = 0; SHY = 0;
  const dia = relDiaSK(t), noche = (1 - dia) * REL_NOCHE_SK, giro = relGiroSK(t), mec = relMecSK(t), papel = relPapelSK(t), Es = relEstSkiRelSK(t), pl = relEstPliRelSK(t), br = relEstBruRelSK(t);
  const golpe = (a, k, d = 6) => t >= a && t < a + 1 ? k * Math.exp(-(t - a) * d) : 0, imp = L.ariete + 1.4, gx = [L.gira1 + 1.1, L.gira2 + 1.1, L.gira3 + 1.1];
  const cam = relCamSK(t, P, REL_REL_CAM_SK, { tiembla: golpe(imp, 9) + golpe(gx[0], 2) + golpe(gx[1], 3) + golpe(gx[2], 6, 4) + golpe(L.musica, 3, 3) + golpe(L.traicion, 2) });
  camSet(cam); REL_X_SK.cull = REL_CULL_SK[n] || null; const lz = typeof jugPlacaLienzoSK === 'function' ? jugPlacaLienzoSK(noche) : undefined; const out = {}, miran = n === 'miran';
  relConGloSK(() => tabRellanoSK(put, t, { giro, mec: n === 'abren' ? mec * .3 : mec, dia, papel, boca: relBocaSK(br, t), placaLz: lz, luna: n === 'casa' ? 1.7 : n === 'ejercitos' ? 1.2 : .3, motas: n === 'casa' ? 2 : n === 'cenital' || n === 'gira' || n === 'general' || n === 'vals' || miran ? 1 : .5,
    items: (put_, tt, D) => {
      const tl = REL_TELON_SK[n]; if (tl && dia < 1) relTelonSK(put_, tl[0], tl[1], tl[2] * (1 - dia)); if (n === 'vals' || n === 'jefesB' || n === 'corB' || n === 'marB' || miran) relTelonBaileSK(put_, t, miran);
      relEjercitosSK(put_, tt, D, dia); out.J = relJefesSK(put_, tt, D, dia);
      out.taza = relTazaSK(put_, tt, noche);
      if (miran) { relMiranSK(put_, tt, D); return; }
      const R = relSkiSK(put_, tt, D, Es.s, dia); out.ski = R; const s = Es.s;
      if (Es.llave === 'mano') relLlaveManoSK(put_, tt, R, { noche });
      else if (Es.llave === 'suelo') relLlaveSueloSK(put_, tt, s.x + (s.lx ?? 70), s.z + (s.lz ?? 6), 1, noche);
      else if (Es.llave === 'espalda' && out.J) { const marq = s.dir < 0, J = marq ? out.J.m : out.J.c, A = marq ? REL_SK.marquesaLlave : REL_SK.coronelLlave, jd = marq ? -1 : 1;
        relLlaveEspaldaSK(put_, tt, [J.x + jd * A[0], A[1], J.z - .5], s.dir, R && R.llave ? R.llave.giro : 0, noche, R && R.llave ? R.llave.zs : undefined); }
      if (Es.llave === 'cerradura') { const g = tt >= L.gira1 && tt < L.musica ? (typeof cuerdaGeneralSK === 'function' ? cuerdaGeneralSK(tt) : 0) * 6 * PI : tt < L.gira1 ? 0 : 6 * PI + Math.max(0, tt - L.musica) * .6; relLlaveCerraduraSK(put_, tt, g, noche); }
      out.pli = relMonSK(put_, tt, D, 'pliego', pl, dia); out.bru = relMonSK(put_, tt, D, 'brusca', br, dia); } }), REL_CORTOS_SK.includes(n) ? .3 : miran ? .6 : 1);
  /* las onomatopeyas */
  relOnoSK('¡CLONC!', t, imp, -700, 180, 1745, { k: 1.1, max: 1.2 });
  for (const [g, s] of [[gx[0], 'CRIC'], [gx[1], 'CRIIIC'], [gx[2], '¡CRAC!']]) relOnoSK(s, t, g, -650, n === 'giraP' ? 95 : 150, 1640, { k: .9, rot: .08, dur: .7 });
  if (n === 'punta2') relOnoSK('tin', t, L.irnosE + .25, -900, 128, 840, { k: .5, dur: .6 });
  if (n === 'mecanismo' || n === 'abren') relSubeOroSK((n === 'abren' ? .5 : .3) * mec); else if (n === 'vals' || n === 'jefesB' || n === 'corB' || n === 'marB') relSubeOroSK(.1);
  if (n === 'placa') { const u = relTSK(t, L.placa + .35, L.placa + 1.3); if (u > 0 && u < 1) { const a = toPx(PJ(-900, -640, 1748)), b = toPx(PJ(-500, -110, 1748)), x = lerp(a[0] - 120, b[0] + 120, u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,236,180,.5)'; ctx.beginPath(); ctx.moveTo(x, a[1]); ctx.lineTo(x + H * .09, a[1]); ctx.lineTo(x - H * .09, b[1]); ctx.lineTo(x - H * .18, b[1]); ctx.fill(); ctx.restore(); T0(); } }
  if (n === 'bolsa' && out.ski) relFocoSK(out.ski.cara, .3, .6);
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
  if (t >= C.pujando) { s.anim = 'acapara'; s.x += 34; delete s.t0; delete s.una; delete s.expr; }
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
function relCobPlanosSK() { const C = SKCOB; return REL_COB_K_SK || (REL_COB_K_SK = [[C.A, 'tres', 1.03], [C.aquien, 'jefesP', 1.04], [C.casa, 'skiC', 1.04], [C.cumplido, 'pliC', 1.04], [C.sena, 'jefesP', 1.03],
  [C.saco1 - .9, 'trae', 1.02], [C.ellas, 'jefesPC', 1.03], [C.ellos, 'jefesPC', 1.05], [C.semiran, 'jefesP', 1.05], [C.saco3 - .6, 'trae', 1.02], [C.montana, 'monton', 1.04], [C.bonito, 'pliC', 1.04],
  [C.brilla, 'brilla', 1.03], [C.pujando, 'skiC', 1.04], [C.deuda, 'tres', 1.03], [C.mordido, 'skiC', 1.05], [C.pared, 'general', 1.02], [C.durmiente, 'ojo', 1.02], [C.caen, 'abre', 1.0], [C.caen + 1.1, 'tunel', 1]]); }
const REL_COB_CAM_SK = {
  tres: [-870, 450, 2.7, -80, 50, -60, -96], skiC: [-985, 430, 5.4, -92, 6, -20, -104], pliC: [-765, 440, 5.4, -40, 0, 0, -50],
  jefesP: [0, 900, 3.7, -100, 20, 380, -66], jefesPC: [0, 900, 5.2, -126, -60, 430, -110], trae: (t, P) => [lerp(-835, -850, sm(P.u)), 470, 2.25, -84, 60, 0, -100],
  monton: (t, P) => [-868, 480, lerp(2.9, 2.0, sm(P.u)), lerp(-80, -112, sm(P.u)), 60, lerp(80, -60, sm(P.u)), -110], brilla: [-880, 470, 2.4, -66, 50, 0, -150], general: [-120, 900, .62, -240, 80, -1100, -760],
  abre: [-880, 470, 1.9, -40, 50, -120, -190] };
const REL_COB_POS_SK = { general: .72 };
function relTunelSK(t, t0, dur) { tabCaidaSK(t, t0, { dur }); const a = t - t0, k = lerp(1.3, 2.6, clamp(a / 1.4)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0));
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + j) + j * 2; relMonSK(put, t, null, id, { x: 420 * Math.cos(ang), z: 1000 + j, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.6 + j, sombra: false, pos: false }); }
  relSkiSK(put, t, null, { x: Math.sin(a * 2) * 90, z: 1002, anim: 'patalea', y: -150 * k * .5 - 30, k, rot: a * 2.2, sombra: false, pos: false }); flush(); }
function scenePagaSK(t) { const C = SKCOB, P = relPlanoSK(t, relCobPlanosSK()), n = P.n; SHX = 0; SHY = 0; const Q = REL_SK.monton, M = Q.montana;
  if (n === 'ojo') { if (typeof casPraderaSK === 'function' && typeof CAS_ENC_SK !== 'undefined') { camSet(casCamSK(CAS_ENC_SK.pradera.ojo)); casPraderaSK(put, t, { dia: 1, cierra: C.durmiente + .9, items: () => { } }); } else fill('#000'); }
  else if (n === 'tunel') relTunelSK(t, C.caen + 1.1, C.END - C.caen - 1.1);
  else { const giro = relGiroSK(t), st = relEstCobSK(t), cae = C.caen + .45, out = {};
    const cam = relCamSK(t, P, REL_COB_CAM_SK, { tiembla: relEnSK(t, C.caen, C.caen + 1.1) ? 3 : relEnSK(t, C.brilla, C.durmiente) ? .6 : 0 }); camSet(cam); REL_X_SK.cull = REL_CULL_SK[n] || (n === 'general' || n === 'abre' ? null : [-1, 0]);
    const lz = typeof jugPlacaLienzoSK === 'function' ? jugPlacaLienzoSK(0) : undefined;
    relConGloSK(() => tabRellanoSK(put, t, { giro, mec: 1, dia: 1, papel: 2, boca: [-9000, 0, 1740], placaLz: lz, items: (put_, tt, D) => {
      if (n !== 'general') relTelonBaileSK(put_, tt, n !== 'jefesP' && n !== 'jefesPC');
      const B = tabBrillaSK(put_, tt, { x: M[0] - 20, z: M[1] - 50, R: 260, col: [70, 168, 104], brilla: C.brilla, abre: C.caen, durAbre: .6, cae, quedan: [[Q.ski[0], Q.ski[1], 40], [Q.pliego[0], Q.pliego[1], 30], [Q.brusca[0], Q.brusca[1], 46]] }); out.B = B;
      const yc = tt > cae ? -.5 * 1500 * (tt - cae) * (tt - cae) : 0, ycM = tt > C.caen + .2 ? -.5 * 1500 * Math.pow(tt - C.caen - .2, 2) : 0;
      relEjercitosSK(put_, tt, D, 1); relJefesSK(put_, tt, D, 1); relLlaveCerraduraSK(put_, tt, 6 * PI + (tt - SKREL.musica) * .6, 0);
      if (typeof jugMontanaSK === 'function' && tt >= C.saco1) jugMontanaSK(put_, tt, M[0], M[1], { ...D.opcSK(M[0], M[1]), y: ycM, n: typeof sacosSK === 'function' ? sacosSK(tt) : 0, sombra: ycM === 0 });
      relTraenSK(put_, tt, D);
      const sk = { ...st.ski }; if (yc) { sk.y = yc; sk.anim = 'patalea'; delete sk.i; sk.sombra = false; } out.ski = relSkiSK(put_, tt, D, sk);
      const pq = { ...st.pliego }; if (yc) { pq.y = yc; pq.anim = 'cerrado'; pq.sombra = false; } out.pli = relMonSK(put_, tt, D, 'pliego', pq);
      const bq = { ...st.brusca }; if (yc) { bq.y = yc * 1.05; bq.sombra = false; } relMonSK(put_, tt, D, 'brusca', bq);
      if (typeof tabLluviaSK === 'function') tabLluviaSK(put_, tt, { t0: C.caen - .2, x0: -1400, x1: -400, z0: 250, z1: 750, techo: 900, n: 60, suelo: null, sem: 3 }); } }), REL_CORTOS_SK.includes(n) ? .3 : .6);
    /* la luz verde de abajo, en la cara (barato: un degradado) */
    const kb = out.B ? out.B.k : 0; if (kb > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .6); g.addColorStop(0, `rgba(70,220,130,${.13 * kb})`); g.addColorStop(1, 'rgba(120,255,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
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
    if (id === 'ski') relSkiSK(put, t, null, { x, z: 1000, anim: 'patalea', y, k, rot, sombra: false, pos: false });
    else relMonSK(put, t, null, id, { x, z: 1000 + d, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y, k: k * .9, rot: -rot, sombra: false, pos: false }); }
  flush(); }
function relSalAterrizaSK(t) { return SKSAL.aterrizan + .45; }
function relEstSalSK(t) { const Z = SKSAL, Q = REL_SAL_SK, ta = relSalAterrizaSK(t), y0 = ta - t > 0 ? Math.min(900, 2400 * (ta - t) * (ta - t)) : 0, st = {};
  const s = { x: Q.ski[0], z: Q.ski[1], dir: 1, anim: 'reposo', y: y0 };
  if (t < ta) { s.anim = 'patalea'; s.sombra = false; } else if (t < ta + .9) { s.anim = 'levantarse'; s.t0 = ta; s.una = true; }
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
  aterrizan: [-225, 1470, 2.5, -78, 70, 760, -64], yunque: TAB_ENC_SK.forja.yunque, forjaG: (t, P) => { const c = TAB_ENC_SK.forja.general.slice(); c[2] *= lerp(1.9, 1.35, sm(P.u)); c[0] = lerp(-200, c[0], sm(P.u)); return c; }, brann: TAB_ENC_SK.forja.brann,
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
    tabForjaSK(put, t, { ...relForjaSK(t), brann: kB, calor: .86 + .14 * kB, items: (put_, tt, D) => { relCenizaSK(put_, tt, ta);
      put_(1900, () => { const g0 = relGloOrigSK || tabGloSK; g0(-250, -120, 1899, 520, [255, 112, 44], .5 * (1 - .6 * kB), 1.2); });   /* el resplandor de la fragua detrás de los tres: que se les vea llegar */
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
      papel: [r(L.papel + .4), r(L.papel + 1.4)], gurruno: r(L.papel + 1.95), placa: r(L.papel + 2.0), carrera: [r(L.ariete), r(L.ariete + 1.4)], clonc: r(L.ariete + 1.4),
      giras: [r(L.gira1 + 1.1), r(L.gira2 + 1.1), r(L.gira3 + 1.1)], tapas: [r(L.musica), r(L.musica + 1.4)], musica: r(L.musica), clic: r(L.clic), gira: r(L.gira), parejas: [r(L.gira + .1), r(L.gira + 2.1)], bailan: r(L.bailan) },
    SKCOB: { senas: [r(C.sena), r(C.sena2)], sacos: relSacosTSK().map(r), brilla: r(C.brilla), ojo: r(C.durmiente + .9), abre: r(C.caen), caen: r(C.caen + .45), tunel: [r(C.caen + 1.1), r(C.END)] },
    SKSAL: { llena: r(Z.frasco - .1), escribe: [r(Z.frasco + .5), r(Z.frasco + 2.7)], pasan: [r(Z.pelusa + .05), r(Z.pelusa + .95)], aterriza: r(Z.aterrizan + .45), compas: { bpm: 100, t0: r(Z.martillos) }, golpes,
      silueta: [r(Z.silueta - .2), r(Z.silueta + 1.3)], brann: r(Z.brann) },
    SKFIN: { losa: r(F.piedra), martillo: r(F.martillo) } }; }

LOAD_SK.push(['El rellano…', () => { REL_REL_K_SK = REL_COB_K_SK = REL_SAL_K_SK = null; try { relLosaPintaSK(); } catch (e) { }
  const P0 = POS; for (const t of [SKREL.ejercitos + 1, SKREL.paran + 2, SKREL.placa + 1, SKREL.gira + 3, SKCOB.montana + 1, SKCOB.durmiente + .5, SKSAL.frasco + .5, SKSAL.pelusa + .3, SKSAL.silueta + .5, SKFIN.piedra + .2]) {
    try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
