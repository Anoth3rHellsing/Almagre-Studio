/* =====================================================================
   DR. NO CONSTA · UNA RECETA y EL CARTEL (agente G)
   sceneEpilogoDN (DNEPI): Ciudad Rejilla, viernes 19, a las seis. La Torre al amanecer gris y, dentro, la planta 100 (cienMT, en gris). La
     Copia otra vez EN SU MESA (de pie sobre el tablero de Dirección), con el vaso del clavel y el agave delante (en color); en la bandeja, a su
     izquierda, la Reserva: una cartulina en blanco, tumbada. Delante de ella, la orden, otra vez sin firmar (la firma era de la Reserva y se ha
     quedado en blanco con ella). Blas, en la moqueta, a la derecha.
     Planos: la Torre · la sala · la mesa (el parte) · LA BANDEJA («Dirección: una.») · Blas («¿Y la orden?») · la Copia: se vence sobre la orden
     con el boli de su esquina · INSERTO (ordenPantDN): la firma en blanco, la tachadura de COPIAR ALMAGRE y, a mano, «COPIAR ALMAGRE:» · Blas y
     la mesa, mientras la megafonía lo lee · INSERTO: «LAS TORRIJAS», a la vez que la megafonía lo dice; la firma «Dirección» y el sello
     COMPULSADA · Blas, de cerca («...¿Eso es una orden?») · la Copia, de cerca, de cara a Blas («Es una receta.»: la barra de brillo le cruza el
     plástico y, en las tres notas, da un saltito: el asomo de satisfacción) · el ventanal con la lluvia y la ciudad gris; fundido.
   sceneCartelDN (DNCAR, 12 s): Almagre, de noche (plazaMQ a las 22): la fachada del Bar Tequila (BAR_MQ.casa) con el neón; TEQUILA se apaga;
     plano del neón: se enciende, letra a letra, RAMIRO LAGOS VOLVERÁ y, debajo, «(con copia)»; la cámara se aleja a la fachada entera; la
     campana; abajo, DR. NO CONSTA · ALMAGRE STUDIOS; en el golpe, el neón parpadea; en el eco, «(con copia)» sale una vez repetida, como una
     fotocopia corrida.
   Todo es función de t. Los instantes son los de SON_DN (65_musica.js, leídos al dibujar) y, si no está, las mismas cuentas desde las marcas.
   Lo de otros módulos (reservaDN, ordenPantDN, ordenMesaDN, copiaMT, blasMT, agaveMQ, cienMT, plazaMQ…) se llama con guarda y tiene aquí una
   reserva sencilla. Las ayudas del epílogo empiezan por «epi»; las del cartel, por «car».
   ===================================================================== */
/* ---------- ayudas ---------- */
/* SON_DN[escena][clave] o el de reserva */
function epiSonDN(esc, k, def) { const Z = typeof SON_DN !== 'undefined' && SON_DN ? SON_DN[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const epiR2DN = v => Math.round(v * 100) / 100;
const epiSegDN = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const epiPulsoDN = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara, con un empuje lento hasta el corte */
function epiCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function epiCamDN(C, P, u) { const c = C[P.n], k = lerp(1, P.k, sm(clamp(u))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* cuándo se dice la letra i de una línea (segundos desde que empieza): revLineaMT o la misma cuenta que dialogos.py */
function epiLetraDN(txt, mood, i) { if (typeof revLineaMT === 'function') { const L = revLineaMT(txt, mood); if (L && L.length) return L[Math.min(i, L.length - 1)]; }
  let tt = 0; for (let j = 0; j < i && j < txt.length; j++) { tt += 1 / 14; if (txt[j] === ',') tt += .14; if ('.!?'.includes(txt[j]) && txt[j + 1] === ' ') tt += .3; } return tt; }

/* =====================================================================
   UNA RECETA · la planta 100, viernes 19, a las seis
   ===================================================================== */
/* Los sitios, en el tablero de la mesa de Dirección (CLB.MESA: (380, 760), radio 110, a 75 cm). TODO LO DEL TABLERO se ordena por debajo de
   650 (la mesa se pinta en M.z − M.r: lo que tenga una z de orden mayor queda debajo del tablero): ZS da esas z de orden, de atrás adelante.
   COPIA: de pie en el tablero, al fondo, mirando a la izquierda (a la orden). ORDEN: delante de ella y a su izquierda (ordenMesaDN, × 1,6).
   BANDEJA: a la izquierda, al fondo: la bandeja de entrada con la Reserva en blanco, tumbada (su canto de delante en z). BLAS: en la moqueta, a
   la derecha, mirando a la mesa. El vaso, donde lo deja cienMT (DNV.CIEN.vaso); el agave, donde lo puso el prólogo. LEAN: lo que se vence la
   Copia sobre su esquina de abajo para escribir. CLAVEL: el de la película, tres días después */
const EPI_DN = { COPIA: [420, 796], ORDEN: [366, 748], BANDEJA: [320, 768], BLAS: [548, 640], AGAVE: [474, 712], LEAN: 1.12,
  ZS: { bandeja: 649.9, reserva: 649.8, labio: 649.6, copia: 649.5, orden: 649.3, agave: 649.0 },
  CLAVEL: { nivel: .78, mustio: .38, lado: 1, petalos: 3, tallo: .8 },
  VENT: [600, 820, 2.2, -100, 70, 420, 200, -60] };
let EPI_T_DN = null;
/* los instantes (SON_DN.DNEPI o las mismas cuentas). «LAS TORRIJAS» se escribe A LA VEZ que la megafonía lo dice (S.torrijas): si la tabla de
   la música lo pone antes (escribe[1]), aquí manda la línea de la megafonía */
function epiTiemposDN() { if (EPI_T_DN) return EPI_T_DN; const S = DNEPI, r2 = epiR2DN, G = (k, d) => epiSonDN('DNEPI', k, d), esc = G('escribe', [r2(S.tacha + 1.6), r2(S.tacha + 2.5)]), escL = Array.isArray(esc) ? esc : [esc];
  const dl = typeof DLG !== 'undefined' ? DLG.find(d => Math.abs(d.t - S.parte) < .005) : null, txt = dl ? dl.txt : 'Parte de incidencias: ninguna. Dirección: una.', i = Math.max(0, txt.indexOf('Dirección'));
  const firma = G('firma', r2(S.firma + .1)), firmaFin = G('firmaFin', r2(S.firma + .7));
  const e1 = escL[1] != null && escL[1] >= S.torrijas - .5 ? escL[1] : r2(S.torrijas + .05);
  return EPI_T_DN = { ding: G('ding', r2(S.parte - 1.42)), boli: G('boli', r2(S.tacha + .3)), tacha: G('tacha', r2(S.tacha + .9)), tachaFin: G('tachaFin', r2(S.tacha + 1.35)), esc0: escL[0], esc1: e1,
    firma, firmaFin, sello: G('sello', r2(S.firma + .82)), boton: G('boton', r2(S.recetaE + .1)), dir: r2(S.parte + epiLetraDN(txt, 'megafonia', i)), cps: 6 }; }
/* Blas (blasMT), con reserva */
function epiBlasDN(put_, t, f, x, z, o = {}) { const dir = o.flip ? 1 : -1, R0 = { x, y: 0, nariz: [x + dir * 20, 30, z], cabeza: [x, 56, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  if (typeof blasNC === 'function') blasNC(put_, t, f || {}, x, z, { flip: o.flip }); return R0; }
/* la Copia (copiaMT); `escribe` (0…1): se vence hacia delante sobre su esquina de abajo, con el boli de su esquina por delante; `garabato`
   (true): mientras escribe, el temblor de la mano (el mismo gesto que la firma de la Reserva) */
function epiCopiaDN(put_, t, x, z, o = {}) { const { escribe, garabato, ...r } = o, dir = (r.flip ?? true) ? -1 : 1, fi = clamp(escribe ?? 0);
  if (fi > 0) { r.rot = (r.rot ?? 0) + dir * (EPI_DN.LEAN * fi + (garabato ? .03 * Math.sin(t * 29) : 0)); if (garabato) r.dx = (r.dx ?? 0) + dir * 1.8 * Math.sin(t * 19); }
  if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, r); return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, r) : null; }
/* la Reserva en blanco, tumbada (reservaDN con blanco: 1 y tumba: 1); de reserva, una cartulina blanca de esquinas redondas */
function epiReservaDN(put_, t, x, y, z, zs) { if (typeof reservaDN === 'function') return reservaDN(put_, t, x, z, { blanco: 1, tumba: 1, y, zs, shadow: false });
  const W_ = typeof PAT_CV !== 'undefined' ? PAT_CV.WC : 54.6, H_ = typeof PAT_CV !== 'undefined' ? PAT_CV.HC : 57.2;
  put_(zs, () => { const P = poly3([[x - W_ / 2, -y, z], [x + W_ / 2, -y, z], [x + W_ / 2, -y, z + H_], [x - W_ / 2, -y, z + H_]]); if (P) { ctx.fillStyle = 'rgb(240,240,236)'; ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, PS(z) * .8); ctx.stroke(P); } }); }
/* LA BANDEJA DE ENTRADA: una bandeja de plástico gris oscuro (64 × 66 cm, 5 de alto) en el tablero; (x, top, z) = el centro de su canto de
   delante. Se pinta en dos veces: el fondo y los laterales (detrás de la cartulina) y el labio de delante (por delante) */
function epiBandejaDN(put_, x, top, z) { const w = 32, d = 66, h = 5, Z = EPI_DN.ZS, gris = [70, 72, 80], cl = [96, 98, 108], os = [44, 46, 52];
  put_(Z.bandeja, () => { if (z - CAM.z < 30) return; if (typeof sombraContacto === 'function') sombraContacto(x - w - 2, x + w + 2, z - 2, z + d + 2, { r: 6, a: .35, y: -top });
    box3({ x0: x - w, x1: x + w, y0: -(top + 1.2), y1: -top, z0: z, z1: z + d }, { front: os, top: gris, left: os, right: os });
    box3({ x0: x - w, x1: x + w, y0: -(top + h), y1: -(top + 1.2), z0: z + d - 1.6, z1: z + d }, { front: cl, top: cl, left: os, right: os });
    for (const s of [-1, 1]) box3({ x0: s < 0 ? x - w : x + w - 1.6, x1: s < 0 ? x - w + 1.6 : x + w, y0: -(top + h), y1: -(top + 1.2), z0: z, z1: z + d }, { front: cl, top: cl, left: os, right: os }); });
  put_(Z.labio, () => { if (z - CAM.z < 30) return; box3({ x0: x - w, x1: x + w, y0: -(top + h), y1: -(top + 1.2), z0: z, z1: z + 1.6 }, { front: gris, top: cl, left: os, right: os });
    /* la etiqueta del labio: ENTRADA */ const p = PJ(x, -(top + 3.1), z - .1), s = PS(z); if (s * 3.2 < 3) return; ctx.save(); ctx.fillStyle = 'rgba(214,214,206,.9)'; ctx.fillRect(p[0] - 9 * s, p[1] - 1.5 * s, 18 * s, 3 * s);
    ctx.fillStyle = 'rgb(40,40,46)'; ctx.font = `700 ${2.3 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ENTRADA', p[0], p[1] + .1 * s); ctx.restore(); }); }
/* la orden en pantalla (ordenPantDN) o una de reserva: el papel, COPIAR ALMAGRE tachado y lo escrito */
function epiOrdenPantDN(t, o) { if (typeof ordenPantDN === 'function') return ordenPantDN(t, o); const a = clamp(o.a ?? 1); if (a <= .01) return null; const k = H / 1000, w = 1000 * k, h = 700 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,10,16,${.5 * a})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a; ctx.translate(W / 2, H * .6); ctx.fillStyle = 'rgb(232,233,230)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(48,50,62)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${46 * k}px "Space Mono", monospace`; ctx.fillText('OPERACIÓN TÓNER', 0, -h * .3); ctx.font = `700 ${40 * k}px "Space Mono", monospace`; ctx.fillText('COPIAR ALMAGRE', 0, -h * .1);
  if (o.tacha && t >= o.tacha.t0) { ctx.fillStyle = 'rgb(26,44,150)'; ctx.fillRect(-w * .3, -h * .1 - 3 * k, w * .6 * clamp((t - o.tacha.t0) / o.tacha.dur), 6 * k); }
  ctx.fillStyle = 'rgb(26,44,150)'; ctx.font = `700 ${48 * k}px "Caveat", cursive`; if (t >= o.escribe[0]) ctx.fillText('COPIAR ALMAGRE:', -w * .16, h * .1); if (t >= o.escribe[1]) ctx.fillText('LAS TORRIJAS', w * .2, h * .1);
  if (o.firma2 && t >= o.firma2.t0) ctx.fillText('Dirección', w * .2, h * .36); ctx.restore(); T0(); return null; }

function epiCienDN(t, S, T) { const Q = EPI_DN, M = CLB.MESA, top = -M.top, Z = Q.ZS, [cx, cz] = Q.COPIA, [ox, oz] = Q.ORDEN, [bx, bz] = Q.BANDEJA, [lx, lz] = Q.BLAS, [ax, az] = Q.AGAVE, vS = DNV.CIEN.vaso || [442, 708];
  /* ----- los tramos de la orden en pantalla y lo que hace la Copia ----- */
  const tIn1 = T.tacha - .3, tOut1 = Math.min(S.orden + 1.35, T.esc0 + 2.6), tIn2 = S.torrijas - .3, tOut2 = S.firmadoE + .15;
  const tLean = T.boli + .12, tAlza = T.sello + .2;
  const lean = t < tLean ? 0 : t < tAlza ? sm(epiSegDN(t, tLean, tLean + .45)) : 1 - sm(epiSegDN(t, tAlza, tAlza + .55));
  const fin1 = T.esc0 + ('COPIAR ALMAGRE:'.length - 1) / T.cps + .2, fin2 = T.esc1 + ('LAS TORRIJAS'.length - 1) / T.cps + .2;
  const gar = (t >= T.tacha && t < T.tachaFin) || (t >= T.esc0 && t < fin1) || (t >= T.esc1 && t < fin2) || (t >= T.firma && t < T.firmaFin);
  const vibra = t >= T.boli && t < T.boli + .3 ? .7 * (1 - (t - T.boli) / .3) : 0;
  /* ----- las cámaras ----- */
  const C = { sala: cEncXCB(330, 740, 1.5, -80, 60, 250, -140, -150), mesa: cEncXCB(386, 770, 4.3, -96, 110, 386, 330, -190),
    bandeja: cEncXCB(bx - 12, bz + 24, 11, -78, 40, bx - 10, 560, -200), blas: cEncXCB(lx - 40, lz, 4.6, -40, 210, lx - 70, 260, -134),
    copia: cEncXCB(cx - 34, cz, 5.9, -96, 110, cx - 44, 470, -150), dos: cEncXCB(470, 740, 3.4, -74, 120, 450, 260, -128),
    blasC: cEncXCB(lx + 45, lz, 6.8, -50, 140, lx + 110, 330, -70), copC: cEncXCB(cx + 10, cz, 7.2, -96, 100, cx - 10, 540, -125), ventanal: cEncXCB(...Q.VENT) };
  const tInt = S.cien + 1.6;
  const P = epiCorteDN(t, [[tInt, 'sala', 1.04], [S.parte - .1, 'mesa', 1.03], [T.dir - .1, 'bandeja', 1.04], [S.p448 - .14, 'blas', 1.03], [S.p448E - .3, 'copia', 1.04],
    [tOut1, 'dos', 1.03], [tIn2, 'mesa', 1.02], [tOut2 - .05, 'blasC', 1.03], [S.receta - .14, 'copC', 1.04], [S.ventanal, 'ventanal', 1.06]]);
  camSet(epiCamDN(C, P, epiSegDN(t, P.a, P.b))); fill('#000');
  /* la orden, como va (en la mesa y en pantalla): la firma en blanco, la tachadura, lo escrito, la firma nueva y el sello */
  const oOrden = { firmada: 1, blanca: 1, tacha: { t0: T.tacha, dur: Math.max(.3, T.tachaFin - T.tacha) }, escribe: [T.esc0, T.esc1], cps: T.cps,
    firma2: { t0: T.firma, dur: Math.max(.3, T.firmaFin - T.firma), sello: Math.max(.02, T.sello - T.firmaFin) } };
  /* la Copia: de cara a la orden mientras escribe; en «Es una receta.», de cara a Blas (y una pizca de sonrisa al acabar la frase) */
  const deCara = P.n === 'copC' || P.n === 'ventanal', uHop = deCara ? epiSegDN(t, T.boton, T.boton + .34) : 0, hop = uHop > 0 && uHop < 1 ? 3.2 * Math.sin(PI * uHop) : 0;
  const brillo = deCara && t >= T.boton - .6 ? epiSegDN(t, T.boton - .6, T.boton + .9) : undefined;
  const fB = { wide: (t >= S.esorden - .2 && t < S.receta + .3) || (t >= S.p448E && t < S.p448E + .4), happy: t >= S.recetaE - .4 && t < S.ventanal };
  const items = put_ => {
    epiBandejaDN(put_, bx, top, bz);
    epiReservaDN(put_, t, bx, top + 1.3, bz + 3, Z.reserva);
    epiCopiaDN(put_, t, cx, cz, { flip: !deCara, y: top + hop, zs: Z.copia, escribe: deCara ? 0 : lean, garabato: gar, vibra: vibra || undefined, ...(hop > 0 ? { rot: -.05 * Math.sin(PI * uHop) } : {}), ...(brillo != null ? { brillo } : {}) });
    put_(Z.orden, () => { if (typeof ordenMesaDN === 'function') ordenMesaDN(ox, top, oz, { k: 1.6, t, rot: .06, ...oOrden });
      else if (typeof ordenTonerTN === 'function') ordenTonerTN(ox, top, oz, 1.6, { rot: .06, brillo: false }); });
    /* el agave (en gris aquí, por si algo pasa delante; en color en `color`) */
    put_(Z.agave, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, top, az, { t }); });
    epiBlasDN(put_, t, fB, lx, lz, { flip: false });
    /* el ascensor del prólogo, al fondo a la izquierda (lo pinta D: si no está, no se pinta) */
    if (typeof proAscensorDN === 'function' && (P.n === 'sala')) proAscensorDN(put_, t, 0);
  };
  const fino = P.n === 'copC' || P.n === 'bandeja' ? true : undefined;
  const color = put_ => { put_(0, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, top, az, { t, fino }); }); };
  if (typeof cienMT === 'function') cienMT(t, { vaso: [vS[0], top, vS[1]], clavel: { ...Q.CLAVEL, t, fino }, caja: false, orden: false, lluvia: P.n === 'ventanal' ? 1 : .8, items, color });
  else { fill('#3a3c44'); if (typeof grisMT === 'function') grisMT(.9); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  /* ----- en pantalla: la orden, dos veces (la tachadura y lo primero; LAS TORRIJAS, la firma y el sello) ----- */
  { const a1 = epiPulsoDN(t, tIn1, tOut1, .3, .25), a2 = epiPulsoDN(t, tIn2, tOut2, .3, .3), a = Math.max(a1, a2);
    if (a > 0) epiOrdenPantDN(t, { ...oOrden, a, t0: a1 >= a2 ? tIn1 : tIn2, velo: .5, k: .76, y: .57 }); }
  /* la megafonía no tiene cara: arriba; los demás, también arriba (sus planos les dejan la cabeza por debajo de la caja) */
  POS.megafonia = H; POS.blas = H; POS.copia = H; POS.reserva = H; }
function sceneEpilogoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNEPI, T = epiTiemposDN(), tInt = S.cien + 1.6;
  if (t < tInt && typeof epiTorreMT === 'function') { epiTorreMT(t, S.A, tInt); POS.megafonia = H; fadeTo('#000', 1 - epiSegDN(t, S.A + .05, S.A + .9)); fadeTo('#000', epiSegDN(t, tInt - .22, tInt - .02)); return; }
  epiCienDN(t, S, T);
  fadeTo('#000', 1 - epiSegDN(t, tInt, tInt + .5)); fadeTo('#000', epiSegDN(t, S.END - 1.8, S.END - .05)); }

/* =====================================================================
   EL CARTEL · RAMIRO LAGOS VOLVERÁ (con copia)
   La plaza de noche: el Bar Tequila con su neón. TEQUILA se apaga; plano del neón: RAMIRO LAGOS VOLVERÁ, letra a letra, y «(con copia)»; la
   cámara se aleja hasta la fachada; la campana; abajo, el título y el estudio; en el golpe, el neón parpadea; en el eco, «(con copia)» sale
   corrida una vez, como una fotocopia mala. Las cámaras, las del cartel de «Panorama», contadas desde la casa del bar (BAR_MQ.casa).
   ===================================================================== */
const CAR_DN = { TIT: 'RAMIRO LAGOS VOLVERÁ', SUB: '(con copia)', PIE: 'DR. NO CONSTA', ESTUDIO: 'ALMAGRE STUDIOS', HORA: 22,
  /* (cEnc, respecto a la casa: dx, dz, escala, altura, desplazamiento, z de la cámara respecto a la fachada, altura de la cámara) */
  FACHADA: [0, 0, 2.2, -190, 0, -540, -150], NEON: [-6, 0, 4.9, -318, 0, -460, -200], FIN: [0, 0, 2.45, -236, -40, -540, -170] };
function carCamDN(c) { const C = typeof BAR_MQ !== 'undefined' ? BAR_MQ.casa : { x: 2360, z: 2254 }; return [C.x + c[0], C.z + c[1], c[2], c[3], c[4], C.z + c[5], c[6]]; }
let CAR_T_DN = null;
function carTiemposDN() { if (CAR_T_DN) return CAR_T_DN; const S = DNCAR, r2 = epiR2DN, G = (k, d) => epiSonDN('DNCAR', k, d), n = CAR_DN.TIT.replace(/ /g, '').length, m = CAR_DN.SUB.replace(/ /g, '').length;
  const neon = G('neon', Array.from({ length: n }, (_, i) => r2(S.A + 1.1 + i * .22))), sub = G('sub', Array.from({ length: m }, (_, i) => r2(neon[neon.length - 1] + .8 + i * .1))), golpe = G('golpe', r2(S.A + 9.0));
  return CAR_T_DN = { apaga: G('apaga', r2(S.A + .5)), zumbido: G('zumbido', r2(S.A + 1.0)), neon, sub, campana: G('campana', r2(sub[sub.length - 1] + .3)), golpe, eco: G('eco', r2(golpe + .45)) }; }
/* TEQUILA, apagándose: un parpadeo corto y fuera */
function carApagaDN(t, ta) { if (t < ta) return 1; const e = t - ta; if (e > .36) return 0; return [0, 1, 0, 0, .6, 0, 1, 0, 0][Math.min(8, Math.floor(e / .04))]; }
/* «(con copia)» encendido encima del velo de la noche (localMQ lo pinta debajo; barEmiteMQ solo repinta la línea grande); en el eco, una
   segunda vez corrida un poco a la derecha y abajo, que se apaga en medio segundo (la copia) */
function carSubBrillaDN(t, lo, T) { if (typeof barNeonMQ !== 'function' || typeof barNeonLetrasMQ !== 'function' || typeof BAR_MQ === 'undefined') return;
  const C = BAR_MQ.casa, nh = BAR_MQ.neonH, lx = (BAR_MQ.neonLx[0] + BAR_MQ.neonLx[1]) / 2, ch = (nh[0] + nh[1]) / 2, N = barNeonLetrasMQ(lo.texto), aw = BAR_MQ.neonLx[1] - BAR_MQ.neonLx[0], ah = (nh[1] - nh[0]) * .66, sc = Math.min(aw / N.w, ah / (N.px * .95)), h0 = ch - N.px * .5 * sc;
  const pinta = (dx, dh, al) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = al; barNeonMQ(t, C.x + lx + dx, h0 - 12 + dh, C.z - 3, { texto: lo.sub, neon: lo.subNeon, parpadeo: lo.parpadeo, zumba: lo.zumba, ancho: 140, alto: 22, marco: false }); ctx.restore(); T0(); };
  pinta(0, 0, .55);
  const e = t - T.eco; if (e >= 0 && e < .55) pinta(5, -4, .5 * (1 - e / .55) * (Math.floor(e / .05) % 3 === 1 ? .3 : 1)); }
/* abajo, pequeño: el título y el estudio, sobre una banda oscura */
function carRotuloDN(t, t0) { const u = clamp((t - t0) / .8); if (u <= 0) return; const k = H / 1000;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * .96; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(6,4,10,.66)'; ctx.fillRect(W * .5 - 380 * k, H * .885, 760 * k, 104 * k);
  ctx.fillStyle = 'rgb(255,214,206)'; ctx.font = `${52 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_DN.PIE, W * .5, H * .94);
  ctx.fillStyle = 'rgb(214,150,150)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_DN.ESTUDIO, W * .5, H * .975); ctx.restore(); T0(); }
function sceneCartelDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNCAR, Q = CAR_DN, T = carTiemposDN();
  /* los planos: la fachada (TEQUILA se apaga) · EL NEÓN, de cerca (corte en el clac del transformador) · se aleja hasta la fachada entera */
  const tCorte = T.zumbido - .02, tVa = T.sub[0] + .2, tLlega = Math.min(S.END - 2.5, T.golpe + .3), F = carCamDN(Q.FACHADA), Nn = carCamDN(Q.NEON), Fi = carCamDN(Q.FIN);
  let c; if (t < tCorte) { const u = sm(epiSegDN(t, S.A, tCorte)); c = F.map((v, i) => i === 2 ? v * lerp(1, 1.03, u) : v); }
  else { const u = sm(epiSegDN(t, tVa, tLlega)), e = epiSegDN(t, tCorte, tVa); c = Nn.map((v, i) => lerp(i === 2 ? v * lerp(1, 1.04, e) : v, Fi[i], u)); }
  camSet(cEnc(...c)); fill('#000');
  /* el letrero: TEQUILA hasta el corte (encendido y, en `apaga`, fuera); luego RAMIRO LAGOS VOLVERÁ con sus instantes, y «(con copia)» */
  const lo = t < tCorte ? { estado: 'neon', texto: 'TEQUILA', neon: carApagaDN(t, T.apaga), zumba: 1 }
    : { estado: 'neon', texto: Q.TIT, neon: T.neon, sub: Q.SUB, subNeon: T.sub, zumba: 1, parpadeo: T.golpe };
  if (typeof plazaMQ === 'function') { plazaMQ(t, { hora: Q.HORA, local: lo }); if (lo.sub) carSubBrillaDN(t, lo, T); }
  else if (typeof barNeonMQ === 'function') barNeonMQ(t, 2354, 329, 2251, { texto: lo.texto, neon: lo.neon, zumba: 1 });
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [236, 234, 255], vig: .54 });
  carRotuloDN(t, T.campana - .2);
  POS.megafonia = H; fadeTo('#000', 1 - epiSegDN(t, S.A, S.A + .4)); }
