/* =====================================================================
   SKI · LOS JUGUETES DE LA CASA (capítulo 6, «Paga doble») · agente K3 · prefijo jug / JUG_, sufijo SK
   1 · lo común: el reloj de la cuerda (cuerdaSK o o.cuerda), jugPintaSK (pinta una ficha de ELENCO con k, y, dir, rot, ancla, noche, luz, sombra)
   2 · la paleta y lo que llevan en la mano (gorro, bolsa, saco, tapete) · el Regimiento: jugCoronelSK, jugSoldadoSK, jugOrdenanzaSK, jugTropaSK, jugCamillaSK, jugCarroSK
   3 · la Corte: jugMarquesaSK, jugMunecaSK, jugCorteSK · Serrín (jugSerrinSK) y el Tentetieso (jugTentetiesoSK)
   4 · el Ratón (jugRatonSK): lomo, cabeza, patas, cola y bigotes en vivo
   5 · la utilería (jugUtilSK, jugLlaveGrandeSK, jugCepoSK, jugMontanaSK, jugSacosSK, jugCanicaSK, jugPlacaSK / jugPlacaLienzoSK, jugHiloSK) y los insertos (jugInsertoPintaSK)
   6 · las voces (MOODS hojalata, biscuit, fieltro, cuerda) y los bocadillos (familias chapa, tarjeta, etiqueta; timbres redoble, cajamusica, fieltro)
   Todas aceptan o.noche 0…1 (el azul de la noche, horneado en cuatro niveles). Nada se hornea al cargar: todo, la primera vez que se pinta.
   Hojas: ski/cap6/pruebas/juguetes.js (hoja_juguetes, hoja_munecas, hoja_raton, hoja_utileria6, hoja_bocadillos6; COSTE=1 mide).
   ===================================================================== */
const JUG_SK = { lz: new Map(), ins: new Map(), tic: null, noche: new Map() };
const jugCap6SK = () => typeof SKENR !== 'undefined';
const JUG_TAU_SK = Math.PI * 2;
const jugQSK = (v, n) => Math.round(v * n) / n;
const jugSuaveSK = u => { u = repClampSK(u); return u * u * (3 - 2 * u); };
/* u pasa por 0 → 1 → 0: sube de a a b, aguanta hasta c y baja hasta d */
const jugTramoSK = (u, a, b, c, d) => u < b ? jugSuaveSK((u - a) / Math.max(1e-6, b - a)) : u < c ? 1 : 1 - jugSuaveSK((u - c) / Math.max(1e-6, d - c));
/* =====================================================================
   0 · LA CUERDA (el reloj de los juguetes)
   ===================================================================== */
const JUG_TIC_HZ_SK = 6;
const jugVelSK = c => c <= 0 ? 0 : .12 + .88 * Math.pow(Math.min(1, c), .8);
const jugTramaSK = c => c >= .97 ? 1 : .35 + .65 * Math.max(0, c);
function jugPasoSK(tau, c) { const v = jugVelSK(c); if (v <= 0 || tau <= 0) return 0; const d = jugTramaSK(c); if (d >= 1) return tau * v;
  const n = Math.floor(tau * JUG_TIC_HZ_SK), fr = tau * JUG_TIC_HZ_SK - n; return v * (n + Math.min(1, fr / d)) / JUG_TIC_HZ_SK; }
function jugTicSK(t) { if (typeof cuerdaSK !== 'function' || !jugCap6SK()) return t;
  if (!JUG_SK.tic) { const dt = 1 / 60, N = Math.ceil((SKFIN.END + 4) * 60), T = new Float64Array(N + 1); let acc = 0;
    for (let i = 0; i < N; i++) { const ti = i * dt, c = cuerdaSK(ti), v = jugVelSK(c), d = jugTramaSK(c), ph = ti * JUG_TIC_HZ_SK; T[i] = acc; acc += v * (d >= 1 ? 1 : (ph - Math.floor(ph) < d ? 1 / d : 0)) * dt; }
    T[N] = acc; JUG_SK.tic = T; }
  const T = JUG_SK.tic, q = Math.max(0, Math.min(T.length - 1.001, t * 60)), i = Math.floor(q); return T[i] + (T[i + 1] - T[i]) * (q - i); }
function jugRelojSK(t, o = {}) { const cap = typeof cuerdaSK === 'function' && jugCap6SK() ? cuerdaSK(t) : null, c = o.cuerda;
  if (c === undefined || c === null || (cap !== null && Math.abs(c - cap) < 1e-9)) return { tj: (cap !== null ? jugTicSK(t) : t) + (o.fase || 0), c: cap ?? 1 };
  const t0 = o.t0c ?? 0; return { tj: t0 + jugPasoSK(Math.max(0, t - t0), c) + (o.fase || 0), c: repClampSK(c) }; }
/* la fase 0…1 de una acción de una vez: o.u (manda), o desde o.t0 durante o.dur (s de película); con poca cuerda llega a tirones */
function jugFaseSK(t, o, dur, c) { let u = o.u; if (u === undefined) { if (o.t0 === undefined) return 1; u = (t - o.t0) / (o.dur || dur || 1); } u = repClampSK(u);
  if (c < .97 && o.u === undefined) { const n = Math.max(3, Math.round(4 + 12 * c)); u = Math.min(1, (Math.floor(u * n) + jugSuaveSK(Math.min(1, (u * n - Math.floor(u * n)) / jugTramaSK(c)))) / n); } return u; }
/* de noche (la lámpara apagada): el mismo lienzo teñido de azul, una vez (barato para docenas). q: 0 | 1 | 2 | 3 */
function jugNocheLzSK(c, q) { if (!q) return c; c._jugN = c._jugN || []; if (c._jugN[q]) return c._jugN[q]; const m = mk(c.width, c.height), g = m.getContext('2d'); g.drawImage(c, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(10,16,54,${[0, .22, .4, .56][q]})`; g.fillRect(0, 0, m.width, m.height); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${255 - q * 22},${255 - q * 14},255)`; g.fillRect(0, 0, m.width, m.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0); m.grid = c.grid; m.foot = c.foot; return (c._jugN[q] = m); }
/* el dibujo común de un juguete de rejilla: como repPintaSK, con o.noche 0…1 horneado, o.rot alrededor del ancla (o.ancla: [dx, dy] px desde el pie, dy hacia arriba)
   y los anclajes del cuadro (grid.an: { nombre: [x, y] de dibujo }) devueltos en el mundo. cabPx: la coronilla. */
function jugPintaSK(put_, id, f, x, z, o, cabPx) { const E = ELENCO[id], k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, cm = E.cell * k, zs = o.zs ?? z - .3, rot = o.rot || 0;
  const A = o.ancla || [0, 0], sa = dir * rot, ca = Math.cos(sa), sn = Math.sin(sa), M = (dx, dy) => { const vx = dir * (dx - A[0]) * cm, vy = (dy - A[1]) * cm; return [x + vx * ca + vy * sn, y - vx * sn + vy * ca, z]; };
  const c0 = typeof elencoCanvas === 'function' ? elencoCanvas(id, f) : null, an = c0 && c0.grid && c0.grid.an, R = { pies: M(0, 0), cabeza: M(an && an.cab ? an.cab[0] : 0, an && an.cab ? -an.cab[1] : cabPx), cm, dir };
  if (an) for (const q in an) if (q !== 'cab') R[q] = M(an[q][0], -an[q][1]);
  if (typeof POS !== 'undefined' && o.pos !== false && z - CAM.z > 15) POS[o.quien || id] = toPx(PJ(R.cabeza[0], -R.cabeza[1], z))[1];
  if (!c0 || z - CAM.z < 15) return R;
  put_(zs, () => { const nq = Math.round(repClampSK(o.noche || 0) * 3), c = jugNocheLzSK(c0, nq), cell = pxCell(id, z, k), P = pxFoot(x, y, z), suelo = E.suelo ?? c.height - 1, al = o.a ?? 1; if (al <= 0) return;
    if (o.sombra ?? (!rot && y < 60)) { const ys = o.suelo ?? 0, lift = clamp(1 - (y - ys) / 120), sw = Math.round((o.sombraW ?? E.sombraW ?? 14) * k * (.5 + .5 * lift)) * cell, q = pxFoot(R.pies[0] + dir * (o.sombraDx || 0) * cm, ys, z);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${o.sombraCol || '30,14,24'},${(o.sombraA ?? .34) * lift * al})`; ctx.fillRect(Math.round(q[0] - sw / 2), Math.round(q[1] - cell * .5), sw, cell * 2); ctx.restore(); }
    const ax = E.foot + .5 + A[0], ay = suelo + 1 - A[1];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = al;
    if (sa) { ctx.translate(Math.round(P[0]), Math.round(P[1])); ctx.rotate(sa); ctx.scale(dir, 1); ctx.translate(-Math.round(ax * cell), -Math.round(ay * cell)); }
    else { ctx.translate(Math.round(P[0] - dir * ax * cell), Math.round(P[1] - ay * cell)); ctx.scale(dir, 1); }
    ctx.drawImage(c, 0, 0, c.width, c.height, 0, 0, c.width * cell, c.height * cell); ctx.restore(); T0();
    if (!sa && (o.luz !== undefined || o.borde || o.sil)) repLucesSK(c0, P[0] - dir * A[0] * cell, P[1] + A[1] * cell + (c.height - 1 - suelo) * cell, cell, dir < 0, o);
    if (o.despues) o.despues(R, { cell, P }); });
  return R; }
/* la paleta de la Casa: colores de juguete antiguo, saturados y gastados (una sola para todo lo que va en rejilla; las muñecas cambian 4…0) */
const JUG_PAL_SK = { K: REP_K_SK,
  A: [255, 142, 112], R: [216, 64, 54], r: [166, 40, 46], q: [112, 26, 42],            /* rojo de lata (casacas) */
  U: [116, 146, 212], B: [62, 86, 156], b: [40, 56, 112], n: [26, 34, 74],              /* azul */
  X: [255, 252, 240], W: [246, 238, 216], w: [202, 192, 170], v: [144, 136, 128],       /* blanco: correajes, guantes, puntilla */
  Y: [255, 234, 146], y: [234, 180, 72], g: [168, 114, 44], G: [110, 72, 32],           /* latón */
  D: [96, 94, 114], d: [52, 50, 68], k: [26, 24, 38],                                   /* charol y hierro */
  F: [255, 216, 184], f: [240, 180, 150], e: [202, 134, 118], c: [242, 110, 100], C: [252, 172, 160],   /* cara pintada y colorete */
  T: [228, 232, 238], t: [162, 168, 184], O: [166, 102, 62], o: [110, 64, 48],          /* hojalata a la vista y óxido */
  S: [240, 246, 252], s: [170, 182, 206],                                               /* acero */
  P: [244, 238, 218], p: [206, 198, 176], i: [92, 92, 106],                             /* papel de periódico y su tinta */
  M: [164, 108, 64], m: [110, 68, 44], H: [214, 178, 122], h: [170, 132, 84], j: [122, 90, 58],   /* madera · arpillera y serrín */
  1: [96, 170, 226], 2: [250, 204, 80], 3: [120, 200, 130], '{': [176, 124, 222], '}': [250, 152, 66],   /* botones de colores */
  Z: [255, 255, 250], N: [252, 240, 228], z: [230, 208, 198], x: [190, 162, 164], a: [206, 186, 184],   /* porcelana (biscuit) y su craquelado */
  I: [86, 150, 204], J: [40, 84, 140],                                                  /* ojos de cristal */
  4: [255, 214, 226], 5: [240, 160, 186], 6: [200, 108, 148], 7: [140, 62, 108],        /* el vestido (cada muñeca, el suyo) */
  8: [255, 244, 214], 9: [226, 196, 140], 0: [164, 128, 84],                            /* el pelo (cada muñeca, el suyo) */
  L: [204, 156, 104], l: [164, 116, 74], u: [120, 80, 56], V: [80, 50, 42], E: [220, 194, 158],   /* fieltro pardo y sus calvas */
  '(': [220, 96, 138], ')': [166, 46, 100], '[': [108, 28, 74],                         /* terciopelo */
  '+': [255, 255, 255], '-': [60, 44, 40] };
const JUG_MAT_SK = { rojo: 'ARRrq', azul: 'UBBbn', blanco: 'XWWwv', laton: 'YYygG', negro: 'Dddkk', cara: 'FFfee', lata: 'XTTtt', acero: 'XSSss', madera: 'MMMmm', saco: 'HHhjj', papel: 'PPPpp',
  biscuit: 'ZNNzx', vestido: '45567', pelo: '89900', fieltro: 'LLluV', terciopelo: '(())[', hierro: 'DDdkk', oxido: 'OOOoo' };
/* ---- lo que va en la mano de más de uno (se dibuja en la rejilla de quien lo lleva y también suelto: jugUtilSK) ---- */
/* el gorro de papel de periódico: (x, y) = el centro de su base. 17 × 10 px */
function jugGorroDibSK(g, x, y, o = {}) { for (let j = 0; j < 8; j++) { const hw = j + 1; for (let k = -hw; k <= hw; k++) { const r = repHashSK(k * 3.1 + 40, j * 1.7), ch = k === -hw ? 'X' : k === hw ? 'p' : (j > 1 && (j % 2 === 0) && r < .55) ? 'i' : k > hw * .35 ? 'p' : 'P'; repPonSK(g, x + k, y - 9 + j, ch); } }
  /* el pliegue del centro y el ala doblada, con sus renglones */
  for (let j = 1; j < 8; j++) repPonSK(g, x, y - 9 + j, j % 3 ? 'p' : 'P');
  for (let k = -8; k <= 8; k++) { repPonSK(g, x + k, y - 1, Math.abs(k) === 8 ? 'p' : (k + 9) % 3 === 0 ? 'P' : 'i'); repPonSK(g, x + k, y - 2, k === -8 ? 'X' : 'P'); repPonSK(g, x + k, y, k > 4 ? 'p' : (k + 8) % 5 === 0 ? 'i' : 'p'); } }
/* la bolsa de botones: (x, y) = el centro de su base; n: 0…40 botones (adelgaza) */
function jugBolsaDibSK(g, x, y, n = 20) { const q = Math.sqrt(repClampSK(n / 40)), rx = 2.2 + 3.4 * q, ry = 1.4 + 3.8 * q, cy = y - ry;
  if (n <= 0) { repFilasSK(g, x - 3, y - 3, ['.Rj...', 'hRHh..', 'jHhHhj', '.jjjj.']); return; }
  repElSK(g, x, cy, rx, ry, JUG_MAT_SK.saco, { l: .1 });
  for (let k = -1; k <= 1; k++) { repPonSK(g, x + k, cy - ry - 1, 'R'); repPonSK(g, x + k * 1.4, cy - ry - 2, k ? 'h' : 'H'); } repPonSK(g, x - 2, cy - ry - 3, 'H'); repPonSK(g, x + 2, cy - ry - 3, 'j'); repPonSK(g, x + 2, cy - ry, 'r'); repPonSK(g, x + 3, cy - ry + 1, 'R');
  /* los bultos de los botones */ const nb = Math.round(q * 5); for (let k = 0; k < nb; k++) { const a = repHashSK(k, 61) * 6.283, d = .25 + repHashSK(k, 62) * .45; repSobreSK(g, x + Math.cos(a) * rx * d, cy + .5 + Math.sin(a) * ry * d, 'H', 'hj'); } }
/* un saco de botones atado, con los que asoman por la boca: (x, y) = el centro de su base. 15 × 18 px (k = 1) */
function jugSacoDibSK(g, x, y, k = 1, sem = 0) { const rx = 7 * k, ry = 7.5 * k, cy = y - ry;
  repElSK(g, x, cy + 1, rx, ry, JUG_MAT_SK.saco, { l: .12 }); repPolSK(g, [[x - 3 * k, cy - ry + 2], [x + 3 * k, cy - ry + 2], [x + 4 * k, cy - ry - 2.5 * k], [x - 4 * k, cy - ry - 2.5 * k]], JUG_MAT_SK.saco, { cur: .5 });
  for (let i = -3; i <= 3; i++) repPonSK(g, x + i * k, cy - ry + 1.5, i % 2 ? 'r' : 'R');
  const B = ['1', '2', '3', 'R', '{', '}', 'W']; for (let i = -2; i <= 2; i++) repPonSK(g, x + i * 1.4 * k, cy - ry - 3 * k + (Math.abs(i) > 1 ? 1 : 0), B[(i + 7 + sem) % 7]);
  /* la trama de la arpillera y un remiendo */ for (let j = -5; j <= 6; j += 2) for (let i = -6; i <= 6; i += 2) if (repHashSK(i + sem, j) < .45) repSobreSK(g, x + i * k, cy + 1 + j * k, 'j', 'h');
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) repSobreSK(g, x - 4 * k + i, cy + 2 + j, j === 0 || i === 0 ? 'M' : 'm', 'Hhj'); }
/* los vestidos y los pelos de las doce de la Corte: letras griegas (cuatro tonos por vestido) y cirílicas (tres por pelo), para no gastar el alfabeto */
const JUG_VESTIDOS_SK = [[[214, 246, 226], [150, 214, 178], [92, 164, 134], [52, 104, 96]], [[214, 232, 255], [150, 186, 240], [96, 130, 200], [58, 78, 140]], [[255, 250, 206], [246, 222, 130], [206, 168, 84], [140, 104, 58]],
  [[240, 222, 255], [204, 170, 240], [150, 114, 196], [96, 68, 136]], [[255, 232, 208], [250, 190, 150], [214, 136, 106], [146, 82, 74]], [[255, 252, 244], [236, 226, 212], [196, 178, 170], [176, 60, 70]]];
const JUG_PELOS_SK = [[[255, 240, 170], [236, 196, 96], [176, 128, 60]], [[110, 104, 130], [58, 52, 72], [30, 26, 40]], [[250, 170, 110], [206, 104, 58], [130, 56, 40]],
  [[206, 160, 116], [150, 100, 66], [92, 58, 44]], [[252, 250, 252], [214, 212, 226], [150, 150, 176]], [[255, 200, 170], [240, 150, 120], [176, 92, 84]]];
const JUG_MAT_VESTIDO_SK = [], JUG_MAT_PELO_SK = [];
JUG_VESTIDOS_SK.forEach((V, v) => { const L = V.map((c, k) => { const ch = String.fromCharCode(0x3b1 + v * 4 + k); JUG_PAL_SK[ch] = c; return ch; }); JUG_MAT_VESTIDO_SK.push(L[0] + L[1] + L[1] + L[2] + L[3]); });
JUG_PELOS_SK.forEach((V, v) => { const L = V.map((c, k) => { const ch = String.fromCharCode(0x430 + v * 3 + k); JUG_PAL_SK[ch] = c; return ch; }); JUG_MAT_PELO_SK.push(L[0] + L[1] + L[1] + L[2] + L[2]); });
/* el tapete de ganchillo: redondo, calado, con picos. (x, y): su centro; modo 0: extendido (colgando de dos manos, 15 × 11) · 1: plano en una mesa (15 × 5) */
function jugTapeteDibSK(g, x, y, modo = 0) { const ry = modo ? 2.4 : 5.4, rx = 7.4; for (let j = -6; j <= 6; j++) for (let k = -8; k <= 8; k++) { const d = Math.hypot(k / rx, j / ry); if (d > 1.06) continue; const a = Math.atan2(j / ry, k / rx), pico = d > .86 ? (Math.round(a * 12 / Math.PI + 24) % 2 === 0) : true; if (!pico) continue;
      const cal = d > .3 && d < .82 && ((Math.round(a * 8 / Math.PI + 16) + Math.round(d * 5)) % 2 === 0); repPonSK(g, x + k, y + j, cal ? 'w' : d > .86 ? 'X' : d < .3 ? 'W' : 'X'); } repPonSK(g, x, y, 'w'); }
/* =====================================================================
   1 · LA HOJALATA: el Coronel, la tropa y los ordenanzas
   ===================================================================== */
const JUG_SOL_DIM_SK = [104, 88, 42, 82];   /* ancho, alto, columna del pie, fila del suelo */
/* la llave de cuerda de la espalda: cuatro cuadros de la mariposa girando sobre su eje (de plano, de tres cuartos, de canto…) */
const JUG_LLAVE_SK = [['.YY.', 'Yy.g', 'Y..g', '.yg.', '.yg.', 'Y..g', 'Yy.g', '.gg.'], ['....', '.YY.', 'Yy.g', '.yg.', '.yg.', 'Y.gg', '.gg.', '....'], ['....', '....', '.YY.', 'YyyG', 'ygGG', '.gG.', '....', '....'], ['....', '.Yy.', 'Y.yg', '.yg.', '.yg.', 'Yy.g', '.gg.', '....']];
function jugLlaveDibSK(g, x, y, ll, lado = -1) { if (ll === undefined || ll === null || ll < 0) return;
  for (let k = 0; k < 3; k++) repPonSK(g, x + lado * k, y, k === 0 ? 'G' : 'y'); repPonSK(g, x + lado, y - 1, 'Y');
  const F = JUG_LLAVE_SK[((ll % 4) + 4) % 4]; F.forEach((r, j) => { for (let i = 0; i < 4; i++) if (r[i] !== '.') repPonSK(g, x + lado * (3 + (lado < 0 ? 3 - i : i)) , y - 4 + j, r[i]); }); }
/* las posturas. ph: la fase 0…1 (de un bucle o de una acción); o: lo que venga del cuadro (suelto, ins, ang, lev…) */
const JUG_SOL_BUCLE_SK = { reposo: 1, firme: 1, pieEnAire: 1, rigido: 1, oooh: 1, anda: 8, desfila: 8, busca: 8, habla: 8, sacudido: 6, pasaRevista: 8, carga: 8, baila: 8, lleva: 8, sacude: 4, traeSaco: 8, sinCasco: 1 };
const JUG_SOL_VEL_SK = { anda: 1.1, desfila: .8, busca: 1.2, habla: 1.5, sacudido: 3.2, pasaRevista: .75, carga: .7, baila: .75, lleva: .95, sacude: 2.6, traeSaco: .8 };   /* ciclos por segundo de juguete */
const JUG_SOL_PASO_SK = { anda: 36, desfila: 32, pasaRevista: 24, carga: 28, lleva: 30, traeSaco: 22 };   /* px de sprite que avanza por ciclo */
function jugSolPoseSK(a, ph, o = {}) { const S = Math.sin(ph * JUG_TAU_SK), Cc = Math.cos(ph * JUG_TAU_SK), P = { inc: 0, dy: 0, dx: 0, pC: 0, pL: 0, bC: [-.06, .08], bL: [.06, .12], cab: 0 }, e = jugSuaveSK(ph);
  switch (a) {
    case 'anda': P.pC = .42 * S; P.pL = -.42 * S; P.bC = [-.5 * S, -.5 * S + .08]; P.bL = [.5 * S, .5 * S + .08]; P.inc = .04; break;
    case 'desfila': P.pC = .46 * S; P.pL = -.46 * S; P.bC = [-.6 * S, -.6 * S + .05]; P.bL = [.2, 1.75]; P.fusil = 'hombro'; break;
    case 'pieEnAire': case 'rigido': P.pC = .62; P.pL = -.12; P.bC = [-.55, -.5]; P.bL = [.2, 1.75]; P.fusil = o.fusil === false ? null : 'hombro'; P.inc = -.05; P.sinSuelo = a === 'rigido'; break;
    case 'firme': P.bC = [0, 0]; P.bL = [0, 0]; P.inc = -.02; if (o.fusil) { P.bL = [.2, 1.75]; P.fusil = 'hombro'; } break;
    case 'oooh': P.bC = [0, 0]; P.bL = [0, 0]; P.boca = 2; if (o.fusil) { P.bL = [.2, 1.75]; P.fusil = 'hombro'; } break;
    case 'repasa': { const d = ph < .22 ? -jugSuaveSK(ph / .22) * .32 : ph < .72 ? -.32 + jugSuaveSK((ph - .22) / .5) * .84 : .52 * (1 - jugSuaveSK((ph - .72) / .28)); P.cab = d; P.inc = Math.max(0, d) * .3; P.bC = [-.4, -1.0]; P.bL = [-.3, -.9]; break; }
    case 'daVuelta': { const u = jugTramoSK(ph, 0, .2, .8, 1), tw = ph > .25 && ph < .75 ? .34 * Math.sin((ph - .25) / .5 * Math.PI) : 0; P.bC = [1.42 * u + tw, 1.5 * u + tw]; P.bL = [1.42 * u - tw, 1.5 * u - tw]; P.inc = .08 * u; P.cab = .05 * u; break; }
    case 'busca': P.inc = .3; P.cab = .34; P.bC = [1.0 + .3 * S, 1.28 + .3 * S]; P.bL = [.3, .6]; break;
    case 'habla': P.bC = [.55 + .2 * S, 1.5 + .38 * S]; P.bL = [-.25, -.7]; P.inc = .03 * S; P.cab = -.04 * Cc; break;
    case 'sinCuerda': P.bC = [.7, 1.78]; P.bL = [-.25, -.7]; P.inc = .46 * Math.round(e * 4) / 4; P.cab = .12 * e; P.boca = 1; break;
    case 'sacudido': { const lev = o.lev || 0, alt = (Math.round(ph * 6) % 2) ? 1 : -1; P.inc = .46 * (1 - lev) + .09 * alt; P.dx = alt; P.cab = .2 * alt; P.bC = [.7 + .5 * alt, 1.3 + .7 * alt]; P.bL = [-.2 - .4 * alt, -.5 - .5 * alt]; P.boca = alt > 0 ? 1 : 0; P.pC = .05 * alt; break; }
    case 'firma': { const k = Math.min(2, Math.floor(ph * 3)), v = ph * 3 - k, esc = v > .15 && v < .8, z = esc ? Math.sin(v * 30) * .1 : 0, sube = esc ? 0 : .22;
      P.inc = .34; P.cab = .4; P.bC = [.78 + (v - .5) * .1 + sube * .6, .62 + z + (v - .5) * .5 + sube]; P.bL = [.5, .9]; P.pluma = 1; break; }
    case 'poneGorro': { const u1 = jugSuaveSK(ph / .4), u2 = jugSuaveSK((ph - .4) / .38), u3 = jugSuaveSK((ph - .8) / .2);
      P.inc = .2 * u1 * (1 - u3); P.bC = [(1.55 + .5 * u1 * (1 - u2)) * u1 * (1 - u3), (2.1 + .55 * (1 - u2)) * u1 * (1 - u3)]; P.bL = [P.bC[0] - .1, P.bC[1] - .05]; P.gorro = ph < .8 ? 1 : 0; P.cab = -.12 * u1 * (1 - u2); break; }
    case 'daBotones': { const u = jugTramoSK(ph, 0, .38, .72, 1); P.bC = [1.28 * u, 1.48 * u]; P.bL = [-.25, -.7]; P.inc = .06 * u; P.bolsa = ph < .72 ? 1 : 0; break; }
    case 'pasaRevista': { const ins = o.ins || 0, m = 1 - ins; P.pC = .3 * S * m; P.pL = -.3 * S * m; P.bC = [-.4, -1.0]; P.bL = [-.3, -.9]; P.inc = .02 + .28 * ins; P.cab = .22 * ins; break; }
    case 'cuadra': P.bC = [2.05 * e, 2.86 * e]; P.bL = [0, 0]; P.inc = -.05 * e; P.cab = -.1 * e; break;
    case 'senala': { const an = o.ang ?? 1.95; P.bC = [an * e, an * e]; P.bL = [-.25, -.7]; P.dedo = 1; P.cab = an > 1.6 ? -.22 * e : 0; P.inc = .04 * e; break; }
    case 'carga': P.pC = .36 * S; P.pL = -.36 * S; P.inc = .22; P.boca = 1;
      if (o.tipo === 'coronel') { P.bC = [2.25, 2.6]; P.bL = [-.5, -.3]; P.sable = 2.0 + .06 * S; } else { P.bC = [.95, 1.55]; P.bL = [1.25, 1.6]; P.fusil = 'carga'; } break;
    case 'baila': { const sl = o.suelto || 0; P.bC = [1.5 - .2 * sl, 1.78 + .2 * sl * S]; P.bL = [1.0, 1.9 - .3 * sl]; P.inc = (.02 + .08 * sl) * S; P.pC = (.1 + .16 * sl) * S; P.pL = -(.1 + .16 * sl) * S; P.cab = -.1 + .12 * sl * Cc; P.dy = sl > .4 ? -Math.round(Math.abs(Cc) * sl) : 0; P.ceno = sl < .75 ? 1 : 0; break; }
    case 'recoge': { const u = Math.sin(Math.min(1, ph) * Math.PI); P.inc = .52 * u; P.bC = [.85 + .5 * e, 1.05 + .5 * e]; P.bL = [.8 + .5 * e, 1.0 + .5 * e]; P.cab = .2 * u; break; }
    case 'lleva': P.pC = .36 * S; P.pL = -.36 * S; P.bC = [1.3, 1.56]; P.bL = [1.22, 1.5]; P.inc = -.04; break;
    case 'sacude': { const alt = (Math.round(ph * 4) % 2) ? 1 : -1; P.bC = [1.42 + .14 * alt, 1.5 + .16 * alt]; P.bL = [1.38 - .14 * alt, 1.48 - .16 * alt]; P.inc = .1 + .05 * alt; P.dx = alt > 0 ? 1 : 0; break; }
    case 'traeSaco': P.pC = .3 * S; P.pL = -.3 * S; P.bC = [.95, 1.95]; P.bL = [.9, 1.85]; P.inc = -.1; P.saco = 1; break;
    case 'sinCasco': P.bC = [.1, 1.5]; P.chaco = 1; break;
  }
  return P; }
function jugSoldadoDibSK(o = {}) {
  const tipo = o.tipo || 'soldado', cor = tipo === 'coronel', ord = tipo === 'ordenanza', a = o.a || 'reposo', nB = JUG_SOL_BUCLE_SK[a], P = jugSolPoseSK(a, (o.i || 0) / (nB || o.n || 16), o), M = JUG_MAT_SK, sem = o.sem || 0;
  const [W_, H_, OX, OY] = JUG_SOL_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), HIP = cor ? 21 : 19, LEG = HIP - 3, frente = o.vista === 'frente', an = {};
  const casco = o.casco !== false && a !== 'sinCasco', boca = o.boca ?? P.boca ?? 0, PINT = 'ARrqUBbnDdXWw';
  /* el suelo: el cuerpo sube lo que haga falta para que la bota más baja pise en 0 */
  const hC = [frente ? -3.5 : -2, -HIP], hL = [frente ? 3.5 : 3, -HIP], pie = (h, p) => [h[0] + Math.sin(p) * LEG, h[1] + Math.cos(p) * LEG], tC = pie(hC, P.pC), tL = pie(hL, P.pL);
  const baja = P.sinSuelo ? 0 : -(Math.max(tC[1], tL[1]) + 3), ox = P.dx || 0, oy = baja + (P.dy || 0), ci = Math.cos(P.inc), si = Math.sin(P.inc);
  const T = p => { const dx = p[0], dy = p[1] + HIP; return [ox + dx * ci - dy * si, oy - HIP + dx * si + dy * ci]; }, Tl = p => [p[0] + ox, p[1] + oy];
  const desc = (g, parte, n, fn) => { for (let k = 0; k < n; k++) { const r = repHashSK(sem * 7.3 + k * 3.1, parte), r2 = repHashSK(sem * 3.7 + k, parte + 9), p = fn(r, r2), ch = r2 < .34 ? 'O' : r2 < .7 ? 't' : 'T';
    repSobreSK(g, p[0], p[1], ch, PINT); if (r < .6) repSobreSK(g, p[0] + (r2 < .5 ? 1 : 0), p[1] + (r2 < .5 ? 0 : 1), r2 < .2 ? 'o' : 't', PINT); if (r < .25) repSobreSK(g, p[0] - 1, p[1] + 1, 'O', PINT); } };
  /* una pierna rígida, de una pieza, con su bota y su remache en la cadera */
  const pierna = (h, p, lejos, np) => C.capa(g => { const H0 = Tl(h), t = Tl(pie(h, p)), u = [Math.sin(p), Math.cos(p)], mat = lejos ? 'BBbnn' : M.azul;
    repTuboSK(g, [H0, t], [2.5, 2.1], mat, { l: lejos ? -.15 : .1 });
    if (!frente) for (let s = 2; s < LEG - 1; s++) repSobreSK(g, H0[0] + u[0] * s - u[1] * 1.3, H0[1] + u[1] * s + u[0] * 1.3, lejos ? 'r' : 'R', 'UBbn'); else for (let s = 2; s < LEG - 1; s++) repSobreSK(g, H0[0] + (lejos ? 2 : -2), H0[1] + s, 'R', 'UBbn');
    /* la bota */ const b0 = [t[0] - u[1] * 0, t[1]], fw = frente ? [0, 0] : [u[1], -u[0]];
    if (frente) repElSK(g, t[0], t[1] + 1.2, 2.8, 2.2, M.negro); else repPolSK(g, [[t[0] - 2.6 * fw[0] - u[0] * 2, t[1] - 2.6 * fw[1] - u[1] * 2], [t[0] + 2.2 * fw[0] - u[0] * 2, t[1] + 2.2 * fw[1] - u[1] * 2], [t[0] + 5.4 * fw[0] + u[0] * 1.2, t[1] + 5.4 * fw[1] + u[1] * 1.2], [t[0] + 5 * fw[0] + u[0] * 2.6, t[1] + 5 * fw[1] + u[1] * 2.6], [t[0] - 2.6 * fw[0] + u[0] * 2.6, t[1] - 2.6 * fw[1] + u[1] * 2.6]], lejos ? 'ddkkk' : M.negro, { cur: .6 });
    desc(g, np, 2, (r, r2) => [H0[0] + u[0] * (3 + r * (LEG - 6)) + (r2 - .5) * 3, H0[1] + u[1] * (3 + r * (LEG - 6))]);
    repPonSK(g, H0[0], H0[1] + 1, 'T'); repPonSK(g, H0[0] + 1, H0[1] + 1, 't'); });
  const brazo = (sh, ang, lejos, nb) => { const S0 = T(sh), a1 = ang[0] - P.inc, a2 = ang[1] - P.inc, E = [S0[0] + Math.sin(a1) * 7.5, S0[1] + Math.cos(a1) * 7.5], Hn = [E[0] + Math.sin(a2) * 7.5, E[1] + Math.cos(a2) * 7.5], u2 = [Math.sin(a2), Math.cos(a2)];
    C.capa(g => { repTuboSK(g, [S0, E, Hn], [2.3, 2, 1.8], lejos ? 'RRrqq' : M.rojo, { l: lejos ? -.1 : .12 });
      for (const s of [-1.6, -.6]) for (let n = -2; n <= 2; n++) repSobreSK(g, Hn[0] + u2[0] * s - u2[1] * n, Hn[1] + u2[1] * s + u2[0] * n, cor ? (n < 0 ? 'Y' : 'y') : 'W', 'ARrq');
      if (ord && !lejos) { const m = [(S0[0] + E[0]) / 2, (S0[1] + E[1]) / 2], u1 = [Math.sin(a1), Math.cos(a1)]; for (let s = -1; s <= 1; s++) for (let n = -2; n <= 2; n++) repSobreSK(g, m[0] + u1[0] * s - u1[1] * n, m[1] + u1[1] * s + u1[0] * n, s === 0 ? '1' : 'W', 'ARrq'); }
      desc(g, nb, 1, (r, r2) => [S0[0] + (E[0] - S0[0]) * (.3 + r * .6), S0[1] + (E[1] - S0[1]) * (.3 + r * .6) + (r2 - .5) * 2]);
      repPonSK(g, S0[0], S0[1], 'T'); repElSK(g, Hn[0] + u2[0] * 1.4, Hn[1] + u2[1] * 1.4, 2.1, 2, M.blanco);
      if (P.dedo && !lejos) { repPonSK(g, Hn[0] + u2[0] * 3.6, Hn[1] + u2[1] * 3.6, 'W'); repPonSK(g, Hn[0] + u2[0] * 4.6, Hn[1] + u2[1] * 4.6, 'X'); } });
    return [Hn[0] + u2[0] * 1.6, Hn[1] + u2[1] * 1.6, a2]; };
  const shC = frente ? [-8.5, -(HIP + 16)] : [-4.5, -(HIP + 16)], shL = frente ? [8.5, -(HIP + 16)] : [5, -(HIP + 16.5)];
  let mC, mL;
  /* por detrás: el brazo y la pierna de lejos, la vaina, el fusil al hombro */
  if (!frente) { if (P.fusil === 'hombro') { const h0 = T([8, -(HIP + 5)]), h1 = T([-3, -(HIP + 36)]); C.capa(g => { repTuboSK(g, [h0, [h0[0] * .4 + h1[0] * .6, h0[1] * .4 + h1[1] * .6]], [1.5, 1.1], M.madera); repTuboSK(g, [[h0[0] * .45 + h1[0] * .55, h0[1] * .45 + h1[1] * .55], h1], [.7, .6], M.acero); const b = T([-5.5, -(HIP + 43)]); repLineaSK(g, h1[0], h1[1], b[0], b[1], 'S'); }); }
    mL = brazo(shL, P.bL, true, 5); }
  pierna(hL, P.pL, true, 3);
  if (cor && !frente && P.sable === undefined) C.capa(g => { const v0 = T([-4, -(HIP + 2)]), v1 = [v0[0] - 9, v0[1] + 14]; repTuboSK(g, [v0, v1], [1.3, 1], M.negro); repPonSK(g, v1[0], v1[1], 'y'); repPonSK(g, v1[0], v1[1] + 1, 'g'); repElSK(g, v0[0] + .5, v0[1] - 1.5, 1.8, 1.8, M.laton); repPonSK(g, v0[0] + 2, v0[1] - 3, 'Y'); });
  pierna(hC, P.pC, false, 4);
  /* el saco que trae abrazado va delante del pecho; lo demás que lleva en las manos, después */
  /* la casaca: una caja de lata con el faldón; correajes, botones, hebilla y pestañas dobladas en la costura */
  C.capa(g => { const Y = k => -(HIP + k), pol = frente ? [[-8, Y(17)], [-5, Y(19)], [5, Y(19)], [8, Y(17)], [6.5, Y(3)], [8, Y(-3.5)], [-8, Y(-3.5)], [-6.5, Y(3)]] : [[-6.5, Y(17)], [-4, Y(19)], [4.5, Y(19)], [7, Y(17)], [6, Y(3)], [7.5, Y(-3.5)], [-7.5, Y(-3.5)], [-5.5, Y(3)]];
    repPolSK(g, pol.map(T), M.rojo, { cur: .75, l: .1 });
    const ln = (A, B, ch, solo = 'ARrq') => { const a0 = T(A), b0 = T(B); repLineaSK(g, a0[0], a0[1], b0[0], b0[1], ch, solo); }, pt = (A, ch, solo = 'ARrqWwXYy') => { const a0 = T(A); repSobreSK(g, a0[0], a0[1], ch, solo); };
    const cx = frente ? 0 : 1.5;
    if (cor) { /* el fajín, las medallas y la botonadura doble */ ln([cx - 6.5, Y(15)], [cx + 4.5, Y(4)], 'y'); ln([cx - 6.5, Y(14)], [cx + 4.5, Y(3)], 'Y'); ln([cx - 6.5, Y(13)], [cx + 4.5, Y(2)], 'g');
      for (let k = 0; k < 4; k++) { pt([cx + 3, Y(15 - k * 3)], 'Y'); if (k < 2) pt([cx - 3 + k * 6 - 3 * k, Y(8 - k * 3)], 'Y'); } pt([cx - 3, Y(15)], '1'); pt([cx - 3, Y(14)], 'Y'); pt([cx - 1, Y(15)], '3'); pt([cx - 1, Y(14)], 'Y'); pt([cx - 4, Y(12)], '2'); }
    else { ln([cx - 6, Y(17)], [cx + 4.5, Y(5)], 'W'); ln([cx + 5, Y(17)], [cx - 5.5, Y(5)], 'w'); ln([cx - 6, Y(16)], [cx + 4.5, Y(4)], 'w'); pt([cx, Y(11)], 'Y'); pt([cx, Y(10)], 'y'); pt([cx - 1, Y(11)], 'y'); pt([cx + 1, Y(10)], 'g'); }
    ln([-7, Y(3)], [7, Y(3)], cor ? 'y' : 'W', 'ARrqYygWw'); ln([-7, Y(2)], [7, Y(2)], cor ? 'g' : 'w', 'ARrqYygWw'); pt([cx, Y(3)], 'Y'); pt([cx + 1, Y(3)], 'Y'); pt([cx, Y(2)], 'g'); pt([cx + 1, Y(2)], 'y');
    ln([-4, Y(18)], [4.5, Y(18)], cor ? 'Y' : 'k', 'ARrq'); ln([-4, Y(19)], [4.5, Y(19)], cor ? 'y' : 'd', 'ARrq');
    /* las pestañas: dos lengüetas de lata dobladas en la costura de la espalda, y el ribete del faldón */
    for (const k of [13, 7]) { const p = T([frente ? -8 : -6.4, Y(k)]); repPonSK(g, p[0], p[1], 'T'); repPonSK(g, p[0], p[1] + 1, 't'); repPonSK(g, p[0] + 1, p[1], 't'); }
    ln([-7.5, Y(-3)], [7.5, Y(-3)], 'q', 'ARr');
    desc(g, 1, 5 + (cor ? 3 : 1), (r, r2) => T([-5 + r * 10, Y(1 + r2 * 16)]));
    if (!frente && o.ll !== undefined && o.ll !== null) { const p = T([-7, Y(10)]); an.llave = [p[0] - 6, p[1]]; } });
  /* la llave de cuerda, soldada a la espalda */
  if (!frente && o.ll !== undefined && o.ll !== null) C.capa(g => { const p = T([-7.6, -(HIP + 10)]); jugLlaveDibSK(g, p[0], p[1], o.ll, -1); });
  const charr = (sh, lj) => C.capa(g => { const p = T([sh[0] + (frente ? 0 : lj ? 1 : -1), sh[1] - 2.2]); repElSK(g, p[0], p[1], 3.2, 1.7, M.laton); for (let k = -3; k <= 3; k += 2) { repPonSK(g, p[0] + k, p[1] + 2, 'y'); repPonSK(g, p[0] + k, p[1] + 3, 'g'); } });
  if (cor && !frente) charr(shL, 1);
  /* el cuello y la cabeza: un bote de lata con la cara pintada */
  const hc = T([frente ? 0 : 1, -(HIP + 25.5)]), ah = P.inc + (P.cab || 0), uh = [Math.cos(ah), Math.sin(ah)], EN = (s, n) => [hc[0] + uh[0] * s - uh[1] * n, hc[1] + uh[1] * s + uh[0] * n];
  const gi = o.gira || 0, fx = frente ? 2.4 * gi : gi >= 0 ? 2.2 - 2.2 * gi : 2.2 - 1.1 * gi;
  C.capa(g => { const n0 = T([frente ? 0 : .5, -(HIP + 19.5)]); repElSK(g, n0[0], n0[1], 2.2, 1.6, 'ffeee'); repElSK(g, hc[0], hc[1], 5.6, 5.6, M.cara, { rot: ah, l: .15 });
    const pon = (s, n, ch, solo = 'Ffe') => { const p = EN(s, n); repSobreSK(g, p[0], p[1], ch, solo); };
    /* el pelo pintado: nuca y patilla (o las dos patillas, de frente) */
    if (Math.abs(fx) < 1.2) { for (const sg of [-1, 1]) for (let n = -5; n <= 1; n++) { pon(sg * 5, n, 'd'); if (n < -1) pon(sg * 4, n, 'k'); } }
    else { const sg = fx > 0 ? -1 : 1; for (let s = 2; s <= 6; s++) for (let n = -6; n <= (s <= 3 ? 1 : 4 - (6 - s)); n++) pon(sg * s, n, s === 2 || n === (s <= 3 ? 1 : 4 - (6 - s)) ? 'k' : 'd'); }
    /* ojos de punto, colorete redondo, nariz, bigote y la quijada de cascanueces */
    for (const sg of [-1, 1]) { const s = fx + sg * 2; if (Math.abs(s) > 4.4) continue; pon(s, -1.2, 'k', 'Ffec'); pon(s, -2.2, P.ceno ? 'k' : 'F', 'Ffec'); if (P.ceno) pon(s - sg, -3, 'k'); else pon(s, -3.2, 'e');
      const cs = fx + sg * 3.3; if (Math.abs(cs) <= 4.6) { pon(cs, .8, 'c'); pon(cs, 1.8, 'c'); if (Math.abs(cs + sg) <= 4.6) pon(cs + sg, .8, 'c'); } }
    pon(fx, 0, 'F'); pon(fx, 1, 'e'); if (fx > 1.4) { const p = EN(5.8, .4); repPonSK(g, p[0], p[1], 'f'); }
    if (cor) { for (let k = -3; k <= 3; k++) if (Math.abs(fx + k) <= 5) pon(fx + k, k === 0 ? 2.2 : Math.abs(k) === 3 ? 1.4 : 2.4, 'k', 'Ffec'); pon(fx - 2, 3.2, 'k', 'Ffec'); pon(fx + 2, 3.2, 'k', 'Ffec'); for (const sg of [-1, 1]) { const p = EN(fx + sg * 4, .6); if (Math.abs(fx + sg * 4) <= 5.6) repSobreSK(g, p[0], p[1], 'k', 'Ffec'); } }
    else { pon(fx - 1, 2.2, 'k', 'Ffec'); pon(fx, 2.2, 'd', 'Ffec'); pon(fx + 1, 2.2, 'k', 'Ffec'); }
    if (boca === 1) { for (let k = -1; k <= 1; k++) { pon(fx + k, 3.6, 'k', 'Ffeck'); pon(fx + k, 4.6, 'q', 'Ffeck'); } pon(fx - 2, 3.6, 'e'); pon(fx + 2, 3.6, 'e'); }
    else if (boca === 2) { pon(fx, 3.6, 'k', 'Ffeck'); pon(fx + (fx > 1 ? 1 : -1), 3.6, 'k', 'Ffeck'); pon(fx, 4.6, 'q', 'Ffeck'); pon(fx + (fx > 1 ? 1 : -1), 4.6, 'q', 'Ffeck'); }
    else { pon(fx - 1, 3.8, 'e'); pon(fx, 3.8, 'q'); pon(fx + 1, 3.8, 'e'); }
    if (!casco) { /* sin morrión: la raya del pelo pintada y un bollo en la lata */ for (let s = -5; s <= 5; s++) for (let n = -6; n <= -4 + (Math.abs(s) > 3 ? 1 : 0); n++) pon(s, n, s === Math.round(fx * .5) ? 'F' : n === -6 ? 'D' : 'd', 'Ffe'); pon(-2, -5, 'T', 'Ffed'); pon(-1, -5, 't', 'Ffed'); }
    an.cab = EN(0, casco ? -15 : -6); an.boca = EN(fx + (fx > 1 ? 2 : 0), 4); an.frente = EN(fx, -3); });
  /* el morrión: charol, visera, chapa de latón, barboquejo y plumero (el Coronel) o pompón */
  if (casco) C.capa(g => { const alto = cor ? 10 : 8, q = (s, n) => EN(s, n), vis = frente ? 0 : fx > 1.4 ? 1 : 0;
    repPolSK(g, [q(-5.6, -3.6), q(5.8, -3.6), q(6.6, -4 - alto), q(-6.4, -4 - alto)], M.negro, { cur: .7, l: .2 });
    for (let s = -6; s <= 6; s++) { const p = q(s, -4 - alto); repSobreSK(g, p[0], p[1], cor ? 'y' : 'D', 'Ddk'); const p2 = q(s, -4.2); repSobreSK(g, p2[0], p2[1], cor ? 'Y' : 'd', 'Ddk'); }
    if (vis) repTuboSK(g, [q(4.5, -3.4), q(9.2, -2.2)], [1.4, .9], M.negro); else if (frente || Math.abs(fx) <= 1.4) { for (let s = -4; s <= 4; s++) { const p = q(fx * .6 + s, -3); repPonSK(g, p[0], p[1], Math.abs(s) === 4 ? 'k' : 'd'); } }
    /* la chapa */ const cs = frente ? fx * .8 : fx * .9 + 1; for (const [ds, dn, ch] of [[0, -2, 'Y'], [-1, -1, 'y'], [0, -1, 'Y'], [1, -1, 'y'], [-1, 0, 'g'], [0, 0, 'y'], [1, 0, 'g'], [0, 1, 'g']]) { const p = q(cs + ds, -4 - alto * .48 + dn); repSobreSK(g, p[0], p[1], ch, 'Ddk'); }
    desc(g, 2, 2, (r, r2) => q(-5 + r * 10, -5 - r2 * (alto - 2)));
    if (cor) { const b = q(cs, -4 - alto), w = (o.i || 0) % 2 ? .5 : 0, viento = a === 'carga' ? -3 : 0; repTuboSK(g, [b, [b[0] - .5 + viento * .4, b[1] - 3.5], [b[0] - 1.5 + w + viento, b[1] - 7.5]], [1.6, 2.6, 1.5], M.rojo, { l: .15 }); const tp = [b[0] - 1.5 + w + viento, b[1] - 8.5]; repSobreSK(g, tp[0], tp[1], 'X', 'ARrq'); repSobreSK(g, tp[0] + 1, tp[1] + 1, 'W', 'ARrq'); repPonSK(g, b[0], b[1], 'Y'); }
    else { const b = q(cs, -5.2 - alto); repElSK(g, b[0], b[1], 2, 2, ord ? M.blanco : M.rojo); } });
  if (casco) C.capa(g => { /* el barboquejo, por delante de la cara */ if (Math.abs(fx) >= 1.2 && !frente) { const sg = fx > 0 ? -1 : 1; for (let n = -3; n <= 3; n++) { const p = EN(sg * 1.5 + (n > 1 ? -sg * (n - 1) * .8 : 0) + fx * .2, n + .5); repSobreSK(g, p[0], p[1], n % 2 ? 'y' : 'g', 'Ffedkc'); } } }, null, null);
  if (frente) mL = brazo(shL, [0, 0], false, 5);
  /* el saco que trae abrazado */
  if (P.saco) C.capa(g => { const c0 = T([9, -(HIP + 9)]); jugSacoDibSK(g, c0[0], c0[1] + 8, 1); an.saco = [c0[0], c0[1] + 8]; });
  /* lo que lleva en la mano de cerca va por detrás de ella */
  const man = (() => { const S0 = T(shC), a1 = P.bC[0] - P.inc, a2 = P.bC[1] - P.inc, E = [S0[0] + Math.sin(a1) * 7.5, S0[1] + Math.cos(a1) * 7.5]; return [E[0] + Math.sin(a2) * 9.1, E[1] + Math.cos(a2) * 9.1, a2]; })();
  if (P.sable !== undefined) C.capa(g => { const sa = P.sable, u = [Math.sin(sa), Math.cos(sa)], h = [man[0], man[1]], pts = [], rr = []; for (let k = 0; k <= 6; k++) { const s = 2 + k * 3.6, cur = Math.sin(k / 6 * Math.PI) * 1.4; pts.push([h[0] + u[0] * s - u[1] * cur, h[1] + u[1] * s + u[0] * cur]); rr.push(k === 6 ? .5 : 1); }
    repTuboSK(g, pts, rr, M.acero); repElSK(g, h[0] + u[0] * 1, h[1] + u[1] * 1, 2.2, 2.2, M.laton); an.sable = pts[6]; });
  if (P.fusil === 'carga') C.capa(g => { const h = [man[0] - 9, man[1] + 3], f = [man[0] + 13, man[1] - 2]; repTuboSK(g, [h, [man[0] + 2, man[1]]], [1.6, 1.2], M.madera); repTuboSK(g, [[man[0] + 2, man[1]], f], [.8, .6], M.acero); repLineaSK(g, f[0], f[1], f[0] + 8, f[1] - 1.6, 'S'); repLineaSK(g, f[0] + 1, f[1] + 1, f[0] + 6, f[1], 's'); an.punta = [f[0] + 8, f[1] - 1.6]; });
  if (P.gorro) C.capa(g => { const c0 = [man[0] + 6, man[1] + 1]; jugGorroDibSK(g, c0[0], c0[1] + 3); an.gorro = [c0[0], c0[1] + 3]; });
  if (P.bolsa) C.capa(g => { jugBolsaDibSK(g, man[0] + 1, man[1] + 9, 20); an.bolsa = [man[0] + 1, man[1] + 9]; });
  if (P.pluma) C.capa(g => { const p0 = [man[0] + 1, man[1] + 2]; repLineaSK(g, p0[0], p0[1], p0[0] - 3, p0[1] - 9, 'W'); repLineaSK(g, p0[0] - 1, p0[1] - 4, p0[0] - 5, p0[1] - 10, 'X'); repPonSK(g, p0[0], p0[1] + 1, 'k'); an.pluma = [p0[0], p0[1] + 2]; }, null, null);
  if (P.chaco) C.capa(g => { const c0 = [man[0] + 1, man[1] - 4]; repPolSK(g, [[c0[0] - 4, c0[1] - 4], [c0[0] + 5, c0[1] - 5], [c0[0] + 5, c0[1] + 4], [c0[0] - 4, c0[1] + 3]], M.negro, { cur: .7 }); repPonSK(g, c0[0] + 1, c0[1] - 1, 'Y'); repPonSK(g, c0[0] + 1, c0[1], 'y'); repElSK(g, c0[0] - 5, c0[1] - 1, 1.6, 2.4, M.rojo); });
  mC = brazo(shC, frente ? [0, 0] : P.bC, false, 6);
  if (cor) { charr(shC, 0); if (frente) charr(shL, 0); }
  an.mano = [mC[0], mC[1]]; an.manoL = [mL[0], mL[1]]; an.hombro = T([0, -(HIP + 18)]); an.pecho = T([2, -(HIP + 10)]); an.cintura = T([0, -(HIP + 2)]); an.espalda = T([-7, -(HIP + 10)]);
  for (let y = OY + 1; y < H_; y++) if (!P.sinSuelo) C.out[y].fill('.');
  C.out.an = an; return C.out; }
const JUG_SOL_UNA_SK = { repasa: 1.4, daVuelta: 1.4, sinCuerda: .8, firma: 1.6, poneGorro: 1.8, daBotones: 2, cuadra: .5, senala: .6, recoge: 1.2 };   /* las de una vez, con lo que duran de serie (s) */
function jugSolFichaSK(id, nombre, rol, voz, tipo, cab) { if (typeof ELENCO === 'undefined' || ELENCO[id]) return; const [, , OX, OY] = JUG_SOL_DIM_SK;
  ELENCO[id] = { nombre, rol, pelicula: 'Las desventuras de SKI', voz, pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: OX, suelo: OY, cab, sombraW: 13, faceRect: [OX - 12, OY - cab - 4, OX + 14, OY - cab + 28],
    frame(o = {}) { return jugSoldadoDibSK({ ll: 0, ...o, tipo: o.tipo || tipo }); } }; }
jugSolFichaSK('coronel', 'El Coronel Hojalata', 'Soldado de hojalata litografiada: marcial y sentimental, con la llave soldada a la espalda', { base: 196, paso: 1.02, onda: 'square' }, 'coronel', 62);
jugSolFichaSK('tropa', 'La tropa', 'Los soldaditos del Regimiento de Hojalata, todos iguales', { base: 262, paso: 1.02, onda: 'square' }, 'soldado', 56);
/* el cuadro de un soldado en t (sin dibujar) → { id, f, K }: lo usan jugSoldadoSK y los grupos */
function jugSolCuadroSK(t, o = {}) { const tipo = o.tipo || 'soldado', id = tipo === 'coronel' ? 'coronel' : 'tropa', K = jugRelojSK(t, o);
  let anim = o.anim || 'reposo'; if (JUG_SOL_BUCLE_SK[anim] === undefined && JUG_SOL_UNA_SK[anim] === undefined) anim = 'reposo';
  const nB = JUG_SOL_BUCLE_SK[anim], f = { a: anim }; if (tipo === 'ordenanza') f.tipo = tipo; if (o.sem) f.sem = ((Math.round(o.sem) % 6) + 6) % 6;
  if (nB) { if (nB > 1) f.i = (((o.i ?? Math.floor((K.tj * (JUG_SOL_VEL_SK[anim] || 1) * (o.ritmo || 1) + (o.desfase || 0)) * nB)) % nB) + nB) % nB; }
  else { f.n = 16; f.i = Math.round(jugFaseSK(t, o, JUG_SOL_UNA_SK[anim], K.c) * 16); }
  if (o.llave !== false && o.vista !== 'frente') f.ll = nB > 1 && anim !== 'sacudido' && anim !== 'sacude' ? f.i % 4 : ((Math.floor(K.tj * 5) % 4) + 4) % 4;
  const quien = o.quien || id; if ((o.habla ?? (typeof repHablaSK === 'function' && repHablaSK(quien, t))) && Math.floor(K.tj * 7) % 2 === 0) f.boca = 1; if (o.boca !== undefined) f.boca = o.boca;
  if (o.gira) f.gira = jugQSK(repClampSK(o.gira, -1, 1), 4); if (o.casco === false) f.casco = false; if (o.vista === 'frente') f.vista = 'frente'; if (o.fusil !== undefined) f.fusil = !!o.fusil;
  if (anim === 'baila' && o.suelto) f.suelto = jugQSK(repClampSK(o.suelto), 2); if (anim === 'pasaRevista' && o.ins) f.ins = jugQSK(repClampSK(o.ins), 3);
  if (anim === 'senala' && o.ang !== undefined) f.ang = jugQSK(o.ang, 8); if (anim === 'sacudido' && o.lev) f.lev = jugQSK(repClampSK(o.lev), 3);
  return { id, f, K, anim }; }
/* cuánto avanza (cm) entre dos instantes de película andando con `anim` y la cuerda que haya (para que los pies no patinen; multiplícalo por dir) */
function jugCaminoSK(anim, t0, t1, o = {}) { const a = jugRelojSK(t0, o).tj, b = jugRelojSK(t1, o).tj; return (b - a) * (JUG_SOL_VEL_SK[anim] || 1) * (o.ritmo || 1) * (JUG_SOL_PASO_SK[anim] || 0) * REP_CELL_SK * (o.k ?? 1); }
function jugSoldadoSK(put_, t, x, z, o = {}) { const Q = jugSolCuadroSK(t, o), cor = Q.id === 'coronel';
  const R = jugPintaSK(put_, Q.id, Q.f, x, z, { quien: Q.id, pos: cor || o.pos === true, ...o }, cor ? 62 : 56); R.cuerda = Q.K.c; R.anim = Q.anim; R.u = Q.f.n ? Q.f.i / Q.f.n : undefined; return R; }
function jugCoronelSK(put_, t, x, z, o = {}) { return jugSoldadoSK(put_, t, x, z, { ...o, tipo: 'coronel' }); }
function jugOrdenanzaSK(put_, t, x, z, o = {}) { return jugSoldadoSK(put_, t, x, z, { sem: 4, ...o, tipo: 'ordenanza' }); }
/* LA TROPA, por docenas: n soldaditos desde (x0, z0) cada (o.dx, o.dz) cm. Un blit por soldado (los cuadros son los mismos para todos: la semilla solo
   cambia los desconchones, seis juegos). o.cada(i) → opciones de ese soldado (anim, cuerda, fase, gira, rot, y…) o null para saltárselo. */
function jugTropaSK(put_, t, x0, z0, n, o = {}) { const dx = o.dx ?? -64, dz = o.dz ?? 0, L = [];
  for (let i = 0; i < n; i++) { const e = o.cada ? o.cada(i) : {}; if (e === null) { L.push(null); continue; } const q = { ...o, cada: undefined, sem: (o.sem || 0) + i * 5 + (i >> 1), pos: i === 0 && o.pos !== false, ...e };
    L.push(jugSoldadoSK(put_, t, x0 + i * dx + (q.ox || 0), z0 + i * dz + (q.oz || 0), q)); }
  return L; }
/* DOS ORDENANZAS Y UNO RÍGIDO COMO UNA TABLA. (x, z): donde está plantado el rígido. o.u 0…1: de 0 a .35 lo agarran (uno por los hombros y otro por las botas),
   hasta .7 lo tumban sin que se doble y de ahí en adelante lo llevan (mueve x tú: jugCaminoSK('lleva', …)). o.dir: hacia dónde se lo llevan. */
function jugCamillaSK(put_, t, x, z, o = {}) { const u = o.u === undefined ? 1 : repClampSK(o.u), dir = o.dir === -1 ? -1 : 1, cm = REP_CELL_SK * (o.k ?? 1), base = { k: o.k, noche: o.noche, luz: o.luz, cuerda: o.cuerda, fase: o.fase, y: o.y, a: o.a };
  const coge = repClampSK(u / .35), tumba = jugSuaveSK((u - .35) / .35), lleva = u >= .7, rot = -tumba * Math.PI / 2, alto = tumba * 20 * cm;
  const A = jugOrdenanzaSK(put_, t, x - dir * (30 - 4 * tumba) * cm, z + .4, { ...base, dir, anim: lleva ? 'lleva' : 'recoge', u: lleva ? undefined : .5 + coge * .5, sem: 4 });
  const B = jugOrdenanzaSK(put_, t, x + dir * (30 + 16 * tumba) * cm, z + .4, { ...base, dir, anim: lleva ? 'lleva' : 'recoge', u: lleva ? undefined : .5 + coge * .5, sem: 9, desfase: .5 });
  const S = jugSoldadoSK(put_, t, x + dir * 20 * tumba * cm, z, { ...base, dir, anim: 'rigido', cuerda: 0, sem: o.sem ?? 2, rot, ancla: [0, 0], y: (o.y || 0) + alto + (lleva ? Math.abs(Math.sin(jugRelojSK(t, o).tj * JUG_SOL_VEL_SK.lleva * JUG_TAU_SK)) * 1.5 * cm : 0), sombra: false, pos: false });
  return { delante: B, detras: A, rigido: S, lleva }; }
/* EL CARRO DE LOS PARADOS: una caja de cerillas con ruedas de botón y lanza de palillo. o.n: cuántos lleva apilados (0…11), como leña.
   (x, z): el centro de la caja; el fondo de la caja queda a 22 cm. o.dist: lo que ha rodado (cm) · o.dir */
function jugCarroDibSK(o = {}) { const C = repCuadroSK(96, 34, 44, 30), M = JUG_MAT_SK, g0 = o.giro || 0;
  C.capa(g => { /* la lanza */ repTuboSK(g, [[34, -10], [48, -6]], [.9, .8], M.madera); repPonSK(g, 48, -6, 'T'); });
  C.capa(g => { /* la caja: cartón de cerillas, con su raspador y su etiqueta */ repPolSK(g, [[-36, -19], [36, -19], [35, -7], [-35, -7]], 'UBBbn', { cur: .5 });
    for (let x = -34; x <= 34; x++) { repSobreSK(g, x, -19, 'U', 'Bb'); repSobreSK(g, x, -8, 'n', 'Bb'); if (x > -32 && x < -6) for (let y = -17; y <= -10; y++) repSobreSK(g, x, y, (x + y) % 2 ? 'o' : 'O', 'UBbn'); }
    repFilasSK(g, 2, -17, ['WWWWWWWWWWWWWWWWWWWWWWWWWW', 'WRRWRWRWWRRWRWRWRRWWRWRRWW', 'WRWWRRRWWRWWRRRWRWWWRWRWWW', 'WRRWRWRWWRRWRWRWRRWWRWRRWW', 'WwwwwwwwwwwwwwwwwwwwwwwwwW', 'WWiiWiiiWiWiiWWiiiWiWiiWWW', 'wwwwwwwwwwwwwwwwwwwwwwwwww']); });
  for (const cx of [-22, 22]) C.capa(g => { /* las ruedas: botones de cuatro agujeros */ repElSK(g, cx, -6.5, 6.5, 6.5, 'YYygG', { l: .1 }); for (let a = 0; a < 6.283; a += .5) repSobreSK(g, cx + Math.cos(a) * 4.6, -6.5 + Math.sin(a) * 4.6, 'g', 'Yy');
    for (let k = 0; k < 4; k++) { const a = g0 + k * Math.PI / 2 + .78; repPonSK(g, cx + Math.cos(a) * 2, -6.5 + Math.sin(a) * 2, 'k'); } });
  return C.out; }
if (typeof ELENCO !== 'undefined' && !ELENCO.jugCarro) ELENCO.jugCarro = { nombre: 'El carro de los parados', rol: 'utilería', pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: 44, suelo: 30, sombraW: 60, frame(o = {}) { return jugCarroDibSK(o); } };
function jugCarroSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1, cm = REP_CELL_SK * k, n = Math.max(0, Math.min(11, Math.round(o.n ?? 10))), y = o.y ?? 0;
  const giro = ((Math.round(((o.dist ?? x) / (6.5 * cm)) / (Math.PI / 6)) % 3) + 3) % 3, R = jugPintaSK(put_, 'jugCarro', giro ? { giro: giro * Math.PI / 6 } : {}, x, z, { ...o, pos: false, sombraW: 62 }, 8);
  /* los apilados: tres capas, cabeza con pies; los de detrás asoman por encima */
  R.sitios = []; for (let i = 0; i < 11; i++) { const capa = Math.floor(i / 4), col = i % 4, al = capa % 2 ? -1 : 1, sx = x + dir * al * (29 - col * .8 - (capa === 2 ? 3 : 0)) * cm, sy = y + (20 + capa * 12 + col * 2.2) * cm, sz = z + 3 - col;
    R.sitios.push([sx, sy, sz, dir * al]); if (i < n) jugSoldadoSK(put_, t, sx, sz, { anim: 'rigido', cuerda: 0, sem: i * 3 + 1, dir: dir * al, rot: -Math.PI / 2, ancla: [0, 0], y: sy, k, noche: o.noche, luz: o.luz, sombra: false, pos: false, zs: z + .5 - capa * .05 - col * .1 + 1 }); }
  R.lanza = [x + dir * 48 * cm, y + 6 * cm, z]; R.tope = [x, y + (20 + Math.ceil(n / 4) * 12) * cm, z]; return R; }
/* =====================================================================
   2 · LA MARQUESA DE BISCUIT Y LAS DOCE DE LA CORTE (porcelana)
   ===================================================================== */
const JUG_MUN_DIM_SK = [92, 80, 38, 70];          /* ancho, alto, columna del pie, fila del suelo */
const JUG_MUN_BUCLE_SK = { sentada: 1, anda: 4, baja: 4, carga: 4, baila: 8, traeSaco: 4, enPie: 1 };
const JUG_MUN_VEL_SK = { anda: .9, baja: .8, carga: 1.1, baila: .75, traeSaco: .8 };
const JUG_MUN_PASO_SK = { anda: 14, baja: 12, carga: 16, traeSaco: 12 };                                    /* px por ciclo */
const JUG_MUN_UNA_SK = { alarga: 3, toca: 1.6, tocaGrieta: 2.4, poneTapete: 2.4, daBotones: 2.4, senala: 1.6, sinCuerda: .9, desmayo: 1.1, echaTerron: 1.6 };
const JUG_MUN_ESTILO_SK = [0, 1, 2, 3, 4, 0, 3, 2, 4, 1, 0, 2], JUG_MUN_GRIETA_SK = [0, 1, 2, 0, 3, 1, 0, 2, 1, 3, 0, 2];
/* la pose (todo en px de rejilla, ángulos en rad desde «colgando», hacia delante positivos) */
function jugMunPoseSK(a, ph, o) { const S = jugSuaveSK, w = Math.sin(ph * JUG_TAU_SK), w2 = Math.sin(ph * 2 * JUG_TAU_SK);
  const P = { sent: true, inc: 0, dy: 0, cab: 0, bC: [.12, .5], bL: [.1, .45], ojos: 0, falda: 0, boca: 0 };
  if (a === 'alarga') { const u = S(ph); P.bC = [.12 + 1.2 * u, .5 + 1.0 * u]; }
  else if (a === 'toca') { const k = ph < .15 ? 0 : Math.max(0, Math.sin((ph - .15) / .85 * 2 * Math.PI)) ; P.bC = [1.32, 1.5]; P.toc = (ph > .15 && ph < .4) || (ph > .62 && ph < .88) ? 1.6 : 0; P.dedo = 1; void k; }
  else if (a === 'tocaGrieta') { const u = jugTramoSK(ph, 0, .4, .75, 1); P.bC = [.12 + .9 * u, .5 + 2.25 * u]; P.cab = .06 * u; P.ojos = u > .6 ? 1 : 0; }
  else if (a === 'poneTapete') { const u = jugTramoSK(ph, 0, .45, .8, 1); P.bC = [.12 + 1.35 * u, .5 + 1.25 * u]; P.bL = [.1 + 1.3 * u, .45 + 1.3 * u]; P.tapete = ph < .8 ? u : 0; }
  else if (a === 'daBotones') { const u = jugTramoSK(ph, 0, .45, .85, 1); P.bC = [.12 + 1.1 * u, .5 + .95 * u]; P.bolsa = ph < .72; }
  else if (a === 'senala') { const u = S(ph), an = o.ang ?? 1.75; P.bC = [.12 + (an - .3) * u, .5 + (an - .4) * u]; P.dedo = 1; }
  else if (a === 'sinCuerda') { const u = S(ph); P.inc = .1 * u; P.cab = .22 * u; P.ojos = u > .5 ? 1 : 0; P.boca = 1; }
  else if (a === 'desmayo') { const u = ph < .25 ? 0 : S((ph - .25) / .75), sus = jugTramoSK(ph, 0, .1, .2, .3); P.inc = -.07 * sus + 1.22 * u * u; P.cab = -.1 * sus + .35 * u; P.ojos = ph < .25 ? 3 : 2; P.bC = [.12 + .5 * u, .5 + .6 * u]; P.bL = [.1 + .6 * u, .45 + .7 * u]; P.cae = u; P.boca = ph < .3 ? 1 : 0; }
  else if (a === 'echaTerron') { const u = jugTramoSK(ph, 0, .35, .75, 1); P.bC = [.12 + 1.15 * u, .5 + 1.2 * u]; P.terron = ph < .55 ? 1 : 0; P.dedo = ph >= .55 && ph < .8 ? 1 : 0; }
  else if (a === 'enPie') { P.sent = false; }
  else if (a === 'anda') { P.sent = false; P.dy = -Math.abs(w) * .9; P.falda = w * 1.2; P.inc = .03; }
  else if (a === 'baja') { P.sent = false; P.inc = .14; P.dy = -Math.max(0, w) * 2.2; P.falda = -1 + w * .8; P.bC = [1.2, 1.5]; P.abanico = 1; P.bL = [.5, .9]; P.ceno = 1; }
  else if (a === 'carga') { P.sent = false; P.inc = .2; P.dy = -Math.abs(w) * 1.4; P.falda = -1.6 + w; P.bC = [2.5 + .12 * w, 2.9 + .12 * w]; P.cuchara = 1; P.bL = [.9, 1.5]; P.boca = 1; P.ceno = 1; }
  else if (a === 'traeSaco') { P.sent = false; P.dy = -Math.abs(w) * .8; P.falda = w; P.inc = -.06; P.bC = [.9, 1.75]; P.bL = [1, 1.8]; P.saco = 1; }
  else if (a === 'baila') { const su = repClampSK(o.suelta || 0); P.sent = false; P.inc = w * (.035 + .09 * su); P.dy = -Math.abs(w2) * (.5 + 1.2 * su); P.falda = w * (1.2 + 2.2 * su); P.bC = [1.25 - .2 * su * w, 1.5]; P.bL = [1.15, 1.75 + .2 * su * w2]; P.cab = -w * .12 * su; P.ceno = su < .5 ? 1 : 0; P.sonrie = su > .75 ? 1 : 0; }
  return P; }
/* el cuadro de una muñeca. o: { tipo: 'marquesa' | 'corte', sem 0…11, a, i, n, mira -1…1 (los ojos), parp, vista: 'frente', ll (llave), boca, ang, suelta } */
function jugMunecaDibSK(o = {}) { const [W_, H_, OX, OY] = JUG_MUN_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), M = JUG_MAT_SK, a = o.a || 'sentada', marq = o.tipo === 'marquesa', sem = ((o.sem | 0) % 12 + 12) % 12;
  const nB = JUG_MUN_BUCLE_SK[a], ph = nB ? (o.i || 0) / nB : (o.i ?? (o.n || 16)) / (o.n || 16), P = jugMunPoseSK(a, ph, o), frente = o.vista === 'frente' && P.sent && a !== 'alarga';
  const VE = marq ? M.vestido : JUG_MAT_VESTIDO_SK[sem % 6], PE = marq ? M.pelo : JUG_MAT_PELO_SK[(sem + Math.floor(sem / 6) * 2 + 1) % 6], estilo = marq ? 5 : JUG_MUN_ESTILO_SK[sem], grieta = marq ? 9 : JUG_MUN_GRIETA_SK[sem];
  const hip = P.sent ? [frente ? 0 : -1, -16] : [0, -24 + P.dy], ci = Math.cos(P.inc), si = Math.sin(P.inc), an = {};
  /* del cuerpo (dx hacia delante, up hacia arriba, desde la cadera) a la rejilla */
  const TT = (dx, up) => [hip[0] + dx * ci + up * si, hip[1] - up * ci + dx * si];
  const mira = repClampSK(o.mira || 0, -1, 1), boca = o.boca ?? P.boca, ojos = o.parp ? 2 : P.ojos;
  const brazo = (sh, ang, lejos) => { const S0 = TT(sh[0], sh[1]), a1 = ang[0] - P.inc, a2 = ang[1] - P.inc, E = [S0[0] + Math.sin(a1) * 6, S0[1] + Math.cos(a1) * 6], u2 = [Math.sin(a2), Math.cos(a2)], Hn = [E[0] + u2[0] * (6.4 + (lejos ? 0 : P.toc || 0)), E[1] + u2[1] * (6.4 + (lejos ? 0 : P.toc || 0))];
    C.capa(g => { repTuboSK(g, [E, Hn], [1.5, 1.2], lejos ? 'NNzxx' : M.biscuit); repTuboSK(g, [S0, E], [2.6, 2], lejos ? VE[2] + VE[2] + VE[3] + VE[4] + VE[4] : VE, { l: lejos ? -.1 : .15 });
      /* el puño de puntilla y la mano (con su craquelado) */ for (let n = -2; n <= 2; n++) repSobreSK(g, E[0] + u2[0] * .6 - u2[1] * n, E[1] + u2[1] * .6 + u2[0] * n, n === -2 ? 'X' : 'W');
      repElSK(g, Hn[0] + u2[0] * .8, Hn[1] + u2[1] * .8, 1.7, 1.6, lejos ? 'NNzxx' : M.biscuit); repSobreSK(g, (E[0] + Hn[0]) / 2, (E[1] + Hn[1]) / 2 + 1, 'a', 'ZNz');
      if (P.dedo && !lejos) { repPonSK(g, Hn[0] + u2[0] * 2.8, Hn[1] + u2[1] * 2.8, 'N'); repPonSK(g, Hn[0] + u2[0] * 3.8, Hn[1] + u2[1] * 3.8, 'Z'); } });
    return [Hn[0] + u2[0] * 1.2, Hn[1] + u2[1] * 1.2, a2]; };
  const shC = frente ? [-6.5, 10] : [-.5, 10], shL = frente ? [6.5, 10] : [2.5, 10.4];
  let mC, mL;
  /* la llave, en la espalda (de frente no se ve) */
  if (!frente && o.ll !== undefined && o.ll !== null) { C.capa(g => { const p = TT(-4.6, 7); jugLlaveDibSK(g, p[0], p[1], o.ll, -1); }); const p = TT(-4.6, 7); an.llave = [p[0] - 6, p[1]]; }
  /* el pelo de detrás: la melena, los tirabuzones, las trenzas */
  const hc = TT(frente ? 0 : 1.2, 19 + (P.cae ? -1.5 * P.cae : 0)), ah = P.inc + P.cab, uh = [Math.cos(ah), Math.sin(ah)], EN = (s, n) => [hc[0] + uh[0] * s - uh[1] * n, hc[1] + uh[1] * s + uh[0] * n], fx = frente ? 0 : 2.2;
  C.capa(g => { if (estilo === 0 || estilo === 5) { /* tirabuzones */ const L = frente ? [-7, -5, 5, 7] : [-7, -5.4, -3.6]; L.forEach((s, k) => { const p0 = EN(s, -2), n = estilo === 5 ? 9 : 11; for (let j = 0; j < n; j++) { const q = EN(s + Math.sin(j * 1.6 + k) * .9, -2 + j); repElSK(g, q[0], q[1], 1.5, 1.2, PE, { l: j % 2 ? -.15 : .2 }); } void p0; }); }
    else if (estilo === 4) { /* trenzas */ const L = frente ? [-7, 7] : [-6.4]; L.forEach(s => { for (let j = 0; j < 13; j++) { const q = EN(s + (j % 2 ? .5 : -.5), -1 + j); repElSK(g, q[0], q[1], 1.5, 1.1, PE, { l: j % 2 ? -.2 : .2 }); } const q = EN(s, 12.6); repPonSK(g, q[0], q[1], 'R'); repPonSK(g, q[0] - 1, q[1], 'r'); repPonSK(g, q[0] + 1, q[1] + 1, 'R'); }); }
    else if (estilo === 3) { /* melena corta */ const q = EN(frente ? 0 : -1.5, 1); repElSK(g, q[0], q[1], frente ? 8 : 7, 7.6, PE, { rot: ah }); } });
  if (!frente) mL = brazo(shL, P.bL, true);
  /* la falda: campana hasta el suelo con dos volantes de puntilla (sentada: las rodillas por delante de la silla) */
  C.capa(g => { const f = P.falda || 0, ps = [0, 0], pol = !P.sent ? [[hip[0] - 3.6, hip[1] + 1], [hip[0] + 3.8, hip[1] + 1], [hip[0] + 8 + f * .4, -12], [hip[0] + 11 + f, 0], [hip[0] - 11 + f * .6, 0], [hip[0] - 8 + f * .2, -12]]
      : frente ? [[-5, -17], [5, -17], [10, -12], [11.5, 0], [-11.5, 0], [-10, -12]] : [[-5.5, -18], [4.5, -18.5], [11, -17], [13.4, -13], [13.6, 0], [1, 0], [-1, -8], [-6.5, -12]];
    repPolSK(g, pol, VE, { cur: .7, l: .12 }); void ps;
    const y0 = hip[1] + 1; for (let y = y0; y <= 0; y++) for (let x = -16; x <= 18; x++) { const v = repLeeSK(g, x, y); if (!VE.includes(v) || v === '.') continue;
      const r = repHashSK(x * 1.3 + sem, y * 2.1); if (y >= -1) repPonSK(g, x, y, (x + (y ? 1 : 0)) % 2 ? 'X' : 'W'); else if (y === -2) repPonSK(g, x, y, x % 2 ? 'W' : 'w'); else if (y === -9 || y === -10) repPonSK(g, x, y, y === -10 ? ((x & 1) ? 'X' : 'W') : ((x & 1) ? 'w' : 'W'));
      else if (marq && ((x + 40) % 5 === 0) && y < -11 && r < .8) repPonSK(g, x, y, VE[3]); else if (!marq && sem % 3 === 1 && (x + y + 60) % 4 === 0) repPonSK(g, x, y, VE[0]); else if (!marq && sem % 3 === 2 && (y + 60) % 4 === 0 && y < -11) repPonSK(g, x, y, VE[3]); } });
  /* el cuerpo: corpiño, fajín con lazo, cuello de puntilla */
  C.capa(g => { const pol = frente ? [TT(-5, 0), TT(5, 0), TT(6, 9.6), TT(3, 11.6), TT(-3, 11.6), TT(-6, 9.6)] : [TT(-3.6, 0), TT(3.8, 0), TT(4.4, 9.4), TT(2.4, 11.6), TT(-1.6, 11.6), TT(-3.6, 9.4)]; repPolSK(g, pol, VE, { cur: .6, l: .1 });
    for (let k = -6; k <= 6; k++) { const p = TT(k, .4), p2 = TT(k, 1.4); repSobreSK(g, p[0], p[1], marq ? 'y' : 'w', VE); repSobreSK(g, p2[0], p2[1], marq ? 'Y' : 'W', VE); }
    const cx = frente ? 0 : 1.6; for (let k = -3; k <= 3; k++) { const p = TT(cx + k * (frente ? 1 : .8), 11 - Math.abs(k) * .5); repSobreSK(g, p[0], p[1], k % 2 ? 'W' : 'X', VE); const p2 = TT(cx + k * (frente ? 1 : .8), 10 - Math.abs(k) * .5); repSobreSK(g, p2[0], p2[1], 'W', VE); }
    if (marq) { const b = TT(cx + .6, 8.4); repSobreSK(g, b[0], b[1], 'Y'); repSobreSK(g, b[0], b[1] + 1, 'g'); repSobreSK(g, b[0] - 1, b[1], 'y'); repSobreSK(g, b[0] + 1, b[1], 'c'); } else { for (let k = 0; k < 3; k++) { const b = TT(cx + .4, 8 - k * 2.2); repSobreSK(g, b[0], b[1], 'X', VE); } }
    if (!frente) { /* el lazo de la espalda */ const b = TT(-4.2, 1.2); repElSK(g, b[0], b[1] - 1.2, 2, 1.5, marq ? M.laton : M.blanco); repElSK(g, b[0] - .6, b[1] + 1.6, 1.3, 2, marq ? M.laton : M.blanco); } });
  /* el cuello y la cabeza */
  C.capa(g => { const n0 = TT(frente ? 0 : .9, 12.4); repElSK(g, n0[0], n0[1], 1.8, 1.8, 'NNzzx'); });
  C.capa(g => { repElSK(g, hc[0], hc[1], 6.3, 6.7, M.biscuit, { rot: ah, l: .18 });
    const pon = (s, n, ch, solo = 'ZNzxaCc') => { const p = EN(s, n); repSobreSK(g, p[0], p[1], ch, solo); };
    /* el craquelado: hilos finísimos */ for (let k = 0; k < 9; k++) { const s = (repHashSK(k * 3.3 + sem, 7) - .5) * 10, n = (repHashSK(k * 5.1 + sem, 9) - .5) * 11; if (Math.abs(s - fx) < 4.6 && n > -3.4 && n < 4.2) continue; pon(s, n, 'a', 'ZNz'); if (k % 2) pon(s + 1, n + 1, 'a', 'ZNz'); }
    /* el colorete */ for (const sg of frente ? [-1, 1] : [-1, 1]) { const cs = fx + sg * 3.4 + (frente ? 0 : sg < 0 ? .4 : -.2); if (Math.abs(cs) > 5.4) continue; pon(cs, 2, 'C', 'ZNz'); pon(cs, 3, 'C', 'ZNz'); pon(cs - sg * 1, 2.4, 'C', 'ZNz'); if (marq) pon(cs, 2.4, 'c', 'ZNzC'); }
    /* los ojos de cristal (lo único que se mueve) y las pestañas pintadas */
    const OJ = frente ? [[-3, 3], [3, 3]] : [[fx - 2.6, 3], [fx + 2.6, 2]];
    OJ.forEach(([s0, wd], k) => { const x0 = s0 - (wd - 1) / 2; if (ojos === 2) { for (let j = 0; j < wd; j++) { pon(x0 + j, -.2, 'x'); pon(x0 + j, .8, 'k'); } return; }
      for (let j = 0; j < wd; j++) { const iris = wd === 3 ? (mira < -.33 ? j === 0 : mira > .33 ? j === 2 : j === 1) || (Math.abs(mira) > .8 && j === 1) : (mira < -.33 ? j === 0 : mira > .33 ? j === 1 : j === (k ? 0 : 1));
        pon(x0 + j, -1.2, ojos === 1 ? 'x' : ojos === 3 ? 'Z' : (iris ? 'J' : 'Z')); pon(x0 + j, -.2, iris ? (ojos === 3 ? 'J' : 'k') : 'Z'); if (iris && ojos !== 3 && ojos !== 1) pon(x0 + j, -1.2, 'I'); }
      for (let j = -1; j <= wd; j++) pon(x0 + j, ojos === 3 ? -3.2 : -2.2, j === -1 || j === wd ? 'x' : 'k'); if (ojos !== 3) pon(x0 + (k || frente && k === 1 ? wd : -1), -3.2, 'k');
      /* la ceja, fina */ for (let j = 0; j < wd; j++) pon(x0 + j + (P.ceno ? 0 : 0), (ojos === 3 ? -5.4 : -4.4) + (P.ceno ? (k === 0 ? (frente ? j : j) * .5 : -j * .5 + .5) * (frente && k === 0 ? 1 : 1) : 0), 'x'); });
    /* la nariz y la boca de piñón */ pon(fx + (frente ? 0 : 1), 1.2, 'z'); pon(fx + (frente ? 0 : .6), 3.6, 'c'); pon(fx + (frente ? 1 : 1.6), 3.6, P.sonrie ? 'c' : 'R'); if (boca) { pon(fx + (frente ? 0 : .6), 4.6, 'q'); pon(fx + (frente ? 1 : 1.6), 4.6, 'r'); } else if (P.sonrie) { pon(fx - .4, 3, 'c'); pon(fx + 2.6, 3, 'c'); }
    /* la grieta */
    if (grieta === 9) { /* la de la Marquesa: en la mejilla, pegada con mimo: el hilo de cola dorada */ const G = [[fx - 4.4, -.6], [fx - 3.6, .6], [fx - 4, 1.6], [fx - 3, 2.6], [fx - 3.4, 3.8], [fx - 2.6, 4.8], [fx - 2.8, 5.8]]; G.forEach(([s, n], k) => pon(s + (frente ? 7.4 : 0), n, k % 2 ? 'y' : 'Y')); pon(fx - 2 + (frente ? 7.4 : 0), 2.4, 'g'); an.mejilla = EN(fx - 3.4 + (frente ? 7.4 : 0), 2.6); }
    else if (grieta === 1) { [[-1, -5.6], [0, -4.8], [-.4, -3.8], [.6, -3]].forEach(([s, n]) => pon(fx + s - 1, n, 'x', 'ZNza')); }
    else if (grieta === 2) { [[2, 5.8], [1.2, 5], [1.8, 4.2], [3, 4.6]].forEach(([s, n]) => pon(fx + s - 3, n, 'x', 'ZNzaC')); }
    else if (grieta === 3) { [[-5, 1], [-4.4, 2], [-5, 3], [-4, 3.6]].forEach(([s, n]) => pon(s + (frente ? 9.6 : fx - 1.4), n, 'x', 'ZNzaC')); pon(frente ? 5.4 : fx - 5.6, 4.4, 'd', 'ZNzaC'); }
    an.cab = EN(0, estilo === 5 ? -15 : estilo === 1 ? -10.5 : -8); an.boca = EN(fx + 1.4, 4); an.frente = EN(fx, -4); an.sien = EN(fx - 5, -2); });
  /* el pelo de arriba: flequillo y lo suyo (moño, cofia, lazo, la peluca empolvada y la diadema de la Marquesa) */
  C.capa(g => { const cup = (s0, s1, n0, fn) => { for (let s = s0; s <= s1; s += .5) for (let n = n0; n <= 1; n += .5) { const rr = (s * s) / 44 + (n * n) / 50; if (rr > 1.08) continue; if (fn(s, n)) { const p = EN(s, n), sh = n > -4 ? (s < -3 ? PE[3] : PE[2]) : (s > 1 ? PE[0] : PE[1]); repPonSK(g, p[0], p[1], sh); } } };
    if (frente) cup(-7, 7, -8, (s, n) => n < -4.2 + Math.abs(s) * .25 || Math.abs(s) > 5.2); else cup(-7, 7, -8, (s, n) => n < -4.6 + (s < 0 ? 0 : s * .22) || s < -2.6 - Math.max(0, n) * .3);
    for (let s = -5; s <= 5; s++) { const p = EN(s, -4 + Math.abs(s % 2) + (frente ? 0 : s > 3 ? 1 : 0)); if (frente || s > -3) repSobreSK(g, p[0], p[1], PE[1], 'ZNza'); }
    if (estilo === 1) { const q = EN(frente ? 0 : -1.5, -9); repElSK(g, q[0], q[1], 3.6, 3, PE, { l: .2 }); const r2 = EN(frente ? 0 : -1.5, -7); for (let k = -3; k <= 3; k++) repSobreSK(g, r2[0] + k, r2[1], 'R'); }
    else if (estilo === 2) { /* la cofia de puntilla */ for (let s = -7; s <= 7; s += .5) for (let n = -8.6; n <= -3.4; n += .5) { if ((s * s) / 52 + (n * n) / 76 > 1.05) continue; if (!frente && s > 4.5 && n > -6) continue; const p = EN(s, n); repPonSK(g, p[0], p[1], n > -4.4 ? (Math.round(s) % 2 ? 'X' : 'w') : s > 1 ? 'X' : 'W'); } const q = EN(frente ? 6 : -5, -3); repPonSK(g, q[0], q[1], '1'); repPonSK(g, q[0], q[1] + 1, '1'); repPonSK(g, q[0] - 1, q[1] + 2, 'B'); }
    else if (estilo === 3) { /* el lazo grande */ const q = EN(frente ? 0 : -.5, -8.4); repElSK(g, q[0] - 3, q[1], 2.8, 2.2, M.rojo, { l: .2 }); repElSK(g, q[0] + 3, q[1], 2.8, 2.2, M.rojo, { l: .2 }); repPonSK(g, q[0], q[1], 'q'); repPonSK(g, q[0], q[1] + 1, 'r'); }
    else if (estilo === 5) { /* la peluca alta, empolvada, con sus bucles; la diadema y la pluma */ const q = EN(frente ? 0 : -1, -10); repElSK(g, q[0], q[1], 6.2, 5.4, PE, { rot: ah, l: .25 }); const q2 = EN(frente ? 0 : -1.6, -14.4); repElSK(g, q2[0], q2[1], 4.2, 3, PE, { rot: ah, l: .3 });
      for (const [s, n] of [[-5, -8], [-2, -9.6], [2, -9.4], [5, -8], [-3.6, -13], [0, -14], [3, -13.4]]) { const p = EN(s + (frente ? 0 : -1), n); repSobreSK(g, p[0], p[1], PE[3]); repSobreSK(g, p[0] + 1, p[1], PE[2]); repSobreSK(g, p[0], p[1] - 1, PE[0]); }
      for (let s = -4; s <= 5; s++) { const p = EN(s + (frente ? 0 : .6), -6.2 - (Math.abs(s) % 2 ? 0 : .8)); repPonSK(g, p[0], p[1], s % 2 ? 'Y' : 'y'); } const j = EN(frente ? .5 : 1.2, -7.6); repPonSK(g, j[0], j[1], 'c'); repPonSK(g, j[0], j[1] - 1, 'Y');
      const f0 = EN(frente ? -3 : -3.6, -15.6); repTuboSK(g, [f0, [f0[0] - 1.6, f0[1] - 3], [f0[0] - 4, f0[1] - 4.6]], [1.2, 1.6, 1], M.blanco); } });
  if (frente) mL = brazo(shL, [-(P.bL[0]), P.bL[1] * .2], false);
  /* lo que lleva abrazado, y lo de la mano de cerca */
  if (P.saco) C.capa(g => { const c0 = TT(8.5, 2); jugSacoDibSK(g, c0[0], c0[1] + 6, 1, sem); an.saco = [c0[0], c0[1] + 6]; });
  const man = (() => { const S0 = TT(shC[0], shC[1]), a1 = P.bC[0] - P.inc, a2 = P.bC[1] - P.inc, E = [S0[0] + Math.sin(a1) * 6, S0[1] + Math.cos(a1) * 6]; return [E[0] + Math.sin(a2) * 7.8, E[1] + Math.cos(a2) * 7.8, a2]; })();
  if (P.cuchara) C.capa(g => { const u = [Math.sin(man[2]), Math.cos(man[2])], e = [man[0] + u[0] * 9, man[1] + u[1] * 9]; repLineaSK(g, man[0], man[1], e[0], e[1], 'S'); repElSK(g, e[0] + u[0] * 1.6, e[1] + u[1] * 1.6, 1.7, 2.2, M.acero, { rot: -man[2] }); an.punta = [e[0] + u[0] * 3, e[1] + u[1] * 3]; });
  if (P.abanico) C.capa(g => { for (let k = -3; k <= 3; k++) { const aa = man[2] + k * .16, e = [man[0] + Math.sin(aa) * 8.5, man[1] + Math.cos(aa) * 8.5]; repLineaSK(g, man[0], man[1], e[0], e[1], k % 2 ? 'W' : 'X'); repPonSK(g, e[0], e[1], 'c'); } an.punta = [man[0] + Math.sin(man[2]) * 9, man[1] + Math.cos(man[2]) * 9]; });
  if (P.bolsa) C.capa(g => { jugBolsaDibSK(g, man[0] + 1, man[1] + 9, 20); an.bolsa = [man[0] + 1, man[1] + 9]; });
  if (P.terron) C.capa(g => { repFilasSK(g, Math.round(man[0]), Math.round(man[1]) + 1, ['XW', 'Ww']); an.terron = [man[0] + 1, man[1] + 2]; });
  if (frente) mC = brazo(shC, [P.bC[0] > .6 ? P.bC[0] * .5 : P.bC[0], P.bC[1] > 1 ? P.bC[1] : P.bC[1] * .2], false); else mC = brazo(shC, P.bC, false);
  if (P.tapete) C.capa(g => { const c0 = [(mC[0] + mL[0]) / 2 + 2, Math.min(mC[1], mL[1]) + 1]; jugTapeteDibSK(g, c0[0], c0[1], 0); an.tapete = c0; }, null, null);
  an.mano = [mC[0], mC[1]]; an.manoL = [mL[0], mL[1]]; an.hombro = TT(frente ? -6.5 : 0, 11.4); an.hueco = TT(frente ? -6.5 : -.5, 8); an.pecho = TT(frente ? 0 : 2.6, 6); an.cintura = TT(0, 0); an.espalda = TT(-4, 7); an.asiento = [hip[0], hip[1] + 1]; an.plato = TT(frente ? 0 : 11, 6.5);
  for (let y = OY + 1; y < H_; y++) C.out[y].fill('.');
  C.out.an = an; return C.out; }
function jugMunFichaSK(id, nombre, rol, voz, tipo, cab) { if (typeof ELENCO === 'undefined' || ELENCO[id]) return; const [, , OX, OY] = JUG_MUN_DIM_SK;
  ELENCO[id] = { nombre, rol, pelicula: 'Las desventuras de SKI', voz, pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: OX, suelo: OY, cab, sombraW: 20, faceRect: [OX - 12, OY - 50, OX + 14, OY - 22],
    frame(o = {}) { return jugMunecaDibSK({ ...o, tipo: o.tipo || tipo }); } }; }
jugMunFichaSK('marquesa', 'La Marquesa de Biscuit', 'Muñeca de porcelana con una grieta en la mejilla pegada con mimo. Preside una merienda eterna de tazas vacías', { base: 880, paso: 1.06, onda: 'sine' }, 'marquesa', 52);
jugMunFichaSK('corte', 'La Corte de Porcelana', 'Las doce muñecas del Salón de Té', { base: 988, paso: 1.06, onda: 'sine' }, 'corte', 46);
/* el cuadro de una muñeca en t → { id, f, K, anim, sent } */
function jugMunCuadroSK(t, o = {}) { const marq = o.tipo === 'marquesa', id = marq ? 'marquesa' : 'corte', K = jugRelojSK(t, o); let anim = o.anim || 'sentada'; if (JUG_MUN_BUCLE_SK[anim] === undefined && JUG_MUN_UNA_SK[anim] === undefined) anim = 'sentada';
  const nB = JUG_MUN_BUCLE_SK[anim], f = { a: anim }; if (!marq) f.sem = (((o.sem | 0) % 12) + 12) % 12;
  if (nB) { if (nB > 1) f.i = (((o.i ?? Math.floor((K.tj * (JUG_MUN_VEL_SK[anim] || 1) * (o.ritmo || 1) + (o.desfase || 0)) * nB)) % nB) + nB) % nB; } else { f.n = 16; f.i = Math.round(jugFaseSK(t, o, JUG_MUN_UNA_SK[anim], K.c) * 16); }
  const sent = !(anim in JUG_MUN_VEL_SK) && anim !== 'enPie'; if (o.vista === 'frente' && sent && anim !== 'alarga') f.vista = 'frente';
  if (o.llave !== false && f.vista !== 'frente') f.ll = ((Math.floor(K.tj * 4) % 4) + 4) % 4;
  if (o.mira) f.mira = jugQSK(repClampSK(o.mira, -1, 1), 2);
  /* parpadea muy de vez en cuando (los ojos de cristal se cierran de golpe): función del reloj del juguete */
  if (o.parp ?? (K.c > 0 && repHashSK(Math.floor(K.tj * 2.5), (o.sem | 0) + (marq ? 40 : 0)) < .045)) f.parp = 1;
  const quien = o.quien || id; if ((o.habla ?? (typeof repHablaSK === 'function' && repHablaSK(quien, t))) && Math.floor(K.tj * 6) % 2 === 0) f.boca = 1; if (o.boca !== undefined) f.boca = o.boca;
  if (anim === 'baila' && o.suelta) f.suelta = jugQSK(repClampSK(o.suelta), 2); if (anim === 'senala' && o.ang !== undefined) f.ang = jugQSK(o.ang, 8);
  return { id, f, K, anim, sent }; }
/* la Marquesa / una de la Corte (o.sem 0…11). Sentadas: (x, z) es el centro del asiento y o.asiento su altura en cm (41 de serie: la silla es del decorado);
   la falda cuelga hasta el suelo. o.vista: 'frente' (detrás de la mesa, mirando a cámara). */
function jugMunecaSK(put_, t, x, z, o = {}) { const Q = jugMunCuadroSK(t, o), marq = Q.id === 'marquesa', E = ELENCO[Q.id];
  const R = jugPintaSK(put_, Q.id, Q.f, x, z, { quien: Q.id, pos: marq || o.pos === true, sombra: Q.sent ? false : undefined, ...o, y: (o.y || 0) + (Q.sent ? (o.asiento ?? 41.6) - 41.6 : 0) }, marq ? 58 : 48);
  R.cuerda = Q.K.c; R.anim = Q.anim; R.u = Q.f.n ? Q.f.i / Q.f.n : undefined; R.sentada = Q.sent; void E; return R; }
function jugMarquesaSK(put_, t, x, z, o = {}) { return jugMunecaSK(put_, t, x, z, { ...o, tipo: 'marquesa' }); }
/* LA CORTE: las doce en sus sitios. sitios: [[x, z, dir?], …] (los del salón); o.cada(i) → opciones de esa muñeca o null */
function jugCorteSK(put_, t, sitios, o = {}) { const L = []; for (let i = 0; i < sitios.length; i++) { const s = sitios[i], e = o.cada ? o.cada(i) : {}; if (e === null) { L.push(null); continue; }
    L.push(jugMunecaSK(put_, t, s[0], s[1], { ...o, cada: undefined, sem: i, dir: s[2] ?? o.dir, pos: i === 0 && o.pos !== false, ...e })); } return L; }
/* =====================================================================
   3 · SERRÍN, el oso del montaplatos (sin llave: es de trapo)
   ===================================================================== */
const JUG_OSO_DIM_SK = [92, 100, 40, 92];      /* ancho, alto, columna del pie, fila del suelo */
const JUG_OSO_SOGA_SK = 19;                    /* la cuerda del montaplatos pasa a 19 px por delante del pie (49 cm) */
const JUG_OSO_BUCLE_SK = { espera: 4, tira: 8, cansado: 4 };
const JUG_OSO_VEL_SK = { espera: .3, tira: .85, cansado: .22 };
const JUG_OSO_UNA_SK = { cobra: 1.6 };
function jugOsoPoseSK(a, ph, o) { const w = Math.sin(ph * JUG_TAU_SK), X = JUG_OSO_SOGA_SK, P = { dx: 0, dy: 0, inc: 0, cab: 0, cdy: 0, mC: [X, -36], mL: [-6, -21], agL: false, boton: 0, abre: 0, pie: 0 };
  if (a === 'espera') { P.cab = .05 * w; P.dy = Math.max(0, w) * .7; P.mL = [-6, -21 + Math.round(w * .6)]; }
  else if (a === 'tira') { /* mano sobre mano: la que baja agarra la cuerda y tira con todo el cuerpo; la otra sube suelta */
    const y = f => { f = ((f % 1) + 1) % 1; return f < .5 ? [X, -58 + 56 * f] : [X - 3, -30 - 56 * (f - .5)]; }; P.mC = y(ph); P.mL = y(ph + .5); P.agL = true;
    const s = Math.abs(Math.sin(ph * JUG_TAU_SK)); P.inc = -.1 - .07 * s; P.dy = 1.5 + 2 * s; P.dx = -1; P.cab = -.08 + .05 * s; P.pie = 1; }
  else if (a === 'cobra') { const e = jugTramoSK(ph, 0, .35, .78, 1); P.mL = [-6 + 25 * e, -21 - 9 * e]; P.abre = e; P.boton = o.boton ?? (ph >= .5 && ph < .96 ? 1 : 0); P.cab = .1 * e; if (ph > .8) P.abre = e * .4; }
  else if (a === 'cansado') { P.cab = .16; P.cdy = 2; P.inc = .1; P.dy = 1 + .7 * (.5 + .5 * w); P.mC = [X, -32 + Math.round(w)]; P.mL = [-2, -13]; }
  return P; }
function jugOsoDibSK(o = {}) {
  const [W_, H_, OX, OY] = JUG_OSO_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), M = JUG_MAT_SK, a = o.a || 'espera', nB = JUG_OSO_BUCLE_SK[a], P = jugOsoPoseSK(a, (o.i || 0) / (nB || o.n || 16), o), an = {};
  const FL = 'LLluV', ci = Math.cos(P.inc), si = Math.sin(P.inc), HIP = 14, ox = P.dx, oy = P.dy;
  const T = p => { const dx = p[0], dy = p[1] + HIP; return [ox + dx * ci - dy * si, oy - HIP + dx * si + dy * ci]; };
  const fel = (g, solo = 'LluV') => { for (let y = -H_; y < 4; y++) for (let x = -OX; x < W_ - OX; x++) { const r = repHashSK(x * 1.7 + 3, y * 2.3); if (r < .1) repSobreSK(g, x, y, 'l', 'L'); else if (r > .955) repSobreSK(g, x, y, 'L', 'l'); } };
  /* las calvas: el fieltro gastado hasta la trama, con su cerco */
  const calva = (g, c0, rx, ry) => { for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) { const d = (i * i) / (rx * rx) + (j * j) / (ry * ry); if (d <= 1) repSobreSK(g, c0[0] + i, c0[1] + j, (i + j) % 2 ? 'E' : 'H', 'LluV'); else if (d <= 1.9) repSobreSK(g, c0[0] + i, c0[1] + j, 'u', 'Ll'); } };
  const pierna = (hx, lejos) => C.capa(g => { const h = T([hx, -12]), f = [hx + (P.pie ? (lejos ? -3 : 2) : 0) + ox * .5, -3];
    repTuboSK(g, [h, f], [4.4, 4], lejos ? 'lluVV' : FL, { l: lejos ? -.2 : 0 }); repElSK(g, f[0] + 1.5, f[1] + 1, 5, 2.6, lejos ? 'lluVV' : FL);
    if (!lejos) { repElSK(g, f[0] + 3.4, f[1] + .5, 1.6, 2.1, 'EEhhj'); repPonSK(g, f[0] + 3, f[1] - 2, 'V'); } fel(g); });
  const brazo = (sh, m, lejos, agarra) => { const S0 = T(sh), AL = 10.2; if (agarra) { const dx = m[0] - S0[0], r = AL * 2 + 1; if (Math.hypot(dx, m[1] - S0[1]) > r) m = [m[0], S0[1] + Math.sign(m[1] - S0[1]) * Math.sqrt(Math.max(0, r * r - dx * dx))]; }
    const E = repRodillaSK(S0, m, AL, AL, -1), u = [m[0] - E[0], m[1] - E[1]], L = Math.hypot(u[0], u[1]) || 1, H0 = [E[0] + u[0] / L * (AL - 1.5), E[1] + u[1] / L * (AL - 1.5)];
    C.capa(g => { repTuboSK(g, [S0, E, H0], [4.4, 3.8, 3.6], lejos ? 'lluVV' : FL, { l: lejos ? -.2 : .05 }); fel(g);
      /* la zarpa: almohadilla de piel clara y tres puntadas de uñas */
      const px = H0[0] + u[0] / L * 1.5, py = H0[1] + u[1] / L * 1.5; repElSK(g, px, py, 3.6, 3.3, lejos ? 'lluVV' : FL);
      if (!lejos || P.abre) { if (agarra) { repSobreSK(g, px + 1, py - 1, 'u'); repSobreSK(g, px + 1, py + 1, 'u'); repSobreSK(g, px - 1, py, 'V'); }
        else { repElSK(g, px + .6, py + .4, 2, 1.8, 'EEhhj'); for (const k of [-2, 0, 2]) repSobreSK(g, px + 3, py + k * .9, 'V'); } }
      if (!lejos && !agarra && sh[0] > 0) calva(g, [(S0[0] + E[0]) / 2, (S0[1] + E[1]) / 2], 1, 1); });
    return [H0[0] + u[0] / L * 1.5, H0[1] + u[1] / L * 1.5]; };
  /* la cuerda (va de arriba abajo del cuadro; por encima la sigue el decorado) */
  const soga = () => C.capa(g => { const x = JUG_OSO_SOGA_SK; for (let y = -OY; y <= -1; y++) { repPonSK(g, x, y, (y & 3) < 2 ? 'H' : 'h'); repPonSK(g, x + 1, y, (y & 3) === 1 ? 'h' : 'j'); } }, null, 'K');
  if (o.soga) soga();
  pierna(-4, true);
  const shC = [4, -37], shL = [-4, -38], mL = brazo(shL, P.mL, true, P.agL);
  /* el cuerpo: una pera de fieltro con la costura del costado (la que pierde serrín) y dos calvas */
  C.capa(g => { const cb = T([1, -27]); repElSK(g, cb[0], cb[1], 12.5, 15.5, FL, { rot: P.inc, l: .05 }); fel(g);
    const bz = T([5, -24]); repElSK(g, bz[0], bz[1], 6.5, 9, 'EEEhh', { rot: P.inc }); for (let k = -6; k <= 6; k += 3) repSobreSK(g, bz[0] + 1, bz[1] + k, 'h', 'EH');
    calva(g, T([-6, -31]), 2, 2); calva(g, T([-2, -16]), 1, 1);
    /* la costura: puntadas en cruz y, en medio, el descosido */
    for (let k = 0; k < 12; k++) { const p = T([-10.6 + k * .25 - (k > 4 && k < 9 ? .4 : 0), -34 + k * 1.6]); repSobreSK(g, p[0], p[1], k === 6 || k === 7 ? 'j' : 'V', 'LluVEH'); if (k % 2 === 0 && (k < 5 || k > 8)) { repSobreSK(g, p[0] - 1, p[1], 'E', 'LluV'); repSobreSK(g, p[0] + 1, p[1], 'E', 'LluV'); } }
    const d = T([-10.6, -24]); repSobreSK(g, d[0], d[1], 'H'); repSobreSK(g, d[0] + 1, d[1], 'j'); repSobreSK(g, d[0], d[1] + 1, 'h'); an.costura = [d[0] - 1.5, d[1] + 1]; });
  pierna(5, false);
  /* la cabeza: redonda, con hocico claro, la nariz bordada, las orejas y los dos ojos de botón distintos */
  const hc = T([3, -51 + P.cdy]), ah = P.inc + P.cab, U = [Math.cos(ah), Math.sin(ah)], EN = (s, n) => [hc[0] + U[0] * s - U[1] * n, hc[1] + U[1] * s + U[0] * n];
  for (const [s, n, lej] of [[-6, -9.5, 1], [6.5, -10, 0]]) C.capa(g => { const e = EN(s, n); repElSK(g, e[0], e[1], 4.4, 4, lej ? 'lluVV' : FL); repElSK(g, e[0] + .5, e[1] + .5, 2.3, 2, 'EEhhj'); fel(g, 'Ll'); if (!lej) { repSobreSK(g, e[0] - 2, e[1] - 2, 'E'); repSobreSK(g, e[0] - 1, e[1] - 3, 'E'); } });
  C.capa(g => { repElSK(g, hc[0], hc[1], 12, 10.8, FL, { rot: ah, l: .1 }); fel(g); calva(g, EN(-5, -5), 2, 1);
    const mz = EN(7.5, 3); repElSK(g, mz[0], mz[1], 5.6, 4.4, 'EEEhh', { rot: ah });
    const pon = (s, n, ch, solo) => { const p = EN(s, n); if (solo === false) repPonSK(g, p[0], p[1], ch); else repSobreSK(g, p[0], p[1], ch, solo); };
    /* la nariz bordada (triángulo de hilo negro) y la boca de dos puntadas */
    for (const [s, n] of [[10, 1], [11, 1], [12, 1], [13, 1], [10.5, 2], [11.5, 2], [12.5, 2], [11.5, 3]]) pon(s, n, 'k'); pon(10.5, 1, 'D'); pon(11.5, 4, 'V'); pon(11.5, 5, 'V');
    if (o.boca) { pon(9.5, 6, 'k'); pon(10.5, 6, 'q', false); pon(11.5, 6, 'q', false); pon(12.5, 6, 'k'); pon(10.5, 7, 'V'); pon(11.5, 7, 'V'); } else { pon(10.5, 6, 'V'); pon(12.5, 6, 'V'); }
    /* el ojo de cerca: un botón negro de dos agujeros; el de lejos, uno pardo de cuatro, más grande, cosido con hilo rojo */
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) pon(6 + i, -2 + j, Math.abs(i) + Math.abs(j) === 2 ? 'd' : 'k', 'LluVEHh'); pon(5, -2, 'D'); pon(7, -2, 'D'); pon(6, -3, 'D');
    for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) { const r = (i + .5) * (i + .5) + (j + .5) * (j + .5); if (r <= 4.6) pon(-1.5 + i, -2.5 + j, r > 2.6 ? 'o' : 'O', 'LluVEHh'); }
    pon(-2, -3, 'k'); pon(-1, -2, 'k'); pon(-2, -2, 'R'); pon(-1, -3, 'R'); pon(-3, 0, 'R'); pon(-3.6, 1, 'r');
    an.cab = EN(0, -16); an.boca = EN(11.5, 6); an.ojo = EN(6, -2); });
  /* la mano de cerca, siempre en la cuerda (menos al cobrar con la otra) */
  const mC = brazo(shC, P.mC, false, true);
  if (P.boton) C.capa(g => { const b = [mL[0] + 1, mL[1] - 3.5]; repElSK(g, b[0], b[1], 2.4, 2, 'YYygG'); repPonSK(g, b[0] - .5, b[1], 'G'); repPonSK(g, b[0] + .5, b[1], 'G'); an.boton = b; });
  an.mano = mC; an.manoL = mL; an.soga = [JUG_OSO_SOGA_SK, -(OY - 2)]; an.pecho = T([4, -30]); an.cintura = T([1, -14]); an.hombro = T(shC);
  for (let y = OY + 1; y < H_; y++) C.out[y].fill('.');
  C.out.an = an; return C.out; }
if (typeof ELENCO !== 'undefined' && !ELENCO.serrin) { const [, , OX, OY] = JUG_OSO_DIM_SK;
  ELENCO.serrin = { nombre: 'Serrín', rol: 'Oso de peluche viejo, de fieltro pardo con calvas: el del montaplatos. Cobra un botón por viaje', pelicula: 'Las desventuras de SKI', voz: { base: 118, paso: 1.02, onda: 'triangle' },
    pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: OX, suelo: OY, cab: 67, sombraW: 24, faceRect: [OX - 12, OY - 70, OX + 22, OY - 38], frame(o = {}) { return jugOsoDibSK({ soga: false, ...o }); } }; }
/* SERRÍN. (x, z): sus pies (en el suelo de la cesta: o.y). o.anim: 'espera' | 'tira' | 'cobra' (o.u o o.t0) | 'cansado'. o.soga: false sin el tramo de cuerda
   (si no, la pinta de arriba abajo de su cuadro, a 36 cm por delante de él: R.soga es su x). o.serrin 0…1: el hilillo que cae del descosido;
   o.monton 0…1 (de serie, o.serrin): el montoncito del suelo. o.boton: fuerza el botón en la zarpa (cobra). Sin llave: o.cuerda no le afecta. */
function jugSerrinSK(put_, t, x, z, o = {}) { let anim = o.anim || 'espera'; if (!JUG_OSO_BUCLE_SK[anim] && !JUG_OSO_UNA_SK[anim]) anim = 'espera'; const nB = JUG_OSO_BUCLE_SK[anim], f = { a: anim };
  if (nB) f.i = (((o.i ?? Math.floor((t * (JUG_OSO_VEL_SK[anim] || 1) * (o.ritmo || 1) + (o.desfase || 0)) * nB)) % nB) + nB) % nB; else { f.n = 16; f.i = Math.round(jugFaseSK(t, o, JUG_OSO_UNA_SK[anim], 1) * 16); }
  if (o.boton !== undefined) f.boton = o.boton ? 1 : 0; if (o.soga !== false) f.soga = 1;
  const hab = o.habla ?? (typeof repHablaSK === 'function' && repHablaSK('serrin', t)); if ((hab && Math.floor(t * 6) % 2 === 0) || o.boca) f.boca = 1;
  const s = repClampSK(o.serrin || 0), mon = repClampSK(o.monton ?? s), k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1;
  const R = jugPintaSK(put_, 'serrin', f, x, z, { quien: 'serrin', ...o, despues: (R0, q) => { if (o.despues) o.despues(R0, q); if (s <= 0 && mon <= 0) return;
    const cell = q.cell, [fx, fy] = pxFoot(R0.pies[0], R0.pies[1], z), a = o.a ?? 1; if (!R0.costura) return; const [cx, cy] = pxFoot(R0.costura[0], R0.costura[1], z), Hc = Math.max(1, Math.round((cy - fy) / -cell));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const col = ['rgb(250,226,164)', 'rgb(196,150,86)', 'rgb(255,246,212)'];
    /* el hilillo: granos que caen, función de t (más espeso con más serrín) */
    const N = Math.round(3 + 22 * s); for (let i = 0; i < N && s > 0; i++) { const h1 = repHashSK(i, 7), ph = ((t * (1.1 + h1 * .5) + h1) % 1), yy = Math.round(ph * ph * Hc), xx = Math.round(-dir * (ph * 1.5 + (repHashSK(i, 9) - .5) * 1.2 * s));
      ctx.fillStyle = col[i % 3]; ctx.fillRect(Math.round(cx + xx * cell), Math.round(cy + yy * cell), cell, cell); }
    /* el montoncito, al pie del descosido */
    if (mon > 0) { const w = Math.round(3 + 12 * mon), h = Math.max(1, Math.round(1 + 3.4 * mon)), x0 = Math.round(cx - dir * cell * 2); for (let j = 0; j < h; j++) { const ww = Math.round(w * Math.sqrt(1 - j / h)); for (let i = -ww; i <= ww; i++) { const r = repHashSK(i, j + 30); ctx.fillStyle = col[r < .2 ? 1 : r > .8 ? 2 : 0]; ctx.fillRect(Math.round(x0 + i * cell * .5), Math.round(fy - (j + 1) * cell), Math.ceil(cell * .5), cell); } } }
    ctx.restore(); T0(); } }, 67);
  R.soga = x + dir * JUG_OSO_SOGA_SK * REP_CELL_SK * k; R.anim = anim; R.u = f.n ? f.i / f.n : undefined; return R; }

/* =====================================================================
   4 · EL TENTETIESO: un centinela que no se deja tumbar
   ===================================================================== */
const JUG_TEN_DIM_SK = [60, 84, 30, 80], JUG_TEN_RB_SK = 14;   /* la base es media bola de 14 px de radio: el giro es alrededor de su centro */
function jugTenDibSK(o = {}) { const [W_, H_, OX, OY] = JUG_TEN_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), M = JUG_MAT_SK, RB = JUG_TEN_RB_SK, an = {}, PINT = 'UBbnARrqWwX';
  const desc = (g, n, fn) => { for (let k = 0; k < n; k++) { const r = repHashSK(k * 3.1, 77), r2 = repHashSK(k, 78), p = fn(r, r2); repSobreSK(g, p[0], p[1], r2 < .4 ? 'O' : 't', PINT); if (r < .5) repSobreSK(g, p[0] + 1, p[1], 'T', PINT); } };
  /* el cuerpo: un huevo de lata, la base pesada (lastre) y la casaca pintada */
  C.capa(g => { repElSK(g, 0, -RB, RB, RB, 'ARrqq', { l: .1 }); repElSK(g, 0, -30, 12, 18, M.azul, { l: .12 });
    for (let x = -14; x <= 14; x++) for (let y = -RB - 2; y <= 0; y++) { const d = x * x + (y + RB) * (y + RB); if (d <= RB * RB && y > -RB - 1) repSobreSK(g, x, y, y > -5 ? (x < -6 ? 'r' : 'q') : y > -9 ? 'Y' : 'R', 'UBbnARrq'); }
    for (let x = -13; x <= 13; x++) { repSobreSK(g, x, -9, 'y', 'YRrq'); repSobreSK(g, x, -15, 'W', 'UBbnARrq'); }
    /* la casaca: botonadura, cinturón blanco con hebilla, bracitos pintados con sus guantes */
    for (let k = 0; k < 4; k++) { repSobreSK(g, 4, -38 + k * 5, 'Y'); repSobreSK(g, 4, -37 + k * 5, 'g'); }
    for (let x = -11; x <= 11; x++) { repSobreSK(g, x, -21, 'W', 'UBbn'); repSobreSK(g, x, -20, 'w', 'UBbn'); } repSobreSK(g, 4, -21, 'Y'); repSobreSK(g, 5, -21, 'Y'); repSobreSK(g, 4, -20, 'g');
    for (let k = 0; k < 9; k++) { repSobreSK(g, -9 + k * .3, -40 + k * 2, 'b', 'UBn'); repSobreSK(g, 10 - k * .4, -40 + k * 2, 'n', 'UBb'); }
    repElSK(g, -7, -23, 2, 1.8, M.blanco); repElSK(g, 9, -24, 2, 1.8, M.blanco);
    for (let x = -10; x <= 10; x++) { repSobreSK(g, x, -46, 'R', 'UBbn'); repSobreSK(g, x, -45, 'r', 'UBbn'); }
    desc(g, 9, (r, r2) => [-11 + r * 22, -44 + r2 * 40]); });
  if (o.ll !== undefined && o.ll !== null) C.capa(g => jugLlaveDibSK(g, -12, -30, o.ll, -1));
  /* la cabeza: lata pintada de centinela, cejas fruncidas, bigote y carrillos */
  C.capa(g => { repElSK(g, 1, -52, 8.6, 8.2, M.cara, { l: .15 }); const pon = (x, y, ch) => repSobreSK(g, x, y, ch, 'Ffec');
    for (const s of [-1, 1]) { const ex = 3 + s * 3; pon(ex, -52, 'k'); pon(ex, -53, 'k'); pon(ex - s, -55, 'k'); pon(ex, -55, 'k'); pon(ex + s, -56, 'k'); pon(3 + s * 5.4, -48, 'c'); pon(3 + s * 4.6, -48, 'c'); pon(3 + s * 5, -47, 'c'); }
    for (let k = -3; k <= 3; k++) pon(3 + k, -48 + (Math.abs(k) > 1 ? -1 : 0), 'k'); pon(3, -50, 'e'); pon(3, -45.5, 'q'); pon(2, -45.5, 'e'); pon(4, -45.5, 'e'); });
  /* el casco: cúpula de latón con pincho y cogotera, barboquejo de cadenita */
  C.capa(g => { repCupulaSK(g, 1, -55, 10, 9, M.laton, { l: .2 }); for (let x = -10; x <= 12; x++) { repPonSK(g, x, -55, x === -10 ? 'Y' : 'g'); repPonSK(g, x, -54, x > 9 ? 'g' : '.'); }
    repTuboSK(g, [[1, -63], [1, -69]], [1.6, .7], M.laton); repElSK(g, 1, -64, 2.2, 1.4, M.laton); repSobreSK(g, -4, -60, 'Y'); repSobreSK(g, -3, -61, 'Y'); repSobreSK(g, 5, -58, 'O'); repSobreSK(g, 6, -58, 'o');
    for (let k = 0; k < 3; k++) { repSobreSK(g, -1 + k * 2, -59, 'G', 'Yyg'); } an.cab = [1, -69]; }, null);
  C.capa(g => { for (let k = 0; k < 7; k++) repPonSK(g, -6 + k * .4, -54 + k, k % 2 ? 'y' : 'g'); }, null, null);
  an.cabeza = [1, -52]; an.frente = [8, -53]; an.panza = [12, -30]; an.base = [0, -RB];
  for (let y = OY + 1; y < H_; y++) C.out[y].fill('.');
  C.out.an = an; return C.out; }
if (typeof ELENCO !== 'undefined' && !ELENCO.jugTentetieso) { const [, , OX, OY] = JUG_TEN_DIM_SK;
  ELENCO.jugTentetieso = { nombre: 'El Tentetieso', rol: 'Centinela de lata con el fondo de plomo: no se le puede tumbar', pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: OX, suelo: OY, cab: 69, sombraW: 22, faceRect: [OX - 10, OY - 70, OX + 12, OY - 42], frame(o = {}) { return jugTenDibSK(o); } }; }
/* su ángulo (rad; + = la cabeza hacia +x del mundo con dir 1) en t. Función del tiempo (del reloj del juguete): un péndulo amortiguado.
   'quieto': 0 · 'empujado': o.u 0…1 hasta el suelo (1,35 rad con o.fuerza 1; o.fuerza 0…1,15) y o.lado ±1 (hacia dónde lo empujan), temblando mientras empujan
   'vuelve': lo sueltan en o.t0 desde o.desde (de serie 1,35·o.lado): vuelve, se pasa al otro lado (el cabezazo, a los 0,45 s, con 0,48 de lo que tenía) y se para. */
const JUG_TEN_W_SK = JUG_TAU_SK * 1.1, JUG_TEN_Z_SK = 1.6;
function jugTentetiesoAngSK(t, o = {}) { const lado = o.lado === -1 ? -1 : 1, anim = o.anim || 'quieto', K = jugRelojSK(t, o);
  if (anim === 'empujado') { const fu = repClampSK(o.fuerza ?? 1, 0, 1.15), u = repClampSK(o.u ?? 1); return lado * (u * 1.35 * fu + (u > .02 && u < .98 ? .025 * Math.sin(K.tj * 41) * fu : 0)); }
  if (anim === 'vuelve') { const t0 = o.t0 ?? t, tau = Math.max(0, K.tj - jugRelojSK(t0, o).tj), a0 = o.desde ?? 1.35 * lado; return a0 * Math.exp(-JUG_TEN_Z_SK * tau) * Math.cos(JUG_TEN_W_SK * tau); }
  return 0; }
/* EL TENTETIESO. (x, z): donde toca el suelo de pie. o.anim / o.u / o.fuerza / o.lado / o.t0 / o.desde: ver jugTentetiesoAngSK; o.ang lo fuerza.
   R.ang, R.cabeza (el centro de la lata de la cabeza: ahí da el cabezazo), R.frente, R.tGolpe (el instante del cabezazo, con 'vuelve'),
   R.golpe (true durante los 0,12 s del cabezazo). La base rueda: el punto de apoyo se mueve RB·ang. Con o.cuerda a 0 se queda inclinado donde esté. */
function jugTentetiesoSK(put_, t, x, z, o = {}) { const K = jugRelojSK(t, o), ang = o.ang ?? jugTentetiesoAngSK(t, o), k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1, RB = JUG_TEN_RB_SK;
  const f = {}; if (o.llave !== false) f.ll = ((Math.floor(K.tj * 4) % 4) + 4) % 4;
  const R = jugPintaSK(put_, 'jugTentetieso', f, x + ang * RB * cm, z, { pos: false, sombra: true, suelo: o.y ?? 0, sombraDx: dir * RB * Math.sin(ang), ...o, y: (o.y ?? 0) + RB * cm, rot: dir * ang, ancla: [0, RB], dir }, 69);
  R.ang = ang; if ((o.anim || 'quieto') === 'vuelve') { R.tGolpe = (o.t0 ?? t) + Math.PI / JUG_TEN_W_SK; R.golpe = Math.abs(t - R.tGolpe) < .06; } return R; }
/* =====================================================================
   5 · EL RATÓN: el dragón de la Casa (lo único vivo de verdad)
   Por partes horneadas (lomo, cabeza, patas) y lo fino en vivo (cola, bigotes, babas): cada parte es un ELENCO propio y se pinta con jugPintaSK
   con su giro alrededor de su pivote. En el marco del ratón (dir 1: mira a +x; px de rejilla, y hacia arriba) el origen es el suelo bajo el centro del lomo.
   ===================================================================== */
const JUG_PAL_RAT_SK = { K: [22, 18, 28],
  A: [222, 218, 222], B: [176, 172, 180], C: [134, 130, 142], D: [96, 92, 106], E: [64, 60, 74], F: [42, 38, 50],      /* el pelo gris, de luz a hondo */
  W: [232, 226, 218], w: [200, 192, 188],                                                                             /* la tripa */
  P: [246, 182, 182], p: [212, 134, 142], q: [160, 88, 104],                                                          /* la piel rosa: hocico, manos, pies */
  O: [255, 196, 196, 214], o: [236, 146, 156, 214], v: [204, 98, 118, 230],                                           /* las orejas, traslúcidas, con sus venas */
  k: [10, 8, 16], X: [255, 255, 255], x: [118, 132, 176], Y: [252, 222, 136], y: [222, 168, 76], R: [226, 96, 116], r: [86, 26, 44], c: [242, 232, 222], s: [190, 178, 172] };
const JUG_RAT_SK = { piel: 'ABCDE', pielL: 'BCDEF', tripa: 'WWwBC', rosa: 'PPpqq', oreja: 'OOooq', una: 'cccss' };
/* el pelo: trazos cortos inclinados según dónde caen (ang: la dirección del pelo), más claros arriba y más oscuros abajo; y el borde de luz del lomo */
function jugRatPeloSK(g, x0, y0, x1, y1, ang, sem = 0) { const ca = Math.cos(ang), sa = Math.sin(ang);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const r = repHashSK(x * 1.31 + sem, y * .77 + sem * 2); if (r > .085) continue; const v = repLeeSK(g, x, y); if (!'ABCDEWw'.includes(v)) continue;
    const ch = v === 'A' || v === 'B' ? (r < .03 ? 'A' : 'C') : v === 'C' ? (r < .035 ? 'B' : 'D') : v === 'W' || v === 'w' ? 'w' : (r < .03 ? 'C' : 'E'), n = 2 + Math.floor(r * 30) % 3;
    for (let k = 0; k < n; k++) repSobreSK(g, x + ca * k, y + sa * k, ch, 'ABCDEWw'); } }
function jugRatBordeLuzSK(g, sol = 'BCD') { const h = g.length, w = g[0].length; for (let y = 1; y < h; y++) for (let x = 0; x < w; x++) if (sol.includes(g[y][x]) && (g[y - 1][x] === '.' || g[y - 1][x] === 'K')) { g[y][x] = 'A'; if (y + 1 < h && sol.includes(g[y + 1][x]) && repHashSK(x, y) < .5) g[y + 1][x] = 'B'; } }
/* un cuerpo de varias elipses fundidas (metabolas): una sola forma con una sola luz, sin costuras entre las bolas. E: [[cx, cy, rx, ry], …] */
function jugRatBlobSK(g, E, m, o = {}) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [cx, cy, rx, ry] of E) { x0 = Math.min(x0, cx - rx * 1.3); x1 = Math.max(x1, cx + rx * 1.3); y0 = Math.min(y0, cy - ry * 1.3); y1 = Math.max(y1, cy + ry * 1.3); }
  const F = (x, y) => { let f = 0; for (const [cx, cy, rx, ry] of E) { const q = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (q < 6) f += Math.exp(-3 * (q - 1)); } return f; };
  repFormaSK(g, x0, y0, x1, y1, (x, y) => { const f = F(x, y); if (f < 1) return null; const gx = F(x + 1, y) - F(x - 1, y), gy = F(x, y + 1) - F(x, y - 1), L = Math.hypot(gx, gy) || 1, e = repClampSK(Math.log(f) / 3.2); return [-gx / L * (1 - e), -gy / L * (1 - e)]; }, m, o); }
/* ---------- EL LOMO: 'cuatro' (a cuatro patas), 'sentado' (sobre los cuartos traseros), 'enroscado' (dormido), 'frente' (de cara, persiguiendo). r: 0…2, la respiración ---------- */
const JUG_RAT_LOMO_DIM_SK = { cuatro: [270, 150, 135, 146], sentado: [190, 190, 95, 186], enroscado: [240, 130, 120, 126], frente: [210, 150, 105, 146] };
function jugRatLomoDibSK(o = {}) { const forma = o.forma || 'cuatro', [W_, H_, OX, OY] = JUG_RAT_LOMO_DIM_SK[forma], C = repCuadroSK(W_, H_, OX, OY), Q = JUG_RAT_SK, r = o.r || 0, sx = 1 + .006 * r, sy = 1 + .02 * r, an = {};
  const el = (g, cx, cy, rx, ry, m, op = {}) => repElSK(g, cx * sx, cy * (cy < -20 ? 1 + .01 * r : 1), rx * sx, ry * sy, m, op);
  if (forma === 'cuatro') {
    C.capa(g => { jugRatBlobSK(g, [[-6 * sx, -60, 100 * sx, 47 * sy], [-62 * sx, -56, 52 * sx, 48 * sy], [58 * sx, -58, 44 * sx, 38 * sy], [96, -70, 24, 20]], Q.piel, { l: .15 });
      for (let x = -100; x <= 110; x++) for (let y = -40; y <= -8; y++) { const v = repLeeSK(g, x, y); if (v !== '.' && y > -26 + 8 * Math.cos(x / 60)) repPonSK(g, x, y, y > -14 ? 'w' : 'W'); }
      /* el muslo trasero: su redondez marcada */ for (let a = -1.2; a < 1.9; a += .03) repSobreSK(g, -62 + Math.cos(a + 1.5) * 44 * sx, -50 + Math.sin(a + 1.5) * 40, 'D', 'ABCWw');
      jugRatBordeLuzSK(g); jugRatPeloSK(g, -170, -112, 130, -6, -.35, 3); });
    an.cuello = [100, -72]; an.hombro = [62, -40]; an.cadera = [-64, -36]; an.cola = [-108, -46]; an.lomo = [-10, -112 - 2 * r]; an.tripa = [10, -12]; }
  else if (forma === 'sentado') {
    C.capa(g => { jugRatBlobSK(g, [[-6 * sx, -56, 58 * sx, 52 * sy], [12 * sx, -112, 38 * sx, 42 * sy], [22, -146, 22, 18]], Q.piel, { l: .15 });
      for (let x = -10; x <= 60; x++) for (let y = -150; y <= -20; y++) { const v = repLeeSK(g, x, y); if (v !== '.' && x > 14 + (y + 90) * (y + 90) / 260 + 3 * Math.sin(y / 9)) repPonSK(g, x, y, x > 44 ? 'w' : 'W'); }
      for (let a = -2.6; a < 1.4; a += .03) repSobreSK(g, -14 + Math.cos(a) * 46 * sx, -42 + Math.sin(a) * 38, 'D', 'ABCWw');
      jugRatBordeLuzSK(g); jugRatPeloSK(g, -80, -170, 80, -4, -1.2, 5); });
    /* el pie trasero, largo, plantado en el suelo, con sus dedos y uñas */
    C.capa(g => { repPolSK(g, [[-40, -10], [-30, -18], [40, -12], [62, -6], [64, -1], [-40, -1]], Q.rosa, { cur: .5 }); for (let k = 0; k < 4; k++) { const x = 46 + k * 5; repElSK(g, x, -4, 3, 3.4, Q.rosa); repPonSK(g, x + 3, -2, 'c'); repPonSK(g, x + 4, -1, 'c'); } for (let x = -30; x < 40; x += 6) repSobreSK(g, x, -12, 'q', 'Pp'); });
    an.cuello = [26, -150]; an.hombro = [26, -120]; an.cadera = [-14, -42]; an.cola = [-62, -20]; an.lomo = [-20, -126 - 2 * r]; an.tripa = [36, -70]; }
  else if (forma === 'enroscado') {
    C.capa(g => { jugRatBlobSK(g, [[0, -48, 96 * sx, 46 * sy], [-42 * sx, -60, 42 * sx, 40 * sy], [70, -34, 24, 20]], Q.piel, { l: .15 }); for (let y = 0; y < 6; y++) for (let x = -OX; x < W_ - OX; x++) repPonSK(g, x, y, '.');
      for (let a = -1; a < 2.2; a += .03) repSobreSK(g, -42 + Math.cos(a + 1.3) * 42 * sx, -60 + Math.sin(a + 1.3) * 38, 'D', 'ABCWw');
      jugRatBordeLuzSK(g); jugRatPeloSK(g, -120, -104, 120, -2, -.2, 7); });
    C.capa(g => { repPolSK(g, [[-58, -12], [-20, -14], [-2, -6], [0, -1], [-58, -1]], Q.rosa, { cur: .5 }); for (let k = 0; k < 4; k++) { repElSK(g, -6 + k * 3.5, -3, 2.2, 2.6, Q.rosa); repPonSK(g, -4 + k * 3.5, -1, 'c'); } });
    an.cuello = [74, -46]; an.hombro = [60, -30]; an.cadera = [-40, -30]; an.cola = [-96, -14]; an.lomo = [-20, -100 - 2 * r]; an.tripa = [40, -10]; }
  else { /* de cara: los hombros como una loma detrás de la cabeza, y el pecho claro */
    C.capa(g => { jugRatBlobSK(g, [[0, -64, 88 * sx, 56 * sy], [-50, -44, 40, 38], [50, -44, 40, 38]], Q.piel, { l: .12 }); el(g, 0, -40, 50, 38, Q.tripa); jugRatBordeLuzSK(g); jugRatPeloSK(g, -100, -126, 100, -4, -1.57, 9); jugRatPeloSK(g, -100, -126, 0, -4, -.9, 11); });
    an.cuello = [0, -84]; an.hombro = [0, -40]; an.lomo = [0, -124 - 2 * r]; an.tripa = [0, -30]; }
  for (let y = OY + 1; y < H_; y++) C.out[y].fill('.');
  C.out.an = an; return C.out; }
/* ---------- LA CABEZA de perfil (pivote: la nuca). ojo 0 cerrado · 1 a medias · 2 abierto; boca 0 cerrada · 1 asoma el diente · 2 abierta · 3 de par en par;
   expr: 'normal' | 'rara' (ojos apretados, lengua fuera, orejas atrás) | 'pfff' (carrillos hinchados, morro fruncido) | 'mira' (orejas adelante, ojo enorme); masca 0/1 ---------- */
const JUG_RAT_CAB_DIM_SK = [170, 150, 40, 96];
function jugRatCabDibSK(o = {}) { const [W_, H_, OX, OY] = JUG_RAT_CAB_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), Q = JUG_RAT_SK, ex = o.expr || 'normal', ojo = o.ojo ?? 2, boca = o.boca || 0, an = {};
  const paletas = () => C.capa(g => { repPolSK(g, [[92, 8], [99, 8], [98, 20], [93, 21]], 'YYyyy', { cur: .4 }); repPonSK(g, 95, 10, 'X'); repPonSK(g, 95, 11, 'Y'); repLineaSK(g, 95.5, 9, 95.5, 20, 'y'); }, null);
  if (o.solo === 'dientes') { paletas(); C.out.an = {}; return C.out; }
  const orejaRot = ex === 'rara' ? .75 : ex === 'mira' ? -.45 : o.orejas === 'atras' ? .5 : 0;
  const oreja = (cx, cy, s, lejos) => C.capa(g => { const a = -.25 + orejaRot, ca = Math.cos(a), sa = Math.sin(a), P = (dx, dy) => [cx + dx * ca - dy * sa, cy + dx * sa + dy * ca];
    const c0 = P(0, -22 * s); repElSK(g, c0[0], c0[1], 21 * s, 25 * s, lejos ? 'BCDEF' : Q.piel, { rot: a }); const c1 = P(1.5, -21 * s); repElSK(g, c1[0], c1[1], 16 * s, 20 * s, lejos ? 'ooovq' : Q.oreja, { rot: a });
    if (!lejos) { for (let k = 0; k < 14; k++) { const p = P(Math.sin(k * .5) * 3 - 2, -8 - k * 2); repSobreSK(g, p[0], p[1], 'v', 'Oo'); if (k > 5 && k % 3 === 0) { const p2 = P(-2 - (k - 5) * .8, -8 - k * 2 + 2); repSobreSK(g, p2[0], p2[1], 'v', 'Oo'); } } const p3 = P(-8, -30 * s); repSobreSK(g, p3[0], p3[1], 'P', 'Oo'); } });
  oreja(4, -40, .95, true);
  /* la mandíbula de abajo (gira hacia abajo al abrir) y lo de dentro de la boca */
  const ab = [0, .1, .3, .55][boca] + (ex === 'rara' ? .2 : 0), ja = (dx, dy) => [62 + dx * Math.cos(ab) - dy * Math.sin(ab), 10 + dx * Math.sin(ab) + dy * Math.cos(ab)];
  if (ab > 0) C.capa(g => { repPolSK(g, [[60, 4], [98, 6], ja(38, 6), ja(30, 12), ja(0, 14)], 'rrrrr', { cur: .3 }); if (boca >= 2 || ex === 'rara') { const tq = ex === 'rara' ? ja(46, 10) : ja(28, 6); repElSK(g, (60 + tq[0]) / 2 + 6, (8 + tq[1]) / 2 + 1, 15, 5, 'RRRrr', { rot: ab * .8 }); if (ex === 'rara') repElSK(g, tq[0], tq[1] + 2, 6, 5, 'RRRrr'); } }, null);
  if (ab > 0 || o.masca) C.capa(g => { repPolSK(g, [ja(-6, -2), ja(34, 4), ja(36, 9), ja(26, 14), ja(-6, 14)], Q.piel, { l: .05 }); for (let k = 0; k < 30; k++) { const p = ja(k, 10 + Math.sin(k) * 2); repSobreSK(g, p[0], p[1], 'W', 'BCD'); }
    /* los dientes de abajo */ const d = ja(33, 2); repTuboSK(g, [d, [d[0] + 1, d[1] - 6 + ab * 4]], [1.6, 1.2], 'YYyyG'.replace('G', 'y')); });
  /* el cráneo, el morro y el carrillo */
  C.capa(g => { const pf = ex === 'pfff' ? 1.25 : 1, mc = o.masca ? 1.12 : 1;
    jugRatBlobSK(g, [[40, -14, 38, 30], [74, -6, 26, 18], [96, -2, 11, 9], [58, 6, 24 * pf * mc, 16 * pf * mc]], Q.piel, { l: .18 });
    for (let x = 30; x <= 100; x++) for (let y = 4; y <= 30; y++) { const v = repLeeSK(g, x, y); if (v !== '.' && y > 12 + (x - 60) * .1) repPonSK(g, x, y, y > 20 ? 'w' : 'W'); }
    jugRatBordeLuzSK(g); jugRatPeloSK(g, -10, -50, 110, 30, -.15, 13);
    /* la nariz rosa, húmeda, y las almohadillas de los bigotes */ repElSK(g, 104, -2, 6, 5.4, Q.rosa); repPonSK(g, 102, -5, 'X'); repPonSK(g, 103, -5, 'P'); repPonSK(g, 106, 1, 'q'); repPonSK(g, 107, 0, 'q');
    for (let k = 0; k < 14; k++) { const x = 80 + (k % 5) * 4 + (k > 9 ? 2 : 0), y = -4 + Math.floor(k / 5) * 4; repSobreSK(g, x, y, 'E', 'ABCDW'); }
    if (ex === 'rara') for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) repSobreSK(g, 84 + i + k * 2, -16 + k * 3 + (i % 2), 'D', 'ABC');
    if (ex === 'pfff') { repElSK(g, 106, 4, 3, 3, 'PPpqr'); repPonSK(g, 107, 4, 'r'); }
    else if (ab <= 0) { for (let k = 0; k < 10; k++) repSobreSK(g, 98 - k * 2, 9 + Math.round(k * .35), 'E', 'ABCDWw'); }
    an.hocico = [110, -1]; an.bigote = [90, 2]; an.boca = [94, 12 + ab * 18]; an.nariz = [106, -3]; an.carrillo = [58, 8]; an.cab = [36, -82]; });
  /* los dientes de arriba: dos paletas largas, amarillas */
  if (boca >= 1 || o.masca || ex === 'rara') paletas();
  /* el ojo: una canica negra con la ventana reflejada */
  C.capa(g => { const ey = -14, exx = 62, big = ex === 'mira' ? 1.15 : 1;
    if (ex === 'rara') { for (let k = -7; k <= 7; k++) { repPonSK(g, exx + k, ey - Math.abs(k) * .55, 'k'); repPonSK(g, exx + k, ey + 1 + Math.abs(k) * .55, 'k'); } for (const s of [-1, 1]) repPonSK(g, exx - 8, ey + s * 4, 'E'); return; }
    if (ojo === 0) { for (let k = -8; k <= 8; k++) { repPonSK(g, exx + k, ey + 2 - Math.round(Math.sqrt(Math.max(0, 64 - k * k)) * .3), 'k'); } for (const k of [-6, -2, 2]) repPonSK(g, exx + k, ey + 4, 'E'); return; }
    repElSK(g, exx, ey, 11 * big, 10 * big, 'kkkkk', { rim: false, borde: false }); for (let k = -10; k <= 10; k++) repSobreSK(g, exx + k, ey + Math.round(Math.sqrt(Math.max(0, 100 - k * k)) * big) - 1, 'F', 'k');
    repElSK(g, exx - 4, ey - 4, 3, 2.6, 'XXXXX', { rim: false, borde: false }); repPonSK(g, exx + 5, ey + 4, 'x'); repPonSK(g, exx + 6, ey + 3, 'x'); repPonSK(g, exx + 4, ey + 5, 'x'); repPonSK(g, exx - 1, ey - 6, 'X');
    if (ojo === 1) for (let y = ey - 11; y <= ey - 1; y++) for (let x = exx - 12; x <= exx + 12; x++) repSobreSK(g, x, y, y === ey - 1 ? 'k' : 'C', 'kXxF');
    an.ojo = [exx, ey]; }, null, 'E');
  oreja(30, -42, 1, false);
  an.nuca = [0, 0];
  C.out.an = an; return C.out; }
/* ---------- LA CABEZA DE CARA (persigue de frente): simétrica, con las dos orejas, los dos ojos, el morro hacia cámara y los dientes ---------- */
const JUG_RAT_CARA_DIM_SK = [200, 140, 100, 120];
function jugRatCaraDibSK(o = {}) { const [W_, H_, OX, OY] = JUG_RAT_CARA_DIM_SK, C = repCuadroSK(W_, H_, OX, OY), Q = JUG_RAT_SK, boca = o.boca || 0, an = {};
  for (const s of [-1, 1]) C.capa(g => { repElSK(g, s * 56, -92, 30, 32, s < 0 ? Q.piel : Q.pielL, { rot: s * .35 }); repElSK(g, s * 56, -90, 23, 25, Q.oreja, { rot: s * .35 }); for (let k = 0; k < 16; k++) repSobreSK(g, s * (56 + Math.sin(k * .6) * 3), -76 - k * 2, 'v', 'Oo'); });
  C.capa(g => { jugRatBlobSK(g, [[0, -52, 50, 44], [0, -22, 28, 24]], Q.piel, { l: .15 }); for (let x = -26; x <= 26; x++) for (let y = -16; y <= 4; y++) if (repLeeSK(g, x, y) !== '.' && y > -10 + Math.abs(x) * .3) repPonSK(g, x, y, 'W');
    jugRatBordeLuzSK(g); jugRatPeloSK(g, -60, -100, 0, 4, -2.3, 15); jugRatPeloSK(g, 0, -100, 60, 4, -.8, 16);
    repElSK(g, 0, -24, 8, 6.5, Q.rosa); repPonSK(g, -3, -27, 'X'); repPonSK(g, -2, -26, 'P'); repPonSK(g, -2, -22, 'q'); repPonSK(g, 2, -22, 'q');
    for (const s of [-1, 1]) { for (let k = 0; k < 9; k++) repSobreSK(g, s * (10 + (k % 3) * 4), -20 + Math.floor(k / 3) * 4, 'E', 'ABCDW'); }
    for (const s of [-1, 1]) { const ex = s * 25, ey = -58; repElSK(g, ex, ey, 11, 12, 'kkkkk', { rim: false, borde: false }); repElSK(g, ex - 4, ey - 5, 3, 3, 'XXXXX', { rim: false, borde: false }); repPonSK(g, ex + 5, ey + 5, 'x'); repPonSK(g, ex + 4, ey + 6, 'x'); }
    an.bigoteI = [-14, -16]; an.bigoteD = [14, -16]; an.hocico = [0, -24]; an.cab = [0, -124]; });
  C.capa(g => { const ab = [0, 3, 8, 14][boca]; if (ab) { repElSK(g, 0, -6 + ab / 2, 9, 3 + ab / 2, 'rrrrr'); repElSK(g, 0, -4 + ab, 6, 2 + ab / 4, 'RRRrr'); }
    repPolSK(g, [[-5, -16], [5, -16], [4, -2], [-4, -2]], 'YYyyy', { cur: .3 }); repLineaSK(g, 0, -15, 0, -3, 'y'); repPonSK(g, -2, -14, 'X'); an.boca = [0, -6 + ab]; }, null);
  for (let y = OY + 1; y < H_; y++) C.out[y].fill('.');
  C.out.an = an; return C.out; }
/* ---------- LAS PATAS: la de delante (brazo y mano de cuatro dedos) y la de atrás (pierna y pie largo). Pivote: el hombro / la rodilla. Ángulos en rad
   (0 = hacia abajo, + = hacia delante); mano: 'apoya' | 'coge' | 'abierta' | 'frota' ---------- */
function jugRatPataDibSK(o = {}) { const tras = o.tras, W_ = 120, H_ = 120, OX = 60, OY = 60, C = repCuadroSK(W_, H_, OX, OY), Q = JUG_RAT_SK, lej = o.lejos, an = {};
  const a1 = o.a1 || 0, a2 = o.a2 || 0, L1 = tras ? 26 : o.largo ? 30 : 22, L2 = tras ? 24 : o.largo ? 28 : 20, E = [Math.sin(a1) * L1, Math.cos(a1) * L1], H0 = [E[0] + Math.sin(a2) * L2, E[1] + Math.cos(a2) * L2];
  C.capa(g => { repTuboSK(g, [[0, 0], E, H0], tras ? [13, 7, 5] : [11, 6.5, 4.5], lej ? JUG_RAT_SK.pielL : Q.piel, { l: lej ? -.15 : .1 }); jugRatPeloSK(g, -50, -50, 50, 50, a1 + 1.57, tras ? 21 : 23);
    /* la mano / el pie: rosa, con dedos largos y uñas */ const a3 = o.a3 ?? (tras ? 1.45 : 1.3), n = tras ? 5 : 4, ln = tras ? 22 : 12, m = o.mano || 'apoya';
    const u = [Math.sin(a2 + (m === 'apoya' || tras ? a3 - a2 : 0)), Math.cos(a2 + (m === 'apoya' || tras ? a3 - a2 : 0))], pp = [H0[0] + u[0] * 2, H0[1] + u[1] * 2];
    repTuboSK(g, [H0, [pp[0] + u[0] * ln * .6, pp[1] + u[1] * ln * .6]], [4.4, 3.4], lej ? 'pppqq' : Q.rosa);
    for (let k = 0; k < n; k++) { const da = (k - (n - 1) / 2) * (m === 'abierta' || m === 'frota' ? .35 : .18), du = [Math.sin(Math.atan2(u[0], u[1]) + da), Math.cos(Math.atan2(u[0], u[1]) + da)], b = [pp[0] + u[0] * ln * .55, pp[1] + u[1] * ln * .55];
      const cur = m === 'coge' ? .9 : 0, d1 = [b[0] + du[0] * ln * .45, b[1] + du[1] * ln * .45], d2 = cur ? [d1[0] + Math.sin(Math.atan2(du[0], du[1]) + 1.6) * 3, d1[1] + Math.cos(Math.atan2(du[0], du[1]) + 1.6) * 3] : [d1[0] + du[0] * 3, d1[1] + du[1] * 3];
      repTuboSK(g, [b, d1, d2], [1.5, 1.3, 1.1], lej ? 'pppqq' : Q.rosa); repPonSK(g, d2[0] + du[0], d2[1] + du[1], 'c'); }
    an.mano = [pp[0] + u[0] * ln * .9, pp[1] + u[1] * ln * .9]; an.codo = E; });
  C.out.an = an; return C.out; }
if (typeof ELENCO !== 'undefined' && !ELENCO.jugRatCab) {
  const base = { pal: JUG_PAL_RAT_SK, cell: REP_CELL_SK, pelicula: 'Las desventuras de SKI', rol: 'parte del Ratón' };
  for (const fo in JUG_RAT_LOMO_DIM_SK) { const D = JUG_RAT_LOMO_DIM_SK[fo]; ELENCO['jugRatLomo_' + fo] = { ...base, nombre: 'El Ratón (lomo)', foot: D[2], suelo: D[3], sombraW: 170, frame(o = {}) { return jugRatLomoDibSK({ ...o, forma: fo }); } }; }
  ELENCO.jugRatCab = { ...base, nombre: 'El Ratón', foot: JUG_RAT_CAB_DIM_SK[2], suelo: JUG_RAT_CAB_DIM_SK[3], faceRect: [40, 30, 160, 130], frame(o = {}) { return jugRatCabDibSK(o); } };
  ELENCO.jugRatCara = { ...base, nombre: 'El Ratón (de cara)', foot: JUG_RAT_CARA_DIM_SK[2], suelo: JUG_RAT_CARA_DIM_SK[3], frame(o = {}) { return jugRatCaraDibSK(o); } };
  ELENCO.jugRatPata = { ...base, nombre: 'El Ratón (pata)', foot: 60, suelo: 60, frame(o = {}) { return jugRatPataDibSK(o); } }; }
/* ---------- las posturas del Ratón: qué lomo, dónde va la cabeza (pivote en la nuca, en px del marco con y hacia arriba) y cómo, y las patas ---------- */
const JUG_RAT_BUCLE_SK = { duerme: 1, quieto: 1, persigue: 8, retrocede: 8, cuenta: 8, ordena: 8, mira: 1 };
const JUG_RAT_VEL_SK = { persigue: 1.5, retrocede: 1.6, cuenta: .9, ordena: .7 };
const JUG_RAT_UNA_SK = { abreOjo: 1.4, abreBoca: .9, muerde: .45, mastica: 1.1, caraRara: 1.6, escupe: 1.3 };
const jugRatQSK = a => Math.round(a / .08) * .08;
/* la pata que llega a un punto (marco, y arriba) desde su pivote: → [a1, a2] (cuantizados para la caché) */
function jugRatIKSK(piv, tg, L1, L2, fw = 1) { const d = [tg[0] - piv[0], -(tg[1] - piv[1])], E = repRodillaSK([0, 0], d, L1, L2, fw), a1 = Math.atan2(E[0], E[1]), a2 = Math.atan2(d[0] - E[0], d[1] - E[1]); return [jugRatQSK(a1), jugRatQSK(a2)]; }
function jugRatPoseSK(anim, ph, o, tt) { const S = jugSuaveSK, P = { forma: 'cuatro', dy: 0, rot: 0, cab: { x: 88, y: 80, rot: .05, ojo: 2, boca: 0, expr: 'normal' }, patas: [], big: 1, cola: 'detras' };
  const brz = (lej, a1, a2, mano = 'apoya', piv) => P.patas.push({ tras: false, lejos: lej, a1: jugRatQSK(a1), a2: jugRatQSK(a2), mano, piv });
  const pie = (lej, a1, a2, piv) => P.patas.push({ tras: true, lejos: lej, a1: jugRatQSK(a1), a2: jugRatQSK(a2), piv });
  const cuatro = (paso) => { /* las cuatro patas de pie (paso: fase del galope o null) */
    const g = (f, k) => paso === null ? 0 : Math.sin((paso + f) * JUG_TAU_SK) * k;
    pie(true, .7 + g(.6, .5), -.75 + g(.35, .45), [-50, 44]); brz(true, .08 + g(.1, .55), -.18 + g(-.15, .5), 'apoya', [70, 42]);
    pie(false, .62 + g(.5, .5), -.8 + g(.25, .45), [-62, 40]); brz(false, .02 + g(0, .55), -.12 + g(-.25, .5), 'apoya', [58, 40]); };
  if (anim === 'duerme' || anim === 'abreOjo') { P.forma = 'enroscado'; P.cab = { x: 60, y: 44, rot: .3, ojo: anim === 'abreOjo' ? Math.min(2, Math.floor(ph * 3)) : 0, boca: 0, expr: 'normal', orejas: anim === 'abreOjo' && ph > .5 ? null : 'atras' }; P.cola = 'enroscada'; P.big = .35;
    brz(false, 1.2, 1.5, 'apoya', [62, 22]); }
  else if (anim === 'persigue') { const f = ph; P.dy = 4 * Math.abs(Math.sin(f * JUG_TAU_SK)); P.rot = .035 * Math.sin(f * JUG_TAU_SK); P.cab = { x: 88, y: 80 + 2 * Math.sin(f * JUG_TAU_SK), rot: -.06, ojo: 2, boca: 2, expr: 'normal', orejas: 'atras' }; P.big = 2.2; P.cola = 'corre'; cuatro(f); }
  else if (anim === 'quieto') { P.cab.rot = .08; cuatro(null); }
  else if (anim === 'abreBoca') { const e = S(ph / .6); P.cab = { x: 88, y: 84 + 6 * e, rot: -.05 - .4 * e, ojo: 2, boca: ph < .25 ? 1 : ph < .5 ? 2 : 3, expr: 'normal' }; P.rot = -.04 * e; cuatro(null); }
  else if (anim === 'muerde' || anim === 'mastica') { P.cab = { x: 86, y: 76, rot: .42, ojo: anim === 'mastica' ? 1 : 2, boca: 1, expr: 'normal', orejas: 'atras' }; cuatro(null);
    if (anim === 'muerde') { const e = S(ph / .5); P.cab.rot = .2 + .22 * e; P.cab.boca = ph < .4 ? 3 : 1; P.cab.x = 80 + 6 * e; }
    else { const m = Math.floor(ph * 4); P.cab.masca = m % 2 ? 1 : 0; P.cab.boca = m % 2 ? 0 : 1; P.cab.rot = .42 - .04 * (m % 2); } }
  else if (anim === 'caraRara') { const e = jugTramoSK(ph, 0, .2, .85, 1); P.cab = { x: 88, y: 80 + 4 * e, rot: .1 - .3 * e + .05 * Math.sin(ph * 40), ojo: 2, boca: e > .3 ? 2 : 0, expr: e > .3 ? 'rara' : 'normal' }; P.rot = -.03 * e; cuatro(null); P.big = 1.6; }
  else if (anim === 'escupe') { P.cab = { x: 88, y: 82, rot: ph < .45 ? .05 : -.18, ojo: 1, boca: ph < .45 ? 0 : 2, expr: ph < .45 ? 'pfff' : 'normal', orejas: 'atras' }; cuatro(null); P.escupe = ph >= .45 ? (ph - .45) / .55 : 0; }
  else { /* sentado: retrocede (se frota el hocico con las dos manos), cuenta / ordena (una mano en los botones), mira (la Llave que falta) */
    P.forma = 'sentado'; P.cola = 'suelo'; const nuca = [18, 146];
    if (anim === 'retrocede') { const w = Math.sin(ph * JUG_TAU_SK), cr = 1 + .06 * w; P.cab = { x: 34, y: 140, rot: cr, ojo: 1, boca: 0, expr: ph % .5 < .25 ? 'rara' : 'normal', orejas: 'atras' }; P.rot = -.04;
      const hoc = [34 + Math.cos(cr) * 88, 140 - Math.sin(cr) * 88];
      const [a1, a2] = jugRatIKSK([40, 110], [hoc[0] + 4 * w, hoc[1] + 6 * w], 30, 28, -1), [b1, b2] = jugRatIKSK([30, 114], [hoc[0] - 4 - 4 * w, hoc[1] - 4 - 6 * w], 30, 28, -1);
      P.patas.push({ tras: false, lejos: true, a1: b1, a2: b2, mano: 'frota', piv: [30, 114], largo: 1 }); P.patas.push({ tras: false, lejos: false, a1, a2, mano: 'frota', piv: [40, 110], largo: 1 }); P.big = 1.8; }
    else if (anim === 'mira') { P.cab = { x: nuca[0], y: nuca[1], rot: o.ang ?? .15, ojo: 2, boca: 0, expr: 'mira' }; brz(true, .5, -.3, 'coge', [18, 124]); brz(false, .7, -.1, 'coge', [30, 120]); P.big = .6; }
    else { P.forma = 'cuatro'; P.cola = 'detras'; P.patas = []; const w = Math.sin(ph * JUG_TAU_SK), ord = anim === 'ordena'; P.cab = { x: 86, y: 76, rot: .62, ojo: 2, boca: 0, expr: 'normal' }; P.dy = -2;
      const tg = ord ? [104 + 14 * w, 6 + 4 * Math.max(0, Math.cos(ph * JUG_TAU_SK))] : [96 + 6 * (Math.floor(ph * 4) % 4), 4 + 8 * Math.max(0, Math.sin(ph * 4 * JUG_TAU_SK))];
      pie(true, .7, -.75, [-50, 44]); brz(true, .08, -.18, 'apoya', [70, 42]); pie(false, .62, -.8, [-62, 40]);
      const [a1, a2] = jugRatIKSK([58, 40], tg, 22, 20, -1); P.patas.push({ tras: false, lejos: false, a1, a2, mano: ord ? 'abierta' : 'apoya', piv: [58, 40] }); P.dedo = tg; } }
  return P; }
/* un color de la paleta con la noche encima (como jugNocheLzSK, para lo que se pinta en vivo) */
function jugNocheColSK(c, n) { const q = Math.round(repClampSK(n || 0) * 3); if (!q) return `rgb(${c[0]},${c[1]},${c[2]})`; const a = [0, .22, .4, .56][q], M = [255 - q * 22, 255 - q * 14, 255], B = [10, 16, 54];
  return `rgb(${[0, 1, 2].map(i => Math.round((c[i] * (1 - a) + B[i] * a) * M[i] / 255)).join(',')})`; }
/* ---------- la cola, en vivo: una cadena de discos de piel rosa gris con anillos (en px del marco) ---------- */
function jugRatColaPtsSK(P, tt, an) { const b = an.cola ? [an.cola[0], -an.cola[1]] : [-100, 46], Q = []; const N = 46;
  for (let i = 0; i <= N; i++) { const s = i / N; let x, y;
    if (P.cola === 'enroscada') { const a = Math.PI * .95 - s * Math.PI * 1.15; x = -10 + Math.cos(a) * 96 + s * 30; y = 4 + Math.max(0, Math.sin(a)) * 10 + 2; if (s < .12) { x = b[0] + (x - b[0]) * s / .12; y = b[1] + (y - b[1]) * s / .12; } x += Math.sin(tt * .7 + s * 4) * 2 * s; }
    else if (P.cola === 'corre') { x = b[0] - s * 230; y = b[1] + 14 * s - s * s * 40 + Math.sin(tt * 9 - s * 7) * 10 * s; }
    else if (P.cola === 'suelo') { x = b[0] - s * 150 + s * s * 60; y = Math.max(3, b[1] * (1 - s * 3)) + Math.sin(tt * 1.3 - s * 5) * 4 * s; }
    else { x = b[0] - s * 210; y = b[1] * (1 - s) * (1 - s) + 4 + Math.sin(tt * 1.1 - s * 6) * 6 * s; }
    Q.push([x, y, 6.5 - 5 * s]); }
  return Q; }
function jugRatColaPintaSK(pts, X, Y, z, dir, cm, cell, al, n = 0) { const N = c => jugNocheColSK(c, n); const S = [];
  for (const [x, y, r] of pts) { const P = pxFoot(X + dir * x * cm, Y + y * cm, z); S.push([Math.round(P[0] / cell) * cell, Math.round(P[1] / cell) * cell, Math.max(1, Math.round(r * cm / REP_CELL_SK))]); }
  /* discos horneados a un píxel de rejilla (un sello por radio y nivel de noche) y pegados a escala: dos drawImage por eslabón en vez de una fila por línea */
  const q = Math.round(repClampSK(n || 0) * 3), sello = (r, capa) => { const key = 'colaD|' + r + '|' + capa + '|' + q; let c = JUG_SK.lz.get(key); if (c) return c; const R0 = r + 1, D = 2 * R0 + 1; c = mk(D, D); const g = c.getContext('2d');
    const dis = (rr, dy, col) => { g.fillStyle = col; for (let j = -rr; j <= rr; j++) { const w = Math.round(Math.sqrt(Math.max(0, rr * rr - j * j))); g.fillRect(R0 - w, R0 + j + dy, 2 * w + 1, 1); } };
    if (capa === 0) dis(r + 1, 0, jugNocheColSK([22, 18, 28], q / 3)); else { dis(r, 0, jugNocheColSK([168, 140, 148], q / 3)); if (r > 1) dis(r - 1, -1, jugNocheColSK([206, 182, 186], q / 3)); } JUG_SK.lz.set(key, c); return c; };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.imageSmoothingEnabled = false;
  for (const capa of [0, 1]) for (const [x, y, r] of S) { const c = sello(r, capa), R0 = r + 1; ctx.drawImage(c, x - R0 * cell, y - R0 * cell, c.width * cell, c.height * cell); }
  for (let i = 2; i < S.length; i += 3) { const [x, y, r] = S[i]; ctx.fillStyle = N([116, 86, 98]); ctx.fillRect(x - cell, y - r * cell, cell, (2 * r + 1) * cell); }
  for (let i = 1; i < S.length; i += 5) { const [x, y, r] = S[i]; ctx.fillStyle = N([240, 222, 222]); ctx.fillRect(x, y - (r - 1) * cell, cell, cell); }
  ctx.restore(); T0(); }
/* ---------- los bigotes: cables que tiemblan (en vivo) ---------- */
function jugRatBigotesSK(B, rot, dir, t, amp, cell, al, largo = 70, cm = REP_CELL_SK, lados, n = 0) { const C3 = [jugNocheColSK([210, 210, 220], n), jugNocheColSK([34, 30, 40], n), jugNocheColSK([78, 74, 88], n)]; const [bx, by] = B;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al;
  const A = lados ? [-.38, -.12, .14, .38] : [-.42, -.22, -.04, .14, .3, .48];
  for (const sg of lados ? [-1, 1] : [1]) A.forEach((a0, i) => { const a = a0 + .03 * amp * Math.sin(t * (21 + i * 3.7) + i * 2.1) + .01 * Math.sin(t * 2.3 + i), L = largo * (.8 + .25 * repHashSK(i, 3)) * cm / REP_CELL_SK, ang = rot + a * (lados ? 1 : 1);
    let px = bx, py = by; const nn = Math.round(L); for (let s = 0; s < nn; s++) { const u = s / nn, d = ang + u * u * .25 * (a0 > 0 ? 1 : -.4); const vx = (lados ? sg : dir) * Math.cos(d), vy = Math.sin(d);
      const qx = Math.round((bx + vx * s * cell) / cell) * cell, qy = Math.round((by + vy * s * cell + u * u * 6 * cell) / cell) * cell; if (qx === px && qy === py) continue; px = qx; py = qy;
      ctx.fillStyle = s % 9 === 4 ? C3[0] : s < nn * .7 ? C3[1] : C3[2]; ctx.fillRect(qx, qy, cell, cell); } });
  ctx.restore(); T0(); }
/* EL RATÓN. (x, z): el suelo bajo el centro del lomo; mira a +x con dir 1. Mide (k = 1) unos 9,5 m del hocico a la grupa y 2,9 m de lomo (la cola, 6 m más).
   o.anim: 'duerme' | 'abreOjo' (o.u) | 'persigue' (galope; o.vista 'frente': de cara, llenando el hueco, o.bigotes: el largo de los bigotes en cm a cada lado)
   | 'quieto' | 'abreBoca' (o.u) | 'muerde' (o.u) | 'mastica' (o.u: dos mordiscos) | 'caraRara' (o.u) | 'escupe' (o.u: hincha los carrillos y, desde .45, pfff)
   | 'retrocede' (sentado, frotándose el hocico) | 'cuenta' | 'ordena' (sentado, una mano en los botones del suelo) | 'mira' (sentado; o.ang: el giro de la cabeza).
   o.zDientes: con 'muerde', las paletas se pintan otra vez en esa z (ponla delante del brazo de SKI). o.respira: fuerza la respiración 0…1.
   Devuelve anclajes del mundo: hocico, boca (donde muerde: el antebrazo de SKI), nariz, ojo, cab, lomo (lo alto), cuello, cola (la punta), mano (la de cerca),
   manoL, dedo (la mano que cuenta), bigote; y respira (0…1, para los botones del tesoro), forma ('cuatro' | 'sentado' | 'enroscado' | 'frente'). */
function jugRatonSK(put_, t, x, z, o = {}) { let anim = o.anim || 'duerme'; if (JUG_RAT_BUCLE_SK[anim] === undefined && JUG_RAT_UNA_SK[anim] === undefined) anim = 'duerme';
  const k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1, Y = o.y ?? 0, nB = JUG_RAT_BUCLE_SK[anim], tt = t + (o.fase || 0);
  const ph = nB ? (nB > 1 ? ((Math.floor((tt * (JUG_RAT_VEL_SK[anim] || 1) + (o.desfase || 0)) * nB) % nB) + nB) % nB / nB : 0) : Math.round(jugFaseSK(t, o, JUG_RAT_UNA_SK[anim], 1) * 16) / 16;
  const respira = o.respira ?? (.5 + .5 * Math.sin(tt * JUG_TAU_SK * (anim === 'duerme' ? .2 : anim === 'persigue' ? 1.4 : .45))), base = { k, noche: o.noche, luz: o.luz, a: o.a, pos: false, sombra: false, dir };
  const R = { forma: 'cuatro', respira, anim }, W = (px, py) => [x + dir * px * cm, Y + py * cm, z];
  if (o.vista === 'frente' && anim === 'persigue') { /* de cara: los hombros, las dos manos que se turnan, la cara y los bigotes de pared a pared */
    const f = ph, up = s => Math.max(0, Math.sin((f + (s > 0 ? .5 : 0)) * JUG_TAU_SK)), dy = 3 * Math.abs(Math.sin(f * 2 * JUG_TAU_SK)); R.forma = 'frente';
    if (z - CAM.z > 15) put_(o.zs ?? z + .3, () => { const [fx, fy] = pxFoot(x, Y, z), cl = pxCell('jugRatPata', z, k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(16,10,20,${.38 * (o.a ?? 1)})`; ctx.fillRect(Math.round(fx - 95 * cl), Math.round(fy - cl), 190 * cl, 3 * cl); ctx.restore(); T0(); });
    jugPintaSK(put_, 'jugRatLomo_frente', { r: Math.round(respira * 2) }, x, z, { ...base, y: Y + dy * cm, zs: (o.zs ?? z) + .04 }, 124);
    for (const s of [-1, 1]) { const u = up(s); jugPintaSK(put_, 'jugRatPata', { a1: jugRatQSK(-s * .25 - s * .5 * u), a2: jugRatQSK(s * .05 + s * .4 * u), mano: 'abierta', a3: jugRatQSK(s * 1.2) }, x + s * 44 * cm, z, { ...base, dir: 1, y: Y + (46 + 22 * u + dy) * cm, zs: (o.zs ?? z) + .01 }, 0); }
    const Cr = jugPintaSK(put_, 'jugRatCara', { boca: o.boca ?? 1 }, x, z, { ...base, dir: 1, y: Y + (58 + dy) * cm, zs: (o.zs ?? z) }, 124);
    Object.assign(R, { hocico: Cr.hocico, boca: Cr.boca, cab: Cr.cabeza, lomo: W(0, 124), bigote: Cr.bigoteI });
    if (z - CAM.z > 15) put_((o.zs ?? z) - .01, () => { const cl = pxCell('jugRatPata', z, k); for (const [q, sg] of [[Cr.bigoteI, -1], [Cr.bigoteD, 1]]) { const b = pxFoot(q[0], q[1], z); jugRatBigotesSK(b, 0, sg, tt, 2.4, cl, o.a ?? 1, (o.bigotes ?? 380) / REP_CELL_SK, REP_CELL_SK, false, o.noche); } });
    return R; }
  const P = jugRatPoseSK(anim, ph, o, tt); R.forma = P.forma;
  /* el lomo */ const L = jugPintaSK(put_, 'jugRatLomo_' + P.forma, { r: Math.round(respira * 2) }, x, z, { ...base, y: Y + P.dy * cm, rot: P.rot, zs: (o.zs ?? z) + .04 }, 112);
  const an = (elencoCanvas('jugRatLomo_' + P.forma, { r: Math.round(respira * 2) }).grid.an) || {};
  R.lomo = L.lomo; R.cuello = L.cuello; R.tripa = L.tripa;
  /* la sombra: una mancha larga bajo el lomo */
  if (z - CAM.z > 15) put_((o.zs ?? z) + .05, () => { const [fx, fy] = pxFoot(x, Y, z), cl = pxCell('jugRatPata', z, k), w = P.forma === 'sentado' ? 70 : P.forma === 'enroscado' ? 100 : 130; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(16,10,20,${.36 * (o.a ?? 1)})`;
    ctx.fillRect(Math.round(fx - (w + dir * 10) * cl), Math.round(fy - cl), 2 * w * cl, 3 * cl); ctx.fillRect(Math.round(fx - (w * .8 + dir * 10) * cl), Math.round(fy - 2 * cl), 1.6 * w * cl, cl); ctx.restore(); T0(); });
  /* la cola: detrás (o delante, enroscada) */
  if (z - CAM.z > 15) { const pts = jugRatColaPtsSK(P, tt, an); R.cola = W(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    put_((o.zs ?? z) + (P.cola === 'enroscada' ? -.035 : .06), () => jugRatColaPintaSK(pts, x, Y, z, dir, cm, pxCell('jugRatPata', z, k), o.a ?? 1, o.noche)); }
  /* las patas: las de lejos detrás del lomo, las de cerca delante */
  for (const q of P.patas) { const piv = q.piv || (q.tras ? [-60, 40] : [60, 40]), f = { a1: q.a1, a2: q.a2 }; if (q.tras) f.tras = 1; if (q.lejos) f.lejos = 1; if (q.mano && q.mano !== 'apoya') f.mano = q.mano; if (q.largo) f.largo = 1;
    const Rp = jugPintaSK(put_, 'jugRatPata', f, x + dir * piv[0] * cm, z, { ...base, y: Y + (piv[1] + P.dy) * cm, zs: (o.zs ?? z) + (q.lejos ? (P.forma === 'sentado' && q.mano === 'frota' ? -.028 : .05) : P.forma === 'enroscado' || P.forma === 'sentado' || P.dedo ? -.03 : -.01) }, 0);
    if (!q.lejos && !q.tras) { if (!R.mano || q.largo) R.mano = Rp.mano; } if (q.lejos && !q.tras) R.manoL = Rp.mano; }
  if (P.dedo) R.dedo = W(P.dedo[0], P.dedo[1]);
  /* la cabeza */ const c = P.cab, fc = { ojo: c.ojo, boca: c.boca }; if (c.expr !== 'normal') fc.expr = c.expr; if (c.orejas) fc.orejas = c.orejas; if (c.masca) fc.masca = 1;
  const Hd = jugPintaSK(put_, 'jugRatCab', fc, x + dir * c.x * cm, z, { ...base, y: Y + (c.y + P.dy) * cm, rot: c.rot, ancla: [0, 0], zs: (o.zs ?? z) - .02 }, 0);
  Object.assign(R, { hocico: Hd.hocico, boca: Hd.boca, nariz: Hd.nariz, ojo: Hd.ojo, cab: Hd.cabeza, bigote: Hd.bigote, carrillo: Hd.carrillo });
  if (anim === 'muerde' && o.zDientes !== undefined) jugPintaSK(put_, 'jugRatCab', { solo: 'dientes' }, x + dir * c.x * cm, z, { ...base, y: Y + (c.y + P.dy) * cm, rot: c.rot, ancla: [0, 0], zs: o.zDientes }, 0);
  /* los bigotes y lo que escupe */
  if (z - CAM.z > 15 && Hd.bigote) put_((o.zs ?? z) - .025, () => { const cl = pxCell('jugRatPata', z, k), b = pxFoot(Hd.bigote[0], Hd.bigote[1], z); jugRatBigotesSK(b, dir * c.rot, dir, tt, P.big, cl, o.a ?? 1, 72, REP_CELL_SK, false, o.noche);
    if (P.escupe > 0 && Hd.boca) { const m = pxFoot(Hd.boca[0], Hd.boca[1], z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const h1 = repHashSK(i, 51), h2 = repHashSK(i, 52), e = P.escupe, d = (40 + 120 * h1) * e, yy = -20 * h2 * e + 60 * e * e * h1;
      ctx.globalAlpha = (o.a ?? 1) * (1 - e * .7); ctx.fillStyle = i % 4 ? 'rgb(232,238,255)' : 'rgb(182,166,255)'; const s = i % 3 ? 2 * cl : 3 * cl; ctx.fillRect(Math.round((m[0] + dir * d * cl) / cl) * cl, Math.round((m[1] + yy * cl) / cl) * cl, s, s); } ctx.restore(); T0(); } });
  return R; }
/* =====================================================================
   6 · LA UTILERÍA (en el mundo, con su rejilla: el mismo píxel que los juguetes) Y LOS INSERTOS (de cerca, en pantalla)
   ===================================================================== */
/* cada pieza es un ELENCO propio con su pie en (0, 0) de su rejilla: el centro de su base */
function jugUtilFichaSK(id, nombre, W_, H_, OX, OY, fn, sombraW = 0) { if (typeof ELENCO === 'undefined' || ELENCO[id]) return;
  ELENCO[id] = { nombre, rol: 'utilería', pal: JUG_PAL_SK, cell: REP_CELL_SK, foot: OX, suelo: OY, sombraW, frame(o = {}) { const C = repCuadroSK(W_, H_, OX, OY), an = {}; fn(C, o, an); C.out.an = an; return C.out; } }; }
const JUG_BOTON_COL_SK = ['1', '2', '3', 'R', '{', '}', 'W'];
function jugBotonDibSK(g, x, y, c = 0, r = 2.6) { const ch = JUG_BOTON_COL_SK[((c % 7) + 7) % 7], M = { '1': 'U1IBb', '2': 'Y2yyg', '3': '3333G', R: 'ARRrq', '{': '{{{7n', '}': 'Y}}Og', W: 'XWWwv' }[ch];
  repElSK(g, x, y, r, r * .9, M, { l: .1 }); if (r >= 2) { repPonSK(g, x - .6, y, M[3]); repPonSK(g, x + .6, y, M[3]); } if (r >= 3) { repPonSK(g, x - .6, y + 1, M[3]); repPonSK(g, x + .6, y + 1, M[3]); } }
jugUtilFichaSK('jugGorro', 'El gorro de papel de periódico', 24, 14, 12, 12, (C, o, an) => { C.capa(g => jugGorroDibSK(g, 0, 0)); an.base = [0, 0]; an.punta = [0, -9]; }, 14);
jugUtilFichaSK('jugTapete', 'El tapete de ganchillo', 22, 16, 11, 14, (C, o, an) => { C.capa(g => jugTapeteDibSK(g, 0, o.modo ? -3 : -7, o.modo || 0), null, 'w'); an.centro = [0, o.modo ? -3 : -7]; }, 14);
jugUtilFichaSK('jugBolsa', 'La bolsa de botones', 20, 22, 10, 20, (C, o, an) => { C.capa(g => jugBolsaDibSK(g, 0, 0, o.n ?? 20)); an.boca = [0, -12]; }, 10);
jugUtilFichaSK('jugBoton', 'Un botón', 10, 10, 5, 8, (C, o, an) => { C.capa(g => { if (o.canto) { repElSK(g, 0, -1, 2.6, 1, 'Y2yyg'); } else jugBotonDibSK(g, 0, -2.4, o.c || 0, o.r || 2.6); }); an.centro = [0, -2.4]; }, 5);
jugUtilFichaSK('jugSaco', 'Un saco de botones', 24, 26, 12, 24, (C, o, an) => { C.capa(g => jugSacoDibSK(g, 0, 0, 1, o.sem || 0)); an.boca = [0, -18]; }, 15);
/* LA MONTAÑA DE BOTONES: un cono de botones de todos los colores que crece con n (los sacos que van llegando: sacosSK(t)); se hornea cada 4 */
jugUtilFichaSK('jugMontana', 'La montaña de botones', 200, 120, 100, 116, (C, o, an) => { const n = o.n || 0, h = 6 + 2.3 * n, rx = 10 + 2.1 * n;
  C.capa(g => { repPolSK(g, [[-rx, 0], [-rx * .5, -h * .62], [-rx * .12, -h], [rx * .14, -h * .98], [rx * .52, -h * .6], [rx, 0]], 'yyggG', { cur: .7 });
    let k = 0; for (let y = -Math.round(h); y <= 0; y += 3) for (let x = -Math.round(rx); x <= rx; x += 3) { k++; const j = repHashSK(x, y), xx = x + (j - .5) * 2, yy = y + (repHashSK(y, x) - .5) * 2; if (repLeeSK(g, xx, yy) === '.' || repLeeSK(g, xx, yy - 2) === '.') continue; jugBotonDibSK(g, xx, yy, Math.floor(j * 7), 2 + (j > .7 ? .8 : 0)); }
    for (let i = 0; i < 6; i++) jugBotonDibSK(g, -rx - 3 + i * (rx * 2 + 6) / 5, -1.4, i * 3, 2.2); }); an.cima = [0, -h]; an.pie = [rx, 0]; }, 60);
/* LA LLAVE: de latón, tan larga como SKI (62 px: 1,6 m; SKI mide 158), con su anilla. sy −1…1: lo que se ve de alto de la anilla y el paletón (1 de canto a cámara;
   0: de filo; al girar en la cerradura pasa por todos). El pie de la rejilla es el centro de la caña: (−20, 0) la anilla, (+30, 0) la punta del paletón. */
jugUtilFichaSK('jugLlave', 'La Llave', 100, 64, 50, 32, (C, o, an) => { const sy = o.sy ?? 1, M = JUG_MAT_SK, s = Math.abs(sy), lado = sy < 0 ? -1 : 1;
  C.capa(g => { /* la anilla: un aro grueso (lo que agarra Ganga, por donde pasa SKI el brazo) */ const cx = -20, R1 = 13, R0 = 7; repFormaSK(g, cx - 14, -15, cx + 14, 15, (x, y) => { const dx = (x - cx) / R1, dy = s > .05 ? y / (R1 * s) : (Math.abs(y) < .6 ? 0 : 9), d = Math.hypot(dx, dy), di = Math.hypot((x - cx) / R0, s > .05 ? y / (R0 * s) : 9); return d <= 1 && di > 1 ? [dx * .9, dy * .9] : null; }, M.laton, { l: .15 });
    if (s > .3) for (let a = 0; a < 6.283; a += .35) repSobreSK(g, cx + Math.cos(a) * 10, Math.sin(a) * 10 * s, a > 3.5 && a < 5.5 ? 'Y' : 'g', 'Yyg');
    /* la caña, con sus anillos torneados */ repTuboSK(g, [[cx + 12, 0], [26, 0]], [3.2, 2.7], M.laton, { l: .2 }); for (const x of [cx + 13, cx + 16, 3]) repTuboSK(g, [[x, 0], [x + 1, 0]], [4.2, 4.2], M.laton);
    /* el paletón, con sus dientes */ const bh = Math.max(1, Math.round(12 * s)); for (let x = 15; x <= 28; x++) { const corte = (x === 18 || x === 19 || x === 24) ? Math.round(5 * s) : (x === 21 ? Math.round(2.5 * s) : 0); for (let k = 1; k <= bh - corte; k++) repPonSK(g, x, lado * (k + 2), k === 1 ? 'g' : x === 15 ? 'Y' : x === 28 ? 'G' : k > bh - corte - 1 ? 'g' : 'y'); }
    repPonSK(g, 29, 0, 'y'); repPonSK(g, 30, 0, 'g'); for (let k = 0; k < 7; k++) repSobreSK(g, -3 + k * 3.4, -1, 'Y', 'yg');
    /* el verdín y el gastado de tanto uso */ for (let k = 0; k < 9; k++) repSobreSK(g, cx - 10 + repHashSK(k, 4) * 40, (repHashSK(k, 5) - .5) * 5, k % 2 ? 'G' : '3', 'yg'); });
  an.anilla = [-20, 0]; an.punta = [30, 0]; an.centro = [0, 0]; an.cana = [10, 0]; }, 36);
/* la Llave vista de frente, metida en la cerradura (el plano de la placa de cara): la anilla de canto, una barra que gira con o.giro alrededor de la caña */
jugUtilFichaSK('jugLlaveFrente', 'La Llave (de frente)', 36, 36, 18, 18, (C, o, an) => { C.capa(g => { repTuboSK(g, [[-13, 0], [13, 0]], [2.6, 2.6], 'YYygG', { l: .2 }); repElSK(g, -13, 0, 2.8, 3.4, 'YYygG'); repElSK(g, 13, 0, 2.8, 3.4, 'YYygG'); repElSK(g, 0, 0, 4.2, 4.2, 'YYygG', { l: .25 }); repPonSK(g, 0, 0, 'g'); });
  an.izq = [-13, 0]; an.der = [13, 0]; an.centro = [0, 0]; }, 0);
/* EL CLAVO roído de la pared (en el mundo; mira hacia cámara: o.dir) */
jugUtilFichaSK('jugClavo', 'El clavo', 30, 24, 8, 12, (C, o, an) => { C.capa(g => { for (let k = 0; k < 6; k++) { repLineaSK(g, -6 + k * 2.6, -7 + (k % 2), -5 + k * 2.6, 7 - (k % 2), k % 2 ? 'm' : 'j'); } }, null, null);
  C.capa(g => { repTuboSK(g, [[-1, 0], [14, 0]], [1.4, 1.1], JUG_MAT_SK.hierro); repElSK(g, -1, 0, 1.6, 3.6, 'DDdkk'); repSobreSK(g, 4, 0, 'O'); repSobreSK(g, 9, 0, 'o'); repSobreSK(g, 6, -1, 'O'); }); an.punta = [14, 0]; an.cabeza = [-1, 0]; });
/* EL COJÍN de terciopelo roído (en la vitrina): con la huella de la Llave y el bocado de una esquina */
jugUtilFichaSK('jugCojin', 'El cojín de terciopelo', 40, 20, 20, 17, (C, o, an) => { C.capa(g => { repPolSK(g, [[-15, -1], [-17, -8], [-13, -12], [13, -12], [17, -8], [15, -1]], JUG_MAT_SK.terciopelo, { cur: .8, l: .15 });
    for (let x = -12; x <= 12; x++) repSobreSK(g, x, -11, '(', ')['); for (let x = -10; x <= 8; x++) repSobreSK(g, x, -9 + (x > -7 && x < -2 ? 0 : 1), x < -6 ? '[' : ')', '()[');
    /* el bocado: dos dentelladas que se comen la esquina de la derecha, con su borde deshilachado */ for (const [cx, cy] of [[15, -6], [12, -11]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) repPonSK(g, cx + i, cy + j, '.');
    for (const [x, y] of [[11, -7], [12, -5], [10, -9], [13, -3]]) repSobreSK(g, x, y, 'Y', '()['); });
  for (const s of [-1, 1]) C.capa(g => { const x = s * 15; repPonSK(g, x, -12, 'y'); repLineaSK(g, x, -12, x + s * 2, -5, 'y'); repElSK(g, x + s * 2, -4, 1.2, 1.8, JUG_MAT_SK.laton); });
  an.huella = [-4, -10]; an.bocado = [14, -8]; }, 26);
/* EL CEPO: viejo y oxidado, del tamaño que pide el Ratón. u 0 armado (el arco atrás, el muelle tenso) … 1 cerrado (CLAC). La Llave va en la paleta (o.llave: false sin ella). */
jugUtilFichaSK('jugCepo', 'El cepo', 260, 140, 130, 132, (C, o, an) => { const u = o.u || 0, M = JUG_MAT_SK, a = Math.PI * (1 - u), L = 74;
  C.capa(g => { /* la tabla, con la veta, las manchas de óxido y el nombre quemado */ repPolSK(g, [[-112, -1], [-114, -14], [112, -14], [114, -1]], M.madera, { cur: .5, l: .1 });
    for (let k = 0; k < 9; k++) { const y = -12 + k * 1.3; for (let x = -110; x <= 110; x += 2) if (repHashSK(x * .3, k) < .4) repSobreSK(g, x, y + Math.sin(x * .05 + k) * .8, 'm', 'MH'); }
    for (let k = 0; k < 30; k++) repSobreSK(g, -100 + repHashSK(k, 1) * 200, -2 - repHashSK(k, 2) * 11, k % 3 ? 'o' : 'O', 'Mm'); for (let x = -60; x < -20; x += 4) repSobreSK(g, x, -7, 'k', 'Mm'); });
  C.capa(g => { /* la paleta del cebo y el pasador */ repPolSK(g, [[22, -14], [78, -14], [80, -18], [20, -18]], 'TttOo', { cur: .6 }); for (let k = 0; k < 13; k++) repSobreSK(g, 24 + k * 4.4, -16 - (k % 2), k % 3 ? 'O' : 'o', 'Ttt');
    repTuboSK(g, [[-14, -16], [22, -17]], [1.1, 1], 'TttOo'); repElSK(g, 22, -17, 2, 2, 'DDdkk'); });
  C.capa(g => { /* el muelle: dos espirales de alambre oxidado, tensas o sueltas */ for (const z0 of [-1, 1]) { const c0 = -16 + z0 * 13; repTuboSK(g, [[c0 - 8, -22], [c0 + 8, -22]], [1, 1], 'DDdkk'); for (let k = 0; k < 6; k++) { const cx = c0 - 7 + k * 2.8; for (let a = 0; a < 6.283; a += .22) { const x = cx + Math.cos(a) * 1.6 + Math.sin(a) * .9, y = -22 + Math.sin(a) * 6.5; repPonSK(g, x, y, Math.cos(a) > 0 ? (a < 3.14 ? 'T' : 't') : (hsh(k, a) < .4 ? 'O' : 'o')); } } }
    repTuboSK(g, [[-30, -15], [-16, -22]], [.8, .8], 'TttOo'); repTuboSK(g, [[-2, -15], [-16, -22]], [.8, .8], 'TttOo'); });
  C.capa(g => { /* el arco que golpea: gira alrededor del muelle */ const px = -16, py = -22, c = Math.cos(a), s = Math.sin(a), P = d => [px + c * d, py - s * d];
    const e0 = P(0), e1 = P(L), e2 = P(L - 12); repTuboSK(g, [e0, e1], [1.6, 1.6], 'TttOo'); repTuboSK(g, [e2, e1], [3.2, 3.2], 'TttOo'); /* la maza del arco */
    for (let k = 0; k < 8; k++) { const q = P(10 + k * 8); repSobreSK(g, q[0], q[1], 'O', 'Tt'); } an.arco = e1; });
  an.paleta = [50, -19]; an.muelle = [-16, -22]; an.tabla = [0, -14]; }, 230);
/* lo de la mesa del té: la taza vacía, la tetera, el plato de pastas de escayola, la servilleta y un terrón */
jugUtilFichaSK('jugTaza', 'La taza vacía', 16, 12, 7, 10, (C, o, an) => { C.capa(g => { repElSK(g, 0, -1, 6, 1.4, 'ZNNzx'); repPolSK(g, [[-4.6, -2], [-4, -8], [4, -8], [4.6, -2]], 'ZNNzx', { cur: .7 }); repElSK(g, 0, -8, 4, 1.2, 'zzxxa');
    for (let x = -3; x <= 3; x++) repSobreSK(g, x, -6, x % 2 ? '5' : '6', 'ZNz'); repElSK(g, 6, -5, 2, 2.2, 'ZNNzx'); repPonSK(g, 6, -5, '.'); }); an.boca = [0, -8]; an.asa = [6, -5]; }, 8);
jugUtilFichaSK('jugTetera', 'La tetera', 30, 24, 14, 22, (C, o, an) => { C.capa(g => { repElSK(g, 0, -8, 9, 7.5, 'ZNNzx', { l: .1 }); repTuboSK(g, [[8, -8], [13, -12], [15, -15]], [2, 1.5, 1.2], 'ZNNzx'); repElSK(g, -10, -9, 2.4, 3.6, 'ZNNzx'); repPonSK(g, -10, -9, '.');
    repElSK(g, 0, -15.5, 5, 1.6, 'ZNNzx'); repElSK(g, 0, -18, 1.6, 1.6, 'YYygG'); for (let a = 0; a < 6.283; a += .5) repSobreSK(g, Math.cos(a) * 6, -8 + Math.sin(a) * 4, a < 3 ? '6' : '5', 'ZNz'); repSobreSK(g, -3, -11, '3', 'ZN'); repSobreSK(g, 3, -6, '3', 'ZN');
    repLineaSK(g, -2, -5, 4, -10, 'a', 'ZNz'); }); an.pico = [15, -15]; an.tapa = [0, -18]; }, 18);
jugUtilFichaSK('jugPastas', 'Las pastas de escayola', 22, 8, 11, 6, (C, o, an) => { C.capa(g => { repElSK(g, 0, -.8, 10, 1.6, 'ZNNzx'); for (let k = -2; k <= 2; k++) { repElSK(g, k * 3.6, -2.6 - (k === 0 ? 1 : 0), 2, 1.3, 'WWwvv'); repSobreSK(g, k * 3.6, -3 - (k === 0 ? 1 : 0), k % 2 ? 'R' : '}', 'Ww'); } }); an.plato = [0, -2]; }, 14);
jugUtilFichaSK('jugServilleta', 'La servilleta', 16, 10, 8, 8, (C, o, an) => { C.capa(g => { if (o.mordida) { repPolSK(g, [[-6, 0], [-5, -5], [1, -7], [3, -3], [6, 0]], 'XWWwv', { cur: .6 }); repPonSK(g, 2, -5, '.'); repPonSK(g, 3, -4, '.'); } else { repPolSK(g, [[-6, 0], [0, -7], [6, 0]], 'XWWwv', { cur: .6 }); repLineaSK(g, -3, -1, 0, -6, 'w'); } for (let x = -5; x <= 5; x += 2) repSobreSK(g, x, -1, '5', 'XWw'); }); }, 10);
jugUtilFichaSK('jugTerron', 'Un terrón', 6, 6, 3, 4, (C, o, an) => { C.capa(g => repFilasSK(g, -1, -2, ['XW', 'Ww'])); }, 3);
/* EL PARTE DE GUERRA: una hoja doblada, mecanografiada, con su sello rojo (o.mordido 0…1: lo que lleva comido Brusca) */
jugUtilFichaSK('jugParte', 'El parte de guerra', 24, 22, 12, 20, (C, o, an) => { const m = o.mordido || 0; C.capa(g => { repPolSK(g, [[-8, 0], [-8, -16], [7, -16], [8, 0]], 'XPPpp', { cur: .3 });
    for (let y = -13; y <= -3; y += 2) for (let x = -6; x <= 5; x++) if (repHashSK(x, y) < .7) repSobreSK(g, x, y, 'i', 'P'); repElSK(g, 4, -3, 2, 2, 'ARRrq');
    if (m > 0) { const r = 2 + m * 9; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j); if (d < r + Math.sin(Math.atan2(j, i) * 7) * 1.2) repPonSK(g, 8 + i, -16 + j, '.'); } } }); }, 14);
/* EL DEDAL, como un pozo (boca arriba) */
jugUtilFichaSK('jugDedal', 'El dedal', 60, 70, 30, 66, (C, o, an) => { C.capa(g => { repPolSK(g, [[-22, 0], [-20, -52], [20, -52], [22, 0]], 'XSSss', { cur: .8, l: .1 });
    for (let y = -48; y <= -8; y += 3) for (let x = -19; x <= 19; x += 3) repSobreSK(g, x + ((y / 3) % 2 ? 1.5 : 0), y, x < -8 ? 's' : 'D', 'XSs'); for (let x = -22; x <= 22; x++) { repSobreSK(g, x, -4, 'S'); repSobreSK(g, x, -2, 's'); }
    repElSK(g, 0, -52, 20, 4.2, 'SSsDd'); repElSK(g, 0, -51.6, 17.6, 3, 'kkkkk', { rim: false, borde: false }); }); an.boca = [0, -52]; }, 50);
/* las piezas en el mundo: (x, z) su pie; o.y, o.rot, o.dir, o.noche… como los juguetes. Devuelven sus anclajes en el mundo. */
function jugUtilSK(put_, que, x, z, o = {}) { const id = { gorro: 'jugGorro', tapete: 'jugTapete', bolsa: 'jugBolsa', boton: 'jugBoton', saco: 'jugSaco', montana: 'jugMontana', llave: 'jugLlave', clavo: 'jugClavo', cojin: 'jugCojin', cepo: 'jugCepo',
    taza: 'jugTaza', tetera: 'jugTetera', pastas: 'jugPastas', servilleta: 'jugServilleta', terron: 'jugTerron', parte: 'jugParte', dedal: 'jugDedal' }[que] || que; if (typeof ELENCO === 'undefined' || !ELENCO[id]) return {};
  const f = {}; for (const kk of ['n', 'c', 'r', 'canto', 'sem', 'modo', 'mordida', 'mordido']) if (o[kk] !== undefined) f[kk] = o[kk];
  if (que === 'bolsa') f.n = Math.max(0, Math.min(40, Math.round(o.n ?? 20))); if (que === 'montana') f.n = Math.round((o.n || 0) / 4) * 4; if (que === 'llave') f.sy = Math.round((o.sy ?? 1) * 8) / 8; if (que === 'cepo') f.u = Math.round(repClampSK(o.u || 0) * 12) / 12;
  if (que === 'parte') f.mordido = Math.round(repClampSK(o.mordido || 0) * 4) / 4;
  return jugPintaSK(put_, id, f, x, z, { pos: false, sombra: o.sombra ?? !o.rot, ...(que === 'dedal' ? { k: .7 } : {}), ...o }, 8); }
/* LA LLAVE en el mundo. o.modo: 'suelo' (tumbada, vista un poco desde arriba; (x, z) el centro de la caña en el suelo) · 'ariete' (en alto, de canto: o.y la altura
   de la caña) · 'frente' ((x, z, o.y) el ojo de la cerradura: la anilla de canto, girando o.giro; R.izq, R.der: donde la agarra SKI) · 'pared' (metida en la cerradura hasta el paletón: o.giro rad, las vueltas que lleva; la punta en (x, z): la anilla queda 130 cm a la izquierda (dir 1) y se aplasta al girar).
   o.rot: inclinada (a rastras, con la anilla levantada). R.anilla (donde engancha Ganga / tira SKI), R.punta, R.centro, R.cana. */
function jugLlaveGrandeSK(put_, t, x, z, o = {}) { if (o.modo === 'frente') return jugUtilSK(put_, 'jugLlaveFrente', x, z, { sombra: false, ...o, rot: o.giro || 0 }); const modo = o.modo || 'suelo', sy = modo === 'suelo' ? .38 : modo === 'pared' ? Math.cos(o.giro || 0) : 1;
  const cm = REP_CELL_SK * (o.k ?? 1), dir = o.dir === -1 ? -1 : 1; if (modo === 'pared') x -= dir * 30 * cm;
  return jugUtilSK(put_, 'llave', x, z, { y: modo === 'suelo' ? 6 * REP_CELL_SK * (o.k ?? 1) : 0, sombra: modo === 'suelo', ...o, sy }); }
/* EL CEPO con la Llave en la paleta. (x, z): el centro de la tabla (o.y: su alto). o.u: 0 armado … 1 cerrado; o.llave: false sin ella (ya robada);
   o.llaveDx (cm) desplaza la Llave; la Llave siempre con la anilla a la IZQUIERDA (o.llaveDir 1; −1 al revés). Para el tesoro de E4: dir −1 (el muelle a la derecha)
   y la anilla cae en x − 182, a 60 cm sobre el pie del cepo (la Llave mide 160). R.paleta, R.arco, R.muelle, R.tabla, R.llave (anilla, punta, centro, cana). */
function jugCepoSK(put_, t, x, z, o = {}) { const R = jugUtilSK(put_, 'cepo', x, z, o), k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1;
  if (o.llave !== false) R.llave = jugLlaveGrandeSK(put_, t, x + dir * 50 * cm + (o.llaveDx || 0), z - .5, { modo: 'suelo', k, dir: o.llaveDir === -1 ? -1 : 1, noche: o.noche, y: (o.y || 0) + 23 * cm, sombra: false, zs: (o.zs ?? z - .3) - .05 });
  return R; }
/* LA MONTAÑA de la paga: o.n sacos (de serie, sacosSK(t)) */
function jugMontanaSK(put_, t, x, z, o = {}) { const n = o.n ?? (typeof sacosSK === 'function' ? sacosSK(t) : 0); return jugUtilSK(put_, 'montana', x, z, { ...o, n }); }
/* LOS SACOS: n sacos apilados en pirámide desde (x, z) (los de abajo, más cerca). Devuelve sus sitios. */
function jugSacosSK(put_, t, x, z, n, o = {}) { const k = o.k ?? 1, cm = REP_CELL_SK * k, L = []; let i = 0;
  for (let fila = 0; i < n; fila++) { const m = Math.max(1, 4 - fila); for (let j = 0; j < m && i < n; j++, i++) { const sx = x + (j - (m - 1) / 2) * 15 * cm + (fila % 2) * 3 * cm, sy = (o.y || 0) + fila * 13 * cm; L.push(jugUtilSK(put_, 'saco', sx, z + fila * .5 - j * .1, { ...o, y: sy, sem: i * 3, sombra: fila === 0 })); } }
  return L; }
/* EL HILO con el que se mide Pliego: de A a B ([x, y, z] del mundo), con su comba (o.comba, cm) y su color (o.col) */
function jugHiloSK(put_, A, B, o = {}) { put_(o.zs ?? Math.min(A[2], B[2]) - .2, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * (o.k ?? 1) * PS(A[2]) * U)), n = 40, col = o.col || 'rgb(206,52,58)', cs = o.colS || 'rgb(120,24,40)';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; let pv = null;
  for (let i = 0; i <= n; i++) { const s = i / n, P = pxFoot(A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s - (o.comba ?? 10) * 4 * s * (1 - s), A[2] + (B[2] - A[2]) * s), q = [Math.round(P[0] / cell) * cell, Math.round(P[1] / cell) * cell];
    if (pv) { const m = Math.max(Math.abs(q[0] - pv[0]), Math.abs(q[1] - pv[1])) / cell; for (let j = 1; j <= m; j++) { const xx = Math.round((pv[0] + (q[0] - pv[0]) * j / m) / cell) * cell, yy = Math.round((pv[1] + (q[1] - pv[1]) * j / m) / cell) * cell; ctx.fillStyle = (xx / cell + yy / cell) % 5 === 0 ? cs : col; ctx.fillRect(xx, yy, cell, cell); } } pv = q; }
  ctx.restore(); T0(); }); }
/* =====================================================================
   LA CANICA, grande como una casa: vidrio con su espiral de colores dentro y la ventana reflejada. Se hornea por giro (16) a un píxel de rejilla.
   ===================================================================== */
function jugCanicaLzSK(D, q, nq) { const key = 'can|' + D + '|' + q + '|' + nq; let c = JUG_SK.lz.get(key); if (c) return c; c = mk(D + 2, D + 2); const g = c.getContext('2d'), im = g.createImageData(D + 2, D + 2), d = im.data, R = D / 2, a0 = q * JUG_TAU_SK / 16;
  const put = (x, y, r, gg, b, a) => { const k = (y * (D + 2) + x) * 4; d[k] = r; d[k + 1] = gg; d[k + 2] = b; d[k + 3] = a; };
  const BAND = [[236, 70, 60], [250, 200, 60], [60, 150, 230], [250, 250, 250]];
  for (let y = 0; y < D + 2; y++) for (let x = 0; x < D + 2; x++) { const u = (x - R - .5) / R, v = (y - R - .5) / R, rr = u * u + v * v; if (rr > 1.02) continue;
    if (rr > .9) { put(x, y, 30, 46, 58, 255); continue; }
    const zz = Math.sqrt(Math.max(0, 1 - rr)), dith = ((x + y) & 1) ? .03 : -.03;
    /* el vidrio: verde agua, más oscuro al borde, translúcido */ let cr = 150 + 60 * zz, cg = 214 + 30 * zz, cb = 214 + 30 * zz, al = 120 + 90 * (1 - zz);
    /* la espiral: tres cintas que giran (en el plano: la canica rueda hacia el lado) */ const an = Math.atan2(v, u) - a0, rad = Math.sqrt(rr); for (let b = 0; b < 3; b++) { const f = Math.sin((an + b * 2.094) * 1 + rad * 5.2); if (Math.abs(f) < .2 * (1 - rad * .5) && rad < .82) { const B = BAND[b], sh = .65 + .35 * zz + dith; cr = B[0] * sh; cg = B[1] * sh; cb = B[2] * sh; al = 255; if (Math.abs(f) < .06) { cr = Math.min(255, cr + 50); cg = Math.min(255, cg + 50); cb = Math.min(255, cb + 50); } } }
    /* la luz: la ventana arriba a la izquierda, el brillo del borde y la cáustica de abajo */ const wx = u + .42, wy = v + .46; if (Math.abs(wx) < .16 && Math.abs(wy) < .12 && (Math.abs(wx) > .02 && Math.abs(wy) > .015)) { cr = cg = cb = 255; al = 255; }
    if (rr > .7 && u < -.2 && v < 0) { cr = Math.min(255, cr + 40); cg = Math.min(255, cg + 40); cb = Math.min(255, cb + 40); al = Math.max(al, 200); }
    if (Math.hypot(u - .35, v - .55) < .14) { cr = 255; cg = 250; cb = 214; al = 230; }
    if (nq) { const A = [0, .22, .4, .56][nq]; cr = (cr * (1 - A) + 10 * A) * (255 - nq * 22) / 255; cg = (cg * (1 - A) + 16 * A) * (255 - nq * 14) / 255; cb = cb * (1 - A) + 54 * A; }
    put(x, y, cr | 0, cg | 0, cb | 0, al | 0); }
  g.putImageData(im, 0, 0); JUG_SK.lz.set(key, c); return c; }
/* LA CANICA. (x, z): donde toca el suelo. o.d: el diámetro en cm (380 de serie: tres SKI); o.giro (rad; de serie, lo que ha rodado: x / radio, para que no patine).
   o.noche. R.centro, R.radio (cm), R.top. */
function jugCanicaSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, Dcm = o.d ?? 380, D = Math.round(Dcm / REP_CELL_SK), giro = o.giro ?? (x / (Dcm / 2)), q = ((Math.round(giro / (JUG_TAU_SK / 16)) % 16) + 16) % 16, y = o.y ?? 0;
  const R = { centro: [x, y + Dcm / 2 * k, z], radio: Dcm / 2 * k, top: [x, y + Dcm * k, z] }; if (z - CAM.z < 15) return R;
  put_(o.zs ?? z - .3, () => { const cell = Math.max(1, Math.round(REP_CELL_SK * k * PS(z) * U)), c = jugCanicaLzSK(D, q, Math.round(repClampSK(o.noche || 0) * 3)), [fx, fy] = pxFoot(x, y, z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
    ctx.fillStyle = `rgba(20,12,24,${.32 * (o.a ?? 1)})`; ctx.fillRect(Math.round(fx - D * .42 * cell), Math.round(fy - cell), Math.round(D * .84 * cell), 2 * cell);
    ctx.fillStyle = `rgba(120,230,214,${.22 * (o.a ?? 1)})`; ctx.fillRect(Math.round(fx - D * .2 * cell), Math.round(fy - cell), Math.round(D * .3 * cell), cell);
    ctx.drawImage(c, Math.round(fx - (D / 2 + 1) * cell), Math.round(fy - (D + 1) * cell), (D + 2) * cell, (D + 2) * cell); ctx.restore(); T0(); });
  return R; }
/* =====================================================================
   LA PLACA DE LATÓN de la cuerda general, con su cerradura del tamaño de una puerta (en el mundo, para E4: o.papel 0…1 la tapa la tira de papel pintado)
   ===================================================================== */
/* el lienzo de la placa: 154 × 204 px de rejilla = 400 × 530 cm (lo que pide el rellano de E4, que lo pinta en su pared con o.placaLz: jugPlacaLienzoSK()).
   El ojo de la cerradura (donde entra la Llave) queda a 73 px del pie (190 cm): con el pie de la placa a 110 de alto, a 300, D.cerradura. */
const JUG_PLACA_SK = { w: 154, h: 204, ojo: 131 };
function jugPlacaLzSK(nq) { const key = 'placa|' + nq; let c = JUG_SK.lz.get(key); if (c) return c; const { w, h, ojo } = JUG_PLACA_SK; c = mk(w, h); const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
  R(0, 0, w, h, '#1a1410'); R(1, 1, w - 2, h - 2, '#8a5a20'); R(2, 2, w - 4, h - 4, '#d8a040'); R(3, 3, w - 6, h - 6, '#eab85a'); R(3, 3, w - 6, 1, '#fff0b0'); R(3, 3, 1, h - 6, '#fbd98a'); R(3, h - 4, w - 6, 1, '#9a6a26'); R(w - 4, 3, 1, h - 6, '#9a6a26');
  R(7, 7, w - 14, 1, '#9a6a26'); R(7, h - 8, w - 14, 1, '#fff0b0'); R(7, 7, 1, h - 14, '#9a6a26'); R(w - 8, 7, 1, h - 14, '#fff0b0');
  for (let k = 0; k < 420; k++) { const x = 4 + Math.floor(hsh(k, 3) * (w - 9)), y = 4 + Math.floor(hsh(k, 4) * (h - 9)); R(x, y, 1 + Math.floor(hsh(k, 5) * 3), 1, hsh(k, 6) < .5 ? '#d09a42' : '#f4cc74'); }
  for (let k = 0; k < 22; k++) { const x = 6 + Math.floor(hsh(k, 7) * (w - 14)), y = 6 + Math.floor(hsh(k, 8) * (h - 14)); R(x, y, 2, 1, '#5e8a62'); R(x + 1, y + 1, 1, 1, '#4a7050'); }
  for (const [x, y] of [[10, 10], [w - 15, 10], [10, h - 15], [w - 15, h - 15]]) { R(x, y, 5, 5, '#6a4418'); R(x, y, 4, 4, '#f4d48a'); R(x + 1, y + 2, 3, 1, '#6a4418'); }
  const tx = (s, top, p, col) => { const ww = s.length * 6 * p - p, x = Math.round((w - ww) / 2); pxText(g, s, x + 1, top + 1, p, '#fff0b0'); pxText(g, s, x, top, p, col); };
  tx('CUERDA', 12, 2, '#4a2c0c'); tx('GENERAL', 36, 2, '#4a2c0c'); R(22, 64, w - 44, 1, '#7a4c14'); R(22, 65, w - 44, 1, '#fff0b0'); tx('Una llave para', 70, 1, '#5a3810'); tx('toda la casa', 83, 1, '#5a3810');
  /* el escudo de la cerradura y el ojo, del tamaño de una puerta (82 px: 2,1 m) */ const cx = w >> 1;
  for (let y = 104; y < 200; y++) { const t0 = (y - 104) / 96, hw = Math.round(22 + 8 * Math.sin(t0 * Math.PI)); R(cx - hw, y, 2 * hw, 1, y < 106 ? '#fff0b0' : y > 197 ? '#7a4c14' : '#c88e36'); R(cx - hw, y, 1, 1, '#fff0b0'); R(cx + hw - 1, y, 1, 1, '#7a4c14'); }
  for (let y = 108; y < 196; y += 2) for (let x = cx - 26; x < cx + 26; x += 3) if (hsh(x, y) < .25) R(x, y, 1, 1, '#a87028');
  for (let y = ojo - 19; y < 196; y++) { const hw = y <= ojo + 8 ? Math.round(Math.sqrt(Math.max(0, 324 - (y - ojo) * (y - ojo)))) : Math.round(7 + (y - ojo - 8) * .08); R(cx - hw - 1, y, 2 * hw + 2, 1, '#6a4418'); R(cx - hw, y, 2 * hw, 1, '#0a0606'); }
  R(cx - 13, ojo - 12, 3, 14, '#2a1a10'); R(cx + 11, ojo - 6, 2, 10, '#1a100a');
  if (nq) { const s = mk(w, h), q = s.getContext('2d'); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(10,16,54,${[0, .22, .4, .56][nq]})`; q.fillRect(0, 0, w, h); c = s; }
  JUG_SK.lz.set(key, c); return c; }
/* para E4: el lienzo tal cual (o.placaLz de tabRellanoSK). Es pixel-art: pintarlo con imageSmoothingEnabled = false. noche 0…1 */
function jugPlacaLienzoSK(noche = 0) { return jugPlacaLzSK(Math.round(repClampSK(noche) * 3)); }
/* en el mundo: (x, z) el centro del pie de la placa, en la pared; o.y su altura (cm). 400 × 530 cm con k 1. o.papel 0…1: la tira de papel la tapa de arriba abajo (con 0,5 se ve la mitad de abajo; E4 ya tiene su tira: allí, 0).
   R.cerradura: el ojo (donde entra la Llave), R.centro, R.caja [x0, y0, x1, y1]. */
function jugPlacaSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, cm = REP_CELL_SK * k, y = o.y ?? 0, { w, h, ojo } = JUG_PLACA_SK, R = { cerradura: [x, y + (h - ojo) * cm, z], centro: [x, y + h / 2 * cm, z], caja: [x - w / 2 * cm, y, x + w / 2 * cm, y + h * cm] }; if (z - CAM.z < 15) return R;
  put_(o.zs ?? z - .1, () => { const cell = Math.max(1, Math.round(cm * PS(z) * U)), c = jugPlacaLzSK(Math.round(repClampSK(o.noche || 0) * 3)), [fx, fy] = pxFoot(x, y, z), p = repClampSK(o.papel || 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; const hv = Math.round(c.height * (1 - p));
    if (hv > 0) ctx.drawImage(c, 0, c.height - hv, c.width, hv, Math.round(fx - w / 2 * cell), Math.round(fy - hv * cell), c.width * cell, hv * cell); ctx.restore(); T0(); });
  return R; }
/* =====================================================================
   LOS INSERTOS (de cerca, en pantalla): jugInsertoSK(que, o) → lienzo (cacheado) · jugInsertoPintaSK(que, o) lo pone en pantalla
   que: 'clavo' (el clavo roído y la huella de polvo de la Llave) · 'cojin' (el cojín roído: los mismos dientes) · 'contrato' (o.cual: 'regimiento' | 'marquesa';
   o.u 0…1 lo escrito, o.firma 0…1, o.copias 1…3) · 'parte' (el parte de guerra) · 'placa' (la placa de la cuerda general) · 'taza' (la taza vacía, con su té de visita)
   ===================================================================== */
const JUG_INS_MED_SK = { clavo: [200, 120], cojin: [200, 120], contrato: [300, 160], parte: [200, 140], placa: [200, 240], taza: [200, 120] };
function jugDientesInsSK(g, x, y, ang, n = 3, col = '#3a2418', luz = '#d8b890') { /* la marca de unas paletas de ratón: dos surcos paralelos, repetida */ for (let k = 0; k < n; k++) { const ox = x + Math.cos(ang + 1.57) * k * 9, oy = y + Math.sin(ang + 1.57) * k * 9;
  for (const s of [-1.6, 1.6]) for (let d = 0; d < 13; d++) { const px = Math.round(ox + Math.cos(ang) * d + Math.cos(ang + 1.57) * s), py = Math.round(oy + Math.sin(ang) * d + Math.sin(ang + 1.57) * s); g.fillStyle = col; g.fillRect(px, py, 2, 2); g.fillStyle = luz; g.fillRect(px + 1, py + 2, 1, 1); } } }
function jugInsertoSK(que, o = {}) { const key = que + JSON.stringify(o); let c = JUG_SK.ins.get(key); if (c) return c; const [w, h] = JUG_INS_MED_SK[que] || [200, 120]; c = mk(w, h); const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); }, tx = (s, x, y, p = 1, col = '#2a2440') => pxText(g, s, x, y - 2 * p, p, col), an = (s, p = 1) => s.length * 6 * p - p, cen = (s, y, p, col, x0 = 0, x1 = w) => tx(s, Math.round((x0 + x1 - an(s, p)) / 2), y, p, col);
  if (que === 'clavo') { /* la pared de cartón de la caja de zapatos, con la huella limpia de la Llave y el clavo roído */ R(0, 0, w, h, '#b08a5e'); for (let y = 0; y < h; y++) { R(0, y, w, 1, y % 7 < 1 ? '#a07a50' : '#b48e62'); }
    for (let k = 0; k < 500; k++) R(Math.floor(hsh(k, 1) * w), Math.floor(hsh(k, 2) * h), 1 + Math.floor(hsh(k, 3) * 3), 1, hsh(k, 4) < .5 ? '#9c7650' : '#c49c70');
    /* la huella: donde colgó la Llave años, más limpia que el resto (el polvo alrededor) */ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x - 100) / 70, v = (y - 64) / 14, ring = Math.hypot((x - 52) / 18, (y - 64) / 18); const dentro = (Math.abs(v) < 1 && u > -.45 && u < .9) || ring < 1 || (x > 150 && x < 168 && y > 64 && y < 84); if (dentro && hsh(x, y) < .8) R(x, y, 1, 1, ring < .55 ? '#b08a5e' : '#c8a274'); else if (!dentro && hsh(x * .3, y * .3) < .05) R(x, y, 1, 1, '#d8d0c4'); }
    for (let k = 0; k < 40; k++) R(Math.floor(hsh(k, 9) * w), Math.floor(hsh(k, 10) * h), 2, 1, 'rgba(230,226,220,.6)');
    /* el clavo, torcido, con la cabeza mordida y los surcos de los dientes alrededor */ jugDientesInsSK(g, 20, 40, -.4, 3); jugDientesInsSK(g, 30, 92, .5, 2);
    R(32, 58, 34, 8, '#3a3644'); R(32, 58, 34, 2, '#8a8698'); R(32, 64, 34, 2, '#24202c'); for (let k = 0; k < 6; k++) R(40 + k * 4, 60, 2, 2, '#9a5a30'); R(26, 52, 8, 20, '#4a4654'); R(26, 52, 2, 20, '#9a96a8'); R(31, 50, 3, 4, '#b08a5e'); R(30, 69, 4, 3, '#b08a5e'); R(64, 59, 6, 6, '#2a2630'); }
  else if (que === 'cojin') { R(0, 0, w, h, '#2a1010'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x - 100) / 92, v = (y - 62) / 52, d = Math.max(Math.abs(u), Math.abs(v)) + .25 * Math.hypot(u, v); if (d > 1.05) continue; const l = -u * .35 - v * .55 + (hsh(x, y) - .5) * .25; R(x, y, 1, 1, l > .35 ? '#e070a0' : l > 0 ? '#b83c74' : l > -.35 ? '#8a2456' : '#5a1238'); }
    /* la huella de la Llave en el terciopelo (el pelo aplastado, más oscuro) */ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ring = Math.hypot((x - 58) / 15, (y - 58) / 15), dentro = (Math.abs(y - 58) < 4 && x > 70 && x < 140) || (ring < 1 && ring > .45) || (x > 124 && x < 138 && y > 58 && y < 72); if (dentro) R(x, y, 1, 1, hsh(x, y) < .5 ? '#5a1238' : '#6e1a46'); }
    /* el bocado de la esquina: deshilachado, con la borra asomando y las mismas marcas de dientes */ for (let y = 0; y < 50; y++) for (let x = 140; x < w; x++) { const d = Math.hypot(x - w, y) + Math.sin(Math.atan2(y, x - w) * 9) * 4; if (d < 48) R(x, y, 1, 1, d > 44 ? '#f0e0c0' : '#2a1010'); }
    jugDientesInsSK(g, 150, 46, -.9, 3, '#3a0a20', '#f090b0'); for (const s of [-1, 1]) { R(100 + s * 92 - 2, 110, 4, 8, '#e8b04a'); R(100 + s * 92 - 3, 116, 6, 4, '#c08a30'); } }
  else if (que === 'contrato') { /* la lengua de Pliego: la tira de pergamino rosado, como en el capítulo 5 */ const cual = o.cual || 'regimiento', U = o.u === undefined ? 1 : repClampSK(o.u), n = Math.max(1, Math.min(3, o.copias || 1));
    for (let y = 0; y < h; y++) { const m = y > h - 16 ? Math.round((y - (h - 16)) * .6) : 0, onda = Math.round(Math.sin(y * .05) * 2); R(6 + m + onda, y, w - 12 - 2 * m, 1, y > h - 7 ? '#c8a69a' : y > h - 16 ? '#e2c4b4' : '#f2dcc8'); R(6 + m + onda, y, 2, 1, '#d4b0a0'); R(w - 8 - m + onda, y, 2, 1, '#c49c90'); }
    for (let k = 0; k < 260; k++) R(12 + Math.floor(hsh(k, 61) * (w - 26)), 4 + Math.floor(hsh(k, 62) * (h - 26)), 2, 1, hsh(k, 63) < .5 ? '#ead0bc' : '#f8e8d8');
    const T1 = 'Recuperación de llave.', T2 = cual === 'marquesa' ? 'el doble de lo que paguen ellos.' : 'el doble de una cantidad desconocida.', tot = T1.length + 8 + T2.length, q = Math.round(U * tot);
    R(16, 10, w - 32, 1, '#2a2440'); R(16, 12, w - 32, 1, '#2a2440'); cen(cual === 'marquesa' ? 'CORTE DE PORCELANA' : 'REGIMIENTO DE HOJALATA', 22, 1, '#8a84a0');
    cen(T1.slice(0, Math.min(T1.length, q)), 42, 2, '#2a2440'); if (q > T1.length) tx('Precio:'.slice(0, q - T1.length), 30, 72, 1, '#8a84a0'); if (q > T1.length + 8) tx(T2.slice(0, q - T1.length - 8), 30, 86, 1, '#2a2440');
    R(30, 100, w - 60, 1, '#c2bcae'); tx('Firma:', 30, 128, 1, '#8a84a0'); R(70, 136, 110, 1, '#2a2440');
    const f = repClampSK(o.firma ?? 0), NF = 120; for (let k = 0; k < Math.floor(NF * f); k++) { const s = k / NF, x = 76 + s * 96, y = 124 + Math.sin(s * 30) * (6 - s * 3) * (s < .7 ? 1 : .4) + Math.sin(s * 7) * 3 - (s > .82 ? (s - .82) * 50 : 0); R(Math.round(x), Math.round(y), 2, 2, '#1c2a6a'); }
    /* la marca del otro: el Coronel, un sello de lata con su chapa; la Marquesa, una huella de dedo de biscuit, con su puntilla */
    if (f >= 1) { if (cual === 'marquesa') { for (let a = 0; a < 6.283; a += .05) for (let rr = 0; rr < 12; rr++) if (Math.sin(rr * 2.2 + a * 3) > -.2) R(Math.round(w - 60 + Math.cos(a) * rr * .8), Math.round(126 + Math.sin(a) * rr), 1, 1, '#d8a0b0'); for (let a = 0; a < 6.283; a += .3) R(Math.round(w - 60 + Math.cos(a) * 14), Math.round(126 + Math.sin(a) * 16), 2, 2, '#e8c060'); }
      else { for (let a = 0; a < 6.283; a += .06) for (let rr = 0; rr < 12; rr++) R(Math.round(w - 60 + Math.cos(a) * rr), Math.round(128 + Math.sin(a) * rr), 1, 1, rr > 9 ? '#701a26' : '#b0282c'); R(w - 65, 124, 11, 2, '#e8c060'); R(w - 61, 120, 3, 12, '#e8c060'); } }
    if (n > 1) for (let k = 1; k < n; k++) { R(w - 20 + k * 3, 4 + k * 3, 3, h - 30, '#d8bcae'); }
    if (q < tot && q > 0) { const cx = q <= T1.length ? Math.round((w - an(T1, 2)) / 2) + q * 12 : q <= T1.length + 8 ? 30 + (q - T1.length) * 6 : 30 + (q - T1.length - 8) * 6, cy = q <= T1.length ? 42 : q <= T1.length + 8 ? 72 : 86; R(cx, cy - 2, 2, q <= T1.length ? 18 : 9, '#5a3aa0'); } }
  else if (que === 'parte') { R(0, 0, w, h, '#3a2a20'); R(12, 6, w - 24, h - 12, '#d8d0b8'); R(12, 6, w - 25, h - 13, '#f2ecd8'); R(w / 2, 6, 1, h - 12, '#d0c8b0');
    for (let k = 0; k < 120; k++) R(14 + Math.floor(hsh(k, 21) * (w - 30)), 8 + Math.floor(hsh(k, 22) * (h - 18)), 2, 1, '#e2dac2');
    cen('PARTE DE GUERRA', 20, 1, '#2a2440', 12, w - 12); R(24, 30, w - 48, 1, '#2a2440');
    const L = ['Dia 4.380.', 'Sin novedad.', 'La Llave sigue', 'arriba.', 'Moral: alta.', 'Cuerda: poca.']; L.forEach((s, i) => tx(s, 26, 42 + i * 13, 1, '#3a3450'));
    for (let a = 0; a < 6.283; a += .06) for (let rr = 0; rr < 13; rr++) R(Math.round(w - 46 + Math.cos(a) * rr), Math.round(h - 32 + Math.sin(a) * rr * .8), 1, 1, rr > 10 ? '#7a1a20' : rr > 8 ? '#c03030' : 'rgba(0,0,0,0)'); cen('SR', h - 28, 1, '#c03030', w - 70, w - 22);
    const m = repClampSK(o.mordido || 0); if (m > 0) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x - w, y) + Math.sin(Math.atan2(y, x - w) * 11) * 5; if (d < m * 150) R(x, y, 1, 1, d > m * 150 - 3 ? '#b8ae94' : '#3a2a20'); } }
  else if (que === 'placa') { const P = jugPlacaLzSK(0); R(0, 0, w, h, '#5a6a8a'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const f = ((x + (y >> 4) * 8) % 16), l = (y % 16); if ((f === 8 && l === 8) || (f === 7 && l === 8) || (f === 8 && l === 7)) R(x, y, 1, 1, '#f4e0e8'); }
    const p = repClampSK(o.papel ?? 1); g.drawImage(P, Math.round((w - P.width) / 2), Math.round((h - P.height) / 2)); if (p < 1) { const hh = Math.round(h * (1 - p)); R(0, 0, w, hh, '#c8d0e0'); for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (((x + (y >> 4) * 8) % 16) === 8 && y % 16 === 8) R(x - 1, y - 1, 3, 3, '#e090a8'); for (let x = 0; x < w; x++) R(x, hh + Math.round(Math.sin(x * .7) * 2), 1, 3, '#f0f2f8'); } }
  else if (que === 'taza') { /* la taza vacía, de cerca: el mantel de puntilla, el plato, la taza con su florecita, y dentro solo el cerco seco del té que nunca hubo */
    R(0, 0, w, h, '#4a3440'); for (let y = 0; y < 44; y++) R(0, y, w, 1, y % 9 < 1 ? '#3e2a36' : '#4a3440'); R(0, 44, w, h - 44, '#f4ecdc'); for (let x = 0; x < w; x += 8) { R(x, 44, 5, 2, '#e0d4c0'); R(x + 2, 47, 2, 2, '#e0d4c0'); }
    for (let y = 50; y < h; y += 10) for (let x = (y / 10 % 2) * 5; x < w; x += 10) R(x, y, 3, 3, '#e6dcc8');
    const el = (cx, cy, rx, ry, col) => { for (let y = -ry; y <= ry; y++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / ry) * (y / ry)))); R(cx - hw, cy + y, 2 * hw, 1, typeof col === 'function' ? col(y) : col); } };
    el(100, 98, 82, 16, 'rgba(60,40,40,.18)'); el(100, 94, 80, 16, '#c8c0ba'); el(100, 92, 78, 15, y => y < -8 ? '#ffffff' : '#f2eeea'); el(100, 92, 50, 9, '#e2dcd6'); for (let a = 0; a < 6.283; a += .12) R(Math.round(100 + Math.cos(a) * 66), Math.round(92 + Math.sin(a) * 12.4), 2, 1, '#e8b0c8');
    /* el asa */ for (let a = -1.4; a < 1.5; a += .04) { const x = Math.round(146 + Math.cos(a) * 16), y = Math.round(58 + Math.sin(a) * 15); R(x, y, 5, 5, '#b8b2ae'); R(x, y, 4, 4, '#f4f0ec'); }
    /* el cuerpo: se estrecha hacia el pie, sombreado de izquierda a derecha */ for (let y = 30; y < 92; y++) { const q = (y - 30) / 62, hw = Math.round(48 - 16 * q * q); for (let x = -hw; x < hw; x++) { const u = (x + hw) / (2 * hw); R(100 + x, y, 1, 1, u < .08 ? '#d6d0ca' : u < .32 ? '#ffffff' : u < .7 ? '#f2eeea' : u < .9 ? '#d8d2cc' : '#b6b0aa'); } }
    el(100, 91, 34, 5, '#cfc9c3'); /* el pie */
    for (let k = 0; k < 7; k++) { const a = k * .9, fx = 84 + Math.cos(a) * 7, fy = 62 + Math.sin(a) * 6; R(Math.round(fx), Math.round(fy), 4, 4, k % 2 ? '#d070a0' : '#e8a0c0'); } R(83, 61, 3, 3, '#f0d060'); R(76, 70, 10, 2, '#7ab070'); R(90, 72, 8, 2, '#7ab070');
    for (let x = 52; x < 148; x += 6) R(x, 36, 3, 1, '#e0b84a');
    /* la boca: el borde dorado y el fondo, vacío, con el cerco */ el(100, 30, 48, 9, '#e0b84a'); el(100, 30, 46, 8, '#ffffff'); el(100, 31, 42, 6, y => y < -2 ? '#c8c2bc' : '#e4e0dc'); el(100, 33, 26, 3, '#d8d2cc');
    for (let a = 0; a < 6.283; a += .08) if (hsh(a * 10, 3) < .8) R(Math.round(100 + Math.cos(a) * 22), Math.round(33 + Math.sin(a) * 2.6), 1, 1, '#c8a890'); }
  JUG_SK.ins.set(key, c); return c; }
/* en pantalla: o.x, o.y (0…1, el centro), o.esc (px de inserto por px de 720p; 3 de serie), o.a, o.rot, o.sombra; o.que: las opciones del inserto */
function jugInsertoPintaSK(que, o = {}) { const c = jugInsertoSK(que, o.que || {}), e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)); if ((o.a ?? 1) <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(6,8,22,.4)'; ctx.fillRect(-Math.round(c.width * e / 2) + 3 * e, -Math.round(c.height * e / 2) + 3 * e, c.width * e, c.height * e); }
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }
/* =====================================================================
   7 · LAS VOCES Y LOS BOCADILLOS DE LOS JUGUETES
   Ánimos (MOODS): hojalata (el Coronel), biscuit (la Marquesa), fieltro (Serrín), cuerda (la tropa, siempre; y el Coronel cuando se para).
   El cps de cada uno es el de CPS de dialogos.py: no se toca (si se toca aquí, hay que tocarlo allí).
   Familias de bocadillo: 'chapa' (el Coronel; S.variante 'tropa': la tropa) · 'tarjeta' (la Marquesa y la Corte) · 'etiqueta' (Serrín).
   Timbres (suenan encima del bleep): 'redoble' (tambor de juguete) · 'cajamusica' (una nota de caja de música por bleep) · 'fieltro' (un golpe blando).
   LA CUERDA EN EL BOCADILLO: en cada uno asoma por la derecha una llave de cuerda que gira con la letra (una vuelta cada 8 letras);
     en una línea con `frena` gira cada vez más despacio (con la letra, que se frena) y el bocadillo tiembla menos;
     en una línea con `para`, desde d.t + d.tw hasta d.end, el bocadillo está CONGELADO: la llave parada y gris, todo quieto, un velo frío encima
     y la última letra a medio escribir. Los timbres leen b.cuerda (1 … 0: más graves y espaciados) y b.para (el último: se acaba la cuerda).
   ===================================================================== */
if (typeof MOODS !== 'undefined') for (const [k, v] of Object.entries({
  hojalata: { cps: 19, every: 2, pitch: .8, wave: 'square', vol: .045, dur: .04 },
  biscuit: { cps: 16, every: 3, pitch: 1.5, wave: 'triangle', vol: .045, dur: .09 },
  fieltro: { cps: 13, every: 2, pitch: .55, wave: 'sine', vol: .06, dur: .12, glide: .92 },
  cuerda: { cps: 9, every: 2, pitch: .7, wave: 'triangle', vol: .05, dur: .14, glide: .8 },
})) if (!MOODS[k]) MOODS[k] = v;
/* el estado de la cuerda de la línea que se ve: { fr: letras escritas (con fracción), v: 0…1 lo rápido que va (1 con cuerda), frio: congelada, tq: el t para lo que se mueve
   (se queda quieto al congelarse), ang: el giro de la llave (rad) }. Función de t. */
function jugBocCuerdaSK(Z) { const d = Z.d, t = Z.t, rev = d.rev || [], n = rev.length, tl = t - d.t, M = (typeof MOODS !== 'undefined' && MOODS[d.mood || 'normal']) || { cps: 20 };
  let i = 0; while (i < n && rev[i] <= tl) i++; let fr = i, v = 1;
  if (i > 0 && i < n) { const a = rev[i - 1], b = rev[i]; fr = i - 1 + repClampSK((tl - a) / Math.max(1e-3, b - a)) + 1; v = repClampSK((1 / M.cps) / Math.max(1e-3, b - a)); }
  if (d.frena && typeof cuerdaFrenoSK === 'function') v = Math.min(v, 1 / cuerdaFrenoSK(d, Math.min(n - 1, i)));
  const fin = d.t + (d.tw ?? 0), frio = !!d.para && t >= fin;
  if (i >= n && !d.para) { fr = n + Math.max(0, t - fin) * M.cps * (d.frena ? 1 / d.frena : 1); v = d.frena ? 1 / d.frena : 1; }
  if (frio) { fr = n; v = 0; }
  return { fr, v, frio, tq: frio ? fin : t, ang: fr / 8 * JUG_TAU_SK }; }
/* la llave de cuerda que asoma por el borde derecho, a media altura: gira sobre su eje (las orejas se estrechan con |cos|). Congelada: parada, gris. */
function jugBocLlaveSK(Z, K, Q, col) { const x = Z.wu + 1, y = Math.round(Z.hu / 2), c = Math.cos(Q.ang), w = Math.max(1, Math.round(5 * Math.abs(c))), L = Q.frio ? K.mix(col, [120, 124, 140], .65) : col, O = K.osc(L, .45), Cl = K.cla(L, .35);
  K.RZ(Z, x - 1, y - 1, 4, 3, O); K.RZ(Z, x, y, 3, 1, L);
  for (const s of [-1, 1]) { const y0 = s < 0 ? y - 7 : y + 2; K.RZ(Z, x + 3, y0, 1, 6, O); K.RZ(Z, x + 4 - (w > 1 ? 0 : 0), y0, w, 6, O); if (w > 2) K.RZ(Z, x + 4, y0 + 1, w - 1, 4, c > 0 ? Cl : L); if (w > 3) K.RZ(Z, x + 4, y0 + 1, 1, 4, Q.frio ? L : [255, 250, 220]); }
  K.RZ(Z, x + 3, y - 1, 2, 3, O); K.RZ(Z, x + 3, y, 2, 1, L); }
/* el velo de la línea congelada: frío, por encima de todo (la letra incluida), y una escarcha de puntos en los bordes */
function jugBocFrioSK(Z, K) { K.RZ(Z, 0, 0, Z.wu, Z.hu, [70, 84, 120], .26); for (let k = 0; k < 40; k++) { const e = hsh(k, 41), x = e < .5 ? Math.round(hsh(k, 42) * (Z.wu - 2)) + 1 : (hsh(k, 43) < .5 ? 1 + Math.round(hsh(k, 44) * 3) : Z.wu - 2 - Math.round(hsh(k, 44) * 3)), y = e < .5 ? (hsh(k, 45) < .5 ? 1 + Math.round(hsh(k, 46) * 2) : Z.hu - 2 - Math.round(hsh(k, 46) * 2)) : Math.round(hsh(k, 47) * (Z.hu - 2)) + 1; K.RZ(Z, x, y, 1, 1, [230, 238, 255], .55); } }
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, disco, anillo, ruido, encima, mix, osc, cla, RZ, ovalo } = K;
  /* el tembleque de juguete de cuerda: con cuerda, un traqueteo fino (función de t); frenando, menos; congelado, nada */
  const traqueteo = Z => { const Q = jugBocCuerdaSK(Z); if (Q.frio || Z.e < 1) return null; const f = Math.floor(Z.t * 18 * Math.max(.2, Q.v)); return { dx: 0, dy: hsh(f, 7) < .18 * Q.v ? -.5 : 0 }; };
  /* ---------- CHAPA: una placa de hojalata litografiada, con remaches, el borde repujado y la pintura saltada ---------- */
  F.chapa = { entrada: 'cae', letra: 'sube', sonido: 'redoble', mayus: false, contraste: 6,
    colores(S) { const tr = S.variante === 'tropa'; return tr ? { chapa: [196, 192, 150], banda: [88, 110, 70], filete: [218, 190, 96], tinta: [36, 40, 28], lata: [206, 212, 220], oxido: [150, 92, 56], remache: [190, 178, 120], tabTinta: [250, 244, 210], llave: [226, 176, 70] }
      : { chapa: [244, 226, 170], banda: [196, 52, 46], filete: [62, 86, 156], tinta: [40, 28, 40], lata: [222, 228, 236], oxido: [150, 92, 56], remache: [232, 196, 96], tabTinta: [255, 246, 220], llave: [236, 186, 78] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tabX: 50, tabSube: 6, tx: 50, der: 12 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z; R(u, 0, 0, w, h, osc(C.chapa, .55)); R(u, 1, 1, w - 2, h - 2, C.banda); R(u, 1, 1, w - 2, 1, cla(C.banda, .35)); R(u, 1, 1, 1, h - 2, cla(C.banda, .25)); R(u, 1, h - 2, w - 2, 1, osc(C.banda, .35)); R(u, w - 2, 1, 1, h - 2, osc(C.banda, .3));
      R(u, 4, 4, w - 8, h - 8, C.filete); R(u, 5, 5, w - 10, h - 10, C.chapa); R(u, 5, 5, w - 10, 1, osc(C.chapa, .12)); R(u, 5, 5, 1, h - 10, osc(C.chapa, .08)); R(u, 5, h - 6, w - 10, 1, cla(C.chapa, .4));
      encima(u, () => { ruido(u, 5, 5, w - 10, h - 10, osc(C.chapa, .2), .05, 61, .5);
        /* la litografía: rayas finas de imprenta y, al fondo, un escudo de regimiento desvaído */ for (let y = 7; y < h - 6; y += 3) for (let x = 6; x < w - 6; x++) if (hsh(x * .2, y) < .25) P(u, x, y, mix(C.chapa, C.banda, .1));
        const ex = w - 30, ey = 25; for (let j = -10; j < 12; j++) { const hw = Math.round(j < 4 ? 9 : 9 * Math.sqrt(Math.max(0, 1 - ((j - 4) / 8) ** 2))); R(u, ex - hw, ey + j, 2 * hw, 1, mix(C.chapa, C.banda, .13)); } for (let j = -8; j < 10; j++) P(u, ex, ey + j, mix(C.chapa, C.filete, .18)); R(u, ex - 7, ey - 1, 14, 1, mix(C.chapa, C.filete, .18));
        /* la pintura saltada: islas de lata a la vista, con su óxido, sobre todo en los bordes y las esquinas */
        for (let k = 0; k < (S.variante === 'tropa' ? 30 : 18); k++) { const e = hsh(k, 71), x = e < .5 ? 2 + Math.round(hsh(k, 72) * (w - 6)) : (hsh(k, 73) < .5 ? 1 + Math.round(hsh(k, 74) * 4) : w - 5 - Math.round(hsh(k, 74) * 4)), y = e < .5 ? (hsh(k, 75) < .5 ? 1 + Math.round(hsh(k, 76) * 3) : h - 5 + Math.round(hsh(k, 76) * 3)) : 2 + Math.round(hsh(k, 77) * (h - 6)), s = 1 + Math.round(hsh(k, 78) * 2);
          R(u, x, y, s + 1, s, C.lata); P(u, x + s, y + s - 1, osc(C.lata, .35)); if (hsh(k, 79) < .45) P(u, x, y + s - 1, C.oxido); }
        for (let k = 0; k < 6; k++) P(u, 3 + Math.round(hsh(k, 81) * (w - 6)), h - 2, C.oxido); });
      /* los remaches de las esquinas y de los lados */ const rem = (x, y) => { disco(u, x, y, 2, osc(C.remache, .5)); P(u, x - 1, y - 1, cla(C.remache, .4)); P(u, x, y - 1, C.remache); P(u, x - 1, y, C.remache); P(u, x, y, osc(C.remache, .25)); };
      for (const [x, y] of [[3, 3], [w - 3, 3], [3, h - 3], [w - 3, h - 3], [Math.round(w / 2), 2], [Math.round(w / 2), h - 2]]) rem(x, y);
      /* la cuerda: el agujero de la llave, en el borde derecho */ R(u, w - 1, Math.round(h / 2) - 2, 2, 5, osc(C.chapa, .7)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; anillo(u, cx, cy, s.w / 2 + 2, s.h / 2 + 2, 2, osc(C.remache, .35)); anillo(u, cx, cy, s.w / 2 + .5, s.h / 2 + .5, 1, cla(C.remache, .3)); disco(u, cx, cy, s.w / 2, mix(C.chapa, C.filete, .3)); disco(u, cx - 2, cy - 2, s.w / 2 - 4, mix(C.chapa, C.filete, .18));
      for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; P(u, Math.round(cx + Math.cos(a) * (s.w / 2 + 1.5) - .5), Math.round(cy + Math.sin(a) * (s.h / 2 + 1.5) - .5), osc(C.remache, .55)); } },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2) * p, (s.h / 2) * p, 0, 0, TAU); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, osc(C.banda, .45)); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, C.banda); R(u, T.x + 1, T.y + 1, T.w - 2, 1, cla(C.banda, .3)); P(u, T.x + 2, T.y + 3, C.remache); P(u, T.x + T.w - 3, T.y + 3, C.remache); },
    mueve: traqueteo,
    vivoAlto(Z, K_) { const Q = jugBocCuerdaSK(Z); jugBocLlaveSK(Z, K, Q, Z.C.llave);
      /* el brillo de la lata que pasa (se para con la cuerda) */ if (!Q.frio) { const k = (Q.tq * .3) % 1, x0 = -8 + k * (Z.wu + 20); if (k < .5) for (let j = 5; j < Z.hu - 5; j++) { const x = Math.round(x0 - j * .5); if (x > 5 && x < Z.wu - 6) RZ(Z, x, j, 2, 1, [255, 255, 240], .22); } }
      if (Q.frio) jugBocFrioSK(Z, K); } };
  /* ---------- TARJETA: la tarjeta de visita de la Marquesa: cartulina marfil, puntilla dorada, filete doble y la corona grabada ---------- */
  F.tarjeta = { entrada: 'aparece', letra: 'sube', sonido: 'cajamusica', mayus: false,
    colores(S) { return { papel: [252, 246, 236], oro: [206, 166, 82], oroL: [246, 214, 136], tinta: [92, 44, 70], rosa: [232, 168, 188], sombraP: [228, 216, 204], tabTinta: [255, 250, 244], llave: [226, 190, 110] }; },
    medidas: () => ({ slot: { x: 9, y: 8, w: 32, h: 36 }, tabX: 52, tabSube: 6, tx: 51, der: 12 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* la puntilla: festón de medias lunas doradas alrededor */ for (let x = 1; x < w - 1; x += 4) { disco(u, x + 2, 1, 2, C.oro); disco(u, x + 2, h - 1, 2, C.oro); } for (let y = 1; y < h - 1; y += 4) { disco(u, 1, y + 2, 2, C.oro); disco(u, w - 1, y + 2, 2, C.oro); }
      R(u, 1, 1, w - 2, h - 2, C.papel); for (let x = 1; x < w - 1; x += 4) { P(u, x + 2, 0, C.oroL); P(u, x + 2, h - 1, osc(C.oro, .2)); } for (let y = 1; y < h - 1; y += 4) { P(u, 0, y + 2, C.oroL); P(u, w - 1, y + 2, osc(C.oro, .2)); }
      encima(u, () => { ruido(u, 1, 1, w - 2, h - 2, C.sombraP, .06, 91, .6);
        for (const m of [3, 5]) { R(u, m, m, w - 2 * m, 1, m === 3 ? C.oro : C.oroL); R(u, m, h - 1 - m, w - 2 * m, 1, m === 3 ? C.oro : C.oroL); R(u, m, m, 1, h - 2 * m, m === 3 ? C.oro : C.oroL); R(u, w - 1 - m, m, 1, h - 2 * m, m === 3 ? C.oro : C.oroL); }
        /* las esquinas: una hojita de acanto */ for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = sx ? w - 9 : 7, y = sy ? h - 9 : 7; for (let k = 0; k < 4; k++) { P(u, x + (sx ? -k : k) + (sx ? 1 : 0), y + (sy ? 1 : 0), C.oro); P(u, x + (sx ? 1 : 0), y + (sy ? -k : k) + (sy ? 1 : 0), C.oro); } P(u, x + (sx ? -1 : 2), y + (sy ? -1 : 2), C.rosa); }
        /* la corona grabada, arriba a la derecha */ const cx = w - 22, cy = 11; R(u, cx - 6, cy + 2, 13, 2, C.oro); for (let k = -6; k <= 6; k += 3) { R(u, cx + k, cy - 2 + (k % 6 === 0 ? 0 : 1), 1, 4, C.oro); P(u, cx + k, cy - 3 + (k % 6 === 0 ? 0 : 1), C.rosa); } R(u, cx - 6, cy + 4, 13, 1, osc(C.oro, .25)); });
      /* la esquina doblada de quien la ha dejado de visita */ for (let j = 0; j < 6; j++) { R(u, w - 7 + j, h - 7 + (5 - j), 1, j + 1, j > 3 ? osc(C.papel, .2) : C.sombraP); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; for (let k = 0; k < 22; k++) { const a = k / 22 * TAU; disco(u, Math.round(cx + Math.cos(a) * (s.w / 2 + 1.5)), Math.round(cy + Math.sin(a) * (s.h / 2 + 1.5)), 1, C.oro); }
      anillo(u, cx, cy, s.w / 2 + .5, s.h / 2 + .5, 1, C.oroL); ovalo(u, cx, cy, s.w / 2, s.h / 2, [222, 196, 206]); ovalo(u, cx - 2, cy - 3, s.w / 2 - 5, s.h / 2 - 6, [236, 214, 222]); },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2) * p, (s.h / 2) * p, 0, 0, TAU); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y + 1, T.w, T.h - 1, osc(C.rosa, .3)); R(u, T.x + 1, T.y, T.w - 2, T.h, C.rosa); R(u, T.x + 1, T.y, T.w - 2, 1, cla(C.rosa, .4)); for (let x = T.x + 2; x < T.x + T.w - 2; x += 3) P(u, x, T.y + T.h - 1, C.oro); },
    vivoAlto(Z) { const Q = jugBocCuerdaSK(Z); jugBocLlaveSK(Z, K, Q, Z.C.llave);
      /* un destello que recorre la puntilla (con cuerda) */ if (!Q.frio) { const per = 2 * (Z.wu + Z.hu), k = (Q.tq * 38 * Math.max(.25, Q.v)) % per; let x, y; if (k < Z.wu) { x = k; y = 0; } else if (k < Z.wu + Z.hu) { x = Z.wu - 1; y = k - Z.wu; } else if (k < 2 * Z.wu + Z.hu) { x = 2 * Z.wu + Z.hu - k; y = Z.hu - 1; } else { x = 0; y = per - k; } RZ(Z, Math.round(x), Math.round(y), 1, 1, [255, 255, 255], .9); RZ(Z, Math.round(x) - 1, Math.round(y), 3, 1, [255, 240, 200], .35); }
      if (Q.frio) jugBocFrioSK(Z, K); } };
  /* ---------- ETIQUETA: la etiqueta cosida de Serrín: raso viejo con su trama, el pespunte, «LAVAR A MANO» y el borde deshilachado ---------- */
  F.etiqueta = { entrada: 'despliega', letra: 'sube', sonido: 'fieltro', mayus: false,
    colores() { return { tela: [238, 230, 208], trama: [216, 206, 180], hilo: [150, 98, 66], tinta: [70, 48, 40], azul: [80, 96, 150], fieltro: [164, 116, 74], tabTinta: [252, 240, 220], llave: [200, 160, 96] }; },
    medidas: () => ({ slot: { x: 9, y: 8, w: 32, h: 34 }, tabX: 50, tabSube: 6, tx: 50, der: 12 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 0, 1, w, h - 2, osc(C.tela, .3)); R(u, 1, 0, w - 2, h, osc(C.tela, .3)); R(u, 1, 1, w - 2, h - 2, C.tela);
      encima(u, () => { for (let y = 1; y < h - 1; y += 2) R(u, 1, y, w - 2, 1, C.trama); for (let x = 2; x < w - 1; x += 4) for (let y = 2; y < h - 1; y += 4) P(u, x, y, cla(C.tela, .5));
        ruido(u, 1, 1, w - 2, h - 2, [170, 150, 120], .05, 31, .6);
        /* el pespunte: puntadas de hilo pardo, de dos en dos */ for (let x = 4; x < w - 4; x++) if ((x >> 1) % 2 === 0) { P(u, x, 3, C.hilo); P(u, x, h - 4, C.hilo); } for (let y = 4; y < h - 4; y++) if ((y >> 1) % 2 === 0) { P(u, 3, y, C.hilo); P(u, w - 4, y, C.hilo); }
        /* «LAVAR A MANO»: el barreño con la mano, abajo a la derecha, en azul de etiqueta */ const bx = w - 26, by = h - 13; R(u, bx, by + 2, 10, 1, C.azul); for (let j = 0; j < 5; j++) { P(u, bx + j * .4, by + 2 + j, C.azul); P(u, bx + 9 - j * .4, by + 2 + j, C.azul); } R(u, bx + 2, by + 6, 6, 1, C.azul); for (let k = 0; k < 3; k++) P(u, bx + 2 + k * 2, by + 3 + (k % 2), C.azul); R(u, bx + 4, by - 2, 2, 4, C.azul); P(u, bx + 6, by - 1, C.azul);
        R(u, bx + 12, by + 2, 1, 6, C.azul); R(u, bx + 12, by + 7, 5, 1, C.azul); R(u, bx + 14, by + 2, 1, 4, C.azul); });
      /* el borde de abajo, deshilachado, con dos hebras que cuelgan */ for (let x = 2; x < w - 2; x++) if (hsh(x, 33) < .3) P(u, x, h, osc(C.tela, .15)); for (const x of [17, w - 40]) for (let j = 0; j < 4; j++) P(u, x + (j > 1 ? 1 : 0), h + j, C.trama);
      /* la costura que la une al oso: un trozo de fieltro pardo a la izquierda */ R(u, -3, 6, 4, h - 12, C.fieltro); R(u, -3, 6, 1, h - 12, cla(C.fieltro, .25)); for (let y = 8; y < h - 7; y += 3) { P(u, 0, y, C.hilo); P(u, 1, y + 1, C.hilo); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.fieltro); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, osc(C.fieltro, .25)); R(u, s.x, s.y, s.w, s.h, [196, 160, 120]); for (let x = s.x - 1; x < s.x + s.w + 1; x += 3) { P(u, x, s.y - 2, C.hilo); P(u, x, s.y + s.h + 1, C.hilo); } for (let y = s.y; y < s.y + s.h; y += 3) { P(u, s.x - 2, y, C.hilo); P(u, s.x + s.w + 1, y, C.hilo); } },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.rect(Z.x + s.x * p, Z.y + s.y * p, s.w * p, s.h * p); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, osc(C.fieltro, .35)); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, C.fieltro); for (let x = T.x + 2; x < T.x + T.w - 2; x += 2) P(u, x, T.y + 2, osc(C.fieltro, .2)); },
    vivoAlto(Z) { const Q = jugBocCuerdaSK(Z); jugBocLlaveSK(Z, K, Q, Z.C.llave);
      /* las hebras de abajo se mecen (Serrín no tiene cuerda: la llave es de otro juguete cosido a la etiqueta, y gira igual) */ if (!Q.frio) for (const x of [17, Z.wu - 40]) { const s = Math.round(Math.sin(Q.tq * 1.7 + x) * 1); RZ(Z, x + s, Z.hu + 3, 1, 2, Z.C.trama); }
      if (Q.frio) jugBocFrioSK(Z, K); } };
  /* ---------- LOS TIMBRES (encima del bleep): b.f la nota del bleep, b.cuerda 1…0 (solo en las líneas que se frenan), b.para el último antes de pararse ---------- */
  if (typeof BOCADILLO_TIMBRES !== 'undefined') {
    /* el tambor de juguete: un golpe de bordón (ruido estrecho) y el parche; sin cuerda, más grave, más flojo, y al final dos golpes que no llegan */
    BOCADILLO_TIMBRES.redoble = (at, b) => { const c = b.cuerda ?? 1, h = hsh(b.t * 7.3, 3); if (h < .55) { noiseHit(at, .05, { type: 'bandpass', f: 1600 + 1400 * c, q: 3, vol: .02 * (.5 + .5 * c), dest: AU.bV }); tone(170 + 90 * c, at, .06, .016, 'triangle', 120, AU.bV); }
      if (b.para) { noiseHit(at + .12, .06, { type: 'bandpass', f: 900, q: 3, vol: .02, dest: AU.bV }); noiseHit(at + .36, .05, { type: 'bandpass', f: 700, q: 3, vol: .012, dest: AU.bV }); tone(240, at + .6, .2, .02, 'square', 60, AU.bV); }
      else if (b.fin) { noiseHit(at + .1, .1, { type: 'bandpass', f: 2600, q: 2, vol: .02, dest: AU.bV }); } };
    /* la caja de música: una nota por bleep, en pentatónica de la mayor, con su armónico; sin cuerda, más grave y más larga; al pararse, una nota que se cae y el clac del peine */
    const PENTA = [0, 2, 4, 7, 9, 12, 14, 16];
    BOCADILLO_TIMBRES.cajamusica = (at, b) => { const c = b.cuerda ?? 1, n = PENTA[Math.floor(hsh(b.t * 5.1, 9) * PENTA.length)], f = 880 * Math.pow(2, n / 12) * (.7 + .3 * c), du = .5 + (1 - c) * .5;
      tone(f, at, du, .022, 'sine', f, AU.bV); tone(f * 2.01, at, du * .4, .008, 'sine', f * 2, AU.bV);
      if (b.para) { tone(f * .5, at + .25, .7, .02, 'sine', f * .42, AU.bV); noiseHit(at + .26, .02, { type: 'highpass', f: 3000, vol: .02, dest: AU.bV }); }
      else if (b.fin) tone(f * 1.5, at + .14, .6, .014, 'sine', f * 1.5, AU.bV); };
    /* el fieltro: un golpe blando y grave, como dar palmaditas a un peluche */
    BOCADILLO_TIMBRES.fieltro = (at, b) => { const h = hsh(b.t * 3.7, 5); if (h < .6) { noiseHit(at, .07, { type: 'lowpass', f: 420, vol: .03, dest: AU.bV, brown: true }); tone(90 + h * 30, at, .08, .02, 'sine', 60, AU.bV); }
      if (b.fin) noiseHit(at + .12, .14, { type: 'lowpass', f: 300, vol: .025, dest: AU.bV, brown: true }); };
  }
  if (typeof BOCADILLOS !== 'undefined') { if (!BOCADILLOS.coronel) BOCADILLOS.coronel = { fam: 'chapa' }; if (!BOCADILLOS.tropa) BOCADILLOS.tropa = { fam: 'chapa', variante: 'tropa' };
    if (!BOCADILLOS.marquesa) BOCADILLOS.marquesa = { fam: 'tarjeta' }; if (!BOCADILLOS.corte) BOCADILLOS.corte = { fam: 'tarjeta' }; if (!BOCADILLOS.serrin) BOCADILLOS.serrin = { fam: 'etiqueta' }; }
  if (typeof BOCADILLO_NOMBRES !== 'undefined') { const N = BOCADILLO_NOMBRES; if (!N.coronel) N.coronel = { es: 'El Coronel', en: 'The Colonel' }; if (!N.tropa) N.tropa = { es: 'La tropa', en: 'The troops' };
    if (!N.marquesa) N.marquesa = { es: 'La Marquesa', en: 'The Marchioness' }; if (!N.corte) N.corte = { es: 'La Corte', en: 'The Court' }; if (!N.serrin) N.serrin = { es: 'Serrín', en: 'Sawdust' }; }
}
