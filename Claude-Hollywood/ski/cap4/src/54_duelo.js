/* =====================================================================
   SKI · capítulo 4 · «Precio por kilo» · director D3 · 54_duelo.js (prefijo due)
   · sceneVentanillasSK(t)  SKVEN  306,7–374,1  el montaje «Vuelva usted mañana» y la letra pequeña
   · sceneDueloSK(t)        SKDUE  374,1–459,9  el juicio por esgrima, a cámara lenta bajo el agua
   · dueTiemposSK()         los golpes que no son marca, para la música
   Todo sale de las marcas de 07_dialogos.js; los desfases relativos están en dueTiemposSK y en el informe.
   En el duelo hay DOS relojes: tr (el de la película: marcas, bocas, burbuja de SKI) y td = dueLentoSK(tr) (el del agua: decorado, público,
   burbujas y bucles), que entre SKDUE.lento y SKDUE.tic corre al 40 %.
   ===================================================================== */
const dueTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const dueEnSK = (t, a, b) => t >= a && t < b;
const dueNadaSK = () => { };
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function duePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc o una función (t, P) que los da; con un empuje lento hasta el corte */
function dueCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* claves [[t, v], …]: lineal, o suave por tramo con s = 1 */
function dueKfSK(t, K, s) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = (t - K[i - 1][0]) / Math.max(1e-3, K[i][0] - K[i - 1][0]); return lerp(K[i - 1][1], K[i][1], s ? sm(u) : u); } return K[K.length - 1][1]; }
function dueLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function dueHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
/* una onomatopeya en el mundo (se pinta al final, encima de todo) */
function dueOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#0c1c2a'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }
const dueOnosSK = (L, t) => { for (const [s, t0, x, h, z, o] of L) dueOnoSK(s, t, t0, x, h, z, o); };
/* un velo plano encima de todo (para los insertos) y las bandas de la cámara lenta */
function dueVeloSK(a, col = '4,14,24') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function dueBandasSK(k) { if (k < .005) return; const h = Math.round(H * .072 * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#02080e'; ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }
/* la luz del decorado para un sprite: la penumbra y el borde; el velo de color de menos de un 12 % no se ve y cuesta una pasada entera (~1 ms por personaje) */
function dueOpcSK(D, x, z) { if (!D || !D.opcSK) return {}; const q = { ...D.opcSK(x, z, {}) }; if (Array.isArray(q.luz)) q.luz = q.luz.filter(l => typeof l === 'number' || (l && (l.a ?? .4) > .12)); if (DUE_LUZ_SK.sinBorde) delete q.borde; return q; }
const DUE_LUZ_SK = { sinBorde: false };   // se fija al empezar cada cuadro (por plano): en los planos muy abiertos el borde no se ve y en los muy cerrados cuesta otra pasada a pantalla casi entera
/* SKI y los demás, ya con el suelo y la luz del decorado. o.tr: el reloj de la película cuando t es el del agua */
function dueSkiSK(put_, t, D, x, z, o = {}) { const tr = o.tr ?? t, q = dueOpcSK(D, x, z), w = { ...skiEstadoSK(tr), ...q, ...o }; delete w.tr;
  if (w.expr === undefined) { const d = dueLineaSK('ski', tr, .3); if (d && d.face && d.face.expr) w.expr = d.face.expr; } if (!w.expr) delete w.expr;
  return skiSK(put_, t, x, z, w); }
const DUE_K1_SK = /^(lenguado|estoque|globo|octavia|burbujero|pez\d|miron\d|funcionario\d?)$/;
function dueMonSK(put_, t, D, id, x, z, o = {}) { const q = dueOpcSK(D, x, z), f = DUE_K1_SK.test(id) ? rep4SerSK : monstruoSK;
  return f(put_, t, id, x, z, { ...q, ...o }) || { cabeza: [x, 80, z], pies: [x, 0, z] }; }
/* un papel legible que cae de golpe en pantalla (x, y en fracciones del cuadro) */
function duePapelSK(que, t, t0, x, y, esc, q, o = {}) { const a = t - t0; if (a < 0) return; const e = 1 - Math.exp(-a * 16);
  rep4InsertoPintaSK(que, { que: q, x: x + (o.dx ?? 0) * (1 - e), y: y - (o.cae ?? .1) * (1 - e) + .006 * Math.exp(-a * 9) * Math.sin(a * 40), esc, a: Math.min(1, a * 14) }); }

/* =====================================================================
   ESCENA 5 · VUELVA USTED MAÑANA
   ===================================================================== */
let DUE_VEN_K_SK = null;
function dueVenPlanosSK() { const S = SKVEN; return DUE_VEN_K_SK || (DUE_VEN_K_SK = [[S.A, 'sale', 1], [S.v3, 'v3', 1.04], [S.bien, 'bien', 1.02], [S.poliza, 'v9', 1.04], [S.vuelve3, 'corre', 1], [S.vuelve3 + 1.15, 'v3b', 1.03],
  [S.marcador, 'marcador', 1.06], [S.marcador + 1, 'suspiro', 1.03], [S.manana, 'v14', 1.04], [S.manana2, 'v14c', 1.05], [S.hincha2, 'v14g', 1.02], [S.octavia, 'v8', 1.04], [S.come, 'come', 1.04], [S.otro, 'otro', 1.03],
  [S.balda, 'balda', 1.08], [S.letra, 'letra', 1], [S.disposicion, 'dos', 1.03], [S.disposicion + 3.5, 'pliC', 1.04], [S.porque, 'skiC', 1.02], [S.mercancias, 'pliC', 1.03], [S.nadie, 'skiC', 1.03], [S.desuso, 'pliC', 1.02],
  [S.porque2, 'skiC', 1.06], [S.puerta, 'puerta', 1.04], [S.pezespada, 'dos2', 1.03]]); }
const DUE_VEN_CAM_SK = {
  sale: (t, P) => [lerp(-1560, -1085, dueTSK(t, SKVEN.A, SKVEN.v3 + .25)) - 40, 790, 3.1, -70, 70, -60, -140],   // con ellos, de cerca: la cola queda detrás
  v3: [-985, 900, 2.5, -165, 0, 250, -170], bien: [-985, 900, 2.6, -165, 0, 250, -170], v3b: [-985, 900, 2.5, -165, 0, 250, -170],
  v9: [-485, 900, 2.5, -165, 0, 250, -170],
  corre: (t, P) => [lerp(-560, -960, sm(P.u)), 900, 1.55, -120, 60, 0, -170],
  marcador: [-250, 720, 2.1, -500, 0, 60, -430], suspiro: [-380, 840, 1.25, -120, 60, -350, -190],
  v14: [15, 900, 2.5, -168, 0, 250, -172], v14c: [-8, 900, 3.5, -176, -10, 330, -178], v14g: [15, 900, 2.15, -178, 0, 200, -176],
  v8: [660, 900, 2.25, -165, 5, 230, -172],
  come: [-1390, 700, 5, -58, 20, 380, -76], otro: [-1490, 780, 2.7, -100, 30, 200, -125],
  puerta: [1130, 620, 1.6, -150, 30, 250, -160] };
const DUE_DEP_CAM_SK = { balda: [-46, 1000, 3.3, -185, 10, 520, -185], letra: [-46, 1000, 3.3, -185, 10, 520, -185], dos: [8, 1000, 3, -160, 60, 480, -175], dos2: [40, 1000, 2.8, -160, 60, 480, -175],
  skiC: [-42, 1000, 4.2, -178, 70, 560, -182], pliC: [48, 1010, 4.5, -152, 60, 580, -170] };
/* las colas del vestíbulo (solo en los planos abiertos: pegadas al mostrador, detrás de los nuestros) */
function dueColasSK(put_, t, D, o = {}) { const q = k => ({ dir: o.dir ?? 1, anim: o.anim, t0: o.t0, ola: o.ola, cada: o.dir === -1 ? () => ({ n: '' }) : undefined, ...k });
  rep4ColaSK(put_, t, -1640, 842, -1400, 842, 4, q({ semilla: 3, n0: 19 }));            // los cuatro que esperan en la 1, «CERRADO»
  rep4ColaSK(put_, t, -860, 838, -330, 838, 6, q({ semilla: 11, n0: 31, alga: 3 }));
  rep4ColaSK(put_, t, -150, 846, 420, 846, 7, q({ semilla: 23, n0: 52 }));
  rep4ColaSK(put_, t, 760, 700, 1235, 700, 6, q({ semilla: 40, n0: 71 })); }
/* el vestíbulo de las ventanillas */
function dueSalaSK(t, P) { DUE_LUZ_SK.sinBorde = P.n === 'puerta' || P.n === 'sale' || P.n === 'corre' || P.n === 'suspiro'; const S = SKVEN, n = P.n, ON = [], tm = S.marcador + .5, tPop = S.hincha2 + 1.7, tPu = S.puerta + .3, Y = 102, ZM = 884;
  camSet(dueCamSK(t, P, DUE_VEN_CAM_SK));
  const cerca = !['sale', 'corre', 'suspiro', 'puerta', 'marcador'].includes(n);
  ventanillasSK(put, t, { turno: t >= tm ? 18 : 17, turnoT: t >= tm ? tm : undefined, puerta: n === 'puerta' ? tPu : 0, temblor: [[tPop, 0, 900, .45], [tPu, 1500, 620, .5]], causticas: cerca || n === 'puerta' ? 0 : undefined,
    items: (put_, t, D) => { const V = D.vent, mon = (id, x, z, o) => dueMonSK(put_, t, D, id, x, z, o);
      if (n === 'sale') { const xp = lerp(-1560, -1085, dueTSK(t, S.A, S.v3 + .25)); dueColasSK(put_, t, D);
        mon('pliego', xp, 772, { anim: 'andar', dir: 1 }); mon('brusca', xp - 140, 812, { anim: 'andar', dir: 1 });
        rep4UtilSK(put_, t, 'numero', xp + 22, 60 + Math.sin(t * 11) * 2, 771, { sombra: false }); }
      else if (n === 'v3' || n === 'bien' || n === 'v3b') { const x0 = V[3].x, ts = n === 'v3b' ? P.a + .22 : S.v3 + 2.02, tp = ts + .62;
        const se = n === 'v3b' && t >= tp;
        mon('funcionario2', x0 + 30, 990, { y: 90, dir: se ? 1 : -1, anim: se ? 'senala' : t >= ts && t < ts + .45 ? 'sella' : 'reposo', t0: se ? tp : ts, una: se || (t >= ts && t < ts + .45), habla: false });
        mon('pliego', x0 - 55, ZM, { y: Y, dir: 1, anim: n === 'v3b' ? 'ofrecer' : t < ts + .25 ? 'ofrecer' : 'emocionado', t0: P.a });
        mon('brusca', x0 + 215, 800, { dir: -1, anim: 'masticar' });
        if (n === 'v3b' && t >= ts + .18) rep4InsertoMundoSK(put_, 'poliza', x0 - 12, 128 + 30 * (1 - Math.exp(-(t - ts - .18) * 7)), 880, { cm: .5 });
        ON.push(['¡PAM!', ts + .18, x0 - 2, 138, 880, { k: .9 }]); }
      else if (n === 'v9') { const x0 = V[9].x, tn = S.polizaE + .02, h = dueHablaSK('funcionario', t);
        mon('funcionario', x0 + 30, 990, { y: 90, dir: -1, anim: t >= tn ? 'senala' : h ? 'hablar' : 'niega', t0: tn, una: t >= tn });
        mon('pliego', x0 - 55, ZM, { y: Y, dir: 1, anim: t < S.poliza + .9 ? 'ofrecer' : 'asustado', t0: P.a });
        mon('brusca', x0 + 215, 800, { dir: -1, anim: 'masticar' }); POS.funcionario = H * .3; }
      else if (n === 'corre') { const xp = lerp(-560, -1055, P.u); dueColasSK(put_, t, D, { anim: 'gira', t0: P.a + .15, ola: .04 });
        mon('pliego', xp, 782, { anim: 'andar', dir: -1, lento: .6 }); mon('brusca', xp + 150, 812, { anim: 'andar', dir: -1, lento: .6 });
        rep4UtilSK(put_, t, 'numero', xp - 22, 60 + Math.sin(t * 17) * 3, 781, { sombra: false });
        bajBurbujasSK(put_, t, xp + 60, -30, 790, { t0: P.a, dur: 1.1, n: 22, alto: 150, ancho: 200, r: 4, v: 60, dir: [260, 0], sem: 5 }); }
      else if (n === 'marcador') dueColasSK(put_, t, D);
      else if (n === 'suspiro') { const ts = S.marcador + 1.1; dueColasSK(put_, t, D, { anim: 'suspira', t0: ts, ola: .015 });
        mon('pliego', -290, 760, { dir: 1, anim: t < ts + .5 ? 'asustado' : 'reposo' }); mon('brusca', -430, 792, { dir: 1, anim: 'masticar' });
        rep4UtilSK(put_, t, 'numero', -268, 60, 759, { sombra: false }); }
      else if (n === 'v14' || n === 'v14c' || n === 'v14g') { const x0 = V[14].x, fuera = t >= tPop; let hin = t < S.hincha1 + .3 ? 0 : rep4HinchaSK(t, S.hincha1 + .3, 0, 1, .55);
        if (t >= S.manana2) dueVenPufSK().forEach((tp, i) => { if (t >= tp) hin = rep4HinchaSK(t, tp, 1 + i * .14, 1.14 + i * .14, .32); });
        if (t >= S.hincha2 + .4) hin = rep4HinchaSK(t, S.hincha2 + .4, 1.42, 1.92, 1.1); if (fuera) hin = rep4HinchaSK(t, tPop, 1.9, 2, .4);
        const af = t - tPop, gy = fuera ? 180 + 46 * (1 - Math.exp(-af * 3)) + 4 * Math.sin(af * 2.2) : 178, hg = dueHablaSK('globo', t);
        mon('globo', x0 + (fuera ? 4 : 0), fuera ? 852 : 990, { y: gy, hinchado: hin, dir: -1, anim: hg ? 'hablar' : !fuera && dueEnSK(t, S.subastan, S.hincha1) ? 'niega' : 'reposo' });
        POS.globo = H * .3;
        mon('pliego', V[14].mostrador.x0 + 24, ZM, { y: Y, dir: 1, anim: fuera ? (af < .45 ? 'golpe' : 'cerrado') : dueHablaSK('pliego', t) ? 'hablar' : t >= S.hincha1 + .3 ? 'asustado' : 'reposo', t0: tPop, una: fuera && af < .45 });
        POS.pliego = H * .3;
        mon('brusca', x0 + 222, 800, { dir: -1, anim: fuera || dueEnSK(t, S.hincha1 + .3, S.hincha1 + 1.5) ? 'mirar' : 'masticar' });
        if (fuera) bajBurbujasSK(put_, t, x0, -178, 860, { t0: tPop, dur: .25, n: 30, alto: 240, ancho: 230, r: 7, v: 120, sem: 9 });
        ON.push(['¡POP!', tPop, x0 + 10, 290, 850, { k: 1.3, dur: 1 }]); }
      else if (n === 'v8') { const x0 = V[8].x, ST = dueSellos8SK(); let en = -1; ST.forEach((ts, i) => { if (t >= ts && t < ts + .48) en = i; });
        mon('octavia', x0 - 24, 992, { y: 74, dir: 1, anim: en >= 0 ? 'sella8' : 'reposo', t0: en >= 0 ? ST[en] : 0, mesa: 11, habla: false });
        mon('pliego', V[8].mostrador.x0 + 26, ZM, { y: Y, dir: 1, anim: t < ST[0] ? 'ofrecer' : 'emocionado', t0: P.a });
        mon('brusca', x0 + 255, 800, { dir: -1, anim: 'masticar' });
        ST.forEach((ts, i) => ON.push(['¡PAM-PAM-PAM-PAM!', ts, x0 + 20, 205 + (i % 2) * 18, 880, { k: .95, dur: .6, rot: -.06 + (i % 2) * .1 }])); }
      else if (n === 'come') { const xb = -1338, xp = -1448, z = 700, tc = S.come + 1, tt = S.traga + .75;
        mon('pliego', xp, z, { dir: 1, anim: t < tc + .2 ? 'reposo' : t < tc + 1.2 ? 'asustado' : t < tt + .9 ? 'reposo' : 'golpe', t0: t < tc + .2 ? P.a : tt + .9, una: t >= tt + .9 });   // el número lo lleva en la boca: nada de ofrecer otro papel
        mon('brusca', xb, z + 6, { dir: -1, anim: t < tc ? 'mirar' : t < tc + 1.5 ? 'comeNumero' : t < tt ? 'masticar' : 'traga', t0: t < tt ? tc : tt, una: t >= tc && (t < tc + 1.5 || t >= tt) });
        if (t < tc + .22) rep4InsertoMundoSK(put_, 'numero', lerp(xp + 36, xb - 44, sm(dueTSK(t, tc, tc + .22))), lerp(47, 72, dueTSK(t, tc, tc + .22)), z - 1, { que: { n: '8.412' }, cm: .5 });
        ON.push(['¡ÑAM!', tc + .22, xb - 30, 104, z, { k: .55 }], ['GLUP', tt + .45, xb - 10, 104, z, { k: .55, rot: .05 }]); }
      else if (n === 'otro') { const DP = D.dispensador, tg = P.a + 1.9;
        mon('pliego', DP.x + 80, DP.z + 4, { dir: -1, anim: t < tg ? 'ofrecer' : t < tg + .45 ? 'golpe' : 'cerrado', t0: t < tg ? P.a : tg, una: t >= tg && t < tg + .45 });
        mon('brusca', DP.x + 200, DP.z + 30, { dir: -1, anim: t < P.a + 1.2 ? 'masticar' : 'ofendida' });
        ON.push(['¡RIS!', P.a + 1, DP.x + 6, 122, DP.z, { k: .6 }]); }
      else if (n === 'puerta') { const PT = D.puerta, xe = dueKfSK(t, [[tPu + .2, 1720], [S.puerta + 1.2, 1592], [S.puerta + 2.6, 1478], [S.pezespada - .2, 1345]]), gira = t < S.puerta + 1.2;
        /* el portazo: toda la cola, que miraba a las ventanillas, se vuelve A LA VEZ hacia la puerta; cuando asoma el pico, se aparta */
        dueColasSK(put_, t, D, gira ? { dir: -1, anim: t >= tPu + .1 ? 'gira' : undefined, t0: tPu + .1 } : { anim: 'aparta', t0: S.puerta + 1.2, ola: .03 });
        bajBurbujasSK(put_, t, 990, -112, 700, { t0: tPu + .22, dur: .12, n: 18, alto: 110, ancho: 520, r: 3.4, v: 70, sem: 15 });
        if (t > tPu) dueMonSK(put_, t, D, 'estoque', xe, PT.z, { dir: -1, anim: t < S.pezespada - .2 ? 'andar' : 'reposo', habla: false, lento: 1.6 });
        bajBurbujasSK(put_, t, PT.x - 30, -150, PT.z, { t0: tPu, dur: .3, n: 26, alto: 260, ancho: 240, r: 6, dir: [-220, 0], sem: 14 });
        ON.push(['¡BLAM!', tPu, PT.x - 150, 330, PT.z, { k: 1.1, dur: .9 }]); }
    } });
  if (n === 'bien') { dueVeloSK(.3 * dueTSK(t, P.a, P.a + .15)); duePapelSK('impreso', t, P.a + .04, .66, .5, 3, { sellos: 1 }); }
  if (n === 'marcador') duePapelSK('numero', t, P.a + .72, .72, .74, 3, { n: '8.412' }, { cae: -.3 });
  if (n === 'v8') { const ST = dueSellos8SK(), Q = [{ sellos: 3 }, { copia: 2, sellos: 5 }, { copia: 3, sellos: 7 }]; Q.forEach((q, k) => duePapelSK('impreso', t, ST[k] + .5, .8 + k * .03, .34 + k * .06, 2, q)); }
  if (n === 'otro') { duePapelSK('numero', t, P.a + 1, .64, .3, 4, { n: '9.760' }, { cae: -.25 }); duePapelSK('marcador', t, P.a + 1.5, .87, .2, 3, { turno: 18 }, { cae: .2 }); }
  dueOnosSK(ON, t); }
/* los cuatro golpes de doña Octavia caen donde los toca el músico (SON_SK.SKVEN.sellos8); de reserva, cada .84 s desde SKVEN.octavia */
function dueSellos8SK() { let Z = null; try { Z = typeof SON_SK !== 'undefined' && SON_SK && SON_SK.SKVEN ? SON_SK.SKVEN.sellos8 : null; } catch (e) { Z = null; }
  return Array.isArray(Z) && Z.length >= 4 && Z.every(v => typeof v === 'number') ? Z.slice(0, 4) : [1, 2, 3, 4].map(k => SKVEN.octavia + k * .84); }
function dueVenPufSK() { const S = SKVEN, d = (S.manana2E - S.manana2) / 3; return [S.manana2 + .02, S.manana2 + d, S.manana2 + 2 * d]; }
/* el reglamento con su letra pequeña (se pinta la primera vez que hace falta) */
let DUE_REGLA_SK = null;
function dueReglaSK() { if (DUE_REGLA_SK) return DUE_REGLA_SK; const c = mk(176, 232), g = c.getContext('2d'); g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 176, 232); g.fillStyle = '#d6c7a4'; g.fillRect(0, 0, 176, 2); g.fillRect(0, 230, 176, 2); g.fillRect(0, 0, 2, 232); g.fillRect(174, 0, 2, 232);
  pxText(g, 'REGLAMENTO DE ADUANAS', 25, 8, 1, '#3a2a22'); pxText(g, 'DE BAJAMAR', 58, 21, 1, '#3a2a22'); g.fillStyle = '#8a3a2c'; g.fillRect(40, 35, 96, 1);
  for (let r = 0; r < 60; r++) { const y = 42 + r * 3; let x = 10 + (r % 9 === 0 ? 8 : 0); while (x < 164) { const w = 2 + Math.floor(hsh(r, x) * 6); if (x + w > 166) break; g.fillStyle = hsh(x, r + 3) < .08 ? '#8a3a2c' : r === 41 ? '#2a2020' : '#7c6c58'; g.fillRect(x, y, w, 1); x += w + 1 + Math.floor(hsh(r + 7, x) * 2); } if (r % 9 === 8) r++; }
  return DUE_REGLA_SK = c; }
function dueLetraSK(t, P) { const S = SKVEN, c = dueReglaSK(), e = Math.max(1, Math.round(3 * H / 720)), a = t - P.a, tl = P.a + 1.45; dueVeloSK(.78);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const x0 = Math.round(W * .5 - c.width * e / 2), y0 = Math.round(H * .5 - c.height * e / 2 - 14 * e * sm(dueTSK(t, P.a, P.b)));
  ctx.fillStyle = 'rgba(2,8,14,.4)'; ctx.fillRect(x0 + 4 * e, y0 + 4 * e, c.width * e, c.height * e); ctx.drawImage(c, x0, y0, c.width * e, c.height * e);
  /* la lupa: recorre la página en zigzag y se para en la línea */
  const u = sm(dueTSK(t, P.a + .15, tl)), lx = x0 + (88 + 50 * Math.sin(u * 9.4) * (1 - u)) * e, ly = y0 + lerp(60, 42 + 42 * 3, u) * e, r = Math.round(H * .215);
  ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, r, 0, TAU); ctx.clip(); ctx.fillStyle = '#f2e8d0'; ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
  const k = e * 4, sx = lx - (lx - x0) / e * 4 * e, sy = ly - (ly - y0) / e * 4 * e; ctx.globalAlpha = 1 - sm(dueTSK(t, tl - .1, tl + .15)); ctx.drawImage(c, sx, sy, c.width * k, c.height * k); ctx.globalAlpha = sm(dueTSK(t, tl - .05, tl + .2));
  const p = Math.max(2, Math.round(2 * H / 720)), cl = dueLupaSK(p); ctx.drawImage(cl, Math.round(lx - cl.width / 2), Math.round(ly - 46 * p)); ctx.restore();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = Math.max(3, H / 110); ctx.beginPath(); ctx.arc(lx, ly, r, 0, TAU); ctx.stroke(); ctx.strokeStyle = '#6b4a22'; ctx.lineWidth = Math.max(6, H / 60); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + r * .74, ly + r * .74); ctx.lineTo(lx + r * 1.35, ly + r * 1.35); ctx.stroke();
  ctx.restore(); T0(); }
/* el texto de la lupa, pintado una vez (bajo el recorte redondo, letra a letra, costaba 8 ms por cuadro) */
let DUE_LUPA_SK = null;
function dueLupaSK(p) { if (DUE_LUPA_SK && DUE_LUPA_SK.p === p) return DUE_LUPA_SK.c; const L = ['DISPOSICIÓN', 'TRANSITORIA CUARTA', '', 'EN DEFECTO DE NOMBRE,', 'LA CONDICIÓN DE PERSONA', 'PODRÁ ACREDITARSE', 'EN DUELO.'];
  const c = mk(140 * p, 92 * p), g = c.getContext('2d'); L.forEach((s, i) => pxText(g, s, Math.round(c.width / 2 - s.length * 3 * p), i * 13 * p, p, i < 2 ? '#8a3a2c' : '#2a2020')); DUE_LUPA_SK = { p, c }; return c; }
/* el depósito: SKI en su balda, con la etiqueta; Pliego sube a leerle el reglamento */
function dueDepositoSK(t, P) { DUE_LUZ_SK.sinBorde = false; const S = SKVEN, n = P.n, ON = [], PZ = S.pezespada, tg = PZ + 3.45; camSet(dueCamSK(t, P, DUE_DEP_CAM_SK));
  depositoSK(put, t, { causticas: 0, rayos: n === 'balda' ? undefined : 0, luces: n === 'balda' ? undefined : 0, agua: .5,   /* luces: 0 en los planos cortos: los halos de los farolillos apenas entran en cuadro y cuestan 5 ms */
    items: (put_, t, D) => { const B = D.balda, xs = -46, xp = 58, zb = B.borde ?? 1000, solo = n === 'balda' || n === 'letra';
    const R = n === 'letra' ? {} : dueSkiSK(put_, t, D, xs, zb, { anim: 'sentadoBalda', y: B.alto, dir: 1, expr: n === 'dos2' && t > PZ + 1.9 ? 'alarma' : undefined });   // en el inserto lo tapa la página
    if (solo && R.burbuja) bajBurbujasSK(put_, t, R.burbuja.centro[0], -(R.burbuja.centro[1] + R.burbuja.r), zb, { t0: S.balda + 1.4, dur: .12, n: 5, alto: 130, ancho: 8, r: 2.6, v: 55, sem: 3 });
    if (!solo) { const gira = n === 'dos2' && t >= tg, hp = dueHablaSK('pliego', t);
      dueMonSK(put_, t, D, 'pliego', xp, zb + 12, { y: B.alto, dir: gira ? 1 : -1, anim: gira ? (t < tg + .4 ? 'asustado' : t < tg + .85 ? 'golpe' : 'cerrado') : hp ? 'hablar' : 'reposo', t0: tg + .4, una: gira && t >= tg + .4 && t < tg + .85 });
      if (n !== 'pliC') dueMonSK(put_, t, D, 'brusca', -205, 930, { dir: 1, anim: 'masticar' }); POS.pliego = H * .7; POS.ski = H * .7; }
    if (n === 'dos2' && t > PZ + 1) { const xe = dueKfSK(t, [[PZ + 1.2, 620], [PZ + 3.2, 188]], 1);
      dueMonSK(put_, t, D, 'estoque', xe, 962, { dir: -1, anim: t < PZ + 3.2 ? 'andar' : 'reposo', habla: false, lento: 2 }); }
  } });
  if (n === 'letra') dueLetraSK(t, P);
  dueOnosSK(ON, t); }
function sceneVentanillasSK(t) { const S = SKVEN, P = duePlanoSK(t, dueVenPlanosSK());
  if (['balda', 'letra', 'dos', 'dos2', 'skiC', 'pliC'].includes(P.n)) dueDepositoSK(t, P); else dueSalaSK(t, P);
  fadeTo('#000', 1 - dueTSK(t, S.A, S.A + .3)); fadeTo('#000', dueTSK(t, S.END - .45, S.END)); }

/* =====================================================================
   ESCENA 6 · JUICIO POR ESGRIMA
   ===================================================================== */
const DUE_SK = { Z: 995, ZS: 991, XA: -305, XR: -335, CX: -494, EY: 40, PV: 110.5, K: .4, UT: .6, DT: 100, XF: -455, IMP: .38, TIC: .2 };
/* el reloj del agua: al 40 % entre lento y tic (entra en 1 s y sale en .6) */
function dueLentoSK(t) { const S = SKDUE, A = (a, d) => { if (t <= a) return 0; const u = (t - a) / d; return u < 1 ? d * (u * u * u - u * u * u * u / 2) : d / 2 + (t - a - d); };
  return t - (1 - DUE_SK.K) * (A(S.lento, 1) - A(S.tic + DUE_SK.TIC - .1, .6)); }
/* un punto del cuerpo de don Estoque ([al frente, alto] desde su pie), cabeceado como lo gira pxBlit (alrededor de 110,5 cm sobre el pie) */
function dueGiraSK(x, y, dir, frente, alto, rot) { const PV = DUE_SK.PV; let vx = dir * frente, vy = -(alto - PV); if (rot) { const c = Math.cos(rot), s = Math.sin(rot);[vx, vy] = [vx * c - vy * s, vx * s + vy * c]; } return [x + vx, y + PV - vy]; }
function dueEstPuntaSK(e) { if (e.anim === 'clavado') return [e.x + e.dir * (e.muro ?? 36) * 2.6, e.y + 91]; const p = rep4EstPuntaSK(e.anim, e.u ?? 0, 1); return dueGiraSK(e.x, e.y, e.dir, p[0], p[1], e.rot || 0); }
/* dónde está cada duelista en el instante tr (de la película): s = SKI, e = don Estoque. Todo función del tiempo */
function dueDueloSK(t) { const S = SKDUE, G = DUE_SK, kf = dueKfSK, E1 = S.estocada1, T = S.tajo, Dz = S.desarma, R = S.rampa, C = S.clava + G.IMP, K = S.combo, Tc = S.tic + G.TIC, SI = S.silencio;
  const s = { x: -150, y: 0, dir: 1, anim: 'reposo', onda: .25 }, e = { x: 150, y: 0, dir: -1, anim: 'reposo' };
  if (t < S.saludo) { }
  else if (t < S.enguardia) { e.anim = 'saluda'; e.u = dueTSK(t, S.saludo + .1, S.enguardia - .15); }
  else if (t < S.lento) { e.anim = dueHablaSK('estoque', t) ? 'hablar' : t > S.enguardiaE - .2 ? 'guardia' : 'reposo'; if (t > S.vamosaverE) { s.anim = 'guardiaLenta'; s.u = .3 * dueTSK(t, S.vamosaverE, S.lento); } }
  else if (t < E1) { s.anim = 'guardiaLenta'; s.u = .3 + .7 * dueTSK(t, S.lento, E1 - .25); e.anim = 'guardia'; }
  else if (t < T) { e.anim = 'estocada'; e.u = kf(t, [[E1, 0], [E1 + 1, .16], [E1 + 3.7, .56], [E1 + 4.3, .72], [T, 1]]); e.x = kf(t, [[E1 + .9, 150], [E1 + 3.7, 12]], 1);
    const p = dueTSK(t, E1 + 1.4, E1 + 4); s.x = lerp(-150, G.XA, sm(p)); s.y = 66 * Math.sin(Math.PI * dueTSK(t, E1 + 1.4, E1 + 4.75));
    if (t < E1 + 1.4) { s.anim = 'guardiaLenta'; s.u = 1; } else if (t < E1 + 4.3) { s.anim = 'flotarAtras'; s.i = Math.min(5, Math.floor(p * 6)); s.x += 36.4 * s.i / 5; s.onda = 1; } else { s.anim = 'guardiaLenta'; s.u = .5 + .5 * dueTSK(t, E1 + 4.3, T); } }
  else if (t < Dz) { e.x = 12; e.anim = 'para'; e.u = kf(t, [[T + .4, 0], [T + 1.5, .2], [T + 2.1, .2], [T + 2.6, .45], [T + 3.6, .45], [T + 4.1, .6], [T + 4.9, .45]]);
    s.anim = 'tajoLento'; s.u = kf(t, [[T + .1, 0], [T + 1.1, .3], [T + 2.6, G.UT]]); s.x = kf(t, [[T + .3, G.XA], [T + 2.6, e.x - G.DT]], 1); s.onda = 1; s.y = 10 * Math.sin(Math.PI * dueTSK(t, T + .3, T + 2.6));
    if (t > T + 2.6) s.x += Math.sin(t * 34) * .7 - 8 * sm(dueTSK(t, T + 2.6, Dz)); }
  else if (t < R) { s.x = -110; e.x = 72;
    if (t < Dz + 2.6) { e.anim = 'giro'; e.u = kf(t, [[Dz + .4, 0], [Dz + 1.75, .56], [Dz + 2.2, .8], [Dz + 2.6, 1]]); } else { e.anim = 'ceja'; e.u = dueTSK(t, Dz + 2.6, Dz + 3.4); }
    s.anim = 'noSuelta'; s.u = t < Dz + 3 ? kf(t, [[Dz + .7, 0], [Dz + 1.75, .35], [Dz + 2.2, .7], [Dz + 2.75, 1]]) : 1 - dueTSK(t, Dz + 3, R - .1); s.onda = .75; }
  else if (t < C) { const tc = R + 2, tb = C - .16, p = dueTSK(t, tc, tb); s.x = -110; s.anim = 'paradaRampa'; s.u = kf(t, [[R + .5, 0], [tc, .8], [tc + .5, 1]]); s.onda = .5;
    if (t < tb) { e.anim = 'estocada'; e.u = kf(t, [[R, 0], [R + .9, .16], [tc, .28], [tc + .9, .56]]); const q = lerp(p, sm(p), .35);
      e.x = lerp(72, G.CX + 93, q); e.y = G.EY * sm(p) + 78 * Math.sin(Math.PI * p); e.rot = .36 * Math.cos(Math.PI * p) * sm(p / .24) * (1 - sm((p - .82) / .18)); }
    else { e.anim = 'clavado'; e.x = lerp(G.CX + 93, G.CX, dueTSK(t, tb, C)); e.y = G.EY; e.muro = (e.x + 588) / 2.6; } }
  else { e.x = G.CX; e.y = G.EY; e.anim = 'clavado';
    if (t < K) { s.x = -110; if (t < C + .8) { s.anim = 'paradaRampa'; s.u = 1; } else { s.dir = -1; s.anim = 'guardiaLenta'; s.u = kf(t, [[C + .8, .25], [C + 1.9, 1]]); } }
    else if (t < SI + .8) { s.dir = -1; const a = K + 1.3, b = K + 2.45;
      if (t < a) { s.anim = 'tajoLento'; s.u = dueTSK(t, K, a); s.onda = 1; } else if (t < b) { s.anim = 'paradaRampa'; s.u = dueTSK(t, a, K + 2.1); } else { s.anim = 'estocadaLenta'; s.u = kf(t, [[b, 0], [K + 3.2, .3], [Tc, 1]]); }
      s.x = kf(t, [[K, -110], [a, -175], [b, -215], [K + 3.2, -250], [Tc, G.XF]], 1); }
    else { s.dir = -1; const p = dueTSK(t, SI + .8, SI + 1.9); s.x = lerp(G.XF, G.XR, sm(p)); if (p < 1) { s.anim = 'flotarAtras'; s.i = Math.min(5, Math.floor(p * 6)); s.x -= 36.4 * s.i / 5; s.y = 14 * Math.sin(Math.PI * p); }
      if (dueEnSK(t, S.entero + .35, S.entero + 1.05)) s.dir = 1; if (t >= S.sevan) s.dir = 1; }
    if (t >= Tc + .08 && t < Tc + 1.6) { e.anim = 'tocado'; e.u = dueTSK(t, Tc + .08, Tc + 1.52); }
    if (t >= S.desclava) { e.anim = 'desclava'; e.u = dueTSK(t, S.desclava, S.desclava + 1.8); e.y = G.EY * (1 - sm(dueTSK(t, S.desclava + .9, S.desclava + 1.5))); }
    if (t >= S.buenalid) { e.dir = 1; e.y = 0; e.x = G.CX - 28; e.u = undefined; e.anim = dueHablaSK('estoque', t) ? 'hablar' : 'reposo'; }
    if (t >= S.sevan) { e.anim = 'seva'; e.x = lerp(-250, 560, dueTSK(t, S.sevan, S.cafe)); }
    if (t >= S.cafe) { e.dir = -1; e.anim = 'cafe'; e.x = 252 + 260 * Math.exp(-(t - S.cafe) * 9) + 330 * sm(dueTSK(t, S.cafeE + .1, S.cafeE + .4)); }
    if (t >= S.vacia) e.fuera = true; }
  return { s, e }; }
/* la punta de Ganga en el instante tr, sin pintar */
function dueSkiPuntaSK(tr) { const s = dueDueloSK(tr).s, q = { ...skiEstadoSK(tr), anim: s.anim, dir: s.dir, y: s.y, onda: s.onda, pos: false }; if (s.u !== undefined) q.u = s.u; if (s.i !== undefined) q.i = s.i;
  const R = skiSK(dueNadaSK, dueLentoSK(tr), s.x, DUE_SK.ZS, q); return R && R.punta ? [R.punta[0], R.punta[1]] : [s.x + s.dir * 60, s.y + 110]; }
/* las estelas de burbujas de cada tajo: el camino de la punta, muestreado una vez */
const DUE_ESTELAS_SK = {};
function dueEstelaSK(put_, td, tr, clave, t0, t1, quien, o = {}) { if (tr < t0 || tr > t1 + 9) return; let C = DUE_ESTELAS_SK[clave];
  if (!C) { C = []; const n = Math.max(2, Math.ceil((t1 - t0) / .1)); for (let k = 0; k <= n; k++) { const ts = t0 + (t1 - t0) * k / n, p = typeof quien === 'function' ? quien(ts) : quien === 'ski' ? dueSkiPuntaSK(ts) : dueEstPuntaSK(dueDueloSK(ts).e); C.push([dueLentoSK(ts), p[0], -p[1], DUE_SK.ZS - 1]); } DUE_ESTELAS_SK[clave] = C; }
  bajBurbujasSK(put_, td, 0, 0, 0, { camino: C, n: o.n ?? 30, alto: o.alto ?? 130, ancho: o.ancho ?? 9, r: o.r ?? 3.2, v: o.v ?? 60, sem: o.sem ?? 1 }); }
/* el público: los peces de la cola en las gradas (D.gradas) y en las butacas, con su número; se levantan a la vez con la sirena y se van */
function duePublicoSK(put_, td, tr, D, o = {}) { const S = SKDUE, tS = dueLentoSK(S.sirena + 1), tV = dueLentoSK(S.desayunoE), L = [];
  (D.gradas || []).forEach(g => L.push(g)); (D.butacas || []).forEach(b => { if (Math.abs(b[0] - D.tarro[0]) > 30) L.push(b); });
  L.forEach((g, k) => { let [x, y, z] = g; const h = hsh(k, 7), mir = h < .14, id = mir ? (k & 1 ? 'miron1' : 'miron2') : 'pez' + (1 + (k * 5 + (k >> 2) * 3) % 8);
    const q = { y, dir: x < -60 ? 1 : -1, pos: false, habla: false, sombra: false, n: String(10 + (k * 7) % 89), anim: 'sienta', t0: -h * 9 }, ts = tV + h * 1.9 + (k % 7) * .12;
    if (td >= ts) { const sd = x < 0 ? -1 : 1; x += sd * (td - ts) * (230 + 90 * h); if (Math.abs(x) > 1470) return; q.dir = sd; q.anim = 'andar'; q.t0 = -h; if (sd < 0) q.n = '';   // cada uno sale por su lado, a lo largo de su grada (antes cruzaban por el aire por delante del estrado)
      if (z < 1400) q.y = y * (1 - clamp((td - ts) / .3)); }
    else if (q.dir < 0) q.n = '';                      // en espejo el número de la aleta saldría del revés
    if (td >= ts) { /* ya se va */ }
    else if (td >= tS) { q.anim = 'levanta'; q.t0 = tS + h * .06; q.una = true; }
    else if (tr >= S.clava + DUE_SK.IMP && mir) q.anim = 'emocion'; else if (tr >= S.lento - 6 && h > .35) q.anim = 'atiende';
    const px = toPx(PJ(x, -y - 40, z))[0]; if (px < -W * .06 || px > W * 1.06) return;
    rep4SerSK(put_, td, id, x, z, q); }); }
/* los nuestros, en el estrado: Pliego levanta acta en el mostrador del subastador (va con el agua, como todos) y Brusca mastica junto al
   caballete con el reloj de la PELÍCULA: es la única de la sala que no va a cámara lenta. En el silencio del «tic» deja de masticar; con
   «Consta en acta», Pliego llora y lacra el acta */
function dueNuestrosSK(put_, td, tr, D) { const S = SKDUE, G = DUE_SK, MO = D.mostrador, ES = D.estrado, tI = S.clava + G.IMP, tT = S.tic + G.TIC, tQ = S.silencio + 1.2, tL = S.ganado + .7;
  const xb = MO.x0 - 86, zb = ES.z0 + 16, xp = MO.x0 + 104, zp = MO.z0 + 10, visto = (x, h, z) => { const q = toPx(PJ(x, -h, z)), m = 110 * PS(z) * U; return q[0] > -m && q[0] < W + m && q[1] > -m && q[1] < H + m; };
  if (visto(xb, ES.alto + 50, zb)) { const mira = dueEnSK(tr, tT + .1, S.silencio + 1.5) || dueEnSK(tr, S.sirena + .3, S.sirena + 1.7);
    dueMonSK(put_, tr, D, 'brusca', xb, zb, { y: ES.alto, dir: 1, pos: false, habla: false, borde: undefined, anim: mira ? 'mirar' : 'masticar' });
    /* y resopla por la nariz, también a su ritmo: sus burbujas suben deprisa entre las de todos los demás, que van lentas */
    if (!mira) for (let j = 0; j < 2; j++) { const k = Math.floor(tr / 1.25) - j; bajBurbujasSK(put_, tr, xb + 62, -(ES.alto + 84), zb - 1, { t0: k * 1.25 + .2, dur: .14, n: 3, alto: 80, ancho: 10, r: 2.6, v: 62, sem: 50 + (k % 7) }); } }
  if (!visto(xp, MO.alto + 30, zp)) return; const o = { y: MO.alto, dir: -1, pos: false, habla: false, borde: undefined, acta: 1, anim: 'cuentas' };
  if (tr < S.enguardia) o.anim = 'reposo';
  else if (dueEnSK(tr, tI, tI + 1.7)) o.anim = 'asustado';
  else if (dueEnSK(tr, tQ, tQ + 1.12)) { o.anim = 'cuadra'; o.t0 = dueLentoSK(tQ); o.una = true; }
  else if (tr >= tQ + 1.12 && tr < S.tocado + .9) o.anim = 'reposo';
  else if (tr >= S.tocado + .9 && tr < tL) { o.anim = 'emocionado'; o.lagrima = tr < S.tocadoE ? 1 : 2; }
  else if (dueEnSK(tr, tL, tL + .66)) { o.anim = 'planta'; o.t0 = dueLentoSK(tL); o.una = true; }
  else if (tr >= tL + .66) { o.anim = 'reposo'; o.actaSello = 1; }
  dueMonSK(put_, td, D, 'pliego', xp, zp, o); }
/* el árbitro: el pez globo en lo alto de su columna de expedientes, con el banderín */
function dueArbitroSK(put_, td, tr, D) { const S = SKDUE, CO = D.columna, q = { dir: 1, habla: dueHablaSK('globo', tr), anim: 'reposo' }; let hin = 0;
  const tI = S.clava + DUE_SK.IMP, td0 = S.silencio + .5;
  if (dueEnSK(tr, S.lento + .1, S.lento + .65)) { q.anim = 'arbitra'; q.t0 = dueLentoSK(S.lento + .1); q.una = true; } else if (dueEnSK(tr, S.lento - 8.3, tI)) q.anim = 'arbitro';
  if (tr >= tI) hin = rep4HinchaSK(tr, tI + .04, 0, 1.3, .6);
  if (tr >= td0 + 1.6) { hin = 0; q.anim = q.habla ? 'hablar' : 'reposo'; } else if (tr >= td0) { q.anim = 'deshincha'; q.desde = 1.3; q.t0 = dueLentoSK(td0); q.una = true; q.lento = 1.45; hin = 1.3 * (1 - dueTSK(tr, td0, td0 + 1.6)); }
  const r = hin < 1 ? 29 + 23 * hin : 52 + 29 * (hin - 1), y = CO.alto + r - 3, x = CO.x + (CO.cimbreo || 0) * CO.alto; if (q.anim !== 'deshincha' && hin > 0) q.hinchado = hin;
  const pa = toPx(PJ(x, -(y - 30), CO.z - 1)), mg = (r + 40) * PS(CO.z) * U; if (pa[1] < 0 || pa[0] < -mg || pa[0] > W + mg) return null;   // fuera de cuadro: 3–5 ms que no se ven
  return dueMonSK(put_, td, D, 'globo', x, CO.z - 1, { y, ...q }); }
let DUE_DUE_K_SK = null;
function dueDuePlanosSK() { const S = SKDUE; return DUE_DUE_K_SK || (DUE_DUE_K_SK = [[S.A, 'general', 1], [S.sala + 2.6, 'rec', 1.03], [S.saludo, 'dos', 1.03], [S.enguardia, 'estC', 1.04], [S.persona31, 'skiC', 1.03], [S.vamosaver, 'estC', 1.03],
  [S.lento, 'arb', 1.02], [S.lento + .8, 'dosL', 1.02], [S.estocada1, 'dosE', 1], [S.tajo, 'dosT', 1], [S.tajo + 3.5, 'reloj', 1.05], [S.nosueltes, 'bind', 1.06], [S.desarma, 'dosD', 1.03], [S.rampa, 'dosR', 1], [S.clava + DUE_SK.IMP + 1, 'dosC', 1.03],
  [S.combo, 'dosK', 1], [S.tic, 'ticC', 1.05], [S.silencio, 'pista', 1.04], [S.tocado, 'arbC', 1.03], [S.ganado, 'skiG', 1.03], [S.entero, 'dosG', 1.03], [S.desclava, 'col', 1.02], [S.buenalid, 'dosB', 1.04],
  [S.sirena, 'general2', 1.04], [S.queeseso, 'dosB2', 1.04], [S.sevan, 'pistaS', 1.02], [S.cafe, 'cafe', 1.02], [S.vacia, 'vacia', .95], [S.comido, 'recC', 1.04], [S.comido + 2.6, 'skiF', 1.07]]); }
const dueDosSK = (cx, ps = 2.45, sy = 150) => [cx, 1000, ps, -75, sy, 180, -150];
const DUE_DUE_CAM_SK = {
  general: (t, P) => { const u = sm(dueTSK(t, SKDUE.A + .15, SKDUE.sala + 2.45)); return [0, 1000, lerp(1.5, .92, u), lerp(-540, -235, u), lerp(0, 20, u), -420, lerp(-360, -230, u)]; },   // baja del reloj (las doce menos cuarto) a la pista
  general2: [0, 1000, 1, -230, 20, -420, -230], rec: [640, 1330, 1.3, -170, 40, 380, -170],
  dos: dueDosSK(0, 2.3), estC: [128, 1000, 3.4, -85, 170, 350, -150], skiC: [-140, 1000, 3.7, -80, 170, 370, -150],
  arb: [-650, 1000, 3.4, -350, -10, 300, -320], dosL: dueDosSK(0, 2.3),
  dosE: (t, P) => dueDosSK(lerp(0, -118, sm(dueTSK(t, SKDUE.estocada1 + 1, SKDUE.estocada1 + 3.5))), 2.3),
  dosT: (t, P) => dueDosSK(lerp(-128, -38, sm(dueTSK(t, SKDUE.tajo + .3, SKDUE.tajo + 2.6))), lerp(2.35, 2.75, sm(dueTSK(t, SKDUE.tajo + .3, SKDUE.tajo + 3.2)))),
  reloj: [-10, 1000, 4.1, -128, 40, 500, -140],
  bind: [-62, 1000, 4.3, -122, 115, 500, -140], dosD: dueDosSK(-19, 2.7, 160),
  dosR: (t, P) => { const p = sm(dueTSK(t, SKDUE.rampa + 2.3, SKDUE.clava + DUE_SK.IMP - .1)); return dueDosSK(lerp(-19, -345, p), lerp(2.6, 2.15, p), 160); },
  dosC: dueDosSK(-330, 2.05, 150), dosK: (t, P) => dueDosSK(lerp(-300, -415, sm(dueTSK(t, SKDUE.combo + .3, SKDUE.tic))), lerp(2.2, 2.7, sm(dueTSK(t, SKDUE.combo + 2.4, SKDUE.tic)))),
  ticC: [-548, 1000, 4.6, -78, 60, 560, -110], pista: [-330, 1000, 1.35, -150, 80, -100, -190], arbC: [-650, 1000, 4.2, -348, -30, 420, -330],
  skiG: [-362, 1000, 3.7, -80, 170, 370, -150], dosG: dueDosSK(-400, 2.3), col: [-505, 1000, 2.9, -95, 130, 300, -150], dosB: dueDosSK(-425, 2.6, 160), dosB2: dueDosSK(-425, 2.5, 160),
  pistaS: [60, 1000, 1.25, -150, 90, -150, -190], cafe: dueDosSK(-110, 2.3), vacia: [0, 1000, .72, -300, 0, -720, -240], recC: [560, 1330, 1.5, -165, 40, 380, -170], skiF: [-358, 1000, 3.4, -80, 170, 370, -150] };
function sceneDueloSK(t) { const S = SKDUE, G = DUE_SK, tr = t, td = dueLentoSK(t), P = duePlanoSK(t, dueDuePlanosSK()), n = P.n, ON = [], st = dueDueloSK(tr), s = st.s, e = st.e;
  camSet(dueCamSK(t, P, DUE_DUE_CAM_SK));
  const cerca = ['estC', 'skiC', 'arb', 'bind', 'reloj', 'ticC', 'arbC', 'skiG', 'col', 'skiF'].includes(n), tI = S.clava + G.IMP, tT = S.tic + G.TIC, tC = dueLentoSK(tI), tP = dueLentoSK(S.desclava + .9);
  const abierto = ['general', 'general2', 'rec', 'pista', 'pistaS', 'vacia', 'recC'].includes(n);   // los planos abiertos llevan haces (1 ms); las cáusticas (3,5 ms) solo caben en la sala vacía, ya con los farolillos apagados (se acabó la subasta)
  /* farolillos (5 ms: dos pasadas de luz a pantalla entera): fuera en la cámara lenta (las bandas tapan la zona de los halos y no se nota), en los planos cortos sin farolillo en cuadro (ahí el tono del postFx más cálido, fijo en el plano: gratis) y, apagados de verdad, desde que la sala se vacía */
  const sinFar = ['dosL', 'dosE', 'dosT', 'reloj', 'bind', 'dosD', 'dosR', 'dosC', 'dosK', 'ticC', 'dosB2', 'skiC', 'skiG', 'dosG', 'col', 'dosB', 'vacia', 'recC', 'skiF'].includes(n), lenta = ['dosL', 'dosE', 'dosT', 'reloj', 'bind', 'dosD', 'dosR', 'dosC', 'dosK', 'ticC'].includes(n), calido = lenta || ['dosB2', 'skiC', 'skiG', 'dosG', 'col', 'dosB'].includes(n);
  DUE_LUZ_SK.sinBorde = ['general', 'general2', 'vacia', 'pista', 'pistaS', 'bind', 'reloj', 'ticC'].includes(n);
  let RS = null, RE = null; const zs = tr >= S.combo ? G.Z + 3 : G.ZS;   // desde el combo SKI pasa por DETRÁS de don Estoque: en el «tic» no le tapa las patas (el cambio se hace con dos metros entre los dos)
  subastasSK(put, td, { hora: 11.75 + (tr - S.A) / 3600 * 9, clava: tC, sirena: dueLentoSK(S.sirena), sirenaFin: dueLentoSK(S.queeseso - .8) /* calla justo en el corte: su luz (dos capas a pantalla entera) no cabe en el plano corto */, mazo: false, causticas: n === 'vacia' ? undefined : 0, rayos: abierto ? undefined : 0, luces: sinFar ? 0 : undefined, tono: calido ? [232, 236, 206] : undefined, ...(n === 'general' || n === 'general2' ? { vig: .55 } : {}), agua: abierto ? .7 : .5, temblor: [[tC, G.CX - 90, 1000, .5], [tP, G.CX - 90, 1000, .25]],
    items: (put_, td, D) => {
      if ((!cerca || n === 'arb' || n === 'arbC')) duePublicoSK(put_, td, tr, D);
      if (n !== 'bind' && n !== 'ticC' && n !== 'reloj') { recolectoraSK(put_, td, D.recolectora[0] - 40, D.recolectora[1], { anim: dueHablaSK('recolectora', tr) ? 'hablar' : 'sentada', dir: -1, habla: dueHablaSK('recolectora', tr), mira: [-.8, tr > S.vacia ? .1 : -.1] });
        recTarroSK(put_, td, D.tarro[0], D.tarro[2], { kg: '4,9 kg', y: D.tarro[1] }); }
      dueArbitroSK(put_, td, tr, D);
      if (n !== 'ticC' && n !== 'bind' && n !== 'arb' && n !== 'arbC' && n !== 'recC') dueNuestrosSK(put_, td, tr, D);
      /* don Estoque */
      if (!e.fuera) { const q = { dir: e.dir, anim: e.anim, y: e.y, habla: dueHablaSK('estoque', tr) }; if (e.u !== undefined) q.u = e.u; if (e.rot) q.rot = e.rot; if (e.muro !== undefined) q.muro = e.muro;
        /* en el aire (el vuelo, y luego colgado del pico a 40 cm del suelo): la sombra se queda en el suelo, suelta de los pies, y patalea despacio */
        if (e.y > 2) { q.sombra = false; const cl = !e.rot && e.anim !== 'estocada', ka = cl ? .5 : .34 * (1 - .55 * clamp(e.y / 120)); put_(G.Z + .6, () => sombraContacto(e.x - (cl ? 66 : 30), e.x + (cl ? 92 : 34), G.Z - 11, G.Z + 11, { round: true, a: ka, r: 13 })); }
        if (e.anim === 'clavado' && tr >= tT) q.lento = 2.3;
        RE = dueMonSK(put_, td, D, 'estoque', e.x, G.Z, q); }
      /* SKI */
      { const q = { tr, anim: s.anim, dir: s.dir, y: s.y, onda: s.onda }; if (s.u !== undefined) q.u = s.u; if (s.i !== undefined) q.i = s.i;
        if (n === 'skiF') q.expr = 'alarma'; if (dueEnSK(tr, tI, tI + 2.1) || dueEnSK(tr, tT, S.tocado)) q.expr = 'alarma';
        RS = dueSkiSK(put_, td, D, s.x, zs, q); }
      if (RS && RS.burbuja) bajBurbujasSK(put_, td, RS.burbuja.centro[0], -(RS.burbuja.centro[1] + RS.burbuja.r), zs, { t0: dueLentoSK(S.vacia + .8), dur: .12, n: 5, alto: 130, ancho: 8, r: 2.6, v: 55, sem: 33 });
      /* «No la sueltes.»: Aguijón, un segundo, en la memoria */
      if (n === 'bind' && typeof rep3SerSK === 'function') { const a = Math.sin(Math.PI * dueTSK(tr, S.nosueltes + .05, S.nosueltesE + .3));
        rep3SerSK(put_, td, 'aguijon', s.x - 118, G.Z + 30, { y: 92 + 6 * a, k: 1.1, dir: 1, anim: 'asiente', a: .62 * a, pos: false, habla: false, sombra: false }); }
      /* las estelas */
      dueEstelaSK(put_, td, tr, 'e1', S.estocada1 + 1, S.estocada1 + 3.8, 'est', { sem: 1 });
      dueEstelaSK(put_, td, tr, 'f1', S.estocada1 + 1.4, S.estocada1 + 4.1, ts => { const q = dueDueloSK(ts).s; return [q.x + 22, q.y + 14]; }, { sem: 8, n: 54, r: 3.8, ancho: 26, alto: 170 });   // flota hacia atrás como un astronauta: la estela sale de las botas
      bajBurbujasSK(put_, td, -150, -8, G.ZS, { t0: dueLentoSK(S.estocada1 + 1.4), dur: .2, n: 16, alto: 120, ancho: 60, r: 4.5, v: 70, sem: 41 });
      dueEstelaSK(put_, td, tr, 't1', S.tajo + 1.1, S.tajo + 2.6, 'ski', { sem: 2, n: 36 });
      dueEstelaSK(put_, td, tr, 'g1', S.desarma + .4, S.desarma + 2.6, 'est', { sem: 3, n: 34 });
      dueEstelaSK(put_, td, tr, 'g2', S.desarma + .7, S.desarma + 2.75, 'ski', { sem: 4, n: 26 });
      dueEstelaSK(put_, td, tr, 'r1', S.rampa + 1, tI, 'est', { sem: 5, n: 60, r: 3.6 });
      dueEstelaSK(put_, td, tr, 'k1', S.combo, S.combo + 1.3, 'ski', { sem: 6, n: 34 });
      dueEstelaSK(put_, td, tr, 'k3', S.combo + 2.45, tT, 'ski', { sem: 7, n: 26 });
      /* el expediente que baja de la columna y que SKI para como si fuera un tajo */
      if (dueEnSK(tr, tI + .4, S.silencio)) { const K = S.combo, hx = dueKfSK(tr, [[tI + .4, -566], [K + 2, -262], [K + 4.6, -150]]) + 9 * Math.sin(td * 2.6), hh = dueKfSK(tr, [[tI + .4, 318], [K + 2, 124], [K + 2.7, 188], [K + 5, 300]], 1);
        rep4UtilSK(put_, td, 'acta', hx, hh, G.ZS - 3, { ancho: Math.cos(td * 2.1 + 1), sombra: false, a: 1 - dueTSK(tr, S.tic + 1, S.silencio) });
        bajBurbujasSK(put_, td, -262, -124, G.ZS - 3, { t0: dueLentoSK(K + 2), dur: .1, n: 9, alto: 90, ancho: 20, r: 3, v: 60, sem: 31 }); }
      /* el golpe en la columna y el POP al desclavarse */
      bajBurbujasSK(put_, td, -588, -(G.EY + 91), G.Z, { t0: tC, dur: .25, n: 34, alto: 260, ancho: 60, r: 6, dir: [200, -40], sem: 21 });
      bajBurbujasSK(put_, td, -588, -(G.EY + 91), G.Z, { t0: tP, dur: .2, n: 22, alto: 220, ancho: 40, r: 5, dir: [120, 0], sem: 22 });
      /* el tic: una chispa en la punta mellada */
      if (dueEnSK(tr, tT, tT + .5) && RS && RS.punta) { const [px, ph] = RS.punta; put_(G.ZS - 2, () => { const p = toPx(PJ(px, -ph, G.ZS)), a = tr - tT, r = (6 + 60 * a) * PS(G.ZS) * U * .4; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(1 - a / .5); ctx.strokeStyle = '#fff6c8'; ctx.lineWidth = Math.max(2, H / 300);
          for (let i = 0; i < 6; i++) { const an = i * TAU / 6 + .3; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r * .4, p[1] + Math.sin(an) * r * .4); ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); T0(); }); }
      if (typeof window !== 'undefined' && window.__dueDbg) put_(1, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const X = (q, col) => { if (!q) return; const p = toPx(PJ(q[0], -q[1], G.Z)); ctx.fillStyle = col; ctx.fillRect(p[0] - 6, p[1] - 1, 13, 2); ctx.fillRect(p[0] - 1, p[1] - 6, 2, 13); };
        X(RS && RS.punta, '#f0f'); X(RE && RE.punta, '#0f0'); X(RE && RE.fajin, '#ff0'); X(dueEstPuntaSK(e), '#0ff'); ctx.restore(); T0(); });
      ON.push(['¡CHAC!', tI, -560, 250, G.Z, { k: 1.2, dur: 1.1 }], ['tic', tT, G.XF - 100, 120, G.Z, { k: .5, dur: 1.2, rot: 0 }], ['¡POP!', S.desclava + .9, -540, 230, G.Z, { k: .9 }]);
    } });
  /* arriba: bocadillos por encima de las cabezas en toda la sala */
  for (const k of ['ski', 'estoque']) POS[k] = H * .7; POS.globo = H * .3; if (n === 'recC') POS.recolectora = H * .3;
  dueBandasSK(sm(dueTSK(tr, S.lento, S.lento + .8)) * (1 - sm(dueTSK(tr, tT + .05, tT + .7))));
  if (n === 'bind') tint('255,190,120', .1 * Math.sin(Math.PI * dueTSK(tr, S.nosueltes, S.nosueltesE + .3)), 'screen');
  dueOnosSK(ON, tr);
  fadeTo('#000', 1 - dueTSK(t, S.A, S.A + .35)); fadeTo('#000', dueTSK(t, S.END - .5, S.END)); }
/* los golpes que no son marca (segundos de película) */
function dueTiemposSK() { const V = SKVEN, S = SKDUE, G = DUE_SK, K = S.combo, r = v => +(+v).toFixed(2);
  return { SKVEN: { sello3: r(V.v3 + 2.2), marcador: r(V.marcador + .5), suspiro: r(V.marcador + 1.1), hincha: [r(V.hincha1 + .3), r(V.hincha2 + .4)], atasca: r(V.hincha2 + 1.7),
      come: [r(V.come + 1.22), r(V.traga + .7)], traga: r(V.traga + 1.2), numero: r(V.otro + 1), pif: [r(V.balda + 1.4)], puerta: [r(V.puerta + .3), r(V.puerta + 1.2), r(V.puerta + 2.6)] },
    SKDUE: { saludo: r(S.saludo + .75), estocada1: [r(S.estocada1 + 1), r(S.estocada1 + 3.7)], tajo: [r(S.tajo + 1.1), r(S.tajo + 2.6)], desarma: [r(S.desarma + .4), r(S.desarma + 2.2)],
      rampa: [r(S.rampa + .9), r(S.rampa + 2), r(S.rampa + 3)], clava: r(S.clava + G.IMP), combo: { tajo: r(K + .8), parada: r(K + 2), estocada: r(K + 3.2) }, tic: r(S.tic + G.TIC),
      deshincha: [r(S.silencio + .5), r(S.silencio + 2.1)], desclava: r(S.desclava + .9), sirena: [r(S.sirena), r(S.sirena + 2.4)], levantan: r(S.sirena + 1), sevan: [r(S.sevan), r(S.cafe - .3)], pif: [r(S.vacia + .8)] } }; }
