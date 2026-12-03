/* =====================================================================
   SKI · CAPÍTULO 1 · ESCENAS 6–11 (agente D2): LAS RUINAS, EL ÉTER, EL TRASGO, EL ENGAÑO, LA SALA DE ESPERA Y LA TARJETA FINAL
   sceneRuinasSK (SKRUI) · sceneEterSK (SKETE) · scenePimSK (SKPIM) · sceneEnganoSK (SKENG) · sceneSalaSK (SKSAL) · sceneFinSK (SKFIN)
   Lo de los demás se llama con guarda y con un respaldo sencillo (así cada escena se prueba sola):
     K (../../src/10_reparto.js): skiSK, monstruoSK, eterFxSK · E (../../src/20_decorados.js): ruinasSK, lomaSK, tierraNadieSK, tunelMundosSK,
     almacenSK, nieveSK · C (65_musica.js): SON_SK (los golpes de la épica y el disco rayado).
   Lo mío y solo mío: los insertos (la máscara en su pedestal, el éter de cerca, el frasco, las setas, la piedra del final), el rótulo falso de
   forja, el casco que cae, el cañón de Pim, y SKI con sus parches de éter desde la escena 7 (ELENCO.skiRuiSK: SKI.frame + los parches, que se
   mueven con el torso, la pierna y el brazo de cada cuadro). Ayudas: empiezan por «rui» y acaban en SK. Todo es función de t; sin ctx.filter.
   LAS PLANTAS son las de E (20_decorados.js), para que el respaldo y su decorado casen sin mover cámaras:
     RUINAS (RUINAS_SK): suelo y 0; columnas en x −550 y 850, z 700 y 1900; el pedestal en (150, 1400) con gradas; el muro de los Huecos en
       z 2600, de frente; SKI cae en (−330, 1010), se arrastra hasta JUNTO (tumbado junto a las gradas) y se pone la máscara en PONE.
     NADIE (escena 8, al amanecer): el cañón volcado en CANON y Pim debajo; los Escarcheros llegan por la derecha.
     LOMA (escena 9): la cima z 100…1100, el borde en z 1100; SKI en (0, 620).
     ALMACÉN (escena 10): pasillo hacia +z, x ±200, estanterías en x ±200…±270; SKI cae en ATERRIZA, Brusca en BRUSCA.
   ===================================================================== */
const RUI_SK = { PED: [150, 1400, 92], CAE: [-330, 1010], JUNTO: [-90, 1320], PONE: [100, 1222], SALIDA: [-900, 1900],
  CANON: [300, 900], PIM: [334, 910], GRIETA: [-640, 760],
  LOMA: [0, 620], ATERRIZA: [-10, 640], BRUSCA: [92, 560] };
if (typeof RUINAS_SK !== 'undefined') { RUI_SK.PED = RUINAS_SK.PED.slice(); RUI_SK.CAE = RUINAS_SK.CAE.slice(); RUI_SK.SALIDA = RUINAS_SK.SALIDA.slice(); }
const ruiSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const ruiEnSK = (t, a, b) => t >= a && t < b;
/* el plano que toca: K = [[t0, 'nombre'], …] → { n, a, b, u } */
function ruiPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 4; return { n: K[i][1], a, b, u: clamp((t - a) / (b - a)), i }; }
const ruiMezSK = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx ?? 0, B.tx ?? 0, u), ty: lerp(A.ty ?? 0, B.ty ?? 0, u) });
const ruiEncSK = c => Array.isArray(c) ? cEnc(...c) : c;
/* C[n] = [A, B, ease?] (A y B: argumentos de cEnc) o una función (P) → cámara */
function ruiCamSK(P, C) { const c = C[P.n]; if (typeof c === 'function') { camSet(c(P)); return; } const A = ruiEncSK(c[0]), B = ruiEncSK(c[1] || c[0]); camSet(ruiMezSK(A, B, (c[2] || sm)(P.u))); }
/* temblor de cámara sin estado (px de dispositivo) */
function ruiTiemblaSK(t, t0, dur, amp) { const u = (t - t0) / dur; if (u < 0 || u > 1) return; const k = amp * (1 - u) * (1 - u) * H / 720; SHX += Math.sin(t * 91 + 1.3) * k; SHY += Math.cos(t * 77) * k; }
/* un cuadro de una animación de SKI desde t0 (una: se queda en el último) */
function ruiFrSK(vista, anim, t, t0, o = {}) { const L = SKI.ANIM[vista][anim], dt = SKI.ANIM_T[vista][anim] * (o.lento || 1); let i = Math.floor(Math.max(0, t - t0) / dt); if (o.una) i = Math.min(i, L.length - 1); return { vista, anim, i: i % L.length }; }
/* un instante de SON_SK (C) con respaldo */
function ruiSonSK(esc, k, def) { let Z = null; try { Z = typeof SON_SK !== 'undefined' && SON_SK ? SON_SK[esc] : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }

/* ===================================================================== SKI CON PARCHES, CON CASCO (respaldo) Y LOS HUECOS =====================================================================
   ELENCO.skiRuiSK.frame({ ...las de SKI.frame, parches: 0..3, brillo: 0..3, casco, hueco }) · parches: 1 = el costado (la mancha del pecho que no se va),
   2 = + la pierna izquierda, 3 = + el antebrazo izquierdo · brillo: qué reflejo violeta toca (para que la mancha centellee) */
function ruiOpSK(r) { const v = r.vista || 'tres4'; if (!r.anim) return r; const L = SKI.ANIM[v][r.anim], i = r.i ?? 0; return { ...L[((i % L.length) + L.length) % L.length], ...r }; }
function ruiSelloSK(g, x0, y0, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; const x = x0 + i + SKI_OX, y = y0 + j + SKI_OY, row = g[y]; if (!row || row[x] === undefined || row[x] === '.' || row[x] === 'K') return; row[x] = c; })); }
const RUI_PECHO_SK = [['.EEe', 'EqEE', 'EEuE', '.eE.'], ['.EEe', 'EEEE', 'EquE', '.eE.'], ['.EEq', 'EEEE', 'EEuE', '.eE.'], ['.EEe', 'EEEq', 'EEuE', '.qE.']];
const RUI_PARCHE_SK = [['.Eu.', 'EEqE', 'EuEE', '.EEe', '..E.'], ['.Eu.', 'EEEE', 'EqEE', '.EEe', '..E.'], ['.Eq.', 'EEEE', 'EuEE', '.EEq', '..E.'], ['.Eu.', 'EEEq', 'EuEE', '.qEe', '..E.']];
function ruiParchesSK(g, r, n, b) { const op = ruiOpSK(r), v = r.vista || 'tres4', P = RUI_PARCHE_SK[(b || 0) & 3];
  if (v === 'tres4' && !op.tumbado) { const X = op.dx || 0, by = op.dy || 0;
    /* el pecho: donde lo pone K (repSkiFrameSK), solo sobre la túnica y las correas */
    RUI_PECHO_SK[(b || 0) & 3].forEach((row, j) => { for (let i = 0; i < 4; i++) { if (row[i] === '.') continue; const x = SKI_OX + 22 + X + i, y = SKI_OY + 28 + by + j; if (g[y] && 'NQLlA'.includes(g[y][x])) g[y][x] = row[i]; } });
    if (n >= 2) { const L = op.lejos || [[25, 47], [25, 56]], px = Math.round(lerp(L[0][0], L[1][0], .4) + X), py = Math.round(lerp(L[0][1], L[1][1], .4)); ruiSelloSK(g, px - 1, py - 1, b & 1 ? ['EE', 'qE', 'E.'] : ['Eu', 'EE', '.E']); }
  }
  if (v === 'frente') { const X = op.dx || 0, by = op.bob || 0; ruiSelloSK(g, 19 + X, 27 + by, P);
    if (n >= 2) ruiSelloSK(g, 24 + ((op.pD || {}).dx || 0), 42 + ((op.pD || {}).dy || 0), ['EE', 'Eq', '.E']);
    if (n >= 3 && !(op.bD && op.bD !== 'idle')) ruiSelloSK(g, 31 + X, 33 + by + (op.bDdy || 0), ['EE', 'qE']); } }
/* el casco abollado de antes de la máscara (respaldo de o.casco de K): la cara, de chapa gris oscura; los ojos, dos puntos de ámbar apagado */
function ruiCascoGridSK(g) { const o = g.map(r => r.slice()), M = c => 'MmnGR'.includes(c), cerca = (x, y) => { for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const r = g[y + b]; if (r && M(r[x + a])) return true; } return false; };
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) { const c = g[y][x];
    if (c === 'M') o[y][x] = (x + y) % 7 === 0 ? 'g' : 'D'; else if (c === 'm') o[y][x] = 'd'; else if (c === 'n') o[y][x] = 'f';
    else if ('GRzr'.includes(c) && cerca(x, y)) o[y][x] = 'f'; else if (c === 'O' && cerca(x, y)) o[y][x] = 'r'; else if (c === 'E' && cerca(x, y)) o[y][x] = 'd'; }
  /* la visera: una raya oscura a la altura de los ojos */
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) if (o[y][x] === 'r') for (const a of [-2, -1, 1, 2]) if (o[y][x + a] === 'D' || o[y][x + a] === 'g') o[y][x + a] = 'f';
  return o; }
/* un Hueco: la misma figura toda de éter negro, con el borde violeta y vacía por dentro (le falta todo lo blando) */
function ruiHuecoGridSK(g, sd) { const o = g.map(r => r.slice()), H_ = g.length;
  for (let y = 0; y < H_; y++) for (let x = 0; x < g[y].length; x++) { const c = g[y][x]; if (c === '.' || c === 'K') continue;
    const izq = g[y][x - 1] === '.' || g[y][x - 1] === 'K', arr = !g[y - 1] || g[y - 1][x] === '.' || g[y - 1][x] === 'K';
    o[y][x] = izq ? 'e' : arr ? 'u' : hsh(x * 3 + y, sd) < .05 ? 'q' : 'E'; }
  /* el hueco del pecho y del vientre, y los ojos vacíos */
  for (let y = 26; y <= 33; y++) for (let x = 20; x <= 25; x++) { const yy = y + SKI_OY, xx = x + SKI_OX; if (o[yy] && o[yy][xx] && o[yy][xx] !== '.' && (Math.abs(x - 22.5) + Math.abs(y - 29.5) * .8 < 4.2)) o[yy][xx] = 'b'; }
  for (let y = 0; y < H_; y++) for (let x = 0; x < g[y].length; x++) if ('GO'.includes(g[y][x])) o[y][x] = 'b';
  return o; }
if (typeof ELENCO !== 'undefined') {
  ELENCO.skiRuiSK = { ...SKI, pie: SKI_H - SKI.PIES[1], frame(o = {}) { const { parches = 0, brillo = 0, casco = false, hueco = 0, ...r } = o; if (parches >= 3 && r.anim !== 'eter' && (r.vista || 'tres4') !== 'espalda') r.eter = 7; let g = SKI.frame(r);
    if (parches) ruiParchesSK(g, r, parches, brillo); if (casco) g = ruiCascoGridSK(g); if (hueco) g = ruiHuecoGridSK(g, hueco); return g; } };
}
/* pinta un cuadro de ELENCO[id] con los pies en (x, y↑, z); devuelve dónde quedó (px) */
const RUI_SIL_SK = new WeakMap();
/* la silueta de un cuadro, de un color (en caché por lienzo) */
function ruiSilSK(c, col) { let m = RUI_SIL_SK.get(c); if (!m) { m = {}; RUI_SIL_SK.set(c, m); } if (m[col]) return m[col];
  const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); s.foot = c.foot; return (m[col] = s); }
/* o: k, y, flip, a, rot, crop, sil (0..1: contraluz, se oscurece), sombraSuelo (0..1: su sombra larga hacia la cámara, a contraluz) */
function ruiBlitSK(id, fo, x, z, o = {}) { if (z - CAM.z < 15) return null; const E = ELENCO[id], c = elencoCanvas(id, fo), cell = Math.max(1, Math.round(E.cell * (o.k || 1) * PS(z) * U));
  const [fx, fy0] = toPx(PJ(x, -(o.y || 0), z)), fy = fy0 + (E.pie || 0) * cell;
  if (o.sombraSuelo > 0) { /* la sombra larga en el suelo, hacia cámara y a la izquierda (la luz, detrás y a la derecha) */
    const fe = toPx(PJ(x, 0, z))[1], S_ = ruiSilSK(c, 'rgb(4,4,12)'), cx = (c.foot ?? c.width / 2) + .5, fr = c.height - (E.pie || 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.sombraSuelo * .75; ctx.translate(Math.round(fx), Math.round(fe)); ctx.transform(1, 0, -.75, 1, 0, 0); ctx.scale(o.flip ? -1 : 1, -1.5);
    ctx.drawImage(S_, -cx * cell, -fr * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
  pxBlit(c, fx, fy, cell, { flip: o.flip, a: o.a, rot: o.rot, crop: o.crop });
  if (o.sil > 0) pxBlit(ruiSilSK(c, o.silCol || 'rgb(10,10,22)'), fx, fy, cell, { flip: o.flip, a: o.sil * (o.a ?? 1), rot: o.rot, crop: o.crop });
  if ((o.luz || o.borde) && !o.rot && !o.crop && typeof repLucesSK === 'function') repLucesSK(c, fx, fy, cell, !!o.flip, { luz: o.luz, borde: o.borde });
  return { fx, fy, cell, c }; }
/* sombra blanda en el suelo bajo alguien */
function ruiSombraSK(x, z, w, a = .35, col = '10,8,20') { if (z - CAM.z < 20) return; const p = PJ(x, 0, z), s = PS(z); ctx.save(); ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s, w * .22 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
/* SKI en el mundo. o: anim + t0 (o pose: opciones sueltas de SKI.frame), vista, flip, expr, casco, parches, k, y, a, sombra.
   Con casco y animación usa skiSK de K si existe (el casco es suyo); si no, el respaldo. Devuelve y anota POS.ski (la y de su cabeza en px) */
function ruiSkiSK(put_, t, x, z, o = {}) {
  const vista = o.vista || 'tres4', mio = o.pose || o.parches || typeof skiSK !== 'function';
  if (!mio) { skiSK(put_, t, x, z, { anim: o.anim || 'reposo', t0: o.t0 ?? 0, vista, dir: o.flip ? -1 : 1, expr: o.expr, casco: !!o.casco, k: o.k, luz: o.luz, y: o.y, una: o.una, lento: o.lento }); return; }
  /* la capa y el vuelo, en pasos (si no, cada cuadro sería un dibujo nuevo y no entraría en la caché de elencoCanvas) */
  let fo = o.pose ? { vista, ...o.pose } : ruiFrSK(vista, o.anim || 'reposo', t, o.t0 ?? 0, o);
  if (o.pose) { if (typeof fo.capa === 'number') fo.capa = Math.round(fo.capa * 8) / 8 % 1; if (typeof fo.vuelo === 'number') fo.vuelo = Math.round(fo.vuelo * 10) / 10; }
  if (o.expr) fo = { ...fo, expr: o.expr }; if (o.parches) fo = { ...fo, parches: o.parches, brillo: Math.floor(t * 2.5) % 4 }; if (o.casco) fo = { ...fo, casco: true };
  const op = ruiOpSK(fo), tumb = vista === 'tres4' && op.tumbado, cellW = Math.max(1, Math.round(2.6 * (o.k || 1) * PS(z) * U)), base = toPx(PJ(x, -(o.y || 0), z))[1] + 8 * cellW;
  POS.ski = base - (tumb ? 22 : 62) * cellW;
  /* hundirse en el suelo (o.hunde cm): se baja y se recortan las filas que quedan por debajo */
  const hk = o.hunde > 0 ? o.hunde / (2.6 * (o.k || 1)) : 0, crop = hk > 0 ? Math.max(0, SKI.PIES[1] - hk) : o.crop, yy = (o.y || 0) - (o.hunde || 0);
  put_(z, () => { if (o.sombra !== false && !(o.hunde > 0)) ruiSombraSK(x, z, tumb ? 70 : 34, .38 * (o.a ?? 1)); ruiBlitSK('skiRuiSK', fo, x, z, { flip: o.flip, k: o.k, y: yy, a: o.a, rot: o.rot, crop, sil: o.sil, sombraSuelo: o.sombraSuelo, luz: o.luz, borde: o.borde }); if (o.luego) o.luego(); });
}

/* ===================================================================== LOS MONSTRUOS (respaldo de monstruoSK de K) =====================================================================
   Figuras sencillas de píxel hechas con elipses, solo para que las escenas se prueben antes de que llegue el reparto */
function ruiFiguraSK(w, h, partes) { const g = Array.from({ length: h }, () => Array(w).fill('.'));
  for (const [cx, cy, rx, ry, c, c2] of partes) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { if (!g[y] || g[y][x] === undefined) continue; const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) g[y][x] = c2 && (x - cx) / rx + (y - cy) / ry > .55 ? c2 : c; }
  const o = g.map(r => r.slice()); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b] && g[y + b][x + a] && g[y + b][x + a] !== '.')) o[y][x] = 'K'; return o; }
const RUI_MON_PAL_SK = { K: [30, 24, 28], A: [104, 140, 86], a: [70, 100, 60], C: [150, 150, 160], c: [100, 100, 112], O: [255, 210, 90], W: [240, 240, 240], B: [140, 190, 228], b: [90, 130, 180], I: [210, 236, 255],
  G: [150, 146, 140], g: [104, 100, 96], N: [60, 50, 44], Y: [230, 220, 190], D: [230, 196, 90] };
if (typeof ELENCO !== 'undefined') {
  ELENCO.ruiMonSK = { pal: RUI_MON_PAL_SK, cell: 2.6, foot: 20, pie: 0, frame(o = {}) { const ph = (o.i || 0) % 2;
    if (o.id === 'pim') return ruiFiguraSK(40, 34, [[19, 26, 6, 7, 'A', 'a'], [15, 33 - ph, 2, 2, 'a'], [23, 33 - (1 - ph), 2, 2, 'a'], [19, 15, 7, 6, 'A', 'a'], [19, 10, 9, 6, 'C', 'c'], [16, 16, 1, 1, 'O'], [22, 16, 1, 1, 'O'], [10, 15, 3, 1.5, 'A'], [28, 15, 3, 1.5, 'A']]);
    if (o.id === 'brusca') return ruiFiguraSK(40, 34, [[18, 20, 11, 6, 'G', 'g'], [10, 28, 1.5, 5, 'g'], [14, 28, 1.5, 5, 'g'], [23, 28, 1.5, 5, 'g'], [27, 28, 1.5, 5, 'g'], [31, 12 + ph * .5, 5, 5, 'G', 'g'], [35, 16 + ph, 2, 3, 'g'], [30, 6, 1, 3, 'N'], [33, 6, 1, 3, 'N'], [33, 11, 1.2, .8, 'D']]);
    return ruiFiguraSK(40, 40, [[20, 22, 10, 11, 'B', 'b'], [14, 36 - ph, 3, 3, 'b'], [26, 36 - (1 - ph), 3, 3, 'b'], [20, 9, 7, 6, 'B', 'b'], [17, 9, 1, 1, 'I'], [23, 9, 1, 1, 'I'], [9, 20 + ph * 2, 3, 6, 'B', 'b'], [31, 20 - ph * 2, 3, 6, 'B', 'b'], [16, 3, 2, 3, 'I'], [24, 2, 2, 3, 'I']]); } };
}
/* un monstruo: el de K si está; si no, el respaldo (o.anim, o.flip, o.k, o.y, o.rot) */
function ruiMonSK(put_, t, id, x, z, o = {}) {
  if (typeof monstruoSK === 'function') { const { flip, ...r } = o; monstruoSK(put_, t, id, x, z, { anim: 'reposo', t0: 0, ...r, dir: flip ? -1 : 1 }); return; }
  const k = (o.k || 1) * (id === 'pim' ? .8 : id === 'brusca' ? 1.1 : 1.15), i = o.anim === 'reposo' ? Math.floor(t * 2) : Math.floor(t * 7);
  put_(z, () => { ruiSombraSK(x, z, 28 * k, .3); ruiBlitSK('ruiMonSK', { id: id === 'pim' ? 'pim' : id === 'brusca' ? 'brusca' : 'esc', i: i % 2 }, x, z, { flip: o.flip, k, y: o.y, rot: o.rot }); });
  const cell = Math.max(1, Math.round(2.6 * k * PS(z) * U)); POS[id] = toPx(PJ(x, 0, z))[1] - 30 * cell;
}

/* ===================================================================== LO QUE SE PINTA UNA VEZ =====================================================================*/
const RUI_X_SK = {};
/* una runa nórdica: un palo y dos o tres ramas (segmentos en una caja de 1 × 1.6) */
function ruiRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
/* la máscara de Grímr en píxeles (de SKI_MASCARA). on: 0..1 los ojos encendidos; runas: 0..1 las runitas del borde */
function ruiMascaraSK(cx, cy, cell, on, o = {}) {
  const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  /* contorno */
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M;
    if ('RGO'.includes(ch)) { const apag = ch === 'R' ? [40, 30, 40] : [14, 10, 18]; c = mixc(apag, P[ch], on); }
    if (o.luz) c = mixc(c, o.luz, o.luzA || .25);
    ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  /* las runitas del borde (escena 9): píxeles de ámbar en el canto de la máscara */
  if (o.runas > 0) { const B = [[1, 8], [0, 7], [1, 10], [2, 11], [10, 8], [11, 7], [10, 10], [9, 11], [4, 1], [7, 1], [3, 12], [8, 12]];
    B.forEach(([x, y], i) => { const k = clamp(o.runas * B.length - i); if (k <= 0) return; ctx.fillStyle = `rgba(255,${170 + 60 * k},70,${k})`; ctx.fillRect(x0 + x * cell + cell * .25, y0 + y * cell + cell * .25, cell * .5, cell * .5); }); }
  ctx.restore(); T0();
  return { x0, y0, w: w * cell, h: h * cell, ojos: [[x0 + 3.5 * cell, y0 + 4.8 * cell], [x0 + 8.5 * cell, y0 + 4.8 * cell]] };
}
/* el fondo de los insertos de la cueva: azul hondo con bokeh de hielo y de runas, desenfocado una vez en la carga */
function ruiPintaSK() { if (RUI_X_SK.bokeh) return RUI_X_SK;
  const mkB = (w, h, seed, cols, n, bg) => { const c = mk(w, h), g = c.getContext('2d'), r = mulberry32(seed); const gr = g.createLinearGradient(0, 0, 0, h); bg.forEach((b, i) => gr.addColorStop(i / (bg.length - 1), b)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.filter = 'blur(6px)'; for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, rad = 6 + r() * 26, col = cols[Math.floor(r() * cols.length)]; g.fillStyle = `rgba(${col},${.12 + r() * .3})`; g.beginPath(); g.arc(x, y, rad, 0, TAU); g.fill(); } g.filter = 'none'; return c; };
  RUI_X_SK.bokeh = mkB(640, 360, 6001, ['120,170,230', '90,140,210', '255,180,80', '170,210,255'], 70, ['rgb(8,12,26)', 'rgb(16,30,58)', 'rgb(10,16,32)']);
  RUI_X_SK.bokehOscuro = mkB(640, 360, 6002, ['70,110,170', '60,90,150', '200,140,60'], 40, ['rgb(4,6,14)', 'rgb(10,16,32)', 'rgb(4,6,12)']);
  RUI_X_SK.bokehAlba = mkB(640, 360, 6003, ['255,200,170', '240,170,150', '255,230,200', '180,190,230'], 60, ['rgb(120,110,150)', 'rgb(220,170,160)', 'rgb(200,196,210)']);
  RUI_X_SK.bokehAlmacen = mkB(640, 360, 6004, ['255,210,150', '200,170,120', '240,220,190', '160,140,110'], 70, ['rgb(40,30,24)', 'rgb(80,64,48)', 'rgb(36,28,22)']);
  return RUI_X_SK; }
/* fondo de inserto a pantalla completa (con un desplazamiento lento) */
function ruiFondoSK(c, t, dx = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = 1.15, w = W * k, h = H * k; ctx.drawImage(c, -(w - W) / 2 + dx * W * .06, -(h - H) / 2, w, h); ctx.restore(); T0(); }
/* nieve o polvo que cae a pantalla completa (sin estado): n copos, vel, col */
function ruiCaeSK(t, n, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sd = o.seed || 7, col = o.col || '230,240,255';
  for (let i = 0; i < n; i++) { const d = .3 + hsh(i, sd) * .9, v = (o.vel || 60) * d, x = (hsh(i, sd + 1) * W * 1.2 + Math.sin(t * .7 + i) * 18 * d + (o.viento || 0) * t * d) % (W * 1.2) - W * .1, y = (hsh(i, sd + 2) * H * 1.2 + t * v * H / 720) % (H * 1.2) - H * .1;
    if (o.x0 !== undefined && (x < o.x0 || x > o.x1)) continue; const s = Math.max(1, Math.round(d * 3 * H / 720)); ctx.globalAlpha = (o.a ?? .8) * d; ctx.fillStyle = `rgb(${col})`; ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  ctx.restore(); T0(); }
/* bandas de cine (2,39:1) para los planos épicos: k 0..1 */
function ruiBandasSK(k) { if (k <= 0) return; const h = Math.round(H * .118 * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }

/* ===================================================================== LOS DECORADOS: EL DE E O MI RESPALDO =====================================================================
   ruiEscenaSK(t, 'ruinasSK', ruiCuevaFbSK, o, items, extra): con el contrato de E (la escena pone la cámara antes; el decorado pinta el fondo y
   mete sus piezas; items(put_, D) mete a los personajes; flush(); D.fin() compone las luces y el postFx). Lo de luz de las escenas (LGT/LGF) va
   en items o en extra.antesLuz, para que entre en la misma composición. Devuelve D (con D.luz(x, y, z) si es el de E). */
function ruiEscenaSK(t, nombreE, fb, o, items, extra = {}) {
  const fE = typeof globalThis[nombreE] === 'function' ? globalThis[nombreE] : null; fill(extra.bg || '#05070d');
  if (fE) { const D = fE(put, t, { ...o }) || {}; if (items) items(put, D); flush(); if (D.fin) { const o2 = {}; if (extra.antesLuz) o2.despues = extra.antesLuz; D.fin(o2); } else { if (extra.antesLuz) extra.antesLuz(); lightsComp(0); lightsComp(1); } return D; }
  lightsBegin(); T0(); if (typeof SOL !== 'undefined') SOL.on = 0; const D = fb(put, t, o) || {}; if (items) items(put, D); flush();
  if (D.tinte) tint(D.tinte[0], D.tinte[1]); if (extra.antesLuz) extra.antesLuz(); lightsComp(0); lightsComp(1); postFx(t, { tone: extra.tono || D.tono || [210, 220, 250], vig: .72 }); return D; }
/* la luz del decorado sobre alguien (para skiSK), si la da */
const ruiLuzSK = (D, x, z) => { if (!D || !D.luz) return undefined; const L = D.luz(x, -80, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.3, L.k * .3), modo: 'screen' } : undefined; };

/* ----- LA CUEVA (respaldo de ruinasSK): la nave de hielo con columnas de runas, los nichos de los Huecos en las paredes, el pedestal y la grieta ----- */
const RUI_CUEVA_SK = { X: 1650, Z0: -400, ZF: 2600, ALTO: 1400, COLZ: [700, 1900], NICHOS: [600, 1500],
  /* los Huecos en el muro del fondo (z 2600), como en el de E */
  HUECOS: [[-1350, 'reposo', 0], [-1080, 'guardia', 0], [-810, 'reposo', 2], [-540, 'golpe', 3], [-270, 'reposo', 1], [690, 'tajo', 0], [960, 'reposo', 3], [1230, 'guardia', 1], [1500, 'reposo', 2]] };
RUI_CUEVA_SK.COL = RUI_CUEVA_SK.COLZ.flatMap(z => [[-550, z], [850, z]]);
function ruiPiedraSK(T, w, h, seed, top, bot) { const g = T.g, r = mulberry32(seed); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 4000; i++) { const x = r() * w, y = r() * h; g.fillStyle = `rgba(${r() < .5 ? '6,10,20' : '120,150,196'},${.05 + r() * .08})`; g.fillRect(x, y, 60 + r() * 220, 8 + r() * 30); }
  g.strokeStyle = 'rgba(6,10,20,.45)'; g.lineWidth = 5; for (let y = 90; y < h; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 110 % 2) * 120; x < w; x += 240) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 110); g.stroke(); } }
  for (let i = 0; i < w / 50; i++) { const x = r() * w, y0 = r() * h * .5, L = 120 + r() * 500, gg = g.createLinearGradient(0, y0, 0, y0 + L); gg.addColorStop(0, 'rgba(190,220,255,0)'); gg.addColorStop(.3, 'rgba(190,220,255,.22)'); gg.addColorStop(1, 'rgba(190,220,255,0)'); g.fillStyle = gg; g.fillRect(x, y0, 6 + r() * 10, L); } }
function ruiCuevaPintaSK() { if (RUI_X_SK.lado) return RUI_X_SK; const Q = RUI_CUEVA_SK, L = Q.ZF - Q.Z0;
  { const T = tex(L, Q.ALTO, .3); ruiPiedraSK(T, L, Q.ALTO, 6100, 'rgb(14,20,36)', 'rgb(52,72,106)'); const g = T.g;
    for (const z of Q.NICHOS) { const cx = z - Q.Z0; g.fillStyle = 'rgb(5,6,14)'; g.beginPath(); g.moveTo(cx - 110, Q.ALTO); g.lineTo(cx - 110, Q.ALTO - 250); g.arc(cx, Q.ALTO - 250, 110, PI, 0); g.lineTo(cx + 110, Q.ALTO); g.fill();
      g.strokeStyle = 'rgba(150,180,220,.45)'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx - 120, Q.ALTO); g.lineTo(cx - 120, Q.ALTO - 250); g.arc(cx, Q.ALTO - 250, 120, PI, 0); g.lineTo(cx + 120, Q.ALTO); g.stroke(); }
    RUI_X_SK.lado = T; }
  { const T = tex(2 * Q.X, Q.ALTO, .3); ruiPiedraSK(T, 2 * Q.X, Q.ALTO, 6103, 'rgb(10,14,28)', 'rgb(44,62,96)'); const g = T.g, cx = Q.X, cy = Q.ALTO - 560;
    /* el gran círculo tallado del fondo, con su anillo de runas (oscuras: se encienden en vivo) */
    g.strokeStyle = 'rgba(6,8,18,.7)'; g.lineWidth = 26; g.beginPath(); g.arc(cx, cy, 420, 0, TAU); g.stroke(); g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, 330, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(150,180,220,.28)'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, 436, 0, TAU); g.stroke(); RUI_X_SK.fondo = T; }
  { const T = tex(2 * Q.X, L, .22), g = T.g, r = mulberry32(6101); g.fillStyle = 'rgb(40,56,84)'; g.fillRect(0, 0, 2 * Q.X, L);
    for (let i = 0; i < 700; i++) { const x = r() * 2 * Q.X, y = r() * L, rad = 40 + r() * 260, gg = g.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(${r() < .6 ? '170,196,230' : '16,24,42'},${.08 + r() * .12})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    g.strokeStyle = 'rgba(200,226,255,.25)'; g.lineWidth = 3; for (let i = 0; i < 70; i++) { let x = r() * 2 * Q.X, y = r() * L; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 220; y += (r() - .5) * 120; g.lineTo(x, y); } g.stroke(); }
    RUI_X_SK.suelo = T; }
  { const T = tex(140, Q.ALTO, .4), g = T.g, r = mulberry32(6102); const gr = g.createLinearGradient(0, 0, 140, 0); gr.addColorStop(0, 'rgb(70,92,128)'); gr.addColorStop(.45, 'rgb(46,62,92)'); gr.addColorStop(1, 'rgb(20,28,46)'); g.fillStyle = gr; g.fillRect(0, 0, 140, Q.ALTO);
    for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,10' : '160,190,230'},${.06 + r() * .1})`; g.fillRect(r() * 140, r() * Q.ALTO, 10 + r() * 40, 4 + r() * 14); }
    for (const y of [200, 640, 1160]) { g.fillStyle = 'rgb(30,34,46)'; g.fillRect(0, y, 140, 26); g.fillStyle = 'rgba(160,170,190,.4)'; g.fillRect(0, y, 140, 4); }
    RUI_X_SK.columna = T; }
  return RUI_X_SK; }
const RUI_RUNAS_COL_SK = 5;
function ruiRunasColSK(x, z, luz, sd) { if (z - 72 - CAM.z < 30) return; const zf = z - 71, s = PS(zf);
  for (let k = 0; k < RUI_RUNAS_COL_SK; k++) { const L = luz(k), yb = -300 - k * 150, R = ruiRunaSK(sd * 10 + k);
    ctx.lineCap = 'square'; ctx.lineWidth = Math.max(1, 7 * s); ctx.strokeStyle = L > .02 ? `rgba(255,${150 + 80 * L},${60 + 40 * L},${.25 + .75 * L})` : 'rgba(8,10,20,.7)';
    ctx.beginPath(); for (const [a, b] of R) { const p = PJ(x - 22 + a[0] * 44, yb - 70 + a[1] * 44, zf), q = PJ(x - 22 + b[0] * 44, yb - 70 + b[1] * 44, zf); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
    if (L > .02) { const c = PJ(x, yb - 35, zf); LGT(c[0], c[1], 110 * s, '255,170,70', .45 * L); } } }
/* o: runas (t0, o función (ci, k) → 0..1), mascara (en el pedestal), ojos (0..1), grieta (0..1), luzPed (0..1) */
function ruiCuevaFbSK(put_, t, o = {}) { const X = ruiCuevaPintaSK(), Q = RUI_CUEVA_SK, zc = Math.max(Q.Z0, CAM.z + 12), us = (zc - Q.Z0) / (Q.ZF - Q.Z0);
  hplane(X.suelo, -Q.X, Q.X, zc, Q.ZF, 0);
  vplane(X.fondo, [-Q.X, Q.ZF], [Q.X, Q.ZF], -Q.ALTO, 0, { n: 1 });
  if (CAM.x > -Q.X) vplane(X.lado, [-Q.X, zc], [-Q.X, Q.ZF], -Q.ALTO, 0, { u0: us, strips: true, n: 30 });
  if (CAM.x < Q.X) vplane(X.lado, [Q.X, Q.ZF], [Q.X, zc], -Q.ALTO, 0, { u0: 1, u1: us, strips: true, n: 30 });
  if (typeof rinconSombra === 'function') { rinconSombra([-Q.X, Q.ZF], [Q.X, Q.ZF], { h: 60, d: 60, a: .45 }); rinconSombra([-Q.X, zc], [-Q.X, Q.ZF], { h: 50, d: 50, a: .4 }); rinconSombra([Q.X, Q.ZF], [Q.X, zc], { h: 50, d: 50, a: .4 }); }
  /* el techo: la oscuridad, con una franja de hielo que brilla a lo lejos */
  { const P = poly3([[-Q.X, -Q.ALTO, Q.ZF], [Q.X, -Q.ALTO, Q.ZF], [Q.X, -Q.ALTO, zc], [-Q.X, -Q.ALTO, zc]]); if (P) { ctx.fillStyle = 'rgb(4,6,12)'; ctx.fill(P); } }
  /* los Huecos en sus nichos (con una luz violeta baja) */
  for (const [x, an, i] of Q.HUECOS) { const z = Q.ZF - 30; if (z - CAM.z < 40) continue; put_(z, () => ruiBlitSK('skiRuiSK', { vista: 'tres4', anim: an, i, hueco: 1 + (i % 3) }, x, z, { k: 1.05, flip: x > 150 }));
    const c = PJ(x, -100, z); LGT(c[0], c[1], 140 * PS(z), '130,90,220', .25); }
  /* las columnas y sus runas: se encienden desde el pedestal hacia fuera */
  /* las runas: fila a fila desde el pedestal hacia fuera, cada fila en un golpe de campana de C (SON_SK.RUI.runas); en cada columna, de abajo arriba */
  const pz = RUI_SK.PED[1], filas = Q.COLZ.slice().sort((a, b) => Math.abs(a - pz) - Math.abs(b - pz)), golpes = ruiSonSK('RUI', 'runas', [0, .39, .74, 1.05, 1.32, 1.57].map(x => [(o.runas || 0) + x])).map(g => Array.isArray(g) ? g[0] : g);
  const luz = (ci, k) => { if (typeof o.runas === 'function') return o.runas(ci, k); if (o.runas == null) return 0; const fi = filas.indexOf(Q.COL[ci][1]), t0 = (golpes[Math.min(fi, golpes.length - 1)] ?? o.runas) + k * .05 + (ci % 2) * .03; return sm(clamp((t - t0) / .18)) * (.78 + .22 * (1 - sm(clamp((t - t0 - .15) / .6)))); };
  Q.COL.forEach(([x, z], ci) => { if (z + 70 - CAM.z < 20) return; put_(z + 70, () => { box3({ x0: x - 70, x1: x + 70, y0: -Q.ALTO, y1: 0, z0: z - 70, z1: z + 70 }, { front: X.columna, left: [24, 32, 52], right: [30, 40, 62] }); ruiSombraSK(x, z - 75, 110, .35); ruiRunasColSK(x, z, k => luz(ci, k), ci + 1); }); });
  /* el pedestal: un tocón de piedra con anillo de hierro, y la máscara encima */
  const [px, pz_, ph] = RUI_SK.PED;
  put_(pz_, () => { box3({ x0: px - 40, x1: px + 40, y0: -ph, y1: 0, z0: pz_ - 34, z1: pz_ + 34 }, { front: [64, 80, 110], left: [36, 46, 70], right: [40, 52, 78], top: [120, 140, 170] }); ruiSombraSK(px, pz_ - 36, 64, .4);
    if (o.mascara !== false) { const p = toPx(PJ(px, -ph - 12, pz_)), cell = Math.max(1, Math.round(2.0 * PS(pz_) * U)); ruiMascaraSK(p[0], p[1], cell, o.ojos || 0); } });
  { const c = PJ(px, -ph - 10, pz_), kp = o.luzPed ?? (o.mascara !== false ? 1 : .35); LGT(c[0], c[1], 300 * PS(pz_), '170,200,255', .42 * kp); LGT(c[0], c[1], 80 * PS(pz_), '230,240,255', .5 * kp); if (o.ojos > 0) LGT(c[0], c[1], 160 * PS(pz_), '255,170,70', .3 * o.ojos); }
  /* la grieta del techo por la que cayó: su haz azul y la nieve fina */
  const gk = o.grieta ?? 1, [gx, gz] = RUI_SK.CAE; if (gk > 0) { const a = PJ(gx + 60, -Q.ALTO, gz + 120), b = PJ(gx, 0, gz), s = PS(gz);
    put_(gz + 400, () => { ctx.save(); ctx.globalCompositeOperation = 'screen'; const gg = ctx.createLinearGradient(0, a[1], 0, b[1]); gg.addColorStop(0, `rgba(170,200,240,${.4 * gk})`); gg.addColorStop(1, `rgba(170,200,240,${.07 * gk})`); ctx.fillStyle = gg;
      ctx.beginPath(); ctx.moveTo(a[0] - 50 * s, a[1]); ctx.lineTo(a[0] + 50 * s, a[1]); ctx.lineTo(b[0] + 170 * s, b[1]); ctx.lineTo(b[0] - 170 * s, b[1]); ctx.fill();
      /* la raja de luz del techo */ ctx.fillStyle = `rgba(230,240,255,${.9 * gk})`; ctx.beginPath(); for (let i = 0; i <= 8; i++) { const q = PJ(gx + 60 - 90 + i * 22, -Q.ALTO, gz + 120 + (i % 2 ? 14 : -14)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.fill(); ctx.restore(); });
    LGT(b[0], b[1], 260 * s, '150,180,230', .28 * gk); }
  polvoSala(t, { x0: -1400, x1: 1400, y0: -1000, y1: -20, z0: 300, z1: 3900 }, { n: 110, seed: 6200, dim: .05, bright: .5 });
  return { tinte: ['120,140,190', .3], tono: [205, 220, 255] }; }

/* ----- EL CAMPO AL AMANECER Y LA LOMA (respaldos de tierraNadieSK y lomaSK) ----- */
function ruiCampoPintaSK() { if (RUI_X_SK.nieveA) return RUI_X_SK;
  { const T = tex(12000, 16000, .05), g = T.g, r = mulberry32(6300); g.fillStyle = 'rgb(176,150,170)'; g.fillRect(0, 0, 12000, 16000);
    for (let i = 0; i < 900; i++) { const x = r() * 12000, y = r() * 16000, rad = 100 + r() * 900, gg = g.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(${r() < .5 ? '236,206,206' : '96,80,110'},${.1 + r() * .2})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    /* cráteres y rodadas */ for (let i = 0; i < 70; i++) { const x = r() * 12000, y = r() * 16000, rad = 120 + r() * 260; g.fillStyle = 'rgba(60,46,64,.5)'; g.beginPath(); g.ellipse(x, y, rad, rad * .7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(240,214,214,.35)'; g.beginPath(); g.ellipse(x, y - rad * .5, rad * 1.1, rad * .3, 0, 0, TAU); g.fill(); }
    RUI_X_SK.nieveA = T; }
  /* la guerra de abajo, vista desde la loma: llanura, ejércitos en filas, refinerías con chimeneas que arden y humo */
  { const w = 640, h = 220, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(6301); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(214,150,150)'); gr.addColorStop(.25, 'rgb(150,116,146)'); gr.addColorStop(1, 'rgb(72,64,100)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(${60 + k * 10},${50 + k * 8},${86 + k * 6},.8)`; g.beginPath(); g.moveTo(0, 30 + k * 12); for (let x = 0; x <= w; x += 8) g.lineTo(x, 30 + k * 12 + Math.sin(x * .02 + k) * 6 + r() * 3); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }
    for (let i = 0; i < 9; i++) { const x = 30 + r() * 580, y = 40 + r() * 40, ch = 3 + (r() * 4 | 0); g.fillStyle = 'rgb(40,32,46)'; g.fillRect(x - 12, y, 24, 10); for (let k = 0; k < ch; k++) { g.fillRect(x - 10 + k * 6, y - 18 - r() * 10, 3, 28); g.fillStyle = 'rgb(255,170,70)'; g.fillRect(x - 10 + k * 6, y - 20 - r() * 6, 3, 2); g.fillStyle = 'rgb(40,32,46)'; } }
    for (let i = 0; i < 26; i++) { const y = 70 + r() * 130, x0 = r() * w, n = 10 + (r() * 30 | 0), col = r() < .5 ? 'rgba(30,24,36,.9)' : 'rgba(70,40,40,.9)'; g.fillStyle = col; for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) g.fillRect(x0 + k * 3, y + j * 3, 1, 2); }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = 60 + r() * 140; g.fillStyle = 'rgba(255,200,120,.8)'; g.fillRect(x, y, 1, 1); }
    RUI_X_SK.guerra = c; RUI_X_SK.guerraBorrosa = mk(w, h); const gb = RUI_X_SK.guerraBorrosa.getContext('2d'); gb.filter = 'blur(1px)'; gb.drawImage(c, 0, 0); gb.filter = 'none'; }
  return RUI_X_SK; }
/* el cielo del alba (el de E si está) */
function ruiCieloAlbaSK(t, o = {}) { if (typeof decCieloSK === 'function') { decCieloSK(t, { alba: o.alba ?? 1, luna: false, nubes: .55 }); return; }
  const hy = CAM.ty * U + H / 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, hy - H, 0, hy); g.addColorStop(0, 'rgb(40,42,86)'); g.addColorStop(.6, 'rgb(190,112,122)'); g.addColorStop(1, 'rgb(255,198,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el sol que sale (px de pantalla: x en 0..1 del ancho, sobre el horizonte) */
function ruiSolSK(t, xr, alto, k = 1) { const hy = CAM.ty * U + H / 2, x = W * xr, y = hy - H * alto, r = H * .06; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  let g = ctx.createRadialGradient(x, y, 0, x, y, H * .9); g.addColorStop(0, `rgba(255,214,150,${.75 * k})`); g.addColorStop(.25, `rgba(255,170,120,${.3 * k})`); g.addColorStop(1, 'rgba(255,150,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(255,246,220,${k})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* el cañón volcado (si E no lo pinta): o.alza 0..1 lo levanta */
function ruiCanonSK(put_, x, z, alza = 0) { put_(z + 30, () => { if (z - CAM.z < 20) return; ruiSombraSK(x, z, 110, .4);
  /* la rueda, de canto, al aire */ const wc = PJ(x - 30, -40 - 50 * alza, z + 30), s = PS(z + 30); ctx.save(); ctx.strokeStyle = 'rgb(46,34,30)'; ctx.lineWidth = Math.max(1, 7 * s); ctx.beginPath(); ctx.ellipse(wc[0], wc[1], 38 * s, 38 * s, 0, 0, TAU); ctx.stroke();
  ctx.lineWidth = Math.max(1, 3 * s); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; ctx.beginPath(); ctx.moveTo(wc[0], wc[1]); ctx.lineTo(wc[0] + Math.cos(a) * 36 * s, wc[1] + Math.sin(a) * 36 * s); ctx.stroke(); } ctx.restore();
  /* la cureña y el tubo, de hierro con escarcha */
  if (typeof cil3 === 'function') { cil3([x - 90, -14 - 70 * alza, z], [x + 80, -22 - 10 * alza, z - 10], 15, [58, 60, 70], { shine: .7, caps: true }); }
  const P = poly3([[x - 70, -34 - 64 * alza, z + 6], [x + 40, -26 - 20 * alza, z + 6], [x + 46, -8 - 16 * alza, z + 6], [x - 66, -10 - 60 * alza, z + 6]]); if (P) { ctx.fillStyle = 'rgb(70,50,40)'; ctx.fill(P); } }); }
function ruiCampoFbSK(put_, t, o = {}) { const X = ruiCampoPintaSK();
  ruiCieloAlbaSK(t, o); ruiSolSK(t, o.solX ?? .72, o.solY ?? .08, .8);
  /* lejos: la línea de colinas y el humo */
  const hy = CAM.ty * U + H / 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const w = W * 1.3, h = w * X.guerra.height / X.guerra.width; ctx.globalAlpha = .9; ctx.drawImage(X.guerraBorrosa, -W * .15 - CAM.x * .02 * U, hy - h * .2, w, h); ctx.restore(); T0();
  hplane(X.nieveA, -6000, 6000, Math.max(-600, CAM.z + 12), 16000, 0);
  if (o.canon !== false) { const [cx, cz] = o.canon || RUI_SK.CANON; ruiCanonSK(put_, cx, cz, o.canonAlza || 0); }
  /* columnas de humo lejanas (las de E si están) */
  if (typeof decHumoSK === 'function') for (const [x, z] of [[-2600, 9000], [1800, 11000], [4200, 7000]]) put_(z, () => decHumoSK(t, x, 0, z, { k: 2 }));
  return { tinte: ['255,214,206', .12], tono: [255, 230, 226] }; }
function ruiLomaFbSK(put_, t, o = {}) { const X = ruiCampoPintaSK(), hy = CAM.ty * U + H / 2;
  ruiCieloAlbaSK(t, o); ruiSolSK(t, .5, o.solY ?? .1, 1);
  /* abajo, la guerra entera: el telón por debajo del horizonte */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const w = W * 1.25 * Math.max(1, CAM.zoom), h = w * X.guerra.height / X.guerra.width; ctx.drawImage(X.guerra, W / 2 - w / 2 - CAM.x * .03 * U, hy - h * .14, w, h); ctx.restore(); T0();
  /* la cima: nieve rosada con el borde de la caída en z 1100 */
  const P = poly3([[-2500, 0, 1100], [2500, 0, 1100], [2500, 0, Math.max(100, CAM.z + 12)], [-2500, 0, Math.max(100, CAM.z + 12)]]); if (P) { const a = PJ(0, 0, 1100), b = PJ(0, 0, Math.max(100, CAM.z + 12)), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(250,214,200)'); g.addColorStop(1, 'rgb(150,126,160)'); ctx.fillStyle = g; ctx.fill(P); }
  /* el borde: una línea de luz de sol en la nieve */
  { const a = PJ(-2500, 0, 1100), b = PJ(2500, 0, 1100); ctx.strokeStyle = 'rgba(255,236,210,.9)'; ctx.lineWidth = Math.max(1, 3 * PS(1100)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* el círculo de ámbar que se abre bajo SKI */
  if (o.circulo != null && t >= o.circulo) ruiCirculoSK(put_, t, o.circulo, RUI_SK.LOMA[0], RUI_SK.LOMA[1]);
  return { tinte: ['255,214,206', .1], tono: [255, 232, 226] }; }
/* el círculo de luz ámbar en la nieve (respaldo de o.circulo de lomaSK; también lo uso en el almacén con otro color) */
function ruiCirculoSK(put_, t, t0, x, z, o = {}) { const u = sm(clamp((t - t0) / .7)), R = (o.r || 130) * u, col = o.col || '255,170,70';
  put_(z + 200, () => { const P = poly3(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [x + Math.cos(a) * R, -.5, z + Math.sin(a) * R]; })); if (!P) return; ctx.save(); ctx.fillStyle = `rgba(${col},${.85})`; ctx.fill(P);
    ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = `rgba(255,240,200,${.8})`; ctx.lineWidth = Math.max(1, 6 * PS(z)); ctx.stroke(P);
    /* las runas del borde del círculo */ for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .4, p = PJ(x + Math.cos(a) * R * 1.08, -1, z + Math.sin(a) * R * 1.08); ctx.fillStyle = 'rgba(255,230,160,.9)'; ctx.fillRect(p[0] - 3 * PS(z), p[1] - 5 * PS(z), 6 * PS(z), 10 * PS(z)); }
    ctx.restore(); });
  const c = PJ(x, -40, z); LGF(c[0], c[1], (R * 4 + 60) * PS(z), col, .6 * u); }

/* ----- EL ALMACÉN (respaldo de almacenSK): el pasillo de estanterías hacia la niebla ----- */
function ruiAlmacenPintaSK() { if (RUI_X_SK.estante) return RUI_X_SK;
  { const T = tex(6000, 640, .25), g = T.g, r = mulberry32(6400); g.fillStyle = 'rgb(40,28,20)'; g.fillRect(0, 0, 6000, 640);
    for (let y = 620; y > 40; y -= 90) { g.fillStyle = 'rgb(96,66,42)'; g.fillRect(0, y, 6000, 10); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, y - 14, 6000, 14);
      for (let x = 10; x < 5980;) { const w = 14 + r() * 26, h = 30 + r() * 46, k = r(); if (k < .6) { g.fillStyle = `rgba(${150 + r() * 80},${170 + r() * 60},${150 + r() * 60},.55)`; g.fillRect(x, y - h, w, h); g.fillStyle = 'rgba(240,230,200,.85)'; g.fillRect(x + 2, y - h * .6, w - 4, h * .25); g.fillStyle = 'rgba(80,60,40,.8)'; g.fillRect(x + 1, y - h - 4, w - 2, 5); }
        else { g.fillStyle = `rgb(${110 + r() * 40},${78 + r() * 30},${48 + r() * 20})`; g.fillRect(x, y - h * .8, w * 1.6, h * .8); g.fillStyle = 'rgba(240,230,200,.8)'; g.fillRect(x + 4, y - h * .5, 14, 8); }
        x += w * (k < .6 ? 1 : 1.6) + 4 + r() * 10; } }
    for (let x = 0; x < 6000; x += 270) { g.fillStyle = 'rgb(70,48,32)'; g.fillRect(x, 0, 12, 640); }
    RUI_X_SK.estante = T; }
  { const T = tex(400, 6000, .25), g = T.g, r = mulberry32(6401); g.fillStyle = 'rgb(92,64,42)'; g.fillRect(0, 0, 400, 6000);
    for (let x = 0; x < 400; x += 40) { g.fillStyle = `rgb(${80 + r() * 30},${56 + r() * 20},${36 + r() * 14})`; g.fillRect(x, 0, 38, 6000); g.fillStyle = 'rgba(30,20,14,.7)'; g.fillRect(x + 38, 0, 2, 6000); for (let y = r() * 300; y < 6000; y += 200 + r() * 300) g.fillRect(x, y, 38, 2); }
    RUI_X_SK.tablas = T; }
  return RUI_X_SK; }
function ruiAlmacenFbSK(put_, t, o = {}) { const X = ruiAlmacenPintaSK(), zc = Math.max(0, CAM.z + 12), us = zc / 6000;
  hplane(X.tablas, -200, 200, zc, 6000, 0);
  if (CAM.x > -200) vplane(X.estante, [-200, zc], [-200, 6000], -640, 0, { u0: us, strips: true, n: 48 });
  if (CAM.x < 200) vplane(X.estante, [200, 6000], [200, zc], -640, 0, { u0: 1, u1: us, strips: true, n: 48 });
  /* las lámparas, cada 540 */
  for (let z = 540; z < 6000; z += 540) { if (z - CAM.z < 30) continue; const p = PJ(0, -600, z); LGT(p[0], p[1] + 200 * PS(z), 420 * PS(z), '255,200,130', .3); put_(z, () => { const q = PJ(0, -600, z), s = PS(z); ctx.fillStyle = 'rgb(255,236,190)'; ctx.fillRect(q[0] - 8 * s, q[1], 16 * s, 10 * s); }); }
  /* la niebla del fondo */
  { const v = PJ(0, -200, 6000); ctx.save(); const g = ctx.createRadialGradient(v[0], v[1], 0, v[0], v[1], 500); g.addColorStop(0, 'rgba(120,104,90,.95)'); g.addColorStop(1, 'rgba(120,104,90,0)'); ctx.fillStyle = g; ctx.fillRect(v[0] - 500, v[1] - 500, 1000, 1000); ctx.restore(); }
  /* el suelo que brilla (o.brilla t0) */
  if (o.brilla != null && t >= o.brilla) ruiCirculoSK(put_, t, o.brilla, o.brillaX ?? RUI_SK.ATERRIZA[0], o.brillaZ ?? RUI_SK.ATERRIZA[1], { r: 150, col: '150,255,190' });
  return { tinte: ['255,226,190', .14], tono: [255, 236, 214] }; }

/* ----- EL TÚNEL DE MUNDOS (respaldo de tunelMundosSK): franjas de colores que pasan hacia la cámara ----- */
function ruiTunelFbSK(t, t0) { const a = t - t0, cx = W / 2 + Math.sin(a * 1.7) * W * .04, cy = H / 2 + Math.cos(a * 1.3) * H * .04, M = [[90, 200, 150], [240, 120, 60], [120, 90, 220], [250, 220, 120], [60, 160, 230], [230, 90, 160], [140, 230, 90]];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(10,6,20)'; ctx.fillRect(0, 0, W, H);
  for (let i = 14; i >= 0; i--) { const f = ((i - a * 2.4) % 14 + 14) % 14, r = Math.pow(1.32, f) * H * .02, c = M[Math.floor(i - a * 2.4 + 1000) % M.length];
    ctx.fillStyle = cssc(c, clamp(f / 3) * .9); ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.6, r, a * .3, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(c, -.4), clamp(f / 3) * .6); ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.45, r * .9, a * .3, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* ===================================================================== EL CASCO QUE CAE (escena 6) =====================================================================
   El casco abollado de soldado, en píxeles: sale de debajo de la capucha (de espaldas) y cae al suelo, rebota y rueda */
const RUI_CASCO_SK = ['...KKKKKK...', '..KDDgDDDK..', '.KDgDDDDDDK.', 'KDDDDdDDDDdK', 'KDDDDDDDdDDK', 'KDdDDDDDDDdK', 'KffffffffffK', 'KDDDDDDDDDDK', '.KddddddddK.', '..KKKKKKKK..'];
function ruiCascoSK(x, y, z, rot, cell) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, -y, z)), P = SKI_PAL; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(rot);
  RUI_CASCO_SK.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; ctx.fillStyle = cssc(P[c] || P.K); ctx.fillRect((i - 6) * cell, (j - 10) * cell, cell, cell); })); ctx.restore(); T0(); }
/* ¿está hablando Grímr? (0..1, con su cola) */
function ruiHablaGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .25) h = Math.max(h, 1 - ruiSegSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .25)); return h; }

/* ===================================================================== ESCENA 6 · LAS RUINAS (SKRUI) =====================================================================
   cueva (plano general: la nave enorme, SKI tirado en el haz de la grieta) · huecos (travelling junto a la pared: los Huecos en sus nichos)
   · pedestal (a ras de suelo: se arrastra hacia la única luz) · runas (se encienden una a una, del pedestal hacia fuera) · máscara (inserto:
   se le encienden los ojos, «Skuggi.») · plano y contraplano tumbado / máscara · mira (la máscara, la pierna, el techo que retumba)
   · total (se levanta) · espalda (se quita el casco de espaldas: cae y rueda) · pone (la máscara sube a la capucha: fogonazo violeta) */
function sceneRuinasSK(t) { T_TP = t; const S = SKRUI, Q = RUI_SK, [px, pz, ph] = Q.PED, [cx, cz] = Q.CAE, [jx, jz] = Q.JUNTO, [qx, qz] = Q.PONE;
  const ojos = t < S.skuggi - .5 ? 0 : sm(ruiSegSK(t, S.skuggi - .5, S.skuggi + .1));
  const P = ruiPlanoSK(t, [[S.A, 'cueva'], [S.huecos, 'huecos'], [S.pedestal, 'pedestal'], [S.runas, 'runas'], [S.skuggi - .25, 'mascara'], [S.hola - .2, 'ski1'], [S.hola + 4.3, 'dos'],
    [S.muriendo - .2, 'mascara2'], [S.cita - .2, 'dos2'], [S.arreglar - .2, 'mascara2'], [S.cobras - .2, 'ski2'], [S.seanota1 - .2, 'mascara3'], [S.precio - .2, 'ski2'], [S.unico - .2, 'mascara4'],
    [S.mira, 'mira'], [S.mira + .75, 'pierna'], [S.mira + 1.55, 'techo'], [S.total - .1, 'total'], [S.quita - .3, 'espalda'], [S.pone + .1, 'pone']]);
  if (P.n.startsWith('mascara')) { ruiInsertoMascaraSK(t, P, ojos, S); return; }
  if (P.n === 'pierna') { ruiInsertoPiernaSK(t, P, S); return; }
  const C = {
    cueva: [[-120, 1300, .42, -620, -80, -1400, -900], [-180, 1200, .5, -300, 40, -1200, -520]],
    huecos: [[-1200, 2570, 2.0, -100, 20, 1100, -100], [-300, 2570, 2.0, -100, 20, 1100, -100], u => u],
    pedestal: [[jx - 40, jz, 2.8, -30, 90, jz - 520, -22], [jx - 10, jz, 3.0, -30, 90, jz - 500, -22]],
    runas: [[-40, 1400, .62, -420, 40, -900, -200], [-40, 1400, .7, -380, 40, -800, -200]],
    ski1: [[jx + 15, jz, 4.4, -40, 120, jz - 1030, -60], [jx + 15, jz, 4.8, -40, 120, jz - 990, -60]],
    dos: [[(jx + px) / 2 - 20, jz + 20, 2.3, -60, 120, jz - 1230, -50], [(jx + px) / 2 - 20, jz + 20, 2.45, -60, 120, jz - 1190, -50]],
    dos2: [[(jx + px) / 2 - 40, jz + 20, 2.6, -60, 110, jz - 1180, -46], [(jx + px) / 2 - 30, jz + 20, 2.9, -60, 110, jz - 1130, -46]],
    ski2: [[jx + 10, jz, 5.4, -36, 140, jz - 930, -50], [jx + 10, jz, 5.6, -36, 140, jz - 910, -50]],
    mira: [[jx + 15, jz, 6.2, -40, 140, jz - 830, -48], [jx + 15, jz, 6.4, -40, 140, jz - 810, -48]],
    techo: [[cx, 1600, .55, -1000, -140, -500, -60], [cx, 1600, .6, -1000, -140, -500, -60]],
    total: [[jx + 60, jz, 3.2, -70, 80, jz - 1180, -70], [jx + 60, jz, 3.4, -80, 80, jz - 1130, -70]],
    espalda: [[qx + 20, qz, 2.2, -110, 40, qz - 600, -100], [qx + 20, qz, 2.5, -120, 40, qz - 550, -100]],
    pone: [[qx + 10, qz, 2.6, -130, 40, qz - 530, -110], [qx + 10, qz, 3.1, -140, 40, qz - 470, -110]] };
  ruiCamSK(P, C); SHX = 0; SHY = 0;
  const arriba = ruiSonSK('RUI', 'arriba', [187.0, 199.2, S.mira + .55, S.mira + 1.65]); for (const a of arriba) ruiTiemblaSK(t, a, 1.1, P.n === 'techo' ? 7 : 3); T0();
  /* SKI */
  const arr = ruiSegSK(t, S.pedestal, S.runas + .4);
  const ski = (put_, D) => { const L = (x, z) => ruiLuzSK(D, x, z);
    if (t < S.pedestal) ruiSkiSK(put_, t, cx, cz, { anim: 'caida', t0: -99, una: true, casco: true, luz: L(cx, cz) });
    else if (t < S.skuggi) ruiSkiSK(put_, t, lerp(jx - 80, jx, arr), jz, { anim: t < S.runas + .4 ? 'arrastrarse' : 'levantarse', t0: t < S.runas + .4 ? S.pedestal : t, casco: true, luz: L(jx, jz) });
    else if (t < S.total + 1.2) ruiSkiSK(put_, t, jx, jz, { anim: 'levantarse', t0: t, casco: true, flip: ruiEnSK(t, S.hola + 4.7, S.hola + 5.5), luz: L(jx, jz) });
    else if (t < S.total + 2.5) ruiSkiSK(put_, t, jx, jz, { anim: 'levantarse', t0: S.total + 1.2, una: true, lento: 1.4, casco: true, luz: L(jx, jz) });
    else if (t < S.quita - .3) ruiSkiSK(put_, t, jx, jz, { anim: 'reposo', t0: S.total + 2.5, casco: true, luz: L(jx, jz) });
    else ruiSkiSK(put_, t, qx, qz, { vista: 'espalda', anim: 'reposo', t0: S.quita, casco: true, pose: { capa: .1 + .05 * Math.sin(t * 2) }, sil: .25 }); };
  /* el casco: sale de debajo de la capucha, sube y cae a su derecha; rebota y rueda */
  const tc = ruiSonSK('RUI', 'casco', S.quita + .8), t0c = tc - .75;
  const casco = put_ => { if (t < t0c) return; const u = t - t0c, x0 = qx + 6, z0 = qz - 8;
    /* sube de debajo de la capucha (0,2 s), se suelta y cae; toca el suelo justo cuando suena; rebota dos veces y rueda */
    let x, y, rot; if (u < .2) { const k = sm(u / .2); x = x0 + 6 * k; y = 140 + 26 * k; rot = 0; }
    else { const f = u - .2; if (f < .55) { x = x0 + 6 + f * 40; y = 166 - 158 * (f / .55) ** 2; rot = f * 3; } else { const f2 = f - .55; x = x0 + 28 + Math.min(f2, 1.4) * 50; y = Math.abs(Math.sin(f2 * 7)) * 34 * Math.exp(-f2 * 3); rot = 1.65 + Math.min(f2, 1.4) * 4.5; } }
    if (typeof cascoSK === 'function') { cascoSK(put_, t, x, Math.max(0, y - 8), z0, { giro: rot }); return; }
    put_(z0, () => ruiCascoSK(x, y, z0, rot, Math.max(1, Math.round(2.6 * PS(z0) * U)))); };
  /* la máscara deja el pedestal y sube hasta la capucha */
  const enPed = t < S.pone + .15;
  const masca = put_ => { if (enPed) return; const u = sm(ruiSegSK(t, S.pone + .15, S.pone + 1.0)); if (u >= 1) return; const x = lerp(px, qx + 6, u), y = lerp(ph + 12, 150, u), z = lerp(pz, qz - 4, u);
    put_(z - 2, () => { const p = toPx(PJ(x, -y, z)); ruiMascaraSK(p[0], p[1], Math.max(1, Math.round(2.0 * PS(z) * U)), 1, { a: 1 - sm(ruiSegSK(u, .8, 1)) }); }); };
  const fogon = ruiSegSK(t, S.pone + .85, S.pone + 1.05) * (1 - ruiSegSK(t, S.pone + 1.1, S.END));
  const luces = () => { if (fogon > 0) { const c = PJ(qx, -150, qz); LGF(c[0], c[1], 900, '200,150,255', .9 * fogon); LGF(c[0], c[1], 300, '255,190,90', fogon); } };
  ruiEscenaSK(t, 'ruinasSK', ruiCuevaFbSK, { runas: S.runas, mascara: enPed, ojos: enPed ? ojos : 0, grieta: 1 },
    (put_, D) => { ski(put_, D); casco(put_); masca(put_); luces(); }, { tono: [205, 220, 255] });
  if (P.n === 'cueva' || P.n === 'techo') { if (typeof nieveSK !== 'function') ruiCaeSK(t, P.n === 'techo' ? 140 : 70, { vel: 26, a: .5, seed: 61 }); }
  { let k = 0; for (const a of arriba) k = Math.max(k, ruiSegSK(t, a, a + .3) * (1 - ruiSegSK(t, a + 1.2, a + 2.4))); if (k > 0) ruiCaeSK(t * 2.2, P.n === 'techo' ? 140 : 50, { vel: 90, a: .55 * k, col: '190,200,220', seed: 62 }); }
  ruiBandasSK(P.n === 'cueva' || P.n === 'huecos' ? 1 : 0);
  if (P.n === 'espalda' || P.n === 'pone' || P.n === 'total') POS.ski = H;   /* de espaldas o de pie en medio: el bocadillo, arriba */
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - ruiSegSK(t, S.cueva, S.cueva + 1.6));
  { const f = ruiSegSK(t, S.pone + .9, S.pone + 1.15); if (f > 0) fadeTo('rgb(236,226,255)', f * (1 - ruiSegSK(t, S.pone + 1.2, S.END - .3)) * .9); fadeTo('#000', ruiSegSK(t, S.END - .9, S.END - .05)); }
}
/* INSERTO: la máscara en su pedestal, de cerca. Los ojos se encienden con «Skuggi»; con cada frase de Grímr palpitan */
function ruiInsertoMascaraSK(t, P, ojos, S) { const X = ruiPintaSK(); fill('#000');
  ruiFondoSK(X.bokeh, t, P.u - .5);
  const n = P.n, z = { mascara: 1, mascara2: 1.15, mascara3: 1.35, mascara4: 1.7 }[n] * lerp(1, 1.06, sm(P.u)), cell = Math.max(2, Math.round(H / 720 * 15 * z)), cx = W / 2, cy = H * .44 + (n === 'mascara4' ? H * .03 : 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const pw = cell * 26, py = cy + cell * 7.5;
  const gr = ctx.createLinearGradient(0, py, 0, H); gr.addColorStop(0, 'rgb(96,116,150)'); gr.addColorStop(.08, 'rgb(46,58,84)'); gr.addColorStop(1, 'rgb(12,16,28)'); ctx.fillStyle = gr; ctx.fillRect(cx - pw / 2, py, pw, H - py);
  ctx.fillStyle = 'rgb(150,176,210)'; ctx.fillRect(cx - pw / 2, py, pw, Math.max(2, cell * .5));
  for (let i = 0; i < 4; i++) { const r = ruiRunaSK(40 + i), x0 = cx - pw / 2 + cell * (3 + i * 5.8), y0 = py + cell * 2.2; ctx.lineWidth = Math.max(1, cell * .45); ctx.strokeStyle = ojos > .02 ? `rgba(255,170,70,${.3 + .5 * ojos})` : 'rgba(10,12,24,.8)'; ctx.beginPath(); for (const [a, b] of r) { ctx.moveTo(x0 + a[0] * cell * 2.4, y0 + a[1] * cell * 2.4); ctx.lineTo(x0 + b[0] * cell * 2.4, y0 + b[1] * cell * 2.4); } ctx.stroke(); }
  ctx.fillStyle = 'rgba(4,6,14,.5)'; ctx.beginPath(); ctx.ellipse(cx + cell, py + cell * .3, cell * 7, cell * 1.1, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  const pulso = ojos * (.82 + .18 * ruiHablaGrimrSK(t) * (.5 + .5 * Math.sin(t * 18)));
  const R = ruiMascaraSK(cx, cy, cell, pulso, { luz: [150, 180, 230], luzA: .12 });
  lightsBegin(); T0(); for (const [ex, ey] of R.ojos) { const p = [(ex - W / 2) / U, (ey - H / 2) / U]; LGF(p[0], p[1], cell * 9 / U, '255,160,60', .55 * pulso); LGF(p[0], p[1], cell * 3 / U, '255,230,160', .6 * pulso); }
  LGF(0, (cy - H / 2) / U, cell * 18 / U, '160,190,255', .18); lightsComp(1);
  ruiCaeSK(t, 40, { vel: 18, a: .35, seed: 63 });
  postFx(t, { tone: [210, 222, 255], vig: .8 });
  POS.grimr = H * .3; POS.ski = H * .3; }
/* INSERTO: la pierna, al mirársela: oscuridad y unos pocos píxeles granates en el hielo (sin sangre) */
function ruiInsertoPiernaSK(t, P, S) { const X = ruiPintaSK(); fill('#000'); ruiFondoSK(X.bokeh, t, .3);
  const cell = Math.max(2, Math.round(H / 720 * 12)), fo = { vista: 'tres4', tumbado: true, capa: .2, alza: 2, rodilla: .3, bC: { el: [31, 57], ha: [44, 57] }, bL: { el: [30, 55], ha: [38, 57] }, casco: true };
  const c = elencoCanvas('skiRuiSK', fo), fx = W * .74 + (1 - sm(P.u)) * cell * 3, fy = H * .62 + 8 * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, fy - 9 * cell, 0, H); gr.addColorStop(0, 'rgb(70,92,130)'); gr.addColorStop(1, 'rgb(24,32,52)'); ctx.fillStyle = gr; ctx.fillRect(0, fy - 9 * cell, W, H);
  /* un haz frío que cae sobre la pierna */
  const g2 = ctx.createRadialGradient(fx - 14 * cell, fy - 10 * cell, 0, fx - 14 * cell, fy - 10 * cell, 30 * cell); g2.addColorStop(0, 'rgba(170,200,250,.35)'); g2.addColorStop(1, 'rgba(170,200,250,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgb(84,18,30)'; for (const [a, b] of [[-17, -10], [-16, -10], [-15, -10], [-18, -9], [-17, -9], [-16, -9], [-15, -9], [-14, -9], [-16, -8], [-15, -8]]) ctx.fillRect(fx + a * cell, fy + b * cell, cell, cell); ctx.restore(); T0();
  pxBlit(c, fx, fy, cell, {});
  postFx(t, { tone: [210, 222, 252], vig: .8 }); POS.ski = H * .3; }
/* ===================================================================== EL ÉTER (los insertos de la escena 7 y de la 8) =====================================================================
   Sobre la cuadrícula de SKI: una herida (unos píxeles granates) de la que brota el éter (negro y viscoso, con reflejo violeta), que avanza por
   el cuerpo celda a celda (cada celda tiene su hora de llegada, sacada una vez de un camino al azar), brilla, y la máscara lo alisa: las celdas
   vuelven a su color de antes, de fuera adentro, y solo queda la mancha (RUI_PARCHE_SK). Todo es función de t. */
const RUI_ETER_SK = {};
function ruiEterMapaSK(key, grid, cx, cy, R, seed) { if (RUI_ETER_SK[key]) return RUI_ETER_SK[key];
  const h = grid.length, w = grid[0].length, T = new Float32Array(w * h).fill(9), cola = [[cx, cy, 0]];
  T[cy * w + cx] = 0;
  /* Dijkstra a lo bruto con pesos al azar: el borde del éter sale con dedos */
  while (cola.length) { cola.sort((a, b) => b[2] - a[2]); const [x, y, d] = cola.pop(); if (d > T[y * w + x]) continue;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const c = grid[Y][X]; if (c === '.' || c === 'K') continue;
      const nd = d + (.35 + hsh(X * 7 + Y * 13, seed) * 1.3) / R * (b > 0 ? .7 : 1); if (nd < T[Y * w + X] && nd < 1.4) { T[Y * w + X] = nd; cola.push([X, Y, nd]); } } }
  return (RUI_ETER_SK[key] = { T, w, h }); }
/* dibuja el éter de una herida sobre una cuadrícula ya pintada en (x0, y0) con celda cell (px). u: 0..1 la vida del efecto.
   o.parche: [[x, y], …] celdas que se quedan; o.herida: [[x, y], …] las de la herida */
function ruiEterCeldasSK(M, x0, y0, cell, u, o = {}) { const { T, w, h } = M, cover = sm(clamp((u - .12) / .4)) * 1.05, smooth = sm(clamp((u - .66) / .26)), t = o.t || 0;
  const queda = new Set((o.parche || []).map(([x, y]) => y * w + x));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la herida, antes de que la cubra (pocos píxeles, oscuros) */
  if (u < .4) for (const [x, y] of o.herida || []) { const a = 1 - clamp((u - .2) / .2); ctx.fillStyle = `rgba(${(x + y) % 2 ? '120,24,34' : '70,14,24'},${a})`; ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = T[y * w + x]; if (d > 1.3) continue;
    const lleg = d / 1.05, f = cover - lleg; if (f <= 0) continue;
    /* se alisa de fuera adentro: lo que llegó tarde se va antes; el parche se queda */
    const fuera = 1 - lleg, sale = queda.has(y * w + x) ? 0 : smooth > fuera * .9 + .05 ? 1 : 0; if (sale) continue;
    const borde = f < .07, borde2 = f < .16, sweep = Math.sin((x + y) * .5 - t * 6), shine = sweep > .88 ? 1 : 0;
    ctx.fillStyle = shine ? 'rgb(200,182,255)' : borde ? 'rgb(150,110,240)' : borde2 ? 'rgb(66,40,124)' : hsh(x * 5 + y, 3) < .12 ? 'rgb(40,26,76)' : 'rgb(14,9,24)';
    ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell);
    /* un brillo húmedo arriba a la izquierda de cada gota */
    if (!borde2 && hsh(x * 11 + y * 3, 5) < .16) { ctx.fillStyle = 'rgba(178,160,255,.85)'; ctx.fillRect(x0 + x * cell + cell * .15, y0 + y * cell + cell * .15, cell * .35, cell * .35); } }
  /* las burbujas que brotan del frente mientras avanza */
  if (u > .1 && u < .6) for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + hsh(i, 9)) % 1, [hx, hy] = (o.herida || [[0, 0]])[i % Math.max(1, (o.herida || []).length)], bx = x0 + (hx + (hsh(i, 10) - .5) * 4) * cell, by = y0 + (hy - ph * 3) * cell;
    ctx.globalAlpha = (1 - ph) * .9; ctx.fillStyle = i % 3 ? 'rgb(20,14,34)' : 'rgb(120,90,200)'; const s = cell * (.4 + .4 * hsh(i, 11)); ctx.fillRect(bx, by, s, s); }
  ctx.restore(); T0(); }
/* la vida del efecto (o.dur s) y su luz violeta */
function ruiEterLuzSK(x, y, r, u) { const k = Math.sin(clamp(u) * PI); if (k > .02) { LGF((x - W / 2) / U, (y - H / 2) / U, r / U, '150,100,255', .35 * k); } }

/* ===================================================================== ESCENA 7 · EL ÉTER (SKETE) =====================================================================
   eter (inserto, despacio: el éter brota de la herida del pecho, la cubre, brilla y la máscara lo alisa; baja a la pierna y lo mismo)
   · levanta (se incorpora, la mancha nueva brilla) · manos (se mira las manos) · ja (primer plano: «...Ja.» con los ojos riendo) · salto
   · lavando (de frente, a cámara, frotándose la mancha: «¿Esto sale lavando?» / «No.»: parpadeo) · nombre · grimr (las runas palpitan con
   su voz) · nombre2 · sombra (a contraluz: su sombra larga hacia cámara: «Sombra. Es lo que eres.») · taberna · aleja (encantado) · lejos
   (el inventario, él pequeño) · que («¿Qué?» / «Nada.»: se queda mirando) */
const RUI_ROD_SK = { capa: .2, dy: 4, hx: 1, hy: 1, cerca: [[23, 50], [18, 57], 'plano'], lejos: [[27, 49], [24, 56], 'plano'], bC: { el: [2, 7], ha: [6, 11], tip: [36, 52] } };
function sceneEterSK(t) { T_TP = t; const S = SKETE, [sx, sz] = RUI_SK.PONE;
  const P = ruiPlanoSK(t, [[S.A, 'eter'], [S.levanta, 'levanta'], [S.manos, 'manos'], [S.ja2 - .15, 'ja'], [S.salto - .05, 'salto'], [S.lavando - .1, 'lavando'], [S.nombre - .15, 'nombre'],
    [S.grimr - .1, 'grimr'], [S.skuggi2 - .15, 'nombre2'], [S.sombra - .15, 'sombra'], [S.taberna - .15, 'taberna'], [S.aleja, 'aleja'], [S.inventario1 + .2, 'lejos'], [S.que - .1, 'que']]);
  if (P.n === 'eter') { ruiInsertoEterSK(t, P, S); return; }
  const ua = ruiSegSK(t, S.aleja, S.que), alejaX = lerp(sx, sx - 640, ua), alejaZ = lerp(sz, sz + 330, ua), parches = 2;
  const C = {
    levanta: [[sx, sz, 2.0, -70, 140, sz - 1330, -30], [sx, sz, 2.3, -80, 130, sz - 1250, -40]],
    manos: [[sx + 8, sz, 4.8, -110, 60, sz - 930, -100], [sx + 8, sz, 5.0, -110, 60, sz - 910, -100]],
    ja: [[sx + 6, sz, 8.4, -128, 20, sz - 670, -120], [sx + 6, sz, 8.6, -128, 20, sz - 650, -120]],
    salto: [[sx, sz, 2.4, -80, 100, sz - 1250, -70], [sx, sz, 2.4, -80, 100, sz - 1250, -70]],
    lavando: [[sx, sz, 5.0, -100, 130, sz - 890, -100], [sx, sz, 5.5, -102, 130, sz - 850, -100]],
    nombre: [[sx + 30, sz, 3.4, -90, 60, sz - 1050, -90], [sx + 30, sz, 3.6, -92, 60, sz - 1030, -90]],
    grimr: [[-40, 1400, .62, -420, 40, -900, -200], [-40, 1400, .65, -420, 40, -860, -200]],
    nombre2: [[sx + 20, sz, 4.6, -110, 40, sz - 930, -100], [sx + 20, sz, 4.8, -110, 40, sz - 910, -100]],
    sombra: [[sx - 90, sz, 2.2, -60, 40, sz - 650, -50], [sx - 90, sz, 2.3, -60, 40, sz - 630, -50]],
    taberna: [[sx + 10, sz, 4.4, -110, 40, sz - 950, -100], [sx + 10, sz, 4.6, -112, 40, sz - 930, -100]],
    aleja: [[sx - 200, sz + 150, 1.5, -90, 120, sz - 900, -90], [sx - 380, sz + 300, 1.4, -90, 120, sz - 800, -90]],
    lejos: [[sx - 420, sz + 350, .8, -200, 100, sz - 1500, -160], [sx - 450, sz + 380, .85, -200, 100, sz - 1460, -160]],
    que: [[alejaX, alejaZ, 3.6, -100, 60, alejaZ - 560, -90], [alejaX, alejaZ, 3.8, -100, 60, alejaZ - 540, -90]] };
  ruiCamSK(P, C); SHX = 0; SHY = 0; T0();
  const ski = (put_, D) => { const L = ruiLuzSK(D, sx, sz);
    if (t < S.manos) { const k = t - S.levanta; if (k < 1.5) ruiSkiSK(put_, t, sx, sz, { pose: k < .8 ? RUI_ROD_SK : SKI.ANIM.tres4.levantarse[2], parches, expr: k < .8 ? 'brillo' : 'neutro' });
      else ruiSkiSK(put_, t, sx, sz, { anim: 'reposo', t0: S.levanta, parches }); return; }
    if (t < S.salto) { const v = Math.floor((t - S.manos) / .55) % 2, ex = t < S.ja2 ? 'alarma' : 'risa';
      ruiSkiSK(put_, t, sx, sz, { pose: { brazoDelante: true, hy: 1, hx: 1, capa: .3, bC: v ? { el: [6, 3], ha: [10, -2], tip: null } : { el: [6, 4], ha: [11, 0], tip: null }, bL: { el: [-1, 5], ha: [-3, 1] } }, expr: ex, parches }); return; }
    if (t < S.lavando - .1) { const u = ruiSegSK(t, S.salto, S.salto + .42), y = Math.sin(u * PI) * 16; ruiSkiSK(put_, t, sx, sz, { anim: 'reposo', t0: 0, expr: 'risa', parches, y, pose: u > 0 && u < 1 ? { capa: .6, vuelo: .2, dy: -1 } : null }); return; }
    if (t < S.nombre - .15) { const fr = t < S.no1 + .2, k = Math.sin(t * 16) * 1.4;
      const ex = t < S.no1 ? 'alarma' : ruiEnSK(t, S.no1 + .65, S.no1 + .82) ? 'parpadeo' : t > S.no1 + 1.0 ? 'sarcasmo' : 'alarma';
      ruiSkiSK(put_, t, sx, sz, { vista: 'frente', pose: { capa: .2, bD: { sh: [32, 26], el: [28, 33], ha: [Math.round(25 + (fr ? k : 0)), 30] } }, expr: ex, parches }); return; }
    if (P.n === 'sombra') { ruiSkiSK(put_, t, sx, sz, { anim: 'reposo', t0: 0, parches, expr: 'triste', sil: .5, sombraSuelo: .8 }); return; }
    if (t < S.aleja) { const habla = (t >= S.taberna && t < S.tabernaE) || (t >= S.nombre && t < S.nombreE) || (t >= S.skuggi2 && t < S.skuggi2E);
      ruiSkiSK(put_, t, sx, sz, { anim: 'reposo', t0: 0, expr: habla ? (t >= S.skuggi2 && t < S.skuggi2E ? 'neutro' : 'sarcasmo') : 'neutro', parches }); return; }
    if (t < S.que) { ruiSkiSK(put_, t, alejaX, alejaZ, { anim: 'andar', t0: S.aleja, flip: true, expr: t < S.inventario1 + 2.5 ? 'risa' : 'neutro', parches }); return; }
    ruiSkiSK(put_, t, alejaX, alejaZ, { anim: 'reposo', t0: S.que, flip: t < S.que + .25, expr: t < S.nada ? 'alarma' : t < S.nada + 1.6 ? 'sarcasmo' : 'parpadeo', parches }); };
  /* las runas: encendidas y tranquilas; con cada frase de Grímr palpitan todas */
  const habla = ruiHablaGrimrSK(t), runas = (ci, k) => .55 + .45 * habla * (.6 + .4 * Math.sin(t * 9 + ci + k)) + .05 * Math.sin(t * 2 + k);
  const luces = () => { const k = 1 - ruiSegSK(t, S.levanta, S.manos); if (k > 0 && P.n === 'levanta') { const c = PJ(sx, -90, sz); LGF(c[0], c[1], 160, '160,110,255', .35 * k); } };
  ruiEscenaSK(t, 'ruinasSK', typeof ruinasSK === 'function' ? null : ruiCuevaFbSK, { runas: typeof ruinasSK === 'function' ? SKRUI.runas : runas, mascara: false, grieta: .9, luzPed: P.n === 'sombra' ? 1.2 : .35 },
    (put_, D) => { ski(put_, D); luces(); ruiRunasVozSK(habla, t); if (P.n === 'sombra') { const c = PJ(RUI_SK.PED[0] + 40, -150, RUI_SK.PED[1]); LGT(c[0], c[1], 260 * PS(RUI_SK.PED[1]), '190,210,255', .35); } }, { tono: [205, 220, 255] });
  if (P.n === 'lejos' || P.n === 'aleja') { if (typeof nieveSK !== 'function') ruiCaeSK(t, 50, { vel: 22, a: .4, seed: 64 }); }
  if (P.n === 'sombra' || P.n === 'lavando') POS.ski = H * .8;
  POS.grimr = P.n === 'grimr' ? H * .8 : POS.ski;
  fadeTo('#000', ruiSegSK(t, S.END - .9, S.END - .05)); }
/* con cada frase de Grímr, las runas de las columnas palpitan (luz encima de las de E) */
function ruiRunasVozSK(h, t) { if (h <= .02) return; const L = typeof RUINAS_SK !== 'undefined' ? RUINAS_SK.COLS : RUI_CUEVA_SK.COL;
  for (const [x, z] of L) { if (z - CAM.z < 60) continue; for (const y of [-260, -560, -860]) { const c = PJ(x, y, z - 80); LGT(c[0], c[1], 160 * PS(z), '255,170,70', .5 * h * (.75 + .25 * Math.sin(t * 14 + x))); } } }
/* INSERTO: el éter, de cerca, despacio. SKI agachado (le fallan las piernas): la herida del pecho y luego la de la espinilla */
const RUI_HERIDAS_SK = { costado: { c: [23, 33], herida: [[23, 32], [24, 33], [23, 34], [22, 33], [24, 32]], R: 10 }, pierna: { c: [26, 52], herida: [[26, 52], [26, 51], [25, 53]], R: 6 } };
function ruiInsertoEterSK(t, P, S) { const X = ruiPintaSK(); fill('#000'); ruiFondoSK(X.bokehOscuro, t, P.u);
  const F = ruiSonSK('ETE', 'eter', [{ t0: S.eter, dur: 3.4 }, { t0: S.eter + 3.7, dur: 2.6 }]), t0 = S.eter, u1 = ruiSegSK(t, F[0].t0, F[0].t0 + F[0].dur), u2 = ruiSegSK(t, F[1].t0, F[1].t0 + F[1].dur), pan = sm(ruiSegSK(t, F[1].t0 - .7, F[1].t0 + .1));
  const ojos = u1 < .15 ? 'dolor' : u2 > .85 ? 'neutro' : 'brillo', fo = { ...RUI_ROD_SK, vista: 'tres4', expr: ojos };
  const c = elencoCanvas('skiRuiSK', fo), g = c.grid, cell = Math.max(2, Math.round(H / 720 * 23));
  const H1 = RUI_HERIDAS_SK.costado, H2 = RUI_HERIDAS_SK.pierna, gx = lerp(H1.c[0] + 3, H2.c[0] - 1, pan) + SKI_OX, gy = lerp(H1.c[1] - 7, H2.c[1] - 4, pan) + SKI_OY;
  const x0 = Math.round(W * .52 - gx * cell), y0 = Math.round(H * .5 - gy * cell + (1 - sm(ruiSegSK(t, t0, t0 + 3))) * cell * 1.5);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x0, y0, c.width * cell, c.height * cell);
  /* una luz fría de lado, para que el negro del éter se lea sobre la túnica */
  const lg = ctx.createRadialGradient(W * .3, H * .3, 0, W * .3, H * .3, H * 1.1); lg.addColorStop(0, 'rgba(150,180,240,.16)'); lg.addColorStop(1, 'rgba(150,180,240,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const sh = ([x, y]) => [x + SKI_OX, y + SKI_OY];
  const M1 = ruiEterMapaSK('costado', g, ...sh(H1.c), H1.R, 71), M2 = ruiEterMapaSK('pierna', g, ...sh(H2.c), H2.R, 72);
  const parche1 = []; RUI_PECHO_SK[0].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') parche1.push([22 + i + SKI_OX, 28 + RUI_ROD_SK.dy + j + SKI_OY]); }));
  ruiEterCeldasSK(M1, x0, y0, cell, u1, { t, herida: H1.herida.map(sh), parche: parche1 });
  if (t > F[1].t0 - .4) ruiEterCeldasSK(M2, x0, y0, cell, u2, { t, herida: H2.herida.map(sh), parche: [[25, 51], [26, 51], [26, 52], [25, 52], [26, 53]].map(sh) });
  lightsBegin(); T0(); ruiEterLuzSK(x0 + (H1.c[0] + SKI_OX) * cell, y0 + (H1.c[1] + SKI_OY) * cell, cell * 16, u1); ruiEterLuzSK(x0 + (H2.c[0] + SKI_OX) * cell, y0 + (H2.c[1] + SKI_OY) * cell, cell * 12, u2);
  if (ojos === 'brillo') { const ey = y0 + (SKI_OY + 13 + RUI_ROD_SK.dy + RUI_ROD_SK.hy) * cell, ex = x0 + (SKI_OX + 24 + RUI_ROD_SK.hx) * cell; LGF((ex - W / 2) / U, (ey - H / 2) / U, cell * 10 / U, '255,170,70', .5); }
  lightsComp(1);
  postFx(t, { tone: [220, 220, 252], vig: .7 });
  POS.ski = H * .8; POS.grimr = H * .8;
  fadeTo('#000', 1 - ruiSegSK(t, S.A, S.eter + .7)); }
/* ===================================================================== ESCENA 8 · EL TRASGO (SKPIM) =====================================================================
   sale (plano general del alba: sale de la grieta) · ve (Pim bajo el cañón) · escarcheros (llegan) · noproblema (se va hablando, hacia el
   otro lado) · quieto (dos segundos quieto: nada se mueve salvo la nieve) · odio · pelea (carga, torpe) · deuno · brazo (el Escarchero le
   alcanza el brazo; el éter lo cubre) · dolido · gana (resbalan los dos y se llevan uno al otro) · saca (levanta el cañón) · porque ·
   alguien · corre · pim_corre · inv («Antebrazo izquierdo. Se anota.») */
const RUI_PIM_SK = { E1: [[1400, 1100], [660, 930]], E2: [[1560, 860], [770, 845]], LUCHA: [520, 880], SACA: [250, 878], PIMS: [410, 885] };
/* posición en una ruta [[t, x, z], …] */
function ruiRutaSK(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], v: 0, dir: 0 }; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = (t - a[0]) / Math.max(.01, b[0] - a[0]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), v: Math.hypot(b[1] - a[1], b[2] - a[2]) > 1 ? 1 : 0, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], v: 0, dir: 0 }; }
function scenePimSK(t) { T_TP = t; const S = SKPIM, Q = RUI_SK, R = RUI_PIM_SK, [gx, gz] = Q.GRIETA, [kx, kz] = Q.CANON, [lx, lz] = R.LUCHA;
  const P = ruiPlanoSK(t, [[S.A, 'sale'], [S.ve, 've'], [S.escarcheros, 'escarcheros'], [S.noproblema - .1, 'noproblema'], [S.quieto, 'quieto'], [S.odio - .1, 'odio'], [S.pelea, 'pelea'],
    [S.deuno - .3, 'deuno'], [S.brazo - .1, 'brazo'], [S.dolido - .2, 'dolido'], [S.gana, 'gana'], [S.saca, 'saca'], [S.porque - .1, 'porque'], [S.alguien - .1, 'alguien'], [S.corre - .1, 'corre'],
    [S.pim_corre, 'pim_corre'], [S.inventario2 - .2, 'inv']]);
  /* la ruta de SKI */
  const rS = ruiRutaSK(t, [[S.sale + .9, gx, gz], [S.sale + 1.7, gx + 20, gz + 20], [S.ve, -300, 820], [S.noproblema + .2, -300, 820], [S.quieto, -560, 820], [S.pelea + .2, -560, 820], [S.deuno - .3, lx, lz], [S.gana + 3.1, lx, lz], [S.saca - .05, Q.CANON[0] - 50, 878], [S.END, Q.CANON[0] - 50, 878]]);
  const parches = t >= S.brazo + 1.4 ? 3 : 2;
  const ski = (put_, D) => { const base = { parches, luz: ruiLuzSK(D, rS.x, rS.z) };
    if (t < S.sale + 1.7) { const h = 150 * (1 - sm(ruiSegSK(t, S.sale + .5, S.sale + 1.6))); ruiSkiSK(put_, t, gx, gz, { ...base, anim: 'reposo', t0: 0, hunde: Math.max(.1, h) }); return; }
    if (t < S.ve) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'andar', t0: S.sale }); return; }
    if (t < S.noproblema + .2) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'reposo', t0: 0, expr: 'neutro' }); return; }
    if (t < S.quieto) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'andar', t0: S.noproblema, flip: true, expr: 'sarcasmo' }); return; }
    if (t < S.pelea + .2) { const gira = t > S.odioE + .15; ruiSkiSK(put_, t, rS.x, rS.z, { ...base, pose: SKI.ANIM.tres4.reposo[0], flip: !gira, expr: t < S.odio ? 'neutro' : 'triste' }); return; }
    if (t < S.deuno - .3) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'correr', t0: S.pelea, lento: .65 }); return; }
    if (t < S.brazo) { ruiSkiSK(put_, t, lx, lz, { ...base, anim: 'guardia', t0: S.deuno - .3, expr: 'alarma' }); return; }
    if (t < S.brazo + .5) { ruiSkiSK(put_, t, lx, lz, { ...base, anim: 'golpe', t0: S.brazo, una: true }); return; }
    if (t < S.gana) { /* se mira el antebrazo (el lejano, levantado) */ const mira = t > S.brazo + 1.0; ruiSkiSK(put_, t, lx - 15, lz, { ...base, pose: { capa: .3 + .05 * Math.sin(t * 2), dx: -6, bL: mira ? { el: [3, 3], ha: [-1, -2] } : { el: [1, 6], ha: [1, 11] }, hy: mira ? 1 : 0, hx: mira ? -1 : 0 }, expr: t < S.dolido ? 'alarma' : t < S.dolidoE ? 'alarma' : 'sarcasmo' }); return; }
    if (t < S.gana + 3.1) { const k = t - S.gana; if (k < .5 || (k > 2.4 && k < 2.9)) ruiSkiSK(put_, t, lx, lz, { ...base, anim: 'tajo', t0: k < .5 ? S.gana : S.gana + 2.4, una: true }); else ruiSkiSK(put_, t, lx, lz, { ...base, anim: 'reposo', t0: 0, expr: k < 1.6 ? 'alarma' : 'sarcasmo' }); return; }
    if (t < S.saca) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'andar', t0: S.gana + 3.1, flip: true }); return; }
    if (t < S.porque) { ruiSkiSK(put_, t, rS.x, rS.z, { ...base, pose: { capa: .3, brazoDelante: true, dy: 2, bC: { el: [5, 2], ha: [9, -4 - Math.round(4 * sm(ruiSegSK(t, S.saca + .3, S.saca + 1.1)))], tip: null }, bL: { el: [3, 2], ha: [6, -3] } }, expr: 'dolor' }); return; }
    const busca = ruiEnSK(t, S.busca - .3, S.corre); ruiSkiSK(put_, t, rS.x, rS.z, { ...base, anim: 'reposo', t0: 0, expr: busca ? (t % 1 < .5 ? 'parpadeo' : 'neutro') : t >= S.inventario2 + 2.4 ? 'sarcasmo' : t >= S.inventario2 ? 'neutro' : 'neutro',
      pose: t >= S.inventario2 + .5 && t < S.inventario2 + 2.4 ? { capa: .3, bL: { el: [3, 3], ha: [-1, -2] }, hy: 1, hx: -1 } : busca ? { capa: .3, hy: -1 } : null }); };
  /* los Escarcheros y Pim */
  const mons = put_ => {
    const e1 = ruiRutaSK(t, [[S.escarcheros - .8, ...R.E1[0]], [S.quieto, ...R.E1[1]], [S.gana + .3, ...R.E1[1]], [S.gana + 1.0, 900, 900], [S.gana + 1.8, 1080, 880]]);
    const e2 = ruiRutaSK(t, [[S.escarcheros - .4, ...R.E2[0]], [S.quieto + .4, ...R.E2[1]], [S.gana + .9, ...R.E2[1]], [S.gana + 1.8, 1180, 860]]);
    const an1 = t < S.quieto ? 'andar' : ruiEnSK(t, S.deuno, S.brazo + .2) ? 'atacar' : ruiEnSK(t, S.gana + .3, S.gana + 1.0) ? 'resbalar' : t >= S.gana + 1.0 ? 'caer' : 'reposo';
    const an2 = t < S.quieto + .4 ? 'andar' : ruiEnSK(t, S.deuno + .4, S.brazo) ? 'atacar' : t >= S.gana + .9 ? 'caer' : 'reposo';
    if (t < S.pim_corre + 2) { ruiMonSK(put_, t, 'escarchero', e1.x, e1.z, { anim: an1, t0: an1 === 'atacar' ? S.deuno : an1 === 'resbalar' ? S.gana + .3 : an1 === 'caer' ? S.gana + 1.0 : 0, flip: true });
      ruiMonSK(put_, t, 'escarchero', e2.x, e2.z, { anim: an2, t0: an2 === 'caer' ? S.gana + .9 : S.deuno + .4, flip: true }); }
    const libre = t >= S.saca + 1.2, pr = libre ? ruiRutaSK(t, [[S.saca + 1.2, Q.PIM[0], Q.PIM[1]], [S.saca + 1.9, ...R.PIMS], [S.pim_corre, ...R.PIMS], [S.pim_corre + 2.4, -1400, 960]]) : { x: Q.PIM[0], z: Q.PIM[1] };
    ruiMonSK(put_, t, 'pim', pr.x, pr.z, { anim: !libre ? 'atrapado' : t >= S.pim_corre ? 'correr' : t < S.saca + 1.9 ? 'andar' : 'reposo', t0: t >= S.pim_corre ? S.pim_corre : S.saca + 1.2, flip: libre });
    POS.pim = toPx(PJ(pr.x, -70, pr.z))[1]; };
  const alza = sm(ruiSegSK(t, S.saca + .3, S.saca + 1.1));
  const C = {
    sale: [[-470, 900, 1.0, -120, 60, -700, -130], [-430, 900, 1.05, -120, 60, -660, -130]],
    ve: [[kx + 30, kz + 5, 3.4, -35, 60, kz - 650, -60], [kx + 30, kz + 5, 3.6, -35, 60, kz - 620, -60]],
    escarcheros: [[1150, 1000, 2.2, -60, 60, 300, -70], [1000, 960, 2.4, -60, 60, 300, -70]],
    noproblema: P => cEnc(rS.x - 30, 820, 2.8, -90, 60, 150, -90),
    quieto: [[-560, 820, 3.6, -100, 40, 300, -100], [-560, 820, 3.6, -100, 40, 300, -100]],
    odio: [[-560, 820, 4.8, -120, 20, 420, -110], [-560, 820, 5.0, -120, 20, 440, -110]],
    pelea: [[-80, 900, .95, -100, 80, -900, -110], [40, 900, 1.0, -100, 80, -860, -110]],
    deuno: [[620, 880, 2.0, -80, 80, 100, -80], [620, 880, 2.15, -80, 80, 130, -80]],
    brazo: [[560, 880, 3.6, -90, 60, 360, -90], [560, 880, 3.9, -90, 60, 380, -90]],
    dolido: [[lx - 10, lz, 5.2, -110, 30, 520, -110], [lx - 10, lz, 5.4, -110, 30, 530, -110]],
    gana: [[740, 890, 2.0, -70, 90, 200, -80], [840, 890, 2.0, -70, 90, 200, -80]],
    saca: [[300, 890, 2.6, -60, 80, 200, -70], [300, 890, 2.8, -60, 80, 220, -70]],
    porque: [[R.PIMS[0] - 20, R.PIMS[1], 4.6, -50, 60, 560, -50], [R.PIMS[0] - 20, R.PIMS[1], 4.8, -50, 60, 570, -50]],
    alguien: [[Q.CANON[0] - 40, 878, 4.6, -110, 40, 500, -100], [Q.CANON[0] - 40, 878, 4.9, -110, 40, 520, -100]],
    corre: [[330, 880, 2.4, -80, 90, 150, -80], [330, 880, 2.5, -80, 90, 170, -80]],
    pim_corre: [[250, 900, 1.8, -60, 100, 100, -80], [-350, 920, 1.6, -60, 100, 60, -80]],
    inv: [[Q.CANON[0] - 40, 878, 4.0, -100, 50, 420, -100], [Q.CANON[0] - 40, 878, 4.4, -100, 50, 450, -100]] };
  ruiCamSK(P, C); SHX = 0; SHY = 0; T0();
  /* el éter en el brazo: el de K (eterFxSK) si está; si no, una gota negra que brota y se alisa */
  const EB = ruiSonSK('PIM', 'brazo', { eter: { t0: S.brazo + .12, dur: 1.3 } }).eter;
  const eter = put_ => { const t0 = EB.t0 + .35; if (t < t0 - .3 || t > S.gana) return; const [ex, ey, ez] = [lx - 28, 66, lz - 2];
    if (typeof eterFxSK === 'function') { put_(ez - 1, () => eterFxSK(ex, ey, ez - 1, t0, { dur: EB.dur + .6, r: 3, queda: false, herida: true })); return; }
    put_(ez, () => { const u = (t - t0) / 2.6, s = PS(ez), p = PJ(ex, -ey, ez), r = (4 + 6 * Math.sin(clamp(u) * PI)) * s; ctx.save(); ctx.fillStyle = 'rgb(16,10,28)'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(170,140,255,.9)'; ctx.fillRect(p[0] - r * .4, p[1] - r * .5, r * .35, r * .35); ctx.restore(); LGF(p[0], p[1], r * 6, '150,100,255', .4 * Math.sin(clamp(u) * PI)); }); };
  /* el golpe: un destello de hielo */
  const golpe = () => { const k = 1 - ruiSegSK(t, S.brazo, S.brazo + .3); if (k > 0 && k < 1) { const c = PJ(lx + 20, -90, lz); LGF(c[0], c[1], 140, '200,230,255', .8 * k); } };
  const dec = { alba: 1, canon: [kx, kz], canonAlza: alza, pim: false, nieve: .35, explosiones: [] };
  ruiEscenaSK(t, 'tierraNadieSK', ruiCampoFbSK, dec, (put_, D) => { ski(put_, D); mons(put_); eter(put_); golpe(); }, { tono: [255, 232, 226] });
  if (typeof nieveSK === 'function') nieveSK(t, { k: .3, viento: 40 }); else ruiCaeSK(t, 60, { vel: 30, a: .5, seed: 81, viento: 30 });
  ruiBandasSK(P.n === 'sale' || P.n === 'pelea' ? .7 : 0);
  if (['noproblema', 'quieto', 'odio', 'dolido', 'alguien', 'inv'].includes(P.n)) POS.ski = H * .8;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - ruiSegSK(t, S.A, S.sale + .4)); fadeTo('#000', ruiSegSK(t, S.END - .6, S.END - .02)); }

/* ===================================================================== ESCENA 9 · EL ENGAÑO (SKENG) =====================================================================
   sube (de espaldas, sube a la loma; la grúa sube y enseña la guerra entera, el sol de frente) · anos (contrapicado, la capa al viento:
   «Bueno. Parece que tengo trabajo para años.») · rotulo (el rótulo falso de forja: SKI · CRÓNICAS DE HVÍTMARK) · no (corte seco: «No.»)
   · runas (las runas de la máscara se encienden) · circulo (la nieve se abre en un círculo de ámbar; el disco rayado congela la imagen)
   · como («¡¿CÓMO QUE NO?!», de frente, hundiéndose) · cae */
function sceneEnganoSK(t) { T_TP = t; const S = SKENG, [lx, lz] = RUI_SK.LOMA, disco = ruiSonSK('ENG', 'disco', S.disco);
  /* el disco rayado: la imagen se atasca 0,4 s, repitiendo un trozo */
  let tt = t; if (t >= disco && t < disco + .42) tt = disco - .14 + ((t - disco) % .14);
  const P = ruiPlanoSK(tt, [[S.A, 'sube'], [S.anos - .25, 'anos'], [S.rotulo_falso, 'rotulo'], [S.no2 - .02, 'no'], [S.runas, 'runas'], [S.circulo, 'circulo'], [S.comoqueno - .05, 'como'], [S.cae, 'cae']]);
  if (P.n === 'runas') { ruiInsertoRunasSK(tt, P, S); return; }
  const C = {
    sube: [[lx, lz, .95, -90, 170, -520, -26], [lx, lz, .72, -200, 200, -700, -330]],
    anos: [[lx + 20, lz, 3.4, -100, 70, 300, -30], [lx + 20, lz, 3.6, -100, 70, 320, -30]],
    rotulo: [[lx, lz + 200, .5, -150, 210, -1300, -150], [lx, lz + 200, .56, -150, 210, -1200, -150]],
    no: [[lx + 8, lz, 6.2, -122, 30, 460, -110], [lx + 8, lz, 6.2, -122, 30, 460, -110]],
    circulo: [[lx, lz, 1.6, -80, 120, -100, -150], [lx, lz, 1.7, -80, 120, -80, -150]],
    como: [[lx, lz, 4.4, -100, 40, 380, -100], [lx, lz, 4.6, -100, 40, 390, -100]],
    cae: [[lx, lz, 1.5, -60, 60, -200, -160], [lx, lz, 1.5, -60, 60, -200, -160]] };
  ruiCamSK(P, C); SHX = 0; SHY = 0; if (t >= disco && t < disco + .42) { SHX = (Math.floor(t * 60) % 2 ? 3 : -3) * H / 720; } ruiTiemblaSK(tt, S.circulo, .8, 5); ruiTiemblaSK(tt, S.cae, .6, 9); T0();
  const sube = ruiSegSK(tt, S.loma, S.anos - .4), hunde = tt < S.comoqueno + .5 ? 0 : 160 * Math.pow(ruiSegSK(tt, S.comoqueno + .5, S.cae + .5), 1.6);
  const ski = (put_, D) => { const base = { parches: 3, luz: ruiLuzSK(D, lx, lz) };
    if (P.n === 'sube') { ruiSkiSK(put_, tt, lx, lerp(lz - 380, lz, sube), { ...base, vista: 'espalda', anim: sube < 1 ? 'alejarse' : 'reposo', t0: S.loma, sil: .65 }); return; }
    if (P.n === 'rotulo') { ruiSkiSK(put_, tt, lx, lz, { ...base, vista: 'espalda', anim: 'reposo', t0: 0, sil: .75 }); return; }
    const capa = { capa: (tt * 1.4) % 1, vuelo: .45 + .1 * Math.sin(tt * 3) };
    if (P.n === 'anos') { ruiSkiSK(put_, tt, lx, lz, { ...base, pose: capa, expr: tt < S.anosE ? 'neutro' : 'sarcasmo', sil: .3 }); return; }
    if (P.n === 'no') { ruiSkiSK(put_, tt, lx, lz, { ...base, pose: capa, expr: tt < S.no2 + .7 ? 'neutro' : 'alarma', sil: .2 }); return; }
    if (P.n === 'circulo') { ruiSkiSK(put_, tt, lx, lz, { ...base, pose: { ...capa, vuelo: -.2 }, expr: 'alarma' }); return; }
    ruiSkiSK(put_, tt, lx, lz, { ...base, vista: 'frente', anim: 'huida', t0: S.comoqueno, expr: 'alarma', hunde }); };
  ruiEscenaSK(tt, 'lomaSK', ruiLomaFbSK, { circulo: S.circulo, nieve: .2 }, (put_, D) => { ski(put_, D); }, { tono: [255, 232, 222] });
  /* el rótulo falso (de forja) */
  if (P.n === 'rotulo') ruiRotuloForjaSK(tt, S.rotulo_falso);
  if (t >= disco && t < disco + .42) { tint('200,190,180', .5, 'saturation'); }
  ruiBandasSK(P.n === 'sube' || P.n === 'rotulo' ? 1 : P.n === 'anos' ? .6 : 0);
  if (P.n === 'no' || P.n === 'como' || P.n === 'anos') POS.ski = H * .8;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - ruiSegSK(t, S.A, S.loma + .5));
  /* cae: la luz ámbar lo llena todo */
  fadeTo('rgb(255,214,150)', ruiSegSK(t, S.cae + .3, S.END - .15)); }
/* INSERTO: la máscara en su cara, de cerca: se encienden sus runas (las del borde) */
function ruiInsertoRunasSK(t, P, S) { fill('#000'); const X = ruiPintaSK(); ruiFondoSK(X.bokehAlba, t, 0);
  const fo = { vista: 'tres4', anim: 'reposo', i: 0, expr: P.u > .5 ? 'brillo' : 'alarma', parches: 3 }, c = elencoCanvas('skiRuiSK', fo), cell = Math.max(2, Math.round(H / 720 * 26));
  const gx = 25 + SKI_OX, gy = 14 + SKI_OY, x0 = Math.round(W / 2 - gx * cell), y0 = Math.round(H * .48 - gy * cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x0, y0, c.width * cell, c.height * cell);
  /* las runas del canto de la máscara, una a una (las celdas del borde de SKI_MASCARA_34) */
  const B = []; for (const y in SKI_MASCARA_34) { const [a, b] = SKI_MASCARA_34[y]; B.push([a, +y], [b, +y]); } B.sort((p, q) => p[1] - q[1]);
  const u = clamp(P.u * 1.4); B.forEach(([x, y], i) => { const k = clamp(u * B.length - i); if (k <= 0) return; ctx.fillStyle = `rgba(255,${170 + 70 * k},80,${k})`; ctx.fillRect(x0 + (x + SKI_OX) * cell + cell * .2, y0 + (y + SKI_OY) * cell + cell * .2, cell * .6, cell * .6); });
  ctx.restore(); T0();
  lightsBegin(); T0(); LGF(0, 0, H * 1.1 / U, '255,170,70', .45 * u); lightsComp(1);
  postFx(t, { tone: [255, 236, 220], vig: .8 }); POS.ski = H * .8; POS.grimr = H * .8; }
/* EL RÓTULO FALSO: letras de forja (hierro al rojo que se enfría), cada una con su martillazo y sus chispas */
function ruiForjaPintaSK() { if (RUI_X_SK.forja) return RUI_X_SK.forja; const w = 1600, h = 520, c = mk(w, h), g = c.getContext('2d');
  const linea = (txt, y, size, sp) => { g.font = `700 ${size}px "Cinzel", serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; if ('letterSpacing' in g) g.letterSpacing = sp + 'px';
    /* el hierro: sombra, borde oscuro, relleno al rojo y el filo de arriba */
    g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText(txt, w / 2 + 6, y + 8); g.lineJoin = 'round'; g.lineWidth = size * .09; g.strokeStyle = 'rgb(30,18,14)'; g.strokeText(txt, w / 2, y);
    const gr = g.createLinearGradient(0, y - size, 0, y); gr.addColorStop(0, 'rgb(255,246,214)'); gr.addColorStop(.35, 'rgb(255,196,96)'); gr.addColorStop(.75, 'rgb(220,96,28)'); gr.addColorStop(1, 'rgb(120,40,16)'); g.fillStyle = gr; g.fillText(txt, w / 2, y);
    g.lineWidth = Math.max(1, size * .015); g.strokeStyle = 'rgba(255,250,230,.6)'; g.strokeText(txt, w / 2, y - size * .02); if ('letterSpacing' in g) g.letterSpacing = '0px'; };
  linea('SKI', 300, 300, 40); g.fillStyle = 'rgb(220,120,40)'; g.fillRect(w / 2 - 520, 340, 1040, 6); g.fillStyle = 'rgb(255,220,150)'; g.fillRect(w / 2 - 6, 332, 12, 22);
  linea('CRÓNICAS DE HVÍTMARK', 440, 76, 14);
  return (RUI_X_SK.forja = c); }
function ruiRotuloForjaSK(t, t0) { const c = ruiForjaPintaSK(), g1 = ruiSonSK('ENG', 'grande', t0), G = ruiSonSK('ENG', 'golpes', []).map(g => Array.isArray(g) ? g[0] : g).filter(g => g > g1 + .5), g2 = G[0] ?? g1 + .8;
  const w = W * .62, h = w * c.height / c.width, x = W / 2 - w / 2, y = H * .42 - h / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el SKI cae de un golpe (de grande a su tamaño); el subtítulo, con el segundo */
  const k1 = ruiSegSK(t, g1 - .12, g1), k2 = ruiSegSK(t, g2 - .1, g2), frio = ruiSegSK(t, g1, g1 + 3);
  if (k1 > 0) { const s = lerp(1.35, 1, sm(k1)); ctx.globalAlpha = k1; ctx.translate(W / 2, y + h * .4); ctx.scale(s, s); ctx.translate(-W / 2, -(y + h * .4)); ctx.drawImage(c, 0, 0, c.width, c.height * .7, x, y, w, h * .7); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  if (k2 > 0) { ctx.globalAlpha = k2; ctx.drawImage(c, 0, c.height * .7, c.width, c.height * .3, x, y + h * .7, w, h * .3); }
  /* se enfría: un velo rojo oscuro por encima que crece (sin tapar el brillo del filo) */
  ctx.globalAlpha = .35 * frio; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(200,110,80)'; ctx.fillRect(x, y, w, h); ctx.globalCompositeOperation = 'source-over';
  /* las chispas de cada martillazo */
  for (const [g, cx, cy] of [[g1, W / 2, y + h * .5], [g2, W / 2, y + h * .82]]) { const a = t - g; if (a < 0 || a > 1.2) continue; for (let i = 0; i < 40; i++) { const an = -PI / 2 + (hsh(i, g) - .5) * 3.2, v = (200 + hsh(i, g + 1) * 500) * H / 720, px = cx + (hsh(i, g + 2) - .5) * w * .5 + Math.cos(an) * v * a, py = cy + Math.sin(an) * v * a + 600 * a * a * H / 720;
    ctx.globalAlpha = 1 - a / 1.2; ctx.fillStyle = i % 3 ? 'rgb(255,200,90)' : 'rgb(255,250,220)'; const s = Math.max(2, Math.round(3 * H / 720)); ctx.fillRect(Math.round(px), Math.round(py), s, s); } }
  /* el brillo del metal caliente detrás */
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'screen'; const gl = ctx.createRadialGradient(W / 2, y + h * .4, 0, W / 2, y + h * .4, w * .6); gl.addColorStop(0, `rgba(255,140,50,${.35 * k1 * (1 - frio * .6)})`); gl.addColorStop(1, 'rgba(255,140,50,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0(); }

/* ===================================================================== ESCENA 10 · LA SALA DE ESPERA (SKSAL) =====================================================================
   tunel (cae entre mundos, dando vueltas) · aterriza (de espaldas en el suelo de madera: golpe y polvo) · almacen (la grúa se aleja: el
   pasillo infinito de estanterías en la niebla) · brusca (primer plano: la cabra masca una etiqueta) · hola («...Hola.» / la cabra: nada)
   · donde · sala («En la sala de espera.») · frasco (inserto: detrás de SKI, para el público, «Pierna izq. (parcial)») · brilla (el suelo)
   · setas (un vistazo: setas gigantes con ojos) · nonono · cae2 (se hunde; la cabra también, tan tranquila) */
function sceneSalaSK(t) { T_TP = t; const S = SKSAL, [ax, az] = RUI_SK.ATERRIZA, [bx, bz] = RUI_SK.BRUSCA;
  const P = ruiPlanoSK(t, [[S.A, 'tunel'], [S.aterriza, 'aterriza'], [S.almacen, 'almacen'], [S.brusca, 'brusca'], [S.hola2 - .2, 'hola'], [S.donde - .1, 'donde'], [S.sala - .1, 'sala'],
    [S.frasco, 'frasco'], [S.brilla, 'brilla'], [S.setas, 'setas'], [S.nonono - .1, 'nonono'], [S.cae2, 'cae2']]);
  if (P.n === 'tunel') { ruiTunelSK(t, S); return; }
  if (P.n === 'frasco') { ruiInsertoFrascoSK(t, P, S); return; }
  if (P.n === 'setas') { ruiInsertoSetasSK(t, P, S); return; }
  const C = {
    aterriza: [[ax, az, 3.0, -30, 110, az - 560, -30], [ax, az, 3.1, -30, 110, az - 550, -30]],
    almacen: [[ax, az, 2.2, -60, 120, az - 600, -70], [ax, 1700, .62, -260, 60, 30, -330]],
    brusca: [[bx - 6, bz, 7.0, -52, 50, bz - 330, -52], [bx - 6, bz, 7.4, -52, 50, bz - 320, -52]],
    hola: [[(ax + bx) / 2, az, 2.8, -60, 100, az - 760, -60], [(ax + bx) / 2, az, 2.9, -60, 100, az - 750, -60]],
    donde: [[ax - 10, az, 4.2, -110, 40, az - 600, -100], [ax - 10, az, 4.4, -110, 40, az - 590, -100]],
    sala: [[ax, 1500, .7, -230, 80, 30, -170], [ax, 1500, .74, -230, 80, 60, -170]],
    brilla: [[ax + 20, az, 2.2, -60, 60, az - 900, -110], [ax + 20, az, 2.3, -60, 60, az - 880, -110]],
    nonono: [[ax + 20, az, 3.8, -100, 70, az - 650, -90], [ax + 20, az, 4.0, -100, 70, az - 640, -90]],
    cae2: [[ax + 20, az, 2.2, -60, 60, az - 900, -110], [ax + 20, az, 2.2, -60, 60, az - 900, -110]] };
  ruiCamSK(P, C); SHX = 0; SHY = 0; ruiTiemblaSK(t, S.aterriza + .3, .7, 10); T0();
  const cae = t < S.aterriza + .3 ? 1 - sm(ruiSegSK(t, S.aterriza, S.aterriza + .3)) : 0, hunde = 160 * Math.pow(ruiSegSK(t, S.nonono + 1.2, S.cae2 + .6), 1.5);
  const ski = (put_, D) => { const base = { parches: 3, luz: ruiLuzSK(D, ax, az) };
    if (t < S.almacen + .6) { ruiSkiSK(put_, t, ax, az, { ...base, pose: SKI.ANIM.tres4.caida[3], y: 300 * cae, expr: 'dolor' }); return; }
    if (t < S.donde - .2) { ruiSkiSK(put_, t, ax, az, { ...base, anim: 'levantarse', t0: S.almacen + .6, una: true, lento: 1.3, expr: t < S.hola2 ? 'sarcasmo' : t < S.cabra ? 'neutro' : 'sarcasmo' }); return; }
    if (t < S.nonono - .1) { ruiSkiSK(put_, t, ax, az, { ...base, anim: 'reposo', t0: 0, flip: P.n === 'sala' && t % 2 < 1, expr: t < S.dondeE ? 'alarma' : t >= S.brilla ? 'alarma' : 'sarcasmo' }); return; }
    ruiSkiSK(put_, t, ax, az, { ...base, vista: 'frente', anim: 'huida', t0: S.nonono, expr: 'alarma', hunde }); };
  const cabra = put_ => { const masca = t < S.cabra || t > S.cabra + 1.2, papel = 1 - ruiSegSK(t, S.brusca, S.cabra + .6); ruiMonSK(put_, t, 'brusca', bx, bz, { anim: masca ? 'masticar' : 'mirar', t0: S.brusca, flip: true, papel, hunde: hunde / 2.6 });
    if (typeof monstruoSK === 'function') { POS.brusca = toPx(PJ(bx, -70, bz))[1]; return; }
    /* la etiqueta que masca: un papelito que asoma de la boca, cada vez más corto, hasta que se la traga */
    const L = papel; if (L > .02) put_(bz - 2, () => { const s = PS(bz), p = PJ(bx - 34, -52 - hunde * .9 + Math.sin(t * 9) * 1.2, bz - 2); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.35 + Math.sin(t * 9) * .12);
      ctx.fillStyle = 'rgb(238,228,200)'; ctx.fillRect(-16 * L * s, -3 * s, 16 * L * s, 7 * s); ctx.fillStyle = 'rgba(60,40,30,.8)'; for (let i = 0; i < 3; i++) ctx.fillRect((-14 + i * 4.5) * L * s, -1 * s, 3 * L * s, 1 * s); ctx.restore(); });
    POS.brusca = toPx(PJ(bx, -70, bz))[1]; };
  const hayE = typeof almacenSK === 'function';
  ruiEscenaSK(t, 'almacenSK', ruiAlmacenFbSK, { brilla: S.brilla, frasco: true, setas: S.setas, aterriza: [S.aterriza + .3, ax, az] }, (put_, D) => { ski(put_, D); cabra(put_);
    /* el polvo del aterrizaje (si E no lo pinta) */ const a = t - S.aterriza - .3; if (!hayE && a > 0 && a < 1.2) put_(az - 5, () => { const p = toPx(PJ(ax, 0, az)), cell = Math.max(1, Math.round(2.6 * PS(az) * U)); pxBurst(p[0], p[1], cell, a, 22, 7, [[200, 170, 130], [150, 120, 90], [230, 210, 180]], 18, 14, 1.2); }); }, { tono: [255, 236, 214] });
  if (['donde', 'nonono'].includes(P.n)) POS.ski = H * .8;
  POS.grimr = POS.ski;
  fadeTo('#000', 1 - ruiSegSK(t, S.aterriza + .15, S.aterriza + .3));
  if (t >= S.cae2) { fadeTo('rgb(200,255,220)', ruiSegSK(t, S.cae2 + .2, S.cae2 + .5) * .9); fadeTo('#000', ruiSegSK(t, S.cae2 + .45, S.END - .05)); } }
/* el túnel de mundos: el de E si está; SKI cae dando vueltas en medio */
function ruiTunelSK(t, S) { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, S.tunel); else ruiTunelFbSK(t, S.tunel);
  const a = t - S.tunel, fo = { vista: 'tres4', ...SKI.ANIM.tres4.caida[Math.floor(a * 6) % 2 ? 0 : 2], expr: 'alarma', parches: 3 }, c = elencoCanvas('skiRuiSK', fo), cell = Math.max(2, Math.round(H / 720 * lerp(3, 7, ruiSegSK(t, S.tunel, S.aterriza))));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(W / 2 + Math.sin(a * 2.1) * W * .05, H / 2 + Math.cos(a * 1.7) * H * .05); ctx.rotate(a * 2.6); ctx.drawImage(c, -c.width * cell / 2, -c.height * cell / 2, c.width * cell, c.height * cell); ctx.restore(); T0();
  postFx(t, { tone: [255, 240, 255], vig: .8 }); POS.ski = H * .8;
  fadeTo('#fff', 1 - ruiSegSK(t, S.tunel, S.tunel + .5)); fadeTo('#000', ruiSegSK(t, S.aterriza - .2, S.aterriza)); }
/* INSERTO: el frasco. SKI en primer término, de espaldas a la balda (mirando a la cabra, fuera de cuadro); detrás, nítido para el público,
   el frasco con la etiqueta escrita a mano «Pierna izq. (parcial)». La luz pasa de él al frasco (un foco que se desplaza) */
function ruiFrascoPintaSK() { if (RUI_X_SK.frascos) return RUI_X_SK.frascos; const w = 900, h = 420, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(6500);
  /* la balda */ g.fillStyle = 'rgb(84,58,38)'; g.fillRect(0, 330, w, 26); g.fillStyle = 'rgb(120,86,56)'; g.fillRect(0, 330, w, 5); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 356, w, 30);
  const frasco = (x, fw, fh, liq, txt, fsz, cosa) => { const y = 330 - fh;
    g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(x + 6, 326, fw, 8);
    g.fillStyle = `rgba(${liq},.55)`; g.fillRect(x, y + fh * .18, fw, fh * .82);
    if (cosa) cosa(x, y, fw, fh);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + fw * .12, y + fh * .2, fw * .08, fh * .7); g.strokeStyle = 'rgba(230,240,240,.5)'; g.lineWidth = 3; g.strokeRect(x, y + fh * .12, fw, fh * .88);
    g.fillStyle = 'rgb(96,70,48)'; g.fillRect(x - 4, y, fw + 8, fh * .13); g.fillStyle = 'rgb(130,100,70)'; g.fillRect(x - 4, y, fw + 8, 4);
    if (txt) { const lw = fw * .86, lh = fsz * 2.3, lx = x + (fw - lw) / 2, ly = y + fh * .45; g.fillStyle = 'rgb(236,226,198)'; g.fillRect(lx, ly, lw, lh); g.strokeStyle = 'rgba(120,96,70,.6)'; g.lineWidth = 2; g.strokeRect(lx, ly, lw, lh);
      g.fillStyle = 'rgb(40,30,26)'; g.font = `700 ${fsz}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = txt.split('\n'); L.forEach((s, i) => g.fillText(s, x + fw / 2, ly + lh * (L.length === 1 ? .5 : .3 + i * .42))); } };
  frasco(20, 110, 170, '150,170,120', 'Clavícula', 26);
  frasco(150, 90, 130, '170,150,110', 'Oreja dcha.', 22);
  frasco(260, 120, 200, '140,160,150', 'Riñón\n(otro)', 26);
  /* EL FRASCO: grande, con algo pálido y vago dentro (sin gore: una sombra) */
  frasco(430, 220, 290, '186,160,110', 'Pierna izq.\n(parcial)', 44, (x, y, fw, fh) => { g.fillStyle = 'rgba(110,84,70,.55)'; g.beginPath(); g.ellipse(x + fw * .52, y + fh * .7, fw * .22, fh * .2, .5, 0, TAU); g.fill(); g.fillStyle = 'rgba(30,20,40,.5)'; g.beginPath(); g.ellipse(x + fw * .42, y + fh * .8, fw * .1, fh * .07, .3, 0, TAU); g.fill(); });
  frasco(680, 100, 150, '160,150,170', 'Costilla\n3 izq.', 24);
  frasco(800, 80, 110, '150,160,130', '', 20);
  return (RUI_X_SK.frascos = c); }
function ruiInsertoFrascoSK(t, P, S) { const X = ruiPintaSK(), F = ruiFrascoPintaSK(); fill('#000'); ruiFondoSK(X.bokehAlmacen, t, P.u);
  const k = lerp(1, 1.08, sm(P.u)), fw = W * .7 * k, fh = fw * F.height / F.width, fx = W * .62 - fw / 2 - P.u * W * .02, fy = H * .62 - fh * .78;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(F, fx, fy, fw, fh);
  /* las burbujas que suben en el frasco */
  const jx = fx + fw * (430 + 110) / 900, jy0 = fy + fh * 320 / 420, jh = fh * 260 / 420; for (let i = 0; i < 6; i++) { const u = (t * .35 + hsh(i, 3)) % 1; ctx.fillStyle = `rgba(255,250,230,${.5 * (1 - u)})`; const s = Math.max(2, Math.round(H / 240)); ctx.fillRect(Math.round(jx + (hsh(i, 4) - .5) * fw * .16 + Math.sin(t * 2 + i) * 3), Math.round(jy0 - u * jh), s, s); }
  /* el foco: primero en SKI (el frasco en penumbra), después en el frasco */
  const f = sm(ruiSegSK(t, P.a + .6, P.a + 1.8)); ctx.fillStyle = `rgba(20,12,8,${.55 * (1 - f)})`; ctx.fillRect(0, 0, W, H);
  const lg = ctx.createRadialGradient(jx, jy0 - jh * .4, 0, jx, jy0 - jh * .4, fw * .32); lg.addColorStop(0, `rgba(255,220,160,${.35 * f})`); lg.addColorStop(1, 'rgba(255,220,160,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* SKI en primer término, a la izquierda, mirando a la izquierda (a la cabra) */
  const fo = { vista: 'tres4', anim: 'reposo', i: Math.floor(t / .4) % 4, expr: 'sarcasmo', parches: 3 }, c = elencoCanvas('skiRuiSK', fo), cell = Math.max(2, Math.round(H / 720 * 12));
  pxBlit(c, W * .2, H + 30 * cell, cell, { flip: true });
  pxBlit(ruiSilSK(c, 'rgb(30,20,14)'), W * .2, H + 30 * cell, cell, { flip: true, a: .25 + .3 * f });
  postFx(t, { tone: [255, 236, 214], vig: .75 }); POS.ski = H * .3; }
/* INSERTO: las setas gigantes con ojos (el capítulo 2), vistas un instante a través del suelo que brilla */
function ruiSetasPintaSK() { if (RUI_X_SK.setas) return RUI_X_SK.setas; const w = 320, h = 180, r = mulberry32(6600), ojos = [];
  const c = ruiPixSK(w, h, (x, y) => { const u = y / h; return [lerp(20, 40, u) + 10 * N2(x * .05, y * .05), lerp(60, 30, u) + 20 * N2(x * .03, 5), lerp(70, 40, u)]; });
  const g = c.getContext('2d');
  for (let i = 0; i < 9; i++) { const x = 10 + i * 36 + r() * 16, hh = 60 + r() * 90, cw = 30 + r() * 40, base = 170 + r() * 10, d = .5 + i % 3 * .25;
    g.fillStyle = `rgb(${200 * d},${190 * d},${170 * d})`; g.fillRect(x - 5, base - hh, 10, hh);
    const capc = [[220, 90, 70], [200, 120, 200], [230, 170, 70], [90, 200, 170]][i % 4].map(v => v * d); g.fillStyle = cssc(capc); g.beginPath(); g.ellipse(x, base - hh, cw / 2, cw / 3.4, 0, PI, 0); g.fill();
    g.fillStyle = cssc(shc(capc, .5)); for (let k = 0; k < 4; k++) g.fillRect(x - cw / 3 + r() * cw * .6, base - hh - cw / 4 + r() * cw / 6, 3, 2);
    ojos.push([x, base - hh * .72, d]); }
  RUI_X_SK.setas = c; c.ojos = ojos; return c; }
/* un lienzo de píxeles (el decPixSK de E si está; si no, el mío) */
function ruiPixSK(w, h, fn) { if (typeof decPixSK === 'function') return decPixSK(w, h, fn); const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y); if (!v) continue; const k = (y * w + x) * 4; d[k] = v[0]; d[k + 1] = v[1]; d[k + 2] = v[2]; d[k + 3] = v[3] ?? 255; } g.putImageData(im, 0, 0); return c; }
function ruiInsertoSetasSK(t, P, S) { const c = ruiSetasPintaSK(), k = W / c.width; fill('#000');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.05, 1.15, P.u), ox = W / 2 - W * z / 2, oy = H / 2 - H * z / 2; ctx.drawImage(c, ox, oy, W * z, H * z);
  /* los ojos: blancos, con la pupila que busca y se clava en cámara; parpadean */
  const kk = k * z; c.ojos.forEach(([x, y, d], i) => { const bl = (t * 1.3 + hsh(i, 2)) % 3 < .12, mira = P.u > .45, lx = mira ? 0 : Math.sin(t * 3 + i) * 1.2;
    for (const s of [-3, 3]) { const ex = ox + (x + s) * kk, ey = oy + y * kk; ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(Math.round(ex - 2 * kk), Math.round(ey - (bl ? .5 : 1.5) * kk), Math.round(4 * kk), Math.round((bl ? 1 : 3) * kk));
      if (!bl) { ctx.fillStyle = 'rgb(20,14,20)'; ctx.fillRect(Math.round(ex + (lx - .7) * kk), Math.round(ey - .7 * kk), Math.round(1.5 * kk), Math.round(1.5 * kk)); } } });
  /* el agujero de luz del suelo: lo de fuera, negro verdoso; el borde brilla */
  const R = Math.min(W, H) * lerp(.3, .55, sm(ruiSegSK(t, P.a, P.a + .35))) * (1 - .15 * ruiSegSK(t, P.b - .3, P.b)), g = ctx.createRadialGradient(W / 2, H / 2, R * .8, W / 2, H / 2, R * 1.25);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(160,255,200,.55)'); g.addColorStop(1, 'rgba(4,10,6,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (Math.floor(t * 24) % 7 === 0) fadeTo('rgb(180,255,210)', .12);
  postFx(t, { tone: [220, 255, 230], vig: .9 }); POS.ski = H * .8; }

/* ===================================================================== ESCENA 11 · LA TARJETA FINAL (SKFIN) =====================================================================
   piedra (la losa tallada; sus runas ámbar se encienden alrededor) · eter2 (ÉTER: 2 %: la talla se llena de luz de izquierda a derecha)
   · seanota2 (Se anota.) · creditos (Las desventuras de SKI · 1 · Fuego de cobertura · Almagre Studios) */
function ruiPiedraPintaSK() { if (RUI_X_SK.losa) return RUI_X_SK.losa; const w = 320, h = 180;
  const c = ruiPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 1) * w, y = hsh(i, 2) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 3) - .5) * 30; y += (hsh(i, k + 9) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  /* el marco tallado */ g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  RUI_X_SK.losa = c; return c; }
/* un texto tallado en la piedra a pantalla completa (px de dispositivo), con la luz que lo llena de izquierda a derecha (k 0..1) */
function ruiTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  /* la talla: el hueco oscuro y el filo de abajo claro */
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; const S = SKFIN, L = ruiPiedraPintaSK(); fill('#000');
  const cred = ruiSegSK(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(ruiSegSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    /* las runas del borde, una a una (ámbar) */ const n = 22, u = ruiSegSK(t, S.piedra, S.eter2 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .9, R = ruiRunaSK(90 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [a, b] of R) { ctx.moveTo(x - s / 2 + a[0] * s, y - s * .8 + a[1] * s); ctx.lineTo(x - s / 2 + b[0] * s, y - s * .8 + b[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    ruiTalladoSK('ÉTER: 2 %', W / 2, H * .45, H * .13, sm(ruiSegSK(t, S.eter2, S.eter2 + 1.4)), (1 - cred), pul);
    ruiTalladoSK('Se anota.', W / 2, H * .64, H * .08, sm(ruiSegSK(t, S.seanota2, S.seanota2 + .9)), (1 - cred), pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(ruiSegSK(t, S.eter2, S.eter2 + 1.4)) * (1 - cred)); lightsComp(1); }
  /* los créditos */
  if (cred > 0) { const a1 = sm(ruiSegSK(t, S.creditos + .3, S.creditos + 1.3)), a2 = sm(ruiSegSK(t, S.creditos + 1.2, S.creditos + 2.2)), a3 = sm(ruiSegSK(t, S.creditos + 2.6, S.creditos + 3.6));
    if (a1 > 0) ruiMascaraSK(W / 2, H * .2, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .38);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('1  ·  Fuego de cobertura', W / 2, H * .49);
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .68);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 });
  POS.grimr = H * .8;
  fadeTo('#000', 1 - ruiSegSK(t, S.A, S.piedra + .2)); }

/* ===================================================================== LA CARGA =====================================================================
   Se pinta todo una vez y se calienta un cuadro de cada plano (si no, el primer cuadro de cada uno tarda) */
LOAD_SK.push(['Tallando las ruinas…', () => { ruiPintaSK(); ruiCuevaPintaSK(); ruiCampoPintaSK(); ruiAlmacenPintaSK(); ruiForjaPintaSK(); ruiFrascoPintaSK(); ruiSetasPintaSK(); ruiPiedraPintaSK();
  const P0 = POS, L = []; for (const S of [SKRUI, SKETE, SKPIM, SKENG, SKSAL, SKFIN]) for (const k in S) if (typeof S[k] === 'number' && !k.endsWith('E')) L.push(S[k] + .15);
  for (const t of L) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);
