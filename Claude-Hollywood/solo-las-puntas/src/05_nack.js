/* =====================================================================
   SOLO LAS PUNTAS · EL REPARTO NUEVO (solo de este especial, fuera del catálogo)
   DON NACK · unas tijeras de peluquero de pie sobre las hojas. Los aros dorados son sus gafas (los ojos van dentro),
     un tupé negro perfecto, bigote de manillar, pajarita y la acreditación de Sinergia colgada del tornillo (ex CTO).
     Opciones: blink, happy, laugh, angry, wide, talk, sweat, blush; open (0…1: las hojas abiertas, para andar y para cortar);
     step (0/1: pierna izquierda o derecha adelante); frizz (0 peinado · 1 despeinado · 2 encrespado del todo);
     arms: 'up' | 'point' | 'snip' (manitas de guante blanco); badge (true por defecto).
   LOS RULOS · rulos de peluquería rosas con su pinza, secuaces de Don Nack. Opciones: blink, happy, wide, talk, legL/legR, tint ('azul').
   ===================================================================== */
ELENCO.nack = {
  nombre: 'Don Nack', rol: 'Ex CTO de Sinergia y peluquero; quiere estirar Chile por toda la costa de América', pelicula: 'Solo las puntas (especial)',
  voz: { base: 262, paso: 1.05, onda: 'pulse' },
  pal: { K: PXK, G: [226, 184, 78], g: [166, 124, 44], L: [255, 230, 150], B: [220, 228, 238], b: [158, 168, 184], s: [104, 112, 130], E: [250, 248, 240], e: [206, 202, 196],
    k: [30, 26, 32], H: [44, 32, 30], h: [92, 66, 52], l: [156, 120, 92], M: [64, 44, 34], m: [110, 78, 58], X: [196, 60, 72], x: [130, 30, 44], T: [255, 255, 255], t: [214, 214, 222],
    R: [206, 46, 58], r: [140, 28, 40], W: [246, 244, 236], w: [190, 186, 176], P: [255, 140, 170], A: [120, 200, 255] },
  cell: 2.4, foot: 15, faceRect: [3, 10, 28, 36],
  frame(o = {}) {
    const W_ = 30, H_ = 60, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 15, fz = o.frizz ?? 0;
    /* el pelo: tupé alto que rompe hacia delante (derecha); despeinado: mechones de punta; encrespado: una nube redonda enorme */
    if (fz >= 2) { for (let y = 0; y <= 21; y++) for (let x = 0; x < W_; x++) { const d = Math.hypot((x - cx + .5) / 14.5, (y - 11) / 11); if (d > 1 + .08 * Math.sin(x * 2.1 + y * 1.7)) continue; set(x, y, (x * 7 + y * 5) % 9 < 2 ? 'h' : (x * 3 + y * 11) % 13 === 0 ? 'l' : 'H'); } }
    else { const Q = [[12, 11, 18], [13, 10, 20], [14, 9, 21], [15, 9, 22], [16, 8, 22], [17, 8, 21], [18, 7, 22], [19, 7, 22], [20, 7, 23]];
      for (const [y, a, b] of Q) for (let x = a; x <= b; x++) set(x, y, 'H'); for (const [x, y] of [[21, 11], [22, 12], [23, 13], [23, 14]]) set(x, y, 'H');
      for (const [x, y] of [[13, 13], [14, 13], [15, 14], [16, 15], [17, 16], [18, 17]]) set(x, y, 'l'); for (const [x, y] of [[11, 18], [12, 19], [10, 20]]) set(x, y, 'h');
      if (fz >= 1) for (const [x, y] of [[9, 9], [8, 8], [12, 8], [12, 7], [17, 9], [18, 8], [21, 9], [22, 8], [24, 12], [25, 11], [6, 15], [5, 14], [24, 17], [25, 16], [7, 12]]) set(x, y, 'h'); }
    /* los aros dorados (las gafas) con los ojos dentro */
    const ey = 25;
    for (const ex of [9, 21]) {
      for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) { const r2 = dx * dx + dy * dy; if (r2 > 30) continue; set(ex + dx, ey + dy, r2 >= 18 ? (dx + dy > 2 ? 'g' : 'G') : o.blush ? 'P' : 'E'); }
      set(ex - 3, ey - 3, 'L');
      if (o.blink) { for (let dx = -2; dx <= 2; dx++) set(ex + dx, ey, 'k'); }
      else if (o.happy || o.laugh) { set(ex - 2, ey + 1, 'k'); set(ex - 1, ey, 'k'); set(ex, ey - 1, 'k'); set(ex + 1, ey, 'k'); set(ex + 2, ey + 1, 'k'); }
      else { const sz = o.wide ? 1 : 2; for (let dy = 0; dy < sz; dy++) for (let dx = 0; dx < sz; dx++) set(ex + (o.wide ? 0 : 1) + dx, ey - (o.wide ? 0 : 1) + dy, 'k'); if (!o.wide) set(ex + 2, ey - 2, 'T');
        if (o.angry) { const L_ = ex < cx; for (let k = 0; k < 5; k++) set(ex - 2 + k, ey - 6 - (L_ ? (k > 2 ? 0 : 1) : (k < 2 ? 0 : 1)), 'k'); } } }
    /* los mangos negros que bajan de los aros hasta el tornillo, con la cara entre ellos */
    for (let y = 30; y <= 39; y++) { const u = (y - 30) / 9, xa = Math.round(lerp(10, 13, u)), xb = Math.round(lerp(20, 17, u)); for (let x = xa; x <= xb; x++) set(x, y, x === xa || x === xb ? 'k' : 'B'); }
    /* bigote de manillar y la boca */
    for (let x = 9; x <= 21; x++) { set(x, 32, 'M'); set(x, 33, x === 15 ? 'm' : 'M'); } for (const [x, y] of [[8, 32], [7, 31], [6, 30], [6, 29], [7, 28], [22, 32], [23, 31], [24, 30], [24, 29], [23, 28], [8, 31], [22, 31]]) set(x, y, 'M'); set(10, 31, 'm'); set(20, 31, 'm');
    if (o.talk || o.laugh) { for (let x = 13; x <= 17; x++) { set(x, 35, 'k'); set(x, 36, o.laugh ? 'X' : 'x'); } if (o.laugh) for (let x = 13; x <= 17; x++) set(x, 37, 'k'); }
    else if (o.angry) for (let x = 13; x <= 17; x++) set(x, 35, 'k'); else { for (let x = 13; x <= 17; x++) set(x, 35, 'k'); set(12, 34, 'k'); set(18, 34, 'k'); }
    if (o.sweat) { set(5, 30, 'A'); set(5, 31, 'A'); set(25, 31, 'A'); set(25, 32, 'A'); }
    /* el tornillo (con su pajarita encima) */
    for (const [x, y] of [[12, 39], [13, 39], [17, 39], [18, 39], [12, 40], [18, 40]]) set(x, y, 'R'); set(14, 39, 'r'); set(16, 39, 'r');
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 5) set(cx + dx, 42 + dy, dx * dx + dy * dy <= 1 ? 's' : 'G'); set(cx, 42, 'k');
    /* las hojas: dos patas afiladas que se abren (open) y dan el paso (step) */
    const op = clamp(o.open ?? .25), st = o.step ?? 0;
    for (const side of [-1, 1]) { const lift = (st === 1 && side < 0) || (st === 2 && side > 0) ? 1 : 0;
      for (let y = 44; y <= 59 - lift; y++) { const u = (y - 44) / 15, xc = cx + side * (1 + u * (2 + op * 7)), w = Math.max(1, Math.round(3 - u * 2.4));
        for (let k = 0; k < w; k++) { const x = Math.round(xc + side * (k - (w - 1) / 2)); set(x, y, k === 0 && side < 0 ? 'b' : k === w - 1 && side > 0 ? 's' : 'B'); } } }
    /* la acreditación de Sinergia (ex CTO), colgada del tornillo */
    if (o.badge !== false) { for (const [x, y] of [[16, 44], [17, 45], [18, 46]]) set(x, y, 'r'); for (let y = 47; y <= 51; y++) for (let x = 17; x <= 22; x++) set(x, y, y === 47 ? 'R' : 'W'); for (let x = 18; x <= 21; x++) set(x, 49, 'w'); set(18, 50, 'k'); set(20, 50, 'k'); }
    /* las manitas de guante blanco, a los lados de los aros */
    const hand = (x, y) => { for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) set(x + dx, y + dy, dx === 2 && dy === 2 ? 't' : 'T'); };
    if (o.arms === 'up') { hand(0, 20); hand(27, 20); for (let y = 23; y <= 30; y++) { set(1, y, 'k'); set(28, y, 'k'); } }
    else if (o.arms === 'point') { hand(1, 36); hand(27, 31); for (let y = 31; y <= 35; y++) set(2, y, 'k'); set(26, 33, 'k'); set(25, 34, 'k'); }
    else if (o.arms === 'snip') { hand(1, 36); hand(26, 36); for (let y = 31; y <= 35; y++) { set(2, y, 'k'); set(27, y, 'k'); } }
    return gridOutline(g);
  },
};
ELENCO.rulo = {
  nombre: 'Rulo', rol: 'Secuaz de Don Nack (un rulo de peluquería)', pelicula: 'Solo las puntas (especial)',
  voz: { base: 698, paso: 1.07, onda: 'square' },
  pal: { K: PXK, P: [246, 140, 176], p: [196, 92, 132], Q: [255, 196, 214], A: [120, 176, 246], a: [76, 124, 200], q: [180, 220, 255], k: [30, 26, 32], T: [255, 255, 255], S: [180, 184, 196], s: [120, 124, 140], E: [255, 120, 140] },
  cell: 2.4, foot: 8, faceRect: [0, 0, 17, 16],
  frame(o = {}) {
    const g = gridBlank(17, 24), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, blue = o.tint === 'azul', C = blue ? 'A' : 'P', c = blue ? 'a' : 'p', Ql = blue ? 'q' : 'Q';
    /* la pinza metálica arriba */
    for (let x = 4; x <= 12; x++) set(x, 1, 'S'); set(3, 2, 'S'); set(13, 2, 's');
    /* el cilindro con agujeros */
    for (let y = 2; y <= 19; y++) for (let x = 2; x <= 14; x++) { if ((y === 2 || y === 19) && (x === 2 || x === 14)) continue; set(x, y, x <= 3 ? Ql : x >= 13 ? c : C); }
    for (let y = 4; y <= 18; y += 3) for (let x = 4 + (y % 2); x <= 12; x += 3) set(x, y, c);
    /* la cara */
    const E2 = [[5, 8], [10, 8]]; for (const [x, y] of E2) { set(x, y, 'k'); set(x + 1, y, 'k'); set(x, y + 1, 'k'); set(x + 1, y + 1, 'k'); set(x + 1, y, 'T'); }
    gridEyes(g, E2.map(([x, y]) => [x, y]), C, o);
    if (o.talk) { for (let x = 7; x <= 9; x++) { set(x, 12, 'k'); set(x, 13, 'E'); } } else if (o.happy) { set(6, 12, 'k'); for (let x = 7; x <= 9; x++) set(x, 13, 'k'); set(10, 12, 'k'); } else for (let x = 7; x <= 9; x++) set(x, 12, 'k');
    /* las patitas */
    const l = o.legL ? 1 : 0, r = o.legR ? 1 : 0; for (let y = 20; y <= 23 - l; y++) set(5, y, 'k'); for (let y = 20; y <= 23 - r; y++) set(11, y, 'k'); set(4, 23 - l, 'k'); set(12, 23 - r, 'k');
    return gridOutline(g);
  },
};
