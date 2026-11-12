/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA TORRE SINERGIA POR FUERA Y EL CIELO LLENO DE AVIONES (agente B)
   Los dos planos más grandes del episodio: la Torre al alba, gris y con la planta 100 a oscuras (el prólogo), y al atardecer, naranja y
   rosa, con las ventanas abriéndose y soltando un avión de papel, luego decenas, luego miles. Y el cielo de Rejilla lleno.

   CÓMO ESTÁ HECHA. La cámara del motor no se inclina, así que el contrapicado va dibujado: la Torre y la ciudad son una pintura en el plano
   z = TORRE_MN.Z (5200), con las verticales fugando hacia arriba (un punto de fuga a 150 m: las plantas de arriba miden el 60 % de ancho
   y el 37 % de alto que las de abajo). La Torre es geometría (cada planta una banda de cristal, cada montante una línea): sale nítida a
   cualquier zoom. Las otras torres (todas iguales, de 60 plantas) se pintan una vez por hora en un lienzo. Delante, de verdad en 3D, la
   plaza con su cuadrícula, la calzada (z 900…1500), las farolas (z 1530) y la acera de la cámara: ahí van los `items` (z 300…1500).

   drawTorreMN(t, o): o.hora ('alba' | 'tarde' | 'noche'), o.planta100 (0…1: la última planta encendida; aquí, 0), o.luces (0…1: cuántas
   ventanas tienen luz), o.abiertas (0…1: cuántas ventanas se han abierto, empezando por la de la planta 30 y hacia arriba y hacia abajo),
   o.aviones (0…1: de las ventanas abiertas salen aviones: con .05 uno solo, con .3 una decena, con .6 un centenar, con 1 dos mil), o.avT0 (opcional: el segundo en que sale el primero; sin él, el primero avanza con o.aviones), o.cola (0…1: la fila de
   becarios que entra por la puerta), o.items(put_, t), o.fx(t).
   LA CÁMARA: con la cámara por defecto del motor (la que deja una escena que no ha puesto ninguna) se usa sola `torreCamMN('entera')`.
   torreCamMN(nombre, u): 'entera' · 'alba' (u 0→1: sube despacio hasta la planta 100 a oscuras y el rótulo) · 'cima' · 'p30' (la ventana de
   la planta 30) · 'tarde' (u 0→1: de la ventana de la planta 30 a la Torre entera, mientras salen los aviones) · 'pie' (la calle y la
   entrada, para poner gente). TORRE_MN.enc(x, y, ps, sx, sy) hace una cámara que pone el punto (x, y) de la Torre en (sx, sy) de la pantalla
   a ps unidades por cm; TORRE_MN.ventana(planta, columna) da el centro de una ventana.

   cieloAvionesMN(t, k, o): pantalla completa. El cielo del atardecer sobre las azoteas de Rejilla, y miles de aviones que se van hacia las
   colinas de Almagre (a la izquierda, con sus lucecitas). k = cuántos (1 = 3200); o.t0 (el segundo en que entran los primeros: llegan en
   oleada desde la derecha), o.sinFondo (solo los aviones, para ponerlos sobre otro decorado), o.hacia ([x, y] en 0…1: el punto de fuga),
   o.a, o.max (largo en px/720 de los más cercanos: 230), o.grandes (cuántos se pintan con sus pliegues: 14), o.dardos (260), o.seed.
   COSTE (1280 × 720, sin GPU): la Torre sola, 4,5 ms; con todas las ventanas abiertas y 2000 aviones, 7–10 ms; el cielo lleno, 7,5 ms.
   ===================================================================== */
const TORREX_MN = {};
const TORRE_MN = (() => { const X = 0, Z = 5200, ANCHO = 2300, ALTO = 6000, A = 2 / 3, YVP = ALTO * (1 + A) / A, XVP = 300, PISOS = 100, COLS = 24, P0 = 3, LADO = 430, LQ = .78, COLS_L = 5, CY = -60;
  /* un punto de la fachada (xb = a lo ancho en la base, f = planta, q = lo lejos que está: 1 la cara de delante) → [x, y] en la pintura */
  const proy = (xb, f, q = 1) => { const m = 1 / (1 + A * q * f / PISOS); return [XVP + (xb - XVP) * m, -YVP * (1 - m)]; };
  const ventana = (planta, col) => { const p = proy(-ANCHO / 2 + (col + .5) * ANCHO / COLS, planta - 1 + .53); return [X + p[0], p[1], Z]; };
  const enc = (x, y, ps, sx = 0, sy = 0) => ({ x: x - sx / ps, y: CY, z: 0, zoom: ps * Z / FOC, tx: 0, ty: sy - (y - CY) * ps });
  return { X, Z, ANCHO, ALTO, A, YVP, XVP, PISOS, COLS, P0, LADO, LQ, COLS_L, CY, V30: [30, 15], proy, ventana, enc }; })();
function torreCamMN(n = 'entera', u = 0) { const T = TORRE_MN, v = T.ventana(T.V30[0], T.V30[1]), mez = (a, b, w) => T.enc(lerp(a[0], b[0], w), lerp(a[1], b[1], w), Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), w)), 0, lerp(a[3], b[3], w)), w = sm(clamp(u));
  switch (n) {
    case 'alba': return mez([T.X + 40, -2700, .17, 20], [T.X + 110, -5560, .34, 10], w);
    case 'cima': return T.enc(T.X + 110, -5900, .42, 0, 60);
    case 'p30': return T.enc(v[0] - 40, v[1] - 6, 2.3, 0, 0);
    case 'tarde': return mez([v[0] - 60, v[1] - 10, 1.5, 0], [T.X + 60, -3340, .134, -8], w);
    case 'pie': return T.enc(T.X, 0, .36, 0, 332);
    default: return T.enc(T.X + 60, -3340, .134, 0, -8); } }
/* ---------- los colores de cada hora ---------- */
const TORRE_PAL_MN = {
  alba: { cielo: [[0, [66, 82, 116]], [.5, [134, 150, 176]], [.82, [204, 204, 208]], [1, [228, 216, 206]]], sol: [4600, -260, 4400, [255, 238, 216], .5], h0: [170, 176, 186], h1: [138, 146, 160], sombra: [98, 106, 124], v0: [60, 72, 94], v1: [146, 162, 184], vs0: [48, 58, 78], vs1: [90, 102, 124], mont: [182, 188, 198],
    luz: [234, 242, 252], luzC: [255, 228, 176], bruma: [204, 208, 214], plaza: [152, 156, 164], raya: [122, 126, 136], asfalto: [82, 86, 96], acera: [172, 174, 178], ciudad: [[168, 176, 190], [140, 150, 168], [116, 126, 146]], nube: [[176, 184, 200], [226, 220, 218]], rot: [200, 206, 218], hoja: [240, 244, 250], hueco: [58, 66, 86], avion: [[250, 248, 242], [188, 192, 206]], vel: .12, lit: .14 },
  tarde: { cielo: [[0, [50, 46, 108]], [.4, [122, 74, 134]], [.68, [226, 114, 116]], [.86, [252, 166, 102]], [1, [255, 212, 150]]], sol: [-4300, -420, 5400, [255, 232, 160], .8], h0: [248, 184, 132], h1: [204, 126, 112], sombra: [108, 78, 120], v0: [146, 82, 100], v1: [255, 214, 158], vs0: [78, 56, 100], vs1: [132, 92, 134], mont: [252, 200, 154],
    luz: [255, 246, 220], luzC: [255, 228, 160], bruma: [238, 150, 128], plaza: [178, 130, 124], raya: [140, 98, 104], asfalto: [90, 68, 86], acera: [194, 148, 138], ciudad: [[204, 134, 140], [152, 100, 130], [110, 76, 112]], nube: [[150, 96, 140], [255, 176, 126]], rot: [255, 238, 204], hoja: [255, 252, 238], hueco: [128, 78, 106], avion: [[255, 248, 236], [222, 162, 160]], vel: .06, lit: .2 },
  noche: { cielo: [[0, [8, 10, 24]], [.7, [22, 26, 52]], [1, [44, 46, 78]]], sol: null, h0: [46, 50, 68], h1: [36, 40, 56], sombra: [24, 26, 40], v0: [16, 20, 34], v1: [30, 36, 58], vs0: [12, 14, 26], vs1: [20, 24, 40], mont: [58, 62, 84],
    luz: [226, 236, 255], luzC: [255, 222, 160], bruma: [40, 44, 72], plaza: [40, 42, 58], raya: [58, 60, 80], asfalto: [22, 24, 34], acera: [50, 52, 68], ciudad: [[36, 40, 62], [28, 31, 50], [22, 24, 40]], nube: [[30, 34, 58], [60, 64, 96]], rot: [120, 128, 160], hoja: [200, 210, 236], hueco: [255, 236, 190], avion: [[236, 238, 250], [130, 136, 170]], vel: .3, lit: .4 } };
/* ---------- la geometría de una torre en la pintura: caminos (Path2D) en cm, con el origen en el pie del centro de la Sinergia ----------
   o: x0 (borde izquierdo en la base), w, pisos, q (1 = el plano de la Sinergia), cols, lado (cuánto se ve del costado: + a la derecha,
   − a la izquierda), lq, colsL, p0 (primera planta con retícula), vent (true: guarda cada ventana) */
function torreGeoMN(o) { const T = TORRE_MN, P = (xb, f, q) => T.proy(xb, f, q), q = o.q ?? 1, N = o.pisos, x0 = o.x0, x1 = x0 + o.w, lado = o.lado ?? 0, lq = o.lq ?? T.LQ, p0 = o.p0 ?? 0, cols = o.cols, e = 16 * q;
  const quad = (Pa, a, b, c, d) => { Pa.moveTo(a[0], a[1]); Pa.lineTo(b[0], b[1]); Pa.lineTo(c[0], c[1]); Pa.lineTo(d[0], d[1]); Pa.closePath(); };
  const G = { front: new Path2D(), side: new Path2D(), vidF: new Path2D(), vidS: new Path2D(), mont: new Path2D(), top: [P(x0, N, q), P(x1, N, q)], base: [P(x0, 0, q), P(x1, 0, q)], N, q, x0, x1 };
  quad(G.front, P(x0, 0, q), P(x1, 0, q), P(x1, N, q), P(x0, N, q));
  const xe = lado > 0 ? x1 : x0, Sd = (v, f) => P(xe + v * lado, f, q * (1 - v * (1 - lq)));
  if (lado) { quad(G.side, Sd(0, 0), Sd(1, 0), Sd(1, N), Sd(0, N)); G.sideTop = [Sd(0, N), Sd(1, N)]; }
  for (let f = p0; f < N; f++) { quad(G.vidF, P(x0 + e, f + .22, q), P(x1 - e, f + .22, q), P(x1 - e, f + .84, q), P(x0 + e, f + .84, q)); if (lado) quad(G.vidS, Sd(.06, f + .22), Sd(.95, f + .22), Sd(.95, f + .84), Sd(.06, f + .84)); }
  const tm = (o.tm ?? 6) * q; for (let i = 1; i < cols; i++) { const xb = x0 + i * o.w / cols; quad(G.mont, P(xb - tm, p0, q), P(xb + tm, p0, q), P(xb + tm, N, q), P(xb - tm, N, q)); }
  if (lado) for (let i = 1; i < (o.colsL ?? 3); i++) { const v = i / (o.colsL ?? 3), dv = .02; quad(G.mont, Sd(v - dv, p0), Sd(v + dv, p0), Sd(v + dv, N), Sd(v - dv, N)); }
  if (o.vent) { G.vent = []; for (let f = p0; f < N; f++) for (let c = 0; c < cols; c++) { const xl = x0 + c * o.w / cols + tm + 1, xr = x0 + (c + 1) * o.w / cols - tm - 1, a = P(xl, f + .22, q), b = P(xr, f + .22, q), cc = P(xr, f + .84, q), d = P(xl, f + .84, q);
      /* p: abajo-izquierda, abajo-derecha, arriba-derecha, arriba-izquierda (en la pintura, y crece hacia abajo) */
      G.vent.push({ f, c, p: [a[0], a[1], b[0], b[1], cc[0], cc[1], d[0], d[1]], cx: (a[0] + b[0]) / 2, cy: (a[1] + d[1]) / 2, w: b[0] - a[0], h: a[1] - d[1], yb: a[1], yt: d[1] }); } }
  return G; }
/* el cuerpo de una torre: el costado en sombra, la cara de delante, las bandas de cristal (reflejan el cielo: más claras arriba) y los montantes */
function torreCuerpoMN(g, G, pal, o = {}) { const yT = G.top[0][1], gr = (c0, c1) => { const r = g.createLinearGradient(0, yT, 0, 0); r.addColorStop(0, cssc(c0)); r.addColorStop(1, cssc(c1)); return r; }, k = o.k ?? 0, mx = c => o.vel ? mixc(c, o.vel, k) : c;
  if (G.sideTop) { g.fillStyle = cssc(mx(pal.sombra)); g.fill(G.side); g.fillStyle = gr(mx(pal.vs1), mx(pal.vs0)); g.fill(G.vidS); }
  g.fillStyle = gr(mx(pal.h0), mx(pal.h1)); g.fill(G.front);
  if (o.vid3) { const r = g.createLinearGradient(0, yT, 0, 0); r.addColorStop(0, cssc(pal.v1)); r.addColorStop(.45, cssc(mixc(pal.v1, pal.v0, .45))); r.addColorStop(1, cssc(pal.v0)); g.fillStyle = r; } else g.fillStyle = gr(mx(pal.v1), mx(pal.v0));
  g.fill(G.vidF); g.fillStyle = cssc(mx(pal.mont)); g.fill(G.mont); }
/* una nube larga de atardecer (un borrón horneado: vientre claro, lomo oscuro) */
function torreNubeMN(c0, c1, seed) { const w = 512, h = 128, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(seed), d = mk(w, h), q = d.getContext('2d');
  for (let i = 0; i < 16; i++) { const rx = 40 + r() * 70, x = 140 + r() * (w - 280), y = 56 + (r() - .5) * 26, ry = 6 + r() * 8; q.fillStyle = cssc(c0, .5); q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, TAU); q.fill(); q.fillStyle = cssc(c1, .55); q.beginPath(); q.ellipse(x + 6, y + ry * .7, rx * .9, ry * .45, 0, 0, TAU); q.fill(); }
  g.filter = 'blur(7px)'; g.drawImage(d, 0, 0); g.filter = 'none'; return c; }
/* ---------- lo que se pinta en la carga: la geometría de la Sinergia, el orden en que se encienden y se abren sus ventanas, las nubes,
   la ciudad de cada hora y el fondo del cielo de los aviones ---------- */
function torrePaintMN() { const X = TORREX_MN, T = TORRE_MN; if (X.ok) return; X.ok = 1;
  X.G = torreGeoMN({ x0: -T.ANCHO / 2, w: T.ANCHO, pisos: T.PISOS, q: 1, cols: T.COLS, lado: T.LADO, lq: T.LQ, colsL: T.COLS_L, p0: T.P0, vent: true });
  const V = X.G.vent, of = V.map((v, i) => i).filter(i => V[i].f < T.PISOS - 2);
  /* se encienden por plantas enteras (cada planta a su hora, con algún despistado); se abren desde la ventana de la planta 30, en mancha */
  { const kl = i => (V[i].f > 93 ? .02 : hsh(V[i].f, 3) * .8) + hsh(V[i].f * 31 + V[i].c, 4) * .26; X.luzOrd = of.slice().sort((a, b) => kl(a) - kl(b)); }
  { const f0 = T.V30[0] - 1, c0 = T.V30[1], d = i => Math.hypot((V[i].f - f0) / 62, (V[i].c - c0) / 60) + hsh(V[i].f * 17 + V[i].c, 5) * .16 - (V[i].f === f0 && V[i].c === c0 ? 9 : 0); X.ab = of.slice().sort((a, b) => d(a) - d(b)); }
  X.rL = new Float32Array(V.length).fill(1e9); X.luzOrd.forEach((i, k) => { X.rL[i] = k; }); X.rA = new Float32Array(V.length).fill(1e9); X.ab.forEach((i, k) => { X.rA[i] = k; });
  /* la planta 100: la de Dirección, de doble altura (las dos últimas bandas son sus ventanales) */
  X.cima = V.filter(v => v.f === T.PISOS - 1).map(v => { const b = V[(v.f - 1 - T.P0) * T.COLS + v.c].p; return { p: [v.p[0], v.p[1], v.p[2], v.p[3], b[4], b[5], b[6], b[7]] }; }); X.cache = new Map();
  X.nubes = {}; X.fondo = {}; X.cuerpo = {}; for (const h of ['alba', 'tarde']) torreHoraMN(h);
  cieloFondoMN(); }
function torreHoraMN(h) { const X = TORREX_MN, pal = TORRE_PAL_MN[h]; if (X.fondo[h]) return; X.nubes[h] = [0, 1, 2].map(i => torreNubeMN(pal.nube[0], pal.nube[1], 2410 + i * 7 + h.length)); X.fondo[h] = torreFondoMN(h);
  /* la Sinergia sin luces, para los planos generales (de cerca se dibuja con su geometría) */
  { const C = TORRE_CUE_MN, c = mk(C.w * C.d, C.h * C.d), g = c.getContext('2d'); g.setTransform(C.d, 0, 0, C.d, -C.x0 * C.d, -C.y0 * C.d); torreEstaticoMN(g, pal, h, C.d); X.cuerpo[h] = c; } }
/* el fondo de cada hora, en un lienzo de 14 000 × 7 460 cm (lo que se ve con la Torre entera): el cielo, el resplandor del sol, las nubes y las
   otras torres, todas iguales (60 plantas), en tres filas hacia el fondo, cada una con más bruma. Un solo calco por cuadro */
const TORRE_FON_MN = { x0: -7000, y0: -7400, w: 14000, h: 7460, d: .1 }, TORRE_CUE_MN = { x0: -1300, y0: -6100, w: 3100, h: 6140, d: .2 };
function torreFondoMN(h) { const C = TORRE_FON_MN, T = TORRE_MN, X = TORREX_MN, pal = TORRE_PAL_MN[h], c = mk(C.w * C.d, C.h * C.d), g0 = c.getContext('2d'), tf = q => q.setTransform(C.d, 0, 0, C.d, -C.x0 * C.d, -C.y0 * C.d); tf(g0);
  { const gr = g0.createLinearGradient(0, -9400, 0, 0); for (const [u, cc] of pal.cielo) gr.addColorStop(u, cssc(cc)); g0.fillStyle = gr; g0.fillRect(C.x0, C.y0, C.w, C.h);
    if (pal.sol) { const [sx, sy, r, cc, a] = pal.sol, rg = g0.createRadialGradient(sx, sy, 0, sx, sy, r); rg.addColorStop(0, cssc(cc, a)); rg.addColorStop(.4, cssc(cc, a * .4)); rg.addColorStop(1, cssc(cc, 0)); g0.fillStyle = rg; g0.fillRect(C.x0, C.y0, C.w, C.h); }
    if (h === 'noche') { g0.fillStyle = 'rgba(232,236,255,.8)'; for (let i = 0; i < 90; i++) { const k = 14 + hsh(i, 73) * 16; g0.fillRect(C.x0 + hsh(i, 71) * C.w, C.y0 + hsh(i, 72) * C.h * .8, k, k); } }
    for (let i = 0; i < 7; i++) { const w = 2400 + hsh(i, 41) * 2600, x = C.x0 + hsh(i, 42) * (C.w - w), y = -2300 - hsh(i, 44) * 4600; g0.globalAlpha = .5 + hsh(i, 45) * .4; g0.drawImage(X.nubes[h][i % 3], x, y, w, w * .25); } g0.globalAlpha = 1; }
  const cc = mk(c.width, c.height), g = cc.getContext('2d'); tf(g);
  const fila = (xs, q, k, cols, lit) => { for (const xc of xs) { const w = 1500 * q, G = torreGeoMN({ x0: xc - w / 2, w, pisos: 60, q, cols, lado: (xc < T.XVP ? 1 : -1) * 300 * q, lq: .8, colsL: 3, p0: 1, tm: 5, vent: lit > 0 }), col = pal.ciudad[k];
      torreCuerpoMN(g, G, { sombra: shc(col, -.2), vs0: shc(col, -.4), vs1: shc(col, -.3), h0: shc(col, h === 'tarde' ? .1 : .14), h1: col, v0: shc(col, -.32), v1: shc(col, h === 'tarde' ? -.06 : -.14), mont: shc(col, .08) });
      /* el canto que da al sol, la azotea y la antena */
      if (h === 'tarde') { g.strokeStyle = cssc([255, 196, 140], .7 - k * .15); g.lineWidth = 9 * q; g.beginPath(); g.moveTo(G.base[0][0], G.base[0][1]); g.lineTo(G.top[0][0], G.top[0][1]); g.stroke(); }
      g.fillStyle = cssc(shc(col, -.25)); g.fillRect(G.top[0][0] - 8 * q, G.top[0][1] - 26 * q, G.top[1][0] - G.top[0][0] + 16 * q, 28 * q); g.fillRect((G.top[0][0] + G.top[1][0]) / 2 - 4 * q, G.top[0][1] - 240 * q, 8 * q, 220 * q);
      if (lit > 0) { g.beginPath(); for (const v of G.vent) if (hsh(v.f * 13 + (v.c >> 1) * 7, 9) < lit) { g.moveTo(v.p[0], v.p[1]); g.lineTo(v.p[2], v.p[3]); g.lineTo(v.p[4], v.p[5]); g.lineTo(v.p[6], v.p[7]); g.closePath(); } g.fillStyle = cssc(pal.luz, h === 'tarde' ? .7 : .85); g.fill(); } }
    /* la bruma de cada fila: sube desde la calle y vuelve a cero arriba (solo sobre lo pintado) */
    const br = g.createLinearGradient(0, -4200, 0, 0); br.addColorStop(0, cssc(pal.bruma, 0)); br.addColorStop(.55, cssc(pal.bruma, .1 + .12 * (2 - k))); br.addColorStop(1, cssc(pal.bruma, .3 + .18 * (2 - k))); g.globalCompositeOperation = 'source-atop'; g.fillStyle = br; g.fillRect(C.x0, C.y0, C.w, C.h); g.globalCompositeOperation = 'source-over'; };
  fila([-6200, -5350, -4500, -3650, -2800, -1950, -1100, -250, 600, 1450, 2300, 3150, 4000, 4850, 5700, 6550], .34, 0, 6, 0);
  fila([-6300, -4950, -3500, -2150, 2500, 3800, 5150, 6500], .56, 1, 8, pal.lit * .6);
  fila([-3350, 3900], .82, 2, 10, pal.lit);
  g0.setTransform(1, 0, 0, 1, 0, 0); g0.drawImage(cc, 0, 0); tf(g0);
  /* la bruma de la calle, que sube por el pie de todo */
  { const gr = g0.createLinearGradient(0, -1700, 0, 0); gr.addColorStop(0, cssc(pal.bruma, 0)); gr.addColorStop(1, cssc(pal.bruma, .34)); g0.fillStyle = gr; g0.fillRect(C.x0, -1700, C.w, 1760); }
  return c; }
/* lo que no cambia de la Sinergia: el cuerpo, el canto que da a la luz, el zócalo con el vestíbulo (tres plantas de vidrio entre pilares, la
   marquesina y las puertas, con la luz de dentro) y la bruma al pie. px = px por cm con que se va a ver (el rótulo de la puerta solo de cerca) */
function torreEstaticoMN(g, pal, hora, px) { const T = TORRE_MN, P = T.proy, hw = T.ANCHO / 2, q4 = (a, b, c, d, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.closePath(); g.fill(); };
  torreCuerpoMN(g, TORREX_MN.G, pal, { vid3: true });
  q4(P(-hw, 0), P(-hw + 22, 0), P(-hw + 22, T.PISOS), P(-hw, T.PISOS), cssc(shc(pal.h0, .3), .7));
  const lit = hora === 'tarde' ? .5 : .85; q4(P(-hw + 30, .12), P(hw - 30, .12), P(hw - 30, 2.72), P(-hw + 30, 2.72), cssc(mixc(pal.v0, pal.luzC, lit * .6)));
  for (let i = 0; i <= 12; i++) { const xb_ = -hw + 30 + i * (T.ANCHO - 60) / 12; q4(P(xb_ - 14, 0), P(xb_ + 14, 0), P(xb_ + 14, 2.8), P(xb_ - 14, 2.8), cssc(pal.h1)); }
  q4(P(-hw - 20, 2.72), P(hw + 20, 2.72), P(hw + 20, 3.02), P(-hw - 20, 3.02), cssc(shc(pal.h1, -.2))); q4(P(-330, 1.5), P(330, 1.5), P(350, 1.72), P(-350, 1.72), cssc(shc(pal.h1, -.3)));
  for (const xd of [-190, 0, 190]) { q4(P(xd - 70, 0), P(xd + 70, 0), P(xd + 70, 1.5), P(xd - 70, 1.5), cssc(mixc(pal.v0, pal.luzC, lit))); q4(P(xd - 4, 0), P(xd + 4, 0), P(xd + 4, 1.5), P(xd - 4, 1.5), cssc(pal.sombra)); }
  if (px > .5) { g.fillStyle = cssc(shc(pal.h1, .5)); g.font = '700 30px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', P(0, 1.61)[0], P(0, 1.61)[1]); }
  q4([-hw - 90, -34], [hw + 90, -34], [hw + 110, 0], [-hw - 110, 0], cssc(shc(pal.h1, -.12)));
  { const gr = g.createLinearGradient(0, -1700, 0, 0); gr.addColorStop(0, cssc(pal.bruma, 0)); gr.addColorStop(1, cssc(pal.bruma, .34)); g.fillStyle = gr; g.fillRect(-hw - 120, -1700, T.ANCHO + T.LADO + 240, 1700); } }
/* ---------- las ventanas encendidas y las abiertas: caminos que se guardan por cantidad (la geometría no cambia) ---------- */
function torreCaminoMN(clave, n, rank, hoja) { const X = TORREX_MN, T = TORRE_MN, k = clave + n; let R = X.cache.get(k); if (R) return R; const V = X.G.vent, A = new Path2D(), B = new Path2D(), C = T.COLS;
  /* las ventanas seguidas de una planta van en un solo cuadrilátero (los montantes se repintan encima): miles de ventanas, unas decenas de trazos */
  for (let i0 = 0; i0 < V.length; i0 += C) for (let c = 0; c < C; c++) { if (rank[i0 + c] >= n) continue; let c1 = c; while (c1 + 1 < C && rank[i0 + c1 + 1] < n) c1++; const a = V[i0 + c].p, b = V[i0 + c1].p, h = V[i0 + c].h;
    A.moveTo(a[0], a[1]); A.lineTo(b[2], b[3]); A.lineTo(b[4], b[5]); A.lineTo(a[6], a[7]); A.closePath();
    /* la hoja de cada ventana, abatida hacia fuera: un labio claro debajo del hueco (el cristal, que coge todo el cielo). En las encendidas, alguna de luz cálida */
    if (hoja) { B.moveTo(a[0], a[1] + h * .06); B.lineTo(b[2], b[3] + h * .06); B.lineTo(b[2], b[3] + h * .46); B.lineTo(a[0], a[1] + h * .46); B.closePath(); }
    else for (let j = c; j <= c1; j++) if (hsh(i0 + j, 21) < .07) { const p = V[i0 + j].p; B.moveTo(p[0], p[1]); B.lineTo(p[2], p[3]); B.lineTo(p[4], p[5]); B.lineTo(p[6], p[7]); B.closePath(); }
    c = c1; }
  if (X.cache.size > 200) X.cache.clear(); R = [A, B]; X.cache.set(k, R); return R; }
/* ---------- los aviones. Sin GPU, un triángulo suelto cuesta unos 5 µs y un rectángulo menos de 1: así que los lejanos son dos trazos (dos
   rectángulos: el ala clara y su sombra), los medianos (hasta `dardos`) un dardo de dos triángulos y solo los más cercanos (hasta `max`)
   se pintan con sus pliegues (avionPxMN, de 20_cosas.js) ---------- */
function torreHashMN(seed, n) { const X = TORREX_MN; X.hs = X.hs || new Map(); let A = X.hs.get(seed); if (A && A.length >= n * 5) return A; A = new Float32Array(n * 5); for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) A[i * 5 + j] = hsh(i, seed + j * 1.37); X.hs.set(seed, A); return A; }
function torreLoteMN(max = 12, dardos = 160) { return { s: [], d: [], max, dardos }; }
/* el dardo provisional, por si aún no existe avionPxMN (20_cosas.js) */
function torreDardoMN(x, y, L, ang, bk, c0, c1, a) { const ex = Math.cos(ang) * L * .5, ey = Math.sin(ang) * L * .5, sg = ex > 0 ? 1 : -1, nx = ey * sg, ny = -ex * sg, tx = x - ex, ty = y - ey; ctx.globalAlpha = a;
  ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(x + ex, y + ey); ctx.lineTo(tx, ty); ctx.lineTo(tx + nx * (.4 + .3 * bk), ty + ny * (.4 + .3 * bk)); ctx.fill(); ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(x + ex, y + ey); ctx.lineTo(tx, ty); ctx.lineTo(tx - nx * (.5 - .3 * bk), ty - ny * (.5 - .3 * bk)); ctx.fill(); ctx.globalAlpha = 1; }
function torreLotePintaMN(B, pal, A = 1) { const c0 = pal.avion[0], c1 = pal.avion[1], pap = typeof PAPEL_MN !== 'undefined' ? PAPEL_MN : [[249, 247, 240], [246, 234, 204], [248, 216, 222], [210, 226, 244], [250, 240, 182]];
  const D = B.d.sort((p, q) => q[0] - p[0]), g = []; let nd = 0; for (const e of D) { if (g.length < B.max && e[0] >= 44) g.push(e); else if (nd < B.dardos) nd++; else B.s.push(e[1], e[2], Math.min(e[0], 11)); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
  /* los lejanos: dos trazos */
  { const b = B.s; if (b.length) { ctx.fillStyle = cssc(c0); ctx.beginPath(); for (let i = 0; i < b.length; i += 3) { const L = b[i + 2]; ctx.rect(b[i] - L * .5, b[i + 1] - L * .1, L, Math.max(1, L * .17)); if (L > 5) ctx.rect(b[i] - L * .1, b[i + 1] - L * .24, L * .6, L * .15); } ctx.fill();
      ctx.fillStyle = cssc(c1); ctx.beginPath(); for (let i = 0; i < b.length; i += 3) { const L = b[i + 2]; if (L > 3.2) ctx.rect(b[i] - L * .12, b[i + 1] + L * .07, L * .56, Math.max(1, L * .15)); } ctx.fill(); } }
  /* los medianos, del más pequeño al más grande: el ala de arriba clara, la de abajo en sombra y, si da el tamaño, la quilla */
  const cl = [0, 1, 2, 3, 4].map(j => cssc(mixc(pap[j], c0, .5))), cs = cssc(c1), ck = cssc(mixc(c1, [60, 50, 90], .3));
  for (let i = g.length + nd - 1; i >= g.length; i--) { const [L, x, y, ang, bk, col] = D[i], ex = Math.cos(ang) * L * .5, ey = Math.sin(ang) * L * .5, sg = ex > 0 ? 1 : -1, nx = ey * sg, ny = -ex * sg, f1 = .34 + .3 * bk, f2 = .44 - .3 * bk, tx = x - ex, ty = y - ey;
    ctx.fillStyle = cs; ctx.beginPath(); ctx.moveTo(x + ex, y + ey); ctx.lineTo(tx, ty); ctx.lineTo(tx - nx * f2, ty - ny * f2); ctx.fill(); ctx.fillStyle = cl[col % 5]; ctx.beginPath(); ctx.moveTo(x + ex, y + ey); ctx.lineTo(tx, ty); ctx.lineTo(tx + nx * f1, ty + ny * f1); ctx.fill();
    if (L > 22) { ctx.fillStyle = ck; ctx.beginPath(); ctx.moveTo(x + ex * .8, y + ey * .8); ctx.lineTo(tx, ty); ctx.lineTo(tx - nx * f2 * .42, ty - ny * f2 * .42); ctx.fill(); } }
  ctx.globalAlpha = 1; const hay = typeof avionPxMN === 'function';
  for (let i = g.length - 1; i >= 0; i--) { const [L, x, y, ang, bk, col, a, o] = g[i]; if (hay) { const izq = Math.cos(ang) < 0, pit = izq ? Math.atan2(-Math.sin(ang), -Math.cos(ang)) : Math.atan2(-Math.sin(ang), Math.cos(ang)); avionPxMN(x, y, L, { dir: izq ? -1 : 1, rumbo: o.rumbo ?? .3, elev: o.elev ?? .5, alabeo: bk * .7, cabeceo: clamp(pit, -1, 1) * .8, col, a: a * A }); } else torreDardoMN(x, y, L, ang, bk, cssc(c0), cssc(c1), a * A); }
  ctx.restore(); T0(); }
/* los que salen de la Torre. Cada avión es de una ventana abierta y da vueltas a su vuelo (sale, planea hacia la izquierda, se pierde, y de esa
   ventana sale otro): función de t. Algunos vienen hacia la cámara (crecen y se van por arriba). El primero lo lleva o.aviones (o o.avT0) */
function torreAvionesMN(t, o, s, p0, pal) { const X = TORREX_MN, T = TORRE_MN, av = clamp(o.aviones ?? 0); if (av <= 0) return;
  const V = X.G.vent, N = Math.min(2000, Math.round(Math.pow(2000, av))), nAb = Math.max(1, Math.round(clamp(o.abiertas ?? 0) * X.ab.length)), B = torreLoteMN(o.grandes ?? 10, 140), XH = CAM.x - T.X, sp = s * U, ox = p0[0] * U + W / 2 + SHX, oy = p0[1] * U + H / 2 + SHY, Hs = torreHashMN(11, 2000);
  for (let k = 0; k < N; k++) { const j = k * 5, h1 = Hs[j], h2 = Hs[j + 1], h3 = Hs[j + 2], h4 = Hs[j + 3], h5 = Hs[j + 4];
    const v = V[X.ab[k === 0 ? 0 : Math.floor(h5 * Math.sqrt(h5) * Math.min(nAb, 30 + k * 3))]]; let Tk, a, g;
    if (k === 0) { Tk = 14; a = o.avT0 !== undefined ? t - o.avT0 : clamp(av / .34) * 11 + Math.sin(t * .8) * .15; g = 0; if (a <= 0 || a >= Tk) continue; }
    else { Tk = 10 + 8 * h1; a = ((t / Tk + h2) % 1) * Tk; g = h4 < .03 ? .4 + h3 * 1.5 : 0; }
    const al = Math.min(1, a / .3) * clamp((Tk - a) / 1.4) * clamp((N - k) / (N * .06 + 1) + (k < 3 ? 1 : 0)); if (al <= .3) continue;
    /* sale despacio y coge velocidad (así se le ve dejar la ventana en un plano corto); casi todos planean en el plano de la fachada */
    const kz = 1 + g * a, sal = Math.min(1, a / 1.4), rec = a - 1.4 * (1 - Math.exp(-a / 1.4)), vx = -(120 + 240 * h3), vy0 = (h5 * 7 % 1 - .42) * 130, w1 = 1.1 + h1, ph = a * w1 + h2 * TAU, x0 = v.cx + vx * rec - 34 * sal, y0 = v.cy + 12 - 40 * a * Math.exp(-a / 3.5) + vy0 * rec + Math.sin(ph) * 26 * sal;
    const px = ox + (XH + (x0 - XH) * kz) * sp, py = oy + y0 * kz * sp, L = Math.min(170, (30 + 30 * h1 * h1) * kz * sp * (.4 + .6 * sal)); if (px < -L || px > W + L || py < -L || py > H + L) continue;
    if (L < 9) { B.s.push(px, py, L); continue; }
    const vy = -40 * Math.exp(-a / 3.5) * (1 - a / 3.5) + vy0 + Math.cos(ph) * w1 * 26 + y0 * g / Math.max(.4, kz) * .3;
    B.d.push([L, px, py, Math.atan2(vy, vx * 1.6), Math.sin(a * 1.3 + h2 * 9) * .6, h3 < .56 ? 0 : 1 + Math.floor(h4 * 4) % 4, al, { rumbo: -.25 - g * .2, elev: -.3 }]); }
  torreLotePintaMN(B, pal); }
/* ---------- la Torre ---------- */
function drawTorreMN(t, o = {}) { const X = TORREX_MN, T = TORRE_MN; if (!X.ok) torrePaintMN();
  const hora = TORRE_PAL_MN[o.hora] ? o.hora : 'alba', pal = TORRE_PAL_MN[hora]; if (!X.fondo[hora]) torreHoraMN(hora);
  /* sin cámara puesta (la que deja el motor por defecto), la Torre entera */
  if (o.cam || (CAM.zoom === 1 && !CAM.ty && !CAM.tx && !CAM.x && CAM.y === -150 && !CAM.z)) camSet(typeof o.cam === 'object' ? o.cam : torreCamMN(o.cam || 'entera', o.camU ?? 0));
  lightsBegin(); T0();
  const s = PS(T.Z), p0 = PJ(T.X, 0, T.Z), G = X.G, px = s * U, xa = (-SW / 2 - p0[0]) / s, xb = (SW / 2 - p0[0]) / s, ya = (-500 - p0[1]) / s, yb = Math.min(60, (500 - p0[1]) / s);
  ctx.save(); ctx.translate(p0[0], p0[1]); ctx.scale(s, s);
  /* el fondo de la hora (cielo, sol, nubes y ciudad: un calco) y tres nubes que se mueven, por encima de las otras torres */
  { const F = TORRE_FON_MN; if (xa < F.x0 || xb > F.x0 + F.w || ya < F.y0) { ctx.fillStyle = cssc(pal.cielo[1][1]); ctx.fillRect(xa - 10, ya - 10, xb - xa + 20, yb - ya + 20); }
    ctx.drawImage(X.fondo[hora], F.x0, F.y0, F.w, F.h);
    const NB = X.nubes[hora]; for (let i = 0; i < 3; i++) { const w = 2800 + hsh(i, 141) * 2200, x = ((hsh(i, 142) * 16000 + t * (14 + hsh(i, 143) * 12)) % 16000) - 8000 - w / 2, y = -4400 - hsh(i, 144) * 2500; if (x > xb || x + w < xa || y > yb || y + w * .25 < ya) continue; ctx.globalAlpha = .6 + hsh(i, 145) * .3; ctx.drawImage(NB[i], x, y, w, w * .25); } ctx.globalAlpha = 1; }
  /* la Sinergia: de lejos, el lienzo; de cerca, su geometría */
  if (px < .17) { const C = TORRE_CUE_MN; ctx.drawImage(X.cuerpo[hora], C.x0, C.y0, C.w, C.h); } else torreEstaticoMN(ctx, pal, hora, px);
  /* la planta 100, a oscuras (o encendida) */
  { const k = clamp(o.planta100 ?? 0); ctx.beginPath(); for (const v of X.cima) { const p = v.p; ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); ctx.lineTo(p[4], p[5]); ctx.lineTo(p[6], p[7]); ctx.closePath(); } ctx.fillStyle = cssc(mixc(hora === 'noche' ? [8, 9, 16] : shc(pal.v0, -.6), [255, 226, 150], k)); ctx.fill(); }
  { const n = Math.round(Math.round(clamp(o.luces ?? 0) * 40) / 40 * X.luzOrd.length); if (n > 0) { const [A, B] = torreCaminoMN('l', n, X.rL, false), fl = hora === 'tarde' ? .8 : 1; ctx.fillStyle = cssc(pal.luz, .92 * fl); ctx.fill(A); ctx.fillStyle = cssc(pal.luzC, .95 * fl); ctx.fill(B); } }
  const nAb = (() => { const a = clamp(o.abiertas ?? 0) * X.ab.length; return a < 60 ? Math.round(a) : Math.min(X.ab.length, Math.round(a / 24) * 24); })();
  if (nAb > 0) { const [A, B] = torreCaminoMN('a', nAb, X.rA, true); ctx.fillStyle = cssc(pal.hueco); ctx.fill(A); ctx.fillStyle = cssc(pal.hoja, .92); ctx.fill(B); }
  /* los montantes, otra vez, encima de las luces y de los huecos */
  if (nAb > 0 || (o.luces ?? 0) > 0) { ctx.fillStyle = cssc(pal.mont); ctx.fill(G.mont); }
  /* de cerca, cada ventana tiene su reflejo, y en las abiertas se ve la oficina (el techo, el fluorescente) y asoma quien acaba de tirar su avión */
  if (px > .62) { const V = G.vent, cell = Math.max(1, Math.round(3.3 * px * .82)), bc = elencoCanvas('becario', { happy: true }), bcA = elencoCanvas('becarioA', { happy: true }), bcB = elencoCanvas('becario', { blink: true, happy: true });
    for (let i = 0; i < V.length; i++) { const v = V[i]; if (v.cx < xa - 100 || v.cx > xb + 100 || v.cy < ya - 100 || v.cy > yb + 100) continue; const p = v.p, xl = p[6], xr = p[4], w = xr - xl;
      if (X.rA[i] < nAb) { ctx.fillStyle = cssc(shc(pal.hueco, -.22)); ctx.fillRect(xl, v.yt, w, v.h * .24); ctx.fillStyle = cssc(shc(pal.hueco, .12)); ctx.fillRect(xl, v.yt + v.h * .24, w, v.h * .05); ctx.fillStyle = 'rgba(255,252,240,.95)'; ctx.fillRect(xl + w * .22, v.yt + v.h * .1, w * .56, v.h * .05);
        if (hsh(i, 51) < .84) { const c = hsh(i, 52) < .2 ? bcA : blinkAt(t, i) ? bcB : bc, bob = Math.max(0, Math.sin(t * (1.6 + hsh(i, 53)) + i)) * .06, filas = Math.min(c.height, Math.floor(v.h * (.6 + bob) * px / cell)), q = toPx([p0[0] + (v.cx + (hsh(i, 54) - .5) * w * .3) * s, p0[1] + v.yb * s]);
          ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 0, 0, c.width, filas, Math.round(q[0] - c.width * cell / 2), Math.round(q[1] - filas * cell), c.width * cell, filas * cell); ctx.restore(); }
        /* el alféizar y la hoja de cristal abatida, con su brillo */
        ctx.fillStyle = cssc(pal.mont); ctx.fillRect(xl - 2, v.yb - 3, w + 4, 6); ctx.fillStyle = cssc(pal.hoja, .5); ctx.beginPath(); ctx.moveTo(p[0], v.yb + 3); ctx.lineTo(p[2], v.yb + 3); ctx.lineTo(p[2] + 4, v.yb + v.h * .46); ctx.lineTo(p[0] - 4, v.yb + v.h * .46); ctx.closePath(); ctx.fill(); ctx.strokeStyle = cssc(shc(pal.mont, .2)); ctx.lineWidth = 2.4; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(p[0] + w * .14, v.yb + 3); ctx.lineTo(p[0] + w * .3, v.yb + 3); ctx.lineTo(p[0] + w * .22, v.yb + v.h * .46); ctx.lineTo(p[0] + w * .06, v.yb + v.h * .46); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.moveTo(xl + w * .2, v.yt); ctx.lineTo(xl + w * .46, v.yt); ctx.lineTo(xl + w * .3, v.yb); ctx.lineTo(xl + w * .04, v.yb); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(20,20,40,.16)'; ctx.fillRect(xl, v.yt, w, v.h * .1); } } }
  /* la coronación: el peto, el casetón, la antena con su baliza y el rótulo sobre su celosía */
  { const P = T.proy, hw = T.ANCHO / 2, N = T.PISOS, a = P(-hw - 26, N), b = P(hw + 26, N), m = 1 / (1 + T.A), cxT = (a[0] + b[0]) / 2, q4 = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); };
    q4([P(-hw * .5, N), P(hw * .5, N), P(hw * .5, N + 4.2), P(-hw * .5, N + 4.2)], cssc(shc(pal.h1, -.1)));
    q4([P(-26, N + 4.2), P(26, N + 4.2), P(8, N + 13), P(-8, N + 13)], cssc(shc(pal.h1, -.3))); { const top = P(0, N + 13); { const on = (t % 1.6) < .8; ctx.fillStyle = on ? 'rgb(255,70,60)' : 'rgb(120,40,40)'; ctx.beginPath(); ctx.arc(top[0], top[1] - 8, Math.max(7, 2.4 / px), 0, TAU); ctx.fill(); if (on) { ctx.fillStyle = 'rgba(255,60,50,.25)'; ctx.beginPath(); ctx.arc(top[0], top[1] - 8, Math.max(26, 7 / px), 0, TAU); ctx.fill(); } } }
    q4([a, b, [b[0], b[1] - 56 * m], [a[0], a[1] - 56 * m]], cssc(shc(pal.h0, .16))); ctx.fillStyle = cssc(shc(pal.h1, -.3), .5); ctx.fillRect(a[0], a[1] - 4, b[0] - a[0], 8);
    /* SINERGIA S.A.: letras sueltas sobre una celosía, en el borde de la azotea (apagadas: arriba no hay nadie) */
    const y0 = a[1] - 56 * m, hL = 250 * m, wL = (b[0] - a[0]) * .92, k100 = clamp(o.planta100 ?? 0); ctx.strokeStyle = cssc(shc(pal.sombra, -.2), .9); ctx.lineWidth = Math.max(5, 1 / px); ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const x = cxT - wL / 2 + i * wL / 12; ctx.moveTo(x, y0); ctx.lineTo(x, y0 - hL * 1.1); if (i < 12) { ctx.moveTo(x, y0); ctx.lineTo(x + wL / 12, y0 - hL * 1.1); } } ctx.moveTo(cxT - wL / 2, y0 - hL * 1.1); ctx.lineTo(cxT + wL / 2, y0 - hL * 1.1); ctx.moveTo(cxT - wL / 2, y0 - hL * .5); ctx.lineTo(cxT + wL / 2, y0 - hL * .5); ctx.stroke();
    ctx.font = `${hL * 1.24}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; const tw = ctx.measureText('SINERGIA S.A.').width || wL, sx = Math.min(1.25, wL / tw);
    ctx.save(); ctx.translate(cxT, y0 - hL * .12); ctx.scale(sx, 1); ctx.fillStyle = cssc(shc(pal.sombra, -.35)); ctx.fillText('SINERGIA S.A.', 7, 7); ctx.fillStyle = cssc(mixc(pal.rot, [255, 244, 200], k100)); ctx.fillText('SINERGIA S.A.', 0, 0); ctx.restore(); }
  ctx.restore();
  /* ---- la calle, en 3D de verdad: la plaza con su cuadrícula, la calzada, la acera de la cámara y las farolas ---- */
  if (p0[1] < 500) { const QQ = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } }, XX = 9000, zc = CAM.z + 14;
    ctx.fillStyle = cssc(pal.plaza); ctx.fillRect(-SW / 2 - 2, p0[1], SW + 4, 502 - p0[1]);
    { const a = PJ(0, 0, T.Z)[1], b = PJ(0, 0, 1560)[1], gr = ctx.createLinearGradient(0, a, 0, b); gr.addColorStop(0, cssc(pal.bruma, .5)); gr.addColorStop(1, cssc(pal.bruma, 0)); ctx.fillStyle = gr; ctx.fillRect(-SW / 2 - 2, a, SW + 4, b - a); }
    /* la cuadrícula de la plaza: cada 300 cm, hacia el fondo y a lo ancho (lo lejano se funde) */
    ctx.strokeStyle = cssc(pal.raya, .55); ctx.lineWidth = Math.max(.8 / U, 2.4 * PS(2200)); ctx.beginPath(); for (let x = -6000; x <= 6000; x += 300) { const a = PJ(x, 0, 1560), b = PJ(x, 0, T.Z); if (Math.min(a[0], b[0]) > SW / 2 || Math.max(a[0], b[0]) < -SW / 2) continue; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    for (let z = 1860; z < T.Z; z += 300) { const y = PJ(0, 0, z)[1]; if (z > 2700 && (z / 300) % 2) continue; ctx.moveTo(-SW / 2, y); ctx.lineTo(SW / 2, y); } ctx.stroke();
    /* el camino de losas claras hasta la puerta */
    QQ([[-230, -.2, T.Z], [230, -.2, T.Z], [230, -.2, 1560], [-230, -.2, 1560]], cssc(shc(pal.plaza, .14), .7));
    QQ([[-XX, 0, 1560], [XX, 0, 1560], [XX, 0, 1500], [-XX, 0, 1500]], cssc(shc(pal.acera, .1))); QQ([[-XX, 8, 1500], [XX, 8, 1500], [XX, 8, 900], [-XX, 8, 900]], cssc(pal.asfalto));
    { const P = new Path2D(); for (let x = -5400; x < 5400; x += 320) { const a = PJ(x, 8, 1206), b = PJ(x + 150, 8, 1206), c = PJ(x + 150, 8, 1194), d = PJ(x, 8, 1194); if (b[0] < -SW / 2 || a[0] > SW / 2) continue; P.moveTo(a[0], a[1]); P.lineTo(b[0], b[1]); P.lineTo(c[0], c[1]); P.lineTo(d[0], d[1]); P.closePath(); } ctx.fillStyle = cssc(shc(pal.asfalto, .5), .8); ctx.fill(P); }
    QQ([[-XX, 0, 900], [XX, 0, 900], [XX, 8, 900], [-XX, 8, 900]], cssc(shc(pal.acera, -.3))); QQ([[-XX, 0, 900], [XX, 0, 900], [XX, 0, zc], [-XX, 0, zc]], cssc(pal.acera)); QQ([[-XX, 0, 900], [XX, 0, 900], [XX, 0, 884], [-XX, 0, 884]], cssc(shc(pal.acera, .16)));
    if (PS(600) * U > .25) { ctx.strokeStyle = cssc(shc(pal.acera, -.3), .5); ctx.lineWidth = Math.max(.7 / U, 1.6 * PS(600)); ctx.beginPath(); for (let x = Math.ceil((CAM.x - 2400) / 200) * 200; x < CAM.x + 2400; x += 200) { const a = PJ(x, 0, 884), b = PJ(x, 0, Math.max(zc, 200)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } for (const z of [680, 480, 280]) if (z > zc) { const y = PJ(0, 0, z)[1]; ctx.moveTo(-SW / 2, y); ctx.lineTo(SW / 2, y); } ctx.stroke(); }
    /* las farolas de la acera de enfrente, todas iguales, cada nueve metros */
    for (let k = Math.floor((CAM.x - SW / PS(1530)) / 900); k * 900 + 450 < CAM.x + SW / PS(1530); k++) { const x = k * 900 + 450; put(1530, () => { const a = PJ(x, 0, 1530), b = PJ(x, -430, 1530), c = PJ(x - 90, -430, 1530), s2 = PS(1530); if (a[0] < -SW / 2 - 100 * s2 || a[0] > SW / 2 + 100 * s2) return;
        ctx.strokeStyle = cssc(shc(pal.sombra, -.25)); ctx.lineWidth = Math.max(1 / U, 9 * s2); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); ctx.lineCap = 'butt'; const on = hora !== 'tarde';
        ctx.fillStyle = on ? 'rgb(255,244,214)' : cssc(shc(pal.sombra, .2)); ctx.fillRect(c[0] - 26 * s2, c[1] - 3 * s2, 44 * s2, 10 * s2); if (on) { const r = 150 * s2, rg = ctx.createRadialGradient(c[0], c[1] + 4 * s2, 0, c[0], c[1] + 4 * s2, r); rg.addColorStop(0, `rgba(255,236,190,${hora === 'noche' ? .5 : .3})`); rg.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = rg; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); } }); }
    /* la fila: los becarios cruzan la plaza en diagonal hacia la puerta, todos con el mismo paso (de lejos, un punto de cartón) */
    { const nC = Math.round(clamp(o.cola ?? 0) * 90), R = [[-3300, 1640], [-900, 1880], [-40, 2700], [-40, T.Z - 30]], Ls = [0]; for (let i = 1; i < R.length; i++) Ls.push(Ls[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])); const tot = Ls[3];
      for (let i = 0; i < nC; i++) { const d = (i * tot / 90 + t * 38) % tot; let k = 1; while (k < 3 && Ls[k] < d) k++; const u = (d - Ls[k - 1]) / (Ls[k] - Ls[k - 1]), x = lerp(R[k - 1][0], R[k][0], u) + (i % 2 ? 26 : -26), z = lerp(R[k - 1][1], R[k][1], u);
        put(z, () => { if (PS(z) * U * 3.3 < .6) { const p = PJ(x, -28, z), r = Math.max(1.2 / U, 22 * PS(z)); ctx.fillStyle = i % 7 === 3 ? 'rgb(226,222,210)' : 'rgb(196,152,100)'; ctx.fillRect(p[0] - r / 2, p[1] - r * .6, r, r * 1.3); return; } pxShadow('becario', x, z); pxDraw(i % 7 === 3 ? 'becarioA' : 'becario', { ...andarTP(t + i * .5, .34), blink: blinkAt(t, i) }, x, 0, z, { flip: k > 2 ? i % 2 === 0 : false }); }); } } }
  if (o.items) o.items(put, t);
  flush();
  torreAvionesMN(t, o, s, p0, pal);
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1); }
LOAD_MO.push(['Levantando la Torre Sinergia…', torrePaintMN]);

/* =========================== EL CIELO DE REJILLA LLENO DE AVIONES =========================== */
/* el fondo (1280 × 720, una vez): el cielo de la tarde, el sol que acaba de ponerse detrás de las colinas de Almagre (a la izquierda), las nubes
   largas, las azoteas de Rejilla en fila hacia el fondo y, a la derecha, el canto de la Torre con las ventanas abiertas */
const CIELO_MN = { V: [.17, .665], LUCES: [] };
function cieloFondoMN() { const X = TORREX_MN, w = 1280, h = 720, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(2470), HZ = h * .7; CIELO_MN.LUCES.length = 0;
  { const gr = g.createLinearGradient(0, 0, 0, HZ + 20); [[0, [40, 40, 100]], [.3, [98, 66, 130]], [.56, [190, 96, 124]], [.76, [246, 142, 106]], [.9, [255, 190, 118]], [1, [255, 224, 160]]].forEach(([u, c_]) => gr.addColorStop(u, cssc(c_))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const sx = w * .17, sy = HZ - 6, rg = g.createRadialGradient(sx, sy, 0, sx, sy, w * .62); rg.addColorStop(0, 'rgba(255,246,206,.95)'); rg.addColorStop(.12, 'rgba(255,226,150,.6)'); rg.addColorStop(.45, 'rgba(255,170,110,.22)'); rg.addColorStop(1, 'rgba(255,150,110,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h); }
  /* las nubes: vientres encendidos, lomos violeta (un borrón, una sola vez) */
  { const d = mk(w, h), q = d.getContext('2d'); for (let i = 0; i < 46; i++) { const y = h * (.06 + r() * .52), x = r() * w * 1.1 - 40, rx = 60 + r() * 200, ry = 5 + r() * 12 * (1 - y / h), u = y / HZ; q.fillStyle = cssc(mixc([92, 66, 128], [176, 92, 126], u), .5); q.beginPath(); q.ellipse(x, y, rx, ry, -.03, 0, TAU); q.fill(); q.fillStyle = cssc(mixc([226, 120, 130], [255, 196, 130], u), .6); q.beginPath(); q.ellipse(x - 10, y + ry * .75, rx * .92, ry * .42, -.03, 0, TAU); q.fill(); }
    g.filter = 'blur(5px)'; g.globalAlpha = .9; g.drawImage(d, 0, 0); g.filter = 'none'; g.globalAlpha = 1; }
  /* las colinas de Almagre, en tres planos, con el campanario, y sus lucecitas */
  const monte = (x0, x1, alto, col, seed) => { const rr = mulberry32(seed), f1 = 1.5 + rr() * 2, p1 = rr() * 9, f2 = 4 + rr() * 4, p2 = rr() * 9, Y = x => { const u = clamp((x - x0) / (x1 - x0)); return HZ + 8 - alto * Math.pow(Math.sin(u * PI), .7) * (.74 + .2 * Math.sin(u * f1 * PI + p1) + .06 * Math.sin(u * f2 * PI + p2)); };
    g.fillStyle = col; g.beginPath(); g.moveTo(x0, h); for (let x = x0; x <= x1; x += 6) g.lineTo(x, Y(x)); g.lineTo(x1, h); g.closePath(); g.fill(); return Y; };
  monte(-80, w * .62, 74, 'rgb(170,104,128)', 11); const Y2 = monte(-60, w * .5, 56, 'rgb(128,80,116)', 12), Y3 = monte(-40, w * .4, 40, 'rgb(92,60,100)', 13);
  { const x = w * .2, y = Y3(x) + 3; g.fillStyle = 'rgb(70,46,84)'; g.fillRect(x - 3, y - 22, 6, 22); g.beginPath(); g.moveTo(x - 4.4, y - 22); g.lineTo(x, y - 31); g.lineTo(x + 4.4, y - 22); g.fill(); for (let i = 0; i < 14; i++) { const hx = x - 46 + i * 7 + r() * 3, hh = 5 + r() * 5; g.fillRect(hx, Y3(hx) + 3 - hh, 6, hh + 4); } }
  for (let i = 0; i < 44; i++) { const x = 20 + r() * w * .42, Yf = r() < .5 ? Y3 : Y2, y = Yf(x) + 5 + r() * 16; if (y > HZ + 6) continue; CIELO_MN.LUCES.push([x / w, y / h, r()]); }
  /* Rejilla: las azoteas iguales, en filas que se alejan hacia las colinas (más pequeñas y más claras cuanto más lejos) */
  for (let f = 0; f < 6; f++) { const u = f / 5, y0 = HZ + 2 + u * u * 92, tw = 15 + u * 62, gap = tw * .58, col = mixc([150, 96, 124], [50, 42, 78], Math.pow(u, .7)), alto = 26 + u * 150;
    for (let x = w * (.36 - u * .4) + (f % 2) * tw * .5; x < w + tw; x += tw + gap) { const top = y0 - alto * (.2 + .08 * (f < 2 ? 1 : 0)); g.fillStyle = cssc(col); g.fillRect(x, top, tw, h - top); g.fillStyle = cssc(shc(col, -.2)); g.fillRect(x + tw * .72, top, tw * .28, h - top);
      g.fillStyle = cssc(mixc(col, [255, 186, 136], .5)); g.fillRect(x, top, tw * .72, Math.max(1, tw * .03)); g.fillRect(x, top, Math.max(1, tw * .035), h - top);
      g.fillStyle = cssc(shc(col, -.3)); g.fillRect(x + tw * .5 - Math.max(.5, tw * .012), top - tw * .34, Math.max(1, tw * .024), tw * .34); if (f > 1) { g.fillRect(x + tw * .12, top - tw * .07, tw * .26, tw * .07);
        const cw = tw / 7; for (let j = 0; j < (h - top) / (cw * 1.2); j++) for (let i = 0; i < 5; i++) { const lit = hsh(i * 7 + j * 13, 77) < .2; g.fillStyle = lit ? 'rgba(255,236,190,.9)' : cssc(shc(col, -.24)); g.fillRect(x + cw * .5 + i * cw, top + cw * .7 + j * cw * 1.2, cw * .66, cw * .7); } } } }
  /* la bruma entre la ciudad y las colinas */
  { const gr = g.createLinearGradient(0, HZ - 30, 0, HZ + 60); gr.addColorStop(0, 'rgba(255,196,140,0)'); gr.addColorStop(.5, 'rgba(255,186,136,.34)'); gr.addColorStop(1, 'rgba(255,170,130,0)'); g.fillStyle = gr; g.fillRect(0, HZ - 30, w, 90); }
  X.cielo = c; }
/* los aviones: cada uno entra por un borde de la pantalla (casi todos por la derecha), grande, y se va haciendo pequeño hacia el punto de fuga
   de las colinas, meciéndose; al llegar, vuelve a empezar (función de t). Con o.t0, la primera oleada entra en ese segundo */
function cieloAvionesMN(t, k = 1, o = {}) { const X = TORREX_MN; if (!X.ok) torrePaintMN(); const A = o.a ?? 1, kk = H / 720, pal = TORRE_PAL_MN.tarde;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!o.sinFondo) { ctx.globalAlpha = A; ctx.drawImage(X.cielo, 0, 0, W, H);
    for (const [x, y, h] of CIELO_MN.LUCES) { const tw = .55 + .45 * Math.sin(t * (1.2 + h * 2.4) + h * 40); ctx.fillStyle = `rgba(255,${214 + h * 30 | 0},${140 + h * 50 | 0},${A * tw})`; const r = Math.max(1.5, (1.8 + h * 1.6) * kk); ctx.fillRect(x * W - r / 2, y * H - r / 2, r, r); } }
  ctx.restore(); T0();
  const N = Math.min(4200, Math.round(3200 * Math.max(0, k))); if (N <= 0) return;
  const Vx = (o.hacia ? o.hacia[0] : CIELO_MN.V[0]) * W, Vy = (o.hacia ? o.hacia[1] : CIELO_MN.V[1]) * H, B = torreLoteMN(o.grandes ?? 14, o.dardos ?? 260), C = 4.3, Lmax = (o.max ?? 230) * kk, seed = o.seed ?? 3, Hs = torreHashMN(seed, 4200);
  for (let i = 0; i < N; i++) { const j = i * 5, h1 = Hs[j], h2 = Hs[j + 1], h3 = Hs[j + 2], h4 = Hs[j + 3], cerca = i < 44, Tk = cerca ? 26 + 12 * h2 : 15 + 13 * h1; let u = (t / Tk + h2) % 1;
    if (o.t0 !== undefined) { const e = (t - o.t0 - h2 * Tk * .9 * (.15 + .85 * i / N)) / Tk; if (e <= 0) continue; u = e % 1; }
    const r = Math.exp(-C * u), L0 = cerca ? Lmax * (.4 + .6 * h1) : (16 + 64 * h1 * h1) * kk, L = L0 * r; if (L < 1.3 || r < .02) continue;
    /* por dónde entra: un punto fuera de la pantalla, casi siempre a la derecha (a veces por arriba o por abajo) */
    const th = (h3 - .5) * (h4 < .7 ? 1.5 : 2.9), R = W * (.92 + .5 * h4), Sx = W * .5 + Math.cos(th) * R, Sy = H * .44 + Math.sin(th) * R * .7 - H * .08, w1 = .7 + h2 * 1.1, ph = t * w1 + h3 * 40;
    const x = Vx + (Sx - Vx) * r + Math.sin(t * .31 + h4 * 9) * L * .6, y = Vy + (Sy - Vy) * r + Math.sin(ph) * L * .42 - (1 - r) * r * H * .1 * (h4 - .3);
    if (x < -L || x > W + L || y < -L || y > H + L) continue; if ((N - i) / (N * .05 + 1) < .3) continue;
    if (L < 9) { B.s.push(x, y, L); continue; }
    B.d.push([L, x, y, Math.atan2(Vy - Sy + Math.cos(ph) * w1 * 26, Vx - Sx), Math.sin(t * (.5 + h1 * .6) + h2 * 30) * .8, h3 < .5 ? 0 : 1 + Math.floor(h4 * 4) % 4, 1, { rumbo: .55 + h2 * .5, elev: .2 + h3 * .5 }]); }
  torreLotePintaMN(B, pal, A); }
