/* =====================================================================
   DE MOLDE · EL REPARTO NUEVO: DON CÍCERO PLOMO Y SUS HIJOS (pixel art, como el resto del elenco)
   · Don Cícero Plomo: un periódico antiguo de Villapliego, un pliego de gran formato doblado y de pie. La cabecera arriba,
     visera verde de cajista, gafas redondas y bigote blanco; el delantal de mahón con manchas de tinta y, debajo, las columnas
     de letra menuda. Opciones: talk, blink, happy, sad, wide, legL/legR, toalla (al hombro), gorro (de papel, del folleto de
     Fermín), mano ('arriba' | 'comp' (el componedor delante) | 'movil' (al oído) | 'moneda' | 'palanca' | 'panuelo'), tinta (manchas).
   · Titular («Headline»): un móvil con funda dorada y gafas de sol en la frente. Portada («Cover»): una tableta con aro de luz.
     Solo salen en la pantalla de la videollamada (y en el retrato de su caja). Opciones: talk, blink, happy.
   Todo lleva el sufijo MO: los módulos se concatenan y así no pisa nada de la temporada.
   ===================================================================== */
/* lo que cada módulo necesita pintar en la carga: [rótulo, función] */
const LOAD_MO = [];
Object.assign(MOODS, {
  bajito: { cps: 16, every: 3, pitch: 1.04, wave: 'triangle', vol: .03, dur: .05 },
  lento: { cps: 13, every: 2, pitch: .94, wave: 'sine', vol: .05, dur: .07 },
  grito: { cps: 26, every: 2, pitch: .86, wave: 'square', vol: .06, shake: true, dur: .05 },
  triste: { cps: 13, every: 2, pitch: .86, wave: 'triangle', vol: .045, dur: .08 },
  movil: { cps: 26, every: 2, pitch: 1.22, wave: 'square', vol: .03, dur: .03 },
  pensar: { cps: 15, every: 3, pitch: .98, wave: 'sine', vol: .03, dur: .06 },
});
/* ---------- Don Cícero Plomo ---------- */
ELENCO.cicero = {
  nombre: 'Don Cícero Plomo', rol: 'Periódico antiguo de Villapliego; cajista desde hace cuarenta años. Llega a Almagre con un billete solo de ida', pelicula: 'De molde',
  voz: { base: 150, paso: 1.02, onda: 'triangle' },
  pal: { K: PXK, W: [240, 234, 216], w: [214, 206, 186], x: [190, 182, 162], g: [128, 122, 114], k: [34, 30, 30], V: [92, 178, 108], v: [52, 118, 70], S: [160, 162, 170], s: [110, 112, 120],
    M: [246, 246, 240], m: [206, 206, 200], A: [64, 76, 104], a: [44, 52, 76], I: [52, 46, 50], H: [240, 228, 204], R: [208, 64, 52], T: [255, 255, 255], D: [110, 46, 46], Y: [232, 196, 80], y: [176, 140, 50],
    P: [236, 150, 140], N: [250, 248, 240] },
  cell: 2.4, foot: 17, faceRect: [6, 1, 28, 24],
  frame(o = {}) {
    const W = 34, Hh = 52, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 17, X0 = 9, X1 = 24, Y0 = 6, Y1 = 43;
    /* el pliego: luz a la izquierda, sombra a la derecha del doblez; la esquina de arriba a la derecha, doblada */
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) set(x, y, x >= cx + 1 ? (x === X1 ? 'x' : 'w') : 'W');
    set(X1, Y0, '.'); set(X1 - 1, Y0, '.'); set(X1, Y0 + 1, '.'); set(X1 - 1, Y0 + 1, 'x'); set(X1, Y0 + 2, 'x');
    for (let y = Y0 + 2; y <= Y1; y += 3) set(cx, y, 'x');
    /* la cabecera: el título en letra gótica (trazos gruesos y finos) y la línea doble debajo */
    for (let x = X0 + 1; x <= X1 - 2; x++) { if (x % 3 !== 0) set(x, Y0 + 1, 'k'); if (x % 2) set(x, Y0 + 2, 'k'); }
    for (let x = X0 + 1; x <= X1 - 1; x++) set(x, Y0 + 3, 'g');
    /* la visera verde de cajista, con su ala que sobresale */
    if (o.visera !== false) { for (let x = X0 - 1; x <= X1 + 1; x++) { set(x, Y0 + 5, 'V'); set(x, Y0 + 6, x < X0 + 2 || x > X1 - 2 ? 'v' : 'V'); } for (let x = X0 + 1; x <= X1 - 1; x++) set(x, Y0 + 4, 'v'); }
    /* las cejas, las gafas redondas y los ojos */
    const ey = Y0 + 9;
    for (const ex of [cx - 4, cx + 4]) {
      if (o.sad) { set(ex - 1, ey - 1, 'm'); set(ex, ey - 2, 'm'); set(ex + (ex < cx ? 1 : -1), ey - 2, 'm'); }
      else if (o.wide) { for (let d = -1; d <= 1; d++) set(ex + d, ey - 3, 'm'); }
      else for (let d = -1; d <= 1; d++) set(ex + d, ey - 2, 'm');
      /* el aro de las gafas */ for (const [dx, dy] of [[-2, -1], [-2, 0], [-2, 1], [2, -1], [2, 0], [2, 1], [-1, -2], [0, -2], [1, -2], [-1, 2], [0, 2], [1, 2]]) if (!(o.sad && dy === -2)) set(ex + dx, ey + dy, 'S');
      if (o.blink) { set(ex - 1, ey + 1, 'k'); set(ex, ey + 1, 'k'); set(ex + 1, ey + 1, 'k'); }
      else if (o.happy) { set(ex - 1, ey + 1, 'k'); set(ex, ey, 'k'); set(ex + 1, ey + 1, 'k'); }
      else { set(ex, ey, 'k'); set(ex, ey + 1, 'k'); set(ex - 1, ey + 1, 'k'); set(ex + 1, ey, o.wide ? 'k' : 'T'); if (o.wide) { set(ex - 1, ey, 'k'); set(ex + 1, ey + 1, 'k'); } }
    }
    set(cx - 1, ey - 1, 'S'); set(cx, ey - 1, 'S'); set(cx + 1, ey - 1, 'S');
    if (o.happy) { set(cx - 6, ey + 3, 'P'); set(cx + 6, ey + 3, 'P'); }
    /* el bigote blanco de puntas caídas y la boca */
    const my = ey + 4;
    for (let x = cx - 4; x <= cx + 4; x++) set(x, my, x === cx ? 'm' : 'M'); for (const x of [cx - 5, cx - 4, cx + 4, cx + 5]) set(x, my + 1, 'M'); set(cx - 5, my + 2, 'm'); set(cx + 5, my + 2, 'm');
    if (o.talk) { for (let x = cx - 2; x <= cx + 2; x++) { set(x, my + 2, 'k'); set(x, my + 3, 'D'); } }
    else if (o.happy) { set(cx - 2, my + 2, 'k'); set(cx - 1, my + 3, 'k'); set(cx, my + 3, 'k'); set(cx + 1, my + 3, 'k'); set(cx + 2, my + 2, 'k'); }
    else if (o.sad) { set(cx - 2, my + 3, 'k'); set(cx - 1, my + 2, 'k'); set(cx, my + 2, 'k'); set(cx + 1, my + 2, 'k'); set(cx + 2, my + 3, 'k'); }
    else for (let x = cx - 1; x <= cx + 1; x++) set(x, my + 2, 'k');
    /* las columnas de letra menuda (asoman por los lados del delantal) */
    for (let y = my + 5; y <= Y1 - 1; y++) for (let x = X0 + 1; x <= X1 - 1; x++) if (y % 2 === 0 && x !== cx && x !== X0 + 5 && x !== X1 - 5 && ((x * 7 + y * 3) % 11) > 1) set(x, y, x > cx ? 's' : 'g');
    /* el delantal de mahón con su peto, sus tirantes, el bolsillo y las manchas de tinta */
    const ay = my + 6;
    for (let y = ay - 3; y < ay; y++) { set(cx - 4, y, 'a'); set(cx + 4, y, 'a'); }
    for (let y = ay; y <= Y1 + 1; y++) { const hw = y < ay + 4 ? 4 : 6; for (let x = cx - hw; x <= cx + hw; x++) set(x, y, x === cx + hw || y === Y1 + 1 ? 'a' : 'A'); }
    for (let x = cx - 3; x <= cx + 1; x++) set(x, ay + 8, 'a'); set(cx - 3, ay + 9, 'a'); set(cx + 1, ay + 9, 'a');
    set(cx + 2, ay + 7, 'S'); set(cx + 2, ay + 6, 'S');
    if (o.tinta !== false) for (const [x, y] of [[cx - 4, ay + 5], [cx - 3, ay + 5], [cx + 3, ay + 12], [cx - 1, ay + 14], [cx + 4, ay + 3], [cx - 5, ay + 11]]) set(x, y, 'k');
    /* las piernas finas y los zapatos */
    for (const [x, lift] of [[cx - 3, o.legL], [cx + 3, o.legR]]) { const n = 5 - (lift ? Math.min(2, lift) : 0); for (let k = 0; k < n; k++) set(x, Y1 + 2 + k, 'I'); for (let d = -1; d <= 1; d++) set(x + d, Y1 + 2 + n, 'k'); set(x + 2, Y1 + 2 + n, 'k'); }
    /* los brazos (tinta) y las manos (papel) */
    const arm = (pts, hand) => { for (const [x, y] of pts) set(x, y, 'I'); if (hand) for (const [x, y] of hand) set(x, y, 'H'); };
    const sy = my + 4;
    /* izquierdo */
    if (o.mano === 'comp' || o.mano === 'palanca') arm([[X0 - 1, sy], [X0 - 1, sy + 1], [X0 - 1, sy + 2], [X0, sy + 3], [X0 + 1, sy + 4]], [[X0 + 2, sy + 4], [X0 + 3, sy + 4], [X0 + 2, sy + 5]]);
    else if (o.mano === 'panuelo') arm([[X0 - 1, sy], [X0, sy - 1], [X0 + 1, sy - 2]], [[X0 + 2, sy - 3], [X0 + 3, sy - 3], [X0 + 2, sy - 4]]);
    else arm([[X0 - 1, sy], [X0 - 1, sy + 1], [X0 - 2, sy + 2], [X0 - 2, sy + 3], [X0 - 2, sy + 4], [X0 - 2, sy + 5]], [[X0 - 2, sy + 6], [X0 - 1, sy + 6], [X0 - 2, sy + 7]]);
    /* derecho */
    if (o.mano === 'arriba') arm([[X1 + 1, sy], [X1 + 2, sy - 1], [X1 + 2, sy - 2], [X1 + 2, sy - 3], [X1 + 2, sy - 4], [X1 + 2, sy - 5], [X1 + 2, sy - 6], [X1 + 2, sy - 7], [X1 + 2, sy - 8]], [[X1 + 2, sy - 9], [X1 + 3, sy - 9], [X1 + 2, sy - 10], [X1 + 3, sy - 10], [X1 + 1, sy - 9]]);
    else if (o.mano === 'movil') { arm([[X1 + 1, sy], [X1 + 2, sy - 1], [X1 + 2, sy - 2], [X1 + 2, sy - 3]], [[X1 + 1, sy - 4], [X1 + 2, sy - 4]]); for (let y = ey - 2; y <= ey + 3; y++) { set(X1 + 1, y, 'k'); set(X1 + 2, y, y === ey ? 'S' : 'k'); } }
    else if (o.mano === 'comp' || o.mano === 'palanca') arm([[X1 + 1, sy], [X1 + 1, sy + 1], [X1 + 1, sy + 2], [X1, sy + 3], [X1 - 1, sy + 4]], [[X1 - 2, sy + 4], [X1 - 3, sy + 4], [X1 - 2, sy + 5]]);
    else if (o.mano === 'moneda') { arm([[X1 + 1, sy], [X1 + 2, sy + 1], [X1 + 3, sy + 2], [X1 + 4, sy + 2]], [[X1 + 5, sy + 2], [X1 + 5, sy + 1], [X1 + 6, sy + 2]]); set(X1 + 6, sy, 'Y'); set(X1 + 7, sy, 'Y'); set(X1 + 6, sy + 1, 'y'); set(X1 + 7, sy + 1, 'Y'); }
    else arm([[X1 + 1, sy], [X1 + 1, sy + 1], [X1 + 2, sy + 2], [X1 + 2, sy + 3], [X1 + 2, sy + 4], [X1 + 2, sy + 5]], [[X1 + 2, sy + 6], [X1 + 1, sy + 6], [X1 + 2, sy + 7]]);
    /* el componedor: la regla de acero con su tope y unas letras de plomo dentro */
    if (o.mano === 'comp') for (let x = X0 + 2; x <= X1 - 2; x++) { set(x, sy + 3, x === X0 + 2 || x === X1 - 2 ? 's' : x % 2 ? 'S' : 'y'); set(x, sy + 2, x > X0 + 3 && x < X1 - 4 && x % 2 === 0 ? 's' : g[sy + 2][x]); }
    /* el pañuelo de Clemencia (blanco, con puntilla) */
    if (o.mano === 'panuelo') for (const [x, y] of [[X0 + 2, sy - 2], [X0 + 3, sy - 2], [X0 + 4, sy - 2], [X0 + 3, sy - 1], [X0 + 4, sy - 1], [X0 + 4, sy]]) set(x, y, 'N');
    /* la toalla de playa al hombro (rayas rojas y blancas) */
    if (o.toalla) for (let k = 0; k < 14; k++) { const x = X0 - 1 + Math.floor(k * .35), y = my + 3 + k; for (let d = 0; d < 3; d++) set(x + d, y, (k + d) % 4 < 2 ? 'R' : 'N'); }
    /* el gorro de papel (doblado con el folleto de Fermín) */
    if (o.gorro) for (let y = 0; y <= 5; y++) for (let x = cx - 1 - y * 1.6; x <= cx + 1 + y * 1.6; x++) set(Math.round(x), y + (o.visera === false ? 2 : 0), y === 5 ? 'x' : (Math.round(x) + y) % 5 === 0 ? 'g' : 'N');
    return gridOutline(g);
  },
};
/* ---------- Titular («Headline»): el móvil de funda dorada ---------- */
ELENCO.titular = {
  nombre: 'Titular Plomo («Headline»)', rol: 'Hijo de Cícero; un móvil con funda dorada. Vendió la imprenta de su abuelo', pelicula: 'De molde',
  voz: { base: 300, paso: 1.05, onda: 'square' },
  pal: { K: PXK, Y: [236, 196, 84], y: [180, 140, 50], L: [252, 232, 150], D: [26, 30, 40], d: [44, 52, 70], C: [110, 220, 255], k: [10, 10, 14], T: [255, 255, 255], S: [40, 40, 44], s: [90, 96, 110], P: [255, 120, 160] },
  cell: 2.6, foot: 11, faceRect: [2, 0, 21, 22],
  frame(o = {}) {
    const W = 23, Hh = 36, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 11;
    for (let y = 4; y <= 32; y++) for (let x = 4; x <= 18; x++) set(x, y, x === 4 || y === 4 ? 'L' : x === 18 || y === 32 ? 'y' : 'Y');
    for (let y = 6; y <= 29; y++) for (let x = 6; x <= 16; x++) set(x, y, y < 8 ? 'd' : 'D');
    set(cx, 5, 'k'); set(cx - 1, 5, 'k'); set(cx + 1, 5, 'k');
    /* las gafas de sol en la frente */ for (let x = 5; x <= 17; x++) set(x, 3, x === cx ? 'S' : 'S'); for (const x0 of [6, 12]) for (let x = x0; x <= x0 + 4; x++) { set(x, 1, 'k'); set(x, 2, 'k'); }
    /* la cara en la pantalla (emoticono que sonríe de lado) */
    const ey = 13; for (const ex of [cx - 3, cx + 3]) { if (o.blink) { set(ex - 1, ey + 1, 'C'); set(ex, ey + 1, 'C'); set(ex + 1, ey + 1, 'C'); } else { set(ex, ey, 'C'); set(ex, ey + 1, 'C'); set(ex + 1, ey, 'T'); } }
    for (let x = cx - 4; x <= cx - 2; x++) set(x, ey - 2, 'C'); for (let x = cx + 2; x <= cx + 4; x++) set(x, ey - 3 + (x - cx - 2), 'C');
    if (o.talk) { for (let x = cx - 2; x <= cx + 2; x++) { set(x, ey + 5, 'C'); set(x, ey + 6, 'P'); } }
    else { set(cx - 2, ey + 5, 'C'); set(cx - 1, ey + 6, 'C'); set(cx, ey + 6, 'C'); set(cx + 1, ey + 6, 'C'); set(cx + 2, ey + 5, 'C'); set(cx + 3, ey + 4, 'C'); }
    /* el botón y las patitas */ for (let x = cx - 1; x <= cx + 1; x++) set(x, 31, 's');
    for (const x of [cx - 3, cx + 3]) { set(x, 33, 'k'); set(x, 34, 'k'); set(x + 1, 34, 'k'); }
    return gridOutline(g);
  },
};
/* ---------- Portada («Cover»): la tableta con aro de luz ---------- */
ELENCO.portada = {
  nombre: 'Portada Plomo («Cover»)', rol: 'Hija de Cícero; una tableta con aro de luz. Ya no se llama Portada', pelicula: 'De molde',
  voz: { base: 360, paso: 1.06, onda: 'square' },
  pal: { K: PXK, R: [250, 250, 255], r: [200, 210, 230], A: [200, 200, 210], a: [150, 152, 164], D: [30, 26, 44], d: [56, 44, 80], C: [255, 170, 220], k: [10, 10, 14], T: [255, 255, 255], P: [255, 110, 170], L: [255, 236, 150] },
  cell: 2.4, foot: 16, faceRect: [2, 0, 31, 26],
  frame(o = {}) {
    const W = 33, Hh = 32, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 16, cy = 13;
    /* el aro de luz detrás */ for (let y = 0; y <= 27; y++) for (let x = 2; x <= 30; x++) { const d = Math.hypot((x - cx) / 1.05, y - cy); if (d > 12.4 && d <= 14) set(x, y, (x + y) % 3 ? 'R' : 'r'); }
    for (let y = 5; y <= 22; y++) for (let x = 5; x <= 27; x++) set(x, y, x === 5 || x === 27 || y === 5 || y === 22 ? 'A' : y === 6 ? 'd' : 'D');
    set(cx, 22, 'a');
    const ey = 12; for (const ex of [cx - 4, cx + 4]) { if (o.blink) { set(ex - 1, ey + 1, 'C'); set(ex, ey + 1, 'C'); set(ex + 1, ey + 1, 'C'); } else { set(ex, ey, 'C'); set(ex, ey + 1, 'C'); set(ex + 1, ey, 'T'); set(ex - 1, ey - 1, 'C'); set(ex + 1, ey - 2, 'C'); } }
    /* pestañas, coloretes y la boca de morritos */ set(cx - 7, ey + 3, 'P'); set(cx + 7, ey + 3, 'P');
    if (o.talk) { set(cx - 1, ey + 5, 'P'); set(cx, ey + 5, 'P'); set(cx + 1, ey + 5, 'P'); set(cx, ey + 6, 'P'); }
    else { set(cx - 1, ey + 5, 'P'); set(cx, ey + 4, 'P'); set(cx + 1, ey + 5, 'P'); set(cx, ey + 6, 'P'); }
    /* el soporte y las patitas */ for (let y = 23; y <= 27; y++) set(cx, y, 'a'); for (const x of [cx - 4, cx + 4]) { set(x, 28, 'k'); set(x, 29, 'k'); } for (let x = cx - 4; x <= cx + 4; x++) set(x, 27, 'a');
    return gridOutline(g);
  },
};
Object.assign(ALTO, { cicero: 100, titular: 90, portada: 76 });
