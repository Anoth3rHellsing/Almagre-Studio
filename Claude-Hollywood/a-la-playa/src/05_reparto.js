/* =====================================================================
   ¡A LA PLAYA! · EL REPARTO DE LA PLAYA (solo de esta película)
   LA GAVIOTA LADRONA · blanca con alas grises, pico amarillo con su punto rojo. Opciones: fly (0/1 alas arriba o abajo), bread (con el bocadillo).
   EL CANGREJO · rojo, de lado, con dos pinzas. Opciones: pinch (pinzas cerradas), step (patas).
   LA ESTRELLA DE MAR · naranja con puntitos.
   Variantes de vecinos: Fermín con crema solar (la cara blanca) y Teo recalentado (el cobre al rojo).
   ===================================================================== */
ELENCO.gaviota = {
  nombre: 'La gaviota', rol: 'Ladrona de bocadillos', pelicula: '¡A la playa!', voz: { base: 880, paso: 1.1, onda: 'square' },
  pal: { K: PXK, W: [250, 250, 248], w: [214, 220, 228], G: [150, 160, 176], g: [104, 112, 128], Y: [250, 200, 60], R: [220, 50, 40], k: [30, 30, 34], B: [222, 170, 100], b: [140, 200, 110] },
  cell: 2.2, foot: 8,
  frame(o = {}) { const g = gridBlank(18, 12), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let y = 5; y <= 9; y++) for (let x = 4; x <= 12; x++) { const d = ((x - 8) / 4.6) ** 2 + ((y - 7) / 2.4) ** 2; if (d <= 1) set(x, y, y >= 8 ? 'w' : 'W'); }
    for (let y = 3; y <= 6; y++) for (let x = 11; x <= 14; x++) set(x, y, 'W'); set(12, 4, 'k'); set(15, 5, 'Y'); set(16, 5, 'Y'); set(15, 6, 'Y'); set(16, 6, 'R');
    for (let x = 1; x <= 4; x++) { set(x, 7, 'g'); set(x, 6, x > 2 ? 'G' : 'g'); }
    if (o.fly) { for (let k = 0; k < 6; k++) { set(6 + k, 4 - Math.min(k, 5 - k) * (o.fly === 1 ? 1 : 0) - (o.fly === 1 ? 1 : 0), 'G'); set(6 + k, 5 + (o.fly === 1 ? -1 : 0), 'g'); } if (o.fly === 2) for (let k = 0; k < 6; k++) set(6 + k, 10, 'G'); }
    else { for (let x = 5; x <= 10; x++) set(x, 6, 'G'); for (let x = 6; x <= 9; x++) set(x, 7, 'g'); set(7, 10, 'Y'); set(9, 10, 'Y'); set(7, 11, 'Y'); set(9, 11, 'Y'); }
    if (o.bread) { for (let x = 15; x <= 17; x++) { set(x, 7, 'B'); set(x, 8, 'b'); set(x, 9, 'B'); } }
    return gridOutline(g); },
};
ELENCO.cangrejo = {
  nombre: 'El cangrejo', rol: 'Vecino de las charcas', pelicula: '¡A la playa!', voz: { base: 660, paso: 1.1, onda: 'square' },
  pal: { K: PXK, R: [220, 70, 50], r: [160, 40, 30], T: [255, 255, 255], k: [20, 20, 24] },
  cell: 1.8, foot: 7,
  frame(o = {}) { const g = gridBlank(15, 9), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let y = 4; y <= 6; y++) for (let x = 4; x <= 10; x++) set(x, y, y === 6 ? 'r' : 'R'); for (const x of [5, 9]) { set(x, 2, 'T'); set(x, 3, 'k'); }
    for (const [x, s] of [[2, -1], [12, 1]]) { const op = o.pinch ? 0 : 1; set(x, 3, 'R'); set(x + s, 2 - op, 'R'); set(x, 2 - op, 'R'); set(x - s * 0, 4, 'R'); }
    for (let k = 0; k < 3; k++) { const up = o.step && k % 2 ? 1 : 0; set(4 + k, 7 - up, 'r'); set(10 - k, 7 - (o.step && k % 2 === 0 ? 1 : 0), 'r'); set(3 + k, 8 - up, 'r'); set(11 - k, 8, 'r'); }
    return gridOutline(g); },
};
ELENCO.estrella = {
  nombre: 'La estrella de mar', rol: 'Vive en la charca', pelicula: '¡A la playa!', voz: { base: 440, paso: 1, onda: 'sine' },
  pal: { K: PXK, O: [244, 130, 70], o: [200, 90, 50], Y: [255, 200, 120] }, cell: 1.8, foot: 5,
  frame() { const A = ['....O....', '...OOO...', 'OOOOYOOOO', '.OOOOOOO.', '..OOOOO..', '..OO.OO..', '.OO...OO.']; const g = gridOf(A.map(r => r.replace(/O/g, (m, i) => i % 3 === 0 ? 'o' : 'O'))); return gridOutline(gridPad(g, 1)); },
};
ELENCO.ferminCrema = { ...ELENCO.fermin, nombre: 'Fermín (con crema solar)', pal: { ...ELENCO.fermin.pal, Y: [252, 250, 244], y: [232, 230, 224], Z: [214, 212, 206] } };
ELENCO.teoHot = { ...ELENCO.teo, nombre: 'Teo (recalentado)', pal: { ...ELENCO.teo.pal, O: [250, 96, 54], o: [200, 56, 30] } };
