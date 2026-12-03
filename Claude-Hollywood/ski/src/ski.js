/* =====================================================================
   SKI · el espadachín encapuchado de la máscara (serie de aventura y comedia para adultos)
   Sale del dibujo del usuario pixelado a 60 px y limpiado a mano. Mismo sistema que elenco.js:
   cuadrícula de caracteres → paleta, contorno K, sin suavizado. Ficha con el formato de ELENCO
   (nombre, rol, voz, pal, cell, foot, base, frame(o)) para poder meterlo en el motor tal cual:
   si ELENCO existe, se registra como ELENCO.ski.

   Se arma por capas (cada una con su propio contorno K), de atrás a delante:
   capa trasera (ondea) · piernas · faldón · túnica y correas · brazo libre · bolsa · brazo de la espada
   · capa sobre los hombros · capucha y máscara · bolsita marrón.
   Coordenadas «de dibujo» (las del pixelado de 60 px: pies en la fila 61); la cuadrícula final
   es de SKI_W × SKI_H con un margen (SKI_OX, SKI_OY) para que quepan los tajos y los saltos.

   frame(o): bob (cuerpo arriba/abajo), dx (cuerpo a un lado), capa (fase 0..1 de la tela),
   pI / pD ({dx, dy} de cada pierna), bI / bD ('idle' o {sh, el, ha, tip?} brazo procedural),
   bDdy (vaivén del brazo libre), ojos ('neutro' | 'sarcasmo' | 'alarma' | 'risa' | 'triste' |
   'parpadeo' | 'dolor' | 'brillo'), hx / hy (cabeza), eter (0..7, la herida que cura el éter),
   fx (lista de efectos: 'estela', 'impacto', 'chispa', 'sudor', 'polvo', 'velocidad'), flip.
   ANIM.<nombre> = lista de opciones de cuadro; ANIM_T.<nombre> = segundos por cuadro.
   ===================================================================== */
const SKI_K = typeof PXK !== 'undefined' ? PXK : [30, 24, 28];
const SKI_W = 50, SKI_H = 68, SKI_OX = 6, SKI_OY = 3;
const skiBlank = () => Array.from({ length: SKI_H }, () => Array(SKI_W).fill('.'));
function skiSet(g, x, y, c) { x += SKI_OX; y += SKI_OY; if (g[y] && g[y][x] !== undefined) g[y][x] = c; }
function skiGet(g, x, y) { x += SKI_OX; y += SKI_OY; return g[y] && g[y][x] !== undefined ? g[y][x] : '.'; }
function skiPut(g, x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') skiSet(g, x + i, y + j, c); })); }
function skiOutline(g) {
  const o = g.map(r => r.slice());
  for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) if (g[y][x] === '.' &&
    [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy] && g[y + dy][x + dx] && g[y + dy][x + dx] !== '.' && g[y + dy][x + dx] !== 'K')) o[y][x] = 'K';
  return o;
}
function skiStamp(dst, src, dx = 0, dy = 0) { for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { const c = src[y][x];
  if (c !== '.' && dst[y + dy] && dst[y + dy][x + dx] !== undefined) dst[y + dy][x + dx] = c; } }
const skiShift = (g, dx, dy) => { const o = skiBlank(); skiStamp(o, g, dx, dy); return o; };
function skiLinePts(x0, y0, x1, y1) { const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0)), p = [];
  for (let i = 0; i <= n; i++) p.push([Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n)]); return p; }

/* ---------- paleta (sacada del dibujo y del pixelado) */
const SKI_PAL = {
  K: SKI_K,
  H: [42, 40, 50], h: [27, 25, 33], j: [60, 58, 72], J: [104, 104, 122], o: [56, 54, 68],      // capucha y capa (J = luz de borde, o = forro)
  M: [240, 238, 232], m: [198, 198, 202], n: [150, 150, 160],                                    // máscara
  G: [255, 238, 168], O: [252, 182, 60], R: [210, 112, 32], z: [246, 212, 176], r: [150, 84, 34], // ojos (r = brillo bajo)
  N: [58, 62, 94], Q: [40, 42, 66],                                                              // túnica
  A: [54, 54, 66], a: [36, 36, 46],                                                              // mangas, faldón, cinto
  S: [182, 186, 200], s: [118, 122, 138], W: [238, 242, 248],                                    // plata
  L: [130, 88, 54], l: [86, 58, 38], P: [142, 98, 60], p: [96, 64, 42],                          // correas, bolsita
  V: [136, 94, 204], v: [88, 60, 140], U: [214, 186, 255], w: [104, 74, 164],                    // bolsa morada (w = brillo)
  D: [86, 86, 100], d: [62, 62, 74], g: [112, 112, 128],                                         // piernas
  B: [46, 44, 54], b: [30, 28, 36],                                                              // botas y guantes
  T: [98, 102, 122], t: [60, 62, 78], Y: [200, 152, 78], y: [136, 98, 50],                       // espada
  E: [18, 12, 30], e: [84, 52, 150], q: [178, 160, 255], u: [44, 30, 82],                        // éter
  X: [190, 48, 56], x: [116, 26, 38],                                                            // herida
  c: [150, 206, 255], Z: [255, 255, 255],                                                        // sudor, destellos
};

/* ---------- capas (coordenadas de dibujo) */
/* capa trasera: cae de los hombros a las pantorrillas con el bajo roto; ph = fase de la onda (0..1) */
function skiCapaTras(ph = 0, abre = 0) {
  const g = skiBlank(), teeth = [0, 2, 5, 1, 3, 0, 4, 2, 6, 1, 0, 3, 5, 1];
  for (let y = 21; y <= 60; y++) {
    const k = (y - 21) / 39, wave = Math.round((2.2 + abre) * Math.pow(k, 1.4) * Math.sin(ph * 2 * Math.PI + y * 0.33));
    const x0 = Math.round(10 - (4 + abre) * k) + wave, x1 = Math.round(35 + (2 + abre) * k) + Math.round(wave * 0.6);
    for (let x = x0; x <= x1; x++) {
      const t = teeth[((x - wave + Math.round(ph * 5)) % teeth.length + teeth.length) % teeth.length];
      if (y > 60 - t) continue;
      const fx = ((x - x0 - Math.round(1.5 * Math.sin(y * 0.22 + ph * 6.28))) % 4 + 4) % 4;
      let c = x >= 16 && x <= 29 ? 'o' : fx === 0 ? 'h' : fx === 1 && x < 22 ? 'j' : 'H';
      if (x === x0) c = 'J'; if (x === x1 || x === x1 - 1 && fx === 0) c = 'h';
      if (y >= 59 - t) c = 'h';
      skiSet(g, x, y, c);
    }
  }
  return g;
}
const SKI_PIERNA_I = [
  '.gDDd..', '.gDDd..', '.gDDd..', '.gDDd..', '.gDDd..', '.gDDd..',
  'sSWSs..', 'SWsWSs.', 'sSSSs..',
  '.gDDd..', '.gDDd..', '.gDDd..', '.gDDd..', '.gDDd..',
  '.BBBb..', '.BBBb..', '.sSSs..', '.BBBb..', 'BBBBbb.', 'BBBBBb.', 'bbbbbb.'];
const SKI_PIERNA_D = [
  '..gDDd.', '..gDDd.', '..gDDd.', '..gDDd.', '..gDDd.', '..gDDd.',
  '..sSWSs', '.sSWsWS', '..sSSSs',
  '..gDDd.', '..gDDd.', '..gDDd.', '..gDDd.', '..gDDd.',
  '..BBBb.', '..BBBb.', '..sSSs.', '..BBBb.', '..BBBbb', '.BBBBbb', '.bbbbbb'];
function skiPierna(rows, x0) { const g = skiBlank(); skiPut(g, x0, 40, rows); return g; }
/* faldón del abrigo: cubre los muslos, abierto en medio, con el bajo roto */
function skiFaldon(ph = 0) {
  const g = skiBlank(), hemL = [45, 47, 46, 44, 46, 45, 43], hemR = [43, 45, 46, 44, 47, 45, 46];
  for (let y = 35; y <= 47; y++) for (let x = 15; x <= 30; x++) {
    if (y >= 38 && (x === 22 || x === 23)) continue;
    const i = x <= 21 ? x - 15 : x - 24, hem = (x <= 21 ? hemL : hemR)[Math.max(0, Math.min(6, i))] + (ph && x % 3 === 0 ? 1 : 0);
    if (x > 21 && x < 24 && y >= 38) continue; if (y > hem) continue;
    let c = (x - 15) % 4 === 2 ? 'a' : 'A'; if (x === 15) c = 'J'; if (x === 30) c = 'a'; if ((x === 21 || x === 24) && y >= 38) c = 's';
    skiSet(g, x, y, c);
  }
  return g;
}
/* túnica azul noche con las correas en X, hebilla de plata en el cruce, y el cinto */
function skiTorso() {
  const g = skiBlank(), ext = { 21: [20, 25], 22: [19, 26] };
  for (let y = 21; y <= 34; y++) { const [x0, x1] = ext[y] || [18, 27]; for (let x = x0; x <= x1; x++) skiSet(g, x, y, x >= x1 - 1 ? 'Q' : 'N'); }
  for (const [a, b] of [[[18, 22], [27, 31]], [[27, 22], [18, 31]]]) skiLinePts(a[0], a[1], b[0], b[1]).forEach(([x, y]) => { skiSet(g, x, y, 'L'); skiSet(g, x, y + 1, 'l'); });
  skiPut(g, 22, 26, ['SW', 'sS']);
  for (let x = 16; x <= 29; x++) { skiSet(g, x, 33, 'A'); skiSet(g, x, 34, 'a'); }
  skiPut(g, 21, 33, ['SWWS', 'sSSs']);
  return g;
}
const SKI_BRAZO = ['JAAAa', 'JAAAa', 'JAAAa', 'JAAAa', 'JAAAa', 'sSSSs', 'SWsWS', 'SsSsS', 'SWsWS', 'sSSSs', '.bBBb', '.bBBb', '.bBBb', '..bb.'];
/* capa por encima de los hombros: abierta en medio (se ve la túnica), deja asomar las hombreras */
function skiCapaHombros(ph = 0) {
  const g = skiBlank(), rows = { 19: [14, 31, 20, 25], 20: [12, 33, 20, 25], 21: [11, 34, 19, 26], 22: [10, 35, 18, 27], 23: [10, 35, 18, 27],
    24: [10, 35, 18, 27], 25: [10, 35, 18, 27], 26: [10, 35, 18, 27], 27: [10, 35, 18, 27] };
  for (let y = 19; y <= 27; y++) { const [x0, x1, o0, o1] = rows[y];
    for (let x = x0; x <= x1; x++) { if (x >= o0 && x <= o1) continue;
      let c = x <= 17 ? (x - x0 <= 2 ? 'j' : x === 12 || x === 15 ? 'h' : 'H') : (x === 31 || x === 34 || x >= x1 - 1 ? 'h' : 'H');
      if (x === x0) c = 'J'; if (x === o0 - 1 || x === o1 + 1) c = 'o';
      skiSet(g, x, y, c); } }
  /* bajo roto de la esclavina, que se mueve un poco con la capa */
  const tL = [10, 11, 12, 13, 14, 16, 17], tR = [28, 29, 31, 32, 33, 34, 35];
  for (const x of tL) skiSet(g, x + (ph && x < 12 ? 1 : 0), 28, x === 17 ? 'o' : x <= 11 ? 'J' : 'H');
  for (const x of tR) skiSet(g, x - (ph && x > 34 ? 1 : 0), 28, x === 28 ? 'o' : 'h');
  for (const x of [11, 13, 16, 29, 32, 34]) skiSet(g, x, 29, x === 11 ? 'J' : 'h');
  /* filigrana de plata en el hombro izquierdo del dibujo y el broche redondo en el derecho */
  skiPut(g, 11, 21, ['.sS', 'sSs', 'SsS', '.s.']);
  skiPut(g, 30, 21, ['sS', 'SW']);
  return g;
}
/* capucha con volumen y abertura honda; máscara ovalada con la grieta fina de éter; ojos en ojos() */
const SKI_CAPUCHA = { 1: [20, 25], 2: [18, 27], 3: [17, 28], 4: [16, 29], 5: [15, 30], 6: [14, 31], 7: [14, 31], 8: [13, 32], 9: [13, 32], 10: [13, 32], 11: [13, 32],
  12: [13, 32], 13: [13, 32], 14: [13, 32], 15: [13, 32], 16: [13, 32], 17: [13, 32], 18: [14, 31], 19: [14, 31], 20: [14, 31], 21: [16, 29] };
const SKI_MASCARA = [
  '....MMMM....',
  '..MMMMMMEM..',
  '.MMMMMMMMEM.',
  'MMRRMMMMRRMM',
  'MRGORMMRGORM',
  'MROORMMROORM',
  'MMRRMMMMRRMM',
  'MMMMMMMMMMEM',
  'mMMMMMMMMEMm',
  'mMMMMMMMEMmm',
  '.mMMMMMMEmm.',
  '..mMMMMmmm..',
  '...mmmmmm...',
  '....mmmm....'];
const SKI_OJOS = {   // cada ojo: 4×4 (o 4×5 si empieza una fila arriba)
  neutro: ['MRRM', 'RGOR', 'ROOR', 'MRRM'],
  sarcasmo: ['MMMM', 'KKKK', 'ROOR', 'MRRM'],
  alarma: ['zRRz', 'RGGR', 'RGOR', 'ROOR', 'zRRz'],
  risa: ['MMMM', 'zOOz', 'OMMO', 'MMMM'],
  triste: ['MMMM', 'MrrM', 'rRRr', 'MrrM'],
  parpadeo: ['MMMM', 'MMMM', 'RRRR', 'MMMM'],
  dolor: ['MMMM', 'ROOz', 'zOOR', 'MMMM'],
  brillo: ['zOOz', 'OGGO', 'OGGO', 'zOOz'] };
function skiCabeza(ojos = 'neutro') {
  const g = skiBlank();
  for (const y in SKI_CAPUCHA) { const [x0, x1] = SKI_CAPUCHA[y], yy = +y;
    for (let x = x0; x <= x1; x++) {
      let c = x - x0 <= 2 ? 'j' : x1 - x <= 1 ? 'h' : 'H';
      if (yy <= 4 && x < 23) c = 'j'; if (x === x0 && yy <= 15) c = 'J'; if (yy === 1 && x < 23) c = 'J';
      skiSet(g, x, yy, c); } }
  for (const [x, y] of [[19, 3], [18, 5], [17, 7], [16, 9], [16, 11], [27, 4], [28, 6], [29, 8]]) skiSet(g, x, y, 'h');
  /* máscara + su contorno + sombra honda de la abertura */
  const mx = 17, my = 7, cell = (x, y) => { const r = SKI_MASCARA[y - my]; return r && x - mx >= 0 && x - mx < 12 && r[x - mx] !== '.'; };
  for (let y = my - 1; y <= my + 14; y++) for (let x = mx - 1; x <= mx + 12; x++) if (!cell(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([a, b]) => cell(x + a, y + b))) skiSet(g, x, y, 'K');
  for (let y = my - 2; y <= my + 15; y++) for (let x = mx - 2; x <= mx + 13; x++) if (skiGet(g, x, y) !== 'K' && !cell(x, y) && skiGet(g, x, y) !== '.' &&
    [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => skiGet(g, x + a, y + b) === 'K')) skiSet(g, x, y, 'h');
  skiPut(g, mx, my, SKI_MASCARA);
  const E = SKI_OJOS[ojos] || SKI_OJOS.neutro, y0 = my + 3 - (E.length - 4);
  for (const ex of [18, 24]) skiPut(g, ex, y0, E.map(r => r.replace(/K/g, 'n')));
  return g;
}
const SKI_BOLSITA = ['.ll..', 'PPPPp', 'PPSPp', 'PPPpp', 'pPPpp', '.ppp.'];
const SKI_BOLSA = ['.l..l', 'vVVVv', 'VVVUv', 'VVVVv', 'VVVvv', 'vVvvv', '.vvv.'];

/* ---------- brazo y espada procedurales (para tajos, guardia, carrera) */
function skiBrazo(g, sh, el, ha) {
  const pts = [...skiLinePts(...sh, ...el), ...skiLinePts(...el, ...ha).slice(1)], n = pts.length;
  pts.forEach(([x, y], i) => { const brac = i > n * 0.55 && i < n - 1;
    skiSet(g, x - 1, y, brac ? 'S' : 'J'); skiSet(g, x, y, brac ? (i % 2 ? 'W' : 's') : 'A'); skiSet(g, x + 1, y, brac ? 'S' : 'A'); skiSet(g, x + 2, y, brac ? 's' : 'a'); });
    skiPut(g, ha[0] - 1, ha[1], ['bBBb', 'bBBb', '.bb.']);
}
function skiEspada(g, ha, tip) {
  const [hx, hy] = [ha[0] + 0.5, ha[1] + 1], L = Math.hypot(tip[0] - hx, tip[1] - hy), ux = (tip[0] - hx) / L, uy = (tip[1] - hy) / L, px = -uy, py = ux;
  const at = (d, s) => [Math.round(hx + ux * d + px * s), Math.round(hy + uy * d + py * s)];
  for (let d = 2; d <= L; d += 0.34) { const w = d > L - 3 ? 1 : 2;
    for (let s = -w; s <= w - 1; s += 0.5) { const [x, y] = at(d, s); skiSet(g, x, y, s <= -w + 0.4 ? 'W' : s >= w - 1 ? 't' : 'T'); } }
  for (let k = 6; k < L - 4; k += 3) { const [x, y] = at(k, -0.25); skiSet(g, x, y, 'O'); }
  for (let s = -3.5; s <= 3.5; s += 0.5) { const [x, y] = at(1.5, s); skiSet(g, x, y, Math.abs(s) > 3 ? 'y' : 'Y'); }
  for (let d = -3; d <= 0.5; d += 0.5) { const [x, y] = at(d, 0); skiSet(g, x, y, 'L'); }
  const [px0, py0] = at(-4, 0); skiSet(g, px0, py0, 'Y');
}
/* la espada en reposo, como en el dibujo: baja y ladeada a su derecha, la punta junto al pie */
function skiEspadaReposo(g) { skiEspada(g, [11, 37], [3, 60]); }

/* ---------- efectos */
function skiFx(g, fx, o) {
  for (const f of fx || []) {
    if (f === 'estela') { for (let a = -2.4; a <= 0.6; a += 0.05) { const r1 = 22, r2 = 19, cx = 18, cy = 26;
        for (let r = r2; r <= r1; r++) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r);
          if (skiGet(g, x, y) === '.') skiSet(g, x, y, r === r1 ? 'W' : r > r1 - 2 ? 'S' : a > -0.6 && (x + y) % 3 === 0 ? 'O' : 's'); } } }
    if (f === 'estela2') { for (let a = -0.2; a <= 0.9; a += 0.05) { const cx = 18, cy = 26; for (let r = 24; r <= 26; r++) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r);
          if (skiGet(g, x, y) === '.') skiSet(g, x, y, r === 26 ? 's' : (x + y) % 4 === 0 ? 'O' : 'S'); } } }
    if (f === 'impacto') skiPut(g, 5, 24, ['...Z...', '.Z.W.Z.', '..WGW..', 'ZWGGGWZ', '..WGW..', '.Z.W.Z.', '...Z...']);
    if (f === 'chispa') skiPut(g, o.chispa[0], o.chispa[1], ['.G.', 'GZG', '.G.']);
    if (f === 'sudor') skiPut(g, 33, 4, ['.c', 'cc', 'cZ', '.c']);
    if (f === 'polvo') for (const [x, y] of o.polvo || []) skiPut(g, x, y, ['.nn.', 'nmmn', '.nn.']);
    if (f === 'velocidad') for (const [x, y, n] of [[-4, 18, 5], [-6, 30, 6], [-3, 44, 4], [-5, 52, 5]]) for (let i = 0; i < n; i++) skiSet(g, x + i, y, i < n - 2 ? 's' : 'S');
  }
}
/* la herida que cura el éter, sobre la manga del brazo libre (filas 28-31, columnas 30-33). e = 0..7 */
function skiEter(g, e, dx, dy) {
  const cx = 32, cy = 32, P = (x, y, c) => skiSet(g, cx + x + dx, cy + y + dy, c);
  if (e === 1) { P(-2, -1, 'W'); P(-1, 0, 'W'); P(0, 1, 'W'); P(1, 2, 'x'); P(-1, -1, 'X'); }
  if (e === 2) { P(-2, -1, 'x'); P(-1, -1, 'X'); P(-1, 0, 'X'); P(0, 0, 'x'); P(0, 1, 'X'); P(1, 1, 'x'); P(1, 2, 'X'); P(-2, 0, 'X'); }
  if (e === 3) { P(-2, -1, 'x'); P(-1, -1, 'X'); P(-1, 0, 'E'); P(0, 0, 'E'); P(0, 1, 'q'); P(1, 1, 'X'); P(1, 2, 'x'); P(-2, 0, 'E'); }
  if (e === 4 || e === 5) { for (let y = -2; y <= 2; y++) for (let x = -2; x <= 1; x++) P(x, y, 'E');
    P(-3, 0, 'E'); P(2, 1, 'E'); P(-1, -1, 'q'); P(-2, -2, 'e'); P(1, 2, 'e'); P(0, 0, 'u');
    if (e === 5) { P(0, 1, 'q'); P(-2, 1, 'e'); P(-4, -2, 'q'); P(3, -1, 'q'); P(2, 3, 'q'); } }
  if (e === 6) { P(-2, -1, 'E'); P(-1, 0, 'E'); P(0, 1, 'q'); P(1, 2, 'E'); P(-1, -1, 'e'); }
  if (e >= 7) { P(-1, 0, 'E'); P(0, 1, 'E'); }
}

/* ---------- la ficha */
const SKI = {
  nombre: 'Ski', rol: 'Espadachín encapuchado de la máscara de las ruinas nórdicas; mercenario torpe, hablador y con chispa · protagonista',
  pelicula: 'serie de SKI', voz: { base: 220, paso: 1.03, onda: 'square' },
  pal: SKI_PAL, cell: 2.6, foot: 22 + SKI_OX, W: SKI_W, H: SKI_H, OX: SKI_OX, OY: SKI_OY,
  frame(o = {}) {
    const out = skiBlank(), bx = o.dx || 0, by = o.bob || 0;
    const lay = (g, dx = 0, dy = 0) => skiStamp(out, skiOutline(skiShift(g, dx, dy)));
    lay(skiCapaTras(o.capa || 0, o.abre || 0), bx + (o.capaDx || 0), by);
    const pI = o.pI || {}, pD = o.pD || {};
    lay(skiPierna(SKI_PIERNA_I, 16), pI.dx || 0, pI.dy || 0);
    lay(skiPierna(SKI_PIERNA_D, 23), pD.dx || 0, pD.dy || 0);
    lay(skiFaldon(o.faldon || 0), bx, by);
    lay(skiTorso(), bx, by);
    /* brazo libre (el de su izquierda, a la derecha del dibujo) */
    const posD = o.bD && o.bD !== 'idle', posI = o.bI && o.bI !== 'idle';
    if (!posD) { const g = skiBlank(); skiPut(g, 30, 25, SKI_BRAZO); if (o.eter) skiEter(g, o.eter, 0, 0); lay(g, bx, by + (o.bDdy || 0)); }
    { const g = skiBlank(); skiPut(g, 26, 35, SKI_BOLSA); const r = skiOutline(skiShift(g, bx, by)).map(row => row.map(c => c === 'K' ? 'w' : c)); skiStamp(out, r); }
    /* brazo de la espada */
    if (!posI) { const g = skiBlank(); skiEspadaReposo(g); lay(g, bx, by + (o.bIdy || 0)); const a = skiBlank(); skiPut(a, 10, 25, SKI_BRAZO); lay(a, bx, by + (o.bIdy || 0)); }
    lay(skiCapaHombros(o.capa > 0.5 ? 1 : 0), bx, by);
    /* brazos en pose: salen de debajo de la esclavina y van por delante */
    if (posD) { const g = skiBlank(); skiBrazo(g, o.bD.sh, o.bD.el, o.bD.ha); if (o.bD.tip) skiEspada(g, o.bD.ha, o.bD.tip); lay(g, bx, by); }
    if (posI) { const g = skiBlank(); skiBrazo(g, o.bI.sh, o.bI.el, o.bI.ha); if (o.bI.tip) skiEspada(g, o.bI.ha, o.bI.tip); lay(g, bx, by); }
    lay(skiCabeza(o.ojos), bx + (o.hx || 0), by + (o.hy || 0));
    { const g = skiBlank(); skiPut(g, 16, 34, SKI_BOLSITA); lay(g, bx, by); }
    skiFx(out, o.fx, o);
    if (o.flip) out.forEach(r => r.reverse());
    return out;
  },
};
SKI.base = SKI.frame().map(r => r.join(''));

/* ---------- animaciones: listas de opciones de cuadro */
const SKI_ANIM = {
  reposo: [{ capa: 0 }, { capa: 0.25, bob: 0 }, { capa: 0.5, bob: 1 }, { capa: 0.75, bob: 1, ojos: 'parpadeo' }],
  andar: [
    { capa: 0 / 6, bob: 0 },
    { capa: 1 / 6, bob: 1, bDdy: 1 },
    { capa: 2 / 6, bob: -1, dx: -1, pD: { dy: -3, dx: 0 }, bDdy: -1, bIdy: 1 },
    { capa: 3 / 6, bob: 0 },
    { capa: 4 / 6, bob: 1, bIdy: 1 },
    { capa: 5 / 6, bob: -1, dx: 1, pI: { dy: -3, dx: 0 }, bDdy: 1, bIdy: -1 }],
  tajo: [
    { capa: 0.1, dx: -1, bI: { sh: [13, 26], el: [8, 22], ha: [9, 15], tip: [2, -2] }, ojos: 'sarcasmo' },
    { capa: 0.3, dx: 1, bob: 1, bI: { sh: [14, 26], el: [17, 28], ha: [24, 30], tip: [42, 42] }, fx: ['estela'], ojos: 'alarma', abre: 1 },
    { capa: 0.5, dx: 2, bob: 1, bI: { sh: [14, 26], el: [18, 30], ha: [26, 35], tip: [36, 58] }, fx: ['estela2'], abre: 1 },
    { capa: 0.7, dx: 1, bI: { sh: [13, 26], el: [14, 31], ha: [16, 35], tip: [8, 58] } },
    { capa: 0.9 }],
  guardia: [
    { capa: 0.2, bI: { sh: [13, 26], el: [12, 31], ha: [15, 29], tip: [40, 20] }, bD: { sh: [32, 26], el: [35, 29], ha: [31, 23] }, ojos: 'sarcasmo' },
    { capa: 0.45, dx: 1, bI: { sh: [13, 26], el: [12, 31], ha: [15, 29], tip: [40, 20] }, bD: { sh: [32, 26], el: [35, 29], ha: [31, 23] }, ojos: 'alarma', fx: ['chispa'], chispa: [36, 19] }],
  golpe: [
    { capa: 0.3, dx: 2, hx: 1, fx: ['impacto'], ojos: 'alarma', abre: 1 },
    { capa: 0.5, dx: 3, bob: 1, hx: 2, hy: 1, pD: { dx: 1 }, ojos: 'dolor', abre: 2 },
    { capa: 0.7, dx: 1, hx: 1, ojos: 'dolor' },
    { capa: 0.9, ojos: 'triste' }],
  huida: [
    { capa: 0.0, bob: -3, dx: -1, pI: { dy: -6, dx: -1 }, bI: { sh: [13, 26], el: [6, 20], ha: [4, 12], tip: [-4, -1] }, bD: { sh: [32, 26], el: [38, 22], ha: [39, 14] }, ojos: 'alarma', fx: ['sudor', 'polvo', 'velocidad'], polvo: [[24, 59]], abre: 2 },
    { capa: 0.25, bob: 0, dx: 1, bI: { sh: [13, 26], el: [7, 24], ha: [5, 18], tip: [-3, 6] }, bD: { sh: [32, 26], el: [38, 24], ha: [40, 19] }, ojos: 'alarma', fx: ['sudor', 'velocidad'], abre: 2 },
    { capa: 0.5, bob: -3, dx: 1, pD: { dy: -6, dx: 1 }, bI: { sh: [13, 26], el: [7, 23], ha: [5, 16], tip: [-2, 2] }, bD: { sh: [32, 26], el: [38, 21], ha: [38, 12] }, ojos: 'alarma', fx: ['sudor', 'polvo', 'velocidad'], polvo: [[15, 59]], abre: 2 },
    { capa: 0.75, bob: 0, dx: -1, bI: { sh: [13, 26], el: [6, 22], ha: [4, 14], tip: [-4, 3] }, bD: { sh: [32, 26], el: [39, 23], ha: [40, 17] }, ojos: 'alarma', fx: ['sudor', 'velocidad'], abre: 2 }],
  eter: [{ eter: 0 }, { eter: 1, ojos: 'alarma' }, { eter: 2, ojos: 'dolor' }, { eter: 3, ojos: 'dolor' }, { eter: 4, ojos: 'brillo' }, { eter: 5, ojos: 'brillo' }, { eter: 6 }, { eter: 7, ojos: 'sarcasmo' }],
};
const SKI_ANIM_T = { reposo: 0.4, andar: 0.13, tajo: 0.09, guardia: 0.3, golpe: 0.14, huida: 0.08, eter: 0.32 };
SKI.ANIM = SKI_ANIM; SKI.ANIM_T = SKI_ANIM_T; SKI.OJOS = Object.keys(SKI_OJOS);
if (typeof ELENCO !== 'undefined') ELENCO.ski = SKI;
