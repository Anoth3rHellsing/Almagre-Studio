/* =====================================================================
   OPERACIÓN TÓNER · EL UMBRAL · YO ME MOJO · VOLVERÉ · EL CARTEL (agente G)
   sceneUmbralTN (TNEXP): el vestíbulo. Ramiro, escoltado por los dos becarios de la caja, cruza el arco: DUPLICADO · EXPULSADO. Al otro lado lo
     espera Don Próspero con su paraguas de bastón, encantado de tener compañía («Somos lo peor de esta ciudad»). Dentro, la Copia cruza hacia el
     ascensor (tac, tac: diecinueve) por detrás de Blas, Alba y Lina; «Esta es corta. ¿Por qué?»: un bocadillo de color. La Copia se para, se
     vuelve, y devuelve lo único que sabe: el mismo bocadillo, en gris. Los dos de la escolta. Y la cola entera: el vestíbulo lleno de «?». La
     megafonía se atasca, la barra del escáner le baja y le sube por la cartulina sin cambiar nada, y se va sin contestar: tac, tac, tac, el ascensor.
   sceneLluviaTN (TNLLU): la acera de enfrente bajo la lluvia. Próspero le tiende el paraguas; Lina, bajo el suyo; Dúplex y Alba, bajo la
     marquesina del portal. «Ha perdido». «Sí.» El lema de Dúplex, de frente y de espaldas. Ramiro se mira en un charco (entero y en color), da un
     paso y se mete: ¡CHOF! «Yo me mojo.»: su plano. Se sacude. «...Cuac». «Volveré»: la Torre bajo la lluvia, con la planta 100 encendida. El siete.
   sceneFinalTN (TNFIN): en la planta 30 un becario, subido a dos cajas de folios, le hace un agujerito al plástico de la ventana con el boli; en
     su mesa, la foto de la planta tiembla. En la planta 100, la Copia ante el ventanal, con la lluvia por fuera; la orden «OPERACIÓN TÓNER», sin
     firmar; junto al radiador se le levanta la esquina, la aprieta contra el cristal y vuelve a levantarse. «Volveré. ...Cuec». Negro, en seco.
   sceneCartelTN (TNCAR): dos tarjetas de fichar iguales, RAMIRO LAGOS VOLVERÁ: la de cartulina, mojada, y la gris, plastificada y compulsada.
     Con el golpe, a boli, debajo de la mojada: «(este se moja)».
   Todo es función de t. Los instantes de cada sonido son los de la música (SON_TN: se lee al dibujar, nunca en la carga) y, si falta una clave,
   las mismas cuentas desde las marcas. Lo de otros módulos se llama con guarda.
   Ojo: en el vestíbulo las cámaras se quedan por delante de z 300 (el arco y su máquina) y, para los de dentro, a la derecha del arco; en la
   calle, la cámara va en la calzada (z 620…900), mirando a la acera de enfrente (z 1100…1300); en el Club el ventanal está en la pared derecha.
   ===================================================================== */
/* ---------- ayudas ---------- */
/* una cámara que encuadra el punto (x, o.y, z): ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae ese punto en pantalla (+ abajo);
   o.d (a qué distancia está la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado: escorzo), o.sx (el punto, a esa x de pantalla) */
const finCamTN = (x, z, ps, pie = 330, o = {}) => cEncXCB(x - (o.sx ?? 0) / ps, z, ps, -(o.y ?? 0), pie, x + (o.dx ?? 0), z - (o.d ?? 380), -(o.alt ?? 70));
const finPushTN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
const finLentoTN = (c, a, b, k) => t2 => finPushTN(c, lerp(1, k, seg(t2, a, b)));
/* hacia dónde mira: los de cartón se dibujan mirando a la izquierda y los patos a la derecha */
const finMiraTN = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
const finVeloTN = (a, col = '12,14,24') => { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
const finTablaTN = (X, a) => { const n = Math.max(0, Math.min(X.length - 2, Math.floor(a))), u = clamp(a - n); return [lerp(X[n][0], X[n + 1][0], u), lerp(X[n][1], X[n + 1][1], u)]; };
/* por dónde va quien camina: P = [[x, z]…] y T = el segundo en que está en cada punto → [x, z, se mueve] */
const finRutaTN = (P, T, t) => { if (t <= T[0]) return [P[0][0], P[0][1], false]; for (let i = 1; i < P.length; i++) if (t < T[i]) { const u = (t - T[i - 1]) / (T[i] - T[i - 1]); return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u), true]; } const L = P[P.length - 1]; return [L[0], L[1], false]; };
/* la fase del balanceo de la Copia (los «tacs» dados hasta t, con decimales) y lo que lleva avanzado */
const finFaseTN = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const finAvanceTN = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* la caja de diálogo, arriba (o abajo): se llama al final de cada plano */
function finCajaTN(abajo) { for (const k of ['becarioA', 'becario', 'lina', 'prospero', 'ramiro', 'duplex', 'blas', 'copia', 'b48', 'megafonia']) POS[k] = abajo ? 0 : H; }
/* ¿está hablando la megafonía? (mientras se escribe su línea) */
function finMegaTN(t) { for (const d of DLG) if (d.who === 'megafonia' && t >= d.t && t < d.t + (d.tw ?? 2)) return true; return false; }
/* los instantes de los golpes: los de la música si está; si no, las mismas cuentas desde las marcas */
let FIN_T_TN = null;
function finSonTN() { if (FIN_T_TN) return FIN_T_TN; const Z = typeof SON_TN !== 'undefined' ? SON_TN : {}, X = TNEXP, L = TNLLU, F = TNFIN, q = Z.tac ?? .6, bar = q * 4, r2 = v => Math.round(v * 100) / 100,
    tacs = (t0, n) => Array.from({ length: n }, (_, k) => r2(t0 + k * q)), lista = (v, d) => Array.isArray(v) && v.length ? v : d, at0 = r2(X.atasco + .05), car = r2(TNCAR.A + .2);
  return FIN_T_TN = { q, arco: Z.arco ?? r2(X.arco + 1.9), arco2: Z.arco2 ?? r2(X.arco + 2.95), tacsExp: lista(Z.tacsExp, tacs(X.blas + .3, 19)), tacVuelve: Z.tacVuelve ?? r2(X.copiapara + 1.2), ecoExp: Z.ecoExp ?? r2(X.eco1 + .12),
    pqs: lista(Z.pqs, [r2(X.todos + .1), r2(at0 + 1.9)]), atasco: lista(Z.atasco, [at0, r2(at0 + 2)]), scanExp: lista(Z.scanExp, [[r2(at0 + .25), r2(at0 + 1.05)], [r2(at0 + 1.05), r2(at0 + 1.85)]]), tacsSeVa: lista(Z.tacsSeVa, tacs(at0 + 2.1, 3)),
    ascensor: lista(Z.ascensor, [r2(at0 + 3.5), r2(at0 + 6)]),
    chof: Z.chof ?? r2(L.charco + 2.3), cajita: Z.cajita ?? r2(L.memojo + .05), sacude: Z.sacude ?? r2(L.sale + .25), cuac: Z.cuac ?? r2(L.cuac + .1), acorde: Z.acorde ?? r2(L.volvere + .1), bus: Z.bus ?? r2(L.bus + .2),
    busFrena: Z.busFrena ?? r2(L.bus + 1.75), busPuertas: Z.busPuertas ?? r2(L.bus + 2.45),
    agujero: Z.agujero ?? r2(F.agujero + 1.9), dingFin: Z.dingFin ?? r2(F.parte - 1.45), orden: Z.orden ?? r2(F.orden + .5), tic2: Z.tic2 ?? r2(F.esquina + .9), aprieta: Z.aprieta ?? r2(F.esquina + 1.85), tic3: Z.tic3 ?? r2(F.esquina + 2.6),
    cuecFin: Z.cuecFin ?? r2(F.cuec + .3), carTema: Z.carTema ?? car, carCompases: lista(Z.carCompases, [car, r2(car + bar), r2(car + 2 * bar), r2(car + 3 * bar)]), carGolpe: Z.carGolpe ?? r2(car + 4 * bar),
    carBoli: lista(Z.carBoli, [r2(car + 4 * bar + .15), r2(car + 4 * bar + 1.05)]) }; }
/* Lina con su paraguas rosa (cerrado en el vestíbulo: o.abierto, en la calle) y Alba */
function finLinaTN(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z < 30) return;
    if (o.abierto) { if (typeof paraguasLinaCB === 'function') paraguasLinaCB(x + (o.flip ? 12 : -12), (o.y ?? 0) + 30, z - 2, 1); }
    else if (typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), o.y ?? 0, z, !o.flip, o.flip ? .12 : -.12); if (o.after) o.after(); } }); }
function finAlbaTN(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }

/* =========================== EL UMBRAL =========================== */
/* COLA: la fila del reloj (la de MNV.COLA: del reloj a la izquierda por el fondo, hacia cámara y de vuelta a la puerta, rodeando el mostrador: dieciocho) · RAMR: el camino de
   Ramiro, de dentro al umbral, pasando por el arco · BA, BB: los dos de la escolta, que se quedan a este lado del arco · PRO0 → PRO: Don Próspero
   espera a la derecha y se acerca · BLA, ALB, LIN: los de dentro, a la derecha del arco y de su máquina (la cámara los ve sin nada delante) ·
   COP0 → COP: la Copia cruza por detrás de ellos hasta delante del ascensor · SEVA: y de ahí, dentro */
const UMB_TN = { COLA: [[-112, 868], [-150, 800], [-640, 800], [-640, 400], [264, 400], [264, -190]], N: 18, RAMR: [[-120, 722], [-98, 650], [-58, 578], [0, 522], [-50, 390]], BA0: [-330, 700], BA: [-300, 615], BB0: [-200, 705], BB: [-190, 608],
  PRO0: [268, 388], PRO: [70, 380], BLA: [150, 650], ALB: [265, 680], LIN: [380, 650], COP0: [-301, 735], COP: [480, 800], SEVA: [[480, 800], [438, 832], [394, 865], [350, 897]], PTS: null };
function umbPuntosTN() { const Q = UMB_TN; if (Q.PTS) return Q.PTS; const L = []; for (let i = 0; i < Q.N; i++) { const s = (i + 1) * 78; let x, z, fl;
    if (typeof lunPuntoMN === 'function') [x, z, fl] = lunPuntoMN(Q.COLA, s); else { x = s > 968 ? -640 + (s - 968) : -150 - Math.min(490, s); z = s > 968 ? 400 : s > 568 ? 800 - (s - 568) : 800; fl = s <= 568; }
    L.push([x, 60, z, fl]); } return Q.PTS = L; }
/* la fila: o.mira (la x a la que miran todos; si no, hacia el reloj), o.f(i) (cara), o.bote(i) (cm que salta el i) */
function umbColaTN(put_, t, o = {}) { const P = umbPuntosTN(); P.forEach(([x, , z, fl], i) => { const id = hsh(i, 7) < .16 ? 'becarioA' : 'becario', f = { blink: blinkAt(t + i * .37, i), talk: false, ...(o.f ? o.f(i) : {}) }, y = o.bote ? o.bote(i) : 0,
      tipo = hsh(i, 23) > .5 ? null : ['flor', 'bufanda', 'lazo'][i % 3];
    actor(put_, id, f, x, y, z, { flip: o.mira != null ? finMiraTN(id, x, o.mira) : fl, noMark: true, after: tipo && typeof lunAdornoMN === 'function' ? () => lunAdornoMN(id, f, x, y, z, tipo, i) : null }); }); }
/* dónde está la Copia: cruza (diecinueve «tac»), se para, se vuelve, y se va al ascensor (tres) */
function umbCopiaTN(t, T) { const Q = UMB_TN, n = T.tacsExp.length, s0 = T.tacsSeVa[0], tV = T.tacVuelve;
  if (t < s0 - T.q) { const f = finFaseTN(t, T.tacsExp), a = finAvanceTN(f) / n, gira = seg(t, tV - .5, tV), enGiro = gira > 0 && gira < 1;
    return { x: lerp(Q.COP0[0], Q.COP[0], a), z: lerp(Q.COP0[1], Q.COP[1], a), flip: t >= tV - .22, anda: f > 0 && f < n || enGiro ? 1 : 0, fase: f < n ? f : gira, dentro: false, quieta: f >= n }; }
  const f = finFaseTN(t, T.tacsSeVa), [x, z] = finTablaTN(Q.SEVA, finAvanceTN(f)); return { x, z, flip: true, anda: f < T.tacsSeVa.length ? 1 : 0, fase: f, dentro: z > 882, quieta: false, seva: true }; }
function sceneUmbralTN(t) { T_TP = t; SOL.on = 0; const S = TNEXP, Q = UMB_TN, T = finSonTN(), A = S.A, P = umbPuntosTN(), BOC = MNV.BOCINA;
  /* ----- quién hace qué ----- */
  /* Ramiro, de dentro al umbral: pasa bajo el arco justo cuando pita */
  const [rx, rz, rAnda] = finRutaTN(Q.RAMR, [A - .9, A + .6, A + 1.7, T.arco, T.arco + 1.1], t);
  const [ax, az, aAnda] = finRutaTN([Q.BA0, Q.BA], [A - .2, A + 1.3], t), [bx, bz, bAnda] = finRutaTN([Q.BB0, Q.BB], [A, A + 1.5], t);
  /* Don Próspero: espera a un lado, apoyado en su paraguas, y se acerca a saltitos en cuanto pita el arco */
  const pu = sm(seg(t, T.arco + .5, T.arco + 1.9)), px = lerp(Q.PRO0[0], Q.PRO[0], pu), pz = lerp(Q.PRO0[1], Q.PRO[1], pu), pAnda = pu > 0 && pu < 1, py = pAnda ? Math.abs(Math.sin((t - T.arco) * 11)) * 4 : win(t, S.umbral, S.umbral + .3) ? Math.sin((t - S.umbral) / .3 * PI) * 5 : 0;
  /* el arco: rojo desde que cruza; se va apagando cuando ya no importa */
  const arcoK = t < T.arco ? 0 : 1 - .75 * sm(seg(t, S.lopeor, S.blas + .5)) - .25 * sm(seg(t, S.blas + .5, S.preg)), arcoTxt = Math.floor((t - T.arco) / .87) % 2 ? 'EXPULSADO' : 'DUPLICADO';
  /* la Copia */
  const C = umbCopiaTN(t, T), [a0, a1] = T.ascensor, s0 = T.tacsSeVa[0], lift = .94 * (sm(seg(t, s0 - .45, s0 + .15)) - sm(seg(t, a0, a0 + .5)));
  const scan = t >= T.scanExp[0][0] && t < T.scanExp[0][1] ? .85 * seg(t, T.scanExp[0][0], T.scanExp[0][1]) : t >= T.scanExp[1][0] && t < T.scanExp[1][1] ? .85 * (1 - seg(t, T.scanExp[1][0], T.scanExp[1][1])) : null;
  /* las preguntas: la de Blas (se queda hasta el final), la de la Copia (gris; se le cae cuando se va), las de los dos de la escolta y las de todos */
  const tQ = S.porque + 1.25, hayQ = t >= tQ, tQC = T.ecoExp, tQ1 = S.pq1 + .12, tQ2 = S.pq2 + .12, tOla = T.pqs[0], todos = t >= tOla;
  /* la megafonía: la bocina vibra cuando habla; con «por... por... por...» y en el atasco, a trompicones */
  const habla = finMegaTN(t), tAt = T.atasco[0], enAtasco = t >= tAt && t < T.atasco[1], trompi = t >= S.porpor + 1.3,
    bocina = enAtasco ? ((((t - tAt) / .4) % 1) < .5 ? 1 : 0) : habla ? (trompi ? ((((t - S.porpor) / .46) % 1) < .62 ? 1 : .15) : 1) : 0;
  /* hacia dónde miran los de dentro */
  const miraTrio = t < S.blas + 1 ? -100 : t < S.preg - .2 ? C.x : t < S.triplicado - .2 ? BOC.x + 200 : t < S.porque - .2 ? C.x : t < s0 ? C.x : t < S.seguid - .3 ? 420 : -300,
    colaMira = t >= S.porque - .2 ? (t < S.eco1 - .2 ? Q.BLA[0] : t < S.pq1 ? C.x : t < T.atasco[0] ? null : t < a0 ? C.x : Q.BLA[0]) : t < T.arco + .4 ? 0 : null;
  /* ----- las cámaras ----- */
  const gen0 = cEncXCB(70, 450, 2.25, -70, 190, 70, -200, -125), arcoC = cEncXCB(-10, 520, 3.5, -112, 0, -10, 110, -25), dos = finCamTN(10, 385, 5.2, 385, { alt: 34, dx: -54 }), proM = finCamTN(70, 380, 6.2, 400, { alt: 38, sx: 40, dx: -60 }),
    ramCU = finCamTN(-50, 390, 9, 330, { alt: 28, sx: 200 }), dosB = finCamTN(10, 385, 4.3, 400, { alt: 44, d: 430, dx: -54 }),
    genI = cEncXCB(20, 600, 1.5, -80, 70, 150, -300, -330), blaM = finCamTN(150, 650, 5.4, 330, { dx: 150, d: 390, alt: 60 }), megaC = finCamTN(265, 660, 4.2, 345, { dx: 110, d: 410, alt: 62 }),
    blaQ = finCamTN(150, 650, 6, 205, { dx: 130, d: 360, alt: 56, sx: -110 }), grupo = finCamTN(318, 700, 3.6, 270, { dx: 90, d: 450, alt: 78 }), copM = finCamTN(480, 800, 6, 215, { dx: 80, d: 380, alt: 52 }),
    escM = finCamTN(-245, 612, 5, 185, { dx: 30, d: 460, alt: 250 }), colaQ = cEncXCB(-420, 800, 1.6, 0, 150, -250, -400, -350), genQ = cEncXCB(60, 650, 1.8, -80, 60, 200, -250, -330), copS = finCamTN(480, 800, 6.8, 330, { dx: 80, d: 370, alt: 50 }),
    seva = finCamTN(330, 720, 3.2, 330, { dx: 270, d: 470, alt: 82, sx: 140 }), trio = finCamTN(265, 660, 4.2, 335, { dx: 110, d: 410, alt: 62 }), linM = finCamTN(380, 650, 6.4, 335, { dx: 130, alt: 54, sx: 150 }),
    blaF = finCamTN(150, 650, 6, 205, { dx: 130, d: 360, alt: 56, sx: -110 }), genF = cEncXCB(0, 600, 1.4, -80, 90, 150, -420, -300);
  const cams = [[A, finLentoTN(gen0, A, S.arco + 1.4, 1.05)], [S.arco + 1.35, arcoC], [S.umbral - .16, finLentoTN(dos, S.umbral, S.umbralE, 1.04)], [S.austed - .12, proM], [S.duplicado - .12, finLentoTN(ramCU, S.duplicado, S.duplicadoE, 1.05)],
    [S.lopeor - .12, finLentoTN(dosB, S.lopeor, S.blas, 1.07)], [S.blas, finLentoTN(genI, S.blas, S.preg, 1.06)], [S.preg - .12, finLentoTN(blaM, S.preg, S.pregE, 1.03)], [S.triplicado - .12, finLentoTN(megaC, S.triplicado, S.triplicadoE, 1.04)],
    [S.porque - .12, finLentoTN(blaQ, S.porque, S.copiapara, 1.05)], [S.copiapara, finLentoTN(grupo, S.copiapara, S.eco1, 1.04)], [S.eco1 - .12, finLentoTN(copM, S.eco1, S.eco1E, 1.05)], [S.pq1 - .12, escM],
    [S.todos - .08, finLentoTN(colaQ, S.todos, S.porpor, 1.06)], [S.porpor - .12, finLentoTN(genQ, S.porpor, S.atasco, 1.1)], [S.atasco - .06, finLentoTN(copS, S.atasco, s0, 1.05)], [s0 - .08, finLentoTN(seva, s0, S.nocontestaE, 1.04)], [S.solocopia - .12, trio],
    [S.seguid - .12, linM], [S.tengo - .12, finLentoTN(blaF, S.tengo, S.tengo + 1.7, 1.05)], [S.tengo + 1.75, finLentoTN(genF, S.tengo + 1.75, S.END, 1.07)]];
  camSet(planoTP(t, cams)); fill('#000');
  const general = (t >= S.blas && t < S.preg - .12) || (t >= S.todos - .08 && t < S.atasco - .06) || t >= S.tengo + 1.75, abajo = (t >= S.porque - .12 && t < S.todos - .08) || (t >= S.atasco - .06 && t < s0 - .08) || (t >= S.tengo - .12 && t < S.tengo + 1.75), kQ = general ? 1.8 : 1;
  vestibuloSV(t, { cola: 0, bocinaOff: false, bocina, reloj: { encendido: 1, lleno: .9, hour: 9.67 + (t - A) / 3600, enchufe: false }, set: { lift, floor: C.dentro && lift <= .02 ? String(Math.min(100, Math.floor(1 + 99 * Math.pow(seg(t, a0 + .5, a1), 1.5)))) : '0' }, items: put_ => {
    put_(VE.ARCO.z - 1, () => { if (typeof arcoDuplicadoTN === 'function') arcoDuplicadoTN(t, arcoK, { txt: arcoTxt }); else if (typeof arcoRojoSV === 'function') arcoRojoSV(t, arcoK); });
    if (typeof plastiTarjetasTN === 'function') put_(MNV.RELOJ.z - 31, () => plastiTarjetasTN(t, TNV.PLASTI.x, TNV.PLASTI.z, {}));
    /* la fila */
    umbColaTN(put_, t, { mira: colaMira, f: () => (hayQ ? { wide: !todos || t < tOla + 4 } : {}) });
    /* los dos de la escolta: se quedan a este lado del arco, mirándolo irse */
    { const fa = { sad: t < S.blas, wide: t >= tQC && t < tQ2 + .6, ...(aAnda ? andarTP(t, .2) : {}) }, fb = { sad: t < S.blas, wide: t >= tQC && t < tQ1 + .6, ...(bAnda ? andarTP(t + .1, .2) : {}) }, hacia = t < S.blas ? 0 : t < S.pq1 - .3 ? (hayQ ? (t < S.eco1 - .2 ? Q.BLA[0] : C.x) : 0) : C.x;
      vecTP(put_, t, 'becarioA', fa, ax, az, { y: aAnda ? Math.abs(Math.sin(t * 10)) * 1.5 : win(t, tQ2 - .1, tQ2 + .25) ? Math.sin((t - tQ2 + .1) / .35 * PI) * 5 : 0, flip: finMiraTN('becarioA', ax, hacia) });
      vecTP(put_, t, 'becario', fb, bx, bz, { y: bAnda ? Math.abs(Math.sin(t * 10 + 1)) * 1.5 : win(t, tQ1 - .1, tQ1 + .25) ? Math.sin((t - tQ1 + .1) / .35 * PI) * 5 : 0, flip: finMiraTN('becario', bx, hacia) }); }
    /* Ramiro (gabardina y sombrero, otra vez) y Don Próspero, con su paraguas de bastón */
    vecTP(put_, t, 'ramiro', ramTP(t, { sad: t < S.lopeor, ...(rAnda ? waddle(t) : {}) }), rx, rz, { flip: false, y: rAnda ? Math.abs(Math.sin(t * 12)) * 1.2 : 0 });
    vecTP(put_, t, 'prospero', { happy: !win(t, S.austed - .1, S.duplicadoE + .1), ...(pAnda ? andarTP(t, .16) : {}) }, px, pz, { y: py, flip: t >= T.arco + .3, after: () => { if (typeof paraguasTN === 'function' && pz - CAM.z > 30) paraguasTN(px + 50, py + 74 * 1.15, pz - 2, 1.15, { abierto: 0, rot: PI + (pAnda ? Math.sin(t * 11) * .08 : 0), gotas: false }); } });
    /* los de dentro: Blas, con su flor plastificada en la mano; Alba; Lina */
    { const [x, z] = Q.BLA, bote = win(t, S.porque + 1.15, S.porque + 1.45) ? Math.sin((t - S.porque - 1.15) / .3 * PI) * 5 : 0, mira = t >= S.tengo - .2 ? -400 : t >= S.nocontesta - .2 && t < S.solocopia ? Q.ALB[0] : miraTrio;
      blasTN(put_, t, { flor: false, wide: win(t, S.triplicado, S.porque) || win(t, S.nocontesta - .2, S.solocopia), happy: t >= S.seguidE - .2, sad: win(t, S.blas, S.preg - .2) }, x, z, { y: bote, flip: finMiraTN('blas', x, mira), after: () => { if (typeof florPlastTN === 'function') florPlastTN(x + 22, 28 + bote, z - 2); } }); }
    finAlbaTN(put_, t, { wide: win(t, S.porque + 1.2, S.eco1E), happy: t >= S.seguid }, Q.ALB[0], Q.ALB[1], { flip: finMiraTN('b48', Q.ALB[0], t >= S.solocopia - .2 && t < S.seguid - .2 ? Q.BLA[0] : t >= S.seguid - .2 ? (t < S.tengo ? Q.LIN[0] : Q.BLA[0]) : miraTrio) });
    finLinaTN(put_, t, { sad: t < S.porque, wide: win(t, S.porque + 1.2, S.eco1E), happy: t >= S.seguid - .1 }, Q.LIN[0], Q.LIN[1], { flip: finMiraTN('lina', Q.LIN[0], t >= S.solocopia - .2 ? Q.BLA[0] : miraTrio) });
    /* la Copia: tac, tac; se para; se vuelve; la barra del escáner le baja y le sube sin cambiar nada; se va */
    if (!(C.dentro && lift <= .02)) { const o = { flip: C.flip, anda: C.anda, fase: C.fase, shadow: !C.dentro, brillo: win(t, tQC + .1, tQC + .9) ? seg(t, tQC + .1, tQC + .9) : false };
      if (scan != null && typeof copiaDueloTN === 'function') copiaDueloTN(put_, t, C.x, C.z, { ...o, scan }); else copiaTN(put_, t, C.x, C.z, o); }
    put_(896, () => { if (lift > .01 && typeof firPuertasSV === 'function') firPuertasSV(lift); });
    /* los «?», por delante de todo */
    put_(-250, () => { if (typeof bocadilloTN !== 'function') return;
      if (todos && typeof preguntasTN === 'function') preguntasTN(t, tOla, P.map(p => [p[0], p[1], p[2]]), { cada: .15, k: kQ });
      if (t >= tQ1) bocadilloTN(bx + 4, 62, bz, kQ, { a: (t - tQ1) / .2, col: PREG_TN[1], lado: 1 }); if (t >= tQ2) bocadilloTN(ax + 4, 62, az, kQ, { a: (t - tQ2) / .2, col: PREG_TN[3], lado: -1 });
      if (hayQ) bocadilloTN(Q.BLA[0] + 6, 62 + Math.sin(t * 2.1) * 1.1 * clamp(t - tQ - .4), Q.BLA[1], kQ * 1.08, { a: (t - tQ) / .2, lado: 1 });
      if (t >= tQC && t < s0 + .3) bocadilloTN(C.x - 6, 64, C.z, kQ, { gris: true, lado: 1, a: Math.min((t - tQC) / .2, (s0 + .3 - t) / .3) }); });
  } });
  /* los golpes, pegados a su sitio */
  if (t >= T.arco && t < T.arco + .7) ono('¡PIII!', t, T.arco, 150, 150, 500, '#ff7a6a', .7); if (t >= T.arco2 && t < T.arco2 + .6) ono('¡PIII!', t, T.arco2, 150, 150, 500, '#ff7a6a', .6);
  { const L = t < s0 - T.q ? T.tacsExp : T.tacsSeVa; for (const c of L) if (t >= c && t < c + .4) ono('TAC', t, c, C.x + (C.seva ? 44 : -60), 10, C.z - 4, '#dfe4ee', .4); if (t >= T.tacVuelve && t < T.tacVuelve + .4) ono('TAC', t, T.tacVuelve, C.x - 60, 10, C.z - 4, '#dfe4ee', .4); }
  /* la megafonía, atascada: cada «por...» sale de la bocina */
  { const pulsos = []; for (let c = S.porpor + 1.3; c < S.porporE - .2; c += .92) pulsos.push(c); for (let c = tAt; c < T.atasco[1] - .1; c += .4) pulsos.push(c); for (const c of pulsos) if (t >= c && t < c + .38) ono('por...', t, c, BOC.x - 6, BOC.y - 34, BOC.z - 6, '#c2cadc', .38); }
  postFx(t, { tone: [230, 234, 242], vig: .42 });
  finCajaTN(abajo); if (t < S.umbral - .2) POS.megafonia = 0; if (habla) POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, A, A + .6)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END - .08)); }

/* =========================== YO ME MOJO =========================== */
/* la acera de enfrente (drawRJ: z 1100…1300, con la fachada en 1300), a la derecha del portal de x 1588 (por aquí no picotea ninguna paloma).
   X = donde está Ramiro. R0 → R1: del borde del charco (CH) a dentro · PRO, LIN: Don Próspero y Lina, a su derecha · DUP, ALB: Madame Dúplex y
   Alba, a su izquierda, bajo la marquesina del portal (XD) ·
   CART: el cartel de la Copia, que sigue en la fachada (HUE: lo que queda de los otros tres) · BUS: dónde para el morro del siete */
const LLU_TN = (() => { const X = 1858, ZC = 1297; return { X, ZC, R0: [X, 1221], R1: [X - 26, 1188], CH: [X - 34, 1160, 108, 56], PRO: [X + 150, 1228], LIN: [X + 330, 1230], DUP: [X - 215, 1272], ALB: [X - 325, 1276], XD: X - 270,
  CART: X + 240, HUE: [X + 410, X + 560], BUS: X - 300, ZBUS: 1040 }; })();
/* LA MARQUESINA DEL PORTAL: una losa de hormigón con su canto de chapa, dos tirantes y las gotas que le caen del borde */
function lluMarquesinaTN(t, x, z) { const w = 150, d = 86, y = 236, z0 = z - d; if (z0 - CAM.z < 30) return;
  box3({ x0: x - w, x1: x + w, y0: -(y + 10), y1: -y, z0, z1: z }, { front: [96, 100, 110], bottom: [58, 62, 72], left: [80, 84, 94], right: [80, 84, 94], top: [120, 124, 134] });
  { const a = PJ(x - w, -(y + 10), z0), b = PJ(x + w, -(y + 6), z0); ctx.fillStyle = 'rgba(214,222,236,.5)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, (b[1] - a[1]) * .4)); }
  ctx.strokeStyle = 'rgb(60,64,74)'; ctx.lineWidth = Math.max(1 / U, 1.6 * PS(z)); for (const sx of [-1, 1]) { const p = PJ(x + sx * (w - 14), -(y + 8), z0 + 6), q = PJ(x + sx * (w - 14), -(y + 64), z - 1); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  /* lo seco de debajo y el goteo del borde */
  { const P = poly3([[x - w, -.4, z0], [x + w, -.4, z0], [x + w, -.4, z], [x - w, -.4, z]]); if (P) { ctx.fillStyle = 'rgba(206,204,196,.1)'; ctx.fill(P); } }
  const s = PS(z0); for (let i = 0; i < 13; i++) { const per = .7 + hsh(i, 61) * .8, u = ((t / per + hsh(i, 62)) % 1), xx = x - w + 8 + (i + hsh(i, 63) * .6) * (2 * w - 16) / 13;
    if (u < .25) { const p = PJ(xx, -(y - 1 - u * 6), z0); ctx.fillStyle = 'rgba(206,226,250,.9)'; ctx.fillRect(p[0] - .7 * s, p[1], 1.4 * s, (1.5 + u * 8) * s); }
    else { const e = (u - .25) / .75, yy = (y - 4) * (1 - e * e); if (e < .94) { const p = PJ(xx, -yy, z0); ctx.fillStyle = 'rgba(206,226,250,.85)'; ctx.fillRect(p[0] - .7 * s, p[1] - 4 * s, 1.4 * s, 5 * s); }
      else { const p = PJ(xx, 0, z0), k = (e - .94) / .06; ctx.strokeStyle = `rgba(214,230,250,${.7 * (1 - k)})`; ctx.lineWidth = Math.max(1 / U, .6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (2 + k * 7) * s, (.7 + k * 2.2) * s, 0, 0, TAU); ctx.stroke(); } } } }
/* lo que queda de un cartel de campaña despegado: el cerco limpio en la pared y los cuatro trozos de celo (uno, con un pico de papel) */
function lluHuellaTN(x, y, z, k = 1, seed = 1) { if (z - CAM.z < 30) return; const w = 60 * k, h = 84 * k, s = PS(z), a = PJ(x - w / 2, -(y + h / 2), z), b = PJ(x + w / 2, -(y - h / 2), z);
  ctx.fillStyle = 'rgba(226,230,240,.13)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgba(14,18,28,.4)'; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  [[a[0], a[1], .5], [b[0], a[1], -.5], [a[0], b[1], -.4], [b[0], b[1], .45]].forEach(([px, py, r], i) => { ctx.save(); ctx.translate(px, py); ctx.rotate(r + (hsh(i, seed) - .5) * .3); ctx.fillStyle = 'rgba(206,200,170,.4)'; ctx.fillRect(-5 * s, -1.8 * s, 10 * s, 3.6 * s); ctx.restore(); }); }
/* EL PISOTÓN: dos abanicos de agua que saltan a los lados desde (x, z) en t0 (encima de la corona de charcoCalleTN) */
function lluChofTN(t, t0, x, z) { const e = t - t0; if (e < 0 || e > .8 || z - CAM.z < 20) return; const s = PS(z);
  for (let i = 0; i < 22; i++) { const lado = i % 2 ? 1 : -1, an = .5 + hsh(i, 3.1) * .95, v = 70 + hsh(i, 4.7) * 95, yy = Math.sin(an) * v * e * 1.9 - 330 * e * e; if (yy < 0) continue;
    const p = PJ(x + lado * (10 + Math.cos(an) * v * e), -yy, z - 2 + hsh(i, 6.3) * 4), r = (1.5 + hsh(i, 8.1) * 2.4) * s * (1 - e * .5);
    ctx.fillStyle = 'rgba(70,104,160,.45)'; ctx.beginPath(); ctx.ellipse(p[0] + r * .2, p[1] + r * .3, r * .9, r * 1.3, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(222,238,255,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * .8, r * 1.2, 0, 0, TAU); ctx.fill(); }
  if (e < .22) { const k = e / .22, p = PJ(x, 0, z - 3); ctx.fillStyle = `rgba(226,240,255,${.7 * (1 - k)})`; for (const lado of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0] + lado * 6 * s, p[1]); ctx.quadraticCurveTo(p[0] + lado * (16 + 26 * k) * s, p[1] - (20 + 30 * k) * s, p[0] + lado * (34 + 40 * k) * s, p[1] - (6 + 10 * k) * s); ctx.quadraticCurveTo(p[0] + lado * (18 + 20 * k) * s, p[1] - 4 * s, p[0] + lado * 6 * s, p[1]); ctx.fill(); } } }
/* LA TORRE BAJO LA LLUVIA, con la planta 100 encendida (el contraplano de «Volveré»): de a a b, subiendo despacio */
function lluTorreTN(t, a, b) { const u = seg(t, a, b); fill('#000');
  if (typeof drawTorreMN === 'function' && typeof TORRE_MN !== 'undefined') { const T = TORRE_MN; camSet(T.enc(T.X + 120, lerp(-4560, -4800, sm(u)), lerp(.2, .212, u), 0, 60));
    drawTorreMN(t, { hora: 'alba', planta100: 1, luces: .1, fx: () => { if (typeof finResplandorSV === 'function') finResplandorSV(t, 1.6, 0); } }); }
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(150,156,168)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(84,90,104)'; ctx.fillRect(W * .38, H * .14, W * .24, H * .86); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .38, H * .14, W * .24, H * .03); ctx.restore(); T0(); }
  finVeloTN(.2, '70,80,104'); if (typeof lluviaTN === 'function') lluviaTN(t, 1.3, { viento: .24 });
  postFx(t, { tone: [216, 222, 238], vig: .6 }); finCajaTN(true); }
function sceneLluviaTN(t) { T_TP = t; SOL.on = 0; const S = TNLLU, Q = LLU_TN, T = finSonTN(), A = S.A, X = Q.X, tT0 = S.volvere + .95, tT1 = S.bus + .55;
  if (t >= tT0 && t < tT1) { lluTorreTN(t, tT0, tT1); return; }
  /* ----- quién hace qué ----- */
  /* Ramiro: calado, quieto; se mira en el charco; un paso (un saltito) y dentro: ¡CHOF!; se sacude */
  const paso = seg(t, T.chof - .7, T.chof), enCharco = t >= T.chof, pu = sm(paso), rx = lerp(Q.R0[0], Q.R1[0], pu), rz = lerp(Q.R0[1], Q.R1[1], pu), ry = Math.sin(paso * PI) * 16, sac = seg(t, T.sacude, T.sacude + .9),
    seMira = t >= S.charco - .3 && t < T.chof - .7, hunde = enCharco ? Math.sin(clamp((t - T.chof) / .3) * PI) * -1.5 : 0;
  const rFlip = win(t, S.lema - .2, S.memojo - .2) || win(t, S.yahora - .2, S.esquina - .2), rF = { sad: t < S.charco - .3, blink: seMira && ((t - S.charco + 2) % 1.4) > 1.2 ? true : (sac > 0 && sac < 1 ? true : blinkAt(t, 1)), ...(paso > 0 && paso < 1 ? { step: 1 } : {}) };
  /* Don Próspero le tiende el paraguas; «No hace falta»: se lo vuelve a poner encima */
  const tiende = sm(seg(t, S.paraguas + .15, S.paraguas + .8)) - sm(seg(t, S.nohaceE - .15, S.nohaceE + .6)), [px, pz] = Q.PRO, [lx, lz] = Q.LIN, [dx, dz] = Q.DUP, [ax, az] = Q.ALB;
  const llegaBus = t >= T.bus + .1, miraBus = t >= T.bus + .7, door = sm(seg(t, T.busPuertas, T.busPuertas + .55)), bu = seg(t, T.bus, T.busFrena + .7), busN = Q.BUS - 1100 * (1 - bu) * (1 - bu), busL = typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100;
  /* ----- las cámaras (la cámara, en la calzada) ----- */
  const [mx, mz] = Q.R1, gen = finCamTN(X + 22, 1228, 2.28, 300, { d: 520, alt: 120 }), prM = finCamTN(X + 66, 1230, 5, 395, { d: 420, alt: 44 }), ramM = finCamTN(X, 1221, 8.6, 345, { d: 320, alt: 30 }), linM = finCamTN(lx, lz, 6.4, 345, { d: 360, alt: 40, sx: -30 }),
    ramCU = finCamTN(X, 1221, 11.5, 350, { d: 300, alt: 26 }), dupM = finCamTN(X - 268, 1274, 5, 400, { d: 420, alt: 60 }), dupCU = finCamTN(dx, dz, 5.9, 420, { d: 400, alt: 58, sx: 150 }),
    charA = finCamTN(X - 6, 1221, 7, -20, { d: 340, alt: 225 }), charB = finCamTN(X - 31, 1196, 9, 345, { d: 600, alt: 30 }), mojo = finCamTN(mx, mz, 8.6, 212, { d: 300, alt: 70 }), sacu = finCamTN(X + 56, 1210, 5, 385, { d: 420, alt: 44 }),
    cuacCU = finCamTN(mx, mz, 11.5, 320, { d: 300, alt: 22, sx: -40 }), albM = finCamTN(ax, az, 5.9, 420, { d: 400, alt: 58, sx: -240 }), ramE = finCamTN(mx, mz, 8.2, 335, { d: 320, alt: 26, sx: -40 }),
    ramV = finCamTN(mx, mz, 10.5, 345, { d: 300, alt: 16, sx: -40 }), busG = finCamTN(X - 141, 1228, 1.6, 250, { d: 560, alt: 130 });
  const cams = [[A, finLentoTN(gen, A, S.paraguas, 1.07)], [S.paraguas - .12, finLentoTN(prM, S.paraguas, S.paraguasE, 1.03)], [S.nohace - .12, ramM], [S.perdido - .12, linM], [S.si - .12, finLentoTN(ramCU, S.si, S.siE, 1.05)],
    [S.lema - .12, finLentoTN(dupM, S.lema, S.lemaE, 1.04)], [S.lobueno - .12, finLentoTN(dupCU, S.lobueno, S.charco, 1.06)], [S.charco, finLentoTN(charA, S.charco, T.chof - .7, 1.05)], [T.chof - .8, charB],
    [S.memojo - .14, finLentoTN(mojo, S.memojo, S.sale, 1.07)], [S.sale, sacu], [S.cuac - .12, cuacCU], [S.esesi - .12, linM], [S.yahora - .12, albM], [S.esquina - .12, finLentoTN(ramE, S.esquina, S.esquinaE, 1.04)],
    [S.volvere - .12, t2 => { const c = finPushTN(ramV, lerp(1, 1.05, seg(t2, S.volvere, tT0))); return { ...c, ty: c.ty + 60 * sm(seg(t2, S.volvere + .25, tT0)) }; }], [tT1, finLentoTN(busG, tT1, S.END, 1.03)]];
  camSet(planoTP(t, cams)); fill('#000');
  const elMojo = t >= S.memojo - .14 && t < S.sale, enCharcoPl = t >= S.charco && t < S.sale, cerca = CAM.zoom > 2.2;
  drawRJ(t, { night: .14, power: 1, walkers: false, cars: false, wet: .7, bill2: 'no', items: put_ => {
    /* la fachada: el cartel de la Copia (plastificado: ni se moja) y el cerco de los otros tres; la marquesina del portal */
    put_(Q.ZC + 1, () => { Q.HUE.forEach((x, i) => lluHuellaTN(x, 150, Q.ZC, 2, i + 1)); if (typeof cartelSV === 'function') cartelSV(Q.CART, 150, Q.ZC, 2, 'copia', { rot: .012, celo: false });
      if (typeof fundaTN === 'function') fundaTN(Q.CART, 150, Q.ZC - .5, 126, 174, { rot: .012, cel: 3, leche: .05 }); });
    put_(Q.ZC - 87, () => lluMarquesinaTN(t, Q.XD, 1300));
    /* el charco, con Ramiro entero y en color */
    put_(1298, () => { if (typeof charcoCalleTN !== 'function') return; const refl = [reflDe('ramiro', ramTP(t, { quack: false, blink: rF.blink === true }), rx, ry, rz, rFlip, 1.75)];
      charcoCalleTN(t, Q.CH[0], Q.CH[1], { rx: Q.CH[2], rz: Q.CH[3], refl, ondas: .75, chof: enCharco ? T.chof : null, glint: enCharcoPl ? .16 : .4, sky: [[150, 160, 180], [208, 214, 226]] }); });
    /* Ramiro: en su plano, la claridad gris del día lo recorta por detrás */
    if (elMojo) put_(rz + 40, () => { const p = PJ(rx, -34, rz + 40), s = PS(rz + 40), g = ctx.createRadialGradient(p[0], p[1], 8 * s, p[0], p[1], 210 * s); g.addColorStop(0, 'rgba(226,234,248,.5)'); g.addColorStop(.45, 'rgba(206,216,236,.22)'); g.addColorStop(1, 'rgba(206,216,236,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 215 * s, p[1] - 215 * s, 430 * s, 430 * s); });
    if (typeof ramiroMojadoTN === 'function') ramiroMojadoTN(put_, t, rx, rz, { y: ry + hunde, f: rF, flip: rFlip, sacude: sac > 0 && sac < 1 ? sac : 0 }); else vecTP(put_, t, 'ramiro', ramTP(t, rF), rx, rz, { y: ry, flip: rFlip });
    /* Don Próspero y su paraguas */
    vecTP(put_, t, 'prospero', { happy: t < S.nohace || t >= S.cuac, wide: win(t, T.chof - .2, T.chof + 1) }, px, pz, { flip: !miraBus, after: () => { if (typeof paraguasTN === 'function' && pz - CAM.z > 30) paraguasTN(px - 46 - 16 * tiende, 62, pz - 2, 1.25, { abierto: 1, rot: -.1 - .46 * tiende }); } });
    /* Lina, bajo su paraguas rosa */
    finLinaTN(put_, t, { sad: t < S.charco, wide: win(t, T.chof - .3, T.chof + .9), happy: t >= S.cuac + .3 }, lx, lz, { abierto: true, flip: false, y: win(t, T.chof, T.chof + .25) ? Math.sin((t - T.chof) / .25 * PI) * 4 : 0 });
    /* Madame Dúplex (se gira sola para «Lo escribí yo») y Alba, a cubierto */
    duplexTN(put_, t, dx, dz, { f: { sad: win(t, S.lema - .3, S.lobueno) }, flip: !miraBus });
    finAlbaTN(put_, t, { sad: t < S.charco, wide: win(t, T.chof - .2, T.chof + 1), happy: win(t, S.cuac + .3, S.yahora - .2) }, ax, az, { flip: miraBus ? false : finMiraTN('b48', ax, t >= S.lema - .3 && t < S.charco ? dx : rx) });
    /* el siete: llega por la izquierda y para con el morro a la altura del portal */
    if (llegaBus && typeof ssBus === 'function') put_(Q.ZBUS, () => ssBus(t, busN - busL / 2, Q.ZBUS, { dir: 1, door, v: bu < 1 ? 500 : 0, lights: 1, inside: .55 }));
    put_(mz - 4, () => lluChofTN(t, T.chof, mx, mz)); put_(-300, () => { if (t >= T.chof && t < T.chof + .8) ono('¡CHOF!', t, T.chof, mx + 60, 52, mz - 6, '#d6ebff', .8); });
  }, fx: () => {
    /* la bruma gris del día; la luz que recorta a Ramiro en su plano; y la lluvia */
    finVeloTN(elMojo ? .1 : .15, '186,194,212');
    if (typeof lluviaTN === 'function') { const ys = toPx(PJ(CAM.x, 0, 1296))[1] / H; lluviaTN(t, cerca ? .8 : 1.05, { suelo: clamp(ys, .12, .92), a: cerca ? .8 : 1 }); } } });
  postFx(t, { tone: [228, 232, 244], vig: .46 });
  finCajaTN();
  fadeTo('#000', 1 - seg(t, A, A + .7)); if (t > S.END - .75) fadeTo('#000', seg(t, S.END - .75, S.END - .06)); }

/* =========================== VOLVERÉ =========================== */
/* la planta 30: BEC, el becario, subido a dos cajas de folios (CAJA cm) delante de la ventana plastificada; (HX, HY), donde hace el agujero; MESA, la
   suya (vacía: la foto de la planta tiembla) · la planta 100 (FIN_SV: el ventanal en la pared derecha): COP, la Copia ante el cristal; RAD, el radiador */
const FIN_TN = { BEC: [-744, 960], CAJA: 62, HX: -711, HY: 128, MESA: [-600, 840], COP: [628, 800], SILLA: [520, 640], RAD: [698, 760], V: { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 } };
/* LA LLUVIA POR FUERA DEL VENTANAL del Club: hilos que bajan a tirones por el cristal y gotas quietas (en el plano de la pared: se mueve con la cámara) */
function finLluviaCristalTN(t, V) { const x = V.x - .8, hueco = poly3([[x, -V.y1, V.z0], [x, -V.y1, V.z1], [x, -V.y0, V.z1], [x, -V.y0, V.z0]]); if (!hueco) return; ctx.save(); ctx.clip(hueco); ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const v = .09 + hsh(i, 92) * .2, ph = t * v + hsh(i, 93), u = ph % 1, cyc = Math.floor(ph), z = lerp(V.z0 + 6, V.z1 - 6, hsh(i + cyc * 3.7, 94)); if (z - CAM.z < 30) continue;
    const uu = Math.floor(u * 6) / 6 + sm(clamp((u * 6 % 1) * 1.7)) / 6, y = lerp(V.y1, V.y0, uu), len = 10 + hsh(i, 95) * 30, a = PJ(x, -y, z), b = PJ(x, -Math.min(V.y1, y + len), z + Math.sin(i * 2.3) * 2), s = PS(z);
    ctx.strokeStyle = 'rgba(170,196,246,.3)'; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.fillStyle = 'rgba(224,236,255,.75)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], Math.max(.8 / U, .9 * s), Math.max(1 / U, 1.5 * s), 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(206,224,255,.3)'; for (let i = 0; i < 90; i++) { const z = lerp(V.z0, V.z1, hsh(i, 97)), y = lerp(V.y0, V.y1, hsh(i, 98)); if (z - CAM.z < 30) continue; const p = PJ(x, -y, z), s = PS(z); ctx.fillRect(p[0], p[1], Math.max(1 / U, .7 * s), Math.max(1 / U, 1.1 * s)); }
  ctx.restore(); }
/* dos cajas de folios, una encima de otra (48 × h × 40 cm), con su etiqueta */
function finCajasTN(x, z, h) { if (z - 20 - CAM.z < 20) return; sombraContacto(x - 24, x + 24, z - 20, z + 20, { r: 10, a: .4 });
  for (let k = 0; k < 2; k++) { box3({ x0: x - 24 + k * 2, x1: x + 24 + k * 2, y0: -h * (k + 1) / 2, y1: -h * k / 2, z0: z - 20, z1: z + 20 }, { front: [224, 220, 208], top: [240, 236, 226], left: [188, 184, 172], right: [196, 192, 180] });
    const a = PJ(x - 14 + k * 2, -(h * k / 2 + h * .36), z - 20.2), b = PJ(x + 14 + k * 2, -(h * k / 2 + h * .14), z - 20.2), s = PS(z - 20); ctx.fillStyle = 'rgb(60,96,150)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(240,240,236)'; ctx.font = `700 ${Math.max(2, 5.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A4 · 500', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } }
/* (1) LA PLANTA 30: el agujerito */
function finOficinaTN(t, T) { const S = TNFIN, Q = FIN_TN, A = S.A, [bx, bz] = Q.BEC, tA = T.agujero, ag = clamp((t - tA) / .18), pincha = sm(seg(t, tA - .5, tA - .04)) * (1 - .6 * sm(seg(t, tA + .5, tA + 1.1)));
  /* mira a un lado, al otro, y a la ventana */
  const mira = t < A + .75 ? 1 : t < A + 1.3 ? -1 : t < A + 1.75 ? 1 : 0, bote = win(t, tA, tA + .2) ? Math.sin((t - tA) / .2 * PI) * 3 : 0, by = Q.CAJA + bote, tiembla = t >= tA + .1 ? clamp((t - tA - .1) / .3) : 0;
  const W1 = cEncXCB(-715, 1000, 3.1, -140, -40, -690, 560, -150), W2 = cEncXCB(-722, 1000, 6.2, -128, 10, -706, 640, -140), W2b = cEncXCB(Q.HX + 34, 1000, 13, -(Q.HY + 16), 0, Q.HX + 28, 760, -(Q.HY + 10)), W3 = cEncXCB(-518, 834, 6.4, -68, 0, -518, 500, -236);
  camSet(planoTP(t, [[A, finLentoTN(W1, A, tA - 1.15, 1.05)], [tA - 1.15, finLentoTN(W2, tA - 1.15, tA + .3, 1.05)], [tA + .3, finLentoTN(W2b, tA + .3, tA + 1.05, 1.08)], [tA + 1.05, finLentoTN(W3, tA + 1.05, S.cien, 1.05)]])); fill('#000');
  oficinaMN(t, { hour: 10.6, night: 0, sellan: 1, libres: [Q.MESA], mesa: (x, z) => { if (typeof fotoPlantaTN === 'function') fotoPlantaTN(x + 52, 56, z - 6, 1, {}); }, items: put_ => {
    put_(999.6, () => { if (typeof ventanaPlastTN === 'function') ventanaPlastTN(t, { agujero: ag, lluvia: 1, hx: Q.HX, hy: Q.HY, viento: .7 }); });
    put_(998.5, () => { if (typeof relojCincoTN === 'function') relojCincoTN(OF.CLOCK.x, -OF.CLOCK.y, 999); });
    /* su mesa: la foto de la planta, que tiembla con el hilo de aire */
    put_(Q.MESA[1] - 36.5, () => { if (typeof ssPapeles === 'function') ssPapeles(Q.MESA[0] - 20, 56, Q.MESA[1] - 2, 5); if (typeof fotoPlantaTN === 'function') fotoPlantaTN(Q.MESA[0] + 52, 56, Q.MESA[1] - 6, 1, { tiembla }); });
    put_(bz + 1, () => finCajasTN(bx, bz, Q.CAJA));
    vecTP(put_, t, 'becario', { wide: mira !== 0 && t < tA - 1, happy: t >= tA + .25, blink: win(t, tA - .3, tA) ? true : blinkAt(t, 3) }, bx, bz, { y: by, flip: mira > 0 ? true : mira < 0 ? false : true, after: () => {
      /* el boli: de la mano al plástico */
      if (typeof urBoliSV !== 'function' || bz - CAM.z < 30) return; const h0 = [bx + 20, by + 30, bz - 3], p = [lerp(h0[0] + 8, Q.HX - .6, pincha), lerp(h0[1] + 9, Q.HY - .6, pincha), lerp(h0[2], 998, pincha)], tip = toPx(PJ(p[0], -p[1], p[2])), u = PS(p[2]) * U;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); urBoliSV(ctx, tip[0], tip[1], PI * .78, 17 * u / 430); ctx.restore(); T0(); } });
  } });
  if (t >= tA && t < tA + .5) ono('pop', t, tA, Q.HX + 26, Q.HY + 16, 996, '#eef4ff', .5);
  postFx(t, { tone: [232, 236, 246], vig: .42 }); finCajaTN(); }
/* (2) LA PLANTA 100: la Copia ante el ventanal, la orden sin firmar y la esquina */
function finCienTN(t, T) { const S = TNFIN, Q = FIN_TN, [cx, cz] = Q.COP, [sx, sz] = Q.SILLA, V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : Q.V, M = CLB.MESA;
  /* la esquina: ¡tic!, se levanta; la aprieta contra el cristal (se inclina entera); al separarse, ¡tic!, vuelve a levantarse un poco */
  const aprieta = sm(seg(t, T.aprieta - .5, T.aprieta)) - sm(seg(t, T.tic3 - .4, T.tic3 - .06)),
    esq = t < T.tic2 ? 0 : t < T.aprieta - .08 ? .96 * sm(seg(t, T.tic2, T.tic2 + .2)) + .03 * Math.sin((t - T.tic2) * 9) * clamp(t - T.tic2 - .2) : t < T.tic3 ? lerp(.96, .04, sm(seg(t, T.aprieta - .08, T.aprieta + .1))) : lerp(.04, .5, sm(seg(t, T.tic3, T.tic3 + .18))),
    brillo = win(t, S.cien + 2.2, S.cien + 3) ? seg(t, S.cien + 2.2, S.cien + 3) : win(t, T.tic3 + .3, T.tic3 + 1.1) ? seg(t, T.tic3 + .3, T.tic3 + 1.1) : false, quieta = aprieta <= .001;
  /* ----- las cámaras ----- */
  const gen = cEnc(410, 760, 1.4, -92, 60, 168, -150), copM = cEncXCB(cx + 22, cz, 6.3, -28, 150, cx + 12, cz - 360, -46), dos = cEncXCB(cx - 68, cz, 3.3, -30, 190, cx - 43, cz - 550, -70), mesaC = cEncXCB(M.x - 14, M.z - 30, 4.7, M.top, 90, M.x - 14, 380, -168),
    esqC = cEncXCB(cx + 30, cz, 10.5, -30, 20, cx + 16, cz - 290, -52), esqW = cEncXCB(cx + 24, cz, 9.2, -34, 90, cx + 12, cz - 300, -50), perfil = cEncXCB(cx + 12, cz, 6.8, 0, 205, cx - 4, cz - 380, -48), dosC = cEncXCB(cx - 44, cz, 4.7, 0, 215, cx - 34, cz - 480, -60);
  const tI = T.orden + .55, cams = [[S.cien, finLentoTN(gen, S.cien, S.parte + .8, 1.07)], [S.parte + .8, finLentoTN(copM, S.parte + .8, S.parte + 4, 1.06)], [S.parte + 4, finLentoTN(dos, S.parte + 4, S.orden, 1.06)], [S.orden - .04, finLentoTN(mesaC, S.orden, S.esquina, 1.1)],
    [S.esquina - .04, finLentoTN(esqW, S.esquina, T.tic2, 1.03)], [T.tic2 - .25, finLentoTN(esqC, T.tic2 - .25, T.tic2 + .55, 1.06)], [T.tic2 + .52, finLentoTN(esqW, T.tic2 + .52, S.volvere, 1.05)], [S.volvere - .12, finLentoTN(perfil, S.volvere, S.volvereE, 1.04)], [S.cuec - .14, finLentoTN(dosC, S.cuec, S.cuecE, 1.05)]];
  camSet(planoTP(t, cams)); fill('#000');
  drawClubCB(t, { lamp: 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); finLluviaCristalTN(t, V); }); if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(sz + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 }); });
    put_(Q.RAD[1] - 60, () => { if (typeof radiadorTN === 'function') radiadorTN(t, Q.RAD[0], Q.RAD[1], { calor: 1, luz: .62 }); });
    put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(M.x + 22, -M.top, M.z - 42, 1.6, { brillo: win(t, T.orden - .1, T.orden + .7) ? seg(t, T.orden - .1, T.orden + .7) : false }); });
    { const o = { flip: false, esquina: esq, brillo, encima: (g, w, h, cell) => { if (typeof finReflejoSV === 'function') finReflejoSV(g, w, h, cell, 1); } };
      if (!quieta && typeof copiaDueloTN === 'function') copiaDueloTN(put_, t, cx, cz, { ...o, rot: .26 * aprieta, dx: 22 * aprieta }); else copiaTN(put_, t, cx, cz, o); }
  }, fx: () => {
    /* la luz de la ciudad, que entra por el ventanal; la silla, por delante del cono de la lámpara; y la cartulina, que es lo único claro de la sala */
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .22 * k); const c = PJ(cx + 6, -30, cz), sc = PS(cz); LGT(c[0], c[1], Math.min(300, 60 * sc), '200,214,255', .26 * Math.min(1, 2.4 / sc)); }
    if (t >= S.esquina - .1 && t < S.volvere && typeof calorTN === 'function') calorTN(t, Q.RAD[0] - 8, 60, Q.RAD[1] + 30, 1.1); } });
  for (const c of [T.tic2, T.tic3]) if (t >= c && t < c + .4) { ono('¡tic!', t, c, cx + 50, 64, cz - 4, '#eef2ff', .4); const e = (t - c) / .3; if (e < 1) { const p = PJ(cx + 27, -57, cz - 2), s = PS(cz); ctx.strokeStyle = `rgba(240,246,255,${.9 * (1 - e)})`; ctx.lineWidth = Math.max(1 / U, .7 * s); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 5; i++) { const an = -1.5 + i * .5, r0 = (3 + e * 4) * s, r1 = (6 + e * 9) * s; ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); } ctx.stroke(); } }
  postFx(t, { tone: [220, 216, 236], vig: .66 });
  /* la orden, a pantalla completa: entera, y luego la línea de la firma, vacía */
  { const a = pulsoTP(t, tI, S.esquina - .04, .18, .01); if (a > 0 && typeof ordenTonerPantTN === 'function') { const u = sm(seg(t, tI + .75, tI + 1.45)); finVeloTN(a * .66, '10,10,18');
      ordenTonerPantTN(t, { a, w: lerp(600, 1500, u), x: lerp(.5, .34, u), y: lerp(.5, -.42, u), mira: u, brillo: false }); } }
  finCajaTN(); POS.megafonia = H; }
function sceneFinalTN(t) { T_TP = t; SOL.on = 0; const S = TNFIN, T = finSonTN(), tN = S.cuecE + .08;
  if (t >= tN) { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); return; }
  if (t < S.cien) { finOficinaTN(t, T); fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); fadeTo('#000', seg(t, S.cien - .22, S.cien - .02)); }
  else { finCienTN(t, T); fadeTo('#000', 1 - seg(t, S.cien, S.cien + .7)); } }

/* =========================== EL CARTEL =========================== */
/* LA TARJETA DE FICHAR (440 × 900, como la de «El mañana nunca muere») con una sola frase impresa: RAMIRO LAGOS VOLVERÁ. gris: fotocopiada (gris de tóner,
   con sus rayas); si no, de cartulina y mojada (el agua la ha oscurecido por arriba y la tinta se ha corrido hacia abajo). c.libre: el hueco de abajo */
const CARX_TN = {};
function carTarjetaTN(gris) { const key = gris ? 'gris' : 'mojada'; if (CARX_TN[key]) return CARX_TN[key]; const Wc = 440, Hc = 900, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(gris ? 3341 : 3342);
  g.beginPath(); g.moveTo(18, 0); g.lineTo(Wc - 64, 0); g.lineTo(Wc, 64); g.lineTo(Wc, Hc - 18); g.quadraticCurveTo(Wc, Hc, Wc - 18, Hc); g.lineTo(18, Hc); g.quadraticCurveTo(0, Hc, 0, Hc - 18); g.lineTo(0, 18); g.quadraticCurveTo(0, 0, 18, 0); g.closePath(); g.clip();
  const gr = g.createLinearGradient(0, 0, Wc, Hc); gr.addColorStop(0, 'rgb(247,235,204)'); gr.addColorStop(1, 'rgb(238,222,186)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,250,230' : '150,120,80'},${.04 + r() * .06})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 4, 1); }
  const tin = 'rgb(58,54,62)', raya = 'rgba(176,84,66,.75)', azul = typeof TINTA_MN !== 'undefined' ? TINTA_MN.azul : [40, 70, 150];
  /* el agua: la cartulina, más oscura por arriba, con el borde de la mancha en lenguas */
  if (!gris) { for (let i = 0; i < 26; i++) { const x = i * 17 + r() * 8, w = 14 + r() * 22, h = 190 + r() * 250 + 110 * Math.sin(i * .7); const m = g.createLinearGradient(0, 0, 0, h); m.addColorStop(0, 'rgba(120,92,60,.2)'); m.addColorStop(.8, 'rgba(120,92,60,.13)'); m.addColorStop(1, 'rgba(120,92,60,0)'); g.fillStyle = m; g.fillRect(x, 0, w, h); }
    g.fillStyle = 'rgba(96,74,52,.1)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(r() * Wc, 300 + r() * 560, 14 + r() * 30, 10 + r() * 20, r() * 3, 0, TAU); g.fill(); } }
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '60px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 28, 78); g.font = '700 22px "Space Mono", monospace'; g.fillText('TARJETA DE FICHAR', 28, 112); g.font = '13px "Space Mono", monospace'; g.fillStyle = 'rgb(110,100,96)'; g.fillText('ENERO · PLANTILLA: NO CONSTA', 28, 136);
  g.fillStyle = raya; g.fillRect(28, 152, 384, 2.4);
  /* la frase: en la mojada, la tinta se ha corrido */
  const frase = (al, dy) => { g.fillStyle = tin; g.globalAlpha = al; g.textAlign = 'center'; g.font = '86px "Bebas Neue", sans-serif'; g.fillText('RAMIRO LAGOS', 220, 262 + dy, 380); g.font = '168px "Bebas Neue", sans-serif'; g.fillText('VOLVERÁ', 220, 420 + dy, 384); g.globalAlpha = 1; };
  if (!gris) { for (let k = 9; k >= 1; k--) frase(.05 + .012 * (9 - k), k * 4.2); g.fillStyle = 'rgba(58,54,62,.3)'; for (let i = 0; i < 16; i++) { const x = 44 + r() * 352, y0 = r() < .5 ? 258 : 416, h = 16 + r() * r() * 110; g.fillRect(x, y0, 1.6 + r() * 2.6, h); g.beginPath(); g.arc(x + 1.2, y0 + h, 2 + r() * 1.6, 0, TAU); g.fill(); } }
  frase(gris ? 1 : .9, 0);
  /* cuatro días, todos iguales */
  { const X = [28, 128, 270, 412], Y0 = 462, RH = 44, D = ['L 18', 'M 19', 'X 20', 'J 21']; g.strokeStyle = raya; g.lineWidth = 1.6; g.strokeRect(X[0], Y0, X[3] - X[0], 26 + RH * D.length); g.beginPath(); for (const x of [X[1], X[2]]) { g.moveTo(x, Y0); g.lineTo(x, Y0 + 26 + RH * D.length); } for (let i = 0; i < D.length; i++) { g.moveTo(X[0], Y0 + 26 + i * RH); g.lineTo(X[3], Y0 + 26 + i * RH); } g.stroke();
    g.fillStyle = 'rgb(150,66,50)'; g.font = '700 13px "Space Mono", monospace'; g.textAlign = 'center'; ['DÍA', 'ENTRADA', 'SALIDA'].forEach((s, i) => g.fillText(s, (X[i] + X[i + 1]) / 2, Y0 + 18));
    D.forEach((d, i) => { const y = Y0 + 26 + i * RH + 30; g.fillStyle = tin; g.font = '700 20px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(d, (X[0] + X[1]) / 2, y);
      [['08:00', 1], ['18:00', 2]].forEach(([s, cI]) => { if (i === 3 && cI === 2) return; g.save(); g.translate((X[cI] + X[cI + 1]) / 2 + (r() - .5) * 6, y - 7 + (r() - .5) * 4); g.rotate((r() - .5) * .05); g.fillStyle = cssc(azul, .62 + r() * .3); g.font = '700 23px "Space Mono", monospace'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.strokeStyle = cssc(azul, .4); g.lineWidth = 1.5; g.strokeRect(-44, -16, 88, 32); g.restore(); }); }); }
  g.fillStyle = 'rgb(150,66,50)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('PRÓXIMA JORNADA', 28, 692); g.strokeStyle = raya; g.lineWidth = 1.6; g.setLineDash([8, 6]); g.strokeRect(28, 704, 384, 160); g.setLineDash([]);
  /* la fotocopia: todo a gris, con contraste duro y las rayas del tóner */
  if (gris) { const im = g.getImageData(0, 0, Wc, Hc), d = im.data; for (let y = 0; y < Hc; y++) for (let x = 0; x < Wc; x++) { const q = (y * Wc + x) * 4; if (!d[q + 3]) continue; let li = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; li = li < 150 ? li * .5 : Math.min(236, 96 + (li - 150) * 1.5);
        if (y % 7 === 3) li *= .93; if (((x * 13 + y * 7) % 97) === 0) li *= .8; d[q] = li; d[q + 1] = li; d[q + 2] = Math.min(255, li + 4); } g.putImageData(im, 0, 0);
    g.fillStyle = 'rgba(40,40,46,.1)'; g.fillRect(96, 0, 3, Hc); g.fillRect(318, 0, 1.5, Hc); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(30,30,36,${.2 + r() * .4})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2, 1 + r() * 2); } }
  c.libre = [220, 786]; return CARX_TN[key] = c; }
LOAD_MO.push(['Mojando una tarjeta y plastificando la otra…', () => { carTarjetaTN(false); carTarjetaTN(true); if (typeof tamponSV === 'function') tamponSV('COMPULSADA');
  if (typeof torrePaintMN === 'function' && typeof torreHoraMN === 'function') { torrePaintMN(); torreHoraMN('alba'); } }]);
/* Dos tarjetas iguales. La de cartulina cae primero, mojada; la gris, plastificada, a su lado; el sello; y con el golpe, a boli: «(este se moja)» */
function sceneCartelTN(t) { T_TP = t; SOL.on = 0; const S = TNCAR, a = t - S.A, k = insK(), T = finSonTN(), C = T.carCompases, tG = T.carGolpe, [b0, b1] = T.carBoli, tS = C[2] ?? C[0] + 4.8, tT = C[3] ?? C[0] + 7.2; camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#05070f');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createRadialGradient(W * .5, H * .44, 0, W * .5, H * .44, H * 1.05); g.addColorStop(0, `rgba(30,40,92,${.8 * clamp(a / 1.2)})`); g.addColorStop(1, 'rgba(30,40,92,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  if (typeof lluviaTN === 'function') lluviaTN(t, .6, { a: .5 * clamp(a / .8), viento: .16, col: '170,186,226' });
  const cw = 388 * k, ch = cw * 900 / 440, golpe = t >= tG ? Math.exp(-(t - tG) * 9) : 0, sello = t >= tS ? Math.exp(-(t - tS) * 10) : 0, cae = (t0) => { const e = clamp((t - t0 + .05) / .6); return [e, (1 - sm(e)) * (1 - sm(e))]; };
  const Cm = carTarjetaTN(false), Cg = carTarjetaTN(true);
  /* la mojada, a la izquierda */
  { const [e, f] = cae(C[0]), x = W * .34, y = H * (.452 - f * .95) + golpe * 5 * k * Math.cos((t - tG) * 46), rot = -.032 + f * .2 + golpe * .01; if (e > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = 'rgba(4,6,16,.5)'; ctx.beginPath(); ctx.roundRect(-cw / 2 + cw * .03, -ch / 2 + cw * .045, cw, ch, cw * .04); ctx.fill(); ctx.drawImage(Cm, -cw / 2, -ch / 2, cw, ch);
      /* el brillo del agua y la gota que le baja (y las que le caen encima) */
      { const g = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2); g.addColorStop(.2, 'rgba(190,214,255,0)'); g.addColorStop(.36, 'rgba(190,214,255,.1)'); g.addColorStop(.5, 'rgba(190,214,255,0)'); ctx.fillStyle = g; ctx.fillRect(-cw / 2, -ch / 2, cw - cw * .14, ch); }
      for (let i = 0; i < 3; i++) { const per = 3.6 + i * 1.3, ph = (t - C[0]) / per + i * .37, u = ph % 1, cyc = Math.floor(ph), gx = (hsh(i + cyc * 5.3, 21) - .5) * cw * .7 + Math.sin(u * 9 + i) * cw * .012, uu = Math.floor(u * 9) / 9 + sm(clamp((u * 9 % 1) * 1.5)) / 9, gy = -ch / 2 + uu * ch * .96, rr = cw * .016;
        ctx.strokeStyle = 'rgba(120,96,70,.22)'; ctx.lineWidth = rr * 1.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, Math.max(-ch / 2, gy - ch * .16)); ctx.lineTo(gx, gy); ctx.stroke();
        ctx.fillStyle = 'rgba(70,96,150,.4)'; ctx.beginPath(); ctx.ellipse(gx + rr * .2, gy + rr * .3, rr, rr * 1.5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(212,232,255,.92)'; ctx.beginPath(); ctx.ellipse(gx, gy, rr * .9, rr * 1.4, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(gx - rr * .3, gy - rr * .5, rr * .3, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 7; i++) { const per = .9 + hsh(i, 31) * 1.1, ph = t / per + hsh(i, 32), u = ph % 1, cyc = Math.floor(ph); if (u > .4) continue; const e2 = u / .4, gx = (hsh(i + cyc * 3.1, 33) - .5) * cw * .86, gy = (hsh(i + cyc * 7.7, 34) - .5) * ch * .9, rr = cw * (.012 + e2 * .04);
        ctx.strokeStyle = `rgba(214,230,255,${.7 * (1 - e2)})`; ctx.lineWidth = Math.max(1, cw * .005); ctx.beginPath(); ctx.ellipse(gx, gy, rr, rr * .8, 0, 0, TAU); ctx.stroke(); }
      /* (este se moja): a boli, en el hueco de abajo */
      if (t >= b0) { const eb = seg(t, b0, b1), px = cw * .168, col = typeof TINTA_MN !== 'undefined' ? TINTA_MN.boli : [30, 44, 140]; ctx.save(); ctx.translate(0, (Cm.libre[1] - 450) * cw / 440); ctx.rotate(-.045); let fin = [0, 0];
        if (typeof manoMN === 'function') { const r2 = manoMN(ctx, '(este se moja)', px, eb, col); fin = [r2[1], 0]; } else { ctx.fillStyle = 'rgb(30,44,140)'; ctx.font = `700 ${px}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('(este se moja)'.slice(0, Math.round(14 * eb)), 0, 0); }
        { const rr = seg(t, b1, b1 + .16); if (rr > 0) { ctx.strokeStyle = cssc(col, .9); ctx.lineWidth = px * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-px * 2.4, px * .5); ctx.quadraticCurveTo(0, px * .6, lerp(-px * 2.4, px * 2.5, rr), px * .46); ctx.stroke(); } }
        if (eb > 0 && eb < 1 && typeof urBoliSV === 'function') urBoliSV(ctx, fin[0] + px * .05, px * .1 + Math.sin(t * 38) * px * .1, .8, cw / 440 * 1.1, { L: 900 });
        ctx.restore(); }
      ctx.restore(); T0(); } }
  /* la gris, a la derecha: bajo plástico y con su sello */
  { const [e, f] = cae(C[1] ?? C[0] + 2.4), x = W * .66, y = H * (.452 - f * .95) + (golpe * 3 + sello * 6) * k * Math.cos((t - (golpe > sello ? tG : tS)) * 46), rot = .026 - f * .18 + sello * .008, m = cw * .05; if (e > 0) {
      if (typeof fundaPantTN === 'function') fundaPantTN(x, y, cw + 2 * m, ch + 2 * m, { rot, sombra: .45, cel: cw * .028, leche: .2, cada: 5.2, fase: .3, dentro: g => { g.imageSmoothingEnabled = true; g.drawImage(Cg, -cw / 2, -ch / 2, cw, ch); } });
      else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(Cg, -cw / 2, -ch / 2, cw, ch); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-cw / 2 - m, -ch / 2 - m, cw + 2 * m, ch + 2 * m); ctx.restore(); T0(); }
      /* las gotas, que se quedan redondas encima del plástico */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < 9; i++) { const h1 = hsh(i, 41), v = .03 + hsh(i, 42) * .05, tt = t * v + hsh(i, 43), u = ((Math.floor(tt * 5) / 5 + sm(clamp((tt * 5 % 1) * 2.2)) / 5) % 1), rr = cw * (.012 + h1 * .012), gx = (h1 - .5) * cw * .9, gy = -ch / 2 + u * ch, al = clamp(u * 12) * clamp((1 - u) * 12) * e;
        ctx.fillStyle = `rgba(30,50,90,${.3 * al})`; ctx.beginPath(); ctx.ellipse(gx + rr * .15, gy + rr * .25, rr, rr * 1.15, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(208,230,252,${.75 * al})`; ctx.beginPath(); ctx.ellipse(gx, gy, rr * .9, rr * 1.05, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.95 * al})`; ctx.beginPath(); ctx.arc(gx - rr * .3, gy - rr * .36, rr * .28, 0, TAU); ctx.fill(); }
      ctx.restore(); T0();
      /* COMPULSADA: en el hueco de abajo, torcido */
      if (t >= tS - .12 && typeof selloPantSV === 'function') { const ly = (Cg.libre[1] - 450) * cw / 440, sxp = x - ly * Math.sin(rot), syp = y + ly * Math.cos(rot); selloPantSV(t, 'COMPULSADA', { x: sxp / W, y: syp / H, w: cw / k * .86, u: clamp((t - tS + .12) / .34), rot: rot - .1 }); } } }
  if (typeof lluviaTN === 'function') lluviaTN(t, .28, { a: .34 * clamp(a / .8), viento: .16, col: '190,206,240' });
  if (t >= tS && t < tS + .9) onomaGO(t, tS, '¡PAM!', .86, .24, '236,226,255'); if (t >= tG && t < tG + .1) fadeTo('#fff', .14 * (1 - (t - tG) / .1));
  /* abajo, pequeño */
  { const u = clamp((t - tT) / .8); if (u > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * .92; ctx.fillStyle = 'rgb(206,212,236)'; ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('OPERACIÓN TÓNER', W * .5, H * .938); ctx.font = `${22 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(140,148,184)'; ctx.fillText('ALMAGRE STUDIOS', W * .5, H * .972); ctx.restore(); T0(); } }
  fadeTo('#000', 1 - seg(t, S.A + .15, S.A + .6)); }
