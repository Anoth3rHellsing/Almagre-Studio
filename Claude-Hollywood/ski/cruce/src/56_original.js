/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · DC4 · EL TEJADO
   sceneOriginalSK (SKORI, 323,42–422,49) · «Presentar original»: el vale en el cristal, la barra que pasa por SKI, los SKI grises con
     agujeros, «El once por ciento del original: no consta», el silencio, la turba, «Lagos.», ESPALDA CON ESPALDA (a tempo con
     SON_SK.SKORI.pelea: los golpes caen en las corcheas de sus compases), la mano negra en el cristal, el tóner y los folios negros.
   sceneRetirarSK (SKRET, 422,49–488,18) · «Retirar un ánade»: la tapa, el placaje, «Retirado.», Pliego lee, el atasco, la Copia devuelve
     «Cumplido» y sella, el suelo que brilla, Brusca se come el vale, «Mercenario.» «Pato.», el cuac y la caída.
   Puesta en escena del tejado de «Dr. No Consta» (54_tejado.js): planos medios bajos con la cámara a la altura de quien habla, cortes
   secos en cada golpe, el temblor en los impactos, el Gran Escáner siempre al fondo y la caseta de la escalera a la izquierda.
   EL DECORADO ES GRIS (tejadoCR): todo va en `pon` (gris) y lo que va en color (SKI, Brusca, Pliego, el vale, la luz del escáner, la consola)
   se repinta en `o.color`. Ahí, además, se vuelven a pintar POR ORDEN DE z las copias grises que quedan por delante y al lado de uno de color
   (si no, SKI en color taparía a la primera fila de la turba). Ramiro y la Copia son de Almagre y en el tejado van en gris: no se repintan,
   así que nunca se solapan en pantalla con SKI (la pelea va a 76 cm; en el placaje, 120).
   EL PASILLO (oriTurbaOpCR): desde «espaldas» nadie se queda delante ni justo detrás de los dos de la pelea, y desde que SKI vuelve a la platina
   nadie se queda entre la cámara y la platina y la bandeja: los de en medio se apartan a los lados (la x se estira, sin saltos).
   LOS SITIOS (cm, ORI_CR): SKI en la platina (70, 768); la pelea en F (198, 700): SKI en SR (160, 698) mirando a la izquierda y Ramiro en
   RR (236, 702) mirando a la derecha (espalda con espalda). Al acabar SKORI, Ramiro está en RR2 (300, 702), dentro de donde caerá la tapa
   (UTI_ANCLAS_CR.tapaSuelo: x 90…310, z 612…796), y SKI en (20, 705). En SKRET el placaje se lo lleva 120 cm: SKI queda tumbado en x 300 y
   Ramiro en 420 (z 711); luego SKI se levanta en x 322 y Ramiro sale del círculo hasta 480. Pliego lee en (250, 600); Brusca come en
   (80, 750); la Copia, en (−80, 680); el suelo brilla en (220, 700), radio 200 (dentro: SKI, Brusca y Pliego; fuera: Ramiro y la Copia).
   LOS TIEMPOS: oriTCR() (en caché) a partir de las marcas de 07_dialogos.js; oriTiemposSK() los publica para la música.
   Todo es función de t; prefijo ori, nombres en CR (y las dos escenas y oriTiemposSK en SK).
   ===================================================================== */
const ORI_CR = { SKI: [70, 768], F: [198, 700], SR: [160, 698], RR: [236, 702], RR2: [300, 702], PUERTA: [-905, 646], BRU: [-530, 720], PLI: [-610, 700], VALE: [.14, .7],
  C1: [-90, 872], C2: [-190, 850], C3: [-20, 934], ZONA: { x0: -340, x1: -50, z0: 660, z1: 930 },
  LAST: [242, 700], SKI0: [20, 705], SKI1: 300, RAM1: 420, RAM2: 480, PLI_LEE: [250, 600], BRU_COME: [80, 750], COPIA: [-80, 680], BRILLO: [220, 700, 200] };
const oriSegCR = (t, a, b) => clamp((t - a) / Math.max(1e-4, b - a));
const oriEnCR = (t, a, b) => t >= a && t < b;
const oriLerp2CR = (A, B, u) => [lerp(A[0], B[0], u), lerp(A[1], B[1], u)];
/* quita las claves sin valor (para que un undefined no pise lo de serie al hacer { ...o }) */
const oriDefCR = o => { const q = {}; for (const k in o) if (o[k] !== undefined) q[k] = o[k]; return q; };

/* ---------- LOS TIEMPOS ---------- */
/* los compases de la pelea, igual que mcAcelCR (65_musica.js): de d0 a d1 s por compás, ajustados para caer justo en t1 */
function oriAcelCR(t0, t1, d0, d1) { const n = Math.max(1, Math.round((t1 - t0) / ((d0 + d1) / 2))), L = [], o = [t0]; for (let k = 0; k < n; k++) L.push(d0 + (d1 - d0) * (n > 1 ? k / (n - 1) : 0));
  const s = (t1 - t0) / L.reduce((a, b) => a + b, 0); let t = t0; for (const d of L) { t += d * s; o.push(t); } o[n] = t1; return o; }
let ORI_T_CR = null;
function oriTCR() { if (ORI_T_CR) return ORI_T_CR; const O = SKORI, R = SKRET, r = v => +(+v).toFixed(3);
  /* LA PELEA A TEMPO: 12/8 que acelera de 2,4 a 1,8 s por compás (los compases de SON_SK.SKORI.pelea); cada golpe, en la corchea más cercana */
  const P = oriAcelCR(O.espaldas, O.mano, 2.4, 1.8), q = t => { let b = 0; while (b < P.length - 2 && t >= P[b + 1]) b++; const st = (P[b + 1] - P[b]) / 12; return r(P[b] + Math.round((t - P[b]) / st) * st); };
  const ala = q(O.ala), patada = q(O.patadaR), escudo = q(O.escudo), tropieza = Math.max(q(O.tropieza), q(escudo + .62));
  const cA = q(ala + .9), cB = Math.max(q(patada + .8), cA + .15), cC = q(escudo + .7), cD = Math.max(q(O.chof2), cC + .2), cE = Math.max(q(O.chof3), cD + .2), cF = Math.max(q(O.chof4), cE + .2);
  /* los golpes de fondo, en el primer tiempo de cada compás (y Ramiro también en el tercero): copias de la turba que reculan */
  const golpes = []; for (let b = 0; b < P.length - 1; b++) { const B = P[b + 1] - P[b]; if (P[b] > O.eso - .2 && P[b] < O.mano - .5) { golpes.push([r(P[b]), b % 2 ? 'ski' : 'ramiro']); if (P[b] + B / 2 < O.mano - .5) golpes.push([r(P[b] + B / 2), 'ramiro']); } }
  const T = { P, ala, patada, escudo, tropieza, chofs: [cA, cB, cC, cD, cE, cF], golpes,
    walk: [O.A + .15, O.pone - .3], pone: O.pone + .2, valeCristal: O.pone + 1.0, barra: [O.barra, O.chuc], nace: [O.copia1, O.copia2, O.copia3], coja: O.coja + .2,
    giran: O.giran + .1, vienen: O.vienen, agarra: O.agarra, puerta: O.ascensor + .1, va: [O.estoE - .5, O.mano], mano: O.mano, planta: O.mano + 1.1,
    barra2: O.barra2, para: O.para, blanco: O.blanco, doblan: O.doblan, hojas: O.hojas - .2,
    /* SKRET */
    remata: R.A + .45, tira: R.tira, golpeR: R.placaje, desliza: R.placaje + .46, tapa: R.tapa, pliego: [R.tapa + .2, R.lee - .1], abre: R.lee, copiaLlega: [R.ding1, R.copia - .1], escanea: [R.escanea, R.escanea + 1.45],
    sello: R.sello + .35, bruscaVa: [R.sello - .4, R.come - .5], come: R.come, levanta: R.brillo + .25, sacude: [R.sacude + .05, R.sacude + .95], sale: [R.sacude + .95, R.mercenario - .1],
    brilla: R.brillo, abreSuelo: R.cuac3E - .7, cae: R.caen, tunel: R.caen + .62 };
  return (ORI_T_CR = T); }
/* PARA LA MÚSICA (65_musica.js lee cualquier <prefijo>TiemposSK() que devuelva { SKxxx: {…} }): las claves de «ori» y de «ret» del informe de CC.
   Los golpes de la pelea van en las corcheas de pelea (que es la misma lista que la música calcula: se publica para que las dos casen). */
function oriTiemposSK() { const O = SKORI, R = SKRET, T = oriTCR(), r = v => +(+v).toFixed(2);
  const ori = { pone: r(T.pone), barra: [r(O.barra), r(O.chuc)], bandejas: [O.copia1, O.copia2, O.copia3].map(r), coja: r(T.coja), giran: r(T.giran), vienen: [r(O.vienen), r(O.agarra + .5)],
    agarra: r(O.agarra + .42), ascensor: r(T.puerta), pelea: T.P.map(r), bandeja: r(O.bandeja), ala: r(T.ala), patada: r(T.patada), chofs: T.chofs.map(r), escudo: r(T.escudo), tropieza: r(T.tropieza),
    mano: r(T.mano), barra2: [r(O.barra2), r(O.negro1)], negros: [O.negro1, O.negro2, O.negro3].map(r), escupe: [r(O.escupe), r(O.tonerbajo)], ahoga: [r(O.tonerbajo), r(O.para)], para: r(O.para),
    blanco: [r(O.blanco), r(O.doblan)], doblan: [r(O.doblan), r(O.hojas)], hojas: [r(O.hojas), r(O.END)] };
  const ret = { cruje: [r(R.cruje), r(R.suelta)], suelta: r(R.suelta), tira: r(R.tira), placaje: r(R.placaje), tapa: r(R.tapa), lee: r(R.lee), dings: [R.ding1, R.ding2, R.ding3].map(r),
    copia: [r(R.copia), r(R.copia + .35)], escanea: r(R.escanea), sello: r(T.sello), brillo: [r(R.brillo), r(R.menu)], come: [r(R.come + .42), r(R.come + .85), r(R.come + 1.25)], traga: r(R.come + 1.6),
    sacude: r(R.sacude + .05), caen: r(R.caen), tunel: r(R.tunel) };
  return { SKORI: ori, SKRET: ret }; }

/* ---------- LAS CÁMARAS ---------- */
/* (x, z) centrado en pantalla; el punto de altura h queda en la y sy (unidades de 1000 de alto, + abajo); ps unidades por cm; la cámara a d cm
   por delante y alt de alto. Ocho números: cEncXCR */
const oriCamCR = (x, z, ps, h, sy, d = 420, alt = 70, dx = 0) => [x, z, ps, -h, sy, x + dx, z - d, -alt];
function oriPlanoCR(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
function oriTiemblaCR(t, L) { let a = 0; for (const [h, f] of L) { const d = t - h; if (d >= 0 && d < .6) a += f * Math.exp(-d * 7); } return a; }
function oriCamSetCR(t, P, C, sh = 0) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = c0.length > 7 ? cEncXCR(...c0) : cEnc(...c0), k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k };
  if (sh > .01) { const f = Math.floor(t * 40); q.tx += (hsh(f, 1) - .5) * 18 * sh; q.ty += (hsh(f, 2) - .5) * 13 * sh; } camSet(q); return q; }
/* el velo de los insertos */
function oriVeloCR(a, col = '6,8,12') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   QUIÉN ESTÁ DÓNDE (función de t): SKI, Ramiro, Brusca, Pliego, la Copia, el vale, el escáner, la consola, la turba y las copias sueltas
   ===================================================================== */
/* SKI: { x, z, anim, dir, u, i, t0, expr, y, halo, valeMano, rot } */
function oriSkiCR(t) { const O = SKORI, R = SKRET, T = oriTCR(), C = ORI_CR, [xs, zs] = C.SKI;
  if (t < O.END) {
    if (t < T.walk[1]) { const u = oriSegCR(t, T.walk[0], T.walk[1]), p = oriLerp2CR([-150, 736], C.SKI, u); return { x: p[0], z: p[1], anim: u > 0 && u < 1 ? 'andar' : 'reposo', dir: 1, valeMano: true }; }
    if (t < T.pone + 1.6) { const e = t - T.pone, u = e < 0 ? 0 : e < .8 ? .55 * sm(e / .8) : e < 1.2 ? .55 : .55 * (1 - sm((e - 1.2) / .4)); return { x: xs, z: zs, anim: 'manoCristal', u, dir: 1, halo: false, valeMano: t < T.valeCristal }; }
    if (t < O.barra) return { x: xs, z: zs, anim: 'reposo', dir: 1 };
    if (t < O.chuc + .5) return { x: xs, z: zs, anim: 'reposo', dir: 1, expr: 'alarma' };
    if (t < O.completo) return { x: xs, z: zs, anim: 'reposo', dir: -1, expr: t > O.faltan ? 'sarcasmo' : 'neutro' };
    if (t < O.perfectamente) return { x: xs, z: zs, anim: 'reposo', dir: -1, expr: 'alarma' };
    if (t < O.once) return { x: xs, z: zs, anim: 'senala', dir: -1, t0: O.perfectamente, expr: 'alarma' };
    if (t < O.silencio) return { x: xs, z: zs, anim: 'reposo', dir: -1, expr: 'triste' };
    if (t < O.solucion) return { x: xs, z: zs, anim: 'miraMano', dir: -1, t0: O.silencio, expr: t > O.nocontesta ? 'triste' : 'neutro' };
    if (t < T.giran + .35) return { x: xs, z: zs, anim: 'reposo', dir: -1 };
    if (t < T.vienen) return { x: xs, z: zs, anim: 'susto', dir: -1, t0: T.giran + .35, expr: 'alarma' };
    if (t < T.agarra) return { x: xs, z: zs, anim: 'guardia', dir: -1, expr: 'alarma' };
    /* le agarran el brazo: tira de él a tirones y se zafa hacia la derecha (de espaldas a la turba), hasta el sitio de la pelea */
    if (t < O.ascensor) { const u = oriSegCR(t, T.agarra + .45, O.ascensor), j = Math.floor(u * 4), f = u * 4 - j, du = clamp((j + sm(clamp(f / .35))) / 4); const p = oriLerp2CR(C.SKI, C.SR, du);
      return { x: p[0], z: p[1], anim: 'tira', dir: -1, t0: T.agarra, expr: 'alarma' }; }
    if (t < O.espaldas) return { x: C.SR[0], z: C.SR[1], anim: 'guardia', dir: -1 };
    if (t < T.va[0]) { const [x, z] = C.SR;
      if (oriEnCR(t, T.escudo - .1, T.escudo + .55)) return { x, z, anim: 'escudo', dir: -1, t0: T.escudo - .1 };
      if (oriEnCR(t, T.tropieza - .1, T.tropieza + .85)) return { x, z, anim: 'tropieza', dir: -1, t0: T.tropieza - .1 };
      for (const [h, who] of T.golpes) if (who === 'ski' && oriEnCR(t, h - .1, h + .45)) return { x, z, anim: 'escudo', dir: -1, t0: h - .1 };
      if (oriEnCR(t, O.esto + .4, T.va[0])) return { x, z, anim: 'miraMano', dir: -1, t0: O.esto + .4 };
      return { x, z, anim: 'guardia', dir: -1 }; }
    if (t < T.mano) { const u = oriSegCR(t, T.va[0], T.mano - .1), p = oriLerp2CR(C.SR, C.SKI, sm(u)); return { x: p[0], z: p[1], anim: u < 1 ? 'andar' : 'reposo', dir: u < 1 ? -1 : 1 }; }
    if (t < O.para + .7) return { x: xs, z: zs, anim: 'manoCristal', u: oriSegCR(t, T.mano, T.planta), dir: 1, expr: t > O.tonerbajo ? 'sarcasmo' : 'neutro' };
    if (t < O.blanco + .6) return { x: xs, z: zs, anim: 'reposo', dir: 1 };
    { const u = oriSegCR(t, O.blanco + .6, O.doblan + .4), p = oriLerp2CR(C.SKI, C.SKI0, sm(u)); return { x: p[0], z: p[1], anim: u > 0 && u < 1 ? 'andar' : 'reposo', dir: u < 1 ? -1 : 1, expr: t > O.hojas ? 'risa' : 'neutro' }; } }
  /* SKRET */
  const [x0, z0] = C.SKI0;
  if (t < T.tira) return { x: x0, z: z0, anim: 'reposo', dir: 1, expr: t > R.suelta + .3 ? 'alarma' : 'neutro' };
  if (t < T.desliza) { const xg = C.RR2[0] - (C.RAM1 - C.SKI1), x = t < T.golpeR ? lerp(x0, xg, oriSegCR(t, T.tira, T.golpeR)) : lerp(xg, C.SKI1, sm(oriSegCR(t, T.golpeR, T.desliza)));
    const u = oriSegCR(t, T.tira, T.desliza); return { x, z: z0, anim: 'placaje', i: Math.min(11, Math.floor(u * 12)), dir: 1, y: typeof skcPlacajeYCR === 'function' ? skcPlacajeYCR(u, 26) : 26 * Math.sin(PI * u), expr: 'alarma' }; }
  if (t < T.levanta) return { x: C.SKI1, z: z0, anim: 'tumbado', dir: 1 };
  if (t < T.cae) { const ex = t < R.come ? 'alarma' : t < R.sacude ? 'sarcasmo' : 'neutro';
    if (t < T.levanta + .84) return { x: C.SKI1 + 22, z: z0, anim: 'levantarse', dir: 1, t0: T.levanta, expr: 'alarma' };
    if (oriEnCR(t, R.menu, R.menuE)) return { x: C.SKI1 + 22, z: z0, anim: 'senala', dir: -1, t0: R.menu, expr: 'alarma' };
    return { x: C.SKI1 + 22, z: z0, anim: 'reposo', dir: t < R.sacude ? -1 : 1, expr: ex }; }
  return { x: C.SKI1 + 22, z: z0, anim: 'cae', t0: T.cae, y: -oriCaidaCR(t), dir: 1 }; }
/* lo que bajan los que caen por el agujero (cm) */
const oriCaidaCR = t => { const e = Math.max(0, t - oriTCR().cae); return 520 * e * e + 40 * e; };

/* RAMIRO: { x, z, pose, flip, u, y, eye, mojado, ver } (ver: false = no está en el tejado todavía) */
function oriRamiroCR(t) { const O = SKORI, R = SKRET, T = oriTCR(), C = ORI_CR, [x, z] = C.RR;
  if (t < O.END) {
    if (t < O.espaldas) return t >= O.ascensor ? { x: C.PUERTA[0], z: C.PUERTA[1], pose: 'pie', flip: false, eye: 'f' } : { ver: false };
    const hit = (h, d) => t >= h - .08 && t < h + d;
    if (hit(T.ala, .4)) return { x, z, pose: 'ala' }; if (hit(T.patada, .42)) return { x, z, pose: 'patada' };
    for (const [h, who] of T.golpes) if (who === 'ramiro' && hit(h, .36)) return { x, z, pose: Math.round(h * 7) % 3 === 0 ? 'giro' : Math.round(h * 7) % 3 === 1 ? 'patada' : 'ala' };
    if (t > T.mano) { const k = Math.floor((t - T.mano) / .9); if (t < O.para && (t - T.mano) % .9 < .3) return { x, z, pose: k % 2 ? 'ala' : 'patada' }; }
    /* cuando ya se doblan, se acerca a la última que queda en pie (donde caerá la tapa) */
    if (t >= O.doblan + .6) { const u = oriSegCR(t, O.doblan + .6, O.hojas + .4); return { x: lerp(x, C.RR2[0], u), z, pose: u > 0 && u < 1 ? 'anda' : 'pie', flip: false }; }
    return { x, z, pose: 'guardia' }; }
  if (t < T.golpeR) { const [xr, zr] = C.RR2; return { x: xr, z: zr, pose: oriEnCR(t, T.remata - .05, T.remata + .4) ? 'ala' : t > R.suelta + .2 ? 'pie' : 'guardia', flip: true, eye: t > R.suelta + .2 ? 'w' : 'f' }; }
  const S = oriSkiCR(t), zr = ORI_CR.SKI0[1] + 6;
  if (t < T.sacude[0]) return { x: t < T.desliza ? S.x + C.RAM1 - C.SKI1 : C.RAM1, z: zr, pose: 'tumbado', u: 1, flip: false, eye: t > R.mira ? 'o' : 's', mojado: 1 };
  if (t < T.sale[0]) return { x: C.RAM1 + 6, z: zr, pose: Math.floor(t / .14) % 2 ? 'shake' : 'shake2', flip: false, mojado: 1 };
  if (t < T.sale[1]) { const u = oriSegCR(t, T.sale[0], T.sale[1]); return { x: lerp(C.RAM1 + 6, C.RAM2, u), z: zr, pose: 'anda', flip: false, mojado: 1 }; }
  return { x: C.RAM2, z: zr, pose: 'pie', flip: true, mojado: 1, eye: t < T.cae ? 'o' : 'w' }; }

/* LA TURBA (grisTurbaCR): la cuenta, el corro aplastado (más a los lados que delante y detrás: así no tapan a Ramiro), los golpes de fondo, el
   blanco y el doblez */
function oriTurbaNCR(t) { const O = SKORI; if (t < O.bandeja + .3) return 12; return Math.round(lerp(12, 40, sm(oriSegCR(t, O.bandeja + .3, O.cuarentaE - .4)))); }
function oriTurbaOpCR(t, extra = {}) { const O = SKORI, T = oriTCR(), C = ORI_CR, [fx, fz] = C.F, ret = t >= O.END;
  return { n: oriTurbaNCR(Math.min(t, O.END - .01)), hacia: C.F, zona: C.ZONA, t0: T.vienen, v: 55, para: 105, semilla: 4, gira: T.giran, arco: TAU * .95, ...extra,
    cada: (i, tt, m) => { const dx = m.x - fx, dz = (m.z - fz) / .75, r = Math.hypot(dx, dz), b = clamp((300 - r) / 140), q = {};
      /* el corro, aplastado hacia los lados */
      if (b > 0) { const fr = dz < 0, s = fr ? lerp(1, .12, b) : lerp(1, .75, b), dz2 = dz * s, sx = dx >= 0 ? 1 : -1, dx2 = sx * Math.max(Math.abs(dx), (fr ? 125 : 70) * b + Math.abs(dx) * (1 - b)); q.x = fx + dx2; q.z = fz + dz2 * .75; }
      /* EL PASILLO: nadie se queda entre la cámara y los dos de la pelea (desde «espaldas») ni justo detrás de ellos (Ramiro es gris y se perdería contra el papel), ni entre la cámara y la platina y la bandeja (desde
         que SKI vuelve a la platina: es un corte). Los de delante se apartan a los lados (sin saltos: la x se estira, no se recorta) */
      { const cor = tt >= T.va[0] ? [100, 270, 460, 800] : tt >= O.espaldas ? [fx, 130, 330, fz + 150] : null;
        if (cor) { const x0 = q.x ?? m.x, z0 = q.z ?? m.z, d = x0 - cor[0], ad = Math.abs(d); if (z0 < cor[3] && ad < cor[2]) q.x = cor[0] + (d >= 0 ? 1 : -1) * (cor[1] + ad * (cor[2] - cor[1]) / cor[2]); } }
      const x = q.x ?? m.x;
      /* los golpes de fondo: Ramiro (mira a la derecha) hace recular a los de su lado; SKI (a la izquierda), a los del suyo */
      if (!ret && tt < O.para) for (const [h, who] of T.golpes) { const e = tt - h; if (e < 0 || e > .6) continue; const lado = who === 'ramiro' ? x - C.RR[0] : C.SR[0] - x;
        if (lado > 30 && lado < 190 && (i + Math.round(h * 3)) % 3 === 0) { q.anim = 'empujado'; q.u = e / .6; q.dist = 55; q.dir = who === 'ramiro' ? -1 : 1; } }
      /* el blanco y el doblez (escalonados) */
      if (tt >= O.blanco) { const tb = O.blanco + hsh(i, 7) * 1.1, td = O.doblan + hsh(i, 9) * 1.9;
        if (tt >= td) { q.anim = 'dobla'; q.u = (tt - td) / 1.4; } else if (tt >= tb) { q.anim = 'blanco'; q.u = (tt - tb) / 1.2; } else q.anim = 'quieto'; }
      return q; } }; }

/* LAS COPIAS SUELTAS: c1, c2, c3 (las primeras), G (la que agarra el brazo, que luego es la del escudo) y las de la pelea, A…F. Cada una →
   [{ x, z, o }] para grisCR */
function oriCopiasCR(t) { const O = SKORI, T = oriTCR(), C = ORI_CR, L = [], boca = UTI_ANCLAS_CR.boca;
  if (t < O.END) {
    /* las tres primeras, hasta el plano general de la solución (luego son parte de la turba) */
    if (t < O.solucion) {
      const n1 = T.nace[0]; if (t >= n1) { const e = t - n1; if (e < 1.6) L.push({ x: C.C1[0], z: C.C1[1], o: { anim: 'nace', u: e / 1.6, de: boca, dir: 1, def: 'normal', sem: 11 } });
        else if (t < T.coja) L.push({ x: C.C1[0], z: C.C1[1], o: { anim: 'quieto', dir: 1, def: 'normal', sem: 11 } });
        else L.push({ x: C.C1[0], z: C.C1[1], o: { anim: 'cae', u: (t - T.coja) / 1.6, dir: 1, def: 'normal', sem: 11 } }); }
      [[T.nace[1], C.C2, 'claro', 13, 1], [T.nace[2], C.C3, 'raya', 17, -1]].forEach(([t0, p, def, sem, dir]) => { if (t < t0) return; const e = t - t0;
        L.push({ x: p[0], z: p[1], o: e < 1.6 ? { anim: 'nace', u: e / 1.6, de: boca, dir, def, sem } : { anim: 'quieto', dir, def, sem } }); }); }
    /* G: llega a la pata coja, agarra, tira, la empujan, vuelve y se lleva el escudo */
    if (t >= T.vienen && t < T.chofs[2] + 2.4) { const S = oriSkiCR(t), sem = 23;
      if (t < T.agarra) { const u = oriSegCR(t, T.vienen, T.agarra), p = oriLerp2CR([-200, 820], [C.SKI[0] - 12 - 53, C.SKI[1] - 2], u); L.push({ x: p[0], z: p[1], o: { anim: 'cojea', t0: T.vienen, dir: 1, sem, def: 'normal' } }); }
      else if (t < SKORI.ascensor) { const e = (t - T.agarra) / 1.2, u = e < 1 ? e : .35 + ((e - .35) % .65); L.push({ x: S.x - 12 - 53, z: S.z - 2, o: { anim: 'agarra', u, dir: 1, sem, def: 'normal' } }); }
      else if (t < T.escudo) { const x1 = C.SR[0] - 12 - 53, e = t - SKORI.ascensor; L.push(e < .6 ? { x: x1, z: C.SR[1] - 2, o: { anim: 'empujado', u: e / .6, dist: 60, dir: 1, sem, def: 'normal' } }
        : { x: lerp(x1 - 60, C.SR[0] - 62, oriSegCR(t, SKORI.ascensor + .6, T.escudo - .2)), z: C.SR[1] - 2, o: { anim: 'cojea', t0: SKORI.ascensor + .6, dir: 1, sem, def: 'normal' } }); }
      else oriVuelaCR(L, t, T.escudo, T.chofs[2], [C.SR[0] - 62, C.SR[1] - 2], -1, 270, 60, 712, sem); }
    /* A y B (Ramiro: el ala y la patada), D, E y F (SKI tropieza y se lleva a tres) */
    const V = [[T.ala, T.chofs[0], [C.RR[0] + 88, C.RR[1]], 1, 330, 120, 700, 31], [T.patada, T.chofs[1], [C.RR[0] + 74, C.RR[1] - 40], 1, 290, 90, 612, 37],
      [T.tropieza + .18, T.chofs[3], [C.SR[0] - 72, C.SR[1] - 8], -1, 240, 70, 660, 41], [T.tropieza + .32, T.chofs[4], [C.SR[0] - 98, C.SR[1] + 14], -1, 290, 95, 742, 43], [T.tropieza + .46, T.chofs[5], [C.SR[0] - 124, C.SR[1] - 22], -1, 220, 50, 640, 47]];
    for (const [h, ch, p, hacia, lejos, alto, zl, sem] of V) { if (t < h - 2.6) continue;
      if (t < h) { const u = oriSegCR(t, h - 2.6, h - .25); L.push({ x: p[0] + hacia * 90 * (1 - u), z: p[1], o: { anim: 'cojea', t0: h - 2.6, dir: -hacia, sem, def: hsh(sem) < .5 ? 'normal' : 'oscuro' } }); }
      else oriVuelaCR(L, t, h, ch, p, hacia, lejos, alto, zl, sem); } }
  else {
    /* SKRET: la última (en blanco), a la que remata Ramiro; las pastas de la pelea siguen en el suelo */
    const T2 = oriTCR(); if (t < T2.remata + 1.6) L.push({ x: C.LAST[0], z: C.LAST[1], o: t < T2.remata ? { anim: 'blanco', u: 1, dir: 1, sem: 53 } : { anim: 'dobla', u: (t - T2.remata) / 1.4, dir: 1, sem: 53 } });
    else L.push({ x: C.LAST[0] + 14, z: C.LAST[1], o: { anim: 'dobla', u: 1, dir: 1, sem: 53 } }); }
  /* las pastas: lo que queda de cada chof */
  if (t >= T.chofs[0] + 1.8) for (const [p, sem] of [[[C.RR[0] + 88 + 330, 700], 31], [[C.RR[0] + 74 + 290, 612], 37], [[C.SR[0] - 62 - 270, 712], 23], [[C.SR[0] - 72 - 240, 660], 41], [[C.SR[0] - 98 - 290, 742], 43], [[C.SR[0] - 124 - 220, 640], 47]]) {
    const i = [31, 37, 23, 41, 43, 47].indexOf(sem); if (t >= T.chofs[i] + 1.8) L.push({ x: p[0], z: p[1], o: { anim: 'chof', u: 1, sem } }); }
  return L; }
/* una copia que sale despedida (de h a ch, el chof) y se deshace en la lluvia; al llegar al suelo, chof */
function oriVuelaCR(L, t, h, ch, p, hacia, lejos, alto, zl, sem) { const d = Math.max(.3, ch - h);
  if (t < ch) { const u = (t - h) / d; L.push({ x: p[0], z: lerp(p[1], zl, u), o: { anim: 'vuela', u, hacia, lejos, alto, dir: -hacia, sem } }); }
  else if (t < ch + 1.8) L.push({ x: p[0] + hacia * lejos, z: zl, o: { anim: 'chof', u: (t - ch) / 1.8, dir: -hacia, sem } }); }

/* EL ESCÁNER: las opciones de utiEscanerCR (y de utiEscanerColorCR) */
function oriEscanerOpCR(t) { const O = SKORI, T = oriTCR(), S = oriSkiCR(t);
  const ritmo = [[O.chuc, .9], [O.silencio, .05], [O.solucion + 1, 1.1], [O.espaldas, .8], [O.bandeja, 2.4], [O.cuarenta, 3.6], [O.mano, 3], [O.negro1, 1.4], [O.escupe, 4.5], [O.tonerbajo, 2.2], [O.para - .3, .4]];
  const q = { ritmo, desde: O.chuc, hasta: O.para, negro: O.negro1, quedan: 26, lluvia: 1 };
  if (t >= T.barra2 && t < O.para) { const e = t - T.barra2; q.barra = t < O.escupe ? (e / 1.6) % 1 : t < O.tonerbajo ? ((t - O.escupe) / .45) % 1 : clamp(((t - O.tonerbajo) / (1 + .6 * oriSegCR(t, O.tonerbajo, O.para))) % 1); }
  if (S.anim === 'manoCristal' && t >= T.mano && S.u > .55) q.mano = [.06, .42];
  return q; }
/* LA CONSOLA (utiConsolaCR): su estado */
function oriConsolaCR(t) { const O = SKORI, R = SKRET;
  if (t < O.copiando) return { texto: ['GRAN ESCÁNER', 'EN ESPERA'] };
  if (t < O.copia1) return { estado: 'original' };
  if (t < O.faltan) return { estado: 'copias', n: t < O.copia2 ? 1 : t < O.copia3 ? 2 : 3 };
  if (t < O.solucion) return { estado: 'defecto' };
  if (t < O.giran) return { texto: ['SOLUCIÓN:', 'COMPLETAR COPIAS'] };
  if (t < O.mano) return { estado: 'copias', n: Math.max(12, oriTurbaNCR(t) + Math.floor(oriSegCR(t, O.espaldas, O.mano) * 4)) };
  if (t < O.negro1) return { texto: ['COPIANDO:', 'ORIGINAL'] };
  if (t < O.tonerbajo) return { texto: ['COPIA: ???', 'COPIANDO…'], toner: 1 - .7 * oriSegCR(t, O.negro1, O.tonerbajo) };
  if (t < O.tonerbajo + 1.5) return { estado: 'bajo' };
  if (t < O.ninguno) return { estado: 'muybajo' };
  if (t < R.definitivamente) return { estado: 'ninguno' };
  if (t < R.cuadrup) return { texto: ['CONTRATO:', 'DEFINITIVAMENTE'], roja: false };
  if (t < R.copia) return { texto: Math.floor(t * 7) % 2 ? ['CUADRUP', 'CUADRUP'] : ['CUADRUP…', ''], roja: true };
  if (t < R.cumplidoC + .6) return { texto: ['CONTRATO:', '…'] };
  if (t < R.abonar) return { estado: 'retirado' };
  return { texto: ['ABONAR:', 'UN MENÚ'] }; }

/* BRUSCA Y PLIEGO: { x, z, anim, dir, t0, y } · LA COPIA: { x, z, o } */
function oriBruscaCR(t) { const O = SKORI, R = SKRET, T = oriTCR(), C = ORI_CR;
  if (t < O.END) return { x: C.BRU[0], z: C.BRU[1], anim: t > O.espaldas && t < O.para ? 'masticaMira' : 'reposo', dir: 1 };
  if (t < T.bruscaVa[0]) return { x: C.BRU[0], z: C.BRU[1], anim: 'masticaMira', dir: 1 };
  if (t < T.bruscaVa[1]) { const u = oriSegCR(t, T.bruscaVa[0], T.bruscaVa[1]), p = oriLerp2CR(C.BRU, C.BRU_COME, u); return { x: p[0], z: p[1], anim: 'andar', dir: 1 }; }
  if (t < T.come) return { x: C.BRU_COME[0], z: C.BRU_COME[1], anim: 'reposo', dir: 1 };
  if (t < T.cae) return { x: C.BRU_COME[0], z: C.BRU_COME[1], anim: t < T.come + 1.4 ? 'comeValeAlto' : 'masticar', t0: T.come, dir: 1 };
  return { x: C.BRU_COME[0], z: C.BRU_COME[1], anim: 'reposo', dir: 1, y: -oriCaidaCR(t) }; }
function oriPliegoCR(t) { const O = SKORI, R = SKRET, T = oriTCR(), C = ORI_CR;
  if (t < O.END) return { x: C.PLI[0], z: C.PLI[1], anim: t > O.giran && t < O.para ? 'asustado' : 'reposo', dir: 1 };
  if (t < T.pliego[0]) return { x: C.PLI[0], z: C.PLI[1], anim: 'reposo', dir: 1 };
  if (t < T.pliego[1]) { const u = oriSegCR(t, T.pliego[0], T.pliego[1]), p = oriLerp2CR(C.PLI, C.PLI_LEE, u); return { x: p[0], z: p[1], anim: 'saltitos', dir: 1 }; }
  const [x, z] = C.PLI_LEE;
  if (t < T.abre + .5) return { x, z, anim: 'abrir', t0: T.abre, dir: -1 };
  if (t < R.cumplidoE) return { x, z, anim: 'leeTapa', t0: T.abre + .5, dir: -1 };
  if (t < R.leido) return { x, z, anim: 'reposo', dir: -1 };
  if (t < R.leidoE + .2) return { x, z, anim: 'hablar', dir: -1 };
  if (t < R.copia) return { x, z, anim: t < R.ding1 ? 'encantado' : 'emocionado', t0: R.cuadrup, dir: -1 };
  if (t < T.cae) return { x, z, anim: 'reposo', dir: -1 };
  return { x, z, anim: 'cerrado', dir: -1, y: -oriCaidaCR(t) }; }
function oriCopiaCR(t) { const R = SKRET, T = oriTCR(), C = ORI_CR; if (t < T.copiaLlega[0]) return null;
  if (t < T.copiaLlega[1]) { const u = oriSegCR(t, T.copiaLlega[0], T.copiaLlega[1]), p = oriLerp2CR([-260, 650], C.COPIA, u); return { x: p[0], z: p[1], o: { flip: false, anda: 1, fase: (t - T.copiaLlega[0]) / .55 } }; }
  return { x: C.COPIA[0], z: C.COPIA[1], o: { flip: false, scan: t >= T.escanea[0] ? oriSegCR(t, T.escanea[0], T.escanea[1]) : undefined } }; }

/* EL VALE: dónde está (null: en ninguna parte) */
function oriValeCR(t, S, RS) { const T = oriTCR(); if (t < SKORI.END && S && S.valeMano && RS && RS.mano) return { mano: RS.mano };
  if (t >= T.valeCristal && t < T.come + .42) { const [x, y, z] = UTI_ESC_CR.cristal(...ORI_CR.VALE); return { x, y: y + .6, z, sello: t >= T.sello }; } return null; }

/* EL SUELO QUE BRILLA (domBrillaSK de la serie, con guarda) y su luz en color */
function oriBrillaCR(put_, t) { const T = oriTCR(), [x, z, R] = ORI_CR.BRILLO; if (t < T.brilla || typeof domBrillaSK !== 'function') return null;
  return domBrillaSK(put_, t, { x, z, R, brilla: T.brilla, abre: T.abreSuelo, cae: T.cae + .05, durAbre: 1.2, tablas: 'x', tabla: 30, col: [150, 255, 190], motas: 24 }); }
function oriBrillaLuzCR(t) { const T = oriTCR(), [x, z, R] = ORI_CR.BRILLO; if (t < T.brilla) return; const k = sm(oriSegCR(t, T.brilla, T.brilla + 2.5)) * (.75 + .25 * Math.sin(t * 2.6)) * (1 + .6 * oriSegCR(t, T.abreSuelo - 1, T.abreSuelo));
  if (z - CAM.z < 30) return; const c = PJ(x, 0, z), s = PS(z), rx = R * 1.25 * s, ry = Math.max(4, Math.abs(PJ(x, 0, z + R)[1] - PJ(x, 0, z - R)[1]) * .62);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(150,255,190,${.34 * k})`); g.addColorStop(.6, `rgba(120,230,170,${.16 * k})`); g.addColorStop(1, 'rgba(120,230,170,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
  /* y desde abajo, un poco, a los que están encima (una columna suave) */
  const a = PJ(x, -170, z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createLinearGradient(0, c[1], 0, a[1]); g2.addColorStop(0, `rgba(150,255,190,${.12 * k})`); g2.addColorStop(1, 'rgba(150,255,190,0)'); ctx.fillStyle = g2; ctx.fillRect(c[0] - rx, a[1], rx * 2, c[1] - a[1]); ctx.restore(); }

/* =====================================================================
   PINTAR: todo el tejado con lo de dentro (gris) y, encima, lo de color (y las copias que quedan por delante de los de color)
   ===================================================================== */
function oriSkiDibujaCR(put_, t, S) { const q = oriDefCR({ anim: S.anim, dir: S.dir, expr: S.expr, t0: S.t0, y: S.y, halo: S.halo, u: S.u, i: S.i }); return skiCR(put_, t, S.x, S.z, q); }
function oriTejadoCR(t, o = {}) { const T = oriTCR(), S = oriSkiCR(t), Ra = oriRamiroCR(t), B = oriBruscaCR(t), PL = oriPliegoCR(t), CP = oriCopiaCR(t), E = oriEscanerOpCR(t), K = oriConsolaCR(t), cop = oriCopiasCR(t), O = SKORI;
  const turba = o.turba !== false && t >= O.solucion, tOp = turba ? oriTurbaOpCR(t) : null, out = { S, Ra };
  let cx = 0;   /* la x de la copia que se está pintando (para el repintado en color) */
  const copias = put_ => { for (const c of cop) { cx = c.x + (c.o.anim === 'vuela' ? (c.o.hacia || 1) * (c.o.lejos || 300) * clamp(c.o.u) : 0); grisCR(put_, t, c.x, c.z, { k: SKI_K_CR, ...c.o }); }
    if (turba) grisTurbaCR(put_, t, { ...tOp, cada: (i, tt, m) => { const q = tOp.cada(i, tt, m); cx = q.x ?? m.x; return q; } }); };
  const coloreados = (put_, gris) => {
    out.RS = oriSkiDibujaCR(put_, t, S); const V = oriValeCR(t, S, out.RS);
    if (V && V.mano) { const m = V.mano; utiValeCR(put_, t, m[0] + 4 * S.dir, m[1] + 2, m[2] - 2, { dir: S.dir, k: .9, zs: m[2] - 3 }); }
    else if (V) utiValeCR(put_, t, V.x, V.y, V.z, { plano: true, sello: V.sello, zs: UTI_ESC_CR.cama.zf + .5 });
    skcBruscaCR(put_, t, B.x, B.z, oriDefCR({ anim: B.anim, dir: B.dir, t0: B.t0, y: B.y, sombra: !B.y }));
    skcPliegoCR(put_, t, PL.x, PL.z, oriDefCR({ anim: PL.anim, dir: PL.dir, t0: PL.t0, y: PL.y, sombra: !PL.y })); };
  const R = tejadoCR((put_, tt, A) => {
    utiEscanerCR(put_, t, E);
    if (t >= O.hojas - .5) utiFoliosNegrosCR(put_, t, T.hojas, { n: 80, dur: 6.5, x0: -650, x1: 750, z0: 520, z1: 1050 });
    copias(put_);
    if (Ra.ver !== false) ramiroCR(put_, t, Ra.pose, Ra.x, Ra.z, oriDefCR({ flip: Ra.flip, eye: Ra.eye, u: Ra.u, mojado: Ra.mojado ?? (t > O.espaldas ? .3 : 0) }));
    if (CP) copiaCR(put_, t, CP.x, CP.z, CP.o);
    oriBrillaCR(put_, t);
    coloreados(put_, true);
    if (o.items) o.items(put_, t);
  }, t, { lluvia: o.lluvia ?? (t >= O.silencio && t < O.solucion ? 1.15 : .9), puerta: t >= T.puerta && t < O.END ? sm(oriSegCR(t, T.puerta, T.puerta + .7)) : 0, pct: 11,
    color: (put0, tt) => {
      /* lo de color que no se ordena: la luz del escáner, la consola, la luz del suelo */
      utiEscanerColorCR(put0, t, E); utiConsolaCR(put0, t, K); oriBrillaLuzCR(t);
      if (o.barrido != null) utiBarridoCR(put0, t, { u: o.barrido, x0: -60, x1: 330, z: 792, alto: 300 });
      /* los de color y, por orden de z, las copias grises que les quedan delante */
      const L = [], pc = (z, f) => L.push([z, f]); coloreados(pc, false);
      const Cs = [[S.x, S.z, 75], [B.x, B.z, 95], [PL.x, PL.z, 70]];   /* SKI, Brusca y Pliego: x, z y medio ancho (cm) */
      copias((z, f) => { if (Cs.some(c => z < c[1] && Math.abs(cx - c[0]) < c[2])) L.push([z, f]); }); L.sort((a, b) => b[0] - a[0]); for (const [, f] of L) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
      if (o.color) o.color(put0, t); } });
  postFx(t, R.tono); return out; }

/* =====================================================================
   SKORI · LOS PLANOS
   ===================================================================== */
let ORI_K_CR = null;
function oriPlanosOriCR() { if (ORI_K_CR) return ORI_K_CR; const O = SKORI, T = oriTCR();
  return (ORI_K_CR = [[O.A, 'llega', 1.05], [O.pone - .1, 'pone', 1.04], [O.barra - .1, 'barra', 1.03], [O.chuc - .05, 'bandeja', 1.04], [O.coja - .1, 'coja', 1.03], [O.copia2 - .1, 'tres', 1.02],
    [O.faltan - .05, 'insp', 1.06], [O.completo - .1, 'skiC', 1.04], [O.once - .1, 'consola', 1.05], [O.silencio - .05, 'manoC', 1.08], [O.solomio - .1, 'skiC2', 1.03], [O.nocontesta - .05, 'mascara', 1.1],
    [O.solucion - .1, 'solucion', 1.03], [O.giran - .05, 'giran', 1.02], [O.vienen - .05, 'vienen', 1.04], [O.agarra - .1, 'agarra', 1.03], [O.ascensor - .05, 'puerta', 1.02], [O.lagos2 - .2, 'lagos', 1.05],
    [O.espaldas, 'espaldas', 1.03], [T.ala - .05, 'pelea', 1.02], [T.escudo - .15, 'peleaS', 1.02], [O.pelear - .1, 'dosR', 1.03], [O.cobroporello - .1, 'dosS', 1.03], [O.eso - .1, 'dosR', 1.03],
    [O.bandeja - .1, 'bandejaR', 1.04], [O.cuarenta - .1, 'cuarenta', 1.04], [O.pararla - .1, 'dosR', 1.03], [O.como - .1, 'dosS', 1.03], [O.espejo - .1, 'dosR', 1.04], [O.esto - .1, 'dosS2', 1.03],
    [T.va[0], 'va', 1.02], [O.mano - .1, 'platina', 1.05], [O.barra2, 'inserto', 1], [O.negro1 - .05, 'negros', 1.04], [O.escupe - .1, 'escupe', 1.03], [O.tonerbajo - .1, 'consolaR', 1.05],
    [O.para - .1, 'para', 1.03], [O.ninguno - .1, 'consolaR', 1.04], [O.blanco - .1, 'blanco', 1.03], [O.doblan - .1, 'doblan', 1.03], [O.hojas - .1, 'hojas', 1.05]]); }
const ORI_CAM_CR = {
  llega: oriCamCR(-20, 790, 1.5, 110, 20, 760, 150), pone: () => UTI_CAM_CR.platina, barra: oriCamCR(110, 780, 2.3, 95, 30, 520, 120),
  bandeja: oriCamCR(-40, 880, 1.7, 80, 60, 560, 120), coja: oriCamCR(-20, 830, 2.0, 85, 70, 560, 110), tres: oriCamCR(-70, 850, 1.55, 90, 40, 640, 120),
  insp: oriCamCR(ORI_CR.C2[0] + 6, ORI_CR.C2[1], 3.9, 92, 0, 360, 92), skiC: oriCamCR(ORI_CR.SKI[0] - 10, ORI_CR.SKI[1], 3.9, 115, 30, 360, 120), consola: oriCamCR(-420, 640, 3.3, 95, 30, 340, 105),
  manoC: oriCamCR(ORI_CR.SKI[0] - 6, ORI_CR.SKI[1], 4.8, 118, 10, 330, 118), skiC2: oriCamCR(ORI_CR.SKI[0] - 18, ORI_CR.SKI[1], 3.3, 110, 40, 400, 115), mascara: oriCamCR(ORI_CR.SKI[0] + 20, ORI_CR.SKI[1], 7.0, 120, 0, 300, 120),
  solucion: oriCamCR(-40, 800, 1.1, 120, -20, 960, 190), giran: oriCamCR(-200, 800, 2.3, 120, -20, 560, 150), vienen: oriCamCR(-40, 760, 1.4, 90, 40, 760, 130),
  agarra: oriCamCR(60, 750, 2.4, 92, 30, 500, 105), puerta: oriCamCR(-880, 646, 2.0, 115, 30, 560, 110), lagos: oriCamCR(-895, 640, 7.5, 26, 150, 320, 30),
  espaldas: oriCamCR(196, 700, 8.0, 24, 300, 330, 28), pelea: oriCamCR(205, 700, 2.3, 75, 80, 500, 80), peleaS: oriCamCR(120, 700, 2.1, 80, 70, 520, 90),
  dosR: oriCamCR(ORI_CR.RR[0] + 12, ORI_CR.RR[1], 5.5, 25, 200, 360, 32), dosS: oriCamCR(ORI_CR.SR[0] - 4, ORI_CR.SR[1], 2.9, 115, -70, 440, 140), dosS2: oriCamCR(ORI_CR.SR[0] - 8, ORI_CR.SR[1], 3.6, 118, -10, 400, 130),
  bandejaR: oriCamCR(0, 900, 2.4, 60, 60, 340, 320), cuarenta: oriCamCR(60, 790, .95, 120, -10, 1050, 200),
  va: oriCamCR(130, 740, 1.8, 90, 40, 600, 120), platina: oriCamCR(170, 800, 3.0, 100, 60, 300, 330), negros: oriCamCR(-40, 880, 1.7, 80, 60, 560, 120), escupe: oriCamCR(40, 800, 1.15, 110, 10, 900, 170), consolaR: oriCamCR(-420, 640, 3.3, 95, 30, 340, 105),
  para: oriCamCR(120, 760, 1.7, 110, 20, 640, 150), blanco: oriCamCR(160, 720, 1.4, 90, 40, 760, 130), doblan: oriCamCR(120, 740, 1.1, 100, 30, 940, 170), hojas: oriCamCR(60, 740, 1.5, 130, -40, 640, 110) };
/* dónde van los bocadillos en cada plano: arriba (true) o abajo */
const ORI_ARRIBA_CR = new Set(['lagos', 'espaldas', 'dosR', 'insp', 'consola', 'consolaR', 'bandeja', 'bandejaR', 'negros', 'coja', 'giran']);
function oriPosCR(n, arriba) { const y = H * (arriba ? .7 : .3); for (const w of ['ski', 'grimr', 'ramiro', 'megafonia', 'pliego', 'copia']) POS[w] = y; }
function sceneOriginalSK(t) { const O = SKORI, T = oriTCR(), P = oriPlanoCR(t, oriPlanosOriCR()), n = P.n;
  const sh = oriTiemblaCR(t, [[T.ala, .5], [T.patada, .55], [T.escudo, .4], [T.tropieza, .5], [O.para, .4]]);
  if (n === 'inserto') { fill('#000'); utiManoInsertoCR(t, { t0: O.barra2, per: 1.6 }); oriPosCR(n, true); return; }
  oriCamSetCR(t, P, ORI_CAM_CR, n === 'pelea' || n === 'peleaS' || n === 'espaldas' ? sh : n === 'para' ? sh * .6 : 0);
  oriTejadoCR(t, { barrido: n === 'barra' || n === 'llega' ? (t >= O.barra && t < O.chuc ? oriSegCR(t, O.barra, O.chuc) : null) : (t >= O.barra && t < O.chuc ? oriSegCR(t, O.barra, O.chuc) : null),
    color: n === 'insp' ? (p, tt) => oriInspCR(tt) : null });
  /* los golpes de la pelea: la estrella del impacto (solo en los planos de la pelea) */
  if (n === 'pelea' || n === 'peleaS') { const C = ORI_CR; impactoCR(t, T.ala, C.RR[0] + 70, 70, C.RR[1] - 2, 1, { txt: '¡TOC!' }); impactoCR(t, T.patada, C.RR[0] + 60, 40, C.RR[1] - 30, 1, { txt: '¡PAF!' }); impactoCR(t, T.escudo, C.SR[0] - 58, 96, C.SR[1] - 4, .9, { txt: '¡PUM!' }); }
  oriPosCR(n, ORI_ARRIBA_CR.has(n));
  fadeTo('#000', 1 - oriSegCR(t, O.A, O.A + .35)); }
/* el plano de la inspección: la megafonía va diciendo lo que falta y se marca con un círculo rojo de rotulador en el agujero de la copia c2 */
function oriInspCR(t) { const d = DLG.find(q => q.who === 'megafonia' && Math.abs(q.t - SKORI.faltan) < .3); if (!d) return; const tw = Math.max(1, SKORI.faltanE - d.t - (d.hold ?? .4));
  /* dónde están los agujeros de la copia c2 (la misma llamada que la pinta, con un put_ que no pinta: grisCR devuelve el pecho, la mano y los pies) */
  const [x, z] = ORI_CR.C2, G = grisCR(() => {}, t, x, z, { anim: 'quieto', dir: 1, def: 'claro', sem: 13, k: SKI_K_CR }); if (!G || !G.pecho) return;
  const P = G.pecho, M0 = G.mano || [x + 20, 70, z], M = [2 * G.x - M0[0], M0[1]], F = G.pies || [x, 0, z];   /* la mano que falta es la otra (la de la espada): la buena, en espejo */
  const sitios = [['pecho', [[P[0], P[1]]]], ['brazo', [[lerp(P[0], M[0], .55), lerp(P[1], M[1], .55) + 4]]], ['hombros', [[P[0] - 13, P[1] + 22], [P[0] + 13, P[1] + 22]]], ['mano', [[M[0], M[1]]]], ['pie.', [[F[0] - 7, 6]]]];
  for (const [w, pts] of sitios) { const ix = d.txt.indexOf(w); if (ix < 0) continue; const t0 = d.t + tw * ix / d.txt.length; if (t < t0) continue; const u = oriSegCR(t, t0, t0 + .35);
    for (const [px, h] of pts) { const p = PJ(px, -h, z - 6), s = PS(z), r = 8.5 * s; ctx.save(); ctx.strokeStyle = 'rgba(214,40,46,.92)'; ctx.lineWidth = Math.max(1.5 / U, 1.4 * s); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.2, r, -.2, -.6, -.6 + TAU * 1.08 * u); ctx.stroke(); ctx.restore(); } } }

/* =====================================================================
   SKRET · LOS PLANOS
   ===================================================================== */
let ORI_KR_CR = null;
function oriPlanosRetCR() { if (ORI_KR_CR) return ORI_KR_CR; const R = SKRET, T = oriTCR();
  return (ORI_KR_CR = [[R.A, 'tapaG', 1.03], [R.suelta - .1, 'bisagra', 1.06], [R.tira - .1, 'placaje', 1.0], [R.lluvia - .1, 'suelo', 1.04], [R.mira - .1, 'mira', 1.05], [R.lee - .1, 'pliego', 1.03],
    [R.definitivamente - .1, 'consolaD', 1.04], [R.leido - .1, 'pliegoC', 1.04], [R.cuadrup - .1, 'consolaD', 1.05], [R.copia - .1, 'copia', 1.04], [R.sello - .1, 'sello', 1], [R.abonar - .1, 'grupo', 1.03],
    [R.menu - .1, 'skiPie', 1.03], [R.come - .1, 'come', 1.04], [R.pagada - .1, 'pagada', 1.04], [R.sacude - .1, 'sacude', 1.03], [R.mercenario - .1, 'merc', 1.03], [R.pato - .1, 'pato', 1.02],
    [R.enderece - .1, 'merc2', 1.04], [R.por - .1, 'pato', 1.03], [R.cuac3 - .1, 'merc3', 1.06], [R.cuac3E - .3, 'caen', 1.02], [T.tunel, 'tunel', 1]]); }
const ORI_CAMR_CR = {
  tapaG: oriCamCR(170, 720, 1.45, 140, 10, 720, 110), bisagra: oriCamCR(170, 800, 1.9, 150, 0, 600, 150), placaje: oriCamCR(240, 700, 2.0, 90, 40, 560, 110),
  suelo: oriCamCR(372, 700, 4.2, 14, 150, 340, 22), mira: oriCamCR(ORI_CR.RAM1 + 10, 703, 8, 12, 120, 300, 18), pliego: oriCamCR(300, 650, 2.4, 40, 140, 520, 60), consolaD: oriCamCR(-420, 640, 3.3, 95, 30, 340, 105),
  pliegoC: oriCamCR(ORI_CR.PLI_LEE[0] - 4, ORI_CR.PLI_LEE[1], 5.2, 45, 140, 340, 50), copia: oriCamCR(ORI_CR.COPIA[0] + 10, ORI_CR.COPIA[1], 5.5, 30, 120, 360, 40),
  sello: oriCamCR(ORI_CR.COPIA[0] + 10, ORI_CR.COPIA[1], 5.5, 30, 120, 360, 40), grupo: oriCamCR(230, 710, 1.9, 85, 50, 600, 120), skiPie: oriCamCR(ORI_CR.SKI1 + 30, 705, 2.8, 110, -10, 440, 130), come: oriCamCR(105, 755, 3.4, 85, 40, 420, 100),
  pagada: oriCamCR(200, 740, 2.4, 90, 80, 520, 110), sacude: oriCamCR(ORI_CR.RAM1 + 30, 703, 5.5, 25, 180, 340, 30),
  merc: oriCamCR(ORI_CR.RAM2 + 45, 711, 6.5, 25, 200, 320, 30), merc2: oriCamCR(ORI_CR.RAM2 + 40, 711, 7.0, 26, 200, 320, 30), merc3: oriCamCR(ORI_CR.RAM2 + 30, 711, 8.2, 28, 190, 300, 28),
  pato: oriCamCR((ORI_CR.SKI1 + 22 + ORI_CR.RAM2) / 2, 705, 2.6, 100, -30, 460, 140), caen: oriCamCR(220, 710, 1.25, 70, 60, 800, 160) };
const ORI_ARRIBA_R_CR = new Set(['come', 'pagada', 'suelo', 'mira', 'pliego', 'pliegoC', 'consolaD', 'copia', 'sacude', 'merc', 'merc2', 'merc3', 'sello']);
function sceneRetirarSK(t) { const R = SKRET, T = oriTCR(), P = oriPlanoCR(t, oriPlanosRetCR()), n = P.n;
  if (n === 'tunel') { oriTunelCR(t, T.tunel); return; }
  const sh = oriTiemblaCR(t, [[T.tapa, 1.3], [T.golpeR, .5]]);
  oriCamSetCR(t, P, ORI_CAMR_CR, n === 'placaje' || n === 'suelo' ? sh : 0);
  oriTejadoCR(t, { lluvia: 1 });
  if (n === 'placaje') impactoCR(t, T.tapa, 200, 10, 700, 1.6, { txt: '¡BLAM!' });
  if (n === 'sello') { const e = oriSegCR(t, P.a, P.a + .2); oriVeloCR(.6 * e); utiValeInsertoCR(t, { cara: 'anverso', sello: oriSegCR(t, T.sello - .12, T.sello + .05), mordido: 0, a: e, y: .48, rot: -.05 }); }
  oriPosCR(n, ORI_ARRIBA_R_CR.has(n));
  if (n === 'caen') fadeTo('rgb(250,248,240)', oriSegCR(t, T.cae + .35, T.tunel)); }
/* LA CAÍDA: el túnel de mundos de la serie, con SKI cayendo (de espaldas, preguntando), Brusca dando vueltas y Pliego cerrado */
function oriTunelCR(t, t0) { const R = SKRET; if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t0, { dur: R.END - t0, vel: 1 + 1.6 * oriSegCR(t, R.tunel, R.END) }); else fill('rgb(250,248,240)');
  const a = t - t0, k = lerp(1.3, 2.4, clamp(a / 1.6)); camSet(cEnc(0, 1000, 1, 0, 0, 0, 0)); SHX = 0; SHY = 0;
  for (const [j, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.1 + j * .8) + j * 2.4; monstruoSK(put, t, id, 430 * Math.cos(ang), 1000 + j, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, y: -200 * Math.sin(ang) - 40, k: k * .8, rot: -a * 1.5 + j, sombra: false, pos: false, alga: 0 }); }
  const S = { ...skiEstadoSK(t), mojado: 0, nenufar: false };
  skiSK(put, t, Math.sin(a * 1.7) * 80, 1002, { ...S, anim: 'caida', i: Math.floor(a * 6) % 2, expr: t < R.hadichocuac ? 'alarma' : 'sarcasmo', y: -75 * k - 30, k, rot: a * 2.0, sombra: false, pos: false });
  flush(); POS.ski = POS.grimr = H * .25;
  fadeTo('rgb(250,248,240)', 1 - oriSegCR(t, t0, t0 + .35)); fadeTo('#000', oriSegCR(t, R.END - .3, R.END)); }
