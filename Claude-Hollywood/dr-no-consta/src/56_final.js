/* =====================================================================
   DR. NO CONSTA · REJILLA, SOLA · UNA RECETA · EL CARTEL (agente I2: la segunda versión, el final de la segunda temporada)
   sceneSalidaDN (DNSALIDA): Ciudad Rejilla, 18:00, lloviendo, en gris. LA TORRE (la de «El mañana nunca muere», encendida, desde el pie de la
     plaza): por la puerta salen los becarios en fila, con sus cajas de cartón y sus paraguas negros, hacia la cámara. LA CALLE DE LA PARADA
     (salidaRejillaDN de B2; si no está, paradaMT): una fila larga de paraguas y cajas por la acera hasta la marquesina del siete; la megafonía da el parte de cierre. LA COLA de
     la fila: Blas, con la bandeja en una mano y la Reserva en blanco de pie dentro (una cartulina sin nada impreso), y LA ÚLTIMA, la Copia, con el clavel en su vaso y el agave
     encima de su canto (lo único en color). Blas se da la vuelta: «¿Y usted, se queda?» La Copia, de cerca: «...Me han invitado.» EL SIETE llega,
     frena y abre (la puerta). Corte: LA TORRE ENTERA, el siete lleno (becarios en todas las ventanillas) cruza la plaza y se va; la Torre se
     apaga planta a planta, de arriba abajo, un clac por tramo (SON_DN.DNSALIDA.clacs). «...Dirección: ninguna.» con la Torre a oscuras.
   sceneEpilogoDN (DNEPI): ALMAGRE, viernes, 9:00, la calle de la imprenta (imprentaDN de B2: los bajos vacíos que se van ocupando; si no está,
     drawCalleMO con un bajo pintado aquí), a pleno color: el siete aparcado a la derecha; los becarios llevan sus cajas al bajo de la derecha
     de la imprenta y las apilan (un golpe por caja: SON_DN.DNEPI.cajas); uno, subido a una caja, martillea (los martillos); otro, en lo alto
     de una escalera, pinta el cartel «LO QUE QUERÁIS», que se acaba cuando Rosa lo dice. Don Próspero: «Hay bajos libres…»;
     Blas (con su bandeja): «¿Qué construimos?»; Rosa: «Lo que queráis. Aquí se puede.» EL BAR TEQUILA (barMQ, ya casi en color: o.gris .32):
     la Copia en el taburete de la derecha, el clavel y el agave en la barra; Ramiro en el de en medio; Tequila: «¿Qué va a ser?» «Un vaso. Con
     gas.» «...Un vaso. Con gas.»: Tequila salta al otro lado y desliza dos vasos (paran delante de los dos). La Copia saca la orden y la pone en
     la barra: se vence sobre ella y escribe; en la mitad derecha de la pantalla, el inserto (ordenPantDN: la firma en blanco, la tachadura,
     «COPIAR ALMAGRE: LAS TORRIJAS»), mientras Tequila pregunta y ella contesta (los dos en plano). Inserto en grande: la firma «Dirección» y el
     sello COMPULSADA. Ramiro y ella: «Bienvenida a Almagre.» CORTE A REJILLA: la planta 100 vacía (cienMT sin nadie, sin vaso, sin orden), la
     lluvia en el ventanal: «Parte de incidencias: ninguna.» «...Nadie.»
   sceneCartelDN (DNCAR): la fachada del bar, de noche: TEQUILA se apaga; RAMIRO LAGOS VOLVERÁ letra a letra y «(con copia)»; la cámara se
     aleja; abajo, DR. NO CONSTA · ALMAGRE STUDIOS y, en el golpe (SON_DN.DNCAR.temporada), FIN DE LA SEGUNDA TEMPORADA.
   Todo es función de t; sin ctx.filter. Los instantes son los de SON_DN (65_musica.js, leídos al dibujar, con guarda) y, si no está, las
   mismas cuentas desde las marcas. Lo de otros módulos (salidaRejillaDN, imprentaDN, becariosDN, reservaDN, ordenPantDN, ordenMesaDN,
   copiaMT, blasMT, ramiroMQ, tequilaMQ, vasoBarMQ, agaveMQ, vasoMT, cienMT, paradaMT, drawTorreMN, drawCalleMO, barMQ, plazaMQ…) se llama con
   guarda y tiene aquí una reserva. Las ayudas de la salida empiezan por «sal»; las del epílogo (y las comunes), por «epi»; las del cartel, por «car».
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* SON_DN[escena][clave] o el de reserva (SON_DN se declara después: solo se lee al dibujar; si su módulo no arrancó, la guarda lo salta) */
function epiSonDN(esc, k, def) { let Z = null; try { Z = typeof SON_DN !== 'undefined' ? SON_DN : null; } catch (e) { Z = null; } const E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null;
  return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const epiR2DN = v => Math.round(v * 100) / 100;
const epiSegDN = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const epiPulsoDN = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k }; y su cámara (C[n]: un objeto de cámara o los argumentos de cEnc, o una
   función de u), con un empuje lento hasta el corte */
function epiCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03 }; }
function epiCamDN(C, P, t) { const u = sm(epiSegDN(t, P.a, P.b)), c0 = C[P.n], c1 = typeof c0 === 'function' ? c0(u) : c0, c = Array.isArray(c1) ? cEnc(...c1) : c1, k = lerp(1, P.k, u);
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* LOS PERSONAJES, con reserva. Blas (blasMT) */
function epiBlasDN(put_, t, f, x, z, o = {}) { const R0 = { x, y: o.y ?? 0, mano: [x + (o.flip ? 14 : -14), (o.y ?? 0) + 24, z - 2], cabeza: [x, 56, z] };
  if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o) || R0;
  if (typeof vecTP === 'function') vecTP(put_, t, 'becario', f || {}, x, z, { flip: o.flip, y: o.y, who: 'blas' }); return R0; }
/* la Copia (copiaMT): `escribe` (0…1) se vence hacia delante sobre la esquina de abajo; `garabato`: el temblor de la mano */
function epiCopiaDN(put_, t, x, z, o = {}) { const { escribe, garabato, ...r } = o, dir = (r.flip ?? true) ? -1 : 1, fi = clamp(escribe ?? 0);
  if (fi > 0) { r.rot = (r.rot ?? 0) + dir * (.62 * fi + (garabato ? .03 * Math.sin(t * 29) : 0)); if (garabato) r.dx = (r.dx ?? 0) + dir * 1.6 * Math.sin(t * 19); }
  if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, r); return typeof copiaCV === 'function' ? copiaCV(put_, t, x, z, r) : null; }
const epiVecDN = (put_, t, id, f, x, z, o = {}) => { if (typeof vecTP === 'function') vecTP(put_, t, id, f, x, z, o); };
const epiRamDN = (put_, t, x, z, o) => typeof ramiroMQ === 'function' ? ramiroMQ(put_, t, x, z, o) : typeof ramiroCV === 'function' ? ramiroCV(put_, t, x, z, o) : null;
const epiAndaDN = (t, mueve, ph = 0, per = .3) => mueve && typeof andarTP === 'function' ? andarTP(t + ph, per) : {};
/* el vaso del clavel (vasoMT, el de las películas anteriores) y el agave (agaveMQ): en color, cuando el decorado los repinta */
const EPI_CLAVEL_DN = { nivel: .8, mustio: .36, lado: 1, petalos: 3, tallo: .8 };
function epiVasoDN(x, y, z, o = {}) { if (typeof vasoMT === 'function') return vasoMT(x, y, z, { ...EPI_CLAVEL_DN, t: T_TP, ...o }); return null; }
function epiAgaveDN(x, y, z, o = {}) { if (typeof agaveMQ === 'function') return agaveMQ(x, y, z, { t: T_TP, ...o }); return null; }
/* LA BANDEJA DE BLAS con la Reserva en blanco: la bandeja de entrada (plástico gris oscuro, 40 × 34 cm) que lleva con las dos manos y, de pie
   dentro, apoyada en el labio de atrás, la Reserva: una cartulina en blanco con las esquinas redondeadas (la silueta de la Copia, sin nada
   impreso; a escala, 30 × 32 cm). (x, y, z): el centro del canto de delante, a la altura de las manos. Va justo delante de quien la lleva */
function epiBandejaDN(put_, t, x, y, z, o = {}) { const w = 20, d = 34, h = 4, zs = o.zs ?? z - 1, gris = [70, 72, 80], cl = [96, 98, 108], os = [44, 46, 52];
  put_(zs, () => { if (z - CAM.z < 30) return; box3({ x0: x - w, x1: x + w, y0: -(y + 1.2), y1: -y, z0: z, z1: z + d }, { front: os, top: gris, left: os, right: os });
    for (const s of [-1, 1]) box3({ x0: s < 0 ? x - w : x + w - 1.4, x1: s < 0 ? x - w + 1.4 : x + w, y0: -(y + h), y1: -(y + 1.2), z0: z, z1: z + d }, { front: cl, top: cl, left: os, right: os });
    box3({ x0: x - w, x1: x + w, y0: -(y + h), y1: -(y + 1.2), z0: z + d - 1.4, z1: z + d }, { front: cl, top: cl, left: os, right: os });
    /* la cartulina en blanco, de pie contra el labio de atrás, un poco echada hacia atrás (tiembla un pelo al andar) */
    const zc = z + d - 6, ca = .16, hw = 15, hc = 32, r = 3.4, k0 = o.vibra ? Math.sin(t * 40) * .6 : 0, pt = (u, v) => { const q = PJ(x + u + k0, -(y + 1.4 + v * Math.cos(ca)), zc + v * Math.sin(ca)); return q; };
    ctx.save(); ctx.beginPath(); const P = [[-hw + r, 0], [hw - r, 0], [hw, r], [hw, hc - r], [hw - r, hc], [-hw + r, hc], [-hw, hc - r], [-hw, r]].map(([u, v]) => pt(u, v)); ctx.moveTo(P[0][0], P[0][1]); for (const q of P.slice(1)) ctx.lineTo(q[0], q[1]); ctx.closePath();
    ctx.fillStyle = 'rgb(242,242,238)'; ctx.fill(); ctx.strokeStyle = 'rgba(150,150,158,.9)'; ctx.lineWidth = Math.max(.8 / U, .5 * PS(zc)); ctx.stroke();
    const g0 = pt(-hw, hc * .8), g1 = pt(hw, hc * .2), g = ctx.createLinearGradient(g0[0], g0[1], g1[0], g1[1]); g.addColorStop(.35, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.55)'); g.addColorStop(.62, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    box3({ x0: x - w, x1: x + w, y0: -(y + h), y1: -(y + 1.2), z0: z, z1: z + 1.4 }, { front: gris, top: cl, left: os, right: os }); }); }

/* =====================================================================
   REJILLA, SOLA · la Torre, la fila al siete, la Torre que se apaga
   ===================================================================== */
/* LA FILA (en la calle de la parada, paradaMT): la puerta del siete en x 1680; la fila por la acera, en z FZ (detrás del plano de la marquesina
   y delante del bordillo), de la puerta hacia la izquierda, cada PASO cm. Al empezar la escena va andando (V cm/s, con huecos de G): la cabeza
   en X0; cada uno se para al llegar a su sitio. N becarios; detrás, BLAS (con la bandeja) y la COPIA (la última), que llegan algo después, a
   los TB segundos de la marca `fila`. CAJA: la caja de cartón de cada uno (ancho, alto, fondo) con su etiqueta; PAR: los paraguas, negros y
   grises. EN LA TORRE (drawTorreMN, plaza delante; puerta en (−40, 5170)): la salida por la puerta, hacia la cámara (RUTA) */
const SAL_DN = { PUERTA: 1680, FZ: 722, PASO: 64, N: 33, V: 78, X0: 1560, G: 86, TB: 1.2,
  CAJA: [30, 22, 20], ETQ: ['BECAS', 'PLANTA 30', 'MIS COSAS', 'TAZA', 'AVIONES', 'GRAPAS'], PAR: [[38, 38, 44], [26, 26, 30], [58, 58, 66], [46, 44, 50]],
  RUTA: [[-40, 5140], [-40, 1600], [20, 860], [260, 640], [2400, 600]], NT: 44, BUS_Z: 1250, BUS_V: 620,
  CLAVEL: { nivel: .8, mustio: .36, lado: 1, petalos: 3, tallo: .8 } };
let SAL_T_DN = null;
/* los instantes: SON_DN.DNSALIDA (siete: el freno · puerta · arranca · clacs [12] · apagada · final) o las mismas cuentas */
function salTiemposDN() { if (SAL_T_DN) return SAL_T_DN; const S = DNSALIDA, r2 = epiR2DN, G = (k, d) => epiSonDN('DNSALIDA', k, d);
  const cl = []; { let t = r2(S.vacia + .15), d = .3; for (let k = 0; k < 12; k++) { cl.push(r2(t)); t += d; d = Math.max(.08, d * .86); } }
  const clacs = G('clacs', cl);
  return SAL_T_DN = { siete: G('siete', r2(S.siete + .2)), puerta: G('puerta', r2(S.siete + .8)), arranca: G('arranca', r2(S.siete + 1.5)), clacs, apagada: G('apagada', r2(clacs[clacs.length - 1] + .25)),
    final: G('final', r2(S.ningunaE + .1)), invitado: G('invitado', r2(S.invitado - .1)) }; }
/* dónde está el becario i de la fila (0: el de delante) en el instante t → { x, z, anda } */
function salSitioDN(t, i) { const Q = SAL_DN, S = DNSALIDA, s = Q.PUERTA - 40 - i * Q.PASO, z = Q.FZ + ((i * 37) % 3 - 1) * 9;
  if (i >= Q.N) { const tb = S.fila + Q.TB + (i - Q.N) * .35, x = s - Q.V * Math.max(0, tb - t); return { x, z, anda: t < tb ? 1 : 0, s }; }
  const x = Math.min(s, Q.X0 - i * Q.G + Q.V * (t - S.A)); return { x, z, anda: x < s - .5 ? 1 : 0, s }; }
/* UN BECARIO CON SU CAJA Y SU PARAGUAS. becariosDN (12_pelea.js) dibuja multitudes; aquí, uno a uno, el sprite de becario (vecTP) con su caja de
   cartón delante, a la altura de las manos (cajaBlasMT, de «Sin tiempo»), y el paraguas abierto encima (paraguas, de «Desde Rejilla»). dir: 1
   mira a la derecha. o: anda (0…1), ph (la fase del paso), caja (false: sin caja), paraguas (false), a, y, etq */
function salBecarioDN(put_, t, i, x, z, o = {}) { const Q = SAL_DN, dir = o.dir ?? 1, A = o.a ?? 1, y = o.y ?? 0, bote = o.anda ? Math.abs(Math.sin((t + i * .37) * PI / .3)) * 1.2 : 0; if (A <= .01) return;
  epiVecDN(put_, t, 'becario', { ...epiAndaDN(t, o.anda, i * .37), ...(o.f || {}) }, x, z, { flip: dir < 0, y: y + bote, a: A, noMark: true });
  if (o.caja !== false) { const [w, h, d] = Q.CAJA, e = Q.ETQ[i % Q.ETQ.length];
    put_(z - 7, () => { ctx.save(); ctx.globalAlpha = A; if (typeof cajaBlasMT === 'function') cajaBlasMT(x + dir * 5, z - 7 - d / 2 + d / 2, { y: y + bote + 9, ancho: w, alto: h, fondo: d, etiqueta: e });
      else box3({ x0: x + dir * 5 - w / 2, x1: x + dir * 5 + w / 2, y0: -(y + bote + 9 + h), y1: -(y + bote + 9), z0: z - 7 - d, z1: z - 7 }, { front: [196, 152, 98], top: [214, 172, 116], left: [160, 118, 72], right: [150, 110, 66] }); ctx.restore(); }); }
  if (o.paraguas !== false) put_(z - 7.5, () => { ctx.save(); ctx.globalAlpha = A; const col = Q.PAR[i % Q.PAR.length], yy = y + bote + 6 + (i % 3) * 3;
    if (typeof paraguas === 'function') paraguas(x - dir * 3, yy, z - 7.5, col); else if (typeof paraguasTN === 'function') paraguasTN(x - dir * 3, yy + 40, z - 7.5, 1, { t });
    ctx.restore(); }); }
/* LA COPIA, la última: con el vaso del clavel contra su cartulina (como al irse de la planta 100) y el agave en lo alto de su canto. En `color` se
   repintan los dos (capa: 'color') */
function salCopiaDN(put_, t, x, z, o = {}) { const dir = (o.flip ?? true) ? -1 : 1, y = o.y ?? 0, hop = o.anda ? Math.abs(Math.sin(t * PI / .55)) * 3 : 0, top = y + hop + (o.alto ?? 57);
  const vaso = () => epiVasoDN(x + dir * 18, y + hop + 14, z - 3, { fino: o.fino }), agave = () => epiAgaveDN(x - dir * 4, top, z - 1, { k: .9, fino: o.fino });
  if (o.capa === 'color') { put_(0, () => { vaso(); agave(); }); return; }
  epiCopiaDN(put_, t, x, z, { flip: dir < 0, anda: o.anda ? 1 : 0, fase: o.fase ?? t / .55, y: y + hop, ...(o.copia || {}) });
  put_(z - 3, vaso); put_(z - 1, agave); }
/* EL SIETE LLENO, POR FUERA (ssBus de «Sin sustos»): x el centro, dir 1 hacia la derecha; en cada ventanilla, un becario (de cintura para arriba,
   recortado al cristal) y, en la última, la Copia con su clavel */
function salSieteDN(t, x, z, o = {}) { const v = o.v ?? 0; if (typeof ssBus !== 'function' || typeof SSX === 'undefined' || !SSX.busR) return;
  ssBus(t, x, z, { dir: 1, door: o.door ?? 0, v, lights: 1, inside: .7, night: true }); const S = SSX.busR, x0 = x - S.L / 2, bob = v ? Math.sin(t * 9) * .8 : 0;
  if (z - CAM.z < 30 || typeof pxDraw !== 'function') return;
  for (let k = 0; k < 8; k++) { const xx = x0 + S.L - 170 - k * 125, a = toPx(PJ(xx + 4, -266 + bob, z - 1)), b = toPx(PJ(xx + 106, -192 + bob, z - 1));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); T0();
    for (let j = 0; j < 2; j++) { const bx = xx + 28 + j * 52, ph = k * 2 + j; if (k === 7 && j === 1) { if (typeof copiaMT === 'function') copiaMT((zz, f) => f(), t, bx, z - 1.5, { y: 196 + bob, flip: false, shadow: false, noMark: true }); continue; }
      pxDraw('becario', { blink: blinkAt(t, ph * 1.3) }, bx, 194 + bob + (ph % 2) * 3, z - 1.5, { flip: ph % 3 === 0 }); }
    ctx.restore(); T0(); } }
/* LA TORRE (drawTorreMN, de noche y en gris) con las luces encendidas por debajo de la planta `hasta` y apagadas por encima: se dibuja entera
   encendida y, recortada a lo que queda por encima de esa planta, otra vez apagada (las dos pasadas son idénticas salvo las ventanas).
   hasta: 101 (todo encendido) … 0 (todo apagado). o.items (la plaza de delante: la fila, el siete) */
function salTorreDN(t, cam, hasta, o = {}) { const T = typeof TORRE_MN !== 'undefined' ? TORRE_MN : null;
  if (!T || typeof drawTorreMN !== 'function') { camSet(cam || { x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#0c0e16'); if (o.items) { const L = []; o.items((z, f) => L.push([z, typeof z === 'function' ? z : f]), t); } return; }
  camSet(cam); fill('#000'); const luces = o.luces ?? .5, base = { hora: 'noche', abiertas: 0, aviones: 0, items: o.items };
  drawTorreMN(t, { ...base, planta100: hasta > 100 ? 1 : 0, luces: hasta > 0 ? luces : 0 });
  if (hasta > 0 && hasta <= 100) { const v = T.ventana(Math.max(1, Math.min(100, hasta)), T.V30[1]), w = T.ventana(Math.max(1, Math.min(100, hasta)) - 1, T.V30[1]), y = toPx(PJ(v[0], (v[1] + w[1]) / 2, T.Z))[1];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, y)); ctx.clip(); T0(); drawTorreMN(t, { ...base, planta100: 0, luces: 0 }); ctx.restore(); T0(); }
  if (typeof lluviaTN === 'function') lluviaTN(t, o.lluvia ?? 1.2, { viento: .24 }); }
/* la salida por la puerta de la Torre: becarios que salen y vienen por la plaza hacia la cámara (recorrido RUTA, con su caja y su paraguas) */
function salSalenDN(put_, t) { const Q = SAL_DN, R = Q.RUTA, L = [0]; for (let i = 1; i < R.length; i++) L.push(L[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])); const tot = L[L.length - 1];
  for (let i = 0; i < Q.NT; i++) { const d = ((i * tot / Q.NT + (t - DNSALIDA.A) * 150) % tot + tot) % tot; let k = 1; while (k < R.length - 1 && L[k] < d) k++;
    const u = (d - L[k - 1]) / (L[k] - L[k - 1]), x = lerp(R[k - 1][0], R[k][0], u) + (i % 2 ? 30 : -30), z = lerp(R[k - 1][1], R[k][1], u), dir = R[k][0] < R[k - 1][0] - 1 ? -1 : 1;
    if (PS(z) * U * 3.3 < .7) { put_(z, () => { const p = PJ(x, -30, z), r = Math.max(1.2 / U, 26 * PS(z)); ctx.fillStyle = 'rgb(196,152,100)'; ctx.fillRect(p[0] - r / 2, p[1] - r * .6, r, r * 1.2); ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(p[0] - r, p[1] - r * 1.5, 2 * r, r * .5); }); continue; }
    salBecarioDN(put_, t, i, x, z, { dir, anda: 1 }); } }
function sceneSalidaDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNSALIDA, T = salTiemposDN(), Q = SAL_DN;
  const tFila = S.proyectos - .2, tCola = S.fila - .1, tBlas = S.p449 - .14, tCop = S.invitado - .14, tSiete = Math.min(S.siete - .1, S.invitadoE + .06), tTorre = T.puerta + .32;
  /* ----- EL FINAL: LA TORRE ENTERA; el siete lleno cruza la plaza; las luces se apagan de arriba abajo ----- */
  if (t >= tTorre) { const TM = typeof TORRE_MN !== 'undefined' ? TORRE_MN : null, cam = TM ? TM.enc(TM.X, lerp(-2600, -2700, sm(epiSegDN(t, tTorre, S.END))), lerp(.125, .128, sm(epiSegDN(t, tTorre, S.END))), 0, 40) : null;
    let n = 0; for (const c of T.clacs) if (t >= c) n++; const hasta = n === 0 ? 101 : Math.round(100 * (1 - n / T.clacs.length));
    const bx = -2300 + Q.BUS_V * Math.max(0, t - T.arranca) * Math.min(1, .35 + .65 * epiSegDN(t, T.arranca, T.arranca + 2)) + 300 * epiSegDN(t, tTorre, T.arranca);
    salTorreDN(t, cam, hasta, { items: put_ => put_(Q.BUS_Z, () => salSieteDN(t, bx, Q.BUS_Z, { v: t >= T.arranca ? Q.BUS_V : 120 })) });
    if (typeof grisMT === 'function') grisMT(.8); postFx(t, typeof TONO_MT !== 'undefined' ? TONO_MT.torre : { tone: [216, 220, 238], vig: .7 });
    POS.megafonia = H; fadeTo('#000', epiSegDN(t, S.END - 1.5, S.END - .05)); return; }
  /* ----- AL EMPEZAR: LA TORRE desde el pie de la plaza: los becarios salen por la puerta, en fila, hacia la cámara ----- */
  if (t < tFila) { const TM = typeof TORRE_MN !== 'undefined' ? TORRE_MN : null, u = sm(epiSegDN(t, S.A, tFila)), cam = TM ? TM.enc(TM.X + 60, 0, lerp(.36, .372, u), 0, 70) : null;
    salTorreDN(t, cam, 101, { luces: .55, items: put_ => salSalenDN(put_, t) });
    if (typeof grisMT === 'function') grisMT(.82); postFx(t, typeof TONO_MT !== 'undefined' ? TONO_MT.torre : { tone: [216, 220, 238], vig: .7 });
    POS.megafonia = H; fadeTo('#000', 1 - epiSegDN(t, S.A + .05, S.A + .9)); return; }
  /* ----- LA CALLE DE LA PARADA: la fila; Blas y la Copia; el siete ----- */
  const yB = 0, iB = Q.N, iC = Q.N + 1, B = salSitioDN(t, iB), C = salSitioDN(t, iC);
  /* Blas se da la vuelta para preguntar (mira a la izquierda, a la Copia) desde que llega; la Copia mira hacia delante (a la derecha) */
  const blasMira = t >= S.p449 - .5, fB = { wide: t >= T.puerta - .2, happy: t >= S.invitadoE - .2 && t < T.puerta - .2, sad: t >= S.p449E - .2 && t < S.invitado + .6 };
  const lleg = epiSegDN(t, tSiete - .7, T.siete + .1), abre = sm(epiSegDN(t, T.puerta, T.puerta + .4));
  /* las cámaras (cEnc: x, z, escala, altura, desplazamiento, z de la cámara, altura de la cámara; o cEncXCB) */
  const C_ = { fila: u => cEnc(lerp(240, 980, u), 722, 2.25, -60, 90, 360, -80), cola: cEnc((Q.PUERTA - 40 - (Q.N - 1) * Q.PASO + B.s) / 2 - 30, 720, 2.2, -70, 60, 260, -95),
    blas: cEncXCB((B.s + C.s) / 2, 720, 4.4, -46, 70, (B.s + C.s) / 2 + 20, 380, -60), copia: cEncXCB(C.s + 6, 722, 7.4, -38, 50, C.s - 20, 470, -48),
    siete: cEnc(1300, 760, 1.12, -150, 20, 80, -150) };
  const P = epiCorteDN(t, [[tFila, 'fila', 1.02], [tCola, 'cola', 1.04], [tBlas, 'blas', 1.03], [tCop, 'copia', 1.04], [tSiete, 'siete', 1.02]]);
  camSet(epiCamDN(C_, P, t)); fill('#000');
  const xMin = CAM.x - 2600, xMax = CAM.x + 2600;
  const items = put_ => {
    for (let i = 0; i < Q.N; i++) { const s = salSitioDN(t, i); if (s.x < xMin || s.x > xMax) continue; salBecarioDN(put_, t, i, s.x, s.z, { dir: 1, anda: s.anda }); }
    /* Blas, con la bandeja en una mano, a un lado (la pinta epiBandejaDN, con la Reserva en blanco), sin paraguas: su flor va plastificada */
    if (B.x > xMin && B.x < xMax) { const R = epiBlasDN(put_, t, { ...epiAndaDN(t, B.anda, .2), ...fB }, B.x, B.z, { flip: !blasMira, anda: B.anda, lleva: 'vaso', lado: blasMira ? -1 : 1, capa: 'gris' });
      epiBandejaDN(put_, t, R.mano[0] + 16, R.mano[1] - 3, B.z - 14, { zs: B.z - 14.5, vibra: B.anda }); }
    /* la Copia, la última (plastificada: no le hace falta paraguas) */
    if (C.x > xMin && C.x < xMax) salCopiaDN(put_, t, C.x, C.z, { flip: false, anda: C.anda, fino: P.n === 'copia' ? true : undefined });
  };
  const color = put_ => { if (C.x > xMin && C.x < xMax) salCopiaDN(put_, t, C.x, C.z, { flip: false, anda: C.anda, capa: 'color', fino: P.n === 'copia' ? true : undefined }); };
  const bus = t >= tSiete ? { llega: lleg, puerta: abre, luces: 1, dentro: .7, v: lleg < 1 ? 2800 * (1 - lleg) : 0 } : null;
  if (typeof salidaRejillaDN === 'function') salidaRejillaDN(t, { items, color, bus: bus || undefined, lluvia: 1.1, charcos: .8 });
  else if (typeof paradaMT === 'function') paradaMT(t, { bus: bus || undefined, letrero: bus ? undefined : false, lluvia: 1.1, charcos: .8, items, color });
  else { fill('#3a3c44'); }
  postFx(t, typeof TONO_MT !== 'undefined' ? TONO_MT.parada : { tone: [214, 220, 244], vig: .55 });
  POS.megafonia = H; if (P.n === 'fila') { POS.blas = H; POS.copia = H; } }

/* =====================================================================
   UNA RECETA · Almagre, la calle de la imprenta · el Bar Tequila · Rejilla vacía
   ===================================================================== */
/* LA CALLE DE LA IMPRENTA (drawCalleMO, lugar 'molde': fachadas en z 1500, acera de 1050 a 1500, calzada de 250 a 1050; la imprenta en x −420…420).
   BAJO: el bajo libre de al lado de la imprenta (x 760…1400; la puerta a la izquierda, el escaparate a la derecha), pintado en el plano de la
   fachada: la persiana subida, el cristal con el «SE ALQUILA» tachado y, encima, el cartel nuevo que van clavando. PILA: donde apilan las cajas.
   BUS: el siete aparcado junto al bordillo (a la derecha; su puerta mira a la izquierda). Los becarios van de la puerta del siete a la pila y de
   la pila al bajo. PROS, ROSA, BLAS: el alcalde, Rosa y Blas en la acera, delante del bajo; el que martillea, subido a una caja, en MART */
const EPI_DN = { BAJO: { x0: 760, x1: 1400, h: 238, puerta: [800, 930], z: 1497 }, PILA: [1240, 1330], BUS: [2330, 905], PUERTA_BUS: [1840, 1090],
  PROS: [300, 1250], ROSA: [510, 1236], BLAS: [700, 1262], MART: [1100, 1430], CAJAS0: 4,
  /* el bar (barMQ: barra de x −260 a 260 en z 705, a 100; Tequila detrás, en la tarima; taburetes en (−170 | −20 | 130, 640), asiento a 62) */
  TEQ: [40, 790], TEQV: -150, RAM: [-20, 640], COP: [130, 640], AS: 62, CLAVEL: [176, 100, 694], AGAVE: [214, 100, 702], VR: [-12, 100, 702], VC: [114, 100, 690],
  ORDEN: [80, 100, 706], VENT: [600, 820, 2.2, -100, 70, 420, 200, -60] };
let EPI_T_DN = null;
/* los instantes: SON_DN.DNEPI (cajas [5] · martillos [t…] · vasos [2] · paran [2] · boli · tacha · tachaFin · escribe [2] · firma · firmaFin ·
   sello · boton · ding) o las mismas cuentas */
function epiTiemposDN() { if (EPI_T_DN) return EPI_T_DN; const S = DNEPI, r2 = epiR2DN, G = (k, d) => epiSonDN('DNEPI', k, d), vx = r2(S.vaso + .1);
  const mart = []; for (let t = S.imprenta + .6, k = 0; t < S.bar - .4; k++) { mart.push(r2(t)); t += (k % 4 === 3 ? 1.1 : .42) + .1 * hsh(k, 293); }
  const esc = G('escribe', [r2(S.esorden + .3), r2(S.esordenE + .1)]);
  return EPI_T_DN = { cajas: G('cajas', [1.0, 3.3, 6.1, 8.7, 10.4].map(d => r2(S.imprenta + d))), martillos: G('martillos', mart), vasos: G('vasos', [vx, r2(vx + .25)]), paran: G('paran', [r2(vx + 1.0), r2(vx + 1.3)]),
    boli: G('boli', r2(S.orden + .2)), tacha: G('tacha', r2(S.orden + .6)), tachaFin: G('tachaFin', r2(S.orden + 1.05)), escribe: Array.isArray(esc) ? esc : [esc, r2(esc + 1.5)],
    firma: G('firma', r2(S.firma + .1)), firmaFin: G('firmaFin', r2(S.firma + .7)), sello: G('sello', r2(S.firma + .82)), boton: G('boton', r2(S.recetaE + .1)), ding: G('ding', r2(S.parte - 1.42)), cps: 10 }; }
/* EL BAJO LIBRE, en el plano de la fachada (en cm; +y hacia abajo): el hueco oscuro de la puerta, el escaparate con el papel SE ALQUILA tachado
   (u: 0…1, cuánto se ha tachado) y la persiana enrollada arriba; encima, el cartel (letras: cuántas van pintadas) */
function epiBajoDN(t, u, letras) { const B = EPI_DN.BAJO, z = B.z; if (z - CAM.z < 40) return; const q = (x, h) => PJ(x, -h, z), quad = (x0, x1, h0, h1, col) => { const a = q(x0, h1), b = q(x1, h0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }, s = PS(z);
  quad(B.x0 - 10, B.x1 + 10, 0, B.h + 10, 'rgb(150,140,128)');   /* el marco de piedra */
  quad(B.puerta[0], B.puerta[1], 0, 214, 'rgb(36,30,30)');   /* la puerta, abierta: dentro, oscuro */
  quad(B.puerta[0] + 6, B.puerta[1] - 6, 0, 30, 'rgba(240,226,190,.12)');
  { const x0 = B.puerta[1] + 20, x1 = B.x1 - 10; quad(x0, x1, 22, 210, 'rgb(206,210,206)'); quad(x0 + 6, x1 - 6, 28, 204, 'rgb(150,160,162)');   /* el escaparate, encalado */
    for (let i = 0; i < 9; i++) { const xx = x0 + 18 + i * 44; quad(xx, xx + 28, 40 + (i % 3) * 30, 190 - (i % 2) * 40, 'rgba(236,238,232,.35)'); }
    /* el papel SE ALQUILA, tachado */ const px = (x0 + x1) / 2, a = q(px - 70, 170), b = q(px + 70, 104); ctx.save(); ctx.fillStyle = 'rgb(246,242,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(190,40,44)'; ctx.font = `700 ${22 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const c = q(px, 140); ctx.fillText('SE ALQUILA', c[0], c[1]);
    ctx.fillStyle = 'rgb(40,40,48)'; ctx.font = `${10 * s}px "Space Mono", monospace`; const c2 = q(px, 118); ctx.fillText('BAJO LIBRE · 120 m²', c2[0], c2[1]);
    if (u > 0) { ctx.strokeStyle = 'rgb(30,60,170)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.lineCap = 'round'; const e = q(px - 76, 150), f = q(lerp(px - 76, px + 76, clamp(u)), 128); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); }
    ctx.restore(); }
  /* la persiana, enrollada arriba (gris, con su cajón) */ quad(B.x0, B.x1, 214, 236, 'rgb(118,122,128)'); for (let i = 0; i < 4; i++) quad(B.x0, B.x1, 216 + i * 5, 217 + i * 5, 'rgba(60,64,70,.6)');
  /* el cartel nuevo, de tablas, encima: «TALLER» (letra a letra) */ { const a = q(B.x0 + 60, 300), b = q(B.x1 - 60, 248); ctx.fillStyle = 'rgb(170,120,70)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(90,56,30,.5)'; ctx.fillRect(a[0], (a[1] + b[1]) / 2, b[0] - a[0], Math.max(1, 1.5 * s));
    const txt = 'TALLER DE BECARIOS'.slice(0, Math.max(0, Math.floor(letras))), c = q((B.x0 + B.x1) / 2, 274); ctx.save(); ctx.fillStyle = 'rgb(250,236,190)'; ctx.font = `700 ${30 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const full = ctx.measureText('TALLER DE BECARIOS').width; ctx.textAlign = 'left'; ctx.fillText(txt, c[0] - full / 2, c[1]); ctx.restore(); } }
/* EL MARTILLO del que clava el cartel: un golpe en cada instante (la cabeza baja hasta el clavo en t_k y vuelve a subir) */
function epiMartilloDN(t, L, x, y, z) { if (z - CAM.z < 30) return; let e = 9; for (const c of L) if (t >= c - .25 && t < c + .35) e = t - c; const ang = e < 0 ? lerp(-1.2, 0, sm((e + .25) / .25)) : e < 9 ? lerp(0, -1.2, sm(clamp(e / .35))) : -1.2;
  const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang); ctx.strokeStyle = 'rgb(120,80,44)'; ctx.lineWidth = Math.max(1, 1.8 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(16 * s, 0); ctx.stroke();
  ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(14 * s, -4 * s, 5 * s, 8 * s); ctx.restore(); if (e >= 0 && e < .12) { const q = PJ(x + 16, -y, z); ctx.fillStyle = 'rgba(255,250,220,.8)'; ctx.beginPath(); ctx.arc(q[0], q[1], 3 * s, 0, TAU); ctx.fill(); } }
function epiImprentaDN(t, S, T) { const Q = EPI_DN, [px, pz] = Q.PILA, [dbx, dbz] = Q.PUERTA_BUS;
  const C = { calle: cEnc(980, 1300, 1.12, -150, 130, 150, -125), pros: cEncXCB(Q.PROS[0] + 40, Q.PROS[1], 3.0, -64, 60, Q.PROS[0] + 120, 700, -90),
    blas: cEncXCB(Q.BLAS[0] - 40, Q.BLAS[1], 4.2, -40, 70, Q.BLAS[0] - 90, 860, -66), rosa: cEnc(700, 1300, 1.6, -200, -10, 420, -150) };
  const P = epiCorteDN(t, [[S.A, 'calle', 1.04], [S.bajos - .14, 'pros', 1.03], [S.p450 - .14, 'blas', 1.04], [S.queráis - .14, 'rosa', 1.04]]);
  camSet(epiCamDN(C, P, t)); fill('#000');
  /* CON LA CALLE DE B2 (imprentaDN: los bajos de los dos lados de la imprenta, que se van ocupando, con sus cajas en la acera): el bajo de la
     derecha de la imprenta es el de los becarios (el que se ocupa mientras hablan) y su cartel, «LO QUE QUERÁIS», se pinta desde la pregunta de
     Blas hasta que Rosa acaba de decirlo (su plano lo deja ver), con un becario en lo alto de una escalera. Sin ella, la calle de «De molde» con el bajo y la pila de aquí */
  const b2 = typeof imprentaDN === 'function' && typeof sit2ImpPaintDN === 'function' && typeof drawCalleMO === 'function' ? sit2ImpPaintDN() : null, bajosB2 = b2 && b2.bajos ? b2.bajos.map(B => ({ x0: B.x + 46, x1: B.x + B.w - 46, z: B.z })) : null;
  const iB = bajosB2 ? Math.max(0, bajosB2.findIndex(b => b.x0 > (typeof CM !== 'undefined' ? CM.IMP.x + CM.IMP.w - 10 : 400))) : -1, bB = iB >= 0 ? bajosB2[iB] : null;
  const destino = bB ? [(bB.x0 + bB.x1) / 2 - 40, bB.z - 60] : [Q.BAJO.puerta[0] + 60, Q.BAJO.z - 40], pila = bB ? [bB.x0 + 110, bB.z - 150] : [px, pz];
  const cartel = epiSegDN(t, S.p450, S.queráisE - .2), martilla = bB ? [bB.x1 - 70, bB.z - 70] : Q.MART;
  /* las cajas que llegan a la pila (una por instante de T.cajas: el becario la deja y se mete en el bajo) */
  const nPila = (bB ? 0 : Q.CAJAS0) + T.cajas.filter(c => t >= c).length, sitioPila = k => [pila[0] - 40 + (k % 3) * 36, Math.floor(k / 3) * 23, pila[1] + (k % 2) * 6];
  const items = put_ => {
    if (!bB) put_(Q.BAJO.z - 1, () => epiBajoDN(t, epiSegDN(t, S.A + 1.2, S.A + 2.4), 4 + (T.martillos.filter(c => t >= c).length) * .7));
    /* el siete aparcado junto al bordillo, con la puerta abierta (mira a la izquierda: hacia la plaza) */
    put_(Q.BUS[1], () => { if (typeof ssBus === 'function' && typeof SSX !== 'undefined' && SSX.busL) ssBus(t, Q.BUS[0], Q.BUS[1], { dir: -1, door: 1, lights: 0, inside: .3 }); });
    /* la pila de cajas que van dejando */
    for (let k = 0; k < nPila; k++) { const [x, y, z] = sitioPila(k); put_(z, () => { if (typeof cajaBlasMT === 'function') cajaBlasMT(x, z, { y, ancho: 32, alto: 23, fondo: 24, etiqueta: SAL_DN.ETQ[k % SAL_DN.ETQ.length] }); }); }
    /* los becarios que traen cajas: cada uno sale de la puerta del siete, llega a la pila en su instante, la deja y se mete en el bajo */
    T.cajas.forEach((tc, i) => { const v = 92, [qx, qz] = pila, d1 = Math.hypot(qx - dbx, qz - dbz), t0 = tc - d1 / v, t2 = tc + .5, d2 = Math.hypot(destino[0] - qx, destino[1] - qz), t3 = t2 + d2 / v;
      if (t < t0 || t > t3 + .4) return; let x, z, caja;
      if (t < tc) { const u = (t - t0) / (tc - t0); x = lerp(dbx, qx + 30, u); z = lerp(dbz, qz - 20, u); caja = true; }
      else if (t < t2) { x = qx + 30; z = qz - 20; caja = false; }
      else { const u = clamp((t - t2) / (t3 - t2)); x = lerp(qx + 30, destino[0], u); z = lerp(qz - 20, destino[1], u); caja = false; }
      salBecarioDN(put_, t, i + 3, x, z, { dir: -1, anda: t < tc || t > t2 ? 1 : 0, caja, paraguas: false, a: 1 - epiSegDN(t, t3, t3 + .4), f: { happy: true } }); });
    /* un becario mira; otro, subido a una caja, clava (los martillos); con la calle de B2, otro pinta el cartel desde una escalera */
    salBecarioDN(put_, t, 1, bB ? bB.x1 - 10 : 1320, 1300, { dir: -1, caja: false, paraguas: false, f: { happy: true } });
    { const [mx, mz] = martilla; put_(mz, () => { if (typeof cajaBlasMT === 'function') cajaBlasMT(mx, mz, { ancho: 40, alto: 34, fondo: 30, etiqueta: 'BECAS' }); });
      salBecarioDN(put_, t, 2, mx, mz - 2, { dir: 1, y: 34, caja: false, paraguas: false, f: { happy: true } }); put_(mz - 3, () => epiMartilloDN(t, T.martillos, mx + 14, 34 + 36, mz - 3)); }
    if (bB) { const cx = (bB.x0 + bB.x1) / 2, cz = bB.z - 30, top = 300, w = 30;
      put_(cz + 1, () => { if (cz - CAM.z < 30) return; for (const sd of [-1, 1]) box3({ x0: cx + sd * w / 2 - 2.5, x1: cx + sd * w / 2 + 2.5, y0: -top - 20, y1: 0, z0: cz - 2, z1: cz + 2 }, { front: [150, 112, 70], left: [120, 88, 54], right: [120, 88, 54] });
        for (let h = 30; h <= top; h += 30) box3({ x0: cx - w / 2, x1: cx + w / 2, y0: -h - 2, y1: -h + 1, z0: cz - 1, z1: cz + 1 }, { front: [176, 136, 92], top: [190, 150, 104] }); });
      salBecarioDN(put_, t, 5, cx + 4, cz - 4, { dir: 1, y: top - 2 + Math.sin(t * 9) * (cartel > 0 && cartel < 1 ? 1.2 : 0), caja: false, paraguas: false, f: { happy: true } }); }
    /* Don Próspero, Rosa y Blas (con su bandeja y la Reserva en blanco) */
    epiVecDN(put_, t, 'prospero', { sash: true, happy: true }, Q.PROS[0], Q.PROS[1], { flip: false });
    epiVecDN(put_, t, 'rosa', { happy: t >= S.queráis - .2 }, Q.ROSA[0], Q.ROSA[1], { flip: false });
    { const R = epiBlasDN(put_, t, { happy: t >= S.p450 - .2, wide: t >= S.p450E && t < S.queráis + .6 }, Q.BLAS[0], Q.BLAS[1], { flip: false, lleva: 'vaso', lado: -1, capa: 'gris' }); epiBandejaDN(put_, t, R.mano[0] + 16, R.mano[1] - 3, Q.BLAS[1] - 14, { zs: Q.BLAS[1] - 14.5 }); }
  };
  if (bB) imprentaDN(t, { ocupa: epiSegDN(t, S.A + .5, S.bar - .3), cartel, cartelEn: iB, vida: true, items,
    rotulos: (L => { L.splice(iB, 0, 'LO QUE QUERÁIS'); return L; })(['TALLER DE AVIONES', 'PREGUNTAS · DE LA 445 EN ADELANTE', 'COPISTERÍA · SE ADMITEN CAMBIOS']) });
  else if (typeof drawCalleMO === 'function') drawCalleMO(t, { lugar: 'molde', items }); else fill('#c8b8a0');
  postFx(t, typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono && SITIOS2_DN.tono.imprenta ? SITIOS2_DN.tono.imprenta : { tone: [255, 238, 214], vig: .38 });
  /* las cajas de diálogo: en los planos de Próspero y de Blas tienen la cabeza arriba (caja abajo); en el de Rosa (con el cartel), abajo (caja arriba) */
  if (P.n === 'rosa') { POS.prospero = H; POS.blas = H; POS.rosa = H; } else if (P.n !== 'calle') { POS.prospero = 0; POS.blas = 0; POS.rosa = 0; } }
/* EL BAR: Tequila salta al otro lado (TEQV) y desliza dos vasos; la Copia saca la orden y escribe; los insertos */
function epiBarDN(t, S, T) { const Q = EPI_DN, AS = Q.AS, ty = (typeof BAR_MQ !== 'undefined' ? BAR_MQ.dentro.tarima : 72) + 12, [rx, rz] = Q.RAM, [cx, cz] = Q.COP, tz = Q.TEQ[1];
  /* ----- Tequila: en su sitio; salta a TEQV antes de los vasos; desliza los dos; vuelve ----- */
  const ida = [S.queseraE + .1, S.queseraE + .8], vuelta = [T.paran[1] + .2, T.paran[1] + .9];
  const teqX = t < ida[1] ? lerp(Q.TEQ[0], Q.TEQV, sm(epiSegDN(t, ...ida))) : t < vuelta[0] ? Q.TEQV : lerp(Q.TEQV, Q.TEQ[0], sm(epiSegDN(t, ...vuelta)));
  const salta = (t >= ida[0] && t < ida[1]) || (t >= vuelta[0] && t < vuelta[1]);
  const desl = Math.max(...T.vasos.map(v => sm(epiSegDN(t, v - .3, v)) * (1 - sm(epiSegDN(t, v + .25, v + .6)))));
  const teqF = { wide: t >= S.esorden - .1 && t < S.esordenE + .3, happy: t >= S.bienvenida - .2 };
  const teqO = salta ? { y: ty, anda: 1, flip: t < ida[1] ? false : true, delantal: true } : desl > .01 ? { y: ty, desliza: desl, delantal: true, flip: true }
    : t >= S.vaso - .3 ? { y: ty, erguido: true, delantal: true, flip: t >= vuelta[1] } : { y: ty, seca: 1, delantal: true, flip: false };
  /* ----- la Copia: escribe (se vence sobre la orden, en la barra, a su izquierda) entre la tachadura y el final de lo escrito, y al firmar ----- */
  const fin1 = T.escribe[0] + ('COPIAR ALMAGRE:'.length - 1) / T.cps + .2, fin2 = T.escribe[1] + ('LAS TORRIJAS'.length - 1) / T.cps + .2;
  const lean = Math.max(sm(epiSegDN(t, T.boli, T.boli + .4)) * (1 - sm(epiSegDN(t, fin2, fin2 + .5))), sm(epiSegDN(t, T.firma - .4, T.firma)) * (1 - sm(epiSegDN(t, T.sello + .1, T.sello + .6))));
  const gar = (t >= T.tacha && t < T.tachaFin) || (t >= T.escribe[0] && t < fin1) || (t >= T.escribe[1] && t < fin2) || (t >= T.firma && t < T.firmaFin);
  const uHop = epiSegDN(t, T.boton, T.boton + .34), hop = uHop > 0 && uHop < 1 ? 3.2 * Math.sin(PI * uHop) : 0;
  const hayOrden = t >= T.boli - .1, uO = sm(epiSegDN(t, T.boli - .1, T.boli + .3));
  const oOrden = { firmada: 1, blanca: 1, tacha: { t0: T.tacha, dur: Math.max(.3, T.tachaFin - T.tacha) }, escribe: T.escribe, cps: T.cps,
    firma2: { t0: T.firma, dur: Math.max(.3, T.firmaFin - T.firma), sello: Math.max(.02, T.sello - T.firmaFin) } };
  /* ----- los planos ----- */
  const BC = typeof BAR_MQ !== 'undefined' ? BAR_MQ.cam : {}, bc = (n, d) => BC[n] || d;
  const C = { general: bc('general', [-30, 900, 2.1, -140, 30, -100, -130]), tequila: cEncXCB(Q.TEQ[0], 790, 6.2, -118, 40, Q.TEQ[0] - 30, 380, -168), ramiro: [rx + 8, rz, 6.6, -86, 60, 330, -105],
    copia: [cx + 14, cz, 6.4, -94, 60, 330, -106], vasos: bc('barra', [0, 720, 3.4, -118, 110, 150, -125]),
    tc: cEncXCB(178, 700, 3.7, -104, 70, 20, 250, -116), dos: [55, 650, 4.8, -96, 70, 260, -110] };
  const tFirma = S.firma - .1, tDos = T.sello + .32;
  const P = epiCorteDN(t, [[S.bar, 'general', 1.05], [S.quesera - .14, 'tequila', 1.03], [S.congas - .12, 'ramiro', 1.03], [S.congas2 - .12, 'copia', 1.03], [T.vasos[0] - .5, 'vasos', 1.03],
    [S.orden - .1, 'tc', 1.03], [tFirma, 'tc', 1.0], [tDos, 'dos', 1.05]]);
  camSet(epiCamDN(C, P, t)); fill('#000');
  const ramF = { happy: t >= S.bienvenida - .2 || (t >= T.boton && t < T.boton + 1.2), wide: t >= S.congas2 && t < S.congas2E + .3 };
  const items = put_ => {
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, teqF, teqX, tz, teqO); else epiVecDN(put_, t, 'tetera', teqF, teqX, tz, { y: ty });
    epiRamDN(put_, t, rx, rz, { taburete: true, flip: false, f: ramF });
    epiCopiaDN(put_, t, cx, cz, { flip: true, y: AS + hop, escribe: lean, garabato: gar, ...(hop > 0 ? { rot: -.05 * Math.sin(PI * uHop) } : {}) });
    /* en la barra: el clavel en su vaso y el agave; los dos vasos con gas; la orden */
    put_(Q.CLAVEL[2], () => epiVasoDN(...Q.CLAVEL, {})); put_(Q.AGAVE[2], () => epiAgaveDN(...Q.AGAVE, { k: .9 }));
    if (typeof vasoBarMQ === 'function') T.vasos.forEach((tv, i) => { const fin = i === 0 ? Q.VR : Q.VC, de = [Q.TEQV + 10, 100, fin[2]]; if (t < tv - .3) return;
      put_(fin[2], () => vasoBarMQ(0, 100, fin[2], { desliza: { t0: tv, de, a: fin, dur: Math.max(.6, T.paran[i] - tv) }, gas: true, t })); });
    if (hayOrden) put_(Q.ORDEN[2], () => { const x = lerp(cx - 10, Q.ORDEN[0], uO); if (typeof ordenMesaDN === 'function') ordenMesaDN(x, 100, Q.ORDEN[2], { k: 1, t, rot: .08, a: uO, ...oOrden }); });
  };
  if (typeof barMQ === 'function') barMQ(t, { neon: 1, gris: .32, items }); else fill('#2a1e1a');
  postFx(t, { tone: [255, 242, 226], vig: .62 });
  /* ----- los insertos: mientras escribe, en la mitad derecha (Tequila y la Copia, a la izquierda, siguen en plano); la firma, en grande ----- */
  { const a1 = epiPulsoDN(t, T.boli + .1, fin2 + .6, .3, .3); if (a1 > 0 && typeof ordenPantDN === 'function') ordenPantDN(t, { ...oOrden, a: a1, t0: T.boli + .1, x: .76, y: .52, k: .47, rot: .015, velo: 0, firma2: false });
    const a2 = epiPulsoDN(t, tFirma, tDos - .05, .25, .25); if (a2 > 0 && typeof ordenPantDN === 'function') ordenPantDN(t, { ...oOrden, a: a2, t0: tFirma, x: .5, y: .55, k: .8, velo: .5 }); }
  POS.megafonia = H; }
/* LA PLANTA 100, VACÍA (cienMT sin vaso, sin caja, sin orden, sin nadie): la sala, y el ventanal con la lluvia y la ciudad gris */
function epiCienVaciaDN(t, S, T) { const C = { sala: cEncXCB(330, 740, 1.5, -80, 60, 250, -140, -150), mesa: cEncXCB(386, 770, 3.2, -96, 110, 386, 300, -170), ventanal: cEncXCB(...EPI_DN.VENT) };
  const P = epiCorteDN(t, [[S.ultima, 'sala', 1.05], [S.parte + 1.2, 'mesa', 1.04], [S.nadie - .5, 'ventanal', 1.07]]);
  camSet(epiCamDN(C, P, t)); fill('#000');
  if (typeof cienMT === 'function') cienMT(t, { vaso: false, caja: false, orden: false, lluvia: P.n === 'ventanal' ? 1.2 : .9 });
  else { fill('#3a3c44'); if (typeof grisMT === 'function') grisMT(.9); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  POS.megafonia = H; }
function sceneEpilogoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNEPI, T = epiTiemposDN();
  if (t < S.bar) { epiImprentaDN(t, S, T); fadeTo('#000', 1 - epiSegDN(t, S.A + .05, S.A + .9)); fadeTo('#fff', .5 * (1 - epiSegDN(t, S.A + .05, S.A + 1.6))); fadeTo('#000', epiSegDN(t, S.bar - .3, S.bar - .02)); return; }
  if (t < S.ultima) { epiBarDN(t, S, T); fadeTo('#000', 1 - epiSegDN(t, S.bar, S.bar + .45)); return; }
  epiCienVaciaDN(t, S, T); fadeTo('#000', epiSegDN(t, S.END - 1.6, S.END - .05)); }

/* =====================================================================
   EL CARTEL · RAMIRO LAGOS VOLVERÁ (con copia) · FIN DE LA SEGUNDA TEMPORADA
   La plaza de noche: el Bar Tequila con su neón. TEQUILA se apaga; plano del neón: RAMIRO LAGOS VOLVERÁ, letra a letra, y «(con copia)»; la
   cámara se aleja hasta la fachada; la campana: abajo, el título y el estudio; en el golpe (temporada), FIN DE LA SEGUNDA TEMPORADA debajo, y el
   neón parpadea; en el eco, «(con copia)» sale corrida una vez, como una fotocopia mala. Las cámaras, las del cartel de «Panorama», contadas
   desde la casa del bar (BAR_MQ.casa).
   ===================================================================== */
const CAR_DN = { TIT: 'RAMIRO LAGOS VOLVERÁ', SUB: '(con copia)', PIE: 'DR. NO CONSTA', ESTUDIO: 'ALMAGRE STUDIOS', FIN: 'FIN DE LA SEGUNDA TEMPORADA', HORA: 22,
  /* (cEnc, respecto a la casa: dx, dz, escala, altura, desplazamiento, z de la cámara respecto a la fachada, altura de la cámara) */
  FACHADA: [0, 0, 2.2, -190, 0, -540, -150], NEON: [-6, 0, 4.9, -318, 0, -460, -200], FIN_C: [0, 0, 2.45, -250, -86, -540, -170] };
function carCamDN(c) { const C = typeof BAR_MQ !== 'undefined' ? BAR_MQ.casa : { x: 2360, z: 2254 }; return [C.x + c[0], C.z + c[1], c[2], c[3], c[4], C.z + c[5], c[6]]; }
let CAR_T_DN = null;
function carTiemposDN() { if (CAR_T_DN) return CAR_T_DN; const S = DNCAR, r2 = epiR2DN, G = (k, d) => epiSonDN('DNCAR', k, d), n = CAR_DN.TIT.replace(/ /g, '').length, m = CAR_DN.SUB.replace(/ /g, '').length;
  const neon = G('neon', Array.from({ length: n }, (_, i) => r2(S.A + 1.1 + i * .22))), sub = G('sub', Array.from({ length: m }, (_, i) => r2(neon[neon.length - 1] + .8 + i * .1))), golpe = G('golpe', r2(S.A + 9.0));
  return CAR_T_DN = { apaga: G('apaga', r2(S.A + .5)), zumbido: G('zumbido', r2(S.A + 1.0)), neon, sub, campana: G('campana', r2(sub[sub.length - 1] + .3)), golpe, temporada: G('temporada', golpe), eco: G('eco', r2(golpe + .45)) }; }
/* TEQUILA, apagándose: un parpadeo corto y fuera */
function carApagaDN(t, ta) { if (t < ta) return 1; const e = t - ta; if (e > .36) return 0; return [0, 1, 0, 0, .6, 0, 1, 0, 0][Math.min(8, Math.floor(e / .04))]; }
/* «(con copia)» encendido encima del velo de la noche; en el eco, una segunda vez corrida un poco a la derecha y abajo, que se apaga (la copia) */
function carSubBrillaDN(t, lo, T) { if (typeof barNeonMQ !== 'function' || typeof barNeonLetrasMQ !== 'function' || typeof BAR_MQ === 'undefined') return;
  const C = BAR_MQ.casa, nh = BAR_MQ.neonH, lx = (BAR_MQ.neonLx[0] + BAR_MQ.neonLx[1]) / 2, ch = (nh[0] + nh[1]) / 2, N = barNeonLetrasMQ(lo.texto), aw = BAR_MQ.neonLx[1] - BAR_MQ.neonLx[0], ah = (nh[1] - nh[0]) * .66, sc = Math.min(aw / N.w, ah / (N.px * .95)), h0 = ch - N.px * .5 * sc;
  const pinta = (dx, dh, al) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = al; barNeonMQ(t, C.x + lx + dx, h0 - 12 + dh, C.z - 3, { texto: lo.sub, neon: lo.subNeon, parpadeo: lo.parpadeo, zumba: lo.zumba, ancho: 140, alto: 22, marco: false }); ctx.restore(); T0(); };
  pinta(0, 0, .55);
  const e = t - T.eco; if (e >= 0 && e < .55) pinta(5, -4, .5 * (1 - e / .55) * (Math.floor(e / .05) % 3 === 1 ? .3 : 1)); }
/* abajo: el título y el estudio, sobre una banda oscura; y debajo, en el golpe, FIN DE LA SEGUNDA TEMPORADA (con su filete) */
function carRotuloDN(t, t0, tFin) { const u = clamp((t - t0) / .8); if (u <= 0) return; const k = H / 1000, v = clamp((t - tFin) / .6), fin = sm(v);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const y0 = H * .855 - 44 * k * fin, alto = 112 * k + 92 * k * fin; ctx.globalAlpha = u * .96; ctx.fillStyle = 'rgba(6,4,10,.7)'; ctx.fillRect(W * .5 - 430 * k, y0 - 64 * k, 860 * k, alto + 8 * k);
  ctx.fillStyle = 'rgb(255,214,206)'; ctx.font = `${54 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_DN.PIE, W * .5, y0);
  ctx.fillStyle = 'rgb(214,150,150)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillText(CAR_DN.ESTUDIO, W * .5, y0 + 34 * k);
  if (fin > 0) { ctx.globalAlpha = u * fin; ctx.fillStyle = 'rgba(255,214,206,.55)'; ctx.fillRect(W * .5 - 170 * k * fin, y0 + 54 * k, 340 * k * fin, Math.max(1, 1.8 * k));
    ctx.fillStyle = 'rgb(255,236,214)'; ctx.font = `${50 * k}px "Bebas Neue", sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${5 * k}px`; ctx.fillText(CAR_DN.FIN, W * .5 + 2.5 * k, y0 + 112 * k); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; }
  ctx.restore(); T0(); }
function sceneCartelDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNCAR, Q = CAR_DN, T = carTiemposDN();
  /* los planos: la fachada (TEQUILA se apaga) · EL NEÓN, de cerca (corte en el clac del transformador) · se aleja hasta la fachada entera, con
     sitio abajo para la banda del rótulo */
  const tCorte = T.zumbido - .02, tVa = T.sub[0] + .2, tLlega = Math.min(S.END - 2.5, T.golpe + .3), F = carCamDN(Q.FACHADA), Nn = carCamDN(Q.NEON), Fi = carCamDN(Q.FIN_C);
  let c; if (t < tCorte) { const u = sm(epiSegDN(t, S.A, tCorte)); c = F.map((v, i) => i === 2 ? v * lerp(1, 1.03, u) : v); }
  else { const u = sm(epiSegDN(t, tVa, tLlega)), e = epiSegDN(t, tCorte, tVa); c = Nn.map((v, i) => lerp(i === 2 ? v * lerp(1, 1.04, e) : v, Fi[i], u)); }
  camSet(cEnc(...c)); fill('#000');
  const lo = t < tCorte ? { estado: 'neon', texto: 'TEQUILA', neon: carApagaDN(t, T.apaga), zumba: 1 }
    : { estado: 'neon', texto: Q.TIT, neon: T.neon, sub: Q.SUB, subNeon: T.sub, zumba: 1, parpadeo: T.golpe };
  if (typeof plazaMQ === 'function') { plazaMQ(t, { hora: Q.HORA, local: lo }); if (lo.sub) carSubBrillaDN(t, lo, T); }
  else if (typeof barNeonMQ === 'function') barNeonMQ(t, 2354, 329, 2251, { texto: lo.texto, neon: lo.neon, zumba: 1 });
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [236, 234, 255], vig: .54 });
  carRotuloDN(t, T.campana - .2, T.temporada);
  POS.megafonia = H; fadeTo('#000', 1 - epiSegDN(t, S.A, S.A + .4)); fadeTo('#000', epiSegDN(t, S.END - 1.6, S.END - .05)); }
