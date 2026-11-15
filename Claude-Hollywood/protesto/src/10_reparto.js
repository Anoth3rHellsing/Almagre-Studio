/* =====================================================================
   ¡PROTESTO! · EL REPARTO NUEVO: SU SEÑORÍA FIEL Y EL FISCAL TRIZAS (pixel art, como el resto del elenco)
   · Su Señoría Fiel: báscula de correos de latón, de Rejilla. El plato encima, como un birrete; la esfera es la cara y su aguja,
     el fiel, se inclina hacia quien convence (o.fiel de −1, la acusación, a 1, la defensa). Gafas de media luna, el mazo.
     Opciones: fiel, talk, blink, mazo ('arriba' | 'abajo'), tiembla (la aguja vibra: o.tiembla = fase), serio, happy, wide.
   · El Fiscal Trizas: trituradora de papel de la planta 60 de Sinergia. Cabezal de acero con la rendija por boca, ojos de piloto
     verde («LISTA»), flequillo de tiras de papel triturado peinado hacia atrás en punta, corbata de papel continuo y la papelera
     con su ventanita llena de confeti. Opciones: talk, blink, angry, smug, señala (el brazo extendido), tritura (0…1: el folio
     entrando por la rendija), suda (se le encrespa el flequillo y suda), atasco (pilotos en rojo), wide.
   Todo lleva el sufijo PR: los módulos se concatenan y así no pisa nada de la temporada.
   ===================================================================== */
Object.assign(MOODS, {
  bajito: { cps: 16, every: 3, pitch: 1.04, wave: 'triangle', vol: .03, dur: .05 },
  lento: { cps: 13, every: 2, pitch: .94, wave: 'sine', vol: .05, dur: .07 },
  grito: { cps: 26, every: 2, pitch: .86, wave: 'square', vol: .06, shake: true, dur: .05 },
  juez: { cps: 15, every: 2, pitch: .9, wave: 'sine', vol: .05, dur: .08, pause: 1.2 },
  fiscal: { cps: 21, every: 2, pitch: 1.0, wave: 'square', vol: .04, dur: .04 },
  cosquillas: { cps: 28, every: 2, pitch: 1.3, wave: 'square', vol: .045, shake: true, dur: .04 },
  susurro: { cps: 15, every: 4, pitch: 1.1, wave: 'sine', vol: .02, dur: .05 },
});
/* ---------- Su Señoría Fiel ---------- */
ELENCO.fiel = {
  nombre: 'Su Señoría Fiel', rol: 'Báscula de correos de latón (Rejilla, 1931); jueza de fuera para el primer juicio de Almagre', pelicula: '¡Protesto!',
  voz: { base: 247, paso: 1.02, onda: 'sine' },
  pal: { K: PXK, Y: [214, 170, 76], y: [160, 118, 46], L: [250, 222, 140], W: [246, 238, 214], w: [214, 202, 172], k: [34, 28, 26], R: [200, 40, 44], r: [140, 24, 30],
    S: [120, 110, 100], s: [190, 200, 210], M: [120, 76, 44], m: [86, 52, 30], D: [70, 50, 30], T: [255, 255, 255], P: [236, 150, 140] },
  cell: 2.6, foot: 17, faceRect: [5, 4, 29, 30],
  frame(o = {}) {
    const W = 34, Hh = 50, g = Array.from({ length: Hh }, () => Array(W).fill('.')), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 17, cy = 17;
    /* el plato (como un birrete) y su vástago */
    for (let x = 6; x <= 28; x++) { set(x, 1, x < 10 ? 'L' : x > 25 ? 'y' : 'Y'); set(x, 2, 'y'); } for (let x = 9; x <= 25; x++) set(x, 0, 'L'); for (const y of [3, 4]) for (let x = 15; x <= 19; x++) set(x, y, x === 15 ? 'L' : x === 19 ? 'y' : 'Y');
    /* la esfera: aro de latón y la cara crema con sus marcas */
    for (let y = cy - 12; y <= cy + 12; y++) for (let x = cx - 12; x <= cx + 12; x++) { const d = Math.hypot(x - cx, y - cy); if (d <= 12.2) set(x, y, d > 10.2 ? (x < cx - 4 && y < cy ? 'L' : x > cx + 4 || y > cy + 6 ? 'y' : 'Y') : d > 9.4 ? 'w' : 'W'); }
    for (let a = -60; a <= 60; a += 20) { const r = a * PI / 180; set(Math.round(cx + Math.sin(r) * 8.4), Math.round(cy - Math.cos(r) * 8.4), 'k'); }
    set(cx - 7, cy - 4, 'r'); set(cx + 7, cy - 4, 'k');
    /* los ojos (con las gafas de media luna) */
    const ey = cy - 3;
    for (const ex of [cx - 4, cx + 4]) {
      if (o.blink) { for (let dx = -1; dx <= 1; dx++) set(ex + dx, ey + 1, 'k'); }
      else if (o.happy) { set(ex - 1, ey + 1, 'k'); set(ex, ey, 'k'); set(ex + 1, ey + 1, 'k'); }
      else { set(ex, ey, 'k'); set(ex, ey + 1, 'k'); set(ex - 1, ey + 1, 'k'); if (o.wide) { set(ex - 1, ey, 'k'); set(ex + 1, ey, 'T'); } else set(ex + 1, ey, 'T'); }
      for (let dx = -2; dx <= 2; dx++) set(ex + dx, ey + 2, 'S'); set(ex - 2, ey + 1, 'S'); set(ex + 2, ey + 1, 'S');
      if (o.serio) for (let dx = -2; dx <= 1; dx++) set(ex + (ex < cx ? dx : -dx), ey - 2 + (Math.abs(dx) === 2 ? 0 : 0), 'k'); }
    set(cx - 1, ey + 1, 'S'); set(cx + 1, ey + 1, 'S'); set(cx, ey, 'S');
    /* el fiel: la aguja roja desde el eje, inclinada hacia quien convence */
    const fv = clamp(o.fiel ?? 0, -1, 1) + (o.tiembla ? Math.sin(o.tiembla * 9) * .06 : 0), ang = fv * 62 * PI / 180, px = cx, py = cy + 4;
    for (let k = 1; k <= 9; k++) { const x = Math.round(px + Math.sin(ang) * k), y = Math.round(py - Math.cos(ang) * k); if (Math.hypot(x - cx, y - cy) < 9.2) set(x, y, k > 7 ? 'r' : 'R'); }
    set(px, py, 'k'); set(px + 1, py, 'k'); set(px, py + 1, 'k'); set(px + 1, py + 1, 'k');
    /* la boca, debajo del eje */
    const my = cy + 7;
    if (o.talk) { for (let x = cx - 2; x <= cx + 2; x++) { set(x, my, 'k'); set(x, my + 1, 'D'); } set(cx - 3, my, 'k'); set(cx + 3, my, 'k'); }
    else if (o.happy) { set(cx - 3, my, 'k'); for (let x = cx - 2; x <= cx + 2; x++) set(x, my + 1, 'k'); set(cx + 3, my, 'k'); }
    else for (let x = cx - 2; x <= cx + 2; x++) set(x, my, 'k');
    /* el cuerpo: la peana de latón que se ensancha, con su placa grabada y la ranura */
    for (let y = 30; y <= 46; y++) { const hw = 9 + Math.round((y - 30) * .38); for (let x = cx - hw; x <= cx + hw; x++) set(x, y, x <= cx - hw + 1 ? 'L' : x >= cx + hw - 1 || y >= 45 ? 'y' : 'Y'); }
    for (let x = cx - 3; x <= cx + 3; x++) { set(x, 29, 'y'); }
    for (let y = 35; y <= 40; y++) for (let x = cx - 6; x <= cx + 6; x++) set(x, y, y === 35 || y === 40 || x === cx - 6 || x === cx + 6 ? 'm' : 'D');
    for (let x = cx - 4; x <= cx + 4; x += 2) set(x, 37, 'Y'); for (let x = cx - 3; x <= cx + 3; x += 2) set(x, 38, 'y');
    for (let x = cx - 4; x <= cx + 4; x++) set(x, 32, 'k');
    /* las patitas */ for (const x of [cx - 12, cx - 11, cx - 10, cx + 10, cx + 11, cx + 12]) { set(x, 47, 'k'); set(x, 48, 'k'); }
    /* el brazo y el mazo de madera */
    const arm = (pts) => { for (const [x, y] of pts) set(x, y, 'y'); };
    if (o.mazo === 'arriba') { arm([[28, 31], [29, 30], [30, 29]]); for (let y = 23; y <= 28; y++) set(30, y, 'm'); for (let y = 18; y <= 22; y++) for (let x = 26; x <= 33; x++) set(x, y, x === 26 || x === 33 ? 'm' : y === 18 ? 'D' : 'M'); }
    else if (o.mazo === 'abajo') { arm([[28, 33], [29, 34]]); for (let x = 30; x <= 31; x++) set(x, 34, 'm'); for (let y = 31; y <= 36; y++) for (let x = 30; x <= 33; x++) set(x, y, y === 31 || y === 36 ? 'm' : 'M'); }
    else { arm([[28, 34], [29, 35], [29, 36]]); set(29, 37, 'y'); }
    arm([[6, 34], [5, 35], [5, 36]]); set(5, 37, 'y');
    return gridOutline(g);
  },
};
/* ---------- el Fiscal Trizas ---------- */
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
Object.assign(ALTO, { fiel: 128, trizas: 120, botones: 125, lina: 56, ramiro: 46, rosa: 96, teo: 96, valeria: 80, tetera: 67, prospero: 120, severino: 70, caudal: 110, beige: 120, duplex: 96, tempano: 150, hortensia: 96, lola: 84, clemencia: 110, fermin: 60, junta: 140 });
/* ---------- el fiel a lo largo de la película: −1 acusación … 1 defensa (con un temblor cuando duda) ---------- */
const FIEL_K = [[0, 0], [QSE1.A, 0], [QSE1.traicion, -.25], [QSE1.pato, -.15], [QPT1.denegada, -.3], [QBOT.p1, -.3], [QBOT.todo, -.45], [QBOT.todo + 1.2, -.62], [QLIN.fiesta, -.5], [QLIN.traiciono, -.6],
  [QLIN.valeria, -.5], [QLIN.oido, -.62], [QSUS.END, -.62], [QEST.A, -.55], [QEST.no, -.62], [QEST.trabajo, -.82], [QEST.estalla, -.95], [QALF.conste, -.98], [QPRT.uno, -.92], [QPRT.art1E, -.78],
  [QPRT.conciencia, -.86], [QPRT.dos, -.82], [QPRT.pA, -.62], [QPRT.pB, -.42], [QPRT.pC, -.22], [QPRT.pD, -.05], [QPRT.abrioE, .08], [QPRT.manip, .18], [QPRT.jaula, .26], [QPRT.protT, .2], [QPRT.denT, .3],
  [QPRT.cuac, .34], [QPRT.aguja, .34], [QPRT.aguja + 1.6, .02], [QPRT.aguja + 4.4, .78], [QVER.noculpable, .86], [1e5, .86]];
function fielPR(t) { let i = 0; while (i < FIEL_K.length - 2 && t >= FIEL_K[i + 1][0]) i++; const [a, va] = FIEL_K[i], [b, vb] = FIEL_K[i + 1]; return lerp(va, vb, sm(clamp((t - a) / Math.max(.01, Math.min(1.6, b - a))))); }
/* la duda de la aguja: tiembla cuando la sala estalla o cuando todo pende de un hilo */
const fielTiemblaPR = t => win(t, QEST.estalla, QALF.A) || win(t, QPRT.cuac, QPRT.aguja + 1.6) || win(t, QBOT.todo, QBOT.todo + 1.6) ? t : 0;
