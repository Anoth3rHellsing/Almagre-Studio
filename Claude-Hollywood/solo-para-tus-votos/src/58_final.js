/* =====================================================================
   SOLO PARA TUS VOTOS · QUIEN FIRMA, MANDA · DE MOMENTO · EL CARTEL (agente H)
   sceneFirmaSV (SVFIR): cuatro sitios y un solo gesto. (1) El vestíbulo, vacío: la Copia, con su sello, va de la pizarra del recuento al ascensor
     (tac, tac, tac); las puertas se cierran sobre su brillo y el contador sube hasta la 100. (2) La planta 100, a oscuras: el hueco limpio que dejó
     en la moqueta la cuarta silla, el formulario bajo la lámpara; tres «tac» sordos y un brinco a la silla. (3) La firma, a pantalla completa, y su
     sellito. (4) La planta 30, donde nadie sella desde el jueves: ¡FLOP!; los dos de las mesas de al lado del tubo leen la circular («...Lo de
     ayer», aliviado: es el chiste triste); el piloto verde de la megafonía; y los sellos vuelven, todos a la vez. Lina cierra los ojos; Ramiro mira
     al techo. Y en la esquina, Severino subido a una mesa con el acta, el becario sin nombre y Alba: la pegatina; «...Blas»; «Preguntar».
   sceneFinalSV (SVFIN): la calle de noche, delante de los cuatro carteles, que ya se despegan (el de la fotocopia, no); Dúplex y sus dos caras;
     «¿Y ahora?»; Ramiro levanta la vista: LA PLANTA 100 ENCENDIDA, sola, arriba de la Torre a oscuras (de cerca, con su resplandor; y luego la
     Torre entera en el silencio de la pausa); «...De momento». Arriba, el Club con las cortinas descorridas: la Copia ante el ventanal, con la
     cuadrícula de la ciudad en el plástico; la silla de Dirección ha venido sola a ponerse en el hueco de la cuarta. La megafonía. La Copia se vuelve
     hacia la silla, se inclina entera para mirarse (una cartulina no se dobla) y se queda de pie. «...Cuec». Corte.
   sceneCartelSV (SVCAR): la papeleta, RAMIRO LAGOS VOLVERÁ; ¡PAM!: COPIA COMPULSADA; y debajo, a boli, deprisa: «(el original)».
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_SV: se lee al dibujar, nunca en la carga) y, si no existe, las
   mismas cuentas desde las marcas. Lo de otros módulos se llama con guarda.
   Ojo: en el vestíbulo las cámaras no pasan de z 460 (el arco y su máquina); en la planta 30 las generales van escoradas a la izquierda (el
   grupo de Blas está delante de las mesas de x −600 y −300); en el Club el ventanal está en la pared de la derecha (x 700, z 608…1000), donde
   la cortina: se dibuja encima de la pared pintada y lo que se ve por él es un calco lejano recortado al hueco (se mueve con la cámara).
   ===================================================================== */
/* ---------- ayudas ---------- */
/* una cámara que encuadra el punto (x, o.y, z): ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae ese punto en pantalla (+ abajo);
   o.d (a qué distancia está la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado: escorzo), o.sx (el punto, a esa x de pantalla) */
const finCamSV = (x, z, ps, pie = 330, o = {}) => cEncXCB(x - (o.sx ?? 0) / ps, z, ps, -(o.y ?? 0), pie, x + (o.dx ?? 0), z - (o.d ?? 380), -(o.alt ?? 70));
const finPushSV = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
const finLentoSV = (c, a, b, k) => t2 => finPushSV(c, lerp(1, k, seg(t2, a, b)));
/* hacia dónde mira: los de cartón se dibujan mirando a la izquierda y los patos a la derecha */
const finMiraSV = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
const finVeloSV = (a, col = '12,14,24') => { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
const finTablaSV = (X, a) => { const n = Math.max(0, Math.min(X.length - 2, Math.floor(a))), u = clamp(a - n); return [lerp(X[n][0], X[n + 1][0], u), lerp(X[n][1], X[n + 1][1], u)]; };
const finFaseSV = (t, L) => typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const finAvanceSV = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* la caja de diálogo, arriba (o abajo): se llama al final de cada plano */
function finCajaSV(abajo) { for (const k of ['becarioA', 'becario', 'lina', 'severino', 'ramiro', 'duplex', 'blas', 'copia', 'b48', 'megafonia']) POS[k] = abajo ? 0 : H; }
/* los instantes de los golpes: los de la música si está; si no, las mismas cuentas desde las marcas */
let FIN_T_SV = null;
function finTiemposSV() { if (FIN_T_SV) return FIN_T_SV; const Z = typeof SON_SV !== 'undefined' ? SON_SV : {}, F = SVFIR, X = SVFIN, car = SVCAR.A + .4, q = Z.tac ?? .6, tacs = (t0, n) => Array.from({ length: n }, (_, k) => t0 + k * q);
  return FIN_T_SV = { tacs: Z.tacsFir || tacs(F.ascensor + .1, 3), asc: Z.ascensor || [F.ascensor + 1.7, F.cien + .3], tacsCien: Z.tacsCien || tacs(F.cien + 1, 3), firma: Z.firma || [F.firma + .35, F.firma + 2.85], sellito: Z.sellito ?? F.firma + 3.1,
    flop: Z.flop ?? F.tubo + .9, flopCae: Z.flopCae ?? F.tubo + 1.28, circular: Z.circular ?? F.circular + .25, megaOn: Z.megaOn ?? F.megaf + .3, ding: Z.ding ?? F.recuerda - 1.45, vuelven: Z.sellosVuelven ?? F.sellan + .5, paso: Z.paso ?? .625,
    escribe: Z.escribe || [F.piensa + .4, F.piensa + 2.2], blasNota: Z.blasNota ?? F.blas + .22, doyfe: Z.doyfe ?? F.oposicionE - .25, dingFin: Z.dingFin ?? X.susilla - 1.45, cuecFin: Z.cuecFin ?? X.cuecfin + .3,
    carTema: Z.carTema ?? car, carPam: Z.carPam ?? car + 4.8, carBoli: Z.carBoli || [car + 6.9, car + 8], carSilbido: Z.carSilbido ?? car + 8.4 }; }
/* la Copia, con su sello; Lina con su paraguas (con brazalete o sin él) y Alba */
function finCopiaSV(put_, t, x, z, o = {}) { return copiaSV(put_, t, x, z, { sello: 1, brillo: false, ...o }); }
function finLinaSV(put_, t, f, x, z, o = {}) { const after = () => { if (z - CAM.z > 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), o.y ?? 0, z, !o.flip, o.flip ? .12 : -.12); };
  if (o.obs) obsSV(put_, t, 'lina', f, x, z, { ...o, after }); else vecTP(put_, t, 'lina', f, x, z, { ...o, after }); }
function finAlbaSV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }
/* una hoja pequeña, de cara (la circular en la mano del becario; el acta): centro en (x, y, z), 15 × 20 cm × k */
function finHojitaSV(x, y, z, k = 1, rot = 0, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgba(30,28,44,.3)'; ctx.fillRect(-7 * s, -9.4 * s, 15 * s, 20 * s);
  ctx.fillStyle = 'rgb(249,247,240)'; ctx.fillRect(-7.5 * s, -10 * s, 15 * s, 20 * s); ctx.fillStyle = 'rgb(58,60,72)'; ctx.fillRect(-6 * s, -8.4 * s, 6 * s, 1.5 * s); ctx.fillRect(-6 * s, -5.6 * s, 12 * s, .5 * s); ctx.fillStyle = 'rgb(96,98,110)'; ctx.fillRect(-4.5 * s, -1.6 * s, 9 * s, 1.2 * s);
  if (o.firma !== false) { ctx.strokeStyle = 'rgb(22,26,90)'; ctx.lineWidth = Math.max(.5 / U, .55 * s); ctx.beginPath(); ctx.moveTo(.5 * s, 6.4 * s); ctx.quadraticCurveTo(2 * s, 3.6 * s, 3 * s, 6.2 * s); ctx.quadraticCurveTo(4.4 * s, 4.6 * s, 6 * s, 6 * s); ctx.stroke(); ctx.fillStyle = 'rgba(112,58,168,.8)'; ctx.fillRect(-6 * s, 5 * s, 5 * s, 1.8 * s); }
  ctx.restore(); }
/* un tampón de notario (mango de madera y goma morada): alto = cuánto está levantado (cm) */
function finTamponSV(x, y, z, alto = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -(y + alto), z), s = PS(z); ctx.fillStyle = 'rgb(30,26,32)'; ctx.fillRect(p[0] - 7 * s, p[1] - 6 * s, 14 * s, 6 * s); ctx.fillStyle = 'rgb(112,58,168)'; ctx.fillRect(p[0] - 6 * s, p[1] - 2 * s, 12 * s, 2 * s);
  ctx.fillStyle = 'rgb(30,26,32)'; ctx.fillRect(p[0] - 3.5 * s, p[1] - 17 * s, 7 * s, 12 * s); ctx.fillStyle = 'rgb(170,110,60)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - 16 * s, 5 * s, 10 * s); ctx.fillStyle = 'rgb(206,150,90)'; ctx.fillRect(p[0] - 2.5 * s, p[1] - 16 * s, 2 * s, 10 * s); }

/* =========================== QUIEN FIRMA, MANDA =========================== */
/* VP: el camino de la Copia en el vestíbulo, de debajo de la pizarra al fondo del ascensor (un tramo por «tac») · CP: en la planta 100, hasta la silla
   de delante de la mesa (CS: de pie en su asiento, a 44 cm) · HUECO: donde estuvo la cuarta silla · la planta 30: BA y BB, las dos mesas de al lado
   del tubo (el blanco y el otro: los que leen); SEV, la mesa a la que se sube Severino (a SY cm) con el acta; BLA, ALB, LIN y RAM, de pie delante */
const FIR_SV = { VP: [[196, 742], [264, 792], [312, 846], [350, 897]], CP: [[-80, 566], [36, 560], [128, 554], [204, 548]], CS: [246, 600], CSY: 44, HUECO: [520, 640],
  BA: [0, 400], BB: [300, 400], SEV: [-600, 400], SX: -655, SY: 58, BLA: [-500, 318], ALB: [-385, 322], LIN: [-255, 318], RAM: [-135, 322], BOC: [-60, 214, 997] };
/* las dos hojas del ascensor, por delante de quien ya está dentro (las mismas que pinta el decorado en la pared) */
function firPuertasSV(open) { const L = VE.LIFT, ZB = VE.ZB; if (ZB - CAM.z < 30) return; const a = PJ(L.x0, -230, ZB - 1), b = PJ(L.x1, 0, ZB - 1), w = b[0] - a[0], s = PS(ZB);
  for (const [x0, ww] of [[a[0], w / 2 * (1 - open)], [a[0] + w / 2 + w / 2 * open, w / 2 * (1 - open)]]) { if (ww < .5) continue; const gr = ctx.createLinearGradient(x0, 0, x0 + ww, 0); gr.addColorStop(0, 'rgb(150,154,164)'); gr.addColorStop(.4, 'rgb(186,190,200)'); gr.addColorStop(.7, 'rgb(160,164,174)'); gr.addColorStop(1, 'rgb(140,144,154)');
    ctx.fillStyle = gr; ctx.fillRect(x0, a[1], ww, b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 1; k < 6; k++) ctx.fillRect(x0, a[1] + (b[1] - a[1]) * k / 6, ww, .8 * s); }
  if (open < .5) { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(a[0] + w / 2 * (1 - open) - .5 * s, a[1], 1 * s, b[1] - a[1]); ctx.fillRect(a[0] + w / 2 * (1 + open) - .5 * s, a[1], 1 * s, b[1] - a[1]); } }
/* (1) EL VESTÍBULO: la Copia, de la pizarra al ascensor */
function firVestSV(t, T) { const S = SVFIR, Q = FIR_SV, A = S.A, a0 = T.asc[0], fase = finFaseSV(t, T.tacs), [cx, cz] = finTablaSV(Q.VP, finAvanceSV(fase)), dentro = cz > 880;
  const abre = sm(seg(t, T.tacs[0] - .5, T.tacs[0] + .25)) - sm(seg(t, a0, a0 + .5)), lift = .94 * abre, sube = seg(t, a0 + .5, S.cien - .1), planta = Math.floor(1 + 99 * Math.pow(sube, 1.5) + 1e-6), u = sm(seg(t, A, a0 + .35));
  camSet(finCamSV(lerp(262, 348, u), 860, lerp(2.5, 3.7, u), lerp(310, 345, u), { d: 440, alt: lerp(105, 78, u) })); fill('#000');
  vestibuloSV(t, { cola: 0, pancarta: 'SE VOTA', mesa: 'JUNTA ELECTORAL', urna: true, pizarra: { v: [1, 0, 1499, 1500], gana: 1 }, set: { lift, floor: String(t < a0 + .5 ? 0 : planta) }, reloj: { encendido: 1, lleno: 1, hour: 18.6 }, items: put_ => {
    if (!(dentro && abre <= .02)) finCopiaSV(put_, t, cx, cz, { anda: fase < T.tacs.length ? 1 : 0, fase, shadow: !dentro, brillo: win(t, a0 - .15, a0 + .5) ? seg(t, a0 - .15, a0 + .5) : win(t, A + .3, A + 1.1) ? seg(t, A + .3, A + 1.1) : false });
    put_(896, () => firPuertasSV(abre * .94));
  } });
  T.tacs.forEach(c => { if (t >= c && t < c + .4) ono('TAC', t, c, cx - 72, 12, cz - 4, '#dfe4ee', .4); });
  postFx(t, { tone: [222, 224, 240], vig: .55 });
  /* el contador de plantas: sube hasta la 100 mientras zumba el ascensor */
  { const a = pulsoTP(t, a0 + .42, S.cien + 1, .16, .1); if (a > 0) { finVeloSV(a * .5); if (typeof contadorPlantasSV === 'function') contadorPlantasSV(t, { a, planta, w: 880, y: .47 }); } }
  finCajaSV(); }
/* el hueco de la cuarta silla: un rectángulo de moqueta más limpia, con las cuatro marcas de las patas. luz: lo mismo, encendido (después del tinte) */
function firHuecoSV(luz) { const [x, z] = FIR_SV.HUECO, Q = (x0, x1, z0, z1, col) => { const P = poly3([[x0, -.3, z0], [x1, -.3, z0], [x1, -.3, z1], [x0, -.3, z1]]); if (P) { ctx.fillStyle = col; ctx.fill(P); } };
  if (luz) { ctx.save(); ctx.globalCompositeOperation = 'screen'; Q(x - 31, x + 31, z - 29, z + 29, `rgba(214,96,92,${.11 * luz})`); ctx.restore(); return; }
  Q(x - 33, x + 33, z - 31, z + 31, 'rgba(30,8,12,.4)'); Q(x - 31, x + 31, z - 29, z + 29, 'rgb(150,44,50)'); Q(x - 31, x + 31, z - 29, z - 26, 'rgba(255,190,170,.16)');
  for (const [dx, dz] of [[-24, -22], [24, -22], [-24, 22], [24, 22]]) Q(x + dx - 3.5, x + dx + 3.5, z + dz - 3.5, z + dz + 3.5, 'rgba(40,8,14,.75)'); }
/* (2) LA PLANTA 100, a oscuras: tres «tac» sordos hasta la mesa y un brinco a la silla */
function firCienSV(t, T) { const S = SVFIR, Q = FIR_SV, fase = finFaseSV(t, T.tacsCien), tH0 = T.tacsCien[2] + .1, tH1 = S.firma - .1, salta = seg(t, tH0, tH1), su = sm(salta);
  let [cx, cz] = finTablaSV(Q.CP, finAvanceSV(fase)), cy = 0; if (salta > 0) { cx = lerp(Q.CP[3][0], Q.CS[0], su); cz = lerp(Q.CP[3][1], Q.CS[1], su); cy = Q.CSY * su + Math.sin(salta * PI) * 24; }
  camSet(finLentoSV(cEnc(318, 640, 2.15, -40, 150, 176, -178), S.cien, S.firma, 1.14)(t)); fill('#000');
  drawClubCB(t, { lamp: .8, barra: 0, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(CLB.MESA.z - CLB.MESA.r - .5, () => { if (typeof formularioMN === 'function') formularioMN(352, 75.6, 738, 1.7, { sellos: 3, rot: -.3 }); });
    finCopiaSV(put_, t, cx, cz, { y: cy, anda: fase < 3 ? 1 : 0, fase, zs: salta > .45 ? 575 : undefined, shadow: salta <= 0, brillo: win(t, T.tacsCien[1], T.tacsCien[1] + .7) ? seg(t, T.tacsCien[1], T.tacsCien[1] + .7) : false });
  }, fx: () => { firHuecoSV(1);
    /* la luz del ascensor, que se cierra a su espalda; y la cartulina, que es lo único claro de la sala */
    LGT(-SW / 2, 120, 620, '255,226,170', .3 * (1 - sm(seg(t, S.cien + .2, S.cien + 1.5)))); const p = PJ(cx, -(cy + 28), cz); LGT(p[0], p[1], 60 * PS(cz), '200,214,255', .16); } });
  T.tacsCien.forEach(c => { if (t >= c && t < c + .4) ono('tac', t, c, cx + 4, 84, cz - 4, '#aab2c8', .4); });
  postFx(t, { tone: [220, 214, 232], vig: .7 }); finCajaSV(); }
/* (3) LA FIRMA, a pantalla completa, y su sellito */
function firFirmaSV(t, T) { const S = SVFIR, [f0, f1] = T.firma, se = clamp((t - T.sellito + .1) / .28); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  if (typeof firmaPantSV === 'function') firmaPantSV(t, { u: seg(t, f0, f1), baja: sm(seg(t, S.firma, f0)), fuera: sm(seg(t, f1 + .02, f1 + .32)), w: lerp(1780, 1900, seg(t, S.firma, S.tubo)) });
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(W * .1, H * .3, W * .8, H * .5); ctx.fillStyle = 'rgb(20,24,58)'; ctx.font = `700 ${H * .12}px "Caveat", cursive`; ctx.textBaseline = 'middle'; ctx.fillText('Ramiro Lagos'.slice(0, Math.round(12 * seg(t, f0, f1))), W * .3, H * .55); ctx.restore(); T0(); }
  if (se > 0 && typeof selloPantSV === 'function') selloPantSV(t, '(copia compulsada)', { x: .665, y: .705, w: 400, u: se, rot: -.08 }); }
/* la planta 30 con su gente, como ofiSalaMN, pero con los dos de al lado del tubo a su aire (o.A, o.B: { alza, mira, y, f }), la mesa de Severino sin
   nadie y, desde el lunes, alguna flor y alguna bufanda. o.golpe (0…1 mientras cae el sello de TODOS; ≥ 1 si no), o.alza (0…1: medio levantados, sin
   parpadear), o.mira (la x a la que miran), o.mesa(x, z, quien): lo que haya encima de las tres mesas especiales */
function firSalaSV(put_, t, o) { const Q = FIR_SV; let i = 0;
  for (const z of OF.ROWS) for (const x of OF.COLS) { i++; const esA = x === Q.BA[0] && z === Q.BA[1], esB = x === Q.BB[0] && z === Q.BB[1], esS = x === Q.SEV[0] && z === Q.SEV[1], g = o.golpe < 1 ? o.golpe : -1, bx = x - 26, n = i;
    if (!esS) { const E = esA ? o.A : esB ? o.B : null, alza = E ? E.alza : o.alza, mira = alza > .4, id = esA ? 'becarioA' : 'becario', y = 32 - (g >= 0 ? 6 * Math.sin(Math.min(1, g) * PI) : 0) + alza * (10 + hsh(i, 5) * 4) + (E ? E.y ?? 0 : 0), hacia = E ? E.mira : o.mira,
        f = { blink: mira ? false : blinkAt(t, i), talk: E ? hablaTP(id, t) : false, ...(mira ? { wide: true } : {}), ...(E ? E.f : {}) }, tipo = E || hsh(i, 23) > .42 ? null : ['flor', 'bufanda', 'lazo'][i % 3];
      actor(put_, id, f, bx, y, z + 40, { flip: hacia == null || !mira && !E ? false : finMiraSV(id, bx, hacia), noMark: !E, h: ALTO.becario ?? 56, after: tipo && typeof lunAdornoMN === 'function' ? () => lunAdornoMN(id, f, bx, y, z + 40, tipo, n) : null }); }
    put_(z - 36 - i * .01, () => { if (z - 40 - CAM.z < 26) return; if (esS) { if (o.mesa) o.mesa(x, z, 'S'); return; } ssPapeles(x - 8, 59, z - 2, 4 + (n % 4)); ssSello(x + 16, 52, z - 4, g >= 0 ? g : 1); if (o.mesa && (esA || esB)) o.mesa(x, z, esA ? 'A' : 'B'); }); } }
/* (4) LA PLANTA 30 */
function firOficinaSV(t, T) { const S = SVFIR, Q = FIR_SV, TB = MNV.TUBO, paso = T.paso, v0 = T.vuelven, [e0, e1] = T.escribe, BOC = typeof VEN_MN !== 'undefined' && VEN_MN.BOC ? VEN_MN.BOC : Q.BOC;
  /* ----- quién hace qué ----- */
  const sellan = t >= v0 - .08, golpe = sellan ? (((t - v0 + .08) / paso) % 1 + 1) % 1 * paso / .16 : 9, nGolpes = sellan ? Math.floor((t - v0) / paso + 1e-6) : -1,
    oye = t >= T.megaOn, alza = (oye ? lerp(.6, 1, sm(seg(t, T.megaOn, T.megaOn + .3))) : .6 * sm(seg(t, T.flopCae + .05, T.flopCae + .3))) * (1 - sm(seg(t, S.recuerdaE + .1, S.recuerdaE + .42))), salaMira = oye ? BOC[0] : S.haycircular - .1 <= t ? Q.BA[0] - 26 : TB.x;
  /* la cápsula baja; el blanco saca el papel (del tubo a su mano) y lo lee */
  const baja = seg(t, T.flop, T.flopCae + .1), coge = seg(t, T.flopCae + .32, T.flopCae + .72), tiene = coge >= 1 && t < S.sellan, grita = win(t, S.haycircular, S.haycircularE), ax = Q.BA[0] - 26, az = Q.BA[1] + 40, bxx = Q.BB[0] - 26,
    aPie = sm(seg(t, T.flopCae + .25, T.flopCae + .55)) * (1 - sm(seg(t, S.recuerdaE + .1, S.recuerdaE + .42))), aY = (win(t, S.firmado, S.firmadoE) ? Math.abs(Math.sin((t - S.firmado) * 10)) * 3 : 0) + (grita ? Math.abs(Math.sin((t - S.haycircular) * 9)) * 8 : 0),
    EA = { alza: aPie, y: aY, mira: oye ? BOC[0] : t < S.firmado - .2 ? TB.x : win(t, S.circular - .1, S.circ1E + .1) ? ax - 40 : bxx, f: { happy: win(t, S.firmado - .1, S.quepone2) || t >= S.haycircular - .1 && t < T.megaOn, wide: win(t, T.flopCae, S.firmado - .1) || oye } },
    EB = { alza: .55 * aPie, y: 0, mira: oye ? BOC[0] : t < S.firmado - .2 ? TB.x : ax, f: { wide: win(t, T.flopCae, S.circular) || oye, happy: t >= S.deayer - .1 && t < T.megaOn, blink: win(t, S.deayer + .5, S.deayerE + .3) || undefined } };
  if (EB.f.blink === undefined) delete EB.f.blink;
  const hoja = tiene ? (grita ? [ax + 6, 32 + 14 * aPie + aY + 62, az - 2, Math.sin(t * 13) * .16] : win(t, S.circular - .2, S.circ1E + .2) ? [ax + 4, 32 + 14 * aPie + 30, az - 3, -.06] : [ax + 21, 32 + 14 * aPie + aY + 24, az - 2, .18]) : null;
  /* el rincón: Severino en su mesa con el acta, Blas, Alba, Lina y Ramiro */
  const tubo = t < S.megaf, aTubo = tubo && t >= T.flopCae, conNombre = t >= e1 - .05, tDoy = T.doyfe, sello = clamp((t - tDoy + .16) / .3), haySello = sello > 0 && sello < 1,
    cierra = t >= v0 + .95 && t < S.constan - .05, techo = sm(seg(t, v0 + .9, v0 + 1.2)) - sm(seg(t, S.constan - .3, S.constan));
  /* ----- las cámaras ----- */
  const genI = cEnc(-230, 520, 1.5, -72, 95, -300, -118), genA = cEnc(-200, 620, 1.3, -40, 90, -200, -232), tubC = cEnc(140, 430, 4, -122, 0, 150, -118), baCU = cuTP('becarioA', ax, az, .9, { y: 32, d: 200, dx: 16 }), bbCU = cuTP('becario', bxx, az, .9, { y: 32, d: 300, dx: -16 }),
    leeC = cEncXCB(ax - 300 / 4.4, az, 4.4, -62, 110, ax, az - 190, -100), hayC = cEnc(200, 440, 2.3, -64, 130, -80, -122), bocC = cEnc(BOC[0] + 8, BOC[2], 7.6, -(BOC[1] - 14), 0, 760, -196), oyeC = cEnc(-230, 520, 1.62, -72, 100, -290, -118),
    linRam = cEncXCB(-195, 320, 5.4, -30, 150, -195, 10, -62), sevBla = cEncXCB(-540, 398, 3.4, -64, 172, -540, 60, -95),
    blaAlb = cEncXCB(-442, 320, 6.2, -30, 130, -442, 20, -58), grupo = cEncXCB(-395, 335, 2.8, -50, 160, -395, -40, -100), linCU = cuTP('lina', Q.LIN[0], Q.LIN[1], 1.55, { d: 290, sy: 140 });
  camSet(planoTP(t, [[S.tubo, finLentoSV(genI, S.tubo, T.flop, 1.04)], [T.flop - .14, tubC], [S.firmado - .12, baCU], [S.quepone2 - .12, bbCU], [S.circular - .04, tubC], [S.circ1 - .1, leeC], [S.deayer - .12, finLentoSV(bbCU, S.deayer, S.deayerE, 1.08)], [S.haycircular - .12, hayC],
    [S.megaf - .02, finLentoSV(bocC, S.megaf, S.recuerda + 2.2, 1.06)], [S.recuerda + 2.2, finLentoSV(oyeC, S.recuerda + 2.2, S.sellan, 1.04)], [S.sellan - .04, finLentoSV(genA, S.sellan, v0 + .9, 1.05)], [v0 + .9, finLentoSV(linRam, v0 + .9, S.constan, 1.05)],
    [S.constan - .12, finLentoSV(sevBla, S.constan, S.actaE, 1.035)], [S.piensa - .08, blaAlb], [S.blas - .14, finLentoSV(blaAlb, S.blas, S.blasqE, 1.04)], [S.deblanco - .12, finLentoSV(finPushSV(blaAlb, 1.02), S.deblanco, S.deblancoE, 1.07)],
    [S.oposicion - .12, finLentoSV(finPushSV(sevBla, 1.035), S.oposicion, S.oposicionE, .985)], [S.quehace - .12, grupo], [S.preguntar - .12, finLentoSV(linCU, S.preguntar, S.preguntarE + .4, 1.06)], [S.preguntarE + .42, finLentoSV(finPushSV(genI, 1.1), S.preguntarE + .42, S.END, .95)]]));
  fill('#000');
  oficinaMN(t, { hour: 18.5 + (t - S.tubo) / 3600, night: .25, libres: OF.ROWS.flatMap(z => OF.COLS.map(x => [x, z])), sellan: 0, tubo: { baja: t < T.flop ? 0 : baja, capsula: t >= T.flop && coge <= 0 }, items: put_ => {
    /* la megafonía de la planta (en un montante del ventanal) y la ventana que abrió Ramiro, que sigue abierta */
    put_(999.8, () => { if (BOC[2] - CAM.z > 30 && typeof bocinaMN === 'function') { bocinaMN(t, BOC[0], BOC[1], BOC[2], { suena: win(t, S.recuerda, S.recuerdaE - .3) ? 1 : 0, off: t < T.megaOn });
      if (oye) { const p = PJ(BOC[0] - 14, -(BOC[1] + 2.6), BOC[2]), e = Math.exp(-(t - T.megaOn) * 5); LGF(p[0], p[1], Math.min(260, 9 * PS(BOC[2])) * (1 + e), '96,236,120', .45 + .5 * e); } } });
    if (typeof venVentanaMN === 'function') put_(999.6, () => venVentanaMN(t, 1, { tarde: 1 }));
    firSalaSV(put_, t, { golpe, alza, mira: salaMira, A: EA, B: EB, mesa: (x, z, q) => {
      if (q === 'S') { ssPapeles(x - 40, 59, z - 6, 6); finHojitaSV(Q.SX + 44, 59.6, z - 8, 1.1, -.1, { firma: t >= tDoy }); finTamponSV(Q.SX + (haySello ? 44 : 70), 59.5, z - 12, haySello ? 15 * Math.abs(Math.cos(sello * PI)) : 0); } } });
    /* el papel: del tubo a la mano del blanco */
    if (coge > 0 && coge < 1) { const p = arcoCB([TB.x, 66, TB.z - 10], [ax + 21, 56, az - 2], sm(coge), 20); put_(az - 3, () => finHojitaSV(p[0], p[1], p[2], .9, coge * 3)); }
    if (hoja) put_(az - 3.2, () => finHojitaSV(hoja[0], hoja[1], hoja[2], 1, hoja[3]));
    /* Severino, subido a la mesa */
    vecTP(put_, t, 'severino', { wide: win(t, T.flopCae, T.flopCae + 1.5), tired: oye && t < S.constan - .2, sad: win(t, S.megaf, S.megaf + .01), happy: win(t, S.oposicion + 1.2, S.quehace) }, Q.SX, 398, { y: Q.SY + (haySello ? Math.sin(sello * PI) * 3 : 0), zs: 363.4, flip: t >= S.constan - .3 ? true : false });
    /* Blas y Alba */
    { const [x, z] = Q.BLA, mira = t >= S.constan - .3 ? (win(t, S.blasq - .1, S.blasqE + .2) ? Q.ALB[0] : win(t, S.preguntar - .15, S.END) ? Q.LIN[0] : Q.SX) : aTubo ? TB.x : Q.SX, escribe = win(t, S.piensa + .2, e1 + .1),
        f = { wide: win(t, T.flopCae, T.flopCae + 1.2) || win(t, S.constan, S.constan + 1.2), sad: oye && t < S.piensa, blink: escribe || undefined, happy: t >= S.blas + .5 && t < S.quehace - .2 || t >= S.preguntarE - .2, ...(conNombre ? { nombre: true } : {}) }; if (!f.blink) delete f.blink;
      blasSV(put_, t, f, x, z, { flip: finMiraSV('blas', x, mira), y: win(t, S.blas, S.blas + .3) ? Math.sin((t - S.blas) / .3 * PI) * 3 : 0 }); }
    { const [x, z] = Q.ALB, mira = t >= S.constan - .3 ? (win(t, S.acta, S.piensa) || win(t, S.oposicion - .1, S.quehace) ? Q.SX : win(t, S.preguntar - .15, S.END) ? Q.LIN[0] : Q.BLA[0]) : aTubo ? TB.x : Q.BLA[0];
      finAlbaSV(put_, t, { wide: win(t, T.flopCae, T.flopCae + 1.2) || win(t, S.blas, S.blasq + .2), sad: oye && t < S.constan, happy: t >= S.blasq + .3 }, x, z, { flip: finMiraSV('b48', x, mira), y: win(t, S.blasq, S.blasq + .25) ? Math.sin((t - S.blasq) / .25 * PI) * 3 : 0 }); }
    /* Lina (cierra los ojos cuando vuelven los sellos; sonríe, por fin, con «Preguntar») y Ramiro (mira al techo) */
    { const [x, z] = Q.LIN, mira = t >= S.constan - .2 ? Q.BLA[0] : aTubo ? TB.x : Q.BLA[0];
      finLinaSV(put_, t, { sad: oye && t < S.blas, wide: win(t, T.flopCae, T.flopCae + 1.2), blink: cierra ? true : blinkAt(t, 3), happy: t >= S.preguntar - .05 }, x, z, { obs: true, flip: finMiraSV('lina', x, mira) }); }
    { const [x, z] = Q.RAM, mira = t >= S.constan - .2 ? Q.BLA[0] : TB.x;
      obsSV(put_, t, 'ramiro', { angry: oye && t < S.constan - .2 }, x, z, { flip: finMiraSV('ramiro', x, mira), rot: -.15 * techo, y: 1.5 * techo }); }
  } });
  /* los golpes, pegados a su sitio: el tubo, el sello del acta y, cuando vuelven, uno encima de cada mesa, todos a la vez */
  ono('¡FLOP!', t, T.flopCae, TB.x + 40, 96, TB.z, '#ffffff', .6); if (t >= tDoy) ono('¡PAM!', t, tDoy, Q.SX + 150, 112, 390, '#e6dcff', .5);
  if (sellan && t < v0 + .9) for (let k = Math.max(0, nGolpes - 1); k <= Math.min(3, nGolpes); k++) for (const z of OF.ROWS) for (const x of OF.COLS) { if (x === Q.SEV[0] && z === Q.SEV[1] || z + 40 - CAM.z < 60) continue; chispaGolpe(t, v0 + k * paso, x + 16, 60, z - 4, '236,226,255'); }
  postFx(t, { tone: sellan ? [226, 230, 244] : [234, 236, 246], vig: sellan ? .5 : .42 });
  /* ----- los insertos ----- */
  /* la circular: entera; y luego a un lado, mientras el blanco la lee */
  { const a1 = pulsoTP(t, T.circular - .12, S.circ1 - .1, .14, .01), a2 = pulsoTP(t, S.circ1 - .1, S.circ1E + .15, .01, .16); if (typeof circularPantSV === 'function') {
      if (a1 > 0) { finVeloSV(a1 * .62); circularPantSV(t, { a: a1, w: 1120, y: .52 + (1 - sm(a1)) * .03 }); } else if (a2 > 0) circularPantSV(t, { a: a2, x: .315, y: .6, w: 800, rot: -.02 }); } }
  /* los sellos, todos a la vez */
  if (sellan && t < v0 + .9 && nGolpes >= 0) onomaGO(t, v0, '¡PAM!', .5, .2, '236,226,255');
  /* la pegatina */
  { const a = pulsoTP(t, S.piensa + .32, S.blas - .14, .14, .12); if (a > 0 && typeof pegatinaPantSV === 'function') { finVeloSV(a * .62); pegatinaPantSV(t, { a, escribe: seg(t, e0, e1), w: 1060, y: .52 }); } }
  finCajaSV(); }
function sceneFirmaSV(t) { T_TP = t; SOL.on = 0; const S = SVFIR, T = finTiemposSV();
  if (t < S.cien) firVestSV(t, T); else if (t < S.firma) firCienSV(t, T); else if (t < S.tubo) firFirmaSV(t, T); else firOficinaSV(t, T);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .7) fadeTo('#000', seg(t, S.END - .7, S.END - .05)); }

/* =========================== DE MOMENTO =========================== */
/* la calle (drawRJ: la acera de enfrente, z 1100…1300, con la fachada en 1300): Dúplex, Lina y Ramiro delante de los cuatro carteles, donde los dejó la
   campaña (las mismas x que CAM_SV.CARTELES, y el folio de Blas, FOL) · la planta 100:
   V, el ventanal (en la pared de la derecha del Club); CIU, el calco de la ciudad, lejos; COP, la Copia ante él; SILLA, la de Dirección, en el hueco */
const FIN_SV = { Z: 1230, DUP: [1495, 1230], LIN: [1645, 1232], RAM: [1772, 1228], CART: [['duplex', 1320, .55, -.02], ['tarifa', 1470, .9, .05], ['blas', 1620, .3, -.015], ['copia', 1770, 0, .012]], FOL: [1930, 97, 1.15], ZC: 1297,
  V: { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 }, CIU: { x0: 600, x1: 4600, y0: -2400, y1: 1200, z: 4500 }, COP: [628, 800], SILLA: [520, 640] };
const FINX_SV = {};
/* la ciudad desde arriba, de noche (una vez): torres todas iguales, en tres filas, con sus plantas encendidas a franjas y una baliza roja cada una */
function finCiudadSV() { const w = 1600, h = 1440, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(3232), bal = [];
  { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgb(12,14,34)'); s.addColorStop(.3, 'rgb(26,32,70)'); s.addColorStop(.46, 'rgb(64,72,124)'); s.addColorStop(.5, 'rgb(40,46,86)'); s.addColorStop(1, 'rgb(20,22,44)'); g.fillStyle = s; g.fillRect(0, 0, w, h); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(220,228,255,${.2 + r() * .5})`; g.fillRect(r() * w, r() * h * .3, 1.6, 1.6); }
  /* [la azotea (fracción del alto), ancho de torre, hueco, ancho y alto de ventana, bruma] de lejos a cerca */
  for (const [top, tw, gap, cw, ch, bru, off] of [[.45, 96, 30, 8, 6, .5, 0], [.385, 190, 64, 15, 11, .3, 70], [.27, 400, 150, 30, 22, .08, 210]]) {
    for (let x = -off; x < w; x += tw + gap) { const y0 = h * top + (r() - .5) * ch * .6, cols = Math.floor((tw - cw * .5) / cw), filas = Math.ceil((h - y0) / ch);
      g.fillStyle = 'rgb(20,22,40)'; g.fillRect(x, y0, tw, h - y0); g.fillStyle = 'rgb(34,38,62)'; g.fillRect(x, y0, tw, ch * .5); g.fillStyle = 'rgba(8,8,18,.5)'; g.fillRect(x + tw * .86, y0, tw * .14, h - y0);
      for (let j = 0; j < filas; j++) { const planta = r(), lit = planta < .5; for (let i = 0; i < cols; i++) { const on = lit ? r() > .14 : r() < .05, wx = x + cw * .28 + i * cw, wy = y0 + ch * .8 + j * ch;
          g.fillStyle = on ? (r() < .1 ? `rgba(255,226,170,${.8 + r() * .2})` : `rgba(${206 + r() * 30 | 0},${224 + r() * 20 | 0},255,${.72 + r() * .28})`) : 'rgb(28,33,58)'; g.fillRect(wx, wy, cw * .7, ch * .6); } }
      g.fillStyle = 'rgb(28,30,50)'; g.fillRect(x + tw * .46, y0 - ch * 1.6, tw * .05, ch * 1.6); bal.push([x + tw * .485, y0 - ch * 1.8, Math.max(2.4, cw * .22)]); }
    g.fillStyle = `rgba(40,48,92,${bru})`; g.fillRect(0, h * top - 30, w, h); }
  FINX_SV.ciudad = c; FINX_SV.bal = bal; }
LOAD_MO.push(['Encendiendo la planta 100…', () => { finCiudadSV(); if (typeof torrePaintMN === 'function' && typeof torreHoraMN === 'function') { torrePaintMN(); torreHoraMN('noche'); } }]);
/* EL VENTANAL del Club, con las cortinas descorridas: lo que se ve por él, el cristal, los montantes y la galería */
function finVentanalSV(t) { const V = FIN_SV.V, M = FIN_SV.CIU, x = V.x, hueco = poly3([[x, -V.y1, V.z0], [x, -V.y1, V.z1], [x, -V.y0, V.z1], [x, -V.y0, V.z0]]); if (!hueco) return; if (!FINX_SV.ciudad) finCiudadSV();
  const Q = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } }, Vt = (z, a, col) => Q([[x, -V.y1, z - a], [x, -V.y1, z + a], [x, -V.y0, z + a], [x, -V.y0, z - a]], col), Hz = (y, a, col, z0 = V.z0, z1 = V.z1) => Q([[x, -(y + a), z0], [x, -(y + a), z1], [x, -(y - a), z1], [x, -(y - a), z0]], col);
  /* el marco, por fuera */ Q([[x, -V.y1 - 6, V.z0 - 8], [x, -V.y1 - 6, V.z1 + 8], [x, -V.y0 + 12, V.z1 + 8], [x, -V.y0 + 12, V.z0 - 8]], 'rgb(22,16,20)');
  ctx.save(); ctx.clip(hueco); const a = PJ(M.x0, M.y0, M.z), b = PJ(M.x1, M.y1, M.z), sc = (b[0] - a[0]) / FINX_SV.ciudad.width; ctx.fillStyle = 'rgb(14,16,36)'; ctx.fillRect(-SW, -600, SW * 2, 1200); ctx.imageSmoothingEnabled = true; ctx.drawImage(FINX_SV.ciudad, a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if ((t % 1.6) < .8) { ctx.fillStyle = 'rgb(255,70,60)'; for (const [bx, by, br] of FINX_SV.bal) { const px = a[0] + bx * sc, py = a[1] + by * sc; if (px < -SW / 2 || px > SW / 2) continue; ctx.beginPath(); ctx.arc(px, py, Math.max(1.2, br * sc), 0, TAU); ctx.fill(); } }
  /* el cristal: dos reflejos largos, de lado a lado */
  { const p = PJ(x, -V.y1, V.z1), q = PJ(x, -V.y0, V.z0), g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, 'rgba(210,224,255,0)'); g.addColorStop(.36, 'rgba(210,224,255,0)'); g.addColorStop(.42, 'rgba(210,224,255,.1)'); g.addColorStop(.47, 'rgba(210,224,255,0)'); g.addColorStop(.6, 'rgba(210,224,255,.06)'); g.addColorStop(.66, 'rgba(210,224,255,0)'); ctx.fillStyle = g; ctx.fill(hueco); }
  ctx.restore();
  const neg = 'rgb(18,14,20)', n = 4; for (let i = 0; i <= n; i++) Vt(lerp(V.z0, V.z1, i / n), i === 0 || i === n ? 5 : 2.6, neg); Hz(V.y1, 4, neg); Hz(V.y0, 6, neg); Hz(196, 2.2, neg);
  /* el filo claro de los montantes, del lado de la ciudad, y la galería de madera con su cordón */
  for (let i = 1; i < n; i++) { const z = lerp(V.z0, V.z1, i / n); Q([[x, -V.y1, z - 2.6], [x, -V.y1, z - 1.6], [x, -V.y0, z - 1.6], [x, -V.y0, z - 2.6]], 'rgba(150,170,230,.5)'); }
  Hz(317, 13, 'rgb(34,20,18)', V.z0 - 12, V.z1 + 12); Hz(306, 1.3, 'rgb(150,120,60)', V.z0 - 12, V.z1 + 12); }
/* la cuadrícula de la ciudad, reflejada en el plástico de la Copia (para copiaPlastSV: o.encima) */
function finReflejoSV(g, w, h, cell, a = 1) { const cw = w / 4.6, ch = h / 8.5; g.fillStyle = `rgba(20,28,80,${.2 * a})`; g.fillRect(-w / 2, -h, w, h); g.transform(1, -.16, 0, 1, 0, 0); for (let j = -1; j < 11; j++) { const planta = hsh(j, 5.3) < .56; for (let i = 0; i < 5; i++) { if (!(planta ? hsh(i * 3 + j * 11, 2.1) > .18 : hsh(i * 3 + j * 11, 2.1) < .1)) continue;
      g.fillStyle = `rgba(222,234,255,${(.42 + hsh(i, j + 1.7) * .22) * a})`; g.fillRect(-w / 2 + i * cw + cw * .16, -h + j * ch + ch * .22, cw * .7, ch * .58); } } }
/* la planta 100 de la Torre en pantalla: las cuatro esquinas de su banda de ventanales (dos alturas) */
function finPlanta100SV() { const T = TORRE_MN, hw = T.ANCHO / 2, p0 = PJ(T.X, 0, T.Z), s = PS(T.Z), q = (xb, f) => { const p = T.proy(xb, f); return [p0[0] + p[0] * s, p0[1] + p[1] * s]; }; return { a: q(-hw, 98.22), b: q(hw, 98.22), c: q(hw, 99.84), d: q(-hw, 99.84), s, q }; }
/* EL RESPLANDOR de la planta 100, encima de lo que pinta drawTorreMN: la luz que se derrama por la fachada, el halo y, de cerca, la cartulina en su ventanal */
function finResplandorSV(t, k = 1, copia = 0) { const B = finPlanta100SV(), w = B.b[0] - B.a[0], h = B.a[1] - B.d[1], cx = (B.a[0] + B.b[0]) / 2, cy = (B.a[1] + B.d[1]) / 2, late = 1 + .025 * Math.sin(t * 2.3) + .015 * Math.sin(t * 5.1);
  ctx.save();
  /* los ventanales, de dos alturas, encendidos enteros (drawTorreMN solo enciende el antepecho que hay entre las dos bandas): uno por montante, más
     claros por abajo, con el travesaño a media altura; de lejos, una sola raya casi blanca */
  { const T = TORRE_MN, x0 = -T.ANCHO / 2, cw = T.ANCHO / T.COLS, tm = 7, a = clamp(k); ctx.beginPath(); for (let c = 0; c < T.COLS; c++) { const xl = x0 + c * cw + tm, xr = xl + cw - 2 * tm, p = B.q(xl, 98.2), q = B.q(xr, 98.2), r = B.q(xr, 99.86), u = B.q(xl, 99.86); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.lineTo(u[0], u[1]); ctx.closePath(); }
    const g = ctx.createLinearGradient(0, B.d[1], 0, B.a[1]); g.addColorStop(0, `rgba(255,214,134,${a})`); g.addColorStop(1, `rgba(255,240,196,${a})`); ctx.fillStyle = g; ctx.fill();
    if (h > 14) { const m0 = B.q(x0, 99.0), m1 = B.q(-x0, 99.0); ctx.fillStyle = `rgba(120,78,40,${.5 * a})`; ctx.fillRect(m0[0], m0[1] - h * .02, m1[0] - m0[0], h * .05); }
    else { ctx.fillStyle = `rgba(255,246,214,${.9 * a})`; ctx.fillRect(B.d[0], cy - Math.max(1.4, h * .5), B.c[0] - B.d[0], Math.max(2.8, h)); } }
  /* la luz que baja por la fachada (unas plantas) */
  ctx.globalCompositeOperation = 'screen'; { const y1 = B.a[1] + Math.max(h * 5, 46), g = ctx.createLinearGradient(0, B.a[1], 0, y1); g.addColorStop(0, `rgba(255,200,120,${.3 * k})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(B.a[0], B.a[1], w, y1 - B.a[1]); }
  ctx.restore();
  /* la cartulina, de pie ante el ventanal (solo de cerca) */
  if (copia > 0 && h > 20) { const px = lerp(B.a[0], B.b[0], .646), py = B.a[1] - h * .03, ch = h * .5, cw = ch * .72; ctx.fillStyle = 'rgba(40,30,20,.5)'; ctx.fillRect(px - cw / 2 - 1, py - ch - 1, cw + 2, ch + 1); ctx.fillStyle = 'rgb(240,242,248)'; ctx.fillRect(px - cw / 2, py - ch, cw, ch);
    ctx.fillStyle = 'rgb(70,70,78)'; ctx.fillRect(px - cw * .26, py - ch * .86, cw * .5, ch * .16); ctx.fillStyle = 'rgb(120,120,126)'; ctx.fillRect(px - cw * .2, py - ch * .7, cw * .44, ch * .5); const u = ((t * .45) % 1); if (u < .3) { ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(px - cw / 2, py - ch + ch * u / .3 * .8, cw, ch * .14); } }
  /* el halo: una fila de luces a lo largo de la planta y una grande, encima de todo */
  { const n = 9, r = Math.max(h * 2.6, w * .14, 34) * late; for (let i = 0; i < n; i++) LGT(lerp(B.a[0], B.b[0], (i + .5) / n), cy, r, '255,208,132', .26 * k); LGT(cx, cy, Math.max(w * .8, 170) * late, '255,190,116', .24 * k); LGT(cx, cy - h * 3, Math.max(w * .62, 120), '255,196,124', .2 * k); LGT(cx, cy - h, Math.max(w * 1.5, 300), '255,170,110', .1 * k); } }
/* la Torre de noche, con la planta 100 encendida y nada más */
function finTorreSV(t, cam, o = {}) { camSet(cam); fill('#000');
  if (typeof drawTorreMN === 'function' && typeof TORRE_MN !== 'undefined') drawTorreMN(t, { hora: 'noche', planta100: 1, luces: o.luces ?? 0, fx: () => finResplandorSV(t, o.k ?? 1, o.copia ?? 0) });
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .4, H * .12, W * .2, H * .88); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .4, H * .12, W * .2, H * .03); ctx.restore(); T0(); }
  postFx(t, { tone: [214, 218, 240], vig: o.vig ?? .6 }); }
/* LA CALLE, de noche */
function finCalleSV(t, T) { const S = SVFIN, Q = FIN_SV, A = S.A, [dx, dz] = Q.DUP, [lx, lz] = Q.LIN, [rx, rz] = Q.RAM;
  /* Ramiro: escucha; con «¿Y ahora?» levanta la vista hacia la Torre; con «...De momento», otra vez, un poco */
  const alza = sm(seg(t, S.mira + .05, S.mira + .38)) * (1 - sm(seg(t, S.eslegalE + .1, S.pausa))) + .6 * sm(seg(t, S.demomento + .5, S.demomento + 1.1));
  /* ----- las cámaras ----- */
  const gen = finCamSV(1630, Q.Z, 2.15, 398, { d: 560, alt: 110 }), dupM = finCamSV(dx + 46, Q.Z, 4, 440, { d: 480, alt: 82 }), dupCU = finCamSV(dx + 12, Q.Z, 5.2, 470, { d: 440, alt: 86 }),
    linRam = finCamSV((lx + rx) / 2, Q.Z, 5.5, 390, { d: 460, alt: 55 }), ramM = finCamSV(rx - 62, Q.Z, 7.2, 410, { d: 430, alt: 44 }), ramCU = finCamSV(rx - 6, Q.Z, 10, 420, { d: 400, alt: 40 });
  camSet(planoTP(t, [[A, finLentoSV(gen, A, S.hecha, 1.07)], [S.hecha - .12, finLentoSV(dupM, S.hecha, S.hechaE, 1.04)], [S.plastico - .14, finLentoSV(dupCU, S.plastico, S.plasticoE, 1.06)], [S.yahora - .12, linRam], [S.eslegal - .1, finLentoSV(ramM, S.eslegal, S.pausa, 1.05)], [S.demomento - .14, finLentoSV(ramCU, S.demomento, S.cien2, 1.07)]]));
  fill('#000');
  /* de cerca, el resplandor de las ventanas de la fachada lava el plano: se atenúa con el zoom */
  const gz = clamp(.9 / CAM.zoom, .1, 1);
  drawRJ(t, { night: 1, power: 1, walkers: false, cars: false, bill2: 'no', glow: [200, 222, 255].map(v => Math.round(v * gz)).join(','), items: put_ => {
    /* los carteles, pegados a la fachada: tres ya se despegan; el de la fotocopia, no */
    if (typeof cartelSV === 'function') put_(Q.ZC + 1, () => { for (const [q, x, de, rot] of Q.CART) cartelSV(x, 150, Q.ZC, 2, q, { despega: de ? clamp(de + Math.sin(t * 1.3 + x) * .05) : 0, rot }); cartelSV(Q.FOL[0], Q.FOL[1], Q.ZC, Q.FOL[2], 'blas', { nolose: true, despega: .2, rot: .02 }); });
    /* una hoja suelta que se lleva el aire por la acera */
    { const u = seg(t, A + .2, A + 4.4); if (u > 0 && u < 1) { const hx = lerp(1150, 1990, u), hy = 3 + Math.abs(Math.sin(u * 14)) * (9 - u * 5); put_(Q.Z + 30, () => finHojitaSV(hx, hy, Q.Z + 30, .8, u * 17, { firma: false })); } }
    duplexSV(put_, t, dx, dz, { y: 0 });
    finLinaSV(put_, t, { sad: t >= S.plastico }, lx, lz, { flip: finMiraSV('lina', lx, t >= S.yahora - .4 ? rx : dx) });
    vecTP(put_, t, 'ramiro', ramTP(t, { angry: false }), rx, rz, { flip: true, rot: .13 * alza, y: 1.2 * alza });
  }, fx: () => { /* un aplique en la fachada, encima de los carteles: se leen ellos y los tres de delante */
    const p = PJ(1560, -250, Q.ZC), s = PS(Q.ZC), k = Math.min(1, 1.6 / s); LGT(p[0], p[1] + 110 * s, Math.min(900, 520 * s), '214,224,255', .3 * k); const q = PJ(rx, -150, Q.ZC); LGT(q[0], q[1], Math.min(500, 190 * s), '226,232,255', .2 * k); } });
  postFx(t, { tone: [214, 220, 242], vig: .6 }); finCajaSV(); }
/* LA PLANTA 100, por dentro: la Copia ante el ventanal y la silla de Dirección */
function finCienSV(t, T) { const S = SVFIN, Q = FIN_SV, [cx, cz] = Q.COP, [sx, sz] = Q.SILLA, V = Q.V;
  /* el gesto: se vuelve hacia la silla (un «tac» sobre la esquina); se inclina entera, a mirarse: no se dobla; vuelve a quedar de pie */
  const tG = S.silla + .5, tM = S.silla + 1.5, gira = seg(t, tG - .06, tG + .3), vuelta = t >= tG + .12, inclina = .5 * sm(seg(t, tM, tM + .34)) + .5 * sm(seg(t, tM + .98, tM + 1.24)), enGesto = gira > 0 && gira < 1 || inclina > 0 && inclina < 1,
    fase = inclina > 0 ? inclina - 1 : gira, brillo = win(t, S.cien2 + 1.75, S.cien2 + 2.6) ? seg(t, S.cien2 + 1.75, S.cien2 + 2.6) : win(t, tM + .2, tM + 1.0) ? seg(t, tM + .2, tM + 1.0) : win(t, S.cuecfinE + .1, S.cuecfinE + .9) ? seg(t, S.cuecfinE + .1, S.cuecfinE + .9) : false,
    giroS = 2.05 + .42 * sm(seg(t, S.susilla + 1.7, S.susilla + 3.3)) - .2 * sm(seg(t, tG + .2, tG + .9));
  /* ----- las cámaras ----- */
  const gen = cEnc(410, 760, 1.4, -92, 60, 168, -150), copM = cEncXCB(cx + 22, cz, 6.3, -28, 150, cx + 12, cz - 360, -46), dos = cEncXCB(cx - 68, cz, 3.3, -30, 190, cx - 43, cz - 550, -70), dosC = cEncXCB(cx - 50, cz, 4.2, -30, 190, cx - 38, cz - 500, -62),
    copCU = cEncXCB(cx - 8, cz, 8.6, -28, 170, cx - 16, cz - 330, -44), sillaC = cEncXCB(sx + 14, sz, 4.9, -62, 70, sx + 64, sz - 330, -34);
  camSet(planoTP(t, [[S.cien2, finLentoSV(gen, S.cien2, S.cien2 + 1.6, 1.06)], [S.cien2 + 1.6, finLentoSV(copM, S.cien2 + 1.6, S.susilla + 1.75, 1.07)], [S.susilla + 1.75, finLentoSV(dos, S.susilla + 1.75, tM, 1.06)], [tG + .3, finLentoSV(sillaC, tG + .3, tM, 1.05)], [tM - .1, finLentoSV(copCU, tM - .1, tM + 1.4, 1.04)],
    [tM + 1.36, finLentoSV(dosC, tM + 1.36, S.cuecfinE, 1.05)], [S.cuecfinE + .35, finLentoSV(finPushSV(gen, 1.08), S.cuecfinE + .35, S.END, .96)]]));
  fill('#000');
  drawClubCB(t, { lamp: 1, barra: .7, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => finVentanalSV(t)); put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(sz + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: giroS, dir: 1 }); });
    finCopiaSV(put_, t, cx, cz, { flip: vuelta, anda: enGesto ? 1 : 0, fase, brillo, encima: (g, w, h, cell) => finReflejoSV(g, w, h, cell, vuelta ? .5 : 1) });
  }, fx: () => {
    /* la luz de la ciudad, que entra por el ventanal: la mancha en la moqueta, el aire, y la cartulina y la silla recortadas */
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 34 });
    /* la silla, otra vez, por delante del cono de la lámpara (que se pinta encima de todo): negra y entera */
    if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: giroS, dir: 1 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .22 * k); const c = PJ(cx + 6, -30, cz), sc = PS(cz); LGT(c[0], c[1], Math.min(300, 56 * sc), '196,212,255', .22 * Math.min(1, 2.4 / sc)); } } });
  if (t >= tG && t < tG + .3) ono('tac', t, tG, cx - 56, 8, cz - 4, '#aab2c8', .4);
  postFx(t, { tone: [220, 216, 236], vig: .66 }); finCajaSV(); }
function sceneFinalSV(t) { T_TP = t; SOL.on = 0; const S = SVFIN, T = finTiemposSV(), tT1 = S.mira + .4, tT2 = S.pausa + .02;
  if (t >= S.cien2) finCienSV(t, T);
  else if (t >= tT1 && t < S.eslegal - .1) { const u = seg(t, tT1, S.eslegal - .1), X0 = typeof TORRE_MN !== 'undefined' ? TORRE_MN.X : 0; finTorreSV(t, typeof TORRE_MN !== 'undefined' ? TORRE_MN.enc(X0 + 122, lerp(-5840, -5900, sm(u)), lerp(.74, .83, u), 0, 40) : {}, { copia: 1, vig: .5 }); }
  else if (t >= tT2 && t < S.demomento - .14) { const u = seg(t, tT2, S.demomento - .14), X0 = typeof TORRE_MN !== 'undefined' ? TORRE_MN.X : 0; finTorreSV(t, typeof TORRE_MN !== 'undefined' ? TORRE_MN.enc(X0 + 150, -3050, lerp(.122, .13, u), 0, -10) : {}, { vig: .7, k: 1.5 }); }
  else finCalleSV(t, T);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); }

/* =========================== EL CARTEL =========================== */
/* La papeleta: RAMIRO LAGOS VOLVERÁ. ¡PAM!: COPIA COMPULSADA. Y debajo, a boli, deprisa: «(el original)» */
function sceneCartelSV(t) { T_TP = t; SOL.on = 0; const S = SVCAR, a = t - S.A, k = insK(), T = finTiemposSV(), tP = T.carPam, [b0, b1] = T.carBoli; camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#06070f');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createRadialGradient(W * .5, H * .46, 0, W * .5, H * .46, H * .95); g.addColorStop(0, `rgba(34,42,92,${.75 * clamp(a / 1.2)})`); g.addColorStop(1, 'rgba(34,42,92,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  /* la papeleta cae, como en una urna, y se asienta; el sello la sacude */
  const cae = clamp((a - .3) / .7), aT = clamp((a - .3) / .25), golpe = t >= tP ? Math.exp(-(t - tP) * 9) : 0, zm = sm(seg(a, 1.3, 4.7)), cw = lerp(404, 640, zm), py = lerp(.468, .372, zm) - (1 - sm(cae)) * (1 - sm(cae)) * .5 + golpe * .012 * Math.cos((t - tP) * 46), rot = -.035 + (1 - sm(cae)) * .16 + golpe * .012;
  if (typeof papeletaPantSV === 'function') { const R = papeletaPantSV(t, { linea: 'RAMIRO LAGOS VOLVERÁ', a: aT, x: .5, y: py, w: cw, rot, boli: false }), u = R.u ?? 1, P = (lx, ly) => [R.x + lx * u * Math.cos(rot) - ly * u * Math.sin(rot), R.y + lx * u * Math.sin(rot) + ly * u * Math.cos(rot)];
    /* COPIA COMPULSADA: torcido, mordiendo el VOLVERÁ */
    if (t >= tP - .12 && typeof selloPantSV === 'function') { const c = P(8, 122); selloPantSV(t, 'COPIA COMPULSADA', { x: c[0] / W, y: c[1] / H, w: cw * .9, u: clamp((t - tP + .12) / .34), rot: rot - .15 }); }
    /* (el original): a boli, deprisa, en el hueco de abajo */
    if (t >= b0) { const e = seg(t, b0, b1), c = P(4, 322), px = 64 * u; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(c[0], c[1]); ctx.rotate(rot - .05);
      let fin = [0, 0]; if (typeof manoMN === 'function') { const r2 = manoMN(ctx, '(el original)', px, e, typeof TIN_SV !== 'undefined' ? TIN_SV.boli : [30, 44, 140]); fin = [r2[1], 0]; } else { ctx.fillStyle = 'rgb(30,44,140)'; ctx.font = `700 ${px}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('(el original)'.slice(0, Math.round(13 * e)), 0, 0); }
      /* la raya de debajo, de un tirón, al acabar */ { const r = seg(t, b1, b1 + .16); if (r > 0) { ctx.strokeStyle = 'rgba(30,44,140,.9)'; ctx.lineWidth = px * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-px * 2.3, px * .46); ctx.quadraticCurveTo(0, px * .56, lerp(-px * 2.3, px * 2.4, r), px * .42); ctx.stroke(); } }
      if (e > 0 && e < 1 && typeof urBoliSV === 'function') urBoliSV(ctx, fin[0] + px * .05, px * .1 + Math.sin(t * 38) * px * .1, .8, u * 1.15, { L: 900 });
      ctx.restore(); T0(); } }
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = aT; ctx.fillStyle = 'rgb(244,232,200)'; ctx.fillRect(W / 2 - 200 * k, H * py - 400 * k, 400 * k, 800 * k); ctx.fillStyle = 'rgb(62,58,66)'; ctx.font = `${100 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('RAMIRO LAGOS', W / 2, H * .42); ctx.fillText('VOLVERÁ', W / 2, H * .53); ctx.restore(); T0(); }
  if (t >= tP) { onomaGO(t, tP, '¡PAM!', .73, .3, '236,226,255'); if (t < tP + .1) fadeTo('#fff', .16 * (1 - (t - tP) / .1)); }
  /* abajo, pequeño */
  { const u = clamp((a - 2.6) / .8); if (u > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * .9; ctx.fillStyle = 'rgb(150,156,186)'; ctx.font = `${27 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('SOLO PARA TUS VOTOS', W * .845, H * .915); ctx.font = `${19 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(112,118,150)'; ctx.fillText('ALMAGRE STUDIOS', W * .845, H * .948); ctx.restore(); T0(); } }
  fadeTo('#000', 1 - seg(t, S.A + .25, S.A + .6)); }
