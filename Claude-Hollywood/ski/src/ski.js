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
       vista: 'tres4' (3/4 a 45°, LA PRINCIPAL, por defecto) | 'lado' | 'frente' | 'espalda'. Todas miran a la derecha.
       anim: nombre en SKI.ANIM[vista]; i = cuadro (se repite en bucle) o t = segundos (usa SKI.ANIM_T[vista][anim]).
       expr: ojos ('neutro' | 'sarcasmo' | 'alarma' | 'risa' | 'triste' | 'dolor' | 'brillo' | 'parpadeo').
       dir: -1 = mirando a la izquierda (espejo); también vale espejo: true.
       Sin anim, se pueden pasar las opciones sueltas de cada vista (ver ski34, ski34Tumbado, skiLado, SKI.frente, skiEspalda).
   · SKI.ANIM.tres4: reposo (4), andar (8), correr (6), tajo (5), guardia (2), golpe (4), eter (8),
       caida (4), arrastrarse (6), levantarse (3) — los tres últimos con la figura tumbada dibujada a mano.
     SKI.ANIM.lado: reposo, andar, correr, tajo, guardia, golpe, caida, arrastrarse, levantarse, eter.
     SKI.ANIM.frente: reposo, andar, tajo, guardia, golpe, huida, eter. SKI.ANIM.espalda: reposo (2), alejarse (6).
   · SKI.PIES = [columna, fila] del punto entre los pies, en el suelo, dentro de la cuadrícula: ahí se ancla.
   · SKI.AVANCE[vista][anim] = píxeles de dibujo que avanza por cuadro (3/4: andar 3,25 · correr 6,5 · arrastrarse 1,5):
       muévelo eso por cuadro, multiplicado por la escala y por dir, para que los pies no patinen.
       El golpe lo empuja hacia atrás dentro del propio cuadro (dx de 0 a −6).
   ===================================================================== */
const SKI_K = typeof PXK !== 'undefined' ? PXK : [30, 24, 28];
let SKI_W = 84, SKI_H = 80, SKI_OX = 26, SKI_OY = 12;
/* capítulo 4: la rejilla grande (132 × 112, con sitio para la espada estirada, la capa que sube y las piernas que cuelgan).
   skiGrande(fn) compone dentro de ella; el pie queda en la columna 72 y el suelo en la fila 94 */
function skiGrande(fn) { const p = [SKI_W, SKI_H, SKI_OX, SKI_OY]; SKI_W = 132; SKI_H = 112; SKI_OX = 50; SKI_OY = 34; try { return fn(); } finally { [SKI_W, SKI_H, SKI_OX, SKI_OY] = p; } }
const skiBlank = () => Array.from({ length: SKI_H }, () => Array(SKI_W).fill('.'));
function skiSet(g, x, y, c) { x += SKI_OX; y += SKI_OY; if (g[y] && g[y][x] !== undefined) g[y][x] = c; }
function skiGet(g, x, y) { x += SKI_OX; y += SKI_OY; return g[y] && g[y][x] !== undefined ? g[y][x] : '.'; }
function skiPut(g, x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') skiSet(g, x + i, y + j, c); })); }
function skiOutline(g) {   // mira los cuatro vecinos a mano: es lo que más se llama al recortar a SKI (la mitad de la carga del 12 ½)
  const o = g.map(r => r.slice()), hay = c => c !== undefined && c !== '.' && c !== 'K';
  for (let y = 0; y < SKI_H; y++) { const r = g[y], a = g[y - 1], b = g[y + 1]; for (let x = 0; x < SKI_W; x++) if (r[x] === '.' && (hay(r[x + 1]) || hay(r[x - 1]) || (b && hay(b[x])) || (a && hay(a[x])))) o[y][x] = 'K'; }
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
  /* capítulo 3: Ganga (acero sucio, óxido, el lazo rosa) y la arena que levanta */
  '@': [132, 126, 122], '#': [88, 82, 84], C: [104, 52, 32], '%': [160, 82, 40], '&': [214, 132, 66],   // acero sucio y óxido
  '~': [232, 112, 156], '^': [255, 178, 208], '<': [160, 56, 104],                                // lazo rosa
  '+': [240, 214, 160], '-': [206, 162, 104],                                                     // arena
  '|': [246, 240, 220], '!': [204, 194, 168], '$': [48, 36, 52], ':': [196, 178, 140],              // capítulo 4: papel, su sombra, tinta y cordel
  F: [255, 246, 222], I: [252, 226, 178],                                                        // capítulo 5: la máscara encendida (runas a 3)
};
/* el estilo del cuadro que se está componiendo (lo pone SKI.frame; null = el de siempre):
   { espada: 'normal' | 'ganga' | 'ninguna', doblez 0…1, lazo 0…1 (fase), viento (-1: el lazo vuela a la izquierda), manoD, indiceD, vaina } */
let skiEstilo = null;
const skiHash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
/* la mano de la espada (su derecha): el guante, o el éter que la cubre entera (manoD) o solo el índice (indiceD) */
const SKI_MANO_ETER = { lado: ['Eqe', 'EEe', 'eE.'], frente: ['eEqe', 'EEEe', '.uE.'] };
const SKI_MANO_INDICE = { lado: ['bBE', 'BBe', 'bb.'], frente: ['bBBb', 'eBBb', '.Eb.'] };
function skiMano(tipo, filas) { const E = skiEstilo; if (!E) return filas; if (E.manoD) return SKI_MANO_ETER[tipo]; if (E.indiceD) return SKI_MANO_INDICE[tipo]; return filas; }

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
function skiBrazo(g, sh, el, ha, der = false) {
  const pts = [...skiLinePts(...sh, ...el), ...skiLinePts(...el, ...ha).slice(1)], n = pts.length;
  pts.forEach(([x, y], i) => { const brac = i > n * 0.55 && i < n - 1;
    skiSet(g, x - 1, y, brac ? 'S' : 'J'); skiSet(g, x, y, brac ? (i % 2 ? 'W' : 's') : 'A'); skiSet(g, x + 1, y, brac ? 'S' : 'A'); skiSet(g, x + 2, y, brac ? 's' : 'a'); });
    skiPut(g, ha[0] - 1, ha[1], der ? skiMano('frente', ['bBBb', 'bBBb', '.bb.']) : ['bBBb', 'bBBb', '.bb.']);
}
function skiEspada(g, ha, tip, est = skiEstilo) {
  if (est && est.espada === 'ninguna') return null;
  if (est && est.espada === 'ganga') return skiGanga(g, ha, tip, est);
  const [hx, hy] = [ha[0] + 0.5, ha[1] + 1], L = Math.hypot(tip[0] - hx, tip[1] - hy), ux = (tip[0] - hx) / L, uy = (tip[1] - hy) / L, px = -uy, py = ux;
  const at = (d, s) => [Math.round(hx + ux * d + px * s), Math.round(hy + uy * d + py * s)];
  for (let d = 2; d <= L; d += 0.34) { const w = d > L - 3 ? 1 : 2;
    for (let s = -w; s <= w - 1; s += 0.5) { const [x, y] = at(d, s); skiSet(g, x, y, s <= -w + 0.4 ? 'W' : s >= w - 1 ? 't' : 'T'); } }
  for (let k = 6; k < L - 4; k += 3) { const [x, y] = at(k, -0.25); skiSet(g, x, y, 'O'); }
  for (let s = -3.5; s <= 3.5; s += 0.5) { const [x, y] = at(1.5, s); skiSet(g, x, y, Math.abs(s) > 3 ? 'y' : 'Y'); }
  for (let d = -3; d <= 0.5; d += 0.5) { const [x, y] = at(d, 0); skiSet(g, x, y, 'L'); }
  const [px0, py0] = at(-4, 0); skiSet(g, px0, py0, 'Y');
  return [Math.round(tip[0]), Math.round(tip[1])];
}
/* GANGA · la espada barata: acero sucio con manchas de óxido, torcida (un codo a media hoja), una mella en el filo,
   la guarda doblada, el puño de cuero gastado y un lazo rosa en el pomo que ondea (est.lazo = fase, est.viento = hacia dónde).
   est.doblez (0…1) la dobla más: la punta se va hacia el lado del lomo (hacia abajo si apunta adelante). */
function skiGanga(g, ha, tip, est = {}) {
  const [hx, hy] = [ha[0] + 0.5, ha[1] + 1], L = Math.max(4, Math.hypot(tip[0] - hx, tip[1] - hy)), ux = (tip[0] - hx) / L, uy = (tip[1] - hy) / L, px = -uy, py = ux;
  const D = Math.max(0, Math.min(1, est.doblez || 0));
  const on = est.onda || 0, onF = (est.ondaF || 0) * 2 * Math.PI, RC = 1 - (est.recta || 0);   /* capítulo 5 · recta: 0 = su curva, 1 = RECTA (más de 1, hacia el otro lado) */
  const bend = d => { const k = Math.max(0, d - 2) / Math.max(1, L - 2); return (L * (0.03 * k + (0.04 + 0.5 * D) * k * k) + (k > 0.5 ? 0.6 : 0)) * RC + (on ? Math.sin(onF + k * 3.6) * on * 3 * k : 0); };
  const at = (d, s) => { const b = d > 2 ? bend(d) : 0; return [Math.round(hx + ux * d + px * (s + b)), Math.round(hy + uy * d + py * (s + b))]; };
  const mella = L * 0.6;
  for (let d = 2; d <= L; d += 0.34) { const w = d > L - 3 ? 1 : 2;
    for (let s = -w; s <= w - 1; s += 0.5) { const filo = s <= -w + 0.4, lomo = s >= w - 1;
      if (Math.abs(d - mella) < 1.4 && s <= -w + 0.9) continue;                       // la mella
      const hh = skiHash(Math.round(d), Math.round(s * 2) + 7), [x, y] = at(d, s);
      let c = filo ? (hh < 0.28 ? '&' : 'S') : lomo ? (hh < 0.4 ? 'C' : '#') : (hh < 0.2 ? '%' : hh < 0.3 ? 'C' : hh > 0.85 ? 's' : '@');
      if (Math.abs(d - mella) < 2.2 && !filo && hh < 0.6) c = '%';
      skiSet(g, x, y, c); } }
  { const [x, y] = at(mella, -1.5); skiSet(g, x, y, 'C'); }
  /* la guarda, con un brazo doblado hacia la hoja */
  for (let s = -3.5; s <= 3.5; s += 0.5) { const [x, y] = at(1.5 + (s > 1.6 ? (s - 1.6) * 0.8 : 0), s); skiSet(g, x, y, Math.abs(s) > 3 ? 'C' : skiHash(s * 2, 3) < 0.3 ? '%' : 'y'); }
  for (let d = -3; d <= 0.5; d += 0.5) { const [x, y] = at(d, 0); skiSet(g, x, y, Math.round(d * 2) % 3 ? 'l' : 'L'); }
  const [px0, py0] = at(-4, 0); skiSet(g, px0, py0, 'y');
  /* el lazo: el nudo en el pomo y dos cintas que ondean con el viento */
  const [kx, ky] = [hx - ux * 4.5, hy - uy * 4.5], ph = (est.lazo || 0) * 2 * Math.PI, vx = est.viento ?? -1;
  skiSet(g, Math.round(kx + px), Math.round(ky + py), '^'); skiSet(g, Math.round(kx - px), Math.round(ky - py), '~'); skiSet(g, Math.round(kx), Math.round(ky), '<');
  for (const [j, Lt, a0] of [[0, 8, 0.35], [1, 6, -0.3]]) {
    let dx = vx * 0.85, dy = 1; if (est.agua !== undefined && est.agua !== null) { dx = vx * 0.55; dy = -1; } const n = Math.hypot(dx, dy); dx /= n; dy /= n;
    const ca = Math.cos(a0), sa = Math.sin(a0), tx = dx * ca - dy * sa, ty = dx * sa + dy * ca, nx = -ty, ny = tx;
    for (let k = 1; k <= Lt; k += 0.5) { const o = Math.sin(ph + k * 0.75 + j * 2.1) * (0.3 + 0.22 * k);
      const x = Math.round(kx + tx * k + nx * o), y = Math.round(ky + ty * k + ny * o);
      skiSet(g, x, y, k > Lt - 1 ? '<' : (Math.floor(k) + j) % 3 === 0 ? '^' : '~'); } }
  return at(L, 0);
}
/* la vaina (vacía si no hay espada): cuero con la boca de latón y la contera de plata; de la cadera hacia atrás y abajo */
function skiVaina(g, a = [14, 34], b = [-2, 47]) {
  skiMiembro(g, [a, b], ['P', 'l', 'p']);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  for (const k of [4, 9]) { const x = Math.round(a[0] + ux * k), y = Math.round(a[1] + uy * k); skiSet(g, x, y, 'p'); skiSet(g, x - 1, y, 'p'); }
  skiPut(g, a[0] - 1, a[1] - 2, ['.yY', 'yKY', 'YKy', 'Yy.']);
  skiPut(g, b[0] - 1, b[1] - 1, ['sS', 'SW', 's.']);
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
    const lay = (g, dx = 0, dy = 0) => skiStamp(out, skiMapaCont(g, skiOutline(skiShift(g, dx, dy))));
    lay(skiMap(skiCapaTras(o.capa || 0, o.abre || 0), 'frente', 'capa'), bx + (o.capaDx || 0), by);
    const pI = o.pI || {}, pD = o.pD || {};
    { const g = skiPierna(SKI_PIERNA_I, 16); if (skiEstilo && skiEstilo.piernaD) ski6Pierna(g, 15, 39, 24, 61, skiEstilo.piernaU); lay(skiMap(g, 'frente', 'piernaD', SKI_MAPA_PF[0]), pI.dx || 0, pI.dy || 0); }
    lay(skiMap(skiPierna(skiEstilo && skiEstilo.pieI ? SKI_PIERNA_D.slice(0, 14).concat(skiBotaEter(SKI_PIERNA_D.slice(14), skiEstilo.relieve)) : SKI_PIERNA_D, 23), 'frente', 'piernaI', SKI_MAPA_PF[1]), pD.dx || 0, pD.dy || 0);
    lay(skiMap(skiFaldon(o.faldon || 0), 'frente', 'faldon'), bx, by);
    lay(skiMap(skiTorso(), 'frente', 'torso'), bx, by);
    /* brazo libre (el de su izquierda, a la derecha del dibujo) */
    const posD = o.bD && o.bD !== 'idle', posI = o.bI && o.bI !== 'idle';
    if (!posD) { const g = skiBlank(); skiPut(g, 30, 25, SKI_BRAZO); skiMap(g, 'frente', 'brazoI', SKI_MAPA_BF[1]); if (o.eter) skiEter(g, o.eter, 0, 0); lay(g, bx, by + (o.bDdy || 0)); }
    { const g = skiBlank(); skiPut(g, 26, 35, SKI_BOLSA); const r = skiOutline(skiShift(g, bx, by)).map(row => row.map(c => c === 'K' ? 'w' : c)); skiStamp(out, r); }
    /* brazo de la espada */
    if (!posI) { const g = skiBlank(); skiEspadaReposo(g); lay(g, bx, by + (o.bIdy || 0)); const a = skiBlank(); skiPut(a, 10, 25, SKI_BRAZO); if (o.antebrazoD) ski6Antebrazo(a, [12, 27], [12, 35], o.antebrazoU);
      if (skiEstilo && (skiEstilo.manoD || skiEstilo.indiceD)) skiPut(a, 10, 35, skiEstilo.manoD ? ['.eEqe', '.EEEe', '.EEue', '..Ee.'] : ['.bBBb', '.eBBb', '.bBBb', '..bb.']);
      lay(skiMap(a, 'frente', 'brazoD', SKI_MAPA_BF[0]), bx, by + (o.bIdy || 0)); }
    lay(skiMap(skiCapaHombros(o.capa > 0.5 ? 1 : 0), 'frente', 'esclavina'), bx, by);
    if (skiMapa && skiMapa.garganta !== undefined) lay(skiGarganta('frente', o.hx || 0, o.hy || 0), bx, by);
    if (o.tapete) lay(ski6TapeteDetras('frente', o));   /* capítulo 6 */
    /* brazos en pose: salen de debajo de la esclavina y van por delante */
    if (posD) { const g = skiBlank(); skiBrazo(g, o.bD.sh, o.bD.el, o.bD.ha); skiMap(g, 'frente', 'brazoI', o.bD); if (o.bD.tip) skiEspada(g, o.bD.ha, o.bD.tip); lay(g, bx, by); }
    if (posI) { const g = skiBlank(); skiBrazo(g, o.bI.sh, o.bI.el, o.bI.ha, true); if (o.antebrazoD) ski6Antebrazo(g, o.bI.el, o.bI.ha, o.antebrazoU); skiMap(g, 'frente', 'brazoD', o.bI); if (o.bI.tip) skiEspada(g, o.bI.ha, o.bI.tip); lay(g, bx, by); }
    lay(skiMap(skiCabeza(o.ojos), 'frente', 'cabeza'), bx + (o.hx || 0), by + (o.hy || 0));
    if (o.tapete) { const g = skiBlank(); ski6Nudo(g, 22 + bx, 23 + by); lay(g); }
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
  atras: ['..bBs', 'bBBBS', 'BBBBs'] };   /* tumbado boca abajo o de rodillas: la espinilla va hacia atrás, el empeine en el suelo, la puntera detrás y el talón arriba */
/* la rodilla nunca dobla al revés: si queda detrás de la recta cadera → tobillo, pasa al otro lado (el muslo y la espinilla miden lo mismo) */
function skiRodillaBien(h, k, a) { const dx = a[0] - h[0], dy = a[1] - h[1], L2 = dx * dx + dy * dy || 1, c = (k[0] - h[0]) * dy - (k[1] - h[1]) * dx; if (c / Math.sqrt(L2) > -1.6) return k;
  return [Math.round(k[0] - 2 * c * dy / L2), Math.round(k[1] + 2 * c * dx / L2)]; }
/* capítulo 4 · el pie izquierdo, de éter (parche 'pieI'): la bota entera negra y lisa, con su brillo morado; relieve (0…1): las letras del sello, en bultos */
function skiBotaEter(rows, rel = 0) { const o = rows.map((r, j) => r.replace(/[Ss]/g, 'e').replace(/B/g, 'E').replace(/b/g, j === rows.length - 1 ? 'u' : 'E').split('')); let q = 0;
  o.forEach((r, j) => { q = 0; r.forEach((c, i) => { if (c !== 'E') return; q++; if (j === 1 && q === 2) r[i] = 'q'; else if (rel > 0 && j >= 1 && j < o.length - 1 && (i + j) % 2 === 0 && skiHash(i, j) < 0.35 + rel * 0.6) r[i] = rel >= 0.6 ? 'q' : 'e'; }); });
  return o.map(r => r.join('')); }
/* pierna de lado: cadera → rodilla → tobillo; cerca = más clara (con rodillera de plata), lejos = más oscura */
function skiPiernaLado(g, hip, knee, ank, pie = 'plano', cerca = true) {
  if (pie !== 'atras') knee = skiRodillaBien(hip, knee, ank);
  skiMiembro(g, [hip, knee], cerca ? ['g', 'D', 'D', 'd'] : ['d', 'd', 'f', 'f']);
  skiMiembro(g, [knee, ank], cerca ? ['g', 'D', 'd'] : ['d', 'f', 'f']);
  const B = SKI_BOTAS[pie] || SKI_BOTAS.plano, eterI = !cerca && skiEstilo && skiEstilo.pieI;
  skiPut(g, ank[0] - (pie === 'atras' ? 4 : 1), ank[1], cerca ? B : eterI ? skiBotaEter(B, skiEstilo.relieve) : B.map(r => r.replace(/B/g, 'b').replace(/S/g, 's')));
  skiPut(g, knee[0], knee[1] - 1, cerca ? ['sSs', 'SWS', 'sSs'] : ['sss', 'sSs', 'sss']);
  if (cerca && skiEstilo && skiEstilo.piernaD) ski6Pierna(g, Math.round(Math.min(hip[0], knee[0], ank[0])) - 4, Math.round(Math.min(hip[1], knee[1], ank[1])) - 2, Math.round(Math.max(hip[0], knee[0], ank[0])) + 6, Math.round(Math.max(hip[1], knee[1], ank[1])) + 4, skiEstilo.piernaU);   /* capítulo 7 */
}
/* brazo de lado: hombro → codo → mano; manga, brazal de plata con filigrana, guante; hombrera en el cercano */
function skiBrazoLado(g, sh, el, ha, cerca = true) {
  skiMiembro(g, [sh, el], cerca ? ['J', 'A', 'a'] : ['A', 'a', 'a']);
  const m = [el[0] + (ha[0] - el[0]) * 0.4, el[1] + (ha[1] - el[1]) * 0.4];
  skiMiembro(g, [el, m], cerca ? ['J', 'A', 'a'] : ['A', 'a', 'a']);
  const L = Math.hypot(ha[0] - m[0], ha[1] - m[1]); let i = 0;
  for (let t = 0; t <= L; t += 1, i++) { const p = [m[0] + (ha[0] - m[0]) * t / L, m[1] + (ha[1] - m[1]) * t / L];
    skiMiembro(g, [p, p], cerca ? (i % 2 ? ['s', 'S', 'S'] : ['S', 'W', 's']) : ['s', 'S', 's']); }
  skiPut(g, Math.round(ha[0]) - 1, Math.round(ha[1]), cerca ? skiMano('lado', ['bBb', 'BBb', 'bb.']) : ['bbb', 'bbb', 'bb.']);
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
  const out = skiBlank(), bx = o.dx || 0, by = o.dy || 0, lay = (g, dx = 0, dy = 0, ring) => { let r = skiMapaCont(g, skiOutline(skiShift(g, dx, dy)));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const X = bx, hip = [22 + X, 37 + by], shC = [21 + X, 25 + by], shL = [19 + X, 25 + by];
  const lej = o.lejos || [[20, 48], [19, 57], 'plano'], cer = o.cerca || [[25, 48], [25, 57], 'plano'];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], abs = p => [p[0] + X, p[1]];
  const bC = o.bC || { el: [2, 6], ha: [4, 11], tip: [37, 57] }, bL = o.bL || { el: [-1, 6], ha: [-1, 11] };
  { const g = skiCapaLado(o.capa || 0, o.vuelo || 0, 19 + X, 21 + by, by > 3 ? by + 1 : 0); if (skiMapa) lay(skiMap(skiShift(g, -X, -by), 'lado', 'capa'), X, by); else lay(g); }
  { const g = skiBlank(); if (o.espadaL) skiEspada(g, add(shL, bL.ha), [bL.tip[0] + X, bL.tip[1]]); skiBrazoLado(g, shL, add(shL, bL.el), add(shL, bL.ha), false); lay(skiMap(g, 'lado', 'brazoI', skiMapa && { sh: shL, el: add(shL, bL.el), ha: add(shL, bL.ha) })); }
  { const g = skiBlank(); skiPiernaLado(g, [hip[0] - 1, hip[1]], abs(lej[0]), abs(lej[1]), lej[2], false); lay(skiMap(g, 'lado', 'piernaI', skiMapa && { hip, knee: abs(lej[0]), ank: abs(lej[1]) })); }
  { const g = skiBlank(); skiPiernaLado(g, [hip[0] + 1, hip[1]], abs(cer[0]), abs(cer[1]), cer[2], true); lay(skiMap(g, 'lado', 'piernaD', skiMapa && { hip, knee: abs(cer[0]), ank: abs(cer[1]) })); }
  if (o.tapete) lay(ski6TapeteDetras('lado', o));   /* capítulo 6 */
  lay(skiMap(skiFaldonLado(o.capa || 0, o.faldon || 0, o.vuelo || 0), 'lado', 'faldon'), X, by);
  lay(skiMap(skiTorsoLado(), 'lado', 'torso'), X, by);
  { const g = skiBlank(); skiPut(g, 18, 35, SKI_BOLSA); lay(g, X, by, 'w'); }
  lay(skiMap(skiEsclavinaLado(o.capa || 0), 'lado', 'esclavina'), X, by);
  if (skiMapa && skiMapa.garganta !== undefined) lay(skiGarganta('lado', o.hx || 0, o.hy || 0), X, by);
  const brazoC = () => { const g = skiBlank(), ha = add(shC, bC.ha); skiBrazoLado(g, shC, add(shC, bC.el), ha, true); if (o.antebrazoD) ski6Antebrazo(g, add(shC, bC.el), ha, o.antebrazoU); skiMap(g, 'lado', 'brazoD', skiMapa && { sh: shC, el: add(shC, bC.el), ha });
    if (o.eter) { const el = add(shC, bC.el); skiEter(g, o.eter, 0, 0, Math.round(el[0] + (ha[0] - el[0]) * 0.72), Math.round(el[1] + (ha[1] - el[1]) * 0.72)); }
    if (!o.espadaL && bC.tip) skiEspada(g, ha, [bC.tip[0] + X, bC.tip[1]]); lay(g); };
  if (!o.brazoDelante) brazoC();
  lay(skiMap(skiCabezaLado(o.ojos), 'lado', 'cabeza'), X + (o.hx || 0), by + (o.hy || 0));
  if (o.tapete) { const g = skiBlank(); ski6Nudo(g, 25 + X + (o.hx || 0), 21 + by); lay(g); }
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
  const out = skiBlank(), bx = o.dx || 0, by = o.bob || 0, lay = (g, dx = 0, dy = 0, ring) => { let r = skiMapaCont(g, skiOutline(skiShift(g, dx, dy)));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const pI = o.pI || {}, pD = o.pD || {};
  lay(skiMap(skiPierna(SKI_PIERNA_ESP(SKI_PIERNA_I), 16), 'espalda', 'piernaI', SKI_MAPA_PF[0]), pI.dx || 0, pI.dy || 0);
  { const g = skiPierna(SKI_PIERNA_ESP(SKI_PIERNA_D), 23); if (skiEstilo && skiEstilo.piernaD) ski6Pierna(g, 22, 39, 31, 61, skiEstilo.piernaU); lay(skiMap(g, 'espalda', 'piernaD', SKI_MAPA_PF[1]), pD.dx || 0, pD.dy || 0); }
  { const g = skiBlank(); skiEspada(g, [33, 37], [41, 60]); lay(g, bx, by); }
  { const g = skiBlank(); skiPut(g, 4, 36, SKI_BOLSA); lay(g, bx, by, 'w'); }
  const capa = skiCapaTras(o.capa || 0, 0, 6);
  for (let y = 21; y <= 60; y++) for (let x = 0; x < SKI_W; x++) { const c = capa[y + SKI_OY] && capa[y + SKI_OY][x]; if (c === 'o') capa[y + SKI_OY][x] = (x - SKI_OX) % 4 === 0 ? 'h' : 'H'; }
  lay(skiMap(capa, 'espalda', 'capa'), bx, by);
  { const g = skiBlank(); for (let y = 19; y <= 28; y++) { const x0 = Math.max(10, 16 - (y - 19) * 2), x1 = Math.min(35, 29 + (y - 19) * 2);
      for (let x = x0; x <= x1; x++) skiSet(g, x, y, x === x0 ? 'J' : x - x0 <= 2 ? 'j' : x === 18 || x === 27 || x1 - x <= 1 ? 'h' : 'H'); }
    for (const x of [10, 12, 15, 17, 20, 25, 28, 30, 33, 35]) skiSet(g, x, 29, 'H'); lay(skiMap(g, 'espalda', 'esclavina'), bx, by); }
  if (o.tapete) lay(ski6TapeteDetras('espalda', o));   /* capítulo 6 */
  if (o.manos) { const g = skiBlank(); for (const [x, y] of o.manos) { skiPut(g, x - 1, y, ['bBb', 'BBb', 'sSs', 'AAa', 'AAa']); const sx = x < 22 ? 10 : 33, n = Math.max(1, 26 - (y + 5)); for (let k = y + 5; k <= 26; k++) skiPut(g, Math.round(x + (sx - x) * (k - y - 5) / n) - 1, k, ['AAa']); } lay(g, bx, by); }
  lay(skiMap(skiCapuchaEspalda(), 'espalda', 'cabeza'), bx, by);
  if (o.asoma) { const g = skiBlank(); ski6Asoma(g, o.ojos); lay(g, bx, by); }   /* capítulo 6: mira por encima del hombro */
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

/* =====================================================================
   VISTA 3/4 (45°, mirando a la derecha; la izquierda es su espejo) · LA PRINCIPAL
   Cabeza, torso y esclavina dibujados a mano en 3/4; piernas, brazos, capa y faldón procedurales.
   El brazo cercano (su derecha) lleva la espada, la hombrera y el brazal; el lejano asoma a la derecha.
   Tumbado, arrastrarse y levantarse: figura tumbada dibujada a mano (no es la de pie girada).
   ===================================================================== */
const SKI_CAPUCHA_34 = { 0: [17, 21], 1: [15, 24], 2: [14, 26], 3: [13, 28], 4: [12, 29], 5: [12, 30], 6: [11, 31], 7: [11, 32], 8: [11, 32], 9: [11, 32], 10: [11, 32],
  11: [11, 32], 12: [11, 32], 13: [11, 32], 14: [11, 32], 15: [11, 32], 16: [11, 32], 17: [11, 32], 18: [12, 31], 19: [12, 30], 20: [13, 29], 21: [14, 28] };
const SKI_MASCARA_34 = { 8: [22, 27], 9: [20, 29], 10: [19, 30], 11: [19, 30], 12: [19, 30], 13: [19, 30], 14: [19, 30], 15: [19, 30], 16: [19, 30],
  17: [20, 30], 18: [21, 30], 19: [22, 29], 20: [23, 28] };
/* (ya no se usa en 3/4: los dos ojos son iguales) ojo estrecho de 3 px */
const SKI_OJOS_LEJOS = {
  neutro: ['MRM', 'RGR', 'ROR', 'MRM'], sarcasmo: ['MMM', 'nnn', 'ROR', 'MRM'], alarma: ['zRz', 'RGR', 'RGR', 'ROR', 'zRz'],
  risa: ['MMM', 'MOM', 'OMO', 'MMM'], triste: ['MMM', 'MrM', 'rRr', 'MrM'], parpadeo: ['MMM', 'MMM', 'RRR', 'MMM'],
  dolor: ['MMM', 'ROz', 'zOR', 'MMM'], brillo: ['zOz', 'OGO', 'OGO', 'zOz'] };
function ski34Cabeza(ojos = 'neutro') {
  const g = skiBlank();
  for (const y in SKI_CAPUCHA_34) { const [x0, x1] = SKI_CAPUCHA_34[y], yy = +y;
    for (let x = x0; x <= x1; x++) { let c = x - x0 <= 2 ? 'j' : x1 - x <= 1 || yy >= 19 ? 'h' : 'H';
      if (yy <= 3 && x < 24) c = 'j'; if (x === x0 && yy >= 1) c = 'J'; if (yy === 0) c = 'J'; skiSet(g, x, yy, c); } }
  skiLinePts(18, 2, 14, 14).forEach(([x, y]) => skiSet(g, x, y, 'h')); skiLinePts(22, 1, 17, 7).forEach(([x, y]) => skiSet(g, x, y, 'h'));
  const inM = (x, y) => { const r = SKI_MASCARA_34[y]; return r && x >= r[0] && x <= r[1]; };
  for (let y = 6; y <= 22; y++) for (let x = 16; x <= 34; x++) if (!inM(x, y) &&
    [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([a, b]) => inM(x + a, y + b))) skiSet(g, x, y, 'K');
  for (let y = 6; y <= 22; y++) for (let x = 15; x <= 33; x++) if (!inM(x, y) && skiGet(g, x, y) !== 'K' && skiGet(g, x, y) !== '.' &&
    [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => skiGet(g, x + a, y + b) === 'K')) skiSet(g, x, y, 'h');
  for (const y in SKI_MASCARA_34) { const [x0, x1] = SKI_MASCARA_34[y], yy = +y;
    for (let x = x0; x <= x1; x++) skiSet(g, x, yy, x1 - x <= 0 ? 'm' : yy >= 18 || x1 - x <= 1 && yy >= 15 ? 'm' : 'M'); }
  for (const [x, y] of [[28, 9], [29, 10], [28, 15], [27, 16], [27, 17]]) skiSet(g, x, y, 'E');
  /* los dos ojos iguales y redondos, como de frente (2 px entre ellos; el lejano junto al borde lejano) */
  const E = (SKI_OJOS[ojos] || SKI_OJOS.neutro).map(r => r.replace(/K/g, 'n'));
  skiPut(g, 20, 11 - (E.length - 4), E); skiPut(g, 26, 11 - (E.length - 4), E);
  return g;
}
/* torso en 3/4: túnica más estrecha (≈2/3), la X de las correas un poco escorzada, cinto y bolsita */
function ski34Torso() {
  const g = skiBlank();
  for (let y = 21; y <= 32; y++) { const x0 = y < 23 ? 19 : 17, x1 = y < 23 ? 26 : 28;
    for (let x = x0; x <= x1; x++) skiSet(g, x, y, x === 17 ? 'J' : x <= 19 ? 'A' : x >= 27 ? 'Q' : 'N'); }
  for (const [a, b] of [[[20, 22], [27, 31]], [[26, 22], [20, 31]]]) skiLinePts(a[0], a[1], b[0], b[1]).forEach(([x, y]) => { skiSet(g, x, y, 'L'); skiSet(g, x, y + 1, 'l'); });
  skiPut(g, 22, 25, ['SW', 'sS']);
  for (let x = 17; x <= 28; x++) { skiSet(g, x, 33, 'A'); skiSet(g, x, 34, 'a'); }
  skiPut(g, 23, 33, ['SWS', 'sSs']);
  skiPut(g, 19, 35, ['.ll.', 'PPPp', 'PSPp', 'PPpp', '.pp.']);
  return g;
}
/* esclavina en 3/4: el hombro cercano grande (con la filigrana), el lejano escorzado; abierta en medio */
function ski34Esclavina(ph = 0) {
  const g = skiBlank(), N = { 19: [14, 20], 20: [12, 20], 21: [11, 20], 22: [11, 20], 23: [11, 20], 24: [11, 20], 25: [11, 19], 26: [12, 19], 27: [12, 18] },
    F = { 19: [27, 30], 20: [27, 31], 21: [27, 32], 22: [27, 32], 23: [27, 32], 24: [28, 32], 25: [28, 32], 26: [29, 31] };
  for (const y in N) { const [x0, x1] = N[y]; for (let x = x0; x <= x1; x++) { let c = x - x0 <= 1 ? 'j' : x === 14 || x === 17 ? 'h' : 'H';
    if (x === x0) c = 'J'; if (x === x1 && +y >= 21) c = 'o'; skiSet(g, x, +y, c); } }
  for (const y in F) { const [x0, x1] = F[y]; for (let x = x0; x <= x1; x++) skiSet(g, x, +y, x === x0 ? 'o' : x === 30 || x === x1 ? 'h' : 'H'); }
  for (const x of [12, 14, 16, 18]) skiSet(g, x + (ph > 0.5 && x < 15 ? -1 : 0), 28, x === 12 ? 'J' : 'H');
  skiPut(g, 13, 20, ['.sS', 'sSs', 'SsS']); skiPut(g, 29, 20, ['S', 'W']);
  return g;
}
/* capa larga en 3/4: cae detrás y hacia el lado lejano; vuelo la levanta hacia atrás (izquierda) */
function ski34Capa(ph = 0, vuelo = 0, corta = 0) {
  const g = skiBlank(), teeth = [0, 2, 5, 1, 3, 0, 4, 2, 6, 1, 0, 3, 5, 1];
  for (let y = 21; y <= 58; y++) {
    const k = (y - 21) / 37, tr = Math.round(Math.max(0, vuelo) * 15 * Math.pow(k, 1.2)) - Math.round(Math.min(0, vuelo) * 6 * k),
      wave = Math.round((1.8 + Math.abs(vuelo) * 2) * Math.pow(k, 1.3) * Math.sin(ph * 2 * Math.PI + y * 0.33));
    const yy = y - Math.round(Math.max(0, vuelo) * 9 * Math.pow(k, 2));
    const x0 = Math.round(12 - 4 * k) - tr + wave, x1 = Math.round(31 + 2 * k) - Math.round(tr * 0.5) + Math.round(wave * 0.5);
    for (let x = x0; x <= x1; x++) {
      const t = teeth[((x - wave + Math.round(ph * 5)) % teeth.length + teeth.length) % teeth.length];
      if (y > 57 - t - corta) continue;
      const fx = ((x - x0 - Math.round(1.5 * Math.sin(y * 0.22 + ph * 6.28))) % 4 + 4) % 4;
      let c = x >= 17 - tr && x <= 27 - tr ? 'o' : fx === 0 ? 'h' : fx === 1 && x < 20 ? 'j' : 'H';
      if (x === x0) c = 'J'; if (x === x1) c = 'h'; if (y >= 56 - t - corta) c = 'h';
      skiSet(g, x, yy, c);
    }
  }
  return g;
}
/* capítulo 4 · la capa bajo el agua: flota abierta y ondea despacio (ag = fase 0…1); sube (0…1) la da la vuelta hacia arriba,
   como un paracaídas detrás de la cabeza (al hundirse) */
function ski34CapaAgua(ph = 0, ag = 0, sube = 0, corta = 0) {
  const g = skiBlank(), teeth = [0, 2, 5, 1, 3, 0, 4, 2, 6, 1, 0, 3, 5, 1], w2 = ag * 2 * Math.PI, fy = (1 - 1.72 * sube) * (1 - 0.1 * (1 - sube));
  for (let y = 21; y <= 58; y++) {
    const k = (y - 21) / 37, wave = Math.round(3.2 * Math.pow(k, 1.1) * Math.sin(w2 + y * 0.2)), wave2 = Math.round(2.2 * k * Math.sin(w2 + y * 0.13 + 1.7));
    const yy = Math.round(21 + (y - 21) * fy), an = 1 + (0.22 + 0.5 * sube) * k;
    const x0 = Math.round(21.5 - (9.5 + 4 * k) * an) + wave - Math.round(4 * sube * k), x1 = Math.round(21.5 + (9.5 + 2 * k) * an * (1 - 0.2 * sube)) + wave2 - Math.round(3 * sube * k);
    for (let x = x0; x <= x1; x++) {
      const t = teeth[((x - wave + Math.round(ag * 5)) % teeth.length + teeth.length) % teeth.length];
      if (y > 57 - t - corta) continue;
      const fx = ((x - x0 - Math.round(1.5 * Math.sin(y * 0.22 + w2))) % 4 + 4) % 4;
      let c = x >= x0 + 6 && x <= x1 - 5 ? (fx === 0 ? 'h' : 'o') : fx === 0 ? 'h' : fx === 1 && x < 20 ? 'j' : 'H';
      if (x === x0) c = 'J'; if (x === x1) c = 'h'; if (y >= 56 - t - corta) c = sube > 0.4 ? 'j' : 'h';
      skiSet(g, x, yy, c);
    }
  }
  return g;
}
/* los mofletes: aguanta el aire y la capucha se le hincha a los lados */
function ski34Mofletes() { const g = skiBlank();
  for (let y = 7; y <= 20; y++) { const q = Math.sqrt(Math.max(0, 1 - Math.pow((y - 14) / 7.5, 2))), x0 = Math.round(11 - 3.2 * q), x1 = Math.round(32 + 3.2 * q);
    for (let x = x0; x <= x1; x++) skiSet(g, x, y, x === x0 ? 'J' : x - x0 <= 2 ? 'j' : x1 - x <= 1 ? 'h' : 'H'); }
  return g; }
/* la etiqueta del lote, colgada de la capucha por un cordel (ph la mece) */
function ski34Etiqueta(g, ph = 0) { const s = Math.round(Math.sin(ph * 2 * Math.PI)), x = 6 + s, y = 15;
  skiSet(g, 11, 11, ':'); skiSet(g, 10, 12, ':'); skiSet(g, 9 + (s > 0 ? 1 : 0), 13, ':'); skiSet(g, x + 2, 14, ':');
  skiPut(g, x, y, ['.|||.', '||:||', '|$|$|', '|$|$|', '||||!', '|$$|!', '!!!!!']); }
/* el papel que mira (en la mano lejana) */
function ski34Papel(g, ha) { skiPut(g, ha[0] - 1, ha[1] - 7, ['||||||.', '|$$$$|!', '||||||!', '|$$$||!', '||||||!', '|$$$$|!', '||||||!', '.!!!!!!']); }
/* Ganga envainada: de la boca de la vaina asoman la guarda torcida, el puño y el lazo */
function skiEnvainada(g, est) { const a = [14, 34], ux = 0.776, uy = -0.631, px = -uy, py = ux, at = (d, s) => [Math.round(a[0] + ux * d + px * s), Math.round(a[1] + uy * d + py * s)];
  for (let s = -3; s <= 3; s += 0.5) { const [x, y] = at(1, s); skiSet(g, x, y, Math.abs(s) > 2.4 ? 'C' : skiHash(s * 2, 3) < 0.3 ? '%' : 'y'); }
  for (let d = 2; d <= 5.5; d += 0.5) { const [x, y] = at(d, 0); skiSet(g, x, y, Math.round(d * 2) % 3 ? 'l' : 'L'); }
  const [kx, ky] = at(6.5, 0); skiSet(g, kx, ky, 'y'); skiSet(g, kx + 1, ky, '^'); skiSet(g, kx, ky - 1, '<');
  const ph = (est.lazo || 0) * 2 * Math.PI, up = est.agua !== undefined && est.agua !== null ? -1 : 1;
  for (const [j, Lt] of [[0, 6], [1, 4]]) for (let k = 1; k <= Lt; k++) { const o = Math.round(Math.sin(ph + k * 0.8 + j * 2.1) * (0.4 + 0.2 * k));
    skiSet(g, kx + 1 + j + o, ky + up * k, k === Lt ? '<' : (k + j) % 3 === 0 ? '^' : '~'); } }
/* faldón en 3/4: del cinto a medio muslo, abierto en el lado de delante */
function ski34Faldon(ph = 0, abre = 0) {
  const g = skiBlank(), hem = [45, 47, 46, 44, 46, 45, 43, 46, 44, 47, 45, 46, 44, 45];
  for (let y = 35; y <= 47; y++) for (let x = 16; x <= 29; x++) {
    if (y >= 38 && (x === 23 || x === 24)) continue;
    const w = Math.round(Math.sin(ph * 6.28 + x * 0.6) * (y - 35) / 12), h = hem[x - 16] + w;
    if (y > h) continue;
    let c = (x - 16) % 4 === 2 ? 'a' : 'A'; if (x === 16) c = 'J'; if (x === 29) c = 'a'; if ((x === 22 || x === 25) && y >= 38) c = 's';
    skiSet(g, x + (x >= 25 ? abre : 0), y, c);
  }
  return g;
}
/* compone un cuadro 3/4 de pie. o: capa, vuelo, dx, dy, hx, hy, cerca/lejos ([rodilla, tobillo, pie], absolutos),
   bC/bL ({el, ha} relativos al hombro; tip absoluto), brazoDelante, ojos, eter, abre (faldón), fx */
function ski34(o = {}) {
  const out = skiBlank(), X = o.dx || 0, by = o.dy || 0, lay = (g, dx = 0, dy = 0, ring) => { let r = skiMapaCont(g, skiOutline(skiShift(g, dx, dy)));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], abs = p => [p[0] + X, p[1]];
  const hs = o.hombros || 0, shC = [16 + X, 25 + by + hs + (o.hC || 0)], shL = [29 + X, 24 + by + hs + (o.hL || 0)], hC = [20 + X, 37 + by], hL = [25 + X, 36 + by];
  const cer = o.cerca || [[20, 48], [19, 57], 'plano'], lej = o.lejos || [[25, 47], [25, 56], 'plano'];
  const bC = o.bC || { el: [0, 6], ha: [1, 11], tip: [6, 60] }, bL = o.bL || { el: [1, 6], ha: [1, 11] };
  if (o.agua !== undefined || o.capaSube) lay(skiMap(ski34CapaAgua(o.capa || 0, o.agua || 0, o.capaSube || 0, by > 3 ? by : 0), 'tres4', 'capa'), X, by);
  else lay(skiMap(ski34Capa(o.capa || 0, o.vuelo || 0, by > 3 ? by : 0), 'tres4', 'capa'), X, by);
  { const g = skiBlank(); skiBrazoLado(g, shL, add(shL, bL.el), add(shL, bL.ha), false); skiMap(g, 'tres4', 'brazoI', skiMapa && { sh: shL, el: add(shL, bL.el), ha: add(shL, bL.ha) }); if (o.papel) ski34Papel(g, add(shL, bL.ha)); ski5Lejos(g, add(shL, bL.ha), add(shL, bL.el), o); lay(g); }
  out.manoI = add(shL, bL.ha); out.hombroC = shC;
  { const g = skiBlank(); skiPiernaLado(g, hL, abs(lej[0]), abs(lej[1]), lej[2], false); lay(skiMap(g, 'tres4', 'piernaI', skiMapa && { hip: hL, knee: abs(lej[0]), ank: abs(lej[1]) })); }
  { const g = skiBlank(); skiPiernaLado(g, hC, abs(cer[0]), abs(cer[1]), cer[2], true); lay(skiMap(g, 'tres4', 'piernaD', skiMapa && { hip: hC, knee: abs(cer[0]), ank: abs(cer[1]) })); }
  if (o.tapete) lay(ski6TapeteDetras('tres4', o));   /* capítulo 6: el tapete, de capa, por la espalda */
  lay(skiMap(ski34Faldon(o.capa || 0, o.abre || 0), 'tres4', 'faldon'), X, by);
  lay(skiMap(ski34Torso(), 'tres4', 'torso'), X, by);
  lay(skiMap(ski34Esclavina(o.capa || 0), 'tres4', 'esclavina'), X, by);
  if (skiMapa && skiMapa.garganta !== undefined) lay(skiGarganta('tres4', o.hx || 0, o.hy || 0), X, by);
  if (o.tapete) { const g = skiBlank(); for (let x = 12; x <= 31; x++) { if (x > 20 && x < 27) continue; skiSet(g, x, 19 + (x < 15 || x > 29 ? 1 : 0), (x % 3) ? '|' : '!'); if (x % 2 && x < 20) skiSet(g, x, 20 + (x < 15 ? 1 : 0), '!'); } lay(g, X, by + hs); }
  const brazo = () => { const g = skiBlank(), el = add(shC, bC.el), ha = add(shC, bC.ha);
    if (o.espadaClavada) skiEspada(g, o.espadaClavada.ha, o.espadaClavada.tip);
    else if (bC.tip !== null && !o.manosLibres) { const tip = bC.tip ? [bC.tip[0] + X, bC.tip[1]] : [ha[0] - 10, Math.min(60, ha[1] + 23)]; out.punta = skiEspada(g, ha, tip) || null; }
    out.mano = [ha[0], ha[1] + 1];
    skiBrazoLado(g, shC, el, ha, true); if (skiMapa) skiMap(g, 'tres4', 'brazoD', { sh: shC, el, ha }); ski5Cerca(g, ha, el, o);
    if (o.eter) skiEter(g, o.eter, 0, 0, Math.round(el[0] + (ha[0] - el[0]) * 0.72), Math.round(el[1] + (ha[1] - el[1]) * 0.72));
    if (o.antebrazoD) ski6Antebrazo(g, el, ha, o.antebrazoU); if (o.taza || (o.bolsa !== undefined && o.bolsa !== false)) ski6Cerca(g, ha, o);   /* capítulo 6 */
    lay(g); };
  const bolsa = () => { const g = skiBlank(); skiPut(g, 10, 36, SKI_BOLSA); lay(g, X, by, 'w'); };
  if (skiEstilo && skiEstilo.vaina) { const g = skiBlank(); skiVaina(g); if (skiEstilo.envainada) skiEnvainada(g, skiEstilo); lay(g, X, by); }
  if (!o.brazoDelante) { brazo(); bolsa(); }
  if (o.mofletes) lay(skiMap(ski34Mofletes(), 'tres4', 'cabeza'), X + (o.hx || 0), by + (o.hy || 0));
  lay(o.cabezaAtras ? skiMapaVuelta(skiMap(ski34Cabeza(o.ojos), 'tres4', 'cabeza')) : skiMap(ski34Cabeza(o.ojos), 'tres4', 'cabeza'), X + (o.hx || 0), by + (o.hy || 0));
  if (o.etiqueta) { const g = skiBlank(); ski34Etiqueta(g, o.capa || 0); lay(g, X + (o.hx || 0), by + (o.hy || 0)); }
  if (o.tapete) { const g = skiBlank(); ski6Nudo(g, 27 + X + Math.round((o.hx || 0) / 2), 21 + by + hs); lay(g); }
  if (o.brazoDelante) { bolsa(); brazo(); }
  skiFx(out, o.fx, o); ski5Fx(out, o);
  /* nada por debajo del suelo (la punta clavada, sentado) */
  if (!o.bajoSuelo) for (let y = SKI_OY + 62; y < SKI_H; y++) out[y].fill('.');
  return out;
}
/* ---------- tumbado boca abajo, dibujado a mano: la capa se arrastra detrás con nieve, la capucha cae hacia
   delante y tapa media máscara (los ojos asoman), los codos tiran por delante, la rodilla lejana avanza.
   o: alza (cuerpo levantado), bC/bL ({sh?, el, ha} absolutos), rodilla (rodilla lejana adelantada 0..1), capa, ojos, fx, dx */
const SKI_CABEZA_TUMBADA = [
  '......hhhhhhh........',
  '....hhHHjjjjjhh......',
  '..hhHjjjjjjjjjjHh....',
  '.hHjjjjjjjjjjjjjHh...',
  'hJjjjjjjjjjjjjjjjHh..',
  'hJjjjjjjjjjjjjjjjjHh.',
  'hJjjjjjjjjjjjjjjjjjhH',
  'hJjjjjjjjjjjjjjjjjhhh',
  'hHjjjjjjjjhhhhhhhhhhh',
  'hHjjjjjjjhKKKKKKKKKKK',
  '.hHjjjjjhKMRRMMMMRRMK',
  '.hHjjjjhhKRGORMMRGORK',
  '..hHjjjhhKROORMMROORK',
  '..hhhhhhhKMRRMMMMRRMK',
  '...hhhhhhKmMMMMMEMMmK',
  '.....hhhhKmmmmmmmmmmK',
  '.......hhhKKKKKKKKKK.'].map((r, y) => y >= 2 && y <= 8 ? r.replace(/j/g, (m, i) => i > 6 ? 'H' : 'j') : r);
function ski34Tumbado(o = {}) {
  const out = skiBlank(), X = o.dx || 0, A = o.alza || 0, C = o.cab || 0, lay = (g, ring) => { let r = skiMapaCont(g, skiOutline(skiShift(g, X, 0)));
    if (ring) r = r.map(row => row.map(c => c === 'K' ? ring : c)); skiStamp(out, r); };
  const ph = o.capa || 0, rod = o.rodilla || 0, teeth = [0, 2, 4, 1, 3, 0, 5, 2, 1, 3];
  const kL = [-5 + 10 * rod, 57 - Math.round(3 * rod) - (A ? 1 : 0)], aL = [-14 + 8 * rod, 57];
  /* brazo lejano (detrás de la cabeza; la mano asoma delante) */
  if (o.bL) { const g = skiBlank(); skiBrazoLado(g, [23, 48 - A], o.bL.el, o.bL.ha, false); lay(skiMap(g, 'tumbado', 'brazoI', { sh: [23, 48 - A], el: o.bL.el, ha: o.bL.ha })); }
  /* piernas: la lejana empuja (la rodilla viene hacia delante); la cercana, herida, se arrastra estirada y quieta */
  { const g = skiBlank(); skiPiernaLado(g, [4, 53 - A], kL, aL, 'atras', false); lay(skiMap(g, 'tumbado', 'piernaI', { hip: [4, 53 - A], knee: kL, ank: aL })); }
  { const g = skiBlank(); skiPiernaLado(g, [5, 54 - A], [-6, 57], [-15, 57], 'atras', true);
    if (o.herida !== false) { skiSet(g, -9, 56, 'x'); skiSet(g, -8, 56, 'X'); skiSet(g, -10, 57, 'x'); } lay(skiMap(g, 'tumbado', 'piernaD', { hip: [5, 54 - A], knee: [-6, 57], ank: [-15, 57] })); }
  /* cuerpo bajo la capa */
  { const g = skiBlank(); for (let x = 2; x <= 22; x++) for (let y = 49 - A + (x < 8 ? 2 : 0); y <= 58 - (A ? 1 : 0); y++) skiSet(g, x, y, y >= 57 - (A ? 1 : 0) ? 'a' : x % 5 === 0 ? 'a' : 'A');
    lay(skiMap(g, 'tumbado', 'cuerpo')); }
  /* la capa encima, arrastrándose con el bajo roto y cogiendo nieve; la rodilla adelantada la levanta */
  { const g = skiBlank();
    for (let x = -12; x <= 23; x++) { const k = (23 - x) / 35, joroba = rod * Math.max(0, 4 - Math.abs(x - kL[0] + 2) * 0.6);
      const top = Math.round(44 - A - C * 0.5 * (x > 14 ? 1 : 0) + k * 11 - joroba + Math.sin(ph * 6.28 + x * 0.4) * k), bot = x < 2 ? 59 : 57 - A;
      for (let y = top; y <= bot; y++) { const t = teeth[(y + Math.round(ph * 4)) % teeth.length]; if (x < -10 + t) continue;
        let c = y === top ? 'J' : y === top + 1 ? 'j' : ((x + Math.round(Math.sin(y * 0.5 + ph * 6.28))) % 4 + 4) % 4 === 0 ? 'h' : 'H';
        if (y >= bot - 1 || x < -8 + t) c = 'h';
        if (x < 4 && y === top && (x * 7 + 3) % 4 === 0) c = o.suelo === 'arena' ? '+' : 'Z'; if (x < -4 && y >= bot - 1 && (x + y) % 3 === 0) c = o.suelo === 'arena' ? '-' : 'Z';
        skiSet(g, x, y, c); } }
    skiPut(g, 13, 46 - A - Math.round(C / 2), ['.sS', 'sSs']); lay(skiMap(g, 'tumbado', 'capa')); }
  /* la rodilla que empuja asoma bajo la capa (rodillera), y la bolsa morada en la cadera */
  if (rod > 0.45) { const g = skiBlank(); skiPut(g, kL[0] - 1, 57, ['sSs', 'SWS']); lay(skiMapa && skiMapa.piernaI !== undefined ? skiMap(g, 'tumbado', 'piernaI', { hip: [4, 53 - A], knee: kL, ank: aL }) : g); }
  { const g = skiBlank(); skiPut(g, 10, 56 - A, ['VVv', 'VUv']); lay(g, 'w'); }
  /* la cabeza: delante de los hombros, la capucha caída sobre la máscara; se levanta un poco al tirar (cab) */
  { const g = skiBlank(); const rows = SKI_CABEZA_TUMBADA.map((r, y) => (o.ojos === 'parpadeo' || o.ojos === 'dolor') && y >= 10 && y <= 13 ? (y === 12 ? r.replace(/[GO]/g, 'R') : r.replace(/[RGO]/g, 'M')) : r)
      .map((r, y) => y === 0 ? r.replace(/h/g, 'J') : y === 1 ? r.replace(/^(\.*)hh/, '$1JJ') : r);
    skiPut(g, 21, 41 - A - C, rows); if (skiMapa && skiMapa.garganta !== undefined) { const q = skiBlank(), U = skiMapa.garganta; for (let y = 50; y <= 57; y++) for (let x = 19; x <= 31; x++) { const k = (32 - x) / 13 + (skiHash(x, y) - .5) * .1; skiSet(q, x, y - A, k > U ? 'K' : U < 1 && U - k < .12 ? ((x + y) % 2 ? 'q' : 'e') : y === 50 || x === 19 ? 'e' : (y === 54 && x % 4 === 1 || y === 56 && x > 22 && x < 26) ? 'q' : y >= 56 ? 'u' : 'E'); } q.eterM = true; lay(q); }
    lay(skiMap(g, 'tumbado', 'cabeza')); }
  /* brazo cercano, por delante (el brazal de plata pilla la luz) */
  if (o.bC) { const g = skiBlank(); if (o.bC.tip) skiEspada(g, o.bC.ha, o.bC.tip); skiBrazoLado(g, o.bC.sh || [20, 49 - A], o.bC.el, o.bC.ha, true); lay(skiMap(g, 'tumbado', 'brazoD', { sh: o.bC.sh || [20, 49 - A], el: o.bC.el, ha: o.bC.ha })); }
  skiFx(out, o.fx, { ...o, dx: X });
  return out;
}
/* SKI hecho una bola (rodar): la capa envuelve; la capucha, las botas y la espada giran con ang */
function ski34Bola(o = {}) {
  const out = skiBlank(), X = o.dx || 0, a = o.ang || 0, cx = 22, cy = 47, R = 12, lay = g => skiStamp(out, skiMapaCont(g, skiOutline(skiShift(g, X, 0))));
  const u = (t, r) => [Math.round(cx + Math.sin(t) * r), Math.round(cy - Math.cos(t) * r)];
  { const g = skiBlank(); const [sx, sy] = u(a + 1.9, 4), [tx, ty] = u(a + 1.9, 24); skiEspada(g, [sx, sy], [tx, ty]); lay(g); }
  { const g = skiBlank(); const [bx, by] = u(a + Math.PI, 11); skiPut(g, bx - 2, by - 1, ['BBBb', 'BBBb', 'bbb.']); const [kx, ky] = u(a + 2.6, 10); skiPut(g, kx - 1, ky - 1, ['sSs', 'SWS']); lay(skiMap(g, 'bola', 'botas')); }
  { const g = skiBlank();
    for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) { const d = Math.hypot(x - cx, y - cy); if (d > R) continue;
      const ang = Math.atan2(y - cy, x - cx), s = ((Math.round((x - cx) * Math.cos(a) + (y - cy) * Math.sin(a)) % 4) + 4) % 4;
      let c = s === 0 ? 'h' : 'H'; if (d > R - 1.2 && ang < -0.6 && ang > -2.8) c = 'J'; else if (d > R - 1.2) c = 'h'; else if (d > R - 2.5 && ang < -0.8 && ang > -2.6) c = 'j';
      skiSet(g, x, y, c); }
    lay(skiMap(g, 'bola', 'cuerpo')); }
  { const g = skiBlank(), [hx, hy] = u(a, 8);
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 38) skiSet(g, hx + x, hy + y, x * x + y * y > 28 && y < 0 ? 'J' : x < -2 ? 'j' : 'H');
    const [mx, my] = u(a, 11); skiPut(g, mx - 2, my - 2, ['.MM.', 'MRRM', 'MMMM', '.mm.']); lay(skiMap(g, 'bola', 'cabeza')); }
  skiFx(out, o.fx, { ...o, dx: X });
  return out;
}
/* SKI rodando como una croqueta (rodarDuna): tumbado a lo ancho de la pantalla, la cabeza a la derecha, girando sobre sí mismo.
   o.giro (0…1): 0 de frente, ¼ boca arriba (de perfil), ½ de espaldas, ¾ boca abajo. Se dibuja la vista de pie, se tumba 90° y se aplasta
   (no es redondo: es un rollo de capa). o.alza (rebote), o.dx, o.capa, o.ojos, o.fx */
function ski34Croqueta(o = {}) {
  const q = (((o.giro || 0) % 1) + 1) % 1, v = Math.floor(q * 4 + 0.5) % 4;
  const base = v === 0 ? SKI.frente({ capa: o.capa || 0, ojos: o.ojos }) : v === 2 ? skiEspalda({ capa: o.capa || 0 }) : skiLado({ capa: o.capa || 0, ojos: o.ojos, vuelo: 0.2 });
  if (v === 1) base.forEach(r => r.reverse());
  const M = new Map(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  base.forEach((r, y) => r.forEach((c, x) => { if (c === '.') return; const X = SKI_H - 1 - y, Y = x; M.set(X + ',' + Y, c);
    x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }));
  const s = o.aplasta ?? (v % 2 ? 0.62 : 0.5), mid = (y0 + y1) / 2, t0 = Math.round(mid - (mid - y0) * s), t1 = Math.round(mid + (y1 - mid) * s);
  const out = skiBlank(), dx = SKI_OX + 22 + (o.dx || 0) - Math.round((x0 + x1) / 2), dy = SKI_OY + 60 - (o.alza || 0) - t1;
  for (let X = x0; X <= x1; X++) for (let yt = t0; yt <= t1; yt++) { const c = M.get(X + ',' + Math.round(mid + (yt - mid) / s));
    if (c && out[yt + dy] && out[yt + dy][X + dx] !== undefined) out[yt + dy][X + dx] = c; }
  const res = skiOutline(out);
  skiFx(res, o.fx, o);
  return res;
}
/* nieve que levanta al arrastrarse; estelas de los cortes (o.arcos), estelas rectas (o.lineas), estrellas de mareo */
{ const fx1 = skiFx; skiFx = function (g, fx, o) { fx1(g, (fx || []).filter(f => f !== 'nieve'), o);
  const X = o.dx || 0;
  if ((fx || []).includes('nieve')) for (const [x, y] of o.nieve || []) skiPut(g, x + X, y, ['.Z.', 'ZcZ']);
  /* arco de elipse: {c, rx, ry, a0, a1, w, viejo}; delante (sen a > 0,2) pinta por encima del cuerpo */
  for (const A of o.arcos || []) { const [cx, cy] = A.c, w = A.w || 3, lo = Math.min(A.a0, A.a1), hi = Math.max(A.a0, A.a1);
    for (let a = lo; a <= hi; a += 0.025) { const k = (a - lo) / (hi - lo), punta = A.a1 > A.a0 ? k : 1 - k;
      for (let r = 0; r < w; r++) { if (r > w * (0.35 + 0.65 * punta)) continue;
        const x = Math.round(cx + X + (A.rx - r) * Math.cos(a)), y = Math.round(cy + (A.ry - r * A.ry / A.rx) * Math.sin(a)), cur = skiGet(g, x, y);
        if (cur !== '.' && !(Math.sin(a) > 0.2 && !A.atras)) continue;
        skiSet(g, x, y, r === 0 ? (A.viejo ? 'S' : 'W') : (Math.round(a * 40) % 6 === 0 && punta > 0.3 ? 'O' : A.viejo ? 's' : 'S')); } } }
  for (const [x0, y, x1] of o.lineas || []) for (let x = x0; x <= x1; x++) if (skiGet(g, x + X, y) === '.') skiSet(g, x + X, y, x > x1 - 3 ? 'W' : 'S');
  if ((fx || []).includes('estrellas')) { const f = o.estrellas || 0;
    for (let i = 0; i < 3; i++) { const a = f * 1.3 + i * 2.1, x = Math.round(22 + X + Math.cos(a) * 12), y = Math.round(2 + (o.dy || 0) + Math.sin(a) * 3);
      skiPut(g, x - 1, y - 1, i === 0 ? ['.G.', 'GZG', '.G.'] : ['.O.', 'OGO', '.O.']); } }
}; }

/* arena que levanta (capítulo 3): o.arena = [[x, y], …] */
{ const fx2 = skiFx; skiFx = function (g, fx, o) { fx2(g, (fx || []).filter(f => f !== 'arena'), o);
  if ((fx || []).includes('arena')) for (const [x, y] of o.arena || []) skiPut(g, x + (o.dx || 0), y, ['.++.', '+--+', '.+-.']); }; }

/* ---------- animaciones 3/4 */
const sh34 = (p, dx, dy) => [p[0] + dx, p[1] + dy];
/* posturas de combate: guardia (pie cercano atrás, lejano delante) y estocada (zancada larga) */
const G34 = { cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'] };
const L34 = { dy: 2, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'] };
/* la espada clavada en la nieve (empuñadura arriba, la punta enterrada), en coordenadas absolutas */
const ESP34 = { ha: [37, 38], tip: [41, 66] };
const SKI_ANIM_34 = {
  reposo: [{ capa: 0 }, { capa: 0.25 }, { capa: 0.5, dy: 1 }, { capa: 0.75, dy: 1, ojos: 'parpadeo' }],
  andar: SKI_CAMINA.map((c, i) => ({ capa: i / 8, dy: c.dy, vuelo: 0.18 + 0.05 * Math.sin(i * Math.PI / 4), abre: i % 4 === 0 ? 1 : 0,
    cerca: [sh34(c.cerca[0], -3, 0), sh34(c.cerca[1], -3, 0), c.cerca[2]], lejos: [sh34(c.lejos[0], 2, -1), sh34(c.lejos[1], 2, -1), c.lejos[2]],
    bC: { el: c.bC.el, ha: c.bC.ha }, bL: c.bL })),
  correr: SKI_CORRE.map((c, i) => ({ capa: i / 6, dy: c.dy, vuelo: 0.75 + 0.15 * Math.sin(i * Math.PI / 3), hx: 2, ojos: 'alarma', abre: 1,
    cerca: [sh34(c.cerca[0], -3, 0), sh34(c.cerca[1], -3, 0), c.cerca[2]], lejos: [sh34(c.lejos[0], 2, -1), sh34(c.lejos[1], 2, -1), c.lejos[2]],
    bC: { el: c.bC.el, ha: c.bC.ha, tip: [c.bC.tip[0] - 4, Math.min(60, c.bC.tip[1])] }, bL: c.bL,
    fx: i % 3 === 0 ? ['sudorL', 'polvo'] : ['sudorL'], polvo: [[c.lejos[1][0] - 6, 57]] })),
  tajo: [
    { capa: 0.1, dx: -1, hx: -1, cerca: [[18, 48], [15, 57], 'punta'], lejos: [[29, 47], [31, 56], 'plano'], bC: { el: [-4, -4], ha: [-6, -11], tip: [-2, 1] }, ojos: 'sarcasmo' },
    { capa: 0.3, dx: 2, hx: 1, cerca: [[18, 48], [15, 57], 'punta'], lejos: [[29, 47], [31, 56], 'plano'], bC: { el: [7, 1], ha: [13, 3], tip: [47, 34] }, brazoDelante: true, fx: ['arco'], ojos: 'alarma', vuelo: 0.3 },
    { capa: 0.5, dx: 2, cerca: [[18, 48], [15, 57], 'punta'], lejos: [[29, 47], [31, 56], 'plano'], bC: { el: [6, 5], ha: [10, 10], tip: [40, 57] }, brazoDelante: true, fx: ['arco2'], vuelo: 0.4 },
    { capa: 0.7, dx: 1, bC: { el: [3, 6], ha: [5, 11], tip: [26, 60] }, vuelo: 0.2 },
    { capa: 0.9 }],
  guardia: [
    { capa: 0.2, brazoDelante: true, bC: { el: [6, 3], ha: [10, 2], tip: [31, 0] }, bL: { el: [1, 3], ha: [-2, 1] }, ojos: 'sarcasmo' },
    { capa: 0.45, brazoDelante: true, dx: -1, bC: { el: [6, 3], ha: [10, 2], tip: [30, 0] }, bL: { el: [1, 3], ha: [-2, 1] }, ojos: 'alarma', fx: ['chispa'], chispa: [28, 2], vuelo: -0.2 }],
  golpe: [
    { capa: 0.3, hx: -2, dx: -1, fx: ['impactoL'], ojos: 'alarma', bC: { el: [-2, 5], ha: [-5, 9], tip: [-8, 36] }, vuelo: -0.3 },
    { capa: 0.5, dx: -3, hx: -2, hy: 1, dy: 1, lejos: [[22, 47], [20, 56], 'plano'], ojos: 'dolor', fx: ['polvo'], polvo: [[22, 57], [12, 57]], vuelo: -0.4 },
    { capa: 0.7, dx: -5, hx: -1, cerca: [[17, 48], [14, 57], 'plano'], ojos: 'dolor', vuelo: -0.15 },
    { capa: 0.9, dx: -6, ojos: 'sarcasmo' }],
  eter: [{ eter: 0 }, { eter: 1, ojos: 'alarma' }, { eter: 2, ojos: 'dolor' }, { eter: 3, ojos: 'dolor' }, { eter: 4, ojos: 'brillo' }, { eter: 5, ojos: 'brillo' }, { eter: 6 }, { eter: 7, ojos: 'sarcasmo' }],
  /* de pie → de rodillas → de bruces; enlaza con el primer cuadro de arrastrarse */
  caida: [
    { capa: 0.2, dy: 4, hx: 1, hy: 1, cerca: [[23, 50], [18, 57], 'plano'], lejos: [[27, 49], [24, 56], 'plano'], bC: { el: [2, 7], ha: [6, 11], tip: [36, 52] }, ojos: 'dolor' },
    { capa: 0.4, dy: 10, hx: 2, hy: 1, cerca: [[25, 57], [15, 57], 'atras'], lejos: [[29, 56], [19, 56], 'atras'], bC: { el: [4, 6], ha: [8, 9], tip: [40, 58] }, ojos: 'dolor' },
    { tumbado: true, capa: 0.6, alza: 5, cab: 3, rodilla: 0.5, bC: { el: [31, 53], ha: [44, 57] }, bL: { el: [31, 51], ha: [42, 56] }, ojos: 'alarma', fx: ['polvo', 'nieve'], polvo: [[44, 57]], nieve: [[46, 56], [-6, 56]] },
    { tumbado: true, capa: 0.8, rodilla: 0.1, bC: { el: [30, 58], ha: [46, 58] }, bL: { el: [30, 55], ha: [39, 57] }, ojos: 'dolor', fx: ['nieve'], nieve: [[46, 57], [-12, 57], [0, 57]] }],
  /* arrastrarse herido (8): los antebrazos se alargan delante y tiran, alternando; la cabeza sube al tirar;
     la rodilla lejana viene y empuja; la pierna herida se arrastra quieta; la capa coge nieve */
  arrastrarse: [
    { tumbado: true, capa: 0 / 8, rodilla: 0.1, cab: 0, bC: { el: [30, 58], ha: [46, 58] }, bL: { el: [30, 55], ha: [39, 57] }, fx: ['nieve'], nieve: [[-13, 57]] },
    { tumbado: true, capa: 1 / 8, rodilla: 0.4, cab: 1, bC: { el: [30, 57], ha: [44, 58] }, bL: { el: [30, 55], ha: [38, 57] } },
    { tumbado: true, capa: 2 / 8, rodilla: 0.9, cab: 2, bC: { el: [28, 58], ha: [41, 58] }, bL: { el: [31, 54], ha: [41, 56] }, ojos: 'dolor', fx: ['nieve'], nieve: [[42, 57]] },
    { tumbado: true, capa: 3 / 8, rodilla: 0.6, cab: 1, bC: { el: [26, 57], ha: [38, 58] }, bL: { el: [32, 54], ha: [44, 56] } },
    { tumbado: true, capa: 4 / 8, rodilla: 0.2, cab: 0, bC: { el: [26, 58], ha: [37, 58] }, bL: { el: [32, 55], ha: [47, 56] }, ojos: 'parpadeo', fx: ['nieve'], nieve: [[-13, 57], [-6, 58]] },
    { tumbado: true, capa: 5 / 8, rodilla: 0.4, cab: 1, bC: { el: [28, 57], ha: [41, 57] }, bL: { el: [31, 56], ha: [45, 57] } },
    { tumbado: true, capa: 6 / 8, rodilla: 0.9, cab: 2, bC: { el: [30, 58], ha: [44, 58] }, bL: { el: [29, 56], ha: [42, 58] }, ojos: 'dolor', fx: ['nieve'], nieve: [[44, 58]] },
    { tumbado: true, capa: 7 / 8, rodilla: 0.5, cab: 1, bC: { el: [30, 58], ha: [46, 58] }, bL: { el: [28, 57], ha: [40, 58] } }],
  /* sobre las manos → de rodillas → casi de pie (sale del primer cuadro de arrastrarse) */
  levantarse: [
    { tumbado: true, capa: 0.2, alza: 5, cab: 3, rodilla: 1, bC: { sh: [20, 44], el: [23, 51], ha: [25, 57] }, bL: { el: [26, 51], ha: [28, 57] }, ojos: 'dolor' },
    { capa: 0.4, dy: 10, hx: 1, cerca: [[25, 57], [15, 57], 'atras'], lejos: [[29, 56], [19, 56], 'atras'], bC: { el: [4, 6], ha: [8, 9], tip: [40, 58] }, ojos: 'sarcasmo' },
    { capa: 0.6, dy: 4, hx: 1, cerca: [[23, 50], [18, 57], 'plano'], lejos: [[27, 49], [24, 56], 'plano'], bC: { el: [2, 7], ha: [6, 11], tip: [34, 56] } }],

  /* ===== COMBATE (las poses clave se repiten para sostenerlas: carga larga, golpe rápido, final sostenido) ===== */
  tajoH: [
    { ...G34, capa: 0.0, dx: -1, hx: -1, bC: { el: [-4, 1], ha: [-8, -1], tip: [-17, 20] }, bL: { el: [2, 4], ha: [-1, 7] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.15, dx: -1, dy: 1, hx: -2, bC: { el: [-4, 2], ha: [-9, 0], tip: [-18, 22] }, bL: { el: [2, 4], ha: [-2, 7] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.3, dx: 2, hx: 1, brazoDelante: true, bC: { el: [6, 1], ha: [12, 2], tip: [51, 25] }, ojos: 'alarma', vuelo: 0.3,
      arcos: [{ c: [20, 27], rx: 30, ry: 8, a0: 3.0, a1: 0.05, w: 4 }] },
    { ...G34, capa: 0.45, dx: 3, hx: 1, brazoDelante: true, bC: { el: [7, 2], ha: [11, 4], tip: [45, 14] }, ojos: 'alarma', vuelo: 0.35,
      arcos: [{ c: [20, 27], rx: 30, ry: 8, a0: 1.9, a1: -0.4, w: 3, viejo: true }] },
    { ...G34, capa: 0.6, dx: 3, hx: 1, brazoDelante: true, bC: { el: [7, 2], ha: [11, 4], tip: [44, 15] }, ojos: 'sarcasmo', vuelo: 0.2 },
    { ...G34, capa: 0.75, dx: 1, bC: { el: [3, 6], ha: [5, 10], tip: [28, 56] } },
    { capa: 0.9 }],
  estocada: [
    { ...G34, capa: 0.0, bC: { el: [-3, 4], ha: [-2, 8], tip: [40, 31] }, bL: { el: [2, 5], ha: [-1, 8] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.15, dx: -2, dy: 1, hx: -1, bC: { el: [-4, 4], ha: [-5, 7], tip: [35, 30] }, bL: { el: [2, 5], ha: [-2, 8] }, ojos: 'sarcasmo' },
    { ...L34, capa: 0.3, dx: 5, hx: 2, brazoDelante: true, bC: { el: [7, 2], ha: [14, 3], tip: [60, 27] }, ojos: 'alarma', vuelo: 0.45,
      lineas: [[30, 25, 58], [24, 31, 44], [26, 22, 40]] },
    { ...L34, capa: 0.45, dx: 5, hx: 2, brazoDelante: true, bC: { el: [7, 2], ha: [14, 3], tip: [60, 28] }, ojos: 'alarma', vuelo: 0.35 },
    { ...L34, capa: 0.6, dx: 5, hx: 2, brazoDelante: true, bC: { el: [7, 2], ha: [14, 4], tip: [59, 31] }, ojos: 'sarcasmo', vuelo: 0.2 },
    { ...G34, capa: 0.75, dx: 2, bC: { el: [2, 5], ha: [4, 10], tip: [30, 52] } },
    { capa: 0.9 }],
  tajoArriba: [
    { ...G34, capa: 0.0, dy: 2, hx: -1, bC: { el: [-3, 6], ha: [-5, 11], tip: [-13, 56] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.15, dy: 3, hx: -2, hy: 1, bC: { el: [-3, 6], ha: [-6, 11], tip: [-15, 57] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.3, dx: 2, dy: -1, hx: 1, brazoDelante: true, bC: { el: [7, -2], ha: [12, -7], tip: [42, -20] }, ojos: 'alarma', vuelo: 0.3,
      arcos: [{ c: [19, 26], rx: 28, ry: 28, a0: 2.4, a1: -1.25, w: 4 }] },
    { ...G34, capa: 0.45, dx: 2, dy: -1, hx: 1, brazoDelante: true, bC: { el: [7, -3], ha: [11, -8], tip: [38, -24] }, ojos: 'alarma',
      arcos: [{ c: [19, 26], rx: 28, ry: 28, a0: 0.6, a1: -1.4, w: 3, viejo: true }] },
    { ...G34, capa: 0.6, dx: 2, dy: -1, hx: 1, brazoDelante: true, bC: { el: [7, -3], ha: [11, -8], tip: [37, -24] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.75, dx: 1, bC: { el: [3, 5], ha: [5, 10], tip: [28, 56] } }],
  parada: [
    { ...G34, capa: 0.0, brazoDelante: true, bC: { el: [5, 3], ha: [9, 1], tip: [33, -6] }, bL: { el: [3, 3], ha: [5, 0] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.2, dx: -1, hx: -1, brazoDelante: true, bC: { el: [6, 2], ha: [10, 0], tip: [36, -8] }, bL: { el: [3, 3], ha: [5, 0] }, ojos: 'alarma', vuelo: -0.25,
      fx: ['chispa'], chispa: [31, 0] },
    { ...G34, capa: 0.4, dx: -2, hx: -2, brazoDelante: true, bC: { el: [5, 3], ha: [9, 2], tip: [33, -3] }, bL: { el: [3, 3], ha: [5, 1] }, ojos: 'alarma', vuelo: -0.15 }],
  contra: [
    { ...G34, capa: 0.5, dx: -2, hx: -1, bC: { el: [-3, -3], ha: [-5, -9], tip: [-11, -23] }, ojos: 'sarcasmo' },
    { ...G34, capa: 0.65, dx: 3, hx: 1, brazoDelante: true, bC: { el: [7, 3], ha: [11, 8], tip: [45, 46] }, ojos: 'alarma', vuelo: 0.3,
      arcos: [{ c: [19, 24], rx: 27, ry: 27, a0: -2.2, a1: 0.95, w: 4 }] },
    { ...G34, capa: 0.8, dx: 3, hx: 1, brazoDelante: true, bC: { el: [5, 6], ha: [7, 11], tip: [33, 59] }, ojos: 'sarcasmo',
      arcos: [{ c: [19, 24], rx: 27, ry: 27, a0: -0.3, a1: 1.3, w: 3, viejo: true }] },
    { ...G34, capa: 0.95, dx: 3, hx: 1, brazoDelante: true, bC: { el: [5, 6], ha: [7, 11], tip: [33, 59] }, ojos: 'sarcasmo' },
    { capa: 0.1, dx: 1 }],
  esquiva: [
    { ...G34, capa: 0.0, dy: 3, hy: 1, ojos: 'alarma', bC: { el: [1, 6], ha: [4, 10], tip: [30, 50] } },
    { capa: 0.2, dx: -5, dy: -5, cerca: [[13, 41], [10, 47], 'aire'], lejos: [[20, 40], [18, 46], 'aire'], ojos: 'alarma', vuelo: -0.5, bC: { el: [-2, 4], ha: [-5, 8], tip: [-14, 30] }, bL: { el: [3, 3], ha: [7, 1] }, fx: ['polvo'], polvo: [[20, 57]] },
    { capa: 0.35, dx: -9, dy: -6, cerca: [[9, 41], [5, 46], 'aire'], lejos: [[16, 39], [13, 45], 'aire'], ojos: 'alarma', vuelo: -0.4, bC: { el: [-2, 5], ha: [-4, 9], tip: [-14, 34] }, bL: { el: [3, 3], ha: [7, 0] } },
    { ...G34, capa: 0.5, dx: -12, dy: 3, ojos: 'sarcasmo', bC: { el: [1, 6], ha: [4, 10], tip: [28, 52] }, fx: ['polvo'], polvo: [[8, 57], [16, 57]] },
    { capa: 0.7, dx: -12, ojos: 'sarcasmo' }],
  rodar: [
    { capa: 0.0, dy: 6, hx: 2, hy: 2, cerca: [[24, 51], [19, 57], 'plano'], lejos: [[28, 50], [25, 56], 'plano'], bC: { el: [3, 6], ha: [7, 9], tip: [32, 48] }, ojos: 'alarma' },
    { bola: true, dx: 6, ang: 0.9, fx: ['polvo'], polvo: [[10, 57]] },
    { bola: true, dx: 12, ang: 2.5 },
    { bola: true, dx: 18, ang: 4.1, fx: ['nieve'], nieve: [[24, 57]] },
    { bola: true, dx: 24, ang: 5.7 },
    { capa: 0.4, dx: 28, dy: 10, hx: 1, cerca: [[25, 57], [15, 57], 'atras'], lejos: [[29, 56], [19, 56], 'atras'], bC: { el: [4, 6], ha: [8, 9], tip: [40, 58] }, ojos: 'sarcasmo', fx: ['polvo'], polvo: [[22, 57]] }],
  tropiezo: [
    { capa: 0.0, cerca: [[23, 47], [26, 57], 'plano'], lejos: [[23, 47], [20, 55], 'punta'], bC: { el: [1, 6], ha: [2, 11], tip: [24, 56] } },
    { capa: 0.2, dx: 2, hx: 3, hy: 1, cerca: [[17, 48], [12, 56], 'punta'], lejos: [[28, 45], [31, 51], 'aire'], bC: { el: [-4, -3], ha: [-6, -9], tip: [-14, -18] }, bL: { el: [3, -4], ha: [7, -9] }, ojos: 'alarma', fx: ['sudorL'] },
    { capa: 0.35, dx: 5, dy: 2, hx: 4, hy: 2, cerca: [[18, 50], [12, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], bC: { el: [4, -5], ha: [9, -9], tip: [24, -24] }, bL: { el: [4, -3], ha: [8, -7] }, ojos: 'alarma', vuelo: 0.4 },
    { capa: 0.5, dx: 7, dy: 3, hx: 4, hy: 2, cerca: [[18, 50], [12, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], brazoDelante: true, bC: { el: [7, 3], ha: [11, 8], tip: [51, 47] }, ojos: 'alarma', vuelo: 0.5,
      arcos: [{ c: [19, 24], rx: 29, ry: 26, a0: -1.6, a1: 0.95, w: 4 }], fx: ['chispa'], chispa: [49, 45] },
    { capa: 0.65, dx: 8, dy: 10, hx: 1, cerca: [[25, 57], [15, 57], 'atras'], lejos: [[29, 56], [19, 56], 'atras'], bC: { el: [6, 4], ha: [10, 7], tip: [45, 53] }, ojos: 'parpadeo', fx: ['polvo'], polvo: [[30, 57]] },
    { ...G34, capa: 0.8, dx: 8, bC: { el: [6, 2], ha: [11, -2], tip: [40, -10] }, brazoDelante: true, ojos: 'risa' },
    { ...G34, capa: 0.95, dx: 8, bC: { el: [6, 2], ha: [11, -2], tip: [40, -10] }, brazoDelante: true, ojos: 'sarcasmo' }],
  recibe: [
    { capa: 0.2, dx: -1, hx: -2, fx: ['impactoL'], ojos: 'alarma', bC: { el: [-2, 5], ha: [-5, 9], tip: [-10, 34] }, vuelo: -0.3 },
    { capa: 0.35, dx: -3, dy: 1, hx: -2, cerca: [[17, 48], [13, 57], 'plano'], lejos: [[22, 46], [19, 52], 'aire'], ojos: 'dolor', vuelo: -0.4, bC: { el: [-3, 4], ha: [-6, 7], tip: [-12, 30] } },
    { capa: 0.5, dx: -4, dy: 13, hx: -1, cerca: [[25, 49], [30, 57], 'plano'], lejos: [[28, 48], [33, 56], 'plano'], bC: { el: [-3, 4], ha: [-6, 8], tip: [-2, 58] }, bL: { el: [-1, 5], ha: [-4, 9] }, ojos: 'dolor',
      fx: ['polvo', 'nieve'], polvo: [[12, 57]], nieve: [[30, 57]] },
    { capa: 0.6, dx: -4, dy: 13, hx: -1, cerca: [[25, 49], [30, 57], 'plano'], lejos: [[28, 48], [33, 56], 'plano'], bC: { el: [-3, 4], ha: [-6, 8], tip: [-2, 58] }, bL: { el: [-1, 5], ha: [-4, 9] }, ojos: 'parpadeo', fx: ['estrellas'], estrellas: 0 },
    { capa: 0.7, dx: -4, dy: 13, hx: -1, cerca: [[25, 49], [30, 57], 'plano'], lejos: [[28, 48], [33, 56], 'plano'], bC: { el: [-3, 4], ha: [-6, 8], tip: [-2, 58] }, bL: { el: [-1, 5], ha: [-4, 9] }, ojos: 'sarcasmo', fx: ['estrellas'], estrellas: 1 },
    { capa: 0.8, dx: -4, dy: 10, hx: 1, cerca: [[25, 57], [15, 57], 'atras'], lejos: [[29, 56], [19, 56], 'atras'], bC: { el: [4, 6], ha: [8, 9], tip: [40, 58] }, ojos: 'sarcasmo' },
    { capa: 0.9, dx: -4, dy: 3, ojos: 'sarcasmo', cerca: [[22, 49], [19, 57], 'plano'], lejos: [[27, 48], [25, 56], 'plano'] }],
  espadaAtascada: [
    { capa: 0.0, dx: 7, dy: 2, espadaClavada: ESP34, bC: { el: [6, 7], ha: [13, 12] }, bL: { el: [2, 6], ha: [1, 12] }, cerca: [[22, 48], [19, 57], 'plano'], lejos: [[27, 47], [27, 56], 'plano'], ojos: 'neutro', fx: ['nieve'], nieve: [[39, 58]] },
    { capa: 0.3, dx: 5, dy: 3, hx: -2, espadaClavada: ESP34, bC: { el: [7, 7], ha: [15, 11] }, bL: { el: [3, 6], ha: [3, 11] }, cerca: [[18, 49], [14, 57], 'plano'], lejos: [[25, 48], [29, 56], 'plano'], ojos: 'dolor', fx: ['sudorL'] },
    { capa: 0.6, dx: 4, dy: 4, hx: -3, hy: 1, espadaClavada: ESP34, bC: { el: [8, 6], ha: [16, 10] }, bL: { el: [4, 5], ha: [4, 10] }, cerca: [[16, 50], [12, 57], 'plano'], lejos: [[24, 49], [30, 56], 'plano'], ojos: 'dolor', fx: ['sudorL', 'nieve'], nieve: [[38, 58], [42, 58]] },
    { capa: 0.9, dx: 6, dy: 1, espadaClavada: ESP34, bC: { el: [7, 7], ha: [14, 13] }, bL: { el: [2, 7], ha: [2, 13] }, cerca: [[21, 48], [18, 57], 'plano'], lejos: [[26, 47], [26, 56], 'plano'], ojos: 'sarcasmo' }],
};
/* ===== CAPÍTULO 3 (La espada barata): rodar duna abajo, enderezar la espada, colgar de ella, arrastrado, alzarla al sol, al hombro =====
   La espada que llevan es la de o.espada ('normal' | 'ganga' | 'ninguna'); enderezar dobla Ganga y la va enderezando (doblez0 × dobK). */
const SKI_CUELGA = { brazoDelante: true, hombros: -5, hy: 4, vuelo: -0.05,
  bC: { el: [-8, -11], ha: [3, -23], tip: [21, -13] }, bL: { el: [6, -10], ha: [-6, -19] } };
const SKI_PIES_CUELGA = [
  [[[24, 47], [27, 55], 'punta'], [[22, 46], [17, 52], 'aire']],
  [[[27, 44], [31, 50], 'aire'], [[24, 48], [24, 57], 'punta']],
  [[[23, 48], [22, 57], 'punta'], [[29, 44], [32, 50], 'aire']],
  [[[19, 46], [14, 52], 'aire'], [[26, 47], [29, 55], 'punta']]];
const SKI_ENDEREZA_PIERNAS = { cerca: [[27, 40], [28, 49], 'aire'], lejos: [[25, 47], [25, 56], 'plano'] };
Object.assign(SKI_ANIM_34, {
  rodarDuna: Array.from({ length: 8 }, (_, i) => ({ croqueta: true, giro: i / 8, capa: (i % 4) / 4, alza: [0, 1, 2, 1, 0, 1, 2, 1][i], dx: Math.round(i * 0.75) - 3,
    ojos: i % 4 === 0 ? 'alarma' : 'dolor', fx: i % 2 ? ['arena'] : [], arena: i % 4 === 1 ? [[-12, 57], [-4, 58]] : [[-16, 58]] })),
  enderezar: [
    { capa: 0.0, doblez0: 0.8, brazoDelante: true, bC: { el: [4, 4], ha: [8, 4], tip: [37, 13] }, bL: { el: [1, 6], ha: [0, 11] }, ojos: 'triste' },
    { capa: 0.2, doblez0: 0.8, ...SKI_ENDEREZA_PIERNAS, brazoDelante: true, bC: { el: [1, 7], ha: [5, 13], tip: [45, 37] }, bL: { el: [6, 6], ha: [8, 13] }, ojos: 'sarcasmo' },
    { capa: 0.4, doblez0: 0.8, dobK: 0.55, dy: 1, hy: 1, ...SKI_ENDEREZA_PIERNAS, brazoDelante: true, bC: { el: [1, 7], ha: [5, 14], tip: [45, 38] }, bL: { el: [6, 7], ha: [8, 14] }, ojos: 'dolor', fx: ['sudorL'] },
    { capa: 0.6, doblez0: 0.8, dobK: 0.2, dy: 2, hy: 1, ...SKI_ENDEREZA_PIERNAS, brazoDelante: true, bC: { el: [1, 7], ha: [5, 14], tip: [45, 39] }, bL: { el: [6, 7], ha: [8, 15] }, ojos: 'dolor', fx: ['sudorL', 'chispa'], chispa: [26, 36] },
    { capa: 0.8, doblez0: 0.8, dobK: 0, brazoDelante: true, bC: { el: [4, 4], ha: [8, 4], tip: [36, 9] }, bL: { el: [1, 6], ha: [0, 11] }, ojos: 'sarcasmo' },
    { capa: 0.0, doblez0: 0.8, dobK: 0, brazoDelante: true, bC: { el: [4, 4], ha: [8, 4], tip: [36, 9] }, bL: { el: [1, 6], ha: [0, 11] }, ojos: 'risa' }],
  colgar: Array.from({ length: 6 }, (_, i) => { const [c, l] = SKI_PIES_CUELGA[i % 4];
    return { ...SKI_CUELGA, capa: i / 6, dx: [0, 1, 0, -1, 0, 1][i], cerca: c, lejos: l, ojos: i === 3 ? 'dolor' : 'alarma', fx: i % 2 ? ['sudorL'] : [] }; }),
  arrastrado: Array.from({ length: 4 }, (_, i) => ({ tumbado: true, herida: false, suelo: 'arena', dx: -8, capa: i / 4, alza: i % 2, cab: [0, 1, 0, 2][i], rodilla: 0,
    bC: { el: [32, 55 - (i % 2)], ha: [44, 56 - (i % 2)], tip: [66, 54 - (i % 2)] }, bL: { el: [31, 53], ha: [39, 56] },
    ojos: ['alarma', 'dolor', 'alarma', 'sarcasmo'][i], fx: ['arena'], arena: [[38 + (i % 2) * 2, 57], [-22 - (i % 2) * 3, 58]] })),
  alzar: [
    { capa: 0.0, brazoDelante: true, bC: { el: [4, 5], ha: [7, 8], tip: [35, 4] }, ojos: 'neutro' },
    { capa: 0.2, ...G34, brazoDelante: true, bC: { el: [-3, -2], ha: [-4, -9], tip: [3, -12] }, ojos: 'neutro', vuelo: 0.1 },
    { capa: 0.4, ...G34, hy: -1, brazoDelante: true, bC: { el: [-5, -4], ha: [-7, -11], tip: [-2, -12] }, ojos: 'brillo', vuelo: 0.2 },
    { capa: 0.6, ...G34, hy: -1, brazoDelante: true, bC: { el: [-5, -4], ha: [-7, -11], tip: [-2, -12] }, ojos: 'brillo', vuelo: 0.25, fx: ['chispa'], chispa: [-4, -12] },
    { capa: 0.8, ...G34, hy: -1, brazoDelante: true, bC: { el: [-5, -4], ha: [-7, -11], tip: [-2, -12] }, ojos: 'brillo', vuelo: 0.2 }],
  alHombro: SKI_ANIM_34.andar.map(f => ({ ...f, brazoDelante: true, bC: { el: [4, 5], ha: [5, 1], tip: [-6, 4 + (f.dy || 0)] } })),
});
Object.assign(SKI_ANIM_LADO, {
  alHombro: SKI_ANIM_LADO.andar.map(f => ({ ...f, brazoDelante: true, bC: { el: [3, 5], ha: [4, 1], tip: [-3, 6 + (f.dy || 0)] } })),
});
Object.assign(SKI_ANIM_T_LADO, { alHombro: 0.11 });
const SKI_ANIM_T_34 = { reposo: 0.4, andar: 0.11, correr: 0.08, tajo: 0.09, guardia: 0.3, golpe: 0.12, eter: 0.32, caida: 0.18, arrastrarse: 0.17, levantarse: 0.3,
  tajoH: 0.08, estocada: 0.08, tajoArriba: 0.08, parada: 0.12, contra: 0.08, esquiva: 0.09, rodar: 0.08, tropiezo: 0.1, recibe: 0.14, espadaAtascada: 0.22,
  rodarDuna: 0.07, enderezar: 0.3, colgar: 0.11, arrastrado: 0.12, alzar: 0.22, alHombro: 0.11 };

/* =====================================================================
   CAPÍTULO 4 · bajo el agua: hundirse, andarAgua, flotarAtras; la esgrima lenta (16 cuadros por fase: guardiaLenta, tajoLento, paradaRampa,
   estocadaLenta, noSuelta); sentadoBalda, sentadoBorde; pisado, miraPie; giraRueda; sinAire, respira.
   En las poses, bC.esp = ángulo de la espada en grados (0 = hacia delante, 90 = arriba): la punta se calcula (hoja de 27 px).
   ===================================================================== */
const SKI_DEF4 = { cerca: [[20, 48], [19, 57], 'plano'], lejos: [[25, 47], [25, 56], 'plano'], bC: { el: [0, 6], ha: [1, 11], esp: -114 }, bL: { el: [1, 6], ha: [1, 11] } };
function skiPunta4(f) { const b = f.bC; if (!b || b.esp === undefined) return f; const a = b.esp * Math.PI / 180;
  return { ...f, bC: { el: b.el, ha: b.ha, tip: [Math.round(16 + b.ha[0] + 0.5 + 27 * Math.cos(a)), Math.round(25 + (f.dy || 0) + (f.hombros || 0) + b.ha[1] + 1 - 27 * Math.sin(a))] } }; }
/* de unas poses clave ([u, pose]) a n cuadros, con arranque y frenada suaves entre clave y clave */
function skiInter4(keys, n = 16) { const D = SKI_DEF4, num = (a, b, k) => a + (b - a) * k, pt = (a, b, k) => [Math.round(num(a[0], b[0], k)), Math.round(num(a[1], b[1], k))], out = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1); let j = 0; while (j < keys.length - 2 && u > keys[j + 1][0]) j++;
    const [u0, A] = keys[j], [u1, B] = keys[j + 1], k0 = Math.max(0, Math.min(1, (u - u0) / (u1 - u0))), k = k0 * k0 * (3 - 2 * k0), f = { ...(k0 < 0.5 ? A : B) };
    for (const q of ['dx', 'dy', 'hx', 'hy', 'hombros']) if (A[q] !== undefined || B[q] !== undefined) f[q] = Math.round(num(A[q] || 0, B[q] || 0, k));
    for (const q of ['vuelo']) if (A[q] !== undefined || B[q] !== undefined) f[q] = Math.round(num(A[q] || 0, B[q] || 0, k) * 20) / 20;
    f.capa = (i % 8) / 8;
    for (const q of ['cerca', 'lejos']) { const a = A[q] || D[q], b = B[q] || D[q]; f[q] = [pt(a[0], b[0], k), pt(a[1], b[1], k), (k0 < 0.5 ? a : b)[2]]; }
    for (const q of ['bC', 'bL']) { const a = A[q] || D[q], b = B[q] || D[q]; f[q] = { el: pt(a.el, b.el, k), ha: pt(a.ha, b.ha, k) }; if (q === 'bC') f[q].esp = num(a.esp ?? -114, b.esp ?? -114, k); }
    out.push(skiPunta4(f)); }
  return out; }
{ const G = { cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'] }, r = Math.round, sin = Math.sin, cos = Math.cos, PI2 = Math.PI * 2;
  const GUARD = { ...G, dy: 1, brazoDelante: true, bC: { el: [6, 3], ha: [10, 2], esp: 38 }, bL: { el: [1, 3], ha: [-2, 1] }, vuelo: -0.1 };
  const sube = (leg, d) => [[leg[0][0], leg[0][1] + d], [leg[1][0], leg[1][1] + d], leg[2]];
  Object.assign(SKI_ANIM_34, {
    /* baja aguantando el aire: mofletes, la capa hacia arriba, brazadas y patadas de rana */
    hundirse: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * PI2, s = sin(a), c = cos(a); return skiPunta4({ capa: i / 8, capaSube: 0.9, mofletes: true, dy: -2 + r(s), ojos: i === 5 ? 'parpadeo' : 'alarma',
      cerca: [[19 - r(2 * s), 47], [16 - r(4 * s), 55 - r(1.5 * c)], 'punta'], lejos: [[27 + r(2 * s), 46], [30 + r(3 * s), 54 + r(1.5 * c)], 'aire'],
      bC: { el: [-5 - r(s), -1 + r(2 * c)], ha: [-9 - r(2 * s), -6 + r(5 * c)], esp: 112 + 22 * s }, bL: { el: [5 + r(s), r(-2 * c)], ha: [10 + r(2 * s), -5 - r(4 * c)] } }); }),
    /* andar bajo el agua: a saltos lentos de astronauta (los pies dejan el suelo entre paso y paso) */
    andarAgua: SKI_ANIM_34.andar.map((f, i) => { const d = -r(4 * Math.abs(sin(i * Math.PI / 4))); return { ...f, dy: (f.dy || 0) + d, cerca: sube(f.cerca, d), lejos: sube(f.lejos, d), vuelo: 0.1, capaSube: 0.12,
      bC: { el: [f.bC.el[0] - 1, f.bC.el[1] - 1], ha: [f.bC.ha[0] - 2, f.bC.ha[1] - 2] }, bL: { el: [f.bL.el[0] + 1, f.bL.el[1] - 1], ha: [f.bL.ha[0] + 2, f.bL.ha[1] - 2] } }; }),
    /* esquiva flotando hacia atrás: se echa atrás, los pies se le van del suelo y posa despacio */
    flotarAtras: [[0, -1], [-3, -4], [-6, -6], [-9, -6], [-12, -4], [-14, 0]].map(([dx, d], i) => skiPunta4({ capa: i / 6, dx, dy: d, hx: i < 5 ? -1 : 0, hy: i < 5 ? -1 : 0, vuelo: i < 5 ? -0.35 : 0, brazoDelante: true, ojos: i < 4 ? 'alarma' : 'sarcasmo',
      cerca: i < 5 ? [[22, 47 + d], [24 + (i % 2), 55 + d], 'aire'] : [[19, 48], [17, 57], 'plano'], lejos: i < 5 ? [[28, 46 + d], [32, 52 + d], 'aire'] : [[26, 47], [27, 56], 'plano'],
      bC: { el: [5, 3], ha: [9, 1 + (i % 2)], esp: 30 + i * 6 }, bL: { el: [4, 3], ha: [8, 1 - (i % 2)] } })),
    /* la esgrima lenta: fase u (0…1) → cuadro */
    guardiaLenta: skiInter4([[0, {}], [0.45, { ...G, dy: 1, brazoDelante: true, bC: { el: [3, 5], ha: [6, 8], esp: -30 }, ojos: 'sarcasmo' }], [1, { ...GUARD, ojos: 'sarcasmo' }]]),
    tajoLento: skiInter4([[0, GUARD], [0.3, { ...G, dy: 1, dx: -1, hx: -1, brazoDelante: true, bC: { el: [-2, -5], ha: [-3, -12], esp: 112 }, bL: { el: [2, 4], ha: [1, 6] }, ojos: 'sarcasmo' }],
      [0.6, { ...G, dy: 1, dx: 1, brazoDelante: true, bC: { el: [6, -2], ha: [12, -4], esp: 36 }, bL: { el: [-1, 4], ha: [-4, 4] }, ojos: 'alarma', vuelo: 0.2 }],
      [0.8, { ...G, dy: 2, dx: 2, hx: 1, brazoDelante: true, bC: { el: [8, 2], ha: [14, 3], esp: -6 }, bL: { el: [-2, 4], ha: [-6, 5] }, ojos: 'alarma', vuelo: 0.35 }],
      [1, { ...G, dy: 2, dx: 3, hx: 1, brazoDelante: true, bC: { el: [7, 6], ha: [11, 10], esp: -46 }, bL: { el: [-2, 4], ha: [-6, 6] }, vuelo: 0.25 }]]),
    paradaRampa: skiInter4([[0, GUARD], [0.5, { ...G, dy: 2, dx: -1, hx: -1, brazoDelante: true, bC: { el: [5, 6], ha: [11, 7], esp: 27 }, bL: { el: [-1, 4], ha: [-4, 3] }, ojos: 'alarma' }],
      [1, { ...G, dy: 3, dx: -2, hx: -2, hy: 1, brazoDelante: true, bC: { el: [5, 3], ha: [10, 3], esp: 50 }, bL: { el: [-2, 4], ha: [-6, 4] }, ojos: 'sarcasmo', vuelo: -0.2 }]]),
    estocadaLenta: skiInter4([[0, GUARD], [0.3, { cerca: [[19, 49], [16, 57], 'plano'], lejos: [[27, 48], [28, 56], 'plano'], dy: 2, dx: -2, brazoDelante: true, bC: { el: [1, 5], ha: [3, 6], esp: 8 }, bL: { el: [1, 4], ha: [-1, 4] }, ojos: 'sarcasmo' }],
      [0.75, { dy: 2, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'], dx: 3, hx: 2, brazoDelante: true, bC: { el: [7, 2], ha: [14, 3], esp: 2 }, bL: { el: [-3, 4], ha: [-7, 6] }, vuelo: 0.5, ojos: 'alarma' }],
      [1, { dy: 2, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'], dx: 5, hx: 2, brazoDelante: true, bC: { el: [7, 2], ha: [14, 3], esp: 0 }, bL: { el: [-3, 4], ha: [-8, 7] }, vuelo: 0.25, ojos: 'alarma' }]]),
    /* le giran la muñeca y la mano de éter no suelta: la espada da la vuelta entera y él va detrás */
    noSuelta: skiInter4([[0, { ...G, dy: 1, brazoDelante: true, bC: { el: [7, 3], ha: [13, 4], esp: 62 }, ojos: 'alarma' }],
      [0.35, { ...G, dy: 1, hx: 1, brazoDelante: true, bC: { el: [8, 1], ha: [13, 5], esp: -18 }, ojos: 'dolor' }],
      [0.7, { ...G, dy: 2, dx: 1, hx: 2, hy: 2, brazoDelante: true, bC: { el: [8, -1], ha: [12, 6], esp: -98 }, bL: { el: [5, 5], ha: [10, 7] }, ojos: 'dolor' }],
      [1, { ...G, dy: 3, dx: 1, hx: 3, hy: 3, brazoDelante: true, bC: { el: [7, -3], ha: [11, 6], esp: -158 }, bL: { el: [5, 5], ha: [9, 8] }, ojos: 'sarcasmo' }]]),
    /* sentado en una balda (el asiento es el suelo del sprite: o.y = la balda): las piernas cuelgan y se balancean; Ganga, tumbada en la balda detrás */
    sentadoBalda: [0, 1, 0, -1].map((s, i) => skiPunta4({ capa: i / 4, dy: 21, bajoSuelo: true, hy: i === 3 ? 1 : 0, ojos: i === 3 ? 'parpadeo' : 'neutro', cerca: [[29, 59], [30 + s, 70], 'aire'], lejos: [[33, 58], [34 - s, 69], 'aire'],
      bC: { el: [-1, 6], ha: [-3, 10], esp: 178 }, bL: { el: [2, 6], ha: [5, 10] } })),
    /* sentado en lo alto de una farola, con los pies sobre el abismo, mirando un papel */
    sentadoBorde: [0, 1, 0, -1].map((s, i) => skiPunta4({ capa: i / 4, dy: 21, bajoSuelo: true, papel: true, manosLibres: true, hx: 1, hy: 1 + (i === 1 ? 1 : 0), ojos: i === 2 ? 'sarcasmo' : 'neutro', vuelo: 0.15, cerca: [[29, 59], [30, 70 + (s > 0 ? 1 : 0)], 'aire'], lejos: [[33, 58], [34, 69 + (s < 0 ? 1 : 0)], 'aire'],
      bC: { el: [-1, 6], ha: [-3, 10], esp: 178 }, bL: { el: [4, 5], ha: [8, 2] } })),
    /* el sello le cae en el pie izquierdo: el golpe, el tirón (el pie no sale) y mirarse el pie */
    pisado: [{ lejos: [[29, 48], [32, 56], 'plano'] },
      { lejos: [[29, 48], [32, 56], 'plano'], dy: -2, hy: -1, ojos: 'dolor', fx: ['chispa'], chispa: [34, 51], bC: { el: [-4, 2], ha: [-8, -2], esp: 128 }, bL: { el: [5, 1], ha: [9, -3] }, vuelo: 0.3 },
      { lejos: [[29, 48], [32, 56], 'plano'], dy: -1, hx: -1, ojos: 'dolor', bC: { el: [-3, 3], ha: [-6, 0], esp: 118 }, bL: { el: [5, 2], ha: [8, -1] } },
      { lejos: [[28, 49], [32, 56], 'plano'], cerca: [[17, 48], [13, 57], 'plano'], dx: -2, hx: -2, dy: 1, ojos: 'dolor', bL: { el: [3, 6], ha: [5, 11] } },
      { lejos: [[28, 49], [32, 56], 'plano'], cerca: [[17, 48], [13, 57], 'plano'], dx: -3, hx: -1, dy: 1, ojos: 'alarma', bL: { el: [3, 6], ha: [5, 11] } },
      { lejos: [[28, 49], [32, 56], 'plano'], cerca: [[18, 48], [15, 57], 'plano'], dx: -2, hx: 1, hy: 2, dy: 1, ojos: 'triste' }].map((f, i) => skiPunta4({ capa: i / 6, ...f })),
    miraPie: [{ lejos: [[30, 46], [33, 52], 'aire'], hx: 1, hy: 3, ojos: 'triste', bL: { el: [3, 6], ha: [4, 11] } }, { capa: 0.5, lejos: [[30, 46], [33, 51], 'aire'], hx: 1, hy: 2, ojos: 'sarcasmo', bL: { el: [3, 6], ha: [4, 11] } }],
    /* gira una rueda grande con las dos manos (el eje, 15 px por delante del pie y 29 por encima del suelo; radio 6) */
    giraRueda: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * PI2, cx = r(6 * cos(a)), cy = r(6 * sin(a)); return { capa: i / 8, ...G, dx: 2, hx: 1, dy: 1, manosLibres: true, brazoDelante: true, ojos: i % 4 < 2 ? 'dolor' : 'sarcasmo', vuelo: 0.1,
      bC: { el: [r((19 + cx) * 0.5), r((4 + cy) * 0.5) + 3], ha: [19 + cx, 4 + cy] }, bL: { el: [r((6 - cx) * 0.5) + 1, r((5 - cy) * 0.5) + 2], ha: [6 - cx, 5 - cy] } }; }),
    /* se queda sin aire: encogido, la mano libre a la boca, temblando */
    sinAire: [-1, 1, 0, 2, -1, 1].map((hx, i) => skiPunta4({ capa: i / 6, dy: 2 + (i % 2), hx, hy: 1, ojos: i % 3 === 0 ? 'alarma' : 'dolor', cerca: [[19, 49], [18, 57], 'plano'], lejos: [[26, 48], [26, 56], 'plano'],
      bL: { el: [-2, 3], ha: [-6 + (i % 2), -1] }, bC: { el: [-2, 5], ha: [-4, 10], esp: -102 + 8 * sin(i) }, fx: i % 2 ? ['sudorL'] : [], vuelo: 0.05 })),
    /* el alivio: llena el pecho, suelta el aire y se le caen los hombros */
    respira: [{ dy: 2, hy: 1, ojos: 'dolor' },
      { dy: -1, hombros: -1, hx: -1, hy: -1, ojos: 'alarma', bC: { el: [-3, 5], ha: [-6, 9], esp: -122 }, bL: { el: [4, 5], ha: [8, 8] } },
      { dy: -2, hombros: -2, hx: -1, hy: -2, ojos: 'brillo', bC: { el: [-4, 4], ha: [-8, 8], esp: -128 }, bL: { el: [5, 4], ha: [10, 7] } },
      { dy: -1, hombros: -1, hy: -1, ojos: 'brillo', bC: { el: [-3, 5], ha: [-6, 9], esp: -122 }, bL: { el: [4, 5], ha: [8, 8] } },
      { dy: 1, hy: 1, ojos: 'parpadeo' }, { ojos: 'risa' }].map((f, i) => skiPunta4({ capa: i / 6, ...f })),
  });
  Object.assign(SKI_ANIM_T_34, { hundirse: 0.16, andarAgua: 0.2, flotarAtras: 0.14, guardiaLenta: 0.08, tajoLento: 0.08, paradaRampa: 0.08, estocadaLenta: 0.08, noSuelta: 0.08,
    sentadoBalda: 0.45, sentadoBorde: 0.5, pisado: 0.12, miraPie: 0.6, giraRueda: 0.12, sinAire: 0.13, respira: 0.16 });
  SKI_ANIM_LADO.andarAgua = SKI_ANIM_LADO.andar.map((f, i) => { const d = -r(4 * Math.abs(sin(i * Math.PI / 4))); return { ...f, dy: (f.dy || 0) + d, cerca: sube(f.cerca, d), lejos: sube(f.lejos, d), vuelo: 0.4 }; });
  SKI_ANIM_T_LADO.andarAgua = 0.2;
}
/* =====================================================================
   CAPÍTULO 5 · «Los Huecos» (K2). Todo con las manos libres (Ganga va en la vaina) salvo donde se dice.
   · el parche del hombro DERECHO (hombroD + hombroU 0…1: el éter sube por la tela y se cierra) y las runas de la máscara (runas: 1 · 2 · 3);
   · en el almacén: cruz (+ cuenta 1…5), apoyado, apoyadoSusto, agachado, agachadoSenala, abreCaja, guardaPapel, mano, senala, senalaAtras, escucha, firma;
   · la balda: trepa, bajaBalda, carga, cargaAnda, carga2, carga2Anda, miraPecho, ponePie, miraMano, leeEtiqueta, leeRapido, limpia;
   · la vuelta: aguanta, aguantaClava, aguantaPuntal (+ recta), aguantaCrac, aguantaHombros, aguantaRespira (+ resbala en todas);
   · el décimo sitio: palpa, descuelga, escribeDedo (+ tinta), piensa, cuelga, rasca (sentado), miraAtras.
   Las que van por fase (o.u 0…1 → cuadro; también valen por tiempo, de una vez) están en SKI.FASE.
   SKI.carga(anim, i) → dónde va la figura que carga (px desde el punto entre sus pies; x hacia delante, y hacia arriba) y cuánto se vuelca.
   ===================================================================== */
const ski5Dir = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
/* lo que lleva o hace la mano LEJANA (su izquierda): contar con los dedos, la palma de «ese no», el índice que señala, la etiqueta */
function ski5Lejos(g, ha, el, o) {
  if (!o.dedos && !o.palma && !o.indiceL && !o.tag) return;
  const x = Math.round(ha[0]), y = Math.round(ha[1]);
  if (o.dedos) { skiPut(g, x - 2, y, ['bBBBb', 'bBBBb', '.bbb.']); const n = Math.min(5, o.dedos), alt = [2, 3, 4, 3, 2];
    for (let j = 0; j < n; j++) for (let k = 1; k <= alt[j]; k++) skiSet(g, x - 2 + j, y - k, k === alt[j] ? 'B' : j % 2 ? 'b' : 'B'); }
  if (o.palma) skiPut(g, x - 1, y - 3, ['b.b.', 'bBbB', 'BBBB', 'BBBb', '.bb.']);
  if (o.indiceL) { const d = ski5Dir(el, ha); for (const k of [2, 3, 4]) skiSet(g, Math.round(x + d[0] * k), Math.round(y + 1 + d[1] * k), k === 4 ? 'B' : 'b'); }
  if (o.tag) { let T = o.tag === 2 ? ['.:.', '.|.', '.|.', '.!.', '.|.', '.!.'] : o.tag === 1 ? ['..:..', '|||||', '|$|$|', '||$||', '|$|$!', '||||!'] : ['..:..', '|||||', '|||||', '|||||', '||||!', '||||!'];
    if (o.tag === 3 && o.tinta) { T = T.slice(); T[2] = '|$$$|'; if (o.tinta > 1) T[4] = '|$$|!'; }
    skiPut(g, x - (o.tag === 2 ? 1 : 2), y - 6, T); }
}
/* lo de la mano CERCANA (su derecha, la de éter): el índice estirado (señala, escribe: pinta negro) y la pluma de Pliego */
function ski5Cerca(g, ha, el, o) {
  if (!o.indiceC && !o.pluma) return;
  const x = Math.round(ha[0]), y = Math.round(ha[1]);
  if (o.indiceC) { const d = ski5Dir(el, ha); for (const k of [2, 3, 4]) skiSet(g, Math.round(x + d[0] * k), Math.round(y + 1 + d[1] * k), k === 4 ? 'q' : 'E'); }
  if (o.pluma) { for (const [a, b, c] of [[0, 3, '$'], [1, 0, '!'], [2, -1, '|'], [2, -2, 'W'], [3, -3, 'W'], [3, -4, '|'], [4, -5, 'W'], [2, -3, '|'], [4, -4, '!']]) skiSet(g, x + a, y + b, c); }
}
/* la cabeza vuelta hacia atrás (espejo de la capucha sobre su eje) */
function ski5Vuelta(g) { const o = skiBlank(); for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { const c = g[y][x]; if (c === '.') continue; const x2 = 2 * SKI_OX + 43 - x; if (o[y][x2] !== undefined) o[y][x2] = c; } return o; }
/* un destello sobre la hoja cuando Ganga está RECTA */
function ski5Fx(out, o) {
  if (skiEstilo && skiEstilo.recta >= 1 && out.punta && out.mano) { const mx = Math.round((out.mano[0] + out.punta[0]) / 2), my = Math.round((out.mano[1] + out.punta[1]) / 2);
    for (const [a, b, c] of [[0, 0, 'Z'], [-1, 0, 'W'], [1, 0, 'W'], [0, -1, 'W'], [0, 1, 'W'], [-2, 0, 'Z'], [2, 0, 'Z'], [0, -2, 'Z'], [0, 2, 'Z'], [out.punta[0] - mx - 2, out.punta[1] - my - 5, 'Z'], [out.mano[0] - mx + 4, out.mano[1] - my + 1, 'W']]) skiSet(out, mx + a + 1, my + b - 2, c); }
}
/* el parche del hombro derecho: el éter sube por la manga y la hombrera (U 0…1) y se cierra con su reflejo morado; a U = 0, la hombrera partida */
function ski5HombroD(g, vista, op) {
  const U = op.hombroU === undefined ? 1 : Math.max(0, Math.min(1, op.hombroU)), X = op.dx || 0;
  let c, x0, x1, y0, y1, tela;
  if (vista === 'tres4') { if (op.tumbado || op.bola || op.croqueta || !g.hombroC) return; c = g.hombroC; x0 = -2; x1 = 1; y0 = -2; y1 = 3; tela = 'sSWJAa'; }
  else if (vista === 'lado') { if (op.tumbado) return; c = [21 + X, 25 + (op.dy || 0)]; x0 = -2; x1 = 1; y0 = -2; y1 = 3; tela = 'sSWJAa'; }
  else if (vista === 'frente') { c = [13 + X, 24 + (op.bob || 0)]; x0 = -2; x1 = 2; y0 = -3; y1 = 2; tela = 'sSWJAajHh'; }
  else { c = [32 + X, 24 + (op.bob || 0)]; x0 = -2; x1 = 2; y0 = -2; y1 = 2; tela = 'HhjJ'; }
  const top = c[1] + y0, bot = c[1] + y1, n = bot - top + 1, lim = bot - U * n;
  for (let y = top; y <= bot; y++) for (let x = c[0] + x0; x <= c[0] + x1; x++) { const r = g[SKI_OY + y], gx = SKI_OX + x; if (!r || !tela.includes(r[gx])) continue;
    if (y <= lim) { if (U < 1 && (x - c[0] === y - c[1] - 1 || (x - c[0] === -1 && y - c[1] === -2))) r[gx] = 'K'; continue; }   /* la grieta */
    let ch = 'E'; if (x === c[0] + x0) ch = 'e'; if (y === bot || x === c[0] + x1) ch = 'u';
    if (U < 1 && y - lim <= 1) ch = (x + y) % 2 ? 'q' : 'e';
    if (U >= 1 && ((x === c[0] - 1 && y === top + 1) || (x === c[0] && y === top))) ch = 'q';
    r[gx] = ch; }
}
/* las runas de Grímr sobre la máscara puesta: 1 = un destello en la frente; 2 = frente y mejillas; 3 = todas, y la máscara casi blanca de ámbar */
function ski5Runas(g, nivel) {
  let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) if (g[y][x] === 'M' || g[y][x] === 'm') { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return; const w = x1 - x0 + 1, h = y1 - y0 + 1, P = (fx, dy, c) => { const x = x0 + Math.round(fx * (w - 1)), y = y0 + dy, r = g[y]; if (r && (r[x] === 'M' || r[x] === 'm' || r[x] === 'F' || r[x] === 'I')) r[x] = c; };
  if (nivel >= 3) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = g[y][x]; if (c === 'M') g[y][x] = 'F'; else if (c === 'm') g[y][x] = 'I'; else if (c === 'n') g[y][x] = 'z'; else if (c === 'R') g[y][x] = 'O'; else if (c === 'O') g[y][x] = 'G'; }
  const a = nivel >= 3 ? 'R' : nivel >= 2 ? 'O' : 'R', b = nivel >= 3 ? 'O' : nivel >= 2 ? 'R' : null;
  /* la frente: tres runas */
  for (const [fx, pts] of [[.28, [[0, 1], [0, 2], [1, 1]]], [.5, [[0, 0], [0, 1], [0, 2], [-1, 1]]], [.74, [[0, 1], [0, 2], [-1, 2]]]]) for (const [dx, dy] of pts) P(fx + dx / (w - 1), dy, a);
  if (nivel >= 2) { const ym = Math.round(h * .62), yb = Math.round(h * .82);
    for (const [fx, dx, dy] of [[.1, 0, ym], [.1, 1, ym + 1], [.9, 0, ym], [.9, -1, ym + 1], [.5, 0, yb], [.5, -1, yb + 1], [.5, 1, yb + 1]]) P(fx + dx / (w - 1), dy, b || a); }
  if (nivel >= 3) for (const [fx, dy] of [[.2, Math.round(h * .5)], [.8, Math.round(h * .5)], [.34, h - 3], [.66, h - 3], [.04, 4], [.96, 4]]) P(fx, dy, 'R');
}
/* opciones del capítulo 5 que cambian la pose (contarse los dedos, resbalar) */
function ski5Opciones(op) {
  if (op.cuenta) op = { ...op, bL: { el: [6, 2], ha: [10, -4] }, hx: (op.hx || 0) + 1, dedos: op.cuenta, ojos: op.expr || (op.ojos === "parpadeo" ? "parpadeo" : "neutro") };
  if (op.resbala) op = { ...op, ojos: op.expr || "alarma", fx: [...(op.fx || []), 'polvo'], polvo: [[30 + (op.dx || 0), 58], [37 + (op.dx || 0), 57]] };
  return op;
}
/* un brazo hacia un punto (absoluto): { el, ha } relativos al hombro, con el alcance del brazo */
function ski5Brazo(sh, obj, largo = 13) { const dx = obj[0] - sh[0], dy = obj[1] - sh[1], L = Math.hypot(dx, dy) || 1, k = Math.min(1, largo / L), ha = [Math.round(dx * k), Math.round(dy * k)];
  return { el: [Math.round(ha[0] * .5 - (dy > 0 ? 1 : -1)), Math.round(ha[1] * .5 + 2)], ha }; }
/* un anclaje que va de clave en clave: [[u, x, y, ang], …] → { pies: [x, y], ang } */
function ski5Ancla(keys, u) { let j = 0; while (j < keys.length - 2 && u > keys[j + 1][0]) j++; const A = keys[j], B = keys[j + 1], k0 = Math.max(0, Math.min(1, (u - A[0]) / (B[0] - A[0]))), k = k0 * k0 * (3 - 2 * k0);
  return { pies: [A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k], ang: A[3] + (B[3] - A[3]) * k }; }
const SKI5_CARGA = [[0, -11, 0, 0], [.3, -11, 0, 0], [.6, -15, 3, .4], [1, -19, 7, .62]];
const SKI5_PONE = [[0, -19, 7, .62], [.2, -12, 22, .25], [.45, 0, 44, 0], [.65, 14, 36, 0], [.87, 20, 6, 0], [1, 20, 0, 0]];
{ const r = Math.round, sin = Math.sin, cos = Math.cos, PI2 = Math.PI * 2, ML = { manosLibres: true };
  const SQ = { ...ML, dy: 12, hx: 2, hy: 2, cerca: [[28, 51], [23, 57], 'plano'], lejos: [[33, 50], [29, 56], 'plano'], brazoDelante: true, bC: { el: [4, 5], ha: [10, 6] }, bL: { el: [2, 5], ha: [4, 10] } };
  const CARGA = { ...ML, dy: 2, dx: 1, hx: 2, hy: 2, bC: { el: [-3, -3], ha: [-6, -8] }, bL: { el: [-2, -4], ha: [-5, -9] }, cerca: [[21, 49], [19, 57], 'plano'], lejos: [[27, 48], [26, 56], 'plano'], ojos: 'sarcasmo' };
  const DOS = { ...ML, dy: 1, brazoDelante: true, bC: ski5Brazo([16, 26], [25, 36]), bL: ski5Brazo([29, 25], [31, 33]), ojos: 'sarcasmo' };
  /* aguantar: las caderas atrás, los pies por delante, la cabeza hundida, las manos contra lo que se le viene encima por detrás */
  const AG = { ...ML, dx: -3, dy: 6, hx: 1, hy: 3, vuelo: -.25, cerca: [[25, 51], [30, 57], 'plano'], lejos: [[31, 50], [37, 56], 'plano'], bC: { el: [-5, -2], ha: [-8, -9] }, bL: { el: [5, -3], ha: [8, -9] }, ojos: 'dolor' };
  /* con Ganga clavada de puntal: la punta en el suelo por delante, el pomo contra la estantería a la altura de la cadera; la mano de éter la sujeta */
  const PUN = { ...AG, manosLibres: false, doblez0: .45, bC: { el: [-2, 5], ha: [0, 10], esp: -43 } };
  const tiembla = (B, i) => skiPunta4({ ...B, capa: i / 4, dx: B.dx - (i % 2), hy: B.hy + (i === 2 ? 1 : 0), ojos: i === 3 ? 'alarma' : 'dolor', fx: i % 2 ? ['sudor'] : [] });
  const SENT = SKI_ANIM_34.sentadoBalda;
  Object.assign(SKI_ANIM_34, {
    /* en el sastre: los brazos en cruz, aburrido; se le van cayendo y los vuelve a subir */
    cruz: [0, 0, 1, 1, 2, 3, 4, 0].map((d, i) => ({ ...ML, capa: i / 8, ojos: i === 5 ? 'parpadeo' : 'sarcasmo', hy: d > 2 ? 1 : 0, bC: { el: [-6, 1 + (d >> 1)], ha: [-12, 1 + d] }, bL: { el: [6, 1 + (d >> 1)], ha: [12, 2 + d] } })),
    /* apoyado con chulería: el codo lejano en la balda (SKI.SITIO.apoyado.codo), las piernas cruzadas, la otra mano en la cadera */
    apoyado: [0, 0, 1, 0].map((s, i) => ({ ...ML, capa: i / 4, dx: 2, hx: 1, ojos: i === 3 ? 'parpadeo' : 'sarcasmo', cerca: [[24, 48], [29, 57 - s], 'punta'], lejos: [[27, 47], [25, 56], 'plano'], bC: { el: [-4, 5], ha: [0, 9] }, bL: { el: [8, 3], ha: [13, 1 + s] } })),
    /* la balda cede: el codo se le va, manotea, da un salto atrás y se queda mirando */
    apoyadoSusto: [{ dx: 4, dy: 1, hx: 3, hy: 2, bC: { el: [-4, 5], ha: [0, 9] }, bL: { el: [8, 7], ha: [13, 11] }, cerca: [[23, 48], [25, 57], 'plano'], lejos: [[27, 47], [25, 56], 'plano'] },
      { dx: 5, dy: 2, hx: 3, hy: 2, bC: { el: [-5, -2], ha: [-9, -7] }, bL: { el: [7, 8], ha: [11, 13] }, cerca: [[22, 48], [23, 57], 'plano'], lejos: [[28, 47], [29, 56], 'plano'], fx: ['sudor'], vuelo: .2 },
      { dx: 3, dy: 0, hx: 1, bC: { el: [-6, -1], ha: [-10, -5] }, bL: { el: [6, -1], ha: [10, -5] }, vuelo: .3 },
      { dx: 0, dy: -3, hx: -1, hy: -1, bC: { el: [-6, 0], ha: [-10, -3] }, bL: { el: [6, 0], ha: [10, -3] }, cerca: [[21, 45], [20, 53], 'aire'], lejos: [[26, 44], [27, 52], 'aire'], vuelo: .4 },
      { dx: -2, dy: 2, bC: { el: [-5, 3], ha: [-8, 6] }, bL: { el: [5, 3], ha: [8, 6] }, cerca: [[19, 49], [17, 57], 'plano'], lejos: [[26, 48], [27, 56], 'plano'] },
      { dx: -2, hx: 1, bC: { el: [-3, 5], ha: [-4, 10] }, bL: { el: [3, 5], ha: [4, 10] } }].map((f, i) => ({ ...ML, capa: i / 6, ojos: 'alarma', ...f })),
    /* en cuclillas, mirando algo en el suelo; y señalándolo */
    agachado: [0, 0, 1, 0].map((s, i) => ({ ...SQ, capa: i / 4, hy: 2 + s, ojos: i === 3 ? 'parpadeo' : 'neutro' })),
    agachadoSenala: [0, 1].map((s, i) => ({ ...SQ, capa: i / 2, hx: 3, hy: 3, bL: { el: [6, 5], ha: [10 + s, 10 + s] }, indiceL: true })),
    /* abre una caja que tiene delante (SKI.SITIO.abreCaja.caja), mete la mano y saca un papel, que se queda mirando; guardaPapel lo devuelve y cierra */
    abreCaja: skiInter4([[0, SQ], [.2, { ...SQ, bC: { el: [5, 6], ha: [11, 9] }, bL: { el: [6, 6], ha: [12, 10] } }], [.4, { ...SQ, bC: { el: [6, 3], ha: [11, 3] }, bL: { el: [7, 3], ha: [12, 4] } }],
      [.58, { ...SQ, hx: 3, hy: 3, bC: { el: [6, 3], ha: [11, 3] }, bL: { el: [6, 7], ha: [11, 12] } }], [.8, { ...SQ, hx: 2, hy: 1, papel: true, bC: { el: [5, 5], ha: [10, 7] }, bL: { el: [6, 3], ha: [9, -1] } }],
      [1, { ...SQ, hx: 2, hy: 1, papel: true, bC: { el: [4, 5], ha: [10, 6] }, bL: { el: [6, 3], ha: [9, -1] }, ojos: 'alarma' }]]),
    guardaPapel: skiInter4([[0, { ...SQ, hx: 2, hy: 1, papel: true, bL: { el: [6, 3], ha: [9, -1] } }], [.4, { ...SQ, hx: 3, hy: 3, papel: true, bC: { el: [6, 3], ha: [11, 3] }, bL: { el: [6, 7], ha: [11, 12] } }],
      [.6, { ...SQ, bC: { el: [6, 3], ha: [11, 3] }, bL: { el: [7, 3], ha: [12, 4] } }], [.85, { ...SQ, bC: { el: [5, 6], ha: [11, 9] }, bL: { el: [6, 6], ha: [12, 10] } }], [1, SQ]], 12),
    /* «Ese no.»: la palma delante del hocico de Brusca, sin mirarla */
    mano: [{ bL: { el: [3, 6], ha: [5, 10] } }, { bL: { el: [5, 5], ha: [9, 9] } }, { bL: { el: [6, 5], ha: [12, 9] }, palma: true }, { bL: { el: [6, 5], ha: [13, 9] }, palma: true }].map((f, i) => ({ ...ML, capa: i / 4, ojos: 'sarcasmo', ...f })),
    /* señalar hacia delante (con la izquierda) y hacia atrás (con el índice de éter) */
    senala: [{ bL: { el: [4, 5], ha: [7, 7] } }, { bL: { el: [5, 2], ha: [10, 2] }, indiceL: true }, { hx: 1, bL: { el: [6, 0], ha: [12, 0] }, indiceL: true }].map((f, i) => ({ ...ML, capa: i / 3, ...f })),
    senalaAtras: [{ bC: { el: [-3, 5], ha: [-6, 7] } }, { bC: { el: [-5, 2], ha: [-10, 1] }, indiceC: true }, { hx: -1, bC: { el: [-6, 0], ha: [-12, -1] }, indiceC: true }].map((f, i) => ({ ...ML, capa: i / 3, ...f })),
    /* escucha: quieto, la cabeza ladeada y la mano en la capucha */
    escucha: [0, 0, 1, 0].map((s, i) => ({ ...ML, capa: i / 4, hx: -1 - s, hy: 1, ojos: i === 1 ? 'parpadeo' : 'neutro', bL: { el: [4, -1], ha: [5, -8 - s] } })),
    /* firma sin leer (la pluma, en la mano de éter; la lengua de Pliego va a R.mano): mira a otra parte */
    firma: [[0, 0], [2, -1], [1, 0], [3, -1]].map(([a, b], i) => ({ ...ML, capa: i / 4, brazoDelante: true, pluma: true, hx: -2, ojos: 'sarcasmo', bC: { el: [5, 5], ha: [10 + a, 8 + b] }, bL: { el: [-2, 5], ha: [1, 9] } })),
    /* trepa a una balda alta: alcanza el canto, salta, se cuelga, sube a pulso, echa la rodilla y se pone de pie (la altura la pone la escena: skiTrepaYSK) */
    trepa: skiInter4([[0, { ...ML, brazoDelante: true, hy: -1, bC: { el: [3, -5], ha: [6, -11] }, bL: { el: [4, -5], ha: [7, -11] } }],
      [.2, { ...ML, brazoDelante: true, dy: 4, hy: -1, bC: { el: [3, -5], ha: [6, -11] }, bL: { el: [4, -5], ha: [7, -11] }, cerca: [[23, 50], [20, 57], 'plano'], lejos: [[28, 49], [26, 56], 'plano'] }],
      [.38, { ...ML, brazoDelante: true, dy: -3, hy: -1, vuelo: .15, bC: { el: [2, -6], ha: [4, -12] }, bL: { el: [3, -6], ha: [5, -12] }, cerca: [[21, 46], [20, 54], 'aire'], lejos: [[26, 45], [27, 53], 'aire'], ojos: 'dolor' }],
      [.56, { ...ML, brazoDelante: true, dy: -3, hy: -1, bC: { el: [6, -1], ha: [6, -7] }, bL: { el: [7, -1], ha: [7, -7] }, cerca: [[24, 44], [21, 51], 'aire'], lejos: [[29, 45], [31, 52], 'aire'], ojos: 'dolor' }],
      [.72, { ...ML, brazoDelante: true, dx: 2, hx: 3, hy: 2, bC: { el: [4, 4], ha: [8, 8] }, bL: { el: [5, 4], ha: [9, 8] }, cerca: [[27, 43], [23, 49], 'aire'], lejos: [[27, 47], [29, 55], 'aire'], ojos: 'dolor' }],
      [.87, { ...SQ, dx: 2, bC: { el: [4, 6], ha: [9, 10] }, bL: { el: [3, 6], ha: [7, 10] } }], [1, { ...ML }]], 16),
    /* baja de la balda: se agacha, se sienta en el canto, se deja caer y aterriza (skiBajaYSK) */
    bajaBalda: skiInter4([[0, { ...ML }], [.2, { ...SQ }], [.42, { ...ML, dy: 21, bajoSuelo: true, sentado: 1, cerca: [[29, 59], [30, 70], 'aire'], lejos: [[33, 58], [34, 69], 'aire'], bC: { el: [-2, 6], ha: [-1, 11] }, bL: { el: [2, 6], ha: [3, 11] } }],
      [.52, { ...ML, dy: 21, bajoSuelo: true, sentado: 1, hx: 2, hy: 2, cerca: [[29, 59], [31, 70], 'aire'], lejos: [[33, 58], [35, 69], 'aire'], bC: { el: [-2, 6], ha: [-1, 11] }, bL: { el: [2, 6], ha: [3, 11] } }],
      [.6, { ...ML, dy: -1, vuelo: -.3, bC: { el: [-5, -1], ha: [-9, -6] }, bL: { el: [5, -1], ha: [9, -6] }, cerca: [[21, 46], [20, 54], 'aire'], lejos: [[26, 45], [27, 53], 'aire'], ojos: 'alarma' }],
      [.8, { ...ML, dy: -1, vuelo: -.3, bC: { el: [-6, -2], ha: [-10, -7] }, bL: { el: [6, -2], ha: [10, -7] }, cerca: [[21, 46], [20, 54], 'aire'], lejos: [[26, 45], [27, 53], 'aire'], ojos: 'alarma' }],
      [.88, { ...SQ, hx: 1, hy: 1, dy: 9, bC: { el: [-4, 4], ha: [-7, 7] }, bL: { el: [5, 4], ha: [8, 7] }, brazoDelante: false }], [1, { ...ML }]], 16),
    /* se carga una figura rígida a la espalda: recula, se agacha, la agarra por encima de los hombros y se la echa encima (SKI.carga) */
    carga: skiInter4([[0, { ...ML }], [.3, { ...ML, dy: 6, hx: 1, hy: 1, cerca: [[23, 50], [20, 57], 'plano'], lejos: [[29, 49], [27, 56], 'plano'], bC: { el: [-4, -2], ha: [-7, -7] }, bL: { el: [-3, -3], ha: [-6, -8] } }],
      [.6, { ...ML, dy: 5, dx: 1, hx: 3, hy: 3, cerca: [[23, 50], [20, 57], 'plano'], lejos: [[29, 49], [27, 56], 'plano'], bC: { el: [-4, -2], ha: [-7, -7] }, bL: { el: [-3, -3], ha: [-6, -8] }, ojos: 'dolor' }], [1, CARGA]], 16),
    cargaAnda: SKI_ANIM_34.andar.map((f, i) => ({ ...f, ...ML, dy: (f.dy || 0) + 2, dx: 1, hx: 2, hy: 2, bC: CARGA.bC, bL: CARGA.bL, ojos: 'sarcasmo' })),
    /* una en cada hombro, como dos tablones: los pies por delante, en las manos, y las cabezas hacia atrás */
    carga2: [0, 0, 1, 0].map((s, i) => ({ ...DOS, capa: i / 4, dy: 1 + s, ojos: i === 3 ? 'parpadeo' : 'sarcasmo' })),
    carga2Anda: SKI_ANIM_34.andar.map((f, i) => ({ ...f, ...ML, dy: (f.dy || 0) + 1, brazoDelante: true, bC: DOS.bC, bL: DOS.bL, ojos: 'sarcasmo' })),
    /* se asoma al agujero del pecho de la figura que tiene delante */
    miraPecho: [0, 1, 1, 0].map((s, i) => ({ ...ML, capa: i / 4, dx: 1, dy: 3, hx: 5 + s, hy: 4, cerca: [[21, 49], [19, 57], 'plano'], lejos: [[27, 48], [26, 56], 'plano'], bC: { el: [2, 6], ha: [6, 10] }, bL: { el: [3, 6], ha: [7, 10] }, ojos: i === 2 ? 'parpadeo' : s ? 'brillo' : 'neutro' })),
    /* se la baja de la espalda y la planta de pie delante de él (no pesa nada): SKI.carga da el camino */
    ponePie: Array.from({ length: 16 }, (_, i) => { const u = i / 15, A = ski5Ancla(SKI5_PONE, u), ag = Math.max(3, Math.min(24, 47 - A.pies[1])), W = [22 + A.pies[0] + sin(A.ang) * ag, 60 - A.pies[1] - cos(A.ang) * ag], k = u * u * (3 - 2 * u), dx = r(1 - k), dy = r(2 * (1 - k));
      const suelta = u > .93, f = { ...ML, capa: (i % 8) / 8, dx, dy, hx: r(2 - k), hy: u > .2 && u < .75 ? -1 : r(2 * (1 - k)), brazoDelante: u > .3, ojos: u > .85 ? 'neutro' : 'sarcasmo' };
      if (!suelta) { f.bC = ski5Brazo([16 + dx, 25 + dy], W); f.bL = ski5Brazo([29 + dx, 24 + dy], [W[0] + 3, W[1] - 1]); }
      return f; }),
    /* se mira la mano de éter… y la pone junto a la del otro (R.mano) */
    miraMano: skiInter4([[0, { ...ML }], [.3, { ...ML, brazoDelante: true, hx: 1, hy: 2, bC: { el: [5, 4], ha: [11, 0] } }], [.55, { ...ML, brazoDelante: true, hx: 2, hy: 3, bC: { el: [5, 4], ha: [11, -1] }, ojos: 'triste' }],
      [1, { ...ML, brazoDelante: true, dx: 3, hx: 1, hy: 3, bC: { el: [6, 5], ha: [13, 10] }, ojos: 'triste' }]], 16),
    /* coge la etiqueta de la muñeca del que tiene delante y la gira hacia la luz */
    leeEtiqueta: skiInter4([[0, { ...ML }], [.3, { ...ML, dx: 1, hx: 1, hy: 2, bL: { el: [4, 6], ha: [8, 11] } }], [.5, { ...ML, dx: 1, hx: 1, hy: 2, bL: { el: [4, 6], ha: [8, 11] }, tag: 1 }],
      [.75, { ...ML, dx: 1, hx: 1, bL: { el: [6, 3], ha: [9, 1] }, tag: 2 }], [1, { ...ML, dx: 1, hx: 1, hy: -1, bL: { el: [6, 1], ha: [9, -5] }, tag: 1 }]], 16),
    /* lo mismo, de corrido (para ir de una en una cada vez más deprisa: o.lento < 1) */
    leeRapido: [{ dx: 1, hx: 1, hy: 2, bL: { el: [4, 6], ha: [8, 11] } }, { dx: 1, hx: 1, hy: 1, bL: { el: [5, 4], ha: [9, 5] }, tag: 2 }, { dx: 1, hx: 1, hy: -1, bL: { el: [6, 1], ha: [9, -5] }, tag: 1 }, { dx: 1, hx: 1, hy: -1, bL: { el: [6, 1], ha: [9, -5] }, tag: 1, ojos: 'alarma' }].map((f, i) => ({ ...ML, capa: i / 4, ...f })),
    /* le quita el polvo con la manga a la figura que tiene delante */
    limpia: Array.from({ length: 6 }, (_, i) => { const a = i / 6 * PI2, c = r(2.4 * cos(a)), s = r(3 * sin(a)); return { ...ML, capa: i / 6, dx: 1, hx: 1, hy: 1, bL: { el: [5, 2], ha: [10 + c, 2 + s] }, fx: i % 3 === 0 ? ['polvo'] : [], polvo: [[41 + c, 20 + s]] }; }),
    /* AGUANTA: de espaldas contra la estantería que se le viene encima */
    aguanta: [0, 1, 2, 3].map(i => tiembla(AG, i)),
    aguantaClava: skiInter4([[0, AG], [.25, { ...AG, manosLibres: false, bC: { el: [-3, 4], ha: [-5, 8], esp: 205 } }], [.55, { ...AG, manosLibres: false, bC: { el: [-4, -3], ha: [-5, -9], esp: -75 }, ojos: 'alarma' }],
      [.8, { ...PUN, bC: { el: [-2, 3], ha: [-1, 7], esp: -47 } }], [1, PUN]], 12),
    aguantaPuntal: [0, 1, 2, 3].map(i => tiembla(PUN, i)),
    /* el CRAC del hombro derecho */
    aguantaCrac: [{}, { dy: 8, hC: 2, hx: 2, hy: 4, fx: ['chispa'], chispa: [7, 29], ojos: 'alarma' }, { dy: 8, hC: 3, hx: 2, hy: 5, fx: ['chispa', 'sudor'], chispa: [5, 27], ojos: 'dolor' }, { dy: 7, hC: 2, hx: 2, hy: 4, ojos: 'dolor' }, { dy: 7, hC: 1, hx: 1, hy: 4, ojos: 'dolor' }, { dy: 6, hC: 1, hx: 1, hy: 3, ojos: 'triste' }].map((f, i) => skiPunta4({ ...PUN, capa: i / 6, ...f })),
    /* mueve un hombro; mueve el otro */
    aguantaHombros: [[0, 0, 0], [-2, 0, -1], [-3, 0, -1], [-1, 0, 0], [0, 0, 0], [0, -2, 1], [0, -3, 1], [0, -1, 0], [0, 0, 0]].map(([hC, hL, hx], i) => skiPunta4({ ...PUN, capa: i / 9, hC, hL, hx: 1 + hx, ojos: i === 4 || i === 8 ? 'parpadeo' : 'neutro' })),
    /* sigue aguantando, ya sin temblar: respira */
    aguantaRespira: [0, -1, -1, 0].map((d, i) => skiPunta4({ ...PUN, capa: i / 4, dy: 6 + d, hombros: d, ojos: i === 3 ? 'parpadeo' : 'triste', fx: i === 1 ? ['sudor'] : [] })),
    /* palpa una puerta buscando el pomo: las dos manos, arriba y abajo */
    palpa: [[-4, 8], [0, 4], [5, -1], [9, -5], [5, -1], [0, 4]].map(([a, b], i) => ({ ...ML, capa: i / 6, brazoDelante: true, dx: 1, hx: 1, hy: [0, 1, 2, 1, 0, -1][i], ojos: i === 4 ? 'parpadeo' : 'sarcasmo', bC: { el: [5, 2 + (a >> 1)], ha: [10, a] }, bL: { el: [6, 2 + (b >> 1)], ha: [11, b] }, palma: true })),
    /* descuelga la etiqueta de su clavo (SKI.SITIO.descuelga.clavo) y le da la vuelta */
    descuelga: skiInter4([[0, { ...ML }], [.4, { ...ML, hx: 1, hy: -1, bL: { el: [5, -3], ha: [9, -8] } }], [.6, { ...ML, hx: 1, hy: -1, bL: { el: [5, -3], ha: [9, -8] }, tag: 1 }],
      [.78, { ...ML, hx: 1, hy: 1, bL: { el: [5, 2], ha: [8, 0] }, tag: 2 }], [1, { ...ML, hx: 1, hy: 2, bL: { el: [4, 5], ha: [6, 5] }, tag: 3 }]], 12),
    /* escribe en el reverso con el índice derecho, que es de éter y pinta negro (o.tinta: 0 · 1 · 2 renglones) */
    escribeDedo: [[0, 0], [1, 1], [2, 0], [3, 1], [1, 2], [2, 1]].map(([a, b], i) => ({ ...ML, capa: i / 6, brazoDelante: true, hx: 1, hy: 2, bL: { el: [4, 5], ha: [6, 5] }, tag: 3, bC: { el: [6, 5], ha: [12 + a, 0 + b] }, indiceC: true, ojos: i === 5 ? 'parpadeo' : 'neutro' })),
    /* se lo piensa: el índice en la barbilla de la máscara, mirando arriba */
    piensa: [0, 1].map((s, i) => ({ ...ML, capa: i / 2, brazoDelante: true, hx: 1, hy: -1, bL: { el: [4, 5], ha: [6, 5] }, tag: 3, bC: { el: [5, 3], ha: [9, -4 - s] }, indiceC: true, ojos: s ? 'sarcasmo' : 'neutro' })),
    cuelga: skiInter4([[0, { ...ML, hx: 1, hy: 2, bL: { el: [4, 5], ha: [6, 5] }, tag: 3 }], [.5, { ...ML, hx: 1, hy: -1, bL: { el: [5, -3], ha: [9, -8] }, tag: 3 }], [.7, { ...ML, hx: 1, hy: -1, bL: { el: [5, -3], ha: [9, -8] } }], [1, { ...ML }]], 12),
    /* sentado en la balda (como sentadoBalda), rascándole la cabeza a Brusca con la izquierda, sin mirar (R.manoI) */
    rasca: [0, 1, 0, -1].map((s, i) => ({ ...SENT[i], bL: { el: [4, 4], ha: [9 + s, 7 + (i % 2)] } })),
    /* mira atrás por encima del hombro */
    miraAtras: [{ hx: -1 }, { hx: -1, cabezaAtras: true }, { hx: -2, cabezaAtras: true, ojos: 'neutro' }, { hx: -2, cabezaAtras: true, ojos: 'parpadeo' }, { hx: -2, cabezaAtras: true, ojos: 'neutro' }].map((f, i) => ({ capa: i / 5, ...f })),
  });
  Object.assign(SKI_ANIM_T_34, { cruz: .5, apoyado: .5, apoyadoSusto: .09, agachado: .5, agachadoSenala: .5, abreCaja: .14, guardaPapel: .12, mano: .08, senala: .09, senalaAtras: .09, escucha: .6, firma: .1, trepa: .12, bajaBalda: .11,
    carga: .12, cargaAnda: .13, carga2: .45, carga2Anda: .13, miraPecho: .5, ponePie: .12, miraMano: .16, leeEtiqueta: .1, leeRapido: .12, limpia: .1, aguanta: .12, aguantaClava: .09, aguantaPuntal: .12, aguantaCrac: .1, aguantaHombros: .2,
    aguantaRespira: .5, palpa: .16, descuelga: .12, escribeDedo: .11, piensa: .8, cuelga: .12, rasca: .16, miraAtras: .14 });
  /* de frente (el plano general de las diez figuras): aguanta con las manos por encima de los hombros */
  SKI_ANIM_FRENTE.aguanta = [0, 1, 0, -1].map((s, i) => ({ capa: i / 4, bob: 3 + (i === 2 ? 1 : 0), dx: s, hy: 1, pI: { dx: -2 }, pD: { dx: 2 }, bI: { sh: [13, 26], el: [8, 22], ha: [10, 15] }, bD: { sh: [32, 26], el: [37, 22], ha: [35, 15] }, ojos: i === 3 ? 'alarma' : 'dolor', fx: i % 2 ? ['sudor'] : [] }));
  SKI_ANIM_T_FRENTE.aguanta = .12;
  /* de espaldas: palpa la puerta del fondo (las manos asoman a los lados de la capucha) */
  SKI_ANIM_ESPALDA.palpa = [[8, 20], [14, 12], [20, 4], [14, 12]].map(([a, b], i) => ({ capa: i / 4, bob: i % 2, manos: [[7, a], [36, b]] }));
  SKI_ANIM_T_ESPALDA.palpa = .16;
}
/* =====================================================================
   CAPÍTULO 6 · «Paga doble» (K4). Todo con las manos libres (Ganga en la vaina) salvo engancha, tira (Ganga en la mano).
   · los parches nuevos: antebrazoD (+ antebrazoU 0…1: 0 = el mordisco recién dado, la manga rota; sube el éter de la muñeca al codo y se cierra),
     y para los capítulos 7 y 8: piernaD (+ piernaU 0…1: la pierna derecha ENTERA, el éter sube del pie a la cadera) y orejaI (+ orejaU 0…1: la oreja izquierda,
     un bulto de éter en el borde de la capucha). Van en las cuatro vistas donde se ven;
   · lo que lleva puesto: gorro (el de papel de periódico) y tapete (el de ganchillo, de capa, atado al cuello), en todas las vistas y poses de pie y sentado;
   · lo que lleva en la mano (dentro del cuadro): taza (la taza vacía, en la mano de éter, con el meñique estirado) y bolsa (la de botones, 0…40: adelgaza);
   · la pradera: lana (anda hundido hasta la cintura: o.cintura corta el cuadro), miraArriba, susto;
   · el Regimiento: girado (de espaldas, mirando por encima del hombro), firme;
   · la Corte: taza, bebe, sentadoMesa, nudillos (sentado) y nudillosPie, miraManoSentado (todas sentadas menos nudillosPie);
   · el enredo: cambia (o.u; o.de 'gorro' | 'tapete'), empuja, cabezazo, agachadoAnda;
   · el tesoro: puntillas, engancha, tira, arrastra, correLlave, meteBrazo, echa; el rellano: ariete, gira, cuentaBotones, llora.
   SKI.llave(anim, i) → dónde va la Llave que maneja (px desde el punto entre sus pies; x hacia donde mira, y hacia arriba).
   ===================================================================== */
/* los ojos que miran hacia arriba (un píxel más alto que los de siempre) */
SKI_OJOS.arriba = ['MRRM', 'RGOR', 'ROOR', 'MRRM', 'MMMM'];
SKI_OJOS_LADO.arriba = ['MRR', 'RGO', 'ROO', 'MRR', 'MMM'];
/* la proyección de p sobre el segmento a→b: { u (0 en a, 1 en b), d (distancia) } */
function ski6Seg(p, a, b) { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, u = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2, qx = a[0] + vx * u - p[0], qy = a[1] + vy * u - p[1]; return { u, d: Math.hypot(qx, qy) }; }
/* lo que era tela, plata o cuero, en éter (claro → e, medio → E, oscuro → u) */
const ski6AEter = c => 'JSWg'.includes(c) ? 'e' : 'abfd'.includes(c) ? 'u' : 'E';
/* el ANTEBRAZO DERECHO en éter, sobre la capa del brazo (coordenadas de dibujo): de la muñeca (ha) al codo (el), hasta donde haya subido (U) */
function ski6Antebrazo(g, el, ha, U) {
  U = U === undefined ? 1 : Math.max(0, Math.min(1, U)); const x0 = Math.floor(Math.min(el[0], ha[0])) - 3, x1 = Math.ceil(Math.max(el[0], ha[0])) + 3, y0 = Math.floor(Math.min(el[1], ha[1])) - 3, y1 = Math.ceil(Math.max(el[1], ha[1])) + 3;
  const lim = 1 - U, mid = [(el[0] + ha[0]) / 2, (el[1] + ha[1]) / 2];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = skiGet(g, x, y); if (!'JAaSsWbB'.includes(c)) continue; const P = ski6Seg([x, y], el, ha); if (P.u < .08 || P.u > 1.02 || P.d > 2.3) continue;
    if (P.u < lim) { if (U < 1 && ((Math.abs(x - mid[0]) + Math.abs(y - mid[1])) % 3 === 0) && P.d < 1.4 && U < .5) skiSet(g, x, y, 'K'); continue; }   /* la manga mordida: las marcas de los dientes */
    let ch = ski6AEter(c); if (U < 1 && P.u - lim < .14) ch = (x + y) % 2 ? 'q' : 'e';
    skiSet(g, x, y, ch); }
  if (U >= 1) for (const k of [.3, .72]) { const q = [Math.round(el[0] + (ha[0] - el[0]) * k), Math.round(el[1] + (ha[1] - el[1]) * k)]; if ('Eeu'.includes(skiGet(g, q[0], q[1]))) skiSet(g, q[0], q[1], 'q'); }
}
/* la PIERNA DERECHA entera en éter: todo lo de la capa de la pierna dentro de la caja [x0, y0]–[x1, y1], del pie (y1) hacia arriba hasta donde haya subido (U) */
function ski6Pierna(g, x0, y0, x1, y1, U) {
  U = U === undefined ? 1 : Math.max(0, Math.min(1, U)); const lim = y1 - U * (y1 - y0 + 1);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = skiGet(g, x, y); if (c === '.' || !'gDdfsSWBb'.includes(c)) continue;
    if (y < lim) { if (U < 1 && U < .5 && y > lim - 4 && (x + y) % 3 === 0) skiSet(g, x, y, 'K'); continue; }   /* la grieta, por encima del frente */
    let ch = ski6AEter(c); if (U < 1 && y - lim < 1.5) ch = (x + y) % 2 ? 'q' : 'e'; skiSet(g, x, y, ch); }
  if (U >= 1) { for (const [a, b] of [[0, .3], [1, .62]]) { const y = Math.round(y0 + (y1 - y0) * b); for (let x = x0; x <= x1; x++) if (skiGet(g, x, y) === 'E') { if (a === 0 || x % 2) skiSet(g, x, y, 'q'); break; } } }
}
/* la OREJA IZQUIERDA: un bulto de éter en el borde de la capucha (c = su centro en la rejilla, lado = hacia dónde sale), cerrándose de abajo arriba (U) */
function ski6Oreja(g, c, lado, U) {
  U = U === undefined ? 1 : Math.max(0, Math.min(1, U)); const F = lado > 0 ? ['.KK.', 'KEeK', 'KqEK', 'KEEK', 'KuEK', '.KK.'] : ['.KK.', 'KeEK', 'KEqK', 'KEEK', 'KEuK', '.KK.'], lim = 4 - U * 4;
  F.forEach((row, j) => { for (let i = 0; i < 4; i++) { const ch = row[i]; if (ch === '.') continue; const r = g[SKI_OY + c[1] - 3 + j], x = SKI_OX + c[0] - 1 + i; if (!r || r[x] === undefined) continue;
    const den = 'EequKq'.includes(ch) && j >= 1 && j <= 4; if (den && j < 1 + lim) { r[x] = U < 1 && (i + j) % 2 && j > lim - 1 ? 'K' : r[x] === '.' ? 'K' : r[x]; continue; }
    r[x] = U < 1 && den && j - 1 - lim < 1 ? ((i + j) % 2 ? 'q' : 'e') : ch; } });
}
/* EL GORRO DE PAPEL DE PERIÓDICO, plegado en barco: base en (cx, by) de la rejilla de dibujo, 19 px de ancho. inc: −1 … 1 ladeado */
function ski6Gorro(g, cx, by, inc = 0) {
  for (let j = 0; j <= 8; j++) { const y = by - j, hw = Math.round(9.5 - j * 1.05), sh = Math.round(inc * j * .3);
    for (let x = cx - hw + sh; x <= cx + hw + sh; x++) { const lx = x - cx - sh; let c = '|'; if (lx < -hw + 2) c = '!'; if (j >= 6) c = lx < 0 ? '|' : '!';
      if (j > 0 && j < 6 && (lx * 3 + j * 7) % 5 === 0 && Math.abs(lx) < hw - 1) c = '$';   /* la letra del periódico */
      if (j > 0 && j < 6 && (lx + j) % 7 === 0 && Math.abs(lx) < hw - 2) c = ':';
      skiSet(g, x, y, c); } }
  for (let x = cx - 10; x <= cx + 10; x++) { skiSet(g, x, by + 1, x % 4 ? '!' : ':'); skiSet(g, x, by, x === cx - 10 ? '!' : '|'); }   /* el doblez del ala */
  skiSet(g, cx + Math.round(inc * 2.4), by - 9, '|'); skiSet(g, cx - 3, by - 1, '$'); skiSet(g, cx - 2, by - 1, '$'); skiSet(g, cx + 2, by - 2, '$');
}
/* EL TAPETE DE GANCHILLO, de capa: cuelga de los hombros (cx, y0 = la línea de los hombros), ancho 2·rx, largo; vista: 'tres4' | 'lado' | 'frente' | 'espalda' */
function ski6Tapete(g, cx, y0, vista) {
  const rx = vista === 'lado' ? 6 : vista === 'frente' ? 11 : vista === 'espalda' ? 12 : 6, largo = vista === 'frente' ? 5 : vista === 'tres4' ? 10 : 13, dx0 = vista === 'lado' ? -4 : vista === 'tres4' ? -7 : 0;
  for (let j = 0; j <= largo; j++) { const k = j / largo, hw = rx + Math.round(2 * k), pico = (x) => (Math.abs(x) % 4 < 2 ? 0 : 1);
    for (let x = -hw; x <= hw; x++) { const X = cx + dx0 + x + Math.round(vista === 'tres4' ? -2 * k : 0), y = y0 + j; if (j === largo && pico(x)) continue;
      const anillo = Math.round(Math.hypot(x * .9, j * 1.3)) % 3, hueco = j > 1 && j < largo - 1 && anillo === 0 && (x + j) % 2 === 0;
      if (hueco) continue; skiSet(g, X, y, j === largo || j === largo - 1 && pico(x) ? '!' : anillo === 1 ? '|' : (x + j) % 3 ? '|' : '!'); } }
}
/* el nudo del tapete bajo la barbilla (lo que se ve por delante) */
function ski6Nudo(g, x, y) { skiPut(g, x - 1, y, ['|!|', '!|!', '.|.', '|.!']); }
/* LA TAZA vacía en la mano (ha), con el platito si va en la mesa; vuelca: la inclinación al beber (0 · 1 · 2) */
function ski6Taza(g, ha, vuelca = 0) { const x = Math.round(ha[0]), y = Math.round(ha[1]);
  if (vuelca >= 2) skiPut(g, x - 1, y - 4, ['.ZO.', 'ZWWO', 'WWWs', '.Ws.', '..W.']);
  else if (vuelca) skiPut(g, x - 1, y - 4, ['ZOO.', 'WWWO', 'WWWs', '.WWs']);
  else skiPut(g, x - 1, y - 4, ['OOOO', 'ZWWWs', 'WWWWs', '.WWs.']);
  skiSet(g, x - 2, y + 1, 'E'); skiSet(g, x - 3, y + 1, 'q'); }   /* el meñique, estirado */
/* LA BOLSA DE BOTONES en las manos: n 0…40 (adelgaza), v 0…1 volcada (la boca hacia abajo y los botones cayendo), abierta */
function ski6Bolsa(g, ha, n = 40, v = 0, cae = 0) { const x = Math.round(ha[0]), y = Math.round(ha[1]), q = Math.sqrt(Math.max(0, Math.min(40, n)) / 40), rx = Math.round(1 + 2.4 * q), ry = Math.round(1 + 2.6 * q);
  const vol = v > .5, cy = vol ? y - 2 : y + 1 + ry;
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if (i * i / ((rx + .5) * (rx + .5)) + j * j / ((ry + .5) * (ry + .5)) <= 1) skiSet(g, x + i, cy + j, i === -rx || j === -ry ? 'P' : (i + j * 2) % 5 === 0 ? 'p' : 'P');
  const bo = vol ? cy + ry + 1 : cy - ry - 1; skiSet(g, x - 1, bo, 'l'); skiSet(g, x, bo, 'l'); skiSet(g, x + 1, bo, 'l'); skiSet(g, x, vol ? bo + 1 : bo - 1, 'p');
  if (vol && cae > 0) { const C = ['X', 'V', 'Y', 'c', 'O']; for (let k = 0; k < Math.min(6, Math.round(cae * 6)); k++) skiSet(g, x + ((k * 3) % 5) - 2, bo + 2 + k * 2 + (k % 2), C[k % 5]); } }
/* la máscara que asoma por el borde de la capucha cuando está de espaldas y mira por encima del hombro */
function ski6Asoma(g, ojos = 'neutro') {
  for (let y = 9; y <= 19; y++) { const x0 = y < 11 ? 32 : y > 17 ? 32 : 31; for (let x = x0; x <= 33; x++) if (!(y === 19 && x === 33)) skiSet(g, x, y, x === 33 ? 'm' : 'M'); }
  const E = { neutro: ['RO', 'OG', 'RO'], sarcasmo: ['nn', 'RO', 'RR'], alarma: ['RO', 'OG', 'OO', 'RR'], parpadeo: ['MM', 'MM', 'RR'], risa: ['MM', 'OO', 'MM'], arriba: ['RO', 'OG', 'RR'] }[ojos] || ['RO', 'OG', 'RO'];
  skiPut(g, 32, 12, E); skiSet(g, 31, 17, 'E'); skiSet(g, 32, 16, 'E'); }
/* lágrimas de alegría: gotas que bajan de los ojos (i = cuadro); cabeza en (hx, hy) */
function ski6Lagrimas(g, i, X, Y) { for (const [ex, f] of [[21, 0], [27, 2]]) { const k = (i + f) % 4; skiSet(g, ex + X, 15 + Y + k, 'c'); if (k > 1) skiSet(g, ex + X, 14 + Y + k - 1, 'Z'); skiSet(g, ex + X + (f ? 1 : -1), 19 + Y + ((k + 1) % 4), 'c'); } }
/* lo de la mano CERCANA del capítulo 6: la taza y la bolsa de botones */
function ski6Cerca(g, ha, o) { if (o.taza) ski6Taza(g, ha, o.taza === true ? 0 : o.taza - 1); if (o.bolsa !== undefined && o.bolsa !== false) ski6Bolsa(g, ha, o.bolsa === true ? 40 : o.bolsa, o.bolsaV || 0, o.bolsaCae || 0); }
/* lo que lleva puesto, encima del cuadro ya compuesto: el gorro (y el que lleva en la mano: gorroMano [x, y]); el tapete va DENTRO de cada vista (por detrás de los brazos) */
function ski6Encima(out, vista, op) {
  const lay = (g) => skiStamp(out, skiOutline(g)), X = op.dx || 0, Y = vista === 'frente' || vista === 'espalda' ? op.bob || 0 : op.dy || 0, hx = vista === 'espalda' ? 0 : op.hx || 0, hy = vista === 'espalda' ? 0 : op.hy || 0;
  if (op.gorro && !op.gorroMano && !op.tumbado && !op.bola && !op.croqueta) { const g = skiBlank(), cx = vista === 'lado' ? 20 : vista === 'tres4' ? (op.cabezaAtras ? 23 : 22) : 22; ski6Gorro(g, cx + X + hx, 2 + Y + hy, vista === 'lado' ? -.6 : op.gorroInc || 0); lay(g); }
  if (op.gorroMano) { const g = skiBlank(); ski6Gorro(g, op.gorroMano[0], op.gorroMano[1], .8); lay(g); }
  if (op.tapeteMano) { const g = skiBlank(), [a, b] = op.tapeteMano; for (let j = 0; j < 7; j++) for (let i = -6; i <= 6; i++) { if (j > 4 && Math.abs(i) % 3 === 2) continue; if ((i + j) % 3 === 0 && j > 0 && j < 5) continue; skiSet(g, a + i, b + j, j > 4 ? '!' : (i + j) % 2 ? '|' : '!'); } lay(g); }
  if (op.lagrimas !== undefined && vista === 'tres4') ski6Lagrimas(out, op.lagrimas, X + hx, Y + hy);
}
/* el tapete dentro de cada vista: por detrás (capa sobre la espalda, antes del cuerpo) y el nudo por delante (después de la cabeza) */
function ski6TapeteDetras(vista, op) { const g = skiBlank(), X = op.dx || 0, Y = vista === 'frente' || vista === 'espalda' ? op.bob || 0 : op.dy || 0;
  if (vista === 'tres4') ski6Tapete(g, 22 + X, 22 + Y + (op.hombros || 0), 'tres4'); else if (vista === 'lado') ski6Tapete(g, 19 + X, 20 + Y, 'lado'); else if (vista === 'espalda') ski6Tapete(g, 22 + X, 19 + Y, 'espalda'); else ski6Tapete(g, 22 + X, 21 + Y, 'frente');
  return g; }
{ const r = Math.round, sin = Math.sin, cos = Math.cos, PI2 = Math.PI * 2, ML = { manosLibres: true }, AND = SKI_ANIM_34.andar, COR = SKI_ANIM_34.correr, SENT = SKI_ANIM_34.sentadoBalda;
  const sube = (leg, d) => [[leg[0][0], leg[0][1] + d], [leg[1][0], leg[1][1] + d], leg[2]];
  /* sentado en una silla de muñeca (como sentadoBalda: el asiento es el suelo del sprite), con las manos libres */
  const SE = SENT.map(f => { const q = { ...f, ...ML }; delete q.bC; return q; });
  const S0 = { ...SE[0], bC: { el: [3, 6], ha: [8, 9] }, bL: { el: [3, 6], ha: [7, 10] } };
  const SQ = { ...ML, dy: 12, hx: 2, hy: 2, cerca: [[28, 51], [23, 57], 'plano'], lejos: [[33, 50], [29, 56], 'plano'], brazoDelante: true, bC: { el: [4, 5], ha: [10, 6] }, bL: { el: [2, 5], ha: [4, 10] } };
  /* las manos a la espalda, agarrando la anilla de la Llave que arrastra */
  const ATRAS = { bC: { el: [-3, 5], ha: [-6, 9] }, bL: { el: [-4, 5], ha: [-8, 9] } };
  /* las manos en la anilla de la Llave metida en la pared (eje 10 px por delante, a 30 de alto; radio 7): fase a */
  const giraF = (i, n) => { const a = i / n * PI2, c = cos(a), dy = r(1 - 2.2 * c), H = [32, 30 - r(7 * c)];
    return { ...ML, capa: i / n, brazoDelante: true, dx: 1, dy: Math.max(0, dy), hx: 2, hy: Math.max(0, r(1.5 - 1.5 * c)), cerca: [[18, 48 + Math.max(0, dy)], [14, 57], 'punta'], lejos: [[28, 47 + Math.max(0, dy)], [30, 56], 'plano'],
      bC: ski5Brazo([17, 25 + Math.max(0, dy)], H), bL: ski5Brazo([30, 24 + Math.max(0, dy)], [H[0] + 1, H[1] - 1]), ojos: c < -.3 ? 'dolor' : i % 4 === 1 ? 'sarcasmo' : 'neutro', fx: c < -.7 ? ['sudor'] : [] }; };
  /* el gorro y el tapete de cambia van en las manos (o puestos) según la fase: lo resuelve SKI.frame con o.de */
  const camK = [[0, { ...ML }], [.15, { ...ML, hy: 1, brazoDelante: true, bC: { el: [4, -6], ha: [7, -13] }, bL: { el: [-1, -6], ha: [-3, -12] } }],
    [.3, { ...ML, hx: -1, brazoDelante: true, bC: { el: [6, -3], ha: [11, -8] }, bL: { el: [2, -4], ha: [4, -9] } }], [.42, { ...ML, dy: 2, hx: 1, hy: 2, bC: { el: [-2, 5], ha: [-4, 11] }, bL: { el: [-2, 5], ha: [-3, 11] } }],
    [.55, { ...ML, dy: 2, hx: 1, hy: 2, bC: { el: [-2, 5], ha: [-4, 11] }, bL: { el: [-2, 5], ha: [-3, 11] } }], [.7, { ...ML, hy: 1, brazoDelante: true, bC: { el: [3, -4], ha: [4, -7] }, bL: { el: [-2, -4], ha: [-5, -6] } }],
    [.85, { ...ML, hy: 2, brazoDelante: true, bC: { el: [5, 2], ha: [9, -2] }, bL: { el: [1, 2], ha: [-1, -2] } }], [1, { ...ML }]];
  Object.assign(SKI_ANIM_34, {
    /* LA PRADERA: anda hundido hasta la cintura en la lana, apartando hebras con las dos manos (cintura: el cuadro se corta ahí; la lana la pone el decorado) */
    lana: AND.map((f, i) => { const a = i / 8 * PI2, c = cos(a), s = sin(a); return { ...f, ...ML, cintura: 41, brazoDelante: true, dy: (f.dy || 0) + (i % 4 === 2 ? 1 : 0), hx: 1, ojos: i === 5 ? 'parpadeo' : 'sarcasmo',
      bC: { el: [r(4 + 2 * c), 5], ha: [r(7 + 5 * c), r(10 - 2 * s)] }, bL: { el: [r(3 - 2 * c), 5], ha: [r(6 - 5 * c), r(10 + 2 * s)] } }; }),
    /* mira hacia arriba, a algo enorme: un paso atrás, la cabeza echada atrás, los brazos caídos */
    miraArriba: [0, 0, 1, 0].map((s, i) => ({ ...ML, capa: i / 4, dx: -1, dy: s, hx: -1, hy: -1, ojos: i === 3 ? 'parpadeo' : 'arriba', vuelo: -.05, cerca: [[19, 48], [17, 57], 'plano'], lejos: [[26, 47], [27, 56], 'plano'],
      bC: { el: [-1, 6], ha: [-2, 12] }, bL: { el: [1, 6], ha: [2, 12] } })),
    /* el susto (la canica): un salto hacia atrás con los brazos arriba, aterriza agachado y se queda mirando */
    susto: [{ hy: -1, ojos: 'alarma', bC: { el: [-4, -3], ha: [-7, -8] }, bL: { el: [5, -3], ha: [8, -8] }, vuelo: .1 },
      { dx: -3, dy: -4, hx: -1, hy: -1, ojos: 'alarma', fx: ['sudor'], vuelo: .4, cerca: [[21, 45], [22, 53], 'aire'], lejos: [[26, 44], [29, 52], 'aire'], bC: { el: [-5, -4], ha: [-8, -10] }, bL: { el: [6, -4], ha: [9, -10] } },
      { dx: -6, dy: -5, hx: -1, hy: -1, ojos: 'alarma', vuelo: .45, cerca: [[20, 44], [22, 52], 'aire'], lejos: [[25, 43], [28, 51], 'aire'], bC: { el: [-6, -3], ha: [-10, -8] }, bL: { el: [6, -3], ha: [10, -8] } },
      { ...SQ, dx: -8, hx: 1, hy: 1, ojos: 'alarma', bC: { el: [3, 4], ha: [7, 4] }, bL: { el: [4, 3], ha: [8, 3] } },
      { dx: -8, dy: 2, ojos: 'alarma', brazoDelante: true, bC: { el: [4, 3], ha: [8, 2] }, bL: { el: [4, 3], ha: [8, 1] }, cerca: [[18, 49], [16, 57], 'plano'], lejos: [[26, 48], [27, 56], 'plano'] },
      { dx: -8, ojos: 'alarma', bC: { el: [-1, 6], ha: [-1, 11] }, bL: { el: [1, 6], ha: [1, 11] } }].map((f, i) => ({ ...ML, capa: i / 6, ...f })),
    /* EL REGIMIENTO: de espaldas (el Coronel le busca la llave), mirando por encima del hombro; se pinta con la vista de espaldas */
    girado: ['neutro', 'neutro', 'sarcasmo', 'parpadeo'].map((oj, i) => ({ deEspaldas: true, capa: i / 4, bob: i === 2 ? 1 : 0, asoma: 1, ojos: oj })),
    /* firme en la fila: los pies juntos, los brazos pegados, el pecho que sube y baja (es el único que respira) */
    firme: [0, -1, -1, 0].map((h, i) => ({ ...ML, capa: i / 4, hombros: h, hy: h < 0 ? -1 : 0, ojos: i === 3 ? 'parpadeo' : 'neutro', cerca: [[21, 48], [21, 57], 'plano'], lejos: [[24, 47], [24, 56], 'plano'],
      bC: { el: [-1, 6], ha: [0, 12] }, bL: { el: [0, 6], ha: [0, 12] } })),
    /* LA CORTE (sentado: o.y es el asiento): la taza vacía en la mano de éter, el meñique estirado, y bebe nada */
    taza: [0, 0, 1, 0].map((s, i) => ({ ...SE[i], brazoDelante: true, taza: 1, hy: SE[i].hy || 0, ojos: i === 3 ? 'parpadeo' : 'sarcasmo', bC: { el: [5, 6], ha: [10, 1 - s] }, bL: { el: [3, 6], ha: [7, 10] } })),
    bebe: [[10, 1, 0, 1, 0], [10, -2, 0, 1, 0], [11, -5, -1, 2, 0], [11, -7, -1, 3, -1], [11, -7, -1, 3, -1], [11, -7, -1, 3, -1], [11, -5, 0, 2, 0], [10, -1, 0, 1, 0], [10, 1, 0, 1, 0], [10, 1, 0, 1, 0]]
      .map(([a, b, hy, tz, hx], i) => ({ ...SE[i % 4], brazoDelante: true, taza: tz, hx, hy, ojos: i >= 3 && i <= 5 ? 'parpadeo' : i === 9 ? 'sarcasmo' : 'neutro', bC: { el: [5, r(b / 2 + 4)], ha: [a, b] }, bL: { el: [3, 6], ha: [7, 10] } })),
    /* sentado a la mesa, las manos encima (la mesa a 12 px por encima del asiento) */
    sentadoMesa: [0, 0, 1, 0].map((s, i) => ({ ...SE[i], brazoDelante: true, ojos: i === 3 ? 'parpadeo' : 'neutro', bC: { el: [5, 5], ha: [10, 3] }, bL: { el: [4, 5], ha: [9, 3 + s] } })),
    /* da con los nudillos de la mano de éter en la muñeca de al lado (cuadro 2: toc; SKI.SITIO.nudillos.toc), suena hueca y se le va la mano de golpe */
    nudillos: [{ bC: { el: [5, 5], ha: [10, 3] } }, { bC: { el: [6, 2], ha: [10, -2] } }, { bC: { el: [7, 3], ha: [12, 2] }, fx: ['chispa'], chispa: [28, 46] }, { bC: { el: [7, 3], ha: [12, 2] }, ojos: 'alarma' },
      { dx: -1, hx: -1, bC: { el: [3, 3], ha: [4, -3] }, ojos: 'alarma' }, { dx: -1, hx: -1, bC: { el: [3, 4], ha: [5, -1] }, ojos: 'alarma' }, { bC: { el: [4, 4], ha: [7, 0] }, hy: 1 }, { bC: { el: [4, 4], ha: [7, 0] }, hy: 1, ojos: 'triste' }]
      .map((f, i) => ({ ...SE[i % 4], brazoDelante: true, ojos: 'neutro', bL: { el: [4, 5], ha: [9, 3] }, ...f })),
    nudillosPie: [{ bC: { el: [3, 6], ha: [5, 10] } }, { bC: { el: [6, 2], ha: [10, -2] } }, { bC: { el: [7, 2], ha: [12, 1] }, fx: ['chispa'], chispa: [28, 25] }, { bC: { el: [7, 2], ha: [12, 1] }, ojos: 'alarma' },
      { dx: -1, hx: -1, bC: { el: [3, 2], ha: [4, -4] }, ojos: 'alarma', fx: ['sudor'] }, { dx: -1, hx: -1, bC: { el: [3, 3], ha: [5, -2] }, ojos: 'alarma' }, { bC: { el: [4, 4], ha: [8, 0] }, hy: 1 }, { bC: { el: [4, 4], ha: [8, 0] }, hy: 1, ojos: 'triste' }]
      .map((f, i) => ({ ...ML, capa: i / 8, brazoDelante: true, ojos: 'neutro', ...f })),
    /* sentado, se mira la mano negra */
    miraManoSentado: [0, 0, 1, 0].map((s, i) => ({ ...SE[i], brazoDelante: true, hx: 1, hy: 2, ojos: i === 2 ? 'parpadeo' : 'triste', bC: { el: [5, 4], ha: [10, -2 - s] }, bL: { el: [4, 5], ha: [9, 3] } })),
    /* EL ENREDO: se quita el gorro y se pone el tapete a la carrera (o.u; con o.de: 'tapete' es al revés: se quita el tapete y se pone el gorro) */
    cambia: skiInter4(camK, 12).map((f, i) => ({ ...f, ...ML, cam: i / 11, ojos: i === 5 ? 'parpadeo' : i > 2 && i < 9 ? 'alarma' : 'sarcasmo' })),
    /* aparta al Tentetieso de un empujón (cuadro 2: las manos en SKI.SITIO.empuja.mano) */
    empuja: [{ bC: { el: [3, 5], ha: [6, 8] }, bL: { el: [3, 5], ha: [6, 8] } }, { dx: -1, dy: 2, hx: -1, bC: { el: [-2, 5], ha: [-3, 9] }, bL: { el: [-1, 5], ha: [-2, 9] }, ojos: 'sarcasmo' },
      { dx: 3, dy: 1, hx: 3, bC: { el: [6, 2], ha: [12, 2] }, bL: { el: [6, 2], ha: [12, 3] }, cerca: [[19, 49], [13, 57], 'punta'], lejos: [[30, 48], [32, 56], 'plano'], fx: ['polvo'], polvo: [[14, 57]], ojos: 'dolor' },
      { dx: 3, dy: 1, hx: 3, bC: { el: [6, 2], ha: [12, 2] }, bL: { el: [6, 2], ha: [12, 3] }, cerca: [[19, 49], [13, 57], 'punta'], lejos: [[30, 48], [32, 56], 'plano'], ojos: 'sarcasmo' },
      { dx: 2, hx: 1, bC: { el: [5, 4], ha: [9, 5] }, bL: { el: [5, 4], ha: [9, 6] }, ojos: 'sarcasmo' }, { dx: 1, bC: { el: [1, 6], ha: [2, 11] }, bL: { el: [1, 6], ha: [2, 11] }, ojos: 'sarcasmo' }]
      .map((f, i) => ({ ...ML, capa: i / 6, brazoDelante: true, ...f })),
    /* recibe el cabezazo en la cabeza (cuadro 0: SKI.SITIO.cabezazo.golpe), se va hacia atrás, mareado */
    cabezazo: [{ hx: -2, hy: 1, ojos: 'dolor', fx: ['chispa'], chispa: [30, 6], bC: { el: [-3, 4], ha: [-5, 8] }, bL: { el: [4, 4], ha: [7, 7] } },
      { dx: -3, hx: -2, ojos: 'dolor', vuelo: -.2, fx: ['chispa'], chispa: [26, 3], bC: { el: [-5, -1], ha: [-9, -5] }, bL: { el: [6, -1], ha: [10, -5] }, cerca: [[18, 48], [16, 57], 'plano'], lejos: [[23, 47], [22, 56], 'punta'] },
      { dx: -5, hx: -1, hy: 1, ojos: 'dolor', bC: { el: [-4, 2], ha: [-7, -1] }, bL: { el: [5, 2], ha: [8, -1] } }, { dx: -6, hx: 1, hy: 1, ojos: 'dolor', bC: { el: [-1, 6], ha: [-1, 11] }, bL: { el: [1, 6], ha: [1, 11] } },
      { dx: -6, hx: -1, ojos: 'parpadeo' }, { dx: -6, ojos: 'sarcasmo' }].map((f, i) => ({ ...ML, capa: i / 6, ...f })),
    /* pasa por debajo, agachado, a pasitos */
    agachadoAnda: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * PI2, s = sin(a), c = cos(a); return { ...SQ, capa: i / 8, dy: 12 + (i % 4 === 1 || i % 4 === 3 ? 1 : 0), hx: 3, hy: 3, ojos: i === 6 ? 'parpadeo' : 'neutro',
      cerca: [[28 + r(2 * s), 51], [23 + r(4 * s), 57 - (s > .3 ? 1 : 0)], 'plano'], lejos: [[33 - r(2 * s), 50], [29 - r(4 * s), 56 - (s < -.3 ? 1 : 0)], 'plano'], bC: { el: [4, 5], ha: [9 + r(c), 7] }, bL: { el: [3, 5], ha: [6 - r(c), 9] } }; }),
    /* EL TESORO: de puntillas, los codos fuera y las manos a la altura del pecho */
    puntillas: AND.map((f, i) => ({ ...f, ...ML, dy: (f.dy || 0) - 1, cerca: [...sube(f.cerca, -1).slice(0, 2), 'punta'], lejos: [...sube(f.lejos, -1).slice(0, 2), 'punta'], hx: 1, hy: 1, brazoDelante: true,
      ojos: i === 3 ? 'parpadeo' : i < 4 ? 'sarcasmo' : 'neutro', bC: { el: [-4, 4], ha: [1, 2 + (i % 2)] }, bL: { el: [4, 3], ha: [7, 1 + ((i + 1) % 2)] } })),
    /* engancha la anilla de la Llave con Ganga, desde lejos: la curva de la hoja pasa por la anilla (u ≈ .55: R.punta) y tira */
    engancha: skiInter4([[0, { brazoDelante: true, bC: { el: [3, 5], ha: [6, 8], esp: -30 }, ojos: 'sarcasmo' }],
      [.3, { dy: 3, dx: 1, hx: 2, hy: 1, brazoDelante: true, cerca: [[17, 50], [12, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], bC: { el: [6, 3], ha: [10, 4], esp: -6 }, bL: { el: [4, 4], ha: [8, 6] }, ojos: 'neutro' }],
      [.55, { dy: 3, dx: 1, hx: 2, hy: 1, brazoDelante: true, cerca: [[17, 50], [12, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], bC: { el: [6, 3], ha: [10, 4], esp: 8 }, bL: { el: [4, 4], ha: [8, 6] }, ojos: 'alarma' }],
      [.78, { dy: 1, dx: -1, hx: -1, brazoDelante: true, cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 48], [31, 56], 'plano'], bC: { el: [4, 4], ha: [8, 5], esp: 12 }, bL: { el: [3, 4], ha: [6, 6] }, ojos: 'dolor' }],
      [1, { dy: 1, dx: -2, hx: -1, brazoDelante: true, cerca: [[17, 48], [14, 57], 'plano'], lejos: [[27, 48], [30, 56], 'plano'], bC: { el: [3, 5], ha: [6, 6], esp: 8 }, bL: { el: [2, 5], ha: [4, 6] }, ojos: 'sarcasmo' }]], 12),
    /* tira de la Llave enganchada: echado atrás, las dos manos en el puño */
    tira: [0, 1, 2, 1].map((s, i) => skiPunta4({ capa: i / 4, dy: 1 + (s > 1 ? 1 : 0), dx: -2 - s, hx: -1 - (s > 1 ? 1 : 0), brazoDelante: true, vuelo: -.1, ojos: s > 1 ? 'dolor' : 'sarcasmo', fx: s > 1 ? ['sudor'] : [],
      cerca: [[16, 48], [12, 57], 'plano'], lejos: [[27, 48], [31, 56], 'plano'], bC: { el: [5, 4], ha: [9, 5], esp: 6 }, bL: { el: [4, 4], ha: [7, 6] } })),
    /* arrastra la Llave (tan grande como él): las dos manos atrás en la anilla, inclinado hacia delante (SKI.llave) */
    arrastra: AND.map((f, i) => ({ ...f, ...ML, ...ATRAS, dy: (f.dy || 0) + 1, hx: 2, hy: 1, vuelo: .05, ojos: i === 5 ? 'parpadeo' : i < 4 ? 'dolor' : 'sarcasmo', fx: i === 2 ? ['sudor'] : [] })),
    correLlave: COR.map((f, i) => ({ ...f, ...ML, ...ATRAS, hx: 3, hy: 1, ojos: 'alarma', vuelo: .35 })),
    /* vuelve y mete el brazo derecho en la boca del Ratón (u ≈ .55: el mordisco; SKI.SITIO.meteBrazo.boca es el antebrazo) */
    meteBrazo: skiInter4([[0, { ...ML, ojos: 'alarma' }], [.3, { ...ML, dx: 2, dy: 1, hx: 2, brazoDelante: true, bC: { el: [5, 1], ha: [9, -2] }, bL: { el: [-3, 4], ha: [-6, 6] }, cerca: [[18, 49], [14, 57], 'punta'], lejos: [[29, 48], [32, 56], 'plano'], ojos: 'alarma' }],
      [.55, { ...ML, dx: 3, dy: 1, hx: 3, hy: 1, brazoDelante: true, bC: { el: [7, 2], ha: [13, 3] }, bL: { el: [-4, 4], ha: [-7, 5] }, cerca: [[18, 49], [13, 57], 'punta'], lejos: [[30, 48], [33, 56], 'plano'], ojos: 'alarma' }],
      [.7, { ...ML, dx: 3, dy: 2, hx: 2, hy: 2, brazoDelante: true, hombros: 1, bC: { el: [7, 2], ha: [13, 3] }, bL: { el: [-3, 5], ha: [-5, 8] }, cerca: [[18, 50], [13, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], ojos: 'dolor' }],
      [1, { ...ML, dx: 3, dy: 2, hx: 2, hy: 2, brazoDelante: true, bC: { el: [7, 2], ha: [13, 3] }, bL: { el: [-2, 5], ha: [-3, 9] }, cerca: [[18, 50], [13, 57], 'punta'], lejos: [[30, 49], [33, 56], 'plano'], ojos: 'sarcasmo' }]], 12)
      .map((f, i) => ({ ...f, ...(i >= 6 && i <= 8 ? { fx: ['chispa', 'sudor'], chispa: [32, 25] } : {}), ...(i >= 6 && i < 11 ? { ojos: 'dolor' } : {}) })),
    /* le vuelca la bolsa de botones al Ratón: la saca, la sube, la vuelca y la sacude (bolsa: lo que lleva, de 0 a 40) */
    echa: skiInter4([[0, { ...ML, brazoDelante: true, bC: { el: [3, 6], ha: [6, 9] }, bL: { el: [3, 6], ha: [5, 10] } }], [.3, { ...ML, brazoDelante: true, hy: 1, bC: { el: [5, 4], ha: [10, 3] }, bL: { el: [5, 4], ha: [9, 4] } }],
      [.6, { ...ML, dx: 1, hx: 2, hy: 2, brazoDelante: true, bC: { el: [6, 4], ha: [12, 4] }, bL: { el: [6, 4], ha: [11, 5] } }], [.8, { ...ML, dx: 1, hx: 2, hy: 2, brazoDelante: true, bC: { el: [6, 3], ha: [12, 2] }, bL: { el: [6, 3], ha: [11, 3] } }],
      [1, { ...ML, dx: 1, hx: 1, hy: 1, brazoDelante: true, bC: { el: [6, 4], ha: [12, 4] }, bL: { el: [6, 4], ha: [11, 5] } }]], 12)
      .map((f, i) => ({ ...f, bolsaV: i >= 6 ? 1 : 0, bolsaCae: i >= 6 && i <= 10 ? (i - 5) / 5 : 0, bolsaGasta: i >= 6 ? Math.min(1, (i - 5) / 5) : 0, ojos: i >= 7 ? 'sarcasmo' : 'neutro', ...(i === 9 || i === 11 ? { dx: 2 } : {}) })),
    /* EL RELLANO: carga con la Llave por delante, como un ariete (cuadro 6: el golpe) */
    ariete: [...COR.map((f, i) => ({ ...f, hx: 2, ojos: 'alarma' })), { dy: 2, dx: 2, hx: 3, hy: 1, ojos: 'dolor', fx: ['sudor'], cerca: [[18, 49], [13, 57], 'punta'], lejos: [[30, 48], [32, 56], 'plano'] }, { dy: 1, dx: 0, hx: 1, ojos: 'sarcasmo' }]
      .map((f, i) => ({ ...f, ...ML, capa: i / 8, brazoDelante: true, bC: { el: [5, 4], ha: [9, 6] }, bL: { el: [-1, 6], ha: [-2, 8] } })),
    /* gira la Llave metida en la pared con todo el cuerpo: una vuelta entera en 8 cuadros (el eje en SKI.SITIO.gira.eje; SKI.llave da el giro) */
    gira: Array.from({ length: 8 }, (_, i) => giraF(i, 8)),
    /* mira la bolsa vacía: la abre, mira dentro, le da la vuelta y la sacude (no cae nada) */
    cuentaBotones: [{ bC: { el: [4, 5], ha: [8, 5] }, bL: { el: [4, 5], ha: [8, 6] } }, { hy: 2, hx: 1, bC: { el: [4, 4], ha: [8, 3] }, bL: { el: [4, 4], ha: [8, 4] } }, { hy: 3, hx: 2, bC: { el: [4, 4], ha: [8, 3] }, bL: { el: [4, 4], ha: [8, 4] }, ojos: 'neutro' },
      { hy: 3, hx: 2, bC: { el: [4, 4], ha: [8, 3] }, bL: { el: [4, 4], ha: [8, 4] }, ojos: 'parpadeo' }, { hy: 1, bC: { el: [5, 2], ha: [9, -1] }, bL: { el: [5, 2], ha: [9, 0] }, bolsaV: 1 },
      { hy: 1, dx: 1, bC: { el: [5, 1], ha: [10, -2] }, bL: { el: [5, 1], ha: [10, -1] }, bolsaV: 1 }, { hy: 1, bC: { el: [5, 2], ha: [9, 0] }, bL: { el: [5, 2], ha: [9, 1] }, bolsaV: 1, ojos: 'sarcasmo' },
      { hy: 2, hx: 1, bC: { el: [4, 5], ha: [8, 6] }, bL: { el: [4, 5], ha: [8, 7] }, ojos: 'sarcasmo' }].map((f, i) => ({ ...ML, capa: i / 8, brazoDelante: true, bolsa: 0, ojos: 'neutro', ...f })),
    /* llora de alegría (con Pliego): los hombros que se sacuden, la mano a la máscara, las lágrimas */
    llora: [0, -1, 0, -1].map((h, i) => ({ ...ML, capa: i / 4, hombros: h, hy: 1 + (h ? 0 : 1), hx: 1, brazoDelante: true, ojos: 'risa', lagrimas: i, bC: { el: [5, 2], ha: [9, -5 + (i % 2)] }, bL: { el: [3, 5], ha: [5, 9] } })),
  });
  Object.assign(SKI_ANIM_T_34, { lana: .16, miraArriba: .6, susto: .09, girado: .5, firme: .6, taza: .5, bebe: .16, sentadoMesa: .55, nudillos: .12, nudillosPie: .12, miraManoSentado: .6, cambia: .09, empuja: .1, cabezazo: .1,
    agachadoAnda: .12, puntillas: .17, engancha: .11, tira: .14, arrastra: .15, correLlave: .09, meteBrazo: .09, echa: .13, ariete: .08, gira: .14, cuentaBotones: .2, llora: .16 });
}
/* lo que resuelve SKI.frame antes de componer: en cambia (o.cam, la fase), qué lleva puesto y qué en la mano; en echa, lo que queda en la bolsa */
function ski6Opciones(op) { let lleva = null; op = { ...op };
  if (op.cam !== undefined) { const c = op.cam; op.gorro = c < .15; op.tapete = c >= .8; if (c >= .15 && c < .45) lleva = 'gorro'; else if (c >= .62 && c < .8) lleva = 'tapete'; }
  if (op.bolsaGasta !== undefined) op.bolsa = Math.round((op.bolsa === undefined || op.bolsa === true ? 40 : op.bolsa) * (1 - op.bolsaGasta));
  return { op, lleva }; }
/* la oreja izquierda (capítulo 8) donde cae en cada vista: en 3/4 y de frente, el borde derecho de la capucha; de espaldas, el izquierdo; de lado no se ve */
function ski6OrejaEn(g, vista, op) { const X = op.dx || 0, Y = vista === 'frente' || vista === 'espalda' ? op.bob || 0 : op.dy || 0, hx = vista === 'espalda' ? 0 : op.hx || 0, hy = vista === 'espalda' ? 0 : op.hy || 0;
  if (vista === 'lado' || op.tumbado || op.bola || op.croqueta) return;
  if (vista === 'tres4') ski6Oreja(g, [33 + X + hx, 12 + Y + hy], 1, op.orejaU); else if (vista === 'frente') ski6Oreja(g, [34 + X + hx, 12 + Y + hy], 1, op.orejaU); else ski6Oreja(g, [10 + X, 12 + Y], -1, op.orejaU); }
/* dónde cae una mano de un cuadro de 3/4 (px desde el punto entre sus pies; x hacia donde mira, y hacia arriba): la cercana (derecha) o la lejana */
function ski6Mano(anim, i, lejana) { const f = SKI_ANIM_34[anim][i] || {}, X = f.dx || 0, by = f.dy || 0, hs = f.hombros || 0, b = lejana ? f.bL || { el: [1, 6], ha: [1, 11] } : f.bC || { el: [0, 6], ha: [1, 11] };
  const sh = lejana ? [29 + X, 24 + by + hs + (f.hL || 0)] : [16 + X, 25 + by + hs + (f.hC || 0)]; return [sh[0] + b.ha[0] - 22, 60 - (sh[1] + b.ha[1])]; }
/* =====================================================================
   EL MAPA DEL ÉTER (temporada 2, capítulos 9–16) · un interruptor por pieza del cuerpo
   SKI.frame({ …, <pieza>: 1, <pieza>U: 0…1 }): U = cuánto se ha cerrado el éter (sin U, cerrado del todo). Va en todas las vistas (tres4, lado, frente,
   espalda), tumbado, bola y croqueta, y con todas las animaciones, porque tiñe cada CAPA antes de su contorno, en las coordenadas de esa capa.
   Con ropa encima se tiñe la tela donde debajo falta el cuerpo; las cosas (máscara, Ganga, bolsas, hebillas de la vaina) nunca.
     garganta · espalda · piernaI (el pie ya era pieI) · brazoI (de hombro a codo) · pulmones (o torso) · nuca · orejaD · costillas · vientre ·
     manoI (del codo a los dedos, la izquierda) · cara (la capucha alrededor de la máscara y la grieta) · corazon (late: corazonF 0…1, la fase)
   Con TODAS (o todo: 1) lo demás también se cierra desde el corazón: figura negra entera, filo violeta, la máscara y Ganga como siempre.
   ETER_PIEZAS_SK: el orden en que las pierde. eterHastaSK(cap): los parches con los que TERMINA ese capítulo (los de antes y los suyos).
   Sin ninguna pieza de estas encendida, skiMapa es null y no se toca ni un píxel (capítulos 1–8 y el cruce, idénticos).
   ===================================================================== */
const ETER_PIEZAS_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta', 'espalda', 'piernaI', 'brazoI', 'pulmones', 'nuca', 'orejaD', 'costillas', 'vientre', 'manoI', 'cara', 'corazon'];
const ETER_CAP_SK = { pecho: 1, brazo: 1, hombro: 2, manoD: 3, indiceD: 3, pieI: 4, hombroD: 5, antebrazoD: 6, piernaD: 7, orejaI: 8, garganta: 9, espalda: 10, piernaI: 11, brazoI: 12, pulmones: 13, nuca: 14, orejaD: 14, costillas: 15, vientre: 15, manoI: 16, cara: 16, corazon: 16 };
function eterHastaSK(cap) { return ETER_PIEZAS_SK.filter(p => ETER_CAP_SK[p] <= cap); }
const SKI_MAPA_NUEVAS = ETER_PIEZAS_SK.filter(p => ETER_CAP_SK[p] >= 9);
/* de una lista de parches (y sus …U) a las opciones de SKI.frame, con las U en dieciseisavos (para la caché de cuadros); solo las del mapa */
function eterOpcionesSK(parches, o = {}) { const f = {}, P = [].concat(parches || []); for (const p of SKI_MAPA_NUEVAS) { if (!P.includes(p) && !(p === 'pulmones' && P.includes('torso'))) continue; f[p] = 1;
  const u = o[p + 'U'] ?? (p === 'pulmones' ? o.torsoU : undefined); if (u !== undefined && u < 1) f[p + 'U'] = Math.round(Math.max(0, u) * 16) / 16; } if (f.corazon && o.corazonF !== undefined) f.corazonF = Math.round(((o.corazonF % 1) + 1) % 1 * 6) % 6 / 6; return f; }
let skiMapa = null;
function skiMapaDe(op) { let m = null; for (const p of SKI_MAPA_NUEVAS) { const on = op[p] || (p === 'pulmones' && op.torso); if (!on && !op.todo) continue; const u = op[p + 'U'] ?? (p === 'pulmones' ? op.torsoU : undefined); (m = m || {})[p] = u === undefined ? 1 : Math.max(0, Math.min(1, u)); }
  if (m) { const T = SKI_MAPA_NUEVAS.every(p => m[p] !== undefined && (p === 'corazon' || m[p] >= 1)); m.total = T ? m.corazon : 0; m.fase = op.corazonF || 0; } return m; }
/* lo que era tela, plata o cuero, en éter, guardando el volumen: la luz → e; los pliegues y la sombra → u; lo demás → E */
const SKI_MAPA_TELA = 'HhjJoNQAaSsWLlDdgfBbPp', skiMapaCar = c => 'JSWg'.includes(c) ? 'e' : 'hjabdQLsP'.includes(c) ? 'u' : 'E';
/* tiñe la capa g donde k(x, y) (0…1: el orden en que se cierra; undefined = fuera) no pase de U; el frente brilla, y al cerrarse quedan motas de reflejo */
function skiMapaTinte(g, k, U, tela = SKI_MAPA_TELA) { if (!(U > 0)) return; let n = 0;
  for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { const c = g[y][x]; if (c === '.' || c === 'K' || !tela.includes(c)) continue; const X = x - SKI_OX, Y = y - SKI_OY, v = k(X, Y); if (v === undefined || v === null || !(v <= 1.05)) continue;
    const kk = v + (skiHash(X, Y + 31) - .5) * .13; if (kk > U) continue;
    let ch = skiMapaCar(c); if (U < 1 && U - kk < .09) ch = (X + Y) % 2 ? 'q' : 'e'; else if (ch === 'e' && skiHash(X * 3, Y) < .16) ch = 'q';
    g[y][x] = ch; n++; }
  if (n) g.eterM = true; }
/* el contorno de una capa con éter: violeta por donde le da la luz, morado oscuro por la sombra (si no, negro sobre negro no se lee) */
function skiMapaFilo(r) { const E = c => c === 'E' || c === 'e' || c === 'u' || c === 'q', o = r.map(f => f.slice());
  for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) { if (r[y][x] !== 'K') continue; const d = E((r[y] || [])[x + 1]) || E((r[y + 1] || [])[x]), i = E((r[y] || [])[x - 1]) || E((r[y - 1] || [])[x]); if (d) o[y][x] = 'e'; else if (i) o[y][x] = 'u'; } return o; }
const skiMapaCont = (g, r) => g.eterM ? skiMapaFilo(r) : r;
/* las regiones: capa del dibujo → pieza → orden (x, y en las coordenadas de esa capa, sin mover) */
const skiMapaEl = (cx, cy, rx, ry) => (x, y) => Math.hypot((x - cx) / rx, (y - cy) / ry);
const SKI_MAPA_REG = {
  tres4: { capa: { espalda: (x, y) => y > 44 ? undefined : Math.max(Math.abs(y - 31) / 13, x > 22 ? (x - 14) / 9 : 0) },
    esclavina: { espalda: (x, y) => x > 15 ? undefined : (Math.abs(y - 25) + x - 10) / 9, pulmones: (x, y) => x >= 16 && x <= 20 || x === 27 || x === 28 ? Math.abs(y - 25) / 5 : undefined },
    torso: { pulmones: (x, y) => y > 28 ? undefined : skiMapaEl(23, 24, 7, 5.5)(x, y), costillas: (x, y) => y < 28 || y > 32 ? undefined : (29 - x) / 12, vientre: (x, y) => y < 32 ? undefined : (y - 31) / 5, corazon: skiMapaEl(25, 26, 2.6, 2.6) },
    faldon: { vientre: (x, y) => y > 42 ? undefined : (y - 32) / 10 },
    cabeza: { nuca: (x, y) => x > 18 || y < 5 ? undefined : Math.hypot((x - 11) / 8, (y - 17) / 13), cara: (x, y) => x > 18 || y < 5 ? Math.hypot((x - 25) / 15, (y - 14) / 15) : undefined } },
  lado: { capa: { espalda: (x, y) => y > 44 ? undefined : Math.abs(y - 31) / 13 },
    esclavina: { espalda: (x, y) => x > 18 ? undefined : (Math.abs(y - 24) + x - 13) / 10, pulmones: (x, y) => x > 18 ? Math.abs(y - 24) / 6 : undefined },
    torso: { espalda: (x, y) => x > 20 ? undefined : Math.abs(y - 27) / 8, pulmones: (x, y) => x < 21 || y > 27 ? undefined : (y - 19) / 8, costillas: (x, y) => x < 21 || y < 28 || y > 31 ? undefined : (29 - x) / 9, vientre: (x, y) => y < 32 ? undefined : (y - 31) / 5, corazon: skiMapaEl(25, 26, 2.6, 2.6) },
    faldon: { vientre: (x, y) => y > 42 ? undefined : (y - 32) / 10 },
    cabeza: { nuca: (x, y) => x > 17 || y < 5 ? undefined : Math.hypot((x - 10) / 8, (y - 17) / 13), cara: (x, y) => x > 17 || y < 5 ? Math.hypot((x - 27) / 17, (y - 14) / 15) : undefined } },
  frente: { capa: { espalda: (x, y) => y > 44 ? undefined : Math.abs(y - 31) / 13 },
    esclavina: { espalda: (x, y) => x > 13 && x < 32 ? undefined : Math.abs(y - 24) / 6, pulmones: (x, y) => x > 13 && x < 32 ? Math.abs(x - 22.5) / 9.5 : undefined },
    torso: { pulmones: (x, y) => y > 27 ? undefined : skiMapaEl(22.5, 24, 6, 5)(x, y), costillas: (x, y) => y < 28 || y > 32 ? undefined : 1 - Math.abs(x - 22.5) / 6, vientre: (x, y) => y < 32 ? undefined : (y - 31) / 5, corazon: skiMapaEl(25, 26, 2.6, 2.6) },
    faldon: { vientre: (x, y) => y > 42 ? undefined : (y - 32) / 10 },
    cabeza: { nuca: (x, y) => x > 15 && x < 30 || y < 9 ? undefined : (22 - y) / 13, cara: (x, y) => x > 15 && x < 30 || y < 9 ? Math.hypot((x - 22.5) / 11, (y - 14) / 14) : undefined } },
  espalda: { capa: { espalda: (x, y) => y > 46 ? undefined : skiMapaEl(22.5, 31, 13, 15)(x, y) },
    esclavina: { espalda: (x, y) => x < 13 || x > 32 ? undefined : skiMapaEl(22.5, 30, 12, 13)(x, y) },
    cabeza: { nuca: (x, y) => y < 7 ? undefined : Math.hypot((x - 22.5) / 12, (y - 18) / 12), cara: (x, y) => y < 7 ? (8 - y) / 8 : undefined } },
  tumbado: { capa: { espalda: (x, y) => x > 21 ? undefined : Math.abs(x - 11) / 14 }, cuerpo: { vientre: (x, y) => x > 8 ? undefined : (9 - x) / 8, costillas: (x, y) => x < 9 || x > 14 ? undefined : (x - 8) / 6, pulmones: (x, y) => x < 15 ? undefined : (x - 14) / 8 },
    cabeza: { nuca: (x, y) => x > 30 ? undefined : (x - 20) / 11, cara: (x, y) => x > 30 ? Math.hypot((x - 36) / 12, (y - 51) / 12) : undefined } },
  bola: { cuerpo: { espalda: (x, y) => { const d = Math.hypot(x - 22, y - 47); return d < 5 ? undefined : (12.5 - d) / 7.5; }, pulmones: (x, y) => Math.hypot(x - 22, y - 47) / 5 }, cabeza: { nuca: () => .5, cara: () => .5 }, botas: { piernaI: () => .5 } } };
/* tiñe la capa «capa» de la vista. B: los puntos de una extremidad ({ sh, el, ha } de un brazo o { hip, knee, ank } de una pierna), en sus coordenadas absolutas */
function skiMap(g, vista, capa, B) { const M = skiMapa; if (!M) return g; const R = SKI_MAPA_REG[vista] && SKI_MAPA_REG[vista][capa];
  if (R) for (const p in R) if (M[p] !== undefined) skiMapaTinte(g, R[p], M[p]);
  if (B && B.sh) { const s1 = (x, y) => ski6Seg([x, y], B.sh, B.el), s2 = (x, y) => ski6Seg([x, y], B.el, B.ha), br = 'JAaSsWbB';
    const alto = (x, y) => { const q = s1(x, y); return q.d > 3.2 && !(q.u < 0 && q.d < 4.4) || q.u > 1.05 ? undefined : Math.max(0, Math.min(1, q.u)); }, bajo = (x, y) => { const q = s2(x, y); return q.u < 0 || q.d > 3.4 && !(q.u > 1 && Math.hypot(x - B.ha[0], y - B.ha[1]) < 4.2) ? undefined : Math.min(1, q.u); };
    if (capa === 'brazoI') { if (M.brazoI !== undefined) skiMapaTinte(g, alto, M.brazoI, br); if (M.manoI !== undefined) skiMapaTinte(g, bajo, M.manoI, br); }
    else if (M.total) { skiMapaTinte(g, alto, M.total, br); skiMapaTinte(g, bajo, M.total, br); } return g; }
  if (B && B.ank) { const L = Math.hypot(B.ank[0] - B.knee[0], B.ank[1] - B.knee[1]) + Math.hypot(B.knee[0] - B.hip[0], B.knee[1] - B.hip[1]) + 4, k = (x, y) => Math.min(1, Math.hypot(x - B.ank[0], y - B.ank[1] - 2) / L), U = capa === 'piernaI' ? M.piernaI : M.total; if (U) skiMapaTinte(g, k, U); return g; }
  if (M.total && capa !== 'nada') skiMapaTinte(g, (x, y) => Math.min(1, Math.hypot(x - 24, y - 26) / 42), M.total);
  /* detalles de cerca: la grieta encendida y el corazón que late bajo la tela */
  if (capa === 'cabeza' && M.cara >= 1 && vista !== 'espalda') { let n = 0; for (let y = 0; y < SKI_H; y++) for (let x = 0; x < SKI_W; x++) if (g[y][x] === 'E' && 'MmnROG'.includes((g[y] || [])[x - 1] || '.') && 'MmnKROG'.includes((g[y] || [])[x + 1] || '.')) { g[y][x] = n++ % 3 === 1 ? 'q' : 'V'; } }
  if (capa === 'torso' && M.corazon > 0) { const x = vista === 'frente' ? 25 : 25, y = 26, f = M.fase, b = f < .17 || f >= .33 && f < .5; for (const [a, c, ch] of [[0, 0, 'Z'], [-1, 0, 'q'], [1, 0, 'q'], [0, 1, 'q'], [0, -1, b ? 'q' : 'e'], [-1, -1, 'e'], [1, -1, 'e'], [-1, 1, b ? 'q' : 'e'], [1, 1, 'e'], [-2, 0, b ? 'q' : 'e'], [2, 0, b ? 'q' : 'e'], [0, 2, b ? 'q' : 'e']]) if ('Eeuq'.includes(skiGet(g, x + a, y + c))) skiSet(g, x + a, y + c, b || ch !== 'Z' ? ch : 'q'); }
  return g; }
/* LA GARGANTA: el hueco entre la capucha y la esclavina, negro, brillante, con su reflejo violeta. Una capa propia, entre la esclavina y la cabeza (así se ve más si estira el cuello).
   U 0…1: 0 = la muesca que deja la garra; el éter la llena desde el fondo y se cierra. (dx, dy) hasta donde llega la barbilla: el cuello se estira con la cabeza */
function skiGarganta(vista, hx = 0, hy = 0) { const M = skiMapa, U = M.garganta, g = skiBlank(), alto = Math.max(0, -hy), x0 = vista === 'lado' ? 22 : vista === 'frente' ? 19 : 20;
  /* 8 px de ancho; las filas 23–28 son las que asoman bajo la barbilla: el brillo va ahí, en diagonal, como en un cuello de charol */
  const F = { 22: 'eEEqEEEu', 23: 'eEqqEEEu', 24: 'uEqqEEVu', 25: '.eEqEEu.', 26: '.uEEEVu.', 27: '..uEqu..', 28: '...ee...' };
  for (let y = 16 - alto; y <= 28; y++) { const r = F[y] || (y % 4 ? 'eEEEEEVu' : 'eEqEEEVu'), q = Math.max(0, Math.min(1, (24 - y) / (6 + alto))), s = Math.round(hx * q * .8);
    for (let i = 0; i < 8; i++) { if (r[i] === '.') continue; const k = (28.5 - y) / (7.5 + alto) + (skiHash(i, y) - .5) * .14; let c = r[i];
      if (k > U) c = U < .06 && (i + y) % 3 === 0 && i > 1 && i < 6 ? 'u' : 'K'; else if (U < 1 && U - k < .16) c = (i + y) % 2 ? 'q' : 'e';
      skiSet(g, x0 + i + s, y, c); } }
  g.eterM = true; return g; }
const skiMapaVuelta = g => { const v = ski5Vuelta(g); if (g.eterM) v.eterM = true; return v; };
/* las extremidades fijas de frente y de espaldas (piernas dibujadas en x 16 y x 23; brazos en x 10 y x 30) */
const SKI_MAPA_PF = [{ hip: [19, 40], knee: [19, 47], ank: [19, 57] }, { hip: [26, 40], knee: [26, 47], ank: [26, 57] }], SKI_MAPA_BF = [{ sh: [12, 26], el: [12, 30], ha: [12, 36] }, { sh: [32, 26], el: [32, 30], ha: [32, 36] }];
/* la oreja derecha: en 3/4 y de lado queda sobre la capucha (es la cercana); de frente, en el borde izquierdo; de espaldas, en el derecho */
function skiOrejaDEn(g, vista, op) { const X = op.dx || 0, fe = vista === 'frente' || vista === 'espalda', Y = fe ? op.bob || 0 : op.dy || 0, hx = vista === 'espalda' ? 0 : op.hx || 0, hy = vista === 'espalda' ? 0 : op.hy || 0; if (op.bola || op.croqueta) return;
  if (op.tumbado) { if (vista === 'tres4') ski6Oreja(g, [26 + X, 48 - (op.alza || 0) - (op.cab || 0)], -1, op.orejaDU); return; }
  const c = vista === 'tres4' ? (op.cabezaAtras ? [30, 12] : [15, 12]) : vista === 'lado' ? [16, 12] : vista === 'frente' ? [11, 12] : [35, 12]; ski6Oreja(g, [c[0] + X + hx, c[1] + Y + hy], vista === 'espalda' || op.cabezaAtras ? 1 : -1, op.orejaDU); }
/* ---------- la ficha completa y su API */
SKI.ANIM = { tres4: SKI_ANIM_34, frente: SKI_ANIM_FRENTE, lado: SKI_ANIM_LADO, espalda: SKI_ANIM_ESPALDA };
SKI.ANIM_T = { tres4: SKI_ANIM_T_34, frente: SKI_ANIM_T_FRENTE, lado: SKI_ANIM_T_LADO, espalda: SKI_ANIM_T_ESPALDA };
SKI.AVANCE = { tres4: { andar: 3.25, correr: 6.5, arrastrarse: 2, alHombro: 3.25, rodarDuna: 6, andarAgua: 2 }, lado: { ...SKI_AVANCE, alHombro: 3.25, andarAgua: 2 }, frente: {}, espalda: {} };
/* los movimientos de una vez llevan su desplazamiento dentro de los cuadros (dx); al acabar, el motor suma esto a x */
SKI.DESPLAZA = { tres4: { golpe: -6, tajoH: 0, estocada: 0, contra: 0, esquiva: -12, rodar: 28, tropiezo: 8, recibe: -4, flotarAtras: -14 }, lado: { golpe: -6 } };
SKI.OJOS = Object.keys(SKI_OJOS);
/* puntos de agarre (px de dibujo desde el punto entre los pies, x a la derecha, y hacia ARRIBA): colgar → la mano de arriba (el puño de la espada
   está justo encima y la hoja sube recta); arrastrado → la mano estirada (la punta de la espada, 22 px más allá) */
SKI.ANCLA = { colgar: { mano: [-3, 63], punta: [-1, 73] }, arrastrado: { mano: [14, 3], punta: [36, 5] } };
/* las de una vez (se quedan en su último cuadro): las del capítulo 3 */
SKI.UNA = ['enderezar', 'alzar', 'flotarAtras', 'guardiaLenta', 'tajoLento', 'paradaRampa', 'estocadaLenta', 'noSuelta', 'pisado', 'respira'];
/* las del capítulo 4 que van por fase (o.u) y las de sentado (el asiento es el suelo del sprite) */
SKI.FASE = ['guardiaLenta', 'tajoLento', 'paradaRampa', 'estocadaLenta', 'noSuelta'];
SKI.SENTADO = ['sentadoBalda', 'sentadoBorde'];
/* capítulo 5 */
SKI.UNA.push('apoyadoSusto', 'abreCaja', 'guardaPapel', 'mano', 'senala', 'senalaAtras', 'trepa', 'bajaBalda', 'carga', 'ponePie', 'miraMano', 'leeEtiqueta', 'aguantaClava', 'aguantaCrac', 'aguantaHombros', 'descuelga', 'cuelga', 'miraAtras');
SKI.FASE.push('abreCaja', 'guardaPapel', 'trepa', 'bajaBalda', 'carga', 'ponePie', 'miraMano', 'leeEtiqueta', 'aguantaClava', 'aguantaHombros', 'descuelga', 'cuelga');
SKI.SENTADO.push('rasca');
Object.assign(SKI.AVANCE.tres4, { cargaAnda: 3.25, carga2Anda: 3.25 }); SKI.DESPLAZA.tres4.apoyadoSusto = -2;
/* la figura que carga (un Hueco, rígido): [{ pies: [x, y] (px desde el punto entre los pies de SKI; x hacia donde mira, y hacia arriba), ang (rad; 0 = de pie,
   + = volcada hacia donde mira SKI; gira sobre sus pies), delante (se pinta por delante de SKI) }] · carga2: [la del hombro cercano, la del lejano] */
SKI.carga = function (anim, i = 0) { const L = SKI_ANIM_34[anim]; if (!L) return null; const n = L.length, f = L[((i % n) + n) % n] || {}, u = n > 1 ? Math.max(0, Math.min(1, i / (n - 1))) : 0, dy = f.dy || 0;
  if (anim === 'carga') return [{ ...ski5Ancla(SKI5_CARGA, u), delante: false }];
  if (anim === 'cargaAnda') return [{ pies: [-19, 9 - dy], ang: .62, delante: false }];
  if (anim === 'ponePie') return [{ ...ski5Ancla(SKI5_PONE, u), delante: u >= .55 }];
  if (anim === 'carga2' || anim === 'carga2Anda') return [{ pies: [4, 20 - dy], ang: -.95, delante: false }, { pies: [8, 26 - dy], ang: -.55, delante: false }];
  return null; };
/* los sitios de las cosas que toca (px desde el punto entre sus pies; x hacia donde mira, y hacia arriba) */
SKI.SITIO = { apoyado: { codo: [17, 33] }, abreCaja: { caja: [16, 0], tapa: [16, 14] }, guardaPapel: { caja: [16, 0], tapa: [16, 14] }, miraPecho: { figura: [20, 0] }, ponePie: { figura: [20, 0] }, miraMano: { figura: [20, 0] },
  leeEtiqueta: { figura: [20, 0], muneca: [16, 24] }, leeRapido: { figura: [20, 0], muneca: [16, 24] }, limpia: { figura: [22, 0] }, palpa: { puerta: [15, 0] }, descuelga: { clavo: [17, 45] }, cuelga: { clavo: [17, 45] },
  trepa: { canto: [8, 48] }, aguanta: { espalda: [-12, 32], puntal: [11, 0], pomo: [-9, 19] } };
for (const q of ['aguantaClava', 'aguantaPuntal', 'aguantaCrac', 'aguantaHombros', 'aguantaRespira']) SKI.SITIO[q] = SKI.SITIO.aguanta;
/* capítulo 6 */
SKI.UNA.push('susto', 'bebe', 'nudillos', 'nudillosPie', 'cambia', 'empuja', 'cabezazo', 'engancha', 'meteBrazo', 'echa', 'ariete', 'cuentaBotones');
SKI.FASE.push('cambia', 'engancha', 'meteBrazo', 'echa');
SKI.SENTADO.push('taza', 'bebe', 'sentadoMesa', 'nudillos', 'miraManoSentado');
Object.assign(SKI.AVANCE.tres4, { lana: 2, agachadoAnda: 2, puntillas: 1.6, arrastra: 2.5, correLlave: 5.5, ariete: 5 }); Object.assign(SKI.DESPLAZA.tres4, { susto: -8, cabezazo: -6 });
Object.assign(SKI.SITIO, { lana: { cintura: [0, 60 - 41] }, nudillos: { toc: ski6Mano('nudillos', 2) }, nudillosPie: { toc: ski6Mano('nudillosPie', 2) }, empuja: { mano: ski6Mano('empuja', 2) }, cabezazo: { golpe: [8, 54] },
  meteBrazo: { boca: ski6Mano('meteBrazo', 8) }, gira: { eje: [10, 30] }, echa: { cae: ski6Mano('echa', 8) }, engancha: { anilla: [30, 10] }, sentadoMesa: { mesa: [14, 12] }, taza: { mesa: [14, 12] }, bebe: { mesa: [14, 12] } });
/* la Llave que maneja (tan grande como él; la dibuja quien la tenga, K3 o el reparto): { anilla: [x, y] (px desde el punto entre sus pies; x hacia donde mira, y hacia arriba),
   dir: [dx, dy] (unitario, de la anilla a la punta), giro (rad, la vuelta de la anilla: 0 = de canto, la ve de lado), delante (se pinta por delante de SKI) } o null si no la lleva */
SKI.llave = function (anim, i = 0) { const L = SKI_ANIM_34[anim]; if (!L) return null; const n = L.length, k = ((i % n) + n) % n, u = n > 1 ? k / (n - 1) : 0, f = L[k] || {};
  if (anim === 'arrastra' || anim === 'correLlave') { const m = ski6Mano(anim, k), m2 = ski6Mano(anim, k, true), a = [(m[0] + m2[0]) / 2, (m[1] + m2[1]) / 2]; return { anilla: a, dir: anim === 'correLlave' ? [-.88, -.47] : [-.81, -.59], giro: 0, delante: false }; }
  if (anim === 'ariete') { const m = ski6Mano(anim, k); return { anilla: [m[0] - 3, m[1]], dir: [1, 0], giro: Math.PI / 2, delante: true }; }
  if (anim === 'gira') return { anilla: [10, 30], dir: [1, 0], giro: k / n * Math.PI * 2, delante: true };
  /* enganchada en la punta de Ganga (enPunta: skiSK la pone en R.punta, donde de verdad está la punta) */
  if (anim === 'engancha') return u >= .55 ? { anilla: SKI.SITIO.engancha.anilla.map((v, j) => v + (j ? 0 : Math.round((u - .55) * -24))), dir: [1, -.1], giro: 0, delante: false, enPunta: true } : null;
  if (anim === 'tira') return { anilla: [26 + (f.dx || 0), 10], dir: [1, -.1], giro: 0, delante: false, enPunta: true };
  return null; };
SKI.PIES = [SKI_OX + 22, SKI_OY + 60];   // columna del centro y fila del suelo dentro de la cuadrícula
/* el estilo de un cuadro (null si es el de siempre, para que los capítulos 1 y 2 salgan idénticos) */
function skiEstiloDe(op) {
  let esp = op.espada || 'normal'; const env = esp === 'envainada' || (!!op.manosLibres && esp === 'ganga'); if (env) esp = 'ninguna';
  const vaina = op.vaina ?? esp === 'ninguna', ag = op.agua;
  if (esp === 'normal' && !op.manoD && !op.indiceD && !vaina && !op.pieI && ag === undefined && !op.piernaD) return null;
  return { espada: esp, doblez: (op.doblez ?? op.doblez0 ?? 0) * (op.dobK ?? 1), lazo: op.lazo || 0, viento: op.viento ?? -1, manoD: !!op.manoD, indiceD: !!op.indiceD, vaina,
    envainada: env, pieI: !!op.pieI, relieve: op.relieve || 0, agua: ag, onda: op.onda || 0, ondaF: op.ondaF ?? ag ?? 0, recta: op.recta || 0, piernaD: !!op.piernaD, piernaU: op.piernaU };
}
/* SKI.frame({ vista: 'tres4' | 'lado' | 'frente' | 'espalda', anim, i, t, expr, dir, ...opciones sueltas })
   · anim + i (o t en segundos) eligen el cuadro de SKI.ANIM[vista][anim]; expr sobrescribe los ojos;
   · dir: -1 = mirando a la izquierda (espejo de la vista de lado); también vale espejo: true;
   · sin anim, las opciones se pasan tal cual (las de cada vista están arriba). Devuelve filas de caracteres. */
SKI.frame = function (o = {}) {
  const vista = o.vista || 'tres4'; let op = o;
  if (o.anim) { const L = SKI.ANIM[vista][o.anim]; let i = o.i !== undefined ? o.i : Math.floor((o.t || 0) / SKI.ANIM_T[vista][o.anim]);
    if (o.de === 'tapete' && o.anim === 'cambia') i = L.length - 1 - Math.max(0, Math.min(L.length - 1, i));   /* capítulo 6: al revés, se quita el tapete y se pone el gorro */
    op = { ...L[((i % L.length) + L.length) % L.length], ...o }; delete op.anim; }
  if (o.expr) op = { ...op, ojos: o.expr };
  if (op.cuenta || op.resbala) op = ski5Opciones(op);
  let lleva = null; if (op.cam !== undefined || op.bolsaGasta !== undefined) ({ op, lleva } = ski6Opciones(op));
  const prev = skiEstilo, prevM = skiMapa; skiEstilo = skiEstiloDe(op); skiMapa = skiMapaDe(op); let g;
  try { g = vista === 'frente' ? SKI.frente(op) : vista === 'espalda' || op.deEspaldas ? skiEspalda(op) : vista === 'lado' ? skiLado(op) : op.croqueta ? ski34Croqueta(op) : op.tumbado ? ski34Tumbado(op) : op.bola ? ski34Bola(op) : ski34(op); }
  finally { skiEstilo = prev; skiMapa = prevM; }
  /* el parche de éter del hombro izquierdo (capítulo 2 en adelante): sellado sobre la esclavina lejana, en 3/4 de pie */
  if (op.hombro && vista === 'tres4' && !op.tumbado && !op.bola && !op.croqueta && !op.deEspaldas) { const X = op.dx || 0, Y = op.dy || 0;
    ['.Ee.', 'EqEE', 'EEuE', '.eE.'].forEach((row, j) => { for (let a = 0; a < 4; a++) { const r = g[SKI_OY + 23 + Y + j], x = SKI_OX + 27 + X + a;
      if (row[a] !== '.' && r && r[x] !== undefined && r[x] !== '.' && r[x] !== 'K') r[x] = row[a]; } }); }
  /* capítulo 5: el hombro derecho y las runas de la máscara */
  if (op.hombroD) ski5HombroD(g, vista, op);
  if (op.runas) ski5Runas(g, op.runas);
  /* capítulo 6: hundido en la lana (el cuadro se corta en la cintura), lo que lleva puesto o en la mano, la oreja izquierda (capítulo 8) */
  if (op.cintura) for (let y = SKI_OY + op.cintura + (op.dy || 0); y < SKI_H; y++) g[y].fill('.');
  if (lleva && g.mano) { const A = g.mano, B = g.manoI || A, m = [Math.round((A[0] + B[0]) / 2), Math.round((A[1] + B[1]) / 2)]; op = { ...op, [lleva === 'gorro' ? 'gorroMano' : 'tapeteMano']: lleva === 'gorro' ? [m[0], m[1] - 1] : [m[0], m[1] - 2] }; }
  if (op.gorro || op.gorroMano || op.tapeteMano || op.lagrimas !== undefined) ski6Encima(g, op.deEspaldas ? 'espalda' : vista, op);
  if (op.orejaI) ski6OrejaEn(g, op.deEspaldas ? 'espalda' : vista, op);
  if (op.orejaD || op.todo) skiOrejaDEn(g, op.deEspaldas ? 'espalda' : vista, op);   /* el mapa del éter (capítulo 14) */
  if (o.dir === -1 || o.espejo) g.forEach(r => r.reverse());
  return g;
};
SKI.base = SKI.frame().map(r => r.join(''));
if (typeof ELENCO !== 'undefined') ELENCO.ski = SKI;
