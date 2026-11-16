/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · SIN SERVICIO, LOS TÍTULOS, EL BUZÓN y DOS CINTAS (agente D)
   scenePrologoNC (NCPRO): Ciudad Rejilla, domingo 14 de febrero, a las seis: antes de amanecer. La Torre, con la planta 100 encendida. Dentro no
     hay nadie (es domingo): la Copia, sola ante el ventanal; en la mesa, la orden sin firmar y un vaso con el clavel, que empieza a ponerse
     mustio. Todo gris y quieto; lo único de color es el clavel. La megafonía hace el parte: «Sin servicio»; al clavel se le cae un pétalo;
     «Invitaciones pendientes: una»; lo que ve la Copia (su letrero: INVITACIÓN · CONDICIÓN: QUERER · QUERER: NO CONSTA); «...Cuando quieras.»;
     tac, tac, tac, y el ascensor. Abajo, en la parada, el siete: en el letrero, ALMAGRE; en la ventanilla, una cartulina gris. Se va.
   sceneTitulosNC (NCTTL): una hoja en el carro de una máquina de escribir. Arriba, pequeño, «Ramiro Lagos en»; y, una tecla por letra,
     NUNCA DIGAS · CUAC JAMÁS. ¡Ding!
   sceneBuzonNC (NCPLZ): la Plaza Mayor, a las once: San Valentín. El buzón rojo junto a la fuente y su cola; Lola, en su cabina, al aire, y
     su voz por los altavoces de las farolas; Severino, de notario del buzón («Con palabras. Doy fe»); Teo echa su sobre; el alcalde llega con
     uno enorme, que no cabe por la ranura («¡Es que la quiero mucho!» «Dóblala, Próspero»); la tarjeta de Fermín (HOLA LINA · OTRA VEZ) y
     Lina, que guarda la primera; Alba y Lina: «¿Y el jefe?» «Lleva en la máquina desde las seis».
   sceneMaquinaNC (NCALM): A.L.M.A., a mediodía. La montaña de bolas de papel; detrás, Ramiro, subido a su silla, tecleando con el pico: clac,
     clac, clac, ¡ding! La hoja: «Rosa: Cuac.». La Tetera, Lina y Alba; «Lo ensayé. Toda la tarde. En el estanque»; «...Algo nuevo»; otra
     hoja: «Rosa: Cuac.»; la arruga y a la montaña. Entra Rosa con una caja de la cocina: «Cenamos en la terraza. Mesa del fondo»;
     «...Cuac.»; «Y hoy no vale cuac, Lagos.»; le endereza el sombrero y se va. «Me voy al estanque»: se baja de la silla y sale.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_NC, de 65_musica.js: se leen al dibujar, nunca en la carga) y,
   si no existe, las mismas cuentas desde las marcas. Lo de otros módulos (10_registro.js, 20_valentin.js) se llama con guarda y tiene aquí un
   dibujo de reserva sencillo.
   ===================================================================== */
/* ---------- ayudas de las cuatro escenas ---------- */
/* un instante de la tabla de la música (SON_NC[escena][clave], o SON_NC[clave] si esc es null), o el de reserva */
const iniSonNC = (esc, k, def) => { const Z = typeof SON_NC !== 'undefined' && SON_NC ? SON_NC : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const iniR2NC = v => Math.round(v * 100) / 100;
const iniSerieNC = (t0, n, paso) => Array.from({ length: n }, (_, i) => iniR2NC(t0 + i * paso));
/* la fase de los «tac» (cuántos lleva dados, con decimales) y lo que ha avanzado con ellos */
const iniFaseNC = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : typeof copiaFaseSV === 'function' ? copiaFaseSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const iniAvanceNC = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* el último instante de una lista que ya ha pasado (o −99) y cuántos han pasado */
const iniUltNC = (t, L) => { let u = -99; for (const q of L) if (q <= t && q > u) u = q; return u; };
const iniCuantosNC = (t, L) => { let n = 0; for (const q of L) if (q <= t) n++; return n; };
/* un velo para los insertos */
function iniVeloNC(a, col = '14,12,16') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* todo a gris de fotocopia (un relleno en `saturation`: nunca ctx.filter) */
function iniGrisNC(a) { if (a <= .01) return; if (typeof epiGrisCV === 'function') return epiGrisCV(a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* LA COPIA (sin clavel: se quedó en su vaso) y RAMIRO, con su gabardina y su fedora */
function iniCopiaNC(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); return typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, { flip: true, ...o }) : null; }
function iniRamiroNC(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.f || {}), ...(o.anda ? andarTP(t, .2) : {}) }), x, z, { flip: o.flip, y: o.y, after: o.after }); return null; }
/* LINA, con su paraguas rosa cerrado */
function iniLinaNC(put_, t, f, x, z, o = {}) { const izq = !!o.flip; vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z >= 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (izq ? 10 : -10), o.y ?? 0, z, !izq, izq ? .12 : -.12); if (o.after) o.after(); } }); }
/* hacia dónde mira quien está en x para ver lo que hay en xo (flip = mira a la izquierda) */
const iniMiraNC = (x, xo) => xo < x;
/* una cosa de utilería en el mundo, dibujada en centímetros (g ya escalado; y hacia abajo): la base en (x, altura y, z) */
function iniEnNC(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }

/* =====================================================================
   LA HOJA EN EL CARRO, en pantalla (los títulos y los insertos de «Rosa: Cuac.»)
   Es hojaPantNC (20_valentin.js): o.lineas = [{ txt, ts (un instante por carácter), px, fijo, gap }], o.titulo, o.y (1 → 0: entra desde abajo), o.a.
   Si no existe, una de reserva con lo mismo, más sencilla: el papel, la regleta y el rodillo, y el texto, que se teclea letra a letra.
   ===================================================================== */
function iniHojaReservaNC(t, o = {}) { const a = clamp(o.a ?? 1); if (a <= .01) return null; const k = insK(), L = o.lineas || [], tit = !!o.titulo, px0 = W * .12, pw = W - 2 * px0, top = (o.y ?? 0) * H, R = { x: px0, w: pw, lineas: [] };
  const ult = iniUltNC(t, L.flatMap(q => q.ts || [])), golpe = t - ult < .07 ? 1 - (t - ult) / .07 : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true;
  if (o.fondo !== false) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(46,40,38)'); g.addColorStop(1, 'rgb(22,20,22)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.translate(0, top + golpe * 2.5 * k); ctx.fillStyle = 'rgb(30,30,36)'; ctx.fillRect(0, 30 * k, W, 100 * k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(px0 + 12 * k, 20 * k, pw, H * 2); ctx.fillStyle = 'rgb(244,240,228)'; ctx.fillRect(px0, -H, pw, H * 3);
  { const yb = 140 * k, g = ctx.createLinearGradient(0, yb, 0, yb + 16 * k); g.addColorStop(0, 'rgb(214,214,220)'); g.addColorStop(1, 'rgb(96,98,108)'); ctx.fillStyle = g; ctx.fillRect(0, yb, W, 16 * k); }
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; let y = H * (tit ? .34 : .36);
  L.forEach((q, j) => { const fs = (q.px ?? (tit ? 78 : 40)) * k * (tit ? 1.36 : 1), cw = fs * .6, txt = [...(q.txt || '')], x0 = tit ? W / 2 - txt.length * cw / 2 : px0 + 96 * k; if (j) y += fs * (q.gap ?? (tit ? 1.55 : 1.9)); ctx.font = `700 ${fs}px "Space Mono", monospace`; let n = 0;
    txt.forEach((ch, i) => { const tk = q.fijo || !q.ts ? -1e9 : q.ts[Math.min(i, q.ts.length - 1)]; if (t < tk) return; n = i + 1; if (ch === ' ') return; const h1 = hsh(i + j * 31, 4.2); ctx.fillStyle = `rgba(30,26,34,${.8 + h1 * .2})`; ctx.fillText(ch, x0 + i * cw, y + (hsh(i + j * 31, 8.6) - .5) * fs * .03); });
    R.lineas.push({ x: x0, y: y + top, px: fs, n }); });
  ctx.restore(); T0(); return R; }
function iniHojaNC(t, o = {}) { return typeof hojaPantNC === 'function' ? hojaPantNC(t, o) : iniHojaReservaNC(t, o); }
/* los instantes de un texto que se teclea: uno por carácter (espacios incluidos). K: los de la tabla de la música (uno por carácter, o uno por letra) o nada (a `paso` s la tecla desde t0) */
function iniTeclasNC(txt, K, t0, paso) { const C = [...txt], n = C.length, nl = C.filter(c => c !== ' ').length; if (K && K.length >= n) return K.slice(0, n);
  if (K && K.length >= nl) { let i = 0; const ts = C.map(c => c === ' ' ? null : K[i++]); return ts.map((v, j) => v ?? iniR2NC(((ts[j - 1] ?? K[0]) + (ts[j + 1] ?? K[K.length - 1])) / 2)); }
  return iniSerieNC(t0, n, paso); }

/* =====================================================================
   SIN SERVICIO · la planta 100 de la Torre, domingo 14 de febrero, a las seis de la mañana
   Planos: la Torre, de lejos, con la planta 100 encendida · la sala, vacía: la lámpara sobre la mesa, la Copia ante el ventanal · el vaso, en
   la mesa: al clavel se le cae un pétalo · la Copia · la Copia, de cerca, y su letrero · «...Cuando quieras.» · tac, tac, tac, al ascensor ·
   la parada: el siete, ALMAGRE; se va.
   ===================================================================== */
/* SILLA, la de Dirección (vacía: nunca se sienta); SALE, hasta dónde llega con los tres «tac» (el ascensor queda fuera de cuadro, a la
   izquierda); ORD y VASO, la orden sin firmar y el vaso del clavel, sobre la mesa (respecto a su centro); BUS, el centro del siete en la
   parada de Rejilla; MUSTIO, cuánto se le ha doblado la cabeza al clavel */
const PRO_NC = { SILLA: [520, 640], SALE: [612, 668], ORD: [-20, -44], VASO: [62, -52], BUS: [1640, 840], MUSTIO: .55,
  LETRERO: ['INVITACIÓN: «VUELVE CUANDO QUIERAS»', 'CONDICIÓN: QUERER', 'QUERER: NO CONSTA'] };
let PRO_T_NC = null;
function proTiemposNC() { if (PRO_T_NC) return PRO_T_NC; const S = NCPRO, r2 = iniR2NC, q = iniSonNC(null, 'tac', typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), t0 = r2(S.tac + .5), le = iniSonNC('NCPRO', 'letrero', []), le0 = [r2(S.letrero + .3), r2(S.noconsta + .12), r2(S.noconsta + 1.72)];
  const T = { q, ding: iniSonNC('NCPRO', 'ding', r2(S.domingo - 1.2)), petalo: iniSonNC('NCPRO', 'petalo', r2(S.clavel + .7)), letrero: le0.map((v, i) => le[i] ?? v), tacs: iniSonNC('NCPRO', 'tacs', [t0, r2(t0 + q), r2(t0 + 2 * q)]), ascensor: iniSonNC('NCPRO', 'ascensor', r2(S.tac + 2.3)),
    bus: iniSonNC('NCPRO', 'bus', r2(S.bus + .1)), busPuerta: iniSonNC('NCPRO', 'busPuerta', r2(S.bus + .7)), busSale: iniSonNC('NCPRO', 'busSale', r2(S.bus + 1.4)) }; T.suelo = iniSonNC('NCPRO', 'petaloSuelo', r2(T.petalo + 1.5)); return PRO_T_NC = T; }
/* (1) LA TORRE, de lejos: casi quieta */
function proTorreNC(t, a, b) { const u = seg(t, a, b);
  if (typeof finTorreSV === 'function' && typeof TORRE_MN !== 'undefined') finTorreSV(t, TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3120, -3170, sm(u)), lerp(.13, .135, u), 0, -10), { vig: .7, k: 1.1 });
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .86); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .025); ctx.restore(); T0(); postFx(t, { tone: [214, 218, 240], vig: .7 }); }
  iniGrisNC(.8); }
/* el pétalo que se le cae al clavel (el de reserva): se suelta de la flor en t0, baja meciéndose y se queda en la mesa. (x, y, z): la base del vaso */
function proPetaloNC(t, t0, x, y, z, d = 1.5) { const e = t - t0; if (e < 0) return; const u = clamp(e / d), cae = u * u * (3 - 2 * u), px = x + 6 + 7 * u + Math.sin(u * 9) * 2.6 * (1 - u), py = y + lerp(25, .5, cae), rot = u < 1 ? Math.sin(u * 11) * .9 : .2;
  iniEnNC(px, py, z - .5, { rot }, g => { g.fillStyle = 'rgb(214,36,56)'; g.beginPath(); g.ellipse(0, -.6, 1.7, .8 + .3 * Math.abs(Math.cos(u * 12)) * (u < 1 ? 1 : 0), 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(238,86,100)'; g.beginPath(); g.ellipse(-.3, -.8, .8, .32, 0, 0, TAU); g.fill(); }); }
/* el vaso con el clavel mustio y su pétalo (los de reserva; con cienNC no hacen falta) */
function proVasoNC(t, T) { const M = CLB.MESA, top = -M.top, vx = M.x + PRO_NC.VASO[0], vz = M.z + PRO_NC.VASO[1];
  if (typeof clavelMustioNC === 'function' && typeof vasoClavelCV === 'function') { vasoClavelCV(vx, top, vz, { clavel: false }); clavelMustioNC(vx, top, vz, { mustio: PRO_NC.MUSTIO, petalo: T.petalo }); return; }
  if (typeof vasoClavelCV === 'function') vasoClavelCV(vx, top, vz, {}); proPetaloNC(t, T.petalo, vx, top, vz, T.suelo - T.petalo); }
/* la sala: cienNC (20_valentin.js) o, de reserva, la de la película anterior: el ventanal, la silla de Dirección, la orden y el vaso */
function proSalaNC(t, T, o) { const M = CLB.MESA, top = -M.top, Q = PRO_NC, [sx, sz] = Q.SILLA, V = typeof FIN_SV !== 'undefined' ? FIN_SV.V : { x: 699, z0: 608, z1: 1000, y0: 12, y1: 300 };
  if (typeof cienNC === 'function') { cienNC(t, { mustio: Q.MUSTIO, petalo: T.petalo, gris: .94, fino: o.fino, silla: { giro: 2.05, x: sx, z: sz }, items: o.items, fx: o.fx }); return true; }
  drawClubCB(t, { lamp: 1, barra: .5, silla: 0, sinCuarta: true, items: put_ => {
    put_(CLB.ZB - 1, () => { if (typeof finVentanalSV === 'function') finVentanalSV(t); }); if (typeof firHuecoSV === 'function') put_(CLB.ZB - 2, () => firHuecoSV(0));
    put_(sz + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 }); });
    put_(M.z - M.r - 1, () => { if (typeof ordenTonerTN === 'function') ordenTonerTN(M.x + Q.ORD[0], top, M.z + Q.ORD[1], 1.6, { rot: .08, brillo: false }); });
    put_(M.z - M.r - 1.2, () => proVasoNC(t, T));
    if (o.items) o.items(put_, t);
  }, fx: () => {
    if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.x, -V.y1, V.z0], [V.x, -V.y1, V.z1], [V.x, -V.y0, V.z1], [V.x, -V.y0, V.z0]], dir: [-1, .8, .04], col: [150, 172, 236], a: .1, dust: 30 });
    if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, sz, { giro: 2.05, dir: 1 });
    { const zm = (V.z0 + V.z1) / 2, p = PJ(V.x, -150, zm), s = PS(zm), k = Math.min(1, 1.5 / s); LGT(p[0], p[1], Math.min(640, 300 * s), '150,172,236', .22 * k); }
    if (o.fx) o.fx(t); } });
  return false; }
/* el letrero de la Copia: letreroNC (10_registro.js) o, de reserva, tres líneas de máquina, a la izquierda */
function proLetreroNC(t, T, a) { if (a <= .01) return; const lineas = PRO_NC.LETRERO.map((txt, i) => [T.letrero[i], txt]);
  if (typeof letreroNC === 'function') return letreroNC(t, { lineas, x: .045, y: .4, a, cursor: true, px: 36 });
  if (typeof patTxtCV !== 'function') return; const k = insK(), px = 30 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  lineas.forEach(([t0, txt], i) => { if (t >= t0) patTxtCV(txt, W * .05, H * .4 + i * px * 1.9, px, t - t0, { a, cursor: i === iniCuantosNC(t, T.letrero) - 1 }); }); ctx.restore(); T0(); }
/* (2) LA PLANTA 100 */
function proCienNC(t, T) { const S = NCPRO, Q = PRO_NC, [cx, cz] = NCV.CIEN.copia, M = CLB.MESA, top = -M.top, vx = M.x + Q.VASO[0], vz = M.z + Q.VASO[1], tInt = S.cien + 2.5, tCop = S.invitacion + 1.75;
  /* la Copia: de cara al cristal, quieta; un destello cuando la megafonía dice su invitación y otro al acabar su frase; y se va: tac, tac, tac */
  const fase = iniFaseNC(t, T.tacs), av = iniAvanceNC(fase) / T.tacs.length, tV = T.tacs[0] - T.q, seVa = t >= tV, cox = lerp(cx, Q.SALE[0], av), coz = lerp(cz, Q.SALE[1], av),
    brillo = win(t, tCop + .9, tCop + 1.7) ? seg(t, tCop + .9, tCop + 1.7) : win(t, S.cuandoE - .5, S.cuandoE + .3) ? seg(t, S.cuandoE - .5, S.cuandoE + .3) : false;
  /* ----- las cámaras ----- */
  const gen = cEnc(410, 760, 1.4, -92, 60, 168, -150), vaso = cEncXCB(vx - 4, vz, 11.5, M.top - 13, 120, vx - 4, vz - 190, M.top - 62), copM = cEncXCB(cx - 46, cz, 5.6, -28, 170, cx + 12, cz - 360, -46),
    perfil = cEncXCB(cx - 40, cz, 6.6, -28, 190, cx - 4, cz - 380, -48), tres = cEncXCB(470, 720, 3.4, -30, 190, 470, 170, -70);
  camSet(planoTP(t, [[tInt, torLentoMN(gen, tInt, S.clavel, 1.05)], [S.clavel - .08, torLentoMN(vaso, S.clavel, tCop, 1.05)], [tCop, torLentoMN(copM, tCop, S.letrero, 1.03)], [S.letrero - .1, torLentoMN(perfil, S.letrero, S.cuandoE, 1.05)], [S.tac - .12, torLentoMN(tres, S.tac, S.bus, 1.04)]]));
  fill('#000');
  const suyo = proSalaNC(t, T, { fino: t >= S.clavel - .08 && t < tCop, items: put_ => {
    iniCopiaNC(put_, t, cox, coz, { flip: seVa, brillo, ...(seVa ? { anda: 1, fase } : {}), encima: (g, w, h, cell) => { if (typeof finReflejoSV === 'function' && !seVa) finReflejoSV(g, w, h, cell, 1); } });
  }, fx: () => { const c = PJ(cox + 6, -30, coz), sc = PS(coz); LGT(c[0], c[1], Math.min(300, 60 * sc), '200,214,255', .26 * Math.min(1, 2.4 / sc)); } });
  /* el ascensor (fuera de cuadro, a la izquierda): ¡ding!, y la luz de su puerta, que se abre sobre la moqueta */
  if (t >= T.ascensor) { const ab = sm(seg(t, T.ascensor + .1, T.ascensor + .5)), P = poly3([[250, -.4, 470], [250 + 150 * ab, -.4, 470], [470 + 200 * ab, -.4, 660], [470, -.4, 660]]); if (P && ab > 0) { ctx.fillStyle = `rgba(232,234,240,${.2 * ab})`; ctx.fill(P); }
    if (t < T.ascensor + .5) ono('¡ding!', t, T.ascensor, 400, 130, 560, '#e8e8f0', .5); }
  T.tacs.forEach((c, i) => { if (t >= c && t < c + .4) { const u = (i + 1) / T.tacs.length; ono('tac', t, c, lerp(cx, Q.SALE[0], u) + 44, 8, lerp(cz, Q.SALE[1], u) - 4, '#aab2c8', .4); } });
  postFx(t, { tone: [222, 220, 234], vig: .66 });
  /* gris y quieto, como Rejilla en domingo; y una sola cosa de color: el clavel (cienNC ya lo hace; aquí, el de reserva) */
  if (!suyo) { iniGrisNC(.94); proVasoNC(t, T); }
  /* lo que ve la Copia */
  proLetreroNC(t, T, pulsoTP(t, S.letrero, S.tac - .15, .2, .3));
  POS.megafonia = t < S.clavel ? 0 : H; POS.copia = H; }
/* (3) LA PARADA DE REJILLA, todavía de noche: el siete, con ALMAGRE en el letrero y una cartulina gris en la ventanilla; cierra la puerta y se va */
function proCalleNC(t, T) { const S = NCPRO, [BX, BZ] = PRO_NC.BUS, L = typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100, u = seg(t, T.busSale, T.busSale + 3.4), bx = BX + 2700 * u * u * (.4 + .6 * u), x0 = bx - L / 2, door = 1 - sm(seg(t, T.busPuerta - .1, T.busPuerta + .4)), frente = x0 + L, bob = u > 0 ? Math.sin(t * 9) * .8 : 0;
  const c0 = cEnc(BX + L / 2 - 300, BZ, 2.05, -160, 0, 190, -140), letrero = () => { if (typeof iniLetreroCV === 'function') iniLetreroCV(x0, BZ, L, 1, '7  ALMAGRE', bob); };
  camSet(torPushMN(c0, lerp(1.05, 1, sm(seg(t, S.bus, S.bus + 1.6))))); fill('#000');
  drawRJ(t, { night: 1, power: .6, cars: false, walkers: false, wet: .3, bill2: 'no', items: put_ => {
    put_(BZ, () => { if (typeof ssBus !== 'function') return; ssBus(t, bx, BZ, { dir: 1, door, v: u > 0 ? 480 : 0, lights: 1, inside: .62, night: true }); letrero();
      /* la cartulina, de pie en su asiento, en la primera ventanilla */
      { const wx = frente - 235, a = PJ(wx - 55, -272, BZ - 1), b = PJ(wx + 55, -190, BZ - 1); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); iniCopiaNC((z, f) => f(), t, wx, BZ - 1.2, { y: 196, flip: false, shadow: false, brillo: false }); ctx.restore(); T0();
        ctx.fillStyle = 'rgba(190,214,255,.16)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } });
  } });
  postFx(t, { tone: [206, 214, 255], vig: .55 });
  /* Rejilla, gris; el destino, no */
  iniGrisNC(.86); letrero(); POS.megafonia = H; POS.copia = H; }
function scenePrologoNC(t) { T_TP = t; SOL.on = 0; const S = NCPRO, T = proTiemposNC(), tInt = S.cien + 2.5, tBus = S.bus;
  if (t < tInt) { proTorreNC(t, S.A, tInt); POS.megafonia = 0; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.1)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); }
  else if (t >= tBus) { proCalleNC(t, T); fadeTo('#000', 1 - seg(t, tBus, tBus + .3)); fadeTo('#000', seg(t, S.END - .75, S.END - .08)); }
  else { proCienNC(t, T); fadeTo('#000', 1 - seg(t, tInt, tInt + .6)); fadeTo('#000', seg(t, tBus - .22, tBus - .02)); } }

/* =====================================================================
   LOS TÍTULOS · «NUNCA DIGAS CUAC JAMÁS»
   Una hoja en el carro de una máquina de escribir. Arriba, ya escrito, «Ramiro Lagos en». Y, una tecla por letra: NUNCA DIGAS · (retorno) ·
   CUAC JAMÁS · ¡ding!
   ===================================================================== */
const TTL_NC = { LIN: ['NUNCA DIGAS', 'CUAC JAMÁS'], CAB: 'Ramiro Lagos en', PX: 104 };
let TTL_T_NC = null;
/* un instante por carácter (la tabla de la música trae los 22, con los espacios: el 11, entre DIGAS y CUAC, es el retorno de carro) */
function ttlTiemposNC() { if (TTL_T_NC) return TTL_T_NC; const S = NCTTL, r2 = iniR2NC, todo = TTL_NC.LIN.join(' '), n1 = [...TTL_NC.LIN[0]].length, tema = iniSonNC('NCTTL', 'tema', r2(S.A + 1.2)), ts = iniTeclasNC(todo, iniSonNC('NCTTL', 'teclas', null), tema, .15), ding = iniSonNC('NCTTL', 'ding', r2(ts[ts.length - 1] + .3));
  return TTL_T_NC = { tema, t1: ts.slice(0, n1), ret: ts[n1], t2: ts.slice(n1 + 1), ding, golpe: iniSonNC('NCTTL', 'golpe', r2(ding + 3.4)) }; }
/* la firma: una huella de pato, de tampón (en pantalla): el talón en (x, y); s = px por cm */
function ttlHuellaNC(x, y, s, rot, a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(214,92,38)'; ctx.strokeStyle = 'rgb(214,92,38)'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  /* la membrana, entre los tres dedos, y los dedos */
  ctx.globalAlpha = a * .62; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-6.4 * s, -9.6 * s); ctx.quadraticCurveTo(-3.6 * s, -9.4 * s, 0, -12.6 * s); ctx.quadraticCurveTo(3.6 * s, -9.4 * s, 6.4 * s, -9.6 * s); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = a * .9; ctx.lineWidth = 1.7 * s; ctx.beginPath(); for (const [dx, dy] of [[-6.4, -9.6], [0, -12.6], [6.4, -9.6]]) { ctx.moveTo(0, 0); ctx.lineTo(dx * s, dy * s); } ctx.stroke(); ctx.beginPath(); ctx.arc(0, .6 * s, 1.5 * s, 0, TAU); ctx.fill();
  /* la tinta, comida a trozos (del color del papel) */
  ctx.globalAlpha = a * .55; ctx.fillStyle = 'rgb(247,244,235)'; for (let i = 0; i < 16; i++) ctx.fillRect((hsh(i, 12.1) - .5) * 14 * s, -hsh(i, 14.3) * 13 * s, (.5 + hsh(i, 16.7) * 1.6) * s, .35 * s); ctx.restore(); T0(); }
function sceneTitulosNC(t) { T_TP = t; SOL.on = 0; const S = NCTTL, T = ttlTiemposNC(), k = insK(); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  /* la hoja, en el carro; la cabecera ya viene escrita; el título, tecla a tecla; con el ¡ding!, un salto de línea */
  const R = iniHojaNC(t, { titulo: true, y: -.05 * sm(seg(t, T.ding + .14, T.ding + .4)), a: 1,
    lineas: [{ txt: TTL_NC.CAB, fijo: true, px: 31 }, { txt: TTL_NC.LIN[0], ts: T.t1, px: TTL_NC.PX, gap: 1.25 }, { txt: TTL_NC.LIN[1], ts: T.t2, px: TTL_NC.PX, gap: 1.42 }] });
  const U2 = R && R.lineas && R.lineas[2] ? R.lineas[2] : { x: W * .3, y: H * .66, px: 100 * k }, xd = R ? R.x + R.w : W * .86;
  if (t >= T.ding && t < T.ding + .55) { const e = t - T.ding; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((.55 - e) / .2); ctx.fillStyle = 'rgb(206,60,56)'; ctx.font = `700 ${46 * k * (1 + .4 * Math.exp(-e * 10))}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¡ding!', xd - 150 * k, U2.y - e * 50 * k); ctx.restore(); T0(); }
  /* y, con el último golpe de la música, la firma */
  { const e = t - T.golpe; if (e >= 0) { const u = clamp(e / .09), sc = 1 + 1.4 * (1 - u) * (1 - u); ttlHuellaNC(xd - 170 * k, U2.y + U2.px * .7, 7.4 * k * sc, .3, u); } }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .4)); fadeTo('#000', seg(t, S.END - .55, S.END - .05)); }

/* =====================================================================
   EL BUZÓN · la Plaza Mayor de Almagre, domingo 14 de febrero, a las once: San Valentín
   Planos: la plaza entera, con el buzón y su cola · la cabina de Radio Medialuna: Lola, AL AIRE · un altavoz en su farola y, debajo, la cola,
   que escucha · el buzón, Severino y su sello · la cola: Teo echa su sobre; llega el alcalde con el suyo, que no cabe · el alcalde, el sobre,
   la ranura y Doña Clemencia, que se lo dobla · Fermín y su tarjeta (a su lado, grande: HOLA LINA · OTRA VEZ) · Fermín y Lina · Lina y Alba ·
   Lina: «Lleva en la máquina desde las seis».
   ===================================================================== */
/* Respecto al buzón (NCV.BUZON): ECHA, donde se pone quien echa su carta; FILA, los que esperan (a la izquierda). Severino, en NCV.NOTARIO,
   al otro lado. A la derecha del notario, los que ya han echado la suya o no se atreven: FER (Fermín, con su tarjeta en la mano), LINA y ALBA.
   SOBRE: cuántas veces más grande es el del alcalde. PASEAN: los que dan vida al fondo. La cola: Teo, Don Próspero, Doña Clemencia, Anselmo y Carmen */
const BUZ_NC = { ECHA: [-102, -8], FILA: [[-226, 0], [-356, -10], [-486, 4], [-616, -6]], FER: [50, 676], LINA: [200, 668], ALBA: [340, 660], SOBRE: 4.2,
  PASEAN: [['pipa', 760, 650, false], ['tito', 880, 664, true], ['valeria', 1010, 840, true], ['ines', -1330, 700, false], ['mateo', -1450, 716, true]],
  TARJETA: ['HOLA LINA', 'OTRA VEZ'] };
let BUZ_T_NC = null;
function buzTiemposNC() { if (BUZ_T_NC) return BUZ_T_NC; const S = NCPLZ, r2 = iniR2NC, C = iniSonNC('NCPLZ', 'cartas', []), entre = (a, b, def) => { const v = C.find(q => q >= a && q <= b); return v ?? def; }, ch = iniSonNC('NCPLZ', 'nocabe', null);
  const chocs = [].concat(ch ?? r2(S.nocabe - .35), iniSonNC('NCPLZ', 'nocabe2', ch == null || !Array.isArray(ch) ? r2(S.nocabe + .55) : [])), dobla = iniSonNC('NCPLZ', 'dobla', r2(S.doblala + .9)), teo = entre(S.buzon, chocs[0] - 1.2, r2(S.buzon + .5));
  return BUZ_T_NC = { sintonia: iniSonNC('NCPLZ', 'sintonia', r2(S.holi - 1.15)), sello: iniSonNC('NCPLZ', 'sello', r2(S.doyfeE - .1)), teo, ans: entre(teo + .6, chocs[0] - .5, r2(teo + 1)), chocs, dobla, alc: entre(dobla + .3, S.holalina + .5, r2(Math.max(dobla + .6, S.doblalaE + .15))), cab: r2(S.holi - .3), alt: r2(S.cierra + 1.28) }; }
/* ----- la utilería de reserva (si 20_valentin.js no está) ----- */
/* el buzón: rojo, de columna, con su ranura y un corazón blanco; da un saltito cuando traga una carta */
function buzBuzonNC(t, x, z, o = {}) { const e = t - (o.traga ?? -9), salto = e > 0 && e < .3 ? Math.sin(e / .3 * PI) * 4 : 0;
  iniEnNC(x, salto, z, {}, g => { g.fillStyle = 'rgba(30,26,36,.28)'; g.beginPath(); g.ellipse(0, salto + .5, 24, 5, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(120,24,30)'; g.fillRect(-19, -8, 38, 8); g.fillStyle = 'rgb(198,40,46)'; g.fillRect(-17, -100, 34, 93); g.beginPath(); g.ellipse(0, -100, 19, 11, 0, PI, TAU); g.fill(); g.fillRect(-19, -101, 38, 5);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(-14, -98, 5, 88); g.fillStyle = 'rgba(60,0,10,.25)'; g.fillRect(9, -98, 8, 90);
    g.fillStyle = 'rgb(40,14,18)'; g.fillRect(-12, -90, 24, 4.5); g.fillStyle = 'rgb(250,246,240)'; g.beginPath(); g.moveTo(0, -52); g.bezierCurveTo(-14, -62, -9, -76, 0, -68); g.bezierCurveTo(9, -76, 14, -62, 0, -52); g.fill(); }); }
/* un altavoz de bocina en lo alto de una farola; vib 0…1: suena */
function buzAltavozNC(t, x, y, z, lado, vib) { iniEnNC(x, y, z, { flip: lado < 0 }, g => { const v = vib > 0 ? Math.sin(t * 40) * .5 * vib : 0; g.fillStyle = 'rgb(70,74,84)'; g.fillRect(-3, -4, 8, 8); g.fillStyle = 'rgb(176,180,190)'; g.beginPath(); g.moveTo(4, -5); g.lineTo(26 + v, -15); g.lineTo(26 + v, 15); g.lineTo(4, 5); g.fill(); g.fillStyle = 'rgb(60,62,70)'; g.beginPath(); g.ellipse(26 + v, 0, 4, 15, 0, 0, TAU); g.fill();
    if (vib > 0) { g.strokeStyle = `rgba(255,120,170,${.8 * vib})`; g.lineWidth = 1.6; for (let i = 0; i < 3; i++) { const u = ((t * 1.6 + i / 3) % 1); g.globalAlpha = (1 - u) * vib; g.beginPath(); g.arc(30, 0, 12 + u * 40, -.7, .7); g.stroke(); } } }); }
/* un sobre: la base, en (x, altura y, z). o.k (tamaño: 1 = 16 × 11 cm; de 2,5 para arriba es el del alcalde: sobreGrandeNC), o.rot, o.corazon, o.consta (0…1: la marca de Severino), o.doblado (0…1: doblado en cuatro), o.a */
function buzSobreNC(x, y, z, o = {}) { const d = clamp(o.doblado ?? 0), k = o.k ?? 1;
  if (k > 2.5 && typeof sobreGrandeNC === 'function') return sobreGrandeNC(x, y, z, { ...o, k: k / 2.9 }); if (k <= 2.5 && typeof sobreNC === 'function') return sobreNC(x, y, z, o);
  iniEnNC(x, y, z, { k, rot: o.rot, a: o.a }, g => { const w = 16 * (1 - .52 * d), h = 11 * (1 - .46 * d); g.fillStyle = 'rgba(40,30,40,.25)'; g.fillRect(-w / 2 + .5, -h + .5, w, h); g.fillStyle = 'rgb(250,247,238)'; g.fillRect(-w / 2, -h, w, h); g.strokeStyle = 'rgba(120,110,120,.8)'; g.lineWidth = .28; g.strokeRect(-w / 2, -h, w, h);
    if (d < .5) { g.beginPath(); g.moveTo(-w / 2, -h); g.lineTo(0, -h * .42); g.lineTo(w / 2, -h); g.stroke(); } else { g.beginPath(); g.moveTo(0, -h); g.lineTo(0, 0); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.stroke(); }
    if (o.corazon) { g.fillStyle = 'rgb(220,50,70)'; g.beginPath(); g.moveTo(0, -1.6); g.bezierCurveTo(-3.4, -4, -2.2, -7.2, 0, -5.4); g.bezierCurveTo(2.2, -7.2, 3.4, -4, 0, -1.6); g.fill(); } }); }
/* la tarjeta de Fermín en su mano (pequeña) */
function buzTarjetaNC(x, y, z, o = {}) { if (typeof tarjetaLinaNC === 'function') return tarjetaLinaNC(x, y, z, o);
  iniEnNC(x, y, z, { rot: o.rot ?? .08, k: o.k }, g => { g.fillStyle = 'rgb(250,244,226)'; g.fillRect(-7, -9, 14, 9); g.strokeStyle = 'rgba(90,80,110,.8)'; g.lineWidth = .3; g.strokeRect(-7, -9, 14, 9); g.fillStyle = 'rgb(60,60,120)'; g.fillRect(-5, -7, 10, .8); g.fillRect(-3.5, -4.4, 7, .7); }); }
/* la tarjeta de Fermín, grande, en pantalla (el inserto): escrita a mano, HOLA LINA y, debajo, OTRA VEZ. o.a, o.x, o.y (0…1: su centro), o.w (ancho en
   px / k), o.rot, o.otra (0…1: la segunda línea). Es tarjetaLinaNC, pintada desde una cámara de frente; si no está, una de reserva */
function buzTarjetaPantNC(t, o = {}) { const a = clamp(o.a ?? 1); if (a <= .01) return; const k = insK(), w = (o.w ?? 560) * k, h = w * .64, ot = clamp(o.otra ?? 1), cx = (o.x ?? .28) * W, cy = (o.y ?? .58) * H + (1 - a) * 30 * k, rot = o.rot ?? -.05;
  if (typeof tarjetaLinaNC === 'function') { const c0 = { x: CAM.x, y: CAM.y, z: CAM.z, zoom: CAM.zoom, tx: CAM.tx, ty: CAM.ty }; camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 });
    /* (a z = FOC, un cm del mundo es una unidad de pantalla: la tarjeta, de 16 × 11, con la base en su borde de abajo) */
    const kk = w / (16 * U), dy = 5.5 * kk * U; tarjetaLinaNC((cx - W / 2 - SHX + Math.sin(rot) * dy) / U, -(cy - H / 2 - SHY + Math.cos(rot) * dy) / U, FOC, { k: kk, rot, a, otra: ot }); camSet(c0); return; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(20,14,20,.4)'; ctx.fillRect(-w / 2 + 10 * k, -h / 2 + 12 * k, w, h); ctx.fillStyle = 'rgb(251,246,230)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(46,52,128)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w * .2}px "Caveat", cursive`; ctx.fillText(BUZ_NC.TARJETA[0], -w * .01, -h * .15);
  if (ot > 0) { ctx.globalAlpha = a * ot; ctx.font = `700 ${w * .13}px "Caveat", cursive`; ctx.fillText(BUZ_NC.TARJETA[1], w * .08, h * .21); }
  ctx.restore(); T0(); }
/* el sello de Severino, en su ala */
function buzSelloNC(x, y, z, o = {}) { if (typeof selloNC === 'function') return selloNC(x, y, z, o); iniEnNC(x, (y || 0) + (o.sube ?? 0), z, { rot: o.rot }, g => { g.fillStyle = 'rgb(96,60,40)'; g.fillRect(-1.6, -9, 3.2, 6); g.beginPath(); g.arc(0, -9.5, 2.6, 0, TAU); g.fill(); g.fillStyle = 'rgb(54,40,60)'; g.fillRect(-4, -3, 8, 3); }); }
/* la plaza: plazaNC (20_valentin.js) o, de reserva, la de «Roscón Royale» sin fiesta, con un buzón y dos altavoces sencillos */
function buzPlazaNC(t, o) { if (typeof plazaNC === 'function') return plazaNC(t, { hora: 'manana', ...o });
  plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: o.hour ?? 11, night: 0, fx: o.fx, items: put_ => { const [bx, bz] = NCV.BUZON;
    put_(bz, () => buzBuzonNC(t, bx, bz, { traga: o.traga })); for (const [ax, ay, az] of NCV.ALTAVOCES) put_(az - 2, () => buzAltavozNC(t, ax, ay, az, ax < 0 ? 1 : -1, o.suena ?? 0)); if (o.items) o.items(put_, t); } }); }
/* LA CABINA DE RADIO MEDIALUNA: Lola, en su taburete, con cascos, al aire */
function buzCabinaNC(t, T) { const S = NCPLZ, wide = cEnc(0, 620, 1.05, -120, 40, 50, -150), lola = cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 }), tL = S.holi + 1.25;
  camSet(planoTP(t, [[T.cab, torLentoMN(wide, T.cab, tL, 1.05)], [tL, torLentoMN(lola, tL, T.alt, 1.04)]])); fill('#120c14');
  const f = { phones: true, happy: true }, bote = Math.abs(Math.sin((t - S.holi) * 7)) * 2.4 * pulsoTP(t, S.holi, S.holi + .9, .1, .3),
    pone = put_ => { put_(CB.SEAT.z + 2, () => { if (typeof stool === 'function') stool(CB.SEAT.x, CB.SEAT.z + 4, 46); }); vecTP(put_, t, 'lola', f, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y + bote, shadow: false }); };
  /* (cabinaNC, la de la noche, trae siempre el saco del buzón o las cartas ya leídas: a las once todavía no hay ni lo uno ni lo otro) */
  cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: pone });
  postFx(t, { tone: [255, 226, 240], vig: .5 }); POS.lola = t < tL ? 0 : H; }
function sceneBuzonNC(t) { T_TP = t; SOL.on = 0; const S = NCPLZ, Q = BUZ_NC, T = buzTiemposNC(), A = S.A, [BX, BZ] = NCV.BUZON, [NX, NZ] = NCV.NOTARIO, P = ([dx, dz]) => [BX + dx, BZ + dz], E = P(Q.ECHA), F = Q.FILA.map(P), [fx, fz] = Q.FER, [lx, lz] = Q.LINA, [ax, az] = Q.ALBA;
  if (t >= T.cab && t < T.alt) { buzCabinaNC(t, T); return; }
  /* ----- la cola: Teo echa la suya y se va por detrás del buzón, entre el notario y la fuente; lo mismo Anselmo; el alcalde y Doña Clemencia avanzan; la última, Carmen ----- */
  const tC = T.alc + .55, sale = t0 => [[t0 + .85, BX + 5, BZ + 90], [t0 + 1.35, BX + 100, BZ + 92], [t0 + 3.9, 500, 765], [t0 + 6.4, 1250, 800]], TEO = rutaCB(t, [[T.teo + .25, ...E], ...sale(T.teo + .25)]),
    ANS = rutaCB(t, [[T.teo + .3, ...F[0]], [T.teo + .8, ...E], [T.ans + .12, ...E], ...sale(T.ans + .12)]),
    PRO = rutaCB(t, [[T.teo + .35, ...F[1]], [T.teo + 1.0, ...F[0]], [T.ans + .12, ...F[0]], [T.ans + .6, ...E], [tC, ...E], [tC + 1.5, BX - 190, BZ + 130], [tC + 6, -1000, 860]]),
    CLE = rutaCB(t, [[T.teo + .5, ...F[2]], [T.teo + 1.3, ...F[1]], [T.ans + .3, ...F[1]], [T.ans + 1.0, ...F[0]], [T.dobla - .45, ...F[0]], [T.dobla - .05, E[0] - 96, E[1] + 4], [tC + .15, E[0] - 96, E[1] + 4], [tC + 1.7, BX - 300, BZ + 140], [tC + 6.2, -1110, 870]]),
    CAR = rutaCB(t, [[T.teo + .65, ...F[3]], [T.teo + 1.5, ...F[2]], [T.ans + .45, ...F[2]], [T.ans + 1.2, ...F[1]], [tC + .6, ...F[1]], [tC + 1.8, ...F[0]]]);
  /* el sobre de Teo: en su mano; a la ranura; dentro */
  const RAN = 78, s1 = sm(seg(t, T.sello - 1.55, T.sello - .95)), su = seg(t, T.teo - .34, T.teo), teoSobre = t < T.teo ? [lerp(lerp(E[0] + 26, BX - 2, s1), BX, sm(su)), lerp(lerp(40, 112, s1), RAN - 4, sm(su)) + Math.sin(s1 * PI) * 10, BZ - 4, 1 - .5 * su * su] : null,
    sa = seg(t, T.ans - .3, T.ans), ansSobre = t < T.ans ? [lerp(ANS.x + 22, BX, sm(sa)), lerp(30, RAN - 4, sm(sa)), lerp(ANS.z - 3, BZ - 4, sm(sa)), 1 - .5 * sa * sa] : null;
  /* Severino: da un paso hasta el buzón, levanta el sello y ¡pam!: CONSTA, en el sobre de Teo */
  const SEV = rutaCB(t, [[T.sello - 1.3, NX, NZ], [T.sello - .85, NX - 42, NZ], [T.sello + .55, NX - 42, NZ], [T.sello + 1.15, NX, NZ]]), sv1 = sm(seg(t, T.sello - .8, T.sello - .3)) * (1 - sm(seg(t, T.sello + .3, T.sello + .8))), baja = seg(t, T.sello - .1, T.sello), sy = Math.sin(seg(t, T.sello, T.sello + .25) * PI) * 2.5;
  /* el sobre del alcalde: por delante, a dos alas; contra la ranura (choc, choc); Doña Clemencia se lo dobla; dentro */
  const enE = PRO.x >= E[0] - 1 && t < tC, empuje = T.chocs.reduce((s, c) => { const e = t - c; return s + (e > -.16 && e < 0 ? -9 * (1 + e / .16) : e >= 0 && e < .5 ? 7 * Math.exp(-e * 9) * Math.cos(e * 22) - 9 * Math.exp(-e * 30) : 0); }, 0) + (t > T.chocs[0] && t < T.dobla - .2 ? Math.max(0, Math.sin((t - T.chocs[0]) * 9.4)) * 3 : 0),
    dob = sm(seg(t, T.dobla, T.dobla + .28)) * .5 + sm(seg(t, T.dobla + .36, T.dobla + .64)) * .5, mete = seg(t, T.alc - .3, T.alc), sk = Q.SOBRE * (1 - .1 * dob),
    sgx = lerp(PRO.x + 52 + (enE ? empuje : 0) + 12 * dob, BX, sm(mete)), sgy = lerp(lerp(54, 64, dob), RAN - 6, sm(mete)) + (PRO.mueve ? Math.abs(Math.sin(t * 9)) * 2 : 0), haySobre = t < T.alc;
  /* a quién mira cada uno */
  const oyen = win(t, T.alt - .1, S.cierraE + .2), fMiraL = win(t, S.holalina - .5, S.END), traga = t >= T.alc ? T.alc : t >= T.ans ? T.ans : T.teo;   /* (para el buzón de reserva) */
  /* ----- las cámaras ----- */
  const gen = cEnc(0, 1000, .62, -420, 40, -900, -260), alt = cEnc(BX - 419, 650, 1.9, -165, 0, 60, -150), notario = cEnc(BX + 35, BZ, 4.0, -62, 70, 250, -95), cola = cEnc(BX - 40, BZ, 3.2, -95, 60, 200, -120), choca = cEnc(BX - 80, BZ, 3.4, -100, 50, 220, -125),
    fer = cuTP('fermin', fx, fz, 1.4, { dx: -18 }), dosFL = cEnc((fx + lx) / 2, 672, 4.8, -34, 70, 330, -58), dosLA = cEnc((lx + ax) / 2, 664, 4.8, -34, 70, 330, -58), linC = cuTP('lina', lx, lz, 1.4, { dx: -3 });
  camSet(planoTP(t, [[A, torLentoMN(gen, A, T.cab, 1.06)], [T.alt, torLentoMN(alt, T.alt, S.cierraE, 1.03)], [S.doyfe - .15, torLentoMN(notario, S.doyfe, S.doyfeE, 1.05)], [S.buzon - .1, cola], [S.nocabe - .12, torLentoMN(choca, S.nocabe, T.alc, 1.05)],
    [S.holalina - .15, torLentoMN(fer, S.holalina, S.holalinaE, 1.04)], [S.laprimera - .14, torLentoMN(dosFL, S.laprimera, S.laprimeraE, 1.04)], [S.eljefe - .14, torLentoMN(dosLA, S.eljefe, S.eljefeE, 1.03)], [S.lamaquina - .12, torLentoMN(linC, S.lamaquina, S.END, 1.07)]]));
  fill('#000');
  buzPlazaNC(t, { traga, hour: 11 + (t - A) / 3600, suena: pulsoTP(t, S.holi, S.cierraE, .2, .3), buzon: { traga: [T.teo, T.ans, T.alc] }, velador: { sombrilla: false }, parada: true, bus: null, items: put_ => {
    /* Severino, notario del buzón, con su sello: lo levanta al dar fe */
    vecTP(put_, t, 'severino', { happy: t >= T.sello - .9 && t < T.sello + 1.2, ...(SEV.mueve ? andarTP(t, .2) : {}) }, SEV.x, SEV.z, { flip: true, y: sy });
    put_(BZ - 6, () => buzSelloNC(lerp(SEV.x - 36, BX + 1, sv1), lerp(24, 123, sv1) + sy, BZ - 6, { sube: 15 * sv1 * (1 - baja * baja), rot: -.25 * sv1 * (1 - baja) }));
    /* la cola */
    if (TEO.x < 1245) vecTP(put_, t, 'teo', { happy: true, ...(TEO.mueve ? andarTP(t, .24) : {}) }, TEO.x, TEO.z, { flip: oyen && !TEO.mueve, y: TEO.mueve ? Math.abs(Math.sin(t * 8)) * 1.5 : 0, });
    if (teoSobre) put_(Math.min(E[1], BZ) - 12, () => buzSobreNC(teoSobre[0], teoSobre[1], teoSobre[2], { corazon: true, rot: -.05 * (1 - s1), consta: t >= T.sello ? 1 : 0, k: teoSobre[3] }));
    if (PRO.x > -990) alcaldeNC(put_, t, { happy: t < T.chocs[0] - .2 || t >= T.dobla + .7, wide: win(t, T.chocs[0], S.nocabe - .1), sad: win(t, S.nocabeE - .2, T.dobla + .2), ...(PRO.mueve ? andarTP(t, .3) : {}) }, PRO.x, PRO.z, { flip: (oyen && !PRO.mueve) || t >= tC, y: PRO.mueve ? Math.abs(Math.sin(t * 7)) * 1.5 : 0 });
    if (haySobre) put_(PRO.z - 6, () => buzSobreNC(sgx, sgy, lerp(PRO.z - 6, BZ - 3, sm(mete)), { k: sk * (1 - .45 * sm(mete)), doblado: dob, corazon: true, rot: enE ? -.03 + empuje * .006 : -.05 }));
    if (CLE.x > -1100) vecTP(put_, t, 'clemencia', { happy: t >= S.doblala - .2, ...(CLE.mueve ? andarTP(t, .3) : {}) }, CLE.x, CLE.z, { flip: (oyen && !CLE.mueve) || t >= tC + .15, y: CLE.mueve ? Math.abs(Math.sin(t * 7 + 1)) * 1.5 : win(t, T.dobla, T.dobla + .64) ? Math.abs(Math.sin((t - T.dobla) / .32 * PI)) * 3 : 0 });
    if (ANS.x < 1245) vecTP(put_, t, 'anselmo', { happy: t >= T.ans, ...(ANS.mueve ? andarTP(t, .22) : {}) }, ANS.x, ANS.z, { flip: oyen && !ANS.mueve, y: ANS.mueve ? Math.abs(Math.sin(t * 9)) * 1.5 : 0, after: () => { if (ansSobre) buzSobreNC(ansSobre[0], ansSobre[1], ansSobre[2], { rot: .1 * (1 - sa), consta: 1, k: ansSobre[3] }); } });
    vecTP(put_, t, 'carmen', { happy: true, wide: win(t, T.chocs[0], T.dobla), ...(CAR.mueve ? andarTP(t, .3) : {}) }, CAR.x, CAR.z, { flip: oyen && !CAR.mueve, after: () => buzSobreNC(CAR.x + 15, 30, CAR.z - 3, { rot: -.08, corazon: true, consta: 1 }) });
    /* los que ya han echado la suya o no se atreven: Fermín, con su tarjeta; Lina y Alba */
    vecTP(put_, t, 'fermin', { blush: win(t, S.holalina + 1.9, S.END), happy: win(t, S.laprimera + .8, S.END), wide: win(t, T.chocs[0], S.nocabe + .6) }, fx, fz, { flip: !fMiraL, after: () => buzTarjetaNC(fx + (fMiraL ? 15 : -15), 22 + 5 * pulsoTP(t, S.holalina - .2, S.holalinaE, .25, .4), fz - 3, { rot: fMiraL ? .1 : -.1 }) });
    iniLinaNC(put_, t, { happy: win(t, S.laprimera - .3, S.eljefe + .3) || t < S.buzon, wide: win(t, T.chocs[0], S.nocabe + .6), sad: t >= S.lamaquina - .25 }, lx, lz, { flip: t < S.eljefe - .2 || t >= S.lamaquinaE + .1 });
    albaNC(put_, t, { wide: win(t, T.chocs[0], S.nocabe + .6), sad: t >= S.lamaquina + .9 }, ax, az, { flip: true });
    /* los que pasan el domingo en la plaza */
    Q.PASEAN.forEach(([id, x, z, flip], i) => vecTP(put_, t, id, { happy: true }, x, z, { flip: oyen ? x > BX : flip, y: id === 'pipa' || id === 'tito' ? Math.abs(Math.sin(t * 5 + i)) * 2.5 * pulsoTP(t, A, S.holi, .1, .3) : 0, after: i < 2 ? () => buzSobreNC(x + (flip ? -13 : 13), 26, z - 3, { rot: .1, corazon: i === 0 }) : null }));
    /* los golpes */
    put_(-300, () => { T.chocs.forEach(c => { if (t >= c && t < c + .4) ono('¡toc!', t, c, BX - 4, 118, BZ - 6, '#fff3c4', .4); }); if (t >= T.alc && t < T.alc + .4) ono('¡flop!', t, T.alc, BX + 4, 122, BZ - 6, '#ffd0dc', .4); for (const c of [T.teo, T.ans]) if (t >= c && t < c + .35) ono('flop', t, c, BX + 4, 118, BZ - 6, '#ffd0dc', .35); if (t >= T.sello && t < T.sello + .45) ono('¡pam!', t, T.sello, BX + 44, 126, BZ - 8, '#d8c4ff', .45); });
  }, fx: () => {} });
  postFx(t, typeof tonoPlazaNC === 'function' ? tonoPlazaNC('manana') : { tone: [255, 250, 238], vig: .4 });
  /* la tarjeta de Fermín, grande, a su lado: HOLA LINA; y, cuando lo dice, OTRA VEZ */
  { const a = pulsoTP(t, S.holalina + .25, S.holalinaE + .12, .2, .15); buzTarjetaPantNC(t, { a, x: .245, y: .6, w: 530, otra: seg(t, S.holalina + 1.95, S.holalina + 2.25) }); }
  /* la caja de diálogo: abajo mientras dura el rótulo de la hora; arriba cuando habla Lola por los altavoces */
  if (t < S.holi) POS.lola = 0; else if (t >= T.alt && t < S.doyfe - .15) POS.lola = H;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .7, S.END - .06)); }

/* =====================================================================
   DOS CINTAS · A.L.M.A., domingo, a mediodía
   Planos: la montaña de bolas de papel y, detrás, un sombrero que sube y baja · Ramiro, a la máquina, tecleando con el pico · LA HOJA: «Rosa: »…
   (la duda)… «Cuac.» ¡ding! · la mesa, Lina, Alba y la Tetera (y, a un lado, tres hojas desarrugadas: en todas pone lo mismo) · Lina y Alba ·
   Ramiro · la Tetera · Ramiro: «...Algo nuevo»: otra hoja · LA HOJA, de carrerilla: «Rosa: Cuac.»; la saca · la arruga y a la montaña · la
   puerta: Rosa, con una caja de la cocina · Rosa y Ramiro · Ramiro: «...Cuac.» · ROSA: «Y hoy no vale cuac, Lagos.» · los dos: deja la caja
   en la mesa, le endereza el sombrero, se miran, y se va · Ramiro: «Me voy al estanque» · se baja de la silla y sale.
   ===================================================================== */
/* PUERTA: la de la calle, en la pared izquierda (la de «Operación Tóner»); MAQ: la máquina, respecto al centro de la mesa (las teclas quedan a su
   izquierda: ahí pica Ramiro); ROSA2: adónde se acerca Rosa para enderezarle el sombrero (respecto a Ramiro); CAJA: dónde deja la caja, en el
   tablero (respecto a la mesa); CAE: dónde cae la bola, en lo alto de la montaña (respecto a la mesa: [dx, altura, dz]) */
const MAQ_NC = { PUERTA: { z0: 385, z1: 475, h: 204 }, MAQ: [22, 12], ROSA2: [-88, 4], CAJA: [-48, -22], CAE: [-88, 62, -55], TXT: 'Rosa: Cuac.', HOJAS: 3 };
let MAQ_T_NC = null;
function maqTiemposNC() { if (MAQ_T_NC) return MAQ_T_NC; const S = NCALM, r2 = iniR2NC, txt = iniSonNC('NCALM', 'texto', MAQ_NC.TXT), n = [...txt].length, ult = L => L[L.length - 1];
  const h1 = iniTeclasNC(txt, iniSonNC('NCALM', 'hoja1', null), S.maquina + .3, .22), h2 = iniTeclasNC(txt, iniSonNC('NCALM', 'hoja2', null), S.clac + .2, .125), D = iniSonNC('NCALM', 'dings', []), d1 = D[0] ?? r2(ult(h1) + .24), d2 = D[1] ?? r2(ult(h2) + .2);
  return MAQ_T_NC = { txt, n, h1, h2, d1, d2, otra: iniSonNC('NCALM', 'otraHoja', r2(S.clac - .25)), saca: iniSonNC('NCALM', 'saca', r2(d2 + .2)), bola: iniSonNC('NCALM', 'bola', r2(d2 + .42)), tira: iniSonNC('NCALM', 'tira', r2(d2 + .9)), puerta: iniSonNC('NCALM', 'puerta', r2(S.rosa + .25)),
    sombrero: iniSonNC('NCALM', 'sombrero', r2(S.sombrero + .5)), seVa: iniSonNC('NCALM', 'seVa', r2(S.sombrero + 1.9)), baja: r2(S.alestanqueE - .5) }; }
/* la puerta de la calle: ab = 0 cerrada … 1 abierta (la hoja gira hacia dentro); fuera, el mediodía */
function maqPuertaNC(t, ab) { const D = MAQ_NC.PUERTA, x = AL.X0 + .7, P = pts => poly3(pts.map(([y, z]) => [x, y, z])); if (D.z0 - CAM.z < 40) return;
  { const R = P([[-D.h - 8, D.z0 - 8], [-D.h - 8, D.z1 + 8], [0, D.z1 + 8], [0, D.z0 - 8]]); if (R) { ctx.fillStyle = 'rgb(52,40,34)'; ctx.fill(R); } }
  if (ab > .02) { const a = PJ(x, -D.h, D.z0), b = PJ(x, 0, D.z1), R = P([[-D.h, D.z0], [-D.h, D.z1], [0, D.z1], [0, D.z0]]); if (R) { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(176,208,238)'); g.addColorStop(.55, 'rgb(246,234,206)'); g.addColorStop(.7, 'rgb(226,206,172)'); g.addColorStop(1, 'rgb(190,170,140)'); ctx.fillStyle = g; ctx.fill(R); }
    /* el sol de la calle, que entra por el suelo */
    const F = poly3([[x, -.5, D.z0], [x, -.5, D.z1], [x + 440 * ab, -.5, D.z1 + 90], [x + 470 * ab, -.5, D.z0 - 10]]); if (F) { const p0 = PJ(x, 0, D.z0), p1 = PJ(x + 460, 0, D.z0), g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, `rgba(255,238,200,${.55 * ab})`); g.addColorStop(1, 'rgba(255,238,200,0)'); ctx.fillStyle = g; ctx.fill(F); } }
  /* la hoja: de chapa verde, con su travesaño y su tirador; las bisagras, al fondo */
  { const an = clamp(ab) * 1.25, w = D.z1 - D.z0, ex = x + Math.sin(an) * w, ez = D.z1 - Math.cos(an) * w, R = poly3([[x, -D.h, D.z1], [ex, -D.h, ez], [ex, 0, ez], [x, 0, D.z1]]); if (R) { ctx.fillStyle = 'rgb(74,96,88)'; ctx.fill(R); ctx.strokeStyle = 'rgba(24,30,28,.9)'; ctx.lineWidth = Math.max(1 / U, 1.4 * PS(D.z1)); ctx.stroke(R);
      const m = poly3([[lerp(x, ex, .1), -D.h * .56, lerp(D.z1, ez, .1)], [lerp(x, ex, .9), -D.h * .56, lerp(D.z1, ez, .9)], [lerp(x, ex, .9), -D.h * .5, lerp(D.z1, ez, .9)], [lerp(x, ex, .1), -D.h * .5, lerp(D.z1, ez, .1)]]); if (m) { ctx.fillStyle = 'rgb(56,74,68)'; ctx.fill(m); }
      const h = PJ(lerp(x, ex, .84), -96, lerp(D.z1, ez, .84)), s2 = PS(D.z0); ctx.fillStyle = 'rgb(196,186,150)'; ctx.fillRect(h[0] - 2 * s2, h[1] - 5 * s2, 4 * s2, 10 * s2); } } }
/* la caja que trae Rosa de la cocina: de cartón, con su cinta y las letras de la casa. La base, en (x, altura y, z) */
function maqCajaNC(x, y, z) { iniEnNC(x, y, z, {}, g => { g.fillStyle = 'rgba(30,24,30,.25)'; g.fillRect(-12.4, -1, 26, 2); g.fillStyle = 'rgb(196,150,98)'; g.fillRect(-13, -15, 26, 15); g.fillStyle = 'rgb(214,170,116)'; g.fillRect(-13, -15, 26, 3.4); g.fillStyle = 'rgb(160,116,72)'; g.fillRect(-13, -1.6, 26, 1.6); g.fillStyle = 'rgba(236,222,190,.85)'; g.fillRect(-2.2, -15, 4.4, 15);
    g.fillStyle = 'rgb(150,50,44)'; g.font = '700 4.6px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', -7.6, -6.6); g.fillText('B', 7.6, -6.6); g.strokeStyle = 'rgba(110,76,44,.8)'; g.lineWidth = .3; g.strokeRect(-13, -15, 26, 15); }); }
/* la máquina y las bolas de reserva (si 20_valentin.js no está) */
function maqMaquinaNC(x, y, z, o = {}) { iniEnNC(x, y, z, {}, g => { const h = clamp(o.hoja ?? .5); g.fillStyle = 'rgb(246,242,232)'; g.fillRect(4, -18 - 20 * h, 13, 20 * h + 4); g.fillStyle = 'rgb(26,26,30)'; g.beginPath(); g.moveTo(-17, 0); g.lineTo(-17, -5); g.lineTo(-4, -13); g.lineTo(17, -13); g.lineTo(17, 0); g.fill(); g.fillStyle = 'rgb(50,50,58)'; g.fillRect(0, -18, 18, 6);
    g.fillStyle = 'rgb(210,210,216)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(-15 + i * 3.2 + j, -5.6 - j * 2.2, .9, 0, TAU); g.fill(); } }); }
function maqBolaNC(x, y, z, o = {}) { if (typeof bolaPapelNC === 'function') return bolaPapelNC(x, y, z, o); const V = o.vuela; if (V) { const u = (T_TP - V.t0) / (V.dur ?? .75); if (u < 0) return; if (u < 1) { x = lerp(V.de[0], V.a[0], u); z = lerp(V.de[2], V.a[2], u); y = lerp(V.de[1], V.a[1], u) + (V.alto ?? 38) * 4 * u * (1 - u); } else [x, y, z] = V.a; }
  iniEnNC(x, y, z, { k: o.k }, g => { g.fillStyle = 'rgb(240,236,226)'; g.beginPath(); g.arc(0, -3.7, 3.7, 0, TAU); g.fill(); g.strokeStyle = 'rgba(120,112,104,.7)'; g.lineWidth = .35; g.beginPath(); g.moveTo(-2.4, -4.6); g.lineTo(0, -2.6); g.lineTo(2.2, -5); g.moveTo(-1, -6.4); g.lineTo(.8, -4.4); g.stroke(); }); }
/* el decorado: almaNC (20_valentin.js: la máquina, la montaña, las cintas) o, de reserva, A.L.M.A. de día con una máquina y unas bolas sencillas */
function maqAlmaNC(t, o) { const [mx, mz] = NCV.ALMA.mesa, top = NCV.ALMA.alto ?? 50; if (typeof almaNC === 'function') return almaNC(t, { hora: 'mediodia', bolas: 1, cintas: true, papelera: true, ...o });
  drawAlma(t, { mode: 'dia', board: 0, hour: 12.03, lamps: 0, sign: true, tables: true, cellOpen: 1, fx: o.fx, items: put_ => {
    for (let i = 0; i < 70; i++) { const en = i < 46, dx = en ? -92 + (hsh(i, 1.1) + hsh(i, 2.2) - 1) * 70 : (hsh(i, 3.3) - .5) * 520, dz = en ? -54 + (hsh(i, 4.4) - .5) * 40 : -150 + hsh(i, 5.5) * 110, y = en ? Math.max(0, 54 - Math.abs(dx + 92) * 1.1) * hsh(i, 6.6) : 0; put_(mz + dz, () => maqBolaNC(mx + dx, y, mz + dz, {})); }
    put_(AL.T1.z - AL.T1.d / 2 - 1, () => maqMaquinaNC(o.maquina.x, top, o.maquina.z, o.maquina)); if (o.items) o.items(put_, t); } }); }
/* RAMIRO A LA MÁQUINA: ramiroTeclaNC (10_registro.js), con el pico justo encima de las teclas (tx, ty); de reserva, el de siempre, que cabecea */
function maqRamiroNC(put_, t, tx, ty, z, o) { if (typeof ramiroTeclaNC === 'function') { const R0 = ramiroTeclaNC(() => {}, t, 0, z, { ...o, y: 30 }), ax = Math.abs(R0.tecla[0]); return ramiroTeclaNC(put_, t, tx - ax - 1.5, z, { ...o, y: 30 + (ty + 2.5 - R0.tecla[1]) }); }
  const d = t - iniUltNC(t, o.teclas || []), pic = d >= 0 && d < .1 ? 1 - d / .1 : 0; iniRamiroNC(put_, t, tx - 18, z, { y: 30 - 3 * pic, f: o.f, flip: o.flip }); return { pico: [tx - 2, 64, z], y: 30 }; }
/* tres hojas de las de la montaña, desarrugadas, en pantalla: en todas pone lo mismo. a: 0…1; cx, cy: su centro (0…1) */
function maqHojasPantNC(t, t0, a, cx = .2, cy = .5) { if (a <= .01) return; const k = insK(), w = 318 * k, h = 420 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  for (let i = 0; i < MAQ_NC.HOJAS; i++) { const u = sm(seg(t, t0 + i * .22, t0 + i * .22 + .22)); if (u <= 0) continue; const rot = [-.07, .035, -.02][i % 3] + (1 - u) * .25, x = W * cx + (i - 1) * 62 * k, y = H * cy + (i - 1) * 104 * k + (1 - u) * 160 * k;
    ctx.save(); ctx.globalAlpha = a * clamp(u * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(16,12,18,.4)'; ctx.fillRect(-w / 2 + 9 * k, -h / 2 + 11 * k, w, h); ctx.fillStyle = `rgb(${246 - i * 3},${242 - i * 3},${232 - i * 2})`; ctx.fillRect(-w / 2, -h / 2, w, h);
    /* las arrugas: quebradas claras y oscuras, y dos esquinas dobladas */
    ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); ctx.lineWidth = Math.max(1, 1.4 * k); for (let j = 0; j < 15; j++) { let px = (hsh(j + i * 20, 1.3) - .5) * w, py = (hsh(j + i * 20, 2.7) - .5) * h; ctx.strokeStyle = j % 2 ? 'rgba(120,108,96,.3)' : 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(px, py); for (let q = 0; q < 3; q++) { px += (hsh(j * 3 + q + i * 9, 4.1) - .5) * w * .5; py += (hsh(j * 3 + q + i * 9, 5.9) - .5) * h * .4; ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.fillStyle = 'rgba(120,108,96,.1)'; ctx.beginPath(); ctx.moveTo(w / 2, -h / 2); ctx.lineTo(w * .2, -h / 2); ctx.lineTo(w / 2, -h * .25); ctx.fill(); ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w * .05, h / 2); ctx.lineTo(w / 2, -h * .1); ctx.fill(); ctx.restore();
    /* a máquina, arriba: lo de siempre */
    ctx.font = `700 ${34 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; [...MAQ_NC.TXT].forEach((ch, j) => { ctx.fillStyle = `rgba(30,26,36,${.74 + .26 * hsh(j + i * 7, 3.3)})`; ctx.fillText(ch, -w / 2 + 34 * k + j * 20.6 * k, -h / 2 + 56 * k + (hsh(j + i * 5, 6.1) - .5) * 3 * k + Math.sin(j * .9 + i) * 2.4 * k); });
    ctx.restore(); }
  ctx.restore(); T0(); }
function sceneMaquinaNC(t) { T_TP = t; SOL.on = 1; const S = NCALM, Q = MAQ_NC, T = maqTiemposNC(), A = S.A, N = NCV.ALMA, [mx, mz] = N.mesa, top = N.alto ?? 50, [rx0, rz] = N.ramiro, [tx, tz] = N.tetera, [lx, lz] = N.lina, [ax, az] = N.alba, [ox, oz] = N.rosa,
    MX = mx + Q.MAQ[0], MZ = mz + Q.MAQ[1], KX = MX - 13.5, KY = top + 8, rx = KX - 17, zMesa = AL.T1.z - AL.T1.d / 2 - 1, CAE = [mx + Q.CAE[0], Q.CAE[1], mz + Q.CAE[2]], CJ = [mx + Q.CAJA[0], top, mz + Q.CAJA[1]], R2 = [rx + Q.ROSA2[0], rz + Q.ROSA2[1]];
  /* ----- la máquina: la primera hoja (con su duda), la segunda (de carrerilla), y fuera ----- */
  const n1 = iniCuantosNC(t, T.h1), n2 = iniCuantosNC(t, T.h2), dos = t >= T.otra, quita = sm(seg(t, T.otra - .32, T.otra - .16)), mete = sm(seg(t, T.otra - .12, T.otra + .2)), saca = sm(seg(t, T.saca, T.saca + .14)),
    hoja = dos ? lerp(.34, .56, n2 / T.n) * mete * (1 - saca) : lerp(.42, .62, n1 / T.n) * (1 - quita), carro = dos ? n2 / T.n * (1 - sm(seg(t, T.d2 + .05, T.d2 + .3))) : n1 / T.n * (1 - sm(seg(t, T.d1 + .16, T.d1 + .42))), texto = T.txt.slice(0, dos ? n2 : n1), teclas = T.h1.concat(T.h2),
    tecleando = (t >= T.h1[0] - .3 && t < T.d1 + .5) || (t >= T.h2[0] - .3 && t < T.saca);
  /* lo harto que está: se le va torciendo el sombrero; Rosa se lo endereza */
  const harto = t >= T.sombrero ? .5 * (1 - seg(t, T.sombrero, T.sombrero + .12)) : t >= T.d2 ? 1 : t >= T.d1 ? .58 : .5 + .06 * seg(t, A, T.d1);
  /* ----- Rosa: entra con la caja; la deja en la mesa; le endereza el sombrero; se miran; y se va ----- */
  const tAc = S.sombrero - .1, RO = rutaCB(t, [[T.puerta + .12, AL.X0 + 16, 430], [S.alasnueve - .1, ox, oz], [tAc, ox, oz], [tAc + .45, ...R2], [T.seVa, ...R2], [T.seVa + 2.1, AL.X0 + 16, 430]]), hayRosa = t >= T.puerta + .12 && t < T.seVa + 2.1, deja = sm(seg(t, tAc + .25, tAc + .55)),
    abre = Math.max(sm(seg(t, T.puerta, T.puerta + .3)) - sm(seg(t, T.puerta + .75, T.puerta + 1.15)), sm(seg(t, T.seVa + 1.4, T.seVa + 1.75)) - sm(seg(t, T.seVa + 2.1, T.seVa + 2.45)), sm(seg(t, S.END - .9, S.END - .5))), miraR = hayRosa && t >= T.puerta + .25,
    toque = t >= T.sombrero - .12 && t < T.sombrero + .1 ? Math.sin((t - T.sombrero + .12) / .22 * PI) : 0;
  /* ----- Ramiro: en su silla; al final se baja de un salto y sale andando ----- */
  const bj = seg(t, T.baja, T.baja + .42), enSilla = t < T.baja, anda = Math.max(0, t - T.baja - .42), sx = lerp(rx, rx - 90, sm(bj)) - anda * 155, sz = rz - anda * 46, hablaRam = win(t, S.ensaye - .1, S.ensayeE) || win(t, S.algonuevo - .1, S.algonuevoE);
  /* la hoja que saca, la bola que hace con ella y adónde va a parar */
  let PICO = [KX - 2, KY + 9, rz];
  /* ----- las cámaras ----- */
  const montana = cEnc(mx - 70, mz - 10, 4.6, -40, 80, 150, -70), entra = cEnc(mx - 215, 540, 3.0, -58, 50, 80, -120), somC = cEnc(rx - 40, rz - 2, 6.2, -74, 20, 300, -170), ramC = cuTP('ramiro', rx + 6, rz, 1.2, { y: 38, d: 250 }), tres = cEnc(190, 560, 2.6, -70, 60, 80, -100), linC = cuTP('lina', lx, lz, 1.0, { d: 260, dx: 40 }),
    tetC = cuTP('tetera', tx, tz, 1.2, { y: 82, d: 300, dx: 60 }), dosC = cEnc(mx - 80, 590, 3.9, -66, 0, 240, -160), finC = cEnc(mx - 120, 590, 3.9, -66, 0, 240, -160), rosC = cEnc(ox - 20, oz, 8.5, -40, 80, oz - 290, -60);
  const tM = S.maquina + .87, tSaca = T.saca + .16, tCae = T.tira + .52;
  camSet(planoTP(t, [[A, torLentoMN(montana, A, tM, 1.06)], [tM, torLentoMN(ramC, tM, S.cintas, 1.04)], [S.cintas - .1, torLentoMN(tres, S.cintas, S.cintasE, 1.04)], [S.lesalio - .12, torLentoMN(linC, S.lesalio, S.lesalioE, 1.03)], [S.ensaye - .12, torLentoMN(ramC, S.ensaye, S.ensayeE, 1.05)],
    [S.lomismo - .1, linC], [S.seacuerda - .12, torLentoMN(tetC, S.seacuerda, S.seacuerdaE, 1.05)], [S.algonuevo - .12, torLentoMN(ramC, S.algonuevo, tSaca, 1.06)], [tSaca, torLentoMN(montana, tSaca, tCae, 1.03)], [tCae, torLentoMN(entra, tCae, S.alasnueve, 1.05)],
    [S.alasnueve - .12, torLentoMN(dosC, S.alasnueve, S.nadaE, 1.05)], [S.cuac - .12, torLentoMN(ramC, S.cuac, S.cuacE, 1.04)], [S.novale - .12, torLentoMN(rosC, S.novale, S.novaleE, 1.06)], [S.sombrero - .12, dosC], [T.sombrero - .24, torLentoMN(somC, T.sombrero - .24, T.seVa, 1.05)], [T.seVa + .02, dosC],
    [S.alestanque - .1, torLentoMN(ramC, S.alestanque, T.baja, 1.03)], [T.baja - .12, finC]]));
  fill('#000');
  maqAlmaNC(t, { hour: 12 + (t - A) / 3600, maquina: { x: MX, z: MZ, hoja, carro, tecla: teclas, texto }, items: put_ => {
    put_(Q.PUERTA.z1 + 2, () => maqPuertaNC(t, abre));
    /* Ramiro */
    if (enSilla) { const R = maqRamiroNC(put_, t, KX, KY, rz, { teclas, ding: [T.d1, T.d2], harto, flip: miraR && !tecleando, f: { wide: win(t, T.puerta + .2, S.alasnueve) || win(t, T.sombrero - .1, T.seVa + .3), angry: win(t, T.d2, T.puerta) } }); if (R && R.pico) PICO = R.pico; }
    else iniRamiroNC(put_, t, sx, sz, { flip: true, y: lerp(47, 0, bj * bj) + Math.sin(bj * PI) * 14, anda: bj >= 1 });
    /* la hoja que saca del carro (un momento, en el pico), la bola, y a la montaña */
    if (t >= T.saca + .1 && t < T.bola) put_(rz - 1, () => iniEnNC(PICO[0] + 6, PICO[1] + 2, rz - 1, { rot: -.5 + Math.sin(t * 30) * .08 }, g => { g.fillStyle = 'rgb(246,242,232)'; g.fillRect(-1, -15, 11, 15); g.strokeStyle = 'rgba(120,112,104,.7)'; g.lineWidth = .3; g.strokeRect(-1, -15, 11, 15); g.fillStyle = 'rgba(40,36,46,.7)'; g.fillRect(.6, -13, 6, .7); }));
    if (t >= T.bola) put_(Math.min(rz, CAE[2]) - 1.5, () => { const cr = seg(t, T.bola, T.bola + .4), de = [PICO[0] + 5, PICO[1] - 1, rz - 1]; if (t < T.tira) maqBolaNC(de[0] + Math.sin(t * 50) * .6 * (1 - cr), de[1], de[2], { k: lerp(1.5, 1, cr), seed: 3, rot: cr * 3, sombra: false }); else maqBolaNC(CAE[0], CAE[1], CAE[2], { seed: 3, vuela: { t0: T.tira, de, a: CAE, dur: .46, alto: 26 } }); });
    /* la Tetera, en su cajón; Lina y Alba, que acaban de entrar */
    vecTP(put_, t, 'tetera', { happy: win(t, S.seacuerda, S.seacuerdaE + .3) || t >= S.novale }, tx, tz, { y: 82, flip: true });
    iniLinaNC(put_, t, { happy: win(t, S.lomismo - .2, S.seacuerda) || t >= S.novale + .6, wide: win(t, T.puerta + .3, S.alasnueve), sad: win(t, S.algonuevo, T.puerta) }, lx, lz, { flip: true });
    albaNC(put_, t, { wide: win(t, T.tira, S.alasnueve) || win(t, S.novale + .4, S.sombrero), happy: t >= T.sombrero, sad: win(t, S.algonuevo, T.tira) }, ax, az, { flip: true });
    /* Rosa y su caja */
    if (hayRosa) { const va = RO.mueve, izq = t >= T.seVa, f = { happy: win(t, S.alasnueve - .2, S.alasnueveE) || t >= S.novale - .2, ...(va ? andarTP(t, .24) : {}) }, y = va ? Math.abs(Math.sin(t * 9)) * 2 : 8 * toque;
      vecTP(put_, t, 'rosa', f, RO.x + 9 * toque, RO.z, { flip: izq, y, after: () => { if (deja < 1) maqCajaNC(lerp(RO.x + 27, CJ[0], deja), lerp(34 + y, CJ[1], deja) + Math.sin(deja * PI) * 8, lerp(RO.z - 3, CJ[2], deja)); } }); }
    if (deja >= 1) put_(zMesa - .5, () => maqCajaNC(...CJ));
    /* los golpes: las teclas, los ¡ding!, el sombrero */
    put_(-300, () => { for (const [L, c] of [[T.h1, '#f4f0e6'], [T.h2, '#f4f0e6']]) L.forEach((q, i) => { if (t >= q && t < q + .22 && T.txt[i] !== ' ') ono('clac', t, q, KX - 30 + (i % 3) * 16, 96 + (i % 2) * 9, MZ - 4, c, .22); });
      for (const d of [T.d1, T.d2]) if (t >= d && t < d + .5) ono('¡ding!', t, d, MX + 34, 104, MZ - 4, '#ffe08a', .5);
      if (t >= T.sombrero && t < T.sombrero + .4 && rz - CAM.z > 30) { const e = (t - T.sombrero) / .4, p = PJ(rx + 2, -(47 + 47), rz - 1), s2 = PS(rz); ctx.lineCap = 'round'; for (const [col, w] of [[`rgba(60,44,40,${.55 * (1 - e)})`, 2.2], [`rgba(255,255,255,${1 - e})`, 1.1]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * s2); ctx.beginPath(); for (const sg of [-1, 1]) for (const k2 of [0, 1]) { ctx.moveTo(p[0] + sg * (10 + e * 4) * s2, p[1] - (1 + k2 * 5) * s2); ctx.lineTo(p[0] + sg * (15 + e * 8) * s2, p[1] - (3 + k2 * 8 + e * 3) * s2); } ctx.stroke(); } } });
  }, fx: () => {} });
  postFx(t, { tone: [255, 244, 226], vig: .46 });
  /* ----- los insertos: LA HOJA EN EL CARRO (dos veces) y las hojas de la montaña ----- */
  { const tI1 = T.h1[4] + .12, f1 = S.cintas + .26, tI2 = T.h2[2] + .04, hoj = { txt: T.txt, px: 92 };
    if (t >= tI1 && t < f1) iniHojaNC(t, { lineas: [{ ...hoj, ts: T.h1 }], arriba: 380, a: 1 });
    else if (t >= tI2 && t < tSaca) iniHojaNC(t, { lineas: [{ ...hoj, ts: T.h2 }], arriba: 380, a: 1, y: -1.25 * seg(t, T.saca, tSaca) ** 2 });
    for (const d of [T.d1, T.d2]) if (t >= d && t < d + .5 && ((t >= tI1 && t < f1) || (t >= tI2 && t < tSaca))) { const e = t - d, k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((.5 - e) / .2); ctx.fillStyle = 'rgb(206,60,56)'; ctx.font = `700 ${50 * k * (1 + .4 * Math.exp(-e * 10))}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('¡ding!', W * .68, H * .52 - e * 50 * k); ctx.restore(); T0(); }
    const tH = S.cintas + 1.5; maqHojasPantNC(t, tH, pulsoTP(t, tH, S.cintasE + .2, .1, .2)); }
  /* la caja de diálogo: abajo mientras dura el rótulo de la hora */
  if (t < S.cintasE + .2) POS.tetera = 0;
  fadeTo('#000', 1 - seg(t, A, A + .7)); fadeTo('#000', seg(t, S.END - .75, S.END - .08)); }
