/* =====================================================================
   DR. NO CONSTA · LA BÓVEDA (agente F2)
   sceneBovedaDN (DNBOVEDA): el refugio de A.L.M.A. bajo tierra (bovedaAlmaDN, B2), la mañana del toque de queda. Almagre entero apiñado en los
     bancos y en las literas, con mantas; las bombillas en jaula. Los dos últimos bajan por la compuerta abierta. Lina reparte agua del manantial
     («Agua para todos…»). Beige cierra la compuerta («Compuerta cerrada…»): el volante gira, ¡CLONG!, las bombillas parpadean. Tequila, de pie en
     el banco con su bandeja de vasos (secando uno, por costumbre), narra («Aquella mañana…»: sobre los vecinos; «Hasta mi bar.», él). Rosa: «Las
     imprime el Gran Escáner…»; Ramiro: «A su copia.». LA TETERA pone en el cajón el espejo de bolsillo y, delante, la copiadora de juguete: copia
     (la raya de luz, los folios que salen) y SE ATASCA (sacudida, la lucecita roja, el humo, un folio que salta). «Una fotocopiadora que se ve en un
     espejo, se atasca.» «Y cuando el original se atasca…». TODOS MIRAN A LA COPIA (se vuelven hacia ella). «...Yo soy su original.» «Tendrías que
     atascarte.» «¿Y luego?» «Luego... no lo sé.» Silencio: plano corto de la Copia con su clavel, que se acerca despacio. «Yo me atasco.»
     Ramiro y la Copia van hacia la compuerta, que se abre (la luz del día por el suelo); Rosa, en primer término: «Volved los dos.» Los dos se paran,
     se vuelven a mirarla y siguen.
   Los instantes de lo que suena son los de SON_DN.DNBOVEDA (65_musica.js, leídos al dibujar, con guarda; si no está, las mismas cuentas desde las
   marcas): cierra (¡CLONG!), volante, agua, tetera, juguete, atasco, mira, decide, abre. Lo de otros módulos (bovedaAlmaDN, SITIOS2_DN, vecTP,
   tequilaMQ, ramiroMQ, copiaMT, vasoBarMQ, copiadoraJuguete, espejo) se llama con guarda. Ayudas: empiezan por «bov» y acaban en DN.
   Todo es función de t; sin ctx.filter.
   ===================================================================== */
/* LOS SITIOS (de SITIOS2_DN.sitios.BOVEDA, movidos para la cámara). RAM y COP a los lados del cajón (MESA, tablero a 46); la TETERA a su derecha
   (detrás del cajón no se le vería la cara; con «no lo sé» se retira junto a Rosa (TET2): deja sola a la Copia en su plano corto); ROSA, a la izquierda; LINA delante de las garrafas, mirando al banco de la derecha (VASO: el vaso que
   le da al vecino 3); BEIGE y BOTONES a los lados de la compuerta; TEQUILA de pie en el banco de delante a la derecha, con la BANDEJA a su lado.
   QUIEN: quién es cada uno de los 15 vecinos de la bóveda (los mismos que salen al final del tejado, sin Beige ni Botones, que aquí están en la
   compuerta: en su lugar, Mateo y el alcalde). LLEGAN: los que aún bajan por la compuerta al empezar [índice, desde, hasta] (s desde A).
   MANTA: los que tienen manta (los de los bancos y las literas) */
const BOV_DN = { RAM: [-150, 560], COP: [170, 560], TET: [86, 640], TET0: [130, 700], TET2: [-250, 700], ROSA: [-330, 650], LINA: [410, 690], BEIGE: [-250, 1330], BEIGE1: [-140, 1390], BOTONES: [236, 1350],
  TEQ: [610, 560, 44], BANDEJA: [548, 44, 562], MESA: [0, 46, 600], JUGUETE: [-14, 46, 596], ESPEJO: [26, 57, 604], PUERTA: [0, 1440],
  QUIEN: ['carmen', 'teo', 'anselmo', 'lola', 'hortensia', 'tito', 'paz', 'fermin', 'severino', 'valeria', 'aguada', 'mateo', 'prospero', 'brote', 'secamanos'],
  LLEGAN: { 13: [-.6, 4.4], 14: [.4, 4.0] }, MUEVE: { 12: [-430, 1050, 0, false], 14: [-540, 1320, 0, false] }, MANTA: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
  MANTAS: [[176, 62, 58], [64, 104, 150], [196, 150, 70], [92, 128, 84], [150, 84, 120], [180, 110, 70], [70, 90, 120], [200, 180, 150], [120, 60, 60], [86, 120, 140], [160, 120, 90], [110, 96, 140]] };
let BOV_T_DN = null;
/* un instante (o una lista) de SON_DN.DNBOVEDA[k], o el de reserva. SON_DN se declara después (65_musica.js): solo se lee al dibujar */
const bovSonDN = (k, def) => { let Z = null; try { Z = typeof SON_DN !== 'undefined' ? SON_DN : null; } catch (e) { Z = null; } const E = Z ? Z.DNBOVEDA : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const bovR2DN = v => Math.round(v * 100) / 100;
const bovEnDN = (t, a, b) => t >= a && t < b;
/* los instantes: cierra (¡CLONG!: la compuerta, cerrada), volante, agua (el gluglú: Lina da el vaso), tetera, juguete (empieza a copiar), atasco, mira,
   decide, abre (la compuerta se abre: se van) */
function bovTiemposDN() { if (BOV_T_DN && bovSonListoDN()) return BOV_T_DN; const V = DNBOVEDA, r2 = bovR2DN, cierra = bovSonDN('cierra', r2(V.cierra + .5));
  const T = { cierra, volante: bovSonDN('volante', r2(cierra - 1.1)), agua: bovSonDN('agua', r2(V.agua + .6)), tetera: bovSonDN('tetera', r2(V.tetera + .1)),
    juguete: bovSonDN('juguete', r2(V.regla1 + .5)), atasco: bovSonDN('atasco', r2(V.regla1E - .35)), mira: bovSonDN('mira', r2(V.mira + .1)), decide: bovSonDN('decide', r2(V.yomeatasco - .15)),
    abre: bovSonDN('abre', r2(V.van + .3)) };
  if (bovSonListoDN()) BOV_T_DN = T; return T; }
function bovSonListoDN() { try { return typeof SON_DN !== 'undefined' && !!SON_DN.DNBOVEDA; } catch (e) { return false; } }
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara (C[n]: argumentos de cEnc, una función de t que los da, o un
   objeto de cámara), con un empuje lento hasta el corte siguiente */
function bovCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function bovCamDN(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(seg(t, P.a, P.b)));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido: K = [[t, x, z], …] → { x, z, mueve, dir } (suave entre cada dos puntos) */
function bovRutaDN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = sm((t - a[0]) / Math.max(.01, b[0] - a[0])), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0 }; }
const bovVecDN = (put_, t, id, f, x, z, o) => { if (typeof vecTP === 'function') vecTP(put_, t, id, f, x, z, o); };
/* UNA MANTA echada por encima de quien está sentado en (x, h, z): cae por delante desde el pecho y cuelga del canto del banco; a cuadros */
function bovMantaDN(x, h, z, j) { if (z - CAM.z < 20) return; const c = BOV_DN.MANTAS[j % BOV_DN.MANTAS.length], w = 25 + 4 * hsh(j, 2.2), arr = h + 20 + 4 * hsh(j, 3.1), ab = h - (h > 0 ? 9 : 0), s = PS(z);
  const P = (dx, y) => PJ(x + dx, -y, z), q = [P(-w, arr - 3), P(-w * .4, arr + 2), P(w * .5, arr + 1), P(w, arr - 4), P(w + 3, ab), P(w * .3, ab - 3), P(-w * .4, ab - 1), P(-w - 3, ab)];
  ctx.save(); ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.quadraticCurveTo(q[1][0], q[1][1], (q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2); ctx.quadraticCurveTo(q[2][0], q[2][1], q[3][0], q[3][1]);
  ctx.lineTo(q[4][0], q[4][1]); ctx.quadraticCurveTo(q[5][0], q[5][1], (q[5][0] + q[6][0]) / 2, (q[5][1] + q[6][1]) / 2); ctx.quadraticCurveTo(q[6][0], q[6][1], q[7][0], q[7][1]); ctx.closePath();
  ctx.fillStyle = cssc(c); ctx.fill(); ctx.clip();
  /* los cuadros: dos franjas claras y una oscura, en las dos direcciones */
  const x0 = q[7][0], x1 = q[4][0], y0 = Math.min(q[0][1], q[3][1]) - 4 * s, y1 = q[5][1] + 2 * s, st = 11 * s;
  ctx.fillStyle = cssc(shc(c, .28), .45); for (let xx = x0 + st * .3; xx < x1; xx += st) ctx.fillRect(xx, y0, 2.4 * s, y1 - y0);
  ctx.fillStyle = cssc(shc(c, -.3), .35); for (let yy = y0 + st * .5; yy < y1; yy += st) ctx.fillRect(x0, yy, x1 - x0, 3 * s);
  /* los pliegues y la sombra de abajo */
  ctx.strokeStyle = cssc(shc(c, -.4), .5); ctx.lineWidth = Math.max(.7 / U, 1.1 * s); for (const f of [-.35, .2, .6]) { const a = P(w * f, arr - 2), b = P(w * f + 4, ab + 1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 3 * s, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); }
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(255,240,210,.18)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,14,10,.3)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.restore(); }
/* LA BANDEJA DE TEQUILA en el banco (x, h, z): redonda, de latón, con cinco vasos de agua */
function bovBandejaDN(t, x, h, z) { if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -h - 1.5, z);
  ctx.fillStyle = 'rgba(30,20,14,.35)'; ctx.beginPath(); ctx.ellipse(p[0] + 1.5 * s, p[1] + 2 * s, 26 * s, 6 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(150,120,64)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 1.2 * s, 25 * s, 6.4 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(206,174,104)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 25 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(186,154,88)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 21 * s, 4.8 * s, 0, 0, TAU); ctx.fill();
  if (typeof vasoBarMQ === 'function') for (const [dx, dz] of [[-12, 3], [0, 4], [12, 2], [-6, -3], [7, -3]]) vasoBarMQ(x + dx, h + 1.5, z + dz, { gas: false, lleno: .7, t });
  else { ctx.fillStyle = 'rgba(200,226,240,.8)'; for (const dx of [-12, 0, 12]) ctx.fillRect(p[0] + (dx - 3) * s, p[1] - 9 * s, 6 * s, 9 * s); } }
/* LA COPIADORA DE JUGUETE en el cajón (copiadoraJuguete de «Desde Rejilla»: jam 0…1, los folios que salen; en 1, la luz roja y el humo): baja
   (la pone la Tetera), copia (la raya de luz, de lado a lado) y se atasca (sacudida; un folio salta y cae en el cajón; la luz roja brilla) */
function bovJugueteDN(t, T, S) { const [x, y, z] = BOV_DN.JUGUETE, t0 = S.tetera + .55, u = sm(seg(t, t0, t0 + .4)), yy = y + 10 * (1 - u), al = clamp(u * 3);
  if (al <= .01 || z - CAM.z < 20) return; const jam = seg(t, T.juguete, T.atasco), s = PS(z);
  ctx.save(); ctx.globalAlpha = al;
  if (typeof copiadoraJuguete === 'function') copiadoraJuguete(t, x, yy, z, { jam: t >= T.atasco ? 1 : jam * .95 });
  else { const p = PJ(x, -yy, z); ctx.fillStyle = 'rgb(220,220,216)'; ctx.fillRect(p[0] - 16 * s, p[1] - 14 * s, 32 * s, 14 * s); }
  const p = PJ(x, -yy, z);
  /* la raya del escáner, de lado a lado, mientras copia */
  if (t >= T.juguete && t < T.atasco) { const w = ((t - T.juguete) * 3.3) % 1; ctx.fillStyle = 'rgba(200,250,255,.95)'; ctx.fillRect(p[0] - 16 * s + w * 30 * s, p[1] - 17 * s, 2 * s, 3.4 * s);
    if (typeof LGF === 'function') LGF(p[0] - 16 * s + w * 30 * s, p[1] - 16 * s, 16 * s, '170,240,255', .5); }
  /* el atasco: la lucecita roja que parpadea y brilla */
  if (t >= T.atasco) { const on = Math.floor((t - T.atasco) * 4) % 2 === 0 ? 1 : .45; ctx.fillStyle = `rgba(240,40,48,${on})`; ctx.fillRect(p[0] + 9 * s, p[1] - 11 * s, 4 * s, 3 * s);
    if (typeof LGF === 'function') LGF(p[0] + 11 * s, p[1] - 9.5 * s, 22 * s, '255,60,60', .55 * on); }
  ctx.restore();
  /* EL FOLIO QUE SALTA: sale por la bandeja al atascarse, sube dando vueltas y cae arrugado en el cajón */
  const v = (t - T.atasco) / .7; if (v > 0) { const q = clamp(v), fx = lerp(x - 18, x - 30, q), fy = y + 4 + Math.sin(q * PI) * 22 + (1 - q) * 4, f = PJ(fx, -fy, z - 6), rot = q < 1 ? q * 7 : 7;
    ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(rot); ctx.scale(1, q < 1 ? .5 + .5 * Math.abs(Math.cos(q * 9)) : .55); ctx.fillStyle = 'rgb(250,250,244)'; ctx.fillRect(-5 * s, -3.6 * s, 10 * s, 7.2 * s);
    ctx.strokeStyle = 'rgba(120,120,130,.6)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(-5 * s, -1 * s); ctx.lineTo(1 * s, .5 * s); ctx.lineTo(5 * s, -2 * s); ctx.moveTo(-3 * s, 3.6 * s); ctx.lineTo(-1 * s, -3.6 * s); ctx.stroke(); ctx.restore(); } }
/* EL ESPEJO DE BOLSILLO, de pie en el cajón, mirando a la copiadora (con su patita); baja un poco antes que ella */
function bovEspejoDN(t, S) { const [x, y, z] = BOV_DN.ESPEJO, t0 = S.tetera + .1, u = sm(seg(t, t0, t0 + .35)); if (u <= .01 || z - CAM.z < 20) return; const yy = y + 10 * (1 - u), s = PS(z);
  ctx.save(); ctx.globalAlpha = clamp(u * 3); const b = PJ(x + 4, -(BOV_DN.MESA[1]), z + 2), c = PJ(x, -yy, z); ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  if (typeof espejo === 'function') espejo(t, x, yy, z, 1, 0); else { ctx.fillStyle = 'rgb(200,220,240)'; ctx.beginPath(); ctx.arc(c[0], c[1], 10 * s, 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* LOS VECINOS: los 15 sitios de la bóveda (sentados, en las literas, de pie). Los dos últimos bajan por la compuerta al empezar. Desde `mira`, todos se
   vuelven hacia la Copia; con el ¡CLONG! y con el atasco, ojos como platos */
function bovVecinosDN(put_, t, T, R) { const Q = BOV_DN, A = DNBOVEDA.A, mira = t >= T.mira - .15, cx = Q.COP[0];
  R.vecinos.forEach((v, j) => { const [x, z, h, fl] = Q.MUEVE[j] || v; const id = Q.QUIEN[j % Q.QUIEN.length]; let px = x, pz = z, flip = fl, anda = false, a = 1;
    const L = Q.LLEGAN[j]; if (L) { const r = bovRutaDN(t, [[A + L[0], Q.PUERTA[0] + (j % 2 ? 30 : -30), Q.PUERTA[1]], [A + L[1], x, z]]); px = r.x; pz = r.z; anda = r.mueve; if (anda) flip = r.dir < 0; a = clamp((t - A - L[0]) / .5 + .4); }
    if (mira && !anda) flip = px > cx;
    const pasma = bovEnDN(t, T.cierra, T.cierra + .7) && hsh(j, 5.3) < .6 || bovEnDN(t, T.atasco, T.atasco + 1.3) || bovEnDN(t, T.mira, T.mira + 1.2) && hsh(j, 6.1) < .5;
    const f = { ...(id === 'prospero' ? { sash: true } : {}), ...(anda ? andarTP(t + j * .13, .22) : {}), sad: !pasma && !mira && hsh(j, 4.1) < .45, wide: pasma };
    bovVecDN(put_, t, id, f, px, pz, { flip, y: h + (anda ? Math.abs(Math.sin(t * 12 + j)) * 1.5 : 0), noMark: true, a });
    if (Q.MANTA.includes(j)) put_(pz - 2, () => bovMantaDN(px, h, pz - 2, j)); }); }

function sceneBovedaDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNBOVEDA, T = bovTiemposDN(), Q = BOV_DN;
  const hay = typeof bovedaAlmaDN === 'function';
  /* ----- LA COMPUERTA: abierta al empezar (bajan los últimos); Beige la cierra mientras habla (el volante gira hasta el ¡CLONG!); se abre en `abre` ----- */
  const ab = t < T.abre ? 1 - sm(seg(t, S.compuerta + .1, T.cierra)) : sm(seg(t, T.abre, T.abre + 1.6));
  /* las bombillas parpadean con el ¡CLONG! */
  const fl = t >= T.cierra && t < T.cierra + .5 ? (Math.floor((t - T.cierra) * 22) % 2 ? .55 : .9) : 1;
  /* ----- RAMIRO y LA COPIA: junto al cajón; en `van` se van hacia la compuerta, se paran con «Volved los dos.», se vuelven a mirar a Rosa y siguen ----- */
  const v0 = S.van + .15, pa = S.volved + .9, pb = S.volvedE + .35;
  const rR = bovRutaDN(t, [[v0, ...Q.RAM], [v0 + 1.3, -70, 800], [pa, -64, 860], [pb, -64, 860], [pb + 3.2, -30, 1400]]);
  const rC = bovRutaDN(t, [[v0 + .2, ...Q.COP], [v0 + 1.5, 70, 800], [pa, 64, 860], [pb, 64, 860], [pb + 3.2, 30, 1400]]);
  const vuelve = bovEnDN(t, S.volved + .9, pb);   /* se vuelven hacia Rosa (a la izquierda) */
  const ramF = { wide: bovEnDN(t, T.atasco, T.atasco + 1.2) || bovEnDN(t, T.cierra, T.cierra + .5), sad: bovEnDN(t, S.nolose, S.yomeatascoE + .3) };
  const ramO = { f: ramF, flip: vuelve ? true : rR.mueve ? rR.dir < 0 : false, ...(rR.mueve ? { anda: 1 } : {}) };
  const cO = { flip: vuelve ? true : rC.mueve ? rC.dir < 0 : true, clavel: 1, ...(rC.mueve ? { anda: 1, fase: (t - v0) / .3 } : {}) };
  /* ----- LA TETERA: se acerca al cajón para poner el espejo y la copiadora, y vuelve ----- */
  const rT = bovRutaDN(t, [[S.tetera - .3, ...Q.TET0], [S.tetera + .15, ...Q.TET], [S.noloseE - .35, ...Q.TET], [S.noloseE + 1.0, ...Q.TET2]]);
  /* ----- BEIGE empuja la compuerta mientras se cierra; luego se queda a su lado ----- */
  const rB = bovRutaDN(t, [[S.compuerta + .1, ...Q.BEIGE], [T.cierra - .3, ...Q.BEIGE1]]);
  /* ----- LINA: le da un vaso de agua al vecino del banco de la derecha (el 3) ----- */
  const V3 = hay && typeof SITIOS2_DN !== 'undefined' ? SITIOS2_DN.sitios.BOVEDA.vecinos[3] : [640, 760, 44];
  /* ----- LOS PLANOS ----- */
  const SC = typeof SITIOS2_DN !== 'undefined' ? SITIOS2_DN.cam : {}, sc = (n, d) => SC[n] || d;
  const xcb = (...a) => typeof cEncXCB === 'function' ? cEncXCB(...a) : cEnc(a[0], a[1], a[2], a[3], a[4], a[6], a[7]);
  const C = { gen: sc('boveda', [0, 900, .9, -180, 20, -250, -190]), lina: xcb(430, 720, 4.2, -45, 110, 330, 300, -80), compuerta: sc('bovedaCompuerta', [0, 1400, 1.6, -150, 20, 600, -150]),
    vecinos: (tt, P) => [lerp(-540, -250, sm(seg(tt, P.a, P.b))), 900, 2.0, -60, 100, 250, -100], tequila: xcb(600, 560, 6.5, -40, 110, 400, 280, -70),
    rosa: [-240, 600, 5.0, -30, 120, 320, -60], ramiro: xcb(-150, 560, 8, -28, 120, -200, 400, -45), mesa: [10, 600, 3.6, -40, 130, 280, -60],
    jug: [36, 610, 7, -36, 130, 430, -50], mira: [120, 720, 2.2, -50, 130, 100, -100],
    copia: xcb(120, 560, 8, -32, 120, 60, 400, -45), tetera: xcb(86, 640, 8, -22, 130, 40, 440, -40), corto: xcb(165, 560, 12, -38, 100, 130, 450, -42),
    van: xcb(-150, 1000, 1.5, -100, 80, -330, 380, -100) };
  const P = bovCorteDN(t, [[S.A, 'gen', 1.05], [S.agua - .45, 'lina', 1.04], [S.compuerta - .3, 'compuerta', 1.05], [S.narra1 - .1, 'vecinos', 1.0], [S.narra1 + 3.9, 'tequila', 1.05],
    [S.obedece - .1, 'rosa', 1.04], [S.sucopia - .1, 'ramiro', 1.03], [S.tetera - .1, 'mesa', 1.03], [T.juguete - .25, 'jug', 1.05], [S.regla2 + 1.6, 'mesa', 1.04],
    [S.mira - .05, 'mira', 1.04], [S.original - .1, 'copia', 1.04], [S.atascarte - .1, 'ramiro', 1.03], [S.luego - .1, 'copia', 1.04], [S.nolose - .1, 'tetera', 1.03],
    [S.noloseE + .3, 'corto', 1.12], [S.volved - .25, 'van', 1.08]]);
  camSet(bovCamDN(t, P, C)); fill('#000');
  const items = put_ => {
    /* los vecinos (con sus mantas) */
    if (BOV_R_DN) bovVecinosDN(put_, t, T, BOV_R_DN);
    /* Ramiro y la Copia */
    if (typeof ramiroMQ === 'function') ramiroMQ(put_, t, rR.x, rR.z, ramO); else bovVecDN(put_, t, 'ramiro', ramF, rR.x, rR.z, { flip: ramO.flip });
    if (typeof copiaMT === 'function') copiaMT(put_, t, rC.x, rC.z, cO);
    /* la Tetera y Rosa */
    bovVecDN(put_, t, 'tetera', { sad: bovEnDN(t, S.nolose - .1, S.END), wide: bovEnDN(t, T.atasco, T.atasco + .8) }, rT.x, rT.z, { flip: rT.mueve ? rT.dir < 0 : bovEnDN(t, S.tetera - .3, S.mira - .1) });
    bovVecDN(put_, t, 'rosa', { sad: t >= S.yomeatasco, wide: bovEnDN(t, T.atasco, T.atasco + 1.2) }, ...Q.ROSA, { flip: false });
    /* Lina con su vaso; Beige y Botones en la compuerta */
    bovVecDN(put_, t, 'lina', { happy: bovEnDN(t, T.agua, S.compuerta) }, ...Q.LINA, { flip: t >= S.mira - .15 && Q.LINA[0] > Q.COP[0] });
    bovVecDN(put_, t, 'beige', { wide: bovEnDN(t, T.cierra, T.cierra + .6) }, rB.x, rB.z, { flip: false });
    bovVecDN(put_, t, 'botones', { happy: bovEnDN(t, T.cierra + .3, T.cierra + 2) }, ...Q.BOTONES, { flip: true });
    /* el vaso de agua: de la mano de Lina a la del vecino 3 */
    if (typeof vasoBarMQ === 'function' && t >= S.agua - .5 && t < S.mira) { const u = sm(seg(t, T.agua - .5, T.agua + .3)), x = lerp(Q.LINA[0] + 22, V3[0] - 26, u), z = lerp(Q.LINA[1] - 4, V3[1] - 6, u), y = lerp(34, V3[2] + 26, u) + Math.sin(u * PI) * 6;
      put_(z - 1, () => vasoBarMQ(x, y, z, { gas: false, lleno: .8, t })); }
    /* Tequila, de pie en el banco, secando un vaso; su bandeja al lado */
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { talk: false }, Q.TEQ[0], Q.TEQ[1], { y: Q.TEQ[2], seca: t < S.mira ? 1 : 0, ...(t >= S.mira ? { erguido: true } : {}), flip: true, delantal: true, noMark: true });
    put_(Q.BANDEJA[2] - 1, () => bovBandejaDN(t, ...Q.BANDEJA));
    /* el espejo y la copiadora de juguete, en el cajón */
    put_(Q.MESA[2] - 23, () => { bovEspejoDN(t, S); bovJugueteDN(t, T, S); });
  };
  const R0 = hay ? bovedaAlmaDN(t, { compuerta: ab, luz: fl, items }) : null;
  if (!hay) { fill('#2a2420'); }
  if (!BOV_R_DN && R0 && R0.vecinos) BOV_R_DN = R0;
  postFx(t, typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono ? SITIOS2_DN.tono.boveda : { tone: [255, 240, 222], vig: .62 });
  POS.tequila = 0;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.END - 1.1, S.END - .05)); }
/* los sitios de la bóveda (no cambian con t): se guardan del primer cuadro (los vecinos se pintan desde el segundo; el de la carga no se ve) */
let BOV_R_DN = typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.sitios && SITIOS2_DN.sitios.BOVEDA ? SITIOS2_DN.sitios.BOVEDA : null;
