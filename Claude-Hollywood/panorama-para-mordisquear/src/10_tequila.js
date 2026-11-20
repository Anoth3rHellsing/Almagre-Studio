/* =====================================================================
   PANORAMA PARA MORDISQUEAR · TEQUILA, EL CONEJO, Y LO NUEVO DE RAMIRO (agente A · prefijos teq…MQ, TEQ_MQ)
   · ELENCO.tequila: el sprite nuevo. Un conejo CABEZA DE LEÓN (el conejo de verdad de un amigo del director): cuerpo bajo y redondo de pelo
     largo, CANELA en el lomo y CREMA en los costados, ahumado en gris por abajo; OREJAS CORTAS, CAÍDAS HACIA ATRÁS Y AHUMADAS EN GRIS OSCURO;
     la cara y el hocico ahumados; y UNA MELENA BLANCA-CREMA ENORME alrededor de la cabeza que le cae por el pecho hasta el suelo y le tapa
     medio ojo (como el ala de una fedora: el detective de la serie es él). Media celda de Ramiro (1,3 cm por píxel), como Blas y la 48.
     Su voz: grave, triangular, lenta, casi en una sola nota (narrador de cine negro); su retrato, la cara con la melena.
   · tequilaMQ(put_, t, f, x, z, o): Tequila en el mundo, con sus gestos y lo que lleva (ver la firma más abajo).
   · ramiroMQ(put_, t, x, z, o): Ramiro (ramiroCV) más lo de este episodio: en el banco, dormido al sol, de guardia con un ojo, escondido tras la
     papelera, en el taburete del bar, comiendo de la tartera, con un vaso.
   Lo de otros módulos (maletaMQ, escaleraMQ, brochaMQ, vasoBarMQ, trapoMQ, tarteraMQ de H; becZzzMT) se llama con guarda y tiene reserva.
   Todo es función de t. Lo que se pinta una vez vive en TEQ_MQ (cachés con tope).
   ===================================================================== */
const TEQ_MQ = { CM: 1.3, W: 46, H: 46, FOOT: 22, SUELO: 44, esc: new Map(), sup: new Map(),
  /* LAS POSTURAS (en celdas, respecto al pie FOOT y a la fila del suelo SUELO; y hacia abajo). body: [dx, dy, rx, ry, exponente] (el pan del
     cuerpo, una superelipse) · cara: [dx, dy] (el centro de la cara) · R: el radio de la melena · bib: [dx, dy, rx, ry] (la melena que cae por el
     pecho) · pies: [[dx, ancho, alto, levanta], …] (lo que asoma de las patas) · cola: [dx, dy] */
  POSES: {
    pie: { body: [3, -11, 11.5, 10, 2.5], cara: [-9, -16.5], R: 9.5, bib: [-9, -7.5, 8, 6.2], pies: [[-13, 3, 2, 0], [-7, 3, 2, 0], [7, 7, 2, 0]], cola: [14, -12] },
    pan: { body: [3, -10, 12, 10.5, 2.9], cara: [-9, -15], R: 9.5, bib: [-9, -6, 8.5, 6.5], pies: [], cola: [14.5, -11] },
    estira: { body: [3, -13, 13.5, 8.2, 2.3], cara: [-12, -17], R: 9, bib: [-11.5, -11, 7, 4.6], pies: [[-19, 3, 2, 1], [14, 6, 2, 3]], cola: [16, -15], orejas: -.5 },
    recoge: { body: [2, -11.5, 10, 11, 2.4], cara: [-8, -17.5], R: 9.5, bib: [-8, -8, 8, 6.5], pies: [[-11, 3, 2, 0], [-3, 7, 2, 0]], cola: [11.5, -14] },
    erguido: { body: [0, -11, 8.5, 11, 2.2], cara: [-1, -26.5], R: 9, bib: [-1, -17, 7.5, 6.5], pies: [[-8, 6, 2, 0], [2, 4, 2, 0]], cola: null },
  },
  /* las orejas (respecto al centro de la cara): base y punta de la cercana (n) y la lejana (f) en cinco alturas, de −1 (bajas, de vergüenza) a 1 */
  OREJAS: { base: { n: [1.5, -7], f: [-1.5, -8] }, q: [-1, -.5, 0, .5, 1],
    n: [[5.5, 4.5], [9, 3], [10, .5], [8, -10], [5, -15]], f: [[-7.5, 3.5], [7, -5], [9.5, -8], [4, -14], [0, -16]] },
  /* LA PALETA: crema y canela, ahumado, la melena; y la versión mojada (más oscura y más saturada: el pelo pegado) */
  PAL: { K: PXK, T: [255, 255, 255], k: [30, 24, 30], M: [243, 236, 223], m: [214, 201, 186], w: [253, 250, 242], q: [186, 177, 172],
    N: [208, 160, 124], n: [182, 134, 100], O: [228, 192, 156], C: [235, 219, 198], c: [210, 192, 170], G: [140, 130, 133], g: [110, 102, 108],
    F: [198, 180, 164], f: [168, 152, 140], S: [132, 120, 120], s: [84, 76, 82], P: [204, 150, 154], r: [128, 60, 70], E: [238, 150, 150],
    D: [86, 80, 88], d: [124, 116, 122], e: [156, 132, 134], A: [32, 30, 36], a: [70, 66, 76], W: [238, 236, 230], b: [176, 214, 250] },
  MOJA: { M: '1', m: '2', w: '3', q: '4', N: '5', n: '6', O: '7', C: '8', c: '9', G: '0', g: '!', F: '@', f: '#', S: '$', D: '^', d: '&', e: '*' },
  PALM: { 1: [214, 205, 190], 2: [176, 166, 154], 3: [236, 232, 222], 4: [160, 152, 148], 5: [170, 112, 70], 6: [140, 92, 60], 7: [192, 140, 96],
    8: [198, 180, 154], 9: [170, 152, 128], 0: [104, 94, 92], '!': [80, 72, 74], '@': [148, 132, 122], '#': [122, 110, 104], $: [92, 84, 88], '^': [60, 56, 64], '&': [88, 82, 90], '*': [120, 102, 106] } };

/* =========================== EL SPRITE =========================== */
/* la cuadrícula de un cuadro. o: pose ('pie' | 'pan' | 'estira' | 'recoge' | 'erguido'), las caras (tq —la de siempre, medio párpado—, blink,
   happy, sad, wide, blush, talk), orejas (−1…1, en cinco alturas), boca (0 cerrada, 1 abierta: mordisquea), nariz (0/1: el tic del hocico),
   carrillos (0, 1 izquierdo, 2 derecho, 3 los dos), baja (la cabeza, una celda abajo: al mordisquear), mojado, delantal */
function teqRejillaMQ(o = {}) {
  const T = TEQ_MQ, W_ = T.W, H_ = T.H, FX = T.FOOT, GY = T.SUELO, g = gridBlank(W_, H_), moj = !!o.mojado, pose = T.POSES[o.pose] ? o.pose : 'pie', P = T.POSES[pose];
  const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y <= GY && g[y] && g[y][x] !== undefined) g[y][x] = c; };
  const get = (x, y) => (g[y] && g[y][x]) || '.';
  const baja = o.baja ? 1 : 0, fcx = FX + P.cara[0] - baja * .6, fcy = GY + P.cara[1] + baja, mx = fcx + 1, my = fcy - .5 - (moj ? -1 : 0);
  const R = P.R * (moj ? .8 : 1);
  /* 1 · EL CUERPO: un pan de pelo largo. Canela arriba, crema en el costado, ahumado por abajo y hacia la grupa; mechones en diagonal hacia atrás */
  { const [dx, dy, rx0, ry0, ex] = P.body, bx = FX + dx, by = GY + dy + (moj ? .6 : 0), rx = rx0 - (moj ? .4 : 0), ry = ry0 - (moj ? .6 : 0), top = by - ry;
    for (let y = Math.floor(top) - 1; y <= GY; y++) for (let x = Math.floor(bx - rx) - 1; x <= Math.ceil(bx + rx) + 1; x++) {
      const u = Math.abs(x - bx) / rx, v = Math.abs(y - by) / ry, d = Math.pow(u, ex) + Math.pow(v, ex), borde = hsh(x * 1.7, y * 2.3);
      if (d > 1 + (y < by ? .14 : 0) * (borde < .35 ? 1 : 0) * (moj ? 0 : 1)) continue;   /* el canto, con mechones sueltos arriba */
      const h = (y - top) / (2 * ry), st = hsh(Math.floor(x + y * .55 + (moj ? 0 : Math.sin(y * .8) * .6)), 3.1), atras = (x - bx) / rx;
      let c;
      const ck = (x + y) % 2 === 0, mez = (e, a, b) => (e > .66 || (e > .33 && ck)) ? b : a;
      const can = st < .2 ? 'n' : st > .84 ? 'O' : 'N', cre = st < .26 ? 'c' : 'C', hum = st < .35 ? 'g' : 'G', gris = h - .74 + atras * .16;
      if (h < .38) c = can; else if (h < .52) c = mez((h - .38) / .14, can, cre); else c = atras > -.3 && gris > 0 ? mez(gris / .1, cre, hum) : cre;
      if (y >= GY - 1 && hsh(x, 9.7) < .45 && atras > -.6) c = 'C';
      set(x, y, c); }
    /* la cola: una borla blanca en la grupa */
    if (P.cola) { const [cx, cy] = [FX + P.cola[0], GY + P.cola[1]]; for (const [i, j, c] of [[0, 0, 'M'], [1, 0, 'w'], [0, 1, 'm'], [1, 1, 'M'], [1, -1, 'M'], [2, 0, 'm']]) set(cx + i, cy + j, moj ? '2' : c); } }
  /* 2 · LAS PATAS que asoman bajo el pelo: crema, con una raya de dedos */
  for (const [dx, w, hh, lv] of P.pies) for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const x = FX + dx + i, y = GY - lv - j; set(x, y, j === 0 && i % 2 === 1 && w <= 3 ? 'c' : j === 0 && i === w - 1 ? 'c' : 'C'); }
  /* 3 · LAS OREJAS: cortas, ahumadas en gris oscuro, con el canto de arriba más claro; la lejana va detrás de la melena */
  const qO = clamp(o.orejas != null ? +o.orejas : (P.orejas ?? 0) - (o.sad || o.blush ? .5 : 0) - (moj ? .5 : 0), -1, 1), OQ = T.OREJAS, oreja = lado => {
    const Lq = OQ.q, L = OQ[lado]; let i = 0; while (i < Lq.length - 2 && qO > Lq[i + 1]) i++; const e = (qO - Lq[i]) / (Lq[i + 1] - Lq[i]), tip = [lerp(L[i][0], L[i + 1][0], e), lerp(L[i][1], L[i + 1][1], e)];
    const sombra = [], b = OQ.base[lado], x0 = fcx + b[0], y0 = fcy + b[1], x1 = fcx + tip[0], y1 = fcy + tip[1], len = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
    for (let y = Math.floor(Math.min(y0, y1)) - 3; y <= Math.ceil(Math.max(y0, y1)) + 3; y++) for (let x = Math.floor(Math.min(x0, x1)) - 3; x <= Math.ceil(Math.max(x0, x1)) + 3; x++) {
      const s = clamp(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / (len * len)), px = x0 + (x1 - x0) * s, py = y0 + (y1 - y0) * s, dd = Math.hypot(x - px, y - py), r = (1.5 + 1.05 * Math.sin(PI * clamp(s * .92 + .08))) * (s > .93 ? .7 : 1);
      const lado2 = (x - px) * nx + (y - py) * ny; if (dd > r) { if (dd <= r + .95 && lado2 > .3 && s > .18 && s < .97 && !'Dde'.includes(get(x, y))) sombra.push([x, y]); continue; }
      set(x, y, s > .82 ? 'D' : lado2 < -.6 ? 'd' : lado2 > .7 && s > .2 && s < .7 ? 'e' : 'D'); }
    /* el canto de abajo, en sombra: la oreja se despega de la melena */
    if (lado === 'n') for (const [x, y] of sombra) if (!'Dde.'.includes(get(x, y))) set(x, y, 'K');
    return [x1, y1]; };
  const orejaF = qO > -.75 ? oreja('f') : null;
  /* 4 · LA MELENA: un círculo de pelo largo, a mechones radiales, con las puntas sueltas; mojada, pegada y colgando */
  for (let y = Math.floor(my - R) - 3; y <= Math.ceil(my + R) + 3; y++) for (let x = Math.floor(mx - R) - 3; x <= Math.ceil(mx + R) + 3; x++) {
    const dx = x - mx, dy = y - my, an = Math.atan2(dy, dx), sec = Math.floor((an + PI) * 6.2), r = moj ? Math.hypot(dx / .86, dy / 1.08) : Math.hypot(dx, dy);
    const mech = moj ? .3 * hsh(sec, 5.5) : 1.7 * hsh(sec, 5.5) * hsh(sec, 6.1) + (dy < -R * .5 ? .6 * hsh(x, 1.1) : 0);
    if (r > R + mech) continue;
    const s = moj ? hsh(Math.floor(x + Math.sin(y * .5) * .5), 8.8) : hsh(Math.floor((an + PI) * 9 + r * .3), 8.8);
    let c = s < .2 ? 'm' : s > .86 ? 'w' : 'M'; if (r > R - 1.4 && dy > 1 && s < .55) c = 'm'; if (r < R * .78 && s > .5 && s < .57) c = 'q';
    set(x, y, c); }
  /* la melena del pecho: cae hasta el suelo, a mechones verticales que ondean, con el canto de abajo deshilachado */
  { const [dx, dy, rx0, ry0] = P.bib, bx = FX + dx, by = GY + dy - baja * .3, rx = rx0 - (moj ? 1.6 : 0), ry = ry0 + (moj ? 1.4 : 0);
    for (let y = Math.floor(by - ry); y <= GY; y++) for (let x = Math.floor(bx - rx) - 1; x <= Math.ceil(bx + rx) + 1; x++) {
      const largo = ry + (moj ? 1.2 : .9) * (hsh(x, 4.4) - .3), u = (x - bx) / rx, v = (y - by) / (y > by ? largo : ry);
      if (u * u + v * v > 1) continue; const s = hsh(Math.floor(x + Math.sin(y * .6) * (moj ? .2 : .8)), 9.3);
      set(x, y, s < .22 ? 'm' : s > .85 ? 'w' : (y > by + ry * .5 && s < .45) ? 'm' : 'M'); } }
  /* 5 · el delantal de barman: negro, con su bolsillo y el lazo blanco a la cintura */
  if (o.delantal) { const [dx, dy, rx, ry, ex] = P.body, bx = FX + dx, by = GY + dy;
    if (pose === 'erguido') { const y0 = GY + P.bib[1] + P.bib[3] - 2; for (let y = y0; y <= GY - 1; y++) for (let x = Math.floor(bx - 7); x <= bx + 3; x++) { const u = Math.abs(x - bx) / rx, v = Math.abs(y - by) / ry; if (Math.pow(u, ex) + Math.pow(v, ex) > 1.02) continue; set(x, y, y === GY - 1 ? 'a' : 'A'); }
      for (let x = bx - 5; x <= bx - 2; x++) set(x, by + 2, 'a'); set(bx - 5, by + 3, 'a'); set(bx - 2, by + 3, 'a'); set(bx + 4, y0 + 1, 'W'); set(bx + 5, y0 + 1, 'W'); set(bx + 5, y0 + 2, 'W'); set(bx + 6, y0 + 3, 'W'); }
    else { const [ddx, ddy, rxb] = P.bib, cx = FX + ddx; for (let y = GY - 3; y <= GY; y++) for (let x = Math.round(cx - rxb + 2); x <= Math.round(cx + rxb - 1); x++) set(x, y, y === GY ? 'a' : 'A');
      for (let y = Math.round(by - ry * .45); y <= GY - 3; y++) { set(cx + rxb, y, 'A'); set(cx + rxb + 1, y, 'A'); } set(cx + rxb + 2, by - 1, 'W'); set(cx + rxb + 3, by, 'W'); } }
  /* 6 · LA CARA: corta, ahumada, gris tostado; el hocico más oscuro. Arriba la tapa la melena (un canto ondulado) */
  { const cx = fcx - .5, cy = fcy + .5, rx = 5.8, ry = 5.3;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const u = (x - cx) / rx, v = (y - cy) / ry; if (u * u + v * v > 1) continue; if (y < fcy - 3.2 + Math.round(hsh(x, 2.2) * 1.4) + (x > fcx + 2 ? 1 : 0)) continue;
      set(x, y, x > fcx + 2.4 ? 'f' : (y > fcy + 3 && hsh(x, y) < .4) ? 'f' : 'F'); }
    /* las mejillas hinchadas (masticando): un bulto a cada lado */
    const ca = o.carrillos | 0; if (ca & 1) for (const [i, j] of [[-7, 1], [-7, 2], [-7, 3], [-6, 4]]) set(fcx + i, fcy + j, 'F'); if (ca & 2) for (const [i, j] of [[5, 1], [6, 2], [6, 3], [5, 4]]) set(fcx + i, fcy + j, 'f'); }
  /* el hocico ahumado, la nariz rosa y la boca */
  const nx = fcx - 2, ny = fcy + 1.5 - (o.nariz ? 1 : 0) * .5;
  { for (let y = Math.floor(ny - 1); y <= ny + 4; y++) for (let x = nx - 3; x <= nx + 4; x++) { const u = (x - (nx + .5)) / 3.1, v = (y - (ny + 1.3)) / 2.3; if (u * u + v * v > 1) continue; set(x, y, u * u + v * v > .62 && hsh(x, y * .7) < .5 ? 'F' : 'S'); }
    const yN = Math.round(ny) - (o.nariz ? 1 : 0); set(nx, yN, 'P'); set(nx + 1, yN, 'P'); set(nx, yN + 1, 's'); set(nx + 1, yN + 1, 's');
    if (o.talk || o.boca) { set(nx - 1, yN + 2, 'k'); set(nx, yN + 2, 'r'); set(nx + 1, yN + 2, 'r'); set(nx + 2, yN + 2, 'k'); set(nx, yN + 3, 'k'); set(nx + 1, yN + 3, 'k'); if (o.boca) { set(nx, yN + 3, 'W'); set(nx + 1, yN + 3, 'W'); } }
    else if (o.happy) { set(nx - 1, yN + 2, 's'); set(nx + 2, yN + 2, 's'); set(nx, yN + 3, 's'); set(nx + 1, yN + 3, 's'); }
    else if (o.sad) { set(nx - 1, yN + 3, 's'); set(nx, yN + 2, 's'); set(nx + 1, yN + 2, 's'); set(nx + 2, yN + 3, 's'); }
    else { set(nx - 1, yN + 2, 's'); set(nx + 2, yN + 2, 's'); }
    if (o.carrillos) { const dl = (o.carrillos & 1) ? -1 : 1; set(nx + (dl < 0 ? -1 : 2), yN + 2, 'k'); } }
  /* los bigotes: tres pelos oscuros que salen del hocico por encima de la melena */
  if (!moj) for (const [i, j] of [[-5, 1], [-6, 1], [-7, 0], [-5, 3], [-6, 4]]) set(nx + i, ny + j, 's');
  /* 7 · LOS OJOS: oscuros, de 3 × 3, con su brillo. La cara de siempre (tq) lleva el párpado a media altura: mirada de detective */
  const ey = fcy - 2.5, ojos = [[fcx - 6, ey], [fcx + 1, ey]], EYES = {
    tq: ['sss', 'Tkk', 'kkk'], wide: ['kkk', 'TTk', 'Tkk'], blink: ['fff', 'fff', 'sss'], happy: ['fkf', 'kfk', 'fff'], sad: ['ffs', 'Tkk', 'kkk'], blush: ['fff', 'sss', 'kkk'] };
  const cara = o.blink ? 'blink' : o.happy ? 'happy' : o.wide ? 'wide' : o.sad ? 'sad' : o.blush ? 'blush' : 'tq';
  ojos.forEach(([ex, eyy], i) => { const M = EYES[cara]; M.forEach((row, j) => { for (let q = 0; q < 3; q++) { let ch = row[i === 1 && cara === 'sad' ? 2 - q : q]; if (ch === 'f') ch = (i === 1 ? 'f' : 'F'); set(ex + q, eyy + j, ch); } });
    if (cara === 'wide') set(ex + 1, eyy - 1, 'k'); });
  if (cara === 'sad') { set(fcx - 6, ey - 1, 's'); set(fcx - 5, ey - 2, 's'); set(fcx + 3, ey - 1, 's'); set(fcx + 2, ey - 2, 's'); }
  if (o.blush) { for (const [i, j] of [[-6, 2], [-5, 2], [-6, 3]]) set(fcx + i, fcy + j, 'E'); for (const [i, j] of [[3, 2], [4, 2], [4, 3]]) set(fcx + i, fcy + j, 'E'); }
  /* 8 · LA OREJA DE ESTE LADO (por encima de la melena) y el TUPÉ: la melena de la frente, con un mechón que le tapa medio ojo */
  const orejaN = oreja('n'), orejaF2 = orejaF || oreja('f');
  if (!moj) for (let x = Math.floor(mx - 6); x <= mx + 6; x++) { const hh = Math.round(1 + hsh(x, 7.7) * 2.2 * (1 - Math.abs(x - mx) / 7)); for (let j = 0; j < hh; j++) { const y = Math.round(my - R) - j; if (get(x, y + 1) !== '.') set(x, y, j === hh - 1 && hsh(x, 3) < .5 ? 'w' : 'M'); } }
  { const ex = fcx + 1, L = moj ? [[ex - 1, ey - 2], [ex, ey - 1], [ex + 1, ey], [ex + 2, ey], [ex + 1, ey + 1], [ex + 2, ey + 1], [ex + 2, ey + 2], [ex + 3, ey + 2]]
      : [[ex - 2, ey - 2], [ex - 1, ey - 2], [ex - 1, ey - 1], [ex, ey - 1], [ex + 1, ey - 1], [ex + 1, ey], [ex + 2, ey], [ex + 3, ey], [ex + 2, ey + 1], [ex + 3, ey + 1], [ex + 4, ey + 1], [ex + 3, ey + 2], [ex + 4, ey + 2]];
    L.forEach(([x, y], i) => set(x, y, i % 3 === 2 ? 'm' : i % 4 === 1 ? 'w' : 'M')); }
  /* 9 · mojado: todo más oscuro y pegado; gotas colgando de las puntas */
  if (moj) { for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) { const c = g[y][x], m = T.MOJA[c]; if (m) g[y][x] = m; }
    for (let x = 0; x < W_; x++) for (let y = GY - 1; y > 4; y--) { const c = g[y][x]; if ('123'.includes(c) && g[y + 1] && g[y + 1][x] === '.' && hsh(x, 12.1) < .35) { g[y + 1][x] = 'b'; break; } } }
  g.an = { nariz: [nx + .5, ny], boca: [nx + .5, ny + 2.5], cara: [fcx, fcy], corona: [mx, my - R - 1], orejaN, orejaF: orejaF2, cuerpo: [FX + P.body[0], GY + P.body[1]], bib: [FX + P.bib[0], GY + P.bib[1] + P.bib[3]] };
  return g; }
/* las anclas de un cuadro (sin pintar), en caché */
function teqAnclasMQ(o) { const key = JSON.stringify(o); let a = TEQ_MQ.sup.get(key); if (a) return a; if (TEQ_MQ.sup.size > 120) TEQ_MQ.sup.clear(); a = teqRejillaMQ(o).an; TEQ_MQ.sup.set(key, a); return a; }
ELENCO.tequila = {
  nombre: 'Tequila', rol: 'Conejo cabeza de león, ex de Ciudad Rejilla (expulsado por exceso de pelo); dueño del Bar Tequila. Se sabe todos los casos de Ramiro Lagos.', pelicula: 'Panorama para mordisquear',
  voz: { base: 175, paso: 1.02, onda: 'triangle' },
  pal: { ...TEQ_MQ.PAL, ...TEQ_MQ.PALM },
  cell: TEQ_MQ.CM, foot: TEQ_MQ.FOOT, faceRect: [4, 16, 24, 36],
  frame(o = {}) { const g = teqRejillaMQ(o), out = gridOutline(g); return out; },
};
Object.assign(ALTO, { tequila: 34 });

/* =========================== SU VOZ =========================== */
/* Grave, lenta y casi en una sola nota: un narrador de cine negro. Sus pitidos van en onda triangular, más largos que los de nadie, con la
   altura de cada letra a la mitad de lo normal y una caída al final de cada uno (como si hablara con la boca pegada al vaso) */
const teqDlgPrepBaseMQ = dlgPrep;
dlgPrep = function (D) { const BL = [];
  for (const d of D) { const b = teqDlgPrepBaseMQ([d]);
    if (d.who === 'tequila') { const V = ELENCO.tequila.voz, M = MOODS[d.mood || 'normal'] || MOODS.normal, f0 = V.base * (M.pitch ?? 1);
      for (const q of b) { q.f = f0 * (1 + (q.f / f0 - 1) * .45); q.wave = 'triangle'; q.dur = Math.max(q.dur ?? .05, .085); q.glide = .9; q.vol = Math.max(q.vol ?? .05, .056); } }
    for (const q of b) BL.push(q); }
  return BL; };

/* =========================== AYUDAS =========================== */
/* un cuadro a p px por celda (p puede ser x,5: Tequila va a media celda de Ramiro). Con p entero, el cuadro tal cual; si no, ampliado una vez al
   vecino más cercano (en caché); a media celda de un píxel, reducido */
function teqEscalaMQ(c, key, p) { if (Number.isInteger(p)) return { c, p }; const kk = key + '|' + p; let m = TEQ_MQ.esc.get(kk); if (m) return { c: m, p: 1 }; if (TEQ_MQ.esc.size > 90) TEQ_MQ.esc.clear();
  m = mk(Math.round(c.width * p), Math.round(c.height * p)); const gg = m.getContext('2d'); gg.imageSmoothingEnabled = p < 1; gg.drawImage(c, 0, 0, m.width, m.height); m.foot = (c.foot + .5) * p - .5; TEQ_MQ.esc.set(kk, m); return { c: m, p: 1 }; }
/* el tamaño de su píxel en (z): la mitad del de Ramiro */
const teqCeldaMQ = (z, k = 1) => Math.max(1, Math.round(2.6 * k * PS(z) * U)) / 2;
/* algo pequeño dibujado en cm, con el origen donde apoya (x, altura y, z) y la y del lienzo hacia abajo */
function teqEnMQ(x, y, z, k, a, rot, fn) { if (z - CAM.z < 15 || a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (rot) ctx.rotate(rot); ctx.scale(u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; fn(ctx, u); ctx.restore(); T0(); }
/* LO QUE LLEVA, de H si está (con guarda) y si no, una reserva sencilla. (x, y, z) = dónde apoya (el canto de abajo, en medio) */
function teqCosaMQ(t, que, x, y, z, O = {}) { const k = O.k ?? 1, a = O.a ?? 1, rot = O.rot ?? 0;
  if (que === 'maleta') { if (typeof maletaMQ === 'function') return maletaMQ(x, y, z, { t, ...O });
    teqEnMQ(x, y, z, k, a, rot, g => { g.fillStyle = 'rgb(120,74,44)'; g.strokeStyle = 'rgba(34,24,22,.95)'; g.lineWidth = .6; g.beginPath(); g.roundRect(-11, -15, 22, 15, 1.6); g.fill(); g.stroke();
      g.fillStyle = 'rgb(150,98,60)'; g.fillRect(-10.4, -14.4, 20.8, 2.4); g.fillStyle = 'rgb(84,50,30)'; for (const sx of [-6, 6]) g.fillRect(sx - 1, -15, 2, 15); g.fillStyle = 'rgb(214,184,96)'; for (const sx of [-6, 6]) g.fillRect(sx - 1.3, -9.4, 2.6, 1.8);
      g.fillStyle = 'rgb(236,228,206)'; g.save(); g.translate(3, -6); g.rotate(-.2); g.fillRect(-3, -2, 6, 3.6); g.fillStyle = 'rgb(60,96,150)'; g.fillRect(-3, -2, 6, 1.1); g.restore();
      g.strokeStyle = 'rgb(60,40,30)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-3.6, -15); g.quadraticCurveTo(0, -20, 3.6, -15); g.stroke(); }); return null; }
  if (que === 'vaso') { if (typeof vasoBarMQ === 'function') return vasoBarMQ(x, y, z, { t, gas: true, ...O });
    teqEnMQ(x, y, z, k, a, rot, g => { g.fillStyle = 'rgba(200,226,240,.42)'; g.beginPath(); g.moveTo(-3.4, -10); g.lineTo(3.4, -10); g.lineTo(2.9, 0); g.lineTo(-2.9, 0); g.closePath(); g.fill();
      g.fillStyle = 'rgba(170,214,236,.55)'; g.fillRect(-3.1, -7, 6.1, 7); g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 4; i++) { const u = ((t * .7 + i * .27) % 1 + 1) % 1; g.beginPath(); g.arc(-1.6 + i * 1.1, -.6 - u * 6, .32, 0, TAU); g.fill(); }
      g.strokeStyle = 'rgba(30,40,56,.9)'; g.lineWidth = .7; g.beginPath(); g.moveTo(-3.4, -10); g.lineTo(-2.9, 0); g.lineTo(2.9, 0); g.lineTo(3.4, -10); g.closePath(); g.stroke(); g.strokeStyle = 'rgba(240,248,255,.95)'; g.lineWidth = .35; g.beginPath(); g.moveTo(-3.4, -10); g.lineTo(3.4, -10); g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(-2.6, -9, .6, 7); }); return null; }
  if (que === 'trapo') { if (typeof trapoMQ === 'function') return trapoMQ(x, y, z, { t, ...O });
    teqEnMQ(x, y, z, k, a, rot, g => { g.fillStyle = 'rgb(246,244,236)'; g.strokeStyle = 'rgba(40,36,44,.85)'; g.lineWidth = .45; g.beginPath(); g.moveTo(-4.6, -7); g.quadraticCurveTo(0, -8.6, 4.6, -7); g.lineTo(5.4, 2.4); g.lineTo(3, 1); g.lineTo(.6, 3.4); g.lineTo(-2, 1.2); g.lineTo(-4.8, 2.6); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(190,40,52,.85)'; g.lineWidth = .8; g.beginPath(); g.moveTo(-4.3, -4.8); g.quadraticCurveTo(0, -6, 4.8, -4.6); g.stroke(); }); return null; }
  if (que === 'brocha') { if (typeof brochaMQ === 'function') return brochaMQ(x, y, z, { t, ...O });
    teqEnMQ(x, y, z, k, a, rot, g => { g.fillStyle = 'rgb(176,120,66)'; g.strokeStyle = 'rgba(34,24,22,.9)'; g.lineWidth = .4; g.beginPath(); g.roundRect(-.9, -15, 1.8, 9, .8); g.fill(); g.stroke(); g.fillStyle = 'rgb(190,190,196)'; g.fillRect(-1.6, -6.4, 3.2, 2.2); g.strokeRect(-1.6, -6.4, 3.2, 2.2);
      g.fillStyle = 'rgb(60,44,36)'; g.beginPath(); g.moveTo(-1.7, -4.2); g.lineTo(1.7, -4.2); g.lineTo(1.3, 0); g.lineTo(-1.3, 0); g.closePath(); g.fill(); g.fillStyle = 'rgb(236,226,200)'; g.fillRect(-1.3, -1.2, 2.6, 1.2); }); return null; }
  if (que === 'tartera') { if (typeof tarteraMQ === 'function') return tarteraMQ(x, y, z, { t, ...O });
    teqEnMQ(x, y, z, k, a, rot, g => { g.fillStyle = 'rgb(180,186,194)'; g.strokeStyle = 'rgba(40,40,48,.9)'; g.lineWidth = .5; g.beginPath(); g.roundRect(-9, -6, 18, 6, 1.4); g.fill(); g.stroke(); g.fillStyle = 'rgb(220,226,232)'; g.fillRect(-8.4, -5.6, 16.8, 1.2);
      g.fillStyle = 'rgb(116,186,84)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-6 + i * 3, -6.4, 2.4, 1.6, (i - 2) * .3, 0, TAU); g.fill(); } g.fillStyle = 'rgb(232,160,60)'; g.beginPath(); g.ellipse(4, -6.8, 1.6, 1, .3, 0, TAU); g.fill(); }); return null; }
  return null; }
/* LA ESCALERITA DE MANO (reserva de escaleraMQ): dos largueros de madera y sus peldaños; arriba, la plataforma a `alto` cm */
function teqEscaleraMQ(x, z, alto, k = 1, a = 1) { if (typeof escaleraMQ === 'function') return escaleraMQ(x, 0, z, { alto, k, a });
  teqEnMQ(x, 0, z, 1, a, 0, g => { const w = 14 * k, L = (xx, yy, x2, y2, lw, col) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(xx, yy); g.lineTo(x2, y2); g.stroke(); };
    for (const s of [-1, 1]) { L(s * w, 0, s * w * .55, -alto, 3.2, 'rgba(36,26,22,.95)'); L(s * w, 0, s * w * .55, -alto, 2, 'rgb(170,124,76)'); }
    for (let i = 1; i <= 3; i++) { const yy = -alto * i / 4, ww = w * (1 - .45 * i / 4); L(-ww, yy, ww, yy, 2.6, 'rgba(36,26,22,.95)'); L(-ww, yy, ww, yy, 1.5, 'rgb(196,150,98)'); }
    g.fillStyle = 'rgb(196,150,98)'; g.strokeStyle = 'rgba(36,26,22,.95)'; g.lineWidth = .7; g.beginPath(); g.rect(-w * .7, -alto - 2.4, w * 1.4, 2.4); g.fill(); g.stroke(); }); return null; }

/* =========================== TEQUILA =========================== */
/* TEQUILA en (x, z), con los pies (o la tripa) a la altura o.y. Sin `flip` mira a la izquierda; con `flip`, a la derecha. Mide 34 de alto
   sentado y unos 40 de largo; de pie sobre las patas de atrás, 45.
   f: las caras (tq, la de siempre: medio párpado; blink, happy, sad, wide, blush; talk sale solo con hablaTP('tequila'); parpadea solo).
   o.y, o.flip, o.zs, o.a, o.k, o.shadow, o.who ('tequila'), o.noMark, o.after(R)
   o.sentado: como un pan de molde (la forma de reposo de un conejo); sin él, de pie a cuatro patas.
   o.anda 0…1: saltitos de conejo (el cuerpo se estira en el aire y se recoge al caer; la x la mueve la escena); o.paso: segundos por salto (.42),
     o.alto: cm del salto (7).
   o.mordisquea 0…1: baja la cabeza, el hocico tiembla y la boca muerde deprisa (con la hoja: la pone la escena en R.boca).
   o.mastica 0…1: los carrillos se le hinchan a un lado y a otro y la boca va de lado a lado.
   o.orejas: −1 (bajas, de vergüenza) … 0 (caídas hacia atrás, las de siempre) … 1 (alzadas), en cinco alturas. Sin darlas, bajan media
     altura solas con las caras sad y blush, y con el pelo mojado.
   o.maleta: 'boca' (true) la lleva colgando de la boca · 'arrastra' (la maleta en el suelo, delante, tirando del asa con los dientes: anda
     hacia atrás). o.maletaO: opciones de maletaMQ.
   o.escalera: true | { alto: 64, dibuja: true }: subido a la escalerita, de pie sobre las patas de atrás (la pinta él: escaleraMQ o su
     reserva; dibuja: false si la pinta la escena). o.lleva: 'brocha' (en la mano de este lado, en alto; o.pinta 0…1: da brochazos) | 'neon'
     | 'lamas' (las dos manos arriba, sujetando algo: lo pinta la escena en R.pata y R.pata2).
   o.erguido: de pie sobre las patas de atrás (detrás de la barra), las manos al pecho.
   o.seca 0…1: de pie, secando un vaso con un trapo (el vaso y el trapo en las manos; o.vasoO: opciones de vasoBarMQ). Para asomar por la barra
     (100 cm) va subido a una tarima: o.y ≈ 72.
   o.desliza 0…1: estira el brazo y empuja (el vaso lo pinta la escena, con vasoBarMQ y su desliza; aquí, la mano en R.pata).
   o.delantal: el delantal negro de barman. o.mojado (true o 0…1: el pelo aplastado y goteando).
   o.capa: sin darla, todo · 'color' solo lo que va en color · 'gris' todo menos eso. o.enColor (lo que va en color): de serie
     ['conejo', 'maleta', 'gotas', 'vaso', 'trapo', 'brocha']; la sombra y la escalera, nunca. Receta en Rejilla: en `items` tal cual, y en
     `color` con capa: 'color' (Tequila es lo único vivo de la ciudad). En el bar, para dejarlo en gris con el vaso en color:
     { capa: 'color', enColor: ['vaso'] }.
   Devuelve { x, y (dónde pisa, con el salto), boca, nariz, pata (la mano de este lado; o la pata de delante), pata2, cabeza (la coronilla),
     oreja (la punta de la oreja de este lado), cuerpo (el centro del lomo), maleta (dónde apoya), vaso (dónde apoya), brocha (la punta),
     pose } en [x, y, z] de mundo. Registra posMark('tequila'). */
function tequilaMQ(put_, t, f, x, z, o = {}) { const T = TEQ_MQ, k = o.k ?? 1, flip = !!o.flip, sx = flip ? -1 : 1, A = o.a ?? 1, capa = o.capa, y0 = o.y ?? 0;
  const EC = new Set(o.enColor || ['conejo', 'maleta', 'gotas', 'vaso', 'trapo', 'brocha']), pinta = q => capa === 'color' ? EC.has(q) : capa === 'gris' ? !EC.has(q) : true;
  const anda = clamp(o.anda ?? 0), mord = clamp(o.mordisquea ?? 0), mast = clamp(o.mastica ?? 0), moj = o.mojado === true ? 1 : clamp(o.mojado ?? 0);
  const esc = o.escalera ? (o.escalera === true ? {} : o.escalera) : null, alto = esc ? (esc.alto ?? 64) : 0, seca = o.seca == null || o.seca === false ? null : clamp(+o.seca), desl = o.desliza == null || o.desliza === false ? null : clamp(+o.desliza);
  const lleva = o.lleva || null, erg = !!(esc || seca != null || desl != null || o.erguido);
  /* ----- el salto: en el aire se estira, al caer se recoge ----- */
  const per = o.paso ?? .42, ph = (((t + (o.fase ?? 0)) / per) % 1 + 1) % 1, aireU = clamp((ph - .1) / .62), enAire = anda > 0 && ph > .1 && ph < .72;
  const bote = enAire ? Math.sin(aireU * PI) * (o.alto ?? 7) * anda * k : 0;
  const pose = erg ? 'erguido' : anda > .5 ? (ph > .2 && ph < .62 ? 'estira' : 'recoge') : o.sentado ? 'pan' : 'pie';
  const X = x, Y = (esc && o.y == null ? alto : y0) + bote;
  /* ----- la cara ----- */
  const habla = hablaTP(o.who ?? 'tequila', t), tic = ((t * .31 + hsh(x * .01, 3)) % 1 + 1) % 1 < .2;
  const F = { pose, blink: blinkAt(t, x * .011 + z * .005 + 3), talk: habla };
  if (moj > .2) F.mojado = 1; if (o.delantal) F.delantal = 1;
  if (o.orejas != null) F.orejas = Math.round(clamp(+o.orejas, -1, 1) * 2) / 2;
  if (mord > .05) { F.baja = 1; F.nariz = Math.floor(t * 13) % 2; if (!habla) F.boca = Math.floor(t * 8.5) % 2; if (mord > .5) F.carrillos = Math.floor(t * 4.2) % 2 ? 1 : 2; }
  else if (mast > .05) { F.nariz = Math.floor(t * 11) % 2; F.carrillos = Math.floor(t * 4.6) % 2 ? 1 : 2; if (mast < .5) F.carrillos = Math.floor(t * 4.6) % 2 ? 1 : 0; }
  else if (tic) F.nariz = Math.floor(t * 12) % 2;
  Object.assign(F, f || {}); if (F.tq) delete F.tq; if (F.talk) delete F.boca;
  for (const q of ['blink', 'talk', 'nariz', 'boca', 'carrillos', 'baja', 'mojado', 'delantal']) if (!F[q]) delete F[q];
  /* ----- de la cuadrícula al mundo (con el tamaño de píxel de verdad: así lo que se pone en sus manos cae donde él la tiene) ----- */
  const cerca = z - CAM.z >= 15, cel = cerca ? teqCeldaMQ(z, k) : 1, CMr = cerca ? cel / (PS(z) * U) : T.CM * k, Hh = T.H;
  const mundo = (c, r) => [X + sx * (c - T.FOOT) * CMr, Y + (Hh - r - .5) * CMr];
  const an = teqAnclasMQ(F), W3 = (c, r, dz = -1) => { const p = mundo(c, r); return [p[0], p[1], z + dz]; };
  /* ----- los brazos (de pie): de dónde salen y adónde van las manos, en celdas ----- */
  const [fcx, fcy] = an.cara, hombro = [[fcx - 3, fcy + 8], [fcx + 3, fcy + 8]]; let manos = null, brocha = null;
  if (erg) {
    if (seca != null) { const w = t * 5.2, r = 1.3 * (seca > .02 ? 1 : 0); manos = [[fcx - 4 + Math.round(Math.cos(w) * r), fcy + 8 + Math.round(Math.sin(w) * r * .7)], [fcx + 1, fcy + 12]]; }
    else if (desl != null) { const e = sm(desl); manos = [[lerp(fcx - 4, fcx - 13, e), lerp(fcy + 10, fcy + 13, e)], [fcx + 2, fcy + 11]]; }
    else if (esc && (lleva === 'neon' || lleva === 'lamas')) manos = [[fcx - 6, fcy - 9], [fcx + 5, fcy - 10]];
    else if (esc && lleva === 'brocha') { const pn = o.pinta == null ? 0 : clamp(+o.pinta), m = pn > 0 ? Math.sin(t * 7.5) * 2.2 * pn : 0; manos = [[fcx - 8, fcy - 1 + Math.round(m)], [fcx + 2, fcy + 11]]; brocha = manos[0]; }
    else manos = null; }
  const pata = manos ? W3(manos[0][0], manos[0][1], -2) : erg ? W3(an.bib[0] - 2, an.bib[1] - 1, -1.5) : W3(an.cara[0] - 2, T.SUELO, -1), pata2 = manos ? W3(manos[1][0], manos[1][1], -1.5) : W3(an.cara[0] + 3, T.SUELO, -.5);
  /* ----- lo que lleva: dónde apoya ----- */
  const boca = W3(an.boca[0], an.boca[1] + .5, -1.2);
  const mal = o.maleta ? (o.maleta === 'arrastra' ? 'arrastra' : 'boca') : null;
  const malP = mal === 'boca' ? [boca[0] - sx * .5 * k, Math.max(0, boca[1] - 19 * k * (o.maletaO?.k ?? .7)), z - 2.5] : mal ? [boca[0] - sx * 13 * k, y0, z - 2] : null;
  const vasoP = seca != null ? W3(fcx - 2, fcy + 13.5, -2.2) : null;
  const brochaP = brocha ? W3(brocha[0] - 2, brocha[1] - 6, -2.3) : null;
  const R = { x: X, y: Y, boca, nariz: W3(an.nariz[0], an.nariz[1], -1.2), pata, pata2, cabeza: W3(an.corona[0], an.corona[1], 0), oreja: W3(an.orejaN[0], an.orejaN[1], -.5),
    cuerpo: W3(an.cuerpo[0], an.cuerpo[1], 0), maleta: malP, vaso: vasoP, brocha: brochaP, pose };
  if (!cerca || A <= .01) return R;
  /* la escalera, detrás de él (un pelo más lejos) */
  if (esc && esc.dibuja !== false && pinta('escalera')) put_((o.zs ?? z - .3) + .2, () => teqEscaleraMQ(X, z + 2, alto, k, A));
  put_(o.zs ?? z - .3, () => {
    /* la sombra: en lo que pisa (se encoge al saltar) */
    if (o.shadow !== false && pinta('sombra')) { const [px, py] = pxFoot(X, Y - bote, z), lift = clamp(1 - bote / 30), w = Math.round(30 * (.55 + .45 * lift) * (erg ? .55 : 1)) * cel; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(46,30,40,${.3 * lift * A})`; ctx.fillRect(Math.round(px - w / 2), Math.round(py - cel), w, Math.max(2, Math.round(cel * 2.4))); ctx.restore(); T0(); }
    /* la maleta que arrastra, delante (en el suelo: por detrás de él no, delante) */
    if (mal === 'arrastra' && pinta('maleta')) teqCosaMQ(t, 'maleta', malP[0], malP[1], malP[2], { k: .8 * k, a: A, rot: sx * -.22, ...(o.maletaO || {}) });
    const [fx, fy] = pxFoot(X, Y, z);
    if (pinta('conejo')) { const key = 'tequila' + JSON.stringify(F), c = elencoCanvas('tequila', F), E = teqEscalaMQ(c, key, cel); pxBlit(E.c, fx, fy, E.p, { flip, a: A }); }
    /* ----- en su cuadrícula: los brazos, el trapo y las manos (de pie) ----- */
    const enRejilla = fn => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(fx - (T.FOOT + .5) * cel * sx), Math.round(fy - Hh * cel)); ctx.scale(sx, 1); ctx.globalAlpha = A; ctx.imageSmoothingEnabled = false; fn(); ctx.restore(); T0(); };
    const Rr = (c, r, w, h, col) => { const x0 = Math.round(c * cel), y0_ = Math.round(r * cel); ctx.fillStyle = col; ctx.fillRect(x0, y0_, Math.max(1, Math.round((c + w) * cel) - x0), Math.max(1, Math.round((r + h) * cel) - y0_)); };
    const PL = ELENCO.tequila.pal, col = ch => cssc(PL[moj > .2 && T.MOJA[ch] ? T.MOJA[ch] : ch]), cK = cssc(PXK);
    const brazo = ([c0, r0], [c1, r1]) => { if (Math.hypot(c1 - c0, r1 - r0) < 3.5) return; const n = Math.max(1, Math.ceil(Math.hypot(c1 - c0, r1 - r0) / .7)); for (let pss = 0; pss < 2; pss++) for (let i = 0; i <= n; i++) { const u = i / n, c = Math.round(lerp(c0, c1, u)) - 1, r = Math.round(lerp(r0, r1, u)) - 1; if (!pss) Rr(c - 1, r - 1, 4, 4, cK); else { Rr(c, r, 2, 2, col(i % 3 ? 'C' : 'c')); } } };
    const mano = ([c, r]) => { c = Math.round(c); r = Math.round(r); Rr(c - 2, r - 1, 4, 3, cK); Rr(c - 1, r - 2, 2, 1, cK); Rr(c - 1, r, 2, 1, col('C')); Rr(c - 1, r - 1, 2, 1, col('C')); Rr(c, r, 1, 1, col('c')); };
    if (manos && pinta('conejo')) enRejilla(() => { brazo(hombro[1], manos[1]); brazo(hombro[0], manos[0]); });
    /* lo que tiene en las manos (en el mundo), entre los brazos y las manos */
    if (seca != null) { if (pinta('vaso')) teqCosaMQ(t, 'vaso', vasoP[0], vasoP[1], vasoP[2], { k, a: A, ...(o.vasoO || {}) });
      if (pinta('trapo')) teqCosaMQ(t, 'trapo', pata[0], pata[1] - 3.2 * k, z - 2.4, { k: .8 * k, a: A, rot: Math.sin(t * 5.2) * .2 }); }
    if (brochaP && pinta('brocha')) teqCosaMQ(t, 'brocha', brochaP[0], brochaP[1], brochaP[2], { k, a: A, rot: sx * .5 });
    if (manos && pinta('conejo')) enRejilla(() => { mano(manos[1]); mano(manos[0]); });
    /* la maleta en la boca (por delante de todo) */
    if (mal === 'boca' && pinta('maleta')) teqCosaMQ(t, 'maleta', malP[0], malP[1], malP[2], { k: .7 * k, a: A, rot: Math.sin(t * 9) * .05 * (anda > .1 ? 1 : 0), ...(o.maletaO || {}) });
    /* mojado: gotas que se forman en las puntas de la melena, en la barbilla y en la oreja, y caen a lo que pisa */
    if (moj > .02 && pinta('gotas')) { const [bcx, bby] = an.bib, pts = [[bcx - 5, bby], [bcx - 1, bby + .5], [bcx + 4, bby], [an.boca[0], an.boca[1] + 2], [an.orejaN[0], an.orejaN[1] + 1], [an.cuerpo[0] + 6, T.SUELO - 1]];
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cg = Math.max(1, Math.round(cel));
      pts.forEach(([c, r], i) => { const u = ((t * (.75 + hsh(i, 2.7) * .5) + hsh(i, 3.9)) % 1 + 1) % 1, [wx, wy] = mundo(c, r), forma = .38, caeY = u < forma ? 0 : Math.pow((u - forma) / (1 - forma), 2) * Math.max(4, wy - (Y - bote)), al = A * moj * (u < forma ? u / forma : 1 - .4 * (u - forma));
        const p = toPx(PJ(wx, -(wy - caeY), z - 1)); if (wy - caeY < Y - bote - .5) return; ctx.fillStyle = `rgba(176,214,250,${al})`; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), cg, cg * (u < forma ? 1 : 2)); ctx.fillStyle = `rgba(255,255,255,${al})`; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), cg, Math.max(1, Math.round(cg * .5))); });
      ctx.restore(); T0(); }
    if (!o.noMark) posMark(o.who ?? 'tequila', X, Y, z, (erg ? 45 : 34) * k);
    if (o.after) o.after(R); });
  return R; }

/* =========================== RAMIRO =========================== */
/* las posturas nuevas de Ramiro (formato de KFPOSE): sentado con la cabeza en la tartera, sentado con el vaso, sentado bebiendo */
Object.assign(KFPOSE, { sitPicoMQ: { legs: 'none', head: [2, 3], wn: [.5, 6], limpiaCV: 1 }, sitVasoMQ: { legs: 'none', wn: [-.6, 7] }, sitBebeMQ: { legs: 'none', wn: [-1.35, 7.5] } });
/* el cuadro de Ramiro con lo de este episodio: la fedora se le baja (sombrero: n celdas sobre los ojos; inclina: la punta del ala, más) y el ojo
   mira de reojo (reojo: 1). Sobre ramiroKF (el de las posturas), con las mismas opciones */
ELENCO.ramiroMQ = { ...ELENCO.ramiroKF, nombre: 'Ramiro Lagos', rol: 'Ramiro Lagos, con el sombrero calado (Panorama para mordisquear)',
  frame(o = {}) { const { baja = 0, inclina = 0, reojo = 0, ...r } = o; if (!baja && !inclina && !reojo) return ELENCO.ramiroKF.frame(r);
    const con = ELENCO.ramiroKF.frame({ ...r, hat: 1 }), sin = ELENCO.ramiroKF.frame({ ...r, hat: 0 }), G = sin.map(row => row.slice()), h = Math.min(con.length, sin.length);
    /* el ojo: dónde está (el primer píxel de ojo de la cabeza sin sombrero) */
    let ojo = null; for (let y = 6; y < 12 && !ojo; y++) for (let x = 0; x < G[y].length; x++) if (G[y][x] === 'T' && (G[y][x + 1] === 'K' || G[y][x - 1] === 'K')) { ojo = [x, y]; break; }
    if (reojo && ojo) { const [ex, ey] = ojo; G[ey][ex] = 'K'; G[ey][ex + 1] = 'T'; }
    /* la fedora: las celdas que cambian con ella, movidas hacia abajo (más en la punta del ala, que está delante: a la derecha) */
    let x0 = 99, x1 = 0; for (let y = 0; y < 10; y++) for (let x = 0; x < con[y].length; x++) if (con[y][x] !== sin[y][x] && 'FfK'.includes(con[y][x])) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
    const cel = []; for (let y = 0; y < 10 && y < h; y++) for (let x = 0; x < con[y].length; x++) if (con[y][x] !== sin[y][x] && 'FfK'.includes(con[y][x])) cel.push([x, y, con[y][x]]);
    for (const [x, y, c] of cel) { const dy = baja + Math.round(inclina * clamp((x - x0) / Math.max(1, x1 - x0))), ny = y + dy; if (G[ny] && G[ny][x] !== undefined && (G[ny][x] !== 'T' || c !== 'K' || dy > 0)) G[ny][x] = c; }
    return G; } };
/* dónde cae una pieza del cuadro de una postura (patJuntasCV) en el mundo: J = [col, fila, alto, celda] */
const teqRamJMQ = (J, x, y, dir) => [x + dir * (J[0] - KFS.FOOT) * J[3], y + (J[2] - J[1] - .5) * J[3]];
/* RAMIRO en (x, z): ramiroCV (de «Un pato nunca es suficiente») con todo lo suyo y, además:
   o.banco: sentado en el banco de la parada (sentado: 1, y: 34) · o.taburete: sentado en un taburete de bar (y: 62)
   o.duerme 0…1: se le cierran los ojos, cabecea y la fedora le resbala sobre los ojos (de .35, una celda; de .7, dos: el ala tapa el ojo);
     zetas (o.zzz: false las quita)
   o.guardia: de guardia con un ojo: la fedora calada y ladeada (el ala justo encima del ojo) y el ojo de reojo, hacia atrás (o.mira:
     'delante' lo deja mirando al frente)
   o.escondido: true | n (la altura, en cm, del canto de lo que le tapa: 44, una papelera de la plaza): detrás de algo, solo asoman la fedora y
     un ojo (dibujado hasta ese canto, ni una fila más). o.asoma 0…1 (1: fedora y ojo; 0: solo la copa del sombrero)
   o.come (true o 0…1): sentado, picotea de la tartera (cada 1,9 s baja la cabeza y luego mastica: el pico se abre y se cierra); o.tartera:
     [x, y, z] (dónde apoya; de serie, delante de él, en el asiento) o false (la pinta la escena); o.tarteraO: opciones de tarteraMQ
   o.vaso (true u opciones de vasoBarMQ): con un vaso en el ala de delante · o.bebe 0…1 (se lo lleva al pico)
   El resto (f, flip, y, a, zs, shadow, after, sombrero, anda, sentado…) como ramiroCV. Sin nada de esto, es ramiroCV tal cual.
   Devuelve lo de ramiroCV ({ p, farol }) y además { ojo, pico, vaso, tartera, cabeza } ([x, y, z] de mundo; null si no aplica). */
function ramiroMQ(put_, t, x, z, o = {}) { x += o.dx ?? 0; z += o.dz ?? 0;
  const nuevo = o.banco || o.taburete || o.duerme != null || o.guardia || o.escondido || o.come || o.vaso;
  if (!nuevo) { const r = typeof ramiroCV === 'function' ? ramiroCV(put_, t, x, z, o) : (vecTP(put_, t, 'ramiro', ramTP(t, o.f), x, z, o), { p: null, farol: null }); return { ...r, ojo: null, pico: null, vaso: null, tartera: null, cabeza: null }; }
  const dir = o.flip ? -1 : 1, fo = o.f || {}, cm = KFS.CELL, dd = o.duerme == null ? 0 : clamp(+o.duerme), esc = o.escondido ? (o.escondido === true ? 44 : +o.escondido) : null;
  const sent = !esc && (o.banco || o.taburete || o.come || o.vaso || (o.sentado ?? 0) >= .5), y = o.y ?? (o.taburete ? 62 : o.banco || sent ? 34 : 0);
  /* ----- la postura: comer (pica y mastica), beber, el vaso, dormir (cabecea) ----- */
  const come = o.come ? (o.come === true ? 1 : clamp(+o.come)) : 0, cph = ((t / 1.9) % 1 + 1) % 1, pica = come > 0 && cph < .3, masca = come > 0 && cph >= .3 && cph < .85;
  const bebe = o.vaso ? clamp(o.bebe ?? 0) : 0;
  let p = sent ? 'sit' : 'stand'; if (pica) p = 'sitPicoMQ'; else if (o.vaso) p = bebe > .5 ? 'sitBebeMQ' : 'sitVasoMQ';
  const nod = dd > .2 && (((t * .3) % 1 + 1) % 1) > .55;
  const eye = esc ? (fo.wide ? 'w' : 'o') : dd > .3 ? 's' : fo.shades ? 'x' : fo.wide ? 'w' : fo.angry ? 'f' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o';
  const f = { p, coat: 1, hat: o.sombrero === 'no' ? 0 : 1, eye }; if (fo.quack ?? hablaTP('ramiro', t)) f.beak = 1; if (masca && Math.floor(t * 7) % 2) f.beak = 1; if (nod) f.nod = 1;
  if (f.hat && dd > .35) f.baja = dd > .7 ? 2 : 1;
  if (f.hat && o.guardia) { f.baja = 1; f.inclina = 1; if ((o.mira ?? 'atras') === 'atras' && eye === 'o') f.reojo = 1; }
  /* ----- dónde están las cosas ----- */
  const J = patJuntasCV({ p, coat: 1, hat: f.hat }), c = elencoCanvas('ramiroMQ', f), Hc = c.height;
  let yy = y, crop; if (esc != null) { const ojoH = (Hc - 8 - .5) * cm, asoma = clamp(o.asoma ?? 1); yy = esc - ojoH + lerp(-4.2, 1.6, asoma); crop = Math.max(1, Math.round((yy + Hc * cm - esc) / cm)); }
  const Jo = [J.head[0] + 1, J.head[1], J.head[2], J.head[3]], ojo = teqRamJMQ(Jo, x, yy, dir), pk = teqRamJMQ(J.beak, x, yy, dir), cab = teqRamJMQ(J.crown, x, yy, dir), tip = teqRamJMQ(J.tipN, x, yy, dir);
  const vasoP = o.vaso ? [tip[0] + dir * 1, tip[1] - 4, z - 2] : null, tarP = come ? (Array.isArray(o.tartera) ? o.tartera : [x + dir * 13, y, z - 6]) : null;
  const R = { p, farol: null, ojo: [ojo[0], ojo[1], z - 1], pico: [pk[0], pk[1], z - 1], vaso: vasoP, tartera: tarP, cabeza: [cab[0], cab[1], z] };
  if (z - CAM.z < 15) return R;
  if (tarP && o.tartera !== false) put_((o.zs ?? z - .3) - 5.5, () => teqCosaMQ(t, 'tartera', tarP[0], tarP[1], tarP[2], { k: .9, a: o.a ?? 1, ...(o.tarteraO || {}) }));
  put_(o.zs ?? z - .3, () => { if (o.shadow !== false && esc == null) pxShadow('ramiroKF', x, z, y);
    const cell = pxCell('ramiroMQ', z), [fx, fy] = pxFoot(x, yy, z); pxBlit(c, fx, fy, cell, { flip: o.flip, a: o.a, crop });
    if (o.vaso) teqCosaMQ(t, 'vaso', vasoP[0], vasoP[1], vasoP[2], { k: 1, a: o.a ?? 1, rot: dir * .5 * bebe, ...(typeof o.vaso === 'object' ? o.vaso : {}) });
    if (dd > .5 && o.zzz !== false && esc == null) { if (typeof becZzzMT === 'function') becZzzMT(t, [cab[0] - dir * 4, cab[1] - 2, z - 1], (dd - .5) / .5 * (o.a ?? 1), -dir); }
    posMark('ramiro', x, yy, z, esc != null ? 40 : 46); if (o.after) o.after(R); });
  return R; }

/* lo que se usa siempre, pintado en la carga */
LOAD_MO.push(['Peinando a Tequila…', () => { for (const pose of ['pie', 'pan', 'erguido', 'estira', 'recoge']) for (const fc of [{}, { blink: 1 }, { talk: true }]) elencoCanvas('tequila', { pose, ...fc });
  for (const fc of [{}, { sad: true }, { happy: true }, { wide: true }, { blush: true }]) elencoFace('tequila', fc); }]);
