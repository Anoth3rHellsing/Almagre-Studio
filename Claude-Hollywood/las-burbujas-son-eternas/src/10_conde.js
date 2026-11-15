/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL CONDE BURBUJA y RAMIRO ESPONJOSO (sufijo CB)
   El Conde: un sifón de seltz de 1962 de metro y medio (34 × 56 celdas de 2,8 cm). Cuerpo de vidrio grueso verde botella tallado
   en facetas con el agua azul clara dentro y las burbujas que suben (`fizz` 0…3, animadas con `o.ph` 0…3), la malla de alambre
   como chaleco, la cabeza cromada con el pitorro curvo por nariz (el codo bajo el collarín y la trompa que baja y se tuerce a la
   izquierda) y la palanca como ala de sombrero (`lever` 0…1 la baja; con la palanca pulsada el guante izquierdo sube a ella), el
   monóculo-manómetro en el ojo derecho con su aguja (`bares` 0…60; `monoculo: false` lo quita), la servilleta blanca al hombro
   izquierdo y los guantes blancos. Ojos redondos detrás del vidrio: `blink, wide, happy, sad, angry, hit` (ojos en X); `talk` abre
   una boca-rendija bajo el pitorro; `flat` = sin gas (vidrio y agua claros, sin burbujas, palanca caída, hombros hundidos, gesto
   triste); `tapado` 0…1 = el paño gris del Club que lo cubre desde arriba.
   Ramiro esponjoso (`ramiroSeco`): el cuadro de Ramiro con el contorno de plumas ahuecado (una celda más por cada lado, con puntas
   irregulares del color de las plumas), la cabeza más redonda y grande, mechones en la coronilla y la gabardina arrugada y abombada.
   ===================================================================== */
Object.assign(MOODS, { conde: { cps: 15, every: 2, pitch: .92, wave: 'sawtooth', vol: .04, dur: .07 } });
ELENCO.conde = {
  nombre: 'Conde Burbuja', rol: 'Sifón de seltz del Club de la planta 100 de Sinergia desde 1962; sesenta años lleno porque la Junta no bebe', pelicula: 'Las burbujas son eternas',
  voz: { base: 196, paso: 1.02, onda: 'sawtooth' },
  pal: { K: PXK, T: [255, 255, 255], M: [226, 232, 240], m: [160, 170, 186], d: [86, 94, 110], D: [48, 44, 52],
    V: [44, 112, 72], v: [26, 74, 48], L: [118, 182, 132], H: [204, 240, 216],
    A: [110, 194, 228], a: [72, 150, 202], B: [84, 166, 174], C: [220, 236, 244], c: [190, 214, 228], q: [198, 222, 226],
    E: [255, 255, 255], k: [30, 36, 54], S: [208, 212, 218], s: [126, 132, 144],
    Y: [224, 178, 72], y: [156, 112, 44], W: [250, 246, 230], R: [228, 54, 42], N: [248, 248, 244], n: [204, 206, 212], G: [150, 150, 156], g: [118, 118, 124] },
  cell: 2.8, foot: 16, faceRect: [2, 1, 32, 31],
  frame(o = {}) {
    const W_ = 34, H_ = 56, g = gridBlank(W_, H_), set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, get = (x, y) => (g[y] && g[y][x]) || '.';
    const ell = (cx, cy, rx, ry, f) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) { const c = typeof f === 'function' ? f(x, y, d) : f; if (c) set(x, y, c); } } };
    const rect = (x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = typeof f === 'function' ? f(x, y) : f; if (c) set(x, y, c); } };
    const flat = !!o.flat, lever = clamp(flat ? 1 : (o.lever ?? 0)), fizz = flat ? 0 : clamp(o.fizz ?? 1, 0, 3), ph = ((o.ph ?? 0) % 4 + 4) % 4, sink = flat ? 2 : 0;
    const CX = 16.5, X0 = 4, X1 = 29, TOP = 13, BOT = 46, WL = 16;   /* el vidrio: de X0 a X1, del hombro (TOP) al culo (BOT); la línea del agua en WL */
    const wat = flat ? 'C' : 'A', watS = flat ? 'c' : 'a', ridge = flat ? 'q' : 'B', glass = flat ? 'L' : 'V', glassD = flat ? 'V' : 'v';
    /* 1 · el cuerpo de vidrio: medio ancho por fila (hombros redondos arriba, culo redondo abajo); pared verde, aire claro arriba, agua debajo */
    const hw = y => y < TOP ? -1 : y === TOP ? 6.5 : y === TOP + 1 ? 9.5 : y === TOP + 2 ? 11.5 : y === TOP + 3 ? 12.5 : y <= BOT - 3 ? 13 : y === BOT - 2 ? 12.5 : y === BOT - 1 ? 11.5 : y === BOT ? 9.5 : -1;
    for (let y = TOP; y <= BOT; y++) { const h = hw(y); for (let x = Math.ceil(CX - h); x <= Math.floor(CX + h); x++) {
      const edge = Math.abs(x - CX) > h - 2 || y <= TOP + 1 || y >= BOT - 1;
      if (edge) set(x, y, x > CX + 4 || y >= BOT - 1 ? glassD : glass); else if (y <= WL) set(x, y, y === WL ? 'H' : 'L'); else set(x, y, x > CX + 6 ? watS : wat); } }
    /* las facetas talladas: una arista cada cuatro columnas (clara a la izquierda, oscura a la derecha) y el brillo largo del vidrio */
    for (let x = X0 + 3; x <= X1 - 3; x += 4) for (let y = TOP + 2; y <= BOT - 2; y++) { const c = get(x, y); if (c === wat || c === watS) set(x, y, ridge); else if (c === 'L' && y > TOP + 1) set(x, y, x < CX ? 'H' : glass); }
    for (let y = TOP + 4; y <= BOT - 4; y++) { set(X0 + 2, y, 'H'); if (y > TOP + 6 && y < BOT - 8) set(X0 + 1, y, 'H'); }
    for (let y = TOP + 5; y <= BOT - 9; y++) set(X0 + 2, y, 'T');
    /* 2 · las burbujas que suben (fizz 0…3, más y más rápidas; ph 0…3 las mueve) */
    if (fizz > .05) { const n = Math.round(4 + fizz * 6), sp = 1 + Math.floor(fizz); for (let i = 0; i < n; i++) { const bx = 7 + Math.floor(hsh(i, 1) * 20), span = BOT - 2 - (WL + 2), by = WL + 2 + ((Math.floor(hsh(i, 2) * span) - ph * sp * (1 + (i % 2))) % span + span) % span, big = hsh(i, 3) > .6;
      const c = get(bx, by); if (c !== wat && c !== watS && c !== ridge) continue; set(bx, by, 'T'); if (big) { set(bx + 1, by, 'H'); set(bx, by - 1, 'H'); } } }
    /* 3 · la cabeza cromada: una cúpula redonda, el collarín y la rosca; luz a la izquierda, sombra a la derecha, un brillo largo */
    const chrome = (x, xl, xr) => x <= xl ? 'M' : x >= xr ? 'd' : 'm';
    const dome = [[3, 3], [4, 5], [5, 6.5], [6, 7.5], [7, 8], [8, 8.5], [9, 8.5], [10, 9.5], [11, 9.5], [12, 8]];
    for (const [y, h] of dome) for (let x = Math.ceil(CX - h); x <= Math.floor(CX + h); x++) set(x, y, y === 12 ? (x % 2 ? 'd' : 'm') : y === 11 ? (x < 10 ? 'm' : 'd') : y === 10 ? chrome(x, 9, 24) : chrome(x, 12, 21));
    for (let y = 5; y <= 9; y++) { set(11, y, 'T'); set(12, y, 'M'); } set(13, 4, 'T'); set(14, 4, 'T');
    /* 4 · la palanca: un ala de sombrero cromada que sale de lo alto de la cúpula, por la derecha, hacia la izquierda, con la bola de baquelita
       en la punta; lever 0 = horizontal, 1 = pulsada (la punta baja por fuera de la cabeza) */
    { const px0 = 21, py0 = 2, px1 = 3, py1 = Math.round(lerp(2, 10, lever)); for (let x = px0; x >= px1; x--) { const u = (px0 - x) / (px0 - px1), y = Math.round(lerp(py0, py1, u * u * .5 + u * .5)); set(x, y, 'M'); set(x, y + 1, x > 9 ? 'm' : 'd'); }
      ell(px1 - .5, py1 + .5, 1.7, 1.7, 'D'); set(px1 - 1, py1, 'd'); }
    /* 5 · el pitorro por nariz: el codo (un bulbo cromado bajo el collarín: el tubo viene hacia nosotros) y la trompa que baja y se tuerce a la izquierda */
    ell(16.5, 14.2, 3.8, 2.6, (x) => (x < 15 ? 'M' : x > 18 ? 'd' : 'm')); set(14, 13, 'T'); set(15, 13, 'T'); set(14, 14, 'T');
    for (let y = 16; y <= 24; y++) { const x0 = 15 - Math.max(0, y - 20); for (let dx = 0; dx <= 3; dx++) set(x0 + dx, y, dx === 0 ? 'M' : dx === 3 ? 'd' : 'm'); if (y <= 21) set(x0, y, 'T'); }
    rect(10, 25, 14, 25, 'd'); set(11, 25, 'k'); set(12, 25, 'k'); set(13, 25, 'k'); set(10, 26, 'd'); set(14, 26, 'd'); set(15, 24, 'd');
    /* 6 · los ojos detrás del vidrio (grandes y redondos), con sus gestos */
    const EY = 20, EX = [9, 25];
    for (const ex of EX) {
      if (o.blink) { ell(ex, EY, 3.4, 3.4, (x, y, d) => d > .7 ? wat : null); for (let x = ex - 3; x <= ex + 3; x++) set(x, EY, 'k'); set(ex - 3, EY - 1, 'k'); set(ex + 3, EY - 1, 'k'); }
      else { ell(ex, EY, 3.4, 3.4, 'E');
        if (o.hit) { for (let k = -2; k <= 2; k++) { set(ex + k, EY + k, 'K'); set(ex + k, EY - k, 'K'); } }
        else if (o.happy) { for (let x = ex - 3; x <= ex + 3; x++) for (let y = EY + 1; y <= EY + 4; y++) if (get(x, y) === 'E') set(x, y, wat); set(ex - 3, EY, 'k'); set(ex - 2, EY + 1, 'k'); set(ex - 1, EY + 1, 'k'); set(ex, EY + 1, 'k'); set(ex + 1, EY + 1, 'k'); set(ex + 2, EY + 1, 'k'); set(ex + 3, EY, 'k'); set(ex - 1, EY - 1, 'k'); set(ex, EY - 1, 'k'); set(ex + 1, EY - 1, 'k'); set(ex, EY, 'k'); }
        else if (o.wide) { rect(ex, EY, ex + 1, EY + 1, 'k'); set(ex - 1, EY - 1, 'T'); }
        else { const dy = o.sad || flat ? 1 : 0; rect(ex - 1, EY + dy, ex + 1, EY + 1 + dy, 'k'); set(ex - 1, EY - 1 + dy, 'T'); set(ex + 2, EY + 1 + dy, 'E'); } } }
    /* 7 · el monóculo-manómetro en el ojo derecho: aro de latón, esfera de marfil con sus marcas, la aguja roja (bares 0…60) y la cadenita */
    if (o.monoculo !== false) { const mx = EX[1], my = EY, R0 = 5.6;
      ell(mx, my, R0, R0, (x, y, d) => d > .62 ? ((x + y) % 5 === 0 ? 'y' : 'Y') : null);
      ell(mx, my, 4.6, 4.6, (x, y, d) => d > .5 ? 'W' : null);
      for (let k = 0; k <= 6; k++) { const an = (135 + k * 45) * PI / 180; set(mx + Math.cos(an) * 4.1, my + Math.sin(an) * 4.1, k === 0 || k === 6 ? 'k' : 'y'); }
      const an = (135 + clamp(o.bares ?? 60, 0, 60) / 60 * 270) * PI / 180; for (let r = 0; r <= 4.4; r += .5) set(mx + Math.cos(an) * r, my + Math.sin(an) * r, 'R'); set(mx, my, 'y');
      for (let k = 0; k <= 4; k++) set(mx + 2 + k, my + 6 + k, k % 2 ? 'y' : 'Y'); }
    /* las cejas de gesto (dos trazos oscuros sobre el vidrio, por delante del monóculo) */
    for (const ex of EX) { const right = ex > CX; if (o.angry) for (let k = 0; k <= 5; k++) { const x = ex - 3 + k, inner = right ? 5 - k : k, y0 = EY - 7 + Math.round(inner * .7); set(x, y0, 'k'); set(x, y0 + 1, 'k'); }
      if (o.sad || flat) for (let k = 0; k <= 5; k++) { const x = ex - 3 + k, inner = right ? k : 5 - k, y0 = EY - 7 + Math.round(inner * .7); set(x, y0, 'k'); set(x, y0 + 1, 'k'); } }
    /* 8 · la boca: una rendija bajo el pitorro (talk: abierta) */
    const MY = 28 + sink; if (o.talk || o.hit) { rect(13, MY - 1, 20, MY + 1, 'k'); rect(14, MY, 19, MY, 'D'); set(12, MY, 'k'); set(21, MY, 'k'); }
    else { for (let x = 13; x <= 20; x++) set(x, MY, 'k'); if (o.happy) { set(12, MY - 1, 'k'); set(21, MY - 1, 'k'); } if (o.sad || flat) { set(12, MY + 1, 'k'); set(21, MY + 1, 'k'); } }
    /* 9 · la malla de alambre como chaleco (rombos), con el escote en pico bajo la boca */
    const NOMESH = 'EkRYyWD'; for (let y = 27 + sink; y <= BOT - 1; y++) for (let x = X0 + 1; x <= X1 - 1; x++) { if (Math.abs(x - CX) > hw(y) - 1.5) continue; if (y < 31 + sink && Math.abs(x - CX) < 6.5) continue; if (NOMESH.includes(get(x, y))) continue;
      if ((x + y) % 6 === 0) set(x, y, 'S'); else if (((x - y) % 6 + 6) % 6 === 0) set(x, y, 's'); }
    /* 10 · la servilleta blanca al hombro izquierdo, como una capa corta, con su doblez y la punta que cuelga */
    { const ty = TOP + sink; rect(1, ty + 1, 5, ty + 13, (x, y) => (x === 5 && y > ty + 2 ? 'n' : (y - ty + x) % 7 === 0 ? 'n' : 'N')); rect(2, ty, 5, ty, 'N');
      for (let k = 0; k < 4; k++) rect(1 + k, ty + 14 + k, 5 - k, ty + 14 + k, k === 3 ? 'n' : 'N'); rect(3, ty + 1, 3, ty + 12, 'n'); }
    /* 11 · los guantes blancos (con pulgar y una muesca de dedos) en la punta de dos alambres; el izquierdo sube a la palanca cuando se pulsa */
    { const gy = 34 + sink, LX = 1, RX = 30; const glove = (x, y, L) => { rect(x, y, x + 2, y + 4, 'N'); rect(x, y, x + 2, y, 'n'); set(L ? x + 3 : x - 1, y + 2, 'N'); set(L ? x + 3 : x - 1, y + 3, 'n'); set(L ? x + 1 : x + 1, y + 4, 'n'); };
      const ly = lever > .05 ? Math.round(lerp(gy, 11, clamp(lever * 1.6))) : gy;
      for (let y = Math.min(ly + 2, 31 + sink); y <= 31 + sink; y++) if (get(LX + 1, y) === '.' || get(LX + 1, y) === 'N') set(LX + 1, y, 's');
      glove(LX, ly, true); for (let y = 30 + sink; y <= gy; y++) if (get(RX + 1, y) === '.') set(RX + 1, y, 's'); glove(RX, gy, false); }
    /* 12 · el aro cromado de la base */
    rect(6, 47, 27, 49, (x, y) => (y === 47 ? chrome(x, 9, 24) : y === 48 ? (x < 9 ? 'm' : 'd') : 'D'));
    /* 13 · el paño gris del Club (tapado 0…1): lo cubre desde arriba, con sus pliegues y el dobladillo ondulado */
    const tp = clamp(o.tapado ?? 0); if (tp > .01) { const y1 = Math.round(lerp(1, 50, tp)); for (let y = 0; y <= y1; y++) for (let x = 1; x <= 32; x++) { if (y > 46 && (x < 5 || x > 28)) continue; if (y === y1 && (x + y) % 5 === 0) continue; set(x, y, (x + Math.floor(y / 3)) % 7 === 0 || y === y1 ? 'g' : 'G'); } }
    return gridOutline(g);
  },
};
/* Ramiro esponjoso: el cuadro de Ramiro (con sus mismas opciones: spy, feet, step, quack, blink, kick, chop, fedora, nohat, shades, angry)
   con el contorno de plumas ahuecado: cada celda vacía que toca pluma se llena de pluma (con huecos irregulares: puntas), la cabeza queda
   más grande y redonda, con mechones en la coronilla; el pico, los ojos, el sombrero y las patas se quedan como están; la gabardina se
   abomba a los lados (las plumas empujan) y se arruga en pliegues diagonales. */
ELENCO.ramiroSeco = { ...ELENCO.ramiro, nombre: 'Ramiro Lagos', rol: 'Ramiro esponjoso: secado con el aire caliente del Barón', pelicula: 'Las burbujas son eternas', foot: ELENCO.ramiro.foot + 1,
  frame(o = {}) { const base = ELENCO.ramiro.frame(o), g = base.map(r => ['.', ...r, '.']), H_ = g.length, W_ = g[0].length, get = (x, y) => (g[y] && g[y][x]) || '.';
    const PL = o.chick ? 'Y' : o.spy ? 'Gg' : 'GgSs', isPl = c => PL.includes(c), N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    /* 1 · fuera el contorno que toca el vacío (el interior, como la pupila o la cinta del sombrero, se queda) */
    for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) if (g[y][x] === 'K' && N4.some(([dx, dy]) => get(x + dx, y + dy) === '.')) g[y][x] = '.';
    /* 2 · el ahuecado: una celda de pluma alrededor de cada pluma, con puntas (huecos irregulares) y mechones de dos celdas en la coronilla y los lados */
    const add = []; for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) { if (g[y][x] !== '.') continue; const nb = N4.map(([dx, dy]) => get(x + dx, y + dy)).filter(isPl); const h = hsh(x * 7 + 3, y * 5 + 1);
      if (nb.length) { const up = isPl(get(x, y + 1)) && !isPl(get(x, y - 1)), side = !up && (isPl(get(x - 1, y)) || isPl(get(x + 1, y))); if (nb.length >= 2 || h > .3 || up && h > .12) add.push([x, y, nb[0] === 'g' ? 'g' : nb[0]]);
        if (up && h > .55 && !isPl(get(x - 1, y)) && !isPl(get(x + 1, y))) add.push([x, y - 1, nb[0]]); if (side && h > .82) add.push([x + (isPl(get(x - 1, y)) ? 1 : -1), y, nb[0]]); continue; }
      /* la gabardina se abomba a los lados (solo en horizontal, para no tapar las patas) */
      if (o.spy && (get(x - 1, y) === 'C' || get(x + 1, y) === 'C') && get(x, y + 1) !== '.' && h > .5) add.push([x, y, 'C']); }
    for (const [x, y, c] of add) if (g[y] && g[y][x] === '.') g[y][x] = c;
    /* 3 · la gabardina arrugada: pliegues oscuros en diagonal */
    for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) { const c = g[y][x]; if (c === 'C' && (x + y) % 5 === 0 && hsh(x, y + 9) > .3) g[y][x] = 'c'; else if (c === 'S' && !o.spy && (x + y) % 5 === 0 && hsh(x, y + 9) > .5) g[y][x] = 's'; }
    return gridOutline(g); } };
Object.assign(ALTO, { conde: 150, ramiroSeco: 50, patitoKF: 26, titular: 90, portada: 76 });
/* LA JUNTA, CON LUZ (como en «Vive y deja arder»: desde «Las goteras son eternas» se les ve): archivadores de chapa gris con polvo y cara de
   desprecio, en lugar de la mancha negra que no se leía sobre un fondo oscuro. Solo en esta película. */
ELENCO.junta = { ...ELENCO.junta, frame: o => ELENCO.beige.frame({ ...o, angry: true }),
  pal: { ...ELENCO.beige.pal, B: [120, 116, 110], b: [92, 88, 84], H: [86, 86, 92], h: [62, 62, 70], M: [128, 112, 80], m: [150, 156, 160], R: [70, 40, 44], r: [52, 30, 34], E: [120, 96, 90] } };
