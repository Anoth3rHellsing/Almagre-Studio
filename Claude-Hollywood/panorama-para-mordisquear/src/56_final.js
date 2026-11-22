/* =====================================================================
   PANORAMA PARA MORDISQUEAR · PINCHA y EL CARTEL (agente G)
   sceneEpilogoMQ (MQEPI): Ciudad Rejilla, miércoles, a las seis. La Torre al amanecer gris y, dentro, la planta 100 (cienMT, en gris): en la
     moqueta, el vaso con el clavel de la película anterior (un poco más mustio) y, a su lado, LA MACETA DEL AGAVE (en color: lo único vivo
     junto al clavel), con su etiqueta clavada. La Copia, de pie a la izquierda; Blas, a la derecha, mirándolas.
     Planos: la Torre · los tres y las dos plantas (el parte) · las dos plantas, de cerca («Una planta») · el agave y su etiqueta en pantalla
     (letreroAgaveMQ: «Se riega cuando llueve. —Tequila») · Blas («Tequila: no consta.») · Blas se acerca a oler el agave, como olió el
     clavel: snif… ¡PINCHA! (agaveMQ toca; un respingo) · Blas («...Pincha.») · la Copia: pasa la barra (scan) y su letrero, línea a línea:
     PLANTA: DE VERDAD · PINCHA: CONSTA · RIEGO: CUANDO LLUEVA · los tres («En Rejilla llueve siempre.») · Blas («Pues se riega siempre.») ·
     el ventanal con la lluvia y, abajo, las dos plantas. Fundido.
   sceneCartelMQ (MQCAR): Almagre, de noche (plazaMQ a las 22): la fachada del Bar Tequila con el neón encendido; TEQUILA se apaga (`apaga`);
     plano del neón: se enciende, letra a letra, RAMIRO LAGOS VOLVERÁ y, debajo, «(a las diez)»; la cámara se aleja hasta la fachada entera;
     la campana; abajo, PANORAMA PARA MORDISQUEAR · ALMAGRE STUDIOS; en el golpe de la banda, el neón parpadea una vez.
   Todo es función de t. Los instantes de lo que suena son los de SON_MQ (65_musica.js), con las mismas cuentas de reserva desde las marcas.
   Lo de otros módulos se llama con guarda y tiene aquí una reserva sencilla. Las ayudas del epílogo empiezan por «epi», las del cartel por «car».
   ===================================================================== */
/* ---------- ayudas ---------- */
/* SON_MQ[escena][clave] o el de reserva */
function epiSonMQ(esc, k, def) { const Z = typeof SON_MQ !== 'undefined' && SON_MQ ? SON_MQ[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const epiR2MQ = v => Math.round(v * 100) / 100;
const epiSegMQ = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const epiPulsoMQ = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k } */
function epiCorteMQ(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
/* la cámara de ese plano con un empuje lento hasta el corte */
function epiCamMQ(C, P, u) { const c = C[P.n], k = lerp(1, P.k, sm(clamp(u))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* cuándo se dice la letra i de una línea (segundos desde que empieza): revLineaMT (de la película anterior) o la misma cuenta */
function epiLetraMQ(txt, mood, i) { if (typeof revLineaMT === 'function') { const L = revLineaMT(txt, mood); if (L && L.length) return L[Math.min(i, L.length - 1)]; }
  let tt = 0; for (let j = 0; j < i && j < txt.length; j++) { tt += 1 / 14; if (txt[j] === ',') tt += .14; if ('.!?'.includes(txt[j]) && txt[j + 1] === ' ') tt += .3; } return tt; }
/* Blas (blasMT) y la Copia (copiaMT), con reserva */
function epiBlasMQ(put_, t, f, x, z, o = {}) { const dir = o.flip ? 1 : -1, R0 = { x, y: 0, nariz: [x + dir * 20, 30, z], cabeza: [x, 56, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  if (typeof blasNC === 'function') blasNC(put_, t, f || {}, x, z, { flip: o.flip }); return R0; }
function epiCopiaMQ(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o); return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, o) : null; }

/* =====================================================================
   PINCHA · la planta 100, miércoles, a las seis
   ===================================================================== */
/* Los sitios, en la moqueta delante de la mesa (MTV.CIEN.suelo.vaso es (410, 560)): VASO, el clavel; AGAVE, su maceta, a su derecha; COPIA,
   de pie a la izquierda, mirando a las plantas; BLAS, a la derecha, mirando a la izquierda: está en BLAS0 y en `toca` da un paso hasta BLAS:
   inclinado (huele) y con la mano delante (el brazo de `lleva`, sin nada en la mano), su mano llega al pincho del agave. CLAVEL: el de la película anterior un día después (tres pétalos menos, un dedo de tallo menos, algo vencido).
   LETRERO: lo que escribe la Copia (dialogos.py, MQEPI) */
const EPI_MQ = { VASO: [398, 560], AGAVE: [428, 556], COPIA: [320, 584], BLAS: [473, 566], BLAS0: 500, CLAVEL: { nivel: .82, mustio: .34, lado: 1, petalos: 3, tallo: .8 },
  VENT: [600, 820, 2.2, -100, 70, 420, 200, -60],   /* el ventanal, la lluvia y las dos plantas abajo */
  LETRERO: ['PLANTA: DE VERDAD', 'PINCHA: CONSTA', 'RIEGO: CUANDO LLUEVA'], PARTE: 'Una planta' };
let EPI_T_MQ = null;
function epiTiemposMQ() { if (EPI_T_MQ) return EPI_T_MQ; const S = MQEPI, r2 = epiR2MQ, G = (k, d) => epiSonMQ('MQEPI', k, d), scan = G('scan', r2(S.letrero + .3)), let0 = G('letrero', [1.0, 1.7, 2.4].map(d => r2(scan + d)));
  const dl = typeof DLG !== 'undefined' ? DLG.find(d => Math.abs(d.t - S.parte) < .005) : null, txt = dl ? dl.txt : 'Parte de incidencias: una. Una planta. Viene con nota.', i = Math.max(0, txt.indexOf(EPI_MQ.PARTE));
  return EPI_T_MQ = { ding: G('ding', r2(S.parte - 1.42)), pincha: G('pincha', r2(S.toca + 1.0)), scan, letrero: Array.isArray(let0) ? let0 : [let0], lluvia: G('lluvia', S.lluvia), planta: r2(S.parte + epiLetraMQ(txt, 'megafonia', i)) }; }
function epiCienMQ(t, S, T) { const Q = EPI_MQ, [vx, vz] = Q.VASO, [ax, az] = Q.AGAVE, [cx, cz] = Q.COPIA, [bx, bz] = Q.BLAS;
  /* ----- las cámaras ----- */
  const C = { tres: cEncXCB(406, 574, 5.8, -28, 70, 406, 200, -58), plantas: cEncXCB(410, 558, 16, -15, 40, 410, 330, -30), agave: cEncXCB(425, 556, 19, -15, 120, 425, 330, -30),
    blasM: cEncXCB(468, 566, 9, -30, 105, 468, 250, -46), toca: cEncXCB(450, 562, 11, -26, 85, 450, 300, -40), blasC: cEncXCB(466, 566, 10.5, -36, 60, 466, 290, -48),
    copM: cEncXCB(366, 580, 10.6, -30, 100, 366, 270, -46), ventanal: cEncXCB(...Q.VENT) };
  const tInt = S.cien + 1.4;
  const P = epiCorteMQ(t, [[tInt, 'tres', 1.04], [T.planta - .1, 'plantas', 1.04], [S.nota - .15, 'agave', 1.03], [S.noconsta - .12, 'blasM', 1.03], [S.toca - .1, 'toca', 1.05], [S.pincha - .12, 'blasC', 1.03],
    [S.letrero - .1, 'copM', 1.03], [S.siempre + 1.0, 'tres', 1.02], [S.seriega - .12, 'blasM', 1.03], [S.lluvia - .1, 'ventanal', 1.06]]);
  camSet(epiCamMQ(C, P, epiSegMQ(t, P.a, P.b))); fill('#000');
  /* ----- Blas: mira las plantas; en `toca` se acerca a oler el agave (como olió el clavel): la nariz llega en el pincho, y da un respingo ----- */
  const tP = T.pincha, huele = t < tP ? .95 * sm(epiSegMQ(t, S.toca + .25, tP - .05)) : 1 - sm(epiSegMQ(t, tP, tP + .14)), salta = t >= tP && t < tP + .5 ? epiSegMQ(t, tP, tP + .5) : 0;
  const tPaso = S.toca - .05, bxx = lerp(Q.BLAS0, bx, sm(epiSegMQ(t, tPaso, tPaso + .55))), anda = t >= tPaso && t < tPaso + .55 ? 1 : 0, mano = t >= tPaso + .3 && t < tP + .12;
  const fB = { wide: t >= tP && t < S.pinchaE + .4, happy: t >= S.seriega - .2 && t < S.lluvia, blink: t >= S.toca + .9 && t < tP };
  /* ----- la Copia: pasa la barra (la misma postura antes y después: la barra pasa y no cambia nada) ----- */
  const oC = t >= T.scan && t < T.scan + .9 ? { scan: epiSegMQ(t, T.scan, T.scan + .9) } : {};
  const items = put_ => {
    epiCopiaMQ(put_, t, cx, cz, { flip: false, ...oC });
    epiBlasMQ(put_, t, fB, bxx, bz, { huele, anda, salta: salta > 0 ? salta : undefined, ...(mano ? { lleva: 'torrija', llevaO: { a: 0 } } : {}) });
    /* el agave también en gris (por si algo pasa delante); se repinta en color en `color` */
    put_(az, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, 0, az, { letrero: true, toca: tP, t }); });
  };
  const color = put_ => { put_(0, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, 0, az, { letrero: true, toca: tP, t, fino: P.n === 'plantas' || P.n === 'agave' || P.n === 'toca' ? true : undefined }); }); };
  const cl = { ...Q.CLAVEL, t, fino: P.n === 'plantas' || P.n === 'agave' ? true : undefined };
  if (typeof cienMT === 'function') cienMT(t, { vaso: [vx, 0, vz], clavel: cl, caja: false, lluvia: P.n === 'ventanal' ? 1 : .7, luzSuelo: .75, items, color });
  else { fill('#3a3c44'); if (typeof grisMT === 'function') grisMT(.9); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  /* ----- en pantalla ----- */
  /* la etiqueta del agave, mientras la megafonía la lee */
  { const a = epiPulsoMQ(t, S.nota + .05, S.notaE + .25, .3, .3); if (a > 0 && typeof letreroAgaveMQ === 'function') letreroAgaveMQ(t, { t0: S.nota + .05, a, x: .8, y: .44, k: .56, velo: .2 }); }
  /* el letrero de la Copia, línea a línea; se queda hasta el corte */
  { const L = T.letrero, a = t >= L[0] - .05 && t < S.siempre + 1.0 ? 1 - sm(epiSegMQ(t, S.siempre + .7, S.siempre + 1.0)) : 0;
    if (a > 0 && typeof letreroNC === 'function') letreroNC(t, { lineas: Q.LETRERO.map((s, i) => [L[Math.min(i, L.length - 1)], s]), x: .52, y: .34, a, cursor: true, px: 34 }); }
  /* la megafonía no tiene cara: arriba. Blas, también arriba (sus planos le dejan la cabeza por debajo de la caja) */
  POS.megafonia = H; POS.blas = H; POS.copia = H; }
function sceneEpilogoMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQEPI, T = epiTiemposMQ(), tInt = S.cien + 1.4;
  if (t < tInt && typeof epiTorreMT === 'function') { epiTorreMT(t, S.A, tInt); POS.megafonia = H; fadeTo('#000', 1 - epiSegMQ(t, S.A + .1, S.A + 1.0)); fadeTo('#000', epiSegMQ(t, tInt - .22, tInt - .02)); return; }
  epiCienMQ(t, S, T);
  fadeTo('#000', 1 - epiSegMQ(t, tInt, tInt + .5)); fadeTo('#000', epiSegMQ(t, S.END - 1.8, S.END - .1)); }

/* =====================================================================
   EL CARTEL · RAMIRO LAGOS VOLVERÁ
   La plaza de noche: el Bar Tequila con su neón. TEQUILA se apaga; plano del neón: RAMIRO LAGOS VOLVERÁ, letra a letra, y «(a las diez)»;
   la cámara se aleja hasta la fachada; la campana; abajo, el título y el estudio; en el golpe, el neón parpadea una vez.
   ===================================================================== */
const CAR_MQ = { TIT: 'RAMIRO LAGOS VOLVERÁ', SUB: '(a las diez)', PIE: 'PANORAMA PARA MORDISQUEAR', ESTUDIO: 'ALMAGRE STUDIOS', HORA: 22,
  /* las cámaras (cEnc): la fachada; el neón, de cerca; la fachada entera, para acabar */
  FACHADA: [2360, 2254, 2.2, -190, 0, 1714, -150], NEON: [2354, 2254, 4.9, -318, 0, 1794, -200], FIN: [2360, 2254, 2.45, -236, -40, 1714, -170] };
let CAR_T_MQ = null;
function carTiemposMQ() { if (CAR_T_MQ) return CAR_T_MQ; const S = MQCAR, r2 = epiR2MQ, G = (k, d) => epiSonMQ('MQCAR', k, d), n = CAR_MQ.TIT.replace(/ /g, '').length, m = CAR_MQ.SUB.replace(/ /g, '').length;
  const neon = G('neon', Array.from({ length: n }, (_, i) => r2(S.A + 1.1 + i * .22))), sub = G('sub', Array.from({ length: m }, (_, i) => r2(neon[neon.length - 1] + .8 + i * .1)));
  return CAR_T_MQ = { apaga: G('apaga', r2(S.A + .5)), zumbido: G('zumbido', r2(S.A + 1.0)), neon, sub, campana: G('campana', r2(sub[sub.length - 1] + .3)), golpe: G('golpe', r2(S.A + 9.0)) }; }
/* TEQUILA, apagándose: un parpadeo corto y fuera */
function carApagaMQ(t, ta) { if (t < ta) return 1; const e = t - ta; if (e > .36) return 0; return [0, 1, 0, 0, .6, 0, 1, 0, 0][Math.min(8, Math.floor(e / .04))]; }
/* «(a las diez)» encendido encima del velo de la noche (localMQ lo pinta debajo; barEmiteMQ solo repinta la línea grande) */
function carSubBrillaMQ(t, lo) { if (typeof barNeonMQ !== 'function' || typeof barNeonLetrasMQ !== 'function' || typeof BAR_MQ === 'undefined') return;
  const C = BAR_MQ.casa, nh = BAR_MQ.neonH, lx = (BAR_MQ.neonLx[0] + BAR_MQ.neonLx[1]) / 2, ch = (nh[0] + nh[1]) / 2, N = barNeonLetrasMQ(lo.texto), aw = BAR_MQ.neonLx[1] - BAR_MQ.neonLx[0], ah = (nh[1] - nh[0]) * .66, sc = Math.min(aw / N.w, ah / (N.px * .95)), h0 = ch - N.px * .5 * sc;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .55; barNeonMQ(t, C.x + lx, h0 - 12, C.z - 3, { texto: lo.sub, neon: lo.subNeon, parpadeo: lo.parpadeo, zumba: lo.zumba, ancho: 140, alto: 22, marco: false }); ctx.restore(); T0(); }
/* abajo, pequeño: el título y el estudio, sobre una banda oscura */
function carRotuloMQ(t, t0) { const u = clamp((t - t0) / .8); if (u <= 0) return; const k = H / 1000;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * .96; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(6,4,10,.66)'; ctx.fillRect(W * .5 - 380 * k, H * .885, 760 * k, 104 * k);
  ctx.fillStyle = 'rgb(255,214,206)'; ctx.font = `${52 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_MQ.PIE, W * .5, H * .94);
  ctx.fillStyle = 'rgb(214,150,150)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_MQ.ESTUDIO, W * .5, H * .975); ctx.restore(); T0(); }
function sceneCartelMQ(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MQCAR, Q = CAR_MQ, T = carTiemposMQ();
  /* los planos: la fachada (TEQUILA se apaga) · EL NEÓN, de cerca (corte en el clac del transformador) · se aleja hasta la fachada entera */
  const tCorte = T.zumbido - .02, tVa = T.sub[0] + .2, tLlega = Math.min(S.END - 2.5, T.golpe + .3);
  let c; if (t < tCorte) { const u = sm(epiSegMQ(t, S.A, tCorte)); c = Q.FACHADA.map((v, i) => i === 2 ? v * lerp(1, 1.03, u) : v); }
  else { const u = sm(epiSegMQ(t, tVa, tLlega)), e = epiSegMQ(t, tCorte, tVa); c = Q.NEON.map((v, i) => lerp(i === 2 ? v * lerp(1, 1.04, e) : v, Q.FIN[i], u)); }
  camSet(cEnc(...c)); fill('#000');
  /* el letrero: TEQUILA hasta el corte (encendido y, en `apaga`, fuera); luego RAMIRO LAGOS VOLVERÁ con sus instantes, y «(a las diez)» */
  const lo = t < tCorte ? { estado: 'neon', texto: 'TEQUILA', neon: carApagaMQ(t, T.apaga), zumba: 1 }
    : { estado: 'neon', texto: Q.TIT, neon: T.neon, sub: Q.SUB, subNeon: T.sub, zumba: 1, parpadeo: T.golpe };
  if (typeof plazaMQ === 'function') { plazaMQ(t, { hora: Q.HORA, local: lo }); if (lo.sub) carSubBrillaMQ(t, lo); }
  else if (typeof barNeonMQ === 'function') barNeonMQ(t, 1584, 329, 837, { texto: lo.texto, neon: lo.neon, zumba: 1 });
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [236, 234, 255], vig: .54 });
  carRotuloMQ(t, T.campana - .2);
  POS.megafonia = H; fadeTo('#000', 1 - epiSegMQ(t, S.A, S.A + .4)); }
