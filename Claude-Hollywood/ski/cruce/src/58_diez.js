/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · 6 · LAS DIEZ (SKDIE) y LA TARJETA FINAL (SKFIN) · DC5 (prefijo die)
   sceneDiezSK (SKDIE, 488,2–539,2):
     EL BAR TEQUILA A LAS DIEZ (barCR, cine negro), rodado como el final de «Panorama para mordisquear»: el reloj parado a las diez; la barra
       con Ramiro en su taburete, Tequila en la otra punta secando un vaso, y en el taburete de al lado, vacío, un charco que gotea. Mientras
       Tequila narra («Dejó un charco, un clavel mordido y una torrija sin pagar…»), la cámara sube del charco a la barra: allí están, en fila,
       como pruebas de A.G.U.A., el clavel mordido (lo único en color) y el plato de la torrija. «Un vaso. Con gas.»: Tequila desliza el vaso
       por toda la barra, y el vaso, para no tocar el clavel, LO RODEA (una curva, como la hoja de Ganga en la plaza) y se para justo delante
       del pico. El plano de arriba enseña el rastro mojado: una curva. «...Curva.» Ramiro, con el vaso, se baja el ala del sombrero y cierra
       los ojos: es lo más cerca que está de sonreír.
     REJILLA, LA PLANTA TREINTA (oficinaCR): la Torre de noche con una sola ventana encendida; dentro, el SKI gris con corbata (grisBecarioCR)
       ficha en el reloj (CLAC), va a la máquina de café a la pata coja y vuelve con el vaso a su mesa de becario, a teclear con la mano que
       tiene. «Plantilla: uno. Rendimiento: bajo. Quejas: ninguna.» «...Empleado del mes.»: su foto entra en el cartel de la pared, y el
       inserto del cartel, con la estrella que se pega.
     LA CAÍDA ENTRE DOS MUNDOS (tunelMundosSK): SKI cae dando vueltas, con Brusca y Pliego; «Tres palizas. Apúntalas.» «El orgullo no es una
       pieza.» Y a negro.
   sceneFinSK (SKFIN, 539,2–554,9): la tarjeta de KC2 (utiTarjetaCR: la piedra tallada, ÉTER: NO CONSTA · No se anota. y el sello COMPULSADO)
     y los créditos, como los de la serie (../cap4/src/58_queda.js): la máscara, «Las desventuras de SKI», «Especial · El hombre de la espada
     barata», el reparto nuevo y, en los agradecimientos, a Ramiro Lagos y a los vecinos de Almagre (Ramiro se toca el ala del sombrero).
   dieTiemposSK(): los instantes para la música ({ SKDIE: {…}, SKFIN: {…} }, las claves `die` y `fin` de mcTiemposCR).
   Todo es función de t; nada guarda estado salvo lo horneado.
   ===================================================================== */
/* ---------- ayudas ---------- */
const DIE_X_CR = {};   /* lo horneado y apuntado en la carga (la cámara de la Torre, Ramiro de los créditos) */
const dieSegCR = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, nombre, empuje], …] → { n, a, b, k, u } */
function dieCorteCR(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6; return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, u: dieSegCR(t, a, b) }; }
/* una cámara (cEnc de 7 números o de lado, de 8) como objeto de camSet */
const dieEncCR = c => c.length > 7 ? cEncXCR(...c) : cEnc(...c);
const dieMezclaCR = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: lerp(a.zoom, b.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* pone la cámara del plano P (C[nombre] es [cEnc…] o una función de u que devuelve un objeto de camSet) con un empuje lento hasta el corte */
function dieCamCR(P, C) { const c0 = C[P.n], c = typeof c0 === 'function' ? c0(sm(P.u)) : dieEncCR(c0), k = lerp(1, P.k, sm(P.u)); camSet({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }); }
/* repinta f() (en color, en el acto) recortando las cajas del mundo ([x0, x1, y0, y1, z], y = altura) de quien, gris, le queda delante a la profundidad z */
function dieSinCR(cajas, z, f) { const L = (cajas || []).filter(c => c && c[4] < z - .5 && c[4] - CAM.z >= 15);
  ctx.save(); if (L.length) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, H);
    for (const [x0, x1, y0, y1, zz] of L) { const a = toPx(PJ(x0, -y1, zz)), b = toPx(PJ(x1, -y0, zz)); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.clip('evenodd'); T0(); }
  try { f(); } finally { ctx.restore(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
/* ¿está hablando `who` en t? (con su bocadillo escribiéndose o abierto) */
const dieHablaCR = (who, t) => DLG.some(d => d.who === who && t >= d.t && t < (d.end ?? d.t + 2));

/* =====================================================================
   1 · EL BAR TEQUILA A LAS DIEZ
   ===================================================================== */
/* LA PUESTA: Ramiro en su taburete (el de en medio, como siempre); el de su derecha, vacío, con el charco; Tequila en la otra punta de la barra
   (x 190, donde salta para servir en «Panorama»), secando el vaso que luego desliza. EN LA BARRA (a 100 de alto, z 680…730), como pruebas: el
   clavel mordido, tumbado en el carril del vaso, y el plato con la torrija a medias, al lado del sitio de Tequila. EL VASO sale de x 172 y
   se para en x 2, delante del pico (lo mismo que en «Panorama»), pero rodea el clavel por detrás: z 690 → 716 → 690. */
const DIE_BAR_CR = { RAM: [-20, 62, 640], TAB: [130, 62, 640], TEQ: [190, 790], TEQY: 84, BY: 100, VZ: 690, DE: 172, A: 2, ROD: 26, CLAVEL: [90, 690], PLATO: [226, 698] };
/* el vaso por la barra: p (0…1, frena solo) → [x, z] en el carril, rodeando el clavel */
function dieCarrilCR(p) { const Q = DIE_BAR_CR, x = lerp(Q.DE, Q.A, p), b = Math.sin(PI * clamp(p)); return [x, Q.VZ + Q.ROD * b * b * (3 - 2 * b)]; }
function dieVasoCR(t) { const S = SKDIE, u = dieSegCR(t, S.desliza, S.para), p = 1 - Math.pow(1 - u, 2.3); return { p, u, P: dieCarrilCR(p) }; }
/* el rastro mojado del vaso en la barra (en gris, con el decorado): del sitio de Tequila hasta donde va el vaso; se seca despacio */
function dieRastroCR(put_, t) { const S = SKDIE, Q = DIE_BAR_CR, V = dieVasoCR(t); if (V.u <= 0) return; const seca = clamp(1 - (t - (S.sonrie + 1.5)) / 4); if (seca <= 0) return;
  put_(Q.VZ - 11, () => { if (Q.VZ - CAM.z < 20) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const n = 40, y = Q.BY + .05;
    for (const [a, w] of [[.22, 3.4], [.55, 1.2]]) { ctx.strokeStyle = `rgba(232,240,248,${a * seca})`; ctx.lineWidth = Math.max(.8 / U, w * PS(Q.VZ)); ctx.beginPath();
      for (let i = 0; i <= n; i++) { const q = dieCarrilCR(V.p * i / n), p = PJ(q[0] + (i === n ? 3.5 : 0), -y, q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    /* unas gotas sueltas a los lados del rastro */ ctx.fillStyle = `rgba(236,242,250,${.45 * seca})`; for (let i = 0; i < 9; i++) { const pp = (i + .5) / 9; if (pp > V.p) break; const q = dieCarrilCR(pp), p = PJ(q[0] + (hsh(i, 3) - .5) * 4, -y, q[1] + (hsh(i, 4) - .5) * 8), r = (.6 + hsh(i, 5)) * PS(Q.VZ); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.4, r * .5, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }); }
/* LOS PLANOS DEL BAR (los de «Panorama» y los de CAM_CR; la caja de Ramiro, para que lo de color no le pase por delante) */
const DIE_BAR_CAM_CR = {
  reloj: [20, 960, 8.4, -262, 0, 700, -230],
  general: [40, 720, 3.0, -116, 110, 150, -125],
  charco: u => dieMezclaCR(cEnc(130, 640, 8, -52, 0, 440, -128), cEnc(150, 700, 6.6, -100, 30, 430, -132), u),
  ramiro: [-14, 640, 6.4, -84, 60, 330, -104],
  larga: [90, 720, 3.2, -116, 100, 150, -125],
  vasoC: [-4, 690, 9, -104, 60, 470, -114],
  curva: [86, 700, 4.6, -100, -50, 460, -250],
  ramiroC: [-12, 640, 8.6, -88, 30, 400, -100],
  final: [-30, 900, 2.1, -140, 30, -100, -130] };
function diePlanosBarCR() { const S = SKDIE; return [[S.A, 'reloj', 1.05], [S.sefue - .25, 'general', 1.04], [S.charco - .2, 'charco', 1], [S.losiempre - .2, 'ramiro', 1.04], [S.congasE + .2, 'larga', 1.02],
  [S.para - .55, 'vasoC', 1.03], [S.mira, 'curva', 1.04], [S.curva - .15, 'ramiroC', 1.05], [S.sonrie + 1.35, 'final', 1.03]]; }
function dieBarCR(t) { const S = SKDIE, Q = DIE_BAR_CR, P = dieCorteCR(t, diePlanosBarCR()), [rx, ry, rz] = Q.RAM, [tx, tz] = Q.TEQ, V = dieVasoCR(t);
  dieCamCR(P, DIE_BAR_CAM_CR); fill('#000');
  /* RAMIRO: en su taburete, de perfil hacia la barra (y hacia Tequila); el vaso, en la mano desde «Curva»; al sonreír, el ala baja y los ojos se cierran */
  const conVaso = t >= S.curva - .15, sonrie = t >= S.sonrie && t < S.sonrie + 1.6, miraVaso = t >= S.para - .2 && t < S.curva;
  const ramO = { flip: false, ...(sonrie ? { guardia: true, mira: 'no', f: { blink: true } } : miraVaso ? { f: { blink: false } } : {}) };
  /* TEQUILA: seca el vaso (la voz de narrador no le mueve la boca); para servir se pone de pie en la tarima y lo desliza */
  const empuja = S.desliza - .35, desl = t >= empuja - .05 && t < S.para + .8 ? sm(dieSegCR(t, empuja, empuja + .35)) * (1 - sm(dieSegCR(t, S.para + .2, S.para + .8))) : null;
  const narra = DLG.some(d => d.who === 'tequila' && t >= d.t - .1 && t < (d.end ?? d.t) + .1);
  const teqO = { y: Q.TEQY, f: narra ? { talk: false } : {}, ...(desl != null ? { desliza: desl, erguido: true } : { seca: t < empuja - .05 ? 1 : 0, ...(t >= S.para + .8 ? { seca: 1 } : {}) }) };
  const hayVaso = t >= empuja && !conVaso;
  let ram = null;
  const R = barCR((put_, t, A) => {
    ram = ramiroCR(put_, t, conVaso ? 'vaso' : 'taburete', rx, rz, ramO);
    tequilaCR(put_, t, tx, tz, teqO);
    /* el charco del taburete de al lado (gotea por el canto) */
    if (typeof utiCharcoCR === 'function') utiCharcoCR(put_, t, Q.TAB[0], Q.TAB[1], Q.TAB[2], { r: 13 });
    /* el plato con la torrija a medias, en la barra */
    put_(Q.PLATO[1] - 1, () => torrijaCR(Q.PLATO[0], Q.BY, Q.PLATO[1], { plato: true, mordida: 2, k: 1.1 }));
    dieRastroCR(put_, t);
  }, t, { lampara: 0, lleno: 0, color: put_ => {
    const caja = [[rx - 16, rx + 17, ry - 2, ry + 52, rz]];
    /* el clavel mordido: lo único con color de la barra, tumbado en el carril */
    if (typeof utiClavelCR === 'function') dieSinCR(caja, Q.CLAVEL[1], () => utiClavelCR(put_, t, Q.CLAVEL[0], Q.BY + 1.2, Q.CLAVEL[1], { mordido: 1, tumbado: true, dir: 1, tallo: 22 }));
    if (hayVaso) dieSinCR(caja, V.P[1], () => vasoCR(V.P[0], Q.BY, V.P[1], { gas: true, t }));
    if (conVaso && ram && ram.vaso) vasoCR(ram.vaso[0], ram.vaso[1], ram.vaso[2], { gas: true, t });
  } });
  postFx(t, R.tono);
  /* los bocadillos: Tequila narra desde la barra; cuando no se le ve (los planos de Ramiro y el del vaso), su neón va arriba */
  if (P.n === 'ramiro' || P.n === 'ramiroC' || P.n === 'vasoC' || P.n === 'curva' || P.n === 'reloj') POS.tequila = H;
  fadeTo('#000', 1 - dieSegCR(t, S.A, S.A + .45)); }

/* =====================================================================
   2 · REJILLA, LA PLANTA TREINTA: el becario
   ===================================================================== */
/* LA PUESTA (oficinaCR: el reloj de fichar en (−700, 985), contra la pared; la cafetera en (−830, 900); la mesa del becario en (−560, 930),
   con su silla detrás, de cara a la cámara; el cartel del empleado del mes en la pared, encima): el becario llega a saltitos al reloj, ficha
   (CLAC en ficha + 0,7), va a la cafetera a la pata coja, espera el vaso y vuelve con él, saltando, a su silla; se sienta y teclea. */
/* OJO: la mesa de verdad más cercana a la pared es la de (−600, 840) (la de «Sin sustos»: 160 × 70, tablero a 56, con su pantalla en medio); en
   (−560, 930), el ancla `mesa` de oficinaCR, no hay mesa (es el sitio de la Copia en su película). El becario se sienta detrás de la de verdad,
   a la izquierda de la pantalla para que se le vea la cara: silla en (−655, 885), asiento a 45. */
const DIE_OFI_CR = { RELOJ: [-700, 985], FICHA: [-652, 958], LLEGA: [-470, 958], CAFE: [-772, 918], MESA: [-600, 840], ASIENTO: [-655, 45, 885], VASO: [-622, 56.5, 836], BOCINA: [-400, 262, 999] };
function dieOfiTiemposCR() { const S = SKDIE, o0 = S.cien + 1.25; return { oficina: o0, ficha: S.ficha, va: [S.cafe, S.cafe + .92], sirve: [S.cafe + 1.0, S.cafe + 1.9], vuelve: [S.cafe + 2.0, S.cafe + 4.3], sienta: S.cafe + 4.45, foto: [S.empleado + .1, S.empleado + .6], inserto: [S.empleado + .65, S.empleado + 1.95], estrella: S.empleado + 1.05 }; }
/* dónde está y qué hace el becario en t → { x, z, o } (opciones de grisBecarioCR) */
function dieBecarioCR(t) { const S = SKDIE, Q = DIE_OFI_CR, T = dieOfiTiemposCR(), asiento = Q.ASIENTO;
  const reloj = [-700, 93, 975];   /* la boca de la ranura del reloj de verdad (la de UTI_ANCLAS_CR queda a la altura de la esfera) */
  /* llega a saltitos al reloj (cuatro saltos) */
  if (t < T.ficha) { const u = sm(dieSegCR(t, T.oficina - .2, T.ficha - .12)); return { x: lerp(Q.LLEGA[0], Q.FICHA[0], u), z: lerp(Q.LLEGA[1], Q.FICHA[1], u), o: { anim: u < 1 ? 'cojea' : 'quieto', t0: T.oficina - .2, dir: -1 } }; }
  /* ficha */
  if (t < T.va[0]) return { x: Q.FICHA[0], z: Q.FICHA[1], o: { anim: 'ficha', u: dieSegCR(t, T.ficha, T.ficha + 1.4), reloj, dir: -1 } };
  /* a la cafetera, a la pata coja */
  if (t < T.sirve[0]) { const u = sm(dieSegCR(t, T.va[0], T.va[1])); return { x: lerp(Q.FICHA[0], Q.CAFE[0], u), z: lerp(Q.FICHA[1], Q.CAFE[1], u), o: { anim: u < 1 ? 'cojea' : 'quieto', t0: T.va[0], dir: -1 } }; }
  /* espera el vaso, mirando la máquina */
  if (t < T.vuelve[0]) return { x: Q.CAFE[0], z: Q.CAFE[1], o: { anim: 'quieto', dir: -1 }, sirve: true };
  /* vuelve con el vaso a su silla (por delante del reloj) */
  if (t < T.sienta) { const u = dieSegCR(t, T.vuelve[0], T.vuelve[1]), x = lerp(Q.CAFE[0], asiento[0], u), z = lerp(Q.CAFE[1], asiento[2] - 2, sm(u)); return { x, z, o: { anim: 'cafe', t0: T.vuelve[0], dir: 1 } }; }
  /* sentado, tecleando */
  return { x: asiento[0], z: asiento[2], o: { anim: 'sentado', y: asiento[1] }, sentado: true }; }
const DIE_OFI_CAM_CR = {
  general: [-600, 940, 1.6, -96, 40, -450, -150],
  ficha: [-680, 960, 4.2, -92, 30, 520, -110],
  cafetera: [-790, 900, 4.0, -92, 0, -780, 520, -112],
  vuelta: [-660, 940, 2.6, -90, 40, 200, -130],
  mesa: [-620, 880, 3.5, -88, 40, 500, -122],
  cartel: u => dieMezclaCR(cEnc(-610, 890, 4.0, -100, 50, 560, -122), cEnc(-526, 998, 4.6, -176, 0, 700, -165), u) };
function diePlanosOfiCR() { const S = SKDIE, T = dieOfiTiemposCR(); return [[T.oficina, 'general', 1.04], [T.ficha - .1, 'ficha', 1.03], [T.va[0] + .05, 'cafetera', 1.03], [S.plantilla, 'vuelta', 1.02], [T.sienta - .05, 'mesa', 1.03],
  [S.empleado, 'cartel', 1], [T.inserto[0], 'mesa', 1.02]]; }
/* la mesa del becario: la de (−600, 840), que «Sin tiempo» quita (REJ_MT.LIBRES) y aquí se vuelve a poner, más sencilla, con su pantalla a la
   derecha para que se le vea la cara al becario sentado detrás */
function dieMesaCR(put_) { const [mx, mz] = DIE_OFI_CR.MESA, x0 = mx - 80, x1 = mx + 80, z0 = mz - 35, z1 = mz + 35;
  const gris = { front: [150, 152, 160], top: [196, 198, 204], left: [124, 126, 134], right: [124, 126, 134] }, osc = { front: [58, 60, 68], top: [86, 88, 96], left: [70, 72, 80], right: [70, 72, 80] };
  put_(z0, () => { if (z0 - CAM.z < 40) return;
    sombraContacto(x0, x1, z0, z1, { r: 14, a: .3 });
    box3({ x0, x1: x0 + 4, y0: -53, y1: 0, z0: z0 + 2, z1: z1 - 2 }, gris); box3({ x0: x1 - 4, x1, y0: -53, y1: 0, z0: z0 + 2, z1: z1 - 2 }, gris);
    box3({ x0: x0 + 4, x1: x1 - 4, y0: -53, y1: -16, z0: z0 + 4, z1: z0 + 7 }, gris);
    box3({ x0, x1, y0: -56.5, y1: -53, z0, z1 }, gris);
    box3({ x0: mx + 34, x1: mx + 46, y0: -58, y1: -56.5, z0: mz + 6, z1: mz + 16 }, osc); box3({ x0: mx + 38, x1: mx + 42, y0: -66, y1: -58, z0: mz + 10, z1: mz + 13 }, osc);
    box3({ x0: mx + 18, x1: mx + 62, y0: -96, y1: -64, z0: mz + 6, z1: mz + 9 }, osc); }); }
function dieOficinaCR(t) { const S = SKDIE, Q = DIE_OFI_CR, T = dieOfiTiemposCR();
  if (t < T.oficina) { const C0 = DIE_X_CR.torre, k = lerp(.42, .56, sm(dieSegCR(t, S.cien, T.oficina))), R = torreCR(t, { planta: 30, hora: 'noche', ...(C0 ? { cam: { ...C0, zoom: C0.zoom * k, tx: C0.tx * k, ty: C0.ty * k } } : {}) }); postFx(t, R.tono); fadeTo('#000', 1 - dieSegCR(t, S.cien, S.cien + .3)); POS.megafonia = H; return; }
  const P = dieCorteCR(t, diePlanosOfiCR()); dieCamCR(P, DIE_OFI_CAM_CR); fill('#000');
  const B = dieBecarioCR(t), habla = dieHablaCR('megafonia', t), foto = sm(dieSegCR(t, T.foto[0], T.foto[1]));
  const R = oficinaCR((put_, t, A) => {
    if (typeof utiRelojFicharCR === 'function') utiRelojFicharCR(put_, t, Q.RELOJ[0], Q.RELOJ[1], { ficha: T.ficha, hora: 9.5 });
    dieMesaCR(put_); if (typeof utiMesaBecarioCR === 'function') { utiMesaBecarioCR(put_, t, { mesa: Q.MESA, taza: false, silla: false }); utiMesaBecarioCR(put_, t, { mesa: [Q.ASIENTO[0], Q.ASIENTO[2] - 34], taza: false, folios: false, placa: false, tarjeta: false }); }
    if (typeof utiEmpleadoMesCR === 'function') utiEmpleadoMesCR(put_, t, { k: foto, estrella: t >= T.estrella });
    /* su vaso de café, en la mesa, al lado del teclado, cuando se sienta */
    if (B.sentado && typeof utiVasoCafeCR === 'function') utiVasoCafeCR(put_, t, Q.VASO[0], Q.VASO[1], Q.VASO[2], { k: 1.2 });
    put_(Q.BOCINA[2] - .5, () => bocinaCR(t, Q.BOCINA[0], Q.BOCINA[1], Q.BOCINA[2], { suena: habla ? 1 : 0 }));
    if (typeof grisBecarioCR === 'function') grisBecarioCR(put_, t, B.x, B.z, B.o);
  }, t, { cafetera: { piloto: 1, sirve: B.sirve ? 1 : 0, vapor: .8 * (t >= T.sirve[0]) * (1 - sm(dieSegCR(t, T.sirve[1] + .8, T.sirve[1] + 2.4))) } });
  postFx(t, R.tono);
  megafoniaCR(Q.BOCINA[0], Q.BOCINA[1], Q.BOCINA[2]);
  /* el inserto del cartel: EMPLEADO DEL MES, con su foto, y la estrella que se pega */
  if (t >= T.inserto[0] - .2 && t < T.inserto[1] + .2 && typeof utiEmpleadoInsertoCR === 'function') { const a = clamp(Math.min((t - T.inserto[0] + .2) / .2, (T.inserto[1] + .2 - t) / .2));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .55 * a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    utiEmpleadoInsertoCR(t, { a, k: sm(dieSegCR(t, T.estrella, T.estrella + .18)), y: .58, rot: .025 }); }
  /* la megafonía: su pantalla arriba mientras el becario cruza y teclea; abajo en el plano del cartel (que está arriba) y después */
  POS.megafonia = P.n === 'cartel' || t >= T.inserto[1] ? 0 : H; }

/* =====================================================================
   3 · LA CAÍDA ENTRE DOS MUNDOS
   ===================================================================== */
function dieCaidaCR(t) { const S = SKDIE, a = Math.max(0, t - S.caida); SHX = 0; SHY = 0;
  if (typeof tunelMundosSK === 'function') tunelMundosSK(t, S.caida, { dur: 99, vel: .8 }); else fill('rgb(250,248,240)');
  camSet(cEnc(0, 1000, 1.5, -40, 0, 0, -40));
  /* Brusca y Pliego dan vueltas alrededor, lejos */
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (.9 + .35 * j) + j * 2.6 + 1, f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : monstruoSK;
    try { f(put, t, id, 330 * Math.cos(ang), 1006 + j, { k: SKI_K_CR * .85, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -120 * Math.sin(ang) - 10, rot: -a * 1.1 + j, sombra: false, pos: false }); } catch (e) { /* sin ellos */ } }
  /* SKI, en medio: da vueltas despacio (mientras habla, casi derecho, para que se le lea la cara) */
  const habla = t >= S.palizas - .3 && t < S.orgulloE, rot = habla ? Math.sin(a * 1.3) * .35 : a * 2.2;
  skiCR(put, t, Math.sin(a * 1.1) * 60, 1000, { anim: 'cae', t0: S.caida, rot, y: 40 + Math.sin(a * .9) * 18, expr: t >= S.orgullo ? 'triste' : t >= S.palizas ? 'sarcasmo' : 'alarma', mojado: .5, charco: false });
  flush();
  POS.ski = POS.grimr = H * .3;
  fadeTo('#fff', 1 - dieSegCR(t, S.caida, S.caida + .25));
  fadeTo('#000', sm(dieSegCR(t, S.funde, S.END - .08))); }

/* la cámara de la Torre con la planta treinta (la de torreMT, que encuadra la ventana muy de cerca): se apunta al cargar y se abre */
LOAD_SK.push(['Encendiendo una ventana en la planta treinta…', () => { try { torreCR(0, { planta: 30, hora: 'noche' }); DIE_X_CR.torre = { x: CAM.x, y: CAM.y, z: CAM.z, zoom: CAM.zoom, tx: CAM.tx, ty: CAM.ty }; } catch (e) { DIE_X_CR.torre = null; } }]);
/* =====================================================================
   LA ESCENA SKDIE
   ===================================================================== */
function sceneDiezSK(t) { T_TP = t; SHX = 0; SHY = 0; if (typeof SOL !== 'undefined') SOL.on = 0; const S = SKDIE;
  if (t < S.cien) dieBarCR(t); else if (t < S.caida) dieOficinaCR(t); else dieCaidaCR(t); }

/* =====================================================================
   4 · LA TARJETA FINAL Y LOS CRÉDITOS (SKFIN)
   ===================================================================== */
/* la máscara de SKI (la de los créditos de la serie) en (cx, cy), con la raja que late */
function dieMascaraCR(cx, cy, cell, on, a = 1) { if (typeof SKI_MASCARA === 'undefined' || typeof SKI_PAL === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
/* Ramiro, pequeño, en pantalla: los pies en (px, py), píxel de `cell`; se toca el ala del sombrero (u 0…1) */
function dieRamiroPantCR(px, py, cell, u, a = 1) { let c = null; const k = u > .25 && u < .85 ? 1 : 0;
  try { c = DIE_X_CR['ram' + k] || (DIE_X_CR['ram' + k] = elencoCanvas('ramiroMQ', { p: 'stand', coat: 1, hat: 1, eye: k ? 's' : 'o', ...(k ? { baja: 1 } : {}) })); } catch (e) { c = null; }
  if (!c) return; const cols = c.grid ? c.grid[0].length : c.width, rows = c.grid ? c.grid.length : c.height, w = cols * cell, h = rows * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false; ctx.drawImage(c, Math.round(px - w / 2), Math.round(py - h), w, h); ctx.restore(); T0(); }
const DIE_REPARTO_CR = [['la Copia', 'Tequila', 'los SKI grises'], ['la megafonía de Sinergia']];
function dieCreditosCR(t, c0) { const T = (a, b) => sm(dieSegCR(t, c0 + a, c0 + b)), a1 = T(.3, 1.3), a2 = T(1.2, 2.2), a3 = T(3.7, 4.5), a4 = T(4.0, 4.8), a5 = T(4.9, 5.8);
  if (a1 > 0) dieMascaraCR(W / 2, H * .13, Math.max(2, Math.round(H / 720 * 4)), .55 + .45 * Math.sin(t * 2.4) ** 2, a1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .07}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .285);
  ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .04}px "Cinzel", serif`; ctx.fillText('Especial  ·  El hombre de la espada barata', W / 2, H * .375, W * .92);
  /* el reparto nuevo, de uno en uno */
  ctx.font = `${H * .026}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = T(2.0, 2.8) * .9; ctx.fillText('con', W / 2, H * .46);
  ctx.font = `${H * .033}px "Cinzel", serif`; ctx.fillStyle = 'rgb(214,222,224)'; let i = 0;
  DIE_REPARTO_CR.forEach((fila, r) => fila.forEach((s, j) => { ctx.globalAlpha = T(2.3 + i * .3, 3.0 + i * .3); ctx.fillText(s, W * (.5 + (j - (fila.length - 1) / 2) * .27), H * (.52 + r * .06)); i++; }));
  /* los agradecimientos */
  ctx.font = `${H * .026}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(150,196,206)'; ctx.globalAlpha = a3 * .9; ctx.fillText('agradecimientos', W / 2, H * .655);
  ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(236,226,206)'; ctx.globalAlpha = a4; const linea = 'a Ramiro Lagos y a los vecinos de Almagre'; ctx.fillText(linea, W / 2, H * .715, W * .8);
  const lw = Math.min(ctx.measureText(linea).width, W * .8);
  ctx.globalAlpha = a5; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .028}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .86);
  ctx.restore(); T0();
  /* y Ramiro, al lado de su nombre, se toca el ala del sombrero */
  if (a4 > 0) dieRamiroPantCR(W / 2 + lw / 2 + H * .06, H * .74, Math.max(2, Math.round(H / 720 * 3)), dieSegCR(t, c0 + 5.0, c0 + 6.6), a4); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN, cred = dieSegCR(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1 && typeof utiTarjetaCR === 'function') utiTarjetaCR(t, { a: 1 - cred }); else fill('#000');
  if (cred > 0) { dieCreditosCR(t, S.creditos); if (cred >= 1) postFx(t, { tone: [236, 232, 240], vig: .8 }); }
  POS.grimr = H * .2; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (mcTiemposCR, de 65_musica.js, lee { SKDIE: {…}, SKFIN: {…} }: las claves `die` y `fin`)
   SKDIE  desliza [t0, t1]  el vaso, de que sale de la mano de Tequila a que se para delante del pico (frena solo)
          mira t            el plano de arriba: el rastro curvo · sonrie t  el ala que baja (lo más parecido a una sonrisa)
          hilo [t0, t1]     dentro de la planta treinta (la Torre, antes, va con la lluvia) · ficha t  EL CLAC del reloj de fichar
          cafe [t0, t1]     la máquina sirve el vaso · caida [t0, t1]  el túnel, hasta que empieza el fundido a negro
   SKFIN  losa, sello (el COMPULSADO), creditos (el primer compás)
   ===================================================================== */
function dieTiemposSK() { const S = SKDIE, F = SKFIN, T = dieOfiTiemposCR(), r = v => +(+v).toFixed(2);
  return { SKDIE: { desliza: [r(S.desliza), r(S.para)], mira: r(S.mira), sonrie: r(S.sonrie), hilo: [r(T.oficina), r(S.caida)], ficha: r(T.ficha + .7), cafe: [r(T.sirve[0]), r(T.sirve[1])], caida: [r(S.caida), r(S.funde)] },
    SKFIN: { losa: r(F.piedra), sello: r(F.sello), creditos: r(F.creditos) } }; }
