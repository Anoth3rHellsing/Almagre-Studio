/* =====================================================================
   ROSCÓN ROYALE · ARTABÁN, EL CUARTO REY, y PAZ DE NIÑA (sufijo RR)
   El Rey: una figurita de roscón de porcelana esmaltada de 15 cm (24 × 32 celdas de medio centímetro). Cabeza grande y blanca con
   chapetas rosas pintadas, ojos de pincel (dos puntos negros con su brillo), cejas finas, bigotito con las puntas hacia arriba y
   perilla; corona dorada de cuatro puntas con una piedra roja; capa morada con vuelta de armiño pintado (blanco moteado) sobre una
   túnica azul noche con cinturón dorado; un cetro dorado fino como un palillo en la mano derecha (a la derecha del cuadro); peana
   verde ovalada con UNA ESQUIRLA DE MENOS abajo a la derecha (se ve el bizcocho de la porcelana) y un craquelado muy fino.
   Opciones: `talk` (abre la boca y la perilla baja), `blink`, `wide`, `happy`, `sad`, `angry`, `hit` (ojos en X), `blush`,
   `cetro` (el cetro levantado por encima de la corona), `guinda` (disfrazado de fruta escarchada: una guinda verde brillante le
   tapa la corona y va rebozado en azúcar), `azucar` (recién salido del roscón: motas blancas y una miga en el hombro), `inerte`
   (la figurita sin vida: ojos pintados sin brillo, sin gesto, brazos pegados y el cetro contra el cuerpo), `bufanda` (una
   bufandita de lana rosa), `sinCorona` (se le ve el pelo pintado).
   Paz de niña (`pazNina`, 1962): el ovillo de Doña Paz a los siete años, 38 cm, de un rosa más vivo, sin gafas, con un lazo rojo y
   dos coletas de hebra. Opciones: `talk, blink, happy, sad, wide, corona` (la corona de papel dorada puesta), `legL/legR`.
   ===================================================================== */
Object.assign(MOODS, { rey: { cps: 15, every: 2, pitch: 1.5, wave: 'triangle', vol: .045, dur: .06 } });
ELENCO.rey = {
  nombre: 'Artabán, el Cuarto Rey', rol: 'Figurita de roscón de porcelana (15 cm); fundador de Sinergia en 1962 y dueño de la cuarta silla', pelicula: 'Roscón Royale',
  voz: { base: 880, paso: 1.02, onda: 'triangle' },
  pal: { K: PXK, W: [252, 250, 244], w: [222, 220, 224], c: [190, 186, 190], T: [255, 255, 255], k: [36, 28, 38], h: [124, 84, 60], n: [88, 54, 40], E: [246, 160, 170], e: [238, 112, 136], r: [186, 52, 62],
    P: [118, 60, 156], p: [82, 38, 116], q: [156, 100, 192], B: [38, 50, 110], b: [24, 32, 76], Y: [238, 192, 70], y: [178, 126, 38], H: [255, 240, 160], R: [222, 40, 52],
    A: [248, 246, 238], a: [44, 36, 48], G: [66, 150, 86], g: [40, 104, 60], L: [128, 200, 128], V: [96, 208, 96], v: [42, 146, 66], N: [190, 246, 170],
    S: [255, 255, 255], s: [214, 232, 248], M: [226, 176, 96], m: [176, 122, 56], F: [244, 138, 178], f: [206, 92, 140] },
  cell: .5, foot: 11, faceRect: [1, 0, 23, 24],
  frame(o = {}) {
    const W_ = 24, H_ = 32, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, get = (x, y) => (g[y] && g[y][x]) || '.';
    const span = (y, x0, x1, f) => { for (let x = x0; x <= x1; x++) { const c = typeof f === 'function' ? f(x) : f; if (c) set(x, y, c); } };
    const inerte = !!o.inerte, F = inerte ? {} : o, talk = !!F.talk && !F.hit;
    /* 1 · la peana verde: un óvalo bajo, con la cara de arriba clara; la esquirla de menos, abajo a la derecha */
    span(27, 4, 19, 'L'); span(28, 3, 20, x => (x > 16 ? 'g' : 'G')); span(29, 3, 20, x => (x > 15 ? 'g' : 'G')); span(30, 4, 19, 'g'); set(5, 28, 'L'); set(6, 28, 'L');
    set(20, 28, '.'); set(20, 29, '.'); set(19, 30, '.'); set(18, 30, '.'); set(19, 28, 'w'); set(19, 29, 'W'); set(18, 29, 'w'); set(17, 30, 'w');
    /* 2 · la capa morada (una campana), con su luz a la izquierda, su sombra a la derecha y dos pliegues */
    const X0 = y => (y <= 16 ? 6 : y <= 19 ? 5 : 4), X1 = y => 23 - X0(y);
    for (let y = 16; y <= 26; y++) span(y, X0(y), X1(y), x => (x >= X1(y) - 1 ? 'p' : x === X0(y) + 1 && y > 17 ? 'q' : 'P'));
    for (let y = 21; y <= 25; y++) { set(7, y, 'p'); set(16, y, 'p'); }
    /* la túnica azul noche por la abertura, con su medallón y el cinturón dorado; la vuelta de armiño a los dos lados y en el bajo */
    for (let y = 17; y <= 25; y++) { span(y, 10, 13, x => (x === 13 ? 'b' : 'B')); set(9, y, (y % 3 === 0) ? 'a' : 'A'); set(14, y, (y % 3 === 1) ? 'a' : 'A'); }
    span(21, 10, 13, 'Y'); set(11, 21, 'H'); set(13, 21, 'y'); set(11, 18, 'Y'); set(12, 18, 'y');
    span(26, 4, 19, x => (x % 3 === 1 ? 'a' : 'A'));
    /* 3 · el cuello de armiño */
    span(15, 6, 17, 'A'); span(16, 5, 18, 'A'); for (const [x, y] of [[7, 15], [9, 16], [14, 16], [16, 15], [6, 16], [17, 16]]) set(x, y, 'a');
    /* 4 · la cabeza de porcelana: grande y redonda, con la sombra a la derecha y bajo la barbilla */
    const HX = { 5: [8, 15], 6: [7, 16], 7: [6, 17], 8: [5, 18], 9: [5, 18], 10: [5, 18], 11: [5, 18], 12: [5, 18], 13: [6, 17], 14: [7, 16] };
    for (let y = o.sinCorona ? 5 : 6; y <= 14; y++) span(y, HX[y][0], HX[y][1], x => (x === HX[y][1] || y === 14 ? 'w' : 'W'));
    /* 5 · la cara */
    const EY = 9, EX = [8, 14];
    for (const ex of EX) {
      if (inerte) { set(ex, EY, 'k'); set(ex + 1, EY, 'k'); set(ex, EY + 1, 'k'); set(ex + 1, EY + 1, 'k'); }
      else if (F.hit) { for (const [dx, dy] of [[-1, -1], [2, -1], [0, 0], [1, 0], [-1, 1], [2, 1]]) set(ex + dx, EY + dy, 'k'); }
      else if (F.blink) { set(ex, EY + 1, 'k'); set(ex + 1, EY + 1, 'k'); set(ex - 1, EY, 'c'); set(ex + 2, EY, 'c'); }
      else if (F.happy) { set(ex - 1, EY + 1, 'k'); set(ex, EY, 'k'); set(ex + 1, EY, 'k'); set(ex + 2, EY + 1, 'k'); }
      else if (F.wide) { set(ex, EY - 1, 'k'); set(ex + 1, EY - 1, 'k'); set(ex, EY, 'T'); set(ex + 1, EY, 'k'); set(ex, EY + 1, 'k'); set(ex + 1, EY + 1, 'k'); set(ex - 1, EY, 'w'); set(ex + 2, EY, 'w'); }
      else { set(ex, EY, 'T'); set(ex + 1, EY, 'k'); set(ex, EY + 1, 'k'); set(ex + 1, EY + 1, 'k'); } }
    /* las cejas: finas y castañas; el gesto las inclina y las pinta de negro */
    if (!F.hit) { const L = EX[0], R = EX[1];
      if (F.angry) { for (const [x, y] of [[L - 1, 6], [L, 7], [L + 1, 7], [L + 2, 8], [R + 2, 6], [R + 1, 7], [R, 7], [R - 1, 8]]) set(x, y, 'k'); }
      else if (F.sad) { for (const [x, y] of [[L - 1, 8], [L, 7], [L + 1, 6], [R + 2, 8], [R + 1, 7], [R, 6]]) set(x, y, 'k'); }
      else if (F.wide) { for (const [x, y] of [[L, 6], [L + 1, 6], [R, 6], [R + 1, 6]]) set(x, y, 'n'); }
      else if (!F.happy || inerte) { for (const [x, y] of [[L, 7], [L + 1, 7], [R, 7], [R + 1, 7]]) set(x, y, 'n'); }
      else { for (const [x, y] of [[L, 7], [L + 1, 6], [R + 1, 7], [R, 6]]) set(x, y, 'n'); } }
    /* las chapetas, la nariz, el bigotito con las puntas hacia arriba, la boca y la perilla (baja cuando habla) */
    for (const x of [6, 16]) { set(x, 11, 'E'); set(x + 1, 11, 'E'); if (F.blush) { set(x, 10, 'e'); set(x + 1, 10, 'e'); set(x, 11, 'e'); set(x + 1, 11, 'e'); set(x, 12, 'E'); set(x + 1, 12, 'E'); } }
    set(11, 11, 'w'); set(12, 11, 'w');
    /* el bigotito castaño en dos alas (rectas: severo; hacia arriba si sonríe, caídas si está triste) */
    for (const x of [9, 10, 13, 14]) set(x, 12, 'n'); if (F.happy) { set(8, 11, 'n'); set(15, 11, 'n'); } else if (F.sad) { set(8, 13, 'n'); set(15, 13, 'n'); } else { set(8, 12, 'n'); set(15, 12, 'n'); }
    const gy = talk ? 15 : 14;
    if (talk) { set(11, 13, 'K'); set(12, 13, 'K'); set(11, 14, 'r'); set(12, 14, 'r'); }
    else if (F.hit || F.wide) { set(11, 13, 'K'); set(12, 13, 'K'); }
    else if (F.happy) { set(10, 13, 'r'); set(11, 13, 'r'); set(12, 13, 'r'); set(13, 13, 'r'); }
    else if (F.angry) { set(10, 13, 'k'); set(11, 13, 'T'); set(12, 13, 'T'); set(13, 13, 'k'); }
    else { set(11, 13, 'r'); set(12, 13, 'r'); }
    set(11, gy, 'n'); set(12, gy, 'n'); set(11, gy + 1, 'n'); set(12, gy + 1, 'n');
    /* 6 · la corona: cuatro puntas finas sobre un aro con la piedra roja (o el pelo pintado, o la guinda) */
    if (o.guinda) { const cx = 11.5, cy = 3.6; for (let y = 1; y <= 7; y++) for (let x = 5; x <= 18; x++) { const d = ((x - cx) / 6.2) ** 2 + ((y - cy) / 3.4) ** 2; if (d <= 1) set(x, y, d > .62 && (x > cx + 1 || y > cy + 1) ? 'v' : 'V'); }
      set(8, 2, 'T'); set(9, 2, 'T'); set(8, 3, 'T'); set(7, 3, 'N'); set(10, 2, 'N'); set(15, 5, 'N'); set(11, 1, 'v'); set(12, 1, 'v'); }
    else if (o.sinCorona) { span(4, 9, 14, 'h'); span(5, 7, 16, 'h'); for (const x of [6, 7, 8, 15, 16, 17]) set(x, 6, 'h'); set(5, 7, 'h'); set(18, 7, 'h'); set(10, 4, 'k'); set(13, 5, 'k'); }
    else { for (const x of [7, 10, 13, 16]) { set(x, 1, 'H'); set(x, 2, 'Y'); } span(3, 6, 17, x => (x < 9 ? 'H' : x > 15 ? 'y' : 'Y')); span(4, 6, 17, x => (x > 15 ? 'y' : 'Y')); span(5, 6, 17, 'y');
      set(11, 4, 'R'); set(12, 4, 'R'); set(11, 3, 'T'); set(11, 5, 'r'); set(12, 5, 'r'); set(8, 4, 'H'); }
    /* 7 · los brazos y el cetro: la manga y la mano derecha con el cetro (un palillo dorado con su bolita); la mano izquierda sujeta la capa */
    if (inerte) { for (let y = 13; y <= 26; y++) set(20, y, y % 4 === 0 ? 'y' : 'Y'); set(20, 12, 'H'); set(19, 12, 'Y'); set(21, 12, 'y'); set(20, 11, 'Y'); }
    else if (o.cetro) { for (let y = 3; y <= 17; y++) set(21, y, y % 4 === 0 ? 'y' : 'Y'); set(21, 1, 'H'); set(20, 2, 'Y'); set(21, 2, 'H'); set(22, 2, 'y');
      set(19, 16, 'q'); set(19, 17, 'P'); set(20, 17, 'p'); set(19, 15, 'q'); set(20, 14, 'W'); set(20, 15, 'W'); set(20, 16, 'q'); set(8, 21, 'W'); set(8, 22, 'w'); }
    else { for (let y = 10; y <= 26; y++) set(21, y, y % 4 === 0 ? 'y' : 'Y'); set(21, 8, 'H'); set(20, 9, 'Y'); set(21, 9, 'H'); set(22, 9, 'y');
      set(20, 19, 'W'); set(20, 20, 'W'); set(19, 19, 'q'); set(19, 20, 'q'); set(19, 18, 'q'); set(8, 21, 'W'); set(8, 22, 'w'); }
    /* 8 · el craquelado: tres líneas muy finas (en la frente, en la capa y en la peana) */
    if (!o.sinCorona) set(16, 6, 'c'); set(17, 7, 'c'); set(17, 8, 'c'); set(6, 23, 'p'); set(5, 24, 'p'); set(5, 25, 'p'); set(9, 28, 'g'); set(10, 29, 'g'); set(11, 29, 'g');
    /* la bufandita de lana rosa (el epílogo): dos vueltas al cuello y una punta con flecos */
    if (o.bufanda) { span(15, 5, 18, x => (x % 3 === 0 ? 'f' : 'F')); span(16, 5, 18, x => (x % 3 === 1 ? 'f' : 'F')); span(14, 7, 16, x => (get(x, 14) === 'k' ? 'k' : x % 3 === 2 ? 'f' : 'F')); for (let y = 17; y <= 21; y++) { set(15, y, y % 2 ? 'F' : 'f'); set(16, y, 'F'); } set(15, 22, 'f'); set(16, 22, 'F'); set(15, 23, 'F'); }
    /* el azúcar: motas blancas (pocas recién salido del roscón; rebozado entero de fruta escarchada) y la miga en el hombro */
    if (o.azucar || o.guinda) { const th = o.guinda ? .62 : .88, NO = 'kTKrREen'; for (let y = 1; y <= 30; y++) for (let x = 2; x <= 22; x++) { const c = get(x, y); if (c === '.' || NO.includes(c)) continue; if (y >= 7 && y <= 13 && x >= 7 && x <= 16) continue; if (hsh(x * 3 + 1, y * 7 + 2) > th) set(x, y, o.guinda && hsh(x, y + 5) > .6 ? 's' : 'S'); } }
    if (o.azucar) { set(5, 15, 'M'); set(4, 16, 'M'); set(5, 16, 'm'); set(4, 15, 'M'); set(3, 16, 'm'); set(4, 17, 'm'); }
    return gridOutline(g);
  },
};
/* PAZ DE NIÑA (1962): el ovillo de Doña Paz a los siete años */
ELENCO.pazNina = {
  nombre: 'Paz (a los siete años)', rol: 'La niña a la que le salió la figurita en el roscón de 1962', pelicula: 'Roscón Royale',
  voz: { base: 660, paso: 1.03, onda: 'triangle' },
  pal: { K: PXK, L: [246, 150, 196], l: [212, 98, 152], H: [255, 198, 224], T: [255, 255, 255], E: [250, 110, 130], R: [222, 52, 62], r: [160, 30, 44], j: [84, 60, 74], k: [40, 30, 40],
    Y: [244, 204, 84], y: [190, 140, 44], G: [80, 180, 110], B: [80, 150, 230], W: [252, 250, 244] },
  cell: 1.4, foot: 12, faceRect: [2, 0, 24, 24],
  frame(o = {}) {
    const W_ = 26, H_ = 28, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, cx = 12.5, cy = 15, R = 8.4;
    /* las coletas de hebra (detrás del ovillo): dos mechones que caen a los lados, atados con un hilo rojo */
    for (const [dx, dy, c] of [[0, 0, 'R'], [-1, -1, 'R'], [-2, -2, 'L'], [-3, -2, 'l'], [-2, -3, 'l'], [-3, -3, 'L'], [-4, -3, 'L'], [-3, -4, 'L'], [-4, -2, 'l'], [-2, -1, 'L'], [-4, -4, 'l']]) { set(6 + dx, 9 + dy, c); set(19 - dx, 9 + dy, c); }
    /* el ovillo: un disco de lana rosa con las hebras en diagonal y un brillo */
    for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) { const d = Math.hypot(x - cx + .5, (y - cy) * 1.05); if (d <= R) set(x, y, (Math.round(x * .7 + y * 1.3) % 4 === 0) ? 'l' : 'L'); }
    set(7, 10, 'H'); set(8, 9, 'H'); set(9, 9, 'H'); set(7, 11, 'H');
    /* la cara: ojos grandes sin gafas, chapetas y boca */
    for (const ex of [8, 15]) {
      if (o.blink) { set(ex, 15, 'k'); set(ex + 1, 15, 'k'); }
      else if (o.happy) { set(ex - 1, 15, 'k'); set(ex, 14, 'k'); set(ex + 1, 14, 'k'); set(ex + 2, 15, 'k'); }
      else { set(ex, 14, 'T'); set(ex + 1, 14, 'k'); set(ex, 15, 'k'); set(ex + 1, 15, 'k'); if (o.wide) { set(ex, 13, 'k'); set(ex + 1, 13, 'k'); } }
      if (o.sad) { const inn = ex < cx ? ex + 1 : ex, out = ex < cx ? ex - 1 : ex + 2; set(inn, 12, 'k'); set(out, 13, 'k'); } }
    set(6, 17, 'E'); set(7, 17, 'E'); set(17, 17, 'E'); set(18, 17, 'E');
    if (o.talk || o.wide) { set(12, 18, 'k'); set(13, 18, 'k'); set(12, 19, 'R'); set(13, 19, 'R'); }
    else if (o.happy) { set(10, 17, 'k'); set(11, 18, 'k'); set(12, 18, 'k'); set(13, 18, 'k'); set(14, 18, 'k'); set(15, 17, 'k'); set(12, 19, 'R'); set(13, 19, 'R'); }
    else if (o.sad) { set(11, 19, 'k'); set(12, 18, 'k'); set(13, 18, 'k'); set(14, 19, 'k'); }
    else { set(12, 18, 'k'); set(13, 18, 'k'); }
    /* el lazo rojo en la coronilla, o la corona de papel dorada con sus tres joyas de papel de colores */
    if (o.corona) { for (let x = 7; x <= 18; x++) { set(x, 6, 'y'); set(x, 5, 'Y'); set(x, 4, 'Y'); } for (const x of [7, 8, 11, 12, 13, 14, 17, 18]) set(x, 3, 'Y'); for (const x of [7, 12, 13, 18]) set(x, 2, 'Y'); set(9, 5, 'R'); set(12, 5, 'G'); set(13, 5, 'G'); set(16, 5, 'B'); }
    else { for (const s of [-1, 1]) { const bx = s < 0 ? 11 : 14; set(bx, 5, 'R'); set(bx + s, 4, 'R'); set(bx + s, 5, 'R'); set(bx + s, 6, 'r'); set(bx + s * 2, 3, 'R'); set(bx + s * 2, 4, 'R'); set(bx + s * 2, 5, 'R'); set(bx + s * 2, 6, 'R'); set(bx + s * 2, 7, 'r'); set(bx + s * 3, 4, 'R'); set(bx + s * 3, 5, 'r'); set(bx + s * 3, 6, 'r'); } set(12, 5, 'r'); set(13, 5, 'r'); set(12, 6, 'R'); set(13, 6, 'R'); }
    /* patitas */
    const lift = [o.legL ? 1 : 0, o.legR ? 1 : 0]; [[9, 0], [15, 1]].forEach(([x0, i]) => { for (let y = 23; y <= 26 - lift[i]; y++) { set(x0, y, 'j'); set(x0 + 1, y, 'j'); } });
    return gridOutline(g);
  },
};
Object.assign(ALTO, { rey: 15, pazNina: 38 });
/* EL REY, DE LEJOS. Con celdas de medio centímetro, el motor no puede dibujarlo a menos de 1 px por celda (32 px de alto), así que en un plano general
   saldría ocho veces más grande de lo que es, y su tamaño es el chiste. Cuando le toca menos de 1 px por celda, pxDraw (solo para 'rey') dibuja una
   versión reducida a la mitad, a la cuarta o a la octava parte (promedio de color por bloque + contorno), a 1 px por celda: de lejos es un punto con corona.
   Su sombra se encoge igual. (El motor ya redefine así pxDraw y pxBlit en 25_vertical.js.) */
const REY_MIP_RR = new Map();
function reyMipRR(f, L) { const key = L + JSON.stringify(f); let m = REY_MIP_RR.get(key); if (m) return m; const pal = ELENCO.rey.pal; let w, h, cel;
  if (L >= 4) {   /* a la cuarta y a la octava parte, a mano: corona, cara, capa y peana (y lo que cambia la silueta: la guinda, el pelo, la bufanda, el cetro) */
    const top = f.guinda ? (L === 4 ? ['.VVVV.', 'VVVVVV'] : ['VVV']) : f.sinCorona ? (L === 4 ? ['.hhhh.', 'hWWWWh'] : ['hhh']) : (L === 4 ? ['Y.YY.Y', 'yYRRYy'] : ['YYY']);
    const R = L === 4 ? [...top, 'WWWWWW', 'WkWWkW', f.bufanda ? 'FFFFFF' : 'AAnnAA', f.guinda ? 'SABBAP' : 'PABBAP', f.guinda ? 'PPBSPP' : 'PPBBPP', 'GGGGGg'] : [...top, 'WWW', f.bufanda ? 'FFF' : 'PBP', 'GGG'];
    w = R[0].length + (L === 4 ? 1 : 0); h = R.length; cel = R.map(r => (r + '.').slice(0, w).split('').map(ch => pal[ch] || null));
    if (L === 4) { const [y0, y1] = f.inerte ? [3, 6] : f.cetro ? [0, 5] : [2, 6]; for (let y = y0; y <= y1; y++) cel[y][6] = pal.Y; }
  } else {   /* a la mitad: el promedio de color de cada bloque de 2 × 2 (sin contar el contorno), contando desde abajo para que la peana caiga entera en su fila */
    const c = elencoCanvas('rey', f), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; w = Math.ceil(c.width / L); h = Math.ceil(c.height / L); cel = Array.from({ length: h }, () => Array(w).fill(null));
    for (let by = 0; by < h; by++) for (let bx = 0; bx < w; bx++) { let n = 0, r = 0, gg = 0, b = 0; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const sx = bx * L + x, sy = c.height - 2 - (by * L + y); if (sx >= c.width || sy < 0) continue; const k = (sy * c.width + sx) * 4; if (d[k + 3] < 128 || (d[k] === PXK[0] && d[k + 1] === PXK[1] && d[k + 2] === PXK[2])) continue; n++; r += d[k]; gg += d[k + 1]; b += d[k + 2]; }
      if (n >= L * L * .3) cel[h - 1 - by][bx] = [r / n, gg / n, b / n]; } }
  /* el contorno, y al lienzo (un píxel de margen a los lados y arriba) */
  m = document.createElement('canvas'); m.width = w + 2; m.height = h + 2; const g = m.getContext('2d'), im = g.createImageData(w + 2, h + 2), o = im.data, v = (x, y) => cel[y] && cel[y][x];
  for (let Y = 0; Y < h + 2; Y++) for (let X = 0; X < w + 2; X++) { const x = X - 1, y = Y - 1, c = v(x, y) || ((v(x + 1, y) || v(x - 1, y) || v(x, y + 1) || v(x, y - 1)) ? PXK : null); if (!c) continue; const q = (Y * (w + 2) + X) * 4; o[q] = c[0]; o[q + 1] = c[1]; o[q + 2] = c[2]; o[q + 3] = 255; }
  g.putImageData(im, 0, 0); m.foot = L === 2 ? 6.25 : L === 4 ? 3.5 : 2; REY_MIP_RR.set(key, m); return m; }
/* a qué reducción le toca dibujarse en (z, k): 1 (el cuadro entero), 2, 4 u 8 */
function reyNivelRR(z, k = 1) { const r = PS(z) * U * k; return r >= 1.5 ? 1 : r >= .75 ? 2 : r >= .375 ? 4 : 8; }
const pxDrawBaseRR = pxDraw, pxShadowBaseRR = pxShadow;
pxDraw = function (id, f, x, y, z, o = {}) { if (id === 'rey' && z - CAM.z >= 15) { const L = reyNivelRR(z, o.k); if (L > 1) { if (typeof vertOn === 'function' && vertOn() && !o.noVert) VERT.reg[id] = [x, y, z]; const [fx, fy] = pxFoot(x, y, z); pxBlit(reyMipRR(f, L), fx, fy + 1, 1, o); return; } } return pxDrawBaseRR(id, f, x, y, z, o); };
pxShadow = function (id, x, z, y = 0, o = {}) { if (id === 'rey' && z - CAM.z >= 15) { const L = reyNivelRR(z); if (L > 1) return pxShadowBaseRR(id, x, z, y, { ...o, w: (o.w ?? 14) / L }); } return pxShadowBaseRR(id, x, z, y, o); };
