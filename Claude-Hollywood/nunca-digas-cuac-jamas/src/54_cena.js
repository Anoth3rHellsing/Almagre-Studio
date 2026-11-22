/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · LA CENA y ESTA VA PARA ROSA (agente F)
   Las dos escenas pasan en la misma terraza y la misma noche: entre una y otra no hay fundido (un corte a la cabina de Lola y vuelta).
   sceneCenaNC (NCCEN): la terraza de Brasa y Bruma, a las nueve. Ramiro, solo en la mesa del fondo, habla con el mantel. Llega Rosa y se
     sienta: «Has venido sin el traje de pingüino.» EL APUNTADOR: por debajo del mantel se enciende una rendija verde; la Copia dice la frase
     (bajito: su caja de diálogo) y Ramiro, que se inclina a oírla, la repite. Tres veces, cada vez más deprisa; Rosa se las sabe todas y se
     divierte. «Lagos. ¿Por qué hablas con eco?» Rosa coge el pico del mantel y lo levanta: la Copia, de pie debajo de la mesa. «Buenas
     noches.» «Buenas noches.» «Y te has traído un apuntador.» La Copia sale (tac, tac) y se queda junto a la mesa. «Hoy cena aquí.»
     «Pues claro que cena aquí.» El tercer plato.
   sceneRadioNC (NCRAD): las nueve y media. La cabina de Lola (de noche): abre el buzón. En la terraza, por el altavoz: «Esta va para Lina»
     (Lina y Fermín), «Esta va para Teo» (Teo y Valeria), «Y esta va para Rosa Mijares»: la terraza entera se vuelve. La carta, sobre Rosa y
     Ramiro, que escuchan sin mirarse (él se hunde en la silla). «¡Oooh!» «Me las sé todas, Lagos. Me las has dicho tú.» «No. Falta una.»
     Rosa mira a la Copia: DE TÚ: 0. «De tú: no consta.» «Llevo desde Reyes esperando a que te des cuenta.» La Copia apaga la barra y da
     un tac atrás; Ramiro se quita el sombrero. «Rosa.» «...Te quiero.»: los dos, quietos, con el mar detrás; no se mueve nada más que el agua
     y la vela. Una ola. «...Has tardado, Ramiro.» (se le sube el color). «...Cuac.» «Ese sí vale.» La Copia y su letrero: FRASE NUEVA ·
     ORIGEN: ORIGINAL · DESTINO: ROSA · ¿REGISTRAR? … NO. Dúplex y Lina. Lola, en su cabina, que no sabe qué ha pasado. Fundido.
   Todo es función de t. Los instantes son los de la música (SON_NC, que se lee al dibujar) y, si no existe, las mismas cuentas desde las
   marcas. Lo de otros módulos (10_registro.js, 20_valentin.js, 50_inicio.js) se llama con guarda. Aquí no suena nada: todo el foley es de 65_musica.js.
   ===================================================================== */
/* SALE: por dónde sale la Copia de debajo de la mesa (su primer «tac»: hacia la cámara y a la izquierda; el segundo la deja en
   NCV.TERRAZA.copiaFuera) · ATRAS: lo que recula con el «tac» de «Llevo desde Reyes…» (sale del plano de los dos) · MIRAN: adónde se acercan
   Madame Dúplex y Lina para verlo (durante la carta, fuera de plano; ALBA: adónde se aparta Alba para no taparlas) · LLEGA: por dónde entra Rosa (pasa por delante de la mesa) ·
   PLATO: de dónde sale el tercer plato y dónde lo deja (respecto al centro de la mesa: [x, altura sobre el tablero, z]) */
const CEN_NC = { SALE: [1566, 1284], ATRAS: 55, MIRAN: { duplex: [1218, 1330], lina: [1112, 1330] }, ALBA: [985, 1110], LLEGA: [[1338, 1272], [1716, 1280]], PLATO: [[52, 16, -14], [2, 1, -27]],
  HOUR: 20.4, TONO: [255, 234, 214], VIG: .42, mej: null };
const RAD_NC = { vista: null, TONO: [255, 226, 240], VIG: .5, LETRERO: ['DE USTED: 115', 'DE TÚ: 0'] };
let CEN_T_NC = null, RAD_T_NC = null;
/* ---------- ayudas ---------- */
/* un instante de la tabla de la música (SON_NC[escena][clave], o SON_NC[clave] si esc es null), o el de reserva */
const cenSonNC = (esc, k, def) => { const Z = typeof SON_NC !== 'undefined' && SON_NC ? SON_NC : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const cenR2NC = v => Math.round(v * 100) / 100;
/* el orden en la tarima (zsTerrazaNC, de 20_valentin.js) */
const cenZsNC = z => typeof zsTerrazaNC === 'function' ? zsTerrazaNC(z) : BRU.TER.z0 - 1 - (BRU.TER.z1 - z) * .002;
/* la fase de los «tac» de la Copia y lo que ha avanzado con ellos */
const cenFaseNC = (t, L) => typeof faseTacSV === 'function' ? faseTacSV(t, L) : clamp((t - L[0]) / .6 + 1, 0, L.length);
const cenAvanceNC = f => typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f;
/* UNA CÁMARA DE LA TERRAZA: encuadra x (a la profundidad o.z: la mesa del fondo) con `ps` unidades por cm y pone la altura o.h (152: la copa
   del sombrero de Ramiro sentado) en la fracción o.en del alto (.275: justo debajo de la caja de diálogo, que en la terraza va siempre
   arriba). o.cz, o.cy: dónde está la cámara (950, a 140 cm); o.cx: cámara descentrada (para que la mesa de Don Próspero, que está más cerca,
   no se meta por un lado) */
const cenCamNC = (x, ps, o = {}) => { const cx = o.cx ?? x, c = cEnc(cx, o.z ?? 1335, ps, -(o.h ?? 152), ((o.en ?? .275) - .5) * 1000, o.cz ?? 950, o.cy ?? -140); if (cx !== x) c.tx = -(x - cx) * ps; return c; };
const cenLentoNC = (c, a, b, k) => typeof torLentoMN === 'function' ? torLentoMN(c, a, b, k) : c;
/* los sitios de la mesa del fondo y de las parejas (los de 20_valentin.js; si no está, los de PRODUCCION.md) */
function cenSitiosNC() { const T = NCV.TERRAZA, [fx, fz] = T.fondo, C = typeof VAL_TERRAZA_NC !== 'undefined' ? VAL_TERRAZA_NC : null;
  const S = typeof valFondoSitiosNC === 'function' ? valFondoSitiosNC(fx, fz) : { top: 106, ramiro: [T.ramiro[0], 97, T.ramiro[1]], rosa: [T.rosa[0], 76, T.rosa[1]], copia: [T.copia[0], 30, T.copia[1]], agarre: [fx + 44, 98, fz - 12], zs: cenZsNC(fz) + .0005 };
  const A = {}, coj = { lina: 2, fermin: 2 }; if (C) for (const [a, b, ca, cb] of C.parejas) { coj[a] = ca; coj[b] = cb; }
  for (const id in T.parejas) A[id] = [T.parejas[id][0], 30 + (C ? C.asiento : 46) + (coj[id] || 0) * (C ? C.cojin : 7), T.parejas[id][1]];
  return { ...S, asientos: A }; }
/* la sombra de quien está de pie en la tarima (las de pxShadow caen en el suelo de la calle, 30 cm más abajo) */
function cenSombraNC(put_, x, z, w = 22, a = .3) { put_(cenZsNC(z) + .0004, () => { if (z - CAM.z < 15) return; const p = PJ(x, -30.2, z), s = PS(z); ctx.fillStyle = `rgba(30,22,36,${a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s, Math.max(1.2 * s, w * s * .2), 0, 0, TAU); ctx.fill(); }); }
/* MADAME DÚPLEX en la tarima: lo de duplexNC (se gira sola cuando habla su cara de atrás), con su orden y su sombra de tarima */
function cenDuplexNC(put_, t, x, z, o = {}) { const zs = cenZsNC(z), K = typeof duplexCaraNC === 'function' ? duplexCaraNC(t) : { back: false, giro: 1 }, enGiro = K.giro < 1, cara = enGiro && K.giro < .5 ? !K.back : K.back, sx = enGiro ? Math.max(.08, Math.abs(Math.cos(K.giro * PI))) : 1;
  const f = { blink: blinkAt(t, 5), ...(cara ? { back: true, angry: true } : {}), talk: hablaTP('duplex', t), ...(o.f || {}) }, y = 30 + (o.y ?? 0);
  cenSombraNC(put_, x, z, 36);
  if (enGiro && typeof luchador === 'function') luchador((q, fn) => put_(zs, fn), 'duplex', f, x, y, z, { sx, sy: 1 + (1 - sx) * .04, flip: o.flip, shadow: false });
  else actor(put_, 'duplex', f, x, y, z, { flip: o.flip, zs, shadow: false }); }
/* las mejillas de Rosa (las celdas rosas de su cuadro), para pintarle el rubor encima: se buscan una vez */
function cenMejillasNC() { if (CEN_NC.mej) return CEN_NC.mej; const M = { L: [], w: 22, h: 19, foot: 11.5 };
  if (typeof ELENCO !== 'undefined' && ELENCO.rosa) { const c = elencoCanvas('rosa', {}), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, E = ELENCO.rosa.pal.E; M.w = c.width; M.h = c.height; M.foot = (c.foot ?? c.width / 2) + .5;
    for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) { const q = (j * c.width + i) * 4; if (d[q + 3] > 200 && Math.abs(d[q] - E[0]) < 6 && Math.abs(d[q + 1] - E[1]) < 6 && Math.abs(d[q + 2] - E[2]) < 6) M.L.push([i, j]); } }
  return CEN_NC.mej = M; }
/* A ROSA SE LE SUBE EL COLOR (k 0…1): el rubor le crece en las mejillas y le sube por la cara (como devRuborCV, pero vale también vuelta) */
function cenRuborNC(x, y, z, k, flip) { if (k <= .01 || z - CAM.z < 15) return; const M = cenMejillasNC(); if (!M.L.length) return;
  const cell = pxCell('rosa', z), [fx, fy] = pxFoot(x, y, z), sx = flip ? -1 : 1, I = M.L.map(q => q[0]), J = M.L.map(q => q[1]), j0 = Math.min(...J), j1 = Math.max(...J);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(fx - M.foot * cell * sx), Math.round(fy - M.h * cell)); ctx.scale(sx, 1);
  const R = (i, j, w, h, a) => { ctx.fillStyle = `rgba(236,84,96,${a * k})`; ctx.fillRect(i * cell, j * cell, w * cell, h * cell); };
  for (const izq of [true, false]) { const G = I.filter(i => (i < M.w / 2) === izq); if (!G.length) continue; const i0 = Math.min(...G), n = Math.max(...G) - i0 + 1; R(i0 - 1, j0 - 1, n + 2, j1 - j0 + 3, .5); R(i0, j0, n, j1 - j0 + 1, .9); R(i0 - 2, j0, n + 4, j1 - j0 + 1, .28); }
  R(Math.min(...I) - 2, j0 - 3, Math.max(...I) - Math.min(...I) + 5, j1 - j0 + 6, .1); ctx.restore(); T0(); }
/* EL MAR: cada ola de SON_NC.mar ROMPE en su instante contra el muelle (viene 1,4 s antes: una raya clara que se acerca; rompe: la espuma
   sube por encima del pretil, se abre y cae; y la resaca). LA ola (SON_NC.ola, la de después de «...Te quiero») es tres veces más alta y
   le da la luna. Se pinta detrás de la terraza y solo por encima del pretil. Si no hay tabla de la música, no hay olas (las del decorado sí) */
function cenOlasNC(put_, t) { const L = cenSonNC(null, 'mar', null), G = cenSonNC(null, 'ola', -99); if (!L) return;
  put_(BRU.SEA + 300, () => { const zq = BRU.SEA + 3, yp = PJ(CAM.x, -30, BRU.SEA - 46)[1], s = PS(zq), X0 = CAM.x - 1500, X1 = CAM.x + 1500, medio = (SW / 2 + 60) / s, V0 = CAM.x - CAM.tx / s - medio, V1 = CAM.x - CAM.tx / s + medio; if (yp < -560) return;
    ctx.save(); ctx.beginPath(); ctx.rect(-SW, -700, SW * 2, yp + 700); ctx.clip();
    for (const tb of L) { const e = t - tb; if (e < -1.5 || e > 3.6) continue; const g = Math.abs(tb - G) < .02 ? 1 : 0, k = g ? 1 : .6;
      /* viene */
      if (e < .12) { const u = clamp(1 + e / 1.4), z = lerp(BRU.SEA + 620, BRU.SEA + 18, u * u), a = .55 * k * sm(u * 1.4) * clamp((.12 - e) / .12);
        ctx.strokeStyle = `rgba(226,236,255,${a})`; ctx.lineWidth = Math.max(.8, (2 + 6 * u) * (1 + .8 * g) * PS(z)); ctx.beginPath();
        for (let x = X0; x <= X1; x += 100) { const p = PJ(x, -(2 + 10 * u * (1 + g)), z + Math.sin(x * .004 + tb) * 14); if (x === X0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
      /* rompe: una cortina de agua con la cresta de espuma, desigual, y gotas sueltas por encima */
      if (e >= 0) { const dur = g ? 2.5 : 1.4, u = e / dur; if (u < 1) { const hm = g ? 104 : 52, paso = 9, a = k * (1 - sm((u - .34) / .66)), sube = Math.sin(Math.min(1, u * 1.7) * PI * .5), cae = sm((u - .4) / .6), env = sube * (1 - .78 * cae), P = [];
          for (let x = Math.floor(V0 / paso) * paso; x <= V1; x += paso) { const nz = .5 + .2 * Math.sin(x * .021 + tb * 7) + .18 * Math.sin(x * .057 + tb * 3) + .12 * Math.sin(x * .13 + tb * 11); P.push([x, 26 + (hm - 26) * env * clamp(.3 + .95 * nz, .25, 1.1)]); }
          if (P.length > 1) { ctx.fillStyle = `rgba(226,236,255,${a * .17})`; ctx.beginPath(); { const b = PJ(P[0][0], -20, zq); ctx.moveTo(b[0], b[1]); } for (const [x, h] of P) { const p = PJ(x, -h, zq); ctx.lineTo(p[0], p[1]); } { const b = PJ(P[P.length - 1][0], -20, zq); ctx.lineTo(b[0], b[1]); } ctx.closePath(); ctx.fill();
            P.forEach(([x, h], i) => { const h1 = hsh(i, tb), h2 = hsh(i, tb + 3.1); if (hsh(i, tb + 7.7) < .3) return; const p = PJ(x + (h1 - .5) * 9, -(h + (h2 - .6) * (5 + 9 * env)), zq), r = (1.2 + 1.9 * h2) * (g ? 1.25 : 1) * s;
              ctx.fillStyle = `rgba(244,248,255,${a * (.34 + .3 * h1)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] + (h2 - .5) * 6 * s, p[1] + (2.5 + 4 * h1) * s, r * .8, 0, TAU); ctx.fill();
              if (i % (g ? 2 : 4) === 0) for (let j = 0; j < (g ? 2 : 1); j++) { const hh = hsh(i * 7 + j, tb + 5), q = PJ(x + (hh - .5) * 60 * u, -(h + (6 + 34 * hsh(i + j * 13, tb + 9)) * (g ? 1.5 : .7) * Math.sin(Math.min(1, u * 2.2) * PI * .5) - 50 * cae * cae), zq); ctx.fillStyle = `rgba(250,252,255,${a * (.5 + .4 * hh)})`; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(.7, (.5 + .8 * hh) * s), 0, TAU); ctx.fill(); }
              if (g && i % 14 === 4) LGT(p[0], p[1] + 20 * s, 70 * s, '206,222,255', .17 * a); }); } } }
      /* la resaca */
      if (e > .25) { const a = k * .42 * sm((e - .25) / .4) * (1 - sm((e - .9) / 2.6)); ctx.strokeStyle = `rgba(236,242,255,${a})`; ctx.lineWidth = Math.max(.8, 5 * s); ctx.beginPath();
        for (let x = X0; x <= X1; x += 80) { const p = PJ(x, -(31 + 5 * Math.sin(x * .013 + tb * 3) + 3 * Math.sin(x * .031 + e * 2)), zq); if (x === X0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke(); } }
    ctx.restore(); }); }
/* la plaza de noche por el ventanal de la cabina de Lola (el estudio enseña la de día): la misma vista, oscurecida, con las ventanas del
   Ayuntamiento encendidas, el reloj en las nueve y media y dos farolas. Una vez */
function radVistaNC() { if (RAD_NC.vista) return RAD_NC.vista; if (typeof MCX === 'undefined' || !MCX.vistaPlaza || !MCX.vistaPlaza.c) return null;
  const V = MCX.vistaPlaza, w = V.w ?? 560, h = V.h ?? 140, T = tex(w, h, V.d ?? 2), g = T.g, r = mulberry32(2130);
  g.drawImage(V.c, 0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(54,60,118)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  { const sk = g.createLinearGradient(0, 0, 0, 70); sk.addColorStop(0, 'rgba(8,10,30,.72)'); sk.addColorStop(1, 'rgba(8,10,30,0)'); g.fillStyle = sk; g.fillRect(0, 0, w, 70); }
  for (let i = 0; i < 46; i++) { const x = r() * w, y = r() * 64; if ((x > 114 && x < 446 && y > 34) || (x > 244 && x < 316 && y > 2)) continue; g.fillStyle = `rgba(255,250,230,${.35 + r() * .55})`; g.fillRect(x, y, 1.3, 1.3); }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { if (r() < .36) continue; g.fillStyle = 'rgba(255,208,128,.16)'; g.fillRect(130 + i * 38, 44 + j * 36, 26, 40); g.fillStyle = 'rgb(255,210,132)'; g.fillRect(136 + i * 38, 56 + j * 36, 14, 22); g.beginPath(); g.arc(143 + i * 38, 56 + j * 36, 7, PI, 0); g.fill(); }
  g.fillStyle = 'rgb(255,242,204)'; g.beginPath(); g.arc(280, 26, 12, 0, TAU); g.fill(); g.strokeStyle = 'rgb(60,50,40)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(280, 26); g.lineTo(280, 35.5); g.moveTo(280, 26); g.lineTo(274.2, 24.4); g.stroke();
  for (const x of [150, 410]) { const gl = g.createRadialGradient(x, 116, 0, x, 116, 28); gl.addColorStop(0, 'rgba(255,214,150,.8)'); gl.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gl; g.fillRect(x - 28, 88, 56, 56); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(x - 1.5, 112, 3, 5); }
  return RAD_NC.vista = T; }
LOAD_MO.push(['Poniendo la mesa del fondo…', () => { cenMejillasNC(); radVistaNC(); }]);

/* =====================================================================
   LA TERRAZA, CON TODOS (las dos escenas la pintan por aquí: es el empalme)
   E = { mantel 0…1, platos, suena 0…1, copia: { bajo, x, z, barra 0…1, habla 0…1, anda, fase, a }, ramiro: { f, eco, hunde, sombrero, quita, flip },
     rosa: null | { x, y, z, f, flip, zs, anda, rubor }, gente(id) → { f, flip, y, fuera }, duplex: [x, z, { f, flip, y }], alba: [x, z, f],
     lina: null | [x, z, f] (de pie, con su paraguas), sinOlas, extra(put_, S) }
   ===================================================================== */
function cenTerrazaNC(t, E) { const N = NCV.TERRAZA, S = cenSitiosNC(), C = E.copia || {}, m = clamp(E.mantel ?? 0), R = E.ramiro || {}, zsM = S.zs;
  const items = put_ => { if (!E.sinOlas) cenOlasNC(put_, t);
    /* Ramiro, en su silla con cojines */
    if (typeof ramiroMesaNC === 'function') ramiroMesaNC(put_, t, S.ramiro[0], S.ramiro[2], { y: S.ramiro[1], zs: zsM, f: R.f, eco: R.eco, hunde: R.hunde, sombrero: R.sombrero, quita: R.quita, flip: R.flip });
    else if (typeof ramiroCV === 'function') ramiroCV(put_, t, S.ramiro[0], S.ramiro[2], { y: S.ramiro[1], sentado: 1, zs: zsM, f: R.f, sombrero: R.sombrero, quita: R.quita, flip: R.flip, shadow: false });
    /* Rosa */
    if (E.rosa) { const r = E.rosa; if (r.y <= 31) cenSombraNC(put_, r.x, r.z, 24);
      vecTP(put_, t, 'rosa', { ...(r.anda ? andarTP(t, .24) : {}), ...(r.f || {}) }, r.x, r.z, { y: r.y, zs: r.zs ?? zsM, flip: r.flip ?? true, shadow: false, after: () => cenRuborNC(r.x, r.y, r.z, r.rubor ?? 0, r.flip ?? true) }); }
    /* la Copia, cuando ya no está debajo de la mesa */
    if (!C.bajo && typeof copiaCV === 'function') copiaCV(put_, t, C.x, C.z, { y: 30, zs: cenZsNC(C.z), flip: false, a: C.a, ...(C.anda ? { anda: 1, fase: C.fase } : {}), scan: (C.barra ?? 0) > .5 ? .08 + .72 * (.5 - .5 * Math.cos(t * TAU / 2.6)) : undefined });
    /* las parejas */
    for (const id in S.asientos) { const p = S.asientos[id], g = (E.gente && E.gente(id)) || {}; if (g.fuera) continue; const o = { y: p[1] + (g.y ?? 0), zs: cenZsNC(p[2]) + .0005, shadow: false, flip: g.flip };
      if (id === 'prospero') alcaldeNC(put_, t, g.f || {}, p[0], p[2], o); else vecTP(put_, t, id, g.f || {}, p[0], p[2], o); }
    /* los que miran, de pie */
    if (E.duplex) cenDuplexNC(put_, t, E.duplex[0], E.duplex[1], E.duplex[2] || {});
    if (E.alba) { cenSombraNC(put_, E.alba[0], E.alba[1], 20); albaNC(put_, t, E.alba[2] || {}, E.alba[0], E.alba[1], { y: 30 + (E.alba[3] ?? 0), zs: cenZsNC(E.alba[1]), shadow: false }); }
    if (E.lina) { const [x, z, f, y] = E.lina, o = { y: 30 + (y ?? 0), zs: cenZsNC(z), shadow: false }; cenSombraNC(put_, x, z, 20); if (typeof iniLinaNC === 'function') iniLinaNC(put_, t, f || {}, x, z, o); else vecTP(put_, t, 'lina', f || {}, x, z, o); }
    if (E.extra) E.extra(put_, S); };
  if (typeof terrazaNC === 'function') terrazaNC(t, { hour: CEN_NC.HOUR, mantel: m, platos: E.platos ?? 2, suena: E.suena ?? 0, items,
    debajo: C.bajo ? p => { if (typeof copiaBajoNC === 'function') copiaBajoNC(p, t, C.x, C.z, { y: 30, mantel: m, barra: C.barra ?? 1, flip: false, ...(C.anda ? { anda: 1, fase: C.fase } : {}) }); } : null,
    encima: C.bajo ? p => p(0, () => { if (typeof apuntaNC === 'function') apuntaNC(t, N.copia[0], 30, N.copia[1], { habla: C.habla ?? 0, barra: C.barra ?? 1, esquina: 1, a: 1 - sm(seg(m, .2, .75)) }); }) : null });
  else drawBruma(t, { hour: CEN_NC.HOUR, mist: 0, items });
  postFx(t, typeof VAL_TERRAZA_NC !== 'undefined' ? { tone: VAL_TERRAZA_NC.tono, vig: VAL_TERRAZA_NC.vig } : { tone: CEN_NC.TONO, vig: CEN_NC.VIG });
  return S; }
/* la caja de diálogo, en la terraza, siempre arriba (abajo están la mesa y la rendija) */
function cenCajaNC(arriba = true) { for (const q of ['rosa', 'ramiro', 'copia', 'lola', 'duplex', 'lina']) POS[q] = arriba ? H : 0; }

/* =====================================================================
   LA CENA · la terraza de Brasa y Bruma, domingo, a las nueve
   Planos: la terraza, con el mar (Ramiro, solo en la mesa del fondo, se inclina hacia el mantel) · la mesa: llega Rosa y se sienta · los dos:
   «Has venido sin el traje de pingüino.» · A RAS DE TARIMA: la rendija verde se enciende; la Copia lo dice, él lo repite · Rosa · otra vez,
   más cerca · Rosa · y otra, más deprisa · Ramiro: «Es lo mejor que...» · Rosa: «¿Por qué hablas con eco?» · los dos: Rosa levanta el
   mantel: la Copia · Ramiro · Rosa · los tres: la Copia sale (tac, tac); el mantel cae; «Hoy cena aquí.» · la mesa, desde arriba: el tercer plato.
   ===================================================================== */
function cenTiemposNC() { if (CEN_T_NC) return CEN_T_NC; const S = NCCEN, r2 = cenR2NC, son = (k, def) => cenSonNC('NCCEN', k, def);
  return CEN_T_NC = { pasos: son('pasosRosa', r2(S.mesa + .2)), sienta: son('sienta', r2(S.mesa + 1.5)), rendija: son('rendija', r2(S.apunta + .2)), apunta: son('apunta', ['a1', 'a2', 'a3', 'a4'].map(k => r2(S[k] - .12))),
    mantel: son('mantel', [r2(S.mantel + .5), r2(S.mantel + 1.5)]), tacs: son('tacs', [r2(S.salE - .75), r2(S.salE - .15)]), plato: son('plato', r2(S.plato + .8)), q: cenSonNC(null, 'tac', .6) }; }
function sceneCenaNC(t) { T_TP = t; SOL.on = 0; const S = NCCEN, T = cenTiemposNC(), N = NCV.TERRAZA, A = S.A, Q = CEN_NC, Z0 = cenSitiosNC();
  /* ----- Rosa: llega por delante de la mesa, da la vuelta a su silla y se sienta ----- */
  const tL = S.mesa - .1, tV = T.pasos + .85, [ra, rb] = Q.LLEGA, RO = rutaCB(t, [[tL, ...ra], [tV, ...rb], [T.sienta, Z0.rosa[0], Z0.rosa[2]]]), su = seg(t, tV, T.sienta), sentada = t >= T.sienta,
    lev = sm(seg(t, T.mantel[0], T.mantel[1])), cae = sm(seg(t, T.tacs[1] + .3, T.tacs[1] + .95)), m = lev * (1 - cae), coge = sm(seg(t, T.mantel[0] - .45, T.mantel[0])) * (1 - cae),
    pone = pulsoTP(t, T.plato - .8, T.plato + .3, .3, .3);
  const rosa = t < tL ? null : { x: RO.x + 5 * coge - 4 * pone, z: RO.z, y: 30 + (Z0.rosa[1] - 30) * sm(su) + Math.sin(su * PI) * 9 - 3 * coge * (1 - lev) + (sentada && t < T.sienta + .3 ? -2.5 * Math.sin((t - T.sienta) / .3 * PI) : 0), anda: RO.mueve && su <= 0, flip: su > .15 || RO.x > 1700, zs: su > .5 ? Z0.zs : cenZsNC(RO.z),
    f: { happy: win(t, tL, S.pinguinoE + .2, .2, .3) > .5 || win(t, S.anopasado + 1.9, S.congas - .1, .2, .2) > .5 || win(t, S.pesado - .1, S.quetal - .1, .2, .2) > .5 || win(t, S.e3, S.eco - .2, .2, .2) > .5 || win(t, T.mantel[1] + .9, S.buenasC, .2, .2) > .5 || win(t, S.apuntador - .1, S.sal - .1, .2, .2) > .5 || t >= S.claro - .1,
      wide: win(t, T.mantel[1] - .15, T.mantel[1] + .8, .1, .2) > .5 } };
  /* ----- la Copia: debajo de la mesa, con la barra encendida desde `rendija`; apunta; sale con dos «tac» y se queda en copiaFuera ----- */
  const fase = cenFaseNC(t, T.tacs), av = cenAvanceNC(fase), P0 = N.copia, P1 = Q.SALE, P2 = N.copiaFuera, enMarcha = fase > 0 && fase < T.tacs.length,
    cx = av <= 1 ? lerp(P0[0], P1[0], av) : lerp(P1[0], P2[0], av - 1), cz = av <= 1 ? lerp(P0[1], P1[1], av) : lerp(P1[1], P2[1], av - 1),
    habla = Math.max(...['a1', 'a2', 'a3', 'a4'].map((k, i) => pulsoTP(t, T.apunta[i], S[k + 'E'] + .1, .08, .3))) * (.8 + .2 * Math.sin(t * 13)), dice = win(t, S.buenasC - .1, S.buenasCE, .1, .2) > .5,
    copia = { bajo: fase < .55, x: cx, z: cz, barra: sm(seg(t, T.rendija, T.rendija + .3)), habla: Math.max(habla, dice ? .8 : 0), anda: enMarcha, fase };
  /* ----- Ramiro: habla con el mantel; se pone tieso cuando llega Rosa; se inclina a oír y repite ----- */
  const oye = Math.max(...['a1', 'a2', 'a3', 'a4'].map((k, i) => pulsoTP(t, T.apunta[i] - .1, S[k + 'E'] + .12, .15, .12))), ensaya = win(t, A + 1.0, tL - .5, .3, .3) * (.6 + .4 * Math.sin((t - A) * 2.2) ** 2),
    ramiro = { eco: Math.max(oye, ensaya > .3 ? 1 : 0), f: { wide: win(t, tL - .2, T.sienta + .3, .1, .3) > .5 || win(t, S.e4 + .5, S.ecoE, .1, .2) > .5 || win(t, T.mantel[0] + .3, S.buenasCE, .1, .3) > .5 || win(t, S.cena - .1, S.cenaE, .1, .2) > .5 } };
  /* ----- las cámaras ----- */
  const gen = cEnc(1160, 1250, 1.1, -100, 160, 560, -170), mesa = cEnc(1620, 1335, 3.2, -96, 40, 900, -132), dos = cenCamNC(1620, 4.6), ras = k => cenCamNC(1620, k, { cy: -62, cz: 1000 }),
    rosaC = cenCamNC(1722, 6.6, { h: 137, en: .31 }), ramC = cenCamNC(1550, 9.2), tres = cenCamNC(1584, 4.5, { en: .3 }), alto = cenCamNC(1586, 4.7, { cy: -235, en: .29 });
  camSet(planoTP(t, [[A, cenLentoNC(gen, A, S.mesa, 1.07)], [S.mesa - .08, mesa], [S.pinguino - .2, cenLentoNC(dos, S.pinguino, S.apunta, 1.03)],
    [S.apunta, cenLentoNC(ras(4.9), S.apunta, S.anopasado, 1.03)], [S.anopasado - .12, rosaC], [T.apunta[1] - .1, cenLentoNC(ras(5.15), T.apunta[1], S.pesado, 1.02)], [S.pesado - .12, rosaC],
    [T.apunta[2] - .1, cenLentoNC(ras(5.35), T.apunta[2], S.e4, 1.03)], [S.e4 - .1, ramC], [S.eco - .12, rosaC], [S.mantel - .06, cenLentoNC(dos, S.buenas, S.sal, 1.08)],
    [S.sal - .12, tres], [S.plato - .06, cenLentoNC(alto, S.plato, S.END, 1.04)]]));
  fill('#000');
  /* el tercer plato: sale de su lado, cruza la mesa y se posa (¡clinc!, en `plato`) */
  const up = seg(t, T.plato - .7, T.plato), [fx, fz] = N.fondo, hayPlato = up > 0 && t < T.plato;
  cenTerrazaNC(t, { mantel: m, platos: t >= T.plato ? 3 : 2, copia, ramiro, rosa,
    gente: id => ({ flip: id === 'valeria' || id === 'fermin' || id === 'clemencia', f: { happy: id === 'valeria' || id === 'lina' || id === 'clemencia' } }),
    duplex: [...N.miran.duplex, {}], alba: [...N.miran.alba, {}],
    extra: (put_, Z) => { if (hayPlato) put_(cenZsNC(fz) - .0006, () => { const u = sm(up), [a, b] = Q.PLATO, x = fx + lerp(a[0], b[0], u), z = fz + lerp(a[2], b[2], u), y = Z.top + lerp(a[1], b[1], u) + Math.sin(u * PI) * 7, s = PS(z), p = PJ(x, -y, z), ta = PJ(x, -Z.top, z - 12.5), tb = PJ(x, -Z.top, z + 12.5), w = 12.5 * s, hh = Math.max(1.2 * s, Math.abs(ta[1] - tb[1]) / 2);
        ctx.globalAlpha = clamp(up * 5); ctx.fillStyle = 'rgba(110,100,110,.25)'; ctx.beginPath(); ctx.ellipse(p[0] + 1.4 * s, p[1] + (1.2 + 7 * Math.sin(u * PI)) * s, w, hh, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,255,252)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w, hh, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(170,164,160,.6)'; ctx.lineWidth = Math.max(.5 / U, .5 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], w * .68, hh * .68, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; });
      if (typeof ono === 'function') put_(-300, () => { T.tacs.forEach((c, i) => { if (t >= c && t < c + .4) ono('tac', t, c, (i ? P2[0] : P1[0]) + 40, 40, (i ? P2[1] : P1[1]) - 6, '#c8d0e0', .4); }); }); } });
  cenCajaNC(true);
  fadeTo('#000', 1 - seg(t, A, A + .8)); }

/* =====================================================================
   ESTA VA PARA ROSA · la cabina de Lola y la terraza, a las nueve y media
   Planos: LA CABINA (de noche): Lola abre el buzón · la terraza, por el altavoz: Lina y Fermín · Teo y Valeria · la terraza escucha · la mesa del
   fondo: «Y esta va para Rosa Mijares.» · la terraza entera se vuelve · LA CARTA: los dos (él se hunde y mira para otro lado); Ramiro; Rosa ·
   «¡Oooh!» · Rosa · los dos: «Me las has dicho tú.» · Ramiro y la Copia: «Es lo que hay.» · Rosa: «No. Falta una.» · los tres: DE TÚ: 0;
   «De tú: no consta.» · Rosa: «Llevo desde Reyes…» · los tres: la Copia apaga la barra y da un tac atrás; Ramiro se quita el sombrero · LOS
   DOS, QUIETOS, CON EL MAR: «Rosa.» «...Te quiero.» La ola. · Rosa, colorada: «...Has tardado, Ramiro.» · los dos: «...Cuac.» «Ese sí vale.» ·
   LA COPIA Y SU LETRERO: ¿REGISTRAR? · con Madame Dúplex y Lina: NO; el letrero se apaga; «Hay cosas que no se copian, querida.» · LA CABINA:
   Lola, que no sabe qué ha pasado. Fundido.
   ===================================================================== */
function radTiemposNC() { if (RAD_T_NC) return RAD_T_NC; const S = NCRAD, r2 = cenR2NC, son = (k, def) => cenSonNC('NCRAD', k, def), ola = cenSonNC(null, 'ola', r2(S.ola + .3));
  return RAD_T_NC = { c1: r2(S.paraLina - .2), c2: r2(S.oyentes - .2), sintonia: son('sintonia', r2(S.abro - 1.1)), sobres: son('sobres', [r2(S.paraLina - .25), r2(S.paraTeo - .25), r2(S.paraRosa - .3)]), silencio: son('silencio', r2(S.silencio + .2)),
    ooh: son('ooh', r2(S.ooh + .25)), falta: son('falta', r2(S.falta + .5)), calla: son('calla', [r2(S.esperando), r2(ola - 1.3)]), barraOff: son('barraOff', r2(S.solo + .5)), tacAtras: son('tacAtras', r2(S.solo + 1.3)), sombrero: son('sombrero', r2(S.solo + 2.3)), ola,
    registra: son('registra', [0, .63, 1.26, 1.89].map(d => r2(S.registra + .15 + d))), no: son('no', r2(S.norepetido + .58)), apaga: son('apaga', r2(S.niapuntado + .9)), sintoniaFin: son('sintoniaFin', r2(S.oyentesE + .25)) }; }
/* LA CABINA DE LOLA, de noche: el saco del buzón, lleno al principio y vacío al final */
function radCabinaNC(t, T, fin) { const S = NCRAD, wide = cEnc(0, 620, 1.05, -120, 40, 50, -150), lola = typeof cuTP === 'function' ? cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 }) : wide, tC = S.abro - .2;
  camSet(fin ? planoTP(t, [[T.c2, cenLentoNC(lola, T.c2, S.oyentesE, 1.04)], [S.oyentesE + .12, cenLentoNC(wide, S.oyentesE, S.END, 1.04)]]) : planoTP(t, [[S.A, cenLentoNC(wide, S.A, tC, 1.05)], [tC, cenLentoNC(lola, tC, T.c1, 1.04)]]));
  fill('#120c14');
  const f = fin ? { happy: false, wide: t < S.oyentes + 1.6 } : { happy: true }, carta = !fin && t >= T.sobres[0] - .45 ? 'tarjeta' : null, k0 = typeof MCX !== 'undefined' ? MCX.vistaPlaza : null, v = radVistaNC();
  if (v) MCX.vistaPlaza = v;
  try { if (typeof cabinaNC === 'function') cabinaNC(t, { saco: fin ? 0 : 1, carta, f, oyentes: fin ? 1311 : 1204 + 107 * seg(t, S.A, T.c1) });
    else cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => { if (typeof stool === 'function') stool(CB.SEAT.x, CB.SEAT.z + 4, 46); }); vecTP(put_, t, 'lola', { phones: true, ...f }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false }); } }); }
  finally { if (v) MCX.vistaPlaza = k0; }
  postFx(t, { tone: RAD_NC.TONO, vig: RAD_NC.VIG }); POS.lola = 0; }
function sceneRadioNC(t) { T_TP = t; SOL.on = 0; const S = NCRAD, T = radTiemposNC(), N = NCV.TERRAZA, Q = CEN_NC, Z0 = cenSitiosNC();
  if (t < T.c1 || t >= T.c2) { radCabinaNC(t, T, t >= T.c2); fadeTo('#000', seg(t, S.END - .8, S.END - .06)); return; }
  /* ----- la Copia: de pie junto a la mesa, con la barra encendida; la apaga y da un tac atrás ----- */
  const fase = cenFaseNC(t, [T.tacAtras]), copia = { bajo: false, x: N.copiaFuera[0] - Q.ATRAS * cenAvanceNC(fase), z: N.copiaFuera[1], barra: t < T.barraOff ? 1 : 0, anda: fase > 0 && fase < 1, fase };
  /* ----- Ramiro: se hunde con la carta y mira para otro lado; se endereza; se quita el sombrero ----- */
  const hunde = sm(seg(t, S.paraRosaE - .3, S.l1 + 2.2)) * (1 - .45 * sm(seg(t, S.faltauna, S.faltauna + .5))) * (1 - sm(seg(t, T.barraOff + .2, T.sombrero))), quita = seg(t, T.sombrero, T.sombrero + .72), aparta = t >= S.l1 + 1.2 && t < S.lasse - .3,
    ramiro = { hunde, flip: aparta, sombrero: t >= T.sombrero ? 'ala' : 'puesto', quita, f: { wide: win(t, S.paraRosa + .5, S.silencio + 1.2, .1, .3) > .5 || win(t, S.faltauna + .2, S.detu, .1, .3) > .5, blink: t >= T.calla[0] && t < T.ola + 1 ? false : undefined } };
  if (ramiro.f.blink === undefined) delete ramiro.f.blink;
  /* ----- Rosa: tranquila; se le sube el color después de la ola ----- */
  const rubor = sm(seg(t, T.ola + .6, S.tardado + .4)) * (1 - .35 * sm(seg(t, S.registra, S.registra + 4))), quieta = t >= T.calla[0] && t < T.ola + 1,
    rosa = { x: Z0.rosa[0], y: Z0.rosa[1], z: Z0.rosa[2], rubor, f: { wide: win(t, S.paraRosa + .7, S.silencio + .6, .1, .3) > .5, happy: win(t, S.l3 + 1.4, S.ooh + 1.6, .2, .3) > .5 || win(t, S.todas - .1, S.loquehay - .1, .2, .2) > .5 || t >= S.tardado + 1.2, ...(quieta ? { blink: false } : {}) } };
  /* ----- la terraza: las parejas escuchan su carta; todos se vuelven; «¡Oooh!» ----- */
  const der = { valeria: 1, fermin: 1, clemencia: 1 }, orden = ['clemencia', 'prospero', 'fermin', 'lina', 'valeria', 'teo'], tOoh = T.ooh, enPie = t >= S.l1,
    gente = id => { const i = orden.indexOf(id), tv = T.silencio + i * .09, vuelto = t >= tv, salto = (t >= tv && t < tv + .28 ? Math.sin((t - tv) / .28 * PI) * 3 : 0) + (t >= tOoh + i * .05 && t < tOoh + i * .05 + .5 ? Math.abs(Math.sin((t - tOoh - i * .05) / .25 * PI)) * 3.5 : 0);
      if (id === 'lina' && enPie) return { fuera: true };
      const f = { wide: win(t, tv, tv + 1.6, .1, .3) > .5, happy: (id === 'lina' && t < S.escuchan) || (id === 'valeria' && win(t, S.paraTeo, S.paraRosa, .2, .3) > .5) || (id === 'clemencia' && t < T.silencio) || (t >= tOoh && t < S.registra),
        blush: (id === 'fermin' && win(t, S.paraLina + 1.3, S.paraRosa, .2, .4) > .5) || (id === 'teo' && win(t, S.paraTeo + 1.0, S.paraRosa + 1, .2, .4) > .5) };
      if (quieta) f.blink = false;
      return { flip: der[id] ? !vuelto : false, y: salto, f }; },
    W = Q.MIRAN, oohY = t >= tOoh && t < tOoh + .5 ? Math.abs(Math.sin((t - tOoh) / .25 * PI)) * 3 : 0, calma = quieta ? { blink: false } : {},
    duplex = enPie ? [...W.duplex, { f: { wide: win(t, S.norepetido - .2, S.niapuntado, .1, .3) > .5, ...calma }, y: oohY }] : [...N.miran.duplex, { f: { wide: win(t, T.silencio, T.silencio + 1.5, .1, .3) > .5 } }],
    alba = [...(enPie ? Q.ALBA : N.miran.alba), { wide: win(t, T.silencio, T.silencio + 1.5, .1, .3) > .5, happy: t >= tOoh, ...calma }, oohY],
    lina = enPie ? [...W.lina, { wide: win(t, S.niapuntado - .2, S.nosecopian, .1, .3) > .5, happy: win(t, tOoh, S.todas, .2, .3) > .5, ...calma }, oohY] : null;
  /* ----- las cámaras ----- */
  const gen = cEnc(1160, 1250, 1.1, -100, 160, 560, -170), gen2 = cEnc(1160, 1250, 1.25, -100, 130, 560, -170), dos = cenCamNC(1620, 4.6), rosaC = cenCamNC(1722, 6.6, { h: 137, en: .31 }), ramCop = cenCamNC(1482, 5.4, { cx: 1680 }),
    tres = cenCamNC(1580, 4.6), quiero = cenCamNC(1627, 5.5, { cy: -200, en: .3 }), linaFer = cenCamNC(980, 4.6, { z: 1300, cz: 915, h: 172, en: .29 }), teoVal = cenCamNC(620, 4.4, { z: 1200, cz: 815, h: 152, en: .34 }),
    copA = cenCamNC(1390, 7.4, { z: 1330, h: 30, en: .84, cz: 1215, cy: -75 }), copB = cenCamNC(1262, 4.25, { z: 1330, h: 30, en: .86, cz: 1215, cy: -75 }), tB = S.norepetido - .12;
  camSet(planoTP(t, [[T.c1, cenLentoNC(linaFer, T.c1, S.paraTeo, 1.03)], [S.paraTeo - .15, cenLentoNC(teoVal, S.paraTeo, S.escuchan, 1.03)], [S.escuchan, cenLentoNC(gen, S.escuchan, S.paraRosa, 1.03)], [S.paraRosa - .12, dos], [S.silencio, gen2],
    [S.l1 - .15, cenLentoNC(dos, S.l1, S.l2, 1.05)], [S.l2 - .1, cenLentoNC(ramCop, S.l2, S.l3, 1.03)], [S.l3 - .1, cenLentoNC(rosaC, S.l3, S.ooh, 1.03)], [S.ooh, gen2], [S.lasse - .15, rosaC], [S.todas - .12, dos], [S.loquehay - .12, ramCop],
    [S.faltauna - .12, rosaC], [S.falta, tres], [S.esperando - .12, rosaC], [S.solo, tres], [S.rosa - .3, quiero], [S.tardado - .15, rosaC], [S.cuac - .15, quiero], [S.registra, copA], [tB, copB]]));
  fill('#000');
  const suena = Math.max(...['paraLina', 'paraTeo', 'paraRosa', 'l1', 'l2', 'l3'].map(k => pulsoTP(t, S[k], S[k + 'E'], .12, .3)));
  cenTerrazaNC(t, { mantel: 0, platos: 3, suena, copia, ramiro, rosa, gente, duplex, alba, lina,
    extra: put_ => { if (typeof ono === 'function' && t >= tOoh && t < tOoh + .9) put_(-300, () => { ono('¡Oooh!', t, tOoh, 720, 190, 1200, '#ffd0dc', .9); ono('¡Oooh!', t, tOoh + .06, 1000, 200, 1300, '#ffe9b0', .84); ono('¡Oooh!', t, tOoh + .1, 1330, 250, 1190, '#ffd0dc', .8); }); } });
  cenCajaNC(true);
  /* ----- los letreros de la Copia (pantalla) ----- */
  /* DE TÚ: 0 (lo que le consta): en el plano de los tres, hasta que apaga la barra */
  { const a = Math.max(pulsoTP(t, T.falta, S.esperando - .12, .1, .01), pulsoTP(t, S.solo, T.barraOff + .25, .01, .25)); if (a > .01 && typeof letreroNC === 'function') letreroNC(t, { lineas: [[T.falta, RAD_NC.LETRERO[0]], [T.falta + .45, RAD_NC.LETRERO[1], 'ambar']], x: .06, y: .43, px: 34, a, cursor: t < T.barraOff }); }
  /* ¿REGISTRAR? … NO */
  if (t >= S.registra && typeof registrarNC === 'function') { const B = t >= tB; registrarNC(t, { t0: T.registra[0], ts: T.registra, tNo: T.no, tApaga: T.apaga, x: B ? .5 : .08, y: B ? .34 : .42, px: B ? 40 : 46 }); } }
