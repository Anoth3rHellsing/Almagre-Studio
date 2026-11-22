/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · LA FUENTE y UN DEDO DE TALLO (agente E)
   sceneFuenteMT (MTFUE): Ciudad Rejilla, martes, la una y media de la noche: llueve. La parada vacía; Blas, bajo la marquesina. Llega el siete,
     frena, abre la puerta: no baja nadie. En el escalón (a 44 cm: a Blas, que mide 56, le queda a la altura de la cabeza), una fuente tapada con
     un paño de cuadros rojos y dos papeles. «¿Es para mí?» La nota de Rosa: «No preguntes. Come.» Levanta el paño: seis torrijas doradas. El
     mordisco, en plano corto: ojos como platos, luego colorado. «Ayer era una piedra.» Se va con la fuente en alto; el siete se va.
   sceneTalloMT (MTTOR): la planta 100, las dos. Blas llega con la fuente (y la boca llena) y la deja en la moqueta; el vaso sigue en la mesa
     (75 cm: más alta que él): salta, lo coge y lo baja a la moqueta. La megafonía registra torrijas. Blas le pone una torrija en su plato delante
     a la Copia; ella empieza a devolverla con la esquina (tac)… y se para: «Gracias, Rosa.» La nota de Carmen. EN BIES: 45° · ESQUINA:
     DISPONIBLE. El corte: Blas sujeta el clavel fuera del vaso y ella baja la esquina de canto: ¡tac!, cae un dedo de tallo; el cabo, en bies,
     de cerca. AGUA: 9 %. «¿Dónde hay agua a las dos de la mañana?» El ventanal, lloviendo. «...Menos una.» Blas coge el vaso.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MT, de 65_musica.js, leídos al dibujar) o, si no está, las mismas
   cuentas desde las marcas. Lo de otros módulos se llama con guarda. Las ayudas de este archivo empiezan por «fue» (las comunes y la parada)
   y por «tor» (la planta 100).
   EL COLOR: los decorados de B pintan, aplican el gris y repintan en color lo que la escena les da en `color(put_)`, que pinta en el acto y
   queda por delante de todo lo gris. Aquí lo que se repinta (la fuente, las torrijas, el vaso, los pétalos, el tallito) se ordena por z y se
   recorta la caja de Blas cuando él, gris, está delante (fueSinMT): así no le pinta encima.
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de la tabla de la música, SON_MT[escena][clave], o el de reserva */
const fueSonMT = (esc, k, def) => { const Z = typeof SON_MT !== 'undefined' && SON_MT ? SON_MT : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const fueR2MT = v => Math.round(v * 100) / 100;
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara, con un empuje lento hasta el corte siguiente */
function fueCorteMT(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
const fuePushMT = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
const fueCamMT = (t, P, C) => fuePushMT(C[P.n], lerp(1, P.k, seg(t, P.a, P.b)));
/* un recorrido: K = [[t, x, z], …] → { x, z, mueve, dir } (suave entre cada dos puntos) */
function fueRutaMT(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0 }; }
/* BLAS (blasMT, de 10_becario.js) o, de reserva, el sprite de la película anterior. Devuelve { x, y, mano, cabo, … } */
function fueBlasMT(put_, t, f, x, z, o = {}) { if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o);
  const y = o.y ?? 0, R = { x, y, mano: [x + (o.flip ? 17 : -17), y + 24, z - 2], cabo: null, cosa: null }; if (o.capa === 'color') return R;
  if (typeof blasNC === 'function') blasNC(put_, t, { ...(f || {}), ...((o.anda ?? 0) > 0 && typeof andarTP === 'function' ? andarTP(t, .3) : {}) }, x, z, { y, flip: o.flip });
  return R; }
/* dónde quedan su mano y el cabo de lo que lleva, sin pintar nada */
const fueDondeMT = (t, x, z, o) => typeof blasMT === 'function' ? blasMT(() => {}, t, {}, x, z, o) : { x, y: 0, mano: [x + (o.flip ? 17 : -17), 24, z - 2], cabo: [x + (o.flip ? 17 : -17), 12, z - 2] };
/* LA COPIA (copiaMT, de 10_becario.js) o copiaCV sin lo nuevo */
function fueCopiaMT(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o); if (o.capa === 'color') return null;
  const { corta, en, capa, ...r } = o; return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, r) : null; }
/* repinta f() recortando las cajas de quien está delante y en gris. cajas = [[x0, x1, y0, y1, z]…] en el mundo (y, la altura) */
function fueSinMT(cajas, f) { const L = (cajas || []).filter(c => c && c[4] - CAM.z >= 15);
  ctx.save(); if (L.length) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, H);
    for (const [x0, x1, y0, y1, z] of L) { const a = toPx(PJ(x0, -y1, z)), b = toPx(PJ(x1, -y0, z)); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.clip('evenodd'); T0(); }
  try { f(); } finally { ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
/* la caja de Blas (en el mundo) para recortarla: el cartón y la flor de la diadema (los brazos en alto son dos tiras: no se recortan, o lo que
   tiene entre las manos se quedaría gris) */
const fueCajaBlasMT = (x, y, z) => [x - 23, x + 23, y + 1, y + 61, z];
/* la lista de lo que se repinta en color, de lejos a cerca, recortando a Blas si está delante: L = [[z, f]…] */
function fueColorMT(L, B) { L.sort((a, b) => b[0] - a[0]).forEach(([z, f]) => fueSinMT(B && B[4] < z - .5 ? [B] : null, f)); }
/* EL RUBOR de Blas, en color (el gris se lo apagaría): las celdas de sus mejillas (las del sprite: columnas 6…8 y 25…27, filas 16 y 17), en el mundo */
function fueRuborMT(x, y, z, flip, a) { if (a <= .01 || z - CAM.z < 15) return; const B = typeof BEC_MT !== 'undefined' ? BEC_MT : { CM: 1.65, PIE: 16.5, NF: 38 }, sx = flip ? -1 : 1, X = c => x + (c - B.PIE) * sx * B.CM, Y = r => y + (B.NF - r) * B.CM;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(234,112,124,${.85 * clamp(a)})`;
  for (const c0 of [6, 25]) { const p = toPx(PJ(X(c0), -Y(16), z)), q = toPx(PJ(X(c0 + 3), -Y(18), z)), x0 = Math.round(Math.min(p[0], q[0])), x1 = Math.round(Math.max(p[0], q[0])); ctx.fillRect(x0, Math.round(p[1]), x1 - x0, Math.round(q[1]) - Math.round(p[1])); }
  ctx.restore(); T0(); }
/* la fuente de Rosa y la torrija: fuenteMT / torrijaMT (25_cosas.js) o, de reserva, las torrijas de «Un pato nunca es suficiente» */
function fueFuenteMT(x, y, z, o = {}) { if (typeof fuenteMT === 'function') return fuenteMT(x, y, z, o); if (typeof torrijasCV === 'function' && (o.pano ?? 0) < .5) torrijasCV(x, y + 2, z, { n: o.n ?? 6 }); return null; }
function fueTorrijaMT(x, y, z, o = {}) { if (typeof torrijaMT === 'function') return torrijaMT(x, y, z, o); return null; }
/* un letrero de la Copia (letreroNC, de la película anterior) */
function fueLetreroMT(t, o) { if (typeof letreroNC === 'function') letreroNC(t, o); }

/* =====================================================================
   LA FUENTE · la parada de Rejilla, martes a la una y media de la noche, lloviendo
   Planos: la parada vacía (Blas bajo la marquesina) · el siete llega y frena; abre: nadie; Blas va a la puerta · Blas y el escalón: «¿Es para
   mí?» · la nota de Rosa (Blas, a la derecha: la lee) · EL ESCALÓN: el paño se levanta: seis torrijas · EL MORDISCO (plano corto) ·
   la calle: se va con la fuente en alto; el siete se va.
   ===================================================================== */
/* BLAS: bajo la marquesina (MTV.PARADA.blas) y, junto a la puerta, PUERTA (dx respecto a la puerta del siete, z): a la izquierda del escalón y por
   detrás del poste de la marquesina (x 1614); SALE: hacia dónde se va (dx, z respecto a PUERTA) */
const FUE_MT = { PUERTA: [-30, 752], SALE: [-560, -40], NOTA: { x: .29, y: .45, k: .8 } };
let FUE_T_MT = null;
function fueTiemposMT() { if (FUE_T_MT) return FUE_T_MT; const S = MTFUE, r2 = fueR2MT, G = (k, d) => fueSonMT('MTFUE', k, d), muerde = G('muerde', r2(S.muerde + 1));
  return FUE_T_MT = { busLlega: G('busLlega', r2(S.llega - 1.4)), frena: G('frena', r2(S.llega + 1.9)), puerta: G('puerta', r2(S.puerta + .3)), nota: G('nota', r2(S.nota + .3)), pano: G('pano', r2(S.destapa + .5)),
    doradas: G('doradas', r2(S.destapa + .95)), muerde, mastica: G('mastica', [.55, .95, 1.35, 1.75, 2.15].map(d => r2(muerde + d))), busSale: G('busSale', r2(S.sube + .2)), pasos: G('pasos', r2(S.sube + .3)) }; }
function sceneFuenteMT(t) { T_TP = t; SOL.on = 0; const S = MTFUE, T = fueTiemposMT(), Q = FUE_MT, PV = MTV.PARADA, B = typeof REJ_MT !== 'undefined' ? REJ_MT.BUS : { z: 820, puerta: PV.puerta[0] };
  const ex = B.puerta, ez = B.z - 2, ey = 44, [b0x, b0z] = PV.blas, bpx = ex + Q.PUERTA[0], bpz = Q.PUERTA[1], tCoge = S.sube - .05, mFin = T.mastica[T.mastica.length - 1];
  /* ----- el siete: llega frenando, abre, espera y se va ----- */
  const llega = seg(t, T.busLlega + .55, T.frena), abre = sm(seg(t, T.puerta - .15, T.puerta + .45)), cierra = sm(seg(t, T.busSale - .55, T.busSale - .1)), sale = seg(t, T.busSale, T.busSale + 3.4), puerta = abre * (1 - cierra);
  /* ----- Blas: espera mirando de donde viene el siete; cuando para, se vuelve; va a la puerta; coge la fuente y se va ----- */
  const ida = fueRutaMT(t, [[T.puerta + .75, b0x, b0z], [S.p434 + .35, bpx, bpz]]), vuelta = fueRutaMT(t, [[S.sube + .1, bpx, bpz], [S.END + .4, bpx + Q.SALE[0], bpz + Q.SALE[1]]]), seVa = t >= tCoge, RB0 = seVa ? vuelta : ida;
  const bx = RB0.x, bz = RB0.z, flip = seVa ? false : t >= T.frena - .3;
  const conTorrija = t >= S.muerde - .3 && !seVa, mu = conTorrija ? seg(t, T.muerde - .5, T.muerde + .5) : 0, mordida = t >= T.muerde ? 1 : 0;
  const come = seVa ? 1 : t >= T.muerde && t < mFin + .35 ? 1 : 0;
  const fB = { wide: win(t, T.puerta + .25, S.p434 - .2) || win(t, S.come - .1, S.comeE) || win(t, T.muerde - .05, S.puntos - .15), blush: win(t, S.puntos - .15, S.piedraE + .4), happy: win(t, S.piedra - .05, S.END) };
  const rubor = pulsoTP(t, S.puntos - .1, S.piedraE + .4, .5, .4);
  const oB = seVa ? { flip, anda: 1, lleva: 'fuente', alza: 1, come, llevaO: { n: 5, pano: 0, panoLado: 1, notas: 1 } }
    : { flip, anda: RB0.mueve ? 1 : 0, ...(conTorrija ? { lleva: 'torrija', muerde: mu > 0 && mu < 1 ? mu : undefined, come, lado: .7, llevaO: { mordida } } : {}) };
  /* ----- la fuente en el escalón ----- */
  const pano = 1 - seg(t, T.pano - .15, T.pano + .15), oF = { n: t >= S.muerde - .3 ? 5 : 6, pano, panoLado: pano < .02 ? 1 : 0, notas: t >= T.nota - .25 ? 1 : 2, t };
  const hayF = puerta > .05 && !seVa, aF = clamp(puerta * 1.6);
  /* ----- los planos ----- */
  const C = { gen: cEnc(1500, 700, 1.25, -150, 0, 60, -150), llega: cEnc(1530, 700, 2.0, -110, 0, 150, -130), dos: cEncXCB(bpx + 18, bpz, 4.8, -44, 70, bpx + 18, bpz - 430, -64),
    nota: cEncXCB(bpx - 58, bpz, 5.4, -30, 80, bpx - 58, bpz - 420, -50), escalon: cEncXCB(ex + 4, ez, 8, -50, 40, ex + 4, ez - 380, -64),
    muerde: cEncXCB(bpx + 4, bpz, 10, -34, 150, bpx + 4, bpz - 380, -50), sale: cEncXCB(bx - 50, bz, 4.0, -45, 90, bx - 50, bz - 440, -70) };
  const P = fueCorteMT(t, [[S.A, 'gen', 1.04], [S.llega - .3, 'llega', 1.03], [S.p434 - .12, 'dos', 1.03], [S.nota - .05, 'nota', 1.02], [S.destapa - .1, 'escalon', 1.04], [S.muerde - .3, 'muerde', 1.05], [tCoge, 'sale', 1.0]]);
  camSet(fueCamMT(t, P, C)); fill('#000');
  const blas = (put_, capa) => fueBlasMT(put_, t, fB, bx, bz, { ...oB, ...(capa ? { capa } : {}) });
  const fuente = G => fueFuenteMT(G ? G.puerta : ex, ey, G ? G.z - 2 : ez, { ...oF, a: aF });
  if (typeof paradaMT === 'function') {
    paradaMT(t, { bus: { llega, sale, puerta, luces: 1, dentro: .62, encima: G => { if (hayF) fuente(G); } }, letrero: '7  REJILLA', lluvia: 1,
      items: put_ => blas(put_),
      color: () => { const L = []; if (hayF) L.push([ez, () => fuente(null)]); L.push([bz - 2, () => blas((z, f) => f(), 'color')]); fueColorMT(L, fueCajaBlasMT(bx, 0, bz)); fueRuborMT(bx, 0, bz, flip, rubor); } });
    postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.parada ? TONO_MT.parada : { tone: [214, 220, 244], vig: .55 }); }
  else { /* de reserva: la calle de Rejilla con lluvia, Blas y la fuente */
    if (typeof drawRJ === 'function') drawRJ(t, { night: 1, power: .6, cars: false, walkers: false, wet: .7, rain: 1, bill2: 'no', items: put_ => { blas(put_); if (hayF) put_(ez, () => fuente(null)); } });
    postFx(t, { tone: [214, 220, 244], vig: .55 }); }
  /* ----- la nota de Rosa (Blas la lee: él, a la derecha) ----- */
  { const a = pulsoTP(t, T.nota, S.comeE + .45, .3, .35); if (a > 0 && typeof notaPantMT === 'function') notaPantMT(t, { de: 'rosa', t0: T.nota, a, x: Q.NOTA.x, y: Q.NOTA.y, k: Q.NOTA.k, velo: .3 }); }
  /* las cajas de diálogo: Blas, abajo cuando está la nota (arriba la taparía) */
  if (P.n === 'nota') POS.blas = 0;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - .9, S.END - .06)); }

/* =====================================================================
   UN DEDO DE TALLO · la planta 100, martes a las dos de la mañana
   Planos: la sala (Blas llega con la fuente, masticando, y la deja en la moqueta) · la mesa: el vaso, arriba; Blas salta y lo coge · lo baja ·
   Blas y el vaso («Torrija.» «Me he comido dos.») · los tres («Torrija: consta. Dos.») · Blas · LA FUENTE («Hoy es idéntico.») · Blas y la Copia:
   la torrija en su plato; ella empieza a devolverla (tac)… y se para · LA COPIA: «Gracias, Rosa.» · los dos · Blas · la Copia (el eco) · Blas ·
   la nota de Carmen (Blas, a la derecha) · Blas · la Copia: EN BIES: 45° · ESQUINA: DISPONIBLE · EL CORTE: ¡tac! · EL CABO, EN BIES (de cerca) ·
   EL VASO: AGUA: 9 % · Blas · los tres · Blas · EL VENTANAL, LLOVIENDO · Blas · los tres · Blas · Blas, de cerca: «...Menos una.» · coge el vaso.
   ===================================================================== */
/* Sitios (leídos al dibujar de MTV.CIEN): Blas descansa en MTV.CIEN.suelo.blas, junto a la fuente; el vaso, la fuente y la Copia, en los suyos.
   BAJA: dónde deja Blas el vaso (dx respecto al vaso: lo suelta con la mano derecha, que le queda 25 cm a su derecha; ahí se queda después del corte, junto al vaso); SALTO: debajo del vaso de
   la mesa (dx respecto a él, z: delante del canto, que a esa x está en z 669); OFRECE: junto a la Copia para dejarle el plato (dx, dz respecto a
   ella); PLATO: dónde queda el plato (dx, dz respecto a la Copia: delante de su esquina de abajo); CORTA: Blas con el clavel en la mano (dx, dz
   respecto al vaso); ENTRA: por dónde llega (dx, dz respecto a la fuente); PET: los dos pétalos que se quedan en la mesa (dx respecto al vaso de
   la mesa); EN: dónde da la esquina (respecto al cabo) */
const TOR_MT = { BAJA: -25, SALTO: [0, 652], OFRECE: [-74, -3], PLATO: [-48, -8], CORTA: [22, 18], ENTRA: [-150, 12], PET: 8.5, EN: [.6, 3.6], 
  LETRERO: ['EN BIES: 45°', 'ESQUINA: DISPONIBLE'], CLAVEL: { nivel: .09, mustio: .55, petalos: 2 } };
let TOR_T_MT = null;
function torTiemposMT() { if (TOR_T_MT) return TOR_T_MT; const S = MTTOR, r2 = fueR2MT, G = (k, d) => fueSonMT('MTTOR', k, d), bies = G('bies', [r2(S.bies + .3), r2(S.bies + 1.3)]);
  return TOR_T_MT = { ascensor: G('ascensor', r2(S.cien - .1)), fuente: G('fuente', r2(S.cien + .75)), ofrece: G('ofrece', r2(S.ofrece + .7)), tacPara: G('tacPara', r2(S.ofrece + 1.7)), nota: G('nota', r2(S.carmen + .3)),
    bies: [bies[0], bies[1] ?? r2(bies[0] + 1)], canto: G('canto', r2(S.corta + .5)), corta: G('corta', r2(S.corta + 1.5)), tallito: G('tallito', r2(S.corta + 1.95)), vaso: G('vaso', r2(S.vaso + .35)), idea: G('idea', r2(S.idea + .5)) }; }
/* lleva algo de a a b ([x, altura, z]) entre t0 y t1: sube o baja por una curva (lo que se posa cae al final) */
function torLlevaMT(t, t0, t1, a, b) { const u = seg(t, t0, t1), e = sm(u), baja = b[1] < a[1]; return [lerp(a[0], b[0], e), lerp(a[1], b[1], baja ? u * u : 1 - (1 - u) * (1 - u)), lerp(a[2], b[2], e)]; }
function sceneTalloMT(t) { T_TP = t; SOL.on = 0; const S = MTTOR, T = torTiemposMT(), Q = TOR_MT, V = MTV.CIEN, SU = V.suelo, M = typeof CLB !== 'undefined' ? CLB.MESA : { x: 380, z: 760, r: 110, top: -75 }, top = -M.top;
  const [vx, vz] = SU.vaso, [fx, fz] = SU.fuente, [cx, cz] = SU.copia, [rx, rz] = SU.blas, [mx, mz] = V.vasoMesa, kx = vx + Q.CORTA[0], kz = vz + Q.CORTA[1];
  /* ----- los instantes ----- */
  const tLlega = T.fuente - .45, tSalto = S.alimento + 1.15, tApex = tSalto + .35, tSuelo = S.alimento + 3.5, tOfr0 = S.ayernoconsta + 1.7, tPlato = T.ofrece, tCorta0 = T.corta - 1.02, tCorta1 = tCorta0 + 2.04;
  const tAndaK = S.p436 + .3, tCoge = S.p436 + 2.15, tCabo = tCorta1 + .65, tDeja = S.vaso - .9, tLev = S.menosunaE - .1;
  /* ----- Blas: dónde está ----- */
  const ruta = fueRutaMT(t, [[S.A, fx + Q.ENTRA[0], fz + Q.ENTRA[1]], [tLlega, fx - 8, fz + 12], [S.alimento - .1, fx - 8, fz + 12], [tSalto - .1, mx + Q.SALTO[0], Q.SALTO[1]], [tApex + .45, mx + Q.SALTO[0], Q.SALTO[1]],
    [tSuelo - .4, vx + Q.BAJA, vz + 2], [tSuelo + .1, vx + Q.BAJA, vz + 2], [S.torrija - .1, rx, rz], [tOfr0 + .05, rx, rz], [tPlato - .3, cx + Q.OFRECE[0], cz + Q.OFRECE[1]], [S.rosanoconsta + .1, cx + Q.OFRECE[0], cz + Q.OFRECE[1]], [S.rosanoconsta + 1.4, rx, rz],
    [tAndaK, rx, rz], [tCoge - .35, kx, kz], [tCorta1 + .05, kx, kz], [tCabo - .1, vx + Q.BAJA, vz + 2]]);
  const bx = ruta.x, bz = ruta.z, salta = seg(t, tSalto, tSalto + .7), enSalto = salta > 0 && salta < 1;
  /* lo que lleva: la fuente (y la posa), el vaso (de la mesa, y al final), el plato con la torrija (y lo posa), el clavel (lo saca del vaso, y lo vuelve a meter) */
  const conFuente = t < T.fuente, conVaso = (t >= tApex && t < tSuelo) || t >= tLev, conPlato = t >= tOfr0 && t < tPlato, conClavel = t >= tCoge && t < tDeja, cortado = t >= T.corta;
  const alzaFuente = 1 - sm(seg(t, tLlega - .45, tLlega)), alzaVaso = t < tSuelo ? 1 - sm(seg(t, tSuelo - .5, tSuelo - .1)) * .8 : .25 * sm(seg(t, tLev + .3, tLev + .8));
  const clO = { tallo: cortado ? .8 : 1, mustio: Q.CLAVEL.mustio, petalos: Q.CLAVEL.petalos, agarra: cortado ? 7.6 : 12 };
  const vasoO = { ...Q.CLAVEL, tallo: t >= tDeja ? .8 : 1, t };
  const fuO = { n: t < tOfr0 ? 4 : 3, pano: 0, panoLado: 1, notas: t >= T.nota - .25 ? 0 : 1, t };
  /* antes de saltar ya estira los brazos hacia el vaso (vacíos: el vaso le llega a las manos en lo alto del salto, al corte) */
  const estira = t >= tSalto - .4 && t < tApex ? sm(seg(t, tSalto - .4, tSalto + .05)) : 0;
  const oB = conFuente ? { lleva: 'fuente', alza: alzaFuente, llevaO: { ...fuO, a: t >= tLlega ? 0 : 1 } }
    : estira > 0 ? { lleva: 'vaso', alza: estira, llevaO: { a: 0 } }
    : conVaso ? { lleva: 'vaso', alza: alzaVaso, llevaO: { ...vasoO, a: t >= tLev && t < tLev + .3 ? 0 : 1 } }
    : conPlato ? { lleva: 'torrija', llevaO: { plato: true, a: t >= tPlato - .35 ? 0 : 1 } }
    : conClavel ? { lleva: 'clavel', llevaO: { ...clO, a: t < tCoge + .3 ? 0 : 1 } } : {};
  const fB = { happy: win(t, S.torrija - .1, S.doscomidasE + .2) || t < S.alimento, wide: win(t, S.p435, S.p435E + .2) || win(t, S.p436, S.p436E + .2) || win(t, T.corta - .05, T.corta + 1.2) || win(t, T.idea - .05, S.END),
    sad: win(t, S.aguanueva - .1, S.aguanuevaE + .3) || win(t, S.noseabren - .1, S.noseabrenE + .3) };
  const come = t < S.alimento + .4 ? 1 : 0, rotB = .1 * pulsoTP(t, S.idea - .1, T.idea + .3, .4, .4);
  const OB = { flip: true, anda: ruta.mueve && !enSalto ? 1 : 0, ...(enSalto ? { salta, saltaAlto: 18 } : {}), come, ...(rotB ? { rot: rotB } : {}), ...oB };
  const RB0 = fueDondeMT(t, bx, bz, OB), manoB = RB0 && RB0.mano ? RB0.mano : [bx + 25, 21, bz - 2], caboB = RB0 && RB0.cabo ? RB0.cabo : [manoB[0], manoB[1] - 12, manoB[2]];
  /* ----- dónde están la fuente, el plato y lo que pasa de una mano al suelo ----- */
  const hayFuente = t >= tLlega, fPos = torLlevaMT(t, tLlega, T.fuente, [manoB[0], manoB[1], manoB[2]], [fx, 0, fz]);
  const plX = cx + Q.PLATO[0], plZ = cz + Q.PLATO[1], empujado = 2.4 * sm(seg(t, T.tacPara - .04, T.tacPara + .12));
  const hayPlato = t >= tPlato - .35, pPos = t >= tPlato ? [plX - empujado, 0, plZ] : torLlevaMT(t, tPlato - .35, tPlato, manoB, [plX, 0, plZ]);
  const empuja = t < T.tacPara - .55 ? 0 : t < T.tacPara ? .45 * sm(seg(t, T.tacPara - .55, T.tacPara)) : t < S.gracias - .15 ? .45 : .45 * (1 - sm(seg(t, S.gracias - .15, S.gracias + .9)));
  const vasoDonde = t < tApex ? 'mesa' : conVaso ? null : 'suelo', vasoLev = t >= tLev && t < tLev + .3, vPos = vasoLev ? torLlevaMT(t, tLev, tLev + .3, [vx, 0, vz], manoB) : null;
  /* el clavel, del vaso a la mano y de la mano al vaso (el cabo: en el vaso, a 1 cm del fondo) */
  const sinClavel = t >= tCoge && t < tDeja + .4, enVuelo = (t >= tCoge && t < tCoge + .3) || (t >= tDeja && t < tDeja + .4);
  /* al volver, el cabo entra en el vaso por detrás de su cristal (z + .5): se ve dentro, a través del vidrio y del agua */
  const caboV = fueDondeMT(tDeja, vx + Q.BAJA, vz + 2, { flip: true, lleva: 'clavel', llevaO: { ...clO, tallo: .8, agarra: 7.6 } }), cV = caboV && caboV.cabo ? caboV.cabo : [vx, 13, vz];
  const clPos = !enVuelo ? null : t < tCoge + .3 ? torLlevaMT(t, tCoge, tCoge + .3, [vx, 1, vz], caboB) : torLlevaMT(t, tDeja, tDeja + .4, [cV[0], cV[1], vz + .5], [vx, 1, vz + .5]);
  /* ----- el corte ----- */
  const corta = t >= tCorta0 && t < tCorta1 ? (t - tCorta0) / (tCorta1 - tCorta0) : null;
  /* el dedo de tallo: se queda un instante en el aire y cae, con su sonido */
  let dedoDe = null; if (t >= T.corta) { const R0 = fueDondeMT(T.corta, kx, kz, { flip: true, lleva: 'clavel', llevaO: { ...clO, agarra: 12, tallo: 1 } }); if (R0 && R0.cabo) dedoDe = [R0.cabo[0], R0.cabo[1] + 2, R0.cabo[2] - 1]; }
  const dedoT0 = dedoDe ? Math.max(T.corta + .05, T.tallito - Math.sqrt(2 * Math.max(.5, dedoDe[1]) / 620)) : 0;
  /* ----- las cámaras ----- */
  const C = { gen: cEncXCB(405, 690, 3.3, -38, 150, 405, 170, -82), salto: cEncXCB(mx - 77, Q.SALTO[1], 6.0, -50, 60, mx - 77, Q.SALTO[1] - 400, -62), baja: cEncXCB(vx + 8, 600, 4.4, -40, 90, vx + 8, 170, -66),
    dos: cEncXCB(fx + 2, rz, 5.6, -28, 110, fx + 2, rz - 400, -46), tres: cEncXCB(430, 568, 4.2, -30, 90, 430, 140, -70), blasM: cEncXCB(bx - 10, bz, 8, -30, 150, bx - 10, bz - 400, -46),
    blasR: cEncXCB(rx - 52, rz, 6.4, -30, 110, rx - 52, rz - 400, -46), blasC: cEncXCB(bx + 4, bz, 10.5, -34, 160, bx + 4, bz - 380, -52), fuenteC: cEncXCB(fx + 30, fz, 13, -8, 40, fx + 30, fz - 230, -28),
    dosBC: cEncXCB(cx - 90, cz, 5.4, -30, 110, cx - 90, cz - 400, -50), copC: cEncXCB(cx - 30, cz, 7.4, -30, 130, cx - 30, cz - 380, -46),
    corte: cEncXCB(kx + 26, kz, 7.6, -24, 70, kx + 26, kz - 330, -38), cabo: cEncXCB(cV[0] + 2, vz, 28, -(cV[1] + 3), -190, cV[0] + 2, vz - 200, -(cV[1] + 3)),
    vasoC: cEncXCB(vx + 4, vz, 17, -12, 90, vx + 4, vz - 230, -40), ventanal: cEncXCB(640, 820, 3.4, -165, 0, 420, 320, -165) };
  const P = fueCorteMT(t, [[S.A, 'gen', 1.03], [S.alimento - .2, 'salto', 1.02], [tApex, 'baja', 1.02], [tSuelo, 'dos', 1.03], [S.registra - .1, 'tres', 1.03], [S.esayer - .12, 'blasM', 1.02], [S.ayernoconsta - .12, 'fuenteC', 1.05],
    [tOfr0, 'dosBC', 1.03], [S.gracias - .12, 'copC', 1.04], [S.rosanoconsta - .12, 'tres', 1.02], [S.p435 - .14, 'blasM', 1.03], [S.eco1 - .12, 'copC', 1.04], [S.devuelve - .12, 'blasM', 1.02], [S.carmen - .1, 'blasR', 1.03],
    [S.p436 - .14, 'tres', 1.03], [S.biesnoconsta - .12, 'copC', 1.05], [S.corta - .1, 'corte', 1.02], [tCabo, 'cabo', 1.04], [S.vaso - .1, 'vasoC', 1.03], [S.aguanueva - .12, 'blasM', 1.02],
    [S.dispensador - .12, 'tres', 1.03], [S.p437 - .14, 'blasM', 1.03], [S.lluvia, 'ventanal', 1.05], [S.noseabren - .12, 'blasM', 1.02], [S.conservadas - .12, 'tres', 1.03], [S.nisale - .12, 'blasM', 1.02], [S.idea - .1, 'blasC', 1.05], [tLev - .25, 'dos', 1.02]]);
  camSet(fueCamMT(t, P, C)); fill('#000');
  const fino = P.n === 'vasoC' || P.n === 'cabo' || P.n === 'fuenteC' || P.n === 'corte' ? true : undefined;
  /* ----- lo que se pinta ----- */
  const enCorte = () => [caboB[0] + Q.EN[0], caboB[1] + Q.EN[1], caboB[2]];
  const blas = (put_, capa) => fueBlasMT(put_, t, fB, bx, bz, { ...OB, ...(conClavel ? { llevaO: { ...OB.llevaO, fino } } : {}), ...(capa ? { capa } : {}) });
  const copia = (put_, capa) => fueCopiaMT(put_, t, cx, cz, { flip: true, ...(empuja > 0 ? { empuja, alcance: 16 } : {}), ...(corta != null ? { corta, en: enCorte() } : {}), ...(capa ? { capa } : {}) });
  const fuente = () => { if (hayFuente) fueFuenteMT(fPos[0], fPos[1], fPos[2], fuO); };
  const plato = () => { if (hayPlato) fueTorrijaMT(pPos[0], pPos[1], pPos[2], { plato: true }); };
  const vasoL = () => { if (vPos && typeof vasoMT === 'function') vasoMT(vPos[0], vPos[1], vPos[2], { ...vasoO, fino }); };
  const clavelL = () => { if (clPos && typeof clavelMT === 'function') clavelMT(clPos[0], clPos[1], clPos[2], { ...clO, tallo: t >= tDeja ? .8 : 1, rot: t >= tDeja ? -.1 : 0, agarra: undefined, fino }); };
  const vasoSitio = vasoDonde === 'mesa' ? [mx, top, mz] : vasoDonde === 'suelo' ? [vx, 0, vz] : null, vasoCl = { ...vasoO, ...(sinClavel ? { clavel: false } : {}), fino: vasoDonde === 'suelo' ? fino : undefined };
  const vasoColor = () => { if (vasoSitio && typeof vasoMT === 'function') vasoMT(vasoSitio[0], vasoSitio[1], vasoSitio[2], vasoCl); };
  const petMesa = () => { if (typeof petalosMT === 'function') petalosMT(mx + Q.PET, top, mz - 1, 2); };
  const dedo = () => { if (dedoDe && typeof tallitoMT === 'function') tallitoMT(t, dedoT0, dedoDe[0], dedoDe[1], dedoDe[2], { antes: true }); };
  const items = put_ => { blas(put_); copia(put_);
    if (hayFuente) put_(fPos[2] - .5, fuente); if (hayPlato) put_(pPos[2] - .5, plato); if (vPos) put_(vPos[2] - .4, vasoL); if (clPos) put_(clPos[2] - .4, clavelL); };
  const color = () => { const L = [];
    if (vasoSitio) L.push([vasoSitio[2] - .4, vasoColor]); if (vasoDonde !== 'mesa') L.push([mz - 1.2, petMesa]); if (hayFuente) L.push([fPos[2] - .5, fuente]); if (hayPlato) L.push([pPos[2] - .5, plato]); if (vPos) L.push([vPos[2] - .4, vasoL]);
    if (clPos) L.push([clPos[2] - .4, clavelL]); if (dedoDe) L.push([dedoDe[2] - .2, dedo]); L.push([bz - 2, () => blas((z, f) => f(), 'color')]);
    fueColorMT(L, fueCajaBlasMT(bx, enSalto ? Math.sin(salta * PI) * 18 : 0, bz)); };
  if (typeof cienMT === 'function') cienMT(t, { vaso: vasoDonde || false, vasoColor: false, clavel: vasoCl, petalosMesa: vasoDonde === 'mesa' ? 2 : 0, lluvia: 1, items, color });
  else if (typeof cienNC === 'function') { cienNC(t, { mustio: .55, petalos: 2, gris: .9, items }); color(); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  /* ----- en pantalla ----- */
  /* la nota de Carmen (Blas, a la derecha, la lee) */
  { const a = pulsoTP(t, T.nota, S.leenotaE + .4, .3, .35); if (a > 0 && typeof notaPantMT === 'function') notaPantMT(t, { de: 'carmen', t0: T.nota, a, x: .3, y: .45, k: .8, velo: .3 }); }
  /* lo que ve la Copia: EN BIES: 45° · ESQUINA: DISPONIBLE (arriba a la izquierda: abajo está Blas, que llega con el clavel) */
  if (t >= T.bies[0] - .1 && t < S.corta - .1) fueLetreroMT(t, { lineas: [[T.bies[0], Q.LETRERO[0]], [T.bies[1], Q.LETRERO[1], 'ambar']], x: .06, y: .14, a: pulsoTP(t, T.bies[0] - .1, S.corta - .1, .12, .12), cursor: true, px: 36 });
  /* el vaso: AGUA: 9 % */
  if (P.n === 'vasoC' && typeof aguaMT === 'function') aguaMT(t, { t0: T.vaso, nivel: Q.CLAVEL.nivel, x: .6, y: .3, px: 42, a: pulsoTP(t, S.vaso - .1, S.aguanueva - .12, .1, .1) });
  /* las cajas de diálogo: la megafonía, arriba (el rótulo de la hora es estrecho: no se pisan), salvo en el plano del cabo, donde taparía la flor; Blas, abajo cuando está la nota */
  POS.megafonia = P.n === 'cabo' ? 0 : H; if (P.n === 'blasR') POS.blas = 0;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - .85, S.END - .06)); }
