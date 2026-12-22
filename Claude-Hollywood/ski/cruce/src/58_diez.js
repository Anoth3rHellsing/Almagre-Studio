/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · 6 · LAS DIEZ (SKDIE) y LA TARJETA FINAL (SKFIN) · DC5 (prefijo die)
   sceneDiezSK (SKDIE):
     LA CAÍDA ENTRE MUNDOS (tunelMundosSK): «Que vuelvas cuando sepas pelear.» «No. Ha dicho cuac.»
     EL BAR TEQUILA A LAS DIEZ Y PICO (barCR, cine negro), rodado como el final de «Panorama para mordisquear»: la barra con Ramiro en su taburete,
       Tequila secando un vaso, y en el taburete de al lado, vacío, un charco que gotea; en la barra, el clavel mordido (lo único en color).
       «Un vaso. Con gas.»: el vaso, para no tocar el clavel, LO RODEA (una curva, como la hoja de Ganga) y se para delante del pico. «...Curva.»
       Ramiro se baja el ala: es lo más cerca que está de sonreír. Y la aguja del reloj, que ya anda, avanza un minuto.
     LA PLAZA, DE NOCHE: el de papel, seco, con dos pinzas de tender, va a sentarse. «Esa no, mijo. Esa está cogida.» Se queda al lado de la silla vacía.
     LA CAÍDA, OTRA VEZ: «Tres palizas.» «El orgullo no es una pieza.» «¿Y la silla?» «...Tampoco.»
   sceneFinSK (SKFIN): la tarjeta de KC2 (utiTarjetaCR: la piedra tallada, ÉTER: NO CONSTA · No se anota. y el sello COMPULSADO)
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
function diePlanosBarCR() { const S = SKDIE; return [[S.bar, 'reloj', 1.05], [S.sefue - .25, 'general', 1.04], [S.charco - .2, 'charco', 1], [S.congas - .2, 'ramiro', 1.04], [S.congasE + .1, 'larga', 1.02],
  [S.para - .55, 'vasoC', 1.03], [S.mira, 'curva', 1.04], [S.curva - .15, 'ramiroC', 1.05], [S.sonrie + 1.5, 'final', 1.03], [S.aguja, 'reloj', 1.03]]; }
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
    treRelojSK(put_, t, t < S.aguja + 1.0 ? 10 : 11 + .5 * Math.exp(-(t - S.aguja - 1) * 9) * Math.sin((t - S.aguja - 1) * 50));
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
  fadeTo('#000', 1 - dieSegCR(t, S.bar, S.bar + .45)); }

/* =====================================================================
   2 · LA PLAZA, DE NOCHE: «Esa está cogida.»
   ===================================================================== */
const DIE_NOC = {};
function diePistaNoche() { if (DIE_NOC.pap) return DIE_NOC; const S = SKDIE, x1 = 372, zf = 706; DIE_NOC.pap = [[S.noche, { x: 60, z: zf, y: 0, dir: 1, anim: 'andar', lento: 1.5, espada: false }], [S.vaasentarse + 1.0, { x: x1, z: zf }, 'lin'], [S.vaasentarse + 1.02, { anim: 'reposo', lento: null }], [S.vaasentarse + 1.5, { x: x1 }], [S.cogida - .05, { anim: 'agachado', y: 0 }], [S.cogida + .5, { anim: 'reposo', expr: 'alarma' }], [S.cogidaE, { anim: 'miraAbajoSin', expr: null, x: x1 }], [S.otra + .2, { dir: -1, anim: 'andar', lento: 1.4 }], [S.otra + 1.3, { x: 278, z: 716 }, 'lin'], [S.otra + 1.32, { dir: 1, anim: 'silla', lento: null, y: 0, sombra: false, z: 738 }], [S.otra + 1.8, { y: 33 }]]; return DIE_NOC; }
/* dos pinzas de tender, en los hombros */
function diePinzasCR(put_, x, y, z, dir, sentado) { put_(z - 40, () => { const s = PS(z) * U; for (const q of [-1, 1]) { const P = toPx(PJ(x + dir * (-3 + q * 17), -(y + 93 + (q > 0 ? 1 : 0) - (sentado ? 6 : 0)), z)), c = Math.max(1, Math.round(2.6 * s)); ctx.save(); ctx.setTransform(Math.cos(q * .3), Math.sin(q * .3), -Math.sin(q * .3), Math.cos(q * .3), P[0], P[1]); ctx.fillStyle = '#4a2c18'; ctx.fillRect(-1.5 * c, -4 * c, 3 * c, 6.5 * c); ctx.fillStyle = '#d9a566'; ctx.fillRect(-c, -3.5 * c, .9 * c, 5.5 * c); ctx.fillRect(.15 * c, -3.5 * c, .85 * c, 5.5 * c); ctx.fillStyle = '#c9ced8'; ctx.fillRect(-1.2 * c, -1.3 * c, 2.4 * c, .8 * c); ctx.restore(); } T0(); }); }
function dieNocheCR(t) { const S = SKDIE, N = diePistaNoche(), q = pelPistaCR(N.pap, t), sent = t >= S.otra + 1.32;
  const K = [[S.noche, 'entra', 1.06], [S.vaasentarse - .1, 'silla', 1.03], [S.cogida - .1, 'paz', 1.04], [S.cogida + 1.5, 'cara', 1.05], [S.otra - .05, 'dos', 1.03], [S.lado, 'lado', 1.05], [S.lado + 2.3, 'lejos', 1.07]];
  const C = { entra: [250, 720, 2.6, -90, 90, -20, -90], silla: [356, 720, 5.0, -88, 60, 180, -80], paz: [462, 760, 7.6, -74, 60, 340, -80], cara: [368, 706, 9.4, -116, 70, 290, -112], dos: [330, 730, 4.0, -80, 60, 110, -76], lado: [338, 738, 6.4, -82, 50, 260, -84], lejos: [330, 740, 1.7, -130, 130, -120, -110] };
  const P = trePlanoSK(t, K); camSet(treCamSK(t, P, C)); fill('#123');
  const R = silSinBancoCR(() => plazaCR(put_ => { silFondoCR(put_, t, { copia: P.n !== 'lado' }); silMesaCR(put_, t, { serv: 2 }); silLibreCR(put_, t, {}); silPlacaCR(put_, t, { vale: 1 });
    const u = silU(t, S.otra - .1, S.otra + 1.0), pz = t >= S.otra - .1; silSillitaCR(put_, pz ? lerp(420, 270, sm(u)) : 560, pz ? 752 : 760, 1);
    const { x, z, ...o } = q; papelCR(put_, t, x, z, { ...o, ...(sent ? { zs: 700 } : {}) }); if (o.anim !== 'agachado') diePinzasCR(put_, x, o.y || 0, sent ? 738 : z, o.dir, sent);
    const px = t < S.otra - .1 ? 470 : t < S.lado ? lerp(452, 226, sm(u)) : lerp(226, 478, silU(t, S.lado + .2, S.lado + 1.8)); vecinoCR(put_, t, 'paz', px, t < S.otra - .1 ? 772 : 780, { flip: t < S.lado, y: t < S.otra - .1 ? 14 : 0, anda: (pz && u < 1) || (t > S.lado + .2 && t < S.lado + 1.8), f: { talk: treHablaSK('paz', t), happy: t > S.cogidaE } });
    patitosCR(put_, t, 372, 676, { flip: true, bob: true }); }, t, { hora: 21.2, gente: 0, puesto: true }));
  postFx(t, R.tono); silFarolasCR(t, [0]); silCalorCR(.8, 440); POS.paz = H * .8; fadeTo('#000', Math.max(1 - dieSegCR(t, S.noche, S.noche + .5), sm(dieSegCR(t, S.tunel2 - .5, S.tunel2)))); }

/* =====================================================================
   3 · LA CAÍDA ENTRE DOS MUNDOS
   ===================================================================== */
function dieCaidaCR(t) { const S = SKDIE, dos = t >= S.tunel2, t0 = dos ? S.tunel2 : S.A, t1 = dos ? S.END : S.bar, a = Math.max(0, t - t0); SHX = 0; SHY = 0;
  if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t0 - (dos ? 0 : 1.2), { dur: 99, vel: .8 }); else fill('rgb(250,248,240)');
  const K = dos ? [[t0, 'medio', 1.05], [S.orgullo - .1, 'mask', 1.05], [S.pausaF + .1, 'medio', 1.04], [S.ylasilla - .15, 'cara', 1.05], [S.pausaG, 'mask', 1.1], [S.funde - .2, 'lejos', .8]] : [[t0, 'medio', 1.03], [S.vuelvas - .1, 'mask', 1.04], [S.hadichoeso - .1, 'cara', 1.04], [S.hadichocuac - .1, 'mask', 1.06]];
  /* casi derecho mientras hablan, para que se le lea la cara; al principio y al final, dando vueltas */
  const rec = dos ? 1 - sm(dieSegCR(t, S.funde, S.END)) : 1, x = Math.sin(a * 1.1) * 16, y = 40 + Math.sin(a * .9) * 10, rot = Math.sin(a * 1.3) * .22 + (1 - rec) * a * .5, h = y + 116;
  const C = { medio: [x * .5, 1000, 4.0, -(y + 80), 80, 500, -(y + 80)], cara: [x + 8, 1000, 8.6, -h, 80, 640, -h], mask: [x + 8, 1000, 13, -h, 90, 700, -h], lejos: [0, 1000, 1.7, -(y + 70), 40, 200, -(y + 70)] }, P = dieCorteCR(t, K); dieCamCR(P, C);
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (.5 + .2 * j) + j * 2.6 + 1; try { (id === 'pliego' && typeof seresSK === 'function' ? seresSK : monstruoSK)(put, t, id, (P.n === 'lejos' ? 300 : 170) * Math.cos(ang), 1006 + j, { k: SKI_K_CR * .85, anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: 60 - 60 * Math.sin(ang), rot: -a * .7 + j, sombra: false, pos: false }); } catch (e) { /* sin ellos */ } }
  const cae = !dos && t < S.quehadicho + .2; skiCR(put, t, x, 1000, { anim: cae ? 'cae' : 'volandas', t0, rot, y, dir: 1, sombra: false, expr: dos ? (t >= S.ylasilla - .2 ? 'triste' : t >= S.palizas ? 'sarcasmo' : 'neutro') : t < S.vuelvas ? 'alarma' : 'sarcasmo', mojado: .3, charco: false });
  flush(); POS.ski = POS.grimr = H * .8; fadeTo('#fff', 1 - dieSegCR(t, t0, t0 + .25)); fadeTo('#000', dos ? sm(dieSegCR(t, S.funde, S.END - .08)) : dieSegCR(t, t1 - .35, t1)); }

/* =====================================================================
   LA ESCENA SKDIE
   ===================================================================== */
function sceneDiezSK(t) { T_TP = t; SHX = 0; SHY = 0; if (typeof SOL !== 'undefined') SOL.on = 0; const S = SKDIE;
  if (t < S.bar || t >= S.tunel2) dieCaidaCR(t); else if (t < S.noche) dieBarCR(t); else dieNocheCR(t); }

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
const DIE_REPARTO_CR = [['el de papel', 'Tequila', 'Doña Paz'], ['Carmen', 'Rosa', 'la Copia']];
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
   SKDIE  tunel1, bar, desliza [t0, t1], mira, sonrie, aguja (el tac del minuto), noche [t0, t1], sienta, tunel2 [t0, t1]
   SKFIN  losa, sello (el COMPULSADO), creditos (el primer compás)
   ===================================================================== */
function dieTiemposSK() { const S = SKDIE, F = SKFIN, r = v => +(+v).toFixed(2);
  return { SKDIE: { tunel1: [S.A, S.bar], bar: [S.bar, S.noche], desliza: [r(S.desliza), r(S.para)], mira: r(S.mira), sonrie: r(S.sonrie), aguja: r(S.aguja + 1), noche: [S.noche, S.tunel2], sienta: r(S.otra + 1.8), tunel2: [r(S.tunel2), r(S.funde)] },
    SKFIN: { losa: r(F.piedra), sello: r(F.sello), creditos: r(F.creditos) } }; }
