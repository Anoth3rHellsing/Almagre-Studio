/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA 48 (que al final se llama ALBA) y la voz de la megafonía (sufijo MN)
   La becaria n.º 48 de Sinergia: de la familia de los becarios (una caja de cartón con corbata y diadema) pero dibujada al doble de
   detalle (34 × 38 celdas de 1,65 cm: media celda de becario), porque es el corazón del episodio. Un cartón algo más claro que el de
   Lina, un poco más baja (54 cm), la diadema lila con sus dos auriculares y un micro corto, corbata gris estrecha con su cuello
   blanco, y una CHAPA blanca con el «48» en el pecho. Ojos grandes y tímidos (3 × 4, con brillo), cejas finas que se le suben por
   dentro, chapetas pequeñas y una boca mínima.
   Opciones de frame(o): `talk` (abre la boca), `blink`, `wide` (ojos de plato y boquita en o), `happy` (sonrisa y el párpado de abajo
   subido), `sad` (cejas caídas, mira al suelo), `blush` (chapetas grandes), `tarjeta` (la tarjeta de fichar en la mano, a la derecha
   del cuadro), `vaso` (un vaso de café de máquina, a la izquierda del cuadro), `sinCorbata`, `sinChapa`, `lazo` (el lazo de papel
   amarillo y rosa, los colores del alba, hecho con un formulario: Alba), `legL/legR` (andar), `espejo` (la chapa con el número al
   revés: pxDraw lo pone solo cuando el sprite se dibuja con `flip`, para que el 48 se lea siempre).
   ===================================================================== */
Object.assign(MOODS, { megafonia: { cps: 14, every: 2, pitch: .7, wave: 'square', vol: .03, dur: .05 } });
ELENCO.b48 = {
  nombre: 'Alba (la becaria 48)', rol: 'Becaria n.º 48 de Sinergia; salió de Rejilla con Lina y vive en el Hotel Medialuna. Se pone nombre sola: Alba', pelicula: 'El mañana nunca muere',
  voz: { base: 311, paso: 1.04, onda: 'triangle' },
  pal: { K: PXK, C: [234, 204, 156], c: [200, 164, 114], d: [168, 130, 86], D: [116, 84, 60], A: [250, 240, 212], a: [228, 212, 176], T: [255, 255, 255], k: [38, 34, 46], E: [247, 168, 156], e: [238, 118, 132], M: [168, 56, 70],
    L: [176, 138, 224], l: [124, 92, 176], H: [216, 192, 248], m: [132, 136, 150], R: [134, 138, 152], r: [94, 98, 114], S: [170, 174, 188], W: [253, 251, 246], w: [204, 200, 208], n: [52, 42, 78], j: [72, 64, 80],
    P: [248, 238, 208], p: [186, 176, 158], V: [150, 96, 200], Q: [249, 247, 242], q: [208, 206, 208], B: [158, 106, 64], b: [92, 66, 48],
    Y: [252, 216, 112], y: [224, 172, 70], F: [247, 152, 176], f: [212, 104, 136], G: [252, 248, 234], g: [176, 176, 184] },
  cell: 1.65, foot: 16, faceRect: [6, 2, 28, 22],
  frame(o = {}) {
    const W_ = 34, H_ = 37, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
    const pts = (L, c) => { for (const [x, y] of L) set(x, y, c); };
    const X0 = 5, X1 = 28, Y0 = 6, Y1 = 30, talk = !!o.talk;
    /* 1 · la caja: cartón claro, las solapas de arriba y el canto de la derecha en sombra, la cinta de embalar por el centro */
    rect(X0, Y0, X1, Y1, 'C'); rect(X0, Y0, X1, Y0, 'c'); rect(X1, Y0, X1, Y1, 'c'); rect(X0, Y1, X1, Y1, 'c'); rect(X0 + 1, Y0 + 1, X1 - 1, Y0 + 1, 'A');
    rect(16, Y0, 16, Y1, 'A'); rect(17, Y0, 17, Y1, 'a'); pts([[7, 26], [8, 27], [8, 28]], 'c');
    /* 2 · la diadema lila: el aro por encima, los dos auriculares y el micro corto delante de la mejilla */
    rect(8, 4, 25, 4, 'H'); rect(6, 5, 27, 5, 'L'); pts([[5, 5], [28, 5], [4, 6], [4, 7], [29, 6], [29, 7]], 'L');
    rect(3, 8, 4, 13, 'L'); rect(3, 9, 3, 12, 'l'); rect(29, 8, 30, 13, 'L'); rect(30, 9, 30, 12, 'l'); pts([[4, 8], [29, 8]], 'H');
    pts([[4, 14], [5, 15], [6, 16]], 'm'); pts([[7, 17], [7, 18]], 'k');
    /* 3 · los ojos: grandes (3 × 4), con brillo; el gesto cambia el párpado, las cejas y adónde mira */
    const EY = 12, OJO = o.blink ? ['k...', '.kkk'] : o.wide ? ['.kk.', 'kTTk', 'kTTk', 'kkkk', 'kkkk', '.kk.'] : o.happy ? ['.kk.', 'kTkk', 'kTkk', 'kkkk', '.dd.'] : o.sad ? ['.kk.', 'kkkk', 'kkkk', 'kTkk', '.kk.'] : ['.kk.', 'kTkk', 'kTkk', 'kkkk', '.kk.'];
    const CEJA = o.blink ? [] : o.wide ? [[0, -3], [1, -4], [2, -4], [3, -4]] : o.sad ? [[-1, -1], [0, -2], [1, -2], [2, -3], [3, -3]] : o.happy ? [[0, -2], [1, -3], [2, -3], [3, -2]] : [[0, -2], [1, -2], [2, -3], [3, -3]];
    const conBrillo = OJO.some(r => r.includes('T'));
    [9, 21].forEach((ex, i) => { const y0 = EY + 5 - OJO.length, esp = i === 1;   /* el ojo derecho es el espejo del izquierdo; el brillo, no: cae del mismo lado en los dos */
      OJO.forEach((row, j) => { for (let k = 0; k < 4; k++) { const ch = row[esp && !conBrillo ? 3 - k : k]; if (ch !== '.') set(ex + k, y0 + j, ch); } });
      for (const [k, dy] of CEJA) set(esp ? ex + 3 - k : ex + k, EY + dy, o.sad || o.wide ? 'D' : 'd'); });
    /* 4 · las chapetas y la boca (mínima; cuando habla se abre) */
    if (o.blush) { rect(7, 18, 9, 19, 'e'); rect(24, 18, 26, 19, 'e'); pts([[8, 17], [25, 17]], 'E'); } else { rect(7, 18, 8, 18, 'E'); rect(25, 18, 26, 18, 'E'); }
    if (talk) { rect(16, 19, 17, 20, 'k'); rect(16, 20, 17, 20, 'M'); if (o.happy) pts([[15, 19], [18, 19]], 'k'); }
    else if (o.wide) rect(16, 19, 17, 20, 'k');
    else if (o.happy) pts([[14, 19], [15, 20], [16, 20], [17, 20], [18, 20], [19, 19]], 'k');
    else if (o.sad) pts([[15, 20], [16, 19], [17, 19], [18, 20]], 'k');
    else rect(16, 19, 17, 19, 'k');
    /* 5 · el cuello blanco y la corbata gris estrecha */
    if (!o.sinCorbata) { pts([[14, 21], [15, 22], [19, 21], [18, 22]], 'W'); rect(16, 22, 17, 22, 'r'); rect(16, 23, 16, 28, 'S'); rect(17, 23, 17, 28, 'R'); rect(15, 26, 15, 28, 'S'); rect(18, 26, 18, 28, 'r'); rect(16, 29, 17, 29, 'r'); }
    /* 6 · la chapa: una pastilla blanca con el 48 (con `espejo`, al revés, para que se lea bien cuando el sprite se dibuja volteado) */
    if (!o.sinChapa) { const CH = ['.WWWWWWW.', 'WnWnWnnnW', 'WnWnWnWnW', 'WnnnWnnnW', 'WWWnWnWnW', 'WWWnWnnnW', '.wwwwwww.'];
      CH.forEach((row, j) => { for (let i = 0; i < 9; i++) { const ch = row[o.espejo ? 8 - i : i]; if (ch !== '.') set(19 + i, 23 + j, ch); } }); }
    /* 7 · las patitas (dos celdas de ancho y un zapato que asoma) */
    [[12, o.legL ? 2 : 0, -1], [20, o.legR ? 2 : 0, 1]].forEach(([x, up, s]) => { rect(x, Y1 + 1, x + 1, Y1 + 5 - up, 'j'); set(s < 0 ? x - 1 : x + 2, Y1 + 5 - up, 'j'); });
    /* 8 · el lazo de papel (Alba): dos lazadas, una amarilla y una rosa, con el nudo blanco y un renglón del formulario */
    if (o.lazo) { const LZ = ['YY.........FF', 'YYYY.....FFFF', 'YYYYYGGGFFFFF', 'YYyyYGGGFffFF', 'Yyy..G.G..ffF'];
      LZ.forEach((row, j) => { for (let i = 0; i < 13; i++) if (row[i] !== '.') set(4 + i, 1 + j, row[i]); }); }
    /* 9 · lo que lleva en la mano: la tarjeta de fichar (a la derecha) y el vaso de café (a la izquierda) */
    if (o.tarjeta) { rect(30, 17, 33, 24, 'P'); rect(31, 18, 32, 18, 'p'); pts([[31, 20], [32, 20], [31, 22]], 'p'); set(32, 22, 'V'); rect(29, 24, 30, 25, 'C'); set(30, 25, 'c'); }
    if (o.vaso) { rect(0, 19, 3, 19, 'b'); rect(0, 20, 3, 24, 'Q'); rect(3, 20, 3, 24, 'q'); rect(0, 21, 3, 22, 'B'); set(0, 24, '.'); rect(3, 24, 4, 25, 'C'); set(4, 25, 'c'); }
    g.unshift(Array(W_).fill('.'));   /* 38 filas: con el alto y el ancho pares, a cualquier tamaño de becario le salen píxeles enteros */
    return gridOutline(g);
  },
};
Object.assign(ALTO, { b48: 54 });
/* LA 48, SIEMPRE DEL TAMAÑO DE UN BECARIO. Sus celdas miden la mitad que las de Lina y los becarios (3,3 cm). Si el motor redondeara su celda por su
   cuenta, al lado de Lina saldría unas veces un tercio más grande y otras un tercio más pequeña (a 1,4 px por celda le toca 1; a Lina, a 2,8, le
   tocan 3). Así que pxDraw la dibuja siempre a MEDIA CELDA DE BECARIO: si al becario le tocan cb px por celda, a ella cb / 2.
   · cb par: píxeles enteros, por el camino de siempre. · cb impar (1,5, 2,5… px por celda): su cuadro ampliado una vez al vecino más cercano (en
   caché; las celdas salen de 1 y 2 px alternas y no se nota). · cb = 1 (muy lejos): una versión a la mitad (el color que más pesa en cada bloque de
   2 × 2, con los ojos enteros, y su contorno), como hace el Rey.
   Además: (1) el 48 de la chapa no puede salir del revés: dibujada con `flip`, su cuadro lleva la chapa en espejo; (2) su sombra de contacto es la
   de un becario; (3) coronaTP (de quien cuelgan signoTP, lagrimaTP y los disfraces) da para ella su coronilla de verdad y, como celda, la de un becario
   (con el ancho y el alto en esas celdas): así un «!» sobre la 48 sale del mismo tamaño y a la misma altura que sobre Lina. */
const B48_MIP_MN = new Map(), B48_ESC_MN = new Map();
function b48MipMN(f) { const key = JSON.stringify(f); let m = B48_MIP_MN.get(key); if (m) return m;
  const c = elencoCanvas('b48', f), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w = Math.ceil(c.width / 2), h = Math.ceil(c.height / 2), cel = Array.from({ length: h }, () => Array(w).fill(null)), K = ELENCO.b48.pal.k;
  for (let by = 0; by < h; by++) for (let bx = 0; bx < w; bx++) { let n = 0, r = 0, gg = 0, b = 0, osc = 0; for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const sx = bx * 2 + x, sy = c.height - 2 - (by * 2 + y); if (sx >= c.width || sy < 0) continue; const q = (sy * c.width + sx) * 4; if (d[q + 3] < 128 || (d[q] === PXK[0] && d[q + 1] === PXK[1] && d[q + 2] === PXK[2])) continue; n++; r += d[q]; gg += d[q + 1]; b += d[q + 2]; if (d[q] === K[0] && d[q + 1] === K[1] && d[q + 2] === K[2]) osc++; }
    if (n >= 2) cel[h - 1 - by][bx] = osc >= 2 ? K : [r / n, gg / n, b / n]; }
  m = document.createElement('canvas'); m.width = w + 2; m.height = h + 2; const g = m.getContext('2d'), im = g.createImageData(w + 2, h + 2), o = im.data, v = (x, y) => cel[y] && cel[y][x];
  for (let Y = 0; Y < h + 2; Y++) for (let X = 0; X < w + 2; X++) { const x = X - 1, y = Y - 1, col = v(x, y) || ((v(x + 1, y) || v(x - 1, y) || v(x, y + 1) || v(x, y - 1)) ? PXK : null); if (!col) continue; const q = (Y * (w + 2) + X) * 4; o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = 255; }
  g.putImageData(im, 0, 0); m.foot = 8.75; B48_MIP_MN.set(key, m); return m; }
/* su cuadro a cb / 2 px por celda (cb impar ≥ 3), al vecino más cercano */
function b48EscalaMN(f, cb) { const key = cb + JSON.stringify(f); let m = B48_ESC_MN.get(key); if (m) return m; if (B48_ESC_MN.size > 70) B48_ESC_MN.clear();
  const c = elencoCanvas('b48', f); m = document.createElement('canvas'); m.width = c.width * cb / 2; m.height = c.height * cb / 2; const g = m.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, m.width, m.height);
  m.foot = (c.foot + .5) * cb / 2 - .5; B48_ESC_MN.set(key, m); return m; }
const pxDrawBaseMN = pxDraw, pxShadowBaseMN = pxShadow;
pxDraw = function (id, f, x, y, z, o = {}) { if (id !== 'b48' || z - CAM.z < 15) return pxDrawBaseMN(id, f, x, y, z, o);
  f = f || {}; if (o.flip && !f.espejo) f = { ...f, espejo: true };
  const cb = Math.max(1, Math.round(3.3 * (o.k ?? 1) * PS(z) * U)); if (cb % 2 === 0) return pxDrawBaseMN(id, f, x, y, z, o);
  if (typeof vertOn === 'function' && vertOn() && !o.noVert) VERT.reg[id] = [x, y, z];
  const [fx, fy] = pxFoot(x, y, z); if (cb === 1) pxBlit(b48MipMN(f), fx, fy + 1, 1, o); else pxBlit(b48EscalaMN(f, cb), fx, fy, 1, o.crop !== undefined ? { ...o, crop: o.crop * cb / 2 } : o); };
pxShadow = function (id, x, z, y = 0, o = {}) { return pxShadowBaseMN(id === 'b48' ? 'becario' : id, x, z, y, o); };
const coronaBaseMN = coronaTP;
coronaTP = function (id, f, x, y, z, o = {}) { if (id !== 'b48') return coronaBaseMN(id, f, x, y, z, o);
  const c = elencoCanvas('b48', f || {}), B = cajaTP(c), cb = Math.max(1, Math.round(3.3 * (o.k ?? 1) * PS(z) * U)), cell = cb / 2, [fx, fy] = pxFoot(x, y, z), lx = (B.l + B.r + 1) / 2 - ((c.foot ?? c.width / 2) + .5);
  return { x: fx + (o.flip ? -lx : lx) * cell, y: fy - (c.height - B.top) * cell, cell: cb, w: (B.r - B.l + 1) / 2, h: (c.height - B.top) / 2 }; };
