/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · UN PÉTALO, LOS TÍTULOS y PAN DE AYER (agente D)
   scenePrologoMT (MTPRO): Ciudad Rejilla, lunes 15 de febrero, a las seis: todavía de noche. La Torre; dentro, la planta 100: en la mesa de
     Dirección (75 cm: más alta que los dos), la orden sin firmar y el vaso con el clavel, mustio; Blas, subido a su caja de archivo, con un vaso
     de café; la Copia, junto al canto. El parte: «Un pétalo» (cae el segundo); «Ayer estaba derecho»: la Copia lo endereza con la esquina, tac…
     y se vuelve a vencer. La circular n.º 4, pendiente de firma. «Como la mía»: Blas se toca su flor plastificada. ¡Tic!: el vapor del café le
     levanta la esquina a la funda; la aprieta con el dedo; la Copia da un tac atrás. «Sin firma, espera.» Lo que ve la Copia (CLAVEL: CAMBIA ·
     PREVISIÓN: MARTES · QUERER: … ¿CONSERVAR?). Blas escribe un avión. Abajo, el siete de las seis y media, con el avión en la ventanilla.
   sceneTitulosMT (MTTTL): una circular de Rejilla a pantalla completa: «RAMIRO LAGOS EN» · SIN TIEMPO PARA MARCHITARSE; el sello; y un pétalo
     rojo que cae encima y se queda (lo único en color).
   scenePanMT (MTALM): Almagre, la Plaza Mayor, lunes a las diez: sol y color. El siete acaba de llegar; Alba, con el avión plastificado, va al
     puesto de flores de Carmen; Rosa pasa con la cesta del pan de ayer, y Ramiro con ella. Rosa da con la barra en el canto de la mesa: toc, toc
     («Duro como una piedra… Se moja»). Carmen coge un clavel y le corta un dedo de tallo, en bies: ¡clic! Alba lo apunta. «Luego hacemos
     torrijas.» «Yo lo llevo.» «...Espero.»
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MT, de 65_musica.js: se leen al dibujar, nunca en la carga) y, si
   no existe, las mismas cuentas desde las marcas. Lo de otros módulos (10_becario.js, 20_rejilla.js, 25_cosas.js) se llama con guarda y tiene
   aquí un dibujo de reserva sencillo. Las ayudas comunes de este archivo empiezan por «pro»; las de los títulos, por «tit»; las de la plaza,
   por «pan».
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
/* un instante (o una lista) de la tabla de la música, SON_MT[escena][clave], o el de reserva */
const proSonMT = (esc, k, def) => { const Z = typeof SON_MT !== 'undefined' && SON_MT ? SON_MT : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const proR2MT = v => Math.round(v * 100) / 100;
const proListaMT = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i }; y su cámara, con un empuje lento hasta el corte siguiente */
function proCorteMT(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.04, i }; }
const proCamMT = (t, P, C) => torPushMN(C[P.n], lerp(1, P.k, seg(t, P.a, P.b)));
/* una cosa de utilería en el mundo, dibujada en centímetros (g ya escalado; +y hacia abajo): el origen, en (x, altura y, z) */
function proEnMT(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
/* el gris de Rejilla (grisMT, de 30_comun.js) */
function proGrisMT(a) { if (a <= .01) return; if (typeof grisMT === 'function') return grisMT(a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un pétalo de clavel (en cm, dentro de proEnMT o de un lienzo ya escalado) */
function proPetaloMT(g, r2, ap) { g.save(); g.rotate(r2); g.scale(1, ap); g.fillStyle = 'rgb(206,30,48)'; g.beginPath(); g.moveTo(-1.5, 0); g.quadraticCurveTo(-1.1, -1.5, .6, -1.1); g.quadraticCurveTo(1.9, -.5, 1.5, .5); g.quadraticCurveTo(.2, 1.3, -1.5, 0); g.closePath(); g.fill();
  g.fillStyle = 'rgba(246,104,110,.8)'; g.beginPath(); g.ellipse(.2, -.2, .8, .4, .3, 0, TAU); g.fill(); g.restore(); }
/* un papel en pantalla (el de reserva de los insertos): o.x, o.y (0…1: el centro), o.w, o.h (milésimas del alto), o.rot, o.a, o.color; dentro,
   f(g, w, h) pinta en px con el origen en la esquina de arriba a la izquierda */
function proPapelMT(o, f) { const a = clamp(o.a ?? 1); if (a <= .01) return; const k = insK(), w = (o.w ?? 700) * k, h = (o.h ?? 900) * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H + (1 - a) * 26 * k); ctx.rotate(o.rot ?? 0); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(10 * k, 12 * k, w, h); ctx.fillStyle = o.color ?? 'rgb(226,227,230)'; ctx.fillRect(0, 0, w, h); f(ctx, w, h, k);
  /* plastificado: el canto y una banda de brillo */
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-4 * k, -4 * k, w + 8 * k, h + 8 * k); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  { const u = ((T_TP * .22) % 1) * 2.4 - .7, g = ctx.createLinearGradient(w * u, 0, w * (u + .28), h * .3); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
  ctx.restore(); T0(); }

/* =====================================================================
   BLAS, LA COPIA, ALBA (con lo suyo de esta película, o con el de reserva)
   ===================================================================== */
/* BLAS: blasMT (10_becario.js) o, de reserva, el de la película anterior con una funda sencilla sobre la flor y el vaso de café del sprite.
   Devuelve { x, y, mano, flor, nariz } (cada punto, [x, altura, z]) */
function proBlasMT(put_, t, f, x, z, o = {}) { const y = o.y ?? 0, dir = o.flip ? 1 : -1, R0 = { x, y, mano: [x + dir * 17, y + 24, z], flor: [x - dir * 13, y + 53, z], florEsquina: [x - dir * 18, y + 59, z], nariz: [x + dir * 6, y + 34, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  const esq = clamp(o.florEsquina ?? 0), ap = clamp(o.aprieta ?? 0), toca = Math.max(clamp(o.tocaFlor ?? 0), ap), cafe = o.lleva === 'cafe', F = R0.flor;
  blasNC(put_, t, { ...(f || {}), ...(cafe ? { vaso: true } : {}), ...((o.anda ?? 0) > 0 ? andarTP(t, .3) : {}) }, x, z, { y, flip: o.flip, zs: o.zs, after: () => {
    /* la funda de la flor: un rectángulo de plástico con su brillo; la esquina de arriba, levantada por el calor */
    proEnMT(F[0], F[1], z - .6, {}, g => { g.fillStyle = 'rgba(226,238,248,.34)'; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .5; g.beginPath(); g.roundRect(-5.5, -7, 11, 13, 1.4); g.fill(); g.stroke();
      const u = ((t * .3 + .2) % 1) * 3 - 1; g.save(); g.beginPath(); g.rect(-5.5, -7, 11, 13); g.clip(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(-9 + u * 11, 6); g.lineTo(-6 + u * 11, 6); g.lineTo(0 + u * 11, -7); g.lineTo(-3 + u * 11, -7); g.closePath(); g.fill(); g.restore();
      if (esq > 0) { const e = esq * (1 - .85 * ap) * 4.2; g.fillStyle = 'rgba(244,250,255,.95)'; g.beginPath(); g.moveTo(5.5 - e, -7); g.lineTo(5.5, -7 + e); g.lineTo(5.5 - e * .2, -7 - e * .5); g.closePath(); g.fill(); g.stroke(); } });
    /* el ala, que sube hasta la flor */
    if (toca > 0) proEnMT(lerp(x + dir * 14, F[0] + dir * 6, sm(toca)), lerp(y + 26, F[1] - 1 + 5 * (1 - ap), sm(toca)), z - .7, {}, g => { g.fillStyle = 'rgb(150,112,72)'; g.beginPath(); g.roundRect(-2.2, -2.2, 4.4, 4.4, 1); g.fill(); });
    /* el vapor del café */
    if (cafe && (o.vapor ?? 0) > 0 && typeof steamPixT === 'function') { const p = pxFoot(x - dir * 15, y + 27, z); steamPixT(p[0], p[1], Math.max(1, Math.round(PS(z) * U * .9)), t); } } });
  return R0; }
/* LA COPIA: copiaMT (10_becario.js) o copiaCV con lo nuevo hecho a mano: `endereza` (0…1, el tac en .5: se alza sobre una esquina y se vence
   hacia la mesa) y `atras` (0…1: un tac atrás) */
function proCopiaMT(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o);
  const { endereza, hasta, atras, paso, ...r } = o, dir = (o.flip ?? true) ? -1 : 1, e = clamp(endereza ?? 0), s = e <= 0 || e >= 1 ? 0 : e < .5 ? sm(e / .5) : 1 - sm((e - .5) / .5), b = clamp((atras ?? 0) * 2);
  const oo = { ...r, ...(s > 0 ? { y: (r.y ?? 0) + 44.5 * s, rot: dir * .5 * s, dx: dir * 7 * s, shadow: false } : {}), ...(b > 0 ? { dx: -dir * (paso ?? 14) * sm(b), y: (r.y ?? 0) + Math.sin(b * PI) * 3 } : {}) };
  return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, oo) : null; }
function proAlbaMT(put_, t, f, x, z, o = {}) { if (typeof albaMT === 'function') return albaMT(put_, t, f, x, z, o); vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
/* el avión plastificado de Blas, en el mundo: el centro en (x, altura y, z) */
function proAvionMT(x, y, z, o = {}) { if (typeof avionMT === 'function') return avionMT(x, y, z, o); if (typeof avionPlastTN === 'function') avionPlastTN(x, y, z, o.k ?? 1, { rot: o.rot, a: o.a }); }

/* =====================================================================
   UN PÉTALO · la planta 100 de la Torre, lunes 15 de febrero, a las seis de la mañana
   Planos: la Torre, de lejos · la sala: la lámpara sobre la mesa, Blas en su caja, la Copia · los tres (Blas, el vaso, la Copia) · EL VASO: cae
   el segundo pétalo · Blas: «Ayer estaba derecho.» · el vaso y la esquina de la Copia: tac, derecho… y se vence · Blas: «...Ya.» · la circular
   n.º 4 (inserto) · Blas: la 431 · la Copia (lo plastificado no cambia) · el vaso («Ni se marchita.») · BLAS Y SU FLOR PLASTIFICADA · ¡TIC!: el
   vapor, la esquina, el dedo · los tres: la Copia da un tac atrás · Blas: la 432 · la mesa: la orden sin firmar («Sin firma, espera.») · Blas y
   el vaso: la 433 · la Copia («...No consta.») · lo que ve la Copia · Blas: «Pues lo pregunto fuera.» · el avión (inserto) · Blas, con su avión ·
   la parada: el siete, ALMAGRE, con el avión en la ventanilla; se va.
   ===================================================================== */
/* MUSTIO: cuánto se le dobla la cabeza al clavel; ENDEREZA: cuánto lo endereza el tac (no del todo); COP: dónde está la Copia (respecto al vaso:
   junto al canto de la mesa y a su misma profundidad, para llegarle con la esquina: copiaMT pide unos 55 cm; es el sitio del epílogo anterior);
   BLAS: Blas, en el centro de su caja (respecto a MTV.CIEN.caja); FLOR: adónde lleva la esquina (respecto al vaso: dx, altura sobre la mesa);
   CAFE: dónde deja Blas el café para escribir (en la mesa: dx respecto a él, z); BUS: el siete en la parada de Rejilla (la calle de reserva); BLASC: Blas en la
   calle, junto al bordillo, debajo de la ventanilla, viendo irse el siete (dx respecto a la ventanilla, z); BUSDX: lo que para el siete de las seis y media
   más adelante que el de la una y media (REJ_MT.BUS.puerta), para que el cartel de la marquesina no tape la ventanilla del avión */
const PRO_MT = { MUSTIO: .55, ENDEREZA: .82, COP: [63, 4], BLAS: [0, -3], FLOR: [7.5, 22], CAFE: [78, 668], BUS: [1640, 840], BLASC: [-20, 704], BUSDX: 220,
  LETRERO: ['CLAVEL: CAMBIA', 'PREVISIÓN: MARTES'], DEFS: ['¿ACORDARSE?', '¿DIBUJAR?', '¿AGACHAR?', 'ENDEREZAR'], NUEVA: '¿CONSERVAR?',
  AVION: ['Pregunta 434, por escrito:', '¿Qué es una torrija?', 'El clavel está mustio.', '¿Se plastifica?', '—Blas (oposición)'] };
let PRO_T_MT = null;
function proTiemposMT() { if (PRO_T_MT) return PRO_T_MT; const S = MTPRO, r2 = proR2MT, G = (k, d) => proSonMT('MTPRO', k, d), le = proListaMT(G('letrero', [])), le0 = [r2(S.letrero + .25), r2(S.letrero + 1.1), r2(S.letrero + 2.0)];
  const T = { ding: G('ding', r2(S.buenos - 1.2)), petalo: G('petalo', r2(S.petalo + .75)), endereza: proListaMT(G('enderezas', G('endereza', [r2(S.endereza + .75), r2(S.endereza + 2.25)]))), cae: proListaMT(G('caes', G('cae', [r2(S.endereza + 1.65), r2(S.endereza + 3.0)]))),
    tic: G('tic', r2(S.tic + .9)), aprieta: G('aprieta', r2(S.tic + 1.55)), tacAtras: G('tacAtras', r2(S.tic + 2.2)), letrero: le0.map((v, i) => le[i] ?? v), escribe: proListaMT(G('escribe', [r2(S.avion + .3), r2(S.avion + 2.0)])),
    ascensor: G('ascensor', r2(S.avionLE - .25)), bus: G('bus', r2(S.bus + .1)), busPuerta: G('busPuerta', r2(S.bus + .7)), busSale: G('busSale', r2(S.bus + 1.5)) };
  T.suelo = G('petaloSuelo', r2(T.petalo + 1.6)); return PRO_T_MT = T; }
/* (1) LA TORRE, de lejos: casi quieta */
function proTorreMT(t, a, b) { const u = seg(t, a, b);
  if (typeof torreMT === 'function') { torreMT(t, { planta: 100, lluvia: .7, cam: typeof TORRE_MN !== 'undefined' ? TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3120, -3170, sm(u)), lerp(.13, .135, u), 0, -10) : null }); postFx(t, typeof TONO_MT !== 'undefined' ? TONO_MT.torre : { tone: [214, 218, 240], vig: .7 }); return; }
  if (typeof finTorreSV === 'function' && typeof TORRE_MN !== 'undefined') finTorreSV(t, TORRE_MN.enc(TORRE_MN.X + 150, lerp(-3120, -3170, sm(u)), lerp(.13, .135, u), 0, -10), { vig: .7, k: 1.1 });
  else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,16,34)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(30,34,52)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .86); ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(W * .43, H * .14, W * .14, H * .025); ctx.restore(); T0(); postFx(t, { tone: [214, 218, 240], vig: .7 }); }
  proGrisMT(.8); }
/* el pétalo que se le cae al clavel: petaloMT (25_cosas.js) o el de reserva: se suelta en t0 de `de`, baja meciéndose y toca `a` en t1 (después lo pinta la mesa) */
function proPetaloCaeMT(t, t0, t1, de, a) { if (t < t0 || t >= t1) return; if (typeof petaloMT === 'function') return petaloMT(t, t0, de, a, { dur: t1 - t0 });
  const u = clamp((t - t0) / (t1 - t0)), cae = u * u * (3 - 2 * u); proEnMT(lerp(de[0], a[0], u) + Math.sin(u * 9) * 2.6 * (1 - u), lerp(de[1], a[1], cae * .55 + u * u * .45), a[2] - .5, {}, g => proPetaloMT(g, u * 5, .5 + .5 * Math.abs(Math.cos(u * 8)))); }
/* la sala: cienMT (20_rejilla.js) o, de reserva, cienNC (la de la película anterior) con la caja de Blas. o.clavel = { mustio, endereza, petalos },
   o.petalo (t0 del que cae), o.fino, o.items, o.fx. Devuelve { vaso, flor } ([x, altura, z]) y `suyo` (si la ha pintado cienMT) */
function proSalaMT(t, o) { const M = CLB.MESA, V = MTV.CIEN, [vx, vz] = V.vasoMesa, cl = o.clavel || {}, R0 = { vaso: [vx, -M.top, vz], flor: [vx + 4, -M.top + 26, vz] };
  if (typeof cienMT === 'function') { const de = [vx + 5.5, -M.top + 24, vz], R = cienMT(t, { vaso: 'mesa', clavel: { nivel: .18, mustio: cl.mustio, endereza: cl.endereza, petalos: cl.petalos, fino: o.fino, t }, caja: true, petalosMesa: cl.enMesa ?? 1, lluvia: .8, items: o.items, fx: o.fx,
      color: (put_, tt) => { put_(0, () => proPetaloCaeMT(t, o.petalo, o.suelo, de, [vx + 8.5 + 3.6 * (cl.enMesa0 ?? 1), -M.top + .3, vz - 2])); if (o.color) o.color(put_, tt); } }) || {}; return { ...R0, ...R, suyo: true }; }
  if (typeof cienNC !== 'function') return R0;
  const R = cienNC(t, { mustio: cl.mustio, endereza: cl.endereza, petalo: o.petalo, petalos: 1, gris: .92, fino: o.fino, fx: o.fx, items: (put_, tt) => {
    put_(V.caja[1], () => { if (typeof cajaBlasMT === 'function') cajaBlasMT(V.caja[0], V.caja[1], { alto: V.altoCaja }); else if (typeof finCajasTN === 'function') finCajasTN(V.caja[0], V.caja[1], V.altoCaja); });
    if (o.items) o.items(put_, tt); } }) || {};
  return { ...R0, ...R, suyo: false }; }
/* (2) LA PLANTA 100 */
function proCienMT(t, S, T) { const Q = PRO_MT, V = MTV.CIEN, M = CLB.MESA, top = -M.top, by = V.altoCaja ?? 34, bx = V.caja[0] + Q.BLAS[0], bz = V.caja[1] + Q.BLAS[1], [vx, vz] = V.vasoMesa, cx = vx + Q.COP[0], cz = vz + Q.COP[1], tInt = S.cien + 2.5;
  /* ----- las cámaras ----- */
  const C = { gen: cEnc(410, 760, 1.4, -92, 60, 168, -150), tres: cEncXCB(405, 690, 3.3, -38, 150, 405, 170, -82), vaso: cEncXCB(vx - 4, vz, 11.5, M.top - 13, 120, vx - 4, vz - 190, M.top - 62),
    gag: cEncXCB(vx + 14, vz, 13, M.top - 17, 124, vx + 14, vz - 200, M.top - 62), blasM: cEncXCB(bx + 8, bz, 6.8, -(by + 24), 175, bx + 8, bz - 400, -(by + 46)), blasC: cEncXCB(bx + 2, bz, 10, -(by + 34), 170, bx + 2, bz - 380, -(by + 52)),
    blasE: cEncXCB(bx, bz, 9.6, -(by + 30), 190, bx, bz - 390, -(by + 50)), tic: cEncXCB(bx - 6, bz, 13.5, -(by + 42), 160, bx - 6, bz - 360, -(by + 54)), copM: cEncXCB(cx - 46, cz, 5.6, -28, 170, cx + 12, cz - 360, -46),
    dosBV: cEncXCB((bx + vx) / 2 + 24, 672, 5.2, -66, 150, (bx + vx) / 2 + 24, 250, -92), mesa: cEncXCB(M.x + 45, M.z - 50, 10.5, M.top - 14, 235, M.x + 45, M.z - 320, M.top - 70) };
  const tDos = Math.max(T.aprieta + .5, T.tacAtras - .45), tEsc = S.avion - .08, tAv = T.escribe[0] + .2, tAvFin = S.triplicado + 1.9;
  const P = proCorteMT(t, [[tInt, 'gen', 1.06], [S.una - .2, 'tres', 1.04], [S.petalo - .08, 'vaso', 1.05], [S.derecho - .12, 'blasM', 1.03], [S.endereza - .1, 'gag', 1.03], [S.ya - .1, 'blasM', 1.03], [S.circular - .12, 'tres', 1.03],
    [S.p431 - .14, 'blasM', 1.04], [S.nocambia - .12, 'copM', 1.06], [S.nimarchita - .12, 'vaso', 1.03], [S.flor - .1, 'blasC', 1.06], [S.tic - .1, 'tic', 1.04], [tDos, 'tres', 1.03], [S.p432 - .14, 'blasM', 1.04],
    [S.espera - .12, 'mesa', 1.04], [S.p433 - .12, 'dosBV', 1.04], [S.noconsta - .12, 'copM', 1.05], [S.letrero - .1, 'vaso', 1.04], [S.fuera - .12, 'blasM', 1.03], [tEsc, 'blasE', 1.07]]);
  camSet(proCamMT(t, P, C)); fill('#000');
  /* ----- el clavel: mustio; la Copia lo endereza (tac), aguanta… y se vuelve a vencer, un poco más; y otra vez ----- */
  let end = 0, cabeceo = 0, uEnd = 0;
  T.endereza.forEach((te, i) => { const tc = T.cae[i] ?? te + .9, a = t - te, b = t - tc, m = i ? .38 : .5; if (a >= 0) end = Q.ENDEREZA * (1 - Math.exp(-9 * a) * Math.cos(15 * a)); if (b >= 0) { end *= 1 - sm(b / .32); cabeceo = Math.exp(-4.5 * b) * Math.sin(11 * b) * .16 + .04 * (i + 1) * sm(b / .32); }
    const u = (t - (te - m)) / (2 * m); if (u > 0 && u < 1) uEnd = u; });
  const mustio = clamp(Q.MUSTIO + cabeceo), enVaso = P.n === 'vaso' || P.n === 'gag', caido = t >= T.suelo;
  /* ----- Blas, en su caja, mirando al vaso, con el café: se toca la flor; se acerca el vaso para beber y el vapor le sube a la funda: ¡tic!; aparta
     el café y se aprieta la esquina con la otra mano. Al final deja el café en la mesa y escribe en su avión ----- */
  const toca = pulsoTP(t, S.flor + .15, S.siempreE + .1, .5, .4), esq = t >= T.tic && t < T.aprieta + .3 ? 1 - Math.exp(-(t - T.tic) * 22) * Math.cos((t - T.tic) * 30) : 0, ap = sm(seg(t, T.aprieta - .22, T.aprieta)) * (1 - sm(seg(t, T.aprieta + .9, T.aprieta + 1.4))),
    bebe = sm(seg(t, S.tic - .05, S.tic + .5)) * (1 - sm(seg(t, T.tic + .1, T.tic + .5))), conAvion = t >= tEsc, escribe = conAvion ? pulsoTP(t, tEsc - 1, (T.escribe[1] ?? T.escribe[0] + 1.6) + .2, .1, .3) : 0, atras = clamp((t - (T.tacAtras - .3)) / .6);
  const fB = { wide: win(t, T.tic, T.aprieta + .6) || win(t, S.p433 + 1.6, S.p433E), sad: win(t, T.cae[0] + .2, S.circular - .1) || win(t, S.siempre - .1, S.tic - .1) };
  let RB = null;
  const items = put_ => {
    RB = proBlasMT(put_, t, fB, bx, bz, { y: by, flip: true, lleva: conAvion ? 'avion' : 'cafe', lado: 1 - 1.55 * bebe, vapor: conAvion ? 0 : 1, ...(bebe > .55 ? { vaporA: 'flor' } : {}), tocaFlor: toca, florEsquina: t < T.aprieta ? esq : 0, aprieta: ap, escribe });
    proCopiaMT(put_, t, cx, cz, { flip: true, brillo: win(t, S.nocambia + .5, S.nocambia + 1.5) ? seg(t, S.nocambia + .5, S.nocambia + 1.5) : false, ...(uEnd > 0 ? { endereza: uEnd, hasta: [vx + Q.FLOR[0], -M.top + Q.FLOR[1], cz], zs: M.z - M.r - 1.1 } : {}), ...(atras > 0 ? { atras } : {}) });
    /* el café, en el canto de la mesa, mientras escribe */
    if (conAvion) put_(M.z - M.r - 1.3, () => { const qx = bx + Q.CAFE[0], qz = Q.CAFE[1]; if (typeof cafeVasoMT === 'function') cafeVasoMT(qx, -M.top, qz, { vapor: .8, lleno: 1 }); else if (typeof becCosaMT === 'function') becCosaMT(t, 'cafe', qx, -M.top, qz); });
    put_(-300, () => { T.endereza.forEach(te => { if (t >= te && t < te + .4) ono('tac', t, te, vx + 22, -M.top + 40, vz - 4, '#aab2c8', .4); });
      if (t >= T.tic && t < T.tic + .5 && RB) { const E = RB.florEsquina || RB.flor; ono('¡tic!', t, T.tic, E[0] - 16, E[1] + 1, bz - 4, '#e8eef8', .5); }
      if (t >= T.tacAtras && t < T.tacAtras + .4) ono('tac', t, T.tacAtras, cx + 30, 62, cz - 4, '#aab2c8', .4); });
  }, fx = () => { if (enVaso) return; const c = PJ(cx - 4, -30, cz), sc = PS(cz); LGT(c[0], c[1], Math.min(300, 62 * sc), '210,220,255', .26 * Math.min(1, 2.4 / sc)); const b = PJ(bx, -(by + 28), bz), sb = PS(bz); LGT(b[0], b[1], Math.min(280, 74 * sb), '255,236,200', .36 * Math.min(1, 2.4 / sb)); };
  proSalaMT(t, { clavel: { mustio, endereza: clamp(end), petalos: t >= T.petalo ? 2 : 1, enMesa: caido ? 2 : 1, enMesa0: 1 }, petalo: T.petalo, suelo: T.suelo, fino: enVaso, items, fx });
  /* el ascensor (fuera de cuadro, a la izquierda): ¡ding! */
  if (t >= T.ascensor && t < T.ascensor + .5 && t < S.bus) ono('¡ding!', t, T.ascensor, bx - 34, by + 66, bz, '#e8e8f0', .5);
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 220, 234], vig: .66 });
  /* ----- los insertos ----- */
  /* la circular n.º 4: pendiente de firma */
  { const a = pulsoTP(t, S.circular + .35, S.pendienteE + .1, .3, .25); if (a > 0) proCircularMT(t, { a, t0: S.circular + .35 }); }
  /* el avión de Blas: lo que escribe */
  { const a = pulsoTP(t, tAv, tAvFin, .25, .25); if (a > 0) proAvionPantMT(t, { a, t0: tAv, escribe: T.escribe }); }
  /* ----- lo que ve la Copia: CLAVEL: CAMBIA · PREVISIÓN: MARTES · y su lista de ayer, con una línea nueva que parpadea ----- */
  if (t >= S.letrero - .1 && t < S.fuera - .12) { const a = pulsoTP(t, S.letrero - .1, S.fuera - .12, .15, .12), L = Q.LETRERO.map((txt, i) => [T.letrero[i], txt, i === 1 ? 'ambar' : undefined]);
    if (typeof quererMT === 'function') quererMT(t, { defs: [...Q.DEFS.map(d => [-99, d]), [T.letrero[2], Q.NUEVA, { duda: true }]], t0: -99, a });
    else if (typeof quererNC === 'function') quererNC(t, { t0: -99, defs: [...Q.DEFS.map(d => [-99, d]), ...(Math.floor((t - T.letrero[2]) / .32) % 2 === 0 || t < T.letrero[2] + .6 ? [[T.letrero[2], Q.NUEVA]] : [])], a });
    if (typeof letreroNC === 'function') letreroNC(t, { lineas: L, x: .045, y: .56, a, cursor: true, px: 36 }); }
  /* la megafonía no tiene cara: su caja, arriba (menos la primera línea, que coincide con el rótulo de la hora) */
  POS.megafonia = t < S.una - .2 ? 0 : H; POS.blas = H; POS.copia = H; }
/* la circular n.º 4, en pantalla: circularPantMT (25_cosas.js) o una de reserva */
function proCircularMT(t, o) { if (typeof circularPantMT === 'function') return circularPantMT(t, { pendiente: true, a: o.a, t0: o.t0, k: .72, y: .645, boli: false });
  proPapelMT({ a: o.a, x: .5, y: .64, w: 760, h: 660, rot: -.02 }, (g, w, h, k) => { g.fillStyle = 'rgb(60,62,70)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${22 * k}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · TORRE CENTRAL · CIUDAD REJILLA', w / 2, 46 * k); g.fillRect(40 * k, 72 * k, w - 80 * k, 2 * k);
    g.font = `700 ${40 * k}px "Space Mono", monospace`; g.fillText('CIRCULAR N.º 4', w / 2, 140 * k); g.font = `700 ${50 * k}px "Space Mono", monospace`; g.fillText('CONSERVACIÓN', w / 2, 250 * k); g.fillText('DEL CLAVEL', w / 2, 316 * k);
    g.fillStyle = 'rgba(60,62,70,.5)'; for (let i = 0; i < 3; i++) g.fillRect(90 * k, (392 + i * 30) * k, (w - 180 * k) * (i === 2 ? .6 : 1), 6 * k); g.fillStyle = 'rgb(60,62,70)'; g.fillRect(w * .5, 560 * k, w * .38, 2 * k); g.font = `${18 * k}px "Space Mono", monospace`; g.fillText('DIRECCIÓN', w * .69, 584 * k);
    g.save(); g.translate(w * .32, 548 * k); g.rotate(-.1); g.strokeStyle = 'rgba(110,112,122,.9)'; g.fillStyle = 'rgba(110,112,122,.9)'; g.lineWidth = 4 * k; g.strokeRect(-150 * k, -30 * k, 300 * k, 60 * k); g.font = `700 ${24 * k}px "Space Mono", monospace`; g.fillText('PENDIENTE DE FIRMA', 0, 2 * k); g.restore(); }); }
/* el avión de Blas, desplegado, en pantalla: avionPantMT (25_cosas.js) o uno de reserva, con su letra */
function proAvionPantMT(t, o) { if (typeof avionPantMT === 'function') return avionPantMT(t, { t0: o.t0, a: o.a, cara: 'preguntas', escribe: o.escribe, k: .8, y: .64 });
  const L = PRO_MT.AVION, e0 = o.escribe[0], e1 = o.escribe[1] ?? e0 + 1.7, N = L.reduce((s, q) => s + q.length, 0); let n = Math.floor(N * seg(t, e0, e1));
  proPapelMT({ a: o.a, x: .5, y: .62, w: 980, h: 600, rot: -.03, color: 'rgb(238,236,228)' }, (g, w, h, k) => { g.strokeStyle = 'rgba(120,120,130,.35)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, 0); g.lineTo(w / 2, h * .5); g.lineTo(0, h); g.moveTo(w, 0); g.lineTo(w / 2, h * .5); g.lineTo(w, h); g.stroke();
    g.fillStyle = 'rgb(40,50,120)'; g.textAlign = 'left'; g.textBaseline = 'middle'; L.forEach((q, i) => { const c = Math.max(0, Math.min(q.length, n)); n -= q.length; g.font = `700 ${(i === 0 || i === 4 ? 44 : 60) * k}px "Caveat", cursive`; g.fillText(q.slice(0, c), (i === 4 ? 560 : 90) * k, (96 + i * 100) * k); }); }); }
/* (3) LA PARADA DE REJILLA, todavía de noche: el siete de las seis y media, con ALMAGRE en el letrero; en la primera ventanilla, Alba y, pegado al
   cristal por dentro, el avión plastificado; Blas, bajo la marquesina, lo ve irse */
function proCalleMT(t, T) { const S = MTPRO, u = seg(t, T.busSale, T.busSale + 3.4), door = 1 - sm(seg(t, T.busPuerta - .1, T.busPuerta + .4)),  hay = typeof paradaMT === 'function', L = typeof SSX !== 'undefined' && SSX.busR ? SSX.busR.L : 1100;
  /* la ventanilla (G: dónde está el autobús): Alba, de pie en su asiento, y el avión contra el cristal */
  const ventana = G => { const [wx, wy, wz] = G.ventanilla, bob = G.bob ?? 0, a = PJ(wx - 55, -(wy + 41) - bob, wz), b = PJ(wx + 55, -(wy - 41) - bob, wz); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    proAlbaMT((z, f) => f(), t, { blink: blinkAt(t, 3) }, wx - 27, wz, { y: wy - 49 + bob, flip: false, shadow: false, noMark: true }); proAvionMT(wx + 21, wy + 3 + bob, wz - .2, { k: 1.3, rot: -.12, escrito: true }); ctx.restore(); T0();
    ctx.fillStyle = 'rgba(190,214,255,.14)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
  const blas = (put_, wx) => proBlasMT(put_, t, {}, wx + PRO_MT.BLASC[0], PRO_MT.BLASC[1], { flip: true, lleva: 'cafe', vapor: 1 });
  if (hay) { const B = typeof REJ_MT !== 'undefined' ? REJ_MT.BUS : { z: 820, puerta: 1585 }, xP = B.puerta - L / 2 + 86 + PRO_MT.BUSDX, bx = xP + 2700 * u * u * (.4 + .6 * u), wx = xP + L / 2 - 235;
    camSet(torPushMN(cEnc(wx - 60, B.z, 2.5, -128, 0, 190, -140), lerp(1.04, 1, sm(seg(t, S.bus, S.bus + 1.6))))); fill('#000');
    paradaMT(t, { bus: { x: bx, v: u > 0 ? 480 : 0, puerta: door, luces: 1, dentro: .62, encima: ventana }, letrero: '7  ALMAGRE', lluvia: 1, items: put_ => blas(put_, wx) });
    postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.parada ? TONO_MT.parada : { tone: [206, 214, 255], vig: .55 }); }
  else { const [BX, BZ] = PRO_MT.BUS, bx = BX + 2700 * u * u * (.4 + .6 * u), x0 = bx - L / 2, bob = u > 0 ? Math.sin(t * 9) * .8 : 0, letrero = () => { if (typeof iniLetreroCV === 'function') iniLetreroCV(x0, BZ, L, 1, '7  ALMAGRE', bob); };
    camSet(torPushMN(cEnc(BX + L / 2 - 330, BZ, 2.0, -160, 0, 190, -140), lerp(1.05, 1, sm(seg(t, S.bus, S.bus + 1.6))))); fill('#000');
    drawRJ(t, { night: 1, power: .6, cars: false, walkers: false, wet: .5, rain: 1, bill2: 'no', items: put_ => {
      put_(BZ, () => { if (typeof ssBus !== 'function') return; ssBus(t, bx, BZ, { dir: 1, door, v: u > 0 ? 480 : 0, lights: 1, inside: .62, night: true }); letrero(); ventana({ ventanilla: [x0 + L - 235, 231, BZ - 1.2], bob }); }); blas(put_, BX + L / 2 - 235); } });
    postFx(t, { tone: [206, 214, 255], vig: .55 }); proGrisMT(.88); letrero(); }
  POS.megafonia = H; POS.blas = H; }
function scenePrologoMT(t) { T_TP = t; SOL.on = 0; const S = MTPRO, T = proTiemposMT(), tInt = S.cien + 2.5, tBus = S.bus;
  if (t < tInt) { proTorreMT(t, S.A, tInt); POS.megafonia = 0; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.1)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); }
  else if (t >= tBus) { proCalleMT(t, T); fadeTo('#000', 1 - seg(t, tBus, tBus + .3)); fadeTo('#000', seg(t, S.END - .8, S.END - .08)); }
  else { proCienMT(t, S, T); fadeTo('#000', 1 - seg(t, tInt, tInt + .6)); fadeTo('#000', seg(t, tBus - .22, tBus - .02)); } }

/* =====================================================================
   LOS TÍTULOS · «SIN TIEMPO PARA MARCHITARSE»
   Una circular de Rejilla, plastificada, a pantalla completa: «RAMIRO LAGOS EN» y el título. El sello. Y un pétalo rojo, que cae encima y se queda.
   ===================================================================== */
const TIT_MT = { CAB: 'RAMIRO LAGOS EN', TXT: 'SIN TIEMPO PARA MARCHITARSE', LIN: ['SIN TIEMPO PARA', 'MARCHITARSE'], SELLO: 'COMPULSADA', EN: [.3, .8] };
let TIT_T_MT = null;
function titTiemposMT() { if (TIT_T_MT) return TIT_T_MT; const S = MTTTL, r2 = proR2MT, G = (k, d) => proSonMT('MTTTL', k, d);
  const T = { sello: G('sello', r2(S.A + 5.0)), petalo: G('petalo', r2(S.A + 6.0)) }; T.posa = G('petaloPapel', G('golpe', r2(T.petalo + 1.5))); return TIT_T_MT = T; }
/* el pétalo que cae sobre el papel (en pantalla): se suelta arriba en t0, baja meciéndose y se queda en (x, y) (0…1) */
function titPetaloMT(t, t0, t1, x, y) { const e = t - t0; if (e < 0) return; const k = insK(), d = Math.max(.6, t1 - t0), u = clamp(e / d), cae = u * u * (3 - 2 * u), px = x * W + Math.sin(u * 8) * 70 * k * (1 - u) - 60 * k * (1 - u), py = lerp(-40 * k, y * H, cae), s = 26 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (u >= 1) { ctx.fillStyle = 'rgba(40,30,40,.22)'; ctx.beginPath(); ctx.ellipse(px + 5 * k, py + 7 * k, s * 1.5, s * .7, .3, 0, TAU); ctx.fill(); }
  ctx.translate(px, py); ctx.scale(s, s); proPetaloMT(ctx, u < 1 ? Math.sin(u * 10) * 1.1 + .4 : .4, u < 1 ? .55 + .45 * Math.abs(Math.cos(u * 9)) : .8); ctx.restore(); T0(); }
function sceneTitulosMT(t) { T_TP = t; SOL.on = 0; const S = MTTTL, T = titTiemposMT(), Q = TIT_MT, k = insK(); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  if (typeof circularPantMT === 'function') circularPantMT(t, { titulo: Q.LIN, cabecera: Q.CAB, sello: { t0: T.sello, txt: Q.SELLO, col: [92, 94, 108] }, petalo: { t0: T.petalo, dur: T.posa - T.petalo, en: Q.EN }, fondo: true, boli: false, a: 1 });
  else { /* de reserva: la hoja de la película anterior, en gris, con el sello y el pétalo */
    if (typeof hojaPantNC === 'function') hojaPantNC(t, { titulo: true, a: 1, lineas: [{ txt: Q.CAB, fijo: true, px: 31 }, { txt: Q.LIN[0], fijo: true, px: 84, gap: 1.3 }, { txt: Q.LIN[1], fijo: true, px: 84, gap: 1.42 }] });
    if (typeof selloPantNC === 'function') selloPantNC(t, { t0: T.sello, txt: Q.SELLO, x: .74, y: .88, k: .7 });
    proGrisMT(1); titPetaloMT(t, T.petalo, T.posa, .3, .86); }
  POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A, S.A + .45)); fadeTo('#000', seg(t, S.END - .6, S.END - .05)); }

/* =====================================================================
   PAN DE AYER · la Plaza Mayor de Almagre, lunes 15 de febrero, a las diez: sol
   Planos: la parada: el siete acaba de llegar y Alba baja con el avión · el puesto de Carmen: llegan Rosa y Ramiro por un lado y Alba por el otro ·
   Alba y su avión («¿Qué es una torrija?») · Rosa y Ramiro («Se fríe.») · EL CANTO DE LA MESA: toc, toc · Rosa, con la barra · Alba (la otra) ·
   Carmen («¡¿Plastificar un clavel?!») · Carmen y Alba · Carmen coge un clavel · EL TALLO Y LAS TIJERAS: ¡clic!, en bies · Carmen, con el clavel
   cortado · RAMIRO: «Todos los días.» · Carmen y Alba: lo apunta; cuánto dura; y luego · Rosa y Ramiro: «Luego hacemos torrijas.» · RAMIRO: «Yo
   lo llevo.» · Rosa y Ramiro · RAMIRO: «...Espero.»
   ===================================================================== */
/* Respecto al puesto (PLAZA_MT.puesto, de 25_cosas.js: el toldo, la mesa de 160 a 42 de alto, la pizarra a su izquierda): ROSA, junto al canto
   derecho del puesto (da con la barra en el PALO de esa esquina: el canto de la mesa queda detrás, tapado por el cubo de delante), y RAMIRO a su lado (los dos, por delante del banco de la plaza de (−560, 760), que está girado y tapa a quien se le acerque); más a la derecha, CARMEN, que ha sacado un cubo de claveles (CUBO) y lo
   arregla en medio de la plaza, y ALBA, que viene de la parada. MESA: alto y medio ancho de la mesa (la del puesto de H; RES, la de reserva).
   PASEAN: los que dan vida a la plaza. MANO: dónde tiene Carmen el clavel (respecto a ella: dx, altura del cabo); KCL: el tamaño de ese clavel */
const PAN_MT = { ROSA: [156, -56], RAM: [256, -52], CUBO: [327, -34], CAR: [397, -24], ALBA: [530, -16], PALO: [98, -61], MESA: [42, 80], RES: [58, 75], TALLO: [.66, 2.6], MANO: [-34, 25], KCL: 1.3,
  PASEAN: [['pipa', 430, 640, false], ['tito', 550, 656, true], ['valeria', 930, 830, true], ['teo', 1050, 836, true]] };
let PAN_T_MT = null;
function panTiemposMT() { if (PAN_T_MT) return PAN_T_MT; const S = MTALM, r2 = proR2MT, G = (k, d) => proSonMT('MTALM', k, d), pan = proListaMT(G('pan', [r2(S.pan + .45), r2(S.pan + .85)]));
  return PAN_T_MT = { bus: G('bus', r2(S.A + .2)), busPuerta: G('busPuerta', r2(S.plaza + .4)), pan: pan.length > 1 ? pan : [pan[0], r2(pan[0] + .4)], clic: G('clic', r2(S.tallo + .95)), apunta: G('apunta', r2(S.apunta + .25)), apuntaFin: G('apuntaFin', r2(S.apunta + 1.15)), tema: G('temaRamiro', r2(S.yolollevo - .1)) }; }
/* ----- la utilería de reserva (si 25_cosas.js no está) ----- */
/* un cubo de cinc con claveles rojos: el pie en (x, 0, z) */
function panCuboReservaMT(t, x, z) { proEnMT(x, 0, z, {}, g => { g.fillStyle = 'rgba(40,30,36,.25)'; g.beginPath(); g.ellipse(0, .6, 13, 3, 0, 0, TAU); g.fill();
  for (let j = 0; j < 9; j++) { const fx = (hsh(j, 3) - .5) * 24, fy = -34 - hsh(j, 4) * 16; g.strokeStyle = 'rgb(74,140,76)'; g.lineWidth = 1; g.beginPath(); g.moveTo(fx * .3, -18); g.lineTo(fx, fy); g.stroke(); g.fillStyle = 'rgb(214,36,56)'; g.beginPath(); g.arc(fx, fy, 3.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.arc(fx + .8, fy + .8, 1.7, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(168,176,184)'; g.beginPath(); g.moveTo(-10, -21); g.lineTo(10, -21); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-7, -20, 2.4, 19); g.fillStyle = 'rgb(120,128,138)'; g.fillRect(-10.5, -22, 21, 2); }); }
/* el cubo que Carmen ha sacado a la plaza: uno de los ramos de H (los pinta una vez: cosRamosMT) o el de reserva */
function panCuboMT(t, x, z, kk = .8) { const S = typeof cosRamosMT === 'function' ? cosRamosMT() : null, c = S && S.rojo; if (!c || !c.D) return panCuboReservaMT(t, x, z); if (z - CAM.z < 30) return;
  if (typeof sombraContacto === 'function') sombraContacto(x - 14, x + 14, z - 8, z + 8, { r: 8, a: .32, round: true }); const p = PJ(x, 0, z), k = PS(z) * kk / c.D; ctx.imageSmoothingEnabled = true; ctx.drawImage(c, p[0] - c.ax * k, p[1] - c.ay * k, c.width * k, c.height * k); }
/* el puesto de flores de reserva: una mesa baja con tres cubos, un toldo pequeño de rayas y una pizarra */
function panPuestoReservaMT(t, x, z) { const [alto, medio] = PAN_MT.RES;
  proEnMT(x, 0, z, {}, g => { g.fillStyle = 'rgba(40,30,36,.25)'; g.beginPath(); g.ellipse(0, 1, medio + 14, 9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,90,60)'; g.fillRect(-medio - 6, -150, 3, 150); g.fillRect(medio + 3, -150, 3, 150);
    for (let i = 0; i < 10; i++) { const w = (2 * medio + 24) / 10, x0 = -medio - 12 + i * w; g.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(244,196,64)'; g.beginPath(); g.moveTo(x0, -166); g.lineTo(x0 + w, -166); g.lineTo(x0 + w, -146); g.quadraticCurveTo(x0 + w / 2, -138, x0, -146); g.closePath(); g.fill(); }
    g.fillStyle = 'rgb(112,80,52)'; g.fillRect(-medio + 6, -alto, 5, alto); g.fillRect(medio - 11, -alto, 5, alto); g.fillStyle = 'rgb(150,108,68)'; g.fillRect(-medio, -alto, 2 * medio, 5);
    g.save(); g.translate(-medio - 30, 0); g.fillStyle = 'rgb(96,70,48)'; g.fillRect(-21, -48, 42, 48); g.fillStyle = 'rgb(36,44,42)'; g.fillRect(-18, -45, 36, 40); g.fillStyle = 'rgb(240,240,232)'; g.font = '700 7px "Caveat", cursive'; g.textAlign = 'center'; g.fillText('CLAVELES', 0, -29); g.fillText('· HOY ·', 0, -17); g.restore(); });
  for (const dx of [-44, 0, 44]) proEnMT(x + dx, alto, z, { k: .8 }, () => {}), panCuboReservaMT(t, x + dx, z - 30); }
/* la barra de ayer, cogida por un extremo: la mano en (x, altura y, z). o.lado (−1: la punta hacia la izquierda; 1: hacia la derecha), o.sube (rad: 0 tumbada;
   positivo, la punta hacia arriba), o.golpe (los toc: salta y suelta migas por la punta) */
function panBarraMT(x, y, z, o = {}) { const l = o.lado ?? -1, e = o.sube ?? 0, r = -l * e, cxb = x + l * 17 * Math.cos(e), cyb = y + 17 * Math.sin(e);
  if (typeof panAyerMT === 'function') return panAyerMT(cxb - 3.3 * Math.sin(r), cyb - 3.3 * Math.cos(r), z, { rot: r, golpe: o.golpe, migasX: l * 13, sombra: false, k: o.k });
  proEnMT(cxb, cyb, z, { rot: r, k: o.k }, g => { g.fillStyle = 'rgb(150,96,44)'; g.beginPath(); g.roundRect(-17, -3.4, 34, 6.8, 3.4); g.fill(); g.fillStyle = 'rgb(206,148,76)'; g.beginPath(); g.roundRect(-16, -2.6, 32, 4.2, 2.1); g.fill(); g.strokeStyle = 'rgba(120,72,30,.9)'; g.lineWidth = 1; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-12 + i * 7, -2.4); g.lineTo(-9 + i * 7, 2.4); g.stroke(); } }); }
/* la cesta del pan, colgada del ala: el centro de la base en (x, altura y, z); o.n barras */
function panCestaMT(x, y, z, o = {}) { if (typeof cestaPanMT === 'function') return cestaPanMT(x, y, z, o);
  proEnMT(x, y, z, {}, g => { g.fillStyle = 'rgb(206,148,76)'; for (let i = 0; i < (o.n ?? 2); i++) { g.save(); g.translate(-5 + i * 8, -14); g.rotate(-.2 + i * .4); g.beginPath(); g.roundRect(-3, -22, 6, 26, 3); g.fill(); g.restore(); }
    g.fillStyle = 'rgb(176,128,70)'; g.beginPath(); g.moveTo(-13, -15); g.lineTo(13, -15); g.lineTo(11, 0); g.lineTo(-11, 0); g.closePath(); g.fill(); g.strokeStyle = 'rgb(130,90,46)'; g.lineWidth = 1.4; g.beginPath(); g.arc(0, -15, 12, PI, TAU); g.stroke(); }); }
/* EL CLAVEL DE CARMEN, suelto: el final del tallo, entero, en (x, altura y, z). o.corte (0: entero; 1: con un dedo menos, cortado EN BIES: la flor no se mueve,
   el cabo sube), o.cae (el instante del corte: el dedo de tallo cae), o.k, o.fino. Es clavelMT (25_cosas.js) o, de reserva, clavelMustioNC con el último tramo propio */
function panClavelMT(t, x, y, z, o = {}) { const k = o.k ?? 1, co = o.corte ?? 0, [w, dedo] = PAN_MT.TALLO, col = 'rgb(86,150,76)';
  if (typeof clavelMT === 'function') { const R = clavelMT(x, y + (co ? 4.4 * k : 0), z, { tallo: co ? .8 : 1, mustio: 0, rot: o.rot ?? .05, fino: o.fino, k }); if (co && o.cae != null) { if (typeof tallitoMT === 'function') tallitoMT(t, o.cae, x, y + 2.2 * k, z - .3, { k }); } return R; }
  const largo = dedo * 2; if (typeof clavelMustioNC === 'function') clavelMustioNC(x, y + (largo - .3) * k, z, { mustio: 0, fino: o.fino, k });
  proEnMT(x, y, z, { k }, g => { const yc = -(largo - dedo); g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2, -largo); g.lineTo(w / 2, -largo); if (co) { g.lineTo(w / 2, yc - w * .9); g.lineTo(-w / 2, yc + w * .9); } else { g.lineTo(w / 2, 0); g.lineTo(-w / 2, 0); } g.closePath(); g.fill();
    if (co) { g.strokeStyle = 'rgb(198,232,160)'; g.lineWidth = Math.max(.22, w * .22); g.beginPath(); g.moveTo(w / 2, yc - w * .9); g.lineTo(-w / 2, yc + w * .9); g.stroke(); } });
  if (co && o.cae != null && t - o.cae < 1.6) { const e = t - o.cae; proEnMT(x - 3 * e - 6 * e * e, y + (dedo / 2) * k - 60 * e * e, z - .3, { k, rot: -e * 5 }, g => { g.fillStyle = col; g.beginPath(); g.moveTo(w / 2, -dedo / 2 - w * .9); g.lineTo(-w / 2, -dedo / 2 + w * .9); g.lineTo(-w / 2, dedo / 2); g.lineTo(w / 2, dedo / 2); g.closePath(); g.fill(); }); }
  return null; }
/* las tijeras de podar de Carmen: el eje en (x, altura y, z); apuntan hacia abajo a la izquierda (a 45°: el bies); abre 0…1 */
function panTijerasMT(x, y, z, abre, o = {}) { proEnMT(x, y, z, { k: o.k, rot: PI * .75, a: o.a }, g => { const a = .06 + .42 * clamp(abre);
  for (const sg of [-1, 1]) { g.save(); g.rotate(sg * a); /* la hoja (hacia +x) y su mango (hacia −x) */ g.fillStyle = sg < 0 ? 'rgb(206,212,222)' : 'rgb(176,184,196)'; g.beginPath(); g.moveTo(-1, -1.1 * sg); g.lineTo(11, -.2 * sg); g.lineTo(11.6, .3 * sg); g.lineTo(-1, 1.2 * sg); g.closePath(); g.fill();
    g.strokeStyle = 'rgb(196,52,48)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-1, 0); g.lineTo(-4, 1.6 * sg); g.stroke(); g.beginPath(); g.ellipse(-7.6, 2.6 * sg, 3.8, 2.4, 0, 0, TAU); g.stroke(); g.restore(); }
  g.fillStyle = 'rgb(90,96,108)'; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); }); }
/* la plaza: plazaMT (25_cosas.js) o, de reserva, plazaNC por la mañana, sin San Valentín, con el puesto de reserva */
function panPlazaMT(t, o) { const [px, pz] = o.puesto;
  if (typeof plazaMT === 'function') return plazaMT(t, { dia: 'lunes', puesto: [px, pz], bus: o.bus, items: o.items, fx: o.fx });
  const pone = put_ => { put_(pz - 62, () => { if (typeof puestoFloresMT === 'function') puestoFloresMT(t, px, pz, { dia: 'lunes' }); else panPuestoReservaMT(t, px, pz); }); if (o.items) o.items(put_, t); };
  if (typeof plazaNC === 'function') plazaNC(t, { hora: 'manana', hour: 10, buzon: false, corazones: false, altavoces: false, velador: false, parada: true, bus: o.bus, items: pone, fx: o.fx });
  else plazaRR(t, { dia: 'siete', fiesta: false, mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: 10, night: 0, items: pone, fx: o.fx });
  return null; }
function scenePanMT(t) { T_TP = t; SOL.on = 0; const S = MTALM, Q = PAN_MT, T = panTiemposMT(), A = S.A, [px, pz] = typeof PLAZA_MT !== 'undefined' && PLAZA_MT.puesto ? PLAZA_MT.puesto : MTV.PLAZA.puesto, en = ([dx, dz]) => [px + dx, pz + dz];
  const [rx, rz] = en(Q.ROSA), [mx, mz] = en(Q.RAM), [kx, kz] = en(Q.CAR), [ax, az] = en(Q.ALBA), [qx, qz] = en(Q.CUBO), [alto, medio] = typeof puestoFloresMT === 'function' ? Q.MESA : Q.RES, canto = px + medio, KC = Q.KCL;
  const PV = typeof CVV !== 'undefined' && CVV.PARADA ? CVV.PARADA : { poste: [1180, 520], bus: [1430, 720] }, [BX, BZ] = PV.bus, LB = typeof SSX !== 'undefined' && SSX.busL ? SSX.busL.L : 1100, puertaX = BX - LB / 2 + 86;
  const tP = Math.min(T.busPuerta + 1.3, S.avion - .7), llega = seg(t, A - .7, T.busPuerta - .3), busX = BX + 1000 * (1 - llega) * (1 - llega), tMacro = T.clic - .62, tCor = S.undedo - .1;
  /* ----- Alba: baja del siete; llega al puesto ----- */
  const baja = t < tP, ALB = baja ? rutaCB(t, [[T.busPuerta + .3, puertaX + 4, BZ - 3, 44], [T.busPuerta + .7, puertaX - 20, BZ - 30, 0], [tP + .6, puertaX - 190, BZ - 34, 0]]) : rutaCB(t, [[tP - .3, ax + 330, az], [S.avion + .45, ax, az]]);
  /* ----- la barra de Rosa: la saca de la cesta, toc, toc en el canto de la mesa, y la enseña ----- */
  const saca = sm(seg(t, S.pan - .1, S.pan + .25)), golpe = T.pan.reduce((g, c) => { const e = t - c; return e > -.14 && e <= 0 ? Math.max(g, sm(1 + e / .14)) : e > 0 && e < .22 ? Math.max(g, 1 - sm(e / .22)) : g; }, 0),
    hayBarra = t >= S.pan - .1 && t < S.laotra - .15, ensenaB = t >= S.pandeayer - .12, barSube = ensenaB ? 1.0 + .08 * Math.sin(t * 2.2) : lerp(.95, -.05, golpe), rosIzq = win(t, S.pan - .3, S.pandeayer - .12) || win(t, S.alasdiez - .25, S.END) || t < S.avion - .3, [palX, palZ] = en(Q.PALO);
  /* ----- el clavel de Carmen: lo coge de su cubo, las tijeras, ¡clic!, y lo enseña ----- */
  const coge = sm(seg(t, S.tallo + .1, S.tallo + .55)), cortado = t >= T.clic ? 1 : 0, ensena = t >= S.todos - .14 ? 1 : 0, hayClavel = t >= S.tallo + .1, hx = kx + (ensena ? 31 : Q.MANO[0]), hy = Q.MANO[1],
    tij = pulsoTP(t, T.clic - .5, T.clic + .5, .2, .2), abre = t < T.clic ? 1 - .25 * seg(t, T.clic - .5, T.clic - .08) - .75 * seg(t, T.clic - .08, T.clic) : .5 * sm(seg(t, T.clic + .12, T.clic + .4));
  /* ----- a quién mira cada uno ----- */
  const carIzq = t < S.avion - .4 || win(t, S.sefrie - .1, S.laotra - .2) || win(t, S.tallo - .05, tCor) || win(t, S.todos - .1, S.todosE + .15) || win(t, S.luego - .1, S.END), apunta = pulsoTP(t, T.apunta - .1, T.apuntaFin + .1, .15, .2);
  /* ----- las cámaras ----- */
  const C = { parada: cEnc(puertaX - 150, 660, 1.75, -80, 70, 100, -140), puesto: cEnc((px - 128 + ax) / 2 - 12, 700, 2.28, -50, 90, 150, -120), albaM: cEnc(ax + 30, az, 7.6, -30, 130, az - 380, -58), rosaRam: cEnc((rx + mx) / 2 - 4, rz, 6.4, -40, 150, rz - 430, -74),
    canto: cEnc(canto + 18, rz, 9.6, -36, 120, rz - 360, -(alto + 26)), rosaM: cEnc(rx - 36, rz, 7.9, -38, 140, rz - 430, -72), carM: cEnc(kx - 4, kz, 9.2, -34, 140, kz - 400, -64), carAlba: cEnc((kx + ax) / 2, 696, 6.4, -34, 140, 300, -64),
    carC: cEnc(kx - 22, kz, 10.4, -36, 135, kz - 360, -60), macro: cEnc(kx + Q.MANO[0] + 1.5, kz - 6, 70, -(Q.MANO[1] + 4.4 * Q.KCL + 1.5), 20, kz - 250, -(Q.MANO[1] + 9)), ramC: cEnc(mx + 10, mz, 11.4, -25, 160, mz - 330, -44), ramC2: cEnc(mx + 8, mz, 12.8, -27, 150, mz - 330, -44) };
  const P = proCorteMT(t, [[A, 'parada', 1.03], [tP, 'puesto', 1.04], [S.quees - .12, 'albaM', 1.03], [S.sefrie - .12, 'rosaRam', 1.03], [S.pan - .1, 'canto', 1.02], [S.pandeayer - .12, 'rosaM', 1.05], [S.laotra - .12, 'albaM', 1.04], [S.plastificar - .12, 'carM', 1.05],
    [S.nada - .12, 'carAlba', 1.04], [S.tallo - .1, 'carC', 1.02], [tMacro, 'macro', 1.03], [tCor, 'carC', 1.05], [S.todos - .14, 'ramC', 1.04], [S.apuntalo - .12, 'carAlba', 1.06], [S.luego - .12, 'rosaRam', 1.03], [S.yolollevo - .14, 'ramC', 1.06],
    [S.alasdiez - .12, 'rosaRam', 1.03], [S.esperoR - .14, 'ramC2', 1.06]]);
  camSet(proCamMT(t, P, C)); fill('#000');
  const enMacro = P.n === 'macro';
  panPlazaMT(t, { puesto: [px, pz], bus: { x: busX, z: BZ, puerta: sm(seg(t, T.busPuerta - .05, T.busPuerta + .4)), v: llega < 1 ? 300 * (1 - llega) : 0, dir: -1 }, items: put_ => {
    /* Carmen, con el cubo que ha sacado; el clavel, en su mano */
    put_(qz, () => panCuboMT(t, qx, qz, .8));
    vecTP(put_, t, 'carmen', { wide: win(t, S.plastificar - .1, S.plastificarE + .1), happy: win(t, S.undedo, S.apunta) || t >= S.semana }, kx, kz, { flip: carIzq });
    if (hayClavel) put_(kz - 6, () => { if (enMacro) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(252,244,226,.74)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
      const cx2 = lerp(qx + 3, hx, coge), cy2 = lerp(14, hy, coge) + Math.sin(coge * PI) * 8; panClavelMT(t, cx2, cy2, kz - 6, { corte: cortado, cae: enMacro ? T.clic : null, fino: enMacro || P.n === 'carC' ? true : undefined, k: KC, rot: ensena ? -.06 : .05 });
      if (enMacro && tij > 0) { const d = (1 - sm(seg(t, T.clic - .5, T.clic - .16))) * 9 + sm(seg(t, T.clic + .14, T.clic + .5)) * 14, yc = cy2 + 4.4 * KC; panTijerasMT(cx2 + (5.2 + d) * .707, yc + (5.2 + d) * .707, kz - 6.4, abre, { a: tij, k: KC }); } });
    /* Alba, con el avión de Blas: lo enseña, lo lee, lo apunta */
    if (!baja || t >= T.busPuerta + .3) { proAlbaMT(put_, t, { sad: win(t, S.laotra + 1, S.plastificar) || win(t, S.nada - .1, S.loprimero) || win(t, S.yluego - .2, S.luego), happy: win(t, S.apunta, S.cuanto), wide: win(t, S.plastificar, S.elagua), ...(ALB.mueve ? andarTP(t, .24) : {}) }, ALB.x, ALB.z, { flip: true, y: ALB.y + (ALB.mueve ? Math.abs(Math.sin(t * 8)) * 1.2 : 0), ...(baja ? { zs: BZ - 3 } : {}) });
      put_(baja ? BZ - 3.2 : ALB.z - 5, () => { const lee = Math.max(pulsoTP(t, S.quees - .3, S.queesE, .3, .4), pulsoTP(t, S.laotra + .9, S.laotraE, .3, .4)); proAvionMT(ALB.x - 21, ALB.y + 27 + 7 * lee - 3 * apunta, ALB.z - 5, { k: .62, rot: -.1 + .25 * apunta + (apunta > 0 ? Math.sin(t * 34) * .02 : 0), escrito: true });
        if (apunta > 0) proEnMT(ALB.x - 21 + Math.sin(t * 31) * 2.2, 34 + Math.cos(t * 23) * .8, ALB.z - 5.3, { rot: .5, a: apunta }, g => { g.fillStyle = 'rgb(240,196,70)'; g.fillRect(-.7, -9, 1.4, 8); g.fillStyle = 'rgb(60,50,50)'; g.beginPath(); g.moveTo(-.7, -1); g.lineTo(.7, -1); g.lineTo(0, 1); g.closePath(); g.fill(); g.fillStyle = 'rgb(226,120,130)'; g.fillRect(-.7, -10.4, 1.4, 1.6); }); }); }
    /* Rosa, junto al canto de la mesa, con la cesta del pan de ayer; y Ramiro, a su lado */
    vecTP(put_, t, 'rosa', { happy: win(t, S.sefrie, S.pan) || win(t, S.semoja, S.laotra) || t >= S.luego }, rx, rz, { flip: rosIzq });
    put_(rz - 4, () => { panCestaMT(rx + 33, 15, rz - 4, { n: hayBarra ? 1 : 2 }); if (hayBarra) panBarraMT(ensenaB ? rx + 20 : rx - 22, lerp(34, 46, saca), rz - 4.4, { lado: ensenaB ? 1 : -1, sube: barSube, golpe: ensenaB ? null : T.pan }); });
    if (typeof ramiroCV === 'function') ramiroCV(put_, t, mx, mz, { flip: win(t, S.sefrie - .1, S.laotra - .2) || win(t, S.alasdiez - .2, S.esperoR - .14), f: { blink: blinkAt(t, 1) } }); else vecTP(put_, t, 'ramiro', ramTP(t), mx, mz, {});
    /* la plaza, un lunes */
    Q.PASEAN.forEach(([id, x, z, flip], i) => vecTP(put_, t, id, { happy: true }, x, z, { flip, y: id === 'pipa' || id === 'tito' ? Math.abs(Math.sin(t * 5 + i)) * 2.5 : 0 }));
    /* los golpes */
    put_(-300, () => { T.pan.forEach(c => { if (t >= c && t < c + .4) ono('toc', t, c, palX - 6, 62, palZ, '#fff3c4', .4); }); if (t >= T.clic && t < T.clic + .5) ono('¡clic!', t, T.clic, hx + 12, hy + 8, kz - 8, '#ffffff', .5); });
  } });
  postFx(t, typeof tonoPlazaMT === 'function' ? tonoPlazaMT() : typeof tonoPlazaNC === 'function' ? tonoPlazaNC('manana') : { tone: [255, 251, 240], vig: .4 });
  /* las cajas de diálogo: arriba; la primera de Alba, abajo (el rótulo de la hora está arriba) */
  for (const q of ['rosa', 'carmen', 'ramiro', 'b48']) POS[q] = H; if (t < S.quees - .12) POS.b48 = 0;
  fadeTo('#000', 1 - seg(t, A, A + .8)); fadeTo('#000', seg(t, S.END - .75, S.END - .06)); }
