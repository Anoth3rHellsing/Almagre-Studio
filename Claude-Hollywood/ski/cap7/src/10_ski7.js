/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LO NUEVO DE SKI, BRUSCA, PLIEGO Y LA RECOLECTORA (K7) · prefijo sk7 / SK7_, sufijo SK
   No toca ../src: AMPLÍA desde aquí las tablas de la serie (este archivo se concatena después de ski/src):
   · SKI: SKI.ANIM.tres4[anim] con el vocabulario de poses de SKI_ANIM_34 (+ SKI.ANIM_T, SKI.UNA, SKI.FASE, SKI.SENTADO, SKI.SITIO, SKI.AVANCE).
     Dos clases de cuadro nuevas, que se hornean como las demás (elencoCanvas, en caché por cuadro):
       - GIRADOS (cuadro con sk7rot: { a, p, suelo }): la pose de pie de siempre, con todos sus parches, girada a grados (a > 0: hacia atrás, la cabeza
         hacia -x) alrededor de p y, con suelo, apoyada en el suelo. Tentetieso, caeEspalda, tumbado (boca arriba), cae, el salto de agarra.
       - BOCA ABAJO AL BORDE (cuadro con tumbado + sk7prono): el cuerpo pegado al suelo con los hombros en el borde (x 32 de su rejilla: 26 cm por delante
         de su x), los brazos colgando por el borde y las piernas atrás, que se pueden doblar (la derecha, contra el marco).
     Los anclajes de cada cuadro (en su rejilla) se guardan en grid.sk7A: cadera, rodilla, tobillo, pie (la pierna derecha, la de éter), cintura, pecho,
     cabeza, codo, muneca, borde, ganga ([x, y, ángulo] de Ganga suelta). ski7SK los devuelve en R.sk7 en el mundo.
   · ELENCO.ski4.frame envuelto (sk7FrameSK): las bolsas de paga (en el cinto, en la mano, al hombro), Ganga templada (el filo azulado), SKI pálido (blanco),
     Ganga que cae de la mano (suelta) y los giros. Lo que no se ve en la clave de caché de skiSK viaja como fichas en o.parches ('sk7b1', 'sk7b2', 'sk7bh',
     'sk7tpl'): ski7SK las pone solo.
   · Brusca (REP_ANIM_SK.brusca) y Pliego (REP_ANIM_SK.pliego): animaciones nuevas; el mandil en la boca de Brusca, en su ELENCO.frame envuelto.
   · La Recolectora: sk7RecolectoraSK envuelve recolectoraSK (asoma, gira, la soga a la caravana, los kilos).
   API:
     ski7SK(put_, t, x, z, o)                 SKI de este capítulo: skiSK con skiEstadoSK(t) dentro (o.estado: false para no) y lo que skiSK no pinta:
                                              humea (volutas de la pierna derecha), templada (filo azul y destello al moverla), bolsas (0 · 1 · 2; o.bolsasHombro).
                                              → R de skiSK + R.sk7 {anclajes}, R.hombroD, R.mano, R.manoI siempre, R.ganga (Ganga suelta en 'suelta').
     sk7AnclaSK(anim, i, que)                 [cm hacia delante, cm de alto] del anclaje que (de grid.sk7A, o mano / manoI / hombroD / punta) del cuadro i.
     sk7PonSK(anim, i, que, punto, dir)       → { x, y }: dónde poner a SKI para que su anclaje que caiga en punto ([x, alto]).
     sk7BordeSK(xBorde, dir, anim, i)         → { x, manos, pie }: SKI boca abajo con los hombros en el borde xBorde (dir: hacia el hueco).
     sk7GangaSK(put_, t, x, y, z, o)          Ganga suelta: el puño en (x, y, z); o.ang (grados, 0 = hacia delante), o.dir, o.templada, o.k, o.zs, o.a.
     sk7HumoSK(put_, t, pts, z, o)            volutas que suben de una línea de puntos del mundo (o.a, o.k, o.zs).
     sk7PliegoSK(put_, t, x, z, o)            Pliego (seresSK) y, en 'numero', el número en la punta de la lengua (o.n; ciaUtilSK si está). → R (+ R.numero).
     sk7RecolectoraSK(put_, t, x, z, o)       la Recolectora (recolectoraSK) + o.anim 'asoma' | 'gira' (o.u 0…1), o.caravana ([x, alto, z] del enganche o
                                              el R de ciaCaravanaSK): la soga. De serie kg '7,1 kg' y kg2 '9,4 kg'. → R (+ R.cola, R.dir).
   ===================================================================== */
const SK7_CM_SK = 2.6;
/* los colores nuevos de SKI (letras griegas: ninguna otra paleta las usa): Ganga templada y SKI pálido */
Object.assign(REP_PAL_SKI_SK, { 'α': [150, 196, 238], 'β': [226, 244, 255], 'γ': [112, 128, 156], 'χ': [146, 146, 158], 'ψ': [186, 186, 196], 'ω': [224, 224, 232] });
const SK7_EST_SK = { templada: false };   /* mientras se hornea un cuadro con 'sk7tpl', Ganga sale templada */
/* Ganga templada: el filo azulado y el acero frío (la misma curva y el mismo óxido del lomo; se envuelve skiGanga solo mientras dura el cuadro) */
{ const g0 = skiGanga, TPL = { '&': 'α', S: 'β', '@': 'γ' };
  skiGanga = function (g, ha, tip, est) { if (!SK7_EST_SK.templada) return g0(g, ha, tip, est);
    const tmp = skiBlank(), r = g0(tmp, ha, tip, est);
    for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { const c = tmp[y][x]; if (c !== '.' && g[y] && g[y][x] !== undefined) g[y][x] = TPL[c] || c; }
    return r; }; }
/* ---------- girar una rejilla de SKI (coordenadas de dibujo: el pie en [22, 60]) ---------- */
/* a en grados (a > 0: hacia atrás); p = pivote; suelo: lo más bajo queda en la fila 61 (el contorno de las botas). → { g, M (punto → punto) } */
function sk7GiraRejSK(g, a, p, suelo) {
  const out = skiBlank(), c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), OX = SKI_OX, OY = SKI_OY;
  for (let Y = 0; Y < SKI_H; Y++) for (let X = 0; X < SKI_W; X++) { const dx = X - OX - p[0], dy = Y - OY - p[1], xs = Math.round(p[0] + dx * c - dy * s) + OX, ys = Math.round(p[1] + dx * s + dy * c) + OY;
    const ch = g[ys] && g[ys][xs]; if (ch && ch !== '.') out[Y][X] = ch; }
  let sh = 0; if (suelo) { let lo = -1; for (let Y = SKI_H - 1; Y >= 0 && lo < 0; Y--) if (out[Y].some(ch => ch !== '.')) lo = Y; if (lo >= 0) sh = lo - (OY + 61); }
  const res = Math.abs(a % 90) > .01 ? skiOutline(sh ? skiShift(out, 0, -sh) : out) : (sh ? skiShift(out, 0, -sh) : out);
  const M = q => q && [p[0] + (q[0] - p[0]) * c + (q[1] - p[1]) * s, p[1] - (q[0] - p[0]) * s + (q[1] - p[1]) * c - sh];
  return { g: res, M }; }
/* ---------- boca abajo al borde: el cuerpo pegado al suelo, los hombros en el borde (x 32) y los brazos colgando por él ----------
   o.sk7prono = { alza (los hombros suben, px), shC, shL (hombros), bC, bL ({ el, ha } absolutos), cerca, lejos ([cadera, rodilla, tobillo, bota]), cab ([dx, dy] de la cabeza) }
   + o.dx, o.capa, o.ojos, o.fx, o.sk7eter (el brazo de éter: lo pone sk7FrameSK si los parches llevan 'brazo') */
const SK7_CABEZA_SK = SKI_CABEZA_TUMBADA;
function sk7PronoSK(o) {
  const P = o.sk7prono, out = skiBlank(), X = o.dx || 0, A = P.alza || 0, lay = g => skiStamp(out, skiOutline(skiShift(g, X, 0)));
  const ph = o.capa || 0, teeth = [0, 2, 4, 1, 3, 0, 5, 2, 1, 3], shC = P.shC || [29, 55 - A], shL = P.shL || [31, 54 - A], sx = shC[0];
  const pc = P.cerca || [[5, 56], [-4, 58], [-13, 58], 'atras'], pl = P.lejos || [[4, 55], [-5, 57], [-14, 57], 'atras'];
  const bC = P.bC || { el: [sx + 3, 60], ha: [sx + 5, 67] }, bL = P.bL || { el: [shL[0] + 3, 60], ha: [shL[0] + 5, 67] };
  { const g = skiBlank(); skiBrazoLado(g, shL, bL.el, bL.ha, false); lay(g); }
  { const g = skiBlank(); skiPiernaLado(g, pl[0], pl[1], pl[2], pl[3], false); lay(g); }
  { const g = skiBlank(); skiPiernaLado(g, pc[0], pc[1], pc[2], pc[3], true); lay(g); }
  const k = x => Math.max(0, Math.min(1, (x - 3) / Math.max(1, sx - 3))), top = x => Math.round(52 - A * k(x)), bot = x => Math.round(60 - A * k(x) * .7);
  { const g = skiBlank(); for (let x = 2; x <= sx; x++) for (let y = top(x); y <= bot(x); y++) skiSet(g, x, y, y >= bot(x) - 1 ? 'a' : x % 5 === 0 ? 'a' : 'A'); lay(g); }
  /* la capa encima, arrastrándose con el bajo roto hasta las pantorrillas */
  { const g = skiBlank();
    for (let x = -11; x <= sx + 1; x++) { const kk = (sx + 1 - x) / (sx + 12), tp = Math.round(top(Math.max(3, x)) - 3 + kk * 6 + Math.sin(ph * 6.28 + x * .4) * kk), bt = x < 3 ? 60 : bot(x) - 1;
      for (let y = tp; y <= bt; y++) { const t = teeth[((y + Math.round(ph * 4)) % teeth.length + teeth.length) % teeth.length]; if (x < -9 + t) continue;
        let c = y === tp ? 'J' : y === tp + 1 ? 'j' : ((x + Math.round(Math.sin(y * .5 + ph * 6.28))) % 4 + 4) % 4 === 0 ? 'h' : 'H';
        if (y >= bt - 1 || x < -7 + t) c = 'h'; skiSet(g, x, y, c); } }
    skiPut(g, sx - 9, top(sx - 9) - 3, ['.sS', 'sSs']); lay(g); }
  /* la cabeza, asomada por el borde, con la capucha caída */
  { const g = skiBlank(), cb = P.cab || [0, 0], rows = SK7_CABEZA_SK.map((r, y) => (o.ojos === 'parpadeo' || o.ojos === 'dolor') && y >= 10 && y <= 13 ? (y === 12 ? r.replace(/[GO]/g, 'R') : r.replace(/[RGO]/g, 'M')) : r)
      .map((r, y) => y === 0 ? r.replace(/h/g, 'J') : y === 1 ? r.replace(/^(\.*)hh/, '$1JJ') : r);
    skiPut(g, sx + 1 + cb[0], shC[1] - 9 + cb[1], rows); lay(g); }
  /* el brazo derecho, por delante (éter si toca) */
  { const g = skiBlank(); skiBrazoLado(g, shC, bC.el, bC.ha, true);
    if (o.sk7eter) skiEter(g, o.sk7eter, 0, 0, Math.round(bC.el[0] + (bC.ha[0] - bC.el[0]) * .72), Math.round(bC.el[1] + (bC.ha[1] - bC.el[1]) * .72)); lay(g); }
  skiFx(out, o.fx, { ...o, dx: X });
  const S = p => [p[0] + X, p[1]];
  out.mano = S([bC.ha[0], bC.ha[1] + 1]); out.manoI = S(bL.ha); out.hombroC = S(shC);
  out.sk7A = { cadera: S(pc[0]), rodilla: S(pc[1]), tobillo: S(pc[2]), pie: S([pc[2][0] - 2, pc[2][1] + 1]), cintura: S([5, 55]), pecho: S([sx - 6, 55 - A]), cabeza: S([sx + 10 + (P.cab ? P.cab[0] : 0), shC[1] - 3]),
    codo: S(bC.el), muneca: S(bC.ha), borde: [32, 60], manos: S([Math.round((bC.ha[0] + bL.ha[0]) / 2), Math.round((bC.ha[1] + bL.ha[1]) / 2) + 1]) };
  return out; }
{ const t0 = ski34Tumbado; ski34Tumbado = function (o = {}) { return o.sk7prono ? sk7PronoSK(o) : t0(o); }; }
/* ---------- los anclajes de un cuadro de pie (coordenadas de dibujo) ---------- */
function sk7AnclasSK(g, F) {
  if (g.sk7A) return g.sk7A; const X = F.dx || 0, by = F.dy || 0, hs = F.hombros || 0, cer = F.cerca || [[20, 48], [19, 57], 'plano'], lej = F.lejos || [[25, 47], [25, 56], 'plano'];
  const shC = [16 + X, 25 + by + hs + (F.hC || 0)], b = F.bC || { el: [0, 6], ha: [1, 11] };
  return { cadera: [20 + X, 37 + by], rodilla: [cer[0][0] + X, cer[0][1]], tobillo: [cer[1][0] + X, cer[1][1]], pie: [cer[1][0] + X + 1, cer[1][1] + 2], pieI: [lej[1][0] + X + 1, lej[1][1] + 2], cintura: [22.5 + X, 35 + by], pecho: [23 + X, 28 + by],
    cabeza: [24 + X + (F.hx || 0), 12 + by + (F.hy || 0)], codo: [shC[0] + b.el[0], shC[1] + b.el[1]], muneca: [shC[0] + b.ha[0] - .5, shC[1] + b.ha[1] - .5] }; }
/* ---------- las bolsas de paga: cuero, la boca fruncida con su cordel y el escudo de Hvítmark de latón ---------- */
const SK7_BOLSA_SK = ['.lYl.', 'LPPPL', 'PPYPp', 'PYsYp', 'PPYPp', 'pPPPp', '.ppp.'];
function sk7BolsaEnSK(g, x, y) { const tmp = skiBlank(); skiPut(tmp, Math.round(x) - 2, Math.round(y), SK7_BOLSA_SK); skiStamp(g, skiOutline(tmp)); }
function sk7BolsasSK(g, F, n, donde) {
  const X = F.dx || 0, by = F.dy || 0, d = F.sk7bolsa || donde;
  if (d === 'mano' && g.manoI) { const m = g.manoI; sk7BolsaEnSK(g, m[0] + 1, m[1] + 2); if (n > 1) sk7BolsaEnSK(g, m[0] - 2, m[1] + 3); return; }
  if (d === 'hombro') { const tmp = skiBlank(); for (const [x, y] of skiLinePts(17 + X, 23 + by, 11 + X, 30 + by)) skiSet(tmp, x, y, ':'); skiStamp(g, tmp);
    sk7BolsaEnSK(g, 10 + X, 30 + by); if (n > 1) sk7BolsaEnSK(g, 13 + X, 32 + by); return; }
  sk7BolsaEnSK(g, 26 + X, 35 + by); if (n > 1) sk7BolsaEnSK(g, 20 + X, 35 + by); }
/* ---------- SKI pálido (blanco): lo oscuro a grises claros; la máscara y los ojos, igual. k 0…1 (a medias: un píxel sí y otro no) ---------- */
const SK7_PALIDO_SK = { h: 'χ', b: 'χ', f: 'χ', a: 'χ', Q: 'χ', d: 'χ', l: 'χ', p: 'χ', o: 'χ', H: 'ψ', A: 'ψ', N: 'ψ', D: 'ψ', B: 'ψ', L: 'ψ', P: 'ψ', j: 'ω', J: 'ω', g: 'ω' };
function sk7PalidoSK(g, k) { if (!(k > 0)) return; for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { const c = SK7_PALIDO_SK[g[y][x]]; if (c && (k >= 1 || (x + y) % 2 === 0)) g[y][x] = c; } }
/* ---------- el cuadro de ski4 (rejilla grande), envuelto ---------- */
function sk7FrameSK(o = {}) {
  const vista = o.vista || 'tres4', L = o.anim && SKI.ANIM[vista] && SKI.ANIM[vista][o.anim], F = L ? L[((((o.i !== undefined ? o.i : 0) % L.length) + L.length) % L.length)] : {};
  const P = o.parches ? String(o.parches) : '', n = P.includes('sk7b2') ? 2 : P.includes('sk7b1') ? 1 : 0, q = { ...o };
  if (F.sk7prono && P.includes('brazo')) q.sk7eter = 7;
  const prev = SK7_EST_SK.templada; SK7_EST_SK.templada = P.includes('sk7tpl'); let g;
  try { g = repSkiFrameSK(q); } finally { SK7_EST_SK.templada = prev; }
  if (vista !== 'tres4') return g;
  const A = sk7AnclasSK(g, F);
  if (n && !F.tumbado && !F.deEspaldas && (F.sk7bolsa || !F.sk7rot)) sk7BolsasSK(g, F, n, P.includes('sk7bh') ? 'hombro' : 'cinto');
  if (F.sk7palido) sk7PalidoSK(g, F.sk7palido);
  if (F.sk7suelta) { /* Ganga cae de la mano: el puño en [x, y], la hoja a ang grados (0 = delante, 90 = arriba) */
    const [hx, hy, ang] = F.sk7suelta, a = ang * Math.PI / 180, tmp = skiBlank(), pr = SK7_EST_SK.templada; SK7_EST_SK.templada = P.includes('sk7tpl');
    try { skiGanga(tmp, [hx, hy], [Math.round(hx + .5 + 27 * Math.cos(a)), Math.round(hy + 1 - 27 * Math.sin(a))], { lazo: (o.i || 0) / 6, viento: -1 }); } finally { SK7_EST_SK.templada = pr; }
    skiStamp(g, skiOutline(tmp)); A.ganga = [hx, hy, ang]; }
  if (F.sk7rot) { const R = F.sk7rot, G2 = sk7GiraRejSK(g, R.a, R.p || [22, 60], R.suelo), M = G2.M, h = G2.g;
    h.mano = M(g.mano); h.manoI = M(g.manoI); h.hombroC = M(g.hombroC); h.punta = g.punta ? M(g.punta) : g.punta; h.sk7A = {}; for (const k in A) h.sk7A[k] = M(A[k]); h.sk7A.rot = R.a; return h; }
  g.sk7A = A; return g; }
REP_SKI4_SK.frame = function (o = {}) { return skiGrande(() => sk7FrameSK(o)); };

/* =====================================================================
   SKI · LAS ANIMACIONES (vista tres4; píxeles de SKI, 2,6 cm; el pie en [22, 60], y hacia abajo)
   ===================================================================== */
{ const r = Math.round, sin = Math.sin, PI2 = Math.PI * 2, ML = { manosLibres: true }, P4 = skiPunta4, I4 = skiInter4, T = SKI_ANIM_34;
  const AB = { cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'] };            /* bien plantado */
  const SQ = { ...ML, dy: 12, hx: 2, hy: 2, cerca: [[28, 51], [23, 57], 'plano'], lejos: [[33, 50], [29, 56], 'plano'], brazoDelante: true, bC: { el: [4, 5], ha: [10, 6] }, bL: { el: [2, 5], ha: [4, 10] } };
  const SENT = f => ({ dy: 21, bajoSuelo: true, ...f });                                                   /* en el suelo */
  const YUN = f => ({ dy: 12, cerca: [[29, 49], [29, 57], 'plano'], lejos: [[33, 48], [33, 56], 'plano'], ...f });   /* en un yunque de 26 cm */
  const dos = (H, esp, dx = 0, dy = 0) => ({ bC: { el: [r((H[0] - 16 - dx) * .55) - 1, r((H[1] - 25 - dy) * .5) + 2], ha: [H[0] - 16 - dx, H[1] - 25 - dy], esp }, bL: { el: [r((H[0] - 29 - dx) * .5), r((H[1] - 24 - dy) * .5) + 2], ha: [H[0] - 29 - dx, H[1] - 24 - dy] } });
  const alza = Lg => Lg[2] === 'aire' ? [[Lg[0][0] + 1, Lg[0][1] - 4], [Lg[1][0] + 1, Lg[1][1] - 5], 'aire'] : Lg;
  const GIRA = (f, a, p, suelo = true) => ({ ...f, bajoSuelo: true, sk7rot: { a, p, suelo } });
  const SINE = { tip: null };   /* sin espada en la mano (bC sin esp) */
  /* boca abajo: hombros en x 29 (el borde en 32), las manos por debajo del suelo */
  const PRONO = (q, f = {}) => ({ tumbado: true, ...f, sk7prono: q });
  const BRZ = (hC, hL, alza0 = 0) => ({ alza: alza0, bC: { el: [r((29 + hC[0]) / 2) + 2, r((55 - alza0 + hC[1]) / 2)], ha: hC }, bL: { el: [r((31 + hL[0]) / 2) + 2, r((54 - alza0 + hL[1]) / 2)], ha: hL } });
  const LEJ0 = [[4, 55], [-5, 57], [-14, 57], 'atras'], CER0 = [[5, 56], [-4, 58], [-13, 58], 'atras'], CERM = [[5, 56], [-2, 50], [-11, 52], 'atras'];   /* CERM: la bota contra el marco */
  const tiembla = [[0, 0], [1, -1], [0, 1], [-1, 0]];
  const DE_PIE_RIGIDO = { cerca: [[20, 48], [20, 57], 'plano'], lejos: [[24, 47], [24, 56], 'plano'], bC: { el: [0, 6], ha: [1, 11], esp: -95 }, bL: { el: [1, 6], ha: [1, 11] } };
  Object.assign(SKI_ANIM_34, {
    /* DESENVAINA (una): la mano al puño, la saca por detrás, molinete por arriba y en guardia, con un golpe de cadera. Ensayado */
    desenvaina: I4([[0, { ...ML, hx: -1, brazoDelante: true, bC: { el: [4, 5], ha: [9, 9] }, bL: { el: [1, 6], ha: [1, 11] }, ojos: 'sarcasmo' }],
      [.28, { hx: -1, bC: { el: [2, 1], ha: [3, -4], esp: 160 }, bL: { el: [2, 6], ha: [3, 10] }, ojos: 'sarcasmo' }],
      [.52, { hy: -1, cerca: [[19, 48], [17, 57], 'plano'], bC: { el: [1, -6], ha: [3, -12], esp: 95 }, bL: { el: [3, 5], ha: [5, 8] }, ojos: 'neutro' }],
      [.76, { ...AB, dx: 1, bC: { el: [4, -2], ha: [9, -3], esp: 40 }, bL: { el: [3, 4], ha: [3, 2] }, ojos: 'sarcasmo' }],
      [1, { ...AB, dx: 1, bC: { el: [3, 3], ha: [8, 4], esp: 28 }, bL: { el: [3, 4], ha: [2, 1] }, ojos: 'sarcasmo' }]], 10),
    /* DISCURSO (bucle): Ganga en alto, señalando hacia delante; la izquierda acompaña */
    discurso: Array.from({ length: 8 }, (_, i) => { const s = sin(i / 8 * PI2); return P4({ ...AB, capa: i / 8, hx: r(s), hy: i % 4 === 2 ? 1 : 0, bC: { el: [4, -3], ha: [9, -6], esp: 45 + 10 * s },
      bL: { el: [5, 1 + r(s)], ha: [10, -1 + r(2 * s)] }, ojos: i === 5 ? 'parpadeo' : 'sarcasmo' }); }),
    /* BOLSA EN LA MANO (bucle): Ganga en alto y la bolsa en la izquierda (ski7SK con bolsas ≥ 1) · PESA: la sopesa, de dos botes, y le brillan los ojos */
    bolsaMano: [0, 1, 0, 0].map((s, i) => P4({ ...AB, capa: i / 4, hy: s, bC: { el: [2, -6], ha: [4, -12], esp: 80 }, bL: { el: [5, 3], ha: [9, 2] }, sk7bolsa: 'mano', ojos: i === 3 ? 'parpadeo' : 'sarcasmo' })),
    pesa: [0, -2, 0, -2, 0, 1, 0, 0].map((s, i) => P4({ capa: i / 8, hx: 1, hy: 1, bC: { el: [0, 6], ha: [1, 11], esp: -100 }, bL: { el: [5, 3], ha: [9, 2 + s] }, sk7bolsa: 'mano', ojos: i === 4 || i === 5 ? 'brillo' : 'sarcasmo' })),
    /* LEVANTADO (bucle): en brazos del ogro, por la cintura (SITIO.cintura), pataleando y con Ganga en alto */
    levantado: Array.from({ length: 8 }, (_, i) => { const a = i % 2 === 0; return P4({ capa: i / 8, vuelo: .3, hy: i % 4 === 1 ? -1 : 0, cerca: a ? [[22, 46], [18, 53], 'aire'] : [[24, 47], [25, 56], 'aire'],
      lejos: a ? [[26, 47], [27, 56], 'aire'] : [[28, 45], [25, 52], 'aire'], bC: { el: [-2, -5], ha: [-3, -11], esp: 110 + (a ? 8 : -8) }, bL: { el: [4, -5], ha: [7, -10 + (a ? 1 : 0)] }, ojos: i % 4 === 3 ? 'risa' : 'alarma' }); }),
    /* SENTADO AL PIE DE LA RUEDA (bucle; en el suelo): las rodillas arriba, Ganga atravesada en ellas */
    sentadoRueda: [0, 0, 1, 0].map((s, i) => P4(SENT({ capa: i / 4, hx: 1, hy: 1 + s, cerca: [[29, 50], [33, 60], 'plano'], lejos: [[33, 49], [37, 59], 'plano'], brazoDelante: true,
      bC: { el: [6, 3], ha: [10, 1], esp: 8 }, bL: { el: [4, 4], ha: [8, 2] }, ojos: ['sarcasmo', 'sarcasmo', 'parpadeo', 'neutro'][i] }))),
    /* SENTADO AL PIE DE LA RUEDA mirándose la mano derecha, negra (bucle) */
    miraManoRueda: [0, 0, 1, 0].map((s, i) => P4(SENT({ ...ML, capa: i / 4, hx: 2, hy: 2, cerca: [[29, 50], [33, 60], 'plano'], lejos: [[33, 49], [37, 59], 'plano'], brazoDelante: true,
      bC: { el: [5, -1], ha: [8, -6 - s] }, bL: { el: [4, 4], ha: [8, 2] }, palma: true, ojos: ['neutro', 'triste', 'parpadeo', 'neutro'][i] }))),
    /* BAJA ENTRE YUNQUES (bucle, avanza como andar): pasos altos y con cuidado, los brazos abiertos para no rozar nada */
    bajaYunques: T.andar.map((f, i) => P4({ ...f, ...ML, hx: 1, hy: 1, dy: (f.dy || 0) + 1, brazoDelante: true, cerca: alza(f.cerca), lejos: alza(f.lejos),
      bC: { el: [5, 1], ha: [10, 0] }, bL: { el: [6, -1], ha: [11, -2 + (i % 2)] }, ojos: i === 6 ? 'parpadeo' : 'alarma' })),
    /* DA LA ESPADA (una): la tiende plana, con las dos manos y la cabeza un poco gacha */
    daEspada: I4([[0, { bC: { el: [0, 6], ha: [1, 11], esp: -100 }, ojos: 'neutro' }], [.5, { hx: 1, hy: 1, bC: { el: [5, 3], ha: [10, 5], esp: -5 }, ojos: 'neutro' }],
      [1, { dx: 1, hx: 1, hy: 2, brazoDelante: true, cerca: [[21, 48], [20, 57], 'plano'], lejos: [[27, 47], [28, 56], 'plano'], bC: { el: [6, 2], ha: [12, 4], esp: 0 }, bL: { el: [5, 4], ha: [9, 7] }, ojos: 'triste' }]], 8),
    /* SENTADO EN UN YUNQUE (bucle; el asiento a 26 cm: SITIO.asiento) */
    sentadoYunque: [1, 1, 2, 1].map((h, i) => P4(YUN({ ...ML, capa: i / 4, hx: 1, hy: h, brazoDelante: true, bC: { el: [5, 4], ha: [10, 4] }, bL: { el: [3, 5], ha: [6, 5] }, ojos: ['sarcasmo', 'neutro', 'parpadeo', 'neutro'][i] }))),
    /* TIEMBLA (bucle rápido): la mano derecha tiembla sola; de pie · tiemblaSentado: lo mismo en el yunque */
    tiembla: tiembla.map(([a, b], i) => P4({ ...ML, capa: i / 4, hx: 1, hy: 1, brazoDelante: true, palma: true, bC: { el: [5, 2], ha: [9 + a, -1 + b] }, bL: { el: [2, 6], ha: [3, 10] }, ojos: 'alarma' })),
    tiemblaSentado: tiembla.map(([a, b], i) => P4(YUN({ ...ML, capa: i / 4, hx: 1, hy: 2, brazoDelante: true, palma: true, bC: { el: [5, 0], ha: [9 + a, -3 + b] }, bL: { el: [3, 5], ha: [6, 5] }, ojos: 'alarma' }))),
    /* HOMBRO (bucle): sentado en el yunque, quieto, con la mano del viejo en el hombro (R.hombroD: a 60 cm del suelo, al alcance de Rescoldo) */
    hombro: [1, 1, 1, 2].map((h, i) => P4(YUN({ ...ML, capa: i / 4, hy: h, brazoDelante: true, bC: { el: [5, 4], ha: [10, 4] }, bL: { el: [3, 5], ha: [6, 5] }, ojos: ['neutro', 'neutro', 'parpadeo', 'triste'][i] }))),
    /* BRAZO LEÍDO (bucle): sentado, ofrece el brazo derecho estirado, la palma arriba (R.sk7: hombro → codo → muñeca → mano, para leerlo con los dedos) */
    brazoLeido: [0, 0, 1, 0].map((s, i) => P4(YUN({ ...ML, capa: i / 4, hx: 1, hy: 2 + s, brazoDelante: true, palma: true, bC: { el: [6, 2], ha: [12, 2] }, bL: { el: [3, 5], ha: [6, 5] }, ojos: ['neutro', 'neutro', 'parpadeo', 'neutro'][i] }))),
    /* SUBE (bucle, avanza como andar): cuesta arriba, echado hacia delante, sin hablar */
    sube: T.andar.map((f, i) => P4({ ...f, ...ML, dx: 1, dy: (f.dy || 0) + 1, hx: 2, hy: 2, bC: { el: [1, 6], ha: [3, 10] }, bL: { el: [2, 5], ha: [4, 9] }, ojos: i === 5 ? 'parpadeo' : 'neutro' })),
    /* PLANTA (bucle): de pie ante la rueda, abierto de piernas y de brazos: «No.» */
    planta: [0, 0, 1, 0].map((s, i) => P4({ capa: i / 4, hy: s, cerca: [[17, 48], [14, 57], 'plano'], lejos: [[28, 47], [31, 56], 'plano'], bC: { el: [-5, 1], ha: [-10, 0], esp: -160 }, bL: { el: [6, 0], ha: [11, -1] }, ojos: 'sarcasmo' })),
    /* CORRE (bucle, avanza como correr): corriendo con Ganga echada atrás, en cabeza de la persecución */
    corre: T.correr.map(f => P4({ ...f, bC: { el: f.bC.el, ha: f.bC.ha, esp: 140 }, ojos: 'sarcasmo' })),
    /* FRENA EN SECO (una): clava los talones, levanta polvo y se queda tan ancho */
    frenaSeco: [{ dx: -1, hx: -1, cerca: [[27, 48], [32, 57], 'plano'], lejos: [[20, 46], [16, 54], 'punta'], bC: { el: [-3, 3], ha: [-7, 4], esp: 160 }, bL: { el: [5, 0], ha: [9, -3] }, vuelo: .6, ojos: 'alarma' },
      { dx: -2, hx: -2, dy: 2, cerca: [[29, 50], [35, 57], 'plano'], lejos: [[21, 49], [18, 56], 'plano'], bC: { el: [-4, 1], ha: [-8, 0], esp: 170 }, bL: { el: [5, -2], ha: [9, -6] }, vuelo: .3, fx: ['polvo'], polvo: [[34, 57], [29, 56]], ojos: 'alarma' },
      { dx: -2, hx: -2, dy: 2, cerca: [[29, 50], [35, 57], 'plano'], lejos: [[21, 49], [18, 56], 'plano'], bC: { el: [-4, 1], ha: [-8, 0], esp: 170 }, bL: { el: [5, -2], ha: [9, -6] }, vuelo: -.2, fx: ['polvo'], polvo: [[38, 55], [33, 54]], ojos: 'alarma' },
      { dx: -1, hx: -1, dy: 1, cerca: [[27, 49], [31, 57], 'plano'], lejos: [[22, 48], [20, 56], 'plano'], bC: { el: [-2, 4], ha: [-4, 7], esp: -150 }, bL: { el: [4, 3], ha: [7, 1] }, vuelo: -.35, ojos: 'sarcasmo' },
      { bC: { el: [1, 5], ha: [3, 9], esp: -80 }, vuelo: -.2, ojos: 'sarcasmo' }, { bC: { el: [1, 5], ha: [3, 9], esp: -80 }, ojos: 'sarcasmo' }].map((f, i) => P4({ capa: i / 6, ...f })),
    /* CALA LA OLLA (una): de puntillas, engancha con la curva de Ganga el borde de la olla y tira hacia abajo con las dos manos (R.punta: el gancho) */
    calaOlla: I4([[0, { ...AB, bC: { el: [3, 3], ha: [7, 4], esp: 35 }, ojos: 'sarcasmo' }],
      [.35, { dy: -1, hx: 1, hy: -1, cerca: [[21, 47], [20, 56], 'punta'], lejos: [[27, 46], [28, 55], 'punta'], brazoDelante: true, bC: { el: [1, -6], ha: [3, -12], esp: 72 }, bL: { el: [2, -5], ha: [3, -10] }, doblez0: .6, ojos: 'sarcasmo' }],
      [.55, { dy: -1, hx: 1, hy: -1, cerca: [[21, 47], [20, 56], 'punta'], lejos: [[27, 46], [28, 55], 'punta'], brazoDelante: true, bC: { el: [1, -6], ha: [3, -12], esp: 84 }, bL: { el: [2, -5], ha: [3, -10] }, doblez0: .6, ojos: 'alarma' }],
      [.8, { dy: 3, dx: 1, cerca: [[22, 50], [19, 57], 'plano'], lejos: [[30, 49], [33, 56], 'plano'], brazoDelante: true, ...dos([28, 30], 30, 1, 3), doblez0: .6, ojos: 'alarma' }],
      [1, { dy: 3, dx: 1, cerca: [[22, 50], [19, 57], 'plano'], lejos: [[30, 49], [33, 56], 'plano'], brazoDelante: true, ...dos([28, 31], 28, 1, 3), doblez0: .6, ojos: 'sarcasmo' }]], 10),
    /* SEÑALA A PLIEGO (bucle): el índice izquierdo por delante: «¿Traéis la orden por escrito?» */
    senalaPliego: [0, 0, 0, 1].map((s, i) => P4({ capa: i / 4, hx: 1, hy: s, indiceL: true, bC: { el: [0, 6], ha: [1, 11], esp: -110 }, bL: { el: [6, -1], ha: [12, -2] }, ojos: i === 2 ? 'parpadeo' : 'sarcasmo' })),
    /* EMPUJA LA FILA (una): un dedo en el pecho del primero (R.manoI: el dedo, a 80 cm del suelo) */
    empujaFila: I4([[0, { indiceL: true, bL: { el: [3, 5], ha: [5, 8] }, ojos: 'sarcasmo' }], [.5, { indiceL: true, hx: 1, hy: 1, bL: { el: [6, 3], ha: [12, 5] }, ojos: 'sarcasmo' }],
      [.75, { indiceL: true, dx: 1, hx: 2, hy: 1, cerca: [[19, 48], [17, 57], 'plano'], lejos: [[27, 47], [29, 56], 'plano'], bL: { el: [6, 3], ha: [13, 5] }, ojos: 'sarcasmo' }],
      [1, { indiceL: true, dx: 1, hx: 2, hy: 1, cerca: [[19, 48], [17, 57], 'plano'], lejos: [[27, 47], [29, 56], 'plano'], bL: { el: [6, 3], ha: [13, 5] }, ojos: 'sarcasmo' }]], 8),
    /* TENTETIESO (una): el mazazo; se va al suelo de espaldas, tieso como un palo, rebota y vuelve, pasándose un poco */
    tentetieso: [[0, 'dolor', ['impacto']], [12, 'alarma'], [32, 'alarma'], [60, 'alarma'], [86, 'dolor'], [90, 'parpadeo', ['estrellas'], 1], [88, 'parpadeo', ['estrellas'], 0], [66, 'alarma'],
      [38, 'alarma'], [10, 'alarma'], [-12, 'alarma'], [6, 'sarcasmo'], [-3, 'sarcasmo'], [0, 'sarcasmo']].map(([a, oj, fx, es], i) => P4(GIRA({ ...DE_PIE_RIGIDO, capa: i / 14, ojos: oj, fx, estrellas: es }, a, a < 0 ? [25, 60] : [20, 60]))),
    /* GANGA CRUZADA (bucle): aguanta el abrazo del ogro con Ganga cruzada contra el pecho, de puntillas; no se dobla (SITIO.pecho) */
    gangaCruzada: [0, 1, 0, -1].map((s, i) => P4({ capa: i / 4, dx: s, dy: -1, cerca: [[21, 47], [20, 56], 'punta'], lejos: [[26, 46], [27, 55], 'punta'], brazoDelante: true, ...dos([26, 29], 62, 0, -1),
      fx: i === 2 ? ['sudor'] : [], ojos: i % 2 ? 'alarma' : 'dolor' })),
    /* BLANCO (una): ante el cañón se queda blanco (de verdad: la capa, la túnica y las botas pierden el color), tieso y sudando */
    blanco: [0, .5, 1, 1, 1, 1].map((k, i) => P4({ capa: i / 6, hx: [0, 0, 0, 1, 0, -1][i], sk7palido: k, cerca: [[20, 48], [20, 57], 'plano'], lejos: [[24, 47], [24, 56], 'plano'],
      bC: { el: [0, 6], ha: [1, 11], esp: -96 }, bL: { el: [1, 6], ha: [1, 11] }, fx: i >= 2 ? ['sudor'] : [], ojos: 'alarma' })),
    /* BORDE (una): llega al borde y se asoma: se dobla y mira abajo */
    borde: I4([[0, { bC: { el: [0, 6], ha: [1, 11], esp: -100 }, ojos: 'neutro' }],
      [1, { dy: 2, dx: 1, hx: 3, hy: 3, cerca: [[22, 50], [20, 57], 'plano'], lejos: [[28, 49], [29, 56], 'plano'], bC: { el: [1, 6], ha: [2, 10], esp: -80 }, bL: { el: [3, 5], ha: [6, 7] }, ojos: 'neutro' }]], 8),
    /* ALZA GANGA (una): la levanta delante de la cara, la mira y luego mira abajo, a Brann */
    alzaGanga: I4([[0, { bC: { el: [0, 6], ha: [1, 11], esp: -100 }, ojos: 'neutro' }], [.5, { hx: 1, hy: -1, bC: { el: [4, 0], ha: [8, -4], esp: 92 }, ojos: 'neutro' }],
      [.8, { hx: 2, bC: { el: [4, 0], ha: [8, -4], esp: 95 }, ojos: 'triste' }], [1, { hx: 3, hy: 2, bC: { el: [4, 1], ha: [8, -3], esp: 95 }, ojos: 'neutro' }]], 8),
    /* SUELTA (una): abre la mano y Ganga cae: de pomo, se vuelca y queda tendida en el suelo delante (la pinta el cuadro siempre: SITIO.ganga) */
    suelta: [[24.5, 22, 95], [24.5, 26, 95], [24, 33, 92], [24, 42, 88], [24, 52, 80], [24, 57, 45], [22, 58, 10], [22, 58, 2]].map((G, i) => P4({ capa: i / 8, hx: 3, hy: 2,
      bC: i < 4 ? { el: [4, 1], ha: [8, -3], tip: null } : { el: [2, 5], ha: [3, 9], tip: null }, sk7suelta: G, fx: i === 6 ? ['chispa'] : [], chispa: [24, 56], ojos: i < 2 ? 'neutro' : 'sarcasmo' })),
    /* AGARRA (una): se tira al suelo y agarra a Brann con las dos manos por la muñeca, por debajo del borde (SITIO.manos; el borde: SITIO.borde) */
    agarra: [P4({ ...SQ, dy: 8, bC: { el: [5, 2], ha: [10, 3], ...SINE }, bL: { el: [5, 1], ha: [10, 2] }, ojos: 'alarma' }),
      P4(GIRA({ cerca: [[18, 49], [13, 56], 'punta'], lejos: [[24, 48], [21, 55], 'punta'], bC: { el: [3, -5], ha: [6, -10], ...SINE }, bL: { el: [4, -5], ha: [8, -10] }, ojos: 'alarma', vuelo: .4 }, -45, [22, 60])),
      PRONO({ ...BRZ([40, 58], [42, 57]), lejos: LEJ0, cerca: CER0 }, { ojos: 'alarma', fx: ['polvo'], polvo: [[24, 57]] }),
      PRONO({ ...BRZ([37, 64], [39, 63]), lejos: LEJ0, cerca: CER0 }, { ojos: 'alarma' }),
      PRONO({ ...BRZ([35, 69], [37, 68]), lejos: LEJ0, cerca: CER0 }, { ojos: 'alarma', fx: ['chispa'], chispa: [35, 68] }),
      ...[0, 1, 2, 3, 4].map(i => PRONO({ ...BRZ([35, 69], [37, 68]), lejos: LEJ0, cerca: CER0 }, { ojos: i === 2 ? 'dolor' : 'alarma', fx: i === 3 ? ['sudor'] : [] }))],
    /* RESBALA HACIA EL BORDE (una): Brann tira; se desliza 8 cm, las manos más hondas, las botas buscan dónde agarrarse */
    resbalaBorde: [0, 0, 1, 1, 2, 2, 3, 3].map((d, i) => PRONO({ ...BRZ([35, 69 + (d > 1 ? 1 : 0)], [37, 68 + (d > 1 ? 1 : 0)]), lejos: i % 2 ? [[4, 55], [-3, 53], [-12, 56], 'atras'] : LEJ0, cerca: CER0 },
      { dx: d, ojos: i % 3 === 2 ? 'dolor' : 'alarma', fx: i % 2 ? ['polvo'] : [], polvo: [[-15, 57]] })),
    /* APOYA LA PIERNA (una): la derecha se dobla atrás y planta la bota contra el marco (SITIO.pie: 85 cm detrás, 21 de alto): tssss */
    apoyaPierna: [0, .2, .45, .7, 1, 1, 1, 1].map((k, i) => PRONO({ ...BRZ([35, 70], [37, 69]), lejos: LEJ0,
      cerca: [[5, 56], [r(-4 + 2 * k), r(58 - 8 * k)], [r(-13 + 2 * k), r(58 - 6 * k)], 'atras'] }, { dx: 3, ojos: i >= 5 ? 'dolor' : 'alarma', fx: i >= 6 ? ['sudor'] : [] })),
    /* EL CRAC (una): el respingo (la chispa en la bota), el dolor y luego, de pronto, nada */
    crac: [[0, 'dolor'], [1, 'dolor', ['chispa']], [1, 'dolor', ['impacto']], [0, 'alarma'], [0, 'alarma'], [0, 'neutro']].map(([a, oj, fx]) => PRONO({ ...BRZ([35, 70 - a], [37, 69 - a], a), lejos: LEJ0, cerca: CERM },
      { dx: 3, ojos: oj, fx: fx || [], chispa: [-12, 50] })),
    /* PALANCA (una): la pierna negra entera contra el marco, estira y tira: los hombros suben y las manos (y Brann) salen del hueco */
    palanca: Array.from({ length: 10 }, (_, i) => { const k = i / 9, e = k * k * (3 - 2 * k);
      return PRONO({ ...BRZ([r(35 - 4 * e), r(70 - 14 * e)], [r(37 - 4 * e), r(69 - 14 * e)], r(5 * e)), lejos: LEJ0, cerca: [[5, 56], [r(-2 - 2 * e), r(50 + 3 * e)], [-11, 52], 'atras'], cab: [0, -r(2 * e)] },
        { dx: 3, ojos: i < 3 ? 'dolor' : i < 8 ? 'alarma' : 'sarcasmo', fx: i % 3 === 1 ? ['sudor'] : [] }); }),
    /* TIRA DE RODILLAS (bucle; segunda vuelta): clavado de rodillas en el borde, echado hacia delante, los dos brazos abajo; tiembla del peso */
    tiraRodillas: [0, 1, 0, 2, 1, 0].map((s, i) => P4(GIRA({ ...ML, capa: i / 6, vuelo: .1, dy: 10, dx: s > 1 ? 1 : 0, hx: 1, hy: s ? 1 : 0, cerca: [[27, 57], [17, 57], 'atras'], lejos: [[31, 56], [21, 56], 'atras'], brazoDelante: true,
      bC: { el: [9, 4 + (s > 0 ? 1 : 0)], ha: [19, 8 + s] }, bL: { el: [5, 6], ha: [11, 11 + s] }, ojos: i % 3 === 2 ? 'alarma' : 'dolor' }, -30, [22, 60]))),
    /* EL TIRÓN (una; segunda vuelta): las dos botas contra la jamba, el cuerpo echado atrás: de encogido a estirado, tirando con todo */
    tugMarco: Array.from({ length: 12 }, (_, i) => { const k = i / 11, e = k * k * (3 - 2 * k), tm = i % 2;
      return P4(GIRA({ ...ML, capa: i / 12, dy: r(9 * (1 - e)), hx: 1, hy: tm, cerca: [[r(30 - 5 * e), r(50 - 2 * e)], [29, 57], 'plano'], lejos: [[r(34 - 5 * e), r(49 - 2 * e)], [33, 56], 'plano'], brazoDelante: true,
        bC: { el: [8, 4], ha: [r(17 - e), r(9 + 4 * e)] }, bL: { el: [4, 6], ha: [r(7 + e), r(12 + 3 * e)] }, ojos: i > 9 ? 'alarma' : 'dolor' }, 14 + 34 * e, [32, 60])); }),
    /* CAE DE ESPALDAS (una): tirando, se le va el cuerpo atrás y cae boca arriba (acaba como tumbado) */
    caeEspalda: [-12, -4, 8, 26, 50, 74, 90, 90].map((a, i) => P4(GIRA({ ...ML, dy: 6, capa: i / 8, cerca: [[25, 50], [24, 57], 'plano'], lejos: [[29, 49], [29, 56], 'plano'], brazoDelante: true,
      bC: { el: [5, 0], ha: [10, -2] }, bL: { el: [5, -1], ha: [10, -3] }, vuelo: i > 2 ? -.4 : 0, ojos: i < 4 ? 'alarma' : i < 6 ? 'dolor' : 'parpadeo' }, a, [20, 60]))),
    /* TUMBADO (bucle): boca arriba en la pasarela, resoplando, mirando arriba */
    tumbado: [0, 1, 1, 0].map((b, i) => P4(GIRA({ ...ML, dy: b, capa: i / 4, cerca: [[31, 48], [23, 57], 'plano'], lejos: [[26, 47], [27, 57], 'plano'], brazoDelante: true,
      bC: { el: [-3, 4], ha: [-6, 8] }, bL: { el: [4, 4], ha: [8, 6] }, ojos: i === 2 ? 'parpadeo' : 'arriba' }, 90, [20, 60]))),
    /* FIRMA EL RECIBO (bucle): con la pluma en el cuaderno que le sujeta Brann (R.mano: el plumín) */
    firmaRecibo: (T.firma || T.reposo).map((f, i) => ({ ...f, hy: (f.hy || 0) + 1, ojos: i === 3 ? 'parpadeo' : 'neutro' })),
    /* RÍE (bucle): los hombros botan, la cabeza atrás, una mano en la tripa */
    rie: [0, 1, 0, 1, 0, 1].map((s, i) => P4({ ...ML, capa: i / 6, hombros: s, hx: -1, hy: s - 1, bC: { el: [0, 6], ha: [2, 10] }, bL: { el: [3, 6], ha: [6, 8] }, ojos: i === 4 ? 'parpadeo' : 'risa' })),
    /* BOLSAS AL HOMBRO (una): las coge del cinto, se las echa por encima del hombro y quedan a la espalda */
    bolsasHombro: I4([[0, { ...ML, bL: { el: [3, 6], ha: [6, 10] }, sk7bolsa: 'mano', ojos: 'sarcasmo' }], [.4, { ...ML, hx: -1, bL: { el: [4, -2], ha: [5, -8] }, sk7bolsa: 'mano', ojos: 'sarcasmo' }],
      [.7, { ...ML, hx: -1, bL: { el: [1, -4], ha: [-4, -6] }, sk7bolsa: 'mano', ojos: 'sarcasmo' }], [1, { ...ML, bL: { el: [0, 6], ha: [1, 10] }, sk7bolsa: 'hombro', ojos: 'sarcasmo' }]], 8),
    /* PIE EN EL TARRO (bucle): el pie bueno (el izquierdo) dentro del tarro, a 30 cm (SITIO.pie); el negro, en la piedra; la mano al borde del tarro */
    pieTarro: [0, 0, 1, 0].map((s, i) => P4({ ...ML, capa: i / 4, dx: 1, hx: 1, hy: s, cerca: [[19, 48], [17, 57], 'plano'], lejos: [[31, 40], [35, 47], 'plano'],
      bC: { el: [0, 6], ha: [1, 11] }, bL: { el: [5, -1], ha: [10, -3] }, ojos: ['neutro', 'neutro', 'parpadeo', 'triste'][i] })),
    /* SE LE ESCURRE LA MANO (una): colgado de la derecha (R.mano, la que agarra Pim), las piernas al aire; desde el cuadro 6 la mano resbala y cae (el cuerpo baja 70 cm dentro del cuadro) */
    manoEscurre: [0, 0, 0, 0, 0, 0, 2, 5, 9, 14, 20, 27].map((d, i) => P4({ ...ML, capa: i / 12, dy: d, bajoSuelo: true, vuelo: d ? -.3 : 0, cerca: [[21, 49 + d], [21, 58 + d], 'punta'], lejos: [[25, 48 + d], [26, 57 + d], 'punta'],
      bC: { el: [2, -6], ha: [4, -12] }, bL: { el: [5, -2], ha: [9, -5] }, ojos: ['neutro', 'neutro', 'parpadeo', 'neutro', 'triste', 'triste', 'alarma', 'alarma', 'arriba', 'arriba', 'arriba', 'arriba'][i] })),
    /* CAE (bucle): sin aspavientos, boca arriba, mirando arriba; la capa sube (girado en el aire; no toca el suelo) */
    cae: [75, 77, 76, 74].map((a, i) => P4(GIRA({ capa: i / 4, vuelo: -.6, cerca: [[21, 48], [22, 57], 'punta'], lejos: [[26, 47], [28, 55], 'punta'], bC: { el: [-2, -4], ha: [-3, -9], esp: 150 }, bL: { el: [4, -3], ha: [7, -7] },
      ojos: i === 2 ? 'parpadeo' : 'arriba' }, a, [22, 40], false))),
    /* CAE DE ESPALDAS A CÁMARA (bucle): visto por detrás, pequeño, que se aleja; se mece un poco (girado en el aire) */
    caeDeEspaldas: [0, 4, 0, -4].map((a, i) => GIRA({ deEspaldas: true, capa: i / 4, bob: i % 2 }, a, [22, 35], false)),
    /* ATERRIZA (una): cae de pie, se agacha del golpe (polvo) y se levanta tan ancho */
    aterriza: [{ cerca: [[21, 47], [21, 56], 'punta'], lejos: [[25, 46], [26, 55], 'punta'], bC: { el: [-2, -4], ha: [-3, -9], esp: 120 }, bL: { el: [4, -4], ha: [7, -8] }, vuelo: -.5, ojos: 'alarma' },
      { ...SQ, manosLibres: false, bC: { el: [-4, 2], ha: [-8, 2], esp: -150 }, bL: { el: [5, 1], ha: [9, 0] }, fx: ['polvo'], polvo: [[12, 57], [32, 57]], ojos: 'dolor' },
      { ...SQ, manosLibres: false, dy: 13, bC: { el: [-4, 2], ha: [-8, 2], esp: -150 }, bL: { el: [5, 1], ha: [9, 0] }, fx: ['polvo'], polvo: [[9, 56], [35, 56]], ojos: 'alarma' },
      { dy: 9, cerca: [[26, 50], [22, 57], 'plano'], lejos: [[31, 49], [28, 56], 'plano'], bC: { el: [-3, 3], ha: [-6, 5], esp: -140 }, bL: { el: [4, 2], ha: [8, 2] }, ojos: 'alarma' },
      { dy: 5, cerca: [[24, 49], [21, 57], 'plano'], lejos: [[28, 48], [27, 56], 'plano'], bC: { el: [-1, 5], ha: [-2, 9], esp: -120 }, bL: { el: [3, 4], ha: [6, 5] }, ojos: 'neutro' },
      { dy: 2, bC: { el: [0, 6], ha: [1, 10], esp: -110 }, ojos: 'neutro' }, { bC: { el: [0, 6], ha: [1, 11], esp: -105 }, ojos: 'sarcasmo' }, { bC: { el: [0, 6], ha: [1, 11], esp: -105 }, ojos: 'parpadeo' }].map((f, i) => P4({ capa: i / 8, ...f })) });
  SKI_ANIM_34.miraManoSentadaRueda = SKI_ANIM_34.miraManoRueda;   /* alias */
  Object.assign(SKI_ANIM_T_34, { desenvaina: .09, discurso: .16, bolsaMano: .3, pesa: .12, levantado: .1, sentadoRueda: .5, miraManoRueda: .45, miraManoSentadaRueda: .45, bajaYunques: .15, daEspada: .14,
    sentadoYunque: .5, tiembla: .05, tiemblaSentado: .05, hombro: .6, brazoLeido: .5, sube: .14, planta: .35, corre: .08, frenaSeco: .07, calaOlla: .1, senalaPliego: .3, empujaFila: .1, tentetieso: .07,
    gangaCruzada: .08, blanco: .12, borde: .14, alzaGanga: .15, suelta: .09, agarra: .07, resbalaBorde: .1, apoyaPierna: .1, crac: .09, palanca: .14, caeEspalda: .08, tiraRodillas: .09, tugMarco: .13, tumbado: .6, firmaRecibo: .2,
    rie: .09, bolsasHombro: .12, pieTarro: .4, manoEscurre: .11, cae: .2, caeDeEspaldas: .3, aterriza: .08 });
  SKI.UNA.push('desenvaina', 'daEspada', 'frenaSeco', 'calaOlla', 'empujaFila', 'tentetieso', 'blanco', 'borde', 'alzaGanga', 'suelta', 'agarra', 'resbalaBorde', 'apoyaPierna', 'crac', 'palanca', 'tugMarco',
    'caeEspalda', 'bolsasHombro', 'manoEscurre', 'aterriza');
  SKI.SENTADO.push('sentadoRueda', 'miraManoRueda', 'miraManoSentadaRueda', 'sentadoYunque', 'tiemblaSentado', 'hombro', 'brazoLeido');
  Object.assign(SKI.AVANCE.tres4, { bajaYunques: 3.25, sube: 3.25, corre: 6.5 });
  /* sitios (px desde su x y su suelo: [delante, arriba]) */
  Object.assign(SKI.SITIO, { levantado: { cintura: [1, 24] }, sentadoRueda: { asiento: [-1, 0] }, miraManoRueda: { asiento: [-1, 0] }, sentadoYunque: { asiento: [-2, 10] }, tiemblaSentado: { asiento: [-2, 10] },
    hombro: { asiento: [-2, 10], hombro: [-6, 23] }, brazoLeido: { asiento: [-2, 10] }, gangaCruzada: { pecho: [1, 33] }, suelta: { ganga: [0, 2] }, agarra: { borde: [10, 0] },
    resbalaBorde: { borde: [10, 0] }, apoyaPierna: { borde: [10, 0] }, crac: { borde: [10, 0] }, palanca: { borde: [10, 0] } }); }

/* =====================================================================
   SKI EN EL MUNDO · ski7SK y sus ayudas
   ===================================================================== */
/* el cuadro que pinta skiSK (la misma cuenta) → { anim, i } */
function sk7CuadroSK(t, o) {
  const A = SKI.ANIM.tres4, an0 = o.anim === 'guardia' && o.u !== undefined && A.guardiaLenta ? 'guardiaLenta' : o.anim, anim = A[an0] ? an0 : 'reposo', L = A[anim], T = SKI.ANIM_T.tres4[anim] * (o.lento || 1), n = L.length;
  const una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SKI_SK.includes(anim) || (SKI.UNA || []).includes(anim)));
  let i = o.i ?? (o.u !== undefined && (SKI.FASE || []).includes(anim) ? Math.round(Math.max(0, Math.min(1, o.u)) * (n - 1)) : Math.floor(Math.max(0, t - (o.t0 || 0)) / T)); i = una ? Math.min(Math.max(0, i), n - 1) : ((i % n) + n) % n;
  return { anim, i }; }
function sk7RejillaSK(anim, i) { return elencoCanvas('ski4', { vista: 'tres4', anim, i }).grid; }
/* [cm hacia delante, cm de alto] de un anclaje del cuadro i */
function sk7AnclaSK(anim, i, que) { const St = SKI.SITIO[anim] && SKI.SITIO[anim][que]; if (St) return [St[0] * SK7_CM_SK, St[1] * SK7_CM_SK];
  const G = sk7RejillaSK(anim, i), A = G.sk7A || {};
  const p =A[que] || (que === 'mano' ? G.mano : que === 'manoI' ? G.manoI && [G.manoI[0], G.manoI[1] + 1] : que === 'hombroD' ? G.hombroC : que === 'punta' ? G.punta : null);
  return p ? [(p[0] - 22) * SK7_CM_SK, (60 - p[1]) * SK7_CM_SK] : null; }
function sk7PonSK(anim, i, que, punto, dir = 1) { const a = sk7AnclaSK(anim, i, que) || [0, 0]; return { x: punto[0] - dir * a[0], y: (punto[1] || 0) - a[1] }; }
function sk7BordeSK(xBorde, dir = 1, anim = 'agarra', i = 5) { const b = sk7AnclaSK(anim, i, 'borde'), x = xBorde - dir * b[0], m = sk7AnclaSK(anim, i, 'manos'), p = sk7AnclaSK('apoyaPierna', 7, 'pie');
  return { x, manos: [x + dir * m[0], m[1]], pie: [x + dir * p[0], p[1]] }; }
/* volutas de humo que suben de una línea de puntos del mundo ([x, alto, z]) */
function sk7HumoSK(put_, t, pts, z, o = {}) {
  const a = o.a ?? 1; if (!(a > 0) || !pts || pts.length < 2 || typeof CAM === 'undefined' || z - CAM.z < 15) return;
  put_(o.zs ?? z - .35, () => { const cell = pxCell('ski4', z, o.k ?? 1), n = Math.round(6 + 4 * a); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let j = 0; j < n; j++) { const h = Math.sin(j * 91.7) * 43758.5453, s = h - Math.floor(h), u = (t * (.45 + .2 * s) + j / n) % 1, f = s * (pts.length - 1), k0 = Math.min(pts.length - 2, Math.floor(f)), e = f - k0;
      const A = pts[k0], B = pts[k0 + 1], P = pxFoot(A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e, z), sz = Math.max(1, Math.round(cell * (1 + 2.2 * u)));
      const px = Math.round(P[0] + Math.sin(u * 5 + j * 1.7) * cell * (1 + 3 * u)), py = Math.round(P[1] - u * 26 * cell);
      ctx.globalAlpha = a * (u < .15 ? u / .15 : 1 - u) * .42; ctx.fillStyle = u < .4 ? 'rgb(176,172,170)' : 'rgb(128,124,128)'; ctx.fillRect(px - (sz >> 1), py - (sz >> 1), sz, sz); }
    ctx.restore(); T0(); }); }
/* Ganga suelta: se hornea una vez por ángulo (32 pasos) y templada o no */
const SK7_GANGA_SK = new Map();
function sk7GangaLzSK(q, tpl) { const key = q + (tpl ? 't' : ''); if (SK7_GANGA_SK.has(key)) return SK7_GANGA_SK.get(key);
  const c = skiGrande(() => { const g = skiBlank(), a = q / 32 * Math.PI * 2, ha = [22, 30], pr = SK7_EST_SK.templada; SK7_EST_SK.templada = tpl;
    try { skiGanga(g, ha, [Math.round(ha[0] + .5 + 27 * Math.cos(a)), Math.round(ha[1] + 1 - 27 * Math.sin(a))], { lazo: .3, viento: -1 }); } finally { SK7_EST_SK.templada = pr; }
    const o = skiOutline(g), w = SKI_W, h = SKI_H, cv = mk(w, h), x = cv.getContext('2d'), im = x.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const col = REP_PAL_SKI_SK[o[y][i]]; if (!col) continue; const k = (y * w + i) * 4; im.data[k] = col[0]; im.data[k + 1] = col[1]; im.data[k + 2] = col[2]; im.data[k + 3] = 255; }
    x.putImageData(im, 0, 0); cv.hx = SKI_OX + ha[0] + .5; cv.hy = SKI_OY + ha[1] + 1; return cv; });
  SK7_GANGA_SK.set(key, c); return c; }
function sk7GangaSK(put_, t, x, y, z, o = {}) {
  const dir = o.dir === -1 ? -1 : 1, ang = o.ang || 0, q = ((Math.round(ang / 360 * 32) % 32) + 32) % 32, cm = SK7_CM_SK * (o.k ?? 1), a = ang * Math.PI / 180;
  if (typeof CAM !== 'undefined' && z - CAM.z >= 15) put_(o.zs ?? z - .3, () => { const c = sk7GangaLzSK(q, !!o.templada), cell = pxCell('ski4', z, o.k ?? 1), P = pxFoot(x, y, z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(P[0]), Math.round(P[1])); ctx.scale(dir, 1);
    ctx.drawImage(c, 0, 0, c.width, c.height, -c.hx * cell, -c.hy * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); });
  return { puno: [x, y, z], punta: [x + dir * 27 * cm * Math.cos(a), y + 27 * cm * Math.sin(a), z] }; }
/* SKI de este capítulo */
function ski7SK(put_, t, x, z, o = {}) {
  const E = o.estado === false || typeof skiEstadoSK !== 'function' ? {} : skiEstadoSK(t), q = { ...E, ...o }, P = [].concat(q.parches || []).filter(p => !/^sk7/.test(p));
  const nb = Math.min(2, Math.max(0, Math.round(q.bolsas || 0))), alH = q.bolsasHombro ?? (typeof SKTAR !== 'undefined' && SKTAR.bolsas !== undefined && t >= SKTAR.bolsas);
  if (nb) P.push('sk7b' + nb); if (nb && alH) P.push('sk7bh'); if (q.templada) P.push('sk7tpl');
  q.parches = P; q.grande = true;
  const R = skiSK(put_, t, x, z, q), { anim, i } = sk7CuadroSK(t, q), dir = q.dir === -1 ? -1 : 1, cm = SKI.cell * (q.k ?? 1), y = q.y ?? 0, G = sk7RejillaSK(anim, i), A = G.sk7A || {};
  const M = p => [x + dir * (p[0] - 22) * cm, y + (60 - p[1]) * cm, z];
  R.sk7 = {}; for (const k in A) if (Array.isArray(A[k]) && k !== 'ganga') R.sk7[k] = M(A[k]);
  if (!R.mano && G.mano) R.mano = M(G.mano); if (!R.manoI && G.manoI) R.manoI = M([G.manoI[0], G.manoI[1] + 1]); if (!R.hombroD && G.hombroC) R.hombroD = M(G.hombroC);
  if (A.ganga) { R.ganga = { puno: M(A.ganga), ang: A.ganga[2] }; }
  /* la pierna humea: de la cadera al pie */
  if (q.humea > 0 && R.sk7.cadera && R.sk7.rodilla && R.sk7.tobillo) sk7HumoSK(put_, t, [R.sk7.cadera, R.sk7.rodilla, R.sk7.tobillo, R.sk7.pie || R.sk7.tobillo], z, { a: q.humea * (q.a ?? 1), k: q.k, zs: (q.zs ?? z - .3) - .06 });
  /* Ganga templada: un destello que recorre el filo cuando se mueve (cada 1,8 s, y siempre en desenvaina) */
  if (q.templada && q.espada === 'ganga' && R.mano && R.punta && typeof CAM !== 'undefined' && z - CAM.z >= 15) {
    const per = anim === 'desenvaina' ? .9 : 1.8, u = ((t + x * .0007) % per) / .36;
    if (u < 1) { const Mn = R.mano, Pn = R.punta, e = u * u * (3 - 2 * u), wx = Mn[0] + (Pn[0] - Mn[0]) * (.2 + .8 * e), wy = Mn[1] + (Pn[1] - Mn[1]) * (.2 + .8 * e);
      put_((q.zs ?? z - .3) - .07, () => { const cell = pxCell('ski4', z, q.k ?? 1), Pp = pxFoot(wx, wy, z), s = Math.max(1, Math.round(cell)), L = Math.round(cell * (2 + 2 * Math.sin(u * Math.PI)));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = (q.a ?? 1) * Math.sin(u * Math.PI); ctx.fillStyle = '#e6f4ff';
        ctx.fillRect(Math.round(Pp[0]) - L, Math.round(Pp[1]) - (s >> 1), 2 * L + s, s); ctx.fillRect(Math.round(Pp[0]) - (s >> 1), Math.round(Pp[1]) - L, s, 2 * L + s);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(Pp[0]) - s, Math.round(Pp[1]) - s, 2 * s, 2 * s); ctx.restore(); T0(); }); } }
  return R; }

/* =====================================================================
   BRUSCA · comeMandil, enTarro, saltaTarro (y el mandil en la boca)
   ===================================================================== */
Object.assign(REP_PAL_BRUSCA_SK, { 'λ': [128, 82, 48], 'μ': [86, 54, 32], 'ν': [168, 116, 70], 'ξ': [176, 176, 186] });
{ const B6 = L => L.map(q => ({ pose4: 'c5', agua: 0, ...q })), come = (key, n0) => [.12, .28, .45, .62, .8, 1].map((k, i) => ({ [key]: k, masca: (i + 1) % 4, ...(i === 3 ? { expr: 'parpadeo' } : {}), ...(n0 || {}) }));
  Object.assign(REP_ANIM_SK.brusca, {
    /* COME MANDIL (una): tira del mandil de un Tizne, arranca un trozo y se lo come (R.boca) */
    comeMandil: B6([{ cab: [3, 0], giro: -.05 }, { cab: [6, 1], giro: 0, abre: 1 }, { cab: [7, 1], giro: 0, aprieta: 1, mandil: 0 }, { cab: [5, 0], giro: -.1, recula: .4, aprieta: 1, mandil: 0 },
      { cab: [4, -1], giro: -.1, recula: .2, mandil: 0 }, ...come('mandil')]),
    /* EN EL TARRO (una): dentro del tarro, comiéndose la etiqueta a pequeños bocados */
    enTarro: B6([{ cab: [2, -2], giro: -.3, abre: 1 }, { cab: [3, -3], giro: -.35, aprieta: 1, etq: 0 }, { cab: [1, -1], giro: -.2, etq: .1, masca: 1 }, { etq: .22, masca: 2 }, { etq: .36, masca: 3, expr: 'parpadeo' },
      { etq: .5, masca: 0 }, { etq: .64, masca: 1 }, { etq: .78, masca: 2 }, { etq: .9, masca: 3 }, { masca: 0 }]),
    /* SALTA DEL TARRO (una): se encoge, salta y cae, con media etiqueta en la boca (la escena la mueve: el salto es suyo) */
    saltaTarro: B6([{ dy: 2, recula: .5, cab: [0, 2], giro: .1, etq: .5 }, { dy: 1, recula: .2, cab: [2, -2], giro: -.3, etq: .5, fase: .1 }, { dy: -3, cab: [4, -5], giro: -.5, etq: .5, echada: 1 },
      { dy: -3, cab: [4, -3], giro: -.3, etq: .5, echada: 1 }, { dy: 1, cab: [2, 1], giro: .1, etq: .5, fase: .8, polvo: .2 }, { cab: [1, 0], etq: .5, masca: 1 }]) });
  Object.assign(REP_ANIM_T_SK.brusca, { comeMandil: .13, enTarro: .16, saltaTarro: .08 });
  REP_UNA_SK.brusca = REP_UNA_SK.brusca.concat(['comeMandil', 'enTarro', 'saltaTarro']);
  REP_CAP5_SK.brusca.push('comeMandil', 'enTarro', 'saltaTarro');
  /* el trozo de mandil en la boca: cuero con una hebilla, que se acorta al masticar */
  const f0 = ELENCO.brusca.frame;
  ELENCO.brusca.frame = function (o = {}) { const g = f0.call(this, o), L = o.anim && REP_ANIM_SK.brusca[o.anim], F = L ? L[Math.max(0, Math.min(L.length - 1, o.i || 0))] : null;
    if (!F || F.mandil === undefined || F.mandil >= 1 || !g.boca) return g;
    const k = Math.max(0, Math.min(1, F.mandil)), n = Math.max(2, Math.round(10 * (1 - k))), h = repRejSK(g[0].length, g.length, g.ox, g.oy), R = ['νλλλλλλλλμ', 'λλλλλλλλλμ', 'λξξλλλλλλμ', 'λλλλλλλλμμ', 'μμμμμμμμμμ'];
    const px = Math.round(g.boca[0]) - 1, py = Math.round(g.boca[1]) - 1;
    R.forEach((r, j) => { for (let i = 0; i < n; i++) repPonSK(h, px + i, py + j + Math.round(i * .3), r[10 - n + i]); });
    repEstampaSK(g, repContornoSK(h, 'K')); return g; }; }

/* =====================================================================
   PLIEGO · numero, leeContrato, salta («¡Mi autónomo!»)   (huele y desmayo son de K4, capítulo 6)
   ===================================================================== */
Object.assign(REP_ANIM_SK.pliego, {
  /* NÚMERO (bucle): saca la lengua con el numerito en la punta (sk7PliegoSK lo pinta en R.lengua) y la recoge: uno para cada trasgo */
  numero: [.25, .55, .9, 1, 1, .7, .35, .15].map((k, i) => ({ tapa: 46 + (i % 2) * 2, lengua: k, lenguaModo: 'punta', expr0: i === 6 ? 'parpadeo' : i < 4 ? 'pedante' : 'contento' })),
  /* LEE EL CONTRATO (bucle): la lengua delante de los ojos, con el contrato escrito, y lo lee con los ojos abajo */
  leeContrato: repN8(6, i => ({ tapa: 56 + (i % 3 === 2 ? 2 : 0), lengua: 1, lenguaModo: 'lee', escrito: 1, onda: i / 6, expr0: i === 4 ? 'parpadeo' : i % 2 ? 'abajo' : 'pedante' })),
  /* SALTA (una): «¡Mi autónomo!»: se encoge, salta del tarro con la tapa abierta de par en par y la lengua al viento */
  salta: [{ tapa: 10, dy: 2, expr0: 'miedo' }, { tapa: 60, dy: -3, mov: 1, cuelga: 1, expr0: 'miedo' }, { tapa: 96, dy: -6, cuelga: 1, lengua: 1, lenguaModo: 'colgando', onda: .2, expr0: 'miedo' },
    { tapa: 104, dy: -6, cuelga: 1, lengua: 1, lenguaModo: 'colgando', onda: .5, expr0: 'miedo' }, { tapa: 90, dy: -4, cuelga: 1, lengua: 1, lenguaModo: 'colgando', onda: .8, expr0: 'miedo', sudor: 1 },
    { tapa: 80, dy: -3, cuelga: 1, lengua: 1, lenguaModo: 'colgando', onda: .1, expr0: 'miedo', sudor: 2 }] });
Object.assign(REP_ANIM_T_SK.pliego, { numero: .12, leeContrato: .3, salta: .09 });
REP_UNA_SK.pliego.push('salta');
function sk7PliegoSK(put_, t, x, z, o = {}) {
  const R = seresSK(put_, t, 'pliego', x, z, o); if (!R) return R;
  if (o.anim === 'numero' && R.lengua && o.numero !== false) { const L = REP_ANIM_SK.pliego.numero, T = REP_ANIM_T_SK.pliego.numero * (o.lento || 1), c = Math.floor(Math.max(0, t - (o.t0 || 0)) / T), i = c % L.length;
    if (L[i].lengua >= .9) { const n = o.n ?? (1 + Math.floor(c / L.length) % 9), P = R.lengua; R.numero = [P[0], P[1], P[2]];
      if (typeof ciaUtilSK === 'function') ciaUtilSK(put_, t, 'numero', P[0], P[1] - 4, z - .5, { n, dir: o.dir, k: o.k, luz: o.luz }); } }
  return R; }

/* =====================================================================
   LA RECOLECTORA · asoma, gira, la soga de la caravana, el tarro (7,1 → 9,4 kg)
   ===================================================================== */
function sk7RecolectoraSK(put_, t, x, z, o = {}) {
  const u = Math.max(0, Math.min(1, o.u ?? ((t - (o.t0 || 0)) / (o.dur || 3)))), ee = u * u * (3 - 2 * u); let q = { kg: '7,1 kg', kg2: '9,4 kg', ...o }, dir = o.dir === -1 ? -1 : 1;
  if (o.anim === 'asoma') q = { ...q, anim: 'examina', u: ee, hacia: [150 + 60 * ee, 60 - 220 * ee], mira: [.3, ee] };          /* se asoma: las antenas y los ojos, abajo, a la fragua */
  if (o.anim === 'gira') {   /* se da la vuelta muy despacio: primero las antenas y los ojos, luego el cuerpo (u = .55), y las antenas vuelven a delante */
    if (u < .55) { const k = u / .55; q = { ...q, anim: 'reposo', u: undefined, hacia: [250 - 330 * k, 105 + 80 * k], mira: [1 - 2 * k, 0] }; }
    else { const k = (u - .55) / .45; dir = -dir; q = { ...q, anim: 'reposo', u: undefined, dir, hacia: [80 + 170 * k, 185 - 80 * k], mira: [1, 0] }; } }
  const R = recolectoraSK(put_, t, x, z, q); if (!R) return R;
  R.cola = [x - dir * 300, (o.y || 0) + 30, z]; R.dir = dir;
  const C = o.caravana && (Array.isArray(o.caravana) ? o.caravana : o.caravana.enganche);
  if (C && typeof CAM !== 'undefined' && z - CAM.z >= 15) { const A = R.cola, B = C.length === 2 && Array.isArray(C[0]) ? C[0] : C, zb = B[2] ?? z;
    put_(Math.max(z, zb) + .1, () => { const cell = pxCell('ski4', z, o.k ?? 1), s = Math.max(1, Math.round(cell)), n = 24, cuelga = 14 * (o.k ?? 1);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
      for (let j = 0; j <= n; j++) { const e = j / n, P = pxFoot(A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e - cuelga * 4 * e * (1 - e), A[2] + (zb - A[2]) * e);
        ctx.fillStyle = j % 3 ? 'rgb(112,84,56)' : 'rgb(72,52,36)'; ctx.fillRect(Math.round(P[0]) - (s >> 1), Math.round(P[1]) - (s >> 1), s, s + 1); }
      ctx.restore(); T0(); }); }
  return R; }

/* la lista de lo nuevo (para las hojas de prueba) y la carga: los cuadros de anclaje de las poses que los directores colocan por anclaje */
const SK7_ANIMS_SK = ['desenvaina', 'discurso', 'bolsaMano', 'pesa', 'levantado', 'sentadoRueda', 'miraManoRueda', 'bajaYunques', 'daEspada', 'sentadoYunque', 'tiembla', 'tiemblaSentado', 'hombro', 'brazoLeido',
  'sube', 'planta', 'corre', 'frenaSeco', 'calaOlla', 'senalaPliego', 'empujaFila', 'tentetieso', 'gangaCruzada', 'blanco', 'borde', 'alzaGanga', 'suelta', 'agarra', 'resbalaBorde', 'apoyaPierna', 'crac',
  'palanca', 'caeEspalda', 'tumbado', 'firmaRecibo', 'rie', 'bolsasHombro', 'pieTarro', 'manoEscurre', 'cae', 'caeDeEspaldas', 'aterriza'];
if (typeof LOAD_SK !== 'undefined' && typeof SKRUE !== 'undefined') LOAD_SK.push(['Ensayando a SKI…', () => { if (typeof elencoCanvas !== 'function') return;
  for (const a of ['levantado', 'gangaCruzada', 'agarra', 'resbalaBorde', 'apoyaPierna', 'crac', 'palanca', 'hombro', 'brazoLeido', 'manoEscurre', 'suelta']) SKI_ANIM_34[a].forEach((_, i) => sk7RejillaSK(a, i)); }]);
