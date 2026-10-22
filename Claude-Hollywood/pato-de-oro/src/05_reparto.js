/* =====================================================================
   EL PATO DE ORO · EL REPARTO NUEVO
   DON CAUDAL · caja fuerte antigua de banco (CAUDAL & HIJOS · 1962), verde botella con filetes dorados. Arriba, la cara: el dial
     de la combinación es su ojo izquierdo, como un monóculo; el derecho es el escudo de la cerradura (la pupila es el ojo de la llave).
     Bigote de bisagras doradas y la ranura de los depósitos por boca. Abajo, la puerta: la rueda de cinco radios en la barriga y la placa.
     Cuatro patitas de garra de león.
     Opciones: blink, happy, angry, sad, wide, talk, spin (0…: el dial gira, pasos de 45°), wheel (giro de la rueda), open (0/1: la puerta
     de abajo abierta, con su colección dentro), wet (chorreando), shine (brillo en el dial), legL/legR (andar).
   RAMIRO DORADO · el mismo Ramiro con la paleta en oro (la pintura de la Tetera). `ramiroOro`.
   ===================================================================== */
ELENCO.caudal = {
  nombre: 'Don Caudal', rol: 'Caja fuerte de Sinergia (1962); custodió su dinero cuarenta años hasta que lo pasaron a «la nube»', pelicula: 'El Pato de Oro',
  voz: { base: 123, paso: 1.03, onda: 'sine' },
  pal: { K: PXK, V: [40, 98, 72], v: [26, 66, 50], L: [78, 146, 108], G: [226, 184, 78], g: [160, 120, 42], Y: [255, 226, 128], E: [244, 236, 214], e: [204, 192, 166],
    k: [30, 26, 32], d: [28, 24, 26], D: [52, 44, 40], R: [196, 48, 56], A: [140, 200, 255], T: [255, 255, 255], P: [236, 140, 150] },
  cell: 2.0, foot: 17,
  frame(o = {}) {
    const W_ = 34, H_ = 42, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, X0 = 3, X1 = 30, Y0 = 2, Y1 = 35;
    /* el cuerpo: verde con luz por la izquierda y sombra a la derecha; cornisa dorada arriba */
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) set(x, y, x <= X0 + 1 ? 'L' : x >= X1 - 2 ? 'v' : 'V');
    for (let x = X0 - 1; x <= X1 + 1; x++) { set(x, Y0, 'G'); set(x, Y0 + 1, x % 3 === 0 ? 'g' : 'G'); } set(X0 - 1, Y0 + 1, 'g'); set(X1 + 1, Y0 + 1, 'g');
    /* el filete dorado de la cara */
    for (let x = X0 + 2; x <= X1 - 2; x++) { set(x, Y0 + 3, 'g'); set(x, 21, 'g'); } for (let y = Y0 + 3; y <= 21; y++) { set(X0 + 2, y, 'g'); set(X1 - 2, y, 'g'); }
    /* las cejas */
    const bro = (x0, x1, dir) => { for (let x = x0; x <= x1; x++) { const k = (x - x0) / Math.max(1, x1 - x0); set(x, 6 + Math.round(dir * (k - .5) * 2), 'k'); } };
    if (o.angry) { bro(6, 12, 1); bro(20, 25, -1); } else if (o.sad) { bro(6, 12, -1); bro(20, 25, 1); } else if (!o.happy) { bro(6, 12, 0); bro(20, 25, 0); }
    /* el ojo izquierdo: el dial (monóculo) */
    const ex = 10, ey = 12;
    for (let dy = -5; dy <= 5; dy++) for (let dx = -5; dx <= 5; dx++) { const r2 = dx * dx + dy * dy; if (r2 > 30) continue; set(ex + dx, ey + dy, r2 >= 20 ? (dx + dy > 1 ? 'g' : 'G') : r2 >= 15 ? 'e' : 'E'); }
    for (const [dx, dy] of [[0, -4], [4, 0], [0, 4], [-4, 0], [3, -3], [3, 3], [-3, 3], [-3, -3]]) set(ex + dx, ey + dy, 'e');
    if (o.blink) for (let dx = -3; dx <= 3; dx++) set(ex + dx, ey, 'k');
    else if (o.happy) { set(ex - 2, ey + 1, 'k'); set(ex - 1, ey, 'k'); set(ex, ey - 1, 'k'); set(ex + 1, ey, 'k'); set(ex + 2, ey + 1, 'k'); }
    else { /* la aguja del dial gira (spin) y hace de pupila */ const sp = ((o.spin ?? 0) % 8 + 8) % 8, D8 = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]][sp];
      set(ex, ey, 'k'); set(ex - 1, ey, 'k'); set(ex, ey - 1, 'k'); set(ex - 1, ey - 1, 'k'); set(ex + D8[0], ey + D8[1], 'k'); set(ex + 2 * D8[0], ey + 2 * D8[1], 'k'); set(ex + 3 * D8[0], ey + 3 * D8[1], 'g'); if (o.wide) { set(ex + 1, ey, 'k'); set(ex, ey + 1, 'k'); set(ex + 1, ey + 1, 'k'); } set(ex - 2, ey - 2, 'T'); }
    if (o.shine) { set(ex - 3, ey - 3, 'T'); set(ex - 2, ey - 3, 'T'); }
    /* el ojo derecho: el escudo de la cerradura con el ojo de la llave */
    const kx = 22, ky = 12;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -3; dx <= 3; dx++) { if ((dx * dx) / 12.5 + (dy * dy) / 21 > 1) continue; set(kx + dx, ky + dy, Math.abs(dx) === 3 || Math.abs(dy) >= 4 ? 'g' : 'G'); }
    if (o.blink) for (let dx = -2; dx <= 2; dx++) set(kx + dx, ky, 'k');
    else if (o.happy) { set(kx - 2, ky + 1, 'k'); set(kx - 1, ky, 'k'); set(kx, ky - 1, 'k'); set(kx + 1, ky, 'k'); set(kx + 2, ky + 1, 'k'); }
    else { /* el ojo de la llave: cabeza redonda y la ranura que se abre hacia abajo */ for (const [dx, dy] of [[-1, -2], [0, -2], [-1, -1], [0, -1], [-1, 0], [0, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [-2, 2], [1, 2]]) set(kx + dx, ky + dy, 'k'); for (const dx of [-1, 0]) set(kx + dx, ky + 2, 'k'); if (o.wide) { set(kx - 2, ky - 1, 'k'); set(kx + 1, ky - 1, 'k'); } set(kx - 2, ky - 3, 'Y'); }
    /* el bigote de bisagras doradas, con las puntas enroscadas */
    for (let x = 9; x <= 24; x++) { set(x, 17, x === 16 || x === 17 ? 'g' : 'G'); set(x, 18, 'g'); } for (const x of [11, 12, 21, 22]) { set(x, 16, 'Y'); set(x, 17, 'Y'); set(x, 19, 'g'); }
    for (const [x, y, c] of [[8, 17, 'G'], [8, 18, 'g'], [7, 17, 'G'], [6, 16, 'G'], [6, 15, 'G'], [7, 14, 'G'], [8, 15, 'g'], [25, 17, 'G'], [25, 18, 'g'], [26, 17, 'G'], [27, 16, 'G'], [27, 15, 'G'], [26, 14, 'G'], [25, 15, 'g']]) set(x, y, c);
    /* la boca: la ranura de los depósitos */
    if (o.talk) { for (let x = 13; x <= 20; x++) { set(x, 20, 'k'); set(x, 21, 'd'); } set(16, 21, 'Y'); }
    else if (o.happy) { for (let x = 13; x <= 20; x++) set(x, 20, 'k'); set(12, 19, 'k'); set(21, 19, 'k'); }
    else if (o.sad) { for (let x = 13; x <= 20; x++) set(x, 20, 'k'); set(12, 21, 'k'); set(21, 21, 'k'); }
    else for (let x = 13; x <= 20; x++) set(x, 20, 'k');
    /* la puerta de abajo: bisagras a la izquierda, la rueda en el centro y la placa */
    const DY0 = 23, DY1 = 34;
    if (o.open) {
      for (let y = DY0; y <= DY1; y++) for (let x = X0 + 2; x <= X1 - 2; x++) set(x, y, x === X0 + 2 || y === DY0 ? 'D' : 'd');
      for (const y of [28, 33]) for (let x = X0 + 3; x <= X1 - 3; x++) set(x, y, 'D');
      for (let i = 0; i < 4; i++) for (let x = 0; x < 3; x++) { set(8 + i * 5 + x, 32, 'Y'); set(8 + i * 5 + x, 31, x === 1 ? 'G' : 'Y'); } /* lingotes */
      for (let x = 10; x <= 14; x++) set(x, 27, 'G'); set(12, 26, 'Y'); set(20, 27, 'P'); set(21, 27, 'P'); set(20, 26, 'P'); /* un despertador y una tarta */
      /* la hoja de la puerta, abierta hacia la izquierda: se ve de canto */
      for (let y = DY0 - 1; y <= DY1 + 1; y++) { set(0, y, 'v'); set(1, y, 'V'); set(2, y, 'g'); } set(1, 28, 'G'); set(0, 28, 'G');
    } else {
      for (let x = X0 + 2; x <= X1 - 2; x++) { set(x, DY0, 'g'); set(x, DY1, 'g'); } for (let y = DY0; y <= DY1; y++) { set(X0 + 2, y, 'g'); set(X1 - 2, y, 'g'); }
      for (const y of [25, 32]) { set(X0 + 1, y, 'G'); set(X0, y, 'G'); }
      const wx = 16.5, wy = 28.5, a0 = (o.wheel ?? 0);
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const xx = Math.round(wx + dx - .5), yy = Math.round(wy + dy - .5), r = Math.hypot(dx, dy); if (r > 3.6 && r < 4.6) set(xx, yy, 'G'); }
      for (let i = 0; i < 5; i++) { const a = a0 + i * TAU / 5; for (let r = 0; r <= 5.2; r += .5) { const xx = Math.round(wx - .5 + Math.cos(a) * r), yy = Math.round(wy - .5 + Math.sin(a) * r); set(xx, yy, r > 4.6 ? 'Y' : 'G'); } }
      set(16, 28, 'Y'); set(16, 29, 'g');
      for (let x = 22; x <= 26; x++) { set(x, 31, 'G'); set(x, 32, 'g'); } set(23, 31, 'Y');
    }
    /* las patitas de garra de león */
    const lift = o.legL ? 1 : 0, liftR = o.legR ? 1 : 0;
    for (const [x0, up] of [[5, lift], [24, liftR]]) { for (let y = 36; y <= 39 - up; y++) for (let x = x0; x <= x0 + 4; x++) set(x, y, y === 36 ? 'g' : 'G'); for (const dx of [0, 2, 4]) { set(x0 + dx, 40 - up, 'G'); set(x0 + dx, 39 - up, 'Y'); } }
    if (o.wet) { for (const [x, y] of [[4, 8], [4, 9], [29, 14], [29, 15], [12, 23], [12, 24], [20, 35], [20, 36], [8, 2], [25, 3]]) set(x, y, 'A'); }
    return gridOutline(g);
  },
};
/* Ramiro pintado de oro: la misma figura con la paleta en una rampa de oro según la luz de cada color */
function goldPal(pal, wash = 0) { const out = { K: pal.K };
  for (const [k, c] of Object.entries(pal)) { if (k === 'K') continue; const l = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255, u = clamp(l * 1.25);
    const r = u < .5 ? [lerp(104, 214, u * 2), lerp(70, 164, u * 2), lerp(18, 56, u * 2)] : [lerp(214, 255, u * 2 - 1), lerp(164, 236, u * 2 - 1), lerp(56, 150, u * 2 - 1)];
    if (k === 'k' || k === 'f') r.splice(0, 3, 58, 40, 14);
    out[k] = r.map((v, i) => Math.round(lerp(v, c[i], wash))); }
  return out; }
ELENCO.ramiroOro = { ...ELENCO.ramiro, nombre: 'Ramiro Lagos (dorado)', rol: 'Ramiro pintado de oro con la pintura de secado rápido de la Tetera', pelicula: 'El Pato de Oro', pal: goldPal(ELENCO.ramiro.pal) };
/* la estatua: Ramiro en pose heroica, de oro, más grande. id propio para que la caché no mezcle tamaños */
ELENCO.estatua = { ...ELENCO.ramiroOro, nombre: 'El Pato de Oro', rol: 'La estatua de la Plaza Mayor', cell: 3.6,
  pal: { ...goldPal(ELENCO.ramiro.pal), K: [92, 60, 14] } };
