/* =====================================================================
   ROSCÓN ROYALE · EL PRÓLOGO, LOS TÍTULOS Y EL ACTO I HASTA EL BANDO (agente D)
   sceneCajonRR   (RRCAJ) el Club de la planta 100: el becario, la cuarta silla, el cajoncito que se abre solo y la sombra con corona
   sceneTitulosRR (RRTTL) el título: el azúcar de un roscón visto desde arriba, la corona de papel y las letras doradas de casino
   sceneVisperaRR (RRVIS) la cocina de Brasa y Bruma: tres metros de masa, las dos reglas, el reparto de fruta y el horno
   sceneBandoRR   (RRBAN) la Gala del Roscón: el juego de las sillas, el bando de 1887, la corona de Severino y Ramiro de gala
   Lo que escriben otros módulos (sillaRR, cojinesRR, rosconRR, cajaFrutaRR, habaRR, coronaPapelRR, insertoCoronaRR, el sprite rey) se
   llama siempre con guarda y tiene aquí un sustituto sencillo. Todo lo de este archivo lleva un prefijo de escena (caj, ttl, vis, ban, ini).
   ===================================================================== */
LOAD_MO.push(['Amasando tres metros de roscón…', () => { if (typeof KIX !== 'undefined' && !KIX.floor) cocinaPaint(); ttlPaintRR(); }]);
const INI_RR = {};
/* en el prólogo al Rey no se le ve: tampoco en el retrato de la caja de diálogo (solo en esas líneas; el guion hablado no se toca) */
for (const d of DLG) if (d.who === 'rey' && d.t >= RRCAJ.A && d.t < RRCAJ.END) d.face = false;
const iniFadesRR = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* una cámara que no está delante del sujeto: la cámara en (cx, cy, cz) y el sujeto (xs, yc, z) en la pantalla en (sx, sy) */
const iniCamRR = (xs, z, ps, yc, sy, cx, cz, cy, sx = 0) => ({ x: cx, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps, tx: sx - (xs - cx) * ps });
/* como camKeys, pero interpola también tx (camKeys la pierde y una cámara descentrada se iría de lado) */
function iniKeysRR(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
const iniPushRR = (c, k) => ({ ...c, zoom: c.zoom * k, ty: c.ty * k, tx: (c.tx ?? 0) * k });
/* un salto en arco de A a B (u 0…1), con alturas hacia arriba: [x, altura, z] */
const iniArcoRR = (A, B, u, h) => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(clamp(u) * PI) * h, lerp(A[2], B[2], u)];
/* un cojín suelto o una pila (si el de utilería no existe todavía, tres cajitas rojas con su ribete dorado); y = altura de la base */
function iniCojinesRR(x, y, z, n = 3, k = 1) { if (n <= 0 || z - CAM.z < 15) return 0; if (typeof cojinesRR === 'function') return cojinesRR(x, y, z, n, k);
  for (let i = 0; i < n; i++) { const y0 = -(y + (i + 1) * 8 * k), y1 = -(y + i * 8 * k) - .6 * k, w = (11 - (i % 2)) * k; box3({ x0: x - w, x1: x + w, y0, y1, z0: z - 10 * k, z1: z + 10 * k }, { front: [150, 28, 36], top: [176, 40, 46], left: [116, 20, 28], right: [116, 20, 28] });
    const a = PJ(x - w, y1, z - 10 * k), b = PJ(x + w, y1, z - 10 * k); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(a[0], a[1] - .5, b[0] - a[0], Math.max(.8, .8 * PS(z))); } return 8 * n * k; }

/* =====================================================================
   EL CAJÓN · sábado 2 de enero, 23:00, el Club de la planta 100
   Al Rey no se le ve: una silueta casi negra de quince centímetros, dos brillos y el filo dorado de una corona.
   ===================================================================== */
const CAJ_RR = { BEC0: [600, 655], BEC: [668, 668], PILA: [240, 600], COGE: [306, 566], C1: [448, 590], SILLA: [520, 640] };
/* la silueta (se pinta en la lista, antes del velo azul del Club): peana, capa, cabeza y corona de cuatro puntas; (x, y altura, z) = los pies */
function cajSombraRR(x, y, z, o = {}) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(o.sx ?? 1, o.sy ?? 1); ctx.globalAlpha = o.a ?? 1; ctx.fillStyle = o.col ?? 'rgb(7,5,11)';
  ctx.beginPath(); ctx.ellipse(0, -.9 * s, 3.7 * s, 1.1 * s, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-3.3 * s, -1 * s); ctx.quadraticCurveTo(-3.5 * s, -7 * s, -1.7 * s, -9.4 * s); ctx.lineTo(1.7 * s, -9.4 * s); ctx.quadraticCurveTo(3.5 * s, -7 * s, 3.3 * s, -1 * s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -10.4 * s, 2.35 * s, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-2.1 * s, -12 * s); ctx.lineTo(-2.4 * s, -14.3 * s); ctx.lineTo(-1.25 * s, -13.2 * s); ctx.lineTo(-.65 * s, -15 * s); ctx.lineTo(0, -13.3 * s); ctx.lineTo(.65 * s, -15 * s); ctx.lineTo(1.25 * s, -13.2 * s); ctx.lineTo(2.4 * s, -14.3 * s); ctx.lineTo(2.1 * s, -12 * s); ctx.closePath(); ctx.fill();
  /* el cetro, como un palillo */ ctx.strokeStyle = o.col ?? 'rgb(7,5,11)'; ctx.lineWidth = Math.max(.6, .45 * s); ctx.beginPath(); ctx.moveTo(3.6 * s, -3 * s); ctx.lineTo(4.4 * s, -11.6 * s); ctx.stroke(); ctx.beginPath(); ctx.arc(4.45 * s, -12.1 * s, .7 * s, 0, TAU); ctx.fill();
  ctx.restore(); }
/* lo único que se ve de él (se pinta después del velo): los dos brillos de los ojos y el filo dorado de las puntas de la corona.
   o.mood: 'happy' (dos arcos), 'angry' (dos rayitas inclinadas); o.blink; o.mira (−1…1); o.oro (0…1 cuánto brilla la corona) */
function cajBrillosRR(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), ey = p[1] - 10.5 * s, mira = o.mira ?? 0, oro = o.oro ?? 1, lw = Math.max(.9, .36 * s);
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.fillStyle = ctx.strokeStyle = 'rgb(255,250,232)'; ctx.lineWidth = lw;
  for (const d of [-1, 1]) { const ex = p[0] + (d * .98 + mira * .45) * s;
    if (o.blink) { ctx.beginPath(); ctx.moveTo(ex - .4 * s, ey); ctx.lineTo(ex + .4 * s, ey); ctx.stroke(); }
    else if (o.mood === 'happy') { ctx.beginPath(); ctx.arc(ex, ey + .35 * s, .52 * s, PI * 1.12, PI * 1.88); ctx.stroke(); }
    else if (o.mood === 'angry') { ctx.beginPath(); ctx.moveTo(ex - d * .55 * s, ey + .28 * s); ctx.lineTo(ex + d * .5 * s, ey - .12 * s); ctx.stroke(); ctx.beginPath(); ctx.arc(ex - d * .1 * s, ey + .32 * s, Math.max(.6, .26 * s), 0, TAU); ctx.fill(); }
    else { ctx.beginPath(); ctx.ellipse(ex, ey, Math.max(.7, .36 * s), Math.max(.8, .52 * s), 0, 0, TAU); ctx.fill(); } }
  /* el filo de las puntas: la luz de la lámpara les da de lado */
  if (oro > .01) { ctx.globalAlpha = a * oro; ctx.strokeStyle = 'rgb(246,204,92)'; ctx.lineWidth = Math.max(.8, .3 * s); ctx.lineJoin = 'miter'; ctx.beginPath(); [[-2.2, -12.3], [-2.4, -14.3], [-1.25, -13.2], [-.65, -15], [0, -13.3], [.65, -15], [1.25, -13.2], [2.4, -14.3]].forEach(([qx, qy], i) => i ? ctx.lineTo(p[0] + qx * s, p[1] + qy * s) : ctx.moveTo(p[0] + qx * s, p[1] + qy * s)); ctx.stroke();
    const tw = .6 + .4 * Math.sin(t * 5.3); ctx.fillStyle = 'rgb(255,240,190)'; ctx.beginPath(); ctx.arc(p[0] - .65 * s, p[1] - 15 * s, Math.max(.7, .3 * s) * tw, 0, TAU); ctx.fill(); }
  ctx.restore(); if (oro > .01) LGT(p[0] - .65 * s, p[1] - 15 * s, Math.max(3, 4.5 * s), '255,214,120', .32 * a * oro); }
/* el cajoncito del canto de la mesa redonda, en el lado que mira a cámara (el cuarto: lleva su IV de latón); u 0…1 lo que ha salido.
   dentro(zf) pinta lo que asoma antes de poner el frente (así el frente le tapa los pies) */
function cajCajoncitoRR(u, dentro) { const M = CLB.MESA, x = M.x, z0 = M.z - M.r + 3, zf = z0 - 21 * u, wood = [86, 54, 38], dark = [38, 24, 20], yt = M.top + 6.5, yb = M.top + 19.5;
  box3({ x0: x - 20, x1: x + 20, y0: yt - .5, y1: yb + 1.5, z0: z0, z1: z0 + 40 }, { front: dark, left: dark, right: dark, bottom: dark });
  if (u > .01) { box3({ x0: x - 16.5, x1: x + 16.5, y0: yt + 1.5, y1: yb, z0: zf, z1: z0 }, { left: shc(wood, -.3), right: shc(wood, -.3), top: [5, 4, 8] }); if (dentro) dentro(zf); }
  box3({ x0: x - 17.5, x1: x + 17.5, y0: yt, y1: yb + .5, z0: zf - 1.6, z1: zf }, { front: wood, top: shc(wood, .12), left: shc(wood, -.2), right: shc(wood, -.2) });
  if (zf - CAM.z < 15) return; const p = PJ(x, (yt + yb) / 2, zf - 1.7), s = PS(zf);
  ctx.strokeStyle = 'rgba(30,18,14,.8)'; ctx.lineWidth = Math.max(.6, .5 * s); ctx.strokeRect(p[0] - 15.5 * s, p[1] - 4.8 * s, 31 * s, 9.8 * s);
  ctx.fillStyle = 'rgb(206,166,84)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 1.9 * s, 1.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,200,.8)'; ctx.fillRect(p[0] - .9 * s, p[1] + 1 * s, .8 * s, .6 * s);
  ctx.fillStyle = 'rgb(206,166,84)'; ctx.font = `700 ${3.4 * s}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('IV', p[0], p[1] - 2.4 * s); }
/* la cuarta silla: la articulada si ya existe; si no, la del Club tal cual (con un botecito al andar). Devuelve dónde quedan el asiento y el Rey */
function cajSillaRR(t, put_, x, y, z, o = {}) { if (typeof sillaRR === 'function') { const R = sillaRR(t, put_, x, y, z, o); if (R && R.rey) return R; }
  else put_(z - 24, () => { const s = PS(z), bote = y + (o.paso ? Math.abs(Math.sin(o.paso * 3)) * 3 : 0) - (o.sentada ?? 0) * 6; ctx.save(); ctx.translate((o.tiembla ? Math.sin(t * 70) * .5 * o.tiembla : 0) * s, -bote * s); sillaClubCB(x, z, 'xp', { spot: o.foco ?? 0 }); if (o.cojines) iniCojinesRR(x, 50, z, o.cojines); ctx.restore(); });
  const ya = y + 50; return { asiento: [x, ya, z], rey: [x, ya + 8 * (o.cojines ?? 0), z], copete: [x, y + 156, z] }; }
function sceneCajonRR(t) { T_TP = t; SOL.on = 0; const S = RRCAJ, P = CAJ_RR, M = CLB.MESA, [SX, SZ] = P.SILLA, [BX, BZ] = P.BEC;
  /* el cajoncito: tiembla, sale solo, y algo asoma */
  const abre = sm(seg(t, S.cajon + .55, S.cajon + 1.5)) * (1 - .92 * sm(seg(t, S.sube + .5, S.sube + 1.3))), zCaj = M.z - M.r + 3 - 21 * abre, asoma = sm(seg(t, S.cajon + 1.7, S.cajon + 2.15)), enCajon = t < S.sube + .2;
  const foco = lerp(.6, .26, sm(seg(t, S.cajon + .1, S.cajon + .5))) * (t > S.cajon && t < S.cajon + .5 ? .55 + .45 * Math.sin(t * 61) : 1);
  /* los cojines: el becario va a por la pila, la trae sobre la cabeza y los pone de uno en uno */
  const tc = S.cojines, echa = [tc + .75, tc + 1.15, tc + 1.55], nSilla = echa.filter(e => t >= e + .4).length, nMano = t >= tc - .1 ? 3 - echa.filter(e => t >= e).length : 0, cogida = t >= tc - .1;
  const B = rutaCB(t, [[S.dia + .05, P.BEC0[0], P.BEC0[1]], [S.dia + .4, BX, BZ], [S.tres + .2, BX, BZ], [S.tres + 1.0, P.COGE[0], P.COGE[1]], [tc, P.COGE[0], P.COGE[1]], [tc + .65, P.C1[0], P.C1[1]], [tc + 1.9, P.C1[0], P.C1[1]], [tc + 2.55, BX, BZ]]);
  /* la silla: flexiona las patas y echa a andar hacia la izquierda, rodeando la mesa por delante */
  const ta = S.anda, tw = ta + 1.5, tau = Math.max(0, t - tw), dist = 165 * (tau - (1 - Math.exp(-2.2 * tau)) / 2.2), sx = SX - dist, sz = lerp(SZ, 505, sm(dist / 230)), anda = tau > 0,
    flex = t > ta && t < tw ? Math.sin(seg(t, ta + .1, ta + .75) * PI) * .7 + Math.sin(seg(t, ta + .8, tw - .1) * PI) * .35 : 0, bote = anda ? Math.abs(Math.sin(dist * .05)) * 2.5 : 0;
  /* el Rey (su sombra): en el cajón, salta al suelo, corretea, trepa por la pata y se planta en el asiento */
  const u1 = seg(t, S.sube + .2, S.sube + .55), u2 = seg(t, S.sube + .55, S.sube + 1.3), u3 = seg(t, S.sube + 1.3, S.sube + 1.75), u4 = seg(t, S.sube + 1.75, S.sube + 2.05);
  let K = null;   /* {x, y, z, sy}: los pies de la sombra; lo fija items (necesita la silla) */
  const hop = echa.reduce((h, e) => Math.max(h, t > e + .25 && t < e + .75 ? Math.sin((t - e - .25) / .5 * PI) * 7 : 0), 0);
  const habR = hablaTP('rey', t), mood = win(t, S.unomismo - .2, S.unomismoE + .2) ? 'angry' : t > S.dereyes - .15 && t < S.anda + .6 ? 'happy' : null, mira = t < S.sube ? (t > S.dos ? .9 : 0) : t > S.cojin && t < S.cojines + 2.6 ? (B.x > SX ? .8 : -.8) : t > S.roscon && t < S.dereyes ? .8 : 0;
  /* el becario */
  const susto = t > S.dia && t < S.dia + .5 ? Math.abs(Math.sin((t - S.dia) * 12)) * 9 * (1 - (t - S.dia) / .5) : 0, grita = t > S.anda2 - .1 && t < S.anda2E ? Math.abs(Math.sin(t * 11)) * 6 : 0, reverencia = win(t, S.majestad - .2, S.majestadE) || win(t, S.roscon, S.rosconE);
  const fB = { wide: win(t, S.dia, S.dos2 + .5) || win(t, S.sube + .3, S.presa) || t > ta + .3, sad: win(t, S.nadie, S.nadieE + .2), ...(B.mueve ? andarTP(t, .14) : {}) }, limpia = t < S.dia, mirando = t > tw ? sx : SX;
  /* los planos */
  const wide = cEnc(250, 900, .9, -150, 50, 100, -170), becM = cEnc(566, 640, 2.7, -72, 36, 200, -112), becCU0 = cuTP('becarioA', P.BEC0[0], P.BEC0[1], .8, { d: 300, dx: -34 }), becCU = cuTP('becarioA', BX, BZ, .8, { d: 300, dx: -30 }), becCU2 = cuTP('becarioA', BX, BZ, 1.0, { d: 260 }),
    cajM = cEnc(M.x + 14, 650, 5.2, -62, 30, 320, -93), cajCU = cEnc(M.x, 640, 9.5, -65, 10, 380, -84), cajXCU = cEnc(M.x, 640, 15, -68.5, 0, 420, -80),
    subeC = cEnc(410, 640, 4.3, -40, 60, 235, -100), contra = iniCamRR(505, SZ, 4.4, -84, 30, 668, 292, -112, -60), reyM = n => iniCamRR(SX, SZ, 7.4, -(57 + 8 * n), 12, 640, 372, -(70 + 8 * n), 30), reyCU = n => iniCamRR(SX, SZ, 15, -(60.5 + 8 * n), 0, 610, 430, -(66 + 8 * n)), reyX = n => iniCamRR(SX, SZ, 24, -(61.5 + 8 * n), 0, 600, 450, -(65 + 8 * n)),
    cojC = cEnc(492, 618, 3.2, -58, 50, 232, -106), patas = cEnc(SX - 80, SZ, 5.0, -30, 60, 330, -56), fin0 = cEnc(400, 640, 1.35, -90, 70, 40, -150), fin1 = cEnc(150, 640, 1.35, -90, 70, 40, -150);
  camSet(planoTP(t, [[S.A, t2 => iniKeysRR(t2, [[S.A, push(wide, .93)], [S.brillo, wide]])], [S.brillo, becM], [S.nadie, t2 => iniKeysRR(t2, [[S.nadie, becCU0], [S.cajon, push(becCU0, 1.06)]])], [S.cajon, t2 => iniKeysRR(t2, [[S.cajon, cajM], [S.dia, push(cajM, 1.12)]])],
    [S.dia, t2 => iniKeysRR(t2, [[S.dia, cajCU], [S.dos, push(cajCU, 1.06)]])], [S.dos, becCU2], [S.dos2, cajCU], [S.mio, t2 => iniKeysRR(t2, [[S.mio, cajCU], [S.mio + 1.2, cajXCU], [S.sube, push(cajXCU, 1.05)]])], [S.sube, subeC], [S.majestad, becCU2],
    [S.presa, t2 => iniKeysRR(t2, [[S.presa, reyM(0)], [S.unomismo, iniPushRR(reyM(0), 1.1)]])], [S.unomismo, reyCU(0)], [S.cojin, becCU], [S.tres, reyX(0)], [S.cojines, cojC], [S.come, t2 => iniKeysRR(t2, [[S.come, contra], [S.roscon, iniPushRR(contra, 1.06)]])], [S.roscon, becCU2],
    [S.dereyes, reyM(3)], [S.salga, t2 => iniKeysRR(t2, [[S.salga, reyCU(3)], [S.anda, iniPushRR(reyCU(3), 1.1)]])], [S.anda, patas], [tw - .25, t2 => iniKeysRR(t2, [[S.anda2E - .3, fin0], [S.END, fin1]])]]));
  fill('#000');
  drawClubCB(t, { lamp: 1, barra: .6, silla: foco, sinCuarta: true, items: put_ => {
    /* la pila de cojines, en el asiento de la primera silla (hasta que el becario se la lleva) */ if (!cogida) put_(P.PILA[1] - 25, () => iniCojinesRR(P.PILA[0], 50, P.PILA[1], 3));
    /* la cuarta silla y lo que lleva encima */
    const R = cajSillaRR(t, put_, anda ? sx : SX, bote, anda ? sz : SZ, { dir: -1, cojines: nSilla, pano: false, foco, sombra: true, noche: anda, paso: anda ? dist / 55 : undefined, sentada: flex, tiembla: t > ta && t < ta + .4 ? 1 : 0 });
    if (enCajon) K = { x: M.x + 1, y: 56.5 + 3.2 * asoma - 8 * (1 - asoma), z: zCaj + 9, caj: true };
    else if (u1 < 1) { const q = iniArcoRR([M.x + 1, 60, 640], [404, 0, 606], u1, 14); K = { x: q[0], y: q[1], z: q[2] }; }
    else if (u2 < 1) K = { x: lerp(404, 497, u2), y: Math.abs(Math.sin(u2 * PI * 5)) * 3, z: lerp(606, 617, u2) };
    else if (u3 < 1) K = { x: 497, y: u3 * 50, z: 616 };
    else if (u4 < 1) { const q = iniArcoRR([497, 50, 616], [R.rey[0], R.rey[1], R.rey[2] - 2], u4, 5); K = { x: q[0], y: q[1], z: q[2] }; }
    else K = { x: R.rey[0], y: R.rey[1] + hop, z: R.rey[2] - 2 };
    if (!K.caj) put_(Math.min(K.z, (anda ? sz : SZ) - 26) - .5, () => cajSombraRR(K.x, K.y, K.z, { sy: habR ? 1 + .03 * Math.sin(t * 22) : 1 }));
    posMark('rey', K.x, K.y, K.z, 15);
    /* el cajoncito, con la sombra dentro */
    put_(M.z - M.r - 2, () => { const dx = t > S.cajon + .15 && t < S.cajon + .6 ? Math.sin((t - S.cajon) * 64) * .5 * PS(650) : 0; ctx.save(); ctx.translate(dx, 0); cajCajoncitoRR(abre, K.caj && asoma > 0 ? () => cajSombraRR(K.x, K.y, K.z) : null); ctx.restore(); });
    /* los cojines que vuelan de la cabeza del becario al asiento */
    echa.forEach((e, i) => { const u = seg(t, e, e + .4); if (u > 0 && u < 1) { const q = iniArcoRR([B.x, 66 + 8 * (2 - i), B.z], [SX, 50 + 8 * i, SZ], u, 26); put_(q[2] - 12, () => iniCojinesRR(q[0], q[1], q[2], 1)); } });
    /* el becario, con el paño (saca brillo) o con la pila de cojines sobre la cabeza */
    vecTP(put_, t, 'becarioA', fB, B.x, B.z, { y: susto + grita - (reverencia ? 2 : 0), flip: B.mueve ? B.dir < 0 : mirando < B.x, after: () => {
      if (nMano > 0) iniCojinesRR(B.x + Math.sin(t * 9) * 1.5, 64 + susto, B.z - 1, nMano);
      else if (typeof panoManoCB === 'function' && !B.mueve && t < ta) panoManoCB('becarioA', fB, B.x, 0, B.z, limpia ? t : S.dia, { flip: true });
      if (t > S.dia && t < S.dia + 1.1) signoTP('becarioA', fB, B.x, susto, B.z, '!', pulsoTP(t, S.dia, S.dia + 1.1, .08, .3), '255,240,150', { flip: true });
      if (t > ta + .5 && t < S.anda2) signoTP('becarioA', fB, B.x, 0, B.z, '!', pulsoTP(t, ta + .5, S.anda2, .08, .3), '255,240,150', { flip: true }); } });
  }, fx: () => { /* la luz de relleno (el Club sin ella queda casi negro): un velo que levanta los negros, el resplandor cálido de la lámpara verde y un contraluz frío en la silla y el becario */
    tint('20,18,34', 1, 'screen'); { const c = PJ(CLB.LAMP.x, -120, CLB.LAMP.z), s = PS(CLB.LAMP.z), q = PJ(anda ? sx : SX, -70, anda ? sz : SZ), s2 = PS(SZ), b = PJ(B.x, -34, B.z), sb = PS(B.z); LGT(c[0], c[1], Math.min(620, 520 * s), '255,222,170', .17 / Math.max(1, s / 1.4)); LGT(q[0], q[1], Math.min(420, 190 * s2), '190,186,255', .17 / Math.max(1, s2 / 2.2)); LGT(b[0], b[1], Math.min(320, 120 * sb), '200,200,255', .12 / Math.max(1, sb / 2.2)); }
    if (!K) return; const enSombra = K.caj ? asoma : 1; cajBrillosRR(t, K.x, K.y, K.z, { a: enSombra, mood, mira, blink: blinkAt(t, 9) && !habR, oro: K.caj ? .75 : 1 }); } });
  if (t > S.cajon + .5 && t < S.cajon + 1.6) ono('ÑIIIC', t, S.cajon + .55, M.x + 40, 84, 640, '#d8d0b0', 1.0);
  postFx(t, { tone: [238, 234, 248], vig: .5 }); iniFadesRR(t, S, 1.2, .9); }

/* =====================================================================
   TÍTULOS · ROSCÓN ROYALE (12 s). Un guiño a las cabeceras de espías: el punto blanco que cruza la pantalla resulta ser el mantel visto por
   el agujero del roscón; se abre el iris y el roscón gira despacio como una ruleta; cae la corona de papel y se posa (a ≈ 3,6 s); la cámara
   sube y el roscón se queda de «O» de ROSCÓN en letras doradas de casino (título completo en a ≈ 7,1 s); «una de Ramiro Lagos».
   Todo en pantalla (px); el roscón cenital se pinta una vez en la carga (INI_RR.ros). Sin ctx.filter.
   ===================================================================== */
function ttlPaintRR() { if (INI_RR.ros) return; const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), rnd = mulberry32(3062), C = S / 2, R1 = 500, R0 = 184, RM = (R0 + R1) / 2, AN = R1 - R0;
  const lob = (R, th, k) => R * (1 + k * (.012 * Math.sin(th * 7 + .6) + .008 * Math.sin(th * 13 + 2)));
  const anillo = () => { g.beginPath(); for (let i = 0; i <= 240; i++) { const th = i / 240 * TAU, r = lob(R1 - 5, th, 1), x = C + Math.cos(th) * r, y = C + Math.sin(th) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
    for (let i = 240; i >= 0; i--) { const th = i / 240 * TAU, r = lob(R0 + 5, th, -1.6), x = C + Math.cos(th) * r, y = C + Math.sin(th) * r; i === 240 ? g.moveTo(x, y) : g.lineTo(x, y); } g.closePath(); };
  /* la masa: tostada en los bordes, dorada en la corona */
  anillo(); { const gr = g.createRadialGradient(C, C, R0, C, C, R1); gr.addColorStop(0, 'rgb(170,96,30)'); gr.addColorStop(.14, 'rgb(214,140,52)'); gr.addColorStop(.48, 'rgb(238,180,90)'); gr.addColorStop(.82, 'rgb(216,142,54)'); gr.addColorStop(1, 'rgb(160,88,26)'); g.fillStyle = gr; g.fill('evenodd'); }
  g.save(); anillo(); g.clip('evenodd');
  for (let i = 0; i < 300; i++) { const th = rnd() * TAU, rr = R0 + rnd() * AN, x = C + Math.cos(th) * rr, y = C + Math.sin(th) * rr, r = 12 + rnd() * 44, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rnd() < .5 ? 'rgba(140,74,20,.17)' : 'rgba(255,220,140,.15)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* el brillo del huevo batido */ g.lineCap = 'round'; for (const [rr, a0, a1, w, al] of [[RM - 24, 3.5, 4.5, 34, .22], [RM + 44, 3.9, 5.0, 14, .18], [RM - 6, .5, 1.3, 26, .12], [RM + 30, 1.9, 2.5, 18, .12]]) { g.strokeStyle = `rgba(255,246,220,${al})`; g.lineWidth = w; g.beginPath(); g.arc(C, C, rr, a0, a1); g.stroke(); }
  /* la fruta escarchada: doce piezas alrededor */
  const N = 12; for (let i = 0; i < N; i++) { const th = i / N * TAU + .13, rr = RM + (rnd() - .5) * 26, x = C + Math.cos(th) * rr, y = C + Math.sin(th) * rr, kind = i % 4; g.save(); g.translate(x, y); g.rotate(th + PI / 2 + (rnd() - .5) * .5);
    g.fillStyle = 'rgba(90,44,10,.28)'; g.beginPath(); g.ellipse(4, 7, kind === 2 ? 62 : 52, kind === 0 ? 34 : 40, 0, 0, TAU); g.fill();
    if (kind === 0) { /* media rodaja de naranja */ g.fillStyle = 'rgb(226,112,18)'; g.beginPath(); g.arc(0, 14, 60, PI, TAU); g.closePath(); g.fill(); g.fillStyle = 'rgb(255,170,58)'; g.beginPath(); g.arc(0, 12, 48, PI, TAU); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,226,160,.85)'; g.lineWidth = 3; for (let j = 1; j < 6; j++) { const a2 = PI + j / 6 * PI; g.beginPath(); g.moveTo(0, 12); g.lineTo(Math.cos(a2) * 47, 12 + Math.sin(a2) * 47); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 5; g.beginPath(); g.arc(0, 12, 34, PI * 1.15, PI * 1.5); g.stroke(); }
    else if (kind === 2) { /* tira de calabaza */ g.fillStyle = 'rgb(214,206,96)'; g.beginPath(); g.roundRect(-58, -19, 116, 38, 14); g.fill(); g.fillStyle = 'rgba(246,240,160,.8)'; g.beginPath(); g.roundRect(-48, -13, 96, 12, 6); g.fill(); g.strokeStyle = 'rgba(150,140,40,.5)'; g.lineWidth = 2; for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(j * 20, -17); g.lineTo(j * 20 + 6, 17); g.stroke(); } }
    else { /* guinda roja o verde */ const col = kind === 1 ? [200, 28, 46] : [56, 150, 72], q = g.createRadialGradient(-10, -12, 2, 0, 0, 38); q.addColorStop(0, cssc(shc(col, .45))); q.addColorStop(.5, cssc(col)); q.addColorStop(1, cssc(shc(col, -.35))); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 36, 0, TAU); g.fill();
      g.fillStyle = cssc(shc(col, -.45), .7); g.beginPath(); g.arc(3, 3, 7, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-13, -15, 8, 5, -.6, 0, TAU); g.fill(); }
    /* el azúcar que se le ha quedado pegado */ for (let j = 0; j < 14; j++) { g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect((rnd() - .5) * 90, (rnd() - .5) * 50, 3, 3); } g.restore(); }
  /* el azúcar perlado, a montones húmedos entre fruta y fruta */
  for (let i = 0; i < N; i++) { const th = (i + .5) / N * TAU + .13, rr = RM + (rnd() - .5) * 50, bx = C + Math.cos(th) * rr, by = C + Math.sin(th) * rr; g.fillStyle = 'rgba(255,248,232,.34)'; g.beginPath(); g.ellipse(bx, by, 62, 50, th, 0, TAU); g.fill();
    for (let j = 0; j < 80; j++) { const a2 = rnd() * TAU, d = Math.sqrt(rnd()) * 58, x = bx + Math.cos(a2) * d, y = by + Math.sin(a2) * d * .82, sz = 3.5 + rnd() * 6; g.fillStyle = 'rgba(110,60,14,.28)'; g.beginPath(); g.ellipse(x + 1.6, y + 2.4, sz, sz * .8, 0, 0, TAU); g.fill(); g.fillStyle = rnd() < .75 ? 'rgb(255,253,246)' : 'rgb(238,230,212)'; g.beginPath(); g.ellipse(x, y, sz, sz * .8, rnd() * PI, 0, TAU); g.fill(); } }
  /* almendra laminada */ for (let i = 0; i < 54; i++) { const th = rnd() * TAU, rr = R0 + 26 + rnd() * (AN - 52), x = C + Math.cos(th) * rr, y = C + Math.sin(th) * rr; g.save(); g.translate(x, y); g.rotate(rnd() * PI); g.fillStyle = 'rgba(110,60,14,.25)'; g.beginPath(); g.ellipse(1.5, 2.5, 13, 6.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(246,230,196)'; g.beginPath(); g.ellipse(0, 0, 13, 6.5, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(176,120,60,.7)'; g.lineWidth = 1.6; g.stroke(); g.restore(); }
  g.restore(); anillo(); g.strokeStyle = 'rgba(112,58,14,.5)'; g.lineWidth = 6; g.stroke();
  INI_RR.ros = c; }
/* la corona de papel dorado vista en tres cuartos (pantalla): la banda con sus puntas, el interior más oscuro y tres joyas de papel */
function ttlCoronaRR(cx, cy, r, rot = 0, a = 1) { if (a <= .01 || r < 1) return; const e = .36, hb = r * .52, hp = r * .5, n = 5; ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha *= a;
  const pt = (ang, h) => [Math.cos(ang) * r, Math.sin(ang) * r * e - h];
  const media = (a0, a1, c0, c1) => { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const p = pt(lerp(a0, a1, i / 20), 0); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    for (let i = n; i >= 0; i--) { let p = pt(lerp(a0, a1, i / n), hb); ctx.lineTo(p[0], p[1]); if (i > 0) { p = pt(lerp(a0, a1, (i - .5) / n), hb + hp); ctx.lineTo(p[0], p[1]); } }
    ctx.closePath(); const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, c0); g.addColorStop(.45, c1); g.addColorStop(1, c0); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(96,62,10,.6)'; ctx.lineWidth = Math.max(1, r * .028); ctx.lineJoin = 'round'; ctx.stroke(); };
  media(PI, TAU, 'rgb(118,84,22)', 'rgb(160,118,38)'); media(0, PI, 'rgb(206,156,50)', 'rgb(255,228,132)');
  for (const [ang, col] of [[PI * .5, 'rgb(214,50,62)'], [PI * .24, 'rgb(52,160,112)'], [PI * .76, 'rgb(70,122,214)']]) { const p = pt(ang, hb * .5), w = r * .1 * Math.max(.45, Math.sin(ang)); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(p[0], p[1] - r * .13); ctx.lineTo(p[0] + w, p[1]); ctx.lineTo(p[0], p[1] + r * .13); ctx.lineTo(p[0] - w, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fillRect(p[0] - w * .4, p[1] - r * .06, w * .4, r * .04); }
  ctx.restore(); }
const TTL_RR = { L1: ['R', 'O', 'S', 'C', 'Ó', 'N'], L2: ['R', 'O', 'Y', 'A', 'L', 'E'] };
function sceneTitulosRR(t) { T_TP = t; const S = RRTTL, a = t - S.A, k = insK(), cx = W / 2, cy = H / 2; fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  /* la maqueta del título: ROSCÓN (con el roscón de O) y ROYALE justificada a su ancho */
  const F = 250 * k, font = `700 ${F}px "Cinzel", serif`, cap = F * .70, D = cap * 1.1, tr = F * .05; ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
  const w1 = TTL_RR.L1.map((ch, i) => i === 1 ? D : ctx.measureText(ch).width), W1 = w1.reduce((s, w) => s + w, 0) + tr * 5, w2 = TTL_RR.L2.map(ch => ctx.measureText(ch).width), tr2 = (W1 - w2.reduce((s, w) => s + w, 0)) / 5, y1 = H * .425, y2 = y1 + F * .9, LET = [];
  { let x = cx - W1 / 2; w1.forEach((w, i) => { LET.push([TTL_RR.L1[i], x + w / 2, y1, i === 1]); x += w + tr; }); x = cx - W1 / 2; w2.forEach((w, i) => { LET.push([TTL_RR.L2[i], x + w / 2, y2, false]); x += w + tr2; }); }
  const Ox = LET[1][1], Oy = y1 - cap / 2, Ro = D / 2;
  /* el roscón: de llenar la pantalla a ser la O */
  const sale = sm(seg(a, 4.3, 6.2)), R0 = H * .64, R = R0 * Math.pow(Ro / R0, sale), rx = lerp(cx, Ox, sale), ry = lerp(cy, Oy, sale), rot = a * .1 - sale * .25, iris = seg(a, 1.15, 1.95);
  /* el fondo: el tapete verde de casino */ { const g = ctx.createRadialGradient(cx, cy * .9, 0, cx, cy, H * 1.05); g.addColorStop(0, 'rgb(16,62,46)'); g.addColorStop(.6, 'rgb(8,34,28)'); g.addColorStop(1, 'rgb(2,10,10)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* la mesa con su mantel blanco y el bordado dorado */ { const Rm = R * 1.14, g = ctx.createRadialGradient(rx, ry, 0, rx, ry, Rm); g.addColorStop(0, 'rgb(250,246,236)'); g.addColorStop(.8, 'rgb(244,238,224)'); g.addColorStop(1, 'rgb(222,214,196)');
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(rx + R * .04, ry + R * .06, Rm, 0, TAU); ctx.fill(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(rx, ry, Rm, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(206,166,84)'; ctx.lineWidth = Math.max(1, R * .012); ctx.beginPath(); ctx.arc(rx, ry, R * 1.085, 0, TAU); ctx.stroke(); }
  /* la sombra del roscón y el roscón */ ctx.fillStyle = 'rgba(70,40,10,.3)'; ctx.beginPath(); ctx.arc(rx + R * .025, ry + R * .04, R * 1.0, 0, TAU); ctx.arc(rx + R * .02, ry + R * .03, R * .36, 0, TAU, true); ctx.fill();
  if (INI_RR.ros) { const sc = R / 500; ctx.save(); ctx.translate(rx, ry); ctx.rotate(rot); ctx.drawImage(INI_RR.ros, -512 * sc, -512 * sc, 1024 * sc, 1024 * sc); ctx.restore(); }
  /* «Almagre Studios presenta», en el agujero */ { const al = pulsoTP(a, 1.9, 4.2, .5, .4); if (al > 0) { ctx.globalAlpha = al; ctx.fillStyle = 'rgb(92,56,22)'; ctx.textBaseline = 'middle'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, cy - 22 * k); ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('PRESENTA', cx, cy + 22 * k); ctx.globalAlpha = 1; } }
  /* la corona de papel: cae girando (se achica al alejarse de la cámara), se posa en el roscón y se queda ladeada sobre la O */
  { const u = seg(a, 2.7, 3.6), ang = lerp(-.9, -1.18, sale) + rot * 0, dR = lerp(.66, .98, sale), rc = R * lerp(.27, .66, sale), px = rx + Math.cos(ang) * R * dR, py = ry + Math.sin(ang) * R * dR, cae = (1 - u) * (1 - u), bote = a > 3.6 && a < 4.0 ? Math.sin((a - 3.6) / .4 * PI) * .08 * (1 - (a - 3.6) / .4) : 0;
    if (u > 0) { /* su sombra en el azúcar */ ctx.fillStyle = `rgba(60,30,6,${.34 * u * (1 - .4 * sale)})`; ctx.beginPath(); ctx.ellipse(px + rc * .1, py + rc * .3, rc * (1 + cae * 1.2), rc * .42 * (1 + cae * 1.2), 0, 0, TAU); ctx.fill();
      ttlCoronaRR(px + cae * W * .16, py - cae * H * .5, rc * (1 + cae * 5 + bote), .32 + cae * 2.6, clamp(u * 3.5));
      /* el azúcar que salta al posarse */ const v = seg(a, 3.6, 4.25); if (v > 0 && v < 1) { ctx.fillStyle = `rgba(255,253,246,${1 - v})`; for (let i = 0; i < 22; i++) { const an = hsh(i, 41) * TAU, d = rc * (.7 + v * (1.4 + hsh(i, 42) * 1.6)), sz = (3 + hsh(i, 43) * 4) * k * (1 - v * .4); ctx.beginPath(); ctx.arc(px + Math.cos(an) * d, py + rc * .25 + Math.sin(an) * d * .5 - Math.sin(v * PI) * rc * .5 * hsh(i, 44), sz, 0, TAU); ctx.fill(); } } } }
  /* las letras doradas: se reparten como cartas, una a una */
  { const t0 = 5.6, dt = .11; ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; let n = 0;
    for (const [ch, lx, ly, esO] of LET) { if (esO) continue; const u = seg(a, t0 + n * dt, t0 + n * dt + .3); n++; if (u <= 0) continue; const sx = Math.sin(clamp(u) * PI / 2) * (1 + .12 * Math.sin(u * PI)), dy = (1 - sm(u)) * -26 * k;
      ctx.save(); ctx.translate(lx, ly + dy); ctx.scale(Math.max(.02, sx), 1); ctx.globalAlpha = clamp(u * 3);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText(ch, 5 * k, 7 * k); ctx.strokeStyle = 'rgb(58,34,8)'; ctx.lineWidth = 5 * k; ctx.strokeText(ch, 0, 0);
      const g = ctx.createLinearGradient(0, -cap, 0, 0); g.addColorStop(0, 'rgb(255,246,206)'); g.addColorStop(.36, 'rgb(240,200,96)'); g.addColorStop(.55, 'rgb(184,132,40)'); g.addColorStop(.63, 'rgb(248,224,144)'); g.addColorStop(1, 'rgb(200,152,52)'); ctx.fillStyle = g; ctx.fillText(ch, 0, 0); ctx.restore(); }
    /* el destello que recorre el oro */ const b = seg(a, 7.3, 8.5); if (b > 0 && b < 1) { const bx = cx - W1 / 2 - 200 * k + b * (W1 + 400 * k), g = ctx.createLinearGradient(bx - 90 * k, 0, bx + 90 * k, 60 * k); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; for (const [ch, lx, ly, esO] of LET) if (!esO) ctx.fillText(ch, lx, ly); } }
  /* dos filetes dorados con su rombo y «una de Ramiro Lagos» */
  { const al = seg(a, 7.5, 8.2); if (al > 0) { ctx.globalAlpha = al; const yy = y2 + 44 * k, hw = W1 / 2 * sm(al); ctx.strokeStyle = 'rgb(206,166,84)'; ctx.lineWidth = Math.max(1, 2 * k); for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + d * 22 * k, yy); ctx.lineTo(cx + d * hw, yy); ctx.stroke(); }
      ctx.fillStyle = 'rgb(206,166,84)'; ctx.beginPath(); ctx.moveTo(cx, yy - 9 * k); ctx.lineTo(cx + 9 * k, yy); ctx.lineTo(cx, yy + 9 * k); ctx.lineTo(cx - 9 * k, yy); ctx.closePath(); ctx.fill();
      ctx.font = `600 ${58 * k}px "Caveat", cursive`; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(246,236,210)'; ctx.fillText('una de Ramiro Lagos', cx, yy + 62 * k); ctx.globalAlpha = 1; } }
  /* el cañón de la cabecera: el punto blanco que cruza y el iris que se abre desde el agujero del roscón */
  if (iris < 1) { const rd = H * .062, ri = lerp(rd, Math.hypot(W, H) * .56, iris * iris), ux = sm(seg(a, .15, 1.0)), dxp = lerp(-W * .12, cx, ux);
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); if (a >= 1.0) ctx.arc(cx, cy, ri, 0, TAU, true); ctx.fill();
    if (a < 1.0) { for (let j = 3; j >= 0; j--) { const uj = sm(seg(a - j * .09, .15, 1.0)); ctx.fillStyle = `rgba(250,246,236,${j ? .16 : 1})`; ctx.beginPath(); ctx.arc(lerp(-W * .12, cx, uj), cy, rd, 0, TAU); ctx.fill(); } } }
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(t, S.A, S.A + .3)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }

/* =====================================================================
   LA VÍSPERA · martes 5 de enero, 18:00, la cocina de Brasa y Bruma
   La mesa de amasar va delante del pase (que mide 95 cm y taparía a todo el que se pusiera detrás): redonda, baja, con los tres metros
   de masa en anillo. Rosa y Teo a los lados, Pipa y Tito delante a la izquierda con una banqueta (donde acabará la caja de fruta).
   El horno es el del fogón (las cuatro puertas de cristal: «un solo horno»), con Piloto en su ventanita de latón de la cuarta puerta;
   se ve con la cámara metida en el pasillo, detrás del pase. La puerta de servicio es la batiente del fondo.
   ===================================================================== */
const VIS_RR = { MESA: { x: 0, z: 262, r: 156, top: 46 }, rosa: [-244, 338], teo: [244, 338], pipa: [-460, 385], tito: [-660, 372], BANQ: [-560, 378], SACO: [430, 236], PIL: [260, -40, 690], tit: [572, 826], por: [692, 848], H4: { x0: 210, x1: 360 } };
/* la masa cruda: un anillo de tres metros (r 62…148, 15 de alto) proyectado en la mesa */
function visAnilloRR(x, y, z, r0, r1, n = 40) { const P = new Path2D(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, p = PJ(x + Math.cos(a) * r1, -y, z + Math.sin(a) * r1); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); } P.closePath();
  if (r0 > 0) { for (let i = n; i >= 0; i--) { const a = i / n * TAU, p = PJ(x + Math.cos(a) * r0, -y, z + Math.sin(a) * r0); i === n ? P.moveTo(p[0], p[1]) : P.lineTo(p[0], p[1]); } P.closePath(); } return P; }
function visMesaRR(t, o = {}) { const M = VIS_RR.MESA, wood = [150, 104, 64], dark = [104, 68, 40], T = M.top, masa = [240, 222, 176];
  /* la sombra y las cuatro patas */ ctx.fillStyle = 'rgba(40,26,24,.3)'; ctx.fill(visAnilloRR(M.x, .4, M.z, 0, M.r * .96, 28));
  for (const [dx, dz] of [[-92, 80], [92, 80], [-92, -80], [92, -80]]) box3({ x0: M.x + dx - 6, x1: M.x + dx + 6, y0: -T + 6, y1: 0, z0: M.z + dz - 6, z1: M.z + dz + 6 }, { front: dark, left: shc(dark, -.2), right: shc(dark, -.2) });
  /* el canto y el tablero enharinado */
  { const a = PJ(M.x - M.r, -T, M.z), b = PJ(M.x + M.r, -T + 7, M.z), P = new Path2D(); for (let i = 0; i <= 24; i++) { const an = PI + i / 24 * PI, p = PJ(M.x + Math.cos(an) * M.r, -T + 7, M.z + Math.sin(an) * M.r); P.lineTo(p[0], p[1]); } for (let i = 24; i >= 0; i--) { const an = PI + i / 24 * PI, p = PJ(M.x + Math.cos(an) * M.r, -T, M.z + Math.sin(an) * M.r); P.lineTo(p[0], p[1]); } P.closePath(); const g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, cssc(shc(dark, -.25))); g.addColorStop(.5, cssc(dark)); g.addColorStop(1, cssc(shc(dark, -.3))); ctx.fillStyle = g; ctx.fill(P); }
  ctx.fillStyle = cssc(wood); ctx.fill(visAnilloRR(M.x, T, M.z, 0, M.r, 44)); ctx.fillStyle = 'rgba(250,246,236,.5)'; ctx.fill(visAnilloRR(M.x, T + .2, M.z, 0, M.r - 6, 44));
  ctx.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 46; i++) { const an = hsh(i, 71) * TAU, d = Math.sqrt(hsh(i, 72)) * (M.r - 8), p = PJ(M.x + Math.cos(an) * d, -T - .3, M.z + Math.sin(an) * d), s = PS(M.z); ctx.fillRect(p[0], p[1], (1 + hsh(i, 73) * 2.4) * s, (.6 + hsh(i, 74)) * s); }
  /* la masa: la pared de delante, el lomo y su brillo de huevo; respira un poco (está fermentando) */
  const h = 15 + .6 * Math.sin(t * 1.3), r0 = 62, r1 = 148;
  ctx.fillStyle = 'rgba(90,60,30,.28)'; ctx.fill(visAnilloRR(M.x + 2, T + .4, M.z - 3, r0 - 3, r1 + 4, 44), 'evenodd');
  { const P = new Path2D(); for (let i = 0; i <= 24; i++) { const an = PI + i / 24 * PI, p = PJ(M.x + Math.cos(an) * r1, -T - .5, M.z + Math.sin(an) * r1); P.lineTo(p[0], p[1]); } for (let i = 24; i >= 0; i--) { const an = PI + i / 24 * PI, p = PJ(M.x + Math.cos(an) * (r1 - 5), -T - h + 3, M.z + Math.sin(an) * (r1 - 5)); P.lineTo(p[0], p[1]); } P.closePath(); ctx.fillStyle = cssc(shc(masa, -.2)); ctx.fill(P); }
  ctx.fillStyle = cssc(shc(masa, -.08)); ctx.fill(visAnilloRR(M.x, T + h - 3, M.z, r0 + 3, r1 - 4, 48), 'evenodd'); ctx.fillStyle = cssc(masa); ctx.fill(visAnilloRR(M.x, T + h, M.z, r0 + 14, r1 - 16, 48), 'evenodd'); ctx.fillStyle = 'rgba(255,250,232,.6)'; ctx.fill(visAnilloRR(M.x - 3, T + h + .3, M.z + 6, r0 + 30, r1 - 36, 48), 'evenodd');
  /* la pared de dentro del agujero (la del fondo, que es la que se ve) */ { const P = new Path2D(); for (let i = 0; i <= 20; i++) { const an = i / 20 * PI, p = PJ(M.x + Math.cos(an) * r0, -T - .5, M.z + Math.sin(an) * r0); P.lineTo(p[0], p[1]); } for (let i = 20; i >= 0; i--) { const an = i / 20 * PI, p = PJ(M.x + Math.cos(an) * (r0 + 4), -T - h + 3, M.z + Math.sin(an) * (r0 + 4)); P.lineTo(p[0], p[1]); } P.closePath(); ctx.fillStyle = cssc(shc(masa, -.26)); ctx.fill(P); }
  /* los hoyitos donde han caído las sorpresas */ for (const [an, a] of o.hoyos || []) if (a > 0) { const p = PJ(M.x + Math.cos(an) * 105, -T - h - .3, M.z + Math.sin(an) * 105), s = PS(M.z); ctx.fillStyle = `rgba(150,110,60,${.55 * a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, 2.2 * s, 0, 0, TAU); ctx.fill(); }
  /* el rodillo, apoyado en el borde */ { const a = PJ(M.x + 96, -T - 5, M.z - 118), b = PJ(M.x + 142, -T - 5, M.z - 84), s = PS(M.z - 100); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(120,80,48)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(a[0] - 7 * s, a[1] + 3.5 * s); ctx.lineTo(b[0] + 7 * s, b[1] - 3.5 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(206,160,104)'; ctx.lineWidth = 8.5 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,210,.5)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 2 * s); ctx.lineTo(b[0], b[1] - 2 * s); ctx.stroke(); ctx.lineCap = 'butt'; } }
/* la banqueta de madera (asiento a 45 cm) y el saco de harina */
function visBanquetaRR(x, z) { const w = [132, 92, 56], d = [96, 64, 38]; { const P = visAnilloRR(x, .4, z, 0, 22, 16); ctx.fillStyle = 'rgba(40,26,24,.3)'; ctx.fill(P); }
  for (const [dx, dz] of [[-13, 11], [13, 11], [-13, -11], [13, -11]]) box3({ x0: x + dx - 2.5, x1: x + dx + 2.5, y0: -42, y1: 0, z0: z + dz - 2.5, z1: z + dz + 2.5 }, { front: d, left: d, right: d });
  box3({ x0: x - 20, x1: x + 20, y0: -45, y1: -41, z0: z - 16, z1: z + 16 }, { front: d, left: d, right: d, top: w }); }
function visSacoRR(x, z) { const p = PJ(x, 0, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgba(40,26,24,.28)'; ctx.beginPath(); ctx.ellipse(0, 0, 26 * s, 6 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(226,210,176)'; ctx.beginPath(); ctx.moveTo(-22 * s, 0); ctx.quadraticCurveTo(-27 * s, -30 * s, -17 * s, -56 * s); ctx.lineTo(-20 * s, -66 * s); ctx.lineTo(18 * s, -66 * s); ctx.lineTo(16 * s, -56 * s); ctx.quadraticCurveTo(27 * s, -30 * s, 22 * s, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(150,120,80,.35)'; ctx.fillRect(-17 * s, -58 * s, 34 * s, 2.4 * s); ctx.fillStyle = 'rgb(140,60,50)'; ctx.font = `700 ${9 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HARINA', 0, -30 * s); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(20 * s, 1 * s, 12 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* la caja de fruta: la de utilería, o un cajoncito de madera con gajos de colores y los dos brillos */
function visCajaRR(t, x, y, z, o = {}) { if (z - CAM.z < 15) return; if (typeof cajaFrutaRR === 'function') return cajaFrutaRR(t, x, y, z, o);
  const ab = clamp(o.abierta ?? 0), wd = [176, 132, 84]; box3({ x0: x - 20, x1: x + 20, y0: -(y + 18), y1: -y, z0: z - 13, z1: z + 13 }, { front: wd, left: shc(wd, -.2), right: shc(wd, -.2), top: ab > .3 ? [60, 30, 20] : shc(wd, .15) });
  if (ab > .3) { const s = PS(z); for (let i = 0; i < 8; i++) { const p = PJ(x - 15 + (i % 4) * 10, -(y + 18.4), z - 6 + (i >> 2) * 10); ctx.fillStyle = ['rgb(240,138,34)', 'rgb(208,30,46)', 'rgb(58,172,84)', 'rgb(244,198,84)'][(i + (i >> 2)) % 4]; ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); }
    if ((o.ojos ?? 0) > 0 && !o.blink) { const p = PJ(x, -(y + 19), z - 2); ctx.fillStyle = `rgba(255,252,236,${o.ojos})`; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + d * 1.6 * s, p[1], .7 * s, 1 * s, 0, 0, TAU); ctx.fill(); } } } }
/* gorra de repartidor y bigote postizo (pixel art sobre el sprite, medido con su caja real): fy = a qué altura de la cara va el bigote */
const VIS_GORRA_RR = ['...GGGGGGG....', '..GGGGGGGGG...', '.GGGgggGGGGG..', '.GGGGGGGGGGGvv', '.kkkkkkkkkkvvv'], VIS_BIGOTE_RR = ['K.........K', 'KK.KK.KK.KK', '.KKKK.KKKK.', '..KK...KK..'], VIS_PAL_RR = { G: [156, 98, 52], g: [240, 214, 120], v: [112, 66, 34], k: [96, 58, 30], K: [222, 128, 40] };
function visDisfrazRR(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell; pxArtTP(VIS_GORRA_RR, VIS_PAL_RR, C.x + (o.flip ? -1 : 1) * c * (o.gx ?? .5), C.y + c * (o.gy ?? 1), c, { flip: o.flip }); pxArtTP(VIS_BIGOTE_RR, VIS_PAL_RR, C.x + c * (o.bx ?? 0), C.y + C.h * c * (o.fy ?? .5), c * (o.bk ?? 1), {}); }
/* lo que se ve por el cristal de una puerta del horno (x0…x1, y −52…−8, pegado al frente del fogón): el fondo, la masa con su fruta y el
   resplandor de Piloto; calor 0…1. Devuelve la altura del lomo de la masa en ese tramo */
function visHornoRR(t, x0, x1, calor, o = {}) { const z = KI.RANGE.z0 - .6, a = PJ(x0 + 5, -53, z), b = PJ(x1 - 5, -7, z), w = b[0] - a[0], h = b[1] - a[1], s = PS(z), lomo = 22; ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgb(${24 + 40 * calor | 0},${14 + 16 * calor | 0},12)`); g.addColorStop(1, `rgb(${50 + 150 * calor | 0},${24 + 60 * calor | 0},${14 + 10 * calor | 0})`); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
  /* las guías de la bandeja */ ctx.fillStyle = 'rgba(0,0,0,.35)'; for (const yy of [-44, -30]) { const p = PJ(x0, yy, z); ctx.fillRect(a[0], p[1], w, 1.2 * s); }
  /* la masa: un lomo que cruza el cristal de lado a lado */ const mx = lerp(236, 250, calor), my = lerp(200, 186, calor), mz = lerp(150, 120, calor); ctx.fillStyle = `rgb(${mx | 0},${my | 0},${mz | 0})`; ctx.beginPath(); ctx.moveTo(a[0], b[1]);
  for (let i = 0; i <= 30; i++) { const xx = lerp(x0 + 5, x1 - 5, i / 30), yy = lomo + 1.2 * Math.sin(xx * .09 + 1) + (o.bulto ? o.bulto(xx) : 0), p = PJ(xx, -8 - yy, z); ctx.lineTo(p[0], p[1]); } ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill();
  { const p = PJ(0, -8 - lomo + 3, z), q = PJ(0, -8, z), gg = ctx.createLinearGradient(0, p[1], 0, q[1]); gg.addColorStop(0, 'rgba(255,250,220,.35)'); gg.addColorStop(.4, 'rgba(255,250,220,0)'); gg.addColorStop(1, 'rgba(120,60,20,.4)'); ctx.fillStyle = gg; ctx.fillRect(a[0], p[1] - 2 * s, w, q[1] - p[1] + 2 * s); }
  /* la fruta escarchada, encima */ for (let xx = Math.ceil(x0 / 23) * 23; xx < x1; xx += 23) { const k = ((Math.round(xx / 23) % 4) + 4) % 4, p = PJ(xx + 6, -8 - lomo - 1.2 * Math.sin((xx + 6) * .09 + 1) - (o.bulto ? o.bulto(xx + 6) : 0) + 1, z); ctx.fillStyle = ['rgb(232,128,30)', 'rgb(204,30,46)', 'rgb(236,196,84)', 'rgb(56,164,82)'][k]; ctx.beginPath(); if (k % 2) ctx.arc(p[0], p[1] - 2.6 * s, 3.4 * s, 0, TAU); else ctx.ellipse(p[0], p[1] - 1.6 * s, 6 * s, 2.6 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(p[0] - 1.6 * s, p[1] - 4.4 * s, 1.2 * s, 1 * s); }
  if (o.dentro) o.dentro(z, s);
  /* el cristal: dos reflejos al bies */ ctx.fillStyle = 'rgba(255,255,255,.07)'; for (const u of [.18, .62]) { ctx.beginPath(); ctx.moveTo(a[0] + w * u, a[1]); ctx.lineTo(a[0] + w * (u + .1), a[1]); ctx.lineTo(a[0] + w * (u - .06), b[1]); ctx.lineTo(a[0] + w * (u - .16), b[1]); ctx.closePath(); ctx.fill(); }
  ctx.restore(); return lomo; }
function sceneVisperaRR(t) { T_TP = t; SOL.on = 0; const S = RRVIS, P = VIS_RR, M = P.MESA, PIL = P.PIL, enHorno = t >= S.horno, enPuerta = t >= S.timbre + 1.05 && t < S.nopedido || win(t, S.gratis, S.gratis2);
  /* Piloto: asiente con una llamarada */ const llama = Math.sin(seg(t, S.llama + .1, S.llama + 1.2) * PI), asiente = t > S.llama && t < S.llama + 1.3 ? Math.sin((t - S.llama) * 9) * 1.4 * (1 - seg(t, S.llama, S.llama + 1.3)) : 0;
  /* las dos sorpresas: Rosa las echa a la masa (la figurita, blanca; el haba) */
  const uF = seg(t, S.figurita + 1.0, S.figurita + 1.55), uH = seg(t, S.haba + 1.0, S.haba + 1.55), hoyF = [PI * .93, clamp((t - S.figurita - 1.55) * 3) * (1 - seg(t, S.haba + 3.4, S.lasdos + 1.4))], hoyH = [PI * 1.2, clamp((t - S.haba - 1.55) * 3) * (1 - seg(t, S.lasdos + .5, S.lasdos + 2.5))];
  /* la puerta de servicio y los repartidores */ const door = t2 => { let a = 0; for (const [t0, k] of [[S.timbre + .9, 1.25], [S.gratisE + .1, 1.0]]) { const d = t2 - t0; if (d > 0 && d < 5) a += k * (d < 1.0 ? sm(d / .35) : Math.exp(-(d - 1) * 1.8) * (.75 + .25 * Math.cos((d - 1) * 6))); } return clamp(a, 0, 1.3); };
  const entra = sm(seg(t, S.timbre + 1.0, S.reparto - .1)), fuera = t > S.gratisE + .2, tx = lerp(604, P.tit[0], entra), tz = lerp(905, P.tit[1], entra), ox = lerp(650, P.por[0], sm(seg(t, S.timbre + 1.3, S.reparto + .4))), oz = lerp(915, P.por[1], sm(seg(t, S.timbre + 1.3, S.reparto + .4)));
  /* la caja: en el suelo delante de Titular; después, en la banqueta; se abre sola y algo mira entre dos guindas */
  const cajaAqui = t >= S.gratis2, abierta = sm(seg(t, S.caja + .3, S.caja + 1.3)), ojos = t > S.caja + 1.75 && t < S.nomiranE - .15 ? 1 : 0, guino = win(t, S.caja + 2.25, S.caja + 2.4) || win(t, S.guindaE + .1, S.guindaE + .25) || win(t, S.nomiran + 1.2, S.nomiran + 1.34);
  /* quién salta y quién mira adónde */ const bote = (t0, n = 2, h = 8) => t > t0 && t < t0 + n * .32 ? Math.abs(Math.sin((t - t0) / .32 * PI)) * h : 0, amasa = (ph) => t < S.timbre ? Math.max(0, Math.sin(t * 5 + ph)) * 2.2 : 0, aPuerta = t > S.timbre + .25 && t < S.gratis2 + .4;
  const fRosa = { happy: win(t, S.dos, S.dosE) || win(t, S.reinas, S.timbre), blink: blinkAt(t, 5) }, fTeo = { happy: t < S.timbre || t > S.gratis2 - .1, wide: win(t, S.timbre + .2, S.reparto) }, fPipa = { happy: t < S.timbre, wide: win(t, S.caja + 1.8, S.nomiranE) }, fTito = { wide: win(t, S.lasdos, S.lasdosE + .3), happy: win(t, S.reinas, S.timbre) };
  /* el horno: la puerta se cierra, sube el fuego lento y una sombra diminuta se hunde en la masa */
  const th = t - S.horno, cierra = sm(seg(th, .4, .8)), calor = seg(th, .7, 2.6) * .8, hx = lerp(338, 312, sm(seg(th, 1.5, 2.5))), hunde = sm(seg(th, 2.6, 3.4)), sale = sm(seg(th, 1.25, 1.6)), K = { x: hx, y: 8 + 22 + 1.2 * Math.sin(hx * .09 + 1) - 2 - 15.5 * hunde - (1 - sale) * 17 + (th > 1.5 && th < 2.5 ? Math.abs(Math.sin((th - 1.5) * PI * 3)) * 1.6 : 0), z: KI.RANGE.z0 - .7 };
  /* los planos */
  const wide = cEnc(-150, 262, 1.72, -70, 70, -170, -215), wide2 = cEnc(-60, 262, 1.6, -70, 70, -170, -215), teoC = cuTP('teo', P.teo[0], P.teo[1], 1.0, { d: 190, dx: -30 }), teoM = cEnc(215, 300, 2.3, -62, 60, -90, -190), rosaC = cuTP('rosa', P.rosa[0], P.rosa[1], 1.15, { d: 190, dx: 82 }), rosaMesa = cEnc(0, 300, 2.42, -64, 60, -100, -188),
    pipaC = cEnc(-488, 382, 6.4, -48, 56, 102, -92), pipaC2 = cEnc(-432, 385, 8, -50, 50, 105, -90), titoC = cEnc(-626, 376, 6.4, -46, 56, 96, -90), pilC = cEnc(PIL[0] + 14, PIL[2], 10, PIL[1], 20, 600, -46),
    puerta = cEnc(634, 840, 3.5, -58, 70, 572, -104), porC = cuTP('portada', P.por[0], P.por[1], .82, { d: 268, dx: -24 }), titC = cuTP('titular', P.tit[0], P.tit[1], .85, { d: 250, dx: 16 }),
    cajaC = cEnc(P.BANQ[0], P.BANQ[1], 13.5, -60, 24, P.BANQ[1] - 200, -106), pipaCaja = pipaC, titoCaja = titoC, horno0 = cEnc(232, 700, 3.4, -46, 20, 572, -64), horno1 = cEnc(296, 700, 8.6, -31, 0, 572, -40);
  camSet(planoTP(t, [[S.A, t2 => iniKeysRR(t2, [[S.A, push(wide, .93)], [S.masa, wide]])], [S.masa, teoM], [S.piloto, rosaC], [S.llama, t2 => iniKeysRR(t2, [[S.llama, pilC], [S.sorpresa, push(pilC, 1.08)]])], [S.sorpresa, pipaC], [S.dos, rosaC],
    [S.figurita, t2 => iniKeysRR(t2, [[S.figurita, rosaMesa], [S.habaE, push(rosaMesa, 1.07)]])], [S.lasdos, titoC], [S.reinas, teoC], [S.cumple, pipaC], [S.siete, pipaC2], [S.timbre, wide2], [S.timbre + 1.05, puerta], [S.admirador, porC], [S.nopedido, rosaC], [S.gratis, titC], [S.gratis2, teoM], [S.casitodo, rosaC],
    [S.caja, t2 => iniKeysRR(t2, [[S.caja, cajaC], [S.guinda, push(cajaC, 1.12)]])], [S.guinda, pipaCaja], [S.nomiran, titoCaja], [S.horno, t2 => iniKeysRR(t2, [[S.horno + 1.0, horno0], [S.horno + 2.1, horno1], [S.END, push(horno1, 1.06)]])]]));
  fill('#aab0b8');
  drawCocina(t, { burner: () => .25, door, clock: () => [6, (t - S.A) * .5], power: () => ({ fire: .35, hood: .6, s1: 1, s2: 1, p0: 1, p1: 1, p2: 1 }), items: put_ => {
    /* el horno: las cuatro puertas del fogón; por el cristal, la masa (desde que entra) */
    if (enHorno) { put_(KI.RANGE.z0 - .2, () => { for (let k = 0; k < 4; k++) { const x0 = -360 + k * 190; if (k < 3) visHornoRR(t, x0, x0 + 150, calor); else visHornoRR(t, x0, x0 + 150, calor, { bulto: xx => 2.2 * hunde * (1 - seg(th, 3.3, 4.2)) * Math.exp(-((xx - hx) ** 2) / 60), dentro: () => { if (sale > 0 && hunde < 1) { const yc = PJ(0, -(K.y + 2.2 * hunde), K.z)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-1e4, -1e4, 2e4, 1e4 + PJ(0, -(8 + 22 + 1.2 * Math.sin(hx * .09 + 1) - .5), K.z)[1]); ctx.clip(); cajSombraRR(K.x, K.y, K.z, { col: 'rgb(16,8,8)' }); ctx.restore(); } } }); }
        /* la puerta de la cuarta, que se cierra (¡clonc!) */ if (cierra < 1) { const H4 = P.H4, an = (1 - cierra) * 1.15, yT = -6 - 54 * Math.cos(an), zT = KI.RANGE.z0 - 1 - 54 * Math.sin(an), Q = poly3([[H4.x0, -6, KI.RANGE.z0 - 1], [H4.x1, -6, KI.RANGE.z0 - 1], [H4.x1, yT, zT], [H4.x0, yT, zT]]); if (Q) { ctx.fillStyle = 'rgb(186,190,198)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(60,64,72,.8)'; ctx.lineWidth = 1; ctx.stroke(Q); } const G = poly3([[H4.x0 + 8, -6 - 6 * Math.cos(an), KI.RANGE.z0 - 1.2 - 6 * Math.sin(an)], [H4.x1 - 8, -6 - 6 * Math.cos(an), KI.RANGE.z0 - 1.2 - 6 * Math.sin(an)], [H4.x1 - 8, -6 - 48 * Math.cos(an), KI.RANGE.z0 - 1.2 - 48 * Math.sin(an)], [H4.x0 + 8, -6 - 48 * Math.cos(an), KI.RANGE.z0 - 1.2 - 48 * Math.sin(an)]]); if (G) { ctx.fillStyle = 'rgba(52,54,62,.92)'; ctx.fill(G); } } }); }
    /* Piloto, en su ventanita de latón */ put_(PIL[2] - 1, () => { if (typeof pilotoOC === 'function') pilotoOC(t, PIL[0], PIL[1] + asiente, PIL[2], { ojos: true, k: enHorno ? .55 + .45 * calor : .5 + .5 * llama, happy: llama > .2 || (enHorno && th < 1.4), blink: blinkAt(t, 12) || (enHorno && win(th, 3.5, 3.65)) }); const q = PJ(PIL[0], PIL[1], PIL[2]), s = PS(PIL[2]); LGT(q[0], q[1], 90 * s * Math.min(1, 1.6 / s), '120,170,255', .22 + .4 * llama + (enHorno ? .25 * calor : 0)); });
    /* la mesa de amasar con los tres metros de masa, la banqueta, el saco */
    if (!enHorno) put_(M.z - M.r, () => visMesaRR(t, { hoyos: [hoyF, hoyH] }));
    put_(P.BANQ[1] - 16, () => { visBanquetaRR(P.BANQ[0], P.BANQ[1]); if (cajaAqui) visCajaRR(t, P.BANQ[0], 45, P.BANQ[1], { abierta, ojos, blink: guino }); });
    put_(P.SACO[1] - 2, () => visSacoRR(...P.SACO));
    /* las sorpresas en el aire */ if (uF > 0 && uF < 1) { const q = iniArcoRR([P.rosa[0] + 40, 62, P.rosa[1] - 8], [M.x + Math.cos(hoyF[0]) * 105, M.top + 15, M.z + Math.sin(hoyF[0]) * 105], uF, 34); put_(q[2] - 1, () => { const p = PJ(q[0], -q[1], q[2]), s = PS(q[2]); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(p[0] - 1.6 * s, p[1] - 6 * s, 3.2 * s, 6 * s); ctx.fillStyle = 'rgb(90,120,200)'; ctx.fillRect(p[0] - 1.6 * s, p[1] - 3.4 * s, 3.2 * s, 2 * s); ctx.fillStyle = 'rgb(240,200,80)'; ctx.fillRect(p[0] - 1.2 * s, p[1] - 7.4 * s, 2.4 * s, 1.4 * s); }); }
    if (uH > 0 && uH < 1) { const q = iniArcoRR([P.rosa[0] + 40, 62, P.rosa[1] - 8], [M.x + Math.cos(hoyH[0]) * 105, M.top + 15, M.z + Math.sin(hoyH[0]) * 105], uH, 34); put_(q[2] - 1, () => { if (typeof habaRR === 'function') habaRR(q[0], q[1], q[2], 2.2, { rot: uH * 9 }); else { const p = PJ(q[0], -q[1], q[2]), s = PS(q[2]); ctx.fillStyle = 'rgb(196,150,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3.4 * s, 2.2 * s, uH * 9, 0, TAU); ctx.fill(); } }); }
    /* Rosa y Teo, a los lados de la mesa; Pipa y Tito, delante */
    if (!enHorno) { vecTP(put_, t, 'rosa', fRosa, ...P.rosa, { flip: false, y: amasa(0) + (uF > 0 && uF < .4 || uH > 0 && uH < .4 ? 4 : 0) }); vecTP(put_, t, 'teo', fTeo, ...P.teo, { flip: !aPuerta, y: amasa(2) + bote(S.gratis2 + .05, 3, 10) + bote(S.masa + .1, 1, 5) });
      vecTP(put_, t, 'pipa', fPipa, ...P.pipa, { flip: t > S.caja - 1, y: bote(S.siete + .1, 4, 10) + bote(S.cumple + .2, 1, 6) + bote(S.sorpresa, 1, 5) }); vecTP(put_, t, 'tito', fTito, ...P.tito, { flip: false, y: bote(S.lasdos, 1, 5) }); }
    /* Titular y Portada, de repartidores (con gorra y bigote postizo), por la puerta de servicio */
    if (t > S.timbre + .95 && !fuera) { const fT = { talk: hablaTP('titular', t), blink: blinkAt(t, 21), ...(entra > 0 && entra < 1 ? andarTP(t, .16) : {}) }, fO = { talk: hablaTP('portada', t), blink: blinkAt(t, 22) };
      vecTP(put_, t, 'titular', fT, tx, tz, { flip: true, after: () => visDisfrazRR('titular', fT, tx, 0, tz, { flip: true, fy: .56, gy: 1.4 }) }); vecTP(put_, t, 'portada', fO, ox, oz, { flip: true, after: () => visDisfrazRR('portada', fO, ox, 0, oz, { flip: true, fy: .64, gy: 1.6 }) });
      put_(tz - 40, () => visCajaRR(t, tx + 46, 0, tz - 34, { abierta: 0 })); }
  }, fx: () => { if (enHorno && sale > 0 && hunde < .93) cajBrillosRR(t, K.x, K.y, K.z, { a: sale * (1 - sm(seg(hunde, .55, .93))), mira: th < 2.2 ? -.6 : 0, blink: win(th, 2.45, 2.57), oro: .9 }); } });
  if (win(t, S.timbre + .15, S.timbre + 1.05)) onomaGO(t, S.timbre + .15, '¡DING, DONG!', .7, .3, '255,226,120');
  if (enHorno && win(th, .75, 1.6)) onomaGO(t, S.horno + .75, '¡CLONC!', .62, .3, '214,220,232');
  postFx(t, { tone: [255, 240, 224], vig: .5 }); iniFadesRR(t, S, .8, .8); }

/* =====================================================================
   EL BANDO · miércoles 6 de enero, 16:30, la Gala del Roscón en la Plaza Mayor
   A la derecha, el corro de sillitas (Bruno se levanta, Tito se sienta); en el atril, Severino (a su izquierda, para que el pie del
   atril no le cruce la esfera) con Don Próspero al otro lado y Tito delante; la mesa del roscón a la izquierda con Don Tarifa y los
   vecinos; el Conde en su caño. Ramiro llega de gala por delante de la fuente y Rosa se le acerca. La escena siguiente sigue aquí: no funde.
   ===================================================================== */
const BAN_RR = { SIL: [[1202.7, 642.1], [1121.3, 660.4], [1097.3, 598], [1178.7, 579.6]], bruno: [1345, 552], cle: [1480, 650], sev: [398, 716], pro: [640, 722], tito: [200, 640], conde0: [215, 925], conde: [380, 930], ram0: [-420, 740], ram: [60, 760], rosa0: [-430, 540], rosa: [-70, 752],
  GENTE: [['tarifa', -620, 860], ['teo', -250, 470], ['lina', -880, 660], ['fermin', -1000, 560], ['beige', -1140, 520], ['tetera', -1300, 800], ['anselmo', -1420, 560], ['valeria', 720, 900], ['hortensia', 800, 840], ['botones', 1900, 640]] };
function sceneBandoRR(t) { T_TP = t; SOL.on = 0; const S = RRBAN, P = BAN_RR, [SVX, SVZ] = P.sev, [PRX, PRZ] = P.pro, S3 = P.SIL[3];
  /* el juego de las sillas: Bruno se levanta un segundo y Tito, que rondaba el corro, se sienta de un salto */
  const lev = seg(t, S.sillas + .5, S.sillas + 1.0), br = lev < 1 ? iniArcoRR([S3[0], 26, S3[1] - 14], [P.bruno[0], 0, P.bruno[1]], sm(lev), 16) : [P.bruno[0], 0, P.bruno[1]], sal = seg(t, S.sillas + 1.25, S.sillas + 1.8), enSilla = sal >= 1 && t < S.gala - .1;
  /* Tito: ronda, salta a la sillita; luego escucha delante del atril y, tras el segundo «Doy fe», sale corriendo hacia la mesa del roscón */
  let TT, tSalta = 0; if (t < S.sillas + 1.25) { const a = -.5 + (t - S.sillas) * .5; TT = { x: 1150 + Math.cos(a) * 128, z: 612 + Math.sin(a) * 60, y: 0, mueve: true, dir: -1 }; }
  else if (sal < 1) { const q = iniArcoRR([1150 + Math.cos(.125) * 128, 0, 612 + Math.sin(.125) * 60], [S3[0], 26, S3[1] - 14], sm(sal), 30); TT = { x: q[0], y: q[1], z: q[2], mueve: false }; tSalta = 1; }
  else if (enSilla) TT = { x: S3[0], y: 26 + (t > S.sevilla && t < S.sevillaE ? Math.abs(Math.sin(t * 9)) * 5 : 0), z: S3[1] - 14, mueve: false };
  else TT = t < S.elbando ? null : rutaCB(t, [[S.fe2E + .2, ...P.tito], [S.fe2E + 2.4, -420, 480], [S.fe2E + 6, -880, 455]]);
  /* Ramiro llega de gala (viene de la mesa del roscón, por delante de la fuente) y Rosa se le acerca; al final se van juntos hacia la mesa */
  const R = rutaCB(t, [[S.fe2 + .1, ...P.ram0], [S.agitada - .15, ...P.ram], [S.cuacE + .3, ...P.ram], [S.END + 2.6, P.ram[0] - 380, P.ram[1] - 110]]), RO = rutaCB(t, [[S.agitada + .4, ...P.rosa0], [S.elegante - .35, ...P.rosa], [S.cuacE + .3, ...P.rosa], [S.END + 2.6, P.rosa[0] - 380, P.rosa[1] - 150]]);
  /* el Conde: en el pretil, mirando el bando; después de servir se vuelve a su caño (donde lo encuentra la escena siguiente) */ const CO = rutaCB(t, [[S.elegante - .3, ...P.conde0], [S.cuac - .1, ...P.conde]]);
  /* el segundero de Severino va a saltos (es el mismo reloj que se para en la escena siguiente) */ const aS = t - RRROY.paran, angS = Math.floor(aS) * TAU / 60 + .05 * Math.exp(-((aS % 1 + 1) % 1) * 14);
  const senala = sm(seg(t, S.corona + .9, S.corona + 1.4)) * (1 - sm(seg(t, S.reyes, S.reyes + .5))), ins = pulsoTP(t, S.ruedecita, S.reyes - .04, .22, .18), vit = win(t, S.gala + .3, S.elbando) || win(t, S.feE, S.sombrero + .4);
  /* los planos */
  const pan0 = cEnc(-380, 760, .95, -160, 40, -200, -180), pan1 = cEnc(820, 760, .95, -160, 40, -200, -180), corro = cEnc(1310, 612, 2.9, -44, 60, 250, -112), titoS = cuTP('tito', S3[0], S3[1] - 14, .95, { y: 26, d: 280, dx: 62 }), bruC = cuTP('bruno', ...P.bruno, .95, { d: 270, dx: 45 }), cleC = cuTP('clemencia', ...P.cle, .85, { d: 290, dx: -20 }),
    proC = cEnc(770, PRZ, 3.2, -95, 30, PRZ - 330, -110), atril3 = cEnc(520, 716, 2.3, -84, 60, 380, -104), sevM = cuTP('severino', SVX, SVZ, .56, { d: 300, dx: 82, cy: 14 }), sevC = cuTP('severino', SVX, SVZ, .86, { d: 290, cy: 8 }), sevCU = cuTP('severino', SVX, SVZ, 1.0, { d: 270, dx: 25, cy: 10 }),
    torre = iniCamRR(SVX, SVZ, 1.8, -55, 268, 100, 500, -20, 330), titoC = iniCamRR(P.tito[0], P.tito[1], 4.35, -36, 60, 0, 370, -46, 60), titoSev = cEnc(330, 684, 3.4, -58, 50, 340, -82), coronaX = cuTP('severino', SVX, SVZ, 2.2, { d: 260, y: 44, cy: -6 }),
    fuente = cEnc(150, 790, 1.9, -60, 90, 250, -120), sigue = t2 => { const q = rutaCB(t2, [[S.fe2 + .1, ...P.ram0], [S.agitada - .15, ...P.ram]]); return cuTP('ramiroGala', q.x + 36, q.z, .55, { d: 260 }); }, barra = cEnc(100, 860, 2.4, -72, 50, 480, -96),
    ramC = cuTP('ramiroGala', ...P.ram, 1.0, { d: 150 }), ramC2 = cuTP('ramiroGala', ...P.ram, 1.3, { d: 150, dx: 6 }), dos = cEnc(-5, 756, 3.9, -44, 50, 440, -84), dos2 = cEnc(-5, 750, 2.6, -52, 60, 380, -100);
  camSet(planoTP(t, [[S.A, t2 => iniKeysRR(t2, [[S.A + .3, pan0], [S.sillas - .2, pan1]])], [S.sillas, corro], [S.sevilla, titoS], [S.segundo, bruC], [S.regla, cleC], [S.gala, proC], [S.elbando, atril3], [S.bando, sevM], [S.reinara, t2 => iniKeysRR(t2, [[S.reinara, sevC], [S.doce, push(sevC, 1.08)]])],
    [S.doce, t2 => iniKeysRR(t2, [[S.doce, torre], [S.fe, iniPushRR(torre, 1.05)]])], [S.fe, sevCU], [S.sombrero, proC], [S.cuerda, titoC], [S.corona, t2 => iniKeysRR(t2, [[S.corona + .9, sevC], [S.ruedecita, coronaX]])], [S.reyes, titoC], [S.llevamos, t2 => iniKeysRR(t2, [[S.llevamos, titoSev], [S.fe2, push(titoSev, 1.07)]])], [S.fe2, sevCU],
    [S.gala2, fuente], [S.gala2 + 1.15, sigue], [S.agitada, barra], [S.estanque, ramC], [S.elegante, dos], [S.cuac, ramC2], [S.cuacE + .3, t2 => iniKeysRR(t2, [[S.cuacE + .3, dos2], [S.END, push(dos2, .95)]])]]));
  fill('#000');
  plazaRR(t, { dia: 'gala', kiosco: typeof lolaKioscoCB === 'function' ? () => lolaKioscoCB(t, { happy: true }) : undefined, items: put_ => {
    /* el corro: Pipa sentada, Bruno, Clemencia que arbitra */
    { const s2 = P.SIL[2]; vecTP(put_, t, 'pipa', { happy: true }, s2[0], s2[1] - 14, { y: 26 + (win(t, S.sillas + 1.7, S.sevillaE) ? Math.abs(Math.sin(t * 8)) * 3 : 0), zs: s2[1] - 14.5, flip: false }); }
    vecTP(put_, t, 'bruno', { sad: t > S.sillas + 1.8 && t < S.gala, wide: win(t, S.sillas + 1.3, S.sillas + 2.2), happy: t >= S.gala, ...(lev > 0 && lev < 1 ? andarTP(t, .12) : {}) }, br[0], br[2], { y: br[1] + (t > S.segundo && t < S.segundoE ? Math.abs(Math.sin(t * 12)) * 5 : 0), zs: lev < .3 ? S3[1] - 14.5 : undefined, flip: t > S.sillas + 1.3 });
    vecTP(put_, t, 'clemencia', { happy: true }, ...P.cle, { flip: true });
    /* Tito */ if (TT) { const corre = TT.mueve && t > S.elbando; vecTP(put_, t, 'tito', { happy: t < S.gala || win(t, S.llevamos + 1.2, S.fe2E + 6), wide: win(t, S.reyes - .1, S.llevamos + 1.2), ...(TT.mueve ? andarTP(t, corre ? .1 : .14) : {}) }, TT.x, TT.z, { y: (TT.y ?? 0) + (t > S.reyes && t < S.reyes + .5 ? Math.abs(Math.sin((t - S.reyes) * 12)) * 6 : 0), zs: enSilla || tSalta ? S3[1] - 14.6 : undefined, flip: TT.mueve ? TT.dir < 0 : enSilla }); }
    /* el atril: Severino lee (con su segundero), Próspero preside */
    const fS = { card: win(t, S.bando - .1, S.bandoE) || win(t, S.fe - .1, S.feE + .3) || win(t, S.fe2 - .1, S.fe2E + .2), happy: win(t, S.llevamos, S.fe2), blink: blinkAt(t, 14) }, flipS = t > S.cuerda - .3 && t < S.fe2E + .4;
    vecTP(put_, t, 'severino', fS, SVX, SVZ, { flip: flipS, y: senala * 3, after: () => { if (typeof roySegunderoRR === 'function') roySegunderoRR(fS, SVX, senala * 3, SVZ, angS, { flip: flipS });
      /* un destello en su corona cuando la enseña */ if (senala > .05) { const C = coronaTP('severino', fS, SVX, senala * 3, SVZ, {}), u = (t * 1.6) % 1, cx = C.x, cy = C.y + C.cell * 2.5, r = C.cell * (1.2 + 2.2 * u); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = senala * Math.sin(u * PI); ctx.fillStyle = 'rgb(255,250,220)'; ctx.fillRect(cx - r, cy - C.cell * .3, 2 * r, C.cell * .6); ctx.fillRect(cx - C.cell * .3, cy - r, C.cell * .6, 2 * r); ctx.restore(); T0(); } } });
    vecTP(put_, t, 'prospero', { sash: true, happy: true }, PRX, PRZ, { flip: !win(t, S.gala - .2, S.galaE + .2), y: (t > S.gala && t < S.galaE ? Math.abs(Math.sin(t * 10)) * 7 : 0) + (t > S.sombrero && t < S.sombreroE ? Math.abs(Math.sin(t * 9)) * 4 : 0) });
    /* el Conde */ vecTP(put_, t, 'conde', { bares: 60, fizz: 1, ph: Math.floor(t * 6) % 4, happy: win(t, S.gala2 + 1.2, S.elegante), lever: Math.sin(clamp((t - S.estanqueE + .2) / .8) * PI) * .6, ...(CO.mueve ? andarTP(t, .22) : {}) }, CO.x, CO.z, { flip: t > S.gala2 && t < S.elegante - .3 });
    /* Ramiro, de gala, y Rosa */
    if (t > S.fe2) { const fR = { feet: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1) || win(t, S.cuac - .5, S.cuac), blush: t > S.eleganteE - .3, ...(R.mueve ? waddle(t) : {}) }, flipR = R.mueve ? R.dir < 0 : t > S.elegante - .2;
      vecTP(put_, t, 'ramiroGala', fR, R.x, R.z, { who: 'ramiro', flip: flipR, after: () => posMark('ramiro', R.x, 0, R.z, ALTO.ramiro ?? 46) }); }
    vecTP(put_, t, 'rosa', { happy: t > S.agitada, blush: t > S.elegante - .2, ...(RO.mueve ? andarTP(t, .2) : {}) }, RO.x, RO.z, { flip: RO.mueve ? RO.dir < 0 : false });
    /* los vecinos */ for (const [id, x, z] of P.GENTE) vecTP(put_, t, id, { happy: true }, x, z, { flip: x > 300, y: vit ? Math.max(0, Math.sin(t * 9 + x * .01)) * 8 : 0 });
  } });
  if (ins > 0 && typeof insertoCoronaRR === 'function') insertoCoronaRR(t, ins, { full: true, giro: (t - S.ruedecita) * 1.4 });
  if (win(t, S.sillas + 1.75, S.sillas + 2.5)) onomaGO(t, S.sillas + 1.75, '¡ZAS!', .5, .3, '255,226,120');
  postFx(t, { tone: [255, 238, 216], vig: .45 }); iniFadesRR(t, S, .8, 0); }
