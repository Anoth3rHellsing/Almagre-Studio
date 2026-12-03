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

   API PARA EL MOTOR (lo que hay que usar desde fuera):
   · SKI.frame({ vista, anim, i, t, expr, dir }) → filas de caracteres (SKI.W × SKI.H) para pintar con SKI.pal.
       vista: 'lado' (la principal, mira a la derecha) | 'frente' | 'espalda'; por defecto 'lado'.
       anim: nombre en SKI.ANIM[vista]; i = cuadro (se repite en bucle) o t = segundos (usa SKI.ANIM_T[vista][anim]).
       expr: ojos ('neutro' | 'sarcasmo' | 'alarma' | 'risa' | 'triste' | 'dolor' | 'brillo' | 'parpadeo').
       dir: -1 = mirando a la izquierda (espejo); también vale espejo: true.
       Sin anim, se pueden pasar las opciones sueltas de cada vista (ver skiLado, SKI.frente y skiEspalda).
   · SKI.ANIM.lado: reposo (4), andar (8), correr (6), tajo (5), guardia (2), golpe (4), caida (4),
       arrastrarse (4), levantarse (3), eter (8). SKI.ANIM.frente: reposo, andar, tajo, guardia, golpe,
       huida, eter. SKI.ANIM.espalda: reposo (2), alejarse (6).
   · SKI.PIES = [columna, fila] del punto entre los pies, en el suelo, dentro de la cuadrícula: ahí se ancla.
   · SKI.AVANCE[anim] = píxeles de dibujo que avanza por cuadro (andar 3,25; correr 6,5; arrastrarse 0,75):
       muévelo eso por cuadro, multiplicado por la escala y por dir, para que los pies no patinen.
       El golpe lo empuja hacia atrás dentro del propio cuadro (dx de 0 a −6).
   · Para tumbado (caída, arrastrarse, levantarse) el cuadro de pie se gira 90° sin suavizar y se apoya en el suelo.
   ===================================================================== */
const SKI_K = typeof PXK !== 'undefined' ? PXK : [30, 24, 28];
const SKI_W = 84, SKI_H = 80, SKI_OX = 26, SKI_OY = 12;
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
  D: [86, 86, 100], d: [62, 62, 74], g: [112, 112, 128], f: [44, 44, 54],                                         // piernas
  B: [46, 44, 54], b: [30, 28, 36],                                                              // botas y guantes
  T: [98, 102, 122], t: [60, 62, 78], Y: [200, 152, 78], y: [136, 98, 50],                       // espada
  E: [18, 12, 30], e: [84, 52, 150], q: [178, 160, 255], u: [44, 30, 82],                        // éter
  X: [190, 48, 56], x: [116, 26, 38],                                                            // herida
  c: [150, 206, 255], Z: [255, 255, 255],                                                        // sudor, destellos
};

/* ---------- capas (coordenadas de dibujo) */
/* capa trasera: cae de los hombros a las pantorrillas con el bajo roto; ph = fase de la onda (0..1) */
function skiCapaTras(ph = 0, abre = 0, corta = 0) {
  const g = skiBlank(), teeth = [0, 2, 5, 1, 3, 0, 4, 2, 6, 1, 0, 3, 5, 1];
  for (let y = 21; y <= 60; y++) {
    const k = (y - 21) / 39, wave = Math.round((2.2 + abre) * Math.pow(k, 1.4) * Math.sin(ph * 2 * Math.PI + y * 0.33));
    const x0 = Math.round(10 - (4 + abre) * k) + wave, x1 = Math.round(35 + (2 + abre) * k) + Math.round(wave * 0.6);
    for (let x = x0; x <= x1; x++) {
      const t = teeth[((x - wave + Math.round(ph * 5)) % teeth.length + teeth.length) % teeth.length];
      if (y > 60 - t - corta) continue;
      const fx = ((x - x0 - Math.round(1.5 * Math.sin(y * 0.22 + ph * 6.28))) % 4 + 4) % 4;
      let c = x >= 16 && x <= 29 ? 'o' : fx === 0 ? 'h' : fx === 1 && x < 22 ? 'j' : 'H';
      if (x === x0) c = 'J'; if (x === x1 || x === x1 - 1 && fx === 0) c = 'h';
      if (y >= 59 - t - corta) c = 'h';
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
function skiEter(g, e, dx, dy, cx = 32, cy = 32) {
  const P = (x, y, c) => skiSet(g, cx + x + dx, cy + y + dy, c);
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
  frente(o = {}) {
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

/* ---------- animaciones: listas de opciones de cuadro */
const SKI_ANIM_FRENTE = {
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
const SKI_ANIM_T_FRENTE = { reposo: 0.4, andar: 0.13, tajo: 0.09, guardia: 0.3, golpe: 0.14, huida: 0.08, eter: 0.32 };

/* =====================================================================
   VISTA DE LADO (la principal; mira a la derecha, la izquierda es su espejo)
   Cabeza, torso y esclavina dibujados a mano; piernas, brazos, capa y faldón procedurales,
   para que las rodillas se doblen y la capa se quede atrás. Mismas piezas y paleta que el frente.
   ===================================================================== */
/* miembro grueso: polilínea con w columnas de color (de atrás a delante) */
function skiMiembro(g, pts, cols) {
  const w = cols.length;
  for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.max(0.01, Math.hypot(bx - ax, by - ay)),
    ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux;
    for (let t = 0; t <= L; t += 0.5) for (let k = 0; k < w; k++) for (const e of [-0.25, 0.25]) { const off = (w - 1) / 2 - k + e;
      skiSet(g, Math.round(ax + ux * t + nx * off), Math.round(ay + uy * t + ny * off), cols[k]); } }
}
const SKI_BOTAS = {
  plano: ['sSSs..', 'BBBBB.', 'BBBBBb', 'bbbbbb'],
  punta: ['sSs..', 'BBBb.', '.BBBb', '..BBb', '...bb'],
  aire: ['sSSs.', 'BBBBb', '.BBBb', '..bbb'],
  atras: ['.sSs', 'BBBB', 'bbbb'] };
/* pierna de lado: cadera → rodilla → tobillo; cerca = más clara (con rodillera de plata), lejos = más oscura */
function skiPiernaLado(g, hip, knee, ank, pie = 'plano', cerca = true) {
  skiMiembro(g, [hip, knee], cerca ? ['g', 'D', 'D', 'd'] : ['d', 'd', 'f', 'f']);
  skiMiembro(g, [knee, ank], cerca ? ['g', 'D', 'd'] : ['d', 'f', 'f']);
  const B = SKI_BOTAS[pie] || SKI_BOTAS.plano;
  skiPut(g, ank[0] - 1, ank[1], cerca ? B : B.map(r => r.replace(/B/g, 'b').replace(/S/g, 's')));
  skiPut(g, knee[0], knee[1] - 1, cerca ? ['sSs', 'SWS', 'sSs'] : ['sss', 'sSs', 'sss']);
}
/* brazo de lado: hombro → codo → mano; manga, brazal de plata con filigrana, guante; hombrera en el cercano */
function skiBrazoLado(g, sh, el, ha, cerca = true) {
  skiMiembro(g, [sh, el], cerca ? ['J', 'A', 'a'] : ['a', 'a', 'b']);
  const m = [el[0] + (ha[0] - el[0]) * 0.4, el[1] + (ha[1] - el[1]) * 0.4];
  skiMiembro(g, [el, m], cerca ? ['J', 'A', 'a'] : ['a', 'a', 'b']);
  const L = Math.hypot(ha[0] - m[0], ha[1] - m[1]); let i = 0;
  for (let t = 0; t <= L; t += 1, i++) { const p = [m[0] + (ha[0] - m[0]) * t / L, m[1] + (ha[1] - m[1]) * t / L];
    skiMiembro(g, [p, p], cerca ? (i % 2 ? ['s', 'S', 'S'] : ['S', 'W', 's']) : ['s', 's', 'b']); }
  skiPut(g, Math.round(ha[0]) - 1, Math.round(ha[1]), cerca ? ['bBb', 'BBb', 'bb.'] : ['bbb', 'bbb', 'bb.']);
  if (cerca) skiPut(g, Math.round(sh[0]) - 2, Math.round(sh[1]) - 2, ['.sSs', 'sSWS', 'SWsW']);
}
/* capa de lado: una cinta que cuelga del hombro hacia atrás; vuelo 0..1 la levanta (correr), negativo la echa delante */
function skiCapaLado(ph = 0, vuelo = 0, ax = 19, ay = 21, corto = 0) {
  const g = skiBlank(), L = 36 - Math.max(0, vuelo) * 5 - corto, teeth = [0, 2, 5, 1, 3, 0, 4, 2, 6, 1, 0, 3, 5, 1];
  let cx = ax, cy = ay;
  for (let s = 0; s <= L; s += 0.4) {
    const k = s / L, th = 0.06 + vuelo * (0.9 + 0.5 * k) + 0.12 * Math.pow(k, 1.3) * Math.sin(ph * 2 * Math.PI - s * 0.3);
    cx += -Math.sin(th) * 0.4; cy += Math.cos(th) * 0.4;
    const w = 6 + 7 * k, nx = Math.cos(th), ny = Math.sin(th);
    for (let u = -w / 2; u <= w / 2; u += 0.4) { const kk = u + w / 2, t = teeth[Math.floor(kk + ph * 5) % teeth.length];
      if (s > L - t) continue;
      const fx = ((Math.floor(kk + 1.5 * Math.sin(s * 0.25 + ph * 6.28)) % 4) + 4) % 4;
      let c = kk < 1 ? 'J' : kk > w - 1 ? 'o' : fx === 0 && s > 3 ? 'h' : fx === 1 && k < 0.6 ? 'j' : 'H';
      if (s > L - t - 1.2) c = 'h';
      skiSet(g, Math.round(cx + nx * u), Math.round(cy + ny * u), c); }
  }
  return g;
}
/* faldón de lado: del cinto a medio muslo; delante sigue a la pierna cercana (frente), detrás ondea */
function skiFaldonLado(ph = 0, frente = 0, vuelo = 0) {
  const g = skiBlank();
  for (let y = 35; y <= 46; y++) { const k = (y - 35) / 11, w = Math.round(Math.sin(ph * 6.28 + y * 0.5) * k);
    const xb = Math.round(17 - k * (2 + 4 * Math.max(0, vuelo))) + w, xf = Math.round(27 + frente * k);
    for (let x = xb; x <= xf; x++) { if (y > 43 + ((x * 7 + Math.round(ph * 3)) % 4)) continue;
      let c = (x - xb) % 3 === 2 ? 'a' : 'A'; if (x === xb) c = 'J'; if (x === xf) c = 's';
      skiSet(g, x, y, c); } }
  return g;
}
/* torso de lado: espalda oscura, túnica azul delante con la correa, cinto con hebilla, bolsita delante */
function skiTorsoLado() {
  const g = skiBlank();
  for (let y = 20; y <= 34; y++) for (let x = 17; x <= 28; x++) { if (y < 22 && x > 26 || y > 30 && x > 27) continue;
    skiSet(g, x, y, x === 17 ? 'J' : x <= 21 ? 'A' : x >= 27 ? 'Q' : 'N'); }
  skiLinePts(22, 21, 28, 30).forEach(([x, y]) => { skiSet(g, x, y, 'L'); skiSet(g, x, y + 1, 'l'); });
  for (let x = 17; x <= 28; x++) { skiSet(g, x, 33, 'A'); skiSet(g, x, 34, 'a'); }
  skiPut(g, 26, 33, ['SW', 'sS']);
  skiPut(g, 24, 35, ['.ll.', 'PPPp', 'PSPp', 'PPpp', '.pp.']);
  return g;
}
/* esclavina de lado, por encima del hombro cercano, con la filigrana de plata */
function skiEsclavinaLado(ph = 0) {
  const g = skiBlank(), R = { 19: [15, 25], 20: [14, 26], 21: [14, 26], 22: [13, 26], 23: [13, 25], 24: [13, 25], 25: [13, 24], 26: [13, 24], 27: [14, 23] };
  for (const y in R) { const [x0, x1] = R[y]; for (let x = x0; x <= x1; x++) {
    let c = x - x0 <= 1 ? 'j' : x === 17 || x === 21 ? 'h' : 'H'; if (x === x0) c = 'J'; if (x === x1 && +y < 24) c = 'o'; skiSet(g, x, +y, c); } }
  for (const x of [14, 16, 18, 20, 22]) skiSet(g, x + (ph > 0.5 && x < 17 ? -1 : 0), 28, x === 14 ? 'J' : 'H');
  skiPut(g, 18, 20, ['.sS', 'sSs', 'SsS']);
  return g;
}
/* cabeza de lado: capucha con volumen detrás y pico, máscara de perfil con la barbilla un poco adelantada y un ojo */
const SKI_CAPUCHA_LADO = { 0: [15, 18], 1: [14, 22], 2: [13, 25], 3: [12, 27], 4: [11, 29], 5: [11, 30], 6: [10, 31], 7: [10, 32], 8: [10, 32], 9: [10, 31],
  10: [10, 30], 11: [10, 30], 12: [10, 30], 13: [10, 30], 14: [10, 30], 15: [10, 29], 16: [10, 29], 17: [10, 28], 18: [11, 27], 19: [11, 26], 20: [12, 25], 21: [13, 24] };
const SKI_MASCARA_LADO = { 9: [24, 29], 10: [23, 30], 11: [22, 31], 12: [22, 31], 13: [22, 31], 14: [22, 31], 15: [22, 31], 16: [22, 31], 17: [23, 32],
  18: [23, 32], 19: [24, 32], 20: [25, 31], 21: [26, 30] };
const SKI_OJOS_LADO = {
  neutro: ['MRR', 'RGO', 'ROO', 'MRR'], sarcasmo: ['MMM', 'nnn', 'ROO', 'MRR'], alarma: ['zRR', 'RGG', 'RGO', 'ROO', 'zRR'],
  risa: ['MMM', 'MOM', 'OMO', 'MMM'], triste: ['MMM', 'Mrr', 'rRR', 'Mrr'], parpadeo: ['MMM', 'MMM', 'RRR', 'MMM'],
  dolor: ['MMM', 'OOz', 'zOO', 'MMM'], brillo: ['zOO', 'OGG', 'OGG', 'zOO'] };
function skiCabezaLado(ojos = 'neutro') {
  const g = skiBlank();
  for (const y in SKI_CAPUCHA_LADO) { const [x0, x1] = SKI_CAPUCHA_LADO[y], yy = +y;
    for (let x = x0; x <= x1; x++) { let c = x - x0 <= 2 ? 'j' : x1 - x <= 1 || yy >= 18 ? 'h' : 'H';
      if (yy <= 4 && x < 24) c = 'j'; if (x === x0 && yy >= 2) c = 'J'; if (yy <= 1) c = 'J'; skiSet(g, x, yy, c); } }
  skiLinePts(17, 2, 13, 15).forEach(([x, y]) => skiSet(g, x, y, 'h')); skiLinePts(21, 2, 18, 9).forEach(([x, y]) => skiSet(g, x, y, 'h'));
  const inM = (x, y) => { const r = SKI_MASCARA_LADO[y]; return r && x >= r[0] && x <= r[1]; };
  for (let y = 7; y <= 23; y++) for (let x = 19; x <= 34; x++) if (!inM(x, y)) {
    const nb8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([a, b]) => inM(x + a, y + b));
    if (nb8) skiSet(g, x, y, 'K'); }
  for (let y = 7; y <= 23; y++) for (let x = 18; x <= 32; x++) if (!inM(x, y) && skiGet(g, x, y) !== 'K' && skiGet(g, x, y) !== '.' &&
    [[1, 0], [0, 1], [0, -1]].some(([a, b]) => skiGet(g, x + a, y + b) === 'K')) skiSet(g, x, y, 'h');
  for (const y in SKI_MASCARA_LADO) { const [x0, x1] = SKI_MASCARA_LADO[y], yy = +y;
    for (let x = x0; x <= x1; x++) skiSet(g, x, yy, x - x0 <= 0 ? 'n' : x - x0 <= 1 || yy >= 19 ? 'm' : 'M'); }
  for (const [x, y] of [[26, 9], [25, 10], [25, 11], [26, 16], [25, 17], [25, 18]]) skiSet(g, x, y, 'E');
  const E = SKI_OJOS_LADO[ojos] || SKI_OJOS_LADO.neutro; skiPut(g, 27, 12 - (E.length - 4), E);
  return g;
}
/* compone un cuadro de lado. o: capa, vuelo, dx, dy, hx, hy, lejos/cerca ([rodilla, tobillo, pie]),
   bC/bL (brazo cercano/lejano: {el, ha} relativos al hombro, tip = punta de la espada en absoluto),
   espadaL (la espada va en la mano lejana), brazoDelante, ojos, eter, faldon, fx, tumbado, alza */
function skiLado(o = {}) {
  const out = skiBlank(), bx = o.dx || 0, by = o.dy || 0, lay = (g, dx = 0, dy = 0, ring) => { let r = skiOutline(skiShift(g, dx, dy));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const X = bx, hip = [22 + X, 37 + by], shC = [21 + X, 25 + by], shL = [19 + X, 25 + by];
  const lej = o.lejos || [[20, 48], [19, 57], 'plano'], cer = o.cerca || [[25, 48], [25, 57], 'plano'];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], abs = p => [p[0] + X, p[1]];
  const bC = o.bC || { el: [2, 6], ha: [4, 11], tip: [37, 57] }, bL = o.bL || { el: [-1, 6], ha: [-1, 11] };
  lay(skiCapaLado(o.capa || 0, o.vuelo || 0, 19 + X, 21 + by, by > 3 ? by + 1 : 0));
  { const g = skiBlank(); if (o.espadaL) skiEspada(g, add(shL, bL.ha), [bL.tip[0] + X, bL.tip[1]]); skiBrazoLado(g, shL, add(shL, bL.el), add(shL, bL.ha), false); lay(g); }
  { const g = skiBlank(); skiPiernaLado(g, [hip[0] - 1, hip[1]], abs(lej[0]), abs(lej[1]), lej[2], false); lay(g); }
  { const g = skiBlank(); skiPiernaLado(g, [hip[0] + 1, hip[1]], abs(cer[0]), abs(cer[1]), cer[2], true); lay(g); }
  lay(skiFaldonLado(o.capa || 0, o.faldon || 0, o.vuelo || 0), X, by);
  lay(skiTorsoLado(), X, by);
  { const g = skiBlank(); skiPut(g, 18, 35, SKI_BOLSA); lay(g, X, by, 'w'); }
  lay(skiEsclavinaLado(o.capa || 0), X, by);
  const brazoC = () => { const g = skiBlank(), ha = add(shC, bC.ha); skiBrazoLado(g, shC, add(shC, bC.el), ha, true);
    if (o.eter) { const el = add(shC, bC.el); skiEter(g, o.eter, 0, 0, Math.round(el[0] + (ha[0] - el[0]) * 0.72), Math.round(el[1] + (ha[1] - el[1]) * 0.72)); }
    if (!o.espadaL && bC.tip) skiEspada(g, ha, [bC.tip[0] + X, bC.tip[1]]); lay(g); };
  if (!o.brazoDelante) brazoC();
  lay(skiCabezaLado(o.ojos), X + (o.hx || 0), by + (o.hy || 0));
  if (o.brazoDelante) brazoC();
  let res = out;
  if (o.tumbado) {   /* tumbado boca abajo: el cuadro de pie girado 90° (sin suavizar), apoyado en el suelo */
    const px = []; out.forEach((r, y) => r.forEach((c, x) => { if (c !== '.') px.push([SKI_H - 1 - y, x, c]); }));
    const x0 = Math.min(...px.map(p => p[0])), x1 = Math.max(...px.map(p => p[0])), y1 = Math.max(...px.map(p => p[1]));
    res = skiBlank(); const dx = SKI_OX + 22 - Math.round((x0 + x1) / 2) + (o.avance || 0), dy = SKI_OY + 60 - y1 - (o.alza || 0);
    for (const [x, y, c] of px) if (res[y + dy] && res[y + dy][x + dx] !== undefined) res[y + dy][x + dx] = c;
  }
  skiFx(res, o.fx, o);
  return res;
}

/* =====================================================================
   VISTA DE ESPALDA: la capucha por detrás, la capa tapa la espalda hasta las pantorrillas,
   asoman la bolsa morada (a su izquierda) y la punta de la espada (a su derecha)
   ===================================================================== */
const SKI_PIERNA_ESP = r => r.map((row, i) => i >= 6 && i <= 8 ? '.gDDd..'.slice(0, row.length) : row);
function skiCapuchaEspalda() {
  const g = skiBlank();
  for (const y in SKI_CAPUCHA) { const [x0, x1] = SKI_CAPUCHA[y], yy = +y;
    for (let x = x0; x <= x1; x++) { let c = x - x0 <= 2 ? 'j' : x1 - x <= 2 ? 'h' : 'H';
      if (yy <= 4 && x < 23) c = 'j'; if (x === x0) c = 'J'; if (x === 22 && yy > 3 && yy < 18) c = 'h'; if (x === 23 && yy > 5 && yy < 16) c = 'j'; skiSet(g, x, yy, c); } }
  return g;
}
function skiEspalda(o = {}) {
  const out = skiBlank(), bx = o.dx || 0, by = o.bob || 0, lay = (g, dx = 0, dy = 0, ring) => { let r = skiOutline(skiShift(g, dx, dy));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const pI = o.pI || {}, pD = o.pD || {};
  lay(skiPierna(SKI_PIERNA_ESP(SKI_PIERNA_I), 16), pI.dx || 0, pI.dy || 0);
  lay(skiPierna(SKI_PIERNA_ESP(SKI_PIERNA_D), 23), pD.dx || 0, pD.dy || 0);
  { const g = skiBlank(); skiEspada(g, [33, 37], [41, 60]); lay(g, bx, by); }
  { const g = skiBlank(); skiPut(g, 4, 36, SKI_BOLSA); lay(g, bx, by, 'w'); }
  const capa = skiCapaTras(o.capa || 0, 0, 6);
  for (let y = 21; y <= 60; y++) for (let x = 0; x < SKI_W; x++) { const c = capa[y + SKI_OY] && capa[y + SKI_OY][x]; if (c === 'o') capa[y + SKI_OY][x] = (x - SKI_OX) % 4 === 0 ? 'h' : 'H'; }
  lay(capa, bx, by);
  { const g = skiBlank(); for (let y = 19; y <= 28; y++) { const x0 = Math.max(10, 16 - (y - 19) * 2), x1 = Math.min(35, 29 + (y - 19) * 2);
      for (let x = x0; x <= x1; x++) skiSet(g, x, y, x === x0 ? 'J' : x - x0 <= 2 ? 'j' : x === 18 || x === 27 || x1 - x <= 1 ? 'h' : 'H'); }
    for (const x of [10, 12, 15, 17, 20, 25, 28, 30, 33, 35]) skiSet(g, x, 29, 'H'); lay(g, bx, by); }
  lay(skiCapuchaEspalda(), bx, by);
  return out;
}

/* =====================================================================
   ANIMACIONES DE LADO (las principales) y DE ESPALDA
   piernas: [rodilla, tobillo, pie] en coordenadas de dibujo (el suelo es la fila 60: tobillo a 57 con pie plano)
   brazos: {el, ha} relativos al hombro; tip = punta de la espada en absoluto (se le suma dx)
   ===================================================================== */
const SKI_CAMINA = [   /* 8 cuadros: contacto · bajada · paso · subida, dos veces */
  { cerca: [[26, 47], [29, 57], 'plano'], lejos: [[19, 47], [16, 56], 'punta'], dy: 0, bC: { el: [-1, 6], ha: [-2, 11], tip: [8, 54] }, bL: { el: [2, 6], ha: [5, 10] } },
  { cerca: [[25, 48], [26, 57], 'plano'], lejos: [[19, 47], [14, 55], 'punta'], dy: 1, bC: { el: [0, 6], ha: [0, 12], tip: [14, 56] }, bL: { el: [1, 6], ha: [4, 11] } },
  { cerca: [[23, 47], [21, 57], 'plano'], lejos: [[25, 45], [21, 53], 'aire'], dy: 0, bC: { el: [1, 6], ha: [3, 11], tip: [22, 56] }, bL: { el: [0, 6], ha: [1, 12] } },
  { cerca: [[21, 46], [18, 56], 'punta'], lejos: [[27, 46], [28, 54], 'aire'], dy: -1, bC: { el: [2, 6], ha: [5, 10], tip: [30, 54] }, bL: { el: [-1, 6], ha: [-2, 11] } },
  { lejos: [[26, 47], [29, 57], 'plano'], cerca: [[19, 47], [16, 56], 'punta'], dy: 0, bC: { el: [2, 6], ha: [5, 10], tip: [34, 52] }, bL: { el: [-1, 6], ha: [-2, 11] } },
  { lejos: [[25, 48], [26, 57], 'plano'], cerca: [[19, 47], [14, 55], 'punta'], dy: 1, bC: { el: [1, 6], ha: [4, 11], tip: [33, 55] }, bL: { el: [0, 6], ha: [0, 12] } },
  { lejos: [[23, 47], [21, 57], 'plano'], cerca: [[25, 45], [21, 53], 'aire'], dy: 0, bC: { el: [0, 6], ha: [1, 12], tip: [24, 57] }, bL: { el: [1, 6], ha: [3, 11] } },
  { lejos: [[21, 46], [18, 56], 'punta'], cerca: [[27, 46], [28, 54], 'aire'], dy: -1, bC: { el: [-1, 6], ha: [-2, 11], tip: [14, 55] }, bL: { el: [2, 6], ha: [5, 10] } }];
const SKI_CORRE = [   /* 6 cuadros, zancadas largas con vuelo */
  { cerca: [[28, 46], [31, 57], 'plano'], lejos: [[17, 45], [11, 52], 'punta'], dy: 0, bC: { el: [-4, 4], ha: [-9, 6], tip: [-6, 30] }, bL: { el: [4, 3], ha: [9, 0] } },
  { cerca: [[24, 46], [21, 56], 'punta'], lejos: [[28, 43], [26, 50], 'aire'], dy: -1, bC: { el: [-1, 5], ha: [-2, 11], tip: [4, 46] }, bL: { el: [2, 5], ha: [6, 4] } },
  { cerca: [[19, 44], [13, 49], 'aire'], lejos: [[29, 44], [32, 52], 'aire'], dy: -3, bC: { el: [4, 3], ha: [9, -2], tip: [40, -2] }, bL: { el: [-3, 5], ha: [-7, 8] } },
  { lejos: [[28, 46], [31, 57], 'plano'], cerca: [[17, 45], [11, 52], 'punta'], dy: 0, bC: { el: [4, 3], ha: [9, -1], tip: [42, 4] }, bL: { el: [-4, 4], ha: [-9, 6] } },
  { lejos: [[24, 46], [21, 56], 'punta'], cerca: [[28, 43], [26, 50], 'aire'], dy: -1, bC: { el: [2, 5], ha: [6, 4], tip: [40, 18] }, bL: { el: [-1, 5], ha: [-2, 11] } },
  { lejos: [[19, 44], [13, 49], 'aire'], cerca: [[29, 44], [32, 52], 'aire'], dy: -3, bC: { el: [-3, 5], ha: [-7, 8], tip: [-4, 34] }, bL: { el: [4, 3], ha: [9, -2] } }];
const SKI_ESTOCADA = { cerca: [[27, 48], [30, 57], 'plano'], lejos: [[18, 48], [15, 56], 'punta'] };
const SKI_RODILLAS = { cerca: [[28, 56], [19, 57], 'atras'], lejos: [[26, 56], [17, 57], 'atras'], dy: 10 };
const SKI_TUMBA = { tumbado: true, brazoDelante: true };
const SKI_ANIM_LADO = {
  reposo: [{ capa: 0 }, { capa: 0.25 }, { capa: 0.5, dy: 1 }, { capa: 0.75, dy: 1, ojos: 'parpadeo' }],
  andar: SKI_CAMINA.map((c, i) => ({ ...c, capa: i / 8, vuelo: 0.25 + 0.05 * Math.sin(i * Math.PI / 4), faldon: c.cerca[0][0] - 24 > 1 ? 2 : 0 })),
  correr: SKI_CORRE.map((c, i) => ({ ...c, capa: i / 6, vuelo: 0.75 + 0.15 * Math.sin(i * Math.PI / 3), hx: 2, ojos: 'alarma', faldon: 2,
    fx: i % 3 === 0 ? ['sudorL', 'polvo'] : ['sudorL'], polvo: [[c.lejos[1][0] - 6, 57]] })),
  tajo: [
    { ...SKI_ESTOCADA, capa: 0.1, dx: -1, hx: -1, bC: { el: [-5, -4], ha: [-8, -10], tip: [2, 2] }, ojos: 'sarcasmo' },
    { ...SKI_ESTOCADA, capa: 0.3, dx: 2, hx: 1, bC: { el: [5, 2], ha: [10, 5], tip: [50, 36] }, fx: ['arco'], ojos: 'alarma', vuelo: 0.3 },
    { ...SKI_ESTOCADA, capa: 0.5, dx: 2, bC: { el: [5, 4], ha: [8, 10], tip: [42, 56] }, fx: ['arco2'], vuelo: 0.4 },
    { ...SKI_ESTOCADA, capa: 0.7, dx: 1, bC: { el: [3, 6], ha: [5, 10], tip: [38, 55] }, vuelo: 0.2 },
    { capa: 0.9 }],
  guardia: [
    { capa: 0.2, brazoDelante: true, cerca: [[25, 48], [27, 57], 'plano'], bC: { el: [6, 4], ha: [10, 2], tip: [35, 2] }, bL: { el: [4, 4], ha: [7, 0] }, ojos: 'sarcasmo' },
    { capa: 0.45, brazoDelante: true, dx: -1, cerca: [[25, 48], [27, 57], 'plano'], bC: { el: [6, 4], ha: [10, 2], tip: [34, 2] }, bL: { el: [4, 4], ha: [7, 0] }, ojos: 'alarma', fx: ['chispa'], chispa: [33, 3], vuelo: -0.15 }],
  golpe: [
    { capa: 0.3, hx: -2, dx: -1, fx: ['impactoL'], ojos: 'alarma', bC: { el: [-2, 5], ha: [-5, 9], tip: [-6, 40] }, vuelo: -0.2 },
    { capa: 0.5, dx: -3, hx: -2, hy: 1, dy: 1, lejos: [[16, 48], [12, 57], 'plano'], ojos: 'dolor', fx: ['polvo'], polvo: [[24, 57], [16, 57]], vuelo: -0.3, bC: { el: [-1, 6], ha: [-1, 11], tip: [10, 56] } },
    { capa: 0.7, dx: -5, hx: -1, lejos: [[14, 48], [10, 57], 'plano'], cerca: [[21, 48], [19, 57], 'plano'], ojos: 'dolor', vuelo: -0.1 },
    { capa: 0.9, dx: -6, ojos: 'sarcasmo' }],
  caida: [
    { capa: 0.2, dy: 3, hx: 1, hy: 1, cerca: [[27, 49], [24, 57], 'plano'], lejos: [[25, 49], [20, 57], 'plano'], bC: { el: [2, 7], ha: [6, 11], tip: [40, 50] }, ojos: 'dolor' },
    { capa: 0.4, ...SKI_RODILLAS, hx: 2, hy: 1, bC: { el: [3, 6], ha: [7, 9], tip: [42, 57] }, ojos: 'dolor' },
    { capa: 0.6, ...SKI_TUMBA, alza: 4, bC: { el: [3, -8], ha: [5, -16], tip: [12, -24] }, bL: { el: [2, -7], ha: [3, -15] }, ojos: 'alarma', fx: ['polvo'], polvo: [[40, 57]] },
    { capa: 0.8, ...SKI_TUMBA, bC: { el: [4, -8], ha: [6, -15], tip: [14, -24] }, bL: { el: [3, -7], ha: [4, -14] }, ojos: 'dolor', fx: ['polvo'], polvo: [[6, 57], [44, 57]] }],
  arrastrarse: [
    { capa: 0.0, ...SKI_TUMBA, cerca: [[29, 46], [25, 54], 'aire'], lejos: [[22, 48], [21, 57], 'punta'], bC: { el: [7, -3], ha: [13, -13] }, bL: { el: [5, -2], ha: [6, -8] }, ojos: 'sarcasmo' },
    { capa: 0.25, ...SKI_TUMBA, avance: 1, cerca: [[27, 47], [24, 56], 'aire'], lejos: [[23, 48], [22, 57], 'punta'], bC: { el: [8, -1], ha: [13, -8] }, bL: { el: [5, -4], ha: [6, -11] }, ojos: 'sarcasmo' },
    { capa: 0.5, ...SKI_TUMBA, avance: 2, lejos: [[29, 46], [25, 54], 'aire'], cerca: [[22, 48], [21, 57], 'punta'], bC: { el: [8, 2], ha: [12, -3] }, bL: { el: [5, -8], ha: [7, -16] }, ojos: 'parpadeo' },
    { capa: 0.75, ...SKI_TUMBA, avance: 3, lejos: [[27, 47], [24, 56], 'aire'], cerca: [[23, 48], [22, 57], 'punta'], bC: { el: [8, 0], ha: [13, -7] }, bL: { el: [6, -5], ha: [7, -12] }, ojos: 'sarcasmo', fx: ['polvo'], polvo: [[50, 57]] }],
  levantarse: [
    { capa: 0.2, ...SKI_TUMBA, alza: 3, bC: { el: [5, 2], ha: [11, 3] }, bL: { el: [5, 3], ha: [11, 4] }, cerca: [[28, 48], [25, 56], 'aire'], ojos: 'sarcasmo' },
    { capa: 0.4, ...SKI_RODILLAS, hx: 1, bC: { el: [3, 6], ha: [7, 9], tip: [42, 57] }, ojos: 'sarcasmo' },
    { capa: 0.6, dy: 3, hx: 1, cerca: [[27, 49], [24, 57], 'plano'], lejos: [[25, 49], [20, 57], 'plano'], bC: { el: [2, 7], ha: [6, 11], tip: [38, 56] } }],
  eter: [{ eter: 0 }, { eter: 1, ojos: 'alarma' }, { eter: 2, ojos: 'dolor' }, { eter: 3, ojos: 'dolor' }, { eter: 4, ojos: 'brillo' }, { eter: 5, ojos: 'brillo' }, { eter: 6 }, { eter: 7, ojos: 'sarcasmo' }],
};
const SKI_ANIM_T_LADO = { reposo: 0.4, andar: 0.11, correr: 0.08, tajo: 0.09, guardia: 0.3, golpe: 0.12, caida: 0.16, arrastrarse: 0.3, levantarse: 0.28, eter: 0.32 };
/* desplazamiento por cuadro (px de dibujo) para que el motor mueva al personaje sin que patine */
const SKI_AVANCE = { andar: 3.25, correr: 6.5, arrastrarse: 0.75, golpe: 0 };
const SKI_ANIM_ESPALDA = {
  reposo: [{ capa: 0 }, { capa: 0.5, bob: 1 }],
  alejarse: [{ capa: 0, bob: 0 }, { capa: 1 / 6, bob: 1 }, { capa: 2 / 6, bob: -1, dx: 1, pI: { dy: -3 } }, { capa: 3 / 6, bob: 0 }, { capa: 4 / 6, bob: 1 }, { capa: 5 / 6, bob: -1, dx: -1, pD: { dy: -3 } }] };
const SKI_ANIM_T_ESPALDA = { reposo: 0.5, alejarse: 0.14 };

/* efectos que solo usa la vista de lado */
{ const fx0 = skiFx;
  skiFx = function (g, fx, o) { fx0(g, (fx || []).filter(f => !['arco', 'arco2', 'impactoL', 'sudorL'].includes(f)), o);
    const dx = o.dx || 0;
    for (const f of fx || []) {
      if (f === 'arco' || f === 'arco2') { const cx = 23 + dx, cy = 25, [a0, a1, r0] = f === 'arco' ? [-2.0, 0.45, 23] : [0.2, 1.1, 24];
        for (let a = a0; a <= a1; a += 0.04) for (let r = r0; r <= r0 + 3; r++) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r);
          if (skiGet(g, x, y) === '.') skiSet(g, x, y, r === r0 + 3 ? (f === 'arco' ? 'W' : 's') : (x + y) % 4 === 0 ? 'O' : f === 'arco' ? 'S' : 's'); } }
      if (f === 'impactoL') skiPut(g, 30 + dx, 22, ['...Z...', '.Z.W.Z.', '..WGW..', 'ZWGGGWZ', '..WGW..', '.Z.W.Z.', '...Z...']);
      if (f === 'sudorL') skiPut(g, 11 + dx, 3, ['.c', 'cc', 'cZ', '.c']);
    } }; }

/* ---------- la ficha completa y su API */
SKI.ANIM = { frente: SKI_ANIM_FRENTE, lado: SKI_ANIM_LADO, espalda: SKI_ANIM_ESPALDA };
SKI.ANIM_T = { frente: SKI_ANIM_T_FRENTE, lado: SKI_ANIM_T_LADO, espalda: SKI_ANIM_T_ESPALDA };
SKI.AVANCE = SKI_AVANCE;
SKI.OJOS = Object.keys(SKI_OJOS);
SKI.PIES = [SKI_OX + 22, SKI_OY + 60];   // columna del centro y fila del suelo dentro de la cuadrícula
/* SKI.frame({ vista: 'lado' | 'frente' | 'espalda', anim, i, t, expr, dir, ...opciones sueltas })
   · anim + i (o t en segundos) eligen el cuadro de SKI.ANIM[vista][anim]; expr sobrescribe los ojos;
   · dir: -1 = mirando a la izquierda (espejo de la vista de lado); también vale espejo: true;
   · sin anim, las opciones se pasan tal cual (las de cada vista están arriba). Devuelve filas de caracteres. */
SKI.frame = function (o = {}) {
  const vista = o.vista || 'lado'; let op = o;
  if (o.anim) { const L = SKI.ANIM[vista][o.anim], i = o.i !== undefined ? o.i : Math.floor((o.t || 0) / SKI.ANIM_T[vista][o.anim]);
    op = { ...L[((i % L.length) + L.length) % L.length], ...o }; delete op.anim; }
  if (o.expr) op = { ...op, ojos: o.expr };
  const g = vista === 'frente' ? SKI.frente(op) : vista === 'espalda' ? skiEspalda(op) : skiLado(op);
  if (o.dir === -1 || o.espejo) g.forEach(r => r.reverse());
  return g;
};
SKI.base = SKI.frame({ vista: 'lado' }).map(r => r.join(''));
if (typeof ELENCO !== 'undefined') ELENCO.ski = SKI;
