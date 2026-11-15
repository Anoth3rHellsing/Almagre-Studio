/* =====================================================================
   GOTEA OTRO DÍA · EL FISCAL TRIZAS (copiado tal cual de «¡Protesto!», protesto/src/10_reparto.js: aquel archivo también trae
   código de su película, como el fiel de la báscula, que no puede venir entero). Ahora dirige el Eco falso.
   ===================================================================== */
Object.assign(MOODS, { fiscal: { cps: 21, every: 2, pitch: 1.0, wave: 'square', vol: .04, dur: .04 } });
ELENCO.trizas = {
  nombre: 'El Fiscal Trizas', rol: 'Trituradora de papel de la planta 60 de Sinergia; fiscal de la acusación en el primer juicio de Almagre', pelicula: '¡Protesto!',
  voz: { base: 175, paso: 1.03, onda: 'square' },
  pal: { K: PXK, G: [112, 118, 128], g: [80, 86, 96], A: [164, 170, 180], a: [134, 140, 150], L: [214, 218, 224], E: [96, 246, 128], e: [40, 160, 80], W: [248, 246, 238], w: [206, 204, 196],
    D: [26, 28, 32], k: [20, 20, 24], X: [240, 64, 54], x: [150, 30, 30], B: [150, 206, 255], P: [236, 140, 176], b: [120, 160, 226], y: [236, 206, 96], T: [255, 255, 255], s: [180, 186, 194] },
  cell: 2.6, foot: 15, faceRect: [2, 6, 28, 28],
  frame(o = {}) {
    const W = 32, Hh = 54, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, put_ = (x, y, c) => { if (g[y] && g[y][x] === '.') g[y][x] = c; };
    const HY = 13;   // arriba del cabezal
    /* el flequillo: tiras de papel triturado, paralelas, peinadas hacia atrás (a la izquierda del cuadro); las de la derecha, más largas,
       rematan la punta arriba. suda: se encrespan, cada una por su lado */
    for (let i = 0; i < 11; i++) { const x0 = 5 + i * 2, len = Math.round(3 + i * 1.05), c = i % 2 ? 'w' : 'W';
      for (let k = 0; k <= len; k++) { let x, y;
        if (o.suda) { const dir = (i % 3) - 1; x = Math.round(x0 + dir * k * .8 + Math.sin(k * 1.9 + i) * .9); y = HY - 1 - Math.round(k * .85); }
        else { x = Math.round(x0 - k * .95); y = HY - 1 - Math.round(k * .8 + (k / len) * (k / len) * 1.2); }
        set(x, y, c); } }
    /* el cabezal de acero, con brillo arriba y la rendija */
    for (let y = HY; y <= HY + 10; y++) for (let x = 3; x <= 28; x++) { if ((y === HY || y === HY + 10) && (x === 3 || x === 28)) continue; set(x, y, y === HY ? 'L' : y === HY + 1 ? 'A' : x >= 26 || y >= HY + 9 ? 'g' : 'G'); }
    for (let x = 5; x <= 26; x += 3) set(x, HY + 1, 'L');
    /* los pilotos: ojos verdes (rojos si se atasca) */
    const ey = HY + 3, eyeC = o.atasco ? 'X' : 'E', eyeD = o.atasco ? 'x' : 'e';
    for (const ex of [9, 20]) {
      if (o.blink) { for (let dx = 0; dx < 3; dx++) set(ex + dx, ey + 1, eyeD); }
      else { for (let dx = 0; dx < 3; dx++) for (let dy = 0; dy < 2; dy++) set(ex + dx, ey + dy, eyeC); set(ex + 2, ey, 'T'); if (o.wide) for (let dx = 0; dx < 3; dx++) set(ex + dx, ey - 1, eyeC);
        if (o.smug) for (let dx = 0; dx < 3; dx++) set(ex + dx, ey, eyeD); }
      if (o.angry) { const L = ex < 15; for (let k = 0; k < 4; k++) set(ex - 1 + k, ey - 2 - (L ? (k < 2 ? 0 : 1) * -1 + 0 : 0) - (L ? (k > 1 ? -1 : 0) : (k < 2 ? -1 : 0)), 'k'); } }
    set(15, ey + 3, 'k'); set(16, ey + 3, 'k');   // la etiqueta «LISTA» hecha piloto
    /* la rendija (boca): cerrada, abierta con dientes, o tragándose un folio */
    const my = HY + 7;
    if (o.talk || o.tritura) { for (let x = 8; x <= 23; x++) { set(x, my - 1, 'k'); set(x, my, 'D'); set(x, my + 1, 'k'); } for (let x = 9; x <= 22; x += 2) set(x, my, 's'); }
    else for (let x = 8; x <= 23; x++) set(x, my, 'k');
    if (o.tritura) { const u = clamp(o.tritura), top = Math.round(lerp(my - 9, my - 1, u)); for (let y = top; y < my; y++) for (let x = 11; x <= 20; x++) set(x, y, (x + y) % 5 === 0 ? 'w' : 'W'); for (let x = 12; x <= 19; x++) if (top + 2 < my) set(x, top + 2, 's'); }
    /* la papelera: acero claro, una ventanita con el confeti dentro */
    for (let y = HY + 11; y <= 49; y++) { const inset = y > 46 ? 1 : 0; for (let x = 4 + inset; x <= 27 - inset; x++) set(x, y, x <= 5 + inset ? 'L' : x >= 26 - inset || y >= 48 ? 'a' : 'A'); }
    for (let y = 35; y <= 45; y++) for (let x = 8; x <= 23; x++) { const edge = y === 35 || y === 45 || x === 8 || x === 23; set(x, y, edge ? 'g' : 'D'); }
    for (let i = 0; i < 46; i++) { const x = 9 + Math.floor(hsh(i, 3) * 14), y = 38 + Math.floor(hsh(i, 4) * 7); set(x, y, ['W', 'w', 'P', 'b', 'W'][i % 5]); }
    /* la corbata de papel continuo (con sus agujeros de arrastre), del cuello a la ventanita */
    for (let y = HY + 11; y <= 33; y++) { const hw = y < 33 ? 2 : 1; for (let x = 15 - hw; x <= 16 + hw; x++) set(x, y, 'W'); if (y % 2 === 0 && y < 33) { set(15 - hw, y, 'w'); set(16 + hw, y, 'w'); } }
    for (let x = 13; x <= 18; x++) set(x, HY + 11, 'w'); set(15, 34, 'W'); set(16, 34, 'W');
    /* los brazos de acero; señala: el derecho extendido con el dedo */
    if (o.señala) { for (let x = 28; x <= 31; x++) { set(x, 27, 'g'); set(x, 28, 'G'); } set(31, 26, 'W'); set(30, 26, 'W'); }
    else { for (let y = 26; y <= 33; y++) put_(28, y, 'g'); put_(28, 34, 'W'); }
    for (let y = 26; y <= 33; y++) put_(3, y, 'g'); put_(3, 34, 'W');
    /* el sudor */ if (o.suda) { set(1, HY + 3, 'B'); set(1, HY + 4, 'B'); set(30, HY + 2, 'B'); set(30, HY + 3, 'B'); set(29, HY + 6, 'B'); }
    /* las ruedas */ for (const x0 of [6, 22]) for (let dx = 0; dx < 4; dx++) { set(x0 + dx, 50, 'k'); set(x0 + dx, 51, dx === 0 || dx === 3 ? '.' : 'k'); }
    return gridOutline(g);
  },
};
Object.assign(ALTO, { trizas: 120, lina: 56, ramiro: 46, rosa: 96, botones: 125, beige: 120, tempano: 150, tetera: 67, anselmo: 70, gota: 60 });
