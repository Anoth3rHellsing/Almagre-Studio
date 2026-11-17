/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · HUELE, SE DICE GRACIAS y EL CARTEL (agente G)
   sceneEpilogoMT (MTEPI): Ciudad Rejilla, martes 16 de febrero, a las seis. La Torre, al amanecer gris; dentro, la planta 100 (el espejo del
     prólogo, un día después): en la moqueta, el vaso LLENO con el clavel DE PIE (en color); la fuente con UNA torrija y el paño doblado; Blas,
     dormido, sentado contra la mesa; la Copia, de pie, mojada, INCLINADA SOBRE EL VASO (como anoche bajo el chorro): le gotea dentro.
     El parte se corta en «idén...» y cuenta cinco: torrijas (la fuente), un dedo de tallo (el corte en bies), una afirmación (Blas, dormido),
     una ventana (la Copia, mojada). Cae otro pétalo: Blas se despierta. «¿No ha servido?» «Todos los días.» Blas huele el clavel: snif.
     «...Huele.» LA COPIA: OLOR: NO CONSTA y un cursor que espera, SIN QUE SE MUEVA NADA salvo el cursor y una gota en el vaso.
     «...¿A qué?» (plano corto, quieta). «No lo sé. ...A lunes.» (se toca su flor). La circular n.º 4, casi a pantalla completa: tacha
     CONSERVACIÓN, RIEGO encima, TODOS LOS DÍAS. A LAS SEIS., la firma, el sello. QUERER: ¿CONSERVAR? tachado, REGAR sin interrogación.
     «¿Y luego?» «Hacemos torrijas.» Los tres pétalos, a una funda. La última torrija. Los tres, quietos. Negro.
   sceneGraciasMT (MTFIN): Almagre, martes a las diez: sol (el espejo de «Pan de ayer»). El siete; Alba baja con la fuente vacía; el avión por
     la cara de las gracias; la fuente, en el puesto, con la funda de los pétalos dentro; la maceta; «Yo la llevo.»; Ramiro, en el banco de la
     parada con la maceta y la regadera, a las diez de la mañana: de cerca, y luego la plaza entera con él pequeño. «...Cuac.» Fundido.
   sceneCartelMT (MTCAR): la circular: RAMIRO LAGOS VOLVERÁ, el sello, «(a las diez de la noche)» a boli, el pie; y una gota sobre el plástico.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MT, de 65_musica.js: se leen al dibujar) y, si no existe, las
   mismas cuentas desde las marcas. Lo de otros módulos se llama con guarda y tiene aquí una reserva sencilla. Las ayudas comunes empiezan por
   «epi» (y las del epílogo); las de Almagre, por «gra»; las del cartel, por «car».
   ===================================================================== */
/* ---------- ayudas ---------- */
/* SON_MT[escena][clave] o el de reserva */
function epiSonMT(esc, k, def) { const Z = typeof SON_MT !== 'undefined' && SON_MT ? SON_MT[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const epiR2MT = v => Math.round(v * 100) / 100;
const epiListaMT = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i } */
function epiCorteMT(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
/* la cámara de ese plano, con un empuje lento hasta el corte (u: el avance; en el silencio, quieto) */
function epiCamMT(C, P, u) { const c = C[P.n], k = lerp(1, P.k, sm(clamp(u))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
const epiPulsoMT = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
/* cuándo se dice cada palabra de una línea (segundos desde que empieza): revLineaMT (65_musica.js) o la misma cuenta, a 14 letras por segundo */
function epiLetraMT(txt, mood, i) { if (typeof revLineaMT === 'function') { const L = revLineaMT(txt, mood); return L[Math.min(i, L.length - 1)]; } let tt = 0; for (let j = 0; j < i && j < txt.length; j++) { tt += 1 / 14; if (txt[j] === ',') tt += .14; if ('.!?'.includes(txt[j]) && txt[j + 1] === ' ') tt += .3; } return tt; }
/* Blas: blasMT (10_becario.js) o, de reserva, el de la película anterior */
function epiBlasMT(put_, t, f, x, z, o = {}) { const y = o.y ?? 0, dir = o.flip ? 1 : -1, R0 = { x, y, mano: [x + dir * 25, y + 24, z - 2], flor: [x - dir * 13, y + 53, z], nariz: [x + dir * 20, y + 30, z], cabeza: [x, y + 56, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  if (o.capa === 'color') return R0;
  if (typeof blasNC === 'function') blasNC(put_, t, { ...(f || {}), ...((o.anda ?? 0) > 0 && typeof andarTP === 'function' ? andarTP(t, .3) : {}), ...((o.duerme ?? 0) > .5 ? { blink: true } : {}) }, x, z, { y, flip: o.flip, zs: o.zs });
  return R0; }
/* la Copia: copiaMT (10_becario.js) o copiaCV */
function epiCopiaMT(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o); const { mojada, capa, ...r } = o; if (capa === 'color') return null; return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, r) : null; }
/* un velo oscuro a pantalla completa (detrás de un inserto) */
function epiVeloMT(a) { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,10,16,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la circular n.º 4: circularPantMT (25_cosas.js) o un papel de reserva con lo esencial */
function epiCircularMT(t, o) { if (typeof circularPantMT === 'function') return circularPantMT(t, o);
  const a = clamp(o.a ?? 1); if (a <= .01) return null; const k = H / 1000 * (o.k ?? 1), w = 1240 * k, h = w * .707, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (o.fondo) { ctx.fillStyle = 'rgb(54,56,63)'; ctx.fillRect(0, 0, W, H); } ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = 'rgb(236,237,234)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(48,50,62)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const tit = Array.isArray(o.titulo) ? o.titulo.join(' ') : o.titulo ?? 'CONSERVACIÓN DEL CLAVEL'; ctx.font = `700 ${w * .055}px "Space Mono", monospace`; ctx.fillText(tit, 0, -h * .02, w * .9);
  if (o.encima && t >= (o.encima.ts ? o.encima.ts[0] : o.encima.t0 ?? 0)) { ctx.fillStyle = 'rgb(26,44,150)'; ctx.font = `700 ${w * .06}px "Caveat", cursive`; ctx.fillText(o.encima.txt, -w * .2, -h * .16); }
  if (o.anade && t >= o.anade.t0) { ctx.fillStyle = 'rgb(26,44,150)'; ctx.font = `700 ${w * .04}px "Caveat", cursive`; ctx.fillText(o.anade.txt, 0, h * .3); }
  if (o.pie) { ctx.fillStyle = 'rgb(48,50,62)'; ctx.font = `700 ${w * .02}px "Space Mono", monospace`; ctx.fillText(o.pie, 0, h * .45, w * .9); }
  ctx.restore(); T0(); return { x, y, w, h, rot: 0, a }; }

/* =====================================================================
   HUELE · la planta 100, martes 16 de febrero, a las seis
   Planos: la Torre al amanecer · la sala · la moqueta (los tres, Blas dormido) · el vaso, lleno (los cinco pips) · la fuente («Torrijas») · el
   tallo («Un dedo de tallo») · Blas dormido («Una afirmación») · la Copia mojada («Una ventana») · EL VASO: cae otro pétalo · Blas se despierta ·
   Blas y el vaso («¿No ha servido?») · la Copia («Todos los días.») · BLAS Y EL CLAVEL: snif, «...Huele.» · LA COPIA Y EL VASO, QUIETOS: OLOR: NO
   CONSTA y el cursor (silencio; una gota) · LA COPIA, DE CERCA: «...¿A qué?» · Blas («No lo sé.») · Blas y su flor («...A lunes.») · los tres ·
   la Copia (¿Se firma?) y la circular · LA CIRCULAR, CORREGIDA Y FIRMADA · la Copia (QUERER) · Blas («¿Y luego?») · la Copia («Hacemos torrijas.») ·
   Blas sonríe · la funda · Blas («Para acordarse.») · los tres: la última torrija. Negro.
   ===================================================================== */
/* Respecto al vaso (MTV.CIEN.suelo.vaso): COP, la Copia (dx, dz): se inclina LEAN rad hacia el vaso sobre su esquina de abajo, y su esquina de
   arriba le queda justo encima: le gotea dentro (el vaso está 4 cm por delante de ella, para que se pinte delante). BLAS, de pie, a la izquierda
   del vaso y detrás de la fuente; HUELE, donde se pone para oler (la nariz sobre la flor). La fuente, en MTV.CIEN.suelo.fuente; Blas duerme en
   MTV.CIEN.duerme. CLAVEL: el clavel de hoy (lleno, de pie, con un dedo menos y dos pétalos menos; los dos de antes, caídos junto al vaso) */
const EPI_MT = { COP: [25, 40], LEAN: .12, GOTA: -1, BLAS: [-60, 16], HUELE: [-36, 10], CLAVEL: { nivel: 1, mustio: .2, lado: -1, petalos: 2, tallo: .8, caidos: 2 },
  OLOR: 'OLOR: NO CONSTA', DEFS: ['¿ACORDARSE?', '¿DIBUJAR?', '¿AGACHAR?', 'ENDEREZAR'], RIEGO: 'RIEGO', ANADE: 'TODOS LOS DÍAS. A LAS SEIS.' };
let EPI_T_MT = null;
function epiTiemposMT() { if (EPI_T_MT) return EPI_T_MT; const S = MTEPI, r2 = epiR2MT, G = (k, d) => epiSonMT('MTEPI', k, d);
  const gotas0 = (() => { const L = []; let t = S.cien + .9, k = 0; while (t < S.END - 2.5) { if (t < S.cursor - 1.4 || t > S.aqueE + .6) L.push(r2(t)); t += 5 + 2.6 * hsh(k++, 17); } L.push(r2(S.cursor + 2.0), r2(S.END - .75)); return L.sort((a, b) => a - b); })();
  const T = { ding: G('ding', r2(S.buenos - 1.45)), cinta: G('cinta', r2(S.buenosE - .28)), cuenta: epiListaMT(G('cuenta', [0, .25, .5, .75, 1].map(d => r2(S.parte + .3 + d)))), petalo: G('petalo', r2(S.petalo + .6)), suelo: G('petaloSuelo', r2(S.petalo + 2.1)),
    snif: epiListaMT(G('snifs', [r2(S.huele + 1.1), r2(S.huele + 1.6)])), cursor: epiListaMT(G('cursor', [r2(S.cursor + .3), S.aque])), calla: epiListaMT(G('calla', [S.cursor, S.aque])), gota: G('gota', r2(S.cursor + 2.0)), gotas: epiListaMT(G('gotas', gotas0)),
    tocaFlor: G('tocaFlor', r2(S.lunes + .7)), tacha: G('tacha', r2(S.firma + .3)), escribe: epiListaMT(G('escribe', [0, .3, .6, .9, 1.2].map(d => r2(S.firma + 1.1 + d)))), anade: epiListaMT(G('anade', [r2(S.firma + 2.6), r2(S.firma + 3.5)])),
    firma: epiListaMT(G('firma', [r2(S.firma + 3.7), r2(S.firma + 4.7)])), sello: G('sello', r2(S.firma + 5.05)), querer: epiListaMT(G('querer', [r2(S.querer + .3), r2(S.querer + 1.3)])), petalos3: epiListaMT(G('petalos3', [.4, .9, 1.4].map(d => r2(S.petalos + d)))),
    funda: G('funda', r2(S.petalos + 2.1)), muerde: G('muerde', r2(S.ultima + .7)) };
  /* la lista del parte: cuándo dice cada cosa (Torrijas · Un dedo de tallo · Una afirmación · Una ventana) */
  const dl = typeof DLG !== 'undefined' ? DLG.find(d => Math.abs(d.t - S.lista) < .005) : null, txt = dl ? dl.txt : 'Torrijas. Un dedo de tallo. Una afirmación. Una ventana.';
  T.lista = ['Un dedo', 'Una afirm', 'Una vent'].map(w => r2(S.lista + epiLetraMT(txt, 'megafonia', Math.max(0, txt.indexOf(w)))));
  return EPI_T_MT = T; }
/* (1) LA TORRE, al amanecer gris: casi quieta */
function epiTorreMT(t, a, b) { const u = seg(t, a, b), cam = typeof TORRE_MN !== 'undefined' && TORRE_MN.enc ? TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3120, -3160, sm(u)), lerp(.13, .134, u), 0, -10) : null;
  if (typeof torreMT === 'function') { torreMT(t, { planta: 100, hora: 'alba', lluvia: .7, cam }); postFx(t, typeof TONO_MT !== 'undefined' ? TONO_MT.torre : { tone: [214, 218, 240], vig: .7 }); return; }
  if (typeof finTorreSV === 'function' && cam) finTorreSV(t, cam, { vig: .7, k: 1.5 });
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(60,64,76)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,42)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .86); ctx.restore(); T0(); postFx(t, { tone: [214, 218, 240], vig: .7 }); }
  if (typeof grisMT === 'function') grisMT(.8); }
/* dónde está Blas y qué hace: duerme sentado contra la mesa; se despierta; va junto al vaso; se acerca a oler y se queda; vuelve a su sitio */
function epiBlasEstadoMT(t, S, T, V) { const Q = EPI_MT, D = MTV.CIEN.duerme || [300, 640], [vx, vz] = V, P0 = [vx + Q.BLAS[0], vz + Q.BLAS[1]], P1 = [vx + Q.HUELE[0], vz + Q.HUELE[1]];
  const tDesp = T.suelo + .45, tLev = tDesp + .7, tVa = tLev + .45, tLlega = Math.min(S.otro - .1, tVa + 1.0), tH0 = S.huele + .05, tH1 = S.huele + .6, tV0 = T.snif[T.snif.length - 1] + .45, tV1 = Math.min(S.hueleL - .1, tV0 + .75);
  const ruta = t < tVa ? [D[0], D[1], 0] : t < tLlega ? [lerp(D[0], P0[0], sm(seg(t, tVa, tLlega))), lerp(D[1], P0[1], sm(seg(t, tVa, tLlega))), 1] : t < tH0 ? [P0[0], P0[1], 0]
    : t < tH1 ? [lerp(P0[0], P1[0], sm(seg(t, tH0, tH1))), lerp(P0[1], P1[1], sm(seg(t, tH0, tH1))), 1] : t < tV0 ? [P1[0], P1[1], 0] : t < tV1 ? [lerp(P1[0], P0[0], sm(seg(t, tV0, tV1))), lerp(P1[1], P0[1], sm(seg(t, tV0, tV1))), 1] : [P0[0], P0[1], 0];
  const duerme = 1 - sm(seg(t, tDesp, tDesp + .25)), sentado = 1 - sm(seg(t, tLev, tLev + .35)), sn = T.snif[0];
  /* huele: se vence hacia la flor justo antes del primer snif, aguanta el segundo, y se queda medio vencido mientras lo dice */
  const huele = t < S.huele + .5 ? 0 : t < sn ? sm(seg(t, sn - .45, sn - .05)) : t < tV0 ? 1 - .3 * sm(seg(t, sn + .15, sn + .3)) * (1 - sm(seg(t, sn + .35, sn + .5))) : 1 - sm(seg(t, tV0, tV0 + .3));
  return { x: ruta[0], z: ruta[1], anda: ruta[2], duerme, sentado, huele, P0, P1, tDesp }; }
/* (2) LA PLANTA 100, un día después */
function epiCienMT(t, S, T) { const Q = EPI_MT, V = MTV.CIEN, sv = (V.suelo && V.suelo.vaso) || [410, 560], [vx, vz] = sv, fu = (V.suelo && V.suelo.fuente) || [330, 548], cx = vx + Q.COP[0], cz = vz + Q.COP[1];
  const WC = typeof PAT_CV !== 'undefined' ? PAT_CV.WC : 54.6, HC = typeof PAT_CV !== 'undefined' ? PAT_CV.HC : 57.2, L = Q.LEAN, esq = [vx + Q.GOTA, HC * Math.cos(L) - 1.2, cz - 1], boca = [vx, 11.2, vz];
  const B = epiBlasEstadoMT(t, S, T, sv), bx0 = B.P0[0], bz0 = B.P0[1], D = MTV.CIEN.duerme || [300, 640];
  const tInt = S.cien + 2.5, tCalla = S.cursor - .12, tAq = S.aque, tIns0 = S.sefirma + 1.0, tIns1 = S.riego + 2.9, tFun0 = T.petalos3[0] - .3, tFun1 = S.acordarse - .16;
  /* ----- las cámaras ----- */
  const C = { gen: cEnc(410, 760, 1.4, -92, 60, 168, -150), sala: cEncXCB(395, 565, 4.2, -30, 60, 395, 130, -70), tres: cEncXCB(398, 572, 5.4, -30, 36, 398, 210, -58),
    vaso: cEncXCB(vx + 2, vz, 11, -22, 10, vx + 2, vz - 230, -40), fuente: cEncXCB(fu[0], fu[1], 14, -4, 40, fu[0], fu[1] - 230, -30), tallo: cEncXCB(vx + 1, vz, 22, -8, 30, vx + 1, vz - 190, -22),
    dormido: cEncXCB(D[0] + 6, D[1], 8.5, -26, 30, D[0] + 6, D[1] - 300, -44), copM: cEncXCB(cx - 40, cz, 6.4, -30, 60, cx - 10, cz - 330, -46), dos: cEncXCB(bx0 + 34, bz0, 7.2, -30, 40, bx0 + 34, bz0 - 330, -46),
    huele: cEncXCB(vx - 24, vz + 8, 10.5, -30, 50, vx - 24, vz - 230, -40), calla: cEncXCB(vx + 61, cz, 9, -30, 40, vx + 61, cz - 300, -42), copC: cEncXCB(vx + 34, cz, 11, -34, 150, vx + 34, cz - 280, -46),
    blasM: cEncXCB(bx0 + 10, bz0, 8.2, -30, 115, bx0 + 10, bz0 - 320, -46), blasC: cEncXCB(bx0 + 6, bz0, 9.5, -34, 135, bx0 + 6, bz0 - 300, -50), copQ: cEncXCB(cx - 100, cz, 6.4, -30, 50, cx - 70, cz - 330, -46) };
  const P = epiCorteMT(t, [[tInt, 'gen', 1.05], [S.buenos + 1.9, 'sala', 1.04], [S.parte - .1, 'vaso', 1.04], [S.lista - .12, 'fuente', 1.03], [T.lista[0] - .1, 'tallo', 1.03], [T.lista[1] - .1, 'dormido', 1.03], [T.lista[2] - .1, 'copC', 1.03],
    [S.petalo - .08, 'vaso', 1.05], [B.tDesp - .3, 'dormido', 1.02], [B.tDesp + 1.05, 'dos', 1.03], [S.todos - .12, 'copM', 1.04], [S.huele - .1, 'huele', 1.05], [tCalla, 'calla', 1], [tAq - .1, 'copC', 1.02], [S.primera + .75, 'blasM', 1.02],
    [S.lunes - .1, 'blasC', 1.04], [S.martes - .12, 'tres', 1.02], [S.aayer - .14, 'blasM', 1.02], [S.ayerconsta - .12, 'tres', 1.02], [S.sefirma - .12, 'copM', 1.03], [tIns1, 'tres', 1.02], [S.firmado - .12, 'copM', 1.03],
    [S.querer - .12, 'copQ', 1.03], [S.p441 - .14, 'blasM', 1.02], [S.torrijas - .12, 'copC', 1.03], [S.torrijasE - .25, 'blasC', 1.03], [tFun0 - .25, 'tres', 1.01], [tFun1, 'blasM', 1.02], [S.ultima - .1, 'tres', 1.0]]);
  /* EL SILENCIO: de `cursor` a «...¿A qué?» no se mueve nada más que el cursor y una gota: todo se pinta en el instante del corte (tv) */
  const quieto = t >= tCalla && t < tAq, tv = quieto ? tCalla : t;
  camSet(epiCamMT(C, P, quieto ? 0 : seg(t, P.a, P.b))); fill('#000');
  const enCorto = P.n === 'vaso' || P.n === 'tallo' || P.n === 'huele' || P.n === 'fuente';
  /* ----- el clavel: lleno, de pie; cae otro pétalo; los tres van a la funda (desde el primero, la flor ya no lo suelta: se lo ha llevado) ----- */
  const nFunda = T.petalos3.filter(q => t >= q).length, cl = { ...Q.CLAVEL, fino: enCorto ? true : undefined };
  if (nFunda === 0) { cl.cae = T.petalo; cl.caidos = Q.CLAVEL.caidos; } else { cl.petalos = Q.CLAVEL.petalos + 1; cl.caidos = 3 - nFunda; }
  /* las gotas que le caen dentro (la que suena en el silencio, con el tiempo corrido para que sus ondas sigan aunque lo demás esté quieto) */
  cl.gota = T.gotas.map(g => quieto ? g + (tv - t) : g); cl.gotaDe = 0; cl.t = tv;
  /* ----- Blas ----- */
  const toca = epiPulsoMT(t, T.tocaFlor - .5, S.alunesE + .1, .45, .4), funda = t >= tFun0 + .1 && t < S.ultima, tT = S.ultima, tMano = tT + .35, conTorrija = t >= tMano, muerde = t >= tMano && t < T.muerde + .5 ? seg(t, T.muerde - .35, T.muerde + .35) : 0;
  const come = t >= T.muerde + .3 ? epiPulsoMT(t, T.muerde + .3, S.END - 1.1, .2, .3) : 0, fuenteN = t >= tT + .05 ? 0 : 1;
  const fB = { wide: (t >= B.tDesp && t < S.otro) || win(t, S.primera, S.nolose + 1.1), sad: win(t, S.otro, S.p440E), happy: win(t, S.hueleL - .3, S.hueleLE + .2) || win(t, S.alunes - .2, S.martes) || win(t, S.aayer, S.aayerE) || t >= S.torrijasE - .3 };
  const oB = { flip: true, anda: B.anda, duerme: B.duerme, sentado: B.sentado, huele: B.huele, tocaFlor: toca, ...(B.duerme > .02 ? { zs: D[1] - 2 } : {}),
    ...(conTorrija ? { lleva: 'torrija', llevaO: { mordida: t >= T.muerde ? 1 : 0 }, muerde, come } : funda ? { lleva: 'torrija', llevaO: { a: 0 } } : {}) };
  let RB = null, RC = null;
  const items = put_ => {
    RB = epiBlasMT(put_, tv, fB, B.x, B.z, oB);
    RC = epiCopiaMT(put_, tv, cx, cz, { flip: true, rot: -Q.LEAN, mojada: 1 });
    /* la fuente, con su última torrija y el paño doblado a un lado (en gris aquí; se repinta en color) */
    put_(fu[1] - .4, () => { if (typeof fuenteMT === 'function') fuenteMT(fu[0], 0, fu[1], { n: fuenteN, pano: 0, panoLado: 1, t: tv }); });
  };
  const color = put_ => {
    put_(0, () => { if (typeof fuenteMT === 'function') fuenteMT(fu[0], 0, fu[1], { n: fuenteN, pano: 0, panoLado: 1, t: tv });
      /* las gotas: se forman en la esquina de arriba de la Copia y caen en el vaso (en el silencio, solo LA gota) */
      if (typeof gotaMT === 'function') for (const g of T.gotas) { if (quieto && Math.abs(g - T.gota) > .01) continue; gotaMT(t, g, esq, boca, { plic: false }); }
      /* lo que lleva Blas (en color): la torrija, que coge de la fuente; la funda con los pétalos */
      if (t >= tT && t < tMano && RB && typeof torrijaMT === 'function') { const u = sm(seg(t, tT, tMano)), F0 = [fu[0] + 4, 4, fu[1] - 1]; torrijaMT(lerp(F0[0], RB.mano[0], u), lerp(F0[1], RB.mano[1], u) + Math.sin(u * PI) * 8, lerp(F0[2], RB.mano[2], u), { t: tv }); }
      if (funda && RB && typeof fundaPetalosMT === 'function') fundaPetalosMT(RB.mano[0], RB.mano[1] + 4, RB.mano[2] - .5, { n: Math.min(3, nFunda || 3), rot: .12 }); });
    if (conTorrija) epiBlasMT(put_, tv, fB, B.x, B.z, { ...oB, capa: 'color' });
  };
  if (typeof cienMT === 'function') cienMT(tv, { vaso: [vx, 0, vz], clavel: cl, caja: false, lluvia: .55, luzSuelo: .75, items, color });
  else if (typeof cienNC === 'function') { cienNC(tv, { mustio: .2, gris: .92, items }); }
  postFx(tv, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 220, 234], vig: .66 });
  /* ----- en pantalla ----- */
  /* OLOR: NO CONSTA, y el cursor que espera; sigue en «...¿A qué?» y se apaga después */
  { const c0 = T.cursor[0], a = t >= c0 - .05 && t < S.aqueE + .5 ? 1 - sm(seg(t, S.aqueE, S.aqueE + .45)) : 0;
    if (a > 0 && typeof letreroNC === 'function') letreroNC(t, { lineas: [[c0, Q.OLOR]], x: .6, y: P.n === 'copC' ? .42 : .36, a, cursor: true, px: 36 }); }
  /* la circular n.º 4: pendiente de firma mientras se pregunta; en `firma`, casi a pantalla completa: se corrige, se firma y se sella */
  { const a = epiPulsoMT(t, tIns0, tIns1, .3, .3); if (a > 0) { const g = sm(seg(t, S.firma - .1, S.firma + .35));
    epiVeloMT(a * .5 * g);
    epiCircularMT(t, { a, t0: tIns0, k: lerp(.72, 1.0, g), y: lerp(.645, .53, g), pendiente: true, boli: t >= S.firma - .2, tacha: { t0: T.tacha, palabra: 'CONSERVACIÓN', dur: .45 }, encima: { txt: Q.RIEGO, ts: T.escribe },
      anade: { t0: T.anade[0], dur: Math.max(.4, T.anade[1] - T.anade[0]), txt: Q.ANADE, y: 802 }, firma: { t0: T.firma[0], dur: Math.max(.4, T.firma[1] - T.firma[0]) }, sello: { t0: T.sello, y: 884 } }); } }
  /* QUERER: ¿CONSERVAR? se tacha; ¿REGAR? pierde las interrogaciones */
  { const a = epiPulsoMT(t, S.querer - .1, S.p441 - .14, .2, .15); if (a > 0) { const defs = [...Q.DEFS.map(d => [-99, d]), [-99, '¿CONSERVAR?', { tacha: T.querer[0] }], [-99, '¿REGAR?', { firme: T.querer[1] }]];
    if (typeof quererMT === 'function') quererMT(t, { defs, t0: -99, a, x: .05, y: .2, px: 30 });
    else if (typeof quererNC === 'function') quererNC(t, { t0: -99, defs: defs.filter(d => !(d[2] && d[2].tacha && t >= d[2].tacha)).map(d => [d[0], d[2] && d[2].firme && t >= d[2].firme ? d[1].replace(/[¿?]/g, '') : d[1]]), a }); } }
  /* la funda: los tres pétalos entran, uno a uno, y se cierra */
  { const a = epiPulsoMT(t, tFun0, tFun1, .25, .2); if (a > 0) { epiVeloMT(a * .45); const n = nFunda + (nFunda < 3 ? sm(clamp((t - (T.petalos3[nFunda] ?? 1e9) + .35) / .35)) : 0);
    if (typeof fundaPantMT === 'function') fundaPantMT(t, { t0: tFun0, a, n, k: .9, y: .5, etiqueta: sm(seg(t, T.funda - .1, T.funda + .5)) }); } }
  /* la megafonía no tiene cara: su caja, arriba (menos la primera línea: arriba está el rótulo de la hora) */
  POS.megafonia = t < S.buenosE ? 0 : H; POS.copia = P.n === 'copC' ? H : 0;
  POS.blas = H; }
function sceneEpilogoMT(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MTEPI, T = epiTiemposMT(), tInt = S.cien + 2.5;
  if (t < tInt) { epiTorreMT(t, S.A, tInt); POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.2)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); }
  else { epiCienMT(t, S, T); fadeTo('#000', 1 - seg(t, tInt, tInt + .6)); fadeTo('#000', seg(t, S.END - 1.15, S.END - .1)); } }

/* =====================================================================
   SE DICE GRACIAS · la Plaza Mayor de Almagre, martes 16 de febrero, a las diez: sol
   Planos: la parada: el siete; Alba baja con la fuente vacía · el puesto y los cuatro: llega Alba («Vuelve vacía.») · Rosa · Alba y el avión (la
   cara de las gracias) · Rosa («...Esta vez ha acertado.») · LA FUENTE, en el puesto: dentro, la funda de los tres pétalos · Carmen, con la funda
   («Me los han plastificado.») · Rosa · Alba (la 442) · Rosa · Carmen y su puesto: LA MACETA · Alba · RAMIRO: «Yo la llevo.» · Rosa y Ramiro ·
   EL BANCO: Ramiro llega con la maceta, se sienta, la posa; la regadera · LA PLAZA ENTERA, con él pequeño: «...Cuac.» Fundido.
   ===================================================================== */
/* Los cuatro, en los sitios de MTV.PLAZA (los de «Pan de ayer», probados por H desde PLAZA_MT.cam.grupo). FUENTE y MACETA: dónde se posan en la
   mesa del puesto (respecto al puesto: dx, altura, dz; la mesa mide 42; el cubo de la derecha queda detrás, en z + 4). RAMIRO: de dónde entra en el
   plano del banco (dx respecto a su sitio). PASEAN: la plaza, un martes */
const GRA_MT = { FUENTE: [20, 42, -16], MACETA: [68, 42, -12], RAMIRO: -150, PASEAN: [['pipa', 380, 620, false], ['tito', 470, 640, true], ['valeria', 860, 830, true], ['teo', 980, 846, false]] };
let GRA_T_MT = null;
function graTiemposMT() { if (GRA_T_MT) return GRA_T_MT; const S = MTFIN, r2 = epiR2MT, G = (k, d) => epiSonMT('MTFIN', k, d);
  return GRA_T_MT = { bus: G('bus', r2(S.A + .2)), busPuerta: G('busPuerta', r2(S.plaza + .4)), nota: G('nota', r2(S.nota - .2)), fuente: G('fuente', r2(S.fuente + .5)), funda: G('funda', r2(S.fuente + 1.3)), maceta: G('maceta', r2(S.maceta + .7)),
    banco: G('banco', r2(S.banco + .8)), posa: G('posa', r2(S.banco + 1.6)), cuac: G('cuac', r2(S.cuac + .35)) }; }
function sceneGraciasMT(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MTFIN, Q = GRA_MT, T = graTiemposMT(), A = S.A, PL = MTV.PLAZA, PZ = typeof PLAZA_MT !== 'undefined' ? PLAZA_MT : null;
  const [px, pz] = PZ && PZ.puesto ? PZ.puesto : PL.puesto, [kx, kz] = PL.carmen, [ax, az] = PL.alba, [rx, rz] = PL.rosa, [mx, mz] = PL.ramiro, [bnx, bnz] = PZ && PZ.banco ? PZ.banco : PL.banco;
  const SB = typeof cosBancoSitiosMT === 'function' ? cosBancoSitiosMT(bnx, bnz) : { asiento: 34, sitio: [bnx - 24, 34, bnz], lado: [bnx + 26, 34, bnz], suelo: [bnx + 86, 0, bnz - 6] };
  const PV = typeof CVV !== 'undefined' && CVV.PARADA ? CVV.PARADA : { poste: [1180, 520], bus: [1430, 720] }, [BX, BZ] = PV.bus, LB = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, puertaX = BX - LB / 2 + 86;
  const tP = Math.min(T.busPuerta + 1.3, S.vacia - .9), llega = seg(t, A - .7, T.busPuerta - .3), busX = BX + 1000 * (1 - llega) * (1 - llega), FU = [px + Q.FUENTE[0], Q.FUENTE[1], pz + Q.FUENTE[2]], MA = [px + Q.MACETA[0], Q.MACETA[1], pz + Q.MACETA[2]];
  /* ----- Alba: baja del siete con la fuente; llega a su sitio ----- */
  const baja = t < tP, ALB = typeof rutaCB === 'function' ? (baja ? rutaCB(t, [[T.busPuerta + .3, puertaX + 4, BZ - 3, 44], [T.busPuerta + .7, puertaX - 20, BZ - 30, 0], [tP + .6, puertaX - 190, BZ - 34, 0]]) : rutaCB(t, [[tP - .3, ax + 330, az], [S.vacia - .2, ax, az]])) : { x: ax, z: az, y: 0, mueve: false };
  const conFuente = t < T.fuente - .5, avion = t >= T.nota && t < S.dilequesiE, lee = Math.max(epiPulsoMT(t, T.nota, S.notaE, .3, .3), epiPulsoMT(t, S.p442 - .2, S.p442E, .3, .3));
  /* ----- las cámaras ----- */
  const ce = n => cEnc(...PZ.cam[n]), C = { parada: cEnc(puertaX - 150, 660, 1.75, -80, 70, 100, -140), grupo: PZ ? ce('grupo') : cEnc(-470, 700, 1.75, -62, 70, 80, -130),
    albaM: cEnc(ax + 25, az, 10, -28, 130, az - 380, -58), rosaM: cEnc(rx, rz, 8.2, -42, 150, rz - 430, -74), rosaRam: cEnc((rx + mx) / 2, rz, 5.6, -40, 140, rz - 430, -74), carM: cEnc(kx - 52, kz, 6.4, -38, 130, kz - 420, -68),
    fuente: cEnc(FU[0] + 2, FU[2], 11, -(FU[1] + 6), 60, FU[2] - 260, -(FU[1] + 22)), maceta: cEnc((MA[0] + kx) / 2 - 39, kz, 4.6, -46, 100, kz - 420, -80), ramC: cEnc(mx + 10, mz, 10.4, -25, 150, mz - 330, -44),
    banco: PZ ? ce('banco') : cEnc(1290, 566, 3.2, -44, 80, 150, -110), general: PZ ? ce('generalParada') : cEnc(640, 1000, .62, -420, 40, -900, -260) };
  const tBanco = S.banco - .12, tGen = T.posa + .65;
  const P = epiCorteMT(t, [[A, 'parada', 1.03], [tP, 'grupo', 1.04], [S.buenas - .12, 'rosaM', 1.03], [T.nota - .25, 'albaM', 1.03], [S.acertado - .12, 'rosaM', 1.04], [S.fuente - .1, 'fuente', 1.04], [S.plastificado - .12, 'carM', 1.04],
    [S.sumanera - .12, 'rosaM', 1.03], [S.p442 - .12, 'albaM', 1.03], [S.dilequesi - .12, 'rosaM', 1.03], [S.maceta - .1, 'maceta', 1.03], [S.deverdad - .12, 'albaM', 1.04], [S.yolallevo - .14, 'ramC', 1.05], [S.delanoche - .12, 'rosaRam', 1.03],
    [tBanco, 'banco', 1.03], [tGen, 'general', 1.02]]);
  camSet(epiCamMT(C, P, seg(t, P.a, P.b))); fill('#000');
  /* ----- la fuente, en la mesa del puesto: baja (la posa alguien fuera de cuadro), y de dentro sale la funda ----- */
  const posaF = sm(seg(t, T.fuente - .5, T.fuente)), sacaF = sm(seg(t, T.funda - .1, T.funda + .5)), enMesa = t >= T.fuente - .5, conFunda = t >= T.funda + .5 && t < S.p442;
  const maceta = t >= T.maceta - .7, posaM = sm(seg(t, T.maceta - .7, T.maceta)), ramVa = t >= tBanco, sentado = sm(seg(t, T.banco - .35, T.banco)), posaR = sm(seg(t, T.posa - .4, T.posa));
  const items = put_ => {
    /* Carmen, junto a su puesto */
    if (typeof vecTP === 'function') vecTP(put_, t, 'carmen', { wide: win(t, S.plastificado - .1, S.plastificadoE + .1), happy: win(t, S.sumanera, S.p442) || t >= S.contierra - .2 }, kx, kz, { flip: !(win(t, S.vacia - .3, S.nota) || win(t, S.maceta - .1, S.maceta + .9)) });
    if (conFunda) put_(kz - 6, () => { if (typeof fundaPetalosMT === 'function') fundaPetalosMT(kx - 22, 30, kz - 6, { n: 3, rot: -.15 }); });
    /* la fuente y la maceta, en la mesa del puesto (después del puesto) */
    put_(pz - 63, () => { if (enMesa && typeof fuenteMT === 'function') { fuenteMT(FU[0], FU[1] + 30 * (1 - posaF), FU[2], { n: 0, pano: 0, funda: sacaF < .02 && !conFunda && t < T.funda + .5, t }); if (sacaF > .02 && sacaF < 1 && typeof fundaPetalosMT === 'function') fundaPetalosMT(FU[0] - 6 * sacaF, FU[1] + 3 + 26 * sacaF, FU[2] - 1, { n: 3, rot: -.4 * sacaF }); }
      if (maceta && !ramVa && typeof macetaMT === 'function') macetaMT(MA[0], MA[1] - 26 * (1 - posaM), MA[2], { brote: .3 }); });
    /* Alba: con la fuente en las manos y, en la fuente, el avión */
    if (!baja || t >= T.busPuerta + .3) { const fA = { happy: win(t, S.vacia, S.buenasE) || win(t, S.deverdad, S.END), wide: win(t, S.nota, S.notaE), ...(ALB.mueve && typeof andarTP === 'function' ? andarTP(t, .24) : {}) };
      if (typeof albaMT === 'function') albaMT(put_, t, fA, ALB.x, ALB.z, { flip: true, y: (ALB.y ?? 0) + (ALB.mueve ? Math.abs(Math.sin(t * 8)) * 1.2 : 0), ...(baja ? { zs: BZ - 3 } : {}) });
      put_(baja ? BZ - 3.2 : ALB.z - 5, () => { const y0 = (ALB.y ?? 0) + 22;
        if (conFuente && typeof fuenteMT === 'function') fuenteMT(ALB.x - 18, y0, ALB.z - 5, { n: 0, pano: 0, funda: true, k: .7, t });
        if (avion && typeof avionMT === 'function') avionMT(ALB.x - 24, y0 + 10 + 8 * lee, ALB.z - 5.4, { k: .62, rot: -.1 + .1 * lee, escrito: true }); }); }
    /* Rosa y Ramiro (hasta que se va al banco) */
    if (typeof vecTP === 'function') vecTP(put_, t, 'rosa', { happy: t >= S.buenas - .2 }, rx, rz, { flip: true });
    if (!ramVa) { if (typeof ramiroCV === 'function') ramiroCV(put_, t, mx, mz, { flip: true, f: { blink: typeof blinkAt === 'function' ? blinkAt(t, 1) : false } }); }
    else { /* el banco de la parada: llega con la maceta, se sienta, la posa a su lado; la regadera, en el suelo */
      const [sx, , sz] = SB.sitio, x = sx + Q.RAMIRO * (1 - sm(seg(t, tBanco + .1, T.banco - .35))), anda = t < T.banco - .35 ? 1 : 0;
      if (typeof ramiroCV === 'function') ramiroCV(put_, t, x, sz, { sentado, y: SB.asiento * sentado, anda, f: { blink: typeof blinkAt === 'function' ? blinkAt(t, 2) : false } });
      put_(sz - 1, () => { if (typeof macetaMT === 'function') { const mx0 = x + 16, my0 = 16 + 18 * sentado; macetaMT(lerp(mx0, SB.lado[0], posaR), lerp(my0, SB.lado[1], posaR), sz - 1.5, { brote: .3 }); }
        if (typeof regadera === 'function') regadera(SB.suelo[0], 0, SB.suelo[2], .8); }); }
    /* la plaza, un martes */
    for (const [id, x, z, fl] of Q.PASEAN) if (typeof vecTP === 'function') vecTP(put_, t, id, { happy: true }, x, z, { flip: fl, y: id === 'pipa' || id === 'tito' ? Math.abs(Math.sin(t * 5 + x)) * 2.5 : 0 });
  };
  /* el siete se queda en la parada hasta que Alba baja; luego se va a cocheras (sale a las diez de la noche): el banco, solo */
  if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', bus: ramVa ? null : { x: busX, z: BZ, puerta: sm(seg(t, T.busPuerta - .05, T.busPuerta + .4)) * (1 - sm(seg(t, tP + 1.2, tP + 1.8))), v: llega < 1 ? 300 * (1 - llega) : 0, dir: -1 }, items });
  else if (typeof plazaNC === 'function') plazaNC(t, { hora: 'manana', hour: 10, buzon: false, corazones: false, altavoces: false, velador: false, parada: true, items });
  postFx(t, typeof tonoPlazaMT === 'function' ? tonoPlazaMT() : { tone: [255, 251, 240], vig: .4 });
  /* el avión de Blas, por la cara de las gracias (a la izquierda: Alba queda a la derecha) */
  { const a = epiPulsoMT(t, T.nota + .2, S.acertado - .12, .3, .25); if (a > 0 && typeof avionPantMT === 'function') avionPantMT(t, { t0: T.nota + .2, a, cara: 'gracias', k: .5, x: .74, y: .56 }); }
  for (const q of ['rosa', 'carmen', 'ramiro', 'b48']) POS[q] = H; if (t < S.vaciaE + .1) POS.b48 = 0;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - 1.4, S.END - .06)); }

/* =====================================================================
   EL CARTEL · RAMIRO LAGOS VOLVERÁ
   La circular de Rejilla, plastificada, a pantalla completa: RAMIRO LAGOS VOLVERÁ; el sello; a boli, «(a las diez de la noche)»; abajo, el
   título y el estudio. Y, al final, una gota que cae sobre el plástico y se queda (lo único azul).
   ===================================================================== */
const CAR_MT = { TIT: 'RAMIRO LAGOS VOLVERÁ', BOLI: '(a las diez de la noche)', PIE: 'SIN TIEMPO PARA MARCHITARSE · ALMAGRE STUDIOS', GOTA: [.2, .745] };
let CAR_T_MT = null;
function carTiemposMT() { if (CAR_T_MT) return CAR_T_MT; const S = MTCAR, r2 = epiR2MT, G = (k, d) => epiSonMT('MTCAR', k, d), es = epiListaMT(G('escribe', [r2(S.A + 5.7), r2(S.A + 7.2)]));
  return CAR_T_MT = { papel: G('papel', r2(S.A + .3)), sello: G('sello', r2(S.A + 4.0)), escribe: [es[0], es[1] ?? es[0] + 1.5], golpe: G('golpe', r2(S.A + 7.5)), gota: G('gota', r2(S.A + 9.4)) }; }
/* la gota sobre el plástico (en pantalla): cae desde arriba y se posa en (x, y) px en tg; se queda, con su brillo, y una onda pequeña */
function carGotaMT(t, tg, x, y, k) { const e = t - tg; if (e < -.4) return; const r = 20 * k, AG = '150,208,250', HO = '46,102,180', LU = '234,247,255';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (e < 0) { const u = 1 + e / .4, yy = lerp(-30 * k, y, u * u); ctx.strokeStyle = `rgba(${AG},.4)`; ctx.lineWidth = Math.max(1, 2 * k); ctx.beginPath(); ctx.moveTo(x, yy - 40 * k * u); ctx.lineTo(x, yy); ctx.stroke(); ctx.fillStyle = `rgb(${AG})`; ctx.beginPath(); ctx.ellipse(x, yy, r * .8, r * 1.3, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); return; }
  const sp = Math.exp(-e * 9), ap = sm(clamp(e / .12)), rx = r * lerp(1.7, 1.25, ap), ry = r * lerp(.6, 1.0, ap);
  if (e < .5) { const u = e / .5; ctx.strokeStyle = `rgba(${LU},${.7 * (1 - u)})`; ctx.lineWidth = Math.max(1, 1.6 * k); ctx.beginPath(); ctx.ellipse(x, y + r * .3, r * (1.4 + u * 3), r * (.5 + u * 1.1), 0, 0, TAU); ctx.stroke();
    for (let i = 0; i < 5; i++) { const an = -PI * (.1 + .8 * i / 4), d = r * (1 + 4 * u); ctx.fillStyle = `rgba(${AG},${1 - u})`; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d, y + Math.sin(an) * d * .7 - 6 * k * Math.sin(u * PI), r * .2, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = `rgba(${HO},.35)`; ctx.beginPath(); ctx.ellipse(x + r * .25, y + r * .35, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = `rgba(${AG},.88)`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry * (1 + .25 * sp), 0, 0, TAU); ctx.fill();
  ctx.fillStyle = `rgba(${LU},.95)`; ctx.beginPath(); ctx.ellipse(x - rx * .35, y - ry * .35, rx * .26, ry * .2, -.4, 0, TAU); ctx.fill();
  ctx.restore(); T0(); }
function sceneCartelMT(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = MTCAR, Q = CAR_MT, T = carTiemposMT(), k = H / 1000; camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  const R = epiCircularMT(t, { fondo: true, cabecera: false, titulo: Q.TIT, cuerpo: [], t0: T.papel, sello: { t0: T.sello }, anade: { t0: T.escribe[0], dur: Math.max(.4, T.escribe[1] - T.escribe[0]), txt: Q.BOLI }, pie: Q.PIE, boli: t < T.escribe[1] + .5, k: 1.0, y: .5 });
  /* el golpe: el papel se asienta un poco */
  if (R && t >= T.gota - .4) { const gx = R.x + (Q.GOTA[0] - .5) * R.w, gy = R.y + (Q.GOTA[1] - .5) * R.h; carGotaMT(t, T.gota, gx, gy, k); }
  POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); }

/* el papel del cartel se pinta una vez (los títulos tienen el suyo) */
LOAD_MO.push(['Escribiendo que volverá…', () => { if (typeof cosCircularMT === 'function') cosCircularMT({ fondo: true, cabecera: false, titulo: CAR_MT.TIT, cuerpo: [], pie: CAR_MT.PIE }); }]);
