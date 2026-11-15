/* =====================================================================
   EL MAÑANA NUNCA MUERE · EL AUTOBÚS DE LA LÍNEA 7 POR DENTRO (agente B)
   Donde Lina y la 48 se conocen. Visto de lado desde el pasillo hacia las ventanillas; el morro del autobús queda a la DERECHA de la
   pantalla (el paisaje corre hacia la izquierda). Un decorado con profundidad para un general de tres filas, planos medios y primeros
   planos, con cualquier cámara (cEnc, cuTP…).

   LA PLANTA (cm). La pared de las ventanillas está en z = 500 (BUS_MN.ZW) y es frontal. Los asientos dobles van contra ella: el de la
   ventanilla en z 424…496 (centro 460) y el del pasillo en z 348…420 (centro 384); el pasillo, de z 200 a 344 (BUS_MN.PASILLO = 270);
   la fila de asientos del lado de la cámara no se dibuja. Suelo en y = 0, asiento en y = BUS_MN.Y (38), techo a 200.
   Las filas van cada 250 cm; la fila 1 es la de delante (derecha), la 2 la de la 48 y Lina, la 4 la de la caja; hay de la −1 a la 7.

   EL TRUCO: EL AUTOBÚS ESTÁ DIBUJADO EN OBLICUA. Con una vista de lado de verdad, quien va en el pasillo taparía a quien va en la
   ventanilla. Así que todo lo que se acerca a la cámara se desplaza a la izquierda 1,36 cm por cm (BUS_MN.SH): el asiento del pasillo
   queda 103 cm a la izquierda del de la ventanilla de su misma fila, y se ven los respaldos por delante (como mirando desde el morro
   hacia atrás). `BUS_MN.x(bx, z)` da la x del mundo de un punto del autobús (bx a lo largo, z de profundidad); `BUS_MN.asiento(fila,
   'v' | 'p')` da [x, z] para sentar a alguien: `vecTP(put_, t, 'b48', {}, x, z, { y: BUS_MN.Y })`.
   Quien anda por el pasillo: z = BUS_MN.PASILLO, y = 0, cualquier x.

   drawBusMN(t, o): o.gris (0 Almagre: colinas verdes, casas y naranjos … 1 Rejilla: la cuadrícula de torres iguales; lo lejano se vuelve
   gris primero y cada trozo del paisaje cambia a su hora), o.amanece (0 noche cerrada, con los fluorescentes y las bombillas del arcén
   barriendo el pasillo · .5 la franja rosa de antes del alba · 1 mañana fría, con la luz de las ventanillas en el suelo), o.vel (velocidad
   del paisaje; 1 = unos 40 km/h; 0 = parado, sin traqueteo), o.dist (cm recorridos, en vez de t · vel: para frenar sin saltos), o.luz (los
   fluorescentes 0…1; por defecto se apagan solos al amanecer), o.cosas (false: sin el periódico de la fila 3 ni el billete del suelo),
   o.items(put_, t), o.fx(t).
   Además: busCamMN(nombre, k) (cámaras que quedan bien), busBoteMN(t) (el traqueteo, en cm, para sumarlo a la y de quien va sentado).
   COSTE (1280 × 720, sin GPU): 6,5–8,5 ms con cuatro personajes; lo caro es el calco de la pared y el paisaje (por eso el paisaje se pinta
   a media resolución en los planos cortos) y los ~250 polígonos de los asientos.
   ===================================================================== */
const BUSX_MN = {};
const BUS_MN = (() => {
  const ZW = 500, SH = 1.36, P = 250, Y = 38, ZV = 460, ZA = 384;
  const x = (bx, z) => bx - SH * (ZW - z), asiento = (fila, lado = 'v') => { const z = lado === 'p' ? ZA : ZV; return [Math.round(x((2 - fila) * P, z)), z]; };
  const B48 = asiento(2, 'v'), LINA = asiento(2, 'p'), FERMIN = asiento(1, 'p'), CAJA = asiento(4, 'p');
  return { ZW, SH, P, Y, ZV, ZA, PASILLO: 270, TECHO: -200, V: [424, 496], A: [348, 420], F0: -1, F1: 7, x, asiento, B48, LINA, FERMIN, CAJA,
    /* los cuatro primeros son los del guion (la 48, Lina, Fermín, la caja); después, los libres más a mano */
    ASIENTOS: [B48, LINA, FERMIN, CAJA, asiento(1, 'v'), asiento(3, 'v'), asiento(3, 'p'), asiento(4, 'v'), asiento(5, 'v'), asiento(5, 'p'), asiento(0, 'v'), asiento(0, 'p')] };
})();
/* el traqueteo (cm): un temblor fino y, cada 3,7 s, un bache. Las escenas pueden sumarlo a la y de quien va sentado */
function busBoteMN(t) { const p = (t * .27) % 1, j = p < .16 ? Math.sin(p / .16 * TAU) * Math.exp(-p * 16) * 2.4 : 0; return Math.sin(t * 11.3) * .32 + Math.sin(t * 17.9 + 1) * .2 + j; }
/* cámaras que quedan bien (un poco altas, cy −105…−140: así se ve la tapa de los cojines y la fila se lee en profundidad):
   'general' (las filas 1 a 3: Lina, la 48 y Fermín), 'todo' (hasta la fila 4, con la caja), 'trio' (plano medio de los tres), 'dos' (Lina y
   la 48), 'b48', 'lina', 'fermin' (primeros planos), 'caja' (la fila 4), 'ventana' (la ventanilla de la 48, para ver pasar el paisaje).
   k acerca o aleja sin mover el centro */
function busCamMN(n = 'general', k = 1) { const B = BUS_MN, c = (x, z, ps, yc, sy, cz, cy) => cEnc(x, z, ps * k, yc, sy, cz, cy);
  switch (n) {
    case 'todo': return c(-235, 420, 1.62, -86, -30, -100, -140);
    case 'trio': return c(-30, 420, 3.5, -80, 30, -60, -140);
    case 'dos': return c(-106, 420, 5, -74, 30, -60, -125);
    case 'b48': return c(B.B48[0] + 52, B.ZV, 6.4, -70, 30, -100, -105);
    case 'lina': return c(B.LINA[0] + 4, B.ZA, 6.2, -70, 30, -100, -105);
    case 'fermin': return c(B.FERMIN[0] + 14, B.ZA, 5.6, -72, 30, -100, -105);
    case 'caja': return c(B.CAJA[0] + 16, 400, 4.2, -74, 20, -60, -125);
    case 'ventana': return c(B.B48[0] + 30, B.ZW, 4.4, -112, 0, -100, -110);
    default: return c(15, 420, 2.9, -86, -10, -60, -140); } }
/* ---------- ayudas de la oblicua: un polígono y un punto en coordenadas del autobús ---------- */
function busQMN(pts, col) { const SH = BUS_MN.SH, ZW = BUS_MN.ZW, zc = CAM.z + 8, n = pts.length; let cerca = false; for (let i = 0; i < n; i++) if (pts[i][2] < zc) { cerca = true; break; }
  if (col) ctx.fillStyle = col.length === 3 && typeof col !== 'string' ? cssc(col) : col;
  if (cerca) { const P = poly3(pts.map(p => [p[0] - SH * (ZW - p[2]), p[1], p[2]])); if (P && col) ctx.fill(P); return !!P; }
  const f = FOC * CAM.zoom; ctx.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], s = f / (p[2] - CAM.z), x = (p[0] - SH * (ZW - p[2]) - CAM.x) * s + CAM.tx, y = (p[1] - CAM.y) * s + CAM.ty; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); if (col) ctx.fill(); return true; }
const busPMN = (bx, y, z) => PJ(bx - BUS_MN.SH * (BUS_MN.ZW - z), y, z);
/* una caja en oblicua: F = { top, right, left, front } (colores); la cara de la derecha se ve si la cámara (deshecha la oblicua) queda a su derecha */
function busCajaMN(x0, x1, y0, y1, z0, z1, F) { const cbx = CAM.x + BUS_MN.SH * (BUS_MN.ZW - CAM.z);
  if (F.top && CAM.y < y0) busQMN([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], F.top);
  if (F.right && cbx > x1) busQMN([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], F.right); else if (F.left && cbx < x0) busQMN([[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], F.left);
  if (F.front) busQMN([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], F.front); }
/* un trazo por puntos del autobús (cromados, costuras) */
function busLMN(pts, col, w) { const z = pts[0][2]; if (z - CAM.z < 12) return; ctx.strokeStyle = typeof col === 'string' ? col : cssc(col); ctx.lineWidth = Math.max(.7 / U, w * PS(z)); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  pts.forEach((p, i) => { const q = busPMN(p[0], p[1], Math.max(p[2], CAM.z + 12)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.lineCap = 'butt'; }

/* =========================== LO QUE SE PINTA UNA VEZ =========================== */
/* una tesela del paisaje: un lienzo transparente con las cosas de pie sobre su borde de abajo; `pinta(g, w, h, r, luz)` la dibuja de día y
   apunta en `luz` las ventanas que se encienden de noche ([x, y, w, h, color]). La de noche sale de la de día: silueta azul y luces */
function busTeselaMN(w, h, seed, pinta, o = {}) { const dia = mk(w, h), g = dia.getContext('2d'), luz = []; pinta(g, w, h, mulberry32(seed), luz);
  const noche = mk(w, h), n = noche.getContext('2d'); n.drawImage(dia, 0, 0); n.globalCompositeOperation = 'source-atop'; n.fillStyle = cssc(o.sombra || [12, 16, 34], o.sa ?? .88); n.fillRect(0, 0, w, h); n.globalCompositeOperation = 'source-over';
  for (const [x, y, ww, hh, c] of luz) { n.fillStyle = c; n.fillRect(x, y, ww, hh); }
  if (o.barrido) return { dia: busBarridoMN(dia, o.barrido), noche: busBarridoMN(noche, o.barrido), w, h };
  return { dia, noche, w, h }; }
/* el barrido del movimiento, horneado: la misma imagen sumada n veces corrida en horizontal (las teselas son periódicas: da la vuelta) */
function busBarridoMN(c, px) { const o = mk(c.width, c.height), g = o.getContext('2d'), n = Math.max(2, Math.round(px / 1.5)); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 / n;
  for (let i = 0; i < n; i++) { const dx = (i / (n - 1) - .5) * px; g.drawImage(c, dx, 0); g.drawImage(c, dx - c.width, 0); g.drawImage(c, dx + c.width, 0); } return o; }
/* un monte con el perfil que baja a cero en los bordes de la tesela (así cualquier tesela casa con cualquiera) */
function busMonteMN(g, w, h, x0, x1, alto, col, r, o = {}) { const n = 60, f1 = 1 + r() * 2, f2 = 3 + r() * 3, p1 = r() * 9, p2 = r() * 9, Y = x => { const u = (x - x0) / (x1 - x0), e = Math.pow(Math.sin(clamp(u) * PI), o.pico ?? .8); return h - alto * e * (.72 + .2 * Math.sin(u * f1 * PI + p1) + .08 * Math.sin(u * f2 * PI + p2)); };
  g.beginPath(); g.moveTo(x0, h); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n); g.lineTo(x, Y(x)); } g.lineTo(x1, h); g.closePath();
  const gr = g.createLinearGradient(0, h - alto, 0, h); gr.addColorStop(0, cssc(shc(col, o.luz ?? .12))); gr.addColorStop(1, cssc(shc(col, o.pie ?? -.06))); g.fillStyle = gr; g.fill(); return Y; }
/* una casita encalada con su tejado de teja (y su ventana, que de noche se enciende) */
function busCasaMN(g, x, y, k, r, luz, o = {}) { const w = (9 + r() * 6) * k, hh = (6 + r() * 3) * k; g.fillStyle = o.pared || 'rgb(238,234,222)'; g.fillRect(x, y - hh, w, hh); g.fillStyle = 'rgba(120,130,150,.35)'; g.fillRect(x + w * .62, y - hh, w * .38, hh);
  g.fillStyle = o.teja || 'rgb(186,104,70)'; g.beginPath(); g.moveTo(x - k, y - hh); g.lineTo(x + w * .5, y - hh - 3.4 * k); g.lineTo(x + w + k, y - hh); g.closePath(); g.fill();
  g.fillStyle = 'rgb(70,74,90)'; g.fillRect(x + w * .2, y - hh * .68, 1.6 * k, 2 * k); if (r() < .75) luz.push([x + w * .2, y - hh * .68, 1.6 * k, 2 * k, 'rgb(255,214,140)']); if (w > 11 * k) { g.fillRect(x + w * .52, y - hh * .68, 1.6 * k, 2 * k); if (r() < .4) luz.push([x + w * .52, y - hh * .68, 1.6 * k, 2 * k, 'rgb(255,200,120)']); } }
/* un naranjo: copa redonda en dos verdes y sus naranjas */
function busNaranjoMN(g, x, y, rr, r, o = {}) { if (rr > 5) { g.fillStyle = 'rgb(96,74,56)'; g.fillRect(x - rr * .09, y - rr * .9, rr * .18, rr * .9); }
  g.fillStyle = o.c0 || 'rgb(62,112,66)'; g.beginPath(); g.arc(x, y - rr * 1.25, rr, 0, TAU); g.fill(); g.fillStyle = o.c1 || 'rgb(92,146,78)'; g.beginPath(); g.arc(x - rr * .25, y - rr * 1.45, rr * .66, 0, TAU); g.fill();
  if (rr > 2.4) { g.fillStyle = 'rgb(246,150,44)'; const n = rr > 8 ? 9 : 4; for (let i = 0; i < n; i++) { const a = r() * TAU, d = r() * rr * .78, s = Math.max(.9, rr * .13); g.beginPath(); g.arc(x + Math.cos(a) * d, y - rr * 1.25 + Math.sin(a) * d, s, 0, TAU); g.fill(); } } }
/* una torre de Rejilla (todas iguales): el cuerpo, la cara en sombra, la retícula de ventanas y la antena. Las ventanas encendidas siguen
   el mismo dibujo en todas (son la misma torre) */
function busTorreMN(g, x, y, w, hh, luz, o = {}) { const c = o.c || [132, 136, 146]; g.fillStyle = cssc(c); g.fillRect(x, y - hh, w, hh); g.fillStyle = cssc(shc(c, -.16)); g.fillRect(x + w * .72, y - hh, w * .28, hh); g.fillStyle = cssc(shc(c, .14)); g.fillRect(x, y - hh, w, Math.max(1, hh * .012));
  const cw = o.cw ?? 5, ch = o.ch ?? 6, nx = Math.floor((w - 3) / cw), ny = Math.floor((hh - 5) / ch), mx = (w - nx * cw) / 2;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const xx = x + mx + i * cw, yy = y - hh + 4 + j * ch; g.fillStyle = cssc(shc(c, i >= nx * .72 ? -.42 : -.3)); g.fillRect(xx + .6, yy, cw - 1.4, ch - 2.2); if (hsh(i * 7 + j * 13, 77) < (o.lit ?? .34)) luz.push([xx + .6, yy, cw - 1.4, ch - 2.2, hsh(i, j) < .12 ? 'rgb(255,226,170)' : 'rgb(196,216,250)']); }
  if (o.antena !== false) { g.fillStyle = cssc(shc(c, -.2)); g.fillRect(x + w * .5 - .6, y - hh - hh * .09, 1.2, hh * .09); luz.push([x + w * .5 - 1, y - hh - hh * .09 - 1, 2, 2, 'rgb(255,70,60)']); } }
function busPaisajePaintMN() { const X = BUSX_MN;
  /* ---- LEJOS (62,5 cm por píxel): la sierra de Almagre / el horizonte de torres de Rejilla ---- */
  X.lejosA = [0, 1].map(v => busTeselaMN(768, 96, 2210 + v, (g, w, h, r) => { busMonteMN(g, w, h, -40, w * .62, 50 + v * 16, [142, 164, 186], r, { pico: .7 }); busMonteMN(g, w, h, w * .3, w + 40, 62 - v * 14, [128, 154, 176], r, { pico: .75 }); busMonteMN(g, w, h, w * .08, w * .9, 30, [122, 156, 150], r, { pico: .6 }); }, { sombra: [14, 18, 38], sa: .93 }));
  X.lejosR = [busTeselaMN(768, 96, 2215, (g, w, h, r, luz) => { for (let i = 0; i < 12; i++) busTorreMN(g, 21 + i * 64, h, 22, 58, luz, { c: [160, 166, 176], cw: 3.4, ch: 4.2, lit: .2 }); g.fillStyle = 'rgba(176,182,192,.5)'; g.fillRect(0, h - 22, w, 22); }, { sombra: [16, 20, 40], sa: .9 })];
  /* ---- EN MEDIO (15,6 cm por píxel): colinas con huertos de naranjos en hileras y casas blancas / la cuadrícula de torres ---- */
  X.medioA = [0, 1].map(v => busTeselaMN(1024, 192, 2220 + v, (g, w, h, r, luz) => {
    const Y1 = busMonteMN(g, w, h, 20, w * .66, 78 + v * 14, [126, 160, 122], r, { pico: .7 }), Y2 = busMonteMN(g, w, h, w * .36, w - 16, 64 + (1 - v) * 20, [112, 152, 104], r, { pico: .75 });
    /* los bancales: franjas de otro verde que siguen la ladera, y las hileras de naranjos */
    for (const [Yf, xa, xb] of [[Y1, 60, w * .6], [Y2, w * .42, w - 60]]) { for (let k = 0; k < 5; k++) { const a = lerp(xa, xb, r()), b = a + 50 + r() * 90, d = 6 + r() * 14; g.fillStyle = `rgba(${r() < .5 ? '168,186,112' : '86,128,84'},.4)`; g.beginPath(); for (let x = a; x <= b; x += 6) g.lineTo(x, Yf(x) + d); for (let x = b; x >= a; x -= 6) g.lineTo(x, Yf(x) + d + 8 + r() * 3); g.closePath(); g.fill(); }
      for (let k = 0; k < 4; k++) { const a = lerp(xa, xb - 90, r()), d0 = 8 + r() * 26; for (let f = 0; f < 3; f++) for (let x = a; x < a + 84; x += 7) { const yy = Yf(x) + d0 + f * 7; if (yy < h - 3) busNaranjoMN(g, x + f * 2, yy + 2.6, 2.7, r); } } }
    for (let k = 0; k < 5 + v * 3; k++) { const x = v ? w * .5 + (r() - .5) * 150 : 80 + r() * (w - 190), Yf = x < w * .5 ? Y1 : Y2, yy = Math.min(h - 2, Math.max(Y1(x), 0) > Y2(x) ? Y2(x) : Yf(x)) + 6 + r() * 20; if (yy < h - 1) busCasaMN(g, x, yy, 1, r, luz); }
    if (v) { const x = w * .5, yy = Math.min(Y1(x), Y2(x)) + 8; g.fillStyle = 'rgb(232,226,210)'; g.fillRect(x - 3, yy - 26, 6, 26); g.fillStyle = 'rgb(176,98,66)'; g.beginPath(); g.moveTo(x - 4.4, yy - 26); g.lineTo(x, yy - 34); g.lineTo(x + 4.4, yy - 26); g.fill(); g.fillStyle = 'rgb(60,62,80)'; g.fillRect(x - 1, yy - 23, 2, 3.4); luz.push([x - 1, yy - 23, 2, 3.4, 'rgb(255,220,150)']); }
    for (let k = 0; k < 9; k++) { const x = 40 + r() * (w - 80), yy = Math.min(Y1(x), Y2(x)) + 4 + r() * 12; if (yy > h - 2) continue; g.fillStyle = 'rgb(52,84,62)'; g.beginPath(); g.moveTo(x - 1.8, yy); g.lineTo(x, yy - 11 - r() * 5); g.lineTo(x + 1.8, yy); g.fill(); } }));
  X.medioR = [busTeselaMN(1024, 192, 2225, (g, w, h, r, luz) => { for (let i = 0; i < 8; i++) busTorreMN(g, 41 + i * 128, h, 46, 124, luz, { c: [136, 140, 150], cw: 5, ch: 6.2 }); g.fillStyle = 'rgb(128,132,140)'; g.fillRect(0, h - 5, w, 5); g.fillStyle = 'rgba(160,166,176,.34)'; g.fillRect(0, h - 40, w, 40); })];
  /* ---- CERCA (6,8 cm por píxel): el huerto, el cortijo y la tapia / los bloques de oficinas y la valla de Sinergia ---- */
  X.cercaA = [0, 1].map(v => busTeselaMN(1024, 256, 2230 + v, (g, w, h, r, luz) => {
    const Yf = busMonteMN(g, w, h, 0, w, 54 + v * 22, [104, 148, 90], r, { pico: .55, luz: .1 });
    for (let k = 0; k < 16; k++) { const y0 = h - 6 - k * 5; g.strokeStyle = `rgba(74,112,66,${.16 + (k % 2) * .1})`; g.lineWidth = 1.4; g.beginPath(); for (let x = 0; x <= w; x += 16) { const yy = Math.max(Yf(x) + 3, y0 - Math.sin(x / w * PI) * k * 2.2); x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
    if (!v) { /* el cortijo */ const x = w * .56, yy = Yf(x) + 30; g.fillStyle = 'rgb(240,236,224)'; g.fillRect(x, yy - 40, 96, 40); g.fillRect(x + 96, yy - 28, 44, 28); g.fillStyle = 'rgba(110,124,150,.3)'; g.fillRect(x + 64, yy - 40, 32, 40); g.fillRect(x + 124, yy - 28, 16, 28);
      g.fillStyle = 'rgb(190,106,70)'; g.beginPath(); g.moveTo(x - 6, yy - 40); g.lineTo(x + 48, yy - 62); g.lineTo(x + 102, yy - 40); g.closePath(); g.fill(); g.beginPath(); g.moveTo(x + 94, yy - 28); g.lineTo(x + 118, yy - 40); g.lineTo(x + 144, yy - 28); g.closePath(); g.fill(); g.fillStyle = 'rgb(160,84,56)'; for (let i = 0; i < 9; i++) g.fillRect(x + 2 + i * 11, yy - 46 - Math.min(i, 8 - i) * 3.6, 1.4, 5);
      g.fillStyle = 'rgb(226,220,206)'; g.fillRect(x + 72, yy - 72, 9, 16); g.fillStyle = 'rgb(96,72,56)'; g.fillRect(x + 40, yy - 20, 12, 20); g.fillStyle = 'rgb(62,70,92)'; for (const wx of [14, 68]) { g.fillRect(x + wx, yy - 30, 10, 12); luz.push([x + wx, yy - 30, 10, 12, 'rgb(255,214,140)']); } g.fillRect(x + 110, yy - 20, 8, 9);
      g.fillStyle = 'rgb(58,118,150)'; for (const wx of [12, 66]) { g.fillRect(x + wx - 3, yy - 31, 3, 14); g.fillRect(x + wx + 10, yy - 31, 3, 14); } }
    else { /* el pozo y el almacén de aperos */ const x = w * .3, yy = Yf(x) + 28; g.fillStyle = 'rgb(214,206,190)'; g.fillRect(x, yy - 16, 24, 16); g.fillStyle = 'rgb(120,90,66)'; g.fillRect(x + 2, yy - 38, 2.4, 22); g.fillRect(x + 19.6, yy - 38, 2.4, 22); g.fillStyle = 'rgb(186,104,70)'; g.beginPath(); g.moveTo(x - 4, yy - 36); g.lineTo(x + 12, yy - 48); g.lineTo(x + 28, yy - 36); g.fill();
      const x2 = w * .7, y2 = Yf(x2) + 34; g.fillStyle = 'rgb(232,226,212)'; g.fillRect(x2, y2 - 30, 64, 30); g.fillStyle = 'rgb(176,98,66)'; g.beginPath(); g.moveTo(x2 - 4, y2 - 30); g.lineTo(x2 + 68, y2 - 40); g.lineTo(x2 + 68, y2 - 30); g.fill(); g.fillStyle = 'rgb(88,110,84)'; g.fillRect(x2 + 22, y2 - 22, 20, 22); }
    /* las hileras de naranjos, de atrás adelante */
    for (let f = 0; f < 4; f++) { const rr = 9 + f * 2.6, paso = rr * 2.7; for (let x = (f % 2) * paso * .5 + 8; x < w - 6; x += paso) { const yy = Yf(x) + 14 + f * 17; if (yy > h + 4 || (!v && x > w * .52 && x < w * .72 && f < 3) || (v && ((x > w * .27 && x < w * .35) || (x > w * .67 && x < w * .79)) && f < 2)) continue; g.fillStyle = 'rgba(40,70,50,.25)'; g.beginPath(); g.ellipse(x + rr * .3, yy, rr * .9, rr * .22, 0, 0, TAU); g.fill(); busNaranjoMN(g, x, yy, rr, r); } }
    /* la tapia de piedra seca, con sus matas */
    g.fillStyle = 'rgb(176,168,150)'; g.fillRect(0, h - 15, w, 15); for (let x = 0; x < w; x += 9 + r() * 7) { g.fillStyle = `rgba(${r() < .5 ? '120,112,98' : '214,206,186'},.5)`; g.fillRect(x, h - 15 + r() * 9, 6 + r() * 5, 4); } g.fillStyle = 'rgba(255,250,236,.4)'; g.fillRect(0, h - 15, w, 1.4);
    for (let i = 0; i < 20; i++) { const x = r() * w; g.fillStyle = r() < .5 ? 'rgb(96,140,78)' : 'rgb(74,118,70)'; g.beginPath(); g.ellipse(x, h - 15, 8 + r() * 9, 4 + r() * 5, 0, PI, TAU); g.fill(); } }));
  X.cercaR = [busTeselaMN(1024, 256, 2235, (g, w, h, r, luz) => {
    /* dos bloques iguales, la valla publicitaria en el hueco y el muro de hormigón */
    for (const x of [40, 552]) { busTorreMN(g, x, h - 12, 300, 112, luz, { c: [124, 128, 138], cw: 12.5, ch: 14, antena: false, lit: .3 }); g.fillStyle = 'rgb(96,100,110)'; g.fillRect(x - 4, h - 129, 308, 6); g.fillStyle = 'rgb(84,88,98)'; for (const dx of [30, 130, 230]) g.fillRect(x + dx, h - 138, 30, 10); }
    { const x = 381, y = h - 118; g.fillStyle = 'rgb(86,90,98)'; g.fillRect(x + 20, y, 5, 110); g.fillRect(x + 104, y, 5, 110); g.fillStyle = 'rgb(214,212,204)'; g.fillRect(x, y, 130, 54); g.strokeStyle = 'rgb(96,100,108)'; g.lineWidth = 2.4; g.strokeRect(x, y, 130, 54);
      g.fillStyle = 'rgb(70,74,84)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', x + 65, y + 21); g.font = '600 10.5px "Josefin Sans", sans-serif'; g.fillStyle = 'rgb(116,118,126)'; g.fillText('TODO EN SU SITIO', x + 65, y + 42); luz.push([x + 4, y + 4, 122, 3, 'rgba(220,232,255,.8)']); }
    { const x = 893, y = h - 118; g.fillStyle = 'rgb(86,90,98)'; g.fillRect(x + 20, y, 5, 110); g.fillRect(x + 104, y, 5, 110); g.fillStyle = 'rgb(206,206,202)'; g.fillRect(x, y, 130, 54); g.strokeStyle = 'rgb(96,100,108)'; g.lineWidth = 2.4; g.strokeRect(x, y, 130, 54);
      g.fillStyle = 'rgb(84,88,98)'; g.font = '21px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SIN SUSTOS.', x + 65, y + 17); g.fillText('SIN SORPRESAS.', x + 65, y + 38); }
    g.fillStyle = 'rgb(150,152,158)'; g.fillRect(0, h - 22, w, 22); g.fillStyle = 'rgb(176,178,184)'; g.fillRect(0, h - 22, w, 2); g.fillStyle = 'rgba(70,72,82,.5)'; for (let x = 0; x < w; x += 32) g.fillRect(x, h - 20, 1.4, 20); })];
  /* ---- EL ARCÉN (3,1 cm por píxel, con el barrido del movimiento). Por la ventanilla solo se ve la franja de 20 a 105 px sobre el borde de
     abajo (lo demás queda por encima o por debajo del cristal): ahí van la valla de alambre, las matas y la bombilla del poste / el
     quitamiedos, la señal y la farola baja de Rejilla ---- */
  X.arcenA = [busTeselaMN(768, 256, 2240, (g, w, h, r, luz) => { g.fillStyle = 'rgb(112,84,62)'; g.fillRect(w / 2 - 4, 26, 8, h); g.fillStyle = 'rgb(140,108,80)'; g.fillRect(w / 2 - 4, 26, 2.4, h);
    /* la valla: estacas y dos alambres */
    g.strokeStyle = 'rgba(70,62,56,.8)'; g.lineWidth = 1.2; for (const y of [h - 62, h - 44]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = 'rgb(126,98,72)'; for (let x = 24; x < w; x += 96) { g.fillRect(x, h - 70, 5, 70); g.fillStyle = 'rgb(150,120,90)'; g.fillRect(x, h - 70, 1.6, 70); g.fillStyle = 'rgb(126,98,72)'; }
    for (let i = 0; i < 12; i++) { const x = r() * w, rr = 16 + r() * 26; if (Math.abs(x - w / 2) < 40) continue; g.fillStyle = r() < .5 ? 'rgb(84,128,74)' : 'rgb(104,146,84)'; g.beginPath(); g.ellipse(x, h, rr * 1.5, rr, 0, PI, TAU); g.fill(); g.fillStyle = 'rgba(150,186,110,.5)'; g.beginPath(); g.ellipse(x - rr * .3, h - rr * .3, rr * .7, rr * .4, 0, PI, TAU); g.fill(); }
    /* la bombilla del poste, con su pantalla de chapa (de noche es lo único que se ve pasar por el campo) */
    g.fillStyle = 'rgb(96,72,54)'; g.fillRect(w / 2 + 4, h - 96, 30, 3); g.fillStyle = 'rgb(70,84,76)'; g.beginPath(); g.moveTo(w / 2 + 20, h - 93); g.lineTo(w / 2 + 48, h - 93); g.lineTo(w / 2 + 41, h - 101); g.lineTo(w / 2 + 27, h - 101); g.fill(); g.fillStyle = 'rgb(236,232,214)'; g.fillRect(w / 2 + 30, h - 93, 8, 6);
    luz.push([w / 2 + 10, h - 100, 48, 44, 'rgba(255,206,130,.42)'], [w / 2 - 14, h - 74, 96, 40, 'rgba(255,206,130,.16)'], [w / 2 + 26, h - 94, 16, 9, 'rgb(255,240,200)']);
    /* el mojón: A-7 */ g.fillStyle = 'rgb(236,232,220)'; g.beginPath(); g.roundRect(150, h - 58, 26, 58, [10, 10, 0, 0]); g.fill(); g.fillStyle = 'rgb(206,70,56)'; g.beginPath(); g.roundRect(150, h - 58, 26, 15, [10, 10, 0, 0]); g.fill(); }, { barrido: 26 })];
  X.arcenR = [busTeselaMN(768, 256, 2245, (g, w, h, r, luz) => { g.fillStyle = 'rgb(120,124,132)'; g.fillRect(w / 2 - 3.4, 20, 6.8, h); g.fillStyle = 'rgb(150,154,162)'; g.fillRect(w / 2 - 3.4, 20, 2, h); g.fillStyle = 'rgb(108,112,120)'; g.fillRect(w / 2 - 3.4, h - 98, 56, 5); g.fillStyle = 'rgb(206,210,216)'; g.fillRect(w / 2 + 30, h - 93, 24, 4);
    luz.push([w / 2 + 14, h - 98, 56, 46, 'rgba(214,228,255,.42)'], [w / 2 - 10, h - 70, 104, 38, 'rgba(214,228,255,.16)'], [w / 2 + 28, h - 94, 28, 7, 'rgb(236,242,255)']);
    g.fillStyle = 'rgb(140,144,150)'; g.fillRect(0, h - 44, w, 14); g.fillStyle = 'rgb(176,180,186)'; g.fillRect(0, h - 44, w, 2.4); g.fillStyle = 'rgb(104,108,116)'; for (let x = 32; x < w; x += 96) g.fillRect(x, h - 44, 6, 44);
    /* la señal: REJILLA */ g.fillStyle = 'rgb(108,112,120)'; g.fillRect(168, h - 70, 4, 70); g.fillStyle = 'rgb(226,226,222)'; g.fillRect(132, h - 102, 76, 34); g.fillStyle = 'rgb(84,88,98)'; g.font = '19px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('REJILLA', 170, h - 84); }, { barrido: 26 })];
  X.estrellas = Array.from({ length: 46 }, (_, i) => [hsh(i, 61), hsh(i, 62), .3 + hsh(i, 63) * .7]);
}
/* un módulo de la pared de las ventanillas (250 × 200 cm, a 3 px/cm): la moldura del techo con su cartel, el marco de aluminio con la goma,
   el hueco del cristal (transparente: detrás pasa el paisaje), el alféizar, el panel de formica, la rejilla de la calefacción y el rodapié.
   v: 0 el cartel de la línea · 1…3 anuncios */
function busModuloMN(v) { const T = tex(250, 200, 3), g = T.g, r = mulberry32(2260 + v * 7); let gr;
  /* la moldura curva del techo */
  gr = g.createLinearGradient(0, 0, 0, 37); gr.addColorStop(0, 'rgb(232,228,214)'); gr.addColorStop(.7, 'rgb(208,204,190)'); gr.addColorStop(1, 'rgb(180,176,164)'); g.fillStyle = gr; g.fillRect(0, 0, 250, 37);
  /* el panel de debajo: formica gris azulada, la moldura de aluminio y el rodapié estriado */
  gr = g.createLinearGradient(0, 132, 0, 178); gr.addColorStop(0, 'rgb(140,154,168)'); gr.addColorStop(1, 'rgb(156,168,180)'); g.fillStyle = gr; g.fillRect(0, 132, 250, 46);
  g.fillStyle = 'rgb(112,116,124)'; g.fillRect(0, 178, 250, 22); for (let y = 181; y < 200; y += 3.2) { g.fillStyle = 'rgba(210,214,222,.3)'; g.fillRect(0, y, 250, .9); g.fillStyle = 'rgba(40,42,52,.3)'; g.fillRect(0, y + .9, 250, .9); }
  g.fillStyle = 'rgb(196,200,206)'; g.fillRect(0, 176, 250, 2.4); g.fillStyle = 'rgba(60,62,72,.5)'; g.fillRect(0, 178.4, 250, 1);
  /* los montantes entre ventanillas (medio a cada lado del módulo) */
  gr = g.createLinearGradient(0, 37, 0, 132); gr.addColorStop(0, 'rgb(190,186,174)'); gr.addColorStop(1, 'rgb(206,202,190)'); g.fillStyle = gr; g.fillRect(0, 37, 250, 95);
  g.fillStyle = 'rgba(70,66,60,.35)'; g.fillRect(0, 0, .8, 178); g.fillRect(249.2, 0, .8, 178);
  /* la rejilla de la calefacción */
  g.fillStyle = 'rgb(108,118,130)'; g.beginPath(); g.roundRect(64, 148, 122, 20, 2); g.fill(); g.fillStyle = 'rgb(46,50,60)'; for (let x = 68; x < 182; x += 4.6) g.fillRect(x, 151, 2.4, 14); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(64, 148, 122, .8);
  /* remaches */ g.fillStyle = 'rgba(90,96,108,.8)'; for (const [x, y] of [[8, 138], [242, 138], [8, 172], [242, 172], [125, 138], [125, 172]]) { g.beginPath(); g.arc(x, y, 1.1, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x - .7, y - .9, .7, .6); g.fillStyle = 'rgba(90,96,108,.8)'; }
  /* la pegatina de siempre y lo que alguien rayó con una llave */
  if (v === 1) { g.save(); g.translate(206, 156); g.rotate(-.04); g.fillStyle = 'rgb(236,226,150)'; g.fillRect(-17, -6, 34, 12); g.fillStyle = 'rgb(60,56,50)'; g.font = '700 3.1px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NO APOYE LOS PIES', 0, -2); g.fillText('EN EL ASIENTO', 0, 2.4); g.restore(); }
  if (v === 2) { g.strokeStyle = 'rgba(226,232,240,.5)'; g.lineWidth = .5; g.beginPath(); g.moveTo(30, 160); g.lineTo(36, 150); g.lineTo(40, 160); g.moveTo(44, 150); g.lineTo(44, 160); g.lineTo(50, 160); g.stroke(); }
  texDesgaste(T, { seed: 2270 + v, ao: [5, 12, 0, 0], aoA: .32, col: [40, 40, 60], mugre: 34, mugreA: .34, mugreCol: [100, 96, 92], rozaduras: { y: 138, h: 36, n: 46 }, manchas: 3, manchaR: 22, manchaCol: [120, 116, 110] });
  /* el cartel de la moldura, entre dos carriles de aluminio */
  g.fillStyle = 'rgb(150,154,160)'; g.fillRect(14, 5.4, 222, 1.2); g.fillRect(14, 32.4, 222, 1.2); g.textBaseline = 'middle';
  if (v === 0) { g.fillStyle = 'rgb(244,238,220)'; g.fillRect(16, 7, 218, 25); g.fillStyle = 'rgb(232,140,50)'; g.beginPath(); g.arc(31, 19.5, 9.4, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = '700 14px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.fillText('7', 31, 20.4);
    g.fillStyle = 'rgb(70,50,40)'; g.font = '13.5px "Bebas Neue", sans-serif'; g.textAlign = 'left'; g.fillText('LÍNEA 7 · ALMAGRE – REJILLA', 46, 14.8);
    /* el recorrido: una raya con sus paradas, verde en Almagre y gris al llegar */
    gr = g.createLinearGradient(48, 0, 226, 0); gr.addColorStop(0, 'rgb(96,160,90)'); gr.addColorStop(.55, 'rgb(150,170,120)'); gr.addColorStop(1, 'rgb(130,134,142)'); g.fillStyle = gr; g.fillRect(48, 24.4, 178, 1.6);
    ['PLAZA', 'MERCADO', 'RIBERA', 'CRUCE', 'POLÍGONO', 'SINERGIA'].forEach((s, i) => { const x = 50 + i * 34.6; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 25.2, 2.1, 0, TAU); g.fill(); g.strokeStyle = i > 3 ? 'rgb(110,114,122)' : 'rgb(80,140,76)'; g.lineWidth = .9; g.stroke(); g.fillStyle = 'rgb(110,96,84)'; g.font = '600 2.9px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.fillText(s, x, 29.6); }); }
  else if (v === 1) { g.fillStyle = 'rgb(214,214,210)'; g.fillRect(16, 7, 218, 25); g.fillStyle = 'rgb(72,76,86)'; g.font = '14px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SINERGIA S.A. · DUERMA MENOS, RINDA MÁS', 125, 16); g.fillStyle = 'rgb(128,130,138)'; g.font = '600 4.6px "Josefin Sans", sans-serif'; g.fillText('PLAZAS DE BECARIO · PREGUNTE EN LA TORRE', 125, 27); }
  else if (v === 2) { g.fillStyle = 'rgb(250,232,196)'; g.fillRect(16, 7, 218, 25); g.fillStyle = 'rgb(120,70,40)'; g.font = '700 13px "Playfair Display", serif'; g.textAlign = 'center'; g.fillText('Molienda · café de verdad', 125, 16); g.fillStyle = 'rgb(170,110,70)'; g.font = '600 4.6px "Josefin Sans", sans-serif'; g.fillText('PLAZA MAYOR, ALMAGRE · EL DESAYUNO, SIN PRISA', 125, 27);
    g.fillStyle = 'rgb(160,90,50)'; g.beginPath(); g.roundRect(26, 13, 13, 11, [1, 1, 5, 5]); g.fill(); g.strokeStyle = 'rgb(160,90,50)'; g.lineWidth = 1.6; g.beginPath(); g.arc(40, 18, 3.4, -1.2, 1.2); g.stroke(); }
  else { g.fillStyle = 'rgb(40,46,84)'; g.fillRect(16, 7, 218, 25); g.fillStyle = 'rgb(250,226,150)'; g.beginPath(); g.arc(34, 19.5, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,46,84)'; g.beginPath(); g.arc(37.6, 17.6, 7, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,236,200)'; g.font = '14px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('RADIO MEDIALUNA · 97.7', 132, 16); g.fillStyle = 'rgb(180,190,230)'; g.font = '600 4.6px "Josefin Sans", sans-serif'; g.fillText('LA VOZ DE ALMAGRE, TAMBIÉN DE MADRUGADA', 132, 27); }
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(16, 7, 218, 1); g.fillStyle = 'rgba(40,36,30,.2)'; g.fillRect(16, 31, 218, 1);
  /* el marco: aluminio por fuera, la goma negra y el hueco */
  gr = g.createLinearGradient(0, 36, 0, 138); gr.addColorStop(0, 'rgb(190,194,200)'); gr.addColorStop(.5, 'rgb(142,146,154)'); gr.addColorStop(1, 'rgb(176,180,188)'); g.fillStyle = gr; g.beginPath(); g.roundRect(13, 36, 224, 100, 15); g.fill(); g.strokeStyle = 'rgba(60,62,72,.55)'; g.lineWidth = .8; g.stroke();
  g.fillStyle = 'rgb(28,30,36)'; g.beginPath(); g.roundRect(16.4, 38.6, 217.2, 94.8, 12.6); g.fill();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.roundRect(19, 41, 212, 90, 10.4); g.fill(); g.restore();
  /* el cristal: el polvo de las esquinas, dos brillos en diagonal y la marca de una frente */
  g.save(); g.beginPath(); g.roundRect(19, 41, 212, 90, 10.4); g.clip();
  for (const [x, y] of [[19, 41], [231, 41], [19, 131], [231, 131]]) { const rg = g.createRadialGradient(x, y, 0, x, y, 34); rg.addColorStop(0, 'rgba(214,208,190,.3)'); rg.addColorStop(1, 'rgba(214,208,190,0)'); g.fillStyle = rg; g.fillRect(x - 34, y - 34, 68, 68); }
  gr = g.createLinearGradient(0, 131, 0, 104); gr.addColorStop(0, 'rgba(206,202,188,.24)'); gr.addColorStop(1, 'rgba(206,202,188,0)'); g.fillStyle = gr; g.fillRect(19, 104, 212, 27);
  g.fillStyle = 'rgba(255,255,255,.07)'; for (const [x, w] of [[64 + v * 22, 20], [96 + v * 22, 7]]) { g.beginPath(); g.moveTo(x + 40, 41); g.lineTo(x + 40 + w, 41); g.lineTo(x + w - 14, 131); g.lineTo(x - 14, 131); g.closePath(); g.fill(); }
  if (v === 3) { const rg = g.createRadialGradient(170, 96, 0, 170, 96, 11); rg.addColorStop(0, 'rgba(236,236,230,.16)'); rg.addColorStop(1, 'rgba(236,236,230,0)'); g.fillStyle = rg; g.fillRect(158, 84, 24, 24); }
  g.restore();
  /* el travesaño del ventanillo de arriba, con su tirador */
  gr = g.createLinearGradient(0, 58.4, 0, 62); gr.addColorStop(0, 'rgb(206,210,216)'); gr.addColorStop(1, 'rgb(120,124,132)'); g.fillStyle = gr; g.fillRect(19, 58.4, 212, 3.4); g.fillStyle = 'rgb(40,42,50)'; g.fillRect(118, 55.4, 14, 3); g.fillRect(124.2, 41, 1.6, 17.4);
  g.strokeStyle = 'rgba(226,230,236,.55)'; g.lineWidth = .7; g.beginPath(); g.roundRect(19, 41, 212, 90, 10.4); g.stroke();
  /* el alféizar */
  gr = g.createLinearGradient(0, 133, 0, 139); gr.addColorStop(0, 'rgb(226,230,236)'); gr.addColorStop(.4, 'rgb(170,174,182)'); gr.addColorStop(1, 'rgb(100,104,114)'); g.fillStyle = gr; g.fillRect(6, 133.6, 238, 4.4); g.fillStyle = 'rgba(30,30,44,.28)'; g.fillRect(6, 138, 238, 3.4);
  /* el pulsador de PARADA, en el montante */
  g.fillStyle = 'rgb(236,196,60)'; g.beginPath(); g.roundRect(240.6, 80, 8.4, 15, 1.6); g.fill(); g.fillStyle = 'rgb(206,56,50)'; g.beginPath(); g.arc(244.8, 85, 2.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(243.4, 83.2, 1.2, .9); g.fillStyle = 'rgb(70,56,30)'; g.font = '700 2.1px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.fillText('STOP', 244.8, 91.4);
  return T; }
function busPaintMN() { if (BUSX_MN.ok) return; BUSX_MN.ok = 1; busPaisajePaintMN(); BUSX_MN.mod = [0, 1, 2, 3].map(busModuloMN);
  /* la misma pared a media resolución, para los planos generales (reducir 750 px a 380 en cada cuadro cuesta el doble) */
  BUSX_MN.mod2 = BUSX_MN.mod.map(T => { const c = mk(T.c.width / 2, T.c.height / 2), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(T.c, 0, 0, c.width, c.height); return { c, g, w: T.w, h: T.h, d: T.d / 2 }; }); }
LOAD_MO.push(['Arrancando el siete…', busPaintMN]);

/* =========================== EL PAISAJE QUE PASA =========================== */
/* las capas: [teselas de Almagre, teselas de Rejilla, profundidad detrás de la pared (cm), cm por píxel, umbral de `gris` en que empieza a
   volverse cuadrícula, color del suelo de Almagre, de Rejilla]. Lo lejano se vuelve gris primero: Rejilla asoma por el horizonte */
const BUS_CAPAS_MN = [['lejosA', 'lejosR', 60000, 62.5, 0, [150, 176, 156], [158, 162, 170]], ['medioA', 'medioR', 14000, 15.6, .16, [118, 158, 108], [140, 144, 152]],
  ['cercaA', 'cercaR', 4200, 6.8, .34, [100, 146, 88], [124, 128, 136]], ['arcenA', 'arcenR', 1000, 3.1, .5, null, null]];
const busNocheMN = c => [c[0] * .09 + 7, c[1] * .11 + 10, c[2] * .16 + 20];
/* se pinta en la franja de las ventanillas (y0…y1 px), antes que la pared. Si la franja es alta (un primer plano), a menos resolución en un
   lienzo aparte y ampliado: lo de fuera queda fuera de foco y cuesta la cuarta parte. Las teselas de noche y de día solo se funden en el
   tramo central del amanecer (el cielo y el suelo cambian todo el rato): fuera de él cada tesela se pinta una sola vez.
   Devuelve dónde quedan, a lo largo de la pared, las luces del arcén ([x, cuánto es de Rejilla]): de noche barren el pasillo */
function busPaisajeMN(t, G, L, S, bote) { const X = BUSX_MN, B = BUS_MN, Lg = sm(L), faros = [];
  const a = toPx(PJ(0, -161, B.ZW)), b = toPx(PJ(0, -67, B.ZW)), y0 = Math.max(0, Math.floor(a[1])), y1 = Math.min(H, Math.ceil(b[1])); if (y1 <= y0) return faros;
  /* el horizonte va siempre a la misma altura de la ventanilla (a 104 cm del suelo), esté donde esté la cámara: así se ve cielo en todos los planos */
  const q0 = Math.min(1, 116 / (y1 - y0)), q = q0 < .9 ? q0 : 1, hz = toPx(PJ(0, -104, B.ZW))[1] + bote * PS(B.ZW) * U, sW = PS(B.ZW) * U; let g = ctx;
  if (q < 1) { if (!X.buf || X.buf.width < Math.ceil(W * q) || X.buf.height < 118) X.buf = mk(Math.max(640, Math.ceil(W * q)), 118); g = X.buf.getContext('2d'); g.setTransform(q, 0, 0, q, 0, -y0 * q); }
  else { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, y0, W, y1 - y0); g.clip(); }
  /* el cielo: noche cerrada → la franja rosa de antes del alba → la mañana fría (azul pálido en Almagre, plomo en Rejilla) */
  { const N = [[7, 9, 20], [12, 15, 32], [20, 24, 46]], A_ = [[30, 40, 84], [118, 104, 146], mixc([246, 172, 138], [196, 176, 176], G * .7)], D = [mixc([132, 174, 216], [158, 164, 174], G), mixc([190, 212, 228], [184, 188, 196], G), mixc([236, 232, 214], [208, 210, 214], G)];
    const u = sm(L < .5 ? L / .5 : (L - .5) / .5), P0 = L < .5 ? N : A_, P1 = L < .5 ? A_ : D, top = hz - 150 * sW, gr = g.createLinearGradient(0, top, 0, hz);
    gr.addColorStop(0, cssc(mixc(P0[0], P1[0], u))); gr.addColorStop(.6, cssc(mixc(P0[1], P1[1], u))); gr.addColorStop(1, cssc(mixc(P0[2], P1[2], u))); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0);
    if (L < .62) { const al = 1 - L / .62; for (const [sx, sy, k] of X.estrellas) { const tw = .7 + .3 * Math.sin(t * (1.4 + k * 2) + sx * 40), r_ = Math.max(1 / q, sW * .5 * k); g.fillStyle = `rgba(232,236,255,${al * k * tw})`; g.fillRect(sx * W, hz - (.12 + sy * .88) * 140 * sW, r_, r_); } } }
  const Lt = clamp((Lg - .24) / .36), pinta = (T, x, yb, w, h, al) => { if (al <= .01) return; if (Lt < .985) { g.globalAlpha = al; g.drawImage(T.noche, x, yb - h, w, h); } if (Lt > .015) { g.globalAlpha = al * (Lt < .985 ? Lt : 1); g.drawImage(T.dia, x, yb - h, w, h); } g.globalAlpha = 1; };
  BUS_CAPAS_MN.forEach(([kA, kR, dz, cmpx, g0, cA, cR], ci) => { const z = B.ZW + dz, s = PS(z) * U, TA = X[kA], TR = X[kR], tw = TA[0].w * cmpx, wpx = tw * s, hpx = TA[0].h * cmpx * s, base = hz + 164 * s, gl = clamp((G * 1.5 - g0) / .5);
    if (base - hpx > y1 && ci < 3) return;
    /* el suelo de la capa, hasta abajo */
    if (cA && base < y1) { const c = mixc(cA, cR, sm(gl)); g.fillStyle = cssc(mixc(busNocheMN(c), mixc(c, [150, 160, 176], .12 * (1 - ci / 3)), Lg)); g.fillRect(0, base - 1, W, y1 - base + 2); }
    const xl = CAM.x + (-SW / 2 - CAM.tx) / PS(z) + S, i0 = Math.floor(xl / tw), n = Math.ceil(W / wpx) + 1;
    for (let i = i0; i <= i0 + n; i++) { const x = toPx(PJ(i * tw - S, 0, z))[0]; if (x > W || x + wpx < 0) continue; const aR = clamp((gl - hsh(i, 31 + ci) * .86) / .14), yy = base + hpx * .012;
      if (ci === 3) faros.push([((x + wpx * .55 - W / 2 - SHX) / U - CAM.tx) / PS(B.ZW) + CAM.x, aR]);
      if (aR < 1) pinta(TA[((i % TA.length) + TA.length) % TA.length], x, yy, wpx + 1, hpx, 1); if (aR > 0) pinta(TR[0], x, yy, wpx + 1, hpx, aR); } });
  /* la bruma del horizonte (vuelve a cero por los dos lados) */
  { const hh = 26 * sW, c = mixc([40, 46, 80], mixc([226, 232, 232], [206, 208, 212], G), Lg), gr = g.createLinearGradient(0, hz - hh, 0, hz + hh * .7); gr.addColorStop(0, cssc(c, 0)); gr.addColorStop(.6, cssc(c, .3)); gr.addColorStop(1, cssc(c, 0)); g.fillStyle = gr; g.fillRect(0, hz - hh, W, hh * 1.7); }
  if (q < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(X.buf, 0, 0, W * q, (y1 - y0) * q, 0, y0, W, y1 - y0); }
  ctx.restore(); T0(); return faros; }

/* =========================== EL INTERIOR =========================== */
/* el contorno de un respaldo (esquinas de arriba redondeadas) en el plano bx = xp */
const busRespMN = (xp, z0, z1, yt, yb) => [[xp, yb, z0], [xp, yt + 12, z0], [xp, yt + 3.5, z0 + 3.5], [xp, yt, z0 + 12], [xp, yt, z1 - 12], [xp, yt + 3.5, z1 - 3.5], [xp, yt + 12, z1], [xp, yb, z1]];
/* un asiento (R = centro a lo largo; z0…z1 a lo ancho). parte 0: lo que queda detrás de quien se sienta (respaldo y cojín); parte 1: los
   cantos del cojín y el pedestal, que van delante (tapan la sombra de pxShadow, que cae en el suelo de debajo). am(c) da el color con la luz */
function busAsientoMN(R, z0, z1, pasillo, am, parte, fila) { const Y = -BUS_MN.Y, OR = [226, 122, 46], CR = [240, 226, 196], cbx = CAM.x + BUS_MN.SH * (BUS_MN.ZW - CAM.z), zm = (z0 + z1) / 2, fino = PS(zm) * U > 1.5;
  if (!parte) { const xb = R - 35, xa = R - 46, yt = -97, yb = Y + 5;
    if (cbx > xb) {
      /* el respaldo por delante: la carcasa que asoma por detrás, la cara de escay, el ribete crema y los canales cosidos */
      busQMN(busRespMN(xa, z0, z1, yt - 1, yb + 22), am([84, 88, 100]));
      busQMN([[xa, yt + 12, z0], [xb, yt + 12, z0], [xb, yb + 22, z0], [xa, yb + 22, z0]], am([104, 108, 120]));
      { const p = busPMN(xb, yt, zm), q = busPMN(xb, yb, zm), gr = ctx.createLinearGradient(0, p[1], 0, q[1]); gr.addColorStop(0, cssc(am(shc(OR, .2)))); gr.addColorStop(.3, cssc(am(shc(OR, .04)))); gr.addColorStop(1, cssc(am(shc(OR, -.2)))); busQMN(busRespMN(xb, z0, z1, yt, yb), gr); }
      busQMN([[xb, yt + 20, z0], [xb, yt + 20, z1], [xb, yt + 22.4, z1], [xb, yt + 22.4, z0]], am(shc(OR, -.34)));
      if (fino) { if (PS(zm) * U > 2.1) for (const y of [-62, -47]) { busQMN([[xb, y, z0 + 4], [xb, y, z1 - 4], [xb, y + 1.2, z1 - 4], [xb, y + 1.2, z0 + 4]], am(shc(OR, -.3))); busQMN([[xb, y + 1.2, z0 + 4], [xb, y + 1.2, z1 - 4], [xb, y + 2.2, z1 - 4], [xb, y + 2.2, z0 + 4]], am(shc(OR, .2))); }
        busLMN(busRespMN(xb, z0 + 1.2, z1 - 1.2, yt + 1.2, yb), am(CR), 1.5);
        if ((fila === 3 && pasillo) || (fila === 5 && !pasillo) || (fila === 0 && !pasillo) || (fila === 6 && pasillo)) { /* un remiendo de cinta americana (lejos de los protagonistas) */ const zc = lerp(z0, z1, .3 + hsh(fila, 3) * .4), yc = -70 + hsh(fila, 4) * 14; busQMN([[xb + .1, yc, zc - 9], [xb + .1, yc - 1, zc + 9], [xb + .1, yc + 5, zc + 9.6], [xb + .1, yc + 6, zc - 8.4]], am([150, 152, 158])); } } }
    else { /* por detrás: la carcasa gris con su asa */ busQMN(busRespMN(xa, z0, z1, yt, yb + 22), am([112, 116, 126])); busQMN([[xa, yt + 10, z0 + 14], [xa, yt + 10, z1 - 14], [xa, yt + 15, z1 - 14], [xa, yt + 15, z0 + 14]], am([70, 72, 82])); }
    /* el cojín: la cara de arriba, el sitio gastado de sentarse y el ribete */
    if (CAM.y < Y) { const p = busPMN(R, Y, z1), q = busPMN(R, Y, z0), gr = ctx.createLinearGradient(0, p[1], 0, q[1]); gr.addColorStop(0, cssc(am(shc(OR, -.12)))); gr.addColorStop(1, cssc(am(shc(OR, .14)))); busQMN([[R - 35, Y, z1], [R + 35, Y, z1], [R + 35, Y, z0], [R - 35, Y, z0]], gr);
      busQMN([[R - 18, Y, z1 - 12], [R + 20, Y, z1 - 12], [R + 20, Y, z0 + 12], [R - 18, Y, z0 + 12]], cssc(am(shc(OR, -.36)), .2));
      if (fino) { busQMN([[R + 32.4, Y, z1], [R + 35, Y, z1], [R + 35, Y, z0], [R + 32.4, Y, z0]], am(CR)); busQMN([[R - 35, Y, z0 + 2.4], [R + 35, Y, z0 + 2.4], [R + 35, Y, z0], [R - 35, Y, z0]], am(CR)); } }
    return; }
  /* por delante: el pedestal (una caja de chapa gris con su rejilla) y los cantos del cojín */
  busCajaMN(R - 27, R + 27, Y + 11, 0, z0 + 6, z1 - 3, { right: am([50, 52, 62]), left: am([50, 52, 62]), front: am([68, 70, 82]) });
  if (fino) busQMN([[R - 19, Y + 19, z0 + 5.9], [R + 19, Y + 19, z0 + 5.9], [R + 19, Y + 25, z0 + 5.9], [R - 19, Y + 25, z0 + 5.9]], am([38, 40, 48]));
  busCajaMN(R - 35, R + 35, Y, Y + 11, z0, z1, { right: am(shc(OR, -.14)), left: am(shc(OR, -.3)), front: am(shc(OR, -.26)) });
  if (fino) busQMN([[R - 35, Y, z0], [R + 35, Y, z0], [R + 35, Y + 2, z0], [R - 35, Y + 2, z0]], am([226, 212, 182])); }
/* una banda horizontal del suelo o del techo (todo lo que corre a lo largo del autobús es una raya horizontal en pantalla) */
function busBandaMN(y, za, zb, col) { const f = z => { const d = z - CAM.z; return d < 8 ? (y > CAM.y ? 700 : -700) : clamp((y - CAM.y) * PS(z) + CAM.ty, -700, 700); }, a = f(za), b = f(zb); ctx.fillStyle = typeof col === 'string' ? col : cssc(col); ctx.fillRect(-SW / 2 - 2, Math.min(a, b), SW + 4, Math.abs(b - a) + .6 / U); return [a, b]; }
function drawBusMN(t, o = {}) {
  if (!BUSX_MN.ok) busPaintMN();
  lightsBegin(); T0();
  const B = BUS_MN, X = BUSX_MN, ZW = B.ZW, P = B.P, L = clamp(o.amanece ?? 1), G = clamp(o.gris ?? 0), Lg = sm(L), vel = o.vel ?? 1, S = o.dist ?? t * 1100 * vel, lamp = clamp(o.luz ?? 1 - sm((L - .45) / .4));
  const bote = vel ? busBoteMN(t) * Math.min(1, Math.abs(vel)) : 0, lum = Math.max(lamp * .96, lerp(.3, 1, Lg)), K = mixc([1.0, .93, .8], [.86, .92, 1.0], clamp(Lg * 1.2 - lamp * .5 + .25)).map(v => v * lum), am = c => [c[0] * K[0], c[1] * K[1], c[2] * K[2]];
  const faros = busPaisajeMN(t, G, L, S, bote) || [];
  /* la pared de las ventanillas, módulo a módulo (el de la fila de la 48 lleva el cartel de la línea) */
  const sW = PS(ZW), xl = CAM.x + (-SW / 2 - CAM.tx) / sW, xr = CAM.x + (SW / 2 - CAM.tx) / sW, k0 = Math.floor((xl + 125) / P), k1 = Math.floor((xr + 125) / P), XF = (2 - B.F1) * P - 62;
  /* lo que está más cerca que la pared (el pasillo, el techo) se ve corrido por la oblicua: sus módulos van de j0 a j1 */
  const zq = Math.max(200, CAM.z + 60), sq = PS(zq), j0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / sW + B.SH * (ZW - 344)) / P) - 1, j1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / sq + B.SH * (ZW - zq)) / P) + 1;
  { const M = sW * U < 1.7 ? X.mod2 : X.mod; for (let k = k0; k <= k1; k++) { const x0 = k * P - 125; vplane(M[k === 0 ? 0 : 1 + ((k % 3) + 3) % 3], [x0, ZW], [x0 + P, ZW], -200, 0); } }
  /* la luz sobre la pared: los fluorescentes la calientan de noche; de día queda a contraluz, fría (todo menos los cristales) */
  { const c = lamp > Lg ? [255, 196, 120] : [70, 96, 150], al = lamp > Lg ? .13 * lamp * (1 - Lg) : .16 * Lg * (1 - lamp), dk = (1 - lum) * .7, R_ = (ya, yb, xa, xb) => { const p = PJ(xa, ya, ZW), q = PJ(xb, yb, ZW); if (al > .01) { ctx.fillStyle = cssc(c, al); ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); } if (dk > .01) { ctx.fillStyle = `rgba(8,10,24,${dk})`; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); } };
    if (al > .01 || dk > .01) { R_(-200, -164, xl - 5, xr + 5); R_(-67, 0, xl - 5, xr + 5); for (let k = k0; k <= k1 + 1; k++) R_(-164, -67, k * P - 125 - 13, k * P - 125 + 13); } }
  /* el reflejo de los fluorescentes en el cristal, de noche */
  if (lamp * (1 - Lg) > .03) { const fl = lamp * (1 - Lg); for (let k = k0; k <= k1; k++) { const p = PJ(k * P - 100, -146, ZW), q = PJ(k * P + 100, -141, ZW), gr = ctx.createLinearGradient(p[0], 0, q[0], 0); gr.addColorStop(0, 'rgba(255,244,214,0)'); gr.addColorStop(.3, `rgba(255,244,214,${.2 * fl})`); gr.addColorStop(.7, `rgba(255,244,214,${.2 * fl})`); gr.addColorStop(1, 'rgba(255,244,214,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
      const p2 = PJ(k * P - 100, -100, ZW), q2 = PJ(k * P + 100, -70, ZW); ctx.fillStyle = `rgba(250,180,110,${.04 * fl})`; ctx.fillRect(p2[0], p2[1], q2[0] - p2[0], q2[1] - p2[1]); } }
  /* ---- el techo: paneles crema, las juntas y la línea de fluorescentes sobre el pasillo ---- */
  if (CAM.y > B.TECHO) { const c = [214, 210, 196], yT = B.TECHO;
    busBandaMN(yT, ZW, 400, am(shc(c, -.14))); busBandaMN(yT, 400, 310, am(shc(c, -.04))); busBandaMN(yT, 310, 230, am(shc(c, .06))); busBandaMN(yT, 230, 130, am(shc(c, -.06))); busBandaMN(yT, 130, CAM.z, am(shc(c, -.2)));
    for (const z of [470, 400, 310, 230, 130]) busBandaMN(yT, z, z - 1.4, am([150, 146, 136]));
    busBandaMN(yT, ZW, ZW - 9, cssc([30, 28, 40], .3));
    for (let k = j0; k <= j1; k++) { const x0 = k * P - 100, fl = lamp * (k === 1 ? parpadeo(t, 7, 'fluor') : .97 + .03 * Math.sin(t * 50 + k)), c0 = mixc(am([170, 172, 170]), [255, 250, 232], fl);
      if (fl > .03) busQMN([[x0 - 12, yT + .1, 300], [x0 + 212, yT + .1, 300], [x0 + 212, yT + .1, 240], [x0 - 12, yT + .1, 240]], `rgba(255,236,190,${.2 * fl})`);
      busQMN([[x0, yT + .3, 280], [x0 + 200, yT + .3, 280], [x0 + 200, yT + .3, 260], [x0, yT + .3, 260]], c0);
      /* la trampilla del techo, cada tres módulos */
      if (((k % 3) + 3) % 3 === 2) { busQMN([[x0 + 40, yT + .2, 216], [x0 + 150, yT + .2, 216], [x0 + 150, yT + .2, 150], [x0 + 40, yT + .2, 150]], am([170, 168, 158])); busQMN([[x0 + 46, yT + .3, 210], [x0 + 144, yT + .3, 210], [x0 + 144, yT + .3, 156], [x0 + 46, yT + .3, 156]], am([226, 222, 208])); busQMN([[x0 + 84, yT + .4, 190], [x0 + 106, yT + .4, 190], [x0 + 106, yT + .4, 180], [x0 + 84, yT + .4, 180]], am([206, 60, 50])); } } }
  /* ---- el suelo: goma estriada en el pasillo (con el camino gastado), la raya amarilla y la tarima oscura de debajo de los asientos ---- */
  if (CAM.y < 0) { const c = [78, 82, 94], ZP0 = 344, ZP1 = 200;
    busBandaMN(0, ZW, ZP0 + 2, am([50, 52, 62])); busBandaMN(0, ZP0 + 2, ZP0 - 3, am([226, 186, 56])); busBandaMN(0, ZP0 - 3, ZP1 + 3, am(c)); busBandaMN(0, ZP1 + 3, ZP1 - 2, am([226, 186, 56])); busBandaMN(0, ZP1 - 2, CAM.z, am([46, 48, 58]));
    /* el camino gastado del centro y el brillo de la luz que tenga encima */
    { const f = z => (0 - CAM.y) * PS(Math.max(z, CAM.z + 8)) + CAM.ty, ya = f(ZP0 - 3), yb = f(ZP1 + 3), gr = ctx.createLinearGradient(0, ya, 0, yb), cl = lamp > Lg ? '255,232,190' : '206,222,250', kk = (lamp > Lg ? lamp * (1 - Lg) : Lg) * .13;
      gr.addColorStop(0, 'rgba(20,20,34,.34)'); gr.addColorStop(.16, 'rgba(20,20,34,0)'); gr.addColorStop(.3, `rgba(${cl},${kk * .5})`); gr.addColorStop(.48, `rgba(${cl},${kk})`); gr.addColorStop(.7, `rgba(${cl},${kk * .4})`); gr.addColorStop(1, 'rgba(10,10,20,.2)'); ctx.fillStyle = gr; ctx.fillRect(-SW / 2 - 2, ya, SW + 4, yb - ya);
      /* las estrías de la goma (a lo largo: rayas horizontales; de lejos se funden) */
      const paso = PS(270) * U * 5 > 3.4 ? 5 : PS(270) * U * 10 > 3.4 ? 10 : 0; if (paso) { ctx.fillStyle = cssc(am([40, 42, 52]), .5); for (let z = ZP0 - 6; z > ZP1 + 6; z -= paso) { if (z - CAM.z < 10) break; const y = f(z); if (y > 520) break; ctx.fillRect(-SW / 2 - 2, y, SW + 4, Math.max(.8 / U, 1.1 * PS(z))); } } }
    /* lo que cruza: las juntas de la goma, las tapas de registro y la sombra al pie de cada fila, en oblicua */
    for (let k = j0; k <= j1; k++) { const x0 = k * P; busQMN([[x0, -.1, ZP0 - 3], [x0 + 1.6, -.1, ZP0 - 3], [x0 + 1.6, -.1, ZP1 + 3], [x0, -.1, ZP1 + 3]], cssc(am([30, 32, 40]), .7));
      if (((k % 2) + 2) % 2 === 0) { busQMN([[x0 + 70, -.1, 312], [x0 + 150, -.1, 312], [x0 + 150, -.1, 242], [x0 + 70, -.1, 242]], am([120, 124, 132])); busQMN([[x0 + 73, -.2, 309], [x0 + 147, -.2, 309], [x0 + 147, -.2, 245], [x0 + 73, -.2, 245]], am([92, 96, 106])); busQMN([[x0 + 104, -.3, 280], [x0 + 116, -.3, 280], [x0 + 116, -.3, 274], [x0 + 104, -.3, 274]], am([54, 56, 64])); }
      if (2 - k >= B.F0 && 2 - k <= B.F1) busQMN([[x0 - 42, -.2, ZW], [x0 + 42, -.2, ZW], [x0 + 44, -.2, 334], [x0 - 44, -.2, 334]], 'rgba(10,10,22,.34)');
      /* la luz de cada ventanilla en el suelo del pasillo (la mañana), que se corta cuando pasa un poste */
      if (Lg > .2) { const sombra = ((S + k * 700) / 2400 % 1 + 1) % 1 < .06 ? .35 : 1, al = .1 * (Lg - .2) / .8 * sombra * (1 - G * .35); busQMN([[x0 - 102, -.4, 330], [x0 + 86, -.4, 330], [x0 + 86, -.4, 228], [x0 - 102, -.4, 228]], `rgba(220,234,255,${al * 1.7})`); } }
    /* de noche, la luz de cada farola del arcén que pasa barre el pasillo (cálida en el campo, fría en Rejilla) */
    if (Lg < .5) for (const [xw, aR] of faros) { const al = .13 * (1 - Lg * 2), c = aR > .5 ? '214,228,255' : '255,214,150'; busQMN([[xw - 150, -.5, 332], [xw + 50, -.5, 332], [xw + 20, -.5, 226], [xw - 180, -.5, 226]], `rgba(${c},${al})`); busQMN([[xw - 110, -.6, 326], [xw + 10, -.6, 326], [xw - 16, -.6, 240], [xw - 136, -.6, 240]], `rgba(${c},${al})`); }
    /* el billete que alguien tiró */
    if (o.cosas !== false) busQMN([[212, -.4, 262], [224, -.4, 264], [223, -.4, 258], [211, -.4, 256]], am([232, 228, 214])); }
  /* el conducto de la calefacción al pie de la pared */
  { const p = PJ(xl - 5, -11, ZW - 3), q = PJ(xr + 5, 0, ZW - 3); ctx.fillStyle = cssc(am([84, 88, 100])); ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = cssc(am([150, 154, 164])); ctx.fillRect(p[0], p[1] - 1 / U, q[0] - p[0], Math.max(1 / U, 1.2 * PS(ZW))); }
  /* ---- el fondo del autobús: la pared de atrás con su luna y el rótulo de emergencia ---- */
  if ((B.x(XF, ZW) - CAM.x) * sW + CAM.tx > -SW / 2 - 40) { const zc = Math.max(CAM.z + 14, 60); busQMN([[XF, B.TECHO, ZW], [XF, B.TECHO, zc], [XF, 0, zc], [XF, 0, ZW]], am([150, 152, 150]));
    busQMN([[XF, -160, ZW - 20], [XF, -160, 220], [XF, -70, 220], [XF, -70, ZW - 20]], am([40, 42, 50])); busQMN([[XF, -156, ZW - 24], [XF, -156, 224], [XF, -74, 224], [XF, -74, ZW - 24]], cssc(mixc([10, 12, 26], mixc([150, 176, 204], [164, 168, 176], G), Lg)));
    busQMN([[XF, -186, 400], [XF, -186, 290], [XF, -170, 290], [XF, -170, 400]], am([60, 150, 96])); busQMN([[XF, -66, ZW], [XF, -66, zc], [XF, -62, zc], [XF, -62, ZW]], am([190, 194, 200])); }
  /* ---- los asientos, las barras y los tiradores, a la lista de profundidad ---- */
  const sA = PS(B.ZA), ZB = B.A[0] - 2;
  for (let f = B.F0; f <= B.F1; f++) { const R = (2 - f) * P, cx = (B.x(R, B.ZA) - CAM.x) * sA + CAM.tx; if (cx < -SW / 2 - 330 * sA || cx > SW / 2 + 260 * sA) continue;
    put(B.ZV + 1, () => busAsientoMN(R, B.V[0], B.V[1], false, am, 0, f)); put(B.ZV - 1, () => busAsientoMN(R, B.V[0], B.V[1], false, am, 1, f));
    put(B.ZA + 1, () => busAsientoMN(R, B.A[0], B.A[1], true, am, 0, f)); put(B.ZA - 1, () => busAsientoMN(R, B.A[0], B.A[1], true, am, 1, f));
    /* el periódico que alguien dejó en la fila 3 */
    if (f === 3 && o.cosas !== false) put(B.ZV + .5, () => { const Y = -B.Y - .3; busQMN([[R - 16, Y, 478], [R + 14, Y, 480], [R + 16, Y, 444], [R - 14, Y, 442]], am([228, 224, 212])); busQMN([[R - 12, Y - .1, 475], [R + 10, Y - .1, 476.5], [R + 10.4, Y - .1, 470], [R - 11.6, Y - .1, 468.6]], am([70, 68, 72])); busQMN([[R - 11, Y - .1, 465], [R + 1, Y - .1, 465.8], [R + 1.6, Y - .1, 449], [R - 10.4, Y - .1, 448.2]], am([150, 150, 150])); });
    /* la barra de cada respaldo, hasta el pasamanos, y el asidero del canto */
    put(ZB + .6, () => { if (ZB - CAM.z < 20) return; const xp = R - 40, x = B.x(xp, ZB); cil3([x, -97, ZB], [x, -179, ZB], 1.9, am([236, 198, 60]), { shine: .8 }); cil3([x, -100, ZB], [x, -95, ZB], 3, am([60, 62, 70]));
      const as = [[xp + 5, -97, ZB + 5], [xp + 5, -106, ZB + 5], [xp + 5, -106, ZB + 28], [xp + 5, -97, ZB + 28]]; busLMN(as, am([70, 72, 82]), 3.2); busLMN(as, am([200, 204, 212]), 1.4); }); }
  /* el pasamanos del techo, sus soportes y los tiradores, que se mecen con la marcha */
  put(ZB, () => { if (ZB - CAM.z < 20) return; const z = ZB, y = -180, a = B.x(xl - 400, z), b = B.x(xr + 800, z); cil3([a, y, z], [b, y, z], 1.9, am([226, 228, 232]), { shine: 1 });
    for (let k = j0; k <= j1; k++) { const xs = B.x(k * P + 85, z); cil3([xs, y, z], [xs, B.TECHO, z], 1.5, am([190, 192, 198]));
      for (const dx of [-70, -10, 50, 110]) { const xt = B.x(k * P + dx, z), i = k * 4 + dx, ang = (Math.sin(t * 2.3 + i * 1.7) * .1 + bote * .07) * Math.min(1, Math.abs(vel)) + Math.sin(t * .9 + i) * .03, p = PJ(xt, y + 1.4, z), s = PS(z), ex = Math.sin(ang), ey = Math.cos(ang);
        if (p[0] < -SW / 2 - 30 * s || p[0] > SW / 2 + 30 * s) continue;
        ctx.strokeStyle = cssc(am([60, 60, 68])); ctx.lineWidth = Math.max(.8 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + ex * 13 * s, p[1] + ey * 13 * s); ctx.stroke();
        const cx = p[0] + ex * 19 * s, cy = p[1] + ey * 19 * s; ctx.strokeStyle = cssc(am([232, 150, 50])); ctx.lineWidth = Math.max(1 / U, 2.6 * s); ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - 6.5 * s * ey + ex * 6 * s, cy + 6.5 * s * ex + ey * 6 * s); ctx.lineTo(cx - ex * 6 * s, cy - ey * 6 * s); ctx.lineTo(cx + 6.5 * s * ey + ex * 6 * s, cy - 6.5 * s * ex + ey * 6 * s); ctx.closePath(); ctx.stroke(); } } });
  if (o.items) o.items(put, t);
  flush();
  /* la penumbra de la noche (los fluorescentes no llegan a todo) */
  { const al = .2 * (1 - Lg) * (1 - .4 * lamp) + (1 - lum) * .3; if (al > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(10,14,40,${al})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
