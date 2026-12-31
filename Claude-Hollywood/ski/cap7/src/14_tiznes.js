/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LOS TIZNES · agente K6 · prefijo tiz / TIZ_, sufijo SK
   Maese Rescoldo (el viejo, ciego), Chispa (su aprendiz) y el coro de forjadores; sus bocadillos y voces; su utilería (Ganga en la fragua,
   el mandil, la pala y la pasta de escoria, el martillo, las tenazas, el yunque, la pila, el fuelle).
   Técnica de ../../src/10_reparto.js: rejilla de píxel 3/4, 1 px = 2,6 cm (REP_CELL_SK), mirando a la derecha, el pie en (x, alto, z).
   Los «altos» van en cm HACIA ARRIBA. Todo es función de t; todo se hornea perezoso (la primera vez que se usa) y se cachea.

   ESCALA (con SKI = 158 cm): Rescoldo ~64 cm a la coronilla, encorvado (TIZ_RESCOLDO_S_SK = .86: le llega a SKI a la cintura) · el coro 52–62 cm (por la rodilla y algo más) ·
   Chispa 34 cm (por la espinilla: «por el tobillo» la dejaba en 5 px y no se leía el ojo) · el yunque del coro, 36 cm de cara.
   Cíclopes de hollín: cuerpo negro mate con el borde izquierdo tiznado claro y el canto de abajo AL ROJO (la luz de la fragua sube del suelo;
   va horneado: no hace falta o.borde); mandil de cuero; brazos cortos y fuertes; UN ojo que es un ascua (0 apagado · 1 triste · 2 vivo · 3 avivado,
   con resplandor). Rescoldo: barba de ceniza, el ojo gris con un rescoldo mínimo al fondo (ciego). Chispa: el ojo enorme, el mandil que le
   arrastra, el martillo del tamaño de una cuchara.

   1 · tiznesSK(put_, t, id, x, z, o) → R · id: 'rescoldo' | 'chispa' | 'tizne' (uno del coro suelto; o.v 0…5, la variante: gorro, pañuelo, calvo…)
       o.anim (TIZ_ANIM_SK[id]; tabla con cuadros, tipo y duración en la ficha de abajo) · o.t0 (cuándo empieza) · o.u (0…1: las de tipo FASE, o
       cualquier 'una' a mano) · o.dir (1 | −1) · o.k · o.y (alto del suelo) · o.lento · o.i (cuadro fijo) · o.ojo (0…3: fuerza el ascua) ·
       o.hacia [x, alto] (cm del mundo: adónde va la mano; alarga, hombro, devuelve, mano, ensena, guia) · o.brazo [[x, alto], [x, alto]] (leeBrazo, y hombro: del
       hombro de SKI a su mano; tizBrazoSkiSK(S) lo da; en 'hombro', si no llega, la mano baja por el brazo hasta donde llegue; los brazos se estiran hasta ×1,35) · o.ganga ('fria' | 'rojo' | 'agua' | 'templada' | false; de serie la de la animación) · o.sinMartillo ·
       o.luz, o.borde, o.sil (como skiSK) · o.sombra, o.sombraA · o.zs · o.a · o.pos / o.quien (POS) · o.habla (de serie, su línea de DLG).
       R = { pies, cabeza, ojo, mano (la cercana), manoL (la lejana), hombro, martillo (la cabeza del martillo), golpe (dónde pega: la cara del yunque),
             punta (Ganga: la punta), gangaMano, ganga: { mano, ang, estado } | null, golpes(t0, t1) → [instantes], anim, k, cm }.
   2 · tizCoroSK(put_, t, o) · el coro: cientos de sprites horneados a compás (tizPulsoSK), desfasados por filas como una ola; una chispa en cada golpe;
       nadie levanta el ojo. o.filas: [{ x0, x1, z, n, dir, y }] | o.sitios: [[x, z, dir?, y?]] · o.anim 'trabaja' | 'cargan' · o.ola (s de retraso por fila)…
       tizCoroGolpesSK(t0, t1, o) → los instantes de los golpes (para el sonido).
   3 · tizGangaSK(put_, t, x, y, z, o) · Ganga suelta en la fragua (estado, ang, doblez), anclada por el puño.
   4 · tizUtilSK(put_, t, que, x, y, z, o) · la utilería · tizChispasSK, tizVaporSK, tizPastaSK (el pegote que vuela de la pala).
   5 · los bocadillos 'rescoldo' y 'chispa' (familia 'chapa': chapa negra batida, con el borde al rojo) y sus timbres (un golpe de martillo por sílaba).
   Hoja: cap7/pruebas/tiznes.js → out/hoja_tiznes.png (+ hoja_tiznes_anims.png, hoja_tiznes_coro.png, hoja_tiznes_boc.png).
   ===================================================================== */
const TIZ_SK = { lz: new Map(), glow: new Map(), med: {} };
const tizCap7SK = () => typeof SKRUE !== 'undefined';
/* LAS VOCES (eran provisionales en src/05_base.js; los cps son los de CPS de dialogos.py: no se tocan).
   fragua: Rescoldo, grave y despacio, cada sílaba un golpe de martillo con eco · tizne: Chispa, agudo y rápido, el martillo pequeño. */
if (typeof MOODS !== 'undefined') {
  MOODS.fragua = { cps: 13, every: 3, pitch: .5, wave: 'triangle', vol: .05, dur: .1, glide: .9 };
  MOODS.tizne = { cps: 24, every: 2, pitch: 1.55, wave: 'square', vol: .03, dur: .028, glide: 1.04 };
}
/* el pulso de la fragua: el del músico si ya existe (m7PulsoSK), si no, un golpe cada 0,6 s.
   → { fase 0…1 (0 = el golpe), T (s), n (número de golpe), suena }. Acepta que m7PulsoSK devuelva un número (fase) o un objeto ({ fase | f, T | P | periodo, n, suena });
   con suena false (los parones) el martillo se queda arriba, sin chispas, y esos golpes no salen en tizGolpesSK / tizCoroGolpesSK. */
const TIZ_PULSO_T_SK = .6;
function tizPulsoSK(t) {
  if (typeof m7PulsoSK === 'function') { try { const p = m7PulsoSK(t); if (typeof p === 'number' && isFinite(p)) return { fase: ((p % 1) + 1) % 1, T: TIZ_PULSO_T_SK, n: Math.floor(t / TIZ_PULSO_T_SK), suena: true };
      if (p && typeof p === 'object') { const T = p.T ?? p.P ?? p.periodo ?? p.beat ?? TIZ_PULSO_T_SK, f = p.fase ?? p.f ?? ((t / T) % 1); return { fase: ((f % 1) + 1) % 1, T, n: p.n ?? Math.floor(t / T), suena: p.suena !== false }; } } catch (e) { } }
  const q = t / TIZ_PULSO_T_SK; return { fase: q - Math.floor(q), T: TIZ_PULSO_T_SK, n: Math.floor(q), suena: true }; }
/* los golpes del pulso entre t0 y t1 (con retraso `d` y uno de cada `cada`) */
function tizGolpesPulsoSK(t0, t1, d = 0, cada = 1) { const L = []; let t = t0, n = 0; while (t <= t1 && n++ < 4000) { const p = tizPulsoSK(t - d), T = p.T || TIZ_PULSO_T_SK, g = t + (1 - p.fase) * T;
    if (p.fase < 1e-6 && !L.length) { if ((p.n % cada) === 0 && p.suena) L.push(+t.toFixed(3)); t += T * .5; continue; }
    if (g > t1) break; const pn = tizPulsoSK(g - d + T * .25); if (((pn.n % cada) + cada) % cada === 0 && pn.suena) L.push(+g.toFixed(3)); t = g + T * .5; }
  return L; }

/* =====================================================================
   LA PALETA (una para los tres y la utilería que llevan en la mano)
   ===================================================================== */
const TIZ_PAL_SK = {
  K: [12, 9, 12],
  g: [146, 132, 122], H: [70, 62, 62], N: [44, 39, 42], n: [30, 27, 31], k: [17, 15, 19],                       /* hollín: el borde tiznado claro, luz, medio, sombra, honda */
  u: [176, 60, 30], U: [236, 118, 52],                                                                          /* el canto de abajo, al rojo (la fragua) */
  L: [184, 120, 72], M: [138, 86, 50], m: [100, 61, 37], l: [66, 40, 27],                                     /* el mandil de cuero */
  Y: [255, 242, 160], O: [255, 160, 50], R: [216, 72, 28], r: [118, 34, 20], Z: [255, 255, 238],               /* el ascua del ojo */
  a: [158, 152, 148], A: [96, 92, 92],                                                                          /* el ojo apagado de Rescoldo */
  W: [190, 184, 176], w: [140, 134, 130], v: [96, 92, 90],                                                  /* la barba de ceniza */
  I: [176, 172, 176], i: [114, 110, 116], j: [70, 66, 74],                                                      /* hierro */
  T: [156, 104, 62], t: [98, 64, 40],                                                                           /* madera */
  c: [96, 50, 42], C: [140, 74, 56], b: [164, 46, 34], B: [210, 80, 54], d: [74, 80, 70], D: [110, 118, 100],   /* gorro de fieltro, pañuelo rojo, gorro verde */
  E: [20, 14, 30], e: [72, 42, 124], q: [176, 146, 246],                                                       /* la pasta de escoria: éter, negro con reflejo morado */
  s: [94, 90, 96], S: [150, 146, 150],                                                                          /* piedra del yunque del coro (el tajo), su canto */
};
/* las medidas de cada uno (px de 2,6 cm; y hacia ARRIBA en las fichas: pie = 0) */
const TIZ_DIM_SK = {
  rescoldo: { alto: 31, cabR: 6.2, ojoR: 2.2, hip: 8, sho: 19.5, tor: [6.4, 6.6, 14], b1: 5.6, b2: 5.4, brR: [2.1, 2.3, 2.6], pie: 3.2, leg: 4.2, enc: 1, barba: 1, mandil: 3, sombraW: 15 },
  chispa: { alto: 13, cabR: 4.3, ojoR: 2.1, hip: 2.6, sho: 6.6, tor: [3, 3.1, 4.6], b1: 2.4, b2: 2.3, brR: [.9, 1, 1.3], pie: 1.6, leg: 1.6, enc: 0, barba: 0, mandil: -1, sombraW: 7 },
  tizne: { alto: 22, cabR: 5, ojoR: 1.6, hip: 5.4, sho: 13.4, tor: [5.2, 5, 9.4], b1: 4.4, b2: 4.2, brR: [1.7, 1.9, 2.2], pie: 2.4, leg: 3.2, enc: .3, barba: 0, mandil: 1.5, sombraW: 12 },
};
/* las variantes del coro: tocado (0 nada · 1 gorro de fieltro · 2 pañuelo rojo · 3 gorro verde) y escala */
const TIZ_VAR_SK = [{ toc: 0, s: 1 }, { toc: 1, s: 1.05 }, { toc: 2, s: .94 }, { toc: 3, s: 1.1 }, { toc: 0, s: .9, calvo: 1 }, { toc: 2, s: 1.02 }];
const TIZ_HOLLIN_SK = 'NHNnk', TIZ_CUERO_SK = 'LMmll', TIZ_HIERRO_SK = 'IIijj', TIZ_MADERA_SK = 'TTttt', TIZ_BARBA_SK = 'WWwvv';
const tizPolarSK = (A, L, a) => [A[0] + Math.cos(a) * L, A[1] + Math.sin(a) * L];
/* =====================================================================
   LA GEOMETRÍA DE UNA POSE (la misma para pintar y para los anclajes). Coordenadas de rejilla: x hacia delante, y hacia ABAJO, pie en (0, 0).
   P (la pose): bob (px que baja el cuerpo), dx (adelanta el cuerpo), enc (0…1 encorvado), lad (ladea la cabeza: −1…1), mira (−1 | 0 | 1),
     ojo (0…3), boca (0 | 1), mC / mL: [x, y] la mano cercana / lejana (y hacia arriba: px sobre el suelo), hC / hL: herramienta en cada mano
     { q: 'martillo' | 'martillito' | 'tenazas' | 'pala' | 'ganga' | null, a: ángulo (rad; 0 = adelante, −π/2 = arriba), llena }, pN / pF: tobillos [x, y↑],
     dedos (0 | 1: los dedos que leen), puno (mano cerrada), tiptoe, salto (px en el aire).
   ===================================================================== */
/* Rescoldo, a escala: con .86 la coronilla, encorvado, le queda a SKI por la cintura (~64 cm), como pide la ficha; así la mano en su hombro sube por encima de su cabeza */
const TIZ_RESCOLDO_S_SK = .86;
function tizGeoSK(id, P, v = 0) {
  const D = TIZ_DIM_SK[id] || TIZ_DIM_SK.tizne, V = id === 'tizne' ? TIZ_VAR_SK[((v % 6) + 6) % 6] : { toc: 0, s: id === 'rescoldo' ? TIZ_RESCOLDO_S_SK : 1 }, s = V.s, enc = P.enc ?? D.enc;
  const up = -(P.salto || 0) - (P.tiptoe || 0), bob = (P.bob || 0) + up, dx = P.dx || 0;
  const hip = [dx * .5, -D.hip * s + bob], tor = [dx * .7 + enc * .8 * s, -D.tor[2] * s + bob + enc * .6], sho = -D.sho * s + bob + enc * 1.8 * s;
  const sC = [tor[0] - D.tor[0] * .62 * s, sho], sL = [tor[0] + D.tor[0] * .7 * s, sho - .5 * s];
  /* el brazo cercano, alzado por encima del hombro (hombro, leeBrazo): el hombro gira hacia delante y el brazo sube junto a la oreja, sin taparle el ojo */
  if (P.alzaC && P.mC) { const alto = P.mC[1] + sho; if (alto > 0) sC[0] += Math.min(1, alto / (6 * s)) * D.tor[0] * .55 * s; }
  const cab = [tor[0] + (1.2 + enc * 2.6 + (P.lad || 0) * 1.4) * s, sho - D.cabR * .78 * s + enc * 1.2 * s + (P.lad ? Math.abs(P.lad) * .6 : 0)];
  const ojo = [cab[0] + D.cabR * .34 * s + (P.mira || 0) * .5, cab[1] - D.cabR * .08 * s - (P.arriba || 0) * D.ojoR * .6 * s];
  const est = P.estira || 1, reach = (D.b1 + D.b2) * s * .98, reachC = reach * est, mano = (S, M, def, rr = reach) => { let m = M ? [M[0], -M[1]] : def; const vx = m[0] - S[0], vy = m[1] - S[1], d = Math.hypot(vx, vy); if (d > rr) m = [S[0] + vx / d * rr, S[1] + vy / d * rr]; return m; };
  const mC = mano(sC, P.mC, [sC[0] + .5 * s, sC[1] + reach * .92], reachC), mL = mano(sL, P.mL, [sL[0] + .8 * s, sL[1] + reach * .92]);
  const eC = repRodillaSK(sC, mC, D.b1 * s * est, D.b2 * s * est, P.codoC ?? -1), eL = repRodillaSK(sL, mL, D.b1 * s, D.b2 * s, P.codoL ?? -1);
  const hN = [hip[0] - 1.6 * s, hip[1]], hF = [hip[0] + 1.8 * s, hip[1] - .3];
  const pN = P.pN ? [P.pN[0], -P.pN[1] + up] : [-1.4 * s, up], pF = P.pF ? [P.pF[0], -P.pF[1] + up] : [2.2 * s, up];
  /* la herramienta de cada mano: la punta (la cabeza del martillo, la boca de las tenazas, la pala) */
  const herr = (m, h) => { if (!h || !h.q) return null; const L = { martillo: 9 * s, martillito: 4.6, tenazas: 9 * s, pala: 13 * s, ganga: 0 }[h.q] ?? 8; return { q: h.q, a: h.a ?? 0, m, tip: tizPolarSK(m, L, h.a ?? 0), L, llena: h.llena }; };
  return { D, V, s, enc, bob, hip, tor, sC, sL, cab, ojo, mC, mL, eC, eL, hN, hF, pN, pF, HC: herr(mC, P.hC), HL: herr(mL, P.hL) };
}
/* =====================================================================
   EL CUADRO: tizFiguraSK(o) → rejilla 72 × 60 (pie en la columna 30, suelo en la fila 54). o = { id, v, P (la pose ya resuelta) }
   ===================================================================== */
const TIZ_LZ_SK = { w: 72, h: 60, ox: 30, oy: 54 };
function tizHerrSK(g, H, s) { if (!H) return; const { q, a, m, tip } = H, ca = Math.cos(a), sa = Math.sin(a), n = [-sa, ca];
  if (q === 'martillo' || q === 'martillito') { const chico = q === 'martillito', r = chico ? .55 : .8 * s, cab = chico ? 1.4 : 2.5 * s, larg = chico ? 1.2 : 2 * s;
    repTuboSK(g, [tizPolarSK(m, -1, a), tip], r, TIZ_MADERA_SK);
    repPolSK(g, [[tip[0] + n[0] * cab - ca * larg * .4, tip[1] + n[1] * cab - sa * larg * .4], [tip[0] + n[0] * cab + ca * larg, tip[1] + n[1] * cab + sa * larg], [tip[0] - n[0] * cab * .8 + ca * larg, tip[1] - n[1] * cab * .8 + sa * larg], [tip[0] - n[0] * cab * .8 - ca * larg * .4, tip[1] - n[1] * cab * .8 - sa * larg * .4]], TIZ_HIERRO_SK, { cur: .5 });
    if (chico) repPonSK(g, tip[0] + n[0] * 1.6, tip[1] + n[1] * 1.6, 'I'); }
  else if (q === 'tenazas') { const j = .9 * s; repLineaSK(g, m[0] + n[0] * j, m[1] + n[1] * j, tip[0] + n[0] * .5, tip[1] + n[1] * .5, 'i'); repLineaSK(g, m[0] - n[0] * j, m[1] - n[1] * j, tip[0] - n[0] * .5, tip[1] - n[1] * .5, 'j');
    repPonSK(g, tip[0] + n[0] * 1.2 + ca, tip[1] + n[1] * 1.2 + sa, 'I'); repPonSK(g, tip[0] - n[0] * 1.2 + ca, tip[1] - n[1] * 1.2 + sa, 'i'); }
  else if (q === 'pala') { const b = tizPolarSK(m, H.L * .72, a); repTuboSK(g, [tizPolarSK(m, -2 * s, a), b], .65 * s, TIZ_MADERA_SK);
    const w = 2.6 * s, e = tizPolarSK(b, 4.4 * s, a); repPolSK(g, [[b[0] + n[0] * w, b[1] + n[1] * w], [e[0] + n[0] * w * .9, e[1] + n[1] * w * .9], [e[0] - n[0] * w * .9, e[1] - n[1] * w * .9], [b[0] - n[0] * w, b[1] - n[1] * w]], TIZ_HIERRO_SK, { cur: .4 });
    if (H.llena) { const c = tizPolarSK(b, 2.4 * s, a); repElSK(g, c[0] - n[0] * .4 + sa * 1.2, c[1] - n[1] * .4 - 1.4 * s, 2.6 * s, 1.7 * s, 'qeEEE', { l: .2 }); repPonSK(g, c[0] - .5, c[1] - 2.4 * s, 'q'); } } }
/* el ojo: el cerco de hollín, el ascua (o la ceniza) y el brillo */
function tizOjoSK(g, G, id, P) { const D = G.D, r = D.ojoR * G.s, [x, y] = G.ojo, lvl = P.ojo ?? (id === 'rescoldo' ? 0 : 2), R = Math.max(1, r);
  repElSK(g, x, y, R + .9, R + .7, 'kkkkk', { rim: false, borde: false });
  if (id === 'rescoldo' && lvl === 0) { repElSK(g, x, y, R * .95, R * .85, 'AaaAA', { rim: false }); repPonSK(g, x + .3, y + .3, 'r'); repPonSK(g, x - .4, y - .6, 'A'); return; }
  const cent = lvl >= 3 ? 'Z' : lvl === 2 ? 'Y' : lvl === 1 ? 'O' : 'R', mid = lvl >= 3 ? 'Y' : lvl === 2 ? 'O' : lvl === 1 ? 'R' : 'r', bor = lvl >= 3 ? 'O' : lvl === 2 ? 'R' : 'r', RR = R * (lvl >= 3 ? 1.08 : lvl <= 1 ? .82 : 1);
  if (P.cierra) { repLineaSK(g, x - RR, y + .3, x + RR, y + .3, bor); return; }
  for (let yy = Math.floor(y - RR - 1); yy <= Math.ceil(y + RR + 1); yy++) for (let xx = Math.floor(x - RR - 1); xx <= Math.ceil(x + RR + 1); xx++) { const d = Math.hypot(xx - x, (yy - y) * 1.1); if (d > RR + .15) continue;
    repPonSK(g, xx, yy, d < RR * .45 ? cent : d < RR * .8 ? mid : bor); }
  const pm = P.mira || 0; repPonSK(g, x + pm * RR * .3, y + .2, lvl >= 2 ? 'r' : 'k');   /* la pupila: una rendija oscura */
  if (lvl >= 2) repPonSK(g, x - RR * .45, y - RR * .5, 'Z');
  if (lvl <= 1) repLineaSK(g, x - RR - .5, y - RR * .55, x + RR + .5, y - RR * .9, 'n');  /* el párpado caído de la pena */ }
function tizFiguraSK(o = {}) {
  const id = o.id || 'tizne', P = o.P || {}, G = tizGeoSK(id, P, o.v || 0), D = G.D, s = G.s, C = repCuadroSK(TIZ_LZ_SK.w, TIZ_LZ_SK.h, TIZ_LZ_SK.ox, TIZ_LZ_SK.oy);
  const brazo = (S, E, M, cerca) => C.capa(g => { repTuboSK(g, [S, E], [D.brR[0] * s, D.brR[0] * s * .95], TIZ_HOLLIN_SK, { l: cerca ? 0 : -.2 }); repTuboSK(g, [E, M], [D.brR[1] * s, D.brR[2] * s * .92], TIZ_HOLLIN_SK, { l: cerca ? 0 : -.2 });
    const r = D.brR[2] * s * (P.puno ? 1.05 : 1.15); repElSK(g, M[0], M[1], r, r * .92, TIZ_HOLLIN_SK, { l: .1 });
    if (P.dedos && cerca) { const f = Math.floor(P.dedos) % 2; for (let k = 0; k < 3; k++) repPonSK(g, M[0] + 1.2 * s + k * .6, M[1] + (k + f) % 2 - .5, 'g'); }
    /* el brazo cercano se lee aunque pase por delante de la cabeza o del cuerpo (hollín sobre hollín): el canto de abajo al rojo, el de arriba tiznado claro */
    if (cerca && o.fuego !== false) { const H = g.length, Wd = g[0].length, v = (y, x) => { const c = g[y] && g[y][x]; return c && c !== '.'; }, M2 = [];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < Wd - 1; x++) { if (!v(y, x)) continue; if (!v(y + 1, x)) M2.push([y, x, 'u']); else if (!v(y - 1, x) || !v(y, x - 1)) M2.push([y, x, 'g']); }
      for (const [y, x, c] of M2) g[y][x] = c; } });
  /* la herramienta lejana va detrás de todo; la del brazo lejano, entre medias */
  if (G.HL) C.capa(g => tizHerrSK(g, G.HL, s));
  brazo(G.sL, G.eL, G.mL, false);
  /* las piernas: cortas y gruesas; pies anchos */
  const pierna = (h, a, lejos) => C.capa(g => { const kn = repRodillaSK(h, a, D.leg * s * .55 + .6, D.leg * s * .55 + .6, 1); repTuboSK(g, [h, kn, a], [D.brR[1] * s * 1.05, D.brR[1] * s, D.brR[0] * s * .9], TIZ_HOLLIN_SK, { l: lejos ? -.25 : 0 });
    repPolSK(g, [[a[0] - D.pie * .55 * s, a[1] - 1.1 * s], [a[0] + D.pie * .7 * s, a[1] - 1.1 * s], [a[0] + D.pie * s, a[1] + .2], [a[0] - D.pie * .6 * s, a[1] + .2]], TIZ_HOLLIN_SK, { cur: .5, l: lejos ? -.25 : 0 }); });
  pierna(G.hF, G.pF, true); pierna(G.hN, G.pN, false);
  /* el cuerpo, como un tonel; el mandil de cuero por delante, con su correa al cuello */
  C.capa(g => { const [tx, ty] = G.tor; repElSK(g, tx, ty, D.tor[0] * s, D.tor[1] * s, TIZ_HOLLIN_SK, { rot: G.enc * .25 });
    repElSK(g, G.hip[0] + .3, G.hip[1] - 1.2 * s, D.tor[0] * .82 * s, D.tor[1] * .55 * s, TIZ_HOLLIN_SK, { l: -.1 }); });
  C.capa(g => { const [tx, ty] = G.tor, w0 = D.tor[0] * .78 * s, top = ty - D.tor[1] * .55 * s, bot = id === 'chispa' ? 1 : G.hip[1] + D.mandil * s + D.leg * .3, fx = tx + D.tor[0] * .25 * s;
    const arr = id === 'chispa' ? [[fx - w0 * 1.4, bot - .6], [fx + w0 * 1.6, bot - .6], [fx + w0 * 2.2, bot + .4], [fx - w0 * 1.8, bot + .4]] : [];
    repPolSK(g, [[fx - w0 * .55, top], [fx + w0 * .75, top], [fx + w0 * 1.05, ty + 1], [fx + w0 * 1.2, bot - 1], [fx + w0 * .9, bot], [fx - w0 * .7, bot], [fx - w0 * 1.1, bot - 1], [fx - w0 * 1.1, ty + 1], ...arr.slice(0, 0)], TIZ_CUERO_SK, { cur: .55 });
    if (arr.length) repPolSK(g, arr, TIZ_CUERO_SK, { cur: .4, l: -.2 });   /* Chispa: el bajo del mandil, que arrastra */
    repLineaSK(g, fx - w0 * .55, top, G.cab[0] - D.cabR * .3 * s, G.cab[1] + D.cabR * .5 * s, 'l'); repLineaSK(g, fx + w0 * .75, top, G.cab[0] + D.cabR * .5 * s, G.cab[1] + D.cabR * .6 * s, 'l');
    for (let y = Math.ceil(top + 2); y < bot - 1; y += 3) repSobreSK(g, fx + w0 * .2 + (y % 2), y, 'm', 'LM');   /* costuras y rozaduras */
    if (id !== 'chispa') repLineaSK(g, fx - w0 * 1.05, G.hip[1] - 1.5 * s, fx + w0 * 1.15, G.hip[1] - 1.5 * s, 'l', true); });
  /* la cabeza: redonda, grande; la ceja de hollín, el ojo, la boca; la barba de ceniza de Rescoldo */
  C.capa(g => { const [cx, cy] = G.cab, r = D.cabR * s; repElSK(g, cx, cy, r, r * .96, TIZ_HOLLIN_SK, { l: .15 });
    const toc = G.V.toc; if (toc === 1) repCupulaSK(g, cx - .3, cy - r * .45, r * 1.02, r * .7, 'CCccl'); else if (toc === 3) { repCupulaSK(g, cx - .3, cy - r * .45, r * 1.05, r * .62, 'DDddd'); repPonSK(g, cx - r * .2, cy - r * 1.05, 'D'); }
    else if (toc === 2) { repCupulaSK(g, cx, cy - r * .35, r * 1.02, r * .7, 'BBbbr'); repTuboSK(g, [[cx - r * .95, cy - r * .3], [cx - r * 1.6, cy + r * .1]], [.9, .5], 'BBbbr'); }
    if (id === 'rescoldo') for (let k = 0; k < 5; k++) repPonSK(g, cx - r * .6 + k * 1.1, cy - r * .92 + (k % 2), 'w');   /* cuatro pelos de ceniza en la coronilla */
    if (id === 'chispa') { repPonSK(g, cx - .5, cy - r * 1.02, 'g'); repPonSK(g, cx - 1, cy - r * 1.02 - 1, 'g'); }   /* el remolino */
    tizOjoSK(g, G, id, P);
    const [ox, oy] = G.ojo, R = D.ojoR * s; repLineaSK(g, ox - R - 1, oy - R - 1.2 + (P.ojo >= 3 ? -.5 : 0), ox + R + .8, oy - R - 1.6 + (P.ojo <= 1 ? .8 : 0), id === 'rescoldo' ? 'w' : 'H');   /* la ceja */
    const bx = ox - .2 + (P.mira || 0) * .3, by = Math.min(cy + r * .62, oy + R + 2.2 * s);
    if (id === 'rescoldo') { const bo = P.boca || 0, barb = [[cx - r * .25, oy + R + 1.4], [cx + r * .85, oy + R + 1.2], [cx + r * .95, cy + r * .95], [cx + r * .6, cy + r * 1.55 + bo * .5], [cx + r * .15, cy + r * 1.85 + bo * .7], [cx - r * .35, cy + r * 1.2]];
      repPolSK(g, barb, TIZ_BARBA_SK, { cur: .5, l: .1 }); for (let k = 0; k < 5; k++) repSobreSK(g, cx - r * .1 + k * 1.1, cy + r * 1 + (k % 3), 'v', 'Ww');
      if (P.boca) { repLineaSK(g, bx - 1, by + .5, bx + 2, by + .5, 'k'); repPonSK(g, bx, by + 1.2, 'k'); } else repLineaSK(g, bx - 1, by + .5, bx + 1.5, by + .3, 'v'); }
    else if (P.boca) repFilasSK(g, Math.round(bx - 1.5 * s), Math.round(by), id === 'chispa' ? ['kkk', 'kuk'] : ['kkkk', 'kUuk', '.kk.']);
    else if (id === 'chispa' && P.sonrie) repFilasSK(g, Math.round(bx - 1), Math.round(by), ['k..k', '.kk.']);
    else repLineaSK(g, bx - 1.2 * s, by, bx + 1.2 * s, by - (P.sonrie ? .6 : 0), 'k'); });
  brazo(G.sC, G.eC, G.mC, true);
  if (G.HC) C.capa(g => tizHerrSK(g, G.HC, s));
  /* la silueta: el borde de arriba y de la izquierda, tiznado claro (g); el canto de abajo, AL ROJO (u, U: la luz de la fragua sube del suelo).
     Solo en el contorno de fuera de la figura (no en las juntas de dentro), y solo en el hollín (el canto del mandil también se enrojece) */
  const g = C.out; if (o.fuego !== false) { const H = g.length, Wd = g[0].length, fuera = (y, x) => { const c = g[y] && g[y][x]; return !c || c === '.'; };
    const sil = (y, x, dx, dy) => fuera(y + dy, x + dx) || (g[y + dy] && g[y + dy][x + dx] === 'K' && fuera(y + 2 * dy, x + 2 * dx)), M = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < Wd; x++) { const c = g[y][x]; if (!c || c === '.' || c === 'K') continue; const hol = 'gHNnk'.includes(c), cue = 'LMml'.includes(c); if (!hol && !cue) continue;
      if (sil(y, x, 0, 1)) M.push([y, x, hol && (x + y) % 3 === 0 ? 'U' : 'u']); else if (hol && (sil(y, x, -1, 0) || sil(y, x, 0, -1)) && repHashSK(x, y) < .62) M.push([y, x, 'g']); else if (hol && sil(y, x, 1, 0) && repHashSK(x, y + 3) < .5) M.push([y, x, 'u']); }
    for (const [y, x, c] of M) g[y][x] = c; }
  return g; }
/* =====================================================================
   LAS ANIMACIONES · TIZ_ANIM_SK[id][anim] = { n (cuadros), T (s por cuadro), tipo, pose(k, n, o) → P, golpe (cuadro del golpe), avance (px por ciclo) }
   tipo: 'bucle' · 'una' (se queda en el último cuadro) · 'compas' (el cuadro lo da el pulso de la fragua: el cuadro 0 es el golpe; o.cada = 1 golpe
   de cada N; o.desfase en s) · 'fase' (o.u 0…1 elige el cuadro).
   En las poses las manos van en px desde el pie: [adelante, ARRIBA].
   ===================================================================== */
const tizEaseSK = (a, b, u) => [repLerpSK(a[0], b[0], u), repLerpSK(a[1], b[1], u)];
const tizKeySK = (L, u) => { u = repClampSK(u); for (let i = 1; i < L.length; i++) if (u <= L[i][0]) { const [u0, A] = L[i - 1], [u1, B] = L[i], k = sm((u - u0) / Math.max(1e-6, u1 - u0)), o = {};
      for (const q in B) { const a = A[q] ?? B[q], b = B[q]; o[q] = Array.isArray(b) ? b.map((v, j) => typeof v === 'number' ? repLerpSK(a[j] ?? v, v, k) : v) : typeof b === 'number' ? repLerpSK(a, b, k) : b; }
      for (const q in A) if (o[q] === undefined) o[q] = A[q]; return o; } return { ...L[L.length - 1][1] }; };
/* martillo a compás: 8 cuadros por golpe. Cuadro 0 = el golpe (la cabeza sobre la cara del yunque); 1–4 sube despacio; 5 arriba; 6–7 baja de golpe */
function tizMartilloSK(k, imp, alto, mid) { const F = [[imp, .3, .6], [tizEaseSK(imp, alto[0], .25), -.1, 0], [tizEaseSK(imp, alto[0], .55), -.7, 0], [tizEaseSK(imp, alto[0], .85), -1.3, 0], [alto[0], -1.7, 0],
    [alto[0], alto[1], 0], [mid, -.8, -.3], [tizEaseSK(mid, imp, .6), -.15, 0]][k % 8];
  return { mC: F[0], hC: { q: 'martillo', a: F[1] }, bob: F[2] }; }
const TIZ_ANIM_SK = {
  rescoldo: {
    reposo: { n: 4, T: .6, tipo: 'bucle', pose: k => ({ bob: k % 2 * .5, mC: [1, 9.5], hC: { q: 'martillo', a: 1.42 }, mL: [4, 10], boca: 0 }) },
    trabaja: { n: 8, T: .075, tipo: 'compas', golpe: 0, pose: k => ({ ...tizMartilloSK(k, [6, 18], [[0, 27], -1.95], [4, 25]), mL: [7, 15], hL: { q: 'tenazas', a: .35 } }) },
    para: { n: 3, T: .12, tipo: 'una', pose: k => ({ ...[{ mC: [4, 25], hC: { q: 'martillo', a: -.8 } }, { mC: [1, 26.5], hC: { q: 'martillo', a: -1.3 } }, { mC: [1, 26], hC: { q: 'martillo', a: -1.6 } }][k], mL: [7, 15], hL: { q: 'tenazas', a: .35 } }) },
    ladea: { n: 4, T: .14, tipo: 'una', pose: (k, n, o) => ({ lad: [0, .35, .7, .8][k], enc: 1.15, mira: -1, ...(o.martillo === 'bajo' ? { mC: [5, 12], hC: { q: 'martillo', a: 1.25 } } : { mC: [1, 26], hC: { q: 'martillo', a: -1.6 } }), mL: [7, 15], hL: { q: 'tenazas', a: .35 } }) },
    alarga: { n: 5, T: .12, tipo: 'una', pose: (k, n, o) => ({ mC: tizEaseSK([3, 12], o._h || [15, 21], sm(k / 4)), dedos: k === 4 ? 1 : 0, lad: .5, mL: [3, 9], hL: { q: 'martillo', a: 1.45 } }) },
    una: { n: 6, T: .1, tipo: 'una', golpe: 3, pose: k => ({ mL: [8, 21], hL: { q: 'ganga', a: -1.15 }, mC: [[4, 15], [6, 18], [7.5, 21], [9.5, 23.5], [6, 19], [4, 16]][k], puno: k === 3 ? 0 : 1, dedos: k === 3 ? 1 : 0, lad: k >= 3 ? .7 : .3, mira: -1 }) },
    fuego: { n: 6, T: .15, tipo: 'una', pose: k => { const u = k / 5; return { mC: tizEaseSK([4, 17], [10, 12], u), hC: { q: 'ganga', a: repLerpSK(-.2, .5, u) }, mL: [5, 12], enc: 1 + u * .3, dx: u }; } },
    forja: { n: 8, T: .075, tipo: 'compas', golpe: 0, pose: k => ({ ...tizMartilloSK(k, [6, 18], [[0, 27], -1.95], [4, 25]), mL: [7, 14], hL: { q: 'tenazas', a: .3 }, _ganga: 'tenazas' }) },
    agua: { n: 7, T: .15, tipo: 'una', pose: k => { const u = sm(k / 6); return { mC: tizEaseSK([9, 6], [5, 22], u), hC: { q: 'ganga', a: repLerpSK(1.25, -1.3, u) }, mL: [4, 11], lad: u * .6, enc: 1.2 - u * .2 }; } },
    devuelve: { n: 5, T: .14, tipo: 'una', pose: (k, n, o) => ({ mC: tizEaseSK([4, 15], o._h || [14, 19], sm(k / 4)), hC: { q: 'ganga', a: Math.PI - .35 }, mL: tizEaseSK([4, 11], [9, 17], sm(k / 4)), lad: .3 }) },
    tantea: { n: 8, T: .18, tipo: 'bucle', avance: 8, pose: k => { const f = k / 8, a = repPasoSK(f, 2, 1.2), b = repPasoSK(f + .5, 2, 1.2), w = Math.sin(f * REP_TAU_SK);
      return { pN: [-1 + a[0], -a[1]], pF: [2 + b[0], -b[1]], bob: Math.abs(w) * .5, mC: [11 + w, 14 + Math.cos(f * REP_TAU_SK * 2) * 1.2], dedos: k % 2, mL: [5, 13], lad: .5, mira: 0 }; } },
    hombro: { n: 5, T: .16, tipo: 'una', pose: (k, n, o) => ({ mC: tizEaseSK([4, 14], o._h || [11, 29], sm(k / 4)), tiptoe: o._lejos && k >= 3 ? 1 : 0, enc: o._lejos ? .3 : .9, dedos: 0, lad: o._lejos ? -.3 : .4, mL: [3, 9], hL: { q: 'martillo', a: 1.45 } }) },
    leeBrazo: { n: 16, T: .12, tipo: 'fase', pose: (k, n, o) => ({ mC: o._h || [11, 26], dedos: 1 + (k % 2), tiptoe: o._lejos ? 1 : 0, enc: o._lejos ? .3 : .9, lad: o._lejos ? -.2 : .8, mira: -1, mL: [3, 9], hL: { q: 'martillo', a: 1.45 } }) },
    habla: { n: 4, T: .25, tipo: 'bucle', pose: k => ({ mC: [1, 9.5], hC: { q: 'martillo', a: 1.42 }, mL: [[5, 12], [7, 15], [7.5, 16], [6, 13]][k], lad: [0, .2, .3, .1][k] }) },
    subeBrazo: { n: 8, T: .16, tipo: 'bucle', avance: 8, pose: (k, n, o) => { const f = k / 8, a = repPasoSK(f, 2, 1.6), b = repPasoSK(f + .5, 2, 1.6);
      return { pN: [-1 + a[0], -a[1]], pF: [2 + b[0], -b[1]], bob: Math.abs(Math.sin(f * REP_TAU_SK)) * .5, mL: o._hL || [5, 9], mC: [0, 10], lad: .4 }; } },
    mano: { n: 6, T: .18, tipo: 'una', pose: (k, n, o) => ({ mC: tizEaseSK([3, 11], o._h || [12, 28], sm(k / 5)), dedos: 0, lad: .6, mira: -1, mL: [3, 9] }) },
  },
  chispa: {
    reposo: { n: 4, T: .4, tipo: 'bucle', pose: k => ({ bob: k % 2 * .4, mC: [.4, 2.6], hC: { q: 'martillito', a: 1.35 }, mL: [1.8, 2.8], sonrie: 1 }) },
    anda: { n: 6, T: .1, tipo: 'bucle', avance: 4, pose: k => { const f = k / 6, a = repPasoSK(f, 1, .9), b = repPasoSK(f + .5, 1, .9), w = Math.sin(f * REP_TAU_SK);
      return { pN: [-.6 + a[0], -a[1]], pF: [1 + b[0], -b[1]], bob: Math.abs(w) * .5, mC: [.6 - w, 2.8], hC: { q: 'martillito', a: 1.3 - w * .4 }, mL: [1.8 + w, 3] }; } },
    fuelle: { n: 6, T: .1, tipo: 'compas', cada: 2, golpe: 3, pose: k => { const u = [0, .3, .7, 1, .6, .25][k]; return { mC: [3.6, repLerpSK(9.5, 5, u)], mL: [4.6, repLerpSK(9.8, 5.3, u)], dx: u * 1.6, bob: u * .8, enc: u * .6, ojo: u > .6 ? 3 : 2, boca: u > .6 ? 1 : 0 }; } },
    pelear: { n: 8, T: .09, tipo: 'una', pose: k => { const S = [0, 2.5, 4, 3, 0, 1.6, 2, .8][k]; return { salto: S, mC: [1, 9.5], hC: { q: 'martillito', a: -1.65 }, mL: [3, 7], ojo: 3, boca: k < 5 ? 1 : 0, sonrie: 1, pN: S ? [-.8, 1] : null, pF: S ? [1.2, .6] : null }; } },
    martillito: { n: 4, T: .12, tipo: 'una', pose: k => ({ mC: tizEaseSK([.4, 2.6], [4.4, 6.4], sm(k / 3)), hC: { q: 'martillito', a: repLerpSK(1.35, -1.05, sm(k / 3)) }, mL: [-.5, 4.5], dx: -.4, ojo: k >= 2 ? 3 : 2, sonrie: 1 }) },
    guia: { n: 6, T: .14, tipo: 'bucle', avance: 4, pose: (k, n, o) => { const f = k / 6, a = repPasoSK(f, 1, .8), b = repPasoSK(f + .5, 1, .8);
      return { pN: [-.6 + a[0], -a[1]], pF: [1 + b[0], -b[1]], bob: Math.abs(Math.sin(f * REP_TAU_SK)) * .4, mL: o._hL || [1.5, 9.2], mC: [.4, 2.8], hC: { q: 'martillito', a: 1.35 }, arriba: 1 }; } },
    ensena: { n: 4, T: .12, tipo: 'una', pose: (k, n, o) => ({ mC: tizEaseSK([.4, 2.6], o._h || [5.5, 7.5], sm(k / 3)), hC: { q: 'martillito', a: repLerpSK(1.35, -1.1, sm(k / 3)) }, mL: [1, 4], ojo: 3, sonrie: 1, boca: k === 3 ? 1 : 0 }) },
    mira: { n: 2, T: .8, tipo: 'bucle', pose: k => ({ arriba: 1, mC: [.4, 2.6], hC: { q: 'martillito', a: 1.35 }, mL: [1.8, 2.8], bob: k * .3, ojo: 2 }) },
  },
  tizne: {
    reposo: { n: 4, T: .5, tipo: 'bucle', pose: k => ({ bob: k % 2 * .4, mC: [.6, 7], hC: { q: 'martillo', a: 1.45 }, mL: [3, 7.4] }) },
    trabaja: { n: 8, T: .075, tipo: 'compas', golpe: 0, pose: k => ({ ...tizMartilloSK(k, [5, 16], [[0, 21.5], -1.95], [3.5, 20]), mL: [6.5, 11], ojo: k === 0 ? 3 : 2 }) },
    cargan: { n: 8, T: .16, tipo: 'bucle', golpe: 5, pose: k => { const F = [[[8, 3], .15, 0], [[8, 3.5], .05, 1], [[6, 7], -.2, 1], [[4, 11], -.45, 1], [[4, 14], -.7, 1], [[6, 15], -1.05, 0], [[5, 10], -.4, 0], [[7, 5], .1, 0]][k];
      return { mC: F[0], hC: { q: 'pala', a: F[1], llena: F[2] }, mL: tizEaseSK(F[0], [F[0][0] - 3.5, F[0][1] - 2.5], 1), enc: k < 2 || k === 7 ? 1 : .4, bob: k < 2 ? .8 : 0, ojo: k === 5 ? 3 : 2, sonrie: 1 }; } },
    anda: { n: 6, T: .1, tipo: 'bucle', avance: 6, pose: k => { const f = k / 6, a = repPasoSK(f, 1.5, 1), b = repPasoSK(f + .5, 1.5, 1);
      return { pN: [-1 + a[0], -a[1]], pF: [1.6 + b[0], -b[1]], bob: Math.abs(Math.sin(f * REP_TAU_SK)) * .5, mC: [.6, 7], hC: { q: 'martillo', a: 1.45 }, mL: [3, 7.4] }; } },
  },
};
/* qué estado de Ganga sale con cada animación de Rescoldo (si no se pasa o.ganga) */
const TIZ_GANGA_SK = { una: 'fria', fuego: 'fria', forja: 'rojo', agua: 'templada', devuelve: 'templada' };
/* el cuadro de una animación en t → { k, A, u } */
function tizCuadroSK(id, anim, t, o = {}) { const T = TIZ_ANIM_SK[id] || TIZ_ANIM_SK.tizne, A = T[anim] || T.reposo, n = A.n, tt = (A.T || .2) * (o.lento || 1);
  let k;
  if (o.i !== undefined) k = Math.max(0, Math.min(n - 1, Math.round(o.i)));
  else if (A.tipo === 'compas') { const cada = o.cada ?? A.cada ?? 1, p = tizPulsoSK(t - (o.desfase || 0)), f = ((((p.n % cada) + cada) % cada) + p.fase) / cada; k = p.suena === false ? Math.floor(n / 2) : Math.floor(f * n) % n; }   /* en los parones (m7PulsoSK.suena false), el martillo se queda arriba */
  else if (A.tipo === 'fase' || o.u !== undefined) k = Math.round(repClampSK(o.u ?? 0) * (n - 1));
  else { const i = Math.floor(Math.max(0, t - (o.t0 || 0)) / tt); k = A.tipo === 'una' ? Math.min(i, n - 1) : ((i % n) + n) % n; }
  return { k, A, n }; }
/* cuánto avanza (cm) en dt s con una animación de andar (multiplícalo por dir) */
function tizPasoSK(id, anim, dt, o = {}) { const A = (TIZ_ANIM_SK[id] || {})[anim]; if (!A || !A.avance) return 0; const s = id === 'tizne' ? TIZ_VAR_SK[((o.v || 0) % 6 + 6) % 6].s : 1;
  return A.avance * s * REP_CELL_SK * (o.k ?? 1) * dt / (A.n * A.T * (o.lento || 1)); }
/* los instantes de los golpes de una animación entre t0 y t1 (para el sonido): compás → el pulso; una → su cuadro de golpe; bucle → cada ciclo */
function tizGolpesSK(id, anim, t0, t1, o = {}) { const A = (TIZ_ANIM_SK[id] || {})[anim]; if (!A || A.golpe === undefined) return [];
  if (A.tipo === 'compas') { const cada = o.cada ?? A.cada ?? 1, d = (o.desfase || 0) + (A.golpe ? A.golpe / A.n * TIZ_PULSO_T_SK * cada : 0); return tizGolpesPulsoSK(t0, t1, d, cada); }
  const tt = A.T * (o.lento || 1), a = (o.t0 || 0) + A.golpe * tt;
  if (A.tipo === 'una') return a >= t0 && a <= t1 ? [+a.toFixed(3)] : [];
  const L = [], c = A.n * tt; for (let g = a + Math.ceil((t0 - a) / c) * c; g <= t1 && L.length < 2000; g += c) L.push(+g.toFixed(3)); return L; }
/* =====================================================================
   LAS FICHAS (ELENCO) · rescoldo, chispa, tizne (el coro: o.v) y tizGangaSK (Ganga en la fragua)
   ===================================================================== */
if (typeof ELENCO !== 'undefined') {
  const ficha = (id, nombre, rol, voz, cab, sombraW, faceRect) => { ELENCO[id] = { nombre, rol, pelicula: 'Las desventuras de SKI', voz, pal: TIZ_PAL_SK, cell: REP_CELL_SK, foot: TIZ_LZ_SK.ox, suelo: TIZ_LZ_SK.oy, cab, sombraW, faceRect,
    frame(o = {}) { return tizFiguraSK(o.P ? { id, ...o } : { id, v: o.v || 0, P: { ...TIZ_ANIM_SK[id].reposo.pose(0, 4, {}), boca: o.boca ? 1 : 0 } }); } }; };
  ficha('rescoldo', 'Maese Rescoldo', 'El Tizne más viejo de la Fragua Honda: ciego, conoce el metal por el sonido', { base: 150, paso: 1.02, onda: 'triangle' }, 29, 15, [22, 21, 48, 48]);
  ficha('chispa', 'Chispa', 'La aprendiz de Rescoldo: muy pequeña, con un martillo del tamaño de una cuchara', { base: 540, paso: 1.06, onda: 'square' }, 13, 7, [24, 37, 39, 52]);
  ficha('tizne', 'Un Tizne', 'Forjador de la Fragua Honda: cíclope de hollín', { base: 300, paso: 1.04, onda: 'square' }, 22, 12, [22, 27, 44, 47]);
}
/* lo que se pide a la rejilla: la pose redondeada (medio píxel, 1/20 de radián) para que la caché no crezca */
function tizRedondeaSK(P) { const o = {}; for (const q in P) { const v = P[q]; if (v === undefined || v === null || q[0] === '_') continue;
    if (Array.isArray(v)) o[q] = v.map(x => Math.round(x * 2) / 2); else if (typeof v === 'number') o[q] = Math.round(v * (q === 'estira' ? 20 : q === 'lad' || q === 'enc' ? 10 : 2)) / (q === 'estira' ? 20 : q === 'lad' || q === 'enc' ? 10 : 2);
    else if (typeof v === 'object') { const h = { q: v.q }; if (v.a !== undefined) h.a = Math.round(v.a * 20) / 20; if (v.llena) h.llena = 1; o[q] = h; } else o[q] = v; }
  return o; }
/* el resplandor del ascua (y de lo que está al rojo): un disco degradado horneado, en 'lighter' */
function tizGlowLzSK(col) { const key = col.join(','); let c = TIZ_SK.glow.get(key); if (c) return c; c = mk(48, 48); const g = c.getContext('2d'), gr = g.createRadialGradient(24, 24, 0, 24, 24, 24);
  gr.addColorStop(0, `rgba(${key},.9)`); gr.addColorStop(.25, `rgba(${key},.45)`); gr.addColorStop(.6, `rgba(${key},.12)`); gr.addColorStop(1, `rgba(${key},0)`); g.fillStyle = gr; g.fillRect(0, 0, 48, 48); TIZ_SK.glow.set(key, c); return c; }
function tizGlowSK(px, py, r, col, a) { if (a <= .01 || r < 1) return; const c = tizGlowLzSK(col); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a);
  ctx.drawImage(c, Math.round(px - r), Math.round(py - r), Math.round(r * 2), Math.round(r * 2)); ctx.restore(); T0(); }
const TIZ_OJO_COL_SK = [[150, 40, 20], [210, 70, 26], [255, 130, 40], [255, 196, 90]];
/* =====================================================================
   1 · EN EL MUNDO · tiznesSK(put_, t, id, x, z, o) → R (la ficha de opciones, arriba del todo)
   ===================================================================== */
const TIZ_ESTIRA_SK = 1.35, TIZ_ESTIRAN_SK = ['hombro', 'leeBrazo', 'mano', 'alarga', 'devuelve'];
function tiznesSK(put_, t, id, x, z, o = {}) {
  id = TIZ_ANIM_SK[id] ? id : 'tizne'; const anim = TIZ_ANIM_SK[id][o.anim] ? o.anim : 'reposo', k0 = o.k ?? 1, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, cm = REP_CELL_SK * k0, v = o.v || 0;
  const { k, A, n } = tizCuadroSK(id, anim, t, o), opt = { ...o };
  /* adónde van las manos: del mundo (cm) a px de la figura; si no llega, se estira (de puntillas, sin encorvarse) */
  const aPx = p => [(p[0] - x) * dir / cm, (p[1] - y) / cm];
  let hacia = o.hacia ? aPx(o.hacia) : null;
  if (anim === 'leeBrazo' && o.brazo) { const u = repClampSK(o.u ?? 0), B0 = aPx(o.brazo[0]), B1 = aPx(o.brazo[1]); hacia = [repLerpSK(B0[0], B1[0], u), repLerpSK(B0[1], B1[1], u) + 1]; }
  if (anim === 'mano' && hacia) { const d = (o.desvio ?? 14) / cm; hacia = [hacia[0] - d * .4, hacia[1] + d]; }
  if (hacia) { const alza = anim === 'hombro' || anim === 'leeBrazo', G00 = tizGeoSK(id, { enc: .5 }, v), r = (G00.D.b1 + G00.D.b2) * G00.s * .95, dd = h => { const G0 = tizGeoSK(id, { enc: alza ? .3 : .5, tiptoe: 1, alzaC: alza ? 1 : 0, mC: h }, v); return Math.hypot(h[0] - G0.sC[0], h[1] + G0.sC[1]); };
    /* hombro: si no llega al hombro de SKI (de pie), la mano baja por su brazo hasta donde llegue estirado */
    if (anim === 'hombro' && o.brazo) { const B0 = aPx(o.brazo[0]), B1 = aPx(o.brazo[1]); for (let u = 0; u <= 1.001; u += .05) { const h = [repLerpSK(B0[0], B1[0], u), repLerpSK(B0[1], B1[1], u) + 1.2]; hacia = h; if (dd(h) <= r * TIZ_ESTIRA_SK) break; } }
    if (anim === 'guia' || anim === 'subeBrazo') opt._hL = hacia; else opt._h = hacia;
    const d = dd(hacia); opt._lejos = d > r * .97;
    /* los brazos de hollín se estiran un poco (hasta 1,35) para llegar al hombro o al brazo de SKI */
    if (TIZ_ESTIRAN_SK.includes(anim) && d > r) opt._estira = Math.min(TIZ_ESTIRA_SK, d / r); }
  let P = A.pose(k, n, opt);
  if (opt._estira) P.estira = Math.round(opt._estira * 20) / 20;
  if (opt._estira || anim === 'hombro' || anim === 'leeBrazo') P.alzaC = 1;
  if (o.ojo !== undefined) P.ojo = o.ojo;
  if (id !== 'tizne' && (o.habla ?? repHablaSK(id, t)) && Math.floor(t * 9) % 2 === 0) P.boca = 1;
  if (o.sinMartillo) { if (P.hC && /martill/.test(P.hC.q)) P.hC = null; if (P.hL && /martill/.test(P.hL.q)) P.hL = null; }
  const Pq = tizRedondeaSK(P), G = tizGeoSK(id, Pq, v), W = p => [x + dir * p[0] * cm, y - p[1] * cm, z], f = id === 'tizne' ? { v, P: Pq } : { P: Pq };
  if (o.fuego === false) f.fuego = false;
  const cabPx = -(G.cab[1] - G.D.cabR * G.s), zs = o.zs ?? z - .3;
  const R = repPintaSK(put_, id, f, x, z, { ...o, y, zs, sombraW: undefined }, cabPx);
  R.anim = anim; R.k = k; R.cm = cm; R.ojo = W(G.ojo); R.mano = W(G.mC); R.manoL = W(G.mL); R.hombro = W(G.sC); R.hombroL = W(G.sL); R.muneca = W(tizEaseSK(G.eC, G.mC, .75));
  R.cabeza = W([G.cab[0], G.cab[1] - G.D.cabR * G.s]); R.pecho = W(G.tor);
  const H = [G.HC, G.HL].find(h => h && /martill/.test(h.q)); if (H) R.martillo = W(H.tip);
  R.golpes = (a, b) => tizGolpesSK(id, anim, a, b, o);
  if (A.tipo === 'compas' && A.golpe !== undefined && H) { const Gi = tizGeoSK(id, tizRedondeaSK(A.pose(A.golpe, n, opt)), v), Hi = [Gi.HC, Gi.HL].find(h => h && /martill/.test(h.q));
    if (Hi) { const nn = [-Math.sin(Hi.a), Math.cos(Hi.a)], cab = Hi.q === 'martillito' ? 1.4 : 2.5 * Gi.s; R.golpe = W([Hi.tip[0] + nn[0] * cab, Hi.tip[1] + nn[1] * cab]); } }
  if (id === 'chispa' && anim === 'fuelle') R.fuelle = W(tizEaseSK(G.mC, G.mL, .5));
  if (id === 'tizne' && anim === 'cargan' && G.HC) R.pala = W(tizPolarSK(G.HC.m, G.HC.L * .72 + 2.4 * G.s, G.HC.a));
  /* Ganga: en la mano (o en las tenazas). Se pinta aparte: es un objeto que pasa de mano en mano */
  const gH = P._ganga === 'tenazas' ? G.HL : [G.HC, G.HL].find(h => h && h.q === 'ganga'), estado = o.ganga ?? TIZ_GANGA_SK[anim];
  R.ganga = null;
  if (gH && estado !== false && estado !== undefined) { const lejos = gH === G.HL, ang = P._ganga === 'tenazas' ? .05 : gH.a, pm = W(P._ganga === 'tenazas' ? gH.tip : gH.m), aw = dir > 0 ? ang : Math.PI - ang;
    R.ganga = { mano: pm, ang: aw, estado }; R.gangaMano = pm;
    const Gg = tizGangaSK(put_, t, pm[0], pm[1], z, { ang: aw, estado, calor: o.calor, k: k0, zs: zs + (lejos ? .05 : -.05), a: o.a, luz: o.luz });
    R.punta = Gg.punta; }
  if (z - CAM.z < 15) return R;
  /* el ascua: el resplandor (más grande y amarillo al avivarse; el de Rescoldo, un rescoldo que late) */
  const lvl = Pq.ojo ?? (id === 'rescoldo' ? 0 : 2);
  put_(zs - .01, () => { const [ex, ey] = toPx(PJ(R.ojo[0], -R.ojo[1], z)), cell = Math.max(1, cm * PS(z) * U), al = o.a ?? 1;
    if (id === 'rescoldo' && lvl === 0) tizGlowSK(ex, ey, cell * 2.2, [200, 50, 20], al * (.18 + .08 * Math.sin(t * 1.7)));
    else tizGlowSK(ex, ey, cell * (G.D.ojoR * G.s * (1.1 + lvl * .45) + 1.5), TIZ_OJO_COL_SK[Math.max(0, Math.min(3, lvl))], al * (.12 + lvl * .1)); });
  /* una chispa en cada golpe (trabaja, forja): las que saltan del yunque */
  if (A.tipo === 'compas' && R.golpe && o.chispas !== false && anim !== 'fuelle') { const p = tizPulsoSK(t - (o.desfase || 0)), cada = o.cada ?? A.cada ?? 1, dt = p.suena === false ? 9 : p.fase * p.T + (((p.n % cada) + cada) % cada) * p.T;
    if (dt < .5) tizChispasSK(put_, t, R.golpe[0], R.golpe[1], z - .4, t - dt, { n: anim === 'forja' ? 14 : 6, k: k0, vel: anim === 'forja' ? 1.3 : 1, sem: Math.floor(t / p.T) + (o.v || 0) * 7 }); }
  return R; }
/* EL BRAZO DE SKI (el derecho, el de éter), para hombro / leeBrazo / mano: tizBrazoSkiSK(S, o) → [hombro, mano] ([x, alto, z]).
   S = lo que devuelve skiSK (si trae R.hombroD y R.mano, se usan: K7). Si no, los del informe de K2, en cm desde sus pies (dir 1):
   de pie, hombro [−16, 88] y mano [−13, 57]; sentado (o.sentado = el alto del asiento, el de o.y de sentadoBalda): hombro [−16, h + 36], mano [−9, h + 14]. */
function tizBrazoSkiSK(S, o = {}) { const dir = o.dir === -1 ? -1 : 1, P = S && S.pies || [0, 0, 0], x = P[0], z = P[2], h = o.sentado;
  if (S && S.hombroD && S.mano && !o.tabla) return [S.hombroD, S.mano];
  return h !== undefined ? [[x - dir * 16, h + 36, z], [x - dir * 9, h + 14, z]] : [[x - dir * 16, P[1] + 88, z], [x - dir * 13, P[1] + 57, z]]; }
/* =====================================================================
   3 · GANGA EN LA FRAGUA · tizGangaSK(put_, t, x, y, z, o) → { punta, mano }
   La de skiGanga (ski.js: acero sucio, la curva, la mella, el lazo rosa), anclada por el PUÑO en (x, y, z). o.ang (rad; 0 = hacia la derecha,
   −π/2 = arriba; en pantalla) · o.estado: 'fria' (como siempre, suena a lata) | 'rojo' (al rojo; o.calor 0…1: del cereza al blanco del centro de la hoja)
   | 'agua' (recién salida: oscura y mojada) | 'templada' (la misma curva, el filo azulado y un destello que corre) · o.doblez · o.lazo (fase) · o.k · o.zs · o.a
   Mide 30 px de hoja (78 cm). Se cachea por estado y ángulo (1/20 de radián).
   ===================================================================== */
const TIZ_GANGA_PAL_SK = typeof SKI !== 'undefined' ? { ...SKI.pal, 1: [120, 30, 20], 2: [196, 58, 26], 3: [250, 120, 40], 4: [255, 200, 100], 5: [255, 246, 206], 6: [110, 160, 250], 7: [196, 228, 255], 8: [62, 58, 62], 9: [40, 38, 44] } : {};
const TIZ_GANGA_L_SK = 30;
function tizGangaFrameSK(o) { return skiGrande(() => { const g = skiBlank(), L = TIZ_GANGA_L_SK, a = o.a || 0, tip = [Math.round(Math.cos(a) * L), Math.round(Math.sin(a) * L) - 1];
  skiGanga(g, [0, -1], tip, { doblez: o.doblez || 0, lazo: o.lazo || 0, viento: Math.cos(a) > 0 ? -1 : 1 });
  const est = o.estado || 'fria', cal = o.calor ?? 1, HOJA = '@#C%&Ss';
  if (est !== 'fria') for (let yy = 0; yy < g.length; yy++) for (let xx = 0; xx < g[0].length; xx++) { const c = g[yy][xx]; if (!HOJA.includes(c)) continue; const px = xx - SKI_OX, py = yy - SKI_OY, d = px * Math.cos(a) + py * Math.sin(a);
    if (d < 2) continue; const u = d / L, filo = c === 'S' || c === '&';
    if (est === 'rojo') { const h = cal * (.55 + .45 * Math.sin(Math.min(1, u * 1.15) * Math.PI)) + (filo ? .12 : 0) - (c === '#' || c === 'C' ? .1 : 0); g[yy][xx] = h > .92 ? '5' : h > .74 ? '4' : h > .52 ? '3' : h > .3 ? '2' : h > .12 ? '1' : c; }
    else if (est === 'agua') g[yy][xx] = filo ? '@' : c === '@' || c === 's' ? '8' : '9';
    else if (est === 'templada') { if (filo) g[yy][xx] = (xx + yy) % 4 ? '6' : '7'; else if (c === '%' || c === 'C') g[yy][xx] = (xx * 3 + yy) % 5 ? '#' : c; } }
  return g; }); }
if (typeof ELENCO !== 'undefined') ELENCO.tizGangaSK = { nombre: 'Ganga', rol: 'la espada de SKI, en la fragua', pal: TIZ_GANGA_PAL_SK, cell: REP_CELL_SK, foot: 50, suelo: 34, sombraW: 0, frame(o = {}) { return tizGangaFrameSK(o); } };
function tizGangaSK(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, cm = REP_CELL_SK * k, a = Math.round((o.ang || 0) * 20) / 20, est = o.estado || 'fria', L = TIZ_GANGA_L_SK;
  const R = { mano: [x, y, z], punta: [x + Math.cos(a) * L * cm, y - Math.sin(a) * L * cm, z] }; if (z - CAM.z < 15) return R;
  const f = { a, estado: est }; if (est === 'rojo') f.calor = Math.round(repClampSK(o.calor ?? 1) * 4) / 4; if (o.doblez) f.doblez = Math.round(o.doblez * 8) / 8; if (o.lazo !== undefined) f.lazo = Math.round(o.lazo * 6) / 6 % 1; else f.lazo = Math.floor(t * 2.5) % 6 / 6;
  put_(o.zs ?? z - .35, () => { const c = elencoCanvas('tizGangaSK', f), cell = pxCell('tizGangaSK', z, k), [fx, fy0] = pxFoot(x, y, z), fy = fy0 + (c.height - 1 - 34) * cell;
    pxBlit(c, fx, fy, cell, { a: o.a });
    if (!o.sil && o.luz !== undefined) repLucesSK(c, fx, fy, cell, false, o);
    const [tx, ty] = toPx(PJ(R.punta[0], -R.punta[1], z)), [mx, my] = toPx(PJ(x, -y, z));
    if (est === 'rojo') { const cx = lerp(mx, tx, .55), cy = lerp(my, ty, .55), len = Math.hypot(tx - mx, ty - my); tizGlowSK(cx, cy, len * .55, [255, 110, 40], .5 * (f.calor ?? 1)); }
    else if (est === 'templada') { const q = (t * .6) % 1.6; if (q < 1) { const px = lerp(mx, tx, .15 + q * .8), py = lerp(my, ty, .15 + q * .8) - cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.sin(q * Math.PI) * (o.a ?? 1); ctx.fillStyle = '#e6f2ff';
      ctx.fillRect(Math.round(px - cell), Math.round(py), cell * 3, cell); ctx.fillRect(Math.round(px), Math.round(py - cell), cell, cell * 3); ctx.restore(); T0(); } } });
  return R; }
/* =====================================================================
   4 · CHISPAS Y VAPOR (en el mundo; todo función de t)
   tizChispasSK(put_, t, x, y, z, t0, o): las que saltan de un golpe en t0 (duran ~0,5 s). o.n (8), o.vel (1), o.sem, o.k, o.dir (hacia dónde saltan más; 0)
   tizVaporSK(put_, t, x, y, z, t0, o): el vapor de la pila (Ganga en el agua: tsss): o.dur (2,6 s), o.n (16), o.ancho (14 cm), o.k
   ===================================================================== */
function tizChispasSK(put_, t, x, y, z, t0, o = {}) { const e = t - t0, dur = .5 * (o.vel || 1); if (e < 0 || e > dur || z - CAM.z < 15) return; const n = o.n ?? 8, sem = o.sem ?? Math.floor(t0 * 7), k = o.k ?? 1;
  put_(o.zs ?? z - .4, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * k * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hsh(i, sem) - .5) * 2.6 + (o.dir || 0) * .5, v = (60 + 120 * hsh(i, sem + 3)) * (o.vel || 1), q = e / dur, li = Math.min(1, dur * (.45 + .55 * hsh(i, sem + 5)));
      if (e > li) continue; const px = x + Math.cos(a) * v * e, py = y - Math.sin(a) * v * e - 300 * e * e, [sx, sy] = toPx(PJ(px, -py, z)), u = e / li;
      ctx.globalAlpha = 1 - u * .6; ctx.fillStyle = u < .3 ? '#fff6c0' : u < .6 ? '#ffb040' : '#e0501c'; ctx.fillRect(Math.round(sx), Math.round(sy), cell, cell);
      if (u < .35 && q < .4) { ctx.globalAlpha = .5; ctx.fillRect(Math.round(sx - Math.cos(a) * cell * 1.5), Math.round(sy + Math.sin(a) * cell * 1.5), cell, cell); } }
    ctx.restore(); T0(); }); }
function tizVaporSK(put_, t, x, y, z, t0, o = {}) { const e = t - t0, dur = o.dur ?? 2.6; if (e < 0 || e > dur + 1.2 || z - CAM.z < 15) return; const n = o.n ?? 16, k = o.k ?? 1, an = o.ancho ?? 14;
  put_(o.zs ?? z - .5, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * k * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const b = hsh(i, 11) * dur, ee = e - b; if (ee < 0 || ee > 1.2) continue; const u = ee / 1.2, px = x + (hsh(i, 12) - .5) * an + Math.sin(ee * 3 + i) * 4 * u, py = y + 4 + ee * 46 * k, [sx, sy] = toPx(PJ(px, -py, z)), r = Math.round((1.5 + u * 4) * cell);
      ctx.globalAlpha = (1 - u) * .32 * (e < .25 ? 1.6 : 1); ctx.fillStyle = '#e8e2dc'; ctx.fillRect(Math.round(sx - r / 2), Math.round(sy - r / 2), r, r); ctx.fillRect(Math.round(sx - r / 2 - cell), Math.round(sy - r / 4), r + 2 * cell, Math.round(r / 2)); }
    ctx.restore(); T0(); }); }
/* =====================================================================
   2 · EL CORO · tizCoroSK(put_, t, o) → { n, vistos }
   Cientos de Tiznes en sus yunques: sprites horneados (elencoCanvas: 6 variantes × 8 cuadros), a compás del pulso de la fragua, desfasados por filas
   como una ola; el ojo se aviva en el golpe (resplandor) y salta una chispa. Ninguno levanta el ojo: miran el yunque, pase quien pase.
     o.filas: [{ x0, x1, z, n, dir (1 | −1 | 0 = alterno), y }] (los sitios que dé E5, por filas) · o.sitios: [[x, z, dir, y], …] (sueltos; fila = su z)
     o.anim: 'trabaja' (de serie) | 'cargan' (a paladas; o.hacia [x, alto, z]: adónde echan la pasta) | 'reposo'
     o.ola (s de retraso por fila; .07) · o.cada (un golpe de cada N; 1) · o.sem · o.k · o.a · o.yunque: false · o.chispas: false · o.glow: false
     o.marg (px de pantalla fuera de cuadro que aún se pintan; 40)
   Coste medido (1280 × 720): 200 a plano general ≈ 1,1 ms por cuadro (ver la hoja). La carga es perezosa: el primer cuadro hornea 48 sprites (≈ 30 ms).
   tizCoroGolpesSK(t0, t1, o) → [{ t, fila, n }] (los golpes de cada fila, para el sonido: n = cuántos Tiznes golpean a la vez).
   ===================================================================== */
function tizCoroListaSK(o) { const L = []; let fila = 0;
  if (o.sitios) { const zs = [...new Set(o.sitios.map(s => s[1]))].sort((a, b) => a - b); for (const s of o.sitios) L.push({ x: s[0], z: s[1], dir: s[2] || (hsh(s[0], s[1]) < .5 ? -1 : 1), y: s[3] || 0, fila: zs.indexOf(s[1]) }); }
  for (const F of o.filas || []) { const n = F.n ?? 10; for (let i = 0; i < n; i++) { const u = n === 1 ? .5 : i / (n - 1), x = repLerpSK(F.x0, F.x1, u) + (hsh(i, fila + 3) - .5) * (F.jit ?? 10);
      L.push({ x, z: (F.z ?? 1000) + (hsh(i, fila + 9) - .5) * (F.jz ?? 0), dir: F.dir === 0 || F.dir === undefined ? (i % 2 ? -1 : 1) : F.dir, y: F.y || 0, fila }); } fila++; }
  return L; }
function tizCoroSK(put_, t, o = {}) {
  const L = tizCoroListaSK(o), anim = o.anim || 'trabaja', A = TIZ_ANIM_SK.tizne[anim] || TIZ_ANIM_SK.tizne.trabaja, k0 = o.k ?? 1, sem = o.sem ?? 0, ola = o.ola ?? .07, cada = o.cada ?? 1, marg = o.marg ?? 40;
  const filas = new Map(); for (let i = 0; i < L.length; i++) { const s = L[i]; s.i = i; if (s.z - CAM.z < 15) continue; const key = s.z; if (!filas.has(key)) filas.set(key, []); filas.get(key).push(s); }
  let vistos = 0;
  for (const [zf, S] of filas) put_(o.zs ?? zf - .3, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * k0 * PS(zf) * U)), al = o.a ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    for (const s of S) { const [fx, fy] = pxFoot(s.x, s.y, s.z); if (fx < -marg - 60 * cell || fx > W + marg + 60 * cell || fy < -marg || fy > H + marg + 60 * cell) continue; vistos++;
      const v = Math.floor(hsh(s.i, sem + 1) * 6), d = s.fila * ola + hsh(s.i, sem + 2) * .035, dir = s.dir, flip = dir < 0;
      let k, dtg = 9;
      if (A.tipo === 'compas') { const p = tizPulsoSK(t - d), q = ((((p.n % cada) + cada) % cada) + p.fase) / cada; k = p.suena === false ? 4 : Math.floor(q * 8) % 8; dtg = p.suena === false ? 9 : q * p.T * cada; }
      else { const tt = A.T, i = Math.floor((t + d * 3 + hsh(s.i, sem + 4) * 2) / tt); k = ((i % A.n) + A.n) % A.n; dtg = (((t + d * 3 + hsh(s.i, sem + 4) * 2) / tt - A.golpe) % A.n + A.n) % A.n * tt; }
      const c = elencoCanvas('tizne', { v, P: tizRedondeaSK(A.pose(k, A.n, {})) }), ax = TIZ_LZ_SK.ox + .5;
      ctx.globalAlpha = al;
      /* el yunque, delante del Tizne (por donde mira), con su tajo de piedra */
      if (anim === 'trabaja' && o.yunque !== false) { const Y = tizYunqueCoroSK(v), yc = Y.c, yx = fx + dir * Y.dx * cell;
        ctx.drawImage(yc, Math.round(yx - (yc.foot + .5) * cell), Math.round(fy - (Y.suelo + 1) * cell), yc.width * cell, yc.height * cell); }
      ctx.save(); ctx.translate(Math.round(fx - (flip ? -1 : 1) * ax * cell), Math.round(fy - (TIZ_LZ_SK.oy + 1) * cell)); if (flip) ctx.scale(-1, 1);
      ctx.drawImage(c, 0, 0, c.width * cell, c.height * cell); ctx.restore();
      /* el golpe: el ascua se aviva y salta una chispa */
      if (A.tipo === 'compas' && dtg < .32) { const Y = tizYunqueCoroSK(v), gx = fx + dir * Y.gx * cell, gy = fy - Y.gy * cell, e = dtg;
        if (o.glow !== false && cell >= 2 && e < .15) { const G = Y.ojo; ctx.globalCompositeOperation = 'lighter'; const gl = tizGlowLzSK(TIZ_OJO_COL_SK[3]), r = cell * 4; ctx.globalAlpha = al * .5 * (1 - e / .15); ctx.drawImage(gl, Math.round(fx + dir * G[0] * cell - r), Math.round(fy - G[1] * cell - r), r * 2, r * 2); ctx.globalCompositeOperation = 'source-over'; }
        if (o.chispas !== false) for (let j = 0; j < 3; j++) { const a = -1.57 + (hsh(s.i * 3 + j, Math.floor(t / .6)) - .5) * 2.4, vv = (40 + 60 * hsh(j, s.i)) * PS(zf) * U * k0, sx = gx + Math.cos(a) * vv * e, sy = gy + Math.sin(a) * vv * e + 260 * PS(zf) * U * e * e * k0;
          ctx.globalAlpha = al * (1 - e / .32); ctx.fillStyle = e < .1 ? '#fff4b8' : e < .2 ? '#ffaa3c' : '#d8501c'; ctx.fillRect(Math.round(sx), Math.round(sy), cell, cell); } }
      /* a paladas: la pasta vuela hasta la caravana */
      if (anim === 'cargan' && o.hacia && dtg < .5) { const G = tizGeoSK('tizne', tizRedondeaSK(A.pose(A.golpe, A.n, {})), v), pp = tizPolarSK(G.HC.m, G.HC.L * .72 + 2.4 * G.s, G.HC.a), P0 = [s.x + dir * pp[0] * REP_CELL_SK * k0, s.y - pp[1] * REP_CELL_SK * k0, s.z];
        tizPastaVuelaSK(P0, o.hacia, dtg / .5, cell, al); } }
    ctx.restore(); T0(); });
  return { n: L.length, get vistos() { return vistos; } }; }
/* el pegote de pasta en el aire, de A a B (u 0…1): parábola; en pantalla, ya dentro de un put_ */
function tizPastaVuelaSK(A, B, u, cell, al = 1) { const x = repLerpSK(A[0], B[0], u), y = repLerpSK(A[1], B[1], u) + Math.sin(u * Math.PI) * 60, z = repLerpSK(A[2], B[2], u), [sx, sy] = toPx(PJ(x, -y, z)), r = Math.max(1, cell);
  ctx.globalAlpha = al; ctx.fillStyle = '#3a2466'; ctx.fillRect(Math.round(sx - 2 * r) - 1, Math.round(sy - r) - 1, 4 * r + 2, 3 * r + 2);   /* el reflejo morado del canto: que se lea sobre la piedra negra */
  ctx.fillStyle = '#140e1e'; ctx.fillRect(Math.round(sx - 2 * r), Math.round(sy - r), 4 * r, 3 * r); ctx.fillRect(Math.round(sx - r), Math.round(sy - 2 * r), 2 * r, r);
  ctx.fillStyle = '#482a7c'; ctx.fillRect(Math.round(sx - r), Math.round(sy - r), 2 * r, r); ctx.fillStyle = '#b092f6'; ctx.fillRect(Math.round(sx - r), Math.round(sy - 2 * r), r, r);
  if (u < .9) { ctx.globalAlpha = al * .6; ctx.fillStyle = '#140e1e'; ctx.fillRect(Math.round(sx - 3 * r * Math.sign(B[0] - A[0] || 1)), Math.round(sy + r), r, r); } }
/* tizPastaSK(put_, t, A, B, t0, o): un pegote suelto, de A a B ([x, alto, z]) entre t0 y t0 + o.dur (.5 s). o.k */
function tizPastaSK(put_, t, A, B, t0, o = {}) { const u = (t - t0) / (o.dur ?? .5); if (u < 0 || u > 1) return; const z = repLerpSK(A[2], B[2], u); if (z - CAM.z < 15) return;
  put_(o.zs ?? z - .5, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * (o.k ?? 1) * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); tizPastaVuelaSK(A, B, u, cell, o.a ?? 1); ctx.restore(); T0(); }); }
/* el yunque del coro de cada variante (su cara a la altura del golpe) y dónde están el golpe y el ojo en el golpe (px desde el pie del Tizne) */
function tizYunqueCoroSK(v) { const key = 'yc' + v; if (TIZ_SK.med[key]) return TIZ_SK.med[key];
  const A = TIZ_ANIM_SK.tizne.trabaja, G = tizGeoSK('tizne', tizRedondeaSK(A.pose(0, 8, {})), v), H = G.HC, nn = [-Math.sin(H.a), Math.cos(H.a)], gp = [H.tip[0] + nn[0] * 2.5 * G.s, H.tip[1] + nn[1] * 2.5 * G.s];
  const alto = Math.max(6, Math.round(-gp[1])), c = elencoCanvas('tizUtilSK', { que: 'yunque', alto });
  return (TIZ_SK.med[key] = { c, suelo: TIZ_UTIL_LZ_SK.oy, dx: Math.round(gp[0]), gx: gp[0], gy: -gp[1], ojo: [G.ojo[0], -G.ojo[1]], alto }); }
function tizCoroGolpesSK(t0, t1, o = {}) { const L = tizCoroListaSK(o), ola = o.ola ?? .07, cada = o.cada ?? 1, filas = new Map(); for (const s of L) filas.set(s.fila, (filas.get(s.fila) || 0) + 1);
  const out = []; for (const [f, n] of filas) for (const g of tizGolpesPulsoSK(t0, t1, f * ola, cada)) out.push({ t: +(g).toFixed(3), fila: f, n }); return out.sort((a, b) => a.t - b.t); }
/* =====================================================================
   4 · LA UTILERÍA · tizUtilSK(put_, t, que, x, y, z, o) → { pies, cara (la cara del yunque), boca (del fuelle), agua (la de la pila) … }
   que: 'yunque' (o.alto: px de la cara; de serie 12 = 31 cm; el del coro) | 'yunqueGrande' (el de Rescoldo: cara a 14 px = 36 cm, con el cuerno largo) |
        'martillo' | 'tenazas' | 'pala' (o.llena) | 'mandil' (o.mordido 0…1: los bocados de Brusca, del pico de abajo hacia arriba) |
        'pasta' (el montón de escoria: o.tam 0…2) | 'pila' (la pila de agua, de piedra) | 'fuelle' (o.u 0…1: abierto → apretado; la boca apunta adelante)
   o.dir, o.k, o.zs, o.a, o.luz, o.borde, o.sombra (de serie, los que van en el suelo).
   ===================================================================== */
const TIZ_UTIL_LZ_SK = { w: 56, h: 40, ox: 24, oy: 36 };
function tizUtilFrameSK(o = {}) { const C = repCuadroSK(TIZ_UTIL_LZ_SK.w, TIZ_UTIL_LZ_SK.h, TIZ_UTIL_LZ_SK.ox, TIZ_UTIL_LZ_SK.oy), q = o.que;
  if (q === 'yunque' || q === 'yunqueGrande') { const gr = q === 'yunqueGrande', a = o.alto ?? (gr ? 14 : 12), bw = gr ? 5 : 4;
    C.capa(g => repPolSK(g, [[-bw - .5, 0], [bw + .5, 0], [bw - .3, -(a - 4)], [-bw + .3, -(a - 4)]], 'SSssj', { cur: .5 }));   /* el tajo de piedra */
    C.capa(g => { repPolSK(g, [[-bw + 1.5, -(a - 4)], [bw - 1.5, -(a - 4)], [bw - 2.2, -(a - 2)], [-bw + 2.2, -(a - 2)]], TIZ_HIERRO_SK, { cur: .4, l: -.2 });
      repPolSK(g, [[-bw - (gr ? 1 : .5), -(a - 2)], [bw + 1, -(a - 2)], [bw + 1, -a], [-bw - (gr ? 1 : .5), -a]], TIZ_HIERRO_SK, { cur: .3, l: .2 });
      repPolSK(g, [[bw + 1, -(a - .6)], [bw + (gr ? 6 : 4), -(a - .3)], [bw + 1, -(a - 1.8)]], TIZ_HIERRO_SK, { cur: .4 });   /* el cuerno */
      repLineaSK(g, -bw, -a, bw + 1, -a, 'I'); }); }
  else if (q === 'martillo') C.capa(g => tizHerrSK(g, { q: 'martillo', a: -.12, m: [-4, -1], tip: [5, -2] }, 1));
  else if (q === 'tenazas') C.capa(g => tizHerrSK(g, { q: 'tenazas', a: -.08, m: [-4, -.8], tip: [5, -1.5] }, 1));
  else if (q === 'pala') C.capa(g => tizHerrSK(g, { q: 'pala', a: -.25, m: [-8, -1], tip: [5, -4], L: 13, llena: o.llena }, 1));
  else if (q === 'mandil') { const mo = o.mordido || 0; C.capa(g => { repPolSK(g, [[-6, -1], [6, -1], [7, -.2], [-7, -.2]], TIZ_CUERO_SK, { cur: .3 }); repPolSK(g, [[-4, -1.2], [4, -1.2], [3, -4], [-3, -4]], TIZ_CUERO_SK, { cur: .4, l: .15 });
      repLineaSK(g, -3, -4, -6, -6, 'l'); repLineaSK(g, 3, -4, 6, -6.5, 'l');
      /* los bocados: semicírculos que se comen el pico de abajo a la derecha */
      for (let b = 0; b < Math.round(mo * 5); b++) { const cx = 7 - b * 2.4, cy = -.4 - (b % 2) * .8; for (let yy = -3; yy <= 1; yy++) for (let xx = -2; xx <= 2; xx++) if (xx * xx + yy * yy <= 3.2) repPonSK(g, cx + xx, cy + yy, '.'); } }); }
  else if (q === 'pasta') { const tm = o.tam ?? 1, r = 3 + tm * 2.5; C.capa(g => { repElSK(g, 0, -r * .45, r * 1.5, r * .55, 'qeEEE', { l: .35 }); repElSK(g, -r * .3, -r * .75, r * .7, r * .45, 'qeEEE', { l: .4 });
      for (let k = 0; k < 4 + tm * 3; k++) repSobreSK(g, (hsh(k, 3) - .5) * r * 2.2, -r * .3 - hsh(k, 4) * r * .6, hsh(k, 5) < .3 ? 'q' : 'e', 'E'); }); }
  else if (q === 'pila') C.capa(g => { repPolSK(g, [[-9, 0], [9, 0], [10, -8], [-10, -8]], 'SSssj', { cur: .5 }); repPolSK(g, [[-8.5, -7.5], [8.5, -7.5], [8.5, -8.6], [-8.5, -8.6]], 'Ssssj', { rim: false });
    repLineaSK(g, -8, -8, 8, -8, 'j'); repLineaSK(g, -7, -7.6, 7, -7.6, 'i'); for (let x = -6; x <= 6; x += 3) repSobreSK(g, x, -3 - (x % 2), 'j', 'Ss'); });
  else if (q === 'fuelle') { const u = repClampSK(o.u || 0), hh = repLerpSK(4.5, 1.6, u); C.capa(g => { repPolSK(g, [[-8, -2], [3, -1.4], [3, -1.4 - hh * .5], [-8, -2 - hh]], TIZ_CUERO_SK, { cur: .6 });
      repLineaSK(g, -8, -2, 3, -1.6, 't'); repLineaSK(g, -8, -2 - hh, 3, -1.6 - hh * .5, 't'); repTuboSK(g, [[3, -1.6], [8, -1.4]], [.8, .5], TIZ_HIERRO_SK);
      repTuboSK(g, [[-8, -2 - hh], [-12, -3 - hh]], .6, TIZ_MADERA_SK); repTuboSK(g, [[-8, -2], [-12, -1.5]], .6, TIZ_MADERA_SK); for (let x = -6; x <= 1; x += 2.3) repLineaSK(g, x, -2, x, -2 - hh * (1 - (x + 8) / 22), 'l'); }); }
  return C.out; }
if (typeof ELENCO !== 'undefined') ELENCO.tizUtilSK = { nombre: 'Utilería de los Tiznes', rol: 'yunque, martillo, tenazas, pala, mandil, escoria, pila, fuelle', pal: TIZ_PAL_SK, cell: REP_CELL_SK, foot: TIZ_UTIL_LZ_SK.ox, suelo: TIZ_UTIL_LZ_SK.oy, sombraW: 12,
  frame(o = {}) { return tizUtilFrameSK(o); } };
function tizUtilSK(put_, t, que, x, y, z, o = {}) { const k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1, f = { que };
  if (que === 'yunque' || que === 'yunqueGrande') f.alto = Math.round(o.alto ?? (que === 'yunqueGrande' ? 14 : 12)); if (que === 'pala' && o.llena) f.llena = 1;
  if (que === 'mandil') f.mordido = Math.round(repClampSK(o.mordido || 0) * 5) / 5; if (que === 'pasta') f.tam = Math.max(0, Math.min(2, Math.round(o.tam ?? 1))); if (que === 'fuelle') f.u = Math.round(repClampSK(o.u || 0) * 6) / 6;
  const R = repPintaSK(put_, 'tizUtilSK', f, x, z, { ...o, y, pos: false, sombra: o.sombra ?? ['yunque', 'yunqueGrande', 'pila', 'pasta', 'fuelle'].includes(que) }, 4);
  const W = p => [x + dir * p[0] * cm, y + p[1] * cm, z];
  if (f.alto) R.cara = W([0, f.alto]); if (que === 'fuelle') R.boca = W([8, 1.4]), R.mango = W([-12, 2 + repLerpSK(4.5, 1.6, f.u) + 1]); if (que === 'pila') R.agua = W([0, 8]);
  return R; }
/* =====================================================================
   5 · LOS BOCADILLOS Y LAS VOCES · 'rescoldo' y 'chispa'
   Familia 'chapa': chapa negra batida a martillo (los golpes se ven como hoyuelos con su brillo), el borde al rojo que respira A COMPÁS del pulso
   de la fragua, chispas que suben del canto. Entra como un martillazo ('sello'); cada letra llega amarilla, se pone naranja y se queda crema
   ('martillazo': cae un píxel, como golpeada). Retrato en un disco de hierro con el canto al rojo; pestaña de hierro remachado.
   Timbres: 'martilloGrave' (Rescoldo: un golpe de martillo pequeño por sílaba, grave, con dos ecos de fragua) y 'martilloAgudo' (Chispa: tin, tin).
   ===================================================================== */
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, caja, disco, ruido, encima, osc, cla, RZ, capa, capaZ } = K;
  if (typeof BOCADILLO_EFECTOS !== 'undefined' && !BOCADILLO_EFECTOS.martillazo) BOCADILLO_EFECTOS.martillazo = { letra(Z, K_, n, x, y, age) { const g = Z.g, p = Z.p, col = age < .07 ? [255, 240, 150] : age < .2 ? [255, 152, 58] : Z.tinta;
    g.drawImage(K_.tinte(col), n * 6, 0, 5, 11, Math.round(x), Math.round(y + (age < .05 ? -p : 0)), 5 * p, 11 * p);
    if (age < .05) { g.fillStyle = 'rgba(255,220,120,.7)'; g.fillRect(Math.round(x + 2 * p), Math.round(y + 11 * p), p, p); } } };
  if (!F.chapa) F.chapa = { entrada: 'sello', letra: 'martillazo', sonido: 'martilloGrave', sombra: .5, mayus: true,
    colores(S) { return { chapa: [30, 27, 30], tinta: [250, 236, 214], rojo: [190, 46, 22], naranja: [255, 124, 40], amarillo: [255, 214, 100], hoyo: [52, 47, 50], brillo: [92, 84, 86], tabTinta: [250, 228, 196], marca: [255, 150, 60] }; },
    medidas: () => ({ slot: { x: 7, y: 7, w: 36, h: 36 } }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 2, [12, 10, 12]); caja(u, 1, 1, w - 2, h - 2, 1, C.chapa);
      encima(u, () => { ruido(u, 0, 0, w, h, [44, 40, 42], .16, 71, .7); ruido(u, 0, 0, w, h, [14, 12, 14], .1, 72, .7);
        /* los martillazos: hoyuelos de 3 × 2 con la luz arriba a la izquierda y la sombra abajo a la derecha */
        for (let j = 0; j < Math.floor(w * h / 46); j++) { const x = Math.floor(hsh(j, 81) * (w - 6)) + 3, y = Math.floor(hsh(j, 82) * (h - 6)) + 3; R(u, x, y, 3, 2, C.hoyo); P(u, x, y, C.brillo); P(u, x + 1, y, C.brillo); P(u, x + 2, y + 1, [10, 9, 10]); P(u, x + 1, y + 2, [16, 14, 16]); }
        /* el borde al rojo: más vivo en las esquinas, que se calientan antes */
        for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d > 2) continue; const esq = Math.min(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)) < 8 ? .2 : 0;
          if (hsh(x * .9, y * 1.1 + 3) < .7 - d * .22 + esq) P(u, x, y, d === 0 ? C.rojo : hsh(x, y) < .4 ? C.naranja : C.rojo); } });
      Z.capas = { vivo: capa(Z, v => { for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { const d = Math.min(x, y, w - 1 - x, h - 1 - y); if (d < 3 && hsh(x * 1.3 + 7, y * .7) < .45 - d * .14) P(v, x, y, hsh(x + 2, y) < .35 ? C.amarillo : C.naranja); } }) };
      /* cuatro remaches en las esquinas */
      for (const [x, y] of [[3, 3], [w - 5, 3], [3, h - 5], [w - 5, h - 5]]) { R(u, x, y, 2, 2, [86, 78, 80]); P(u, x, y, [150, 140, 136]); P(u, x + 1, y + 1, [20, 18, 20]); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 1, [16, 12, 12]);
      for (let k = 0; k < 96; k++) { const a = k / 96 * Math.PI * 2, r = s.w / 2 + .5 - hsh(k, 5) * 1.4; P(u, Math.round(cx + Math.cos(a) * r - .5), Math.round(cy + Math.sin(a) * r - .5), hsh(k, 6) < .5 ? C.rojo : C.naranja); }
      disco(u, cx, cy, s.w / 2 - 2, [58, 36, 30]); disco(u, cx, cy + 4, s.w / 2 - 6, [88, 44, 30]); },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2 - 2) * p, (s.h / 2 - 2) * p, 0, 0, Math.PI * 2); },
    pestana(u, Z) { const T = Z.tab; caja(u, T.x, T.y, T.w, T.h, 1, [40, 36, 38]); encima(u, () => ruido(u, T.x, T.y, T.w, T.h, [70, 64, 66], .3, 9, .9)); R(u, T.x + 1, T.y + 1, T.w - 2, 1, [96, 88, 90]);
      P(u, T.x + 2, T.y + T.h - 3, [150, 140, 136]); P(u, T.x + T.w - 3, T.y + T.h - 3, [150, 140, 136]); },
    /* el borde respira a compás de los martillos: se aviva en cada golpe */
    vivoBajo(Z) { const p = tizPulsoSK(Z.t), b = .25 + .55 * Math.pow(1 - p.fase, 3) + .08 * Math.sin(Z.t * 2.3); capaZ(Z, Z.L.capas.vivo, repClampSK(b)); },
    vivoAlto(Z) { const t = Z.t, w = Z.wu; for (let k = 0; k < 5; k++) { const ph = (t * (.45 + hsh(k, 2) * .35) + hsh(k, 1)) % 1, x = 8 + hsh(k, 3) * (w - 16) + Math.sin(t * 2.6 + k) * 2; RZ(Z, Math.round(x), Math.round(-ph * 12), 1, 1, ph < .45 ? [255, 220, 120] : [255, 130, 50], 1 - ph); } } };
  if (typeof BOCADILLOS !== 'undefined') { BOCADILLOS.rescoldo = { fam: 'chapa', sonido: 'martilloGrave' }; BOCADILLOS.chispa = { fam: 'chapa', sonido: 'martilloAgudo', c: { naranja: [255, 150, 60] } }; }
  if (typeof BOCADILLO_NOMBRES !== 'undefined') { BOCADILLO_NOMBRES.rescoldo = { es: 'Maese Rescoldo', en: 'Master Ember' }; BOCADILLO_NOMBRES.chispa = { es: 'Chispa', en: 'Spark' }; }
}
if (typeof BOCADILLO_TIMBRES !== 'undefined') {
  const V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
  /* un golpe de martillo pequeño: el chasquido del hierro (ruido agudo y corto) y dos parciales inarmónicos que se apagan enseguida */
  const golpe = (at, f, v, d) => { noiseHit(at, .012, { type: 'bandpass', f: f * 6, q: 3, vol: .05 * v, dest: V() }); tone(f * 2.76, at, d, .022 * v, 'sine', null, V()); tone(f * 5.4, at, d * .6, .01 * v, 'sine', null, V()); };
  BOCADILLO_TIMBRES.martilloGrave = (at, b) => { const f = 380 + h(b) * 60; golpe(at, f, 1, .16); golpe(at + .11, f, .32, .14); golpe(at + .23, f, .12, .12);   /* el eco de la fragua */
    if (b.fin) { tone(f * .5, at + .18, .5, .02, 'triangle', f * .48, V()); } };
  BOCADILLO_TIMBRES.martilloAgudo = (at, b) => { const f = 900 + h(b) * 260; golpe(at, f, .75, .07); if (b.fin) { golpe(at + .09, f * 1.25, .6, .08); } };
}
