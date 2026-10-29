/* =====================================================================
   AGUA PASADA · EL REPARTO NUEVO
   EL GRAN GRIFO · grifo de latón antiguo de 3 m, director secreto de A.G.U.A. Manilla en cruz sobre la cabeza (con su botón de
     caliente y frío), cuello roscado y collarín, cuerpo en cúpula. Los ojos son dos tuercas hexagonales; el bigote, dos juntas de goma.
     El caño sale por la derecha y baja curvo, como una trompa, hasta el aireador, que gotea. Abajo, la tuerca grande y la tubería
     que entra en el suelo.
     Opciones: blink, angry, wide, talk, turn (0…3: la manilla gira, vista de frente, de lado y del revés), drip (0…3: la gota baja),
     look (−1 izquierda, 0 frente, 1 derecha), hit (golpe recibido: ojos en X y boca abierta).
     Variantes por paleta: `grifoHelado` (escarcha: Témpano le congela el caño) y `grifoOxido` (el final: cerrado y oxidado).
   ===================================================================== */
ELENCO.grifo = {
  nombre: 'El Gran Grifo', rol: 'Director secreto de A.G.U.A.; quiere que Almagre viva bajo el agua', pelicula: 'Agua pasada',
  voz: { base: 98, paso: 1.02, onda: 'sine' },
  pal: { K: PXK, Y: [206, 160, 64], y: [150, 106, 38], L: [246, 214, 130], l: [226, 188, 98], k: [40, 30, 26], g: [128, 124, 118], h: [176, 172, 164], d: [80, 76, 74],
    G: [34, 32, 36], W: [244, 240, 226], R: [214, 60, 56], B: [70, 130, 220], A: [150, 214, 244], T: [255, 255, 255] },
  cell: 3.2, foot: 36, faceRect: [16, 32, 58, 62],
  frame(o = {}) {
    const W_ = 94, H_ = 99, C = 36, g = gridBlank(W_, H_), set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    const ell = (cx, cy, rx, ry, f) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) { const c = f(x, y, d); if (c) set(x, y, c); } } };
    const rect = (x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = typeof f === 'function' ? f(x, y) : f; if (c) set(x, y, c); } };
    const brass = (x, xl, xr) => x <= xl ? 'L' : x >= xr ? 'y' : 'Y';
    const metal = (x, xl, xr) => x <= xl ? 'h' : x >= xr ? 'd' : 'g';
    /* la tubería que entra en el suelo y su brida */
    rect(C - 9, 80, C + 9, 96, (x, y) => (y % 3 === 0 ? 'l' : brass(x, C - 6, C + 6)));
    rect(C - 17, 95, C + 17, 98, (x) => metal(x, C - 12, C + 12));
    /* la tuerca grande (hexagonal) con sus tornillos */
    rect(C - 21, 72, C + 21, 80, (x, y) => { const e = Math.abs(x - C); if (e > 21 - Math.max(0, 3 - Math.min(y - 72, 80 - y))) return null; return x === C - 7 || x === C + 7 ? 'd' : metal(x, C - 14, C + 12); });
    for (const bx of [C - 15, C, C + 15]) { set(bx, 76, 'k'); set(bx + 1, 76, 'k'); set(bx, 75, 'h'); }
    /* el cuello de abajo (roscado) */
    rect(C - 12, 63, C + 12, 72, (x, y) => (y % 2 === 0 ? (x < C ? 'L' : 'l') : brass(x, C - 8, C + 8)));
    /* el caño: tubo grueso que sale a la derecha y baja curvo (se estampan discos a lo largo del camino) */
    const path = []; for (let x = C + 20; x <= C + 40; x++) path.push([x, 50]); for (let a = 0; a <= 1.0001; a += .04) path.push([C + 40 + Math.sin(a * PI / 2) * 10, 60 - Math.cos(a * PI / 2) * 10]); for (let y = 60; y <= 76; y++) path.push([C + 50, y]);
    for (const [px, py] of path) ell(px, py, 6.2, 6.2, (x, y) => { const dx = x - px, dy = y - py; return dx + dy < -5 ? 'L' : dx + dy > 4 ? 'y' : 'Y'; });
    for (let y = 61; y <= 75; y += 4) for (let x = C + 45; x <= C + 55; x++) set(x, y, 'l');
    /* el aireador (boquilla) y la boca del caño */
    rect(C + 43, 77, C + 57, 83, (x) => metal(x, C + 46, C + 54)); for (let x = C + 44; x <= C + 56; x++) set(x, 80, 'd');
    ell(C + 50, 84, 5, 1.4, () => 'k');
    /* la gota (cae por fases) */
    const dp = o.drip ?? 0; if (dp > 0) { const dy = [0, 87, 91, 95][Math.min(3, dp)], dx = C + 50; ell(dx, dy, 1.6, 2.2, () => 'A'); set(dx - 1, dy - 1, 'T'); }
    /* el cuerpo en cúpula: luz a la izquierda, sombra a la derecha, un brillo largo */
    ell(C, 46, 27, 21, (x, y, d) => (d > .9 && y > 46 ? 'y' : brass(x, C - 15, C + 14)));
    for (let y = 33; y <= 47; y++) { set(C - 18, y, 'T'); if (y > 35 && y < 45) set(C - 17, y, 'L'); }
    /* el collarín y el cuello de arriba, roscado */
    rect(C - 15, 23, C + 15, 28, (x, y) => (y === 23 || y === 28 ? 'd' : metal(x, C - 10, C + 10)));
    rect(C - 9, 13, C + 9, 22, (x, y) => (y % 2 === 0 ? 'l' : brass(x, C - 5, C + 5)));
    /* la manilla en cruz: turn 0 de frente, 1 girando, 2 de canto, 3 del revés (los colores de los pomos se cruzan) */
    const tn = ((o.turn ?? 0) % 4 + 4) % 4, span = [26, 16, 3, 16][tn], swap = tn === 3;
    rect(C - span, 7, C + span, 11, (x, y) => (y === 7 ? 'L' : y === 11 ? 'y' : 'Y'));
    if (span > 4) { ell(C - span, 9, 5, 5, (x, y) => (x + y < C - span + 9 - 2 ? 'L' : 'Y')); ell(C + span, 9, 5, 5, (x) => (x > C + span + 1 ? 'y' : 'Y')); }
    rect(C - 4, 9, C + 4, 14, (x) => brass(x, C - 2, C + 2));
    ell(C, 8, 6.5, 5.5, (x, y, d) => (d > .7 ? 'h' : 'W')); ell(C, 8, 2.6, 2.2, () => (swap ? 'B' : 'R')); set(C - 2, 6, 'T');
    if (span > 4) { set(C - span, 9, swap ? 'R' : 'B'); set(C + span, 9, swap ? 'B' : 'R'); }
    /* los ojos: dos tuercas hexagonales con el ojo dentro */
    const look = o.look ?? 1;
    for (const ex of [C - 11, C + 10]) {
      ell(ex, 41, 8, 7.5, (x, y) => { const e = Math.abs(x - ex) + Math.abs(y - 41) * .55; return e > 7.6 ? null : metal(x, ex - 4, ex + 4); });
      ell(ex, 41, 5.4, 5.2, () => 'W');
      if (o.blink) { for (let x = ex - 5; x <= ex + 5; x++) { set(x, 41, 'k'); set(x, 40, 'Y'); set(x, 39, 'Y'); set(x, 38, 'Y'); } }
      else if (o.hit) { for (let k = -3; k <= 3; k++) { set(ex + k, 41 + k, 'K'); set(ex + k, 41 - k, 'K'); set(ex + k + 1, 41 + k, 'K'); set(ex + k + 1, 41 - k, 'K'); } }
      else { const r = o.wide ? 1.6 : 2.6, px = ex + (o.wide ? 0 : look * 1.8); ell(px, 41.5, r, r, () => 'K'); set(px - 1, 40, 'T'); }
      if (o.angry) for (let k = 0; k <= 9; k++) { const x = ex - 5 + k, inner = ex < C ? k / 9 : 1 - k / 9; set(x, 31 + Math.round(inner * 3), 'k'); set(x, 32 + Math.round(inner * 3), 'k'); }
      else for (let k = 0; k <= 8; k++) set(ex - 4 + k, 32, 'y');
    }
    /* el bigote: dos juntas de goma (aros negros) que cuelgan un poco por las puntas */
    for (const [mx, s] of [[C - 8, -1], [C + 8, 1]]) ell(mx, 53, 9.5, 4.2, (x, y) => { const d = ((x - mx) / 4.2) ** 2 + ((y - 53) / 1.6) ** 2; return d < 1 ? 'y' : 'G'; });
    for (const s of [-1, 1]) { set(C + s * 17, 56, 'G'); set(C + s * 18, 57, 'G'); }
    /* la boca, debajo del bigote */
    if (o.hit) ell(C, 60, 5.5, 3, () => 'k'); else if (o.talk || o.angry) ell(C, 59.5, o.talk ? 4.5 : 3, o.talk ? 2.2 : 1, () => 'k');
    return gridOutline(g);
  },
};
const GRIFO_HIELO = { Y: [196, 222, 236], y: [140, 176, 204], L: [240, 250, 255], l: [214, 234, 248], g: [176, 196, 214], h: [226, 240, 250], d: [120, 146, 170] };
const GRIFO_OXIDO = { Y: [156, 100, 62], y: [108, 66, 42], L: [192, 136, 88], l: [168, 112, 72], g: [110, 98, 90], h: [146, 132, 120], d: [70, 60, 56] };
ELENCO.grifoHelado = { ...ELENCO.grifo, nombre: 'El Gran Grifo (congelado)', pal: { ...ELENCO.grifo.pal, ...GRIFO_HIELO } };
ELENCO.grifoOxido = { ...ELENCO.grifo, nombre: 'El Gran Grifo (cerrado)', pal: { ...ELENCO.grifo.pal, ...GRIFO_OXIDO } };
/* Rosa en la Dirección (gorro de chef, sin cambios) y Ramiro sin gabardina: el pato de siempre, sin `spy` */
const RAM_SIN = { feet: true };

/* ---------- v2 · RAMIRO DE A.L.M.A.: la gabardina C (ladrillo oscuro, cinta neón en el sombrero, forro neón en el cuello) ----------
   Se pide con { alma: true } (implica la gabardina). Colores nuevos en la paleta de Ramiro: L ladrillo, l sombra, N neón. */
Object.assign(ELENCO.ramiro.pal, { L: [150, 62, 46], l: [104, 40, 32], N: [240, 90, 150] });
{ const F1 = ELENCO.ramiro.frame; ELENCO.ramiro.frame = function (o = {}) { if (!o.alma) return F1.call(this, o);
    const g = F1.call(this, { ...o, spy: true }); let crown = -1, neck = -1;
    for (let y = 0; y < g.length; y++) { const row = g[y].join(''); if (crown < 0 && row.includes('KFFFFFFK')) crown = y; if (neck < 0 && row.includes('c') && y > crown + 2) neck = y; }
    for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) { const c = g[y][x];
      if (c === 'C') g[y][x] = 'L'; else if (c === 'c') g[y][x] = y === neck ? 'N' : 'l'; else if (c === 'F' && y === crown) g[y][x] = 'N'; }
    return g; }; }
/* ---------- v2 · LAS GOTAS: los secuaces del Grifo ----------
   Una gota de agua con ojos de enfado, del alto de Ramiro. Golpeada se parte en dos (las pequeñas se piden con k). Opciones:
   angry (por defecto), hit (ojos en X), ph (0/1: tiembla la forma, como gelatina), wide. Variante `gotaHielo`: congelada (cubito). */
ELENCO.gota = {
  nombre: 'Gota', rol: 'Secuaz del Gran Grifo: se parte en dos si la golpeas', pelicula: 'Agua pasada',
  voz: { base: 330, paso: 1.06, onda: 'square' },
  pal: { K: PXK, A: [120, 190, 236], a: [70, 140, 200], d: [40, 96, 160], L: [200, 236, 252], T: [255, 255, 255], k: [20, 30, 50], W: [244, 250, 255] },
  cell: 2.6, foot: 9,
  frame(o = {}) { const W_ = 19, H_ = 22, g = gridBlank(W_, H_), C = 9, ph = o.ph ? 1 : 0;
    const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) { const yy = y - 13, r = y < 8 ? (y / 8) * 4.2 : Math.sqrt(Math.max(0, 1 - (yy / (8.4 - ph * .6)) ** 2)) * (8.4 + ph * .8);
      if (Math.abs(x - C) <= r && y <= 21) { const e = (x - C) / Math.max(1, r); set(x, y, e < -.45 && y > 6 ? 'L' : e > .5 || y > 18 ? 'd' : e > .1 ? 'a' : 'A'); } }
    for (const [x, y] of [[C - 4, 10], [C - 5, 11], [C - 5, 12], [C - 4, 13]]) set(x, y, 'T');
    const eye = (ex) => { if (o.hit) { set(ex - 1, 12, 'k'); set(ex + 1, 12, 'k'); set(ex, 13, 'k'); set(ex - 1, 14, 'k'); set(ex + 1, 14, 'k'); return; }
      for (let y = 12; y <= 14; y++) for (let x = ex - 1; x <= ex + 1; x++) set(x, y, 'W'); const r = o.wide ? 0 : 1; set(ex, 13 + (o.wide ? 0 : 0), 'k'); if (!o.wide) set(ex, 14, 'k');
      if (o.angry !== false && !o.wide) { set(ex - 1, 11, 'k'); set(ex, 11, 'k'); set(ex + 1, 11, 'k'); set(ex < C ? ex + 1 : ex - 1, 12, 'k'); } };
    eye(C - 3); eye(C + 3);
    if (o.hit || o.talk) { set(C - 1, 17, 'k'); set(C, 17, 'k'); set(C + 1, 17, 'k'); set(C, 18, 'k'); } else { set(C - 1, 17, 'k'); set(C, 16, 'k'); set(C + 1, 17, 'k'); }
    return gridOutline(g); },
};
ELENCO.gotaHielo = { ...ELENCO.gota, nombre: 'Gota (congelada)', pal: { ...ELENCO.gota.pal, A: [214, 236, 248], a: [180, 214, 236], d: [140, 180, 214], L: [250, 254, 255] },
  /* un cubito de hielo con la gota dentro, pasmada */
  frame(o = {}) { const g = gridBlank(19, 22), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let y = 6; y <= 20; y++) for (let x = 2; x <= 16; x++) { if ((x === 2 || x === 16) && (y === 6 || y === 20)) continue; set(x, y, x < 5 || y < 9 ? 'L' : x > 13 || y > 17 ? 'd' : (x + y) % 7 === 0 ? 'L' : 'A'); }
    for (const ex of [6, 12]) { set(ex, 12, 'W'); set(ex + 1, 12, 'W'); set(ex, 13, 'k'); set(ex + 1, 13, 'W'); }
    set(8, 16, 'k'); set(9, 16, 'k'); set(10, 16, 'k'); set(4, 8, 'T'); set(5, 8, 'T'); set(4, 9, 'T');
    return gridOutline(g); } };
