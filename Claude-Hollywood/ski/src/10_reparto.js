/* =====================================================================
   SKI · EL REPARTO (agente K): SKI en el mundo (con su casco de antes de la máscara), los monstruos de Hvítmark,
   sus bocadillos, el efecto del éter y el carro de la paga.
   Mismo sistema que ski.js y elenco.js: cuadrícula de caracteres → paleta, contorno K por capa, sin suavizado, y la
   misma escala de píxel que SKI (cell 2,6 cm). Los monstruos se arman con formas sombreadas (elipses, polígonos y
   tubos con su normal: luz de luna desde arriba a la izquierda, borde J a la izquierda y sombra honda a la derecha,
   como SKI), cada capa con su contorno; las poses son listas de opciones de cuadro, como SKI.ANIM.

   API (todo es función de t; nada guarda estado entre cuadros):
   · skiSK(put_, t, x, z, o) → { cabeza, pies } ([x, alto en cm sobre el suelo, z])
       o.anim ('reposo' | 'andar' | 'correr' | 'tajo' | 'guardia' | 'golpe' | 'eter' | 'caida' | 'arrastrarse' | 'levantarse'),
       o.t0 (cuándo empieza la animación), o.vista ('tres4' por defecto), o.dir (-1 = mira a la izquierda), o.expr,
       o.casco (true: casco con la visera bajada · 'suelto': sin casco, solo la sombra de la capucha), o.ojosCasco ('blanco' | 'ambar'),
       o.parches ('pecho' | 'brazo' o una lista: el éter que se queda), o.sinEspada, o.k (escala), o.y (altura), o.a, o.rot,
       o.loop / o.una (las de una vez —tajo, golpe, eter, caida, levantarse— se quedan en su último cuadro), o.lento (× segundos por cuadro), o.i (cuadro fijo),
       capítulo 3: o.espada ('normal' | 'ganga' | 'ninguna'), o.doblez, o.lazo, o.viento, o.vaina; o.parches también 'hombro' | 'manoD' | 'indiceD',
       o.luz / o.borde / o.sil (la luz de la escena, ver repLucesSK), o.sombra (false la quita), o.zs (z de orden).
       capítulo 5 (con SKBUL sale el sprite grande, como en el 4): o.parches también 'hombroD' (+ o.hombroU 0…1: el éter sube y se cierra) ·
       o.runas 0…2 (las runas de Grímr y su resplandor: hasta 1 un destello; 2, todas y la máscara casi blanca) · o.cuenta 1…5 (los dedos, con 'cruz') ·
       o.tinta 1 | 2 (escribeDedo) · o.recta 0…1 (Ganga RECTA) · o.resbala (los pies se le van: cada unidad, 21 cm hacia donde mira) ·
       o.carga: i | [i, j] | 'bulto' (pinta el Hueco que lleva con huecoSK en R.carga; o.cargaOp: opciones para él) · o.u (fase 0…1 de las de SKI.FASE).
       Devuelve además R.manoI (la mano izquierda), R.hombroD, R.sitio (los de SKI.SITIO[anim], en el mundo) y R.carga ([{ pies, rot, delante, zs }]).
       skiTrepaYSK(u, alto) / skiBajaYSK(u, alto): el o.y de SKI al trepar a una balda o bajar de ella · skiBultoSK: la silueta de respaldo.
       Anota POS.ski (y en pantalla de la cabeza).
   · monstruoSK(put_, t, id, x, z, o) → { cabeza, pies, mano?, farol?, lanza? } · id: brann | pim | ogro | trasgo1 | trasgo2 |
       trasgo3 | escarchero | brusca. Las mismas opciones (anim, t0, dir, expr, k, y, a, luz, borde, sil, sombra, loop, i),
       más o.vuelve (gira la cabeza hacia atrás), o.mira (-1: los ojos a la izquierda), o.habla (de serie, abre la boca
       mientras su línea de DLG se escribe), y los extras de cada uno (brusca: o.papel 0…1, la etiqueta que se come).
       Animaciones en REP_ANIM_SK[id] (sus segundos por cuadro en REP_ANIM_T_SK[id]). Anota POS[id] (y POS.trasgos).
   · pasoSK(id, anim, dt, o) → cm que avanza en dt segundos con esa animación (para que los pies no patinen).
   · eterFxSK(x, y, z, t0, o) → el éter sobre un punto del mundo (y = alto en cm): brota, cubre, brilla y se alisa.
       o.t (de serie T_TP), o.r (radio en píxeles de sprite), o.dur, o.k, o.queda (false: desaparece al acabar), o.herida.
   · carroPagaSK(put_, t, x, z, o) → { lanza, farol, cofre } · el carro de la paga (cofres, ruedas que giran con x).
       o.dir, o.k, o.cofres (0…3), o.abierto, o.dist (de serie x: lo que han rodado las ruedas), o.cuerdas ([[x, y, z], …]),
       o.luz / o.borde, o.sombra.
   · cascoSK(put_, t, x, y, z, o) y espadaSK(put_, t, x, z, o): el casco que vuela (o.giro) y la espada clavada (o.ang, o.hunde).
   · ELENCO: ski (envuelto: casco, parches, sinEspada), brann, pim, ogro, trasgo1–3, escarchero, brusca, grimr (la máscara
       sola, encendida), trasgos (el coro, para el retrato), y los accesorios carroSK, cascoSK, espadaSK.
   · BOCADILLOS y nombres: ski (contrato rasgado), grimr (piedra con runas ámbar), brann (cuero con remaches),
       pim y trasgos (papel de estraza), ogro (hierro de olla).
   ===================================================================== */
const REP_K_SK = typeof PXK !== 'undefined' ? PXK : [30, 24, 28];
const REP_TAU_SK = Math.PI * 2;
const REP_CELL_SK = 2.6;
const repLerpSK = (a, b, k) => a + (b - a) * k;
const repClampSK = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const repEntreSK = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const repMasSK = (A, dx, dy) => [A[0] + dx, A[1] + dy];
/* las cargas de la serie (ski/src): las declara este módulo, que es el primero numerado; los demás hacen LOAD_SERIE_SK.push */
const LOAD_SERIE_SK = [];

/* =====================================================================
   EL KIT: rejillas con ancla (g.ox, g.oy = dónde cae el (0, 0) de dibujo: el pie, en el suelo; y hacia arriba es negativo)
   ===================================================================== */
function repRejSK(w, h, ox, oy) { const g = Array.from({ length: h }, () => Array(w).fill('.')); g.ox = ox; g.oy = oy; return g; }
function repPonSK(g, x, y, c) { x = Math.round(x) + g.ox; y = Math.round(y) + g.oy; const r = g[y]; if (r && r[x] !== undefined) r[x] = c; }
function repLeeSK(g, x, y) { x = Math.round(x) + g.ox; y = Math.round(y) + g.oy; const r = g[y]; return r && r[x] !== undefined ? r[x] : '.'; }
/* pone c solo encima de lo ya pintado (costuras, correas, texturas) */
function repSobreSK(g, x, y, c, solo) { const v = repLeeSK(g, x, y); if (v !== '.' && (!solo || solo.includes(v))) repPonSK(g, x, y, c); }
function repFilasSK(g, x, y, rows) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') repPonSK(g, x + i, y + j, r[i]); }); }
function repLineaSK(g, x0, y0, x1, y1, c, solo) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (solo) repSobreSK(g, x, y, c, solo === true ? null : solo); else repPonSK(g, x, y, c); } }
function repContornoSK(g, ring = 'K') { const h = g.length, w = g[0].length, o = g.map(r => r.slice()); o.ox = g.ox; o.oy = g.oy;
  const lleno = (y, x) => { const r = g[y], c = r && r[x]; return !!c && c !== '.' && c !== ring; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && (lleno(y, x + 1) || lleno(y, x - 1) || lleno(y + 1, x) || lleno(y - 1, x))) o[y][x] = ring;
  return o; }
function repEstampaSK(dst, src) { for (let y = 0; y < src.length; y++) for (let x = 0; x < src[0].length; x++) { const c = src[y][x]; if (c !== '.' && dst[y] && dst[y][x] !== undefined) dst[y][x] = c; } }
/* espejo de una capa alrededor de la columna de dibujo cx (la cabeza que mira atrás) */
function repEspejoSK(g, cx) { const o = repRejSK(g[0].length, g.length, g.ox, g.oy);
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) { const c = g[y][x]; if (c === '.') continue; const X = Math.round(2 * (cx + g.ox) - x); if (o[y][X] !== undefined) o[y][X] = c; }
  return o; }
/* un cuadro por capas: cada capa se pinta en su rejilla, se contornea con K y se estampa encima */
function repCuadroSK(w, h, ox, oy) { const out = repRejSK(w, h, ox, oy);
  return { out, capa(fn, esp, ring = 'K') { let g = repRejSK(w, h, ox, oy); fn(g); if (esp !== undefined && esp !== null) g = repEspejoSK(g, esp); repEstampaSK(out, ring ? repContornoSK(g, ring) : g); return g; } }; }
/* el tono de un material m = 'borde luz medio sombra honda' (cinco letras de su paleta; ' ' = sin esa) según la luz l */
function repTonoSK(m, l, x, y) { l += ((Math.round(x) + Math.round(y)) & 1) ? .07 : -.07; return l > .42 ? m[1] : l > -.12 ? m[2] : l > -.55 ? m[3] : (m[4] && m[4] !== ' ' ? m[4] : m[3]); }
/* rellena una forma: fn(x, y) → null o la normal [nx, ny] (−1…1). Luz de arriba a la izquierda; borde de luz a la izquierda
   (m[0]) y sombra honda en el borde derecho (m[4]), como el J y el h de SKI. o.l sube o baja la luz; o.rim/o.borde: false */
function repFormaSK(g, x0, y0, x1, y1, fn, m, o = {}) {
  x0 = Math.floor(x0); y0 = Math.floor(y0); x1 = Math.ceil(x1); y1 = Math.ceil(y1);
  const W = x1 - x0 + 1, N = new Array(W * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) N[(y - y0) * W + x - x0] = fn(x, y);
  const at = (x, y) => x < x0 || x > x1 || y < y0 || y > y1 ? null : N[(y - y0) * W + x - x0];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = at(x, y); if (!n) continue;
    const l = -(n[0] * .62 + n[1] * .5) + (o.l || 0); let c;
    if (o.rim !== false && m[0] !== ' ' && !at(x - 1, y) && n[0] < .25) c = m[0];
    else if (o.borde !== false && m[4] && m[4] !== ' ' && !at(x + 1, y) && n[0] > -.2) c = m[4];
    else c = repTonoSK(m, l, x, y);
    repPonSK(g, x, y, c); } }
/* elipse (con giro o.rot en radianes) */
function repElSK(g, cx, cy, rx, ry, m, o = {}) { const a = o.rot || 0, ca = Math.cos(a), sa = Math.sin(a), R = Math.max(rx, ry) + 1;
  repFormaSK(g, cx - R, cy - R, cx + R, cy + R, (x, y) => { const dx = x - cx, dy = y - cy, u = (dx * ca + dy * sa) / rx, v = (-dx * sa + dy * ca) / ry;
    if (u * u + v * v > 1) return null; return [u * ca - v * sa, u * sa + v * ca]; }, m, o); }
function repDentroSK(P, x, y) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j];
  if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
/* polígono: la normal sale de la posición en su caja (o.cur la suaviza) */
function repPolSK(g, P, m, o = {}) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hw = Math.max(1, (x1 - x0) / 2), hh = Math.max(1, (y1 - y0) / 2), k = o.cur ?? .8;
  repFormaSK(g, x0 - 1, y0 - 1, x1 + 1, y1 + 1, (x, y) => repDentroSK(P, x + .01, y + .01) ? [(x - cx) / hw * k, (y - cy) / hh * k] : null, m, o); }
/* tubo por una polilínea con radios por punto (brazos, piernas, cuernos, mangos): normal desde su eje */
function repTuboSK(g, P, r, m, o = {}) { const R = Array.isArray(r) ? r : P.map(() => r), mr = Math.max(...R) + 1;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  repFormaSK(g, x0 - mr, y0 - mr, x1 + mr, y1 + mr, (x, y) => { let best = null, bd = 1e9;
    for (let i = 0; i < Math.max(1, P.length - 1); i++) { const A = P[i], B = P[Math.min(i + 1, P.length - 1)], vx = B[0] - A[0], vy = B[1] - A[1], L2 = vx * vx + vy * vy;
      const u = L2 ? repClampSK(((x - A[0]) * vx + (y - A[1]) * vy) / L2) : 0, qx = A[0] + u * vx, qy = A[1] + u * vy, d = Math.hypot(x - qx, y - qy), rr = repLerpSK(R[i], R[Math.min(i + 1, R.length - 1)], u);
      if (d - rr < bd) { bd = d - rr; best = [(x - qx) / Math.max(.5, rr), (y - qy) / Math.max(.5, rr)]; } }
    return bd <= .2 ? best : null; }, m, o); }
/* cúpula: la mitad de arriba de una elipse (cascos) */
function repCupulaSK(g, cx, cy, rx, ry, m, o = {}) { const P = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; P.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  repFormaSK(g, cx - rx - 1, cy - ry - 1, cx + rx + 1, cy + 1, (x, y) => { const u = (x - cx) / rx, v = (y - cy) / ry; return u * u + v * v <= 1 && y <= cy + .3 ? [u, Math.min(v, 0) - .2] : null; }, m, o); }
/* la rodilla (o el codo) entre la cadera h y el tobillo a, con muslo L1 y pierna L2, doblada hacia delante (fw = 1: a la derecha) */
function repRodillaSK(h, a, L1, L2, fw = 1) { const dx = a[0] - h[0], dy = a[1] - h[1], d0 = Math.hypot(dx, dy) || .01, d = Math.min(d0, L1 + L2 - .01);
  const aa = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - aa * aa)), mx = h[0] + aa * dx / d0, my = h[1] + aa * dy / d0, px = -dy / d0, py = dx / d0;
  const k1 = [mx + hh * px, my + hh * py], k2 = [mx - hh * px, my - hh * py]; return (k1[0] - k2[0]) * fw > 0 ? k1 : k2; }
/* el pie en un paso: fase 0…1 → [dx, dy] del tobillo. Apoyo de +A a −A (en línea recta), vuelo con arco de alto lift.
   Avance por cuadro con n cuadros por ciclo = 4·A/n píxeles. */
function repPasoSK(f, A, lift) { f = ((f % 1) + 1) % 1; if (f < .5) return [A - 4 * A * f, 0];
  const u = (f - .5) / .5; return [-A + 2 * A * (u * u * (3 - 2 * u)), -lift * Math.sin(u * Math.PI)]; }
const repHashSK = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

/* =====================================================================
   SKI CON CASCO (antes de la máscara) · sobre los cuadros de SKI.frame, sin tocar ski.js
   Se busca la máscara (M, m) en la cuadrícula ya hecha y se cambia por el casco abollado con la visera bajada: cúpula de acero
   en la sombra de la capucha, el borde con remaches, la rendija (donde quedan los dos puntos que brillan, en la fila de los ojos)
   y la visera con respiraderos. Vale para todas las vistas y para la figura tumbada, porque solo mira dónde está la máscara.
   ===================================================================== */
const REP_PAL_SKI_SK = { ...SKI.pal, 1: [94, 98, 114], 2: [68, 72, 86], 3: [48, 50, 62], 4: [138, 144, 160], 5: [8, 6, 12], 6: [28, 28, 38], 7: [244, 176, 76], 8: [255, 252, 240], 9: [150, 98, 44] };
function repCascoSK(g, modo, expr, luz) {
  const H = g.length, W = g[0].length; let x0 = W, x1 = -1, y0 = H, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = g[y][x]; if (c === 'M' || c === 'm') { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
  if (x1 < 0) return g;
  const CAMBIA = 'MmRGOzrnE', OJO = 'RGOzr', grupos = [[], []], mx = (x0 + x1) / 2;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (OJO.includes(g[y][x])) grupos[x < mx ? 0 : 1].push([x, y]);
  const cen = grupos.filter(G => G.length).map(G => [Math.round(G.reduce((s, p) => s + p[0], 0) / G.length - .01), Math.round(G.reduce((s, p) => s + p[1], 0) / G.length)]);
  const ey = cen.length ? Math.round(cen.reduce((s, c) => s + c[1], 0) / cen.length) : Math.round(y0 + (y1 - y0) * .4);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!CAMBIA.includes(g[y][x])) continue;
    const fx = (x - x0) / Math.max(1, x1 - x0); let c;
    if (modo === 'suelto') c = y <= y0 + 1 ? '6' : '5';
    else if (y < ey - 1) c = y === y0 ? '2' : fx < .3 ? '1' : fx > .78 ? '3' : '2';
    else if (y === ey - 1) c = x === x0 + 1 || x === x1 - 1 ? '4' : '1';
    else if (y === ey) c = '5';
    else if (y >= y1 - 1) c = '6';
    else if (y === ey + 2 && (x - x0) % 2 === 1 && x > x0 + 1 && x < x1 - 1) c = '5';
    else c = y === ey + 1 ? '2' : fx < .3 ? '2' : '3';
    g[y][x] = c; }
  if (modo === 'suelto') return g;
  /* la abolladura: un golpe en la cúpula, con su brillo debajo */
  const dx = x0 + Math.round((x1 - x0) * .62), dy = Math.min(ey - 2, y0 + 1);
  if (g[dy] && '123'.includes(g[dy][dx])) { g[dy][dx] = '3'; if (g[dy][dx + 1] && '12'.includes(g[dy][dx + 1])) g[dy][dx + 1] = '1'; if (g[dy + 1] && '12'.includes(g[dy + 1][dx - 1])) g[dy + 1][dx - 1] = '4'; }
  /* los dos puntos que brillan en la rendija */
  if (expr === 'parpadeo') return g;
  const cc = luz === 'ambar' ? '7' : '8', cb = luz === 'ambar' ? '9' : '4';
  const P = (x, y, c) => { if (g[y] && g[y][x] !== undefined && '123456'.includes(g[y][x])) g[y][x] = c; };
  for (const [ex] of cen) {
    if (expr === 'alarma') { P(ex, ey, cc); P(ex, ey - 1, cc); }
    else if (expr === 'sarcasmo' || expr === 'triste') { P(ex, ey, cb); P(ex + 1, ey, cb); }
    else if (expr === 'risa') { P(ex, ey, cc); P(ex + 1, ey, cb); }
    else if (expr === 'dolor') P(ex, ey, cb);
    else if (expr === 'brillo') { P(ex, ey, cc); P(ex + 1, ey, cc); }
    else P(ex, ey, cc);
  }
  return g;
}
/* el cuadro de SKI con lo nuestro: casco, parches de éter que se quedan, y sin espada (se le ha caído o se ha quedado clavada) */
function repSkiFrameSK(o = {}) {
  const { casco, parches, sinEspada, ojosCasco, ...r } = o, vista = r.vista || 'tres4', P = parches ? String(parches) : '';
  let F = {};
  if (r.anim && SKI.ANIM[vista] && SKI.ANIM[vista][r.anim]) { const L = SKI.ANIM[vista][r.anim], i = r.i !== undefined ? r.i : Math.floor((r.t || 0) / SKI.ANIM_T[vista][r.anim]); F = L[((i % L.length) + L.length) % L.length]; }
  let op = { ...r };
  if (sinEspada && vista === 'tres4' && !F.tumbado) { op = { ...F, ...r }; delete op.anim; op.bC = { ...(F.bC || r.bC || { el: [0, 6], ha: [1, 11] }), tip: null }; }
  if (P.includes('brazo') && r.anim !== 'eter' && !F.tumbado && vista === 'tres4') op.eter = 7;
  const g = SKI.frame(op);
  /* la mancha del pecho, que no se va (solo sobre la túnica y las correas) */
  if (P.includes('pecho') && vista === 'tres4' && !F.tumbado) { const X = (op.dx ?? F.dx ?? 0), Y = (op.dy ?? F.dy ?? 0), esp = r.dir === -1 || r.espejo;
    ['.EEe', 'EqEE', 'EEuE', '.eE.'].forEach((row, j) => { for (let i = 0; i < 4; i++) { if (row[i] === '.') continue; let x = SKI_OX + 22 + X + i, y = SKI_OY + 28 + Y + j; if (esp) x = SKI_W - 1 - x;
      if (g[y] && 'NQLlA'.includes(g[y][x])) g[y][x] = row[i]; } }); }
  if (casco) repCascoSK(g, casco === 'suelto' ? 'suelto' : 'casco', r.expr || F.ojos || r.ojos, ojosCasco);
  return g;
}
const REP_SKI_SK = Object.assign(Object.create(SKI), { pal: REP_PAL_SKI_SK, frame: repSkiFrameSK, faceRect: [33, 9, 63, 42], suelo: SKI.PIES[1], cab: 47, sombraW: 16 });
if (typeof ELENCO !== 'undefined') ELENCO.ski = REP_SKI_SK;
/* capítulo 4: el mismo SKI en la rejilla grande (132 × 112; el pie en la columna 72 y el suelo en la fila 94): cabe la espada estirada,
   la capa que sube y las piernas que cuelgan. skiSK lo usa solo en el capítulo 4 (o con o.grande) */
const REP_SKI4_SK = Object.assign(Object.create(REP_SKI_SK), { foot: 72, suelo: 94, faceRect: [57, 31, 87, 64], frame(o = {}) { return skiGrande(() => repSkiFrameSK(o)); } });
if (typeof ELENCO !== 'undefined') ELENCO.ski4 = REP_SKI4_SK;
/* el casco suelto (vuela cuando se le cae): de lado, con la visera; giro en radianes */
function repCascoSueltoSK(o = {}) {
  const C = repCuadroSK(30, 30, 15, 29), a = o.giro || 0, ca = Math.cos(a), sa = Math.sin(a), T = p => [p[0] * ca - (p[1] + 9) * sa, p[0] * sa + (p[1] + 9) * ca - 9];
  C.capa(g => { const c = T([0, -10]); repElSK(g, c[0], c[1], 7.5, 6.5, '41233', { rot: a });
    repPolSK(g, [T([-8, -9]), T([-11, -6]), T([-7, -5])], '41233');                                   /* el cogote */
    repPolSK(g, [T([2, -11]), T([8, -10]), T([8.5, -4]), T([2, -3])], '42336');                           /* la visera bajada */
    repLineaSK(g, ...T([3, -8]), ...T([8, -8]), '5'); for (const x of [3, 5, 7]) repPonSK(g, ...T([x, -5.5]), '5');
    repPonSK(g, ...T([-2, -14]), '3'); repPonSK(g, ...T([-1, -13]), '4'); repPonSK(g, ...T([1, -8]), '4'); });
  return C.out;
}
if (typeof ELENCO !== 'undefined') {
  ELENCO.cascoSK = { nombre: 'El casco de SKI', rol: 'casco abollado de soldado, con la visera', pal: REP_PAL_SKI_SK, cell: REP_CELL_SK, foot: 15, suelo: 29, sombraW: 8,
    frame(o = {}) { return repCascoSueltoSK({ giro: Math.round((o.giro || 0) / (REP_TAU_SK / 16)) * (REP_TAU_SK / 16) }); } };
  /* la espada de SKI, suelta: clavada en la nieve con la punta en el suelo (ang = inclinación, 0 = derecha) */
  ELENCO.espadaSK = { nombre: 'La espada de SKI', rol: 'espada barata de mercenario', pal: SKI.pal, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 60, sombraW: 4,
    frame(o = {}) { const g = skiBlank(), a = o.ang || 0; skiEspada(g, [Math.round(22 + 27 * Math.sin(a)), Math.round(60 - 27 * Math.cos(a))], [22, 62]); return skiOutline(g); } };
}

/* =====================================================================
   BRANN HOLLVARD · minotauro enorme y simpático, capitán de la Compañía Gris: capa gris con forro rojo, cuello de piel,
   hombrera, jubón de cuero, aro de oro en el morro y el cuaderno de cuentas bajo el brazo. ~88 px con los cuernos.
   Opciones de cuadro: dy (respira), fase (andar), capa/vuelo, pose ('apunta' | 'senala'), lapiz, alza, hx/hy, expr/expr0, boca, lengua.
   ===================================================================== */
const REP_PAL_BRANN_SK = { K: REP_K_SK,
  P: [192, 142, 98], A: [160, 110, 72], B: [126, 82, 54], C: [94, 60, 42], D: [64, 42, 32],
  M: [228, 196, 162], m: [190, 154, 122], n: [146, 112, 90], N: [86, 60, 56], k: [26, 18, 20], Z: [250, 248, 240], E: [214, 112, 124],
  H: [248, 240, 216], h: [222, 206, 170], i: [176, 156, 124], j: [112, 96, 80],
  G: [182, 186, 198], g: [150, 154, 168], c: [118, 122, 136], d: [88, 90, 104], e: [62, 62, 76], R: [146, 56, 58], r: [98, 38, 44],
  F: [218, 218, 224], f: [176, 176, 186],
  Q: [158, 110, 70], q: [118, 78, 50], w: [82, 54, 36],
  S: [206, 212, 224], s: [144, 150, 164], t: [96, 100, 116], W: [252, 252, 255],
  O: [240, 194, 88], o: [176, 126, 44],
  U: [106, 102, 114], u: [76, 72, 84], v: [54, 52, 62], X: [98, 86, 82], x: [60, 52, 52],
  L: [128, 54, 46], l: [88, 36, 34], Y: [244, 234, 208], y: [204, 190, 160] };
const REP_OJOS_BRANN_SK = {   /* [ojo cercano 3×3, ojo lejano 2×3]; la ceja va aparte */
  neutro: [['DDD', 'Zkk', 'Zkk'], ['DD', 'kk', 'Dk']], contento: [['...', '.D.', 'D.D'], ['..', '.D', 'D.']], serio: [['DDD', 'DDD', 'Zkk'], ['DD', 'DD', 'kk']],
  abajo: [['DDD', 'DDD', 'Dkk'], ['DD', 'DD', 'Dk']], sorpresa: [['ZZZ', 'Zkk', 'Zkk'], ['ZZ', 'kk', 'kk']], parpadeo: [['...', '...', 'DDD'], ['..', '..', 'DD']],
  triste: [['DD.', 'Zkk', 'Zkk'], ['.D', 'kk', 'kk']] };
function repBrannSK(o = {}) {
  const C = repCuadroSK(112, 118, 54, 117), b = o.dy || 0, pose = o.pose || 'reposo', ph = o.capa || 0, v = o.vuelo || 0;
  const PEL = 'PABCD', MOR = 'MMmnn', CUE = 'HHhij', CAPA = 'Ggcde', PIEL = 'FFfcd', CUERO = 'QQqww', ACE = 'WSstt', PAN = 'UUuvv', LIB = 'LLllk';
  const ex = o.expr || o.expr0 || 'neutro';
  let aN = [-8, -5], aF = [8, -6];
  if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 7, 3), p2 = repPasoSK(o.fase + .5, 7, 3); aN = [-7 + p1[0], -5 + p1[1]]; aF = [8 + p2[0], -6 + p2[1]]; }
  const hN = [-7, -36 + b], hF = [8, -37 + b], H0 = [6 + (o.hx || 0), -77 + b + (o.hy || 0)], esp = o.vuelve ? H0[0] + 3 : undefined;
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0;
  /* la capa, detrás: bajo roto que ondea; forro rojo en el borde lejano; pliegues */
  C.capa(g => { const P = [[-18, -69 + b], [14, -70 + b], [16, -50 + b], [13, -14]], D = [0, 2, 1, 3, 0, 1, 3, 2, 0, 2, 4, 1, 0, 2, 1, 3, 0, 2, 1, 0, 3];
    for (let i = 0; i <= 20; i++) { const k = i / 20; P.push([12 - i * 1.8 - Math.round(v * 9 * k * k), -9 - D[i] + Math.round(Math.sin(ph * REP_TAU_SK + i * .7) * 1.2) - Math.round(v * 6 * k * k)]); }
    P.push([-27 - v * 10, -30], [-23, -58 + b]);
    repPolSK(g, P, 'gcdee', { cur: .75 });
    for (const fx of [-19, -12, -5, 3]) for (let y = -56 + b; y <= -9; y++) { const x = fx + Math.round(Math.sin(y * .18 + ph * REP_TAU_SK + fx) * 1.2 - v * 7 * repClampSK((y + 56) / 48) ** 2);
      if ('cde'.includes(repLeeSK(g, x, y))) { repPonSK(g, x, y, 'e'); if ('cd'.includes(repLeeSK(g, x - 1, y))) repPonSK(g, x - 1, y, 'c'); } }
    for (let y = -66 + b; y <= -9; y++) { for (let x = 22; x >= -2; x--) if (repLeeSK(g, x, y) !== '.') { repPonSK(g, x, y, 'r'); repPonSK(g, x - 1, y, 'R'); break; } } });
  /* el cuerno y la oreja lejanos */
  C.capa(g => { repTuboSK(g, [repMasSK(H0, 5, -6), repMasSK(H0, 11, -9), repMasSK(H0, 15, -13), repMasSK(H0, 16, -19)], [2.9, 2.3, 1.6, .8], CUE);
    repTuboSK(g, [repMasSK(H0, 15, -13), repMasSK(H0, 16, -19)], [1.5, .8], 'iijjk', { rim: false }); }, esp);
  C.capa(g => { repElSK(g, H0[0] + 12, H0[1] - 3, 4.5, 2, PEL, { rot: -.35 }); repPonSK(g, H0[0] + 13, H0[1] - 3, 'n'); }, esp);
  /* los brazos: s (hombro), e (codo), h (muñeca) */
  let bF = { s: [15, -63 + b], e: [19 + sw * 2, -49 + b], h: [18 + sw * 5, -37 + b] }, bN = { s: [-17, -62 + b], e: [-21 - sw, -48 + b], h: [-18 - sw, -36 + b] }, libro = 'bajo';
  if (pose === 'apunta') { bF = { s: [15, -62 + b], e: [21, -50 + b], h: [17, -51 + b] }; bN = { s: [-17, -62 + b], e: [-14, -47 + b], h: [(o.lapiz || 0) - 1, -54 + b] }; libro = 'abierto'; }
  if (pose === 'senala') { const k = o.alza ?? 1; bF = { s: [15, -63 + b], e: [repLerpSK(21, 29, k), repLerpSK(-50, -63, k) + b], h: [repLerpSK(25, 42, k), repLerpSK(-45, -70, k) + b] }; }
  const brazo = (B, dedo) => C.capa(g => { repTuboSK(g, [B.s, B.e, B.h], [6.4, 5.4, 4.8], PEL);
    repTuboSK(g, [repEntreSK(B.e, B.h, .35), repEntreSK(B.e, B.h, .82)], [5.5, 5.2], CUERO);
    const bm = repEntreSK(B.e, B.h, .6); repPonSK(g, bm[0], bm[1], 'O');
    const dx = B.h[0] - B.e[0], dy = B.h[1] - B.e[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], m = repMasSK(B.h, u[0] * 2.5, u[1] * 2.5);
    repElSK(g, m[0], m[1], 4.6, 4.2, PEL);
    if (dedo) repTuboSK(g, [repMasSK(m, u[0] * 2, u[1] * 2), repMasSK(m, u[0] * 7, u[1] * 7)], [1.5, 1.2], PEL);
    else { repPonSK(g, m[0] + u[0] * 2 - u[1] * 2, m[1] + u[1] * 2 + u[0] * 2, 'C'); repPonSK(g, m[0] + u[0] * 2, m[1] + u[1] * 2, 'C'); } });
  brazo(bF, pose === 'senala');
  /* las piernas: pantalón de lana, pierna peluda, mechón y pezuña hendida */
  const pierna = (h, a) => C.capa(g => { const kn = repRodillaSK(h, a, 17, 15, 1);
    repTuboSK(g, [h, kn], [6.6, 5.2], PAN); repTuboSK(g, [repEntreSK(h, kn, .78), kn], [5.6, 5.3], 'UUuvv', { l: .25 });
    repTuboSK(g, [kn, a], [4.6, 3.4], PEL); repElSK(g, a[0] - .5, a[1] + .5, 4.6, 2.2, PEL);
    repPolSK(g, [[a[0] - 4, a[1] + 1.5], [a[0] + 5, a[1] + 1.5], [a[0] + 6, a[1] + 6], [a[0] - 5, a[1] + 6]], 'XXxxk', { cur: .6 });
    repLineaSK(g, a[0] + 1, a[1] + 3, a[0] + 1, a[1] + 5, 'k'); });
  pierna(hF, aF); pierna(hN, aN);
  /* el torso: barriga y pecho en el jubón de cuero; pelo del pecho en la V; costuras; correa cruzada; cinto con hebilla */
  C.capa(g => { repElSK(g, 2, -42 + b, 17, 11, CUERO); repElSK(g, 0, -55 + b, 19, 15, CUERO);
    repPolSK(g, [[-5, -71 + b], [13, -71 + b], [5, -51 + b]], PEL, { cur: .5, rim: false });
    for (let y = -66 + b; y <= -40 + b; y += 1) { if ((y & 3) === 0) { repSobreSK(g, -12, y, 'w', 'Qq'); repSobreSK(g, 15, y, 'w', 'Qq'); } }
    repLineaSK(g, -15, -66 + b, 16, -39 + b, 'w', 'Qqw'); repLineaSK(g, -14, -67 + b, 17, -40 + b, 'q', 'Qqw'); repLineaSK(g, -16, -65 + b, 15, -38 + b, 'w', 'Qqw');
    for (const k of [.3, .62]) { const p = repEntreSK([-15, -66 + b], [16, -39 + b], k); repFilasSK(g, p[0], p[1] - 1, ['ss', 'st']); }
    for (let x = -17; x <= 18; x++) { repSobreSK(g, x, -36 + b, 'w'); repSobreSK(g, x, -35 + b, 'w'); repSobreSK(g, x, -34 + b, 'q'); }
    repFilasSK(g, 3, -37 + b, ['SSSS', 'SttS', 'sSSs']);
    for (let x = -14; x <= 16; x += 3) repSobreSK(g, x, -45 + b + ((x * 7) & 1), 'q', 'Q'); });
  /* el cuello de piel gris sobre los hombros, y el broche de la capa */
  C.capa(g => { repElSK(g, -1, -67 + b, 21, 5.5, PIEL); for (let x = -19; x <= 18; x += 3) { repPonSK(g, x, -61 + b, 'f'); repPonSK(g, x + 1, -61 + b, 'c'); repPonSK(g, x, -60 + b, 'c'); }
    for (let x = -18; x <= 17; x += 4) repSobreSK(g, x, -66 + b, 'f', 'F');
    repFilasSK(g, -9, -65 + b, ['.OO.', 'OooO', '.OO.']); });
  /* la cabeza: cráneo, quijadas, morro, tupé, ollares, aro, boca, ojos y cejas */
  C.capa(g => { repElSK(g, H0[0], H0[1], 10, 9, PEL, { l: .2 }); repElSK(g, H0[0] + 3, H0[1] + 6, 8.5, 5, PEL, { l: .15 });
    repElSK(g, H0[0] + 10, H0[1] + 6, 7.5, 5.5, MOR, { rot: .12 });
    for (let x = H0[0] + 4; x <= H0[0] + 14; x++) repSobreSK(g, x, H0[1] + 1 + Math.round((x - H0[0] - 9) ** 2 / 30), 'n', 'Mm');
    repElSK(g, H0[0] - 1, H0[1] - 8, 6, 2.6, 'BCCDD', { rim: false }); for (const [x, y] of [[-5, -10], [-2, -11], [1, -11], [3, -10], [-6, -8]]) repPonSK(g, H0[0] + x, H0[1] + y, 'C');
    repPonSK(g, H0[0] + 12, H0[1] + 4, 'k'); repPonSK(g, H0[0] + 13, H0[1] + 4, 'N'); repPonSK(g, H0[0] + 16, H0[1] + 3, 'k');
    if (o.boca) { repFilasSK(g, H0[0] + 6, H0[1] + 9, ['kkkkkkkk', '.kEEEkk.', '..kkkk..']); }
    else { repLineaSK(g, H0[0] + 6, H0[1] + 10, H0[0] + 15, H0[1] + 9, 'n'); if (o.lengua) repFilasSK(g, H0[0] + 15, H0[1] + 10, ['E', 'E']); }
    repFilasSK(g, H0[0] + 12, H0[1] + 6, ['.OO.', 'O..O', 'O..O', '.oo.']);
    const E = REP_OJOS_BRANN_SK[ex] || REP_OJOS_BRANN_SK.neutro, sw2 = s => o.mira === -1 ? s.split('').reverse().join('') : s;
    repFilasSK(g, H0[0] + 1, H0[1] - 3, E[0].map(sw2)); repFilasSK(g, H0[0] + 8, H0[1] - 4, E[1].map(sw2));
    const cj = ex === 'serio' || ex === 'abajo' ? 0 : ex === 'sorpresa' ? -2 : -1;
    repLineaSK(g, H0[0], H0[1] - 4 + cj, H0[0] + 4, H0[1] - 4 + cj + (ex === 'triste' ? 1 : 0), 'D'); repLineaSK(g, H0[0] + 7, H0[1] - 5 + cj, H0[0] + 10, H0[1] - 5 + cj - (ex === 'triste' ? 1 : 0), 'D'); }, esp);
  /* la oreja y el cuerno cercanos */
  C.capa(g => { repElSK(g, H0[0] - 10, H0[1] - 1, 5.5, 2.4, PEL, { rot: .3 }); repLineaSK(g, H0[0] - 13, H0[1] - 1, H0[0] - 8, H0[1], 'n'); }, esp);
  C.capa(g => { repTuboSK(g, [repMasSK(H0, -5, -6), repMasSK(H0, -12, -8), repMasSK(H0, -17, -12), repMasSK(H0, -18, -19)], [3.3, 2.6, 1.8, 1], CUE);
    repTuboSK(g, [repMasSK(H0, -17, -12), repMasSK(H0, -18, -19)], [1.7, 1], 'iijjk', { rim: false });
    for (const k of [.2, .4]) { const p = repEntreSK(repMasSK(H0, -5, -6), repMasSK(H0, -12, -8), k * 2); repPonSK(g, p[0], p[1] + 1, 'i'); } }, esp);
  /* el cuaderno bajo el brazo (tapas de cuero con cantoneras de latón y el canto de las hojas) */
  if (libro === 'bajo') C.capa(g => { const q = [[-27, -55 + b], [-8, -57 + b], [-7, -40 + b], [-26, -38 + b]]; repPolSK(g, q, LIB, { cur: .5 });
    repLineaSK(g, -26, -54 + b, -8, -56 + b, 'Y'); repLineaSK(g, -26, -53 + b, -8, -55 + b, 'y');
    for (const [x, y] of [[-9, -54], [-8, -42], [-25, -52], [-25, -40]]) { repPonSK(g, x, y + b, 'O'); repPonSK(g, x + (x > -20 ? -1 : 1), y + b, 'o'); }
    repFilasSK(g, -14, -50 + b, ['YYYY', 'YkkY', 'YYYY']); });
  /* el cuaderno abierto, la mano lejana que lo sujeta */
  if (libro === 'abierto') C.capa(g => { repPolSK(g, [[-6, -59 + b], [8, -56 + b], [20, -60 + b], [20, -49 + b], [8, -46 + b], [-6, -49 + b]], LIB, { cur: .4 });
    repPolSK(g, [[-5, -58 + b], [8, -55 + b], [8, -47 + b], [-5, -50 + b]], 'YYYyy', { cur: .3, rim: false, borde: false });
    repPolSK(g, [[8, -55 + b], [19, -59 + b], [19, -50 + b], [8, -47 + b]], 'YYYyy', { cur: .3, rim: false, borde: false });
    for (let j = 0; j < 3; j++) { repLineaSK(g, -3, -55 + b + j * 2, 6, -53 + b + j * 2, 'y', 'Yy'); repLineaSK(g, 10, -54 + b + j * 2, 17, -56 + b + j * 2, j === 2 ? 'k' : 'y', 'Yy'); }
    repLineaSK(g, 8, -55 + b, 8, -47 + b, 'y'); repElSK(g, 20, -51 + b, 3, 3.5, PEL); });
  brazo(bN, false);
  /* la hombrera de acero, con su remache de latón */
  C.capa(g => { repElSK(g, -17, -64 + b, 8.5, 6, ACE, { rot: -.35 }); repLineaSK(g, -24, -63 + b, -12, -67 + b, 't', ACE); repLineaSK(g, -24, -61 + b, -12, -65 + b, 's', ACE);
    repFilasSK(g, -16, -66 + b, ['O']); repPonSK(g, -21, -67 + b, 'W'); });
  /* el lápiz, en la mano cercana, escribiendo */
  if (libro === 'abierto') C.capa(g => { const h = bN.h; repLineaSK(g, h[0] + 3, h[1] - 3, h[0] + 6, h[1] - 9, 'O'); repPonSK(g, h[0] + 6, h[1] - 10, 'E'); repPonSK(g, h[0] + 2, h[1] + 3, 'k'); });
  return C.out;
}

/* =====================================================================
   EL OGRO DE LA OLLA · enorme, barrigón, con una olla de hierro por casco (mango y todo), gambesón acolchado que no le
   llega a la barriga, cuerda por cinto y una cuchara de palo gigante por arma. Lento y serio. ~78 px.
   Opciones: dy, fase, pose ('hurra'), alza, hx/hy, expr/expr0, boca, vuelve, cuchara (false la quita).
   ===================================================================== */
const REP_PAL_OGRO_SK = { K: REP_K_SK,
  P: [176, 186, 146], A: [146, 160, 116], B: [116, 130, 92], C: [86, 98, 72], D: [60, 68, 54],
  G: [164, 170, 184], g: [134, 140, 156], c: [106, 110, 126], d: [78, 82, 98], e: [56, 58, 72],
  I: [158, 158, 166], i: [112, 112, 122], u: [78, 78, 88], U: [52, 52, 60], V: [34, 34, 40], O: [200, 138, 70],
  H: [244, 236, 210], h: [196, 184, 156], Z: [250, 248, 240], k: [24, 18, 20], N: [70, 30, 36], E: [200, 96, 108],
  T: [122, 94, 68], t: [92, 70, 52], y: [66, 50, 40], F: [164, 144, 112], f: [124, 106, 82], x: [86, 72, 58],
  R: [196, 166, 112], r: [144, 116, 74], W: [204, 158, 102], w: [156, 112, 68], v: [108, 74, 46] };
const REP_OJOS_OGRO_SK = { neutro: [['DDD', 'Zkk'], ['DD', 'Zk']], contento: [['.D.', 'D.D'], ['.D', 'D.']], parpadeo: [['...', 'DDD'], ['..', 'DD']], sorpresa: [['ZZZ', 'Zkk'], ['ZZ', 'kk']],
  serio: [['DDD', 'DDk'], ['DD', 'Dk']], abajo: [['DDD', 'DkD'], ['DD', 'kD']] };
function repOgroSK(o = {}) {
  const C = repCuadroSK(104, 100, 50, 99), b = o.dy || 0, pose = o.pose || 'reposo', sx = o.dx || 0, ex = o.expr || o.expr0 || 'neutro';
  const PIEL = 'PABCD', JUB = 'Ggcde', OLLA = 'IiuUV', PANT = 'TTtyy', BOTA = 'FFfxx', MAD = 'WWwvv', SOGA = 'RRrrk';
  let aN = [-10, -6], aF = [11, -7]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 5, 2.5), p2 = repPasoSK(o.fase + .5, 5, 2.5); aN = [-10 + p1[0], -6 + p1[1]]; aF = [11 + p2[0], -7 + p2[1]]; }
  const hN = [-9 + sx, -25 + b], hF = [10 + sx, -26 + b], hc = [9 + sx + (o.hx || 0), -60 + b + (o.hy || 0)], esp = o.vuelve ? hc[0] + 2 : undefined;
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0, k = o.alza ?? 1;
  let bN = { s: [-15 + sx, -50 + b], e: [-22 + sx - sw, -36 + b], h: [-21 + sx - sw * 3, -22 + b] }, bF = { s: [19 + sx, -51 + b], e: [25 + sx + sw, -37 + b], h: [24 + sx + sw * 3, -24 + b] };
  if (pose === 'hurra') { bN = { s: bN.s, e: [repLerpSK(-22, -27, k) + sx, repLerpSK(-36, -60, k) + b], h: [repLerpSK(-21, -25, k) + sx, repLerpSK(-22, -78, k) + b] };
    bF = { s: bF.s, e: [repLerpSK(25, 30, k) + sx, repLerpSK(-37, -63, k) + b], h: [repLerpSK(24, 31, k) + sx, repLerpSK(-24, -80, k) + b] }; }
  const brazo = (B, cuchara) => C.capa(g => { repTuboSK(g, [B.s, B.e, B.h], [7, 6, 5.8], PIEL);
    repTuboSK(g, [B.s, repEntreSK(B.s, B.e, .55)], [7.6, 7], JUB);
    const dx = B.h[0] - B.e[0], dy = B.h[1] - B.e[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], m = repMasSK(B.h, u[0] * 3, u[1] * 3);
    if (cuchara) { const up = pose === 'hurra'; const a0 = up ? repMasSK(m, -1, 8) : repMasSK(m, -2, -7), a1 = up ? repMasSK(m, 3, -16) : repMasSK(m, 9, 16);
      repTuboSK(g, [a0, a1], [1.6, 1.3], MAD); const bw = up ? repMasSK(a1, 1, -3) : repMasSK(a1, 2, 3); repElSK(g, bw[0], bw[1], 4.5, 3.2, MAD, { rot: up ? -1.3 : 1.1 }); }
    repElSK(g, m[0], m[1], 6, 5.2, PIEL); repLineaSK(g, m[0] + u[0] * 2 - 2, m[1] + u[1] * 3, m[0] + u[0] * 2 + 2, m[1] + u[1] * 3 + 1, 'C'); });
  brazo(bF, o.cuchara !== false);
  const pierna = (h, a) => C.capa(g => { const kn = repRodillaSK(h, a, 11, 10, 1); repTuboSK(g, [h, kn, a], [7.5, 6.5, 5.5], PANT);
    repElSK(g, a[0] + 2, a[1] + 2.5, 7.5, 4.4, BOTA); for (let i = -3; i <= 6; i += 3) repLineaSK(g, a[0] + i, a[1] + .5, a[0] + i + 2, a[1] + 5, 'x', 'Ff'); });
  pierna(hF, aF); pierna(hN, aN);
  /* la cuerda del cinto, la barriga que asoma y el gambesón acolchado (rombos) que no le llega */
  C.capa(g => { repTuboSK(g, [[-15 + sx, -26 + b], [6 + sx, -22 + b], [22 + sx, -25 + b]], 2, SOGA); repFilasSK(g, 4 + sx, -23 + b, ['rRr', '.r.', '.R.', '.r.']); });
  C.capa(g => { repElSK(g, 7 + sx, -31 + b, 15.5, 10, PIEL); repPonSK(g, 10 + sx, -28 + b, 'C'); repPonSK(g, 11 + sx, -27 + b, 'D');
    for (const [x, y] of [[4, -33], [7, -35], [13, -34], [15, -31]]) repSobreSK(g, x + sx, y + b, 'C', 'AB'); });
  C.capa(g => { repElSK(g, 2 + sx, -44 + b, 22, 17, JUB);
    for (let y = -62; y <= -26; y++) for (let x = -22; x <= 26; x++) { const cut = -35 + b + ((x - 8 - sx) / 15) ** 2 * 7; if (y + b > cut && y + b > -46 + b) repPonSK(g, x + sx, y + b, '.'); }
    for (let y = -62; y <= -26; y++) for (let x = -22; x <= 26; x++) { const X = x + sx, Y = y + b, c = repLeeSK(g, X, Y); if (!'gc'.includes(c) || c === '.') continue;
      if (((x - y) % 6 + 6) % 6 === 0 || ((x + y) % 6 + 6) % 6 === 0) repPonSK(g, X, Y, c === 'g' ? 'c' : 'd'); }
    for (let x = -22; x <= 26; x++) for (let y = -26; y >= -62; y--) { if (repLeeSK(g, x + sx, y + b) !== '.') { repPonSK(g, x + sx, y + b, 'e'); break; } } });
  /* la cabeza: frente baja, quijada prognata con colmillos, nariz de patata, ojillos bajo el borde de la olla */
  C.capa(g => { repElSK(g, hc[0] - 9, hc[1] + 1, 2.6, 3.4, PIEL); repPonSK(g, hc[0] - 9, hc[1] + 1, 'C'); }, esp);
  C.capa(g => { repElSK(g, hc[0] - 1, hc[1], 10, 9, PIEL, { l: .25 }); repElSK(g, hc[0] + 2, hc[1] + 5, 10, 5.5, PIEL, { l: .2 });
    const E = REP_OJOS_OGRO_SK[ex] || REP_OJOS_OGRO_SK.neutro, sw2 = s => o.mira === -1 ? s.split('').reverse().join('') : s;
    repFilasSK(g, hc[0] - 2, hc[1] - 3, E[0].map(sw2)); repFilasSK(g, hc[0] + 4, hc[1] - 4, E[1].map(sw2));
    repLineaSK(g, hc[0] - 3, hc[1] - 4 - (ex === 'sorpresa' ? 1 : 0), hc[0] + 1, hc[1] - 4 - (ex === 'sorpresa' ? 1 : 0), 'C');
    repElSK(g, hc[0] + 9, hc[1] + 1, 4.2, 3.4, PIEL, { l: .3 }); repPonSK(g, hc[0] + 10, hc[1] + 3, 'D'); repPonSK(g, hc[0] + 12, hc[1] + 2, 'D');
    if (o.boca) { repFilasSK(g, hc[0], hc[1] + 6, ['NNNNNNNNNN', 'NNEEEEEENN', '.NNNNNNNN.']); repFilasSK(g, hc[0] + 1, hc[1] + 3, ['H.......H', 'H.......H', 'h.......h']); }
    else { repLineaSK(g, hc[0], hc[1] + 7, hc[0] + 10, hc[1] + 6, 'D'); repFilasSK(g, hc[0] + 1, hc[1] + 3, ['H', 'H', 'h']); repFilasSK(g, hc[0] + 8, hc[1] + 2, ['H', 'H', 'h']); } }, esp);
  /* la olla: cuerpo, fondo visto desde arriba, labio, mango con su agujero, abolladuras, hollín y remaches */
  C.capa(g => { const px = hc[0] - 1, py = hc[1] - 7;
    repTuboSK(g, [[px - 11, py - 7], [px - 21, py - 10]], [1.7, 1.5], OLLA); repElSK(g, px - 22, py - 10, 2.6, 2.6, OLLA); repPonSK(g, px - 22, py - 10, '.');
    repPolSK(g, [[px - 10, py - 12], [px + 11, py - 13], [px + 12, py], [px - 11, py + 1]], OLLA, { cur: .95 });
    repElSK(g, px + .5, py - 12.5, 10.5, 2.3, 'IIIiu', { rim: false });
    repElSK(g, px + .5, py + .5, 13, 2.3, 'IIiuU');
    repPonSK(g, px + 3, py - 8, 'U'); repPonSK(g, px + 4, py - 8, 'u'); repPonSK(g, px + 2, py - 7, 'I');
    for (const [x, y] of [[-7, -4], [-3, -3], [6, -5], [9, -2]]) repSobreSK(g, px + x, py + y, 'U', 'iu');
    for (const x of [-8, 0, 8]) repSobreSK(g, px + x, py - 2, 'O'); }, esp);
  brazo(bN, false);
  return C.out;
}

/* =====================================================================
   LOS TRASGOS DE LA COMPAÑÍA GRIS (trasgo1–3) y PIM · cabezotas, orejas largas en horizontal, narizota, ojos amarillos,
   tabardo gris con la insignia de la compañía. Un mismo cuerpo con variantes: trasgo1 (puchero de acero y lanza),
   trasgo2 (gorro de cuero con anteojos y farol), trasgo3 (morrión con pincho, bufanda y pala), Pim (más pequeño, casco
   enorme que se le come los ojos, siempre sudando). ~40 px (Pim ~36).
   Opciones: dy, dx, fase, pose ('hurra' | 'arrastra' | 'corre' | 'atrapado'), alza, hx/hy, expr/expr0, boca, oreja, vuelve, mira, tiembla, sudor.
   ===================================================================== */
const REP_PAL_TRASGO_SK = { K: REP_K_SK,
  G: [168, 172, 184], g: [136, 140, 154], c: [108, 112, 128], d: [80, 84, 100], e: [58, 60, 74], F: [232, 232, 236], f: [190, 190, 200],
  Q: [158, 112, 72], q: [118, 80, 52], w: [82, 56, 38], W: [250, 252, 255], S: [196, 202, 216], s: [134, 140, 156], t: [88, 92, 108],
  Y: [252, 218, 92], y: [196, 150, 54], k: [22, 16, 18], Z: [250, 248, 240], N: [70, 26, 34], E: [210, 104, 116],
  L: [150, 108, 66], l: [104, 72, 44], O: [255, 196, 90], o: [214, 132, 44], R: [156, 70, 60], r: [106, 46, 44], X: [150, 210, 255] };
const REP_PIEL_TRASGO_SK = {
  trasgo1: { P: [168, 200, 120], A: [134, 168, 92], B: [102, 134, 70], C: [74, 100, 54], D: [52, 70, 42] },
  trasgo2: { P: [158, 196, 184], A: [120, 160, 150], B: [92, 126, 120], C: [66, 94, 92], D: [46, 66, 68] },
  trasgo3: { P: [204, 196, 124], A: [168, 160, 92], B: [132, 124, 68], C: [98, 92, 50], D: [68, 64, 38] },
  pim: { P: [214, 216, 126], A: [182, 188, 96], B: [146, 152, 70], C: [108, 114, 52], D: [76, 80, 40] } };
const REP_OJOS_TRASGO_SK = {   /* ojo cercano (5×4) y lejano (4×4), con su cerco oscuro */
  neutro: [['.DDD.', 'DZYkD', 'DYYkD', '.DDD.'], ['.DD.', 'DZkD', 'DYkD', '.DD.']],
  alegre: [['.....', '.DDD.', 'D...D', '.....'], ['....', '.DD.', 'D..D', '....']],
  miedo: [['.DDD.', 'DZZZD', 'DZZkD', '.DDD.'], ['.DD.', 'DZkD', 'DZZD', '.DD.']],
  enfado: [['DD...', '.DDDD', 'DYYkD', '.DDD.'], ['..DD', 'DDD.', 'DYkD', '.DD.']],
  esfuerzo: [['.....', 'DDDDD', '.DDD.', '.....'], ['....', 'DDDD', '.DD.', '....']],
  parpadeo: [['.....', '.....', 'DDDDD', '.....'], ['....', '....', 'DDDD', '....']],
  triste: [['D....', '.DDD.', 'DYYkD', '.DDD.'], ['...D', '.DD.', 'DYkD', '.DD.']] };
function repTrasgoSK(o = {}, V = 'trasgo1') {
  const pim = V === 'pim', s = pim ? .88 : 1, C = repCuadroSK(72, 70, 32, 69), pose = o.pose || 'reposo', k = o.alza ?? 1;
  const b = (o.dy || 0) + (o.tiembla ? 0 : 0), dx = (o.dx || 0) + (o.tiembla ? (o.tiembla % 2 ? 1 : -1) : 0), ex = o.expr || o.expr0 || (pim ? 'miedo' : 'neutro');
  const S = (x, y) => [x * s + dx, y * s + b];
  const PIEL = 'PABCD', TAB = 'Ggcde', CUE = 'QQqww', ACE = 'WSstt', MAD = 'LLllk';
  const lean = pose === 'arrastra' ? 2 : pose === 'corre' ? 2 : 0;
  /* las piernas */
  const A = pose === 'corre' ? 5 : pose === 'arrastra' ? 3 : 4, lift = pose === 'corre' ? 3 : 2;
  let aN = [-3, -3], aF = [3, -3]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, A, lift), p2 = repPasoSK(o.fase + .5, A, lift); aN = [-2 + p1[0], -3 + p1[1]]; aF = [3 + p2[0], -3 + p2[1]]; }
  if (pose === 'hurra' && k > .5) { aN = [-3, -3 + Math.min(0, o.dy || 0) * 0]; aF = [3, -3]; }
  const hc = S(2 + lean * 1.5 + (o.hx || 0), -27 + (o.hy || 0) + (pose === 'arrastra' ? 2 : 0)), esp = o.vuelve ? hc[0] + 1 : undefined;
  /* los brazos */
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0;
  let bN = { s: [-5 + lean, -21], e: [-7 + lean - sw, -15], h: [-6 + lean - sw * 2.5, -10] }, bF = { s: [5 + lean, -21], e: [8 + lean + sw, -15], h: [7 + lean + sw * 2.5, -10] };
  if (pose === 'hurra') { bN = { s: bN.s, e: [repLerpSK(-7, -9, k), repLerpSK(-15, -27, k)], h: [repLerpSK(-6, -9, k), repLerpSK(-10, -35, k)] }; bF = { s: bF.s, e: [repLerpSK(8, 10, k), repLerpSK(-15, -27, k)], h: [repLerpSK(7, 11, k), repLerpSK(-10, -36, k)] }; }
  if (pose === 'arrastra') { bN = { s: [-3, -20], e: [1, -15], h: [6, -14] }; bF = { s: [6, -20], e: [10, -15], h: [9, -14] }; }
  if (pose === 'corre') { const q = Math.sin((o.fase || 0) * REP_TAU_SK); bN = { s: [-3, -21], e: [-8 - q * 3, -26], h: [-6 - q * 4, -33] }; bF = { s: [7, -21], e: [12 + q * 3, -26], h: [10 + q * 3, -33] }; }
  const mapB = B => ({ s: S(...B.s), e: S(...B.e), h: S(...B.h) });
  bN = mapB(bN); bF = mapB(bF);
  const brazo = B => C.capa(g => { repTuboSK(g, [B.s, B.e, B.h], [2 * s, 1.7 * s, 1.5 * s], PIEL); repTuboSK(g, [B.s, repEntreSK(B.s, B.e, .6)], [2.4 * s, 2.2 * s], TAB);
    repElSK(g, B.h[0], B.h[1] + .5, 2.3 * s, 2.1 * s, PIEL); });
  /* el accesorio de cada uno, detrás (lanza de trasgo1, pala de trasgo3) */
  if (V === 'trasgo1') C.capa(g => { const h = bF.h, up = pose === 'hurra', a = up ? repMasSK(h, -2, 8) : [h[0] + 1, -1 + b], z = up ? repMasSK(h, 3, -24) : [h[0] + 3, -46 + b];
    repTuboSK(g, [a, z], .9, MAD); const d = [z[0] - a[0], z[1] - a[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L], n = [-u[1], u[0]];
    repPolSK(g, [repMasSK(z, n[0] * 2, n[1] * 2), repMasSK(z, u[0] * 7, u[1] * 7), repMasSK(z, -n[0] * 2, -n[1] * 2)], ACE, { cur: .6 }); repPonSK(g, z[0], z[1] + 1, 'R'); });
  if (V === 'trasgo3') C.capa(g => { const h = bF.h, a = repMasSK(h, 1, 3), z = repMasSK(h, -16, -22); repTuboSK(g, [a, z], .9, MAD);
    repPolSK(g, [repMasSK(z, -1, 2), repMasSK(z, -6, 1), repMasSK(z, -7, -5), repMasSK(z, -2, -5)], 'WSstt', { cur: .6 }); });
  brazo(bF);
  /* oreja lejana (detrás de la cabeza) */
  C.capa(g => { const t = o.oreja ? -1 : 0; repTuboSK(g, [repMasSK(hc, 5 * s, -3 * s), repMasSK(hc, 9 * s, -6 * s), repMasSK(hc, 12 * s, -10 * s + t)], [2.2 * s, 1.4 * s, .4], PIEL); }, esp);
  const pierna = (a, h) => C.capa(g => { const kn = repRodillaSK(h, a, 5 * s, 5 * s, 1); repTuboSK(g, [h, kn, a], [2.3 * s, 1.9 * s, 1.6 * s], PIEL);
    repLineaSK(g, kn[0] - 1, kn[1] + 1, kn[0] + 1, kn[1] + 1, 'c', true); repLineaSK(g, (kn[0] + a[0]) / 2 - 1, (kn[1] + a[1]) / 2, (kn[0] + a[0]) / 2 + 1, (kn[1] + a[1]) / 2, 'c', true);
    repPolSK(g, [[a[0] - 2.5 * s, a[1] + .3], [a[0] + 2.5 * s, a[1]], [a[0] + 5.5 * s, a[1] + 3], [a[0] - 2.5 * s, a[1] + 3.5]], PIEL, { cur: .6 });
    repPonSK(g, a[0] + 4 * s, a[1] + 3, 'D'); repPonSK(g, a[0] + 2 * s, a[1] + 3, 'D'); });
  const hipN = S(-2.5 + lean * .3, -11), hipF = S(3 + lean * .3, -11.5);
  pierna(S(aF[0], aF[1]).map((v, i) => i ? Math.min(v, -3) : v), hipF); pierna(S(aN[0], aN[1]).map((v, i) => i ? Math.min(v, -3) : v), hipN);
  /* el cuerpo con el tabardo gris (bajo roto), el cinto y la insignia */
  C.capa(g => { const c = S(lean * .7, -16); repElSK(g, c[0], c[1], 6.5 * s, 6.6 * s, TAB, { rot: lean * .08 });
    repPolSK(g, [S(-6 + lean * .4, -14), S(6 + lean * .4, -14), S(6.5 + lean * .3, -9), S(4, -8), S(2, -9.5), S(0, -8), S(-2, -9), S(-4.5, -8), S(-6.5, -9.5)], TAB, { cur: .7 });
    for (let x = -7; x <= 8; x++) repSobreSK(g, x * s + dx + lean * .5, -13 * s + b, 'w');
    const e = S(1 + lean * .7, -19); repFilasSK(g, e[0] - 1, e[1] - 1, ['.F.', 'FfF', '.F.']);
    if (V === 'trasgo3') { repElSK(g, ...S(1 + lean, -22.5), 6.5 * s, 2.2 * s, 'RRrrk'); } });
  if (V === 'trasgo3') C.capa(g => { const t = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0; repTuboSK(g, [S(-4, -22), S(-9, -20 + t), S(-13, -22 + t)], [1.7, 1.3, .8], 'RRrrk'); });
  /* la cabeza: cráneo grande, carrillos, narizota, boca de oreja a oreja, ojos */
  C.capa(g => { repElSK(g, hc[0], hc[1], 9 * s, 8 * s, PIEL, { l: .35 }); repElSK(g, hc[0] + 2 * s, hc[1] + 4.5 * s, 7 * s, 3.8 * s, PIEL, { l: .25 });
    const E = REP_OJOS_TRASGO_SK[ex] || REP_OJOS_TRASGO_SK.neutro, sw2 = r => o.mira === -1 ? r.split('').reverse().join('') : r;
    repFilasSK(g, Math.round(hc[0] - 4 * s), Math.round(hc[1] - 3), E[0].map(sw2)); repFilasSK(g, Math.round(hc[0] + 2 * s), Math.round(hc[1] - 4), E[1].map(sw2));
    const by = Math.round(hc[1] + 3.5 * s), bx = Math.round(hc[0]);
    if (o.boca || pose === 'hurra') repFilasSK(g, bx, by, ['kkkkkkk', 'kZNNEZk', '.kNNNk.', '..kkk..']);
    else { repLineaSK(g, bx, by + 1, bx + 7, by, 'k'); repPonSK(g, bx + 5, by + 1, 'Z'); repPonSK(g, bx + 2, by + 2, 'Z'); if (ex === 'miedo') { repPonSK(g, bx + 1, by + 2, 'k'); repPonSK(g, bx, by + 2, 'k'); } } }, esp);
  C.capa(g => { repTuboSK(g, [repMasSK(hc, 7.5 * s, .5), repMasSK(hc, 14 * s, 2 * s)], [2.1 * s, .8], PIEL, { l: .3 }); repPonSK(g, hc[0] + 9 * s, hc[1] + 2 * s, 'C'); }, esp);
  /* la oreja cercana: larga, en horizontal, con el hueco oscuro */
  C.capa(g => { const t = o.oreja ? 1 : 0; repTuboSK(g, [repMasSK(hc, -8.5 * s, -3 * s), repMasSK(hc, -13 * s, -5 * s + t), repMasSK(hc, -19 * s, -8 * s + t * 2)], [2.5 * s, 1.7 * s, .45], PIEL);
    repLineaSK(g, hc[0] - 9 * s, hc[1] - 3 * s, hc[0] - 13 * s, hc[1] - 4.5 * s + t, 'C'); }, esp);
  /* los cascos */
  C.capa(g => {
    if (pim) { const c = repMasSK(hc, 1, -6); repCupulaSK(g, c[0], c[1], 11, 8, ACE, { l: .05 }); repElSK(g, c[0] + .5, c[1] + .5, 13, 2, ACE);
      repPonSK(g, c[0] - 3, c[1] - 6, 'W'); repPonSK(g, c[0] + 4, c[1] - 4, 't'); repPonSK(g, c[0] + 5, c[1] - 4, 's'); repLineaSK(g, c[0] - 9, c[1] + 1, c[0] - 11, c[1] + 6, 'q'); }
    else if (V === 'trasgo1') { const c = repMasSK(hc, 1, -6); repCupulaSK(g, c[0], c[1], 7.5, 5.5, ACE); repElSK(g, c[0] + .5, c[1] + .3, 11.5, 1.8, ACE); repPonSK(g, c[0] - 3, c[1] - 4, 'W'); }
    else if (V === 'trasgo2') { const c = repMasSK(hc, 0, -5); repCupulaSK(g, c[0], c[1], 9, 5.5, CUE); repElSK(g, c[0] - 6, c[1] + 2.5, 2.2, 3.5, CUE);
      for (const x of [-4, 0, 4]) repSobreSK(g, c[0] + x, c[1] - 3, 'w'); repLineaSK(g, c[0] - 8, c[1] - 1, c[0] + 8, c[1] - 1, 'w', true);
      repFilasSK(g, c[0] - 3, c[1] - 3, ['sss.sss', 'sOs.sXs', 'sss.sss']); repLineaSK(g, c[0], c[1] - 2, c[0], c[1] - 2, 's'); }
    else { const c = repMasSK(hc, 1, -6); repCupulaSK(g, c[0], c[1], 8.5, 6, 'SsttK'); repElSK(g, c[0] + .5, c[1] + .3, 9.5, 1.6, 'Ssttk'); repTuboSK(g, [repMasSK(c, 0, -5), repMasSK(c, 1, -11)], [1.5, .3], 'WSstt'); repPonSK(g, c[0] - 4, c[1] - 3, 'S'); }
  }, esp);
  /* el sudor (Pim, o con o.sudor) */
  if (o.sudor || (pim && pose !== 'atrapado')) C.capa(g => { const q = (o.sudor || 0) % 3; repFilasSK(g, hc[0] - 10 + q, hc[1] - 3 + q, ['.X', 'XX', 'XZ']); }, undefined, null);
  /* el farol de trasgo2, en la mano cercana; y el brazo cercano */
  brazo(bN);
  if (V === 'trasgo2' && pose !== 'atrapado') C.capa(g => { const h = bN.h, f = repMasSK(h, 0, 4); repLineaSK(g, h[0], h[1] + 1, h[0], h[1] + 2, 't'); repFilasSK(g, f[0] - 2, f[1], ['.ttt.', 'tOOOt', 'tOYOt', 'tOOOt', 'ttttt']); });
  return C.out;
}
/* Pim atrapado bajo el cañón: boca abajo, solo cuenta la mitad de delante; los brazos tiran del suelo (o.brazo 0…3) */
function repPimAtrapadoSK(o = {}) {
  const C = repCuadroSK(72, 70, 32, 69), q = o.brazo || 0, PIEL = 'PABCD', TAB = 'Ggcde', ACE = 'WSstt', ex = o.expr || 'miedo', hc = [5, -12];
  C.capa(g => { const h = [16 - [0, 2, 3, 1][q], -2]; repTuboSK(g, [[3, -6], [9, -3], h], [1.7, 1.5, 1.4], 'ABCDD'); repElSK(g, h[0], h[1], 2.2, 2, 'ABCDD'); });
  C.capa(g => { repElSK(g, -6, -4.5, 9, 4.5, TAB); repPolSK(g, [[-16, -8], [-12, -8], [-12, -1], [-16, -1]], TAB, { cur: .4 }); repPonSK(g, -3, -7, 'F'); });
  C.capa(g => { repTuboSK(g, [repMasSK(hc, -4, -1), repMasSK(hc, -10, -3 + (q % 2)), repMasSK(hc, -15, -6 + (q % 2))], [2.6, 1.7, .45], PIEL); }, undefined);
  C.capa(g => { repElSK(g, hc[0], hc[1], 8, 7.2, PIEL); repElSK(g, hc[0] + 2, hc[1] + 4, 6.5, 3.4, PIEL);
    const E = REP_OJOS_TRASGO_SK[ex] || REP_OJOS_TRASGO_SK.miedo; repFilasSK(g, hc[0] - 5, hc[1] - 3, E[0]); repFilasSK(g, hc[0] + 2, hc[1] - 4, E[1]);
    repFilasSK(g, hc[0] + 1, hc[1] + 3, o.boca ? ['.kkk.', 'kNEEk', 'kNNNk', '.kkk.'] : ['.kkk.', 'k...k']); });
  C.capa(g => { repTuboSK(g, [repMasSK(hc, 6, 0), repMasSK(hc, 12, 1.5)], [2.1, .8], PIEL, { l: .15 }); });
  C.capa(g => { const c = repMasSK(hc, 1, -3.5); repCupulaSK(g, c[0], c[1], 10.5, 7.5, ACE); repElSK(g, c[0] + 1, c[1] + .5, 12.5, 1.8, ACE, { rot: .08 }); repPonSK(g, c[0] - 3, c[1] - 5, 'W'); repPonSK(g, c[0] + 4, c[1] - 3, 't'); });
  C.capa(g => { const h = [13 + [0, 2, 4, 2][q], -2]; repTuboSK(g, [[-1, -5], [5, -2], h], [1.9, 1.7, 1.5], PIEL); repElSK(g, h[0], h[1], 2.3, 2.1, PIEL); });
  C.capa(g => { repFilasSK(g, -6 + q % 2, -15, ['.X', 'XX', 'XZ']); repFilasSK(g, 15 - q % 2, -18, ['X.', 'XX']); }, undefined, null);
  return C.out;
}

/* =====================================================================
   EL ESCARCHERO · trol de hielo pequeño, de cristal azulado: cuerpo de bloque con aristas, púas de cristal en el lomo,
   ojos que brillan bajo la ceja de hielo, colmillos de carámbano, brazos largos con puños de hielo y pies planos que resbalan.
   Todo se gira alrededor de un pivote (rot) para resbalar y caer sin perder la luz. ~42 px.
   Opciones: rot, piv, dy, dx, fase, aN/aF (tobillos), bN/bF ([hombro, codo, mano]), expr/expr0, brillo, arco, escarcha, estrellas, boca.
   ===================================================================== */
const REP_PAL_ESCAR_SK = { K: [24, 30, 58],
  Z: [240, 252, 255], A: [196, 232, 250], B: [148, 198, 236], C: [98, 148, 206], D: [62, 96, 162], E: [40, 60, 120],
  O: [200, 255, 252], o: [96, 226, 236], N: [22, 32, 74], F: [226, 246, 255], f: [176, 220, 246], Y: [255, 236, 150] };
function repEscarSK(o = {}) {
  const C = repCuadroSK(100, 76, 52, 75), a = o.rot || 0, piv = o.piv || [0, 0], ca = Math.cos(a), sa = Math.sin(a), dx = o.dx || 0, b = o.dy || 0;
  const T = p => { const x = p[0] - piv[0], y = p[1] - piv[1]; return [piv[0] + x * ca - y * sa + dx, piv[1] + x * sa + y * ca + b]; };
  const HIE = 'ZABCD', HON = 'ABCDE', ex = o.expr || o.expr0 || 'neutro', sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0;
  let aN = o.aN || [-6, -4], aF = o.aF || [6, -4];
  if (o.fase !== undefined && !o.aN) { const p1 = repPasoSK(o.fase, 3, 2), p2 = repPasoSK(o.fase + .5, 3, 2); aN = [-5 + p1[0], -4 + p1[1]]; aF = [6 + p2[0], -4 + p2[1]]; }
  const bN = o.bN || [[-9, -24], [-14 + sw, -15], [-12 + sw * 2, -7]], bF = o.bF || [[10, -25], [15 - sw, -16], [14 - sw * 2, -8]];
  const brazo = B => C.capa(g => { const P = B.map(T); repTuboSK(g, P, [3.6, 3, 3], HON); repElSK(g, P[2][0], P[2][1], 5, 4.5, HIE, { rot: a });
    repPonSK(g, P[2][0] - 2, P[2][1] - 2, 'Z'); repPonSK(g, P[2][0] + 3, P[2][1] + 1, 'D');
    const tip = T(repMasSK(B[2], -1, -5)); repPolSK(g, [T(repMasSK(B[2], -3, -3)), tip, T(repMasSK(B[2], 1, -3))], HIE, { cur: .7 }); });
  /* las púas del lomo, detrás */
  C.capa(g => { for (const [b0, b1, tp] of [[[-12, -22], [-7, -24], [-19, -31]], [[-10, -28], [-4, -31], [-13, -42]], [[-3, -32], [2, -34], [-3, -46]], [[3, -35], [7, -36], [6, -44]]]) {
    repPolSK(g, [T(b0), T(tp), T(b1)], HIE, { cur: 1 }); repLineaSK(g, ...T(repEntreSK(b0, b1, .5)), ...T(repEntreSK(tp, repEntreSK(b0, b1, .5), .2)), 'F'); } });
  brazo(bF);
  /* las piernas cortas y los pies de bloque */
  const pierna = (h, an) => C.capa(g => { const H = T(h), Aa = T(an); repTuboSK(g, [H, Aa], [3.8, 3.2], HON);
    repPolSK(g, [T(repMasSK(an, -4, 0)), T(repMasSK(an, 5, 0)), T(repMasSK(an, 6, 4)), T(repMasSK(an, -5, 4))], HIE, { cur: .6 }); repLineaSK(g, ...T(repMasSK(an, -3, 1)), ...T(repMasSK(an, 4, 1)), 'Z', true); });
  pierna([5, -10], aF); pierna([-5, -10], aN);
  /* el cuerpo y la cabeza en un bloque, con las aristas (facetas) */
  C.capa(g => { const c = T([0, -20]); repElSK(g, c[0], c[1], 13, 12, HIE, { rot: a });
    for (const [p, q] of [[[-6, -29], [-1, -17]], [[-1, -17], [8, -21]], [[-1, -17], [-4, -9]], [[-10, -18], [-6, -29]]]) repLineaSK(g, ...T(p), ...T(q), 'f', 'ABC');
    for (const [p, q] of [[[2, -14], [10, -12]], [[-9, -12], [-3, -10]]]) repLineaSK(g, ...T(p), ...T(q), 'D', 'ABC'); });
  C.capa(g => { const c = T([7, -29]); repElSK(g, c[0], c[1], 8.5, 7, HIE, { rot: a });
    const br = T([9, -33]); repElSK(g, br[0], br[1], 7.5, 2.4, 'ZZABC', { rot: a + (ex === 'enfado' ? .15 : 0), l: .3 });
    /* los ojos que brillan */
    const E = ex === 'parpadeo' ? ['..', 'oo'] : ex === 'sorpresa' ? ['ZO', 'OO'] : ex === 'aturdido' ? ['o.o', '.O.', 'o.o'] : ex === 'enfado' ? ['.Z', 'oO'] : ['ZO', 'oO'];
    for (const p of [[5, -31], [11, -32]]) { const q = T(p); repElSK(g, q[0] + .5, q[1] + .5, 2.4, 1.9, 'EEEEE', { rim: false, borde: false }); repFilasSK(g, q[0] - (E[0].length > 2 ? 1 : 0), q[1], E); }
    /* la boca de carámbanos */
    const m0 = T([5, -25]), m1 = T([14, -26]);
    if (o.boca || ex === 'sorpresa') { const m = T([9, -25]); repElSK(g, m[0], m[1], 4, 2.4, 'NNNNN', { rim: false, borde: false }); }
    else { repLineaSK(g, ...m0, ...m1, 'N'); repLineaSK(g, m0[0] + 1, m0[1] + 1, m1[0] - 1, m1[1] + 1, 'E'); }
    for (const p of [[7, -24], [12, -25]]) { const q = T(p); repPonSK(g, q[0], q[1], 'Z'); repPonSK(g, q[0] + sa, q[1] + ca, 'A'); } });
  brazo(bN);
  /* el brillo que corre por el cristal (o.brillo = 0…3), el arco del golpe, la escarcha del impacto y las estrellas del mareo */
  const GL = [[-6, -28], [2, -22], [8, -34], [-9, -16]];
  if (o.brillo !== undefined) { const p = T(GL[o.brillo % 4]); repSobreSK(C.out, p[0], p[1], 'Z'); repSobreSK(C.out, p[0] + 1, p[1], 'F'); repSobreSK(C.out, p[0], p[1] + 1, 'F'); }
  if (o.arco) for (let i = 0; i <= 14; i++) { const ang = -1.9 + i * .13, r = 22; const p = [Math.cos(ang) * r + 6 + dx, Math.sin(ang) * r - 16 + b];
    if (repLeeSK(C.out, ...p) === '.') repPonSK(C.out, ...p, i % 3 ? 'f' : 'Z'); if (repLeeSK(C.out, p[0], p[1] + 1) === '.') repPonSK(C.out, p[0], p[1] + 1, 'A'); }
  if (o.escarcha) { const c = T(bN[2]); for (let i = 0; i < 10; i++) { const an = i / 10 * REP_TAU_SK, r = o.escarcha * (3 + (i % 3)); const p = [c[0] + Math.cos(an) * r * 1.6, c[1] + Math.sin(an) * r * .8];
    if (repLeeSK(C.out, ...p) === '.') repPonSK(C.out, ...p, i % 2 ? 'Z' : 'F'); } }
  if (o.estrellas !== undefined) { const c = T([6, -40]); for (let i = 0; i < 3; i++) { const an = o.estrellas * .9 + i * REP_TAU_SK / 3, p = [c[0] + Math.cos(an) * 7, c[1] + Math.sin(an) * 2.5];
    repFilasSK(C.out, Math.round(p[0]) - 1, Math.round(p[1]) - 1, ['.Y.', 'YYY', '.Y.']); } }
  return C.out;
}

/* =====================================================================
   BRUSCA · la cabra: gris, lanuda, con barba, cuernecillos hacia atrás y ojos de pupila horizontal. Siempre masticando.
   Muda y muy expresiva: la mirada fija a cámara es su chiste. ~34 px de alto, 44 de largo.
   Opciones: fase (andar), masca (0…3: la quijada de lado a lado), mira (1: la cabeza de frente, a cámara), papel (0…1), expr.
   ===================================================================== */
const REP_PAL_BRUSCA_SK = { K: REP_K_SK,
  P: [222, 220, 214], A: [190, 188, 184], B: [154, 152, 150], C: [116, 114, 116], D: [82, 80, 86], F: [240, 238, 230], f: [204, 202, 196],
  H: [176, 162, 134], h: [128, 114, 94], j: [84, 74, 64], X: [64, 58, 56], x: [38, 34, 34], Y: [232, 196, 92], y: [172, 132, 52], k: [20, 16, 18],
  N: [74, 62, 68], E: [204, 152, 152], L: [242, 234, 208], l: [200, 186, 152], R: [170, 60, 54] };
function repBruscaSK(o = {}) {
  const C = repCuadroSK(70, 56, 30, 55), PEL = 'PABCD', BAR = 'FFfBC', CUE = 'HHhjj', m = [0, 1, 0, -1][(o.masca || 0) % 4], frente = o.mira === 1;
  const f = o.fase, L = (ph, x0) => { if (f === undefined) return [x0, 0]; const p = repPasoSK(f + ph, 3, 2); return [x0 + p[0], p[1]]; };
  const pata = (cad, pie, lejos) => C.capa(g => { const kn = repEntreSK(cad, pie, .5); repTuboSK(g, [cad, [kn[0] + (lejos ? -1 : 1), kn[1]], pie], [2.4, 1.6, 1.3], lejos ? 'ABCDD' : PEL);
    repFilasSK(g, pie[0] - 1, pie[1] - 1, ['XXx', 'xXx']); });
  const dF = L(.5, 11), dT = L(0, -10), cF = L(0, 7), cT = L(.5, -14);
  pata([11, -16], dF, true); pata([-9, -17], dT, true);
  /* el cuerpo lanudo, el rabo y la tripa clara */
  C.capa(g => { repTuboSK(g, [[-19, -24], [-21, -29]], [1.8, .8], PEL); repElSK(g, -3, -21, 15, 8.5, PEL); repElSK(g, -14, -22, 6, 7.5, PEL); repElSK(g, 8, -22, 7.5, 8, PEL);
    for (let x = -15; x <= 12; x += 2) repPonSK(g, x, -13 + ((x * 3) & 1), 'B'); for (let x = -12; x <= 6; x += 3) repSobreSK(g, x, -15, 'f', 'BC');
    for (const [x, y] of [[-8, -26], [-2, -27], [4, -25], [-11, -20], [0, -19]]) repSobreSK(g, x, y, 'B', 'PA'); });
  pata([7, -16], cF, false); pata([-13, -17], cT, false);
  /* el cuello */
  C.capa(g => { repTuboSK(g, [[7, -23], [13, -32]], [5, 4], PEL); });
  if (!frente) {
    C.capa(g => { repTuboSK(g, [[15, -39], [13, -43], [9, -45]], [1.4, 1, .5], 'hhjjj'); repTuboSK(g, [[12, -36], [7, -34]], [1.6, .6], 'BBCDD'); });
    C.capa(g => { repElSK(g, 14, -35, 5.5, 4.8, PEL); repTuboSK(g, [[15, -34], [20.5, -27.5]], [4, 2.6], PEL);
      repPonSK(g, 21, -28, 'N'); repPonSK(g, 22, -27, 'N'); repPonSK(g, 20, -29, 'D');
      /* el ojo amarillo de pupila horizontal, con su párpado caído (la mirada de cabra) */
      repFilasSK(g, 12, -37, o.expr === 'parpadeo' ? ['DDDD', 'DDDD'] : ['CCCC', 'Ykkk', 'yYYy']); });
    C.capa(g => { repFilasSK(g, 18 + m, -26, ['DDD']); repPolSK(g, [[16 + m, -25], [21 + m, -25], [19 + m * 2, -18], [17 + m, -19]], BAR, { cur: .6 });
      if (o.papel) { const n = Math.max(1, Math.round(o.papel * 6)); for (let i = 0; i < n; i++) { repPonSK(g, 21 + m + i, -26 + Math.round(i * .3), 'L'); repPonSK(g, 21 + m + i, -25 + Math.round(i * .3), i % 2 ? 'l' : 'k'); }
        if (n > 2) repPonSK(g, 21 + m + n - 1, -24 + Math.round(n * .3), 'R'); } });
    C.capa(g => { repTuboSK(g, [[11, -36], [7, -34], [3, -31]], [2, 1.5, .6], PEL); repLineaSK(g, 9, -35, 5, -33, 'E'); });
    C.capa(g => { repTuboSK(g, [[14, -39], [11, -44], [6, -46], [4, -44]], [1.7, 1.3, .8, .5], CUE); repPonSK(g, 11, -43, 'h'); repPonSK(g, 8, -45, 'h'); });
  } else {
    /* de frente, a cámara: los dos ojos fijos y la quijada que va y viene */
    C.capa(g => { repTuboSK(g, [[11, -39], [8, -44], [5, -44]], [1.6, 1, .5], CUE); repTuboSK(g, [[19, -39], [22, -44], [25, -44]], [1.6, 1, .5], CUE); });
    C.capa(g => { repTuboSK(g, [[11, -36], [5, -35]], [2, .6], PEL); repTuboSK(g, [[19, -36], [25, -35]], [2, .6], PEL); repPonSK(g, 8, -35, 'E'); repPonSK(g, 22, -35, 'E'); });
    C.capa(g => { repElSK(g, 15, -35, 6.5, 6, PEL); repElSK(g, 15, -29, 4, 5, PEL);
      repFilasSK(g, 10, -37, o.expr === 'parpadeo' ? ['DDD', 'DDD'] : ['CCC', 'kkk', 'YYy']); repFilasSK(g, 18, -37, o.expr === 'parpadeo' ? ['DDD', 'DDD'] : ['CCC', 'kkk', 'yYY']);
      repFilasSK(g, 14, -27, ['N.N']); });
    C.capa(g => { repFilasSK(g, 13 + m, -25, ['DDDD']); repPolSK(g, [[12 + m, -24], [18 + m, -24], [16 + m * 2, -17], [14 + m * 2, -17]], BAR, { cur: .6 });
      if (o.papel) { const n = Math.max(1, Math.round(o.papel * 6)); for (let i = 0; i < n; i++) { repPonSK(g, 17 + m + i, -25, 'L'); repPonSK(g, 17 + m + i, -24, i % 2 ? 'l' : 'k'); } } });
  }
  return C.out;
}

/* =====================================================================
   GRÍMR · la máscara sola, encendida (para su bocadillo). Óvalo blanco con la grieta de éter, las cuencas de ámbar
   que arden y las runas de la frente; halo de ámbar alrededor. o.apagada: sin luz.
   ===================================================================== */
const REP_PAL_GRIMR_SK = { K: REP_K_SK, M: [242, 240, 234], m: [200, 200, 204], n: [152, 152, 162], R: [210, 112, 32], G: [255, 240, 172], O: [252, 182, 60],
  u: [226, 150, 60], E: [18, 12, 30], q: [178, 160, 255], e: [84, 52, 150], a: [252, 182, 60, 120], b: [252, 150, 40, 56], d: [60, 40, 30] };
const REP_GRIMR_SK = [
  '.......MMMMMM.......',
  '.....MMMMMMMMMM.....',
  '....MMMMMMMMMMEMM...',
  '...MMMMuMuMMuMMEMM..',
  '..MMMMMMMMMMMMMMEM..',
  '..MMMMMMMMMMMMMMMEM.',
  '.MMnnnnMMMMMMnnnnMm.',
  '.MnRRRRnMMMMnRRRRnm.',
  '.MRGOOORMMMMROOOGRm.',
  '.MRGGOORMMMMROOGGRm.',
  '.MRROORRMMMMRROORRm.',
  '.MnRRRRnMMnMnRRRRnm.',
  '.mMnnnnMMMnMMnnnnmm.',
  '.mMMMMMMMMnMMMMMMEm.',
  '..mMMMMMMMMMMMMMEm..',
  '..mMMMMMMMMMMMMEqm..',
  '..mmMMMMnnnMMMEmm...',
  '...mmMMMMMMMMEmm....',
  '....mmMMMMMMEmm.....',
  '.....mmmMMMEmm......',
  '......mmmmEmm.......',
  '........mmmm........'];
function repGrimrSK(o = {}) {
  const w = REP_GRIMR_SK[0].length + 6, h = REP_GRIMR_SK.length + 6, g = repRejSK(w, h, 0, 0);
  REP_GRIMR_SK.forEach((r, j) => { for (let i = 0; i < r.length; i++) { let c = r[i]; if (c === '.') continue; if (o.apagada && 'GOu'.includes(c)) c = c === 'u' ? 'm' : 'd'; g[j + 3][i + 3] = c; } });
  let out = repContornoSK(g); if (o.apagada) return out;
  out = repContornoSK(out, 'a'); out = repContornoSK(out, 'b'); return out;
}

/* =====================================================================
   LAS FICHAS DEL REPARTO (ELENCO) y SUS ANIMACIONES
   Cada ficha: frame(o) acepta o.anim + o.i (cuadro de REP_ANIM_SK[id][anim]) o las opciones sueltas; suelo = la fila del
   suelo; cab = alto de la cabeza en px (para POS y los bocadillos); sombraW = ancho de la sombra.
   ===================================================================== */
const REP_ANIM_SK = {}, REP_ANIM_T_SK = {}, REP_AVANCE_SK = {}, REP_UNA_SK = {};
function repDesdeAnimSK(id, o, fn) { if (!o.anim) return fn(o); const T = REP_ANIM_SK[id], L = T[o.anim] || T.reposo, i = o.i || 0, f = { ...L[((i % L.length) + L.length) % L.length], ...o };
  delete f.anim; delete f.i; return fn(f); }
const repN8 = (n, f) => Array.from({ length: n }, (_, i) => f(i, n));
/* Brann */
REP_ANIM_SK.brann = {
  reposo: [{ capa: 0 }, { capa: .25 }, { capa: .5, dy: -1 }, { capa: .75, dy: -1, expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, capa: i / 8, vuelo: .35, dy: [0, 1, 1, 0, 0, 1, 1, 0][i] })),
  apunta: repN8(4, i => ({ pose: 'apunta', lapiz: [0, 3, 6, 3][i], capa: i / 4, hy: 2, expr0: 'abajo', lengua: i === 1 || i === 2 })),
  senala: [{ pose: 'senala', alza: .4, capa: .2 }, { pose: 'senala', alza: 1, dy: -1, capa: .4 }, { pose: 'senala', alza: 1, capa: .6 }],
  mira: [{ capa: 0, expr0: 'serio' }, { capa: .3, expr0: 'serio', vuelve: 1 }, { capa: .6, expr0: 'serio', vuelve: 1 }, { capa: .8, expr0: 'serio' }] };
REP_ANIM_T_SK.brann = { reposo: .45, andar: .13, apunta: .16, senala: .14, mira: .6 };
REP_AVANCE_SK.brann = { andar: 3.5 }; REP_UNA_SK.brann = ['senala', 'mira'];
/* el ogro */
REP_ANIM_SK.ogro = {
  reposo: [{}, {}, { dy: -1 }, { dy: -1, expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dx: Math.round(Math.sin(i / 8 * REP_TAU_SK)), dy: [0, 1, 1, 0, 0, 1, 1, 0][i] })),
  hurra: [{ pose: 'hurra', alza: .5, boca: 1, expr0: 'contento' }, { pose: 'hurra', alza: 1, dy: -3, boca: 1, expr0: 'contento' }, { pose: 'hurra', alza: 1, dy: -2, boca: 1, expr0: 'contento' }, { pose: 'hurra', alza: .8, boca: 1, expr0: 'contento' }] };
REP_ANIM_T_SK.ogro = { reposo: .5, andar: .12, hurra: .12 };
REP_AVANCE_SK.ogro = { andar: 2.5 };
/* los trasgos */
const REP_ANIM_TRASGO_SK = {
  reposo: [{}, { oreja: 1 }, {}, { expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dy: [0, -1, 0, 0, 0, -1, 0, 0][i] })),
  hurra: [{ pose: 'hurra', alza: .6, boca: 1, expr0: 'alegre' }, { pose: 'hurra', alza: 1, dy: -3, boca: 1, expr0: 'alegre', oreja: 1 }, { pose: 'hurra', alza: 1, dy: -4, boca: 1, expr0: 'alegre' }, { pose: 'hurra', alza: .9, dy: -1, boca: 1, expr0: 'alegre' }],
  arrastra: repN8(8, i => ({ pose: 'arrastra', fase: i / 8, dy: [0, 1, 0, 0, 0, 1, 0, 0][i], expr0: 'esfuerzo', sudor: i % 4 === 0 ? 0 : 0 })) };
for (const id of ['trasgo1', 'trasgo2', 'trasgo3']) { REP_ANIM_SK[id] = REP_ANIM_TRASGO_SK; REP_ANIM_T_SK[id] = { reposo: .4, andar: .09, hurra: .11, arrastra: .13 }; REP_AVANCE_SK[id] = { andar: 2, arrastra: 1.5 }; }
/* Pim */
REP_ANIM_SK.pim = {
  reposo: [{ tiembla: 1 }, { tiembla: 2, sudor: 1 }, { tiembla: 1, sudor: 2 }, { tiembla: 2, expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dy: [0, -1, 0, 0, 0, -1, 0, 0][i] })),
  correr: repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: [0, -2, -1, 0, -2, -1][i], sudor: i % 3 })),
  atrapado: [{ atrapado: 1, brazo: 0 }, { atrapado: 1, brazo: 1 }, { atrapado: 1, brazo: 2, boca: 1 }, { atrapado: 1, brazo: 3 }],
  hurra: REP_ANIM_TRASGO_SK.hurra,
  mira: [{ vuelve: 1, tiembla: 1 }, { vuelve: 1, tiembla: 2, sudor: 1 }] };
REP_ANIM_T_SK.pim = { reposo: .09, andar: .09, correr: .06, atrapado: .22, hurra: .11, mira: .12 };
REP_AVANCE_SK.pim = { andar: 1.76, correr: 2.93 };
/* el Escarchero (piv para caer: el talón de atrás) */
const REP_CAE_SK = [-8, 0];
REP_ANIM_SK.escarchero = {
  reposo: [{ brillo: 0 }, { dy: 1, brillo: 1 }, { dy: 1, brillo: 2 }, { brillo: 3, expr0: 'parpadeo' }],
  andar: repN8(6, i => ({ fase: i / 6, rot: Math.sin(i / 6 * REP_TAU_SK) * .06, dy: [0, -1, 0, 0, -1, 0][i], brillo: i % 4 })),
  atacar: [
    { rot: -.12, expr0: 'enfado', bN: [[-9, -24], [-15, -34], [-9, -44]], bF: [[10, -25], [7, -36], [1, -46]] },
    { rot: .18, expr0: 'enfado', boca: 1, arco: 1, bN: [[-9, -24], [2, -22], [15, -14]], bF: [[10, -25], [18, -24], [22, -12]] },
    { rot: .22, expr0: 'enfado', boca: 1, escarcha: 1, bN: [[-9, -24], [5, -16], [17, -6]], bF: [[10, -25], [19, -18], [23, -5]] },
    { rot: .08, expr0: 'enfado', escarcha: 1.6, bN: [[-9, -24], [-4, -15], [6, -8]], bF: [[10, -25], [16, -17], [17, -8]] }],
  resbalar: [
    { rot: -.22, dy: -1, expr0: 'sorpresa', aN: [8, -4], aF: [-6, -4], bN: [[-9, -24], [-16, -32], [-14, -40]], bF: [[10, -25], [19, -32], [24, -38]] },
    { rot: -.32, dy: -2, expr0: 'sorpresa', aN: [12, -6], aF: [-7, -4], bN: [[-9, -24], [-18, -26], [-24, -30]], bF: [[10, -25], [18, -36], [14, -44]] },
    { rot: -.26, dy: -1, expr0: 'sorpresa', aN: [9, -5], aF: [-6, -4], bN: [[-9, -24], [-14, -34], [-6, -42]], bF: [[10, -25], [20, -28], [27, -30]] },
    { rot: -.36, dy: -2, expr0: 'sorpresa', aN: [13, -7], aF: [-8, -4], bN: [[-9, -24], [-19, -28], [-22, -36]], bF: [[10, -25], [17, -34], [21, -42]] }],
  caer: [
    { rot: -.5, piv: REP_CAE_SK, dy: 0, expr0: 'sorpresa', aN: [10, -6], bN: [[-9, -24], [-16, -30], [-20, -38]], bF: [[10, -25], [18, -34], [20, -42]] },
    { rot: -1.0, piv: REP_CAE_SK, dy: -3, expr0: 'sorpresa', aN: [10, -8], aF: [4, -6], bN: [[-9, -24], [-14, -34], [-12, -42]], bF: [[10, -25], [16, -36], [14, -44]] },
    { rot: -1.45, piv: REP_CAE_SK, dy: -6, expr0: 'aturdido', aN: [8, -8], aF: [3, -7], bN: [[-9, -24], [-8, -34], [-4, -40]], bF: [[10, -25], [14, -34], [12, -40]], estrellas: 0 },
    { rot: -1.57, piv: REP_CAE_SK, dy: -7, expr0: 'aturdido', aN: [7, -7], aF: [2, -6], bN: [[-9, -24], [-6, -32], [-2, -36]], bF: [[10, -25], [12, -32], [10, -37]], estrellas: 1 }],
  tendido: [0, 1, 2, 3, 4, 5].map(i => ({ rot: -1.57, piv: REP_CAE_SK, dy: -7, expr0: 'aturdido', aN: [7, -7], aF: [2, -6], bN: [[-9, -24], [-6, -32], [-2, -36]], bF: [[10, -25], [12, -32], [10, -37]], estrellas: i })) };
REP_ANIM_T_SK.escarchero = { reposo: .4, andar: .12, atacar: .11, resbalar: .1, caer: .13, tendido: .12 };
REP_AVANCE_SK.escarchero = { andar: 2 }; REP_UNA_SK.escarchero = ['atacar', 'caer'];
/* Brusca */
REP_ANIM_SK.brusca = {
  reposo: [{ masca: 0 }, { masca: 1 }, { masca: 2 }, { masca: 3 }, { masca: 0 }, { masca: 1 }, { masca: 2, expr: 'parpadeo' }, { masca: 3 }],
  mirar: [{ mira: 1, masca: 0 }, { mira: 1, masca: 1 }, { mira: 1, masca: 2 }, { mira: 1, masca: 3 }],
  andar: repN8(8, i => ({ fase: i / 8, masca: i % 4 })) };
REP_ANIM_SK.brusca.masticar = REP_ANIM_SK.brusca.reposo;
REP_ANIM_T_SK.brusca = { reposo: .16, masticar: .16, mirar: .2, andar: .1 };
REP_AVANCE_SK.brusca = { andar: 1.5 };
/* =====================================================================
   BRUSCA · capítulo 4 (bajo el agua y en el Registro). Otro dibujo de la misma cabra, con la cabeza articulada: repBruscaSK
   no se toca (los cuadros de los capítulos 1 a 3 salen iguales). Entra por las animaciones nuevas (cuadros con pose4):
     hundirse (8, bucle)   de pie, masticando, la barba y las orejas flotando, burbujas por la nariz
     comeNumero (10, una)  el papelito del turno le asoma de la boca y se acorta; al final ya no está
     traga (6, una)        alza el hocico, cierra el ojo y el bulto le baja por el cuello
     muerdeSoga (5, una)   estira el cuello hacia la soga que cuelga, abre la boca y la muerde
     tiraSoga (8, una)     con la soga entre los dientes: toma impulso y tira hacia abajo y atrás, reculando; aguanta
     ofendida (4, bucle)   de frente, a cámara, SIN masticar, los ojos entornados (un parpadeo lento de desdén)
     pasta (8, bucle)      arranca algas del suelo y las mastica con un manojo colgando de la boca
   Opciones de cuadro: cab [dx, dy] (la cabeza), giro (rad; negativo = hocico arriba), masca, abre (0…2), aprieta, expr,
   recula (0…1), dy, fase, ondea (0…1: la fase del vaivén del agua), burb (0…1), numero (0…1 = comido), bulto (0…1),
   soga (1 + sogaDir [dx, dy] hacia donde sube), alga (1: un manojo colgando de la boca), agua (0: sin flotar).
   Por monstruoSK pasan además agua y alga (REP_EXTRA_SK). El cuadro lleva g.boca = [x, y] (px desde el punto entre las
   patas, y negativa hacia arriba): donde agarra la soga; monstruoSK lo devuelve en el mundo como R.boca.
   La soga: la escena la pinta desde arriba hasta R.boca (color [200,174,124], sombra [138,110,76], 2 px de la rejilla
   de Brusca); el cabo que le asoma por debajo de la boca lo pinta el cuadro.
   ===================================================================== */
Object.assign(REP_PAL_BRUSCA_SK, { o: [150, 214, 236, 215], O: [244, 252, 255], g: [112, 168, 120], G: [58, 112, 90], S: [200, 174, 124], s: [138, 110, 76] });
const REP_BRUSCA_SOGA_SK = [27.7, -50.8];
function repBrusca4SK(o = {}) {
  const PEL = 'PABCD', BAR = 'FFfBC', CUE = 'HHhjj', m = [0, 1, 0, -1][(o.masca || 0) % 4];
  const ag = o.agua === undefined ? 1 : +o.agua, w = (o.ondea || 0) * REP_TAU_SK, sw = Math.sin(w), sw2 = Math.sin(w + 1.4);
  if (o.pose4 === 'ofendida') {
    /* de frente, quieta: la base de siempre y, encima, los párpados a media asta y las cejas */
    const g = repBruscaSK({ mira: 1, masca: 0 }), h = repRejSK(g[0].length, g.length, g.ox, g.oy), cer = o.expr === 'parpadeo';
    repFilasSK(h, 10, -37, cer ? ['DDD', 'DDD', 'kkk'] : ['DDD', 'CCC', 'kkY']); repFilasSK(h, 18, -37, cer ? ['DDD', 'DDD', 'kkk'] : ['DDD', 'CCC', 'Ykk']);
    repFilasSK(h, 9, -38, ['k', '.k']); repFilasSK(h, 20, -38, ['.k', 'k']);
    if (o.alga) { for (let j = 0; j < 9; j++) { repPonSK(h, 17 + Math.round(Math.sin(j * .8 + w) * (ag ? 1 : .3)), -24 + j, j % 3 ? 'g' : 'G'); if (j < 6) repPonSK(h, 13 + Math.round(Math.sin(j * .9 + w + 2) * (ag ? 1 : .3)), -24 + j, j % 2 ? 'G' : 'g'); } }
    repEstampaSK(g, h); return g; }
  const C = repCuadroSK(70, 56, 30, 55), b = o.dy || 0, rc = o.recula || 0;
  const f = o.fase, L = (ph, x0) => { if (f === undefined) return [x0, 0]; const p = repPasoSK(f + ph, 3, 2); return [x0 + p[0], p[1]]; };
  const pata = (cad, pie, lejos) => C.capa(g => { if (o.echada) { const d = cad[0] > bx ? 5 : 4; repTuboSK(g, [[cad[0], -4], [cad[0] + d, -2.5]], [2, 1.5], lejos ? 'ABCDD' : PEL); repFilasSK(g, cad[0] + d, -4, ['Xx', 'xX']); return; }
    const kn = repEntreSK(cad, pie, .5); repTuboSK(g, [cad, [kn[0] + (lejos ? -1 : 1), kn[1]], pie], [2.4, 1.6, 1.3], lejos ? 'ABCDD' : PEL);
    repFilasSK(g, pie[0] - 1, pie[1] - 1, ['XXx', 'xXx']); });
  const bx = -Math.round(rc * 2), by = Math.round(rc * 2) + b, e = Math.round(rc * 2);
  const jn = 1 - .6 * (o.junta || 0), dF = L(.5, (11 + e) * jn), dT = L(0, (-10 - e) * jn), cF = L(0, (7 + e) * jn), cT = L(.5, (-14 - e) * jn);
  pata([11 + bx, -16 + by], dF, true); pata([-9 + bx, -17 + by], dT, true);
  /* el cuerpo lanudo, el rabo (que flota) y la tripa clara */
  C.capa(g => { if (ag) repTuboSK(g, [[-19 + bx, -24 + by], [-22 + bx, -28 + by], [-21.5 + bx + sw * 1.4, -32 + by]], [1.8, 1.2, .7], PEL); else repTuboSK(g, [[-19 + bx, -24 + by], [-21 + bx, -29 + by]], [1.8, .8], PEL);
    repElSK(g, -3 + bx, -21 + by, 15, 8.5, PEL, { rot: rc * .1 }); repElSK(g, -14 + bx, -22 + by + Math.round(rc), 6, 7.5, PEL); repElSK(g, 8 + bx, -22 + by, 7.5, 8, PEL);
    for (let x = -15; x <= 12; x += 2) repPonSK(g, x + bx, -13 + by + ((x * 3) & 1), 'B'); for (let x = -12; x <= 6; x += 3) repSobreSK(g, x + bx, -15 + by, 'f', 'BC');
    for (const [x, y] of [[-8, -26], [-2, -27], [4, -25], [-11, -20], [0, -19]]) repSobreSK(g, x + bx, y + by, 'B', 'PA'); });
  pata([7 + bx, -16 + by], cF, false); pata([-13 + bx, -17 + by], cT, false);
  /* la cabeza: todo gira alrededor del cráneo */
  const S0 = [14, -35], cab = o.cab || [0, 0], S = [S0[0] + cab[0], S0[1] + cab[1]], a = o.giro || 0;
  const rot = (p, k = 1) => { const ca = Math.cos(a * k), sa = Math.sin(a * k), x = p[0] - S0[0], y = p[1] - S0[1]; return [S[0] + x * ca - y * sa, S[1] + x * sa + y * ca]; };
  const Tr = p => rot(p), TP = P => P.map(Tr);
  const nB = [7 + bx, -23 + by], nT = rot([13, -32], .45);
  C.capa(g => { const mid = repEntreSK(nB, nT, .5); repTuboSK(g, [nB, [mid[0] + (cab[1] > 8 ? 1.5 : 0), mid[1]], nT], [5, 4.5, 4], PEL); });
  if (o.bulto !== undefined) C.capa(g => { const p = repEntreSK(nT, nB, repClampSK(o.bulto)); repElSK(g, p[0] + 1.5, p[1] + .5, 2.6, 2.2, PEL, { l: .3 }); });
  /* el cuerno y la oreja de lejos */
  C.capa(g => { repTuboSK(g, TP([[15, -39], [13, -43], [9, -45]]), [1.4, 1, .5], 'hhjjj'); repTuboSK(g, TP(ag ? [[12, -36], [8, -36.5]] : [[12, -36], [7, -34]]), [1.6, .6], 'BBCDD'); });
  /* la soga que muerde: por detrás del hocico hacia arriba, y el cabo que cuelga */
  const Mo = Tr([20.5 + (o.abre ? .5 : 0), -26]); let boca = null;
  if (o.soga) { const d = o.sogaDir || [0, -1], n = Math.hypot(d[0], d[1]) || 1, ux = d[0] / n, uy = d[1] / n; boca = [Mo[0] + ux * 6, Mo[1] + uy * 6];
    C.capa(g => { for (let i = 0; i <= 12; i++) { const x = Mo[0] + ux * i * .5, y = Mo[1] + uy * i * .5; repPonSK(g, x, y, i % 3 ? 'S' : 's'); repPonSK(g, x + 1, y, i % 3 === 1 ? 's' : 'S'); }
      for (let j = 0; j < 6; j++) { const x = Mo[0] + .5 + Math.sin(j * .7 + w) * (ag ? .8 : 0), y = Mo[1] + 1 + j; repPonSK(g, x, y, j % 3 ? 'S' : 's'); if (j < 5) repPonSK(g, x + 1, y, j % 3 === 1 ? 's' : 'S'); }
      repPonSK(g, Mo[0] - .5 + sw, Mo[1] + 7, 's'); repPonSK(g, Mo[0] + 2 + sw, Mo[1] + 7, 'S'); }); }
  /* el cráneo, el hocico, la nariz y el ojo */
  C.capa(g => { repElSK(g, S[0], S[1], 5.5, 4.8, PEL); repTuboSK(g, TP([[15, -34], [20.5, -27.5]]), [4, 2.6], PEL);
    const n1 = Tr([21, -28]), n2 = Tr([22, -27]), n3 = Tr([20, -29]); repPonSK(g, n1[0], n1[1], 'N'); repPonSK(g, n2[0], n2[1], 'N'); repPonSK(g, n3[0], n3[1], 'D');
    const ey = Tr([13.5, -36]); repFilasSK(g, Math.round(ey[0] - 1.5), Math.round(ey[1] - 1), o.expr === 'fijo' ? ['kkkk', 'YYkY', 'YYkY', 'kyyk'] : o.expr === 'asco' ? ['kkAA', 'AAkk', 'kkAA'] : o.expr === 'parpadeo' ? ['DDDD', 'DDDD'] : o.aprieta ? ['DDDD', 'kkkk'] : ['CCCC', 'Ykkk', 'yYYy']);
    if (o.expr === 'asco') { const q = Tr([17, -31]); repFilasSK(g, Math.round(q[0]), Math.round(q[1]), ['gG', 'Gg']); }
    if (o.expr === 'mala') { /* capítulo 6: la mala cara (el ceño bajo, el ojo entornado y de reojo) */ repFilasSK(g, Math.round(ey[0] - 1.5), Math.round(ey[1] - 2), ['kk..', 'CCkk', 'CCCk', 'Ykky']); } });
  /* la quijada (que se abre), la barba (que cuelga o flota) y lo que lleve en la boca */
  C.capa(g => { const ab = o.abre || 0, J = Tr([19 - ab * .5, -26 + ab]); J[0] += m;
    if (ab) { const q = Tr([19.5, -26.5 + ab * .5]); repPonSK(g, q[0], q[1], 'N'); repPonSK(g, q[0] + 1, q[1], 'N'); const d = Tr([21, -26.6]); repPonSK(g, d[0], d[1], 'F'); }
    repFilasSK(g, Math.round(J[0]) - 1, Math.round(J[1]), ['DDD']);
    const x0 = Math.round(J[0]), y0 = Math.round(J[1]) + 1, suelo = y0 + 7 > 0, lar = suelo ? Math.max(2, -y0) : ag ? 6 : 7, dx = ag && !suelo ? sw * 1.5 - .8 : 0;
    repPolSK(g, [[x0 - 3, y0], [x0 + 2, y0], [x0 + m + dx + (suelo ? 2 : 0), y0 + lar], [x0 - 2 + dx + (suelo ? 1 : 0), y0 + lar - 1]], BAR, { cur: .6 });
    if (o.lengua) { /* capítulo 5: la lengua (1 asoma · 2 el lametón, larga y hacia arriba · 3 colgando, de asco) */
      const L3 = o.lengua === 3, t0 = Tr([21.5, -26.3]), n = o.lengua === 2 ? 7 : L3 ? 7 : 2, ux = L3 ? .1 : .8, uy = L3 ? 1 : -.6, wv = o.lenguaW || 0;
      for (let i = 0; i < n; i++) { const x = t0[0] + ux * i + (L3 && i > 2 ? wv : 0), y = t0[1] + uy * i; repPonSK(g, x, y, i < 2 ? 'R' : 'E'); if (o.lengua !== 1 && i < n - 1) repPonSK(g, x + (L3 ? 1 : 0), y + (L3 ? 0 : 1), i < 1 ? 'R' : 'E'); } }
    if (o.etq !== undefined && o.etq < 1) { /* capítulo 5: la etiqueta que arranca, de lado en la boca, que se acorta al masticar */
      const k = repClampSK(o.etq), n = Math.max(2, Math.round(8 * (1 - k))), px = Math.round(Mo[0]) + m, py = Math.round(Mo[1]) - 2, R = ['LLLLLLLl', 'LkLkkLLl', 'LLkLkLLl', 'Llllllll'];
      R.forEach((r, j) => { for (let i = 0; i < n; i++) repPonSK(g, px + i, py + j + (k > .3 && i === n - 1 ? 1 : 0), r[8 - n + i]); }); }
    if (o.numero !== undefined && o.numero < 1) { /* el papelito del turno: entra por el lado de la boca y se acorta */
      const k = repClampSK(o.numero), n = Math.max(2, Math.round(9 * (1 - k))), px = Math.round(Mo[0]) + m, py = Math.round(Mo[1]) - 3, R = ['LLLLLLLLl', 'LkkLkLkkl', 'LLLLLLLLl', 'LRRRRRLLl', 'Lllllllll'];
      R.forEach((r, j) => { for (let i = 0; i < n; i++) repPonSK(g, px + i, py + j + (k > .3 && i === n - 1 ? 1 : 0), r[9 - n + i]); }); }
    if (o.alga) for (let j = 0; j < (o.alga === 2 ? 4 : 9); j++) { const s = ag ? 1 : .3; repPonSK(g, Mo[0] + Math.sin(j * .8 + w) * s + m, Mo[1] + 1 + j, j % 3 ? 'g' : 'G'); if (j < 6) repPonSK(g, Mo[0] - 2 + Math.sin(j * .9 + w + 2) * s + m, Mo[1] + 1 + j, j % 2 ? 'G' : 'g'); if (j > 1 && j < 5) repPonSK(g, Mo[0] + 2 + Math.sin(j + w + 4) * s + m, Mo[1] + j, 'g'); } });
  /* la oreja de cerca (flota hacia arriba) y el cuerno de cerca */
  C.capa(g => { const P = TP(ag ? [[11, -36], [7, -36.5], [3.5, -37 + sw2 * 1.2]] : [[11, -36], [7, -34], [3, -31]]); repTuboSK(g, P, [2, 1.5, .6], PEL); const e0 = repEntreSK(P[0], P[1], .5), e1 = repEntreSK(P[1], P[2], .5); repLineaSK(g, e0[0], e0[1], e1[0], e1[1], 'E'); });
  C.capa(g => { repTuboSK(g, TP([[14, -39], [11, -44], [6, -46], [4, -44]]), [1.7, 1.3, .8, .5], CUE); const h1 = Tr([11, -43]), h2 = Tr([8, -45]); repPonSK(g, h1[0], h1[1], 'h'); repPonSK(g, h2[0], h2[1], 'h'); });
  /* las burbujas de la nariz: suben en fila, sin contorno */
  if (o.burb !== undefined) C.capa(g => { const N = Tr([23, -28]); for (let i = 0; i < 3; i++) { const u = ((o.burb + i / 3) % 1 + 1) % 1, y = N[1] - 1 - u * (N[1] + 52), x = N[0] + 1 + Math.sin(u * 8 + i * 2) * 1.6 + u * 2;
    if (u < .22) repPonSK(g, x, y, 'o'); else if (u < .9) { repFilasSK(g, Math.round(x), Math.round(y), i === 1 ? ['oO', 'oo'] : ['.o.', 'oOo', '.o.']); } else repPonSK(g, x, y, 'O'); } }, null, null);
  /* capítulo 5: las estrellas del topetazo y el polvo de la carrerilla (sin contorno); la boca y la testuz, para anclar */
  if (o.golpe) C.capa(g => { const p = Tr([21, -37]); for (const [a, b2] of o.golpe > 1 ? [[4, -3], [6, 1], [2, 4], [7, -6]] : [[3, -1], [5, 3], [1, -4]]) { repFilasSK(g, Math.round(p[0] + a) - 1, Math.round(p[1] + b2) - 1, ['.Y.', 'YFY', '.Y.']); } }, null, null);
  if (o.frio) C.capa(g => { for (const [a, b2] of [[-9, -9], [-1, -14], [9, -11], [12, -2]]) repFilasSK(g, Math.round(S[0] + a), Math.round(S[1] + b2), o.frio > 1 ? ['F.', '.F', 'F.'] : ['.F', 'F.', '.F']); }, null, null);
  if (o.polvo !== undefined) C.capa(g => { for (let i = 0; i < 3; i++) { const u = ((o.polvo + i / 3) % 1 + 1) % 1, x = -18 + bx - u * 9 - i * 2, y = -2 - u * 5 - (i % 2); repFilasSK(g, Math.round(x), Math.round(y), u < .5 ? ['.f.', 'fAf', '.f.'] : ['f.', '.f']); } }, null, null);
  if (o.lana || o.parte !== undefined || o.servilleta !== undefined || o.tiraP || o.olfato !== undefined || o.gorro) repBrusca6SK(C, o, Tr, Mo, m);
  if (boca) C.out.boca = boca; else if (o.pose4 === 'c5') C.out.boca = [Mo[0] + 1, Mo[1]];
  if (o.pose4 === 'c5') C.out.testa = Tr([19, -35]);
  return C.out;
}
const REP_CAP4_SK = { brusca: ['hundirse', 'comeNumero', 'traga', 'muerdeSoga', 'tiraSoga', 'ofendida', 'pasta'] };
Object.assign(REP_ANIM_SK.brusca, {
  hundirse: repN8(8, i => ({ pose4: 'hundirse', masca: i % 4, ondea: i / 8, burb: i / 8, ...(i === 6 ? { expr: 'parpadeo' } : {}) })),
  comeNumero: [0, .1, .22, .36, .5, .64, .78, .9, 1, 1].map((k, i) => ({ pose4: 'come', masca: i % 4, ondea: i / 10, numero: k })),
  traga: [{ cab: [0, -1], giro: -.2, expr: 'parpadeo' }, { cab: [0, -2], giro: -.4, aprieta: 1, bulto: .05 }, { cab: [0, -2], giro: -.4, aprieta: 1, bulto: .45 }, { cab: [0, -1], giro: -.2, aprieta: 1, bulto: .9 }, { masca: 0, expr: 'parpadeo' }, { masca: 1 }]
    .map((q, i) => ({ pose4: 'traga', ondea: i / 6, ...q })),
  muerdeSoga: [{ cab: [1, -2], giro: -.4 }, { cab: [2, -5], giro: -.85, abre: 1 }, { cab: [3, -7], giro: -1.2, abre: 2 }, { cab: [3, -7], giro: -1.2, soga: 1, aprieta: 1 }, { cab: [3, -7], giro: -1.2, soga: 1 }]
    .map((q, i) => ({ pose4: 'muerde', ondea: i / 5, ...q })),
  tiraSoga: [{ cab: [3, -7], giro: -1.2, sogaDir: [0, -1] }, { cab: [3, -8], giro: -1.3, recula: .2, sogaDir: [0, -1] }, { cab: [2, -4], giro: -.95, recula: .6, aprieta: 1, sogaDir: [.25, -1] }, { cab: [0, 1], giro: -.6, recula: 1, aprieta: 1, sogaDir: [.5, -1] },
    { cab: [-1, 3], giro: -.5, recula: 1, dy: 1, aprieta: 1, sogaDir: [.6, -1] }, { cab: [-1, 2], giro: -.5, recula: 1, aprieta: 1, sogaDir: [.6, -1] }, { cab: [-1, 3], giro: -.5, recula: 1, dy: 1, aprieta: 1, sogaDir: [.6, -1] }, { cab: [-1, 3], giro: -.5, recula: 1, sogaDir: [.6, -1] }]
    .map((q, i) => ({ pose4: 'tira', soga: 1, ondea: i / 8, ...q })),
  ofendida: [{}, {}, { expr: 'parpadeo' }, {}].map((q, i) => ({ pose4: 'ofendida', ondea: i / 4, ...q })),
  pasta: [{ cab: [4, 23], giro: .1, abre: 1, alga: 2 }, { cab: [4, 23], giro: .1, alga: 2, aprieta: 1 }, { cab: [4, 21], giro: 0, alga: 2, aprieta: 1 }, { cab: [3, 16], giro: -.15, alga: 1 },
    { cab: [3, 14], giro: -.2, alga: 1, masca: 1 }, { cab: [3, 14], giro: -.2, alga: 1, masca: 2 }, { cab: [3, 14], giro: -.2, alga: 1, masca: 3, expr: 'parpadeo' }, { cab: [3, 18], giro: -.05, alga: 1, masca: 0 }]
    .map((q, i) => ({ pose4: 'pasta', ondea: i / 8, ...q })) });
Object.assign(REP_ANIM_T_SK.brusca, { hundirse: .16, comeNumero: .15, traga: .15, muerdeSoga: .12, tiraSoga: .1, ofendida: .5, pasta: .18 });
REP_UNA_SK.brusca = (REP_UNA_SK.brusca || []).concat(['comeNumero', 'traga', 'muerdeSoga', 'tiraSoga']);
/* =====================================================================
   BRUSCA · capítulo 5 (el almacén, en seco). Los cuadros llevan pose4: 'c5' y agua: 0 (repBrusca4SK); opciones nuevas de cuadro: junta (0…1: las cuatro
   patas juntas, de cabra subida a algo), echada (tumbada con las patas recogidas; con dy: 11), expr 'fijo' | 'asco', lengua (1 · 2 · 3) + lenguaW, frio (1 · 2), etq (0…1 comida),
   golpe (1 · 2: estrellas), polvo (fase). monstruoSK devuelve R.boca (el hocico) y R.testa (la testuz, con lo que empuja y se apoya).
     comeEtiqueta (10, una)      estira el cuello hacia arriba (una balda, una frente), la arranca (cuadro 3: R.boca) y se la come
     comeEtiquetaBaja (10, una)  lo mismo hacia abajo (la de una caja)
     estira (5, una)             el cuello hacia un papel que tiene delante, olisqueando
     digna (4, bucle)            el hocico alto, el ojo entornado, sin masticar
     subida (8, bucle)           subida a una balda, las cuatro patas juntas, mirando abajo y masticando
     masticaMira (8, bucle)      mastica despacio sin parpadear, mirando fijamente
     lameton (8, una) + asco (4, bucle)   el lametón de prueba (cuadros 2…4: R.boca) y la CARA DE ASCO (la lengua colgando, el ojo apretado, la mejilla verde, un escalofrío)
     carrerilla (6, bucle)       recula, baja los cuernos y escarba · embiste (8, bucle, avanza) · topetazo (6, una)
     empuja (8, bucle, avanza)   a saltos por la balda, empujando con la testuz
     echa (4, una) · levanta (5, una)   se tumba con las patas recogidas y se levanta
     apoyaHombro (6, una) + duermeHombro (4, bucle)   se tumba al lado de SKI sentado y le pone el hocico en el hombro (R.boca a unas 16 celdas, 42 cm, sobre el asiento; va DETRÁS de él, z + 2, a su izquierda y mirándole)
     apoyaPierna (4, una) + duermePierna (4, bucle) + gusto (4, bucle)   de pie, la testuz contra su pierna (R.testa); gusto: mientras él la rasca
   ===================================================================== */
const REP_CAP5_SK = { brusca: ['comeEtiqueta', 'comeEtiquetaBaja', 'estira', 'digna', 'subida', 'masticaMira', 'lameton', 'asco', 'carrerilla', 'embiste', 'topetazo', 'empuja', 'echa', 'levanta', 'apoyaHombro', 'duermeHombro', 'apoyaPierna', 'duermePierna', 'gusto'] };
{ const B5 = (L, n) => L.map((q, i) => ({ pose4: 'c5', agua: 0, ...q })), come = [{ cab: [0, 0], giro: -.2, etq: .2, masca: 1 }, { etq: .45, masca: 2 }, { etq: .7, masca: 3 }, { etq: .9, masca: 0 }, { masca: 1 }];
  const ECH = { echada: 1, dy: 11 };
  Object.assign(REP_ANIM_SK.brusca, {
    comeEtiqueta: B5([{ cab: [1, -2], giro: -.4 }, { cab: [2, -5], giro: -.85, abre: 1 }, { cab: [3, -7], giro: -1.2, abre: 2 }, { cab: [3, -7], giro: -1.2, aprieta: 1, etq: 0 }, { cab: [2, -4], giro: -.8, aprieta: 1, etq: 0, recula: .3 }, ...come]),
    comeEtiquetaBaja: B5([{ cab: [3, 8], giro: .2 }, { cab: [5, 16], giro: .35, abre: 1 }, { cab: [5, 19], giro: .4, abre: 2 }, { cab: [5, 19], giro: .4, aprieta: 1, etq: 0 }, { cab: [3, 10], giro: .1, aprieta: 1, etq: 0 }, ...come]),
    estira: B5([{ cab: [2, 0] }, { cab: [5, -1], giro: -.1 }, { cab: [8, -2], giro: -.15, abre: 1 }, { cab: [9, -2], giro: -.15, masca: 1 }, { cab: [9, -2], giro: -.15, abre: 1 }]),
    digna: B5([{}, {}, { expr: 'parpadeo' }, {}].map(q => ({ cab: [-1, -4], giro: -.45, aprieta: 1, ...q }))),
    subida: B5(repN8(8, i => ({ junta: 1, cab: [2, 3], giro: .3, masca: i % 4, ...(i === 5 ? { expr: 'parpadeo' } : {}) }))),
    masticaMira: B5(repN8(8, i => ({ cab: [2, 1], giro: .12, expr: 'fijo', masca: i % 4 }))),
    lameton: B5([{ cab: [3, -1], giro: -.1 }, { cab: [6, 0], giro: .1, abre: 1, lengua: 1 }, { cab: [7, -1], giro: -.2, abre: 1, lengua: 2 }, { cab: [7, -5], giro: -.5, abre: 1, lengua: 2 }, { cab: [5, -7], giro: -.7, abre: 1, lengua: 2 },
      { cab: [2, -3], giro: -.2, lengua: 1, masca: 1 }, { cab: [0, -1], masca: 2, expr: 'parpadeo' }, { cab: [-2, -3], giro: -.3, expr: 'asco', lengua: 3, abre: 2, recula: .3, frio: 1 }]),
    asco: B5([0, 1, 0, -1].map((s2, i) => ({ cab: [-2 + s2, -3], giro: -.3, expr: 'asco', lengua: 3, lenguaW: s2, abre: 2, recula: .3, frio: 1 + i % 2 }))),
    carrerilla: B5(repN8(6, i => ({ recula: 1, cab: [-1, 4], giro: .55, dy: i % 3 === 1 ? -1 : 0, polvo: i / 6, aprieta: 1 }))),
    embiste: B5(repN8(8, i => ({ fase: i / 8, cab: [4, 6], giro: .75, dy: [0, -1, -2, -1, 0, -1, -2, -1][i], aprieta: 1 }))),
    topetazo: B5([{ cab: [6, 6], giro: .8, golpe: 1, aprieta: 1 }, { cab: [4, 5], giro: .7, golpe: 2, recula: .3, aprieta: 1 }, { cab: [1, 2], giro: .3, recula: .8, aprieta: 1 }, { cab: [-1, 0], recula: 1, expr: 'asco' }, { cab: [-1, -1], recula: .6, expr: 'parpadeo' }, { masca: 1 }]),
    empuja: B5(repN8(8, i => ({ fase: i / 8, cab: [5, 5], giro: .65, dy: [0, -2, -3, -2, 0, -1, -2, -1][i], ...(i === 4 ? { golpe: 1 } : {}) }))),
    echa: B5([{ dy: 3, recula: .3 }, { ...ECH, dy: 7, cab: [0, 4] }, { ...ECH, cab: [0, 8] }, { ...ECH, cab: [0, 8], masca: 1 }]),
    levanta: B5([{ ...ECH, cab: [0, 8] }, { ...ECH, cab: [0, 5] }, { ...ECH, dy: 7, cab: [0, 3] }, { dy: 3, recula: .3 }, {}]),
    apoyaHombro: B5([{ dy: 3, recula: .3 }, { ...ECH, dy: 7, cab: [0, 4] }, { ...ECH, cab: [2, 5] }, { ...ECH, cab: [4, 4], giro: .1 }, { ...ECH, cab: [7, 7], giro: .3, aprieta: 1 }, { ...ECH, cab: [7, 7], giro: .3, expr: 'parpadeo' }]),
    duermeHombro: B5([0, 0, 1, 1].map((d, i) => ({ ...ECH, cab: [7, 7 + d], giro: .3, ...(i === 1 ? {} : { expr: 'parpadeo' }), ...(i === 1 ? { aprieta: 1 } : {}) }))),
    apoyaPierna: B5([{ cab: [2, 1], giro: .1 }, { cab: [4, 2], giro: .25 }, { cab: [5, 1], giro: .35, aprieta: 1 }, { cab: [5, 1], giro: .35, expr: 'parpadeo' }]),
    duermePierna: B5([0, 0, 1, 1].map(d => ({ cab: [5, 1 + d], giro: .35, expr: 'parpadeo' }))),
    gusto: B5([0, 1, 0, -1].map((s2, i) => ({ cab: [5 + s2, 1 + (i % 2)], giro: .35 + s2 * .06, expr: 'parpadeo' }))) });
  Object.assign(REP_ANIM_T_SK.brusca, { comeEtiqueta: .14, comeEtiquetaBaja: .14, estira: .14, digna: .6, subida: .18, masticaMira: .24, lameton: .13, asco: .09, carrerilla: .12, embiste: .07, topetazo: .09, empuja: .09, echa: .18,
    levanta: .16, apoyaHombro: .2, duermeHombro: .7, apoyaPierna: .22, duermePierna: .7, gusto: .16 });
  Object.assign(REP_AVANCE_SK.brusca, { embiste: 4, empuja: 2.5 });
  REP_UNA_SK.brusca = REP_UNA_SK.brusca.concat(['comeEtiqueta', 'comeEtiquetaBaja', 'estira', 'lameton', 'topetazo', 'echa', 'levanta', 'apoyaHombro', 'apoyaPierna']); }
/* =====================================================================
   BRUSCA · capítulo 6 (la Casa, en seco: pose4 'c5', agua 0). Opciones de cuadro nuevas (cualquier cuadro con pose4):
     gorro (1: el gorro de papel de periódico, entre los cuernos; por monstruoSK pasa o.gorro a cualquier animación: las de siempre, andar y reposo,
       cambian solas a andar6 / reposo6, que son de este dibujo) · expr 'mala' (la mala cara) · lana (1 colgando · 2 corta: hebras de lana roja en la boca)
     parte (0…1 comido: el parte, una hoja grande) · servilleta (0…1: la de puntilla) · olfato (0…3: los resoplidos del hocico)
     tiraP (px: la tira de papel pintado que arranca, desde la boca hacia tiraDir [dx, dy]; R.papel es su otro cabo)
   Animaciones (monstruoSK devuelve R.boca y R.testa, como en el capítulo 5):
     pastaLana (8, bucle)       pasta en la alfombra: arranca hebras y las mastica (con SKENR, 'pasta' es esta)
     gorro (4, bucle)           con el gorro de papel, firme en la fila, con mala cara (y masticando)
     comeParte (10, una)        coge el parte de delante (cuadro 2: R.boca) y se lo come · comeServilleta (10, una): la servilleta de la mesa (algo más arriba)
     agachada (8, bucle, avanza) pasa por debajo, tan tranquila, masticando · olfatea (8, bucle, avanza despacio): el hocico pegado al suelo, siguiendo un rastro
     asiente (4, bucle)         cabecea que sí · arrancaPapel (10, una): muerde la tira de la pared (cuadro 2), recula y la arranca; al final le cuelga de la boca
     andar6 (8) · reposo6 (8)   andar y reposo con este dibujo (para llevar el gorro)
   ===================================================================== */
Object.assign(REP_PAL_BRUSCA_SK, { T: [246, 240, 220], t: [200, 190, 166], i: [52, 44, 56], M: [204, 56, 52], m: [150, 34, 40], n: [236, 116, 96], Z: [252, 250, 246], z: [226, 196, 206],
  W: [238, 220, 190], w: [200, 176, 146], Q: [218, 112, 138], q: [116, 152, 96] });
function repBrusca6SK(C, o, Tr, Mo, m) {
  const mx = Math.round(Mo[0]) + m, my = Math.round(Mo[1]);
  if (o.lana) C.capa(g => { const n = o.lana === 2 ? 4 : 9; for (let j = 0; j < n; j++) { repPonSK(g, Mo[0] + m + (j % 4 === 3 ? 1 : 0), Mo[1] + 1 + j, j % 3 ? 'M' : 'm'); if (j < n - 2) repPonSK(g, Mo[0] - 2 + m + (j % 3 === 2 ? -1 : 0), Mo[1] + 1 + j, j % 2 ? 'm' : 'n');
    if (j > 1 && j < 6) repPonSK(g, Mo[0] + 2 + m, Mo[1] + j, 'M'); } });
  if (o.parte !== undefined && o.parte < 1) C.capa(g => { const k = repClampSK(o.parte), n = Math.max(2, Math.round(11 * (1 - k))), R = ['LLLLLLLLLLl', 'LkkLkkkLkLl', 'LLLLLLLLLLl', 'LkkkLkkLkkl', 'LLLLLLLLLLl', 'LkLkkkLkkLl', 'LLLLLLLLLLl', 'lllllllllll'];
    R.forEach((r, j) => { for (let i = 0; i < n; i++) repPonSK(g, mx + i, my - 3 + j + Math.round(i * .25) + (k > .3 && i === n - 1 ? 1 : 0), r[11 - n + i]); }); });
  if (o.servilleta !== undefined && o.servilleta < 1) C.capa(g => { const k = repClampSK(o.servilleta), n = Math.max(2, Math.round(8 * (1 - k)));
    for (let j = 0; j < n; j++) for (let i = 0; i <= n - j; i++) repPonSK(g, mx + i - 1, my + j, i === n - j || j === n - 1 ? ((i + j) % 2 ? 'z' : 'Z') : (i + j) % 3 ? 'Z' : 'z'); });
  if (o.tiraP) C.capa(g => { const d = o.tiraDir || [0, -1], L = Math.hypot(d[0], d[1]) || 1, ux = d[0] / L, uy = d[1] / L, px = -uy, py = ux, N = Math.round(o.tiraP);
    for (let s2 = 0; s2 <= N; s2++) for (let w = -1; w <= 1; w++) { const x = Mo[0] + m + ux * s2 + px * w, y = Mo[1] + uy * s2 + py * w; repPonSK(g, x, y, w === 1 ? 'w' : (s2 + 2) % 5 === 0 && w === 0 ? 'Q' : (s2 + 4) % 5 === 0 && w === -1 ? 'q' : 'W'); }
    C.out.papel = [Mo[0] + m + ux * N, Mo[1] + uy * N]; });
  if (o.olfato !== undefined) C.capa(g => { const N = Tr([23.5, -28]), q = o.olfato % 4; for (let i = 0; i < 2; i++) { const u = (q + i * 2) % 4; repPonSK(g, N[0] + 1 + u, N[1] - 1 - (u >> 1) + i, u < 2 ? 'f' : 'A'); } }, null, null);
  if (o.gorro) C.capa(g => { /* el gorro de papel de periódico (plegado en barco), sobre la frente y por delante de los cuernos; sigue a la cabeza (sin girar el dibujo) */
    const p = Tr([17, -40.5]); repFilasSK(g, Math.round(p[0]) - 6, Math.round(p[1]) - 7, ['......T......', '.....TTt.....', '....TiTTt....', '...TTTTiTt...', '..TiTTTTTTt..', '.TTTTiTTTiTt.', 'TTiTTTTTTTTtt', 'ittittittitti']); });
}
const REP_CAP6_SK = { brusca: ['pastaLana', 'gorro', 'comeParte', 'comeServilleta', 'agachada', 'olfatea', 'asiente', 'arrancaPapel', 'andar6', 'reposo6'] };
{ const B6 = L => L.map(q => ({ pose4: 'c5', agua: 0, ...q })), come = (key, n0) => [.12, .28, .45, .62, .8, 1].map((k, i) => ({ [key]: k, masca: (i + 1) % 4, ...(i === 3 ? { expr: 'parpadeo' } : {}), ...(n0 || {}) }));
  Object.assign(REP_ANIM_SK.brusca, {
    pastaLana: B6([{ cab: [4, 23], giro: .1, abre: 1, lana: 2 }, { cab: [4, 23], giro: .1, lana: 2, aprieta: 1 }, { cab: [4, 21], giro: 0, lana: 2, aprieta: 1 }, { cab: [3, 16], giro: -.15, lana: 1 },
      { cab: [3, 14], giro: -.2, lana: 1, masca: 1 }, { cab: [3, 14], giro: -.2, lana: 1, masca: 2 }, { cab: [3, 14], giro: -.2, lana: 1, masca: 3, expr: 'parpadeo' }, { cab: [3, 18], giro: -.05, lana: 1, masca: 0 }]),
    gorro: B6([0, 1, 2, 3].map(i => ({ cab: [-1, -2], giro: -.22, gorro: 1, expr: i === 2 ? 'parpadeo' : 'mala', masca: i % 4 }))),
    comeParte: B6([{ cab: [3, -1], giro: -.1 }, { cab: [6, -2], giro: -.2, abre: 1 }, { cab: [7, -2], giro: -.2, aprieta: 1, parte: 0 }, { cab: [4, -1], giro: -.1, parte: 0, recula: .2 }, ...come('parte')]),
    comeServilleta: B6([{ cab: [3, -3], giro: -.25 }, { cab: [6, -5], giro: -.45, abre: 1 }, { cab: [7, -5], giro: -.45, aprieta: 1, servilleta: 0 }, { cab: [4, -2], giro: -.2, servilleta: 0, recula: .2 }, ...come('servilleta')]),
    agachada: B6(repN8(8, i => ({ fase: i / 8, dy: 7 + (i % 4 === 2 ? 1 : 0), cab: [4, 10], giro: .3, masca: i % 4, ...(i === 5 ? { expr: 'parpadeo' } : {}) }))),
    olfatea: B6(repN8(8, i => ({ fase: i / 8, cab: [5, 19 + (i % 2)], giro: .45, olfato: i % 4, masca: 0 }))),
    asiente: B6([{ cab: [0, -1], giro: -.15, masca: 1 }, { cab: [1, 2], giro: .2, masca: 2 }, { cab: [0, -1], giro: -.15, masca: 3 }, { cab: [1, 2], giro: .2, masca: 0, expr: 'parpadeo' }]),
    arrancaPapel: B6([{ cab: [2, -4], giro: -.6 }, { cab: [3, -7], giro: -1.1, abre: 2 }, { cab: [3, -7], giro: -1.2, aprieta: 1, tiraP: 2, tiraDir: [.35, -1] }, { cab: [2, -5], giro: -.9, recula: .3, aprieta: 1, tiraP: 6, tiraDir: [.5, -1] },
      { cab: [1, -2], giro: -.6, recula: .6, aprieta: 1, tiraP: 10, tiraDir: [.6, -1] }, { cab: [0, 0], giro: -.4, recula: 1, aprieta: 1, tiraP: 14, tiraDir: [.7, -1] }, { cab: [-1, 2], giro: -.3, recula: 1, dy: 1, aprieta: 1, tiraP: 18, tiraDir: [.75, -1] },
      { cab: [-1, 2], giro: -.3, recula: 1, aprieta: 1, tiraP: 20, tiraDir: [.8, -1] }, { cab: [0, 1], giro: -.1, recula: .5, tiraP: 12, tiraDir: [.2, 1], masca: 1 }, { cab: [0, 0], recula: .2, tiraP: 11, tiraDir: [.15, 1], masca: 2, expr: 'parpadeo' }]),
    andar6: B6(repN8(8, i => ({ fase: i / 8, masca: i % 4 }))),
    reposo6: B6(repN8(8, i => ({ masca: i % 4, ...(i === 6 ? { expr: 'parpadeo' } : {}) }))) });
  Object.assign(REP_ANIM_T_SK.brusca, { pastaLana: .18, gorro: .3, comeParte: .14, comeServilleta: .14, agachada: .12, olfatea: .16, asiente: .2, arrancaPapel: .12, andar6: .1, reposo6: .16 });
  Object.assign(REP_AVANCE_SK.brusca, { agachada: 1.2, olfatea: .8, andar6: 1.5 });
  REP_UNA_SK.brusca = REP_UNA_SK.brusca.concat(['comeParte', 'comeServilleta', 'arrancaPapel']); }
/* con SKENR (el capítulo 6): 'pasta' es la de la alfombra y, con o.gorro, andar y reposo pasan a las de este dibujo */
function repBrusca6AnimSK(anim, o) { if (typeof SKENR === 'undefined' && !o.cap6) return anim; if (anim === 'pasta') return 'pastaLana'; if (o.gorro && (anim === 'andar' || anim === 'reposo' || anim === 'masticar')) return anim === 'andar' ? 'andar6' : 'reposo6'; return anim; }
if (typeof ELENCO !== 'undefined') {
  const ficha = (id, nombre, rol, voz, pal, foot, suelo, cab, sombraW, faceRect, fn) => { ELENCO[id] = { nombre, rol, pelicula: 'Las desventuras de SKI', voz, pal, cell: REP_CELL_SK, foot, suelo, cab, sombraW, faceRect,
    frame(o = {}) { return repDesdeAnimSK(id, o, fn); } }; };
  ficha('brann', 'Brann Hollvard', 'Minotauro, capitán de la Compañía Gris; lleva las cuentas', { base: 200, paso: 1.02, onda: 'triangle' }, REP_PAL_BRANN_SK, 54, 117, 76, 24, [36, 18, 82, 62], repBrannSK);
  ficha('ogro', 'El ogro de la olla', 'Ogro de la Compañía Gris, con una olla por casco', { base: 132, paso: 1.02, onda: 'sine' }, REP_PAL_OGRO_SK, 50, 99, 60, 26, [32, 16, 76, 54], repOgroSK);
  for (const [id, nombre] of [['trasgo1', 'Trasgo del puchero'], ['trasgo2', 'Trasgo del farol'], ['trasgo3', 'Trasgo de la pala']])
    ficha(id, nombre, 'Trasgo de la Compañía Gris', { base: 460 + (id === 'trasgo2' ? 40 : id === 'trasgo3' ? -30 : 0), paso: 1.05, onda: 'square' }, { ...REP_PAL_TRASGO_SK, ...REP_PIEL_TRASGO_SK[id] }, 32, 69, 30, 12, [14, 26, 52, 52], o => repTrasgoSK(o, id));
  ficha('pim', 'Pim', 'El trasgo más pequeño de la Compañía Gris; nervioso, con un casco que le queda grande', { base: 400, paso: 1.06, onda: 'square' }, { ...REP_PAL_TRASGO_SK, ...REP_PIEL_TRASGO_SK.pim }, 32, 69, 27, 11, [14, 26, 52, 52],
    o => o.atrapado ? repPimAtrapadoSK(o) : repTrasgoSK(o, 'pim'));
  ficha('escarchero', 'Escarchero', 'Trol de hielo pequeño: de cristal, torpe y resbaladizo', { base: 300, paso: 1.03, onda: 'triangle' }, REP_PAL_ESCAR_SK, 52, 75, 30, 14, null, repEscarSK);
  ficha('brusca', 'Brusca', 'La cabra que salta con él entre los mundos; muda, siempre masticando', { base: 260, paso: 1.04, onda: 'square' }, REP_PAL_BRUSCA_SK, 30, 55, 34, 16, null, o => (o.pose4 ? repBrusca4SK(o) : repBruscaSK(o)));
  ELENCO.grimr = { nombre: 'Grímr', rol: 'La máscara de las ruinas de Hvítmark: antigua, formal, pedante y contable', pelicula: 'Las desventuras de SKI', voz: { base: 168, paso: 1, onda: 'sawtooth' },
    pal: REP_PAL_GRIMR_SK, cell: REP_CELL_SK, foot: 13, suelo: 27, cab: 14, frame(o = {}) { return repGrimrSK(o); } };
  /* el coro: tres trasgos juntos, para el retrato de «LA COMPAÑÍA» */
  ELENCO.trasgos = { nombre: 'La Compañía', rol: 'El coro de trasgos de la Compañía Gris', pelicula: 'Las desventuras de SKI', voz: { base: 480, paso: 1.05, onda: 'square' },
    pal: { ...REP_PAL_TRASGO_SK, ...REP_PIEL_TRASGO_SK.trasgo1 },
    cell: REP_CELL_SK, foot: 46, suelo: 69, cab: 30, faceRect: [24, 22, 68, 56],
    frame(o = {}) { const out = repRejSK(94, 70, 0, 0), ex = o.expr || 'alegre';
      [['trasgo2', 33, -3], ['trasgo3', 51, -2], ['trasgo1', 41, 2]].forEach(([id, x0, y0]) => { const g = repTrasgoSK({ expr: ex, boca: o.boca ?? 1, pose: 'reposo' }, id), sub = REP_TRASGOS_SUB_SK[id];
        for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) { const c = g[y][x]; if (c === '.') continue; const X = x + x0 - 20, Y = y + y0; if (out[Y] && out[Y][X] !== undefined) out[Y][X] = sub[c] || c; } });
      return out; } };
}
/* en el coro, cada trasgo conserva su color de piel con letras propias (la paleta del coro es una sola) */
const REP_TRASGOS_SUB_SK = { trasgo1: {}, trasgo2: { P: '1', A: '2', B: '3', C: '4', D: '5' }, trasgo3: { P: '6', A: '7', B: '8', C: '9', D: '0' } };
if (typeof ELENCO !== 'undefined' && ELENCO.trasgos) { const T2 = REP_PIEL_TRASGO_SK.trasgo2, T3 = REP_PIEL_TRASGO_SK.trasgo3;
  Object.assign(ELENCO.trasgos.pal, { 1: T2.P, 2: T2.A, 3: T2.B, 4: T2.C, 5: T2.D, 6: T3.P, 7: T3.A, 8: T3.B, 9: T3.C, 0: T3.D }); }

/* =====================================================================
   EN EL MUNDO: el dibujo, la luz de la escena, quién habla y cuánto avanza
   ===================================================================== */
/* ¿está hablando? (su línea de DLG se está escribiendo): la boca se abre y se cierra */
function repHablaSK(id, t) { if (typeof DLG === 'undefined') return false; const w = /^trasgo\d$/.test(id) ? 'trasgos' : id;
  for (const d of DLG) if (d.who === w && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
/* el contorno iluminado de un sprite por un lado (una vez por cuadro de sprite y lado: se guarda en el lienzo) */
function repBordeSK(c, lado, n = 1) { const key = lado + n; c._bordeSK = c._bordeSK || {}; if (c._bordeSK[key]) return c._bordeSK[key];
  const G = c.grid, w = c.width, h = c.height, m = mk(w, h), g = m.getContext('2d'), im = g.createImageData(w, h), d = { izq: [-1, 0], der: [1, 0], arriba: [0, -1], abajo: [0, 1], arribaIzq: [-1, -1], arribaDer: [1, -1] }[lado] || [0, -1];
  const vacio = (x, y) => { const r = G[y]; const ch = r && r[x]; return !ch || ch === '.' || ch === 'K'; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (vacio(x, y)) continue; let e = false; for (let s = 1; s <= n && !e; s++) e = vacio(x + d[0] * s, y + d[1] * s);
    if (e) { const k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255; } }
  g.putImageData(im, 0, 0); return c._bordeSK[key] = m; }
let REP_LZ_SK = null;
function repTintaSK(c, mask, fx, fy, cell, flip, col, a, modo) { if (a < .02) return;
  if (!REP_LZ_SK || REP_LZ_SK.width < c.width || REP_LZ_SK.height < c.height) REP_LZ_SK = mk(Math.max(c.width, 128), Math.max(c.height, 128));
  const g = REP_LZ_SK.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, REP_LZ_SK.width, REP_LZ_SK.height); g.drawImage(mask || c, 0, 0);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; g.fillRect(0, 0, c.width, c.height);
  const cx = (c.foot ?? c.width / 2) + .5, sx = flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = modo || 'source-over'; ctx.globalAlpha = a;
  ctx.translate(Math.round(fx - cx * cell * sx), Math.round(fy - c.height * cell)); ctx.scale(sx, 1); ctx.drawImage(REP_LZ_SK, 0, 0, c.width, c.height, 0, 0, c.width * cell, c.height * cell);
  ctx.restore(); T0(); }
/* la luz de la escena sobre el sprite (solo sus píxeles; sin ctx.filter):
   o.luz: número 0…1 (1 = tal cual, 0 = negro: la noche) o { col, a, modo } (un tinte: la bengala, el fuego), o una lista;
   o.borde: { col, a, lado: 'izq' | 'der' | 'arriba' | 'arribaIzq' | 'arribaDer', grosor, modo } (el contorno que da la luz), o una lista;
   o.sil: [r, g, b] (silueta lisa: los soldados lejanos) */
function repLucesSK(c, fx, fy, cell, flip, o) {
  for (const l of [].concat(o.luz ?? [])) { if (typeof l === 'number') { if (l < .99) repTintaSK(c, null, fx, fy, cell, flip, [6, 8, 20], 1 - l, 'source-over'); }
    else if (l && l.col) repTintaSK(c, null, fx, fy, cell, flip, l.col, l.a ?? .4, l.modo || 'screen'); }
  for (const b of [].concat(o.borde ?? [])) { if (!b) continue; let lado = b.lado || 'arriba'; if (flip) lado = { izq: 'der', der: 'izq', arribaIzq: 'arribaDer', arribaDer: 'arribaIzq' }[lado] || lado;
    repTintaSK(c, repBordeSK(c, lado, b.grosor || 1), fx, fy, cell, flip, b.col || [255, 255, 255], b.a ?? .7, b.modo || 'screen'); }
  if (o.sil) repTintaSK(c, null, fx, fy, cell, flip, o.sil, 1, 'source-over'); }
/* el dibujo común: sombra de contacto en la nieve, el sprite (con el suelo de su ficha en y) y la luz */
function repPintaSK(put_, id, f, x, z, o, cabPx) {
  const E = ELENCO[id], k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, zs = o.zs ?? z - .3;
  const R = { cabeza: [x, y + cabPx * E.cell * k, z], pies: [x, y, z] };
  if (typeof POS !== 'undefined' && o.pos !== false && z - CAM.z > 15) { const py = toPx(PJ(x, -R.cabeza[1], z))[1]; POS[o.quien || id] = py; }
  if (z - CAM.z < 15) return R;
  put_(zs, () => { const c = elencoCanvas(id, f), cell = pxCell(id, z, k), [fx, fy0] = pxFoot(x, y, z), suelo = E.suelo ?? c.height - 1, fy = fy0 + (c.height - 1 - suelo) * cell, hunde = Math.round(o.hunde || 0);
    if (o.sombra !== false && y < 60) pxShadow(id, x, z, y, { w: (E.sombraW || 14) * k, col: o.sombraCol || '16,20,44', a: o.sombraA ?? .34 });
    pxBlit(c, fx, fy + hunde * cell, cell, { flip: dir < 0, a: o.a, rot: o.rot, crop: hunde ? c.height - (c.height - 1 - suelo) - hunde : undefined });
    if (!o.rot && !hunde) repLucesSK(c, fx, fy, cell, dir < 0, o);
    if (o.despues) o.despues(R, { fx, fy: fy0, cell }); });
  return R; }
const REP_UNA_SKI_SK = ['tajo', 'golpe', 'eter', 'caida', 'levantarse', 'tajoH', 'estocada', 'tajoArriba', 'parada', 'contra', 'esquiva', 'rodar', 'tropiezo', 'recibe', 'espadaAtascada'];
/* SKI en el mundo. Capítulo 3 (K2): o.espada ('normal' | 'ganga' | 'ninguna'), o.doblez (0…1, Ganga), o.lazo (fase 0…1; de serie ondea
   con t), o.viento (-1: el lazo vuela a la izquierda del cuadro), o.vaina (de serie, con 'ninguna'), y en o.parches además 'hombro', 'manoD'
   e 'indiceD'. Las animaciones nuevas (rodarDuna, enderezar, colgar, arrastrado, alzar, alHombro) en SKI.ANIM; colgar y arrastrado
   devuelven R.mano y R.punta ([x, alto, z]: dónde agarra y dónde está la punta de la espada, de SKI.ANCLA).
   Capítulo 4 (K2), en la rejilla grande (nada se corta):
   · o.burbuja (0…1,15): la escafandra de aire (1 holgada, .36 justa, .1 una pompa en la nariz); o.pop = t0 del POP de ponérsela (antes de t0 no hay burbuja);
   · o.agua: true → la capa y el lazo flotan y ondean despacio, salen burbujitas (o.burbujitas: n o false); o.onda (0…1): Ganga ondea como un alga;
   · o.parches con 'pieI' (el pie izquierdo de éter) y o.relieve (0…1: los bultos del sello sobre el éter); o.espada: 'envainada' (Ganga en la vaina, asoman el puño y el lazo);
   · o.etiqueta (la del lote, colgada de la capucha); o.papel: false (sentadoBorde sin el papel); o.mofletes;
   · o.u (0…1) con anim 'guardia' | 'guardiaLenta' | 'tajoLento' | 'paradaRampa' | 'estocadaLenta' | 'noSuelta': la fase elige el cuadro (cámara lenta a gusto);
   · sentadoBalda y sentadoBorde: (x, o.y, z) es el asiento, las piernas cuelgan por debajo;
   · R.mano y R.punta (la mano de la espada y la punta de verdad, con la hoja torcida), R.burbuja = { centro, r } (cm), R.cara (el centro de la máscara),
     R.pieI (el pie izquierdo), R.rueda (giraRueda: el eje, a 39 cm por delante y 75 de alto) */
const REP_BURB_SK = {};
function repBurbujaLzSK(r2) { if (REP_BURB_SK[r2]) return REP_BURB_SK[r2]; const r = r2 / 2, R = Math.ceil(r) + 1, n = R * 2 + 1, c = mk(n, n), g = c.getContext('2d'), im = g.createImageData(n, n), d = im.data;
  const set = (x, y, col, a) => { const k = (y * n + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = a; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x - R, dy = y - R, q = Math.hypot(dx, dy), an = Math.atan2(dy, dx); if (q > r + .5) continue;
    if (q > r - .6) { const luz = dx + dy < -r * .3, osc = dx + dy > r * .9; set(x, y, luz ? [244, 255, 255] : osc ? [110, 180, 214] : [176, 230, 244], luz ? 240 : osc ? 170 : 205); continue; }
    let col = [150, 214, 236], a = r < 5 ? 34 : 22;
    if (r >= 5) { if (q > r - 3.4 && q < r - 1.9 && an > -2.75 && an < -1.85) { col = [255, 255, 255]; a = 215; } else if (q > r - 3.2 && q < r - 2.2 && an > -1.6 && an < -1.35) { col = [255, 255, 255]; a = 170; }
      else if (q > r - 2.8 && q < r - 1.8 && an > .5 && an < 1.1) { col = [214, 246, 252]; a = 110; } else if (q > r - 1.8) { col = [170, 226, 244]; a = 60; } }
    else if (dx === -1 && dy === -1) { col = [255, 255, 255]; a = 220; }
    set(x, y, col, a); }
  g.putImageData(im, 0, 0); c.R = R; return REP_BURB_SK[r2] = c; }
/* el centro de la máscara en la rejilla de un cuadro (se guarda en el lienzo) */
function repSkiCaraSK(c) { if (c._caraSK) return c._caraSK; const G = c.grid; let sx = 0, sy = 0, n = 0; for (let y = 0; y < G.length; y++) { const r = G[y]; for (let x = 0; x < r.length; x++) if (r[x] === 'M' || r[x] === 'm' || r[x] === 'F' || r[x] === 'I') { sx += x; sy += y; n++; } }
  return c._caraSK = n ? [sx / n + .5, sy / n + .5] : [(c.foot ?? G[0].length / 2) + 2.5, G.length - 64]; }
/* la burbuja: radio y centro (en px del sprite, desde el centro de la máscara) según cuánto aire queda */
function repBurbujaSK(b, t, pop) { let e = 1; if (pop !== undefined && pop !== null) { e = (t - pop) / .5; if (e < 0) return null; }
  if (!(b > 0)) return null; b = Math.min(1.2, b);
  let r = b >= .36 ? 12 + (b - .36) / .64 * 5.5 : Math.max(2.5, 3 + (b - .1) / .26 * 9); const k = sm(clamp((b - .1) / .32)), cx = lerp(3, -3, k), cy = lerp(3.5, -3.5, k);
  if (e < 1) r *= e < .35 ? sm(e / .35) * 1.24 : 1.24 - .24 * sm((e - .35) / .65); else if (b > .3 && Math.floor(t * 2.2) % 2) r += .5;
  return { r, cx, cy, e }; }
function repSkiAguaSK(t, c, E, o, q, dir) { const [mx, my] = repSkiCaraSK(c), cell = q.cell, X0 = q.fx + dir * (mx - E.foot - .5) * cell, Y0 = q.fy + (my - E.suelo - 1) * cell, B = repBurbujaSK(o.burbuja, t, o.pop);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const al = o.a ?? 1;
  let sx = X0 + dir * 2.5 * cell, sy = Y0 + 2 * cell;
  if (B) { const lz = repBurbujaLzSK(Math.max(4, Math.round(B.r * 2))), bx = Math.round(X0 + dir * B.cx * cell), by = Math.round(Y0 + B.cy * cell); ctx.globalAlpha = al;
    ctx.drawImage(lz, 0, 0, lz.width, lz.height, bx - (lz.R + .5) * cell, by - (lz.R + .5) * cell, lz.width * cell, lz.height * cell); sx = bx; sy = by - B.r * cell;
    if (B.e < 1) { /* el POP: un aro y gotas que saltan */ const e = B.e, rr = (B.r * (1.1 + e * .9)) * cell; ctx.globalAlpha = al * (1 - e); ctx.fillStyle = '#f4ffff';
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + .3, s = Math.max(1, Math.round(cell * (k % 3 ? 1 : 2) * (1 - e * .5))); ctx.fillRect(Math.round(bx + Math.cos(a) * rr), Math.round(by + Math.sin(a) * rr + e * e * 8 * cell), s, s); }
      if (e < .3) { ctx.globalAlpha = al * (1 - e / .3) * .8; const lz2 = repBurbujaLzSK(Math.round(B.r * 2.6)); ctx.drawImage(lz2, 0, 0, lz2.width, lz2.height, bx - (lz2.R + .5) * cell, by - (lz2.R + .5) * cell, lz2.width * cell, lz2.height * cell); } } }
  /* burbujitas que suben */
  const b = o.burbuja ?? 0, nb = o.burbujitas === false ? 0 : o.burbujitas ?? (o.agua ? (b <= 0 ? 3 : b < .3 ? 6 : 2) : 0);
  for (let k = 0; k < nb; k++) { const p = (t * (.3 + .14 * hsh(k, 3)) + hsh(k, 4)) % 1, s = (hsh(k, 5) < .35 ? 2 : 1) * cell, px = Math.round(sx + Math.sin(p * 9 + k * 2.1) * (1 + 3 * p) * cell + (hsh(k, 6) - .5) * 4 * cell), py = Math.round(sy - p * 44 * cell);
    ctx.globalAlpha = al * (p < .08 ? p / .08 : 1 - p) * .9; ctx.fillStyle = '#b4e6f4'; ctx.fillRect(px, py, s, s); ctx.fillStyle = '#ffffff'; ctx.fillRect(px, py, Math.max(1, s >> 1), Math.max(1, s >> 1)); }
  ctx.restore(); T0(); }
function skiSK(put_, t, x, z, o = {}) {
  if (o.resbala) x += (o.dir === -1 ? -1 : 1) * o.resbala * 21;   /* capítulo 5: cada unidad, un palmo */
  const vista = SKI.ANIM[o.vista] ? o.vista : 'tres4', A = SKI.ANIM[vista], an0 = o.anim === 'guardia' && o.u !== undefined && A.guardiaLenta ? 'guardiaLenta' : o.anim, anim = A[an0] ? an0 : 'reposo', L = A[anim], T = SKI.ANIM_T[vista][anim] * (o.lento || 1), n = L.length;
  const una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SKI_SK.includes(anim) || (SKI.UNA || []).includes(anim)));
  let i = o.i ?? (o.u !== undefined && (SKI.FASE || []).includes(anim) ? Math.round(Math.max(0, Math.min(1, o.u)) * (n - 1)) : Math.floor(Math.max(0, t - (o.t0 || 0)) / T)); i = una ? Math.min(Math.max(0, i), n - 1) : ((i % n) + n) % n;
  const f = { vista, anim, i }, SUELTOS = ['hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI'];
  if (o.expr) f.expr = o.expr; if (o.casco) f.casco = o.casco === true ? 1 : o.casco; if (o.ojosCasco) f.ojosCasco = o.ojosCasco;
  if (o.parches) { const P = [].concat(o.parches), resto = P.filter(p => !SUELTOS.includes(p));
    if (resto.length) f.parches = resto.join(','); for (const p of SUELTOS) if (P.includes(p)) f[p] = 1; }
  if (o.sinEspada) f.sinEspada = 1;
  /* capítulo 5 */
  if (f.hombroD && o.hombroU !== undefined && o.hombroU < 1) f.hombroU = Math.round(Math.max(0, o.hombroU) * 8) / 8;
  if (o.runas > 0) f.runas = o.runas > 1 ? 3 : o.runas > .5 ? 2 : 1;
  /* capítulo 6 (y 7, 8): los parches que avanzan (0…1, en dieciseisavos), lo que lleva puesto y en la mano */
  for (const [p, u] of [['antebrazoD', 'antebrazoU'], ['piernaD', 'piernaU'], ['orejaI', 'orejaU']]) if (f[p] && o[u] !== undefined && o[u] < 1) f[u] = Math.round(Math.max(0, o[u]) * 16) / 16;
  if (o.gorro) f.gorro = 1; if (o.tapete) f.tapete = 1; if (o.de === 'tapete' && anim === 'cambia') f.de = 'tapete';
  if (o.bolsa !== undefined && o.bolsa !== false) f.bolsa = o.bolsa === true ? 40 : Math.round(Math.max(0, Math.min(40, o.bolsa)) / 4) * 4; if (o.taza) f.taza = o.taza === true ? 1 : o.taza; else if (o.taza === false) f.taza = false;   /* false: sin la taza del cuadro (la pone la escena con jugUtilSK('taza') en R.mano) */
  if (o.cuenta > 0) f.cuenta = Math.min(5, Math.round(o.cuenta)); if (o.tinta > 0) f.tinta = o.tinta >= 2 ? 2 : 1; if (o.recta) f.recta = Math.round(o.recta * 8) / 8;
  if (o.resbala && Math.abs(o.resbala - Math.round(o.resbala)) > .02) f.resbala = 1;
  if (o.espada && o.espada !== 'normal') f.espada = o.espada;
  if (o.espada === 'ganga' || o.espada === 'envainada') { if (o.doblez !== undefined) f.doblez = Math.round(Math.max(0, Math.min(1, o.doblez)) * 10) / 10;
    f.lazo = o.lazo !== undefined ? Math.round((((o.lazo % 1) + 1) % 1) * 6) % 6 / 6 : Math.floor(Math.max(0, t) * (o.agua ? 3 : 7)) % 6 / 6; if (o.viento !== undefined) f.viento = o.viento; }
  if (o.vaina !== undefined) f.vaina = !!o.vaina;
  /* capítulo 4 */
  const c4 = o.grande ?? (typeof SKBAJ !== 'undefined' || typeof SKBUL !== 'undefined' || typeof SKENR !== 'undefined' || typeof SKRUE !== 'undefined' || typeof SKCOT !== 'undefined' || typeof SKRET !== 'undefined'), fr = L[i] || {}, tumb = !!(fr.tumbado || fr.croqueta), sent = (SKI.SENTADO || []).includes(anim);
  if (o.agua) f.agua = (Math.floor(Math.max(0, t) * 4) % 8) / 8;
  if (o.espada === 'ganga') { const on = o.onda ?? (o.agua ? .25 : 0); if (on > 0) { f.onda = Math.round(Math.min(1, on) * 4) / 4; if (!o.agua) f.ondaF = (Math.floor(Math.max(0, t) * 4) % 8) / 8; } }
  if (f.pieI && o.relieve > 0) f.relieve = Math.round(Math.min(1, o.relieve) * 4) / 4;
  if (o.etiqueta) f.etiqueta = 1; if (o.mofletes) f.mofletes = 1; if (o.papel === false) f.papel = 0; else if (o.papel) f.papel = 1;
  const id = c4 ? 'ski4' : 'ski', dir = o.dir === -1 ? -1 : 1, extra = (o.burbuja ?? 0) > 0 || o.agua;
  let oo = c4 ? { ...o, quien: o.quien || 'ski' } : o;
  if (extra) { const prev = o.despues; oo = { ...oo, despues: (R_, q) => { repSkiAguaSK(t, elencoCanvas(id, f), ELENCO[id], o, q, dir); if (prev) prev(R_, q); } }; }
  if (o.runas > 0) { const prev = oo.despues; oo = { ...oo, despues: (R_, q) => { repSkiRunasSK(t, elencoCanvas(id, f), ELENCO[id], o.runas, q, dir, o.a ?? 1); if (prev) prev(R_, q); } }; }
  const R = repPintaSK(put_, id, f, x, z, oo, tumb ? 8 : sent ? 26 : 47);
  R.tumbado = tumb;
  const cm = SKI.cell * (o.k ?? 1), y = o.y ?? 0;
  const An = SKI.ANCLA && SKI.ANCLA[anim]; if (An) { const X = (fr.dx || 0) * (anim === 'colgar' ? 1 : 0);
    R.mano = [x + dir * (An.mano[0] + X) * cm, y + An.mano[1] * cm, z]; R.punta = [x + dir * (An.punta[0] + X) * cm, y + An.punta[1] * cm, z]; }
  if (c4 && typeof elencoCanvas === 'function') { const c = elencoCanvas(id, f), G = c.grid, E = ELENCO[id], M = p => [x + dir * (p[0] - 22) * cm, y + (60 - p[1]) * cm, z];
    if (!An) { if (G.mano) R.mano = M(G.mano); if (G.punta) R.punta = M(G.punta); }
    const [mx, my] = repSkiCaraSK(c); R.cara = [x + dir * (mx - E.foot - .5) * cm, y + (E.suelo + 1 - my) * cm, z];
    const B = repBurbujaSK(o.burbuja, t, o.pop); if (B) R.burbuja = { centro: [R.cara[0] + dir * B.cx * cm, R.cara[1] - B.cy * cm, z], r: B.r * cm };
    const lj = fr.lejos || [[25, 47], [25, 56]]; if (vista === 'tres4' && !tumb) R.pieI = M([lj[1][0] + (fr.dx || 0) + 1.5, lj[1][1] + 2]);
    if (anim === 'giraRueda') R.rueda = [x + dir * 15 * cm, y + 29 * cm, z];
    /* capítulo 5: la otra mano, el hombro derecho, los sitios de lo que toca y la figura que carga */
    if (G.manoI) R.manoI = M([G.manoI[0], G.manoI[1] + 1]); if (G.hombroC) R.hombroD = M(G.hombroC);
    const St = SKI.SITIO && SKI.SITIO[anim]; if (St) { R.sitio = {}; for (const q in St) R.sitio[q] = [x + dir * St[q][0] * cm, y + St[q][1] * cm, z]; }
    const Cg = SKI.carga && vista === 'tres4' ? SKI.carga(anim, i) : null;
    if (Cg) { const zs0 = o.zs ?? z - .3; R.carga = Cg.map(A => ({ pies: [x + dir * A.pies[0] * cm, y + A.pies[1] * cm, z], rot: A.ang, delante: A.delante, zs: zs0 + (A.delante ? -.12 : .12) }));
      if (o.carga !== undefined && o.carga !== false) { const cuales = [].concat(o.carga === true ? 0 : o.carga);
        R.carga.forEach((A, n) => { const cual = cuales[n] ?? cuales[0]; if (cual === null || cual === false) return;
          if (typeof huecoSK === 'function' && o.carga !== 'bulto') A.R = huecoSK(put_, t, cual, A.pies[0], z, { sombra: false, luz: o.luz, ...(o.cargaOp || {}), y: A.pies[1], dir, rot: A.rot, k: o.k, zs: A.zs, a: o.a });
          else skiBultoSK(put_, t, A.pies[0], A.pies[1], z, A.rot, { dir, k: o.k, zs: A.zs, a: o.a }); }); } }
    /* capítulo 6: la Llave que maneja (R.llave) y, con o.llave, pintada (la de K3 si está: jugLlaveSK; si no, la de respaldo) */
    const Lv = SKI.llave && vista === 'tres4' ? SKI.llave(anim, i) : null;
    if (Lv) { const zs0 = o.zs ?? z - .3; R.llave = { anilla: Lv.enPunta && R.punta ? [R.punta[0], R.punta[1], z] : [x + dir * Lv.anilla[0] * cm, y + Lv.anilla[1] * cm, z], dir: [dir * Lv.dir[0], Lv.dir[1]], giro: Lv.giro, delante: Lv.delante, zs: zs0 + (Lv.delante ? -.12 : .12) };
      if (o.llave) { const q = { ...(typeof o.llave === 'object' ? o.llave : {}), y: R.llave.anilla[1], dir: R.llave.dir, giro: Lv.giro, k: o.k, zs: R.llave.zs, a: o.a, luz: o.luz };
        if (typeof jugLlaveSK === 'function') R.llave.R = jugLlaveSK(put_, t, R.llave.anilla[0], z, q); else skiLlaveSK(put_, t, R.llave.anilla[0], z, q); } } }
  return R; }
/* capítulo 6 · la Llave de respaldo (si K3 no la tiene): de latón, tan larga como SKI (54 px de su rejilla): la mariposa (la anilla), la caña y el paletón.
   skiLlaveSK(put_, t, x, z, o): (x, o.y, z) es el centro de la anilla; o.dir [dx, dy] (unitario, de la anilla a la punta; y hacia arriba), o.giro (rad: la mariposa
   de frente con 0 y de canto con π/2), o.k, o.zs, o.a. Se hornea una vez por giro (8 pasos). */
const REP_LLAVE_SK = {};
function skiLlaveLzSK(q) { if (REP_LLAVE_SK[q]) return REP_LLAVE_SK[q]; const w = 58, h = 28, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, s = Math.abs(Math.cos(q / 8 * Math.PI * 2));
  const COL = { Y: [218, 170, 82], y: [150, 106, 46], G: [255, 236, 160], K: [44, 30, 22] }, G = Array.from({ length: h }, () => Array(w).fill('.')), set = (x, y, ch) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) G[y][x] = ch; };
  const ox = 14, oy = 14;
  /* la mariposa: dos lóbulos (aplastados con el giro) con su hueco */
  for (let y = -12; y <= 12; y++) for (let x = -13; x <= 1; x++) { const yy = y / Math.max(.18, s), r1 = Math.hypot((x + 6) / 7, (Math.abs(yy) - 6) / 6.5); if (Math.abs(yy) > 13) continue;
    if (r1 <= 1) set(ox + x, oy + y, r1 > .55 || s < .3 ? (x + yy * .3 < -6 ? 'G' : 'Y') : '.'); else if (Math.abs(yy) < 2.2 && x > -4) set(ox + x, oy + y, 'Y'); }
  /* la caña y el paletón */
  for (let x = 1; x <= 40; x++) { set(ox + x, oy - 1, x % 9 === 0 ? 'G' : 'Y'); set(ox + x, oy, 'Y'); set(ox + x, oy + 1, 'y'); }
  for (let x = 36; x <= 43; x++) for (let y = 2; y <= 7; y++) if (!(x === 39 && y > 4)) set(ox + x, oy + y * (s < .3 ? .3 : 1), y === 2 ? 'Y' : 'y');
  set(ox + 3, oy - 2, 'Y'); set(ox + 3, oy + 2, 'y'); set(ox + 4, oy - 2, 'Y'); set(ox + 4, oy + 2, 'y');   /* el collar */
  /* el contorno */
  const O = G.map(r => r.slice()); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (G[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => G[y + b] && G[y + b][x + a] && G[y + b][x + a] !== '.')) O[y][x] = 'K';
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = O[y][x]; if (ch === '.') continue; const k = (y * w + x) * 4, col = COL[ch]; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); c.ox = ox; c.oy = oy; return REP_LLAVE_SK[q] = c; }
function skiLlaveSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, y = o.y ?? 0, dv = o.dir || [1, 0], q = ((Math.round((o.giro || 0) / (Math.PI * 2) * 8) % 8) + 8) % 8;
  put_(o.zs ?? z - .3, () => { if (z - CAM.z < 15) return; const c = skiLlaveLzSK(q), cell = pxCell('ski4', z, k), P = pxFoot(x, y, z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(P[0]), Math.round(P[1])); ctx.rotate(Math.atan2(-dv[1], dv[0])); if (dv[0] < 0) ctx.scale(1, -1);
    ctx.drawImage(c, 0, 0, c.width, c.height, -c.ox * cell, -c.oy * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); });
  return { anilla: [x, y, z] }; }
/* capítulo 5 · las runas de la máscara encendidas: el resplandor ámbar alrededor de la cara (runas 0…1: un destello; hasta 2: enorme) */
function repSkiRunasSK(t, c, E, runas, q, dir, al) { const [mx, my] = repSkiCaraSK(c), cell = q.cell, X0 = q.fx + dir * (mx - E.foot - .5) * cell, Y0 = q.fy + (my - E.suelo - 1) * cell;
  const k1 = Math.min(1, runas), k2 = Math.max(0, Math.min(1, runas - 1)), R = cell * (9 + 13 * k1 + 62 * k2) * (1 + .04 * Math.sin(t * 23)), a = (.3 * k1 + .5 * k2) * al;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(X0, Y0, 0, X0, Y0, R); gr.addColorStop(0, `rgba(255,226,150,${a})`); gr.addColorStop(.25, `rgba(255,180,80,${a * .6})`); gr.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = gr; ctx.fillRect(X0 - R, Y0 - R, R * 2, R * 2);
  if (k2 > 0) { /* los rayos: ocho cuñas de píxeles que giran despacio */ ctx.globalAlpha = .22 * k2 * al; ctx.fillStyle = '#ffd890';
    for (let n = 0; n < 8; n++) { const an = n / 8 * TAU + t * .35, L = R * (.55 + .3 * hsh(n, 7)); for (let d = cell * 12; d < L; d += cell * 2) { const s = Math.max(1, Math.round(cell * (1 + 2 * (1 - d / L)))); ctx.fillRect(Math.round(X0 + Math.cos(an) * d - s / 2), Math.round(Y0 + Math.sin(an) * d - s / 2), s, s); } } }
  ctx.restore(); T0(); }
/* capítulo 5 · la silueta de respaldo de un Hueco (si K1 no está): SKI en negro de éter, rígido, girado sobre sus pies */
const REP_BULTO_SK = {};
function skiBultoSK(put_, t, x, y, z, rot, o = {}) { const dir = o.dir === -1 ? -1 : 1, k = o.k ?? 1;
  put_(o.zs ?? z - .3, () => { if (z - CAM.z < 15) return; let c = REP_BULTO_SK.c; const E = ELENCO.ski4;
    if (!c) { const G = E.frame({ vista: 'tres4', manosLibres: true, espada: 'ninguna', vaina: false }), h = G.length, w = G[0].length; c = REP_BULTO_SK.c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h);
      for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const ch = G[yy][xx]; if (ch === '.') continue; const col = ch === 'K' ? [44, 30, 82] : 'MmGORzn'.includes(ch) ? [50, 40, 86] : [18, 12, 30], q = (yy * w + xx) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255; }
      g.putImageData(im, 0, 0); }
    const cell = pxCell('ski4', z, k), P = pxFoot(x, y, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
    ctx.translate(Math.round(P[0]), Math.round(P[1])); ctx.rotate(dir * rot); ctx.scale(dir, 1); ctx.drawImage(c, 0, 0, c.width, c.height, -Math.round((E.foot + .5) * cell), -Math.round((E.suelo + 1) * cell), c.width * cell, c.height * cell); ctx.restore(); T0(); }); }
/* capítulo 5 · trepar y bajar: el alto de los pies de SKI (o.y) para una balda a 'alto' cm, según la fase u de trepa / bajaBalda */
function skiTrepaYSK(u, alto) { const n = SKI.ANIM.tres4.trepa.length, i = Math.round(Math.max(0, Math.min(1, u)) * (n - 1)), v = i / (n - 1), k = Math.max(0, Math.min(1, (v - .3) / .5)); return alto * k * k * (3 - 2 * k); }
function skiBajaYSK(u, alto) { const L = SKI.ANIM.tres4.bajaBalda, n = L.length, i = Math.round(Math.max(0, Math.min(1, u)) * (n - 1)), v = i / (n - 1); if (L[i].sentado || v < .5) return alto;
  const cae = Math.max(0, Math.min(1, (v - .55) / .3)); return Math.max(0, (alto - 21 * SKI.cell) * (1 - cae * cae)); }
/* ---------- capítulo 4 · el pie de éter de cerca: la suela, la huella y el empeine con el relieve ----------
   · suelaSK(put_, t, o) · la suela de la bota izquierda, de éter, con DENEGADO en relieve y del revés. o.pantalla: [cx, cy, alto en px], o.rot, o.relieve (0…1), o.a
   · huellaSK(put_, t, x, z, o) · la huella que deja en el polvo del suelo, en (x, o.y, z): o.ang (0 = la puntera hacia la derecha; radianes en el plano del suelo),
       o.largo (cm; 34 es su pie, súbelo si hay que leerla), o.pantalla: [cx, cy, largo en px] (de inserto, vista desde arriba), o.col ([r,g,b] del polvo; de serie claro), o.a, o.t0 (aparece en .15 s), o.espejo: false (para que DENEGADO se lea al derecho)
   · pieEterSK(put_, t, o) · el pie izquierdo de lado, de cerca (inserto): o.pantalla: [cx, cy, px por píxel], o.eter (0…1: el éter cubriendo la bota), o.relieve (0…1: DENEGADO del
       revés en bultos, que Grímr alisa), o.dir, o.a */
const REP_SUELA_SK = {};
function repSuelaAnchoSK(v) { const P = [[0, 5], [.05, 12], [.16, 17], [.36, 19], [.56, 14.5], [.68, 14], [.78, 15.5], [.93, 15], [1, 9]]; let i = 0; while (i < P.length - 2 && v > P[i + 1][0]) i++; const k = sm(clamp((v - P[i][0]) / (P[i + 1][0] - P[i][0]))); return lerp(P[i][1], P[i + 1][1], k); }
function repSuelaLzSK(modo, rel = 1, espejo = true) { const key = modo + '|' + rel + '|' + (espejo ? 1 : 0); if (REP_SUELA_SK[key]) return REP_SUELA_SK[key];
  const w = 44, h = 110, c = mk(w, h), g = c.getContext('2d'), huella = modo === 'huella';
  /* las letras, a lo largo del pie */
  const L = mk(h, w), lg = L.getContext('2d'); if (typeof pxText === 'function') { lg.save(); if (espejo) { lg.translate(h, 0); lg.scale(-1, 1); } pxText(lg, 'DENEGADO', 8, 11, 2, '#fff'); lg.restore(); }
  const ld = lg.getImageData(0, 0, h, w).data, letra = (x, y) => { const lx = y, ly = w - 1 - x; return lx >= 0 && ly >= 0 && lx < h && ly < w && ld[(ly * h + lx) * 4 + 3] > 0; };
  const im = g.createImageData(w, h), d = im.data, set = (x, y, col, a = 255) => { const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = a; };
  for (let y = 0; y < h; y++) { const v = y / (h - 1), hw = repSuelaAnchoSK(v), cx = 21.5 + (v < .5 ? -1.5 * Math.sin(v * PI * 2) : 0); for (let x = 0; x < w; x++) { const dq = hw - Math.abs(x + .5 - cx); if (dq < 0) continue;
      const tacon = v > .655 && v < .675, le = letra(x, y) && rel > 0;
      if (huella) { if (tacon) continue; const roto = hsh(x * 3 + 1, y * 7 + 2) < .1 + (dq < 2 ? .3 : 0); if (roto) continue; set(x, y, [255, 255, 255], le ? 255 : dq < 1.6 ? 150 : 84 + Math.floor(hsh(x, y) * 30)); continue; }
      let col = [18, 12, 30]; if (dq < 1.2) col = [44, 30, 82]; else if (dq < 2.4 && x + .5 < cx) col = [70, 46, 124]; else if (tacon) col = [6, 4, 12];
      if (le) { const arr = letra(x - 1, y - 1), ab = letra(x + 1, y + 1); col = !arr ? [178 * rel + 18 * (1 - rel), 160 * rel + 12 * (1 - rel), 255 * rel + 30 * (1 - rel)] : !ab ? [56, 36, 104] : [84 * rel + 18 * (1 - rel), 52 * rel + 12 * (1 - rel), 150 * rel + 30 * (1 - rel)]; }
      else if (rel > 0 && letra(x - 1, y - 1)) col = [6, 4, 12];
      set(x, y, col); } }
  g.putImageData(im, 0, 0); return REP_SUELA_SK[key] = c; }
function suelaSK(put_, t, o = {}) { const pinta = () => { const [cx, cy, alto] = o.pantalla || [W / 2, H / 2, H * .8], c = repSuelaLzSK('suela', Math.round(clamp(o.relieve ?? 1) * 4) / 4, o.espejo !== false), s = alto / c.height;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(cx, cy); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(110,80,200,.16)'; ctx.beginPath(); ctx.ellipse(0, 0, c.width * s * .78, c.height * s * .56, 0, 0, TAU); ctx.fill();
    ctx.drawImage(c, -c.width * s / 2, -c.height * s / 2, c.width * s, c.height * s);
    /* un brillo que cruza el éter */ const k = (t * .25) % 1; ctx.globalAlpha = (o.a ?? 1) * .5 * Math.sin(k * PI); ctx.fillStyle = '#b6a6ff'; for (let j = 0; j < 3; j++) ctx.fillRect(Math.round((-c.width / 2 + 6 + j * 2) * s), Math.round((-c.height / 2 + 8 + k * (c.height - 30) + j * 3) * s), Math.round(3 * s), Math.round(s)); ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? 0, pinta); else pinta(); }
function huellaSK(put_, t, x, z, o = {}) { const e = o.t0 === undefined ? 1 : clamp((t - o.t0) / .15); if (e <= 0) return; const largo = o.largo ?? 34, ang = o.ang || 0, y = o.y ?? 0, col = o.col || [214, 204, 180];
  const pinta = () => { if (!o.pantalla && z - CAM.z < 15) return; const c0 = repSuelaLzSK('huella', 1, o.espejo !== false), key = 'tinte' + col.join(','); let c = c0[key]; if (!c) { c = c0[key] = mk(c0.width, c0.height); const g = c.getContext('2d'); g.drawImage(c0, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`; g.fillRect(0, 0, c.width, c.height); }
    if (o.pantalla) { const [cx, cy, lp] = o.pantalla, s = lp / c.height; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.a ?? .9) * e; ctx.translate(cx, cy); ctx.rotate(PI / 2 - ang); ctx.drawImage(c, -c.width * s / 2, -c.height * s / 2, c.width * s, c.height * s); ctx.restore(); T0(); return; }
    const ancho = largo * c.width / c.height, ca = Math.cos(ang), sa = Math.sin(ang), O = toPx(PJ(x, -y, z)), Lp = toPx(PJ(x + ca * largo / 2, -y, z + sa * largo / 2)), Wp = toPx(PJ(x + sa * ancho / 2, -y, z - ca * ancho / 2));
    /* lienzo (u hacia la derecha = ancho, v hacia abajo = del talón… la puntera está en v = 0) → suelo */
    const ax = (Wp[0] - O[0]) / (c.width / 2), ay = (Wp[1] - O[1]) / (c.width / 2), bx = -(Lp[0] - O[0]) / (c.height / 2), by = -(Lp[1] - O[1]) / (c.height / 2);
    ctx.save(); ctx.setTransform(ax, ay, bx, by, O[0] - ax * c.width / 2 - bx * c.height / 2, O[1] - ay * c.width / 2 - by * c.height / 2); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (o.a ?? .9) * e; ctx.drawImage(c, 0, 0); ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? z + 2, pinta); else pinta(); }
const REP_PIE_SK = {};
function repPieLzSK(eter, rel) { const key = eter + '|' + rel; if (REP_PIE_SK[key]) return REP_PIE_SK[key]; const w = 132, h = 78, c = mk(w, h), g = c.getContext('2d');
  const L = mk(100, 24), lg = L.getContext('2d'); if (typeof pxText === 'function') { lg.save(); lg.translate(100, 0); lg.scale(-1, 1); pxText(lg, 'DENEGADO', 2, 1, 2, '#fff'); lg.restore(); }
  const ld = lg.getImageData(0, 0, 100, 24).data, letra = (x, y) => { const lx = x - 17, ly = y - 46; return lx >= 0 && ly >= 0 && lx < 100 && ly < 24 && ld[(ly * 100 + lx) * 4 + 3] > 0; };
  const im = g.createImageData(w, h), d = im.data, set = (x, y, col) => { const k = (y * w + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; };
  /* la bota de lado, la puntera a la derecha: la caña (x 8…58), el empeine que baja y la puntera redonda; la suela, debajo */
  const techo = x => x < 46 ? 2 : x < 54 ? 2 + 28 * sm((x - 46) / 8) : x < 96 ? 30 + 15 * sm((x - 54) / 42) : 45 + 21 * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((x - 96) / 30, 2))));
  for (let x = 6; x < 128; x++) for (let y = 0; y < h; y++) { const yt = techo(x), x0 = 8 + (y > 50 ? 0 : 2 * Math.sin(y * .12)); if (y < yt || x < x0 || y > (x < 40 ? 76 : 72)) continue; if (x > 126) continue;
      const suela = y >= 67, borde = y - yt < 1.5 || x - x0 < 1.5, cubre = eter >= 1 || (x - 6) / 122 + hsh(Math.floor(x / 3), Math.floor(y / 3)) * .16 + Math.sin(y * .3) * .03 > 1 - eter * 1.16;
      let col;
      if (!cubre) { col = suela ? [22, 20, 28] : borde ? [20, 18, 26] : y < 12 && x < 58 ? [118, 122, 138] : (x + y * 2) % 23 === 0 ? [58, 54, 68] : y - yt < 5 ? [62, 58, 74] : [46, 44, 54]; if (!suela && y > 12 && y < 15 && x < 58) col = [182, 186, 200]; }
      else { col = suela ? [10, 6, 18] : borde ? [44, 30, 82] : y - yt < 4 ? [84, 52, 150] : [18, 12, 30];
        if (!suela && !borde) { const br = Math.abs((x - 30) - (y - yt) * 1.4); if (y - yt > 4 && y - yt < 7 && x > 58 && x < 118) col = [120, 96, 210]; if (x > 14 && x < 18 && y > 8 && y < 42) col = [70, 46, 124]; if (x > 100 && x < 112 && y - yt > 8 && y - yt < 10) col = [178, 160, 255];
          if (rel > 0 && letra(x, y)) { const arr = letra(x - 1, y - 1), ab = letra(x + 1, y + 1), q = rel; col = !arr ? [18 + 160 * q, 12 + 148 * q, 30 + 225 * q] : !ab ? [18 + 20 * q, 12 + 12 * q, 30 + 40 * q] : [18 + 66 * q, 12 + 40 * q, 30 + 120 * q]; }
          else if (rel > 0 && letra(x - 1, y - 1)) col = [18 - 10 * rel, 12 - 7 * rel, 30 - 16 * rel]; } }
      set(x, y, col); }
  g.putImageData(im, 0, 0); return REP_PIE_SK[key] = c; }
function pieEterSK(put_, t, o = {}) { const pinta = () => { const [cx, cy, s] = o.pantalla || [W / 2, H / 2, 6], c = repPieLzSK(Math.round(clamp(o.eter ?? 1) * 16) / 16, Math.round(clamp(o.relieve ?? 1) * 8) / 8), dir = o.dir === -1 ? -1 : 1;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(cx), Math.round(cy)); ctx.scale(dir, 1);
    ctx.fillStyle = 'rgba(8,10,20,.35)'; ctx.fillRect(Math.round(-62 * s), Math.round(34 * s), Math.round(126 * s), Math.round(4 * s));
    ctx.drawImage(c, Math.round(-c.width / 2 * s), Math.round(-c.height / 2 * s), Math.round(c.width * s), Math.round(c.height * s));
    if ((o.eter ?? 1) > 0) { /* el brillo morado que recorre el éter recién puesto */ const k = (t * .3) % 1; ctx.globalAlpha = (o.a ?? 1) * .6 * Math.sin(k * PI); ctx.fillStyle = '#b6a6ff'; ctx.fillRect(Math.round((-40 + k * 80) * s), Math.round((-2 + k * 22) * s), Math.round(5 * s), Math.round(s)); ctx.fillRect(Math.round((-38 + k * 80) * s), Math.round((-1 + k * 22) * s), Math.round(2 * s), Math.round(s)); }
    ctx.restore(); T0(); };
  if (put_) put_(o.zs ?? 0, pinta); else pinta(); }
/* un monstruo en el mundo */
const REP_EXTRA_SK = { brusca: ['papel', 'mira', 'agua', 'alga', 'gorro'], brann: [], ogro: ['cuchara'], escarchero: [], pim: ['sudor'] };
function monstruoSK(put_, t, id, x, z, o = {}) {
  const E = ELENCO[id], A = REP_ANIM_SK[id]; if (!E || !A) return null;
  const an0 = id === 'brusca' && o.anim ? repBrusca6AnimSK(o.anim, o) : o.anim, anim = A[an0] ? an0 : 'reposo', L = A[anim], T = (REP_ANIM_T_SK[id][anim] || .3) * (o.lento || 1), una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SK[id] || []).includes(anim));
  let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 || 0)) / T); i = una ? Math.min(Math.max(0, i), L.length - 1) : ((i % L.length) + L.length) % L.length;
  const f = { anim, i };
  if (o.expr) f.expr = o.expr; if (o.vuelve) f.vuelve = 1; if (o.mira && id !== 'brusca') f.mira = o.mira;
  if ((o.habla ?? repHablaSK(id, t)) && Math.floor(t * 9) % 2 === 0) f.boca = 1;
  for (const key of REP_EXTRA_SK[id] || []) if (o[key] !== undefined) f[key] = key === 'papel' ? Math.round(repClampSK(o[key]) * 6) / 6 : o[key];
  const fr = L[i] || {}, tumb = id === 'pim' && fr.atrapado || id === 'escarchero' && (fr.rot || 0) < -1.2;
  const R = repPintaSK(put_, id, f, x, z, o, tumb ? 10 : E.cab);
  if (typeof POS !== 'undefined' && /^trasgo\d$/.test(id) && POS[id] !== undefined && POS.trasgos === undefined) POS.trasgos = POS[id];
  /* dónde están las cosas que otros necesitan: la mano que tira (trasgos), el farol (trasgo2) */
  const k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0;
  if (/^trasgo\d$|^pim$/.test(id)) R.mano = [x + dir * 8 * cm, y + 14 * cm, z - 1];
  if (id === 'trasgo2') R.farol = [x - dir * 6 * cm, y + 8 * cm, z - 1];
  /* capítulo 4: dónde muerde Brusca la soga (el cabo de arriba) */
  if (id === 'brusca' && (anim === 'muerdeSoga' || anim === 'tiraSoga') && typeof elencoCanvas === 'function') { const G = elencoCanvas(id, f).grid, p = (G && G.boca) || REP_BRUSCA_SOGA_SK; R.boca = [x + dir * p[0] * cm, y - p[1] * cm, z - 1]; }
  /* capítulo 5: el hocico y la testuz de Brusca */
  if (id === 'brusca' && (REP_CAP5_SK.brusca.includes(anim) || REP_CAP6_SK.brusca.includes(anim)) && typeof elencoCanvas === 'function') { const G = elencoCanvas(id, f).grid; if (G && G.boca) R.boca = [x + dir * G.boca[0] * cm, y - G.boca[1] * cm, z - 1]; if (G && G.testa) R.testa = [x + dir * G.testa[0] * cm, y - G.testa[1] * cm, z - 1]; if (G && G.papel) R.papel = [x + dir * G.papel[0] * cm, y - G.papel[1] * cm, z - 1]; }
  return R; }
/* cuánto avanza (cm) en dt segundos con una animación, para que los pies no patinen (multiplícalo por dir) */
function pasoSK(id, anim, dt, o = {}) { const k = (o.k ?? 1) / (o.lento || 1);
  if (id === 'ski') { const v = o.vista || 'tres4', a = (SKI.AVANCE[v] || {})[anim] || 0, T = (SKI.ANIM_T[v] || {})[anim] || 1; return a * SKI.cell * k * dt / T; }
  const a = (REP_AVANCE_SK[id] || {})[anim] || 0, T = (REP_ANIM_T_SK[id] || {})[anim] || 1; return a * REP_CELL_SK * k * dt / T; }
/* el casco que vuela (o.giro en radianes) y la espada clavada (o.ang, o.hunde = píxeles bajo la nieve) */
function cascoSK(put_, t, x, y, z, o = {}) { return repPintaSK(put_, 'cascoSK', { giro: o.giro || 0 }, x, z, { ...o, y, sombra: o.sombra ?? y < 40, pos: false }, 4); }
function espadaSK(put_, t, x, z, o = {}) { return repPintaSK(put_, 'espadaSK', { ang: Math.round((o.ang || 0) * 20) / 20 }, x, z, { ...o, pos: false, sombra: o.sombra ?? false }, 20); }

/* =====================================================================
   EL ÉTER · eterFxSK(x, y, z, t0, o): sobre un punto del mundo (y = alto en cm), en píxeles del tamaño de los de SKI.
   Fases (de t0 a t0 + dur): brota (gotas negras que salen), cubre (la mancha crece con el borde vivo y dos regueros),
   brilla (halo violeta, chispas, un brillo que la cruza) y se alisa (queda un óvalo liso con un reflejo).
   Después, o.queda (de serie) deja el parche brillante; o.queda: false lo apaga. o.herida: antes de t0, la herida (sin gore).
   Llámalo dentro de put_ (la z de lo que cura) o después de flush().
   ===================================================================== */
const REP_ETER_SK = { E: 'rgb(18,12,30)', e: 'rgb(84,52,150)', q: 'rgb(178,160,255)', u: 'rgb(44,30,82)', Z: 'rgb(255,255,255)', x: 'rgb(116,26,38)', X: 'rgb(190,48,56)' };
function eterFxSK(x, y, z, t0, o = {}) {
  if (typeof CAM === 'undefined' || z - CAM.z < 15) return;
  const t = o.t ?? (typeof T_TP !== 'undefined' ? T_TP : 0), D = o.dur ?? 2.6, u = (t - t0) / D, R = o.r ?? 4, cell = pxCell('ski', z, o.k ?? 1), [fx, fy] = pxFoot(x, y, z), sd = o.semilla ?? 3;
  if (u < 0 && !o.herida) return;
  const apaga = o.queda === false && u > 1 ? 1 - (u - 1) * D / .35 : 1; if (apaga <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = (o.a ?? 1) * apaga;
  const cx = Math.round(fx / cell) * cell, cy = Math.round(fy / cell) * cell, P = (i, j, c) => { ctx.fillStyle = REP_ETER_SK[c] || c; ctx.fillRect(cx + i * cell, cy + j * cell, cell, cell); };
  if (u < 0) { /* la herida: un tajo oscuro, poco más */ for (let i = -R + 1; i < R; i++) { P(i, Math.round(i * .4), 'x'); if (Math.abs(i) < R / 2) P(i, Math.round(i * .4) - 1, 'X'); } ctx.restore(); T0(); return; }
  const fin = u > 1, ua = Math.min(u, 1);
  /* el radio de la mancha y lo vivo del borde */
  const crece = ua < .25 ? .45 * (ua / .25) : ua < .55 ? .45 + .55 * ((ua - .25) / .3) : ua < .75 ? 1 : 1 - .25 * ((ua - .75) / .25), vivo = ua < .75 ? 1 : 1 - (ua - .75) / .25;
  const r0 = R * crece, ox = o.ovalo ?? 1.25;
  /* el halo violeta (brilla) */
  const halo = ua > .45 && !fin ? Math.sin(Math.min(1, (ua - .45) / .4) * Math.PI) : fin ? .12 + .08 * Math.sin(t * 2.3) : 0;
  if (halo > .02) { ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * cell * 3.2); gr.addColorStop(0, `rgba(130,90,230,${.55 * halo})`); gr.addColorStop(1, 'rgba(60,30,140,0)');
    ctx.fillStyle = gr; ctx.fillRect(cx - R * cell * 3.2, cy - R * cell * 3.2, R * cell * 6.4, R * cell * 6.4); ctx.globalCompositeOperation = 'source-over'; }
  const Rm = Math.ceil(R * 1.6) + 2;
  for (let j = -Rm; j <= Rm; j++) for (let i = -Rm; i <= Rm; i++) {
    const a = Math.atan2(j, i / ox), w = vivo * (.22 * Math.sin(3 * a + t * 2.2 + sd) + .14 * Math.sin(5 * a - t * 3.1 + sd * 2)), rr = r0 * (1 + w), d = Math.hypot(i / ox, j);
    if (d > rr) continue;
    let c = d > rr - 1 ? 'e' : 'E';
    if (d < rr - 1 && (i + j) % 3 === 0 && d > rr * .5) c = 'u';
    if (Math.hypot(i + r0 * .35, j + r0 * .35) < Math.max(.8, r0 * .22)) c = 'q';
    P(i, j, c); }
  /* el brillo que cruza (brilla) y el que queda (lento) */
  const bt = fin ? ((t - t0 - D) % 3.2) / .6 : (ua - .5) / .25;
  if (bt > 0 && bt < 1) { const bx = Math.round(-r0 * ox + bt * 2 * r0 * ox); for (let j = -Math.ceil(r0); j <= Math.ceil(r0); j++) { const i = bx - j; if (Math.hypot(i / ox, j) < r0 - .5) P(i, j, j % 2 ? 'q' : 'Z'); } }
  /* brota: gotas negras que salen y vuelven */
  if (ua < .55) { const k = ua < .25 ? ua / .25 : 1 - (ua - .25) / .3; for (let n = 0; n < 7; n++) { const an = repHashSK(n, sd) * REP_TAU_SK, dd = R * (.5 + .9 * k) * (.6 + .5 * repHashSK(n, sd + 1));
    const i = Math.round(Math.cos(an) * dd * ox), j = Math.round(Math.sin(an) * dd); P(i, j, 'E'); if (repHashSK(n, 7) < .5) P(i + 1, j, 'e'); } }
  /* cubre: dos regueros que bajan y se recogen */
  if (ua > .2 && ua < .85) { const k = Math.sin((ua - .2) / .65 * Math.PI); for (const [i0, s] of [[-1, 1], [2, .7]]) { const L = Math.round(k * R * s); for (let j = 1; j <= L; j++) P(i0, Math.round(r0) + j - 1, j === L ? 'e' : 'E'); } }
  /* chispas violetas alrededor (brilla) */
  if (ua > .5 && ua < .85) for (let n = 0; n < 6; n++) { if (Math.floor(t * 12 + n * 3) % 3) continue; const an = repHashSK(n, sd + 4) * REP_TAU_SK, dd = R * (1.4 + .6 * repHashSK(n, 9));
    P(Math.round(Math.cos(an) * dd * ox), Math.round(Math.sin(an) * dd), n % 2 ? 'q' : 'Z'); }
  ctx.restore(); T0();
}

/* =====================================================================
   EL CARRO DE LA PAGA · de dos ruedas, tablones con herrajes, tres cofres con flejes y cerradura, un farol en su vara y el
   banderín gris de la compañía. Las ruedas giran con lo que ha rodado (o.dist, de serie x) y el carro traquetea.
   ===================================================================== */
const REP_PAL_CARRO_SK = { K: REP_K_SK,
  W: [178, 132, 86], A: [150, 108, 68], B: [118, 82, 52], C: [88, 60, 40], D: [62, 42, 30],
  S: [190, 196, 208], s: [128, 134, 148], t: [82, 86, 100], I: [96, 98, 108], i: [64, 66, 76],
  O: [244, 198, 92], o: [180, 130, 48], Y: [255, 236, 150], G: [160, 164, 176], g: [124, 128, 142], c: [94, 98, 112], F: [230, 230, 236], k: [24, 18, 20] };
function repCarroSK(o = {}) {
  const C = repCuadroSK(112, 76, 54, 75), a = o.giro || 0, b = o.dy || 0, n = o.cofres ?? 3, MAD = 'WABCD', MDO = 'ABCDD', HIE = 'SSstt';
  const rueda = (cx, cy, r, lejos) => C.capa(g => { repElSK(g, cx, cy, r, r, lejos ? 'sstti' : 'SSsti');
    repElSK(g, cx, cy, r - 1.6, r - 1.6, lejos ? 'BCCDD' : MAD); repElSK(g, cx, cy, r - 3.2, r - 3.2, 'kkkkk', { rim: false, borde: false });
    for (let s = 0; s < 8; s++) { const an = a + s * Math.PI / 4; repTuboSK(g, [[cx + Math.cos(an) * 2, cy + Math.sin(an) * 2], [cx + Math.cos(an) * (r - 2.5), cy + Math.sin(an) * (r - 2.5)]], .9, lejos ? 'BBCDD' : 'WABCD'); }
    repElSK(g, cx, cy, 2.6, 2.6, HIE); repPonSK(g, cx, cy, 't');
    for (let s = 0; s < 8; s++) { const an = a + s * Math.PI / 4 + .4; repSobreSK(g, cx + Math.cos(an) * (r - .6), cy + Math.sin(an) * (r - .6), 'k'); } });
  /* la vara y la rueda lejanas, el banderín */
  rueda(6, -16 + b, 12, true);
  C.capa(g => { repTuboSK(g, [[-25, -30 + b], [-27, -58 + b]], .9, MAD); const ph = o.ondea || 0;
    repPolSK(g, [[-27, -57 + b], [-14, -55 + b + Math.round(Math.sin(ph) * 1.5)], [-17, -52 + b + Math.round(Math.sin(ph + 1))], [-14, -49 + b + Math.round(Math.sin(ph + 2) * 1.5)], [-27, -50 + b]], 'GGgcc', { cur: .6 });
    repFilasSK(g, -24, -55 + b, ['.F.', 'FgF', '.F.']); });
  /* la caja: tablones de lado, la tapa vista desde arriba, herrajes y clavos */
  C.capa(g => { repPolSK(g, [[-30, -34 + b], [30, -34 + b], [35, -38 + b], [-25, -38 + b]], 'WWABC', { cur: .4 });
    repPolSK(g, [[-30, -34 + b], [30, -34 + b], [30, -18 + b], [-30, -18 + b]], MAD, { cur: .5 });
    for (const y of [-30, -26, -22]) repLineaSK(g, -29, y + b, 29, y + b, 'C', true);
    for (const x of [-29, -10, 10, 29]) { repLineaSK(g, x, -33 + b, x, -19 + b, 'I', true); repPonSK(g, x, -32 + b, 's'); repPonSK(g, x, -20 + b, 's'); }
    for (let x = -26; x <= 26; x += 6) for (const y of [-31, -27, -23]) repSobreSK(g, x + ((y & 2) ? 3 : 0), y + b, 'D'); });
  /* la lanza para tirar (delante, a la derecha) con su travesaño */
  C.capa(g => { repTuboSK(g, [[30, -22 + b], [50, -19]], 1.5, MAD); repTuboSK(g, [[50, -24], [50, -14]], 1.3, MAD); repPonSK(g, 50, -19, 's'); });
  /* los cofres */
  const cofre = (x0, y0, w, h, abierto) => C.capa(g => { repPolSK(g, [[x0, y0], [x0 + w, y0], [x0 + w, y0 - h], [x0, y0 - h]], MDO, { cur: .5 });
    if (!abierto) { repElSK(g, x0 + w / 2, y0 - h, w / 2 + .3, 3, 'WABCD', { l: .2 }); }
    else { repPolSK(g, [[x0 - 1, y0 - h], [x0 + w + 1, y0 - h], [x0 + w - 2, y0 - h - 8], [x0 + 2, y0 - h - 8]], MDO, { cur: .4 }); repLineaSK(g, x0 + 1, y0 - h - 1, x0 + w - 1, y0 - h - 1, 'o');
      for (let i = 1; i < w; i += 2) repPonSK(g, x0 + i, y0 - h - (i % 4 ? 1 : 2), i % 3 ? 'O' : 'Y'); }
    for (const fx of [x0 + 2, x0 + w - 2]) repLineaSK(g, fx, y0 - 1, fx, y0 - h - (abierto ? 0 : 2), 'I', true);
    repLineaSK(g, x0, y0 - 1, x0 + w, y0 - 1, 'i', true);
    repFilasSK(g, Math.round(x0 + w / 2) - 1, y0 - h + 2, ['OOO', 'OkO', 'oOo']); });
  if (n >= 1) cofre(-24, -36 + b, 18, 10, false);
  if (n >= 2) cofre(-3, -36 + b, 15, 8, o.abierto);
  if (n >= 3) cofre(14, -36 + b, 12, 7, false);
  if (n >= 4) cofre(-20, -47 + b, 12, 6, false);
  /* el farol colgado de la vara */
  C.capa(g => { repLineaSK(g, -27, -58 + b, -31, -58 + b, 't'); repLineaSK(g, -31, -58 + b, -31, -55 + b, 't'); repFilasSK(g, -33, -55 + b, ['.ttt.', 'tOOOt', 'tOYOt', 'tOOOt', '.ttt.']); });
  rueda(-2, -12 + b, 12, false);
  return C.out;
}
if (typeof ELENCO !== 'undefined') ELENCO.carroSK = { nombre: 'El carro de la paga', rol: 'carro de dos ruedas con los cofres de la Compañía Gris', pal: REP_PAL_CARRO_SK, cell: REP_CELL_SK, foot: 54, suelo: 75, sombraW: 50,
  frame(o = {}) { return repCarroSK(o); } };
function carroPagaSK(put_, t, x, z, o = {}) {
  const k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1, dist = (o.dist ?? x) * dir, r = 12 * REP_CELL_SK * k, giro = ((dist / r) % (Math.PI / 4) + Math.PI / 4) % (Math.PI / 4);
  const fi = Math.floor(giro / (Math.PI / 4) * 6), dy = o.quieto ? 0 : (fi % 3 === 0 ? 1 : 0), cm = REP_CELL_SK * k, y = o.y ?? 0;
  const f = { giro: fi / 6 * Math.PI / 4, dy, cofres: o.cofres ?? 3, abierto: o.abierto ? 1 : 0, ondea: Math.floor(t * 5) % 3 * 2 };
  const R = repPintaSK(put_, 'carroSK', f, x, z, { ...o, pos: false }, 40);
  R.lanza = [x + dir * 50 * cm, y + 19 * cm, z]; R.farol = [x - dir * 31 * cm, y + 53 * cm, z - 2]; R.cofre = [x + dir * 4 * cm, y + 44 * cm, z - 1];
  /* las cuerdas hasta las manos de quien tira */
  if (o.cuerdas && z - CAM.z > 15) put_(z - 1.5, () => { const [lx, ly] = pxFoot(R.lanza[0], R.lanza[1], z), cl = pxCell('carroSK', z, k);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(122,96,62)'; ctx.lineWidth = Math.max(1, cl);
    for (const p of o.cuerdas) { const [px, py] = pxFoot(p[0], p[1], p[2] ?? z), mx = (lx + px) / 2, my = (ly + py) / 2 + cl * 3; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(mx, my, px, py); ctx.stroke(); }
    ctx.restore(); T0(); });
  return R; }

/* =====================================================================
   LOS BOCADILLOS DEL REPARTO (el estándar de 17_bocadillos.js con cinco materiales nuevos)
   contrato (SKI: papel de contrato rasgado, tinta negra que llega húmeda y violeta) · runas (Grímr: piedra tallada con runas
   ámbar que laten en el borde; el retrato es la máscara encendida en su nicho) · cuero (Brann: cuero con costura y remaches)
   · estraza (Pim y el coro: papel de estraza arrugado, a lápiz; el de Pim tiembla) · olla (el ogro: hierro de olla con hollín,
   remaches y el mango asomando).
   ===================================================================== */
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, caja, ovalo, disco, anillo, linea, ruido, encima, mix, osc, cla, RZ, capa, capaZ, tornillo, cinta } = K;
  const tab = (u, Z, fondo, borde) => { const T = Z.tab; R(u, T.x, T.y, T.w, T.h, borde); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, fondo); };
  /* una runa de 3×5 (del Futhark joven, inventada por semilla): un palo y dos ramas */
  const runa = (u, x, y, s, c) => { R(u, x + 1, y, 1, 5, c); const a = Math.floor(hsh(s, 1) * 4), b = Math.floor(hsh(s, 2) * 4);
    if (a === 0) { P(u, x, y + 1, c); P(u, x + 2, y + 1, c); } else if (a === 1) { P(u, x + 2, y, c); P(u, x + 2, y + 2, c); } else if (a === 2) { P(u, x, y, c); P(u, x + 2, y + 2, c); } else { P(u, x + 2, y + 1, c); P(u, x + 2, y + 3, c); }
    if (b === 0) P(u, x, y + 3, c); else if (b === 1) { P(u, x, y + 4, c); P(u, x + 2, y + 4, c); } else if (b === 2) P(u, x + 2, y + 3, c); };
  /* ---------- CONTRATO (SKI): papel de contrato rasgado, la tinta llega húmeda (violeta, como el éter) y seca a negro ---------- */
  F.contrato = { entrada: 'cae', letra: 'pluma', sonido: 'plumilla', mayus: false,
    colores(S, id, K) { return { papel: [236, 226, 202], tinta: [22, 18, 22], humeda: [70, 44, 120], borde: [120, 100, 76], linea: [196, 180, 150], sello: [150, 40, 46], tabTinta: [22, 18, 22], marca: [150, 40, 46] }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 52, tabSube: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; R(u, 0, 0, w, h, C.borde); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [150, 120, 80], .06, 21, .3); for (const y of [16, 29, 42]) for (let x = 47; x < w - 6; x += 2) P(u, x, y, C.linea);
        R(u, 45, 3, 1, h - 6, mix(C.sello, C.papel, .55)); for (let x = w - 40; x < w - 8; x++) if (hsh(x, 2) < .7) P(u, x, h - 4, C.linea);
        R(u, w - 46, h - 7, 1, 3, C.linea); R(u, w - 47, h - 6, 3, 1, C.linea); });
      /* el borde rasgado: arriba, abajo y el lado derecho mordido */
      for (let x = 0; x < w; x++) { const a = Math.floor(hsh(x * .7, 3) * 3), b = Math.floor(hsh(x * .5, 8) * 3); u.clearRect(x, 0, 1, a); u.clearRect(x, h - b, 1, b); if (a) P(u, x, a, osc(C.papel, .12)); }
      for (let y = 0; y < h; y++) { const c = 2 + Math.floor(hsh(y * .6, 5) * 5) + (y > h * .55 ? 3 : 0); u.clearRect(w - c, y, c, 1); P(u, w - c - 1, y, osc(C.papel, .18)); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, [250, 248, 242]); R(u, s.x, s.y, s.w, s.h, [70, 70, 86]); for (let y = s.y + 3; y < s.y + s.h; y += 5) R(u, s.x, y, s.w, 1, [78, 78, 96]);
      R(u, s.x + s.w - 9, s.y - 4, 2, 7, [150, 154, 166]); R(u, s.x + s.w - 6, s.y - 4, 2, 7, [150, 154, 166]); R(u, s.x + s.w - 9, s.y - 4, 5, 1, [190, 194, 206]); },
    pestana(u, Z) { const T = Z.tab; R(u, T.x, T.y, T.w, T.h, Z.C.papel); for (let x = T.x; x < T.x + T.w; x++) if (hsh(x, 9) < .4) u.clearRect(x, T.y, 1, 1); R(u, T.x, T.y + T.h - 1, T.w, 1, osc(Z.C.papel, .12)); },
    vivoAlto(Z) { /* una gota de tinta que cae de la última letra de vez en cuando */ const k = (Z.t * .5) % 1; if (k > .25 || !Z.parts.length) return; RZ(Z, 47, 44 + k * 10, 1, 1, Z.C.humeda, 1 - k * 4); } };
  /* ---------- RUNAS (Grímr): piedra tallada; las runas del borde laten en ámbar; la letra se graba ---------- */
  F.runas = { entrada: 'sello', letra: 'grabado', sonido: 'piedra', mayus: true,
    colores(S, id, K) { return { piedra: [72, 74, 82], tinta: [255, 222, 160], luz: [120, 70, 30], ambar: [252, 182, 60], oscuro: [40, 40, 48], claro: [112, 114, 124], fondo: [72, 74, 82], tabTinta: [255, 222, 160], marca: [252, 182, 60] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tx: 50, ty: 8, tabX: 50, tabSube: 6 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 2, C.oscuro); caja(u, 1, 1, w - 2, h - 2, 2, C.piedra);
      encima(u, () => { ruido(u, 0, 0, w, h, [255, 255, 255], .05, 31, .25); ruido(u, 0, 0, w, h, [0, 0, 0], .08, 32, .3);
        R(u, 1, 1, w - 2, 1, C.claro); R(u, 1, 1, 1, h - 2, C.claro); R(u, 1, h - 2, w - 2, 1, C.oscuro); R(u, w - 2, 1, 1, h - 2, C.oscuro);
        for (let k = 0; k < 7; k++) { const x0 = Math.floor(hsh(k, 41) * w), y0 = Math.floor(hsh(k, 42) * h); linea(u, x0, y0, x0 + 6 - Math.floor(hsh(k, 43) * 12), y0 + 4, C.oscuro); } });
      /* las bandas de runas apagadas (talladas) */
      for (let x = 48, s = 0; x < w - 8; x += 5, s++) { runa(u, x, 1, s, C.oscuro); runa(u, x, h - 6, s + 50, C.oscuro); } },
    capas(Z, K) { const C = Z.C, w = Z.wu, h = Z.hu; return { runas: K.capa(Z, u => { for (let x = 48, s = 0; x < w - 8; x += 5, s++) { runa(u, x, 1, s, C.ambar); runa(u, x, h - 6, s + 50, C.ambar); } }) }; },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 2, C.claro); disco(u, cx, cy, s.w / 2 + 1, C.oscuro); disco(u, cx, cy, s.w / 2 - 1, [26, 22, 28]);
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; P(u, Math.round(cx + Math.cos(a) * (s.w / 2 + .5) - .5), Math.round(cy + Math.sin(a) * (s.w / 2 + .5) - .5), C.ambar); } },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, C.oscuro); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, mix(C.piedra, C.oscuro, .4)); },
    caraFondo(Z, K, f, fx, fy, k) { const g = Z.g, s = Z.L.slot, p = Z.p, cx = Z.x + (s.x + s.w / 2) * p, cy = Z.y + (s.y + s.h / 2) * p, a = .35 + .2 * Math.sin(Z.t * 2.1);
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s.w / 2 * p); gr.addColorStop(0, `rgba(252,170,60,${a})`); gr.addColorStop(1, 'rgba(252,140,40,0)'); g.fillStyle = gr; g.fillRect(cx - s.w / 2 * p, cy - s.h / 2 * p, s.w * p, s.h * p); },
    vivoAlto(Z) { const c = Z.L.capas && Z.L.capas.runas; if (!c) return; capaZ(Z, c, .45 + .35 * Math.sin(Z.t * 2.1));
      /* un pulso que recorre las runas */ const w = Z.wu, x = 48 + ((Z.t * 26) % (w - 56)); RZ(Z, x, 0, 3, 7, [255, 210, 120], .35); RZ(Z, w - x, Z.hu - 7, 3, 7, [255, 210, 120], .35); } };
  /* ---------- CUERO (Brann): cuero curtido, costura de hilo claro, remaches de latón y la marca de la compañía ---------- */
  F.cuero = { entrada: 'pega', letra: 'sube', sonido: 'cuero', mayus: false,
    colores(S, id, K) { return { cuero: [108, 68, 42], tinta: [250, 236, 206], costura: [222, 196, 150], oscuro: [62, 38, 24], laton: [232, 188, 86], fondo: [108, 68, 42], tabTinta: [250, 236, 206], marca: [232, 188, 86] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tx: 50, tabX: 8, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 4, C.oscuro); caja(u, 1, 1, w - 2, h - 2, 3, C.cuero);
      encima(u, () => { ruido(u, 0, 0, w, h, [40, 24, 14], .14, 51, .35); ruido(u, 0, 0, w, h, [170, 120, 80], .06, 52, .35); R(u, 2, 2, w - 4, 1, cla(C.cuero, .2)); });
      for (let x = 5; x < w - 5; x += 3) { P(u, x, 3, C.costura); P(u, x, h - 4, C.costura); } for (let y = 5; y < h - 5; y += 3) { P(u, 3, y, C.costura); P(u, w - 4, y, C.costura); }
      for (const [x, y] of [[4, 4], [w - 7, 4], [4, h - 7], [w - 7, h - 7]]) tornillo(u, x, y, C.laton);
      /* la marca a fuego de la Compañía Gris: un escudo con una torre */
      const mx = w - 22, my = h - 18; for (let j = 0; j < 12; j++) { const hw = j < 8 ? 6 : 6 - (j - 7); R(u, mx - hw, my + j, 2 * hw, 1, mix(C.cuero, C.oscuro, .55)); } R(u, mx - 2, my + 2, 4, 6, mix(C.cuero, C.costura, .3)); R(u, mx - 3, my + 2, 1, 1, mix(C.cuero, C.costura, .3)); R(u, mx + 2, my + 2, 1, 1, mix(C.cuero, C.costura, .3)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; caja(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 3, C.oscuro); caja(u, s.x, s.y, s.w, s.h, 2, [92, 104, 120]); for (let y = s.y + 2; y < s.y + s.h; y += 4) R(u, s.x, y, s.w, 1, [100, 112, 128]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, C.oscuro); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, mix(C.oscuro, C.cuero, .35)); } };
  /* ---------- ESTRAZA (Pim, el coro): papel de estraza arrugado, escrito a lápiz; el de Pim tiembla de nervios ---------- */
  F.estraza = { entrada: 'pop', letra: 'rotulador', sonido: 'papel', mayus: false,
    colores(S, id, K) { const coro = S.variante === 'coro'; return { papel: coro ? [190, 152, 104] : [200, 164, 114], tinta: [40, 34, 30], pliegue: [168, 132, 88], luz: [222, 190, 142], fondo: coro ? [190, 152, 104] : [200, 164, 114], tabTinta: [40, 34, 30], marca: [120, 80, 50] }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tabX: 6, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z; R(u, 1, 0, w - 2, h, C.papel); R(u, 0, 1, w, h - 2, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [110, 80, 50], .1, 61, .3);
        for (let k = 0; k < 9; k++) { const x0 = Math.floor(hsh(k, 61) * w), y0 = Math.floor(hsh(k, 62) * h), x1 = x0 + Math.floor((hsh(k, 63) - .5) * 70), y1 = y0 + Math.floor((hsh(k, 64) - .5) * 40); linea(u, x0, y0, x1, y1, C.pliegue); linea(u, x0 + 1, y0, x1 + 1, y1, C.luz); }
        if (S.variante === 'coro') for (let k = 0; k < 3; k++) { const x0 = 60 + k * 50; for (let y = 0; y < h; y++) if (hsh(y, k + 70) < .5) P(u, x0 + Math.floor(hsh(y, k) * 2), y, C.pliegue); }
        else { ovalo(u, w - 30, h - 14, 9, 6, mix(C.papel, [120, 90, 50], .25)); } });
      for (let x = 0; x < w; x += 1) { if (hsh(x, 66) < .12) u.clearRect(x, 0, 1, 1); if (hsh(x, 67) < .12) u.clearRect(x, h - 1, 1, 1); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x, s.y, s.w, s.h, mix(C.papel, [255, 255, 255], .35)); cinta(u, s.x - 3, s.y - 3, 12, 5); cinta(u, s.x + s.w - 9, s.y + s.h - 2, 12, 5); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, C.pliegue); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, C.luz); },
    mueve(Z) { if (!Z.S.tiembla) return null; const t = Z.t, on = Z.d && t - Z.d.t < Z.d.tw + .3; return on ? { dx: Math.round(Math.sin(t * 40) * .6), dy: Math.round(Math.cos(t * 33) * .5) } : null; } };
  /* ---------- OLLA (el ogro): hierro colado con hollín, remaches, borde brillante y el mango de la olla asomando ---------- */
  F.olla = { entrada: 'cae', letra: 'sube', sonido: 'olla', mayus: false,
    colores(S, id, K) { return { hierro: [66, 68, 76], tinta: [236, 232, 220], borde: [140, 142, 152], oscuro: [34, 34, 40], cobre: [200, 138, 70], fondo: [66, 68, 76], tabTinta: [236, 232, 220], marca: [200, 138, 70] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tx: 50, tabX: 30, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 6, C.oscuro); caja(u, 1, 1, w - 2, h - 2, 5, C.hierro);
      encima(u, () => { ruido(u, 0, 0, w, h, [0, 0, 0], .14, 71, .4); ruido(u, 0, 0, w, h, [160, 160, 170], .04, 72, .5); R(u, 4, 2, w - 8, 1, C.borde); R(u, 3, 3, w - 6, 1, mix(C.borde, C.hierro, .5));
        for (let k = 0; k < 5; k++) { const x0 = 20 + k * 37; for (let y = 6; y < h - 4; y++) if (hsh(y, k + 80) < .45) P(u, x0 + Math.floor(Math.sin(y * .3 + k) * 2), y, [34, 32, 36]); } });
      for (let x = 12; x < w - 10; x += 22) { tornillo(u, x, 5, C.cobre); tornillo(u, x + 11, h - 7, C.cobre); }
      /* el mango, por la izquierda */
      R(u, -8, 18, 9, 4, C.oscuro); R(u, -7, 19, 8, 2, C.borde); disco(u, -8, 20, 4, C.oscuro); u.clearRect(-9, 19, 2, 2); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; disco(u, cx, cy, s.w / 2 + 2, C.oscuro); disco(u, cx, cy, s.w / 2 + 1, C.borde); disco(u, cx, cy, s.w / 2 - 1, [92, 96, 108]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, C.oscuro); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, mix(C.hierro, C.borde, .3)); } };
  /* los timbres de los materiales nuevos */
  if (typeof BOCADILLO_TIMBRES !== 'undefined') { const T = BOCADILLO_TIMBRES, V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
    T.plumilla = (at, b) => { if (h(b) < .4) noiseHit(at, .02, { type: 'highpass', f: 5200 + h(b) * 1800, vol: .018, dest: V() }); if (b.fin) noiseHit(at + .12, .04, { type: 'bandpass', f: 2400, q: 2, vol: .03, dest: V() }); };
    T.piedra = (at, b) => { if (h(b) < .25) noiseHit(at, .06, { type: 'lowpass', f: 420, vol: .05, dest: V(), brown: true }); if (b.fin) { tone(55, at + .1, .9, .09, 'sine', 41, V()); noiseHit(at + .1, .25, { type: 'lowpass', f: 260, vol: .1, dest: V(), brown: true }); } };
    T.cuero = (at, b) => { if (b.fin) noiseHit(at + .1, .16, { type: 'bandpass', f: 380, f2: 240, q: 3, vol: .05, dest: V() }); };
    T.olla = (at, b) => { if (b.fin) { tone(196, at + .1, 1.1, .045, 'triangle', null, V()); tone(523, at + .1, .7, .02, 'sine', null, V()); tone(1187, at + .1, .4, .01, 'sine', null, V()); } }; }
}
if (typeof BOCADILLOS !== 'undefined') Object.assign(BOCADILLOS, {
  ski: { fam: 'contrato' }, grimr: { fam: 'runas' }, brann: { fam: 'cuero' },
  pim: { fam: 'estraza', tiembla: true }, trasgos: { fam: 'estraza', variante: 'coro' }, ogro: { fam: 'olla' } });
if (typeof BOCADILLO_NOMBRES !== 'undefined') Object.assign(BOCADILLO_NOMBRES, {
  ski: { es: 'SKI', en: 'SKI' }, grimr: { es: 'GRÍMR', en: 'GRÍMR' }, brann: { es: 'BRANN', en: 'BRANN' }, pim: { es: 'PIM', en: 'PIM' },
  ogro: { es: 'OGRO', en: 'OGRE' }, trasgos: { es: 'LA COMPAÑÍA', en: 'THE COMPANY' }, escarchero: { es: 'ESCARCHERO', en: 'FROSTLING' }, brusca: { es: 'BRUSCA', en: 'BRUSCA' } });

/* en la carga: los cuadros que más se usan, para que el primer cuadro de cada uno no cueste */
LOAD_SERIE_SK.push(['Despertando a la Compañía Gris…', () => { if (typeof elencoCanvas !== 'function') return;
  for (const id of Object.keys(REP_ANIM_SK)) for (const anim of Object.keys(REP_ANIM_SK[id])) { if (typeof SKBAJ === 'undefined' && typeof REP_CAP4_SK !== 'undefined' && (REP_CAP4_SK[id] || []).includes(anim)) continue; if (typeof SKBUL === 'undefined' && (REP_CAP5_SK[id] || []).includes(anim)) continue; if (typeof SKENR === 'undefined' && (REP_CAP6_SK[id] || []).includes(anim)) continue; for (let i = 0; i < REP_ANIM_SK[id][anim].length; i++) elencoCanvas(id, { anim, i }); }
  for (const anim of ['reposo', 'andar', 'correr', 'caida', 'arrastrarse']) for (let i = 0; i < SKI.ANIM.tres4[anim].length; i++) elencoCanvas('ski', { vista: 'tres4', anim, i, casco: 1 }); }]);
