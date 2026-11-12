/* =====================================================================
   SOLO PARA TUS VOTOS · LOS PERSONAJES NUEVOS (sufijo SV)
   · ELENCO.blas: el becario sin nombre, el de la flor del lunes. De la familia de los becarios, dibujado a media celda como la 48.
   · MOODS.copia: la voz de la Copia (plana, lenta, cuadrada, todas las letras a la misma altura).
   · copiaPlastSV: LA COPIA PLASTIFICADA (el sprite `copia` con gabardina, fedora y gafas dentro de su funda de plastificar).
   · copiaDesnudaSV: la Copia antes de la plastificadora (mate, con polvo de tóner; se agacha, se viste, anda tiesa).
   ===================================================================== */

/* =========================== BLAS =========================== */
/* Una caja de cartón algo más oscura y gastada que la de Lina (56 cm), con la esquina de arriba doblada, la diadema gris de los becarios con sus
   dos auriculares y su micro, UNA FLORECITA AMARILLA metida en la diadema, una corbata azul marino floja y torcida, y en el pecho una
   pegatina blanca de congreso: la franja azul de «HOLA, ME LLAMO» y, debajo, una línea en blanco. Ojos redondos de no enterarse del todo y
   cejas en acento circunflejo.
   Opciones de frame(o): `talk`, `blink`, `wide` (ojos de plato), `happy`, `sad`, `blush`, `nombre` (en la pegatina, a boli: «Blas»),
   `papeleta` (la papeleta en la mano, a la derecha del cuadro), `vaso` (un vaso de café, a la izquierda), `sinFlor`, `legL/legR` (andar),
   `espejo` (la pegatina al revés: pxDraw lo pone solo cuando el sprite se dibuja con `flip`, para que el nombre se lea siempre). */
ELENCO.blas = {
  nombre: 'Blas', rol: 'Becario de Sinergia sin nombre (el de la flor del lunes); se apunta a las elecciones por error. De «en blanco»: Blas', pelicula: 'Solo para tus votos',
  voz: { base: 277, paso: 1.03, onda: 'triangle' },
  pal: { K: PXK, C: [196, 154, 102], c: [164, 122, 76], d: [136, 98, 60], D: [98, 70, 48], A: [226, 206, 158], a: [202, 180, 132], S: [212, 174, 124], T: [255, 255, 255], k: [38, 34, 46], E: [240, 150, 136], e: [234, 112, 124], M: [168, 56, 70],
    h: [46, 46, 54], H: [92, 94, 106], m: [126, 130, 140], N: [42, 58, 122], n: [28, 38, 84], U: [84, 106, 178], W: [253, 252, 247], w: [206, 206, 214], X: [62, 104, 196], x: [44, 76, 152], i: [40, 56, 150],
    Y: [253, 216, 64], y: [228, 172, 40], O: [238, 138, 36], G: [98, 164, 86], j: [66, 60, 74], P: [248, 238, 208], p: [186, 176, 158], Q: [249, 247, 242], q: [208, 206, 208], B: [158, 106, 64], b: [92, 66, 48] },
  cell: 1.65, foot: 16, faceRect: [5, 2, 31, 28],
  frame(o = {}) {
    const W_ = 34, H_ = 37, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
    const pts = (L, c) => { for (const [x, y] of L) set(x, y, c); };
    const X0 = 5, X1 = 28, Y0 = 5, Y1 = 30, talk = !!o.talk;
    /* 1 · la caja: cartón gastado (roces claros, una mancha), las solapas de arriba y el canto derecho en sombra, y la cinta de embalar, que
       ya se despega por abajo */
    rect(X0, Y0, X1, Y1, 'C'); rect(X0, Y0, X1, Y0, 'c'); rect(X1, Y0, X1, Y1, 'c'); rect(X0, Y1, X1, Y1, 'c'); rect(X0 + 1, Y0 + 1, X1 - 1, Y0 + 1, 'A');
    rect(16, Y0, 16, Y1 - 6, 'A'); rect(17, Y0, 17, Y1 - 6, 'a'); pts([[15, Y1 - 5], [14, Y1 - 4]], 'a');
    pts([[7, 27], [8, 28], [8, 29], [9, 29], [24, 9], [25, 9], [26, 10], [6, 20], [6, 21]], 'c'); pts([[22, 8], [23, 8], [10, 24], [26, 19], [27, 19]], 'S'); pts([[11, 27], [12, 27], [11, 28]], 'd');
    /* la esquina de arriba (a la izquierda del cuadro), doblada hacia delante: falta el pico y se ve el triángulo de la solapa */
    pts([[5, 5], [6, 5], [7, 5], [8, 5], [5, 6], [6, 6], [7, 6], [5, 7], [6, 7], [5, 8]], '.'); pts([[8, 6], [7, 7], [8, 7], [6, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [8, 9]], 'S'); pts([[9, 6], [9, 7], [9, 8], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10]], 'd');
    /* 2 · la diadema gris de los becarios: el aro, los dos auriculares y el micro */
    rect(9, 3, 25, 3, 'H'); rect(7, 4, 27, 4, 'h'); pts([[28, 4], [29, 5], [29, 6], [6, 4], [5, 4], [4, 5], [4, 6]], 'h');
    rect(3, 7, 4, 12, 'h'); rect(3, 8, 3, 11, 'H'); rect(29, 7, 30, 12, 'h'); rect(30, 8, 30, 11, 'H');
    pts([[4, 13], [5, 14], [6, 15]], 'm'); pts([[7, 16], [7, 17]], 'k');
    /* 3 · los ojos: redondos (4 × 4), con su brillo; las cejas, en acento circunflejo */
    const EY = 11, OJO = o.blink ? ['....', '....', 'kkkk'] : o.wide ? ['.kk.', 'kTTk', 'kTkk', 'kTTk', '.kk.'] : o.happy ? ['.kk.', 'kTkk', 'kkkk', '.cc.'] : o.sad ? ['.kk.', 'kkkk', 'kTkk', '.kk.'] : ['.kk.', 'kTkk', 'kkkk', '.kk.'];
    const CEJA = o.blink ? [[0, -2], [1, -3], [2, -3], [3, -2]] : o.wide ? [[0, -4], [1, -5], [2, -5], [3, -4]] : o.sad ? [[0, -2], [1, -3], [2, -4], [3, -4]] : o.happy ? [[0, -3], [1, -4], [2, -4], [3, -3]] : [[-1, -2], [0, -3], [1, -4], [2, -4], [3, -3], [4, -2]];
    [9, 21].forEach((ex, i) => { const y0 = EY + 4 - OJO.length, esp = i === 1;
      OJO.forEach((row, j) => { for (let q = 0; q < 4; q++) { const ch = row[q]; if (ch !== '.') set(ex + q, y0 + j, ch); } });
      for (const [q, dy] of CEJA) set(esp ? ex + 3 - q : ex + q, EY + dy, 'D'); });
    /* 4 · las chapetas y la boca (pequeña, un poco abierta de no saber) */
    if (o.blush) { rect(6, 16, 8, 17, 'e'); rect(25, 16, 27, 17, 'e'); } else { rect(7, 16, 8, 16, 'E'); rect(25, 16, 26, 16, 'E'); }
    if (talk) { rect(15, 16, 18, 18, 'k'); rect(16, 17, 17, 18, 'M'); }
    else if (o.wide) rect(16, 16, 17, 18, 'k');
    else if (o.happy) pts([[13, 16], [14, 17], [15, 18], [16, 18], [17, 18], [18, 18], [19, 17], [20, 16]], 'k');
    else if (o.sad) pts([[14, 18], [15, 17], [16, 17], [17, 17], [18, 17], [19, 18]], 'k');
    else rect(15, 17, 17, 17, 'k');
    /* 5 · el cuello desabrochado y la corbata azul marino: el nudo flojo, caído hacia un lado, y la pala torcida */
    pts([[8, 19], [9, 20], [13, 19], [12, 19]], 'W'); rect(10, 20, 12, 21, 'N'); pts([[10, 20], [10, 21]], 'U'); pts([[12, 21]], 'n');
    for (let r = 0; r < 8; r++) { const x = 10 - Math.round(r * .4), w = r < 5 ? 2 : 3; rect(x, 22 + r, x + w, 22 + r, 'N'); set(x, 22 + r, 'U'); set(x + w, 22 + r, 'n'); }
    pts([[6, 29], [7, 29], [11, 29]], 'C');
    /* 6 · la pegatina: «HOLA, ME LLAMO» (la franja azul con sus letritas blancas) y, debajo, la línea en blanco… o «Blas», a boli.
       Con `espejo` va al revés, para que se lea al derecho cuando el sprite se dibuja volteado */
    { const PG = ['XWWWXWWXWWWWWXX', 'XXXXXXXXXXXXXXX', 'WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWW', 'WWWWWWWWWWWWWWW', 'wwwwwwwwwwwwwww'];
      const NOM = ['.ii..i.........', '.i.i.i......ii.', '.ii..i..ii.i...', '.i.i.i.i.i...i.', '.ii..i..ii.ii..'];
      PG.forEach((row, j) => { for (let q = 0; q < 15; q++) { let ch = row[o.espejo ? 14 - q : q]; if (o.nombre && j >= 2 && j <= 6) { const nm = NOM[j - 2][o.espejo ? 14 - q : q]; if (nm !== '.') ch = nm; } else if (!o.nombre && j === 5 && q > 1 && q < 13) ch = 'w'; set(13 + q, 20 + j, ch); } }); }
    /* 7 · las patitas (dos celdas de ancho y un zapato que asoma) */
    [[12, o.legL ? 2 : 0, -1], [20, o.legR ? 2 : 0, 1]].forEach(([x, up, s]) => { rect(x, Y1 + 1, x + 1, Y1 + 5 - up, 'j'); set(s < 0 ? x - 1 : x + 2, Y1 + 5 - up, 'j'); });
    /* 8 · la florecita amarilla, metida en la diadema */
    if (!o.sinFlor) { const FL = ['.YY.YY.', 'YYYYYYY', '.YOOYy.', 'YYOOYyy', 'YYyyyyy', '.yG.yy.'];
      FL.forEach((row, j) => { for (let q = 0; q < 7; q++) if (row[q] !== '.') set(23 + q, 1 + j, row[q]); }); }
    /* 9 · lo que lleva en la mano: la papeleta (a la derecha: una cartulina crema con la esquina cortada y sus cuatro casillas) y el vaso de café */
    if (o.papeleta) { rect(30, 15, 33, 23, 'P'); set(33, 15, '.'); pts([[31, 17], [31, 19], [31, 21]], 'p'); pts([[32, 17], [32, 19], [32, 21]], 'p'); set(31, 22, 'k'); rect(29, 23, 30, 24, 'C'); set(30, 24, 'c'); }
    if (o.vaso) { rect(0, 18, 3, 18, 'b'); rect(0, 19, 3, 23, 'Q'); rect(3, 19, 3, 23, 'q'); rect(0, 20, 3, 21, 'B'); set(0, 23, '.'); rect(3, 23, 4, 24, 'C'); set(4, 24, 'c'); }
    g.unshift(Array(W_).fill('.'));   /* 38 filas: con el alto y el ancho pares, a cualquier tamaño de becario le salen píxeles enteros */
    return gridOutline(g);
  },
};
Object.assign(ALTO, { blas: 56 });
/* BLAS, SIEMPRE DEL TAMAÑO DE UN BECARIO (lo mismo que la 48: ver `el-manana-nunca-muere/src/10_alba.js`). Sus celdas miden la mitad que las de
   un becario (3,3 cm), así que pxDraw lo dibuja a MEDIA CELDA DE BECARIO: si al becario le tocan cb px por celda, a él cb / 2.
   · cb par: píxeles enteros, por el camino de siempre. · cb impar: su cuadro ampliado una vez al vecino más cercano (en caché). · cb = 1 (muy
   lejos): una versión a la mitad (el color que más pesa en cada bloque de 2 × 2, con los ojos enteros, y su contorno).
   Además: (1) el nombre de la pegatina no puede salir del revés: dibujado con `flip`, su cuadro lleva la pegatina en espejo; (2) su sombra de
   contacto es la de un becario; (3) coronaTP da para él su coronilla de verdad y, como celda, la de un becario. Los tres envoltorios dejan pasar
   todo lo demás al de antes (el de la 48 incluido). */
const BLAS_MIP_SV = new Map(), BLAS_ESC_SV = new Map();
function blasMipSV(f) { const key = JSON.stringify(f); let m = BLAS_MIP_SV.get(key); if (m) return m;
  const c = elencoCanvas('blas', f), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w = Math.ceil(c.width / 2), h = Math.ceil(c.height / 2), cel = Array.from({ length: h }, () => Array(w).fill(null)), K = ELENCO.blas.pal.k;
  for (let by = 0; by < h; by++) for (let bx = 0; bx < w; bx++) { let n = 0, r = 0, gg = 0, b = 0, osc = 0; for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const sx = bx * 2 + x, sy = c.height - 2 - (by * 2 + y); if (sx >= c.width || sy < 0) continue; const q = (sy * c.width + sx) * 4; if (d[q + 3] < 128 || (d[q] === PXK[0] && d[q + 1] === PXK[1] && d[q + 2] === PXK[2])) continue; n++; r += d[q]; gg += d[q + 1]; b += d[q + 2]; if (d[q] === K[0] && d[q + 1] === K[1] && d[q + 2] === K[2]) osc++; }
    if (n >= 2) cel[h - 1 - by][bx] = osc >= 2 ? K : [r / n, gg / n, b / n]; }
  m = document.createElement('canvas'); m.width = w + 2; m.height = h + 2; const g = m.getContext('2d'), im = g.createImageData(w + 2, h + 2), o = im.data, v = (x, y) => cel[y] && cel[y][x];
  for (let Y = 0; Y < h + 2; Y++) for (let X = 0; X < w + 2; X++) { const x = X - 1, y = Y - 1, col = v(x, y) || ((v(x + 1, y) || v(x - 1, y) || v(x, y + 1) || v(x, y - 1)) ? PXK : null); if (!col) continue; const q = (Y * (w + 2) + X) * 4; o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = 255; }
  g.putImageData(im, 0, 0); m.foot = 8.75; BLAS_MIP_SV.set(key, m); return m; }
/* su cuadro a cb / 2 px por celda (cb impar ≥ 3), al vecino más cercano */
function blasEscalaSV(f, cb) { const key = cb + JSON.stringify(f); let m = BLAS_ESC_SV.get(key); if (m) return m; if (BLAS_ESC_SV.size > 70) BLAS_ESC_SV.clear();
  const c = elencoCanvas('blas', f); m = document.createElement('canvas'); m.width = c.width * cb / 2; m.height = c.height * cb / 2; const g = m.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, m.width, m.height);
  m.foot = (c.foot + .5) * cb / 2 - .5; BLAS_ESC_SV.set(key, m); return m; }
const pxDrawBaseSV = pxDraw, pxShadowBaseSV = pxShadow;
pxDraw = function (id, f, x, y, z, o = {}) { if (id !== 'blas' || z - CAM.z < 15) return pxDrawBaseSV(id, f, x, y, z, o);
  f = f || {}; if (o.flip && !f.espejo) f = { ...f, espejo: true };
  const cb = Math.max(1, Math.round(3.3 * (o.k ?? 1) * PS(z) * U)); if (cb % 2 === 0) return pxDrawBaseSV(id, f, x, y, z, o);
  if (typeof vertOn === 'function' && vertOn() && !o.noVert) VERT.reg[id] = [x, y, z];
  const [fx, fy] = pxFoot(x, y, z); if (cb === 1) pxBlit(blasMipSV(f), fx, fy + 1, 1, o); else pxBlit(blasEscalaSV(f, cb), fx, fy, 1, o.crop !== undefined ? { ...o, crop: o.crop * cb / 2 } : o); };
pxShadow = function (id, x, z, y = 0, o = {}) { return pxShadowBaseSV(id === 'blas' ? 'becario' : id, x, z, y, o); };
const coronaBaseSV = coronaTP;
coronaTP = function (id, f, x, y, z, o = {}) { if (id !== 'blas') return coronaBaseSV(id, f, x, y, z, o);
  const c = elencoCanvas('blas', f || {}), B = cajaTP(c), cb = Math.max(1, Math.round(3.3 * (o.k ?? 1) * PS(z) * U)), cell = cb / 2, [fx, fy] = pxFoot(x, y, z), lx = (B.l + B.r + 1) / 2 - ((c.foot ?? c.width / 2) + .5);
  return { x: fx + (o.flip ? -lx : lx) * cell, y: fy - (c.height - B.top) * cell, cell: cb, w: (B.r - B.l + 1) / 2, h: (c.height - B.top) / 2 }; };

/* =========================== LA VOZ DE LA COPIA =========================== */
/* Plana, lenta, grave y cuadrada: una máquina que lee. Un pitido por letra, todos iguales de largos… y todos a la misma altura: el ánimo lleva
   `plano: true` y dlgPrep (envuelto aquí) le quita a esas líneas la variación de tono por letra que tienen las demás voces. */
Object.assign(MOODS, { copia: { cps: 12, every: 1, pitch: .62, wave: 'square', vol: .03, dur: .066, plano: true } });
const dlgPrepBaseSV = dlgPrep;
dlgPrep = function (D) { const BL = [];
  for (const d of D) { const b = dlgPrepBaseSV([d]), M = MOODS[d.mood || 'normal']; if (M && M.plano) { const V = ELENCO[d.who] ? ELENCO[d.who].voz : { base: 440 }; for (const q of b) q.f = V.base * M.pitch; } for (const q of b) BL.push(q); }
  return BL; };

/* =========================== LA COPIA PLASTIFICADA =========================== */
/* El sprite `copia` (gris, con rayas de tóner: copiaCanvas) con gabardina, fedora y gafas de sol, METIDO EN UNA FUNDA DE PLASTIFICAR. De dentro afuera:
   la cartulina (un papel casi blanco del tamaño de la caja del sprite: sobre él la figura gris se lee a cualquier distancia, y es lo que hace
   que parezca una fotocopia), un margen de plástico transparente de 1,5 celdas (4 cm) con la línea del sellado, las cuatro esquinas redondeadas,
   un tinte frío muy leve, el canto blanco y una banda de brillo en diagonal que la recorre. Mide 21 × 22 celdas de Ramiro: 55 × 57 cm.
   COPIA_SV: M (el margen, en celdas), R (el radio de las esquinas), TAC (segundos entre dos «tacs» cuando la escena no da la fase), papel (la
   opacidad de la cartulina: 0 = sin papel, solo la figura dentro del plástico). */
const COPIA_SV = { M: 1.5, R: 2.3, TAC: .55, papel: .88, B: null, tmp: null, selloG: null, selloP: null };
/* la caja del sprite vestido (siempre la misma, lleve la cara que lleve: la funda no cambia de tamaño) */
function copiaCajaSV() { if (COPIA_SV.B) return COPIA_SV.B; const c = copiaCanvas({ spy: true, shades: true }), B = cajaTP(c);
  return COPIA_SV.B = { l: B.l, top: B.top, cw: B.r - B.l + 1, ch: c.height - B.top, wc: B.r - B.l + 1 + 2 * COPIA_SV.M, hc: c.height - B.top + 2 * COPIA_SV.M }; }
/* el cuadro de la Copia tal como queda en la cartulina: el mismo de copiaCanvas (gris, con sus rayas de tóner) con los claros bajados a gris medio,
   para que la figura se lea sobre el papel blanco y debajo del brillo. En caché */
const COPIA_TONER_SV = new Map();
function copiaTonerSV(f) { const key = JSON.stringify(f); let m = COPIA_TONER_SV.get(key); if (m) return m; if (COPIA_TONER_SV.size > 80) COPIA_TONER_SV.clear();
  const src = copiaCanvas(f, 0); m = mk(src.width, src.height); const g = m.getContext('2d'); g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, m.width, m.height), d = im.data;
  for (let q = 0; q < d.length; q += 4) { if (!d[q + 3]) continue; const l = d[q], v = l <= 70 ? l * .9 : 63 + (l - 70) * .62; d[q] = d[q + 1] = d[q + 2] = v; }
  g.putImageData(im, 0, 0); m.foot = src.foot; COPIA_TONER_SV.set(key, m); return m; }
/* EL SELLO QUE LLEVA ENCIMA desde que la compulsan: morado, con un cerco claro alrededor de cada trazo (el plástico brilla por debajo de la
   tinta), para que se lea sobre el gris de la figura. Dos lienzos, pintados una vez: el de cerca (`grande`: el tampón de la utilería electoral,
   tamponSV, con su renglón pequeño) y el de plano medio y general, solo con la palabra, en letras más gordas */
function copiaSelloSV(grande) { const key = grande ? 'selloG' : 'selloP'; if (COPIA_SV[key]) return COPIA_SV[key]; const COL = [118, 44, 190]; let S = null;
  if (grande && typeof tamponSV === 'function') { const c = tamponSV('COMPULSADA', 'morado', 520); if (c && c.width) S = c; }
  if (!S) { const w = 520, h = 160, r = mulberry32(4101); S = mk(w, h); const g = S.getContext('2d'); g.strokeStyle = g.fillStyle = cssc(COL, .96); g.lineJoin = 'round';
    g.lineWidth = 13; g.beginPath(); g.roundRect(9, 9, w - 18, h - 18, 16); g.stroke(); g.lineWidth = 3.5; g.beginPath(); g.roundRect(25, 25, w - 50, h - 50, 8); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '112px "Bebas Neue", sans-serif'; g.fillText('COMPULSADA', w / 2, h / 2 + 6, w - 74);
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 90; i++) { g.globalAlpha = .3 + r() * .4; g.beginPath(); g.arc(r() * w, r() * h, .8 + r() * r() * 5, 0, TAU); g.fill(); } }
  const pad = 12, c = mk(S.width + 2 * pad, S.height + 2 * pad), g = c.getContext('2d'), B = mk(S.width, S.height), gb = B.getContext('2d');
  gb.drawImage(S, 0, 0); gb.globalCompositeOperation = 'source-in'; gb.fillStyle = 'rgb(255,250,255)'; gb.fillRect(0, 0, S.width, S.height);
  g.globalAlpha = .55; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; g.drawImage(B, pad + Math.cos(an) * 7, pad + Math.sin(an) * 7); } for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; g.drawImage(B, pad + Math.cos(an) * 3.5, pad + Math.sin(an) * 3.5); }
  g.globalAlpha = 1; g.drawImage(S, pad, pad); g.drawImage(S, pad, pad); if (grande) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = cssc(COL, .35); g.fillRect(0, 0, c.width, c.height); }
  return COPIA_SV[key] = c; }
/* LA FUNDA Y LO QUE LLEVA DENTRO, en el contexto g, con el origen en el centro del canto de abajo y en px (cell = px por celda del sprite).
   c = el cuadro del sprite. o.flip, o.a, o.brillo (ver copiaPlastSV), o.sello, o.gotas, o.esquina, o.encima(g, w, h, cell): lo que la escena quiera
   pintar sobre el plástico (un reflejo), ya recortado a la funda y por debajo del brillo */
function copiaFundaSV(g, t, c, cell, o = {}) { const B = copiaCajaSV(), M = COPIA_SV.M, w = B.wc * cell, h = B.hc * cell, r = COPIA_SV.R * cell, A = o.a ?? 1, esq = clamp(o.esquina ?? 0) * 4.2 * cell;
  const camino = (d = 0) => { const x0 = -w / 2 + d, x1 = w / 2 - d, y0 = -h + d, y1 = -d, rr = Math.max(.5, r - d); g.beginPath(); g.moveTo(x0 + rr, y0);
    if (esq > 1) { g.lineTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); } else { g.lineTo(x1 - rr, y0); g.arcTo(x1, y0, x1, y0 + rr, rr); }
    g.lineTo(x1, y1 - rr); g.arcTo(x1, y1, x1 - rr, y1, rr); g.lineTo(x0 + rr, y1); g.arcTo(x0, y1, x0, y1 - rr, rr); g.lineTo(x0, y0 + rr); g.arcTo(x0, y0, x0 + rr, y0, rr); g.closePath(); };
  g.save(); g.globalAlpha = A; g.lineJoin = 'round'; g.lineCap = 'round';
  /* 1 · el plástico por detrás (lechoso, frío), la cartulina (el sprite) y el plástico por delante */
  camino(); g.fillStyle = 'rgba(214,230,248,.16)'; g.fill();
  if (COPIA_SV.papel > 0) { const d = (M - .45) * cell, rr = Math.max(1, .7 * cell); g.fillStyle = 'rgba(30,40,64,.22)'; g.beginPath(); g.roundRect(-w / 2 + d + .22 * cell, -h + d + .3 * cell, w - 2 * d, h - 2 * d, rr); g.fill();
    g.fillStyle = `rgba(238,241,244,${COPIA_SV.papel})`; g.beginPath(); g.roundRect(-w / 2 + d, -h + d, w - 2 * d, h - 2 * d, rr); g.fill(); }
  g.save(); g.imageSmoothingEnabled = false; if (o.flip) g.scale(-1, 1); g.drawImage(c, Math.round(-w / 2 + (M - B.l) * cell), Math.round(-h + (M - B.top) * cell), c.width * cell, c.height * cell); g.restore();
  g.save(); camino(); g.clip();
  g.fillStyle = 'rgba(186,218,246,.1)'; g.fillRect(-w / 2, -h, w, h);
  /* 2 · la línea del sellado: un filete claro a media celda del canto, con su sombra por dentro */
  { const lw = Math.max(1, .13 * cell), d = .62 * cell; camino(d + lw); g.strokeStyle = 'rgba(30,50,84,.2)'; g.lineWidth = lw; g.stroke(); camino(d); g.strokeStyle = 'rgba(255,255,255,.62)'; g.lineWidth = lw; g.stroke(); }
  /* 3 · el sello morado COMPULSADA, sobre el plástico, a la altura del pecho: llega grande y se asienta de golpe */
  { const se = clamp(o.sello ?? 0); if (se > 0) { const sw = B.wc * cell * .95, S = copiaSelloSV(sw > 300), e = clamp(se / .6), sc = 1 + 1.1 * (1 - e) * (1 - e), sh = sw * S.height / S.width;
      g.save(); g.translate(.1 * cell, -7.2 * cell); g.rotate(-.14); g.scale(sc, sc); g.globalAlpha = A * clamp(se * 4);
      /* debajo, el reflejo del plástico: una mancha clara con la forma del tampón */
      g.fillStyle = 'rgba(250,246,255,.42)'; g.beginPath(); g.roundRect(-sw * .47, -sh * .4, sw * .94, sh * .8, sh * .1); g.fill();
      g.imageSmoothingEnabled = true; g.drawImage(S, -sw / 2, -sh / 2, sw, sh); g.restore(); } }
  /* 4 · las gotas: se quedan redondas sobre el plástico y resbalan a tirones, sin mojar */
  { const go = clamp(o.gotas ?? 0); if (go > 0) { const N = 11; for (let i = 0; i < N; i++) { const al = clamp(go * (N + 1) - i); if (al <= 0) break; const h1 = hsh(i, 91.3), h2 = hsh(i, 47.7), h3 = hsh(i, 12.9), v = .05 + h2 * h2 * .22, tt = t * v + h3, tiron = Math.floor(tt * 6) / 6 + sm(clamp((tt * 6 % 1) * 2.2)) / 6, u = ((tiron % 1) + 1) % 1;
        const rr = Math.max(1, (.3 + h1 * .34) * cell), bx = (h1 * 2 - 1) * (w / 2 - 2 * cell) + Math.sin(u * 9 + i) * .25 * cell, by = -h + 1.2 * cell + u * (h - 1.6 * cell), fin = clamp((1 - u) * 14) * clamp(u * 12), est = 1 + v * 2.2;
        g.globalAlpha = A * al * fin; g.fillStyle = 'rgba(34,60,100,.34)'; g.beginPath(); g.ellipse(bx + rr * .12, by + rr * .2, rr, rr * est, 0, 0, TAU); g.fill();
        g.fillStyle = 'rgba(208,232,252,.78)'; g.beginPath(); g.ellipse(bx, by, rr * .9, rr * est * .92, 0, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(bx - rr * .32, by - rr * .36 * est, Math.max(.6, rr * .3), 0, TAU); g.fill(); } g.globalAlpha = A; } }
  if (o.encima) { g.save(); o.encima(g, w, h, cell); g.restore(); g.globalAlpha = A; }
  /* 5 · el brillo: dos reflejos fijos, muy suaves (siempre parece plástico) y la banda que la recorre en diagonal */
  { const ax = -w, ay = -h * 1.5, bx = w, by = h * .5, G = (p, an, al, p2, an2, al2) => { const gr = g.createLinearGradient(ax, ay, bx, by), q = v => clamp((v + .5) / 2, 0, 1); gr.addColorStop(q(p - an), 'rgba(255,255,255,0)'); gr.addColorStop(q(p), `rgba(255,255,255,${al})`); gr.addColorStop(q(p + an), 'rgba(255,255,255,0)');
      if (p2 !== undefined) { gr.addColorStop(q(p2 - an2), 'rgba(255,255,255,0)'); gr.addColorStop(q(p2), `rgba(255,255,255,${al2})`); gr.addColorStop(q(p2 + an2), 'rgba(255,255,255,0)'); } return gr; };
    g.fillStyle = G(.17, .06, .2, .29, .025, .14); g.fillRect(-w / 2, -h, w, h);
    let p = null; if (typeof o.brillo === 'number') p = lerp(-.3, 1.3, o.brillo); else if (o.brillo !== false) { const u = ((t / 4.4 + .15) % 1 + 1) % 1; if (u < .24) p = lerp(-.3, 1.3, u / .24); }
    if (p !== null && p > -.3 && p < 1.3) { g.fillStyle = G(p, .065, .56, p - .13, .025, .3); g.fillRect(-w / 2, -h, w, h); } }
  g.restore();
  /* 6 · el canto: un filo oscuro por fuera (para que se recorte sobre una pared clara) y el canto blanco; el destello de la esquina */
  { const lo = Math.max(1, .1 * cell), lb = Math.max(1, .2 * cell); camino(); g.strokeStyle = 'rgba(30,46,74,.6)'; g.lineWidth = lo; g.stroke(); camino(lo * .5 + lb * .5); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = lb; g.stroke();
    g.strokeStyle = 'rgba(24,36,60,.3)'; g.lineWidth = lo; g.beginPath(); g.arc(w / 2 - r, -r, r - lb * 1.6, .1, PI / 2 - .1); g.stroke();
    if (cell >= 3) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = lb * .8; g.beginPath(); g.arc(-w / 2 + r, -h + r, r - lb * 2.1, PI + .25, PI * 1.5 - .25); g.stroke(); }
    /* la esquina de arriba, levantada: el pico doblado hacia delante, con su sombra */
    if (esq > 1) { const x1 = w / 2, y0 = -h; g.fillStyle = 'rgba(20,30,50,.25)'; g.beginPath(); g.moveTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); g.lineTo(x1 - esq * .86, y0 + esq * 1.12); g.closePath(); g.fill();
      g.fillStyle = 'rgba(236,244,252,.9)'; g.strokeStyle = 'rgba(30,46,74,.6)'; g.lineWidth = lo; g.beginPath(); g.moveTo(x1 - esq, y0); g.lineTo(x1, y0 + esq); g.lineTo(x1 - esq * .92, y0 + esq * .92); g.closePath(); g.fill(); g.stroke(); } }
  g.restore(); return { w, h }; }
/* la fase del balanceo a partir de la lista de instantes de los «tacs» (SON_SV.tacsCop…): el número de tacs dados hasta t, con decimales (el
   primer «tac» cae en fase = 1: medio segundo antes ya está levantando la esquina). Sin lista, uno cada COPIA_SV.TAC segundos desde t0 */
function copiaFaseSV(t, tacs, t0 = 0) { const d = COPIA_SV.TAC; if (!tacs || !tacs.length) return Math.max(0, (t - t0) / d); if (t <= tacs[0] - d) return 0; if (t < tacs[0]) return (t - (tacs[0] - d)) / d;
  for (let i = 0; i < tacs.length - 1; i++) if (t < tacs[i + 1]) return i + 1 + (t - tacs[i]) / (tacs[i + 1] - tacs[i]); return tacs.length; }
/* cuánto ha avanzado a esa fase, en pasos (para mover la x a tirones, como un armario: avanza mientras gira sobre una esquina y se para en cada «tac») */
function copiaAvanceSV(fase) { const n = Math.floor(fase), u = fase - n; return n + sm(clamp((u - .12) / .76)); }
/* LA COPIA PLASTIFICADA en (x, z), mirando a la derecha (o.flip: a la izquierda). Es una cartulina rígida: no mueve las patas ni se dobla.
   o.f (opciones de cara: quack…; ya lleva spy y shades), o.flip, o.y (altura de lo que pisa), o.a, o.k, o.who ('copia': de quién es la boca y la marca
   de diálogo), o.zs (z de orden, si no vale z − .3), o.shadow (false: sin sombra)
   o.anda (0…1): se balancea de esquina a esquina, pivotando sobre las esquinas de abajo; o.fase = «tacs» dados hasta ahora, con decimales
     (copiaFaseSV(t, SON_SV.tacsCop)): en cada entero cae una esquina. Sin o.fase, un «tac» cada 0,55 s. La x la mueve la escena (copiaAvanceSV)
   o.tumba (0…1): cae de bruces, plana, girando sobre el canto de abajo hasta quedar tumbada a la altura o.y, con la cabeza hacia el fondo
     (o.tumbaDir: −1, hacia la cámara). Para tenderse sobre un mostrador: o.y = alto del mostrador y z = su borde de delante
   o.sello (0…1): el sello morado COMPULSADA, entrando de golpe · o.gotas (0…1): gotas que resbalan sin mojar · o.esquina (0…1): una esquina
   de arriba levantada · o.brillo: sin dar, el reflejo pasa solo cada 4,4 s; un número 0…1, la posición de la banda (de esquina a esquina);
   false, sin banda · o.encima(g, w, h, cell): pinta sobre el plástico (origen en el centro del canto de abajo, px)
   Devuelve { x, y, w, h, cx, cy, cell } (la caja de pie en pantalla, en px) y registra posMark(who). */
function copiaPlastSV(put_, t, x, z, o = {}) { const who = o.who ?? 'copia', y = o.y ?? 0, B = copiaCajaSV(), cell = pxCell('ramiro', z, o.k ?? 1), wp = B.wc * cell, hp = B.hc * cell, [fx0, fy0] = pxFoot(x, y, z), fx = Math.round(fx0), fy = Math.round(fy0);
  const R = { x: fx - wp / 2, y: fy - hp, w: wp, h: hp, cx: fx, cy: fy - hp / 2, cell }; if (z - CAM.z < 15) return R;
  const f = { spy: true, shades: true, quack: hablaTP(who, t), blink: ((t + 2.1) % 7.3) < .1, ...(o.f || {}), step: false, kick: false }, anda = clamp(o.anda ?? 0), tumba = clamp(o.tumba ?? 0), dir = o.tumbaDir ?? 1;
  put_(o.zs ?? z - .3, () => { const c = copiaTonerSV(f), s0 = PS(z) * U, wE = wp / s0, hE = hp / s0, th = PI / 2 * tumba * tumba, A = o.a ?? 1;
    /* la sombra: una raya bajo el canto (de pie) que se abre en un rectángulo cuando se tumba */
    if (o.shadow !== false) { const zf = z + dir * (hE * Math.sin(th) + 2.5), zn = z - dir * 2.5, P = poly3([[x - wE / 2 - 1, -y - .2, zn], [x + wE / 2 + 1, -y - .2, zn], [x + wE / 2 + 1, -y - .2, zf], [x - wE / 2 - 1, -y - .2, zf]]); if (P) { ctx.fillStyle = `rgba(22,22,36,${.3 * A})`; ctx.fill(P); } }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (tumba > .001) {   /* se abate sobre el canto de abajo: se pinta en un lienzo aparte y se pega por tiras (cada fila, a su profundidad) */
      const pad = 3, cw = Math.ceil(wp) + 2 * pad, ch = Math.ceil(hp) + 2 * pad; let C = COPIA_SV.tmp; if (!C || C.width < cw || C.height < ch) C = COPIA_SV.tmp = mk(Math.max(cw, C ? C.width : 0), Math.max(ch, C ? C.height : 0));
      const g = C.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch); g.translate(pad + wp / 2, pad + hp); copiaFundaSV(g, t, c, cell, { ...o, a: 1 }); g.setTransform(1, 0, 0, 1, 0, 0);
      const n = Math.max(10, Math.min(90, Math.ceil(hp / 3))), ct = Math.cos(th), st = Math.sin(th), fila = v => { const ly = v * hE, Z = z + dir * ly * st, p = toPx(PJ(x, -(y + ly * ct), Z)); return [p[0], p[1], PS(Z) * U / s0, Z]; };
      ctx.globalAlpha = A; ctx.imageSmoothingEnabled = true; let a = fila(-pad / hp);
      /* las tiras encajan en filas enteras de pantalla: ni se montan (el plástico es translúcido: se verían las juntas) ni dejan huecos */
      for (let i = 0; i < n; i++) { const v1 = i === n - 1 ? 1 + pad / hp : (i + 1) / n, b = fila(v1), v0 = i === 0 ? -pad / hp : i / n, ya = Math.round(a[1]), yb = Math.round(b[1]); if (ya !== yb && Math.min(a[3], b[3]) - CAM.z > 12) { const sy1 = pad + hp * (1 - v1), sy0 = pad + hp * (1 - v0), k = (a[2] + b[2]) / 2;
          ctx.drawImage(C, 0, sy1, cw, sy0 - sy1, (a[0] + b[0]) / 2 - cw * k / 2, yb, cw * k, ya - yb); } a = b; } }
    else { ctx.translate(fx, fy);
      if (anda > 0) { const fase = o.fase ?? t / COPIA_SV.TAC, n = Math.floor(fase), u = fase - n, s = (((n % 2) + 2) % 2) ? -1 : 1, sube = 1 - (2 * u - 1) * (2 * u - 1), ang = s * .15 * anda * sube;
        /* el golpe de la esquina que acaba de caer: tres rayitas */
        if (n >= 1 && u < .16 && fase !== n) { const e = u / .16, cx = s * wp / 2; ctx.strokeStyle = `rgba(30,30,44,${.55 * (1 - e) * anda * A})`; ctx.lineWidth = Math.max(1, .16 * cell); ctx.lineCap = 'round'; ctx.beginPath();
          for (const an of [-.5, -1.05, -1.6]) { const dx = Math.cos(an) * s, dy = Math.sin(an), r0 = (.9 + e * 1.4) * cell, r1 = (1.9 + e * 2.2) * cell; ctx.moveTo(cx + dx * r0, dy * r0 * .7); ctx.lineTo(cx + dx * r1, dy * r1 * .7); } ctx.stroke(); }
        ctx.translate(s * wp / 2, 0); ctx.rotate(ang); ctx.translate(-s * wp / 2, 0); }
      copiaFundaSV(ctx, t, c, cell, o); }
    ctx.restore(); T0();
    posMark(who, x, y, z, lerp(hE, 12, tumba * tumba)); });
  return R; }

/* =========================== LA COPIA SIN PLASTIFICAR =========================== */
/* el cuadro de la Copia mate, en una postura: ag = 0…4 (de pie → encogida: la cabeza baja y se adelanta, y a partir de 3 se sienta sobre las
   patas), y con la superficie cuarteada y el polvo de tóner seco (nivel 0…3). En caché */
const COPIA_POSE_SV = new Map();
function copiaPoseSV(f, ag = 0, nivel = 0) { const key = JSON.stringify(f) + '|' + ag + '|' + nivel; let m = COPIA_POSE_SV.get(key); if (m) return m; if (COPIA_POSE_SV.size > 160) COPIA_POSE_SV.clear();
  const src = copiaCanvas({ ...f, ...(ag >= 3 ? { feet: false } : ag === 2 ? { step: true } : {}) }, 0), dy = [0, 1, 2, 3, 4][ag], dx = [0, 0, 1, 1, 2][ag], CORTE = 12;
  m = mk(src.width + 2, src.height); const g = m.getContext('2d'); g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, CORTE, src.width, src.height - CORTE, 0, CORTE, src.width, src.height - CORTE); g.drawImage(src, 0, 0, src.width, CORTE, dx, dy, src.width, CORTE);
  if (nivel > 0) { const im = g.getImageData(0, 0, m.width, m.height), d = im.data, r = mulberry32(7717), W_ = m.width, H_ = m.height, osc = (x, y, k) => { if (x < 0 || y < 0 || x >= W_ || y >= H_) return; const q = (y * W_ + x) * 4; if (d[q + 3] < 200 || d[q] < 50) return; d[q] = d[q + 1] = d[q + 2] = d[q] * k; };
    /* las grietas: caminitos de un píxel que bajan en zigzag; y el polvo: motas más claras, mates */
    for (let i = 0; i < 3 + nivel * 3; i++) { let x = 2 + Math.floor(r() * (W_ - 5)), y = 7 + Math.floor(r() * (H_ - 12)); const len = 3 + Math.floor(r() * (2 + nivel)); for (let j = 0; j < len; j++) { osc(x, y, .5); if (r() < .6) y++; else x += r() < .5 ? -1 : 1; if (r() < .35) x += r() < .5 ? -1 : 1; } }
    for (let i = 0; i < 10 + nivel * 12; i++) { const x = Math.floor(r() * W_), y = Math.floor(r() * H_), q = (y * W_ + x) * 4; if (d[q + 3] < 200 || d[q] < 50) continue; const v = Math.min(240, d[q] * .6 + 96); d[q] = d[q + 1] = d[q + 2] = v; }
    g.putImageData(im, 0, 0); }
  m.foot = src.foot; COPIA_POSE_SV.set(key, m); return m; }
/* LA COPIA ANTES DE LA PLASTIFICADORA en (x, z): el sprite `copia` sin ropa, mate. o.f, o.flip, o.y, o.a, o.k, o.who
   o.agachada (0…1): encogida en el suelo, con la cabeza baja (1) → de pie (0), en cinco posturas
   o.polvo (0…1): la superficie cuarteada y polvo de tóner que se le cae
   o.viste (0…1): se pone, por este orden, la gabardina (.3), la fedora (.6) y las gafas (.9); cada prenda, con un gesto seco
   o.anda: anda como un pato, pero tieso (solo las patas)
   Devuelve { x, y, w, h, cx, cy, cell } (px) y registra posMark(who). */
function copiaDesnudaSV(put_, t, x, z, o = {}) { const who = o.who ?? 'copia', y = o.y ?? 0, cell = pxCell('ramiro', z, o.k ?? 1), [fx, fy] = pxFoot(x, y, z), ag = Math.round(clamp(o.agachada ?? 0) * 4), po = clamp(o.polvo ?? 0), vi = clamp(o.viste ?? 0);
  const filas = (ag >= 3 ? 19 : 21) - (vi >= .6 ? 2 : 6) - [0, 1, 2, 3, 4][ag], R = { x: fx - 9 * cell, y: fy - filas * cell, w: 18 * cell, h: filas * cell, cx: fx, cy: fy - filas * cell / 2, cell }; if (z - CAM.z < 15) return R;
  const f = { spy: vi >= .3, ...(vi >= .3 && vi < .6 ? { nohat: true } : {}), ...(vi >= .9 ? { shades: true } : {}), quack: hablaTP(who, t), blink: ((t + 2.1) % 6.1) < .1, ...(o.anda && ag === 0 ? { step: Math.floor(t / .24) % 2 === 1 } : {}), ...(o.f || {}) };
  let sq = 1; for (const th of [.3, .6, .9]) { const p = (vi - th) / .07; if (p > 0 && p < 1) sq = 1 + .08 * Math.sin(p * PI); }
  put_(o.zs ?? z - .3, () => { if (o.shadow !== false) pxShadow('ramiro', x, z, y); const c = copiaPoseSV(f, ag, Math.round(po * 3));
    pxBlit(c, fx, fy, cell, { flip: o.flip, a: o.a, sq });
    /* el polvo que se le cae: motas de un píxel de sprite */
    if (po > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.round(4 + po * 14), alto = c.height * cell;
      for (let i = 0; i < n; i++) { const u = ((t * (.55 + hsh(i, 5.1) * .5) + hsh(i, 9.7)) % 1 + 1) % 1, px = fx + Math.round((hsh(i, 3.3) - .5) * 15 + Math.sin(u * 5 + i) * .8) * cell, py = fy - alto * (.25 + hsh(i, 7.9) * .5) + u * u * alto * .7; if (py > fy) continue;
        ctx.fillStyle = `rgba(${hsh(i, 2.2) < .5 ? '54,54,62' : '120,120,128'},${.85 * (1 - u) * po * (o.a ?? 1)})`; ctx.fillRect(Math.round(px), Math.round(py), cell, cell); }
      ctx.restore(); T0(); }
    posMark(who, x, y, z, 46 - ag * 4); });
  return R; }
