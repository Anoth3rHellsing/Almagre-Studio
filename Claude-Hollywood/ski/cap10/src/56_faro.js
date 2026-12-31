/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» · 7 EL FARO NUEVO (SKFAR) y 8 NO SOY UN TRINEO (SKTIN) · director de escenas D27 · prefijo fnu / FNU_
   7 · EL FARO NUEVO · la idea: LO QUE NO SABE DECIR SKI LO DICE GRÍMR, Y LO QUE NADIE LE HA DICHO A SKI LO TIENE DETRÁS. La lumbre se muere en silencio y la salva un «Hace frío»; la luz barre la
       bahía en un solo plano que va detrás del rayo, de un barco gris a todo el puerto contestando; y el mismo rayo, dos planos después, enseña a la Señora. SKI habla de espaldas a la ventana:
       el público la ve encenderse detrás de él justo cuando pregunta «¿Y qué es esta vez?».
   8 · NO SOY UN TRINEO · la idea: UNA DISCUSIÓN DE OFICINA A SESENTA POR HORA. Cada plano, una sola cosa, y cada vez que se mira atrás la Señora está más cerca.
   Cómo está hecho: una lista de planos por escena (fnuPlanosSK / fnuTrPlanosSK: [desde, nombre, encuadre, encuadre al que llega, opciones]); lo de dentro es función de t. Los que acaban en «Ins» son estampas a
   pantalla completa (K15, K17, E10, E12). Los instantes finos, para la música: fnuTiemposSK() (al final).
   EL TRINEO va inclinado de verdad: fnuGiraSK gira en pantalla todo lo que pinta el grupo (Pliego, SKI, Brusca) con el ángulo de la ladera, y lo aplasta al caer.
   Lo de otros: E11 farLinternaSK · E10 pueBarreSK · E12 senSenoraSK, senGotaSK, senPasoSK, senTejadosSK, senLaderaSK · K14 ski10SK, pliego10SK, brusca10SK, bolaSK · K15 morBoyaSK · K16 vecBorregoSK · K17 los insertos.
   ===================================================================== */
const fnuU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), fnuS = u => { u = clamp(u); return u * u * (3 - 2 * u); }, fnuTr = (t, a, b) => fnuS(fnuU(t, a, b));
const fnuLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
/* cuánto brillan los ojos de Grímr (0…1) */
function fnuGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, fnuU(t, d.t - .1, d.t + .1) * (1 - fnuU(t, z, z + .35))); } return h; }
function fnuPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, B, i, u: fnuU(t, a, b), e: t - a, ...(o || {}) }; }
/* el lado del bocadillo: abajo, salvo que el plano diga otra cosa. Se pone al final, encima de lo que anote cada personaje */
const fnuLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'boya', 'borrego']) POS[w] = y; };

/* =====================================================================
   LOS PERSONAJES
   ===================================================================== */
/* SKI con la cara de su línea, los ojos de Grímr cuando habla y el farol en la mano */
function fnuSkiSK(put_, t, x, z, D, o = {}) { const q = D.opcSK(x, z, { ...skiEstadoSK(t), ...o }); if (q.expr === undefined) { const d = fnuLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski10SK(put_, t, x, z, q), g = fnuGrimrSK(t);
  if (g > .01 && R && R.cara && o.vista !== 'espalda' && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .34 * pul); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .3 * pul); }); }
  /* hay poses que sueltan el farol (bizquea): si lo lleva, cuelga de la mano izquierda igual */ if (q.farol && R && !R.farol && R.manoI) R.farol = [R.manoI[0], R.manoI[1] - 3, R.manoI[2]];
  if (q.farol && R && R.farol && o.pintaFarol !== false) R.fl = utdFarolSK(put_, t, ...R.farol, { rot: (R.farolG || 0) * PI / 180, zs: (o.zs ?? z) - .5, foco: !!o.foco, ...(o.fl || {}) });
  return R; }

/* =====================================================================
   7 · EL FARO NUEVO
   ===================================================================== */
const fnuTfSK = () => { const F = SKFAR; return { para: F.linterna + 3.3, vuelca: F.vuelca + .2, chispa: F.vuelca + 1, sale: F.luz + 1.15, ojos: F.entregada - 2, sello: F.sello + .3, nudillos: [F.piensa + 1.75, F.piensa + 2.25], cede: F.da + .85, negro: F.senora - .5, gota: F.gota + 1, gota2: F.gota2 + .95, crec: F.gota2 + 1.25, gira: F.vuelve + .5 }; };
/* el rayo sobre la bahía, en el plano grande: empieza fuera de cuadro, a la izquierda, y se va por la derecha */
/* cúbica por puntos, sin frenar en ninguno */
function fnuCurvaSK(K, t) { const n = K.length - 1; if (t <= K[0][0]) return K[0][1]; if (t >= K[n][0]) return K[n][1]; let i = 0; while (t >= K[i + 1][0]) i++; const m = k => k <= 0 || k >= n ? 0 : (K[k + 1][1] - K[k - 1][1]) / (K[k + 1][0] - K[k - 1][0]), h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, a = 1 - u; return K[i][1] * a * a * (1 + 2 * u) + m(i) * h * u * a * a + K[i + 1][1] * u * u * (3 - 2 * u) - m(i + 1) * h * u * u * a; }
function fnuAngSK(t) { const F = SKFAR, T = fnuTfSK(); return fnuCurvaSK([[T.sale - .6, -1.5], [T.sale + .4, -1.12], [F.barre + .9, -.78], [F.barre + 3, -.22], [F.barre + 5.2, .5], [F.barre + 6.6, 1.05], [F.barre + 7.6, 1.5]], t); }
/* EL RASTRO: los colores que el rayo ha devuelto tardan en irse. La capa encendida de E10 (S.L), con una máscara propia: lo que ya ha pasado conserva el color un rato y luego se queda en un poso */
const FNU_RAS_SK = {};
function fnuPasoSK(a) { const Q = FNU_RAS_SK; if (!Q.tp) { Q.tp = []; const T = fnuTfSK(); for (let t = T.sale; t < SKFAR.barre + 8; t += .04) Q.tp.push([fnuAngSK(t) * PUE_BARRE_SK.K, t]); } const L = Q.tp; let i = 0, j = L.length - 1; if (a <= L[0][0]) return L[0][1]; if (a >= L[j][0]) return 1e9; while (j - i > 1) { const m = (i + j) >> 1; if (L[m][0] < a) i = m; else j = m; } return L[j][1]; }
function fnuRastroHazSK() { const Q = FNU_RAS_SK, S = pueBarreHornoSK(); if (Q.S === S && Q.W === S.W) return Q; const n = S.w * S.h; Object.assign(Q, { S, W: S.W, tt: new Float32Array(n), m: mk(S.w, S.h), v: mk(S.N.c.width / 2, S.N.c.height / 2), l: mk(S.N.c.width / 2, S.N.c.height / 2) }); for (let i = 0; i < n; i++) Q.tt[i] = S.pe[i] > .01 && S.an[i] < 5 ? fnuPasoSK(S.an[i]) : 1e9; Q.mg = Q.m.getContext('2d'); Q.vg = Q.v.getContext('2d'); Q.l.getContext('2d').drawImage(S.L.c, 0, 0, Q.l.width, Q.l.height); Q.im = Q.mg.createImageData(S.w, S.h); return Q; }
function fnuRastroSK(t) { const Q = fnuRastroHazSK(), S = Q.S, D = Q.im.data, n = S.w * S.h, E = PUE_ENC_SK.barre.barre, cs = CAM.zoom / E.zoom, c = S.N.c, u1 = c.width * S.N.e / U; for (let i = 0; i < n; i++) { const d = t - Q.tt[i] - .12; D[i * 4 + 3] = d > 0 ? 255 * Math.min(1, S.pe[i] * 1.25) * Math.min(1, d / .3) * (.3 + .42 * Math.exp(-d / 2.6)) : 0; }
  Q.mg.putImageData(Q.im, 0, 0); const g = Q.vg, w = Q.v.width, h = Q.v.height; g.globalCompositeOperation = 'copy'; g.imageSmoothingEnabled = true; g.drawImage(Q.m, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; g.drawImage(Q.l, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(Q.v, CAM.tx - u1 / 2 * cs, CAM.ty - E.ty * cs - 500 * cs, u1 * cs, 1000 * cs);
  /* las luces, otra vez encima: los charcos cálidos y las chispas */ const an = fnuAngSK(t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; S.luz.forEach((l, i) => { const k = pueContestaSK(l[0], l[2], an) * (.85 + .15 * Math.sin(t * 2.7 + i * 2.1)); if (k < .02) return; const s = FOC * E.zoom / l[2], X = CAM.tx + l[0] * s * cs, Y = CAM.ty - E.ty * cs + ((4600 - l[1]) * s + E.ty) * cs, r = Math.max(3.4, 44 * s * cs); for (const [m, al] of [[6, .14], [3, .3], [1, 1]]) { ctx.fillStyle = `rgba(255,${m > 1 ? 190 : 238},${m > 1 ? 96 : 184},${al * k})`; ctx.fillRect(X - r * m / 2, Y - r * m / 4, r * m, r * m / 2); ctx.fillRect(X - r * m / 4, Y - r * m / 2, r * m / 2, r * m); } }); ctx.restore(); }
/* a qué hora contesta cada barco (para las campanas): cuando el rayo le acaba de pasar */
let FNU_BARCOS_SK = null;
function fnuBarcosSK() { if (FNU_BARCOS_SK) return FNU_BARCOS_SK; const L = [], T = fnuTfSK(); if (typeof PUE_BARRE_SK === 'undefined') return []; for (const b of PUE_BARRE_SK.barcos) { if (b[0] === 'negro') continue; for (let t = T.sale; t < SKFAR.barre + 8; t += .03) if (pueContestaSK(b[1], b[2], fnuAngSK(t)) > .5) { L.push(+t.toFixed(2)); break; } } L.sort((a, b) => a - b); const r = []; for (const t of L) if (!r.length || t - r[r.length - 1] > .26) r.push(t); return FNU_BARCOS_SK = r; }
let FNU_PL_SK = null;
function fnuPlanosSK() { if (FNU_PL_SK) return FNU_PL_SK; const F = SKFAR, T = fnuTfSK(); return FNU_PL_SK = [
  [F.A, 'llegan', [10, 760, 3.2, -168, 20, 0, -150], [-40, 740, 3.3, -138, 20, 0, -150]],
  [F.nada - .2, 'aire', [-92, 690, 4.9, 0, 250, 0, -112], null],
  [F.punto - .1, 'puntoIns'],
  [F.punto + 1.75, 'callan', [-84, 690, 4.4, 0, 440, 0, -120], null],
  [F.frio5 - .17, 'frio', [-112, 690, 9.4, -104, 30, 0, -118], null],
  [F.salto + .05, 'saltoIns'],
  [F.salto + 1.25, 'casi', [-150, 690, 6.4, -106, 20, 0, -116], null],
  [F.ahora - .14, 'ahora', [-60, 690, 4.9, -112, 30, 0, -120], null],
  [F.vuelca + 1.05, 'chispa', [-20, 740, 4.1, -158, 20, 0, -140], null],
  [T.sale, 'barreIns'],
  [T.ojos, 'ojosIns'],
  [F.entregada - .17, 'entregada', [48, 650, 4.1, 0, 240, 0, -112], null],
  [F.sello - .15, 'selloIns'],
  [F.rescoldo - .1, 'rescoldo', [-104, 690, 5.7, 0, 446, 0, -100], null],
  [F.pueblo - .15, 'puebloSitio'],
  [T.negro, 'senoraIns'],
  [F.gota - .15, 'gotaIns'],
  [F.peligro - .17, 'detras', [-90, 690, 4.8, -122, 20, 0, -128], null, { sx: -260 }],
  [F.no - .17, 'noCerca', [-128, 690, 10, -118, 20, 0, -122], null],
  [F.estavez - .17, 'grupo', [-60, 690, 3.6, -128, 20, 0, -132], null],
  [F.avalancha - .17, 'avalancha', [-128, 690, 10, -118, 20, 0, -122], null],
  [F.conelfrio - .17, 'frioque', [-90, 690, 4.8, -122, 20, 0, -128], null, { sx: -260 }],
  [F.gota2 - .04, 'gotaIns'],
  [F.ski - .15, 'skiIns'],
  [F.vuelve - .1, 'vuelve', [-100, 690, 5.4, -112, 20, 0, -122], null],
  [F.esaes - .16, 'esaes', [-122, 850, 3.9, 0, 330, 60, -150], null, { sx: -330 }],
  [F.despierta - .16, 'boya', [-92, 650, 5.7, 0, 262, 0, -84], null],
  [F.ytu - .16, 'ytu', [-124, 690, 6.4, -108, 20, 0, -116], null],
  [F.pordebajo - .16, 'debajo', [-128, 690, 10, -118, 20, 0, -122], null],
  [F.paso - .12, 'pasoSitio'],
  [F.irnos - .16, 'irnos', [78, 640, 5.9, 0, 226, 0, -70], null],
  [F.saltar - .16, 'saltar', [-128, 690, 10, -118, 20, 0, -122], null],
  [F.viene - .12, 'vieneIns'],
  [F.pierde - .16, 'pierde', [-78, 650, 7.4, -70, 20, 0, -84], null],
  [F.piensa - .12, 'mirafarol', [-118, 690, 7.2, -92, 20, 0, -104], null],
  [T.nudillos[0] - .75, 'nudillosIns'],
  [T.nudillos[1] + .75, 'piensa', [-128, 690, 6.4, -106, 20, 0, -116], null],
  [F.da - .1, 'da', [-98, 670, 5.6, 0, 430, 0, -84], [-92, 670, 5.9, 0, 262, 0, -84], { rap: 1.5 }],
  [F.quedar - .16, 'quedar', [-66, 650, 7, 0, 246, 0, -70], null],
  [F.deeso - .16, 'deeso', [-100, 690, 4.9, 0, 258, 0, -118], null],
  [F.abierta - .1, 'abiertaIns']]; }
function sceneFaroSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKFAR.A); const P = fnuPlanoSK(t, fnuPlanosSK(), SKFAR.END); if (/Ins$/.test(P.n)) fnuInsSK(t, P); else if (/Sitio$/.test(P.n)) fnuSitioSK(t, P); else fnuLinternaSK(t, P); fnuLadoSK(P); }
/* ---------- las estampas a pantalla completa ---------- */
function fnuInsSK(t, P) { const F = SKFAR, T = fnuTfSK(), n = P.n;
  if (n === 'puntoIns' || n === 'saltoIns') utdApagaPintaSK(t);
  else if (n === 'barreIns') { const E = PUE_ENC_SK.barre, u = fnuTr(t, F.barre + 1, F.barre + 4.4), z = 2.15 * Math.pow(.9 / 2.15, u), an = fnuAngSK(t) * PUE_BARRE_SK.K; camSet({ x: 0, y: -4600, z: 0, zoom: z, tx: lerp(820, 0, u), ty: lerp(-560, -250, u) }); pueBarreSK(put, t, { ang: fnuAngSK(t), on: 1, items: put_ => put_(1.99e6, () => fnuRastroSK(t)) }); }
  else if (n === 'ojosIns') { const on = .45 + .55 * fnuTr(t, P.a, P.a + .5); morBoyaLuzPpSK(t, { on, haz: 1 }); }
  else if (n === 'selloIns') { utdFondoSK({ t }); utdSelloPintaSK({ t }); }
  else if (n === 'senoraIns') { lightsBegin(); T0(); senSenoraSK(put, t, { zoom: lerp(1.12, 1, fnuTr(t, F.senora + .4, P.b)), items: () => {} }); }
  else if (n === 'gotaIns') { const g2 = t > F.gota + 4, a = g2 ? T.gota2 : T.gota, u = t < a ? fnuU(t, P.a - .3, a) * .999 : 1 + (t - a) / 1.5; lightsBegin(); T0(); senGotaSK(put, t, { u, gorda: g2 ? 1.55 : 1.1, zoom: g2 ? 1.7 : 1.25, items: () => {} }); }
  else if (n === 'skiIns') utdMascaraPintaSK(t, { n: 'nombre', runas: 0, tac: false });
  else if (n === 'vieneIns') { camSet({ ...PUE_ENC_SK.barre.negro }); pueBarreSK(put, t, { luces: 1 - .72 * fnuU(t, P.a + .1, P.a + .8), negro: .25, viene: .03 + .62 * fnuU(t, P.a + .1, P.b + .6), items: () => {} });   /* las demás luces bajan: solo se mira la que viene */ }
  else if (n === 'nudillosIns') utdNudillosPintaSK(t, { blanda: true, golpes: T.nudillos });
  else if (n === 'abiertaIns') utdManoAbiertaPintaSK(t); }
/* ---------- los otros sitios que se ven desde arriba ---------- */
function fnuSitioSK(t, P) { const F = SKFAR;
  if (P.n === 'puebloSitio') { const e = P.e, s = fnuTr(t, P.b - 1.1, P.b); camSet({ x: 0, y: -330 - 60 * s, z: -260, zoom: 1.0, tx: 0, ty: 120 + 620 * s }); lightsBegin(); T0(); luzNocheSK('ventisca');
    const L = [[-900, 760], [-250, 1010], [330, 1130], [820, 1500], [560, 640]]; const x = lerp(-1300, 1500, fnuU(e, 0, P.b - P.a - .4)), z = 1100; luzHazManchaSK(x, 40, z, 620, { k: 1 });
    senTejadosSK(put, t, { items: (put_, tt, D) => { luzRayoSK(put_, t, [1180, 1330, 3300], [x, 30, z], { on: 1, r0: 40, r1: 260, mancha: false }); luzVentiscaSK(put_, t, { cerca: .5 }); } }); }
  else { camSet({ x: 60, y: -760, z: -900, zoom: 1.6, tx: 0, ty: -420 }); lightsBegin(); T0(); luzNocheSK('ventisca'); const c = t - P.a, r = Math.max(0, Math.sin((c + .35) * 2.35)), ab = 26 + 120 * r;
    senPasoSK(put, t, { abre: ab, nube: 0, items: (put_, tt, D) => { luzVentiscaSK(put_, t); const Q = [1, 4, 'amarra', 7, 2, 9]; Q.forEach((q, i) => { const x = [-215, -150, -70, 78, 150, 220][i], z = D.sitios.puerta(x) - 46 - (i % 2) * 14; morPoneSK(put_, t, q, x, z, { anim: 'empuja', dir: x < 0 ? 1 : -1, sem: i, pos: false, ...luzActorSK(x, z, t) }); }); } }); } }
/* por dónde coge Boya el farol de SKI, y el farol en sus aletas: el mismo de siempre (el de K17), no el sencillo de K15 */
const fnuAsaBoyaSK = R => [R.farol[0], R.farol[1] + 6, R.farol[2]];
const fnuFarolBoyaSK = (put_, t, R) => { const p = fnuAsaBoyaSK(R); return utdFarolSK(put_, t, p[0], p[1], p[2], { zs: p[2] - 1, foco: true, mece: .25 }); };
/* ---------- la linterna ---------- */
const FNU_S_SK = { ski: [-132, 690], boya: [-60, 652], pliego: [112, 640], brusca: [-262, 720] };
function fnuLinternaSK(t, P) { camSet(farCamSK(P.A, P.B, P.rap ? fnuS(P.e / P.rap) : fnuS(P.u))); farLinternaSK(put, t, { ...(P.sx ? { senoraX: P.sx } : {}), items: (put_, tt, D) => fnuLinItemsSK(put_, t, D, P) }); }
function fnuLinItemsSK(put_, t, D, P) { const F = SKFAR, T = fnuTfSK(), S = FNU_S_SK, n = P.n, ski = o => fnuSkiSK(put_, t, o.x ?? S.ski[0], o.z ?? S.ski[1], D, o);
  const boya = (o = {}) => { const x = o.x ?? S.boya[0], z = o.z ?? S.boya[1]; return morBoyaSK(put_, t, x, z, D.opcSK(x, z, { dir: -1, anim: 'reposo', vaho: true, ...o })); };
  const pli = (o = {}) => { const x = o.x ?? S.pliego[0], z = o.z ?? S.pliego[1]; return pliego10SK(put_, t, x, z, D.opcSK(x, z, { dir: -1, anim: 'reposo', ...o })); };
  const bru = (o = {}) => { const x = o.x ?? S.brusca[0], z = o.z ?? S.brusca[1]; return brusca10SK(put_, t, x, z, D.opcSK(x, z, { dir: 1, anim: 'quieta', ...o })); };
  if (n === 'llegan') { const v = 74, x0 = 118, d = Math.min(x0 - S.ski[0], (t - F.A) * v), xs = x0 - d, an = d < x0 - S.ski[0]; ski({ x: xs, dir: -1, anim: an ? 'andaFarol' : 'sinAire10', recorrido: d });
    const db = Math.min(96, (t - F.A) * 60); boya({ x: 110 - db, dir: -1, anim: db < 96 ? 'corre' : 'mira', paso: db }); const dc = Math.min(262, (t - F.A) * 62); bru({ x: -dc, z: 720, dir: -1, anim: 'contraViento', recorrido: dc }); const dp = Math.min(70, Math.max(0, t - F.A - 1.2) * 40); pli({ x: 210 - dp, anim: dp < 70 && dp > 0 ? 'andar' : 'reposo' }); }
  else if (n === 'aire') { ski({ dir: 1, anim: 'sinAire10' }); bru({ anim: 'quieta' }); boya({ x: 14, anim: 'mira', mira: [-.4, -.1] }); }
  else if (n === 'callan') { ski({ dir: 1, anim: 'miraFarol', expr: 'triste' }); bru({ anim: 'notaFarol' }); boya({ x: 8, anim: 'seCalla', t0: P.a - .2 }); }
  else if (n === 'frio') { ski({ dir: 1, anim: 'miraFarol', expr: 'triste' }); }
  else if (n === 'casi') { const m = t > P.a + .55; ski({ dir: 1, anim: m ? 'bizquea' : 'miraFarol', ...(m ? { t0: P.a + .55 } : {}) }); bru({ x: -250, anim: 'notaLumbre', dur: 1.3, t0: P.a }); }
  else if (n === 'ahora') { const R = ski({ x: -112, dir: 1, anim: 'vuelca', u: fnuU(t, F.vuelca - .1, F.vuelca + .8), fl: { vacio: t > F.vuelca + .3 } }); boya({ x: -8, z: 646, dir: -1, anim: 'salta' }); bru({ x: -276 }); if (R && R.farol) utdChispaLenteSK(put_, t, [R.farol[0], R.farol[1] - 20, 680], [D.mecha[0], D.mecha[1], 680], { foco: false, R: 20 }); }
  else if (n === 'chispa') { ski({ x: -124, dir: 1, anim: 'miraFarol', expr: t < F.luz ? 'neutro' : 'alarma', fl: { vacio: t < F.luz } }); boya({ x: -84, dir: 1, anim: t < F.luz ? 'mira' : 'muda' }); if (t < F.luz) { D.pesos && 0; utdChispaLenteSK(put_, t, D.lente, D.lente, { foco: true, R: 60, zs: 640 }); } }
  else if (n === 'entregada') { pli({ x: 116, dir: -1, anim: 'habla' }); ski({ x: -112, z: 672, dir: 1, anim: 'miraFarol', expr: 'neutro' }); boya({ x: 6, z: 660, dir: -1, anim: 'muda' }); }
  else if (n === 'rescoldo') { const R = ski({ dir: 1, anim: 'calienta', pintaFarol: false }), p = (R && R.rescoldo) || [-90, 70, 690]; bru({ x: -256 }); /* el farol, en la única mesa que hay: Pliego */ const Q = pli({ x: p[0] + 4, z: 684, k: 1.15, anim: 'reposo' }), a = Q && Q.asiento ? Q.asiento[1] : 38; utdFarolSK(put_, t, p[0] + 2, a, 683, { ancla: 'pie', foco: true }); }
  else if (n === 'detras' || n === 'frioque') { const r = n === 'frioque'; ski({ dir: 1, anim: r ? 'sarcasmo10' : 'sarcasmo10' }); boya({ x: -40, dir: 1, anim: r ? 'seTapa' : 'muda', ...(r ? { t0: P.a + .3 } : {}) }); bru({ x: -262, dir: 1 }); }
  else if (n === 'grupo') { ski({ dir: 1, anim: 'sarcasmo10' }); boya({ x: -50, dir: 1, anim: 'muda' }); bru({ x: -250 }); pli({ x: 112, dir: 1, anim: 'mira10', t0: P.a, dur: 2 }); }
  else if (/^(noCerca|avalancha|debajo|saltar)$/.test(n)) { ski({ dir: 1, anim: 'quieto10', expr: n === 'debajo' ? (t < P.a + 2.1 ? 'sarcasmo' : 'parpadeo') : 'neutro' }); }
  else if (n === 'vuelve') { const u = fnuU(t, T.gira, T.gira + 1.5); ski({ dir: 1, anim: u > 0 ? 'seVuelve' : 'quieto10', u, expr: u > 0 ? undefined : 'alarma' }); boya({ x: -40, dir: 1, anim: 'conGorro' }); bru({}); }
  else if (n === 'esaes') { ski({ x: -190, z: 840, vista: 'espalda', anim: 'reposo' }); boya({ x: -108, z: 830, dir: 1, anim: 'muda' }); }
  else if (n === 'boya') { ski({ x: -156, dir: 1, anim: 'quieto10' }); boya({ x: -52, dir: -1, anim: 'habla' }); }
  else if (n === 'ytu') { ski({ dir: 1, anim: 'bronca' }); boya({ x: -20, dir: -1, anim: 'mira' }); }
  else if (n === 'irnos') { pli({ x: 100, dir: -1, anim: 'habla' }); }
  else if (n === 'pierde') { boya({ x: -70, dir: -1, anim: 'habla' }); ski({ x: -160, dir: 1, anim: 'miraFarol' }); }
  else if (n === 'mirafarol') { ski({ dir: 1, anim: 'miraFarol', expr: 'abajo' }); }
  else if (n === 'piensa') { ski({ dir: 1, anim: 'miraFarol', expr: t < P.a + .8 ? 'abajo' : 'neutro' }); boya({ x: -34, anim: 'mira' }); }
  else if (n === 'da') { const u = fnuU(t, F.da, F.da + 1.55), R = ski({ x: -146, dir: 1, anim: 'daFarol', u, farol: 'I', pintaFarol: false }), B = boya({ x: -58, dir: -1, anim: t < T.cede + .5 ? 'coge' : 'conFarol', t0: T.cede - .5, farol: false });
    /* UN solo farol, siempre: cuelga de la mano de SKI, pasa y se queda en las aletas de Boya */ const k = fnuTr(t, T.cede - .04, T.cede + .26), a = R.farol, b = fnuAsaBoyaSK(B), q = [0, 1, 2].map(m => lerp(a[m], b[m], k)); utdFarolSK(put_, t, q[0], q[1], q[2], { rot: (R.farolG || 0) * PI / 180 * (1 - k), zs: Math.min(a[2], b[2]) - 1, foco: true, mece: .5 - .25 * k }); }
  else if (n === 'quedar') { fnuFarolBoyaSK(put_, t, boya({ x: -66, dir: -1, anim: 'conFarol', farol: false })); }
  else if (n === 'deeso') { ski({ dir: 1, anim: 'manoAbierta' }); fnuFarolBoyaSK(put_, t, boya({ x: -40, dir: -1, anim: 'conFarol', farol: false })); } }

/* =====================================================================
   8 · NO SOY UN TRINEO
   ===================================================================== */
/* gira (y aplasta) en pantalla todo lo que pinte f alrededor de (px, py): los sprites van con setTransform absoluto, así que se antepone la matriz a cada uno */
function fnuGiraSK(px, py, ang, sx, sy, f) { const P = CanvasRenderingContext2D.prototype, c = Math.cos(ang), s = Math.sin(ang), A = c * sx, B = s * sx, C = -s * sy, D_ = c * sy, E = px - A * px - C * py, G = py - B * px - D_ * py;
  ctx.setTransform = function (a, b, c_, d, e, g) { return P.setTransform.call(this, A * a + C * b, B * a + D_ * b, A * c_ + C * d, B * c_ + D_ * d, A * e + C * g + E, B * e + D_ * g + G); };
  try { T0(); f(); } finally { delete ctx.setTransform; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; T0(); } }
let FNU_TR_SK = null;
/* los planos. pl: la vista de E12; q: el encuadre propio { d (a qué distancia está la cámara), ps (unidades por cm en el trineo), dx (cuánto mira por delante), al (el alto que queda en medio) } */
function fnuTrPlanosSK() { if (FNU_TR_SK) return FNU_TR_SK; const T = SKTIN, A = senTrineoTabSK(), cae = T.A + (A.cae || 0) * A.dt; FNU_TR_SK = [
  [T.A, 'sale', 'lado', { d: 620, ps: 2.5, dx: 70, al: 78 }], [T.trineo - .15, 'pliego1', 'cerca', { d: 480, ps: 4.5, dx: 6, al: 50 }], [T.contrario - .15, 'contrario', 'frente', { ps: 3.1, ty: 206 }], [T.poner - .15, 'pliego2', 'cerca', { d: 480, ps: 7.4, dx: 14, al: 31 }],
  [T.despierta - .15, 'despiertaIns'], [T.despierta + 2.5, 'miran', 'frente', { ps: 2.9, ty: 330 }], [T.salto - .12, 'salto', 'salto', { d: 860, ps: 2.15, dx: 60, al: 104 }], [cae + .22, 'detras', 'detras', { ps: 2.5 }], [T.borrego - .1, 'borrego', 'borrego', { d: 620, ps: 2.75, dx: 64, al: 40 }], [T.noabrigue - .15, 'noabrigue', 'frente', { ps: 3.1, ty: 206 }],
  [T.nieve - .12, 'nieve', 'cerca', { d: 480, ps: 4.9, dx: 8, al: 84 }], [T.llega - .95, 'encima', 'frente2', {}], [T.llega - .1, 'llega', 'llega', {}], [T.END - 1, 'final', 'frente', { ps: 2.9, ty: 330, fin: true }]].map(([a, n, p, q]) => [a, n, p, null, { q: q || {}, cae }]).sort((x, y) => x[0] - y[0]); return FNU_TR_SK; }
/* la cámara: la de E12 si no hay encuadre propio. Con el golpe del aterrizaje */
function fnuTrCamSK(t, P, q) { const Q = P.q, c = senTrineoCamSK(P.A, t), b = 5 * Math.sin(t * 9.1) + 3 * Math.sin(t * 15.7) + 2.2 * Math.sin(t * 31), g = t > P.cae ? 26 * Math.exp(-(t - P.cae) * 7) * Math.cos((t - P.cae) * 34) : 0;
  if (Q.d) { c.x = q.s + Q.dx; c.y = -(q.cam + Q.al + b * .5 + g); c.z = q.l - Q.d; c.zoom = Q.ps * Q.d / FOC; c.tx = 0; c.ty = 0; if (P.n === 'salto') c.y -= .85 * Math.max(0, q.alto - q.cam); if (P.n === 'sale') c.x += 560 * Math.pow(1 - clamp(P.e / 1.15), 2.4); }
  else if (Q.ps && /^frente/.test(P.A)) { const d = Q.fin ? Math.max(170, Math.min(640, SEN_LAD_SK.tab.fin - q.s - 60)) : 640, s1 = q.s + d; c.x = q.l + 24 * Math.sin(t * .8); c.y = -(Math.max(senAltoLadSK(s1, q.l), q.cam - SEN_LAD_SK.cuesta * d) + 150 + b + g); c.z = -s1; c.zoom = Q.ps * d / FOC; const s = Q.ps, gy = (-q.alto - c.y) * s; c.ty = Q.ty - gy; }
  else if (Q.ps) { const k = Q.ps * 560 / FOC / c.zoom; c.zoom *= k; c.ty = c.ty * k * .9 - 170; c.y -= g; }
  return c; }
/* las chimeneas que hay que esquivar en el plano de espaldas: a qué hora pasa cada una y por qué lado */
const fnuChimSK = () => { const c = fnuTrPlanosSK()[0][4].cae + .22; return [[c + .42, 1], [c + .8, -1]].filter(k => k[0] < SKTIN.borrego - .02); };
/* cuánto se inclinan al esquivarlas */
const fnuEsqSK = t => { let a = 0; for (const [h, sg] of fnuChimSK()) a += sg * Math.exp(-Math.pow((t - h + .06) / .16, 2)); return a; };
/* una chimenea entera, con su gorro de nieve: solo para pasar volando */
let FNU_CHI_SK = null;
function fnuChimPintaSK() { if (FNU_CHI_SK) return FNU_CHI_SK; const w = 30, h = 46, c = mk(w, h), g = c.getContext('2d'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (y > 8 && (x < 3 || x > w - 4)) continue; const f = (y >> 2), junta = y % 4 === 3 || (x + (f & 1) * 4) % 8 === 0, l = 1 - x / w * .55; let k = junta ? [120, 70, 60] : [210 * l + 45, 92 * l + 22, 62 * l + 12]; if (y < 5 + 1.4 * Math.sin(x * .33)) k = [255, 255, 255]; else if (y < 9) k = [150 * l + 60, 70 * l + 30, 50 * l + 24]; g.fillStyle = `rgb(${k.map(Math.round)})`; g.fillRect(x, y, 1, 1); } return FNU_CHI_SK = c; }
/* el grupo del trineo en el sitio de la vista. En el aire, SKI se despega de la tapa; al caer, todo se aplasta */
function fnuGrupoSK(put_, t, D, P, vi) { const q = D.q, es = vi === 'detras' ? fnuEsqSK(t) : 0, [x0, y, z] = D.trineo, x = x0 + 62 * es, L = [], g = (zz, f) => L.push([zz, f]), op = D.opcSK(x, z, {}), k = 1.5, cae = P.cae, e = t - cae, sq = e > 0 ? .3 * Math.exp(-e * 7) * Math.cos(e * 26) : 0, sube = clamp(q.aire / 60) * (e < 0 ? 1 : 0), hueco = 26 * fnuS(clamp((t - SKTIN.salto - .3) / .5)) * (e < 0 && t > SKTIN.salto ? 1 : 0) * (e > -.14 ? clamp(-e / .14) : 1);
  const R0 = pliego10SK(g, t, x, z, { ...op, y, k, anim: P.pli || 'trineo', dir: 1 });
  const S = fnuSkiSK(g, t, R0.asiento[0], z - .5, D, { y: R0.asiento[1] + hueco, anim: P.ski || 'trineo', dir: 1, ...(P.so || {}) });
  brusca10SK(g, t, x - (vi === 'lado' ? 138 : 118), z + (vi === 'lado' ? 4 : 40), { ...op, y, anim: 'trineo10', dir: 1 });
  const p = toPx(PJ(x, -y, z)), a = vi === 'lado' ? q.ang + .05 * Math.sin(t * 11) : .05 * Math.sin(t * 7) + .3 * es; put_(z, () => fnuGiraSK(p[0], p[1], a, 1 + sq * .55 - .05 * sube, 1 - sq + .07 * sube, () => { L.sort((m, n) => n[0] - m[0]); for (const [, f] of L) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } })); return { S, R0 }; }
/* el Borrego corre AL LADO: los alcanza por detrás, se pone delante sin despeinarse, ofrece el abrigo, y se va quedando */
function fnuBorregoSK(put_, t, D, P, vi) { const T = SKTIN, q = D.q; let ds, dl; if (vi === 'lado') { ds = b10Keys([[P.a, -330], [P.a + .75, 118], [P.b - .3, 128], [P.b, 112]], t); dl = -62; } else { ds = b10Keys([[P.a, 40], [P.a + .55, 10], [P.a + 1.45, -900]], t); dl = b10Keys([[P.a, 128], [P.a + .5, 140], [P.a + 1.45, 330]], t); }
  const s = q.s + ds, l = q.l + dl, w = senAMundoSK(SEN_VISTA_SK[vi], s, l), y = senAltoLadSK(s, l) + 7 * Math.abs(Math.sin(t * 17)); vecBorregoSK(put_, t, w[0], w[1], { ...D.opcSK(w[0], w[1], {}), y, anim: 'corre', vel: 3.4, dir: vi === 'lado' && t > P.a + .75 ? 1 : 1 });
  put_(w[1] - 3, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const c = Math.max(2, Math.round(2.6 * PS(w[1]) * U)); for (let i = 0; i < 16; i++) { const u = (t * 3.1 + i / 16) % 1, h = j => hsh(i * 3.1 + Math.floor(t * 3.1 + i / 16) * 7, j), p = toPx(PJ(w[0] - (vi === 'lado' ? 90 * u : (h(1) - .5) * 80), -(y + 46 * h(2) * u * (1.6 - u)), w[1])); ctx.globalAlpha = .9 * (1 - u); ctx.fillStyle = h(3) > .5 ? '#dfeaff' : '#a9c0ee'; ctx.fillRect(Math.round(p[0] / c) * c, Math.round(p[1] / c) * c, c * (h(4) > .5 ? 2 : 1), c); } ctx.restore(); T0(); }); }
/* lo que pasa pegado a la cámara: nieve estirada, en los planos de lado */
function fnuRafagaSK(put_, t, q, k = 1) { put_(CAM.z + 40, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const c = Math.max(2, Math.round(H / 180)); for (let i = 0; i < 11; i++) { const v = 2.2 + 1.6 * hsh(i, 71), u = (t * v + hsh(i, 72)) % 1, n = Math.floor(t * v + hsh(i, 72)), y0 = hsh(i + n * 13, 73), w = W * (.10 + .16 * hsh(i + n, 74)) * k, x = W * 1.3 - u * W * 1.7, y = H * (y0 * 1.1 - .12) + (W * .5 - x) * -Math.tan(q.ang) * .8, a = .2 + .22 * hsh(i + n, 75); for (let j = 0; j < 7; j++) { ctx.globalAlpha = a * (1 - j / 7); ctx.fillStyle = '#e6eeff'; const xx = x + w * j / 7; ctx.fillRect(Math.round(xx / c) * c, Math.round((y + (xx - x) * Math.tan(q.ang)) / c) * c, Math.ceil(w / 7 / c) * c, c * (hsh(i, 76) > .6 ? 2 : 1)); } } ctx.restore(); T0(); }); }
function sceneTrineoSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKTIN.A); const T = SKTIN, P = fnuPlanoSK(t, fnuTrPlanosSK(), T.END);
  if (P.n === 'despiertaIns') { lightsBegin(); T0(); senSenoraSK(put, t, { items: () => {} }); fnuLadoSK(P); return; }
  const q = senTrineoSK(t), vi = SEN_PLANO_VI_SK[P.A]; if (P.n === 'final') P.q = { ...P.q, ps: lerp(2.7, 4.2, P.u * P.u), ty: lerp(320, 420, P.u) }; camSet(fnuTrCamSK(t, P, q)); lightsBegin(); T0(); luzNocheSK('ventisca');
  Object.assign(P, { pliego1: { pli: 'trineoGrita' }, pliego2: { pli: 'trineoGrita' }, contrario: { ski: 'trineoGrita' }, noabrigue: { ski: 'trineoGrita' }, miran: { so: { expr: 'alarma' } }, final: { so: { expr: 'alarma' }, pli: 'trineoGrita' }, nieve: { ski: 'trineoNieve' } }[P.n] || {});
  if (P.n === 'nieve') { const N = tinksSK().filter(v => v[0] >= T.nieve && v[0] < T.llega).map(v => v[0]); let i = 0; while (i < 2 && t > N[i] + .55) i++; P.so = { parte: ['brazo', 'pierna', 'pie'][i], u: fnuU(t, N[i] - .55, N[i] + .3) }; }
  senLaderaSK(put, t, { plano: P.A, ...(P.n === 'final' ? { dist: lerp(2700, 1000, P.u) } : {}), items: (put_, tt, D) => { luzVentiscaSK(put_, t, { k: .6 }); const G = fnuGrupoSK(put_, t, D, P, vi); luzCaraSK(G.S, t);
    /* la bola de nieve, que ya es de la familia y va engordando */ const ub = fnuU(t, T.A, T.nieve), d = 46 + 84 * ub, sb = Math.min(senTrineoSK(t - .2 - .09 * ub).s, q.s - 205 - d * .5), lb = senCarrilSK(sb), bp0 = senAMundoSK(SEN_VISTA_SK[vi], sb, lb), bp = [bp0[0], 0, bp0[1]]; if (P.n !== 'final') bolaSK(put_, t, bp[0], bp[2] + (vi === 'detras' ? 0 : 30), { d, y: senAltoLadSK(sb, lb) + 14 * Math.abs(Math.sin(t * 6)), recorrido: sb, dir: 1, sombra: false });
    if (P.n === 'borrego' || P.n === 'noabrigue') fnuBorregoSK(put_, t, D, P, vi);
    if (P.n === 'detras') for (const [h, sg] of fnuChimSK()) { const sc = senTrineoSK(h).s, w = senAMundoSK(SEN_VISTA_SK.detras, sc, senCarrilSK(sc) + sg * 88), zz = w[1]; if (zz - CAM.z < 60) continue; put_(zz, () => { const p = PJ(w[0], -senAltoLadSK(sc, senCarrilSK(sc)) + 24, zz), s = PS(zz), im = fnuChimPintaSK(); T0(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1; ctx.drawImage(im, p[0] - 48 * s, p[1] - 146 * s, 96 * s, 146 * s); }); }
    if (vi === 'lado') fnuRafagaSK(put_, t, q, P.n === 'salto' ? .6 : 1); } }); fnuLadoSK(P); }

/* =====================================================================
   LOS INSTANTES FINOS, para la música y el sonido
   ===================================================================== */
function fnuTiemposSK() { const F = SKFAR, T = SKTIN, q = fnuTfSK(), A = senTrineoTabSK(); return {
  SKFAR: { jadea: [F.A + .4, F.nada - .1], salto: F.salto - .1, vuelca: F.vuelca + .25, chispa: q.chispa, luz: F.luz, barcos: fnuBarcosSK(), sello: q.sello, senora: F.senora, gota: q.gota, gota2: q.gota2, crec: q.crec, portones: [F.paso + 1.1, F.paso + 2.5], nudillos: q.nudillos, da: q.cede },
  SKTIN: { cornisa: T.despierta + .3, despega: T.salto, aterriza: T.A + (A.cae || 0) * A.dt, chimeneas: fnuChimSK().map(c => c[0]), nieve: [T.nieve + .5, T.nieve + 1.7, T.nieve + 2.9] } }; }

/* =====================================================================
   LA CARGA: se ensaya el arranque de cada plano sin pintar (las poses quedan hechas) y se pinta uno de cada decorado que se estrena en un corte
   ===================================================================== */
function fnuEnsayaSK(L, fn, dur, paso) { const f0 = flush, l0 = lightsComp, p0 = repPintaSK, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; flush = () => { DLIST = []; }; lightsComp = () => {}; repPintaSK = function (put_, id, f, x, z, o, c) { const R = p0(put_, id, f, x, z, o, c); if (ELENCO[id]) elencoCanvas(id, f); return R; }; ctx.save();
  try { for (let i = 0; i < L.length; i++) { if (/Ins$|Sitio$/.test(L[i][1])) continue; const b = i + 1 < L.length ? L[i + 1][0] : 1e9; for (let t = L[i][0] + .01; t < Math.min(b, L[i][0] + dur); t += paso) { luzEmpiezaSK(t); fn(t); } } } finally { ctx.restore(); flush = f0; lightsComp = l0; repPintaSK = p0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
function fnuPintaCargaSK(L, fn, n) { const pos = POS, cam = { ...CAM }; POS = {}; try { for (const [a, m] of L) if (n.includes(m)) { luzEmpiezaSK(a + .05); fn(a + .05); luzCierraSK(a + .05); } } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
const FNU_CARGA_SK = [], fnuMideSK = f => { const a = performance.now(); f(); FNU_CARGA_SK.push(Math.round(performance.now() - a)); };
LOAD_SK.push(['Pidiéndole un cuento a la lumbre…', () => fnuMideSK(() => fnuEnsayaSK(fnuPlanosSK(), sceneFaroSK, 1.5, .3))], ['Devolviéndole los colores al puerto…', () => fnuMideSK(() => { fnuRastroHazSK(); fnuBarcosSK(); fnuPintaCargaSK(fnuPlanosSK(), sceneFaroSK, ['puebloSitio', 'senoraIns', 'gotaIns', 'pasoSitio', 'selloIns', 'nudillosIns', 'abiertaIns']); })],
  ['Diciéndole a Pliego que no es un trineo…', () => fnuMideSK(() => { fnuEnsayaSK(fnuTrPlanosSK(), sceneTrineoSK, .9, .3); fnuPintaCargaSK(fnuTrPlanosSK(), sceneTrineoSK, ['sale', 'contrario', 'detras']); })]);
