/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · ASUNTOS PENDIENTES, LOS TÍTULOS y MARTES DE CARNAVAL (agente D)
   scenePrologoCV (CVPRO): Ciudad Rejilla, lunes, a las once de la noche. La Torre, con la planta 100 encendida. Dentro, la Copia ante el
     ventanal; sobre la mesa, bajo la lámpara, la orden sin firmar; Blas, que ha subido a preguntar. La megafonía repasa lo pendiente: una
     palabra, «Volveré». Ella mira la orden y, por el ventanal, unas luces cálidas muy lejos. «¿Adónde?» «Volveré.» Tac, tac, tac. Abajo, en la
     parada, el siete: en el letrero, ALMAGRE; en la ventanilla, una cartulina gris. Se va. Arriba, Blas, solo: «Dirección ha salido. Volverá».
   sceneTitulosCV (CVTTL): sobre negro, confeti gris de tóner que al caer coge color; UN PATO NUNCA ES SUFICIENTE en letras de cartón de
     caja pegadas con celo; a la «O» de PATO le cae encima una fedora de cartón.
   scenePlazaCV (CVPLZ): la Plaza Mayor, Martes de Carnaval, a las diez. El bando desde el balcón; el barrido por las fedoras de cartón (cada
     una distinta) hasta Lina, que cuenta; el puesto de Madame Dúplex; Fermín: «¡Cu-cuac!»; llega el siete: la puerta, tac, tac, tac; la cara
     de Lina; la Copia cruza por delante de todos los Ramiros, que se vuelven; el corro, el aplauso y los dieces; los tres que saben quién es;
     «¡Échela!»; el alcalde; y la Copia, quieta en medio, con el confeti resbalándole, mientras A.L.M.A. se va a la terraza.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_CV, de 65_musica.js: se leen al dibujar, nunca en la carga) y,
   si no existe, las mismas cuentas desde las marcas. Lo de otros módulos (10_patos.js, 20_carnaval.js) se llama con guarda y tiene aquí un
   dibujo de reserva sencillo.
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
/* un instante de la tabla de la música (SON_CV[escena][clave], o SON_CV[clave] si esc es null), o el de reserva */
const iniSonCV = (esc, k, def) => { const Z = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const iniR2CV = v => Math.round(v * 100) / 100;
/* la fase de los «tac» (cuántos lleva dados, con decimales) y lo que ha avanzado con ellos */
const iniFaseCV = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const iniAvanceCV = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* un velo para los insertos */
function iniVeloCV(a, col = '10,10,18') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* LA COPIA (la de 10_patos.js; si no está, la del duelo): mira a la izquierda salvo flip: false */
function iniCopiaCV(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); const { confeti, clavel, apoyada, empuja, ...r } = o;
  const R = typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, r) : copiaTN(put_, t, x, z, r); if (confeti > 0 && R) put_(z - .4, () => plzResbalaCV(t, R, confeti)); return R; }
/* RAMIRO, con su gabardina y su fedora (el de 10_patos.js o el de siempre) */
function iniRamiroCV(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.f || {}), ...(o.anda ? andarTP(t, .26) : {}) }), x, z, { flip: o.flip, y: o.y }); }
/* UN VECINO DISFRAZADO DE RAMIRO (el de 10_patos.js; si no está, el vecino con la fedora de «¿Truco o pato?») */
function iniDisfrazCV(put_, t, id, f, x, z, o = {}) { if (typeof disfrazCV === 'function') return disfrazCV(put_, t, id, f, x, z, o);
  vecTP(put_, t, id, f, x, z, { ...o, after: () => { if (z - CAM.z > 30 && typeof gorroTP === 'function') gorroTP('fedora', id, f, x, o.y ?? 0, z, { flip: o.flip }); if (o.after) o.after(); } }); }
/* LINA, con su paraguas rosa cerrado: o.apunta (0…1: lo levanta y señala con él hacia donde mira) */
function iniLinaCV(put_, t, f, x, z, o = {}) { const mira = !!o.flip, ap = o.apunta ?? 0; vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z < 30) return;
    if (typeof nocParaguasRR === 'function') nocParaguasRR(x + (mira ? 10 : -10), (o.y ?? 0) + 8 * ap, z, !mira, (mira ? 1 : -1) * lerp(.12, 1.05, ap)); if (o.after) o.after(); } }); }
/* el letrero del siete: en Rejilla, de noche, y en la plaza, por la mañana, el destino es ALMAGRE (el autobús lo lleva pintado con REJILLA) */
function iniLetreroCV(x0, z, L, dir, txt = '7  ALMAGRE', bob = 0) { if (z - CAM.z < 30) return; const xa = dir < 0 ? x0 + 6 : x0 + L - 306, a = PJ(xa, -296 + bob, z - 1.5), b = PJ(xa + 300, -270 + bob, z - 1.5), s = PS(z);
  ctx.fillStyle = 'rgb(30,26,24)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(255,190,60)'; ctx.font = `700 ${20 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + .6 * s); }
const INI_COL_CV = [[236, 90, 120], [250, 200, 70], [90, 180, 220], [120, 200, 110], [200, 120, 230], [250, 140, 40]];

/* =====================================================================
   ASUNTOS PENDIENTES · la planta 100 de la Torre, lunes 8 de febrero, a las once de la noche
   Planos: la Torre, de lejos, con la planta 100 encendida · la sala: la lámpara sobre la mesa, la Copia ante el ventanal, Blas · la Copia ·
   los tres (Blas, la mesa, la Copia) · la mesa: la orden, y a toda pantalla su línea de firma, vacía · la Copia: mira la orden, se vuelve al
   cristal y, muy lejos, se encienden unas luces cálidas · Blas · «Volveré.» · tac, tac, tac · la parada: el siete, ALMAGRE; se va · Blas, solo.
   ===================================================================== */
/* COP, la Copia ante el cristal; BLAS; SILLA, la de Dirección (vacía: nunca se sienta); SALE, hasta dónde llega con los tres «tac»;
   BUS, dónde para el morro... el centro del siete en la parada de Rejilla (pasada la marquesina, que taparía el letrero); LUZ, las luces
   de Almagre, muy lejos, por el ventanal (en el plano de la ciudad pintada) */
const PRO_CV = { COP: CVV.CIEN.copia, BLAS: CVV.CIEN.blas, SILLA: [520, 640], SALE: [626, 664], BUS: [1640, 840], LUZ: [1610, 4480] };
let PRO_T_CV = null;
function proTiemposCV() { if (PRO_T_CV) return PRO_T_CV; const S = CVPRO, q = iniSonCV(null, 'tac', typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), t0 = iniR2CV(S.tac + .5);
  return PRO_T_CV = { q, ding: iniSonCV('CVPRO', 'ding', iniR2CV(S.parte - 1.45)), tacs: iniSonCV('CVPRO', 'tacs', [t0, iniR2CV(t0 + q), iniR2CV(t0 + 2 * q)]), ascensor: iniSonCV('CVPRO', 'ascensor', iniR2CV(S.tac + 2.45)), bus: iniSonCV('CVPRO', 'bus', iniR2CV(S.bus + .1)),
    busPuerta: iniSonCV('CVPRO', 'busPuerta', iniR2CV(S.bus + .7)), busSale: iniSonCV('CVPRO', 'busSale', iniR2CV(S.bus + 1.4)) }; }
/* LAS LUCES DE ALMAGRE por el ventanal: un puñado de puntos cálidos en una loma, detrás de la cuadrícula fría de la ciudad (k 0…1: se encienden) */
function proLucesCV(t, k) { if (k <= .01 || typeof FIN_SV === 'undefined') return; const V = FIN_SV.V, x = V.x - .6, hueco = poly3([[x, -V.y1, V.z0], [x, -V.y1, V.z1], [x, -V.y0, V.z1], [x, -V.y0, V.z0]]); if (!hueco) return;
  const [lx, lz] = PRO_CV.LUZ, s = PS(lz) * 2.7, c = PJ(lx, -30, lz); ctx.save(); ctx.clip(hueco);
  /* el hueco entre dos torres: un trozo de noche y la loma */
  { const g = ctx.createRadialGradient(c[0], c[1], 4 * s, c[0], c[1], 150 * s); g.addColorStop(0, `rgba(12,14,32,${.96 * k})`); g.addColorStop(.6, `rgba(12,14,32,${.9 * k})`); g.addColorStop(1, 'rgba(12,14,32,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 150 * s, c[1] - 150 * s, 300 * s, 300 * s); }
  ctx.fillStyle = `rgba(28,30,50,${k})`; ctx.beginPath(); ctx.moveTo(c[0] - 120 * s, c[1] + 26 * s); ctx.quadraticCurveTo(c[0] - 10 * s, c[1] - 16 * s, c[0] + 120 * s, c[1] + 26 * s); ctx.fill();
  { const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 90 * s); g.addColorStop(0, `rgba(255,190,110,${.46 * k})`); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 90 * s, c[1] - 90 * s, 180 * s, 180 * s); }
  for (let i = 0; i < 16; i++) { const dx = (hsh(i, 201) - .5) * 130, dy = 6 - Math.cos(dx / 70) * 14 + hsh(i, 202) * 12, on = clamp(k * 2.4 - hsh(i, 203) * 1.4), tw = .72 + .28 * Math.sin(t * (2 + hsh(i, 204) * 3) + i * 2.1), r = Math.max(1.6 / U, (3 + hsh(i, 205) * 2.6) * s);
    if (on <= 0) continue; ctx.fillStyle = `rgba(${i % 5 === 0 ? '255,150,90' : i % 3 === 0 ? '255,236,170' : '255,204,120'},${on * tw})`; ctx.fillRect(c[0] + dx * s - r / 2, c[1] + dy * s - r / 2, r, r); }
  /* el farolillo más alto: el reloj de la torre de Almagre */
  { const p = [c[0] + 8 * s, c[1] - 14 * s], r = Math.max(1.3 / U, 3 * s); ctx.fillStyle = `rgba(255,244,200,${clamp(k * 2 - .8)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* (1) LA TORRE, de lejos */
function proTorreCV(t, a, b) { const u = seg(t, a, b);
  if (typeof finTorreSV === 'function' && typeof TORRE_MN !== 'undefined') finTorreSV(t, TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3050, -3190, sm(u)), lerp(.122, .138, u), 0, -10), { vig: .7, k: 1.5 });
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .86); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .025); ctx.restore(); T0(); postFx(t, { tone: [214, 218, 240], vig: .7 }); } }
/* (2) LA PLANTA 100. sola: ya se ha ido (el último plano) */
function proCienCV(t, T, sola) { const S = CVPRO, Q = PRO_CV, [cx, cz] = Q.COP, [bx, bz] = Q.BLAS, [sx, sz] = Q.SILLA, V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 }, M = CLB.MESA, tInt = S.cien + 2.3;
  /* la Copia: de cara al cristal; durante el inserto se vuelve a la mesa (mira la orden); un «tac» y otra vez al cristal; «Volveré»; y se va: tac, tac, tac */
  const tOrden = S.asunto + 1.45, tMira = S.mira - .05, tGira = S.mira + 1.05, gira = seg(t, tGira - .06, tGira + .3), aMesa = t >= tOrden + .6 && t < tGira + .12, tV = T.tacs[0] - T.q,
    fase = iniFaseCV(t, T.tacs), av = iniAvanceCV(fase) / T.tacs.length, seVa = t >= tV, cox = lerp(cx, Q.SALE[0], av), coz = lerp(cz, Q.SALE[1], av), luces = sm(seg(t, tGira + .3, tGira + 1.3)),
    brillo = win(t, tInt + 1.6, tInt + 2.4) ? seg(t, tInt + 1.6, tInt + 2.4) : win(t, S.volvereE - .5, S.volvereE + .3) ? seg(t, S.volvereE - .5, S.volvereE + .3) : false;
  /* Blas: escucha (mira arriba); da un paso para preguntar; la sigue con la mirada; al final, solo, mira al cristal y luego a la mesa */
  const paso = sm(seg(t, S.adonde - .5, S.adonde - .05)), blx = bx + 26 * paso, blz = bz, bFlip = sola ? t < S.hasalido + 1.7 : true,
    bF = { wide: win(t, S.volvere + .2, S.tac + .4) || (sola && t < S.hasalido + .9), sad: sola && t >= S.hasalido + 1.7, blink: win(t, S.adonde - .4, S.adonde - .2) ? true : blinkAt(t, 5) };
  /* ----- las cámaras ----- */
  const gen = cEnc(410, 760, 1.4, -92, 60, 168, -150), copM = cEncXCB(cx + 22, cz, 6.3, -28, 150, cx + 12, cz - 360, -46), tres = cEncXCB(470, 720, 3.4, -30, 190, 470, 170, -70), mesaC = cEncXCB(M.x - 14, M.z - 30, 4.7, M.top, 90, M.x - 14, 380, -168),
    perfil = cEncXCB(cx + 12, cz, 6.8, 0, 205, cx - 4, cz - 380, -48), blasM = cEncXCB(bx + 40, bz, 6.6, -26, 150, bx + 30, bz - 340, -44);
  const cams = sola ? [[0, torLentoMN(tres, S.hasalido - .1, S.END, 1.06)]] : [[tInt, torLentoMN(gen, tInt, S.parte + 2.5, 1.07)], [S.parte + 2.5, torLentoMN(copM, S.parte + 2.5, S.asunto, 1.06)], [S.asunto - .1, torLentoMN(tres, S.asunto - .1, tOrden, 1.04)],
    [tOrden, torLentoMN(mesaC, tOrden, tMira, 1.1)], [tMira, torLentoMN(perfil, tMira, S.adonde, 1.05)], [S.adonde - .14, torLentoMN(blasM, S.adonde, S.adondeE, 1.05)], [S.volvere - .16, torLentoMN(perfil, S.volvere - .16, S.volvereE + .2, 1.06)],
    [S.volvereE + .25, torLentoMN(tres, S.volvereE + .25, S.bus, 1.05)]];
  camSet(planoTP(t, cams)); fill('#000');
  drawClubCB(t, { lamp: 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); proLucesCV(t, sola ? 1 : luces); }); if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(sz + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 }); });
    put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(M.x + 22, -M.top, M.z - 42, 1.6, { brillo: win(t, tOrden + .1, tOrden + .9) ? seg(t, tOrden + .1, tOrden + .9) : false }); });
    if (!sola) iniCopiaCV(put_, t, cox, coz, { flip: seVa ? true : (gira > 0 && gira < 1 ? gira < .4 : aMesa), brillo, ...(seVa ? { anda: 1, fase } : gira > 0 && gira < 1 ? { anda: 1, fase: gira } : {}),
      encima: (g, w, h, cell) => { if (typeof finReflejoSV === 'function' && !seVa && !aMesa) finReflejoSV(g, w, h, cell, 1); } });
    blasCV(put_, t, bF, blx, blz, { flip: bFlip });
  }, fx: () => {
    /* la luz de la ciudad, que entra por el ventanal; la silla, por delante del cono de la lámpara; y la cartulina, que es lo único claro de la sala */
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .22 * k); if (!sola) { const c = PJ(cox + 6, -30, coz), sc = PS(coz); LGT(c[0], c[1], Math.min(300, 60 * sc), '200,214,255', .26 * Math.min(1, 2.4 / sc)); } } } });
  /* el ascensor (fuera de cuadro, a la izquierda): ¡ding!, y la luz de su puerta, que se abre sobre la moqueta */
  if (!sola && t >= T.ascensor) { const ab = sm(seg(t, T.ascensor + .15, T.ascensor + .65)), P = poly3([[250, -.4, 470], [250 + 150 * ab, -.4, 470], [470 + 200 * ab, -.4, 660], [470, -.4, 660]]); if (P && ab > 0) { ctx.fillStyle = `rgba(255,226,160,${.2 * ab})`; ctx.fill(P); }
    if (t < T.ascensor + .5) ono('¡ding!', t, T.ascensor, 400, 130, 560, '#ffe6a8', .5); }
  /* los «tac»: el de volverse al cristal y los tres de irse */
  if (!sola) { if (t >= tGira && t < tGira + .35) ono('tac', t, tGira, cx - 50, 10, cz - 4, '#aab2c8', .35);
    T.tacs.forEach((c, i) => { if (t >= c && t < c + .4) { const u = (i + 1) / T.tacs.length; ono('tac', t, c, lerp(cx, Q.SALE[0], u) + 44, 8, lerp(cz, Q.SALE[1], u) - 4, '#aab2c8', .4); } }); }
  postFx(t, { tone: [220, 216, 236], vig: .66 });
  /* la orden, a toda pantalla: entera, y luego su línea de firma, vacía */
  if (!sola) { const tI = tOrden + .3, a = pulsoTP(t, tI, tMira - .02, .18, .01); if (a > 0 && typeof ordenTonerPantTN === 'function') { const u = sm(seg(t, tI + 1.0, tI + 1.6)); iniVeloCV(a * .66);
      ordenTonerPantTN(t, { a, w: lerp(520, 1500, u), x: lerp(.5, .34, u), y: lerp(.58, -.42, u), mira: u, brillo: false }); } }
  for (const k of ['blas', 'copia', 'megafonia']) POS[k] = H; }
/* (3) LA PARADA DE REJILLA: el siete, con ALMAGRE en el letrero y una cartulina gris en la ventanilla; cierra la puerta y se va */
function proCalleCV(t, T) { const S = CVPRO, [BX, BZ] = PRO_CV.BUS, L = typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100, u = seg(t, T.busSale, T.busSale + 3.4), bx = BX + 2700 * u * u * (.4 + .6 * u), x0 = bx - L / 2, door = 1 - sm(seg(t, T.busPuerta - .1, T.busPuerta + .4)), frente = x0 + L;
  const c0 = cEnc(BX + L / 2 - 300, BZ, 2.05, -160, 0, 190, -140); camSet(torPushMN(c0, lerp(1.06, 1, sm(seg(t, S.bus, S.bus + 1.6))))); fill('#000');
  drawRJ(t, { night: 1, power: 1, cars: false, walkers: false, wet: .3, bill2: 'no', items: put_ => {
    put_(BZ, () => { if (typeof ssBus !== 'function') return; ssBus(t, bx, BZ, { dir: 1, door, v: u > 0 ? 480 : 0, lights: 1, inside: .62, night: true }); iniLetreroCV(x0, BZ, L, 1, '7  ALMAGRE', u > 0 ? Math.sin(t * 9) * .8 : 0);
      /* la cartulina, de pie en su asiento, en la primera ventanilla */
      { const wx = frente - 235, a = PJ(wx - 55, -272, BZ - 1), b = PJ(wx + 55, -190, BZ - 1); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); iniCopiaCV((z, f) => f(), t, wx, BZ - 1.2, { y: 196, flip: false, shadow: false, brillo: false }); ctx.restore(); T0();
        ctx.fillStyle = 'rgba(190,214,255,.16)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } });
  } });
  postFx(t, { tone: [206, 214, 255], vig: .55 }); POS.megafonia = H; POS.copia = H; }
function scenePrologoCV(t) { T_TP = t; SOL.on = 0; const S = CVPRO, T = proTiemposCV(), tInt = S.cien + 2.3, tBus = S.bus, tFin = S.hasalido - .12;
  if (t < tInt) { proTorreCV(t, S.A, tInt); POS.megafonia = 0; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.1)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); }
  else if (t >= tBus && t < tFin) { proCalleCV(t, T); fadeTo('#000', 1 - seg(t, tBus, tBus + .3)); fadeTo('#000', seg(t, tFin - .25, tFin - .02)); }
  else { proCienCV(t, T, t >= tFin); if (t < tBus) { fadeTo('#000', 1 - seg(t, tInt, tInt + .6)); fadeTo('#000', seg(t, tBus - .22, tBus - .02)); } else { fadeTo('#000', 1 - seg(t, tFin, tFin + .4)); fadeTo('#000', seg(t, S.END - 1.1, S.END - .15)); } } }

/* =====================================================================
   LOS TÍTULOS · «UN PATO NUNCA ES SUFICIENTE»
   Sobre negro. Confeti gris de tóner que cae; al llegar abajo coge color. El título, letra a letra, en cartón de caja pegado con celo. A la
   «O» de PATO le cae encima una fedora de cartón (el golpe de la música): la «O» se aplasta un poco y salta un puñado de confeti de colores.
   ===================================================================== */
const TTL_CV = { LIN: ['UN PATO NUNCA', 'ES SUFICIENTE'], O: [0, 6], PAL: 5, Y: [-.12, .205], CINTA: 'Ramiro Lagos en' };
const TTLX_CV = { k: 0, L: null, fs: 0 };
/* una letra de cartón de caja (una vez por tamaño): el canto ondulado por debajo, la cara de kraft con sus rayas y algún resto de la imprenta de la caja */
function ttlCartonCV(ch, font, fs, w, n) { const cw = Math.ceil(w + fs * .3), chh = Math.ceil(fs * 1.16), c = mk(cw, chh), g = c.getContext('2d'), c2 = mk(cw, chh), g2 = c2.getContext('2d'), cx = cw / 2, by = chh * .84, e = fs * .011, r = mulberry32(700 + n * 31);
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g2.font = font; g2.textAlign = 'center'; g2.textBaseline = 'alphabetic';
  /* el canto: el grosor del cartón, con su onda */
  for (let d = 7; d >= 1; d--) { g.fillStyle = d % 2 ? 'rgb(104,72,42)' : 'rgb(150,110,68)'; g.fillText(ch, cx + d * e * .8, by + d * e); }
  /* la cara */
  g2.fillStyle = `rgb(${200 + Math.round(r() * 12)},${158 + Math.round(r() * 10)},${106 + Math.round(r() * 8)})`; g2.fillText(ch, cx, by); g2.globalCompositeOperation = 'source-atop';
  g2.fillStyle = 'rgba(124,86,48,.22)'; for (let y = 0; y < chh; y += fs * .034) g2.fillRect(0, y, cw, Math.max(1, fs * .008));
  for (let i = 0; i < 26; i++) { g2.fillStyle = r() < .5 ? 'rgba(255,238,204,.1)' : 'rgba(96,62,30,.09)'; g2.fillRect(r() * cw, r() * chh, fs * (.04 + r() * .2), fs * (.01 + r() * .03)); }
  { const gr = g2.createLinearGradient(0, by - fs * .72, 0, by); gr.addColorStop(0, 'rgba(255,240,210,.2)'); gr.addColorStop(.5, 'rgba(255,240,210,0)'); gr.addColorStop(1, 'rgba(80,50,24,.2)'); g2.fillStyle = gr; g2.fillRect(0, 0, cw, chh); }
  /* lo que traía impreso la caja: una franja, unas flechas de «este lado arriba» o un trozo de FRÁGIL */
  if (n % 6 === 1) { g2.save(); g2.translate(cx, by - fs * .34); g2.rotate(-.5 + r() * .3); g2.fillStyle = 'rgba(150,40,36,.3)'; g2.fillRect(-fs, -fs * .05, 2 * fs, fs * .1); g2.restore(); }
  else if (n === 12) { g2.fillStyle = 'rgba(46,58,96,.4)'; g2.font = `${fs * .26}px "Bebas Neue", sans-serif`; g2.save(); g2.translate(cx, by - fs * .2); g2.rotate(.12); g2.fillText('FRÁGIL', 0, 0); g2.restore(); }
  else if (n === 4 || n === 19) { g2.fillStyle = 'rgba(40,40,48,.4)'; for (const sx of [-1, 1]) { g2.beginPath(); g2.moveTo(cx + sx * fs * .07 - fs * .05, by - fs * .42); g2.lineTo(cx + sx * fs * .07, by - fs * .54); g2.lineTo(cx + sx * fs * .07 + fs * .05, by - fs * .42); g2.fill(); g2.fillRect(cx + sx * fs * .07 - fs * .016, by - fs * .43, fs * .032, fs * .13); } }
  g.drawImage(c2, 0, 0); g.strokeStyle = 'rgba(74,48,24,.85)'; g.lineWidth = Math.max(1, fs * .011); g.lineJoin = 'round'; g.strokeText(ch, cx, by);
  c.cx = cx; c.by = by; return c; }
function ttlLetrasCV() { const k = insK(); if (TTLX_CV.L && TTLX_CV.k === k) return TTLX_CV.L; const fs = Math.round(282 * k), font = `${fs}px "Bebas Neue", sans-serif`, L = [], gm = mk(8, 8).getContext('2d'); let pal = 0; gm.font = font;
  TTL_CV.LIN.forEach((txt, j) => { const ws = [...txt].map(ch => ch === ' ' ? fs * .2 : gm.measureText(ch).width + fs * .04), tot = ws.reduce((a, b) => a + b, 0); let x = -tot / 2, m = 0;
    [...txt].forEach((ch, i) => { const w = ws[i]; if (ch === ' ') { pal++; m = 0; } else L.push({ ch, j, i, x: x + w / 2, w, n: L.length, pal, m: m++, c: ttlCartonCV(ch, font, fs, w, L.length) }); x += w; }); pal++; });
  TTLX_CV.k = k; TTLX_CV.fs = fs; return TTLX_CV.L = L; }
/* un trozo de celo (en pantalla): w × h, girado; amarillento y medio transparente, con su brillo y los dos cortes en sierra */
function ttlCeloCV(x, y, w, h, rot, a = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(238,226,176,.62)'; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2);
  ctx.lineTo(w / 2, -h / 2); for (let i = 1; i <= 4; i++) ctx.lineTo(w / 2 - (i % 2 ? h * .14 : 0), -h / 2 + h * i / 4); ctx.lineTo(-w / 2, h / 2); for (let i = 3; i >= 0; i--) ctx.lineTo(-w / 2 + (i % 2 ? h * .14 : 0), -h / 2 + h * i / 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-w / 2 + h * .2, -h / 2 + h * .12, w - h * .4, h * .16); ctx.restore(); }
/* LA FEDORA DE CARTÓN, de lado (en pantalla, para los títulos): s = px por cm; el origen, en el centro del ala */
function ttlFedoraCV(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const K = 'rgb(202,160,108)', D = 'rgb(112,78,46)', M = 'rgb(168,128,82)';
  /* la solapa de la caja, que asoma por detrás de la copa */
  ctx.fillStyle = M; ctx.strokeStyle = D; ctx.lineWidth = Math.max(1, .7 * s); ctx.beginPath(); ctx.moveTo(-17 * s, -22 * s); ctx.lineTo(-33 * s, -31 * s); ctx.lineTo(-30 * s, -10 * s); ctx.lineTo(-16 * s, -6 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
  /* la copa, con su pellizco */
  ctx.fillStyle = K; ctx.beginPath(); ctx.moveTo(-21 * s, -3 * s); ctx.lineTo(-18 * s, -30 * s); ctx.lineTo(-6 * s, -34 * s); ctx.lineTo(1 * s, -29 * s); ctx.lineTo(9 * s, -35 * s); ctx.lineTo(19 * s, -31 * s); ctx.lineTo(22 * s, -3 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(124,86,48,.24)'; for (let yy = -36; yy < 0; yy += 2.6) ctx.fillRect(-24 * s, yy * s, 48 * s, .6 * s); ctx.fillStyle = 'rgba(46,58,96,.6)'; ctx.font = `${7.5 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FRÁGIL', 2 * s, -21 * s); ctx.restore();
  /* la cinta: precinto marrón, con su brillo */
  ctx.fillStyle = 'rgb(134,88,48)'; ctx.fillRect(-21.4 * s, -12 * s, 43 * s, 7.5 * s); ctx.fillStyle = 'rgba(255,236,200,.3)'; ctx.fillRect(-21.4 * s, -11 * s, 43 * s, 1.6 * s);
  /* el ala: una plancha, con el canto ondulado a la vista */
  ctx.fillStyle = K; ctx.beginPath(); ctx.moveTo(-41 * s, -1 * s); ctx.lineTo(38 * s, -5 * s); ctx.lineTo(43 * s, 0); ctx.lineTo(40 * s, 3.4 * s); ctx.lineTo(-38 * s, 4.4 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(112,78,46,.8)'; ctx.lineWidth = Math.max(1, .5 * s); ctx.beginPath(); for (let i = -36; i <= 38; i += 3) { ctx.moveTo(i * s, 1.6 * s); ctx.lineTo((i + 1.5) * s, 3.6 * s); } ctx.stroke();
  ctx.restore(); ttlCeloCV(x + (12 * Math.cos(rot) + 24 * Math.sin(rot)) * s, y + (12 * Math.sin(rot) - 24 * Math.cos(rot)) * s, 17 * s, 5.5 * s, rot - .5); }
/* EL CONFETI de los títulos (en pantalla): gris de tóner arriba; al llegar abajo (o.umbral, fracción de la altura) coge color. o.color (0…1): todo de
   color · o.n · o.a · o.desde (segundos de ventaja: ya está cayendo) */
function ttlConfetiCV(t, t0, o = {}) { const a = o.a ?? 1; if (a <= .01) return; const n = o.n ?? 170, k = insK(), y0 = o.umbral ?? .56, col = o.color ?? 0, e = t - t0 + (o.desde ?? 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const v = .15 + hsh(i, 41) * .13, ph = e * v - hsh(i, 42) * .62; if (ph < 0) continue; const ci = Math.floor(ph / 1.16), u = ph - ci * 1.16 - .06, x = hsh(i + ci * 7.3, 44) * W + Math.sin(t * (1.1 + hsh(i, 43)) + i) * 28 * k, y = u * H;
    const c = clamp(Math.max(col, (u - y0 - hsh(i, 45) * .16) / .09)), g0 = 92 + hsh(i, 46) * 96, C = INI_COL_CV[i % 6], w = (12 + hsh(i, 47) * 9) * k, h = w * .58, fl = Math.cos(t * (3 + hsh(i, 49) * 3) + i * 1.7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1.2 + hsh(i, 48) * 2) * (i % 2 ? 1 : -1) + i); ctx.scale(1, .25 + .75 * Math.abs(fl)); ctx.fillStyle = `rgb(${Math.round(lerp(g0, C[0], c))},${Math.round(lerp(g0, C[1], c))},${Math.round(lerp(g0 + 6, C[2], c))})`; ctx.fillRect(-w / 2, -h / 2, w, h);
    if (fl < 0) { ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(-w / 2, -h / 2, w, h); } ctx.restore(); }
  ctx.restore(); T0(); }
/* el puñado que salta con el golpe: de colores */
function ttlSaltaCV(t, t0, x, y, n = 46) { const e = t - t0; if (e < 0 || e > 2.4) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const an = -PI * (.08 + .84 * hsh(i, 61)), v = (300 + hsh(i, 62) * 520) * k, dr = Math.exp(-e * 1.5), px = x + Math.cos(an) * v * (1 - dr) / 1.5, py = y + Math.sin(an) * v * (1 - dr) / 1.5 + 190 * k * e * e, C = INI_COL_CV[i % 6], w = (9 + hsh(i, 63) * 7) * k;
    ctx.save(); ctx.globalAlpha = clamp((2.4 - e) / .6); ctx.translate(px, py); ctx.rotate(e * (3 + hsh(i, 64) * 5) + i); ctx.scale(1, .3 + .7 * Math.abs(Math.cos(e * (5 + hsh(i, 65) * 4) + i))); ctx.fillStyle = `rgb(${C[0]},${C[1]},${C[2]})`; ctx.fillRect(-w / 2, -w * .29, w, w * .58); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneTitulosCV(t) { T_TP = t; SOL.on = 0; const S = CVTTL, A = S.A, k = insK(), tema = iniSonCV('CVTTL', 'tema', iniR2CV(A + .2)), G = iniSonCV('CVTTL', 'golpe', iniR2CV(tema + 7)), L = ttlLetrasCV(), fs = TTLX_CV.fs,
    /* cada palabra entra en el uno de un compás de la charanga (los de la música, o repartidos hasta dos compases antes del golpe) */
    C = iniSonCV('CVTTL', 'compases', Array.from({ length: TTL_CV.PAL }, (_, i) => iniR2CV(tema + i * Math.min(1, (G - tema - 2) / TTL_CV.PAL)))), t1 = C[0];
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  /* un poco de aire: el negro no es plano */
  { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * .46, H * .1, W / 2, H * .46, H * .95); g.addColorStop(0, 'rgb(30,28,34)'); g.addColorStop(1, 'rgb(6,6,10)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  const cf = typeof confetiPantCV === 'function';
  /* el confeti de detrás (el que cae por delante va al final) */
  if (cf) confetiPantCV(t, { t0: A - 2.2, gris: 1, colorDesde: .62, banda: .1, n: 130, a: .7, k: 1.1, seed: 1 }); else ttlConfetiCV(t, A + .7, { n: 110, a: .75 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  const eg = t - G, tiembla = eg > 0 && eg < .4 ? Math.sin(eg * 60) * 5 * k * (1 - eg / .4) : 0, O = L.find(q => q.j === TTL_CV.O[0] && q.i === TTL_CV.O[1]);
  /* la cinta de carrocero de arriba, a rotulador */
  { const a = clamp((t - (t1 - .55)) / .25); if (a > 0) { const w = 420 * k, h = 64 * k, x = W / 2 - 520 * k, y = H * (.5 + TTL_CV.Y[0]) - fs * .6; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + tiembla); ctx.rotate(-.05); ctx.fillStyle = 'rgb(232,220,180)'; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-w / 2, -h / 2, w, h * .16); ctx.fillStyle = 'rgb(34,36,52)'; ctx.font = `700 ${48 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(TTL_CV.CINTA, 0, 2 * k); ctx.restore(); } }
  /* las letras: cada una llega de un salto, se asienta, y luego su celo */
  for (const q of L) { const ta = (C[q.pal] ?? C[C.length - 1]) + q.m * .055, u = seg(t, ta, ta + .24); if (u <= 0) continue; const r0 = (hsh(q.n, 71) - .5) * .13, dy0 = (hsh(q.n, 72) - .5) * 20 * k, esO = q === O, ap = esO && eg > 0 ? .17 * Math.exp(-eg * 6) * Math.cos(eg * 17) : 0,
      x = W / 2 + q.x, y = H * (.5 + TTL_CV.Y[q.j]) + dy0 + tiembla * (q.j ? -.6 : 1), sc = 1 + .45 * (1 - sm(u)) * (1 - sm(u)), c = q.c;
    ctx.save(); ctx.globalAlpha = clamp(u * 4); ctx.translate(x, y + fs * .34); ctx.rotate(r0 + (1 - sm(u)) * (q.n % 2 ? .3 : -.3)); ctx.scale(sc * (1 + ap * .5), sc * (1 - ap));
    ctx.drawImage(c, -c.cx, -c.by); ctx.restore();
    const tc = ta + .3 + hsh(q.n, 73) * .25, ac = clamp((t - tc) / .1); if (ac > 0) { const arr = hsh(q.n, 74) < .5; ctx.save(); ctx.translate(x, y); ctx.rotate(r0); ttlCeloCV((hsh(q.n, 75) - .5) * q.w * .5, arr ? -fs * .34 : fs * .32, fs * .23, fs * .075, (hsh(q.n, 76) - .5) * 1.2, ac); if (q.n % 4 === 0) ttlCeloCV(-q.w * .3, arr ? fs * .3 : -fs * .3, fs * .17, fs * .07, .7 + hsh(q.n, 77), ac); ctx.restore(); } }
  /* la fedora de cartón: cae, da en la «O», cabecea y se queda torcida */
  if (O && t > G - .75) { const u = seg(t, G - .62, G), s = fs / 128, ox = W / 2 + O.x, oy = H * (.5 + TTL_CV.Y[0]) - fs * .385, bote = eg > 0 ? Math.abs(Math.sin(eg * 8.5)) * 34 * k * Math.exp(-eg * 4.5) : 0, y = lerp(-H * .12, oy, u * u) - bote + tiembla,
      rot = eg > 0 ? -.16 + .42 * Math.sin(eg * 9) * Math.exp(-eg * 3.6) : lerp(.5, .06, u);
    if (typeof fedoraCartonPantCV === 'function') fedoraCartonPantCV(ox + 6 * k, y + fs * .04, O.w * 1.62, { rot, sem: 2 }); else ttlFedoraCV(ox + 4 * k, y, s, rot); }
  ctx.restore(); T0();
  if (O) ttlSaltaCV(t, G, W / 2 + O.x, H * (.5 + TTL_CV.Y[0]) - fs * .3);
  /* el confeti de delante: gris arriba; al llegar abajo coge color */
  if (cf) confetiPantCV(t, { t0: A - 2.6, gris: 1, colorDesde: lerp(.58, .3, sm(seg(t, G, S.END))), banda: .1, n: 210, k: 1.5, seed: 2 }); else ttlConfetiCV(t, A + .3, { n: 150, umbral: lerp(.6, .34, sm(seg(t, G, S.END))) });
  if (eg > 0 && eg < .12) fadeTo('#fff', .16 * (1 - eg / .12));
  fadeTo('#000', 1 - seg(t, A, A + .5)); fadeTo('#000', seg(t, S.END - .5, S.END - .04)); }

/* =====================================================================
   MARTES DE CARNAVAL · la Plaza Mayor de Almagre, a las diez
   ===================================================================== */
/* quién está dónde. A.L.M.A., a la izquierda del centro, de cara a la plaza: ALBA, LINA, RAM y ROSA; CUC, donde se planta Fermín a hacer de Ramiro
   (a la derecha de Rosa); TET, la Tetera, en el puesto (Madame Dúplex, delante de su mostrador, en CVV.PUESTO); TERR, cuánto andan hacia la terraza al final.
   V: los once Ramiros del corro: [id, dónde escucha el bando (x, z), su sitio en el corro (x, z)]. Con Don Próspero (en el balcón, la fedora
   encima de la chistera), la Tetera (en la tapa) y Nora (NORA: las dos, en el puesto, estrenando la suya) son los catorce de PRODUCCION.md.
   CAJON: a lo que se sube el alcalde en el balcón para que se le vea la cara por encima de la barandilla.
   Ojo con el banco de la plaza de (560, 760), girado: va de (475, 708), su punta de delante, a (645, 812); nadie se pone detrás ni dentro.
   La Copia pisa el suelo al pie de la puerta (el siete para en CVV.PARADA.bus) y de ahí va, por delante de todos, hasta CVV.CENTRO */
const PLZD_CV = { ALBA: [-350, 610], LINA: [-225, 600], RAM: [-100, 600], ROSA: [60, 620], CUC: [215, 615], TET: [-1040, 900], TERR: -180,
  V: [['severino', -341, 750, 178, 662], ['fermin', 230, 720, 215, 742], ['tito', 400, 715, 310, 792], ['pipa', 505, 678, 420, 812], ['bruno', 615, 690, 540, 696], ['carmen', 722, 690, 622, 684], ['anselmo', 830, 715, 712, 640],
    ['lucia', 300, 842, 255, 876], ['mateo', 447, 852, 365, 902], ['ines', 690, 842, 700, 792], ['ivan', 785, 842, 760, 730]],
  /* adónde vuelve cada uno cuando el corro se deshace, si no es a su sitio: detrás de ella no se queda nadie */
  VUELVE: { fermin: [190, 720], tito: [340, 752] },
  NORA: [-1300, 850], CAJON: 34, DIEZ: ['lucia', 'ines', 'mateo'] };
let PLZ_T_CV = null;
function plzTiemposCV() { if (PLZ_T_CV) return PLZ_T_CV; const S = CVPLZ, q = iniSonCV(null, 'tac', typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), t0 = iniR2CV(S.bus + 2.2), L = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, [BX, BZ] = CVV.PARADA.bus, DX = BX - L / 2 + 86;
  const tacs = iniSonCV('CVPLZ', 'tacs', [t0, iniR2CV(t0 + q), iniR2CV(t0 + 2 * q)]), ap = iniSonCV('CVPLZ', 'aplauso', [iniR2CV(S.aplauso + .1), iniR2CV(S.nodisfraz + .9)]);
  /* el camino: del pie de la puerta, por delante de la fila, al centro; un «tac» por negra, hasta llegar justo antes del aplauso */
  const P = [[DX - 22, BZ - 9], [850, 655], [CVV.CENTRO[0], CVV.CENTRO[1]]], largo = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) + Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]),
    n0 = Math.max(6, Math.floor((ap[0] - .25 - tacs[2]) / q)), todos = tacs.concat(iniSonCV('CVPLZ', 'tacsCentro', Array.from({ length: n0 }, (_, k) => iniR2CV(tacs[2] + (k + 1) * q)))), n = todos.length - 2, bus = iniSonCV('CVPLZ', 'bus', iniR2CV(S.bus + .15));
  return PLZ_T_CV = { q, L, DX, P, largo, n, todos, tacs, ap, bus, busFrena: iniSonCV('CVPLZ', 'busFrena', iniR2CV(bus + .75)), busSale: iniSonCV('CVPLZ', 'busSale', iniR2CV(S.plastico + .3)), puerta: iniSonCV('CVPLZ', 'puerta', iniR2CV(S.bus + 1.55)), llega: todos[todos.length - 1],
    bando: iniSonCV('CVPLZ', 'bando', S.bando), confetis: iniSonCV('CVPLZ', 'confetis', [iniR2CV(ap[0] + .2), iniR2CV(ap[0] + .9), iniR2CV(ap[0] + 1.7), iniR2CV(S.quieta + .4), iniR2CV(S.quieta + 1.6)]), cucuac: iniSonCV('CVPLZ', 'cucuac', iniR2CV(S.cucuac + .05)), caretas: iniR2CV(S.alasseis + 2.95) }; }
/* LA COPIA en la plaza: dentro del siete; «tac»: aparece en la puerta; «tac»: baja el escalón; «tac»…: por delante de todos hasta el centro; y quieta */
function plzCopiaCV(t, T) { const fase = iniFaseCV(t, T.todos), av = iniAvanceCV(fase), [BX, BZ] = CVV.PARADA.bus, P = T.P;
  if (t < T.todos[0] - T.q) return { fuera: true, x: T.DX, z: BZ };
  if (av < 1) return { x: T.DX + 34 * (1 - av), z: BZ - 2, y: 42, enPuerta: true, fase, anda: 1 };
  if (av < 2) { const u = av - 1; return { x: lerp(T.DX, P[0][0], u), z: lerp(BZ - 2, P[0][1], u), y: 42 * (1 - u * u) + Math.sin(u * PI) * 5, fase, anda: 1 }; }
  const d = Math.min(1, (av - 2) / T.n) * T.largo, d1 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), u = d < d1 ? d / d1 : (d - d1) / (T.largo - d1), a = d < d1 ? P[0] : P[1], b = d < d1 ? P[1] : P[2], quieta = av >= T.n + 2;
  return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), y: 0, fase, anda: quieta ? 0 : 1, quieta }; }
/* el confeti que le resbala por el plástico (el de reserva): R = su caja en pantalla (px) */
function plzResbalaCV(t, R, k) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const c = Math.max(1.5, R.cell * .9);
  for (let i = 0; i < 9; i++) { const per = 1.5 + hsh(i, 91) * 1.3, u = ((t / per + hsh(i, 92)) % 1); if (hsh(i + Math.floor(t / per + hsh(i, 92)) * 3.1, 93) > k) continue; const x = R.x + R.w * (.1 + .8 * hsh(i, 94)) + Math.sin(u * 5 + i) * R.w * .04, y = R.y - R.h * .12 + u * u * R.h * 1.1, C = INI_COL_CV[i % 6];
    ctx.fillStyle = `rgb(${C[0]},${C[1]},${C[2]})`; ctx.fillRect(Math.round(x), Math.round(y), Math.round(c * 1.5), Math.round(c)); }
  ctx.restore(); T0(); }
/* un puñado de confeti tirado al aire desde (x, y, z) en t0 (el de reserva) */
function plzPunadoCV(t, t0, x, y, z, n = 26) { const e = t - t0; if (e < 0 || e > 2.6 || z - CAM.z < 30) return; const s = PS(z);
  for (let i = 0; i < n; i++) { const an = -PI * (.2 + .6 * hsh(i + t0, 81)), v = 90 + hsh(i + t0, 82) * 130, dr = 1 - Math.exp(-e * 2), yy = y - Math.sin(an) * v * dr / 2 - 46 * e * e; if (yy < 0) continue; const p = PJ(x + Math.cos(an) * v * dr / 2 + Math.sin(e * 3 + i) * 5, -yy, z), C = INI_COL_CV[i % 6], w = Math.max(1.4 / U, 2.3 * s);
    ctx.fillStyle = `rgb(${C[0]},${C[1]},${C[2]})`; ctx.fillRect(p[0], p[1], w * (.4 + .6 * Math.abs(Math.cos(e * 7 + i))), w * .7); } }
/* la nota del jurado espontáneo: una cartulina con un 10, en un palo (encima de quien la levanta) */
function plzDiezCV(x, y, z, sube, rot = 0) { if (sube <= .01 || z - CAM.z < 30) return; const p = PJ(x, -(y + 34 * sube), z - 1), s = PS(z) * 1.5; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(150,116,74)'; ctx.fillRect(-1 * s, -4 * s, 2 * s, 22 * s); ctx.fillStyle = 'rgb(250,246,232)'; ctx.strokeStyle = 'rgb(60,50,44)'; ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.rect(-13 * s, -24 * s, 26 * s, 21 * s); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgb(200,50,56)'; ctx.font = `700 ${17 * s}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('10', 0, -12.6 * s); ctx.restore(); }
/* el decorado: la plaza de Carnaval de 20_carnaval.js; si no está, la de «Roscón Royale» con el siete y un puesto de reserva */
function plzDecoradoCV(t, o) { if (typeof plazaCV === 'function') return plazaCV(t, { hora: 'manana', ...o });
  plazaRR(t, { dia: 'siete', mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: 10, fx: o.fx, items: put_ => { const [BX, BZ] = CVV.PARADA.bus, [px, pz] = CVV.PUESTO;
    if (o.bus && typeof ssBus === 'function') put_(BZ, () => { ssBus(t, o.bus.x, BZ, { dir: -1, door: o.bus.puerta ?? 0, v: o.bus.v ?? 0, lights: 0, inside: .25 }); if (o.bus.encima) o.bus.encima(o.bus.x - SSX.busL.L / 2, -1); });
    if (typeof puestoTP === 'function') put_(pz + 70, () => puestoTP(t, { x: px, z: pz, w: 200, kind: 'disfraces' }, { lit: 0 }));
    o.items(put_); } }); }
/* un vecino de los doce: dónde está, hacia dónde mira y qué cara lleva (cop = la Copia en ese instante) */
function plzVecinoCV(t, T, i, cop) { const S = CVPLZ, [id, x0, z0, x1, z1] = PLZD_CV.V[i], vel = T.largo / (T.n * T.q), pasa = T.todos[1] + (T.P[0][0] - (x0 + 210)) / vel, tm = clamp(pasa + (z0 > 800 ? .3 : 0), T.todos[1] + .9, T.llega - 1.5), td = S.nosepregunta - .75 + hsh(i, 3.3) * .8, [x2, z2] = PLZD_CV.VUELVE[id] || [x0, z0 + 12];
  const K = id === 'fermin' ? [[0, x0, z0], [S.fedoras + 1.2, x0, z0], [S.cucuac - .3, ...PLZD_CV.CUC], [S.exactoE + .3, ...PLZD_CV.CUC], [S.exactoE + 1.6, x0, z0], [tm, x0, z0], [tm + 1.3, x1, z1], [td, x1, z1], [td + 2.6, x2, z2]]
    : [[0, x0, z0], [tm, x0, z0], [tm + 1.5, x1, z1], [td, x1, z1], [td + 2.6, x2, z2]], R = rutaCB(t, K);
  const enCorro = t >= tm + 1.5 && t < td, aplaude = t >= T.ap[0] && t < T.ap[1] + .5, vitor = clamp(1 - Math.abs(t - T.caretas - .75) / .75), bote = aplaude ? Math.abs(Math.sin((t - T.ap[0]) * 10.5 + i * 1.7)) * 4.5 * clamp((T.ap[1] + .5 - t) / .5) : vitor > 0 ? Math.abs(Math.sin((t - T.caretas) * 10 + i * 1.3)) * 8 * vitor : id === 'fermin' && win(t, T.cucuac - .1, T.cucuac + .5) ? Math.sin((t - T.cucuac + .1) / .6 * PI) * 12 : 0;
  /* mira: de charla con el de al lado; al siete cuando llega; a la Copia mientras pasa y en el corro; a Lina cuando grita; al balcón */
  let der = i % 2 === 0; if (t >= T.bus + .5 + hsh(i, 5) * .5) der = (cop.fuera ? T.DX : cop.x) > R.x; if (t >= S.echela + .25 && t < S.mediaplaza) der = false; if (t >= S.mediaplaza && t < S.quieta) der = R.x < 10;
  if (R.mueve && t >= td) der = R.dir > 0;
  return { id, x: R.x, z: R.z, y: bote, flip: der, enCorro, anda: R.mueve, f: { happy: t < T.todos[0] - .2 || t >= T.ap[0] - 1.2, wide: win(t, T.todos[0] - .1, T.ap[0] - 1.2), ...(R.mueve ? andarTP(t, .28) : {}) } }; }
function scenePlazaCV(t) { T_TP = t; SOL.on = 0; const S = CVPLZ, Q = PLZD_CV, T = plzTiemposCV(), A = S.A, [BX, BZ] = CVV.PARADA.bus, [CX, CZ] = CVV.CENTRO, BAL = CVV.BALCON, [ax, az] = Q.ALBA, [lx, lz] = Q.LINA, [rx, rz] = Q.RAM, [ox, oz] = Q.ROSA, [px, pz] = CVV.PUESTO, [tx, tz] = typeof CAR_PLAZA_CV !== 'undefined' && CAR_PLAZA_CV.puesto && CAR_PLAZA_CV.puesto.lado ? CAR_PLAZA_CV.puesto.lado : Q.TET;
  const cop = plzCopiaCV(t, T), q = T.q;
  /* el siete: llega por la derecha, frena y abre; */
  const bu = seg(t, T.bus - .15, T.busFrena + .35), sale = seg(t, T.busSale, T.busSale + 4.2), busX = BX + 1900 * (1 - bu) * (1 - bu) * (1 - bu) + 2300 * sale * sale, door = sm(seg(t, T.puerta, T.puerta + .45)) - sm(seg(t, T.busSale - .7, T.busSale - .2)), hayBus = t >= T.bus - .15 && sale < 1, busV = bu < 1 ? 520 : sale > 0 ? -420 * Math.min(1, sale * 3) : 0;
  /* A.L.M.A.: se van a la terraza mientras el alcalde acaba */
  const tVan = S.nosepregunta + .6, van = seg(t, tVan, S.END - .15), vd = Q.TERR * sm(van), enMarcha = van > .02 && van < .98, tq = S.quieta + .4, tq2 = S.quieta + 1.3, mira2 = win(t, tq, tq2),   /* Ramiro se para y se vuelve a mirarla */
    ramD = t < tq ? -72 * sm(seg(t, tVan, tq)) : t < tq2 ? -72 : -72 - 84 * sm(seg(t, tq2, S.END + .6)), ramAnda = (t > tVan + .1 && t < tq - .1) || t > tq2 + .1,
    andaA = enMarcha ? andarTP(t, .3) : {}, salto = win(t, T.todos[0], T.todos[0] + .25) ? Math.sin((t - T.todos[0]) / .25 * PI) * 3 : 0;
  const cuenta = win(t, S.ramiros + .3, S.catorce - .1), linaDer = t >= S.ramiros - .5 && t < tVan, apunta = win(t, S.echela - .1, S.echelaE + .3) ? sm(seg(t, S.echela - .1, S.echela + .2)) : cuenta ? .55 + .2 * Math.sin((t - S.ramiros) * 11) : 0,
    lAv = sm(seg(t, S.echela - .3, S.echela + .1)) - sm(seg(t, S.mediaplaza + .4, S.mediaplaza + 1.2)), lz2 = lz - 46 * lAv;
  const ramIzq = win(t, S.catorce - .2, S.fedoras - .1) || (t > tVan && !mira2), ramF = { angry: win(t, S.que - .1, S.exactoE + .4), wide: win(t, T.todos[0], S.aplauso), sad: t >= S.nodisfraz - .2 && t < tVan };
  /* ----- las cámaras ----- */
  const gen = cEnc(0, 1000, .62, -420, 40, -900, -260), bal = cuTP('prospero', BAL.x, BAL.z, .95, { y: BAL.y + 20, d: 520, cy: 16, sy: 150 }), medio = cEnc(250, BAL.z, .7, -BAL.y, -20, -280, -60),
    barr = x => cEnc(x, 700, 2.5, -74, 60, 130, -128), cuatro = cEnc(-150, 605, 3.6, -50, 96, 250, -92), duo = cEnc(-162, 600, 5.5, -28, 104, 290, -58), puesto = cEnc(px + 40, pz, 2.4, -78, 70, 640, -110),
    cuc = cEnc(62, 610, 4.2, -50, 104, 250, -86), ramCU = cuTP('ramiro', rx, rz, 1.15, { dx: 12 }), rosa = cEnc(60, 612, 4.2, -54, 110, 270, -78), parada = cEnc(1130, 700, 1.5, -118, 40, 80, -150), puerta = cEnc(T.DX - 80, BZ, 2.8, -150, -70, 606, -110),
    lina = cEnc(-165, 600, 6.2, -30, 104, 300, -52), llega = x => cEnc(x, 690, 2.7, -62, 80, 130, -124), corro = cEnc(455, 690, 2.45, -56, 170, 130, -124), tresC = cEnc(-225, 605, 4.4, -30, 104, 285, -58), echa = cEnc(-200, 590, 4.2, -40, 110, 270, -66),
    copC = cEnc(CX, CZ, 6.4, -28, 100, 300, -52), final = cEnc(29, 640, 1.5, -80, 120, 60, -150);
  const tB0 = S.ramiros - .28, tB1 = S.catorce - .2, tTac0 = T.puerta - .15, tL0 = S.plastico - .14, cams = [[A, torLentoMN(gen, A, S.bando, 1.1)], [S.bando - .12, torLentoMN(bal, S.bando, S.bandoE, 1.05)], [S.alasseis - .12, torLentoMN(bal, S.alasseis, S.alasseis + 2, 1.03)], [S.alasseis + 1.95, torLentoMN(medio, S.alasseis + 1.95, tB0, 1.05)],
    [tB0, t2 => barr(lerp(840, -150, sm(seg(t2, tB0 + .1, tB1))))], [tB1 + .02, torLentoMN(cuatro, tB1, S.que, 1.03)], [S.que - .12, torLentoMN(duo, S.que, S.quinceE, 1.05)], [S.fedoras - .14, torLentoMN(puesto, S.fedoras, S.fedorasE, 1.05)],
    [S.cucuac - .14, torLentoMN(cuc, S.cucuac, S.noasi, 1.04)], [S.noasi - .12, ramCU], [S.exacto - .12, torLentoMN(rosa, S.exacto, S.exactoE, 1.04)], [S.bus - .12, torLentoMN(parada, S.bus, tTac0, 1.04)], [tTac0, torLentoMN(puerta, tTac0, S.dieciseis, 1.06)],
    [S.dieciseis - .1, torLentoMN(lina, S.dieciseis, S.dieciseisE, 1.05)], [tL0, t2 => llega(lerp(700, 545, sm(seg(t2, tL0 + .3, T.ap[0] - .4))))], [T.ap[0] - .3, torLentoMN(corro, T.ap[0] - .3, S.nodisfraz, 1.04)], [S.nodisfraz - .14, torLentoMN(tresC, S.nodisfraz, S.nodisfrazE, 1.04)],
    [S.cuac - .12, torLentoMN(ramCU, S.cuac, S.cuacE, 1.06)], [S.echela - .12, torLentoMN(echa, S.echela, S.echelaE, 1.03)], [S.mediaplaza - .14, torLentoMN(bal, S.mediaplaza, S.nosepreguntaE, 1.06)], [S.quieta - .12, final], [S.quieta + 1.35, torLentoMN(copC, S.quieta + 1.35, S.END, 1.07)]];
  camSet(planoTP(t, cams)); fill('#000');
  const enPuerta = t >= tTac0 && t < S.dieciseis - .1, conf = clamp((t - T.ap[0]) / 1.2);
  plzDecoradoCV(t, { confeti: lerp(.5, .9, conf), suelo: .15, charanga: 1, gente: .5, /* el siete trae ALMAGRE en el letrero */
    bus: hayBus ? { x: busX, puerta: door, luces: 0, dentro: .03, v: busV, encima: (x0, dir) => iniLetreroCV(x0, BZ, T.L, dir, '7  ALMAGRE', busV ? Math.sin(t * 9) * .8 : 0) } : null, items: put_ => {
    /* el alcalde, en el balcón, de Ramiro: la fedora, encima de la chistera */
    iniDisfrazCV(put_, t, 'prospero', { sash: true, happy: t < S.echela || t >= S.nosepregunta - .2 }, BAL.x, BAL.z, { y: BAL.y + Q.CAJON });
    /* Madame Dúplex en su puesto, y la Tetera, que ya lleva la suya en la tapa */
    duplexCV(put_, t, px, pz, { f: { happy: true } });
    iniDisfrazCV(put_, t, 'tetera', { happy: true }, tx, tz, { flip: tx < px });
    /* Nora, que acaba de comprar la suya, y los once Ramiros del corro */
    { const [nx, nz] = typeof CAR_PLAZA_CV !== 'undefined' && CAR_PLAZA_CV.puesto && CAR_PLAZA_CV.puesto.cliente ? CAR_PLAZA_CV.puesto.cliente : Q.NORA; iniDisfrazCV(put_, t, 'nora', { happy: true }, nx, nz, { flip: nx < px }); }
    for (let i = 0; i < Q.V.length; i++) { const v = plzVecinoCV(t, T, i, cop), diez = Q.DIEZ.includes(v.id) ? sm(seg(t, T.ap[0] + .2 + i * .04, T.ap[0] + .6 + i * .04)) - sm(seg(t, S.nodisfrazE, S.nodisfrazE + .6)) : 0;
      iniDisfrazCV(put_, t, v.id, v.f, v.x, v.z, { y: v.y, flip: v.flip, ...(v.id === 'fermin' ? { gabardina: true } : {}), after: () => { if (diez > 0) plzDiezCV(v.x + (v.flip ? -14 : 14), v.y + 44, v.z, diez, (v.flip ? -1 : 1) * .12 + Math.sin(t * 9 + i) * .05); } }); }
    /* A.L.M.A.: Alba, Lina (cuenta con el paraguas), Ramiro y Rosa */
    albaCV(put_, t, { wide: win(t, T.todos[0], S.cuac), happy: t < T.todos[0] - .3, ...andaA }, ax + vd * .34, az, { flip: van > .02 ? false : true });
    iniLinaCV(put_, t, { wide: win(t, T.todos[0] - .1, S.echela - .3), angry: win(t, S.echela - .3, S.quieta), happy: win(t, S.quince - .1, S.quinceE + .3), ...andaA }, lx + vd * .64, lz2, { flip: van > .02 ? false : linaDer, apunta, y: salto });
    iniRamiroCV(put_, t, rx + ramD, rz, { f: ramF, flip: ramIzq, anda: ramAnda });
    vecTP(put_, t, 'rosa', { happy: win(t, S.exacto - .2, S.bus + .4) || t < S.catorce, wide: win(t, T.todos[0], S.aplauso), ...andaA }, ox + vd, oz, { flip: van > .02 ? false : t >= T.bus + .6 });
    /* la Copia: en la puerta (por delante del siete), el escalón, y por delante de todos hasta el centro */
    if (!cop.fuera) { const co = { anda: cop.anda, fase: cop.fase, y: cop.y, confeti: cop.quieta ? lerp(.35, 1, sm(seg(t, T.ap[0], S.quieta))) : 0 };
      if (cop.enPuerta) put_(BZ - 1, () => { const a = PJ(T.DX - 30, -268, BZ - 1), b = PJ(T.DX + 30, -40, BZ - 1); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); iniCopiaCV((z, f) => f(), t, cop.x, cop.z, { ...co, shadow: false }); ctx.restore(); T0(); });
      else iniCopiaCV(put_, t, cop.x, cop.z, co); }
    /* los «tac», los puñados de confeti y las palmas */
    put_(-300, () => { T.todos.forEach((c, k) => { if (t >= c && t < c + .4 && (k < 3 || enPuerta)) { const p = k === 0 ? [T.DX - 46, 60] : k === 1 ? [T.P[0][0] - 44, 10] : [cop.x - 44, 8]; ono('tac', t, c, p[0], p[1], cop.z - 4, '#5a6072', .4); } });
      T.confetis.forEach((c, k) => { const v = Q.V[[2, 5, 3, 2, 3][k % 5]], [vx, vz] = k < 3 ? [v[3], v[4]] : [v[1], v[2]], dir = Math.sign(CX - vx) * (k < 3 ? .5 : .9); if (typeof confetiCV === 'function') confetiCV(t, vx, 70, vz - 2, { t0: c, n: 30, dir, seed: k }); else plzPunadoCV(t, c, vx, 70, vz - 2); });
      if (t >= T.ap[0] && t < T.ap[1]) for (let k = 0; k < 5; k++) { const c = T.ap[0] + .1 + k * .38; if (t >= c && t < c + .34) { const v = Q.V[[1, 6, 3, 0, 5][k]]; ono('¡plas!', t, c, v[3] + 20, 86, v[4] - 6, '#fff3c4', .34); } }
      if (t >= T.cucuac && t < T.cucuac + .6) ono('¡CU-CUAC!', t, T.cucuac, Q.CUC[0] - 20, 104, Q.CUC[1] - 4, '#ffe08a', .6); });
  }, fx: () => {} });
  postFx(t, typeof tonoPlazaCV === 'function' ? tonoPlazaCV('manana') : { tone: [255, 250, 238], vig: .4 });
  /* el confeti de los títulos, que sigue cayendo, ya de color, sobre la plaza */
  { const a = 1 - seg(t, A + .4, A + 2.6); if (a > 0) { if (typeof confetiPantCV === 'function') confetiPantCV(t, { t0: CVTTL.A - 2.6, gris: 0, n: 210, k: 1.5, seed: 2, a }); else ttlConfetiCV(t, A - 10, { n: 90, a, color: 1, desde: 6 }); } }
  if (t >= S.alasseis + 1.95 && t < tB0) POS.prospero = H;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .5, S.END - .04)); }
