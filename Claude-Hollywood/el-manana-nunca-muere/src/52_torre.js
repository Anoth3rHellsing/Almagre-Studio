/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA TORRE (agente E)
   sceneRelojMN (MNREL): el vestíbulo. La cola ficha (un paso por ¡CLAC!), Lina se sube al banco y grita, tres mil cabezas la miran, el diálogo
     de sordos con el becario en plano y contraplano, siguen fichando; Ramiro salta de su caja y le da una patada al enchufe: el reloj se
     apaga y la fila se queda clavada; la megafonía; el plano largo de las caras; «once días»; Lina lo enchufa y la cola sigue como si nada.
   sceneOficinaMN (MNOFI): la planta 30. El formulario que sube por el tubo y vuelve («PENDIENTE DE FIRMA»); la mesa y el sello de Fermín;
     el 7-B y sus tres sellos perfectos; «FALTA FIRMA»; «¿Y si lo firmo yo?»: los sellos paran y todas las cabezas se giran; la silla de
     Dirección llega rodando sola; el bolígrafo sobre la línea vacía; «mañana venimos por ti»; Lina lo deja en la mesa. «No».
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MN, en 65_musica.js: se leen al dibujar, nunca en la carga,
   porque ese módulo va después) y, si no existe, las mismas cuentas. Lo de otros módulos (relojFicharMN, bocinaMN, tuboMN,
   formularioPantMN, sillaDireccionMN, el sprite b48…) se llama con guarda y tiene aquí un sustituto sencillo.
   Ojo con el vestíbulo: el arco del escáner (z 520) y su máquina (z 600…650) dibujan basura si la cámara los deja atrás, y un becario de la
   fila a 20 cm de la cámara tapa media pantalla: las cámaras del rincón del reloj van en z 420 (por delante de la fila de z 400 y por detrás
   del arco), en escorzo desde la izquierda (x −240) o desde la derecha (x 420 y alta, para que la 48 quede por debajo del cuadro), nunca de frente.
   ===================================================================== */
/* ---------- ayudas de cámara ---------- */
/* como camKeys, pero también interpola tx (las cámaras descentradas de cEncXCB) */
function torCamKMN(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { const u = sm((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
const torPushMN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
/* un plano que se acerca muy despacio (de 1 a k entre a y b, sin arrancar ni frenar) */
const torLentoMN = (c, a, b, k) => t2 => torPushMN(c, lerp(1, k, seg(t2, a, b)));
/* un punto a s cm del principio de un camino [[x, z]…] */
function torCaminoMN(P, s) { for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { const u = clamp(s / (d || 1)); return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u), i]; } s -= d; } return [P[0][0], P[0][1], 1]; }
/* un velo oscuro sobre la escena, para los insertos */
function torVeloMN(a, col = '14,16,24') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =========================== EL RELOJ DE FICHAR =========================== */
/* La fila: del reloj (su primer tramo es el paso que da quien ya ha fichado), por la pared del fondo, la columna de la izquierda, la fila
   de delante del arco y hacia la puerta. No es MNV.COLA: aquella baja en columna delante del reloj (tapa el enchufe desde cualquier cámara
   posible) y cruza el mostrador de seguridad. Quien ha fichado se va por SALE, pegado a la pared, hasta el ascensor. */
const REL_MN = { PASO: 78, COLA: [[-112, 868], [-150, 800], [-640, 800], [-640, 400], [264, 400], [264, -190]], SALE: [[-112, 868], [-66, 890], [300, 890], [350, 893]], VEL: 190,
  LINA: [MNV.BANCO.x, MNV.BANCO.z], BY: 40, L0: [MNV.BANCO.x, MNV.BANCO.z - 82], B48: [372, 560], FER: [590, 560], CAJA: [125, 740], ENCH: [MNV.ENCHUFE.x, 24, 899], RAM: [130, 850], LINAE: [-15, 852], PB: 20, PA: 21 };
/* los instantes (de la música si está): K la patada, R el enchufe, C los ¡CLAC!, ULT el último antes de la patada (ya no hay paso), C1 el primero de vuelta */
let REL_T_MN = null;
function relTiemposMN() { if (REL_T_MN) return REL_T_MN; const S = MNREL, Z = typeof SON_MN !== 'undefined' ? SON_MN : null, comp = 1.25, g0 = Z ? Z.relojG0 : S.vestibulo, K = Z ? Z.patada : S.patada + 1.1, R = Z ? Z.enchufa : S.enchufa + .9;
  let C = Z ? Z.clacs.slice() : null;
  if (!C) { C = []; for (let k = 0; g0 + k * comp < S.companeros - .5; k++) C.push(g0 + k * comp); for (let k = Math.ceil((S.siguen + .25 - g0) / comp); g0 + k * comp < K - .2; k++) C.push(g0 + k * comp); for (let k = 0; R + .5 + k * comp < S.END - .1; k++) C.push(R + .5 + k * comp); }
  C.unshift(C[0] - comp); const antes = C.filter(c => c < S.companeros).length, ULT = Math.max(...C.filter(c => c < K)), C1 = Math.min(...C.filter(c => c > R));
  return REL_T_MN = { K, R, C, ULT, C1, JB: REL_MN.PB + antes, JA: REL_MN.PA + antes }; }
/* quién es quién en la fila: la persona j (no el puesto): los dos que hablan y sus vecinos son fijos; los demás, uno de cada seis es de los blancos */
function relQuienMN(j, T) { return j >= T.JB - 2 && j <= T.JA + 1 ? (j === T.JA ? 'becarioA' : 'becario') : hsh(j, 7) < .16 ? 'becarioA' : 'becario'; }
/* dónde cae el puesto a d cm del principio de la fila y hacia dónde mira (como colaMN: hacia el reloj) */
function relPuestoMN(d) { const P = REL_MN.COLA, [x, z, k] = torCaminoMN(P, d), dx = P[k - 1][0] - P[k][0]; return [x, z, Math.abs(dx) > 1 ? dx > 0 : P[k - 1][1] - P[k][1] < 0]; }
/* la tarjeta de fichar en la mano del primero de la fila (alto: a qué altura la lleva) */
function relTarjetaMN(x, y, z, alto) { if (z - CAM.z < 16) return; const p = PJ(x + 16, -(y + alto), z - 1), s = PS(z); ctx.fillStyle = 'rgb(40,36,44)'; ctx.fillRect(p[0] - 3.6 * s, p[1] - 5.6 * s, 7.2 * s, 11.2 * s); ctx.fillStyle = 'rgb(240,230,198)'; ctx.fillRect(p[0] - 3 * s, p[1] - 5 * s, 6 * s, 10 * s);
  ctx.fillStyle = 'rgb(120,110,130)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 2 * s, p[1] - (3.4 - i * 2.2) * s, 4 * s, .7 * s); }
/* la fila entera. o.avance (cm), o.quietos (ni un parpadeo), o.miran (todos vueltos hacia Lina), o.bote (el respingo al girarse), o.tarjeta (altura de la tarjeta del primero) */
function relFilaMN(put_, t, T, o = {}) { const Q = REL_MN, paso = Q.PASO, n = Math.floor(o.avance / paso + 1e-6), av = Math.max(0, o.avance - n * paso), P = Q.COLA; let total = 0; for (let i = 1; i < P.length; i++) total += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  for (let i = 0; (i + 1) * paso - av <= total; i++) { const [x, z, fl] = relPuestoMN((i + 1) * paso - av), j = i + n, id = relQuienMN(j, T), habla = j === T.JB || j === T.JA, y = (o.quietos ? 0 : Math.max(0, Math.sin(av / paso * PI)) * 5) + (o.bote ?? 0);
    const f = { talk: habla ? hablaTP(id, t) : false, ...(o.quietos ? { blink: false } : {}), ...(o.cara || {}) };
    vecTP(put_, t + j * .37, id, f, x, z, { y, flip: o.miran ? x < Q.LINA[0] : fl, noMark: true, after: () => { if (habla) posMark(id, x, y, z, ALTO.becario ?? 56); if (i === 0 && o.tarjeta) relTarjetaMN(x, y, z, o.tarjeta); } }); } }
/* el banco de la sala de espera (acero), al que se sube Lina */
function relBancoMN(put_) { const B = MNV.BANCO, h = REL_MN.BY; put_(B.z + 22, () => { if (B.z - 22 - CAM.z < 20) return; sombraContacto(B.x - 66, B.x + 66, B.z - 20, B.z + 20, { r: 12, a: .4 });
  for (const dx of [-54, 54]) box3({ x0: B.x + dx - 4, x1: B.x + dx + 4, y0: -(h - 5), y1: 0, z0: B.z - 16, z1: B.z + 16 }, { front: [70, 74, 84], left: [58, 62, 70], right: [58, 62, 70] });
  box3({ x0: B.x - 54, x1: B.x + 54, y0: -14, y1: -10, z0: B.z - 2, z1: B.z + 2 }, { front: [64, 68, 78] });
  box3({ x0: B.x - 66, x1: B.x + 66, y0: -h, y1: -(h - 5), z0: B.z - 20, z1: B.z + 20 }, { front: [96, 100, 110], top: [158, 162, 172], left: [80, 84, 92], right: [80, 84, 92] }); }); }
/* el enchufe del reloj: la base en la pared, el cable que baja del armario y la clavija; con la patada sale volando y se queda en el suelo,
   echando una chispa y un hilo de humo; Lina la vuelve a meter en R */
function relEnchufeMN(t, K, R) { const [ex, ey, ez] = REL_MN.ENCH; if (ez - CAM.z < 30) return; const s = PS(ez), p = PJ(ex, -ey, ez - .5), cx = MNV.RELOJ.x + 30, a = t - K;
  ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(p[0] - 4.4 * s, p[1] - 4.2 * s, 10 * s, 10 * s); ctx.fillStyle = 'rgb(218,218,208)'; ctx.fillRect(p[0] - 5 * s, p[1] - 5 * s, 10 * s, 10 * s); ctx.fillStyle = 'rgb(176,176,168)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(30,30,34)'; for (const dx of [-1.4, 1.4]) { ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1], .6 * s, 0, TAU); ctx.fill(); }
  /* la clavija: puesta, por el aire o en el suelo */
  const fuera = t >= K && t < R, vuelve = seg(t, R - .32, R), u = clamp(a / .4), D = [ex + 44, 2.2, ez - 36];
  const q = !fuera ? [ex, ey, ez - 3] : vuelve > 0 ? [lerp(D[0], ex, sm(vuelve)), lerp(D[1], ey, sm(vuelve)), lerp(D[2], ez - 3, sm(vuelve))] : [lerp(ex, D[0], u), lerp(ey, D[1], u) + Math.sin(u * PI) * 26, lerp(ez - 3, D[2], u)];
  const c0 = PJ(cx, -5, ez - 12), c1 = PJ(q[0], -q[1], q[2]), cm = PJ((cx + q[0]) / 2, -.8, Math.min(ez - 14, q[2]));
  ctx.strokeStyle = 'rgb(26,26,32)'; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.quadraticCurveTo(cm[0], cm[1] + 3 * s, c1[0], c1[1]); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.save(); ctx.translate(c1[0], c1[1]); if (fuera && !vuelve) ctx.rotate(u * 5.2); ctx.fillStyle = 'rgb(24,22,26)'; ctx.beginPath(); ctx.arc(0, 0, 3.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(-1.1 * s, -1.2 * s, 1 * s, 0, TAU); ctx.fill();
  if (fuera) { ctx.fillStyle = 'rgb(206,190,120)'; ctx.fillRect(3.2 * s, -1.8 * s, 3 * s, 1 * s); ctx.fillRect(3.2 * s, .8 * s, 3 * s, 1 * s); } ctx.restore();
  /* la chispa de la patada, las motas que saltan y el humo; y el chispazo azul al volver */
  if (a >= 0 && a < .7) { chispaGolpe(t, K, ex, ey, ez - 4, '255,244,170'); for (let i = 0; i < 12; i++) { const an = hsh(i, 5) * TAU, v = 60 + hsh(i, 6) * 150, g = PJ(ex + Math.cos(an) * v * a, -(ey + Math.sin(an) * v * a * .8 + 40 * a - 200 * a * a), ez - 5); if (g[1] > p[1] + 24 * s) continue; ctx.fillStyle = `rgba(255,${220 + (i % 3) * 14},${120 + (i % 4) * 30},${1 - a / .7})`; ctx.fillRect(g[0] - 1.2 * s, g[1] - 1.2 * s, 2.4 * s, 2.4 * s); }
    if (a < .14) LGT(p[0], p[1], 260 * s, '255,236,170', .9 * (1 - a / .14)); }
  if (a > .15 && a < 3.2) for (let i = 0; i < 5; i++) { const w = a - .15 - i * .28; if (w < 0 || w > 1.7) continue; const g = PJ(ex + Math.sin(w * 3 + i) * 5, -(ey + 8 + w * 34), ez - 3); ctx.fillStyle = `rgba(190,190,200,${.3 * (1 - w / 1.7)})`; ctx.beginPath(); ctx.arc(g[0], g[1], (2.5 + w * 4) * s, 0, TAU); ctx.fill(); }
  if (t >= R && t < R + .3) { chispaGolpe(t, R, ex, ey, ez - 4, '170,220,255'); LGT(p[0], p[1], 200 * s, '170,220,255', .7 * (1 - (t - R) / .3)); } }
/* la bocina, mientras no llegue la buena: un cono gris con su rejilla y, si suena, tres ondas */
function relBocinaMN(t, x, y, z, suena) { if (z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z), v = suena > .02 ? Math.sin(t * 60) * .6 * s : 0; ctx.fillStyle = 'rgb(88,92,102)'; ctx.fillRect(p[0] - 7 * s, p[1] - 7 * s, 14 * s, 14 * s);
  ctx.fillStyle = 'rgb(142,146,156)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 8 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 20 * s, p[1] + 16 * s + v); ctx.lineTo(p[0] - 20 * s, p[1] + 16 * s + v); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(54,56,64)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 16 * s + v, 20 * s, 5 * s, 0, 0, TAU); ctx.fill();
  if (suena > .02) { ctx.strokeStyle = `rgba(230,236,255,${.5 * suena})`; ctx.lineWidth = Math.max(1 / U, 1.2 * s); for (let i = 0; i < 3; i++) { const r = ((t * 1.6 + i / 3) % 1); ctx.globalAlpha = 1 - r; ctx.beginPath(); ctx.ellipse(p[0], p[1] + (22 + r * 34) * s, (22 + r * 30) * s, (6 + r * 8) * s, 0, 0, PI); ctx.stroke(); } ctx.globalAlpha = 1; } }
/* Lina con su paraguas rosa cerrado en la mano */
function torLinaMN(put_, t, f, x, z, o = {}) { const y = o.y ?? 0; if (o.sy) { luchador(put_, 'lina', { blink: blinkAt(t, 3), talk: hablaTP('lina', t), ...f }, x, y, z, { sy: o.sy, flip: o.flip, h: ALTO.lina ?? 56 }); return; }
  vecTP(put_, t, 'lina', f, x, z, { ...o, after: () => { if (z - CAM.z > 30 && typeof nocParaguasRR === 'function' && !o.sinParaguas) nocParaguasRR(x + (o.flip ? 10 : -10), y, z, !o.flip, o.flip ? .12 : -.12); if (o.after) o.after(); } }); }
/* Ramiro con gabardina y su placa */
function torRamiroMN(put_, t, f, x, z, o = {}) { const y = o.y ?? 0; vecTP(put_, t, 'ramiro', ramTP(t, f), x, z, { ...o, after: () => { if (z - CAM.z > 30) placaTP(x + (o.flip ? 4 : -4), y + 20, z - 1, 1); if (o.after) o.after(); } }); }
function sceneRelojMN(t) { T_TP = t; SOL.on = 0; const S = MNREL, Q = REL_MN, T = relTiemposMN(), K = T.K, R = T.R, L = Q.LINA, RJ = MNV.RELOJ;
  /* la cola: un paso por ¡CLAC!; callada mientras Lina habla; clavada con el reloj apagado */
  let avance = 0, clac = 0; for (const c of T.C) { if (c !== T.ULT) avance += sm(seg(t, c + .35, c + .7)); const u = (t - c + .16) / .42; if (u > 0 && u < 1) clac = u; } avance *= Q.PASO;
  const quietos = t >= K + .12 && t < T.C1 - .1, vuelta = S.nocircularE + .25, miran = t >= S.miran + .1 && t < vuelta,
    bote = Math.sin(seg(t, S.miran + .1, S.miran + .32) * PI) * 9 + Math.sin(seg(t, vuelta, vuelta + .2) * PI) * 4,
    enc = t < K ? 1 : t < K + .45 ? (Math.floor((t - K) * 26) % 2 ? .6 * (1 - (t - K) / .45) : 0) : t < R ? 0 : clamp(.3 + .7 * seg(t, R, R + .45) - (Math.floor((t - R) * 24) % 2 ? .3 * (1 - seg(t, R, R + .45)) : 0));
  /* los que ya han fichado se van al ascensor (que se abre cuando llegan) */
  const salen = []; let lift = 0; T.C.forEach((c, m) => { const s = (t - c - .7) * Q.VEL; if (c === T.ULT || s < 0 || s > 466) return; salen.push([c > T.ULT ? m - 1 : m, s]); lift = Math.max(lift, .38 * clamp(Math.min((s - 250) / 90, (480 - s) / 12))); });
  /* la megafonía */
  const mega = pulsoTP(t, S.incidencia - .05, S.incidenciaE - .3, .15, .3);
  /* Ramiro: en su caja (llega a tirones: el último, por detrás de los tres, cuando Lina se sube al banco), el salto, la patada, y de pie junto a la caja */
  const J0 = K - .72, CJ = rutaCB(t, [[S.vestibulo + .5, 690, 785], [S.vestibulo + 1.5, 560, 785], [S.sube + .85, 560, 785], [S.sube + 1.95, Q.CAJA[0], Q.CAJA[1]]]),
    PIE = [Q.ENCH[0] + 28, 24, Q.ENCH[2] - 14], tiembla = t > S.patada - .1 && t < J0 ? Math.sin(t * 70) * 2.2 * seg(t, S.patada - .1, J0) : win(t, S.cuac, S.cuacE) ? Math.sin(t * 50) * .8 : 0;
  /* Lina: delante del banco, encima (el golpe del banco suena en sube + 0,7), andando al enchufe (sale mientras la 48 dice «once días») y agachada para meter la clavija */
  const lS = seg(t, S.sube + .3, S.sube + .7), tB = S.onceE - 1.55, lB = seg(t, tB, tB + .3), LE = rutaCB(t, [[tB + .3, L[0] - 60, L[1] + 50], [R - 1.3, 300, 800], [R - .78, 70, 802], [R - .42, Q.LINAE[0], Q.LINAE[1]]]), enBanco = t < tB,
    lx = enBanco ? L[0] : t < tB + .3 ? lerp(L[0], L[0] - 60, lB) : LE.x, lz = enBanco ? lerp(Q.L0[1], L[1], lS) : t < tB + .3 ? lerp(L[1], L[1] + 50, lB) : LE.z,
    ly = enBanco ? Q.BY * lS + Math.sin(lS * PI) * 20 : t < tB + .3 ? Q.BY * (1 - lB) + Math.sin(lB * PI) * 12 : 0, agacha = Math.sin(seg(t, R - .34, R + .22) * PI);
  /* ----- las cámaras: el general desde arriba; los tres del banco; la fila de frente; y el rincón del reloj, en escorzo desde la derecha (Ramiro, el enchufe)
     o desde la izquierda (el primero de la fila y el reloj) ----- */
  const ZC = 420;
  const gen = cEncXCB(150, 500, 1.56, -150, -70, -190, -200, -270), tres = cuTP('lina', L[0], L[1], .78, { y: Q.BY, d: 330 }), linCU = cuTP('lina', L[0], L[1], 1.6, { y: Q.BY, d: 330 }),
    becM = cEnc(68, 400, 5.64, -30, 40, 70, -50), caras = cEnc(29, 400, 4.5, -36, 20, 20, -44), cajaC = cEncXCB(Q.CAJA[0], Q.CAJA[1], 6.2, -42, 150, 300, ZC, -56),
    patC = cEncXCB(5, 865, 3.0, -80, 60, 420, ZC, -160), enchC = cEncXCB(-28, 860, 3.5, -58, 50, 420, ZC, -155), dosC = cEncXCB(50, 850, 3.6, -45, 70, 420, ZC, -160), finC = cEncXCB(70, 850, 2.7, -40, 120, 420, ZC, -170),
    filaC = cEncXCB(-230, 860, 2.75, -70, 15, -240, ZC, -92), bocC = cEnc(MNV.BOCINA.x - 10, MNV.BOCINA.z, 6.4, -MNV.BOCINA.y + 6, 0, -150, -230),
    b48C = cuTP('b48', Q.B48[0], Q.B48[1], 1.6, { d: 300, dx: -30 }), tiemblaCam = win(t, S.nohay, S.nohayE - .5) ? Math.sin(t * 61) * 3 : 0;
  const cam = planoTP(t, [[S.A, torLentoMN(gen, S.A, S.sube, 1.06)], [S.sube, tres], [S.companeros, torLentoMN(tres, S.companeros, S.companerosE, 1.07)], [S.miran - .12, gen], [S.orden - .12, becM], [S.noticia - .15, tres], [S.circular - .15, becM],
    [S.firma - .15, linCU], [S.direccion - .12, becM], [S.nohay - .12, linCU], [S.nocircular - .15, torLentoMN(becM, S.nocircular, S.nocircularE, 1.08)], [S.siguen - .1, torLentoMN(gen, S.siguen, S.cuac, 1.04)], [S.cuac - .12, cajaC],
    [K - .52, patC], [S.incidencia - 1.62, t2 => torPushMN(gen, lerp(1.04, 1.07, seg(t2, K, S.incidencia)))], [S.incidencia - .08, bocC], [S.incidencia + 2.05, filaC], [S.quietos - .05, torLentoMN(caras, S.quietos, S.cuanto, 1.035)], [S.cuanto - .15, tres], [S.once - .15, b48C],
    [S.onceE + .15, enchC], [T.C1 - .14, filaC], [S.asino - .12, dosC], [S.cuac2 - .25, finC]]);
  camSet({ ...cam, tx: (cam.tx ?? 0) + tiemblaCam });
  fill('#000');
  vestibuloMN(t, { cola: 0, set: { lift, floor: '0' }, bocina: mega, reloj: { encendido: enc, clac: quietos ? 0 : clac, tarjeta: quietos ? .55 : 0, lleno: .82, hour: 7.967 + (t - S.A) / 3600, enchufe: false }, items: put_ => {
    put_(Q.ENCH[2] - 3, () => relEnchufeMN(t, K, R));
    if (typeof bocinaMN !== 'function') put_(MNV.BOCINA.z - 2, () => relBocinaMN(t, MNV.BOCINA.x, MNV.BOCINA.y, MNV.BOCINA.z, mega));
    relBancoMN(put_);
    /* la fila y los que se van */
    relFilaMN(put_, t, T, { avance, quietos, miran, bote, cara: miran ? { wide: true } : null, tarjeta: quietos ? 0 : clac > 0 && clac < .8 ? 40 + Math.sin(clac / .8 * PI) * 18 : 0 });
    for (const [m, s] of salen) { const [x, z] = torCaminoMN(Q.SALE, s), a = clamp((466 - s) / 40); vecTP(put_, t + m, relQuienMN(m, T), { talk: false, ...andarTP(t + m * .13, .2) }, x, z, { y: Math.abs(Math.sin(t * 9 + m)) * 1.5, flip: true, a, shadow: a > .6, noMark: true }); }
    /* Lina, la 48 y Fermín */
    { const grita = hablaTP('lina', t) && enBanco && win(t, S.companeros, S.companerosE), f = { happy: win(t, S.companeros - .3, S.miran + .6), wide: win(t, S.nohay - .1, S.nohayE + .2) || win(t, K - .1, K + 1.6), sad: win(t, S.nocircular + .6, S.cuac + .4) || win(t, S.asino - .4, S.END) },
        anda = !enBanco && t >= tB + .3 && t < R - .42, haciaR = t >= S.asino - .25;
      torLinaMN(put_, t, { ...f, ...(anda ? andarTP(t, .16) : {}) }, lx, lz, { y: ly + (grita ? Math.abs(Math.sin(t * 11)) * 3 : 0), flip: anda ? true : haciaR ? false : true, sy: agacha > .05 ? 1 - agacha * .2 : 0 }); }
    { const [x, z] = Q.B48; vecTP(put_, t, 'b48', { tarjeta: true, sad: win(t, S.nocircular, S.cuac) || win(t, S.once + 2.2, S.END), wide: win(t, K, K + 1.2) }, x, z, { flip: t > K - .3 }); }
    { const [x, z] = Q.FER, k = quietos ? 1 : win(t, S.miran, S.orden) ? .9 : .3; vecTP(put_, t, 'fermin', { worry: t > S.miran && t < R, wide: win(t, S.miran + .1, S.orden) || win(t, K, K + 1.4) || win(t, S.cuanto - .3, S.cuantoE + .3), sweat: quietos }, x + trem(t, k), z, { flip: true }); }
    /* Ramiro */
    if (t < J0) ramiroCaja(put_, t, CJ.x + tiembla, 0, CJ.z, { walk: CJ.mueve, quack: hablaTP('ramiro', t), flip: true, peek: t > S.cuac - .2 ? 1.5 : CJ.mueve ? .4 : win(t, S.companeros, S.siguen + .8) ? 0 : 1, shades: false });
    else { const [bx, bz] = Q.CAJA, [rx, rz] = Q.RAM, vuelca = sm(seg(t, J0, J0 + .3)), marca = (x, y, z) => () => posMark('ramiro', x, y, z, 46);
      /* la caja, vacía y volcada */
      actor(put_, 'becario', { blink: true }, bx + vuelca * 14, 0, bz, { rot: vuelca * 1.5, noMark: true });
      if (t < K) { const u = seg(t, J0, K), p = arcoCB([bx, 36, bz], PIE, u * u * (3 - 2 * u) * .25 + u * .75, 150);
        luchador(put_, 'ramiroKF', { p: u < .5 ? 'tuck' : 'kick', spy: true, angry: true }, p[0], p[1], p[2], { rot: u < .5 ? -u * 2 * TAU : -.2, flip: true, noMark: true, shadow: false, after: marca(...p) }); }
      else if (t < K + .4) { const u = seg(t, K, K + .4), p = arcoCB(PIE, [rx, 0, rz], u, 44); luchador(put_, 'ramiroKF', { p: u < .3 ? 'kick' : 'guard', spy: true, angry: true }, p[0], p[1], p[2], { rot: u < .3 ? -.2 : 0, flip: true, noMark: true, after: marca(...p) }); }
      else if (t < K + 1.5) luchador(put_, 'ramiroKF', { p: 'guard', spy: true, angry: true, blink: false }, rx, 0, rz, { flip: true, sy: 1 - Math.sin(seg(t, K + .4, K + .62) * PI) * .12, noMark: true, after: marca(rx, 0, rz) });
      else if (t > S.asinoE - .3) luchador(put_, 'ramiroKF', { p: 'stand', spy: true, nod: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1) }, rx, 0, rz, { flip: true, noMark: true, after: () => { posMark('ramiro', rx, 0, rz, 46); placaTP(rx + 4, 19, rz - 1, 1); } });
      else torRamiroMN(put_, t, { angry: t < S.incidencia + 2 }, rx, rz, { flip: true }); }
    /* los ¡CLAC! del reloj, pegados al armario */
    put_(RJ.z - 60, () => { for (const c of T.C) if (t >= c && t < c + .5) ono('¡CLAC!', t, c, RJ.x + 46, 150, RJ.z - 30, c === T.C1 ? '#ffffff' : '#dfe4ee', .5); });
  } });
  postFx(t, { tone: quietos ? [222, 228, 240] : [230, 234, 242], vig: quietos ? .5 : .4 });
  if (t >= K && t < K + .9) onomaGO(t, K, '¡PAF!', .5, .26, '255,236,150');
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END - .04)); }

/* =========================== QUIEN FIRMA, MANDA =========================== */
/* la planta 30: la 48 en su mesa (B), Fermín en la suya subido a la silla (F), el becario de la mesa de al lado (V), Lina delante (L0 → L1,
   junto a la mesa de Fermín), Ramiro a la derecha (R) y la 48 al final de pie al lado de Lina (B1). La silla de Dirección viene por el
   pasillo de delante (z SZ) desde SX0 y se para en SX1 */
const OFI_MN = { F: [8, 440], FY: 40, F0: [10, 318], B: [MNV.MESA48.x - 30, MNV.MESA48.z + 40], BY: 44, B1: [-225, 338], V: [MNV.VECINO.x - 26, MNV.VECINO.z + 40], L0: [-150, 330], L1: [-95, 338], R: [330, 285], SX0: 600, SX1: MNV.SILLA.x1, SZ: MNV.SILLA.z,
  HOJA: [-6, 392], BOLI: [-30, 384], SELLO: [46, 394], YS: 52 };
/* la sala: un becario en cada mesa (como oficinaMN, que aquí se llama con todas las mesas libres), pero sellando TODOS A LA VEZ en el pulso de la música
   (o.golpe: 0…1 mientras cae el sello, ≥ 1 si no) y, cuando se giran (o.alza 0…1), medio levantados de la silla, sin parpadear, con los ojos como platos
   y vueltos hacia o.mira (la x de Lina). El de la mesa de al lado es el que habla. o.fuera(x, z): las mesas que dibuja la escena */
function ofiSalaMN(put_, t, o) { let i = 0; for (const z of OF.ROWS) for (const x of OF.COLS) { i++; if (o.fuera(x, z)) continue; const esV = x === MNV.VECINO.x && z === MNV.VECINO.z, g = o.golpe < 1 ? o.golpe : -1, mira = o.alza > .5, bx = x - 26;
    actor(put_, 'becario', { blink: mira ? false : blinkAt(t, i), talk: esV ? hablaTP('becario', t) : false, ...(mira ? { wide: true } : {}) }, bx, 32 - (g >= 0 ? 3 : 0) + o.alza * (10 + hsh(i, 5) * 4), z + 40, { flip: mira ? o.mira < bx : false, noMark: !esV, h: ALTO.becario ?? 56 });
    put_(z - 36 - i * .01, () => { ssPapeles(x - 8, 59, z - 2, 4 + (i % 4)); ssSello(x + 16, OFI_MN.YS, z - 4, g >= 0 ? g : 1); }); } }
let OFI_T_MN = null;
function ofiTiemposMN() { if (OFI_T_MN) return OFI_T_MN; const S = MNOFI, Z = typeof SON_MN !== 'undefined' ? SON_MN : null, paso = Z ? Z.paso : .625, G0 = Z ? Z.sellosG0 : S.oficina, kp = Math.ceil((S.sella + .5 - G0) / paso);
  return OFI_T_MN = { paso, G0, fuup1: Z ? Z.fuup1 : S.tubo + .4, flop1: Z ? Z.flop1 : S.tubo + 1.9, pam: Z ? Z.pam : [0, 1, 2].map(k => G0 + (kp + k) * paso), fuup2: Z ? Z.fuup2 : S.vuelve + .3, flop2: Z ? Z.flop2 : S.vuelve + 1.9,
    paran: Z ? Z.paran : S.giran, ruedas: Z ? Z.ruedas : [S.silla + .3, S.silla + 2.6], boli: Z ? Z.boli : S.deja + 1.2, vuelven: Z ? Z.vuelven : S.no + .55 }; }
/* un bolígrafo de la empresa (13 cm): en el mundo */
function ofiBoliMN(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 16) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(28,30,40)'; ctx.fillRect(-7.2 * s, -1.3 * s, 14.4 * s, 2.6 * s); ctx.fillStyle = 'rgb(52,70,150)'; ctx.fillRect(-6.5 * s, -.9 * s, 10 * s, 1.8 * s);
  ctx.fillStyle = 'rgb(206,210,220)'; ctx.fillRect(3.5 * s, -.9 * s, 2.4 * s, 1.8 * s); ctx.fillRect(-6.5 * s, -1.6 * s, 4 * s, .7 * s); ctx.fillStyle = 'rgb(28,30,40)'; ctx.beginPath(); ctx.moveTo(5.9 * s, -.9 * s); ctx.lineTo(8.4 * s, 0); ctx.lineTo(5.9 * s, .9 * s); ctx.fill(); ctx.restore(); }
/* la cápsula del tubo neumático en el mundo (de la mesa a la boca del tubo y vuelta) */
function ofiCapsulaMN(x, y, z, rot = 0) { if (z - CAM.z < 16) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgba(236,240,246,.92)'; ctx.fillRect(-7 * s, -3 * s, 14 * s, 6 * s); ctx.fillStyle = 'rgb(246,244,236)'; ctx.fillRect(-5 * s, -2 * s, 10 * s, 4 * s);
  ctx.fillStyle = 'rgb(176,140,70)'; ctx.fillRect(-9 * s, -3.4 * s, 2.6 * s, 6.8 * s); ctx.fillRect(6.4 * s, -3.4 * s, 2.6 * s, 6.8 * s); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-6 * s, -2.6 * s, 12 * s, .8 * s); ctx.restore(); }
/* el tubo, mientras no llegue el bueno: una columna de cristal con sus juntas, la boca a 60 cm y la cápsula */
function ofiTuboMN(t, x, z, o = {}) { if (z - CAM.z < 30) return; const top = OF.CEIL, s = PS(z), a = PJ(x - 9, top, z), b = PJ(x + 9, 0, z); ctx.fillStyle = 'rgba(206,224,236,.38)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(a[0] + 2 * s, a[1], 2.4 * s, b[1] - a[1]);
  ctx.fillStyle = 'rgb(176,140,70)'; for (const y of [0, -56, -68, -140, -210, top + 4]) { const q = PJ(x, y, z); ctx.fillRect(q[0] - 11 * s, q[1] - 4 * s, 22 * s, 4 * s); } const m = PJ(x, -62, z); ctx.fillStyle = 'rgb(40,42,50)'; ctx.fillRect(m[0] - 7 * s, m[1] - 5 * s, 14 * s, 10 * s);
  const su = clamp(o.sube ?? 0), ba = clamp(o.baja ?? 0), yc = su > 0 && su < 1 ? lerp(62, -top + 20, su * su) : ba > 0 && ba < 1 ? lerp(-top + 20, 62, ba * ba) : null; if (yc !== null) ofiCapsulaMN(x, yc, z - 1, PI / 2); }
/* la silla de Dirección, mientras no llegue la buena: un sillón negro de respaldo alto sobre su estrella de ruedas */
function ofiSillaMN(t, x, z, o = {}) { if (z - 40 - CAM.z < 20) return; const N = [26, 26, 32], n = [16, 16, 20]; sombraContacto(x - 34, x + 34, z - 30, z + 30, { r: 14, a: .5, round: true });
  for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + (o.giro ?? 0), q = PJ(x + Math.cos(an) * 30, -3, z + Math.sin(an) * 22), s = PS(z); ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.arc(q[0], q[1], 3.4 * s, 0, TAU); ctx.fill(); const c = PJ(x, -8, z); ctx.strokeStyle = 'rgb(36,36,42)'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(q[0], q[1] - 2 * s); ctx.stroke(); }
  box3({ x0: x - 4, x1: x + 4, y0: -42, y1: -8, z0: z - 4, z1: z + 4 }, { front: [60, 60, 68], left: [50, 50, 56], right: [50, 50, 56] });
  box3({ x0: x - 30, x1: x + 30, y0: -120, y1: -46, z0: z + 18, z1: z + 28 }, { front: N, top: [44, 44, 52], left: n, right: n });
  box3({ x0: x - 30, x1: x + 30, y0: -52, y1: -42, z0: z - 26, z1: z + 28 }, { front: n, top: [40, 40, 48], left: n, right: n });
  for (const dx of [-34, 28]) box3({ x0: x + dx, x1: x + dx + 6, y0: -70, y1: -64, z0: z - 20, z1: z + 20 }, { front: n, top: [44, 44, 52], left: n, right: n }); }
/* el inserto del formulario (el de 20_cosas.js si está; si no, una hoja con su línea de firma y su tampón) */
function ofiHojaPantMN(t, o = {}) { if ((o.a ?? 1) <= .01) return; if (typeof formularioPantMN === 'function') { formularioPantMN(t, o); return; }
  const k = insK(), w = (o.w ?? 470) * k, h = w * 1.415, a = o.a ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H); ctx.rotate(o.rot ?? -.035); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(58,60,72)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w * .045}px "Space Mono", monospace`; ctx.fillText('FORMULARIO 7-B · CESE DE ACTIVIDAD', -w * .43, -h * .36); ctx.fillText('Dirección:', -w * .43, h * .4); ctx.fillRect(-w * .19, h * .41, w * .62, w * .005);
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgb(120,122,134)'; ctx.lineWidth = w * .004; ctx.strokeRect(-w * .4 + i * w * .28, h * .12, w * .23, w * .23); if (i < Math.floor((o.sellos ?? 0) + .5)) { ctx.fillStyle = 'rgba(112,58,168,.8)'; ctx.beginPath(); ctx.arc(-w * .285 + i * w * .28, h * .12 + w * .115, w * .09, 0, TAU); ctx.fill(); } }
  const tp = Math.max(o.falta ?? 0, o.pendiente ?? 0); if (tp > 0) { ctx.rotate(-.13); ctx.fillStyle = 'rgba(196,44,50,.9)'; ctx.font = `${w * .13}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText((o.falta ?? 0) > 0 ? 'FALTA FIRMA' : 'PENDIENTE DE FIRMA', w * .08, h * .34); } ctx.restore(); T0(); }
/* EL PRIMER PLANO DEL BOLÍGRAFO (pantalla): el pie del 7-B muy de cerca (las tres casillas selladas arriba, «Dirección:» y su línea vacía, el tampón de
   FALTA FIRMA encima) y la mano de cartón de Lina con el bolígrafo, que baja hacia la línea temblando. baja 0…1 (cuánto se acerca), punta 0…1 (el clic) */
function ofiFirmaPantMN(t, a, baja, punta) { if (a <= .01) return; const k = insK(), u = lerp(3.05, 3.3, baja) * k, rot = -.03, FX = 286, FY = 764;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g0 = ctx.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, 'rgb(150,152,160)'); g0.addColorStop(1, 'rgb(176,178,184)'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
  ctx.translate(W * .47, H * .6); ctx.rotate(rot); ctx.scale(u, u); ctx.translate(-FX, -FY);
  /* la hoja */
  ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(7, 9, 600, 849); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(0, 0, 600, 849);
  const tin = 'rgb(58,60,72)', gris = 'rgb(120,122,134)';
  for (let i = 0; i < 3; i++) { const x = 62 + i * 168, y = 530; ctx.strokeStyle = gris; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.strokeRect(x, y, 140, 140); ctx.setLineDash([]); ctx.fillStyle = gris; ctx.font = '700 12px "Space Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(['1 · REGISTRO', '2 · CONFORME', '3 · SALIDA'][i], x + 70, y + 160);
    ctx.save(); ctx.translate(x + 70, y + 70); ctx.rotate([-.12, .07, -.05][i]); if (typeof selloTintaMN === 'function' && typeof TINTA_MN !== 'undefined') ctx.drawImage(selloTintaMN(['REGISTRADO', 'CONFORME', 'TRAMITADO'][i], i === 1 ? TINTA_MN.azul : TINTA_MN.morada), -68, -68, 136, 136); else { ctx.strokeStyle = i === 1 ? 'rgba(52,70,150,.85)' : 'rgba(112,58,168,.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.stroke(); } ctx.restore(); }
  ctx.textAlign = 'left'; ctx.fillStyle = tin; ctx.font = '700 20px "Space Mono", monospace'; ctx.fillText('Dirección:', 44, 762); ctx.fillRect(186, 764, 370, 2.5); ctx.font = '11px "Space Mono", monospace'; ctx.fillStyle = gris; ctx.fillText('(firma y sello de quien manda)', 300, 782); ctx.fillText('Mod. 7-B · Ejemplar para Dirección · NO DOBLAR', 44, 818);
  /* el tampón, arriba a la derecha de la línea (que la línea se vea vacía) */
  ctx.save(); ctx.translate(296, 704); ctx.rotate(-.13); if (typeof OFIX_MN !== 'undefined' && OFIX_MN.falta) ctx.drawImage(OFIX_MN.falta, -150, -45, 300, 90); else { ctx.strokeStyle = 'rgba(196,44,50,.9)'; ctx.lineWidth = 5; ctx.strokeRect(-150, -42, 300, 84); ctx.fillStyle = 'rgba(196,44,50,.92)'; ctx.font = '62px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FALTA FIRMA', 0, 4); } ctx.restore();
  /* el bolígrafo y la mano: la punta a `alto` de la línea; la sombra se junta con la punta al bajar */
  const tr = (Math.sin(t * 23) * .9 + Math.sin(t * 37.7) * .6) * (.5 + baja * .9), alto = lerp(46, 5, baja), px = FX + 78 + tr * .8, py = FY - alto + tr * .5, ang = -.92, L = 400;
  const boli = (ox, oy, sombra) => { ctx.save(); ctx.translate(px + ox, py + oy); ctx.rotate(ang); if (sombra) { ctx.fillStyle = 'rgba(30,28,50,.2)'; ctx.fillRect(8, -12, L, 24); ctx.beginPath(); ctx.roundRect(96, -62, 250, 150, 30); ctx.fill(); ctx.restore(); return; }
    /* la punta (sale con el clic), el cono, el cuerpo azul, la contera y el clip */
    if (punta > 0) { ctx.fillStyle = 'rgb(190,170,110)'; ctx.fillRect(0, -1.6, 9 * punta + 1, 3.2); ctx.fillStyle = 'rgb(30,36,90)'; ctx.fillRect(0, -1.1, 3 * punta, 2.2); }
    ctx.fillStyle = 'rgb(200,204,214)'; ctx.beginPath(); ctx.moveTo(8, -3); ctx.lineTo(40, -11); ctx.lineTo(40, 11); ctx.lineTo(8, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(10, -3); ctx.lineTo(40, -10); ctx.lineTo(40, -6); ctx.fill();
    ctx.fillStyle = 'rgb(44,62,146)'; ctx.fillRect(40, -11, L - 80, 22); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(40, -9, L - 80, 4); ctx.fillStyle = 'rgba(10,14,50,.35)'; ctx.fillRect(40, 6, L - 80, 5);
    ctx.fillStyle = 'rgb(236,238,244)'; ctx.font = '700 9px "Space Mono", monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A. · SIN SORPRESAS', 200, 0);
    ctx.fillStyle = 'rgb(200,204,214)'; ctx.fillRect(L - 40, -11, 34, 22); ctx.fillRect(L - 110, -17, 76, 5); ctx.fillStyle = 'rgb(160,164,176)'; ctx.fillRect(L - 6, -6, 12 - punta * 7, 12);
    /* la mano de cartón: cuatro dedos por delante y el pulgar por detrás */
    const C = 'rgb(218,178,124)', c = 'rgb(184,140,90)', K_ = 'rgb(46,34,40)'; ctx.lineWidth = 3.2; ctx.strokeStyle = K_;
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(90, -40, 70, 34, 13); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C; ctx.beginPath(); ctx.roundRect(150, -30, 380, 190, 34); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.fillStyle = C; ctx.beginPath(); ctx.roundRect(84 + i * 44, 2 - (i === 0 ? 4 : 0), 40, 74 - i * 5, 15); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(150,108,66,.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(290 + i * 36, -22); ctx.lineTo(290 + i * 36, 150); ctx.stroke(); }
    ctx.restore(); };
  boli(alto * .9 + 8, alto * 1.1 + 8, true); boli(0, 0, false);
  ctx.restore(); T0(); }
const OFIX_MN = {};
LOAD_MO.push(['Mojando el tampón de FALTA FIRMA…', () => { if (typeof tamponMN === 'function' && typeof TINTA_MN !== 'undefined') { const c = tamponMN('FALTA FIRMA', TINTA_MN.roja, 900, { alto: .3001 }); OFIX_MN.falta = c; } }]);
function sceneOficinaMN(t) { T_TP = t; SOL.on = 0; const S = MNOFI, O = OFI_MN, T = ofiTiemposMN(), paso = T.paso, TB = MNV.TUBO;
  /* el primer plano del bolígrafo, a pantalla completa: no hace falta dibujar la oficina debajo */
  const aBoli = pulsoTP(t, S.boli + .06, S.porti - .1, .1, .1), boliPant = () => ofiFirmaPantMN(t, aBoli, sm(seg(t, S.boli + .3, S.porti - .5)), clamp((t - S.boli - 1.3) / .05));
  if (aBoli >= 1) { fill('#000'); boliPant(); return; }
  /* el compás de la sala: fase desde el último golpe, y el golpe de un sello que cae justo en el pulso */
  const pulso = (((t - T.G0) / paso) % 1 + 1) % 1, selloEn = t0 => clamp((t - t0 + .08) / .16), sellan = t < T.paran || t >= T.vuelven, giran = t >= T.paran + .12 && t < T.vuelven - .1, alza = sm(seg(t, T.paran + .12, T.paran + .3)) - sm(seg(t, T.vuelven - .14, T.vuelven + .04)),
    golpeSala = sellan ? (((t - T.G0 + .08) / paso) % 1 + 1) % 1 * paso / .16 : 9;
  /* ----- quién está dónde ----- */
  const A = S.A, anda = P => P.mueve ? andarTP(t, .18) : {},
    LI = rutaCB(t, [[A, -560, 335], [A + 2.4, ...O.L0], [S.faltaE - .25, ...O.L0], [S.firmoyo + .2, ...O.L1]]),
    FE = rutaCB(t, [[A, -440, 318], [A + 2.8, ...O.F0], [S.mesa + .05, ...O.F0], [S.mesa + .32, 112, 334], [S.mesa + .58, 112, 452], [S.mesa + .8, O.F[0], O.F[1]]]), fSube = seg(t, S.mesa + .8, S.mesa + 1.05), fy = O.FY * fSube + Math.sin(fSube * PI) * 14,
    RA = rutaCB(t, [[A, -300, 290], [A + 3.6, ...O.R]]),
    BA = rutaCB(t, [[A, -640, 330], [A + 1.0, -450, 330], [A + 1.7, -450, 446], [A + 2.5, O.B[0], O.B[1]], [S.manda - .1, O.B[0], O.B[1]], [S.manda + .6, -200, 446], [S.manda + 1.5, ...O.B1]]), bSienta = seg(t, A + 2.5, A + 2.8) - seg(t, S.manda - .35, S.manda - .1), by = O.BY * bSienta, enMesa48 = t >= A + 2.8 && t < S.manda - .35;
  /* la silla de Dirección: quieta al fondo del pasillo, rueda (lo que dura el ruido) y aún se arrima un poco, girándose hacia Lina */
  const [r0, r1] = T.ruedas, uR = seg(t, r0, r1), sillaX = t < r1 ? lerp(O.SX0, O.SX1 + 44, 1 - Math.pow(1 - uR, 2.1)) : lerp(O.SX1 + 44, O.SX1, sm(seg(t, r1 + .3, S.suSilla + 1.7))), sillaGiro = -.3 * sm(seg(t, r0, r0 + .8)) - .78 * sm(seg(t, S.suSilla + 1.1, S.suSilla + 3.1)), haySilla = t >= S.silla - .05,
    sillaVa = sm(seg(t, T.vuelven + .2, S.END));
  /* el tubo: la primera vez un formulario cualquiera (el de la mesa de la derecha), la segunda el 7-B de Fermín */
  const viaje = (f, b) => ({ va: seg(t, f - .42, f - .1), sube: seg(t, f - .12, f + .5), baja: seg(t, b - .5, b + .12), vuelve: seg(t, b + .05, b + .4), dentro: t >= f - .12 && t < b + .12 }), V1 = viaje(T.fuup1, T.flop1), V2 = viaje(T.fuup2, T.flop2), VT = t < T.fuup2 - 1 ? V1 : V2, boca = [TB.x, 66, TB.z - 10];
  /* el 7-B: sale del montón, tres sellos, al tubo y de vuelta con su tampón; el bolígrafo: de la mesa a la mano de Lina y otra vez a la mesa */
  const nSellos = T.pam.filter(p => t >= p).length, hayHoja = t >= S.sietebe + .5, hojaFuera = t >= T.fuup2 - .1 && t < T.flop2 + .05, falta = t >= T.flop2,
    coge = seg(t, S.firmoyo + .15, S.firmoyo + .5), deja = seg(t, T.boli - .38, T.boli), enMano = coge > 0 && deja < 1, lx = LI.x, lz = LI.z, mano = [lx + 19, 27, lz - 3], mesaB = [O.BOLI[0], 58.5, O.BOLI[1]],
    boliP = coge <= 0 || deja >= 1 ? mesaB : deja > 0 ? arcoCB(mano, mesaB, sm(deja), 9) : coge < 1 ? arcoCB(mesaB, mano, sm(coge), 12) : mano;
  /* Fermín tiembla al ritmo: un respingo en cada golpe de la sala */
  const fk = t < S.mesa ? .45 : win(t, S.sella - .2, T.pam[2] + .3) ? 1.5 : giran ? 1.3 : .35, ftr = trem(t, fk * (sellan ? .45 + .9 * Math.exp(-pulso * paso * 9) : 1)), selloF = T.pam.map(selloEn).find(v => v > 0 && v < 1);
  /* ----- las cámaras ----- */
  const ofiW = cEnc(-10, 520, 1.45, -75, 60, -120, -112), ofiG = cEnc(O.L1[0], 520, 1.8, -78, 105, -40, -115), tubC = cEnc(165, 430, 4.2, -125, 0, 180, -115),
    linM = cuTP('lina', ...O.L0, .8, { d: 300, dx: -60 }), linCU = cuTP('lina', ...O.L0, 1.5, { d: 300, dx: 25 }), b48M = cEnc(O.B[0] + 5, O.B[1], 4.8, -80, 70, 130, -120),
    mesaC = cEnc(100, 400, 3.3, -70, 40, 110, -85), ferM = cEnc(O.F[0], O.F[1], 4.6, -75, 30, 150, -88), ferCU = cuTP('fermin', ...O.F, 1.25, { y: O.FY, d: 300 }),
    linM1 = cuTP('lina', ...O.L1, .8, { d: 300, dx: -30 }), vecC = cuTP('becario', ...O.V, .85, { y: 32, d: 330 }), sillaW = cEnc(200, 360, 2.1, -75, 110, -80, -100), sillaM = cEnc(20, 345, 2.9, -62, 40, 20, -92),
    dos48 = cuTP('b48', (O.B1[0] + O.L1[0]) / 2, 338, .8, { d: 300 }), dejaC = cEnc(-20, 380, 3.2, -55, 30, 80, -88), linNo = cuTP('lina', ...O.L1, 1.15, { d: 300, dx: 30, sy: -20 });
  camSet(planoTP(t, [[A, torLentoMN(ofiW, A, S.tubo, 1.08)], [S.tubo, tubC], [S.mismo - .1, linM], [S.diados - .15, torLentoMN(b48M, S.diados, S.bajanE, 1.08)], [S.volveis - .15, linCU], [S.pone - .15, torPushMN(b48M, 1.08)],
    [S.mesa, mesaC], [S.mimesa - .1, ferM], [S.sella + .55, torLentoMN(ferM, S.sella, S.perfectos, 1.06)], [S.perfectos - .15, linM], [S.ritmo - .15, ferCU], [S.vuelve, tubC], [S.falta - .12, ferCU], [S.firmoyo - .15, linM1],
    [T.paran - .02, torLentoMN(ofiG, T.paran, S.manda, 1.1)], [S.manda - .15, vecC], [S.silla - .05, sillaW], [T.ruedas[1] + .1, sillaM], [S.porti - .1, dos48], [S.deja - .1, dejaC], [S.no - .15, linNo], [T.vuelven - .04, torLentoMN(torPushMN(ofiG, .94), T.vuelven, S.END, 1.05)]]));
  fill('#000');
  oficinaMN(t, { hour: 9.5 + (t - A) / 3600, libres: OF.ROWS.flatMap(z => OF.COLS.map(x => [x, z])), sellan: 0,
    tubo: { sube: VT.sube, baja: VT.baja }, items: put_ => {
    if (typeof tuboMN !== 'function') put_(TB.z, () => ofiTuboMN(t, TB.x, TB.z, { sube: VT.sube, baja: VT.baja }));
    /* el 7-B por el aire: de la mesa de Fermín a la bandeja del tubo, y de vuelta con su tampón */
    { const u = V2.va > 0 && V2.va < 1 ? V2.va : V2.vuelve > 0 && V2.vuelve < 1 ? 1 - V2.vuelve : -1; if (u >= 0) { const p = arcoCB([O.HOJA[0], 60, O.HOJA[1]], boca, sm(u), 22); put_(362, () => { if (typeof formularioMN === 'function') formularioMN(p[0], p[1], p[2], 1.25 * (1 - u * .45), { sellos: 3, falta: V2.vuelve > 0, rot: .06 + u * 2.4 }); else ofiCapsulaMN(p[0], p[1], p[2], u * 5); }); } }
    ofiSalaMN(put_, t, { golpe: golpeSala, alza, mira: lx, fuera: (x, z) => z === MNV.FERMIN.z && (x === MNV.FERMIN.x || x === MNV.MESA48.x) });
    /* la mesa de la 48: su montón y su sello, a compás mientras está sentada */
    { const [x, z] = O.B; put_(364.5, () => { ssPapeles(x - 6, 59, z - 42, 7); ssPapeles(x + 24, 59, z - 46, 3, { mark: true }); ssSello(x + 48, O.YS, z - 46, enMesa48 && golpeSala < 1 ? golpeSala : enMesa48 ? 1 : .5); });
      vecTP(put_, t, 'b48', { sad: t > S.porti - .4 || win(t, T.paran + .1, S.manda), wide: win(t, T.paran, T.paran + .9), ...anda(BA) }, BA.x, BA.z, { y: by, flip: BA.mueve ? BA.dir < 0 : t > S.manda + 1.4 ? false : t > T.paran }); }
    /* la mesa de Fermín: el montón viejo, su sello, el 7-B y el bolígrafo */
    put_(364.6, () => { const [hx, hz] = O.HOJA, [sx, sz] = O.SELLO; ssPapeles(-58, 59, 404, 9);
      if (hayHoja && !hojaFuera) { const sale = sm(seg(t, S.sietebe + .5, S.sietebe + .95)); if (typeof formularioMN === 'function') formularioMN(lerp(-58, hx, sale), 59.3 + Math.sin(sale * PI) * 7, lerp(404, hz, sale), 1.25, { sellos: nSellos, falta, rot: .06 }); else { const p = PJ(hx, -59.3, hz), s = PS(hz); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(p[0] - 13 * s, p[1] - 5 * s, 26 * s, 6 * s); } }
      /* el sello de Fermín: dormido en la mesa, en su mano desde «mi sello», y tres golpes */
      { const cog = sm(seg(t, S.mimesa + 1.5, S.mimesa + 1.9)), k = selloF !== undefined ? T.pam.findIndex(p => selloEn(p) > 0 && selloEn(p) < 1) : -1, enObra = sm(seg(t, S.sella - .3, S.sella + .3)) - sm(seg(t, T.pam[2] + .3, T.pam[2] + .8)), suelta = sm(seg(t, T.pam[2] + .8, T.pam[2] + 1.2)), bx = k >= 0 ? hx - 7.5 + k * 7.35 : lerp(sx, hx + 20, enObra);
        ssSello(bx + (cog > 0 && !suelta ? ftr * .6 : 0), O.YS + (cog - suelta) * 2, sz, selloF !== undefined ? selloF : cog - suelta > .5 ? 1 : .5); }
      ofiBoliMN(boliP[0], boliP[1], boliP[2], enMano ? -.9 : .25, 1.15); });
    { const x = FE.x + (FE.mueve ? 0 : ftr), agacha = pulsoTP(t, S.suSilla - .6, S.porti, .3, .4) * 7; vecTP(put_, t, 'fermin', { ...anda(FE), worry: t < S.mesa || win(t, S.sella - .3, T.pam[0]) || win(t, S.vuelve, S.falta) || giran, happy: win(t, S.tressellos - .2, S.sella - .3) || win(t, T.pam[2] + .4, S.vuelve), wide: win(t, S.mesa + 1.2, S.mimesaE) || win(t, T.pam[2] + .1, S.perfectos) || win(t, T.paran, S.manda) || win(t, S.silla, S.suSilla), sad: win(t, S.falta - .5, S.firmoyo + .3), sweat: win(t, S.sella - .2, T.pam[2]) || win(t, S.silla + .5, S.porti), blush: win(t, S.ritmo - .2, S.ritmoE + .4) }, x, FE.z, { y: fy - agacha, flip: FE.mueve ? FE.dir < 0 : t > S.mesa + 1.05 && t < S.perfectos - .3 ? false : true }); }
    /* Lina (con el bolígrafo desde «¿Y si lo firmo yo?») y Ramiro, que no puede hacer nada y se aparta de la silla */
    torLinaMN(put_, t, { ...anda(LI), wide: win(t, S.mismo - .2, S.mismoE + .2) || win(t, S.volveis - .2, S.volveisE) || win(t, T.paran + .15, S.manda) || win(t, S.silla + .4, S.suSilla + 1), happy: win(t, S.perfectos - .2, S.ritmoE), sad: win(t, S.suSilla + 1, S.no) }, lx, lz, { flip: LI.mueve ? false : win(t, S.mesa, S.vuelve) || t > S.falta - .5 ? false : true, sinParaguas: false });
    { const cerca = haySilla ? clamp(1 - Math.abs(sillaX - O.R[0]) / 150) : 0, x = RA.x, z = RA.z - cerca * 34; torRamiroMN(put_, t, { ...(RA.mueve ? waddle(t) : {}), angry: haySilla && t < T.vuelven }, x, z, { y: Math.sin(cerca * PI) * 6, flip: RA.mueve ? false : haySilla ? sillaX < x : true }); }
    /* la silla de Dirección */
    if (haySilla) { const sx = sillaX, o = { rueda: (O.SX0 - sillaX) / 16, giro: sillaGiro + sillaVa * 1.9, dir: -1 }; put_(O.SZ + 4, () => { if (typeof sillaDireccionMN === 'function') sillaDireccionMN(t, sx, O.SZ, o); else ofiSillaMN(t, sx, O.SZ, o); }); }
    /* las onomatopeyas del tubo y de los sellos de Fermín, pegadas a su sitio */
    put_(300, () => { for (const [f, b] of [[T.fuup1, T.flop1], [T.fuup2, T.flop2]]) { ono('¡FUUUP!', t, f, TB.x + 40, 150, TB.z, '#e6f0ff', .7); ono('¡FLOP!', t, b, TB.x + 36, 84, TB.z, '#ffffff', .6); } });
  } });
  postFx(t, { tone: giran ? [226, 232, 246] : [236, 240, 250], vig: giran ? .52 : .4 });
  /* ----- los insertos ----- */
  { const a1 = pulsoTP(t, T.flop1 + .12, S.mismo - .1, .14, .14); if (a1 > 0) { torVeloMN(a1 * .55); ofiHojaPantMN(t, { a: a1, w: 560, sellos: 3, pendiente: seg(t, T.flop1 + .32, T.flop1 + .46) }); }
    const a2 = pulsoTP(t, T.pam[0] - .42, T.pam[2] + .62, .14, .14); if (a2 > 0) { torVeloMN(a2 * .55); ofiHojaPantMN(t, { a: a2, w: 560, y: .5 + (selloF !== undefined ? Math.sin(selloF * PI) * .004 : 0), sellos: T.pam.reduce((n, p) => n + clamp((t - p + .09) / .1), 0) }); T.pam.forEach((p, i) => { if (t >= p) onomaGO(t, p, '¡PAM!', i === 1 ? .8 : .2, [.3, .42, .62][i], '236,226,255'); }); }
    const a3 = pulsoTP(t, T.flop2 + .12, S.falta - .12, .14, .14); if (a3 > 0) { torVeloMN(a3 * .55); ofiHojaPantMN(t, { a: a3, w: 560, sellos: 3, falta: seg(t, T.flop2 + .32, T.flop2 + .46) }); }
    if (aBoli > 0) boliPant(); }
  if (t >= T.paran && t < T.paran + .9) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${.1 * (1 - (t - T.paran) / .12)})`; if (t < T.paran + .12) ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .45) fadeTo('#000', seg(t, S.END - .45, S.END - .04)); }
