/* =====================================================================
   LA ÚLTIMA TARDE · LA HISTORIA EN EL TIEMPO (ver GUION.md)
   Todo lo que pasa es una función de t: dónde está el lobo, qué hace la cabeza, qué lleva en la boca, cómo está la tela,
   qué queda en el arbusto, dónde está la cámara. Aquí no se pinta nada.
   ===================================================================== */
const HIS = { T_BOSQUE: 50, DUR: 108 };
/* curvas de una variable: lista de [t, valor] con suavizado entre claves */
function kf(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [t0, a] = K[i], [t1, b] = K[i + 1]; if (t <= t1) { const e = sm((t - t0) / (t1 - t0)); return Array.isArray(a) ? a.map((x, j) => lerp(x, b[j], e)) : lerp(a, b, e); } } return K[K.length - 1][1]; }
/* velocidad → distancia (integrada una vez) */
function hTabla(vel, t0, t1, dt = 1 / 120) { const T = [0]; let s = 0; for (let t = t0; t < t1; t += dt) { s += vel(t) * dt; T.push(s); } return t => { const k = clamp((t - t0) / dt, 0, T.length - 1), i = Math.floor(k); return lerp(T[i], T[Math.min(T.length - 1, i + 1)], k - i); }; }
const win = (t, a, b, r = .8) => sm((t - a) / r) * (1 - sm((t - b + r) / r));

/* ---------- el bosque ---------- */
const HB_Z0 = -5;                                                                                    /* donde empieza a andar */
function hbCamino(s) { const z = HB_Z0 - s, x = GL_SENDA(z), dx = (GL_SENDA(z - .1) - x) / .1; return { x, z, yaw: Math.atan2(1, dx) }; }
const HB_VEL = t => 1.38 * win(t, .2, 15.6, 1.2) + 1.25 * win(t, 40.6, 60, 1.1);
let HB_S = null;
let HB_STOP = null;   /* {s, raíz (mat4), centro de la tela, arbusto, setas, tronco} */
function hbPrep() {
  HB_S = hTabla(HB_VEL, 0, 60);
  const s = HB_S(17), A = loboAndar(hbCamino, glAltura, s, 0), R = A.root, W = p => { const q = m4.p(R, p); q[1] = glAltura(q[0], q[2]); return q; };
  HB_STOP = { s, root: R, tela: W([.50, 0, .0]), arbusto: W([.56, 0, -.56]), setas: W([.36, 0, .26]), tronco: W([-.25, 0, 1.3]), yaw: hbCamino(s).yaw };
  /* claros en el bosque para la parada (sin hierba, piedras ni árboles encima) */
  return [[HB_STOP.tela[0], HB_STOP.tela[2], 1.2], [HB_STOP.arbusto[0], HB_STOP.arbusto[2], 1.0], [HB_STOP.tronco[0], HB_STOP.tronco[2], 1.8]];
}
/* el arbusto de bayas: hojas y bayas, cada baya con el instante en que se la lleva */
let HB_ARB = null, HB_SETAS = null;
const HB_COGE = [[20.3, 22.2], [23.7, 25.6], [27.1, 29.0]];                        /* [cuando muerde, cuando suelta en la tela] · bayas */
const HB_COGE_S = [[30.5, 32.6], [34.1, 35.6]];                                    /* setas */
function hbArbusto() {
  const R2 = mulberry32(31), c = HB_STOP.arbusto, hojas = [], bayas = [];
  for (let i = 0; i < 560; i++) { const a = R2() * TAU, e = Math.acos(1 - R2() * 1.6), r = .42 * (.75 + .25 * R2()), x = c[0] + Math.cos(a) * Math.sin(e) * r * 1.1, y = c[1] + .30 + Math.cos(e) * r * .8, z = c[2] + Math.sin(a) * Math.sin(e) * r;
    hojas.push([x, y, z, .055 + .03 * R2(), R2() * TAU, 1, R2(), (R2() - .3) * 1.4]); }
  /* bayas por el lado que da al lobo; cada mordisco se lleva las cinco más cercanas a la boca */
  const lado = n3(v3.sub(HB_STOP.tela, c));
  for (let i = 0; i < 26; i++) { const a = Math.atan2(lado[2], lado[0]) + (R2() - .5) * 2.4, h = .12 + R2() * .5, r = .40 * Math.sqrt(1 - Math.pow((h - .3) / .45, 2)) + .02;
    bayas.push({ p: [c[0] + Math.cos(a) * r, c[1] + h, c[2] + Math.sin(a) * r], tono: R2(), hasta: 1e9 }); }
  bayas.sort((p, q) => v3.len(v3.sub(p.p, HB_STOP.tela)) - v3.len(v3.sub(q.p, HB_STOP.tela)));
  HB_COGE.forEach(([tm], k) => bayas.slice(k * 5, k * 5 + 5).forEach(b => b.hasta = tm + .15));
  HB_ARB = { hojas, bayas };
  /* las setas, junto al tronco */
  const s = [];
  /* dos corros al alcance de la boca (junto a la mano izquierda) y dos más cerca del tronco, que se quedan */
  const G = [[.40, .19, 3, .05], [.30, .31, 2, .045], [.32, .62, 2, .08]];
  for (const [x, z, n, r0] of G) { const c0 = m4.p(HB_STOP.root, [x, 0, z]); for (let i = 0; i < n; i++) { const a = R2() * TAU, r = r0 * (.4 + .6 * R2()); s.push({ p: [c0[0] + Math.cos(a) * r, 0, c0[2] + Math.sin(a) * r], esc: .8 + .5 * R2(), tono: R2(), hasta: 1e9 }); } }
  for (const q of s) q.p[1] = glAltura(q.p[0], q.p[2]) - .005;
  s.slice(0, 3).forEach(q => q.hasta = HB_COGE_S[0][0] + .15); s.slice(3, 5).forEach(q => q.hasta = HB_COGE_S[1][0] + .15);
  HB_SETAS = s;
}
/* lo que hay sobre la tela: [clase (0 baya, 2 seta), u, v, desde] */
const HB_EN_TELA = (() => { const R2 = mulberry32(77), o = [];
  HB_COGE.forEach(([, ts], k) => { for (let i = 0; i < 5; i++) o.push([0, .5 + (R2() - .5) * .32, .5 + (R2() - .5) * .32, ts + .1, R2()]); });
  HB_COGE_S.forEach(([, ts], k) => { for (let i = 0; i < (k ? 2 : 3); i++) o.push([2, .5 + (R2() - .5) * .3, .5 + (R2() - .5) * .3, ts + .1, R2()]); });
  return o; })();
/* la cabeza del lobo en la parada: claves [t, [cuello cabeceo, cuello giro, cabeza cabeceo, cabeza giro, boca]].
   Los ángulos no se escriben a mano: hbApunta busca los que llevan la boca a cada punto (baya, seta, tela, nudo). */
let HB_CABEZA = null;
function hbPoseParada(k) {
  const A = loboAndar(hbCamino, glAltura, HB_STOP.s, 0);
  return { root: A.root, J: loboPose({ pies: A.pies, pasoAlto: A.alto, bob: A.bob, lomo: A.lomo, cuello: [k[0], k[1]], cabeza: [k[2], k[3], 0], boca: k[4], agacha: k[5] || 0, cola: [0, 0], orejas: 0 }) };
}
function hbApunta(meta, boca = .38, sesgo = [-.4, 0, .4, 0, 0]) {
  const lo = [-1.3, -.95, -.12, -.55, 0], hi = [.35, .95, 1.05, .55, .4];
  const pose = x => hbPoseParada([x[0], x[1], x[2], x[3], boca, x[4]]);
  const coste = x => v3.len(v3.sub(loboBoca(pose(x)), meta)) + .02 * x.reduce((a, v, i) => a + (v - sesgo[i]) ** 2, 0);
  let x = sesgo.concat([0, 0, 0, 0, 0].slice(sesgo.length)), c = coste(x);
  for (let paso = .3; paso > .004; paso *= .6) for (let it = 0; it < 4; it++) {
    let mejoro = false;
    for (let i = 0; i < 5; i++) for (const d of [paso, -paso]) { const y = x.slice(); y[i] = clamp(y[i] + d, lo[i], hi[i]); const cy = coste(y); if (cy < c) { x = y; c = cy; mejoro = true; } }
    if (!mejoro) break; }
  return x;
}
const hbCon = (x, b) => [x[0], x[1], x[2], x[3], b, x[4]];
function hbCabezaPrep() {
  const cen = L => L.reduce((a, q) => v3.add(a, v3.mul(q.p, 1 / L.length)), [0, 0, 0]);
  const suelo = [HB_STOP.tela[0], glAltura(HB_STOP.tela[0], HB_STOP.tela[2]), HB_STOP.tela[2]];
  const con = hbCon;
  const telaX = hbApunta(v3.add(suelo, [0, .17, 0]), .12), nudoX = hbApunta(v3.add(suelo, [0, .05, 0]), .4, [-.6, 0, .5, 0, .1]);
  const walk = [-.04, 0, .16, 0, .12], tela = con(telaX, .12), telaA = con(telaX, .42), alza = [-.35, 0, .3, 0, .2];
  const K = [[0, walk], [15.6, walk], [16.8, tela], [17.6, telaA], [18.4, [-.4, 0, .4, 0, .25]], [19.4, [-.2, -.2, .2, 0, .1]]];
  const bocado = (tm, ts, meta) => { const x = hbApunta(meta, .38, [-.5, 0, .4, 0, .1]), a = con(x, .38), c = con(x, .08);
    K.push([tm - .9, a], [tm - .1, a], [tm + .25, c], [ts - .8, con(telaX, .08)], [ts - .2, tela], [ts + .1, telaA], [ts + .5, alza]); };
  HB_COGE.forEach(([tm, ts]) => bocado(tm, ts, cen(HB_ARB.bayas.filter(b => b.hasta === tm + .15))));
  HB_COGE_S.forEach(([tm, ts]) => bocado(tm, ts, v3.add(cen(HB_SETAS.filter(q => q.hasta === tm + .15)), [0, .05, 0])));
  /* junta la tela con el hocico, muerde el nudo y levanta */
  const izq = hbApunta(m4.p(HB_STOP.root, [.62, .12, .22]), .15), der = hbApunta(m4.p(HB_STOP.root, [.62, .12, -.22]), .15);
  K.push([36.4, con(der, .15)], [37.2, con(izq, .15)], [38.0, con(telaX, .15)], [38.9, con(nudoX, .4)], [39.4, con(nudoX, .12)], [40.4, [.0, 0, .18, 0, .14]], [41, walk]);
  HB_CABEZA = K.map(([t, v]) => [t, v.length === 5 ? [...v, 0] : v]).sort((a, b) => a[0] - b[0]);
}
/* la tela en el bosque */
function hbTela(t, L) {
  const boca = loboBoca(L);
  if (t < 17.3) return { g: 1, nudo: boca, hondo: .17, ancho: .05, vaiv: Math.sin(t * 4.4) * .12, dir: HB_STOP.yaw, centro: [HB_STOP.tela[0], HB_STOP.tela[2]], yaw: HB_STOP.yaw, alt: glAltura };
  const c = [HB_STOP.tela[0], HB_STOP.tela[2]], suelo = [c[0], glAltura(c[0], c[1]) + .17, c[1]];
  if (t < 35.8) { const e = sm((t - 17.3) / 1.6); return { g: 1 - e, nudo: v3.lerp(boca, v3.add(suelo, [0, -.2, 0]), e), hondo: .17, ancho: .06, centro: c, yaw: HB_STOP.yaw, alt: glAltura }; }
  /* se junta (con el hocico) y queda el saco; al morder, el nudo sigue a la boca */
  const gg = sm((t - 35.8) / 2.2), coge = sm((t - 39.0) / .3), nudo = v3.lerp(v3.add(suelo, [0, -.02 + .05 * gg, 0]), boca, coge);
  return { g: gg, nudo, hondo: .19, ancho: .15, vaiv: coge * Math.sin(t * 4.4) * .16, dir: hbCamino(HB_S(t)).yaw, centro: c, yaw: HB_STOP.yaw, alt: glAltura };
}

/* ---------- la playa ---------- */
const HP = { playa: { z0: -20, pend: .07, curva: 4 }, ella: [0, -9.3], el0: [7.6, -1.6], elC: [5.2, -9.3], el1: [2.06, -9.25], ofr: [1.22, -8.92] };
const hpAlt = (x, z) => glArena(x, z, HP.playa);
let HP_CURVA = null;
function hpPrep() {
  const N = 400, pts = []; let L = 0; const bz = u => { const a = HP.el0, c = HP.elC, b = HP.el1, w = 1 - u; return [w * w * a[0] + 2 * w * u * c[0] + u * u * b[0], w * w * a[1] + 2 * w * u * c[1] + u * u * b[1]]; };
  for (let i = 0; i <= N; i++) { const p = bz(i / N); if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); pts.push(p); pts[i].s = L; }
  HP_CURVA = { pts, L };
}
function hpCamino(s) { const P = HP_CURVA.pts, L = HP_CURVA.L; if (s >= L) { const e = P[P.length - 1]; return { x: e[0] + (s - L) * -1, z: e[1], yaw: PI }; }
  if (s <= 0) { const a = P[0], b = P[1], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d); return { x: a[0] + d[0] / l * s, z: a[1] + d[1] / l * s, yaw: Math.atan2(-d[1], d[0]) }; }
  let i = 1; while (i < P.length - 1 && P[i].s < s) i++; const a = P[i - 1], b = P[i], u = (s - a.s) / (b.s - a.s), d = [b[0] - a[0], b[1] - a[1]]; return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), yaw: Math.atan2(-d[1], d[0]) }; }
const HP_T0 = 52.0, HP_LLEGA = 60.4;
function hpS(t) { const L = HP_CURVA.L, u = (t - HP_T0) / (HP_LLEGA - HP_T0); return u < 0 ? u * L * 1.4 : u > 1 ? L : L * (u + .4 * u * (1 - u)); }
let HP_CABEZA_EL = [[0, [-.02, 0, .16, 0, .14]], [60.4, [-.02, 0, .16, 0, .14]], [61.2, [-.52, 0, .42, 0, .14]], [61.75, [-.55, 0, .45, 0, .45]], [62.4, [-.3, 0, .3, 0, .1]],
  [63.0, [-.72, -.12, .6, 0, .05]], [63.6, [-.74, .12, .6, 0, .05]], [64.3, [-.62, 0, .5, 0, .05]], [65.4, [-.25, 0, .3, 0, .05]], [68.5, [-.2, 0, .32, 0, .05]], [69.5, [-.2, 0, .35, 0, .03]],
  [71.0, [-.25, 0, .25, 0, .03]], [73.5, [-.42, 0, .32, -.1, .02]], [80, [-.44, 0, .34, -.12, .02]], [86, [-.48, 0, .4, -.16, .02]], [97, [-.48, 0, .4, -.16, .02]], [98.5, [-.30, 0, .30, -.05, .02]], [101, [-.46, 0, .38, -.14, .02]]];
/* ella: de costado; levantar la cabeza es girar el cuello hacia arriba (giro negativo), con los ojos medio abiertos */
let HP_CABEZA_ELLA = [[0, [-.12, .18, .05, 0, .02]], [64.2, [-.12, .18, .05, 0, .02]], [66.0, [-.3, -.42, .35, -.15, .02]], [67.6, [-.32, -.40, .45, -.35, .02]], [69.0, [-.22, -.46, .25, .10, .02]],
  [77, [-.22, -.46, .25, .12, .02]], [79.5, [-.18, -.28, .2, .05, .02]], [84, [-.14, -.05, .1, 0, .02]], [86, [-.12, .12, .06, 0, .02]]];
const HP_OJO_ELLA = [[0, .40], [63.5, .40], [65.5, .62], [80, .58], [86, .45], [90.5, .02]];
const HP_ECHADO = [[0, 0], [70.4, 0], [72.9, 1]];
function hpTela(t, L) {
  const boca = loboBoca(L), suelo = [HP.ofr[0], hpAlt(HP.ofr[0], HP.ofr[1]), HP.ofr[1]];
  if (t < 61.85) return { g: 1, nudo: boca, hondo: .19, ancho: .15, vaiv: Math.sin(t * 4.2) * .15 * (t < HP_LLEGA ? 1 : .4), dir: hpCamino(hpS(t)).yaw, centro: HP.ofr, yaw: PI, alt: hpAlt };
  const cae = sm((t - 61.85) / .35), nudo = v3.lerp(boca, v3.add(suelo, [0, .16, 0]), cae), abre = sm((t - 62.7) / 2.0);
  return { g: 1 - abre, nudo: v3.lerp(nudo, v3.add(suelo, [0, -.2, 0]), abre), hondo: .19 * (1 - .4 * cae), ancho: .15, centro: HP.ofr, yaw: PI, alt: hpAlt };
}

/* ---------- los dos lobos en un instante ---------- */
function loboBoca(L) { return v3.lerp(loboPunto(L, 'SN', [-.05, -.03, 0]), loboPunto(L, 'JB'), .5); }
function hLobos(t) {
  if (t < HIS.T_BOSQUE) {
    const s = HB_S(t), mov = clamp(HB_VEL(t) / 1.3), A = loboAndar(hbCamino, glAltura, s, mov, { zancada: .74 }), k = kf(t, HB_CABEZA);
    const J = loboPose({ pies: A.pies, pasoAlto: A.alto, bob: A.bob, lomo: A.lomo, cuello: [k[0], k[1]], cabeza: [k[2], k[3], 0], boca: k[4], agacha: k[5], cola: [-.05 + .06 * Math.sin(t * 1.3), Math.sin(t * 2.2) * .12 * mov + Math.sin(t * .7) * .05], orejas: .05, respira: Math.sin(t * 2.4) * (1 - mov) });
    return { el: { root: A.root, J, pal: 'gris' } };
  }
  /* playa: él llega, deja la tela, se echa; ella de costado */
  const s = hpS(t), mov = t < HP_LLEGA - .3 ? 1 : clamp((HP_LLEGA + .3 - t) / .6), A = loboAndar(hpCamino, hpAlt, s, mov, { zancada: .7 }), k = HP_FORZAR?.el ?? kf(t, HP_CABEZA_EL), ech = kf(t, HP_ECHADO);
  const orej = kf(t, [[0, .05], [64, .05], [66, .45], [92, .55]]);
  const J = loboPose({ pies: A.pies, pasoAlto: A.alto, bob: A.bob * (1 - ech), lomo: A.lomo, cuello: [k[0], k[1]], cabeza: [k[2], k[3], 0], boca: k[4], echado: ech, cola: [.12 + .2 * ech, Math.sin(t * .9) * .05], orejas: orej, respira: Math.sin(t * 1.9) * .6 });
  const ke = HP_FORZAR?.ella ?? kf(t, HP_CABEZA_ELLA), resp = Math.sin(t * 2.3) * kf(t, [[0, .9], [90, .7], [97, .0]]);
  const yb = hpAlt(HP.ella[0], HP.ella[1]), rootE = m4.mul(m4.mul(m4.mul(m4.T(HP.ella[0], yb + .155, HP.ella[1]), m4.Ry(0)), m4.Rx(-PI / 2)), m4.T(0, -.80, 0));
  const pe = { L: [.36, .14, .11], R: [.40, .10, -.11], l: [-.30, .16, .12], r: [-.26, .08, -.11] };
  const JE = loboPose({ pies: pe, cuello: [ke[0], ke[1]], cabeza: [ke[2], ke[3], ke[5] || 0], boca: ke[4], lado: 1, cola: [-.35, .15], orejas: kf(t, [[0, .55], [66, .3], [80, .35], [88, .6]]), respira: resp });
  return { el: { root: A.root, J, pal: 'gris' }, ella: { root: rootE, J: JE, pal: 'blanca', herida: 1, ojo: kf(t, HP_OJO_ELLA) } };
}

/* miradas: ángulos de cuello y cabeza que apuntan el hocico a un punto (los ojos del otro), resueltos al cargar.
   El coste premia que la frente quede hacia arriba (sesgo «arriba»): de costado, levantar la cabeza es enderezarla. */
let HP_FORZAR = null;
function hpMira(quien, t, meta, sesgo, boca = .02, arriba = .2) {
  /* ella puede además rodar la cabeza (de costado, enderezarla es lo que la hace mirar) */
  const nv = sesgo.length, lo = [-1.2, -1.0, -.4, -.7, -.9], hi = [.5, 1.0, 1.0, .7, .9], arma = x => [x[0], x[1], x[2], x[3], boca, x[4] || 0];
  const coste = x => { HP_FORZAR = { [quien]: arma(x) }; const L = hLobos(t)[quien]; HP_FORZAR = null;
    const hb = loboPunto(L, 'HB'), f = n3(v3.sub(loboPunto(L, 'SN'), hb)), lado = n3(v3.sub(loboPunto(L, 'EBL'), loboPunto(L, 'EBR'))), up = v3.cross(lado, f);
    return 1 - v3.dot(f, n3(v3.sub(meta, hb))) + arriba * (1 - up[1]) + .02 * x.reduce((a, v, i) => a + (v - sesgo[i]) ** 2, 0); };
  let x = sesgo.slice(), c = coste(x);
  for (let paso = .3; paso > .004; paso *= .6) for (let it = 0; it < 4; it++) { let mejoro = false;
    for (let i = 0; i < nv; i++) for (const d of [paso, -paso]) { const y = x.slice(); y[i] = clamp(y[i] + d, lo[i], hi[i]); const cy = coste(y); if (cy < c) { x = y; c = cy; mejoro = true; } }
    if (!mejoro) break; }
  return arma(x);
}
function hpCabezaPrep() {
  const ojos = (L) => v3.lerp(loboPunto(L, 'HB'), loboPunto(L, 'SN'), .35);
  const reposo = [-.12, .18, .05, 0, .02, 0], mezcla = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
  const a66 = hpMira('ella', 66, ojos(hLobos(66).el), [-.3, -.4, .3, 0, 0], .02, .6), a75 = hpMira('ella', 75, ojos(hLobos(75).el), [-.25, -.45, .25, 0, 0], .02, .6);
  HP_CABEZA_ELLA = [[0, reposo], [64.2, reposo], [66.0, a66], [67.6, [...a66.slice(0, 4), .08, a66[5]]], [69.0, a75], [77, a75], [79.5, mezcla(a75, reposo, .4)], [84, mezcla(a75, reposo, .8)], [86, reposo]];
  /* él: la mira a los ojos ya echado y luego baja la cabeza junto a la de ella */
  const ellaOjos = ojos(hLobos(75).ella), b75 = hpMira('el', 75, ellaOjos, [-.4, 0, .3, 0], .02, .3), b86 = hpMira('el', 86, v3.add(ellaOjos, [.0, -.12, 0]), [-.5, 0, .4, 0], .02, .3);
  HP_CABEZA_EL = HP_CABEZA_EL.filter(([t]) => t <= 71).concat([[73.5, b75], [80, b75], [86, b86], [97, b86], [98.5, mezcla(b86, b75, .7)], [101, b86]]);
}
