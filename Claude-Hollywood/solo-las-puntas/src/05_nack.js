/* =====================================================================
   SOLO LAS PUNTAS · EL REPARTO NUEVO (solo de este especial, fuera del catálogo)
   DON NACK · unas tijeras de peluquero de pie sobre las hojas. Los aros dorados son sus gafas (los ojos van dentro),
     un tupé negro perfecto, bigote de manillar, barba brasileña recortada a navaja, pajarita y la acreditación de Sinergia colgada del tornillo (ex CTO).
     Opciones: blink, happy, laugh, angry, wide, talk, sweat, blush, beard (barba brasileña, sí por defecto); open (0…1: las hojas abiertas, para andar y para cortar);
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
    /* la barba brasileña: llena, recortada a navaja, con patillas que suben hasta los aros y la punta en la barbilla */
    if (o.beard !== false) { for (let y = 34; y <= 38; y++) { const u = (y - 34) / 4, xa = Math.round(lerp(9, 12, u)), xb = Math.round(lerp(21, 18, u)); for (let x = xa; x <= xb; x++) set(x, y, (x * 3 + y * 5) % 7 === 0 ? 'm' : 'M'); }
      for (let x = 13; x <= 17; x++) set(x, 39, 'M'); set(14, 40, 'M'); set(15, 40, 'M'); set(16, 40, 'M'); for (const [x, y] of [[8, 31], [8, 32], [8, 33], [22, 31], [22, 32], [22, 33], [9, 33], [21, 33]]) set(x, y, 'M');
      if ((o.frizz ?? 0) >= 1) for (const [x, y] of [[7, 35], [23, 36], [11, 40], [19, 40], [15, 41]]) set(x, y, 'm'); }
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
/* LOS QUILTROS (perro0 … perro9) · diez perros de barrio, cada uno de un color; de perfil, miran a la derecha.
   Opciones: run (0/1: zancada), bark (boca abierta), dizzy (ojos en espiral), sleep (tumbado, ojos cerrados), wag (0/1: la cola), tongue,
   sit (sentado), card (la tarjeta de Don Nack en la boca), pompon (recién peinado: pompón en la cabeza y en la cola). Cachupín es perro0. */
const NP_PERROS = [[[214, 160, 90], [170, 118, 60]], [[52, 46, 46], [30, 26, 28]], [[236, 232, 222], [196, 190, 180]], [[140, 92, 56], [100, 64, 38]], [[150, 150, 156], [110, 110, 118]],
  [[236, 232, 222], [52, 46, 46]], [[226, 196, 120], [180, 150, 80]], [[196, 110, 64], [150, 76, 40]], [[100, 64, 44], [70, 44, 30]], [[240, 214, 170], [200, 170, 120]]];
NP_PERROS.forEach(([C, c], i) => { ELENCO['perro' + i] = { nombre: 'Quiltro ' + (i + 1), rol: 'Perro del barrio (larga historia)', pelicula: 'Solo las puntas (especial)', voz: { base: 330, paso: 1.05, onda: 'square' },
  pal: { K: PXK, C, c, w: i === 5 ? [52, 46, 46] : [250, 248, 240], k: [26, 22, 24], T: [255, 255, 255], R: [220, 70, 90], N: [30, 24, 26], W: [250, 250, 246], r: [206, 46, 58], P: [255, 170, 200] }, cell: 2.4, foot: 14, faceRect: [16, 0, 29, 14],
  frame(o = {}) { const g = gridBlank(29, 21), set = (x, y, v) => { if (g[y] && g[y][x] !== undefined) g[y][x] = v; }, dy = o.sleep ? 5 : 0;
    /* el cuerpo y la cabeza */
    for (let y = 8; y <= 13; y++) for (let x = 6; x <= 20; x++) { if ((y === 8 || y === 13) && (x === 6 || x === 20)) continue; set(x, y + dy, y >= 12 ? 'c' : 'C'); }
    for (let y = 3; y <= 10; y++) for (let x = 18; x <= 25; x++) { if ((y === 3 || y === 10) && (x === 18 || x === 25)) continue; set(x, y + dy, 'C'); }
    for (let y = 7; y <= 9; y++) for (let x = 25; x <= 27; x++) set(x, y + dy, y === 9 ? 'c' : 'C'); set(27, 7 + dy, 'N'); set(28, 7 + dy, 'N');
    if (i === 5 || i === 0 || i === 6) for (const [x, y] of [[9, 9], [10, 9], [10, 10], [14, 8], [15, 8], [15, 9], [21, 6], [22, 6]]) set(x, y + dy, 'w');
    for (const [x, y] of [[18, 3], [18, 4], [19, 4], [19, 5], [19, 6], [18, 5], [18, 6], [17, 5]]) set(x, y + dy, 'c');   // la oreja caída
    /* el ojo */
    if (o.sleep) { set(22, 6 + dy, 'k'); set(23, 6 + dy, 'k'); }
    else if (o.dizzy) { for (const [x, y] of [[21, 4], [23, 4], [22, 5], [21, 6], [23, 6]]) set(x, y + dy, 'k'); }
    else { set(22, 5, 'k'); set(23, 5, 'k'); set(22, 6, 'k'); set(23, 6, 'k'); set(23, 5, 'T'); if (o.bark) { set(21, 3, 'k'); set(22, 3, 'k'); set(23, 4, 'k'); } }
    /* la boca: ladrando, la mandíbula abierta y la lengua */
    if (o.bark) { for (let x = 23; x <= 27; x++) { set(x, 10, 'k'); set(x, 11, x < 26 ? 'R' : 'C'); } set(27, 11, 'C'); set(26, 12, 'C'); set(27, 12, 'C'); }
    else if (o.tongue) { set(25, 10 + dy, 'R'); set(25, 11 + dy, 'R'); }
    /* la cola */
    const wg = o.wag ? 1 : 0; for (const [x, y] of o.sleep ? [[5, 12], [4, 12], [3, 12], [2, 11]] : [[5, 8], [4, 7 - wg], [3, 6 - wg], [3, 5 - wg], [2, 4 - wg]]) set(x, y + (o.sleep ? dy - 5 : 0), 'C');
    /* las patas */
    if (!o.sleep) { const r = o.run ?? 0, L = r ? [[7, -2], [10, 1], [18, 1], [21, -2]] : [[8, 0], [11, 0], [18, 0], [21, 0]];
      for (const [x, d] of L) { const y1 = o.sit && x < 15 ? 15 : 19; for (let y = 14; y <= y1; y++) set(x + Math.round(d * (y - 14) / 5), y, y === y1 ? 'k' : 'c'); } if (o.sit) for (let x = 6; x <= 12; x++) set(x, 15, 'c'); }
    else for (const x of [19, 21]) set(x, 19, 'c');
    /* la tarjeta de Sinergia en la boca y el pompón de peluquería */
    if (o.card) { for (let y = 9; y <= 12; y++) for (let x = 25; x <= 28; x++) set(x, y + dy, y === 9 ? 'r' : 'W'); }
    if (o.pompon) { for (const [x, y] of [[20, 0], [21, 0], [22, 0], [19, 1], [20, 1], [21, 1], [22, 1], [23, 1], [20, 2], [21, 2], [22, 2]]) set(x, y + dy, (x + y) % 3 ? 'P' : 'W'); for (const [x, y] of [[1, 3], [2, 3], [1, 2], [2, 2], [0, 3]]) set(x, y + (o.sleep ? dy - 5 : 0), 'P'); set(18, 2 + dy, 'r'); }
    return gridOutline(g); } }; });
/* LA TORTUGA GIGANTE · hiberna en mitad de la vereda; de perfil, mira a la derecha. Opciones: step (0/1: las patas, muy despacio), snore (0…1: el caparazón sube),
   awake (el ojo abierto), yawn (bostezo) */
ELENCO.tortuga = { nombre: 'La Tortuga del barrio', rol: 'Tortuga gigante; hiberna', pelicula: 'Solo las puntas (especial)', voz: { base: 98, paso: 1.01, onda: 'sine' },
  pal: { K: PXK, S: [120, 146, 82], s: [86, 108, 58], L: [160, 184, 110], k: [50, 60, 36], r: [156, 124, 72], G: [150, 164, 112], g: [112, 124, 82], T: [255, 255, 255], R: [190, 80, 90] },
  cell: 6.5, foot: 30, faceRect: [44, 8, 64, 28],
  frame(o = {}) { const g = gridBlank(64, 37), set = (x, y, v) => { if (g[y] && g[y][x] !== undefined) g[y][x] = v; }, up = o.snore ? 1 : 0;
    /* las patas, la cola y la cabeza con el cuello */
    for (const [x0, k] of [[10, 0], [20, 1], [36, 0], [46, 1]]) { const lift = o.step && k === o.step - 1 ? 1 : 0; for (let y = 26; y <= 35 - lift; y++) for (let x = x0; x <= x0 + 5; x++) set(x, y, x === x0 + 5 ? 'g' : 'G'); for (let x = x0; x <= x0 + 5; x++) set(x, 35 - lift, 'k'); }
    for (const [x, y] of [[4, 25], [3, 26], [2, 27]]) set(x, y, 'G');
    for (let y = 16; y <= 25; y++) for (let x = 48; x <= 54; x++) set(x, y, 'G'); for (let y = 12; y <= 21; y++) for (let x = 52; x <= 62; x++) { const d = Math.hypot((x - 57) / 5.5, (y - 16.5) / 5); if (d <= 1) set(x, y, y >= 19 ? 'g' : 'G'); }
    if (o.awake) { for (let y = 13; y <= 16; y++) for (let x = 56; x <= 58; x++) set(x, y, 'T'); set(57, 15, 'k'); set(57, 14, 'k'); set(58, 15, 'k'); for (const x of [55, 56, 57, 58, 59]) set(x, 12, 'k'); }   // el ojo abierto
    else { for (const x of [56, 57, 58]) set(x, 15, 'k'); set(55, 14, 'k'); set(59, 14, 'k'); }   // el ojo cerrado
    if (o.yawn) { for (let y = 18; y <= 21; y++) for (let x = 58; x <= 62; x++) set(x, y, y === 18 || x === 62 ? 'k' : 'R'); } else for (const [x, y] of [[59, 19], [60, 19], [61, 18]]) set(x, y, 'k');   // la boca
    /* el caparazón: cúpula con placas hexagonales, el borde y un brillo */
    for (let y = 0; y <= 26; y++) for (let x = 4; x <= 52; x++) { const d = Math.hypot((x - 28) / 24, (y - 25 + up) / 23); if (d > 1 || y > 25 - up) continue; set(x, y, d > .9 ? 's' : 'S'); }
    for (let x = 4; x <= 52; x++) { set(x, 25 - up, 'r'); set(x, 26 - up, 'r'); }
    for (const [cx, cy] of [[16, 18], [28, 18], [40, 18], [22, 9], [34, 9], [28, 3]]) for (let a = 0; a < 6; a++) { const t0 = a / 6 * TAU, t1 = (a + 1) / 6 * TAU; for (let k = 0; k <= 6; k++) { const u = k / 6, x = Math.round(cx + lerp(Math.cos(t0), Math.cos(t1), u) * 6), y = Math.round(cy - up + lerp(Math.sin(t0), Math.sin(t1), u) * 5); if (g[y] && g[y][x] === 'S') set(x, y, 'k'); } }
    for (const [x, y] of [[18, 5], [19, 4], [20, 4], [21, 3], [17, 6]]) set(x, y - up, 'L');
    return gridOutline(g); } };
