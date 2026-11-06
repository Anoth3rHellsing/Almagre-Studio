/* =====================================================================
   EL PATO QUE ME AMÓ · DOÑA CLAVIJA, la centralita de la planta 20 de Sinergia, y «la línea» (el retrato de un auricular)
   Un cuadro conmutador de roble con su campo de jacks de latón, dos pilotos redondos por ojos, la rendija del altavoz por boca,
   la diadema con el auricular y el micro de telefonista, los cordones rojos que suben de la repisa a los jacks (en `cruza`, en
   aspa) y el cajón de abajo con sus ruedas. Opciones: talk, blink, wide, happy, sad, cruza, off (pilotos apagados), rojo (pilotos
   rojos: enchufada a Rejilla), tapada (0…1 la funda gris que la cubre desde arriba), auricular (el auricular descolgado en la repisa).
   ===================================================================== */
Object.assign(MOODS, { central: { cps: 19, every: 2, pitch: 1.1, wave: 'triangle', vol: .04, dur: .05 } });
ELENCO.clavija = {
  nombre: 'Doña Clavija', rol: 'Centralita de la planta 20 de Sinergia; cuarenta años conectando llamadas, jubilada por la nube', pelicula: 'El pato que me amó',
  voz: { base: 311, paso: 1.03, onda: 'triangle' },
  pal: { K: PXK, O: [150, 106, 62], o: [112, 76, 44], L: [184, 140, 90], B: [206, 170, 96], b: [150, 120, 60], D: [26, 24, 28], k: [40, 40, 46], E: [96, 246, 128], e: [40, 120, 70],
    X: [240, 64, 54], x: [150, 30, 30], R: [200, 50, 60], r: [140, 34, 44], T: [255, 255, 255], S: [180, 186, 194], s: [120, 126, 134], W: [236, 232, 220], G: [150, 150, 156], g: [120, 120, 126], P: [236, 140, 176] },
  cell: 2.6, foot: 15, faceRect: [2, 4, 30, 26],
  frame(o = {}) {
    const Wd = 32, Hh = 54, g = Array.from({ length: Hh }, () => Array(Wd).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, put_ = (x, y, c) => { if (g[y] && g[y][x] === '.') g[y][x] = c; };
    const TOP = 7;   // arriba del mueble
    /* el mueble de roble: panel alto (TOP…30), repisa (31…33), cajón (34…49) */
    for (let y = TOP; y <= 49; y++) for (let x = 3; x <= 28; x++) { if ((y === TOP || y === 49) && (x === 3 || x === 28)) continue; set(x, y, x === 3 || y === TOP ? 'L' : x === 28 || y === 49 ? 'o' : 'O'); }
    for (let x = 3; x <= 28; x++) { set(x, 31, 'b'); set(x, 32, 'B'); set(x, 33, 'b'); }   // la repisa de latón
    /* el campo de jacks: cinco columnas por tres filas de agujeros con su anillo de latón (la fila de los ojos lleva los pilotos) */
    for (const y of [TOP + 3, TOP + 15, TOP + 19]) for (let i = 0; i < 5; i++) { const x = 6 + i * 5; set(x, y, 'b'); set(x + 1, y, 'D'); set(x + 2, y, 'b'); set(x + 1, y - 1, 'b'); set(x + 1, y + 1, 'b'); }
    /* los ojos: dos pilotos redondos (verdes; rojos enchufada a Rejilla; grises apagada) */
    const ey = TOP + 8, on = !o.off, C = o.rojo ? 'X' : on ? 'E' : 'G', c2 = o.rojo ? 'x' : on ? 'e' : 'g';
    for (const ex of [9, 20]) { for (let dx = -1; dx <= 3; dx++) set(ex + dx, ey - 2, 'b'); for (let dx = -1; dx <= 3; dx++) set(ex + dx, ey + 2, 'b'); set(ex - 2, ey - 1, 'b'); set(ex - 2, ey, 'b'); set(ex - 2, ey + 1, 'b'); set(ex + 4, ey - 1, 'b'); set(ex + 4, ey, 'b'); set(ex + 4, ey + 1, 'b');
      if (o.blink) { for (let dx = -1; dx <= 3; dx++) for (let dy = -1; dy <= 1; dy++) set(ex + dx, ey + dy, 'D'); for (let dx = 0; dx <= 2; dx++) set(ex + dx, ey + 1, c2); }
      else { for (let dx = -1; dx <= 3; dx++) for (let dy = -1; dy <= 1; dy++) set(ex + dx, ey + dy, c2); for (let dx = 0; dx <= 2; dx++) for (let dy = 0; dy <= 1; dy++) set(ex + dx, ey + dy - (o.wide ? 1 : 0), C); set(ex + 2, ey - (o.wide ? 1 : 0), 'T');
        if (o.wide) { for (let dx = 0; dx <= 2; dx++) set(ex + dx, ey + 1, C); }
        if (o.happy) { set(ex, ey + 1, c2); set(ex + 2, ey + 1, c2); set(ex - 1, ey, C); set(ex + 3, ey, C); } }
      if (o.sad) { const Lft = ex < 15; set(ex + (Lft ? -1 : 3), ey - 3, 'k'); set(ex + (Lft ? 0 : 2), ey - 3, 'k'); set(ex + (Lft ? 1 : 1), ey - 4, 'k'); set(ex + (Lft ? 2 : 0), ey - 4, 'k'); }
      if (o.angry) { const Lft = ex < 15; set(ex + (Lft ? -1 : 3), ey - 4, 'k'); set(ex + (Lft ? 0 : 2), ey - 4, 'k'); set(ex + (Lft ? 1 : 1), ey - 3, 'k'); set(ex + (Lft ? 2 : 0), ey - 3, 'k'); } }
    /* la boca: la rendija del altavoz (talk: abierta, con las rejillas) */
    const my = TOP + 13;
    if (o.talk) { for (let x = 10; x <= 21; x++) { set(x, my - 1, 'k'); set(x, my, 'D'); set(x, my + 1, 'k'); } for (let x = 11; x <= 20; x += 2) set(x, my, 's'); }
    else { for (let x = 10; x <= 21; x++) set(x, my, 'k'); if (o.happy) { set(9, my - 1, 'k'); set(22, my - 1, 'k'); } if (o.sad) { set(9, my + 1, 'k'); set(22, my + 1, 'k'); } }
    /* la placa de la planta, debajo de la boca */ for (let x = 12; x <= 19; x++) set(x, TOP + 23, 'W'); set(14, TOP + 23, 'k'); set(17, TOP + 23, 'k');
    /* los cordones rojos: suben de la repisa a dos jacks de la fila de abajo; en `cruza`, en aspa, cada uno al jack del otro lado */
    const JL = 7, JR = 22, jy = TOP + 20, by_ = 31;
    const cordon = (x0, x1, c) => { for (let y = by_; y >= jy; y--) { const u = (by_ - y) / (by_ - jy), x = Math.round(lerp(x0, x1, o.cruza ? u : 0)); set(x, y, c); if (y % 3 === 0) set(x, y, c === 'R' ? 'r' : 'R'); } set(x1 === x0 ? x0 : x1, jy, 'k'); };
    if (o.cruza) { cordon(JL, JR, 'R'); cordon(JR, JL, 'r'); } else { cordon(JL, JL, 'R'); cordon(JR, JR, 'r'); }
    /* las clavijas de latón en la repisa (dos sueltas) y el auricular descolgado si se pide */
    set(12, 30, 'B'); set(13, 30, 'B'); set(16, 30, 'B'); set(17, 30, 'B');
    if (o.auricular) { for (let x = 22; x <= 27; x++) set(x, 30, 'k'); set(22, 29, 'k'); set(27, 29, 'k'); set(21, 29, 'k'); set(28, 29, 'k'); }
    /* el cajón: tirador de latón y dos ranuras de ventilación */
    for (let x = 13; x <= 18; x++) set(x, 41, 'B'); set(13, 42, 'b'); set(18, 42, 'b');
    for (const y of [36, 46]) for (let x = 6; x <= 25; x++) set(x, y, 'o');
    /* la diadema de telefonista: el arco de acero sobre el mueble, los auriculares a los lados y el micro curvo hasta la boca */
    for (let x = 6; x <= 25; x++) set(x, TOP - 4 - Math.round(Math.sin((x - 6) / 19 * PI) * 2.5), 'S');
    for (let y = TOP - 2; y <= TOP + 10; y++) { put_(5, y, 's'); put_(26, y, 's'); }
    for (let y = TOP + 6; y <= TOP + 10; y++) for (let x = 1; x <= 3; x++) set(x, y, x === 1 ? 's' : 'S'); for (let y = TOP + 6; y <= TOP + 10; y++) for (let x = 28; x <= 30; x++) set(x, y, x === 30 ? 's' : 'S');
    { const M = [[2, TOP + 11], [2, TOP + 12], [3, TOP + 13], [4, TOP + 14], [5, TOP + 15], [6, TOP + 15], [7, TOP + 15], [8, TOP + 15]]; for (const [x, y] of M) set(x, y, 'k'); set(8, TOP + 14, 'k'); set(8, TOP + 16, 'k'); set(9, TOP + 15, 'k'); }
    /* las ruedas */ for (const x0 of [6, 22]) for (let dx = 0; dx < 4; dx++) { set(x0 + dx, 50, 'k'); set(x0 + dx, 51, dx === 0 || dx === 3 ? '.' : 'k'); }
    /* la funda gris (tapada 0…1): cubre desde arriba, con sus pliegues; los pilotos brillan a través */
    const tp = clamp(o.tapada ?? 0); if (tp > .01) { const y1 = Math.round(lerp(TOP - 6, 48, tp)); for (let y = TOP - 6; y <= y1; y++) for (let x = 2; x <= 29; x++) { const lit = !o.off && y >= ey - 1 && y <= ey + 1 && ((x >= 9 && x <= 11) || (x >= 20 && x <= 22)); set(x, y, lit ? (o.rojo ? 'x' : 'e') : (x + y) % 7 === 0 ? 'g' : 'G'); } for (let x = 2; x <= 29; x++) set(x, y1, 'g'); }
    return gridOutline(g);
  },
};
/* el retrato de «la línea»: un auricular de baquelita (solo sale en la caja de diálogo, para quien llama y no se oye quién es) */
ELENCO.linea = {
  nombre: 'La línea', rol: 'Un auricular: quien llama y se corta', pelicula: 'El pato que me amó',
  voz: { base: 440, paso: 1.0, onda: 'square' },
  pal: { K: PXK, k: [40, 40, 46], D: [24, 22, 26], S: [120, 126, 134], T: [255, 255, 255], R: [200, 50, 60] },
  cell: 2.6, foot: 10, faceRect: [0, 0, 20, 14],
  frame(o = {}) { const g = Array.from({ length: 16 }, () => Array(20).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    for (let x = 4; x <= 15; x++) { set(x, 5, 'k'); set(x, 6, 'D'); set(x, 7, 'k'); }
    for (const x0 of [2, 14]) { for (let y = 3; y <= 10; y++) for (let x = x0; x <= x0 + 3; x++) set(x, y, (y === 3 || y === 10 || x === x0 || x === x0 + 3) ? 'k' : 'D'); set(x0 + 1, 6, 'S'); set(x0 + 2, 7, 'S'); }
    if (o.talk) { set(1, 12, 'T'); set(0, 13, 'T'); set(18, 12, 'T'); set(19, 13, 'T'); }
    for (let y = 11; y <= 14; y++) set(9 + (y % 2), y, 'R');
    return gridOutline(g); },
};
/* el traje de gala de Ramiro: el cuerpo del pingüino ejecutivo de «Al servicio secreto del estanque» (lo más parecido a un esmoquin que ha tenido),
   con la cabeza de pato de siempre y la pajarita roja. Las mismas opciones que Ramiro (feet, step, quack, blink). */
ELENCO.ramiroGala = { ...ELENCO.pinguino, nombre: 'Ramiro Lagos', rol: 'Ramiro de gala: el traje de pingüino con su propia cabeza', pelicula: 'El pato que me amó',
  pal: { ...ELENCO.pinguino.pal, G: ELENCO.ramiro.pal.G, g: ELENCO.ramiro.pal.g },
  frame(o = {}) { const g = ELENCO.ramiro.frame({ ...o, spy: false, fedora: false, nohat: true }); for (const [x, c] of [[8, 'R'], [9, 'R'], [10, 'r'], [11, 'R'], [12, 'R']]) if (g[11][x] !== '.') g[11][x] = c; return g; } };
Object.assign(ALTO, { clavija: 125, linea: 40, ramiroGala: 46, lina: 56, ramiro: 46, rosa: 96, botones: 125, beige: 120, tempano: 150, tetera: 67, anselmo: 70, fermin: 60, teo: 96, valeria: 80, lola: 84, prospero: 120, severino: 70, tarifa: 180, junta: 140 });
