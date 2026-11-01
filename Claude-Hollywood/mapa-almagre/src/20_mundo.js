/* =====================================================================
   MAPA DE ALMAGRE · EL MUNDO (640×360 píxeles; norte arriba)
   De oeste a este: el bosque y la Mansión Ulloa · el río Almagre (con la presa arriba) · la Ribera ·
   la Plaza Mayor · la calle Almagre · el Parque del Invernadero (y la Reserva) · el paseo de la Bruma con
   BRASA Y BRUMA · la playa · el mar (el faro en el cabo y el Monte Toalla en la bahía).
   Arriba, las montañas con el Pico Nevado y la carretera de Ciudad Rejilla. Abajo, los campos.
   mundoPinta() lo pinta una vez (día y noche); mundoAnima(g, t, noche) dibuja encima lo que se mueve.
   ===================================================================== */
const MW = 640, MH = 360;
const MUNDO = { luces: [], agua: null, brillos: [], dia: null, noche: null };
const CL = { pasto: '#6aa85a', pasto2: '#5e9a4f', pasto3: '#7fba66', pastoO: '#4d8644', bosque: '#3f7646', bosque2: '#356a3e',
  tierra: '#c9a46a', tierra2: '#b08a52', adoq: '#bcae96', adoq2: '#a99b84', asfalto: '#585a68', asfalto2: '#4c4e5c', acera: '#cfc6b4', raya: '#efe6c8',
  rio: '#3f80c0', rio2: '#3672b0', rioL: '#86bfea', mar: '#2f6aa6', mar2: '#285e98', marP: '#21518a', espuma: '#eaf6ff',
  arena: '#ecd49c', arena2: '#dfc386', arenaM: '#c8ad7a', roca: '#9196ad', roca2: '#70759a', roca3: '#555a7c', nieve: '#f2f6ff', nieve2: '#cfd9f0', K: '#24202a' };
/* la costa: x de la orilla en cada y (el cabo del faro al noreste) */
const costaX = y => 588 + Math.sin(y * .045) * 5 + Math.sin(y * .17) * 2 + Math.max(0, 100 - y) * .95;
const playaX = y => 547 + Math.round(Math.sin(y * .08) * 1.5);
/* el río: de la presa (arriba) al sur */
const RIO = [[95, 20], [93, 40], [89, 62], [95, 86], [91, 110], [85, 138], [88, 166], [83, 196], [87, 226], [81, 256], [77, 290], [73, 325], [70, 362]];
function rioDist(x, y) { let best = 1e9;
  for (let i = 0; i < RIO.length - 1; i++) { const [ax, ay] = RIO[i], [bx, by] = RIO[i + 1], dx = bx - ax, dy = by - ay, k = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    const d = Math.hypot(x - ax - dx * k, y - ay - dy * k); if (d < best) best = d; } return best; }
const rioAncho = y => 4.2 + y / 110;
/* rejilla 4×4 de Bayer para tramar los tonos */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
function ruido(x, y, s) { const xi = Math.floor(x / s), yi = Math.floor(y / s), fx = x / s - xi, fy = y / s - yi, h = (a, b) => hash1(a * 57 + b * 131 + s * 7);
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); }
/* las zonas del suelo */
const ZPARQUE = [404, 128, 92, 156], ZRESERVA = [402, 50, 98, 48], ZPLAZA = [168, 150, 84, 82];
const dentro = (x, y, r) => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3];
function sueloTipo(x, y) {
  if (x > costaX(y)) return 'mar';
  if ((x - 96) ** 2 / 34 ** 2 + (y - 2) ** 2 / 17 ** 2 < 1 && y < 19) return 'lago';
  if (y > 21 && rioDist(x, y) < rioAncho(y)) return 'rio';
  if (y > 64 && x >= playaX(y)) return 'arena';
  return 'pasto';
}
function terreno(g) {
  const im = g.createImageData(MW, MH), d = im.data, A = new Uint8Array(MW * MH);
  const put = (i, h) => { const c = hex3(h); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; };
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x, b = BAYER[(y & 3) * 4 + (x & 3)], tp = sueloTipo(x, y);
    if (tp === 'mar') { const k = (x - costaX(y)) / 40 + ruido(x, y, 9) * .4; put(i, k + b * .5 > 1.05 ? CL.marP : k + b * .5 > .55 ? CL.mar2 : CL.mar); A[i] = 1; continue; }
    if (tp === 'lago') { put(i, ruido(x, y, 5) + b * .4 > .8 ? CL.rio2 : CL.rio); A[i] = 1; continue; }
    if (tp === 'rio') { const dd = rioDist(x, y) / rioAncho(y); put(i, dd > .78 ? CL.rio2 : (ruido(x, y * .5, 4) + b * .5 > 1.05 ? CL.rio2 : CL.rio)); A[i] = 1; continue; }
    if (tp === 'arena') { const wet = costaX(y) - x; put(i, wet < 3 ? CL.arenaM : ruido(x, y, 6) + b * .5 > 1 ? CL.arena2 : CL.arena); continue; }
    /* pasto: más claro en el parque, más oscuro en los bosques y la Reserva */
    let n = ruido(x, y, 14) * .6 + ruido(x, y, 5) * .4;
    if (dentro(x, y, ZPARQUE)) n += .25; if (x < 78 || dentro(x, y, ZRESERVA)) n -= .35; if (y < 60) n -= .2;
    if (x > 520 && y < 64) n -= .1;
    const v = n + (b - .5) * .35; put(i, v > .78 ? CL.pasto3 : v > .5 ? CL.pasto : v > .25 ? CL.pasto2 : x < 78 || y < 60 || dentro(x, y, ZRESERVA) ? CL.bosque : CL.pastoO);
  }
  g.putImageData(im, 0, 0); MUNDO.agua = A;
}
/* ---------- casas en vista 3/4: tejado arriba y fachada abajo ---------- */
const TEJAS = ['#b8553a', '#a54a33', '#5b6278', '#3f7f7c', '#c08a3e', '#8a4f6a'], MUROS = ['#eadfc6', '#e2d2b0', '#d9c8a6', '#efe4d0', '#d8cdbd'];
function luz(x, y, c = '#ffd47a', k = 1) { MUNDO.luces.push([x, y, c, k]); }
function casa(x, y, w, h, o = {}) {
  const rnd = o.rnd || Math.random, techo = o.techo || TEJAS[Math.floor(rnd() * TEJAS.length)], muro = o.muro || MUROS[Math.floor(rnd() * MUROS.length)];
  const th = o.th ?? Math.max(3, Math.round(h * .5)), fh = h - th;
  R(x + 1, y + h, w, 1, 'rgba(20,30,20,.35)'); R(x + w, y + 1, 1, h, 'rgba(20,30,20,.3)');       // sombra
  R(x, y, w, th, techo); R(x, y, w, 1, tono(techo, 1.25)); R(x, y + th - 1, w, 1, tono(techo, .6));
  if (o.cumbrera !== false && th > 4) R(x + 1, y + (th >> 1), w - 2, 1, tono(techo, .82));
  R(x, y + th, w, fh, muro); R(x, y + th, w, 1, tono(muro, .78));
  if (fh >= 3) { const pisos = Math.max(1, Math.floor((fh - 1) / 3));
    for (let p = 0; p < pisos; p++) for (let wx = x + 2; wx < x + w - 1; wx += 3) { const wy = y + th + 1 + p * 3; if (p === pisos - 1 && Math.abs(wx - (x + (w >> 1))) < 2 && o.puerta !== false) continue;
      if (wy >= y + h - 1) continue; P(wx, wy, '#4a5a78'); if (rnd() < .55) luz(wx, wy); }
    if (o.puerta !== false) R(x + (w >> 1) - 1, y + h - 2, 2, 2, '#6a4430'); }
  return { x, y, w, h, th };
}
/* las montañas del norte: [x, cima, medio ancho, nieve] */
const MONTES = [[130, 20, 22], [150, 12, 30, 1], [262, 8, 36, 1], [205, -4, 48, 1], [318, 16, 30], [358, 12, 26, 1], [442, 14, 30, 1], [488, 9, 34, 1], [540, 17, 30], [575, 24, 22]];
function monte(px, top, hw, nieve, base = 50) { for (let y = Math.max(0, top); y < base; y++) { const k = (y - top) / (base - top), w = Math.round(hw * Math.min(1, k * 1.15)) + Math.round(Math.sin(y * .7 + px) * 1.2);
    R(px - w, y, w, 1, k < .2 && nieve ? CL.nieve : CL.roca); R(px, y, w + 1, 1, k < .2 && nieve ? CL.nieve2 : CL.roca2);
    if (nieve && k >= .2 && k < .3) for (let i = -w; i < w; i += 2) if (hash1(i * 3 + y) > .5) P(px + i, y, i < 0 ? CL.nieve : CL.nieve2);
    P(px - w, y, CL.roca3); P(px + w, y, CL.roca3); if (k > .55 && hash1(y * 9 + px) > .6) P(px + Math.round((hash1(y + px) - .5) * w), y, CL.roca3); } }
function camino(pts, r, c1, c2) { for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
    for (let k = 0; k <= n; k++) { const x = lerp(ax, bx, k / n), y = lerp(ay, by, k / n); E(Math.round(x), Math.round(y), r, r, c1); } }
  if (c2) for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay));
    for (let k = 0; k <= n; k += 3) P(Math.round(lerp(ax, bx, k / n) + (hash1(k + i * 31) - .5) * r), Math.round(lerp(ay, by, k / n) + (hash1(k * 7 + i) - .5) * r), c2); } }
const libre = (x, y) => !MUNDO.agua[clamp(y, 0, MH - 1) * MW + clamp(x, 0, MW - 1)];
function farola(x, y) { P(x, y, '#3a3640'); P(x, y - 1, '#3a3640'); P(x, y - 2, '#f6e6a8'); luz(x, y - 2, '#ffe9a0', 2); }
/* ---------- pintar el mundo de día ---------- */
function mundoPinta() {
  const [c, g] = lienzo(MW, MH); pen(g); MUNDO.luces = []; const rnd = mRng(1407);
  terreno(g);
  /* lago de la presa y la presa (arriba del río) */
  Eo(96, 2, 34, 17, '#2d5f94'); R(82, 18, 27, 4, '#a8a8b4'); R(82, 18, 27, 1, '#d4d4dc'); R(82, 21, 27, 1, '#6c6c7a'); for (let x = 85; x < 107; x += 4) P(x, 19, '#6c6c7a');
  R(91, 22, 9, 2, CL.espuma); N(90, 22, 11, 4, [CL.espuma, CL.rioL], .4, rnd);
  /* las montañas, de las de atrás a las de delante */
  for (const [x, t, w, n] of [...MONTES].sort((a, b) => a[1] - b[1])) monte(x, t, w, n);
  for (let x = 108; x < 600; x += 3) { const y = 46 + Math.round(Math.sin(x * .13) * 2 + hash1(x) * 3); if (x > 384 && x < 412) continue; pino(x, y + 6, 5 + Math.round(hash1(x * 3) * 3), x < 290 && hash1(x) > .6); }
  /* el bosque del oeste (con el claro de la mansión y el del molino) */
  for (let i = 0; i < 520; i++) { const x = Math.floor(rnd() * 80), y = 30 + Math.floor(rnd() * 330);
    if (!libre(x, y) || rioDist(x, y) < rioAncho(y) + 2) continue; if (dentro(x, y, [8, 56, 62, 60]) || dentro(x, y, [26, 236, 50, 40]) || Math.abs(y - 117) < 4) continue;
    arbol(x, y, 2 + Math.floor(rnd() * 3), rnd, { o: '#173a2a', d: '#22513a', m: '#2f6a44', l: '#4f8f52', h: '#7fb460' }); }
  /* la carretera de Ciudad Rejilla (sube al norte por el paso) */
  R(395, 40, 9, 152, CL.asfalto); R(395, 40, 1, 152, CL.asfalto2); R(403, 40, 1, 152, CL.asfalto2); for (let y = 44; y < 186; y += 5) R(399, y, 1, 2, CL.raya);
  /* calles del pueblo: las de adoquín */
  const adoq = (x, y, w, h) => { D(x, y, w, h, CL.adoq, CL.adoq2); };
  adoq(156, 110, 238, 5); adoq(254, 62, 5, 90); adoq(300, 62, 5, 90); adoq(346, 62, 5, 90); adoq(156, 62, 5, 120);
  adoq(156, 262, 238, 5); adoq(270, 232, 5, 92); adoq(322, 232, 5, 92); adoq(372, 232, 5, 92);
  /* el camino de tierra: la Ribera, el puente del oeste y la mansión */
  camino([[96, 191], [168, 191]], 3, CL.tierra, CL.tierra2);
  camino([[64, 104], [72, 116], [102, 117], [130, 150], [150, 188]], 2, CL.tierra, CL.tierra2);
  camino([[118, 192], [116, 214], [112, 236]], 1, CL.tierra);
  camino([[118, 214], [140, 238], [138, 260]], 1, CL.tierra);
  /* el puente de piedra del camino del oeste */
  R(80, 113, 22, 7, '#9d9484'); R(80, 113, 22, 1, '#c9c0ae'); R(80, 119, 22, 1, '#6a6256'); for (let x = 82; x < 101; x += 3) P(x, 116, '#857c6e');
  /* ---------- el pueblo: manzanas del norte y del sur ---------- */
  const manzana = (x0, y0, x1, y1) => { for (let y = y0; y < y1 - 8; y += 12) for (let x = x0; x < x1 - 6;) { const w = 8 + Math.floor(rnd() * 8); if (x + w > x1) break; casa(x, y, w, 10 + Math.floor(rnd() * 2), { rnd }); x += w + 1 + (rnd() < .2 ? 3 : 0); } };
  manzana(162, 64, 253, 108); manzana(260, 64, 299, 108); manzana(306, 64, 345, 108); manzana(352, 64, 393, 108);
  manzana(162, 117, 186, 148); manzana(260, 117, 299, 150); manzana(306, 117, 345, 150); manzana(352, 117, 393, 150);
  manzana(162, 238, 269, 260); manzana(276, 238, 321, 260); manzana(328, 238, 371, 260); manzana(378, 238, 393, 260);
  manzana(162, 269, 269, 322); manzana(276, 269, 321, 322); manzana(328, 269, 371, 322); manzana(378, 269, 393, 322);
  /* el teleférico del Pico Nevado: la estación, al norte de la plaza */
  casa(164, 98, 14, 10, { techo: '#c0453a', muro: '#e8e0d0', puerta: true, rnd });
  /* ---------- LA PLAZA MAYOR ---------- */
  D(168, 150, 84, 82, CL.adoq, '#c6b9a2'); for (let x = 168; x < 252; x += 7) R(x, 150, 1, 82, CL.adoq2); for (let y = 150; y < 232; y += 7) R(168, y, 84, 1, CL.adoq2);
  E(210, 192, 17, 12, '#d8cdb8'); Eo(210, 192, 17, 12, CL.adoq2);
  E(210, 192, 9, 6, '#8d8778'); E(210, 192, 8, 5, '#a6a090'); E(210, 192, 7, 4, CL.rio); E(209, 191, 3, 1, CL.rioL); R(209, 187, 3, 5, '#cfc8b6'); R(209, 187, 3, 1, '#ece6d6');
  for (let y = 190; y <= 194; y++) for (let x = 203; x <= 217; x++) if (((x - 210) / 7) ** 2 + ((y - 192) / 4) ** 2 < 1) MUNDO.agua[y * MW + x] = 1;
  const naranjo = (x, y) => { arbol(x, y, 3, rnd); P(x - 1, y - 4, '#f29a2e'); P(x + 2, y - 3, '#f29a2e'); P(x, y - 2, '#f6b04a'); };
  for (const [x, y] of [[176, 162], [244, 162], [176, 226], [244, 226], [196, 170], [224, 170]]) naranjo(x, y);
  for (const [x, y] of [[188, 204], [232, 204], [200, 214], [220, 214]]) R(x, y, 4, 1, '#7a5634');
  for (const [x, y] of [[172, 154], [248, 154], [172, 200], [248, 200]]) farola(x, y);
  /* el quiosco de música */
  E(184, 218, 7, 4, '#d9d2c4'); for (const dx of [-5, -2, 2, 5]) R(184 + dx, 216, 1, 4, '#5a5050'); E(184, 214, 7, 3, '#8f97a6'); E(184, 213, 5, 2, '#b3bac6'); P(184, 211, '#5a5050');
  /* el Ayuntamiento (con la torre del reloj) */
  const ay = casa(186, 128, 48, 22, { techo: '#9a4430', muro: '#efe2c4', th: 9, rnd, puerta: false });
  R(205, 108, 10, 22, '#e8d9b8'); R(205, 108, 10, 1, '#fff2d6'); R(214, 108, 1, 22, '#c9b896'); R(204, 104, 12, 5, '#9a4430'); R(206, 101, 8, 3, '#9a4430'); R(209, 98, 2, 3, '#7a3424'); P(210, 96, '#3a3640'); P(211, 95, '#d03a3a'); P(212, 95, '#d03a3a');
  E(210, 114, 3, 3, '#fff8e8'); Eo(210, 114, 3, 3, '#5a4a3a'); P(210, 113, CL.K); P(210, 112, CL.K); P(211, 114, CL.K);
  R(206, 141, 8, 2, '#7a5634'); R(207, 143, 6, 7, '#5a3a28'); luz(210, 145, '#ffd47a', 2); R(186, 150, 48, 1, '#b8ab90');
  for (let x = 190; x < 232; x += 4) { if (Math.abs(x - 210) < 6) continue; P(x, 140, '#4a5a78'); P(x, 145, '#4a5a78'); luz(x, 140); luz(x, 145); }
  R(207, 136, 6, 2, '#c03a3a'); // la bandera del balcón
  /* el Teatro Principal (con su marquesina) */
  casa(140, 126, 30, 24, { techo: '#7a2e3a', muro: '#c9a07a', th: 9, rnd, puerta: false });
  R(140, 126, 30, 1, '#a0485a'); R(146, 137, 18, 3, '#3a2a30'); for (let x = 147; x < 164; x += 2) { P(x, 137, '#ffe08a'); P(x, 139, '#ffe08a'); luz(x, 137, '#ffe08a', 1); luz(x, 139, '#ffe08a', 1); }
  TXT('TEATRO', 144, 131, '#ffe7b0'); R(150, 143, 10, 7, '#5a1a24'); R(154, 143, 2, 7, '#3a1018'); P(143, 144, '#f4d06a'); P(166, 144, '#f4d06a');
  /* ---------- LA CALLE ALMAGRE ---------- */
  R(252, 186, 148, 10, CL.asfalto); R(252, 186, 148, 1, CL.asfalto2); R(252, 195, 148, 1, CL.asfalto2); for (let x = 254; x < 400; x += 6) R(x, 190, 3, 1, CL.raya);
  R(252, 183, 144, 3, CL.acera); R(252, 196, 144, 3, CL.acera); for (const zx of [296, 344]) for (let y = 187; y < 195; y += 2) R(zx, y, 6, 1, '#f4efe0');
  for (const x of [260, 290, 320, 350, 380]) { farola(x, 184); farola(x + 8, 199); }
  /* la acera norte: un edificio a cada lado de Molienda y del Medialuna */
  casa(254, 152, 22, 31, { rnd, th: 11 }); casa(350, 154, 20, 29, { rnd, th: 10 }); casa(372, 150, 22, 33, { rnd, th: 12 });
  /* Molienda Reserva: toldo verde, rótulo y mesitas */
  casa(278, 154, 32, 29, { techo: '#5a3a2c', muro: '#e9dcc0', th: 11, rnd, puerta: false });
  for (let x = 278; x < 310; x++) R(x, 172, 1, 3, Math.floor((x - 278) / 2) % 2 ? '#f1ead6' : '#2f7a5a'); R(278, 175, 32, 1, '#1f5a40');
  R(277, 166, 34, 7, '#2b2420'); TXT('MOLIENDA', 279, 167, '#f2dfa8'); R(286, 177, 16, 6, '#ffd890'); R(293, 177, 2, 6, '#5a3a28'); for (let x = 287; x < 302; x += 3) luz(x, 179, '#ffd890', 2);
  P(281, 181, '#7a5634'); P(306, 181, '#7a5634');
  /* Hotel Medialuna: más alto, con su neón y la antena de Lola en la azotea */
  casa(314, 134, 34, 49, { techo: '#4a3a5a', muro: '#e4c9c4', th: 12, rnd, puerta: false });
  R(316, 136, 30, 8, '#5a4a6a'); R(338, 128, 1, 8, '#b0b0bc'); L(336, 129, 340, 129, '#b0b0bc'); L(335, 131, 341, 131, '#b0b0bc'); P(338, 127, '#ff6aa8');
  for (let y = 156; y < 176; y += 4) for (let x = 318; x < 346; x += 4) { P(x, y, '#5a4a78'); luz(x, y, '#ffcf8a'); }
  R(319, 146, 24, 7, '#2a1c2a'); TXT('HOTEL', 321, 147, '#ff8ac0'); R(326, 176, 10, 7, '#7a3a4a'); R(330, 176, 2, 7, '#3a1a24'); luz(331, 180, '#ffcf8a', 2);
  /* la acera sur: el estudio de Teo (calle Almagre, 3), el edificio del cuarto B y el quiosco de Anselmo */
  casa(254, 201, 14, 28, { rnd, th: 13 }); casa(294, 201, 16, 26, { rnd, th: 12 }); casa(352, 201, 20, 28, { rnd, th: 13 }); casa(374, 201, 20, 26, { rnd, th: 12 });
  casa(270, 201, 22, 28, { techo: '#b8553a', muro: '#f0e2c8', th: 13, rnd }); R(276, 204, 8, 4, '#9fd4f2'); R(276, 204, 8, 1, '#d6f0ff'); TXT('3', 286, 204, '#fff2d6');
  casa(312, 199, 26, 32, { techo: '#5b6278', muro: '#d9cdb6', th: 13, rnd }); TXT('4B', 320, 203, '#ffe7b0');
  R(340, 200, 8, 7, '#2f6a4a'); R(340, 200, 8, 2, '#3f8a5a'); R(341, 203, 6, 2, '#f4f0e0'); P(342, 203, '#3a3a3a'); P(345, 203, '#c03a3a'); luz(344, 204, '#fff0c0', 1);
  /* la parada del autobús de la línea 7 */
  R(386, 178, 6, 1, '#3a3a48'); R(386, 179, 1, 4, '#3a3a48'); R(391, 179, 1, 4, '#3a3a48'); R(387, 176, 4, 2, '#f2c94c');
  /* ---------- EL PARQUE DEL INVERNADERO ---------- */
  camino([[404, 191], [420, 196], [432, 206]], 2, CL.tierra, CL.tierra2); camino([[464, 206], [480, 206], [496, 211]], 2, CL.tierra, CL.tierra2);
  camino([[448, 199], [448, 172], [448, 128]], 2, CL.tierra, CL.tierra2); camino([[448, 225], [446, 250], [430, 282]], 2, CL.tierra, CL.tierra2);
  camino([[404, 140], [426, 150], [448, 160]], 1, CL.tierra);
  for (let x = 404; x < 496; x += 2) { if (hash1(x) > .2) { P(x, 128, '#2f6e3e'); P(x, 283, '#2f6e3e'); } }
  for (let y = 128; y < 284; y += 2) { if (Math.abs(y - 191) > 5) P(404, y, '#2f6e3e'); if (Math.abs(y - 211) > 5) P(495, y, '#2f6e3e'); }
  /* el estanque (el cuartel de A.G.U.A. está debajo) */
  E(448, 212, 24, 13, '#8d8a78'); E(448, 212, 22, 12, CL.rio2); E(448, 212, 20, 11, CL.rio);
  for (let y = 199; y <= 225; y++) for (let x = 425; x <= 471; x++) if (((x - 448) / 21) ** 2 + ((y - 212) / 11.5) ** 2 < 1) MUNDO.agua[y * MW + x] = 1;
  D(441, 208, 14, 8, CL.rio, CL.rio2); R(446, 211, 4, 2, '#2c5f96');
  for (const [x, y] of [[434, 206], [460, 218], [438, 219], [457, 205]]) { R(x, y, 3, 2, '#4f9a4a'); P(x + 1, y, '#e88ab0'); }
  for (const [x, y] of [[427, 210], [469, 213], [431, 220], [466, 205]]) { L(x, y, x, y - 3, '#4f8a46'); P(x, y - 4, '#7a5634'); }
  for (let i = 0; i < 44; i++) { const x = 408 + Math.floor(rnd() * 86), y = 134 + Math.floor(rnd() * 148);
    if (((x - 448) / 30) ** 2 + ((y - 212) / 20) ** 2 < 1 || Math.abs(x - 448) < 6 || Math.abs(y - 206) < 5 && x > 460 || Math.abs(y - 194) < 5 && x < 432) continue; arbol(x, y, 3 + Math.floor(rnd() * 3), rnd); }
  for (const [x, y] of [[436, 190], [460, 190], [420, 236], [474, 236]]) farola(x, y);
  for (const [x, y] of [[430, 196], [462, 230]]) R(x, y, 5, 1, '#7a5634');
  /* el Invernadero de cristal y hierro */
  R(422, 100, 52, 28, '#e8eef0'); R(424, 104, 48, 22, '#8fd0d8'); for (let x = 424; x < 472; x += 4) R(x, 104, 1, 22, '#f4f8f8'); R(424, 114, 48, 1, '#f4f8f8');
  E(448, 104, 14, 8, '#e8eef0'); E(448, 104, 12, 7, '#a6dce2'); for (let x = 438; x < 460; x += 3) L(448, 97, x, 104, '#f4f8f8'); P(448, 95, '#5a6a70');
  for (let i = 0; i < 14; i++) { const x = 426 + Math.floor(rnd() * 44), y = 106 + Math.floor(rnd() * 18); P(x, y, '#4f9a5a'); P(x + 1, y, '#6fb35a'); }
  R(445, 122, 6, 6, '#5a7a78'); R(447, 122, 2, 6, '#3a5a58'); for (const [x, y] of [[430, 108], [460, 108], [436, 118], [462, 120]]) luz(x, y, '#c8f0e0', 1);
  /* la Reserva Natural (detrás del invernadero) */
  for (let x = 402; x < 500; x += 2) { if (hash1(x * 5) > .3) P(x, 97, '#7a5634'); }
  E(476, 80, 9, 5, CL.rio2); E(476, 80, 8, 4, CL.rio); for (let y = 76; y <= 84; y++) for (let x = 468; x <= 484; x++) if (((x - 476) / 8) ** 2 + ((y - 80) / 4) ** 2 < 1) MUNDO.agua[y * MW + x] = 1;
  const SELVA = { o: '#123f2a', d: '#1d6a3a', m: '#2f8a44', l: '#58b44e', h: '#9ad85a' };
  for (let i = 0; i < 60; i++) { const x = 404 + Math.floor(rnd() * 94), y = 58 + Math.floor(rnd() * 38); if (((x - 476) / 12) ** 2 + ((y - 80) / 7) ** 2 < 1) continue; if (rnd() < .3) palmera(x, y, 6); else arbol(x, y, 2 + Math.floor(rnd() * 3), rnd, SELVA); }
  for (let i = 0; i < 30; i++) P(404 + Math.floor(rnd() * 94), 58 + Math.floor(rnd() * 38), ['#f25a7a', '#ffd84a', '#c86af2'][i % 3]);
  /* ---------- EL PASEO DE LA BRUMA y BRASA Y BRUMA (entre el estanque y la playa) ---------- */
  R(496, 207, 52, 7, '#b78a5a'); for (let x = 496; x < 548; x += 3) R(x, 207, 1, 7, '#8a6440'); R(496, 207, 52, 1, '#d6ae7a'); R(496, 213, 52, 1, '#6a4a30');
  for (const x of [500, 516, 532]) { farola(x, 206); }
  for (let i = 0; i < 18; i++) { const x = 497 + Math.floor(rnd() * 48), y = 232 + Math.floor(rnd() * 48); arbol(x, y, 2 + Math.floor(rnd() * 2), rnd); }
  for (let i = 0; i < 9; i++) { const x = 497 + Math.floor(rnd() * 48), y = 140 + Math.floor(rnd() * 30); arbol(x, y, 2 + Math.floor(rnd() * 2), rnd); }
  /* la casa: tejado de cobre, chimenea (la bruma sale de aquí y del mar), rótulo y dos estrellas */
  R(506, 177, 32, 1, 'rgba(0,0,0,.0)');
  casa(504, 172, 34, 34, { techo: '#b8733a', muro: '#5a3a30', th: 14, rnd, puerta: false });
  for (let x = 506; x < 536; x += 3) P(x, 176, '#d8955a'); R(504, 172, 34, 1, '#e4a56a'); R(504, 178, 34, 1, '#9a5a2a');
  R(529, 165, 5, 9, '#7a4a34'); R(529, 165, 5, 1, '#9a6a4a'); R(530, 166, 3, 1, '#2a1a14');
  R(508, 188, 26, 12, '#3a2420'); TXT('BRASA', 511, 189, '#f6c66a'); TXT('BRUMA', 511, 195, '#f6c66a');
  P(517, 183, '#ffe14a'); P(516, 184, '#ffe14a'); P(518, 184, '#ffe14a'); P(525, 183, '#ffe14a'); P(524, 184, '#ffe14a'); P(526, 184, '#ffe14a');
  R(506, 182, 2, 3, '#ffbf6a'); R(534, 182, 2, 3, '#ffbf6a'); luz(507, 183, '#ffbf6a', 2); luz(535, 183, '#ffbf6a', 2);
  R(519, 200, 4, 6, '#2a1a14'); luz(521, 202, '#ff9a4a', 2);
  /* la terraza, al otro lado del paseo, con farolillos */
  for (const [x, y] of [[508, 220], [518, 222], [528, 220], [538, 222]]) { E(x, y, 2, 1, '#f4f0e6'); P(x, y - 2, '#c84a3a'); P(x - 1, y - 2, '#c84a3a'); P(x + 1, y - 2, '#f4f0e6'); }
  for (let x = 506; x < 542; x += 3) { P(x, 216, '#ffd27a'); luz(x, 216, '#ffd27a', 1); }
  /* ---------- LA PLAYA ---------- */
  for (let y = 66; y < MH; y++) { const x = playaX(y); R(x, y, 4, 1, (y & 1) ? '#c89a62' : '#b78a5a'); }
  for (let y = 120; y < MH; y += 26) palmera(549, y, 7);
  for (let y = 112; y < MH; y += 40) farola(551, y + 12);
  const SOMB = ['#e84a4a', '#f2c94c', '#3f9ad6', '#e86ab0', '#5ac46a'];
  for (const [x, y, k] of [[562, 130, 0], [572, 146, 1], [560, 196, 2], [576, 258, 3], [564, 314, 4], [572, 336, 0], [562, 246, 1], [578, 300, 2]]) {
    R(x - 2, y + 2, 4, 2, ['#f4f0e6', '#7ac8f0', '#f6a6c8'][k % 3]); E(x, y, 3, 2, SOMB[k]); P(x - 1, y - 1, '#fff'); P(x, y, tono(SOMB[k], .7)); P(x + 3, y + 1, 'rgba(0,0,0,.25)'); }
  /* la torre del socorrista */
  R(570, 226, 1, 8, '#f4f0e6'); R(575, 226, 1, 8, '#f4f0e6'); R(569, 222, 8, 5, '#f4f0e6'); R(569, 221, 8, 1, '#e84a4a'); R(576, 216, 1, 6, '#5a5050'); R(577, 216, 3, 2, '#e84a4a');
  /* el chiringuito «La Ola» */
  casa(552, 282, 18, 12, { techo: '#d6b46a', muro: '#3f9ad6', th: 6, rnd, puerta: false }); TXT('OLA', 555, 289, '#fff'); luz(555, 290, '#bfefff', 1);
  /* el carrito de helados del Doctor Beige */
  R(555, 172, 8, 4, '#f6eee0'); R(555, 172, 8, 1, '#f6b0c8'); P(556, 176, CL.K); P(562, 176, CL.K); E(559, 168, 4, 2, '#f6b0c8'); P(559, 170, '#5a5050'); P(558, 167, '#fff');
  /* el muelle */
  R(582, 148, 50, 5, '#a07850'); for (let x = 582; x < 632; x += 3) R(x, 148, 1, 5, '#7a5634'); R(582, 148, 50, 1, '#c89a6a'); R(624, 144, 12, 13, '#a07850'); R(624, 144, 12, 1, '#c89a6a');
  for (let x = 584; x < 634; x += 8) { P(x, 153, '#4a3020'); P(x, 154, '#3a2618'); } P(630, 144, '#5a5050'); P(630, 143, '#e84a4a');
  /* el cabo y el faro */
  for (let i = 0; i < 26; i++) { const y = 54 + Math.floor(rnd() * 44), x = Math.round(costaX(y)) - 1 - Math.floor(rnd() * 3); R(x, y, 3, 2, rnd() < .5 ? CL.roca2 : CL.roca); }
  R(624, 34, 7, 16, '#f4f0e6'); for (let y = 36; y < 50; y += 5) R(624, y, 7, 2, '#d8433a'); R(623, 31, 9, 3, '#3a3640'); R(625, 28, 5, 3, '#ffe9a0'); R(624, 27, 7, 1, '#3a3640'); R(622, 50, 11, 2, '#b8b0a0');
  luz(627, 29, '#fff3b0', 3);
  for (let i = 0; i < 16; i++) { const x = 560 + Math.floor(rnd() * 56), y = 52 + Math.floor(rnd() * 12); if (x < costaX(y) - 2) pino(x, y + 4, 4, 0); }
  /* el Monte Toalla, en la bahía (el lago del cráter es una tapa pintada) */
  E(618, 322, 15, 10, '#c8ad7a'); E(618, 320, 13, 8, CL.roca); E(619, 319, 11, 6, CL.roca2); E(618, 316, 6, 3, CL.roca3); E(618, 316, 4, 2, '#4f8fd0'); P(617, 315, '#bfe4ff');
  for (let y = 310; y <= 332; y++) for (let x = 602; x <= 634; x++) if (((x - 618) / 15) ** 2 + ((y - 322) / 10) ** 2 < 1) MUNDO.agua[y * MW + x] = 0;
  /* ---------- LA RIBERA ---------- */
  /* la casita de Tito, sobre pilotes */
  for (const x of [97, 101, 105, 109]) R(x, 240, 1, 5, '#4a3020');
  casa(95, 228, 16, 13, { techo: '#c0583a', muro: '#c9935a', th: 6, rnd }); R(109, 224, 2, 4, '#7a6a5a'); R(96, 241, 16, 1, '#8a5a34');
  /* el sauce, el horno de barro y el huerto de ciruelos */
  E(132, 222, 7, 6, '#3a7a44'); for (let x = 126; x < 139; x += 2) L(x, 220, x + (x < 132 ? -1 : 1), 229, '#5aa04e'); E(131, 219, 4, 3, '#6fb35a'); R(131, 226, 2, 4, '#5a3b26');
  E(146, 240, 3, 2, '#b86a3a'); P(145, 239, '#d88a5a'); P(147, 241, '#3a2018');
  for (let y = 258; y < 288; y += 7) for (let x = 122; x < 162; x += 7) { arbol(x, y, 2, null); P(x - 1, y - 3, '#8a3a7a'); P(x + 1, y - 2, '#a64a9a'); }
  /* el puente de madera y el molino de la otra orilla */
  R(70, 250, 24, 5, '#a07850'); for (let x = 70; x < 94; x += 2) R(x, 250, 1, 5, '#7a5634'); R(70, 249, 24, 1, '#5a3a24'); R(70, 255, 24, 1, '#5a3a24');
  casa(38, 246, 20, 18, { techo: '#7a5a44', muro: '#b8b0a0', th: 8, rnd });
  for (let i = 0; i < 6; i++) P(46 + i, 236 + (i & 1), '#d8d0c0');
  /* ---------- LA MANSIÓN ULLOA (más allá del río, por el camino del oeste) ---------- */
  D(10, 58, 58, 52, '#3a5a3a', '#355236');
  casa(20, 72, 38, 26, { techo: '#4a3a5a', muro: '#8a8494', th: 12, rnd, puerta: false });
  for (const tx of [18, 54]) { R(tx, 66, 8, 30, '#7a7486'); R(tx, 66, 8, 1, '#9a94a6'); for (let k = 0; k < 6; k++) R(tx + k / 1.5, 60 + k, 8 - k * 1.3, 1, '#3a2a4a'); P(tx + 4, 58, '#2a1a3a'); }
  R(34, 65, 10, 8, '#4a3a5a'); for (let k = 0; k < 5; k++) R(34 + k, 61 + k, 10 - k * 2, 1, '#3a2a4a');
  for (const [x, y] of [[26, 88], [31, 88], [46, 88], [51, 88], [20, 78], [56, 78], [38, 68], [28, 80], [48, 80]]) { R(x, y, 2, 2, '#2a2438'); if (hash1(x * y) > .35) luz(x, y, '#d8f08a', 1); luz(x + 1, y + 1, '#d8f08a', 1); }
  R(36, 90, 6, 8, '#2a1a2a'); R(38, 90, 2, 8, '#1a101a');
  for (let x = 12; x < 66; x += 2) { P(x, 104, '#2a2430'); P(x, 103, x % 4 ? '#2a2430' : '#4a4450'); }
  camino([[39, 98], [39, 104], [60, 104]], 1, '#8a8070');
  for (const [x, y] of [[14, 96], [64, 92], [16, 64], [62, 62]]) { L(x, y, x, y - 7, '#3a3030'); L(x, y - 4, x - 3, y - 7, '#3a3030'); L(x, y - 5, x + 2, y - 8, '#3a3030'); }
  /* ---------- LOS CAMPOS DEL SUR ---------- */
  const CAMPOS = ['#a6b85a', '#c9b86a', '#8aa84e', '#d6c27a', '#7a9a4a'];
  for (let y = 326; y < MH; y += 9) for (let x = 166; x < 498; x += 32 + (y % 3) * 4) { const col = CAMPOS[Math.floor(hash1(x * 3 + y) * 5)]; R(x, y, 30, 8, col); for (let k = 1; k < 8; k += 2) R(x, y + k, 30, 1, tono(col, .9)); }
  for (let x = 112; x < 162; x += 6) arbol(x, 300 + Math.floor(hash1(x) * 50), 3, rnd);
  /* las manchas de agua para los brillos */
  const A = MUNDO.agua; MUNDO.brillos = [];
  for (let i = 0; i < 4000 && MUNDO.brillos.length < 700; i++) { const x = Math.floor(rnd() * MW), y = Math.floor(rnd() * MH); if (A[y * MW + x]) MUNDO.brillos.push([x, y, rnd() * 6.28, .6 + rnd()]); }
  MUNDO.dia = c; mundoNoche();
}
/* la noche: el mismo mundo en azul, con las ventanas, las farolas y los neones encendidos */
function mundoNoche() {
  const [c, g] = lienzo(MW, MH); pen(g); g.drawImage(MUNDO.dia, 0, 0);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = '#6676b8'; g.fillRect(0, 0, MW, MH);
  g.globalCompositeOperation = 'lighter';
  for (const [x, y, col, k] of MUNDO.luces) { if (k >= 2) { g.globalAlpha = .18; E(x, y, k + 1, k + 1, col); g.globalAlpha = .3; E(x, y, k, k, col); } g.globalAlpha = 1; }
  g.globalCompositeOperation = 'source-over'; for (const [x, y, col] of MUNDO.luces) P(x, y, col);
  MUNDO.noche = c;
}
/* ---------- lo que se mueve (se dibuja cada cuadro encima del mundo) ---------- */
const BUS_RUTA = [[96, 189], [168, 189], [252, 189], [397, 189], [397, 40]];
const rutaEn = (pts, u) => { let L0 = 0; const segs = []; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push(l); L0 += l; }
  let d = u * L0; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const k = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k), pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]]; } d -= segs[i]; } return [...pts[pts.length - 1], 0, -1]; };
function mundoAnima(g, t, noche) {
  pen(g);
  /* brillos del agua */
  for (const [x, y, ph, sp] of MUNDO.brillos) { const v = Math.sin(t * sp * 1.6 + ph); if (v > .86) P(x, y, noche ? '#9fb4e8' : '#cfeaff'); else if (v > .7 && !noche) P(x, y, '#7fb4e2'); }
  /* la espuma de la orilla */
  for (let y = 60; y < MH; y++) { const x = costaX(y) + Math.sin(t * 1.3 + y * .21) * 1.4 + .5; P(x, y, noche ? '#b8c8f0' : CL.espuma); if (Math.sin(t * 1.3 + y * .21) > .4) P(x + 2, y, noche ? '#7f94c8' : '#bfe0f8'); }
  /* la fuente de la plaza */
  for (let i = 0; i < 6; i++) { const k = (t * 1.6 + i / 6) % 1, a = i * 1.05; P(210 + Math.cos(a) * k * 6, 187 - Math.sin(k * 3.14) * 4 + k * 3, '#dff2ff'); }
  /* el humo de la chimenea de Brasa y Bruma (y su bruma) */
  for (let i = 0; i < 6; i++) { const k = (t * .35 + i / 6) % 1, x = 531 + Math.sin(t + i * 2) * 2 + k * 10, y = 163 - k * 22, r = 1 + Math.round(k * 3);
    g.globalAlpha = .75 * (1 - k); E(Math.round(x), Math.round(y), r, Math.max(1, r - 1), noche ? '#8a8eb0' : '#eef0f2'); }
  g.globalAlpha = noche ? .1 : .16;
  for (let i = 0; i < 7; i++) { const x = 500 + ((t * 3 + i * 23) % 150), y = 200 + Math.sin(i * 1.7) * 14 + Math.sin(t * .4 + i) * 2; R(x, y, 22, 2, '#ffffff'); R(x + 4, y - 1, 12, 1, '#ffffff'); }
  g.globalAlpha = 1;
  /* la rueda del molino */
  E(64, 258, 5, 5, '#5a3a24'); E(64, 258, 4, 4, '#8a6040'); for (let k = 0; k < 4; k++) { const a = t * 1.2 + k * Math.PI / 4; L(64 - Math.cos(a) * 4, 258 - Math.sin(a) * 4, 64 + Math.cos(a) * 4, 258 + Math.sin(a) * 4, '#4a2a18'); }
  /* el teleférico: sube y baja */
  L(171, 98, 205, 2, '#3a3640'); { const k = (Math.sin(t * .25) + 1) / 2, x = lerp(172, 204, k), y = lerp(97, 4, k); R(x - 1, y + 1, 4, 3, '#d8433a'); P(x, y + 2, '#bfe4ff'); P(x + 1, y + 2, '#bfe4ff'); }
  /* el autobús de la línea 7 (de la Ribera a Ciudad Rejilla) */
  { const u = (t / 26) % 1, [x, y, dx] = rutaEn(BUS_RUTA, u), hor = Math.abs(dx) > .1;
    if (hor) { R(x - 3, y - 1, 7, 3, '#f2c94c'); R(x - 2, y - 1, 5, 1, '#bfe4ff'); P(x - 3, y + 2, CL.K); P(x + 2, y + 2, CL.K); if (noche) { P(x + 4, y, '#fff6c0'); } }
    else { R(x - 1, y - 3, 3, 7, '#f2c94c'); R(x - 1, y - 2, 3, 1, '#bfe4ff'); if (noche) P(x, y - 4, '#fff6c0'); } }
  /* un velero en la bahía */
  { const x = 600 + Math.sin(t * .08) * 14, y = 236 + Math.sin(t * .5) * .6; R(x - 3, y + 2, 7, 2, '#7a4a34'); L(x, y - 5, x, y + 1, '#3a3640'); for (let k = 0; k < 5; k++) R(x + 1, y - 5 + k, k, 1, '#f4f0e6'); }
  /* gaviotas */
  for (let i = 0; i < 3; i++) { const x = 520 + ((t * 9 + i * 47) % 140), y = 120 + i * 37 + Math.sin(t + i) * 4, w = Math.sin(t * 6 + i) > 0 ? 1 : 0; const c = noche ? '#c8d0f0' : '#f8f8f8'; P(x - 1, y - w, c); P(x, y, c); P(x + 1, y - w, c); }
  /* de noche: el neón del Medialuna, el faro que gira y un fantasma que se asoma en la mansión */
  if (noche) {
    const parpadeo = Math.sin(t * 9) > -.85 && !(Math.floor(t * 2.3) % 11 === 0); if (parpadeo) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .45; R(320, 146, 22, 7, '#ff4a9a'); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; TXT('HOTEL', 321, 147, '#ffc0e0'); }
    P(338, 127, Math.sin(t * 4) > 0 ? '#ff6aa8' : '#6a2a48');
    const a = t * .9; g.globalCompositeOperation = 'lighter'; g.globalAlpha = .16; g.fillStyle = '#fff3b0'; g.beginPath(); g.moveTo(627, 29);
    g.lineTo(627 + Math.cos(a - .12) * 70, 29 + Math.sin(a - .12) * 70); g.lineTo(627 + Math.cos(a + .12) * 70, 29 + Math.sin(a + .12) * 70); g.fill(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const fy = 84 + Math.sin(t * 1.5) * 2, fx = 62 + Math.sin(t * .4) * 3; g.globalAlpha = .75 + Math.sin(t * 2) * .2; R(fx, fy, 3, 3, '#e8f0ff'); P(fx, fy + 3, '#e8f0ff'); P(fx + 2, fy + 3, '#e8f0ff'); P(fx, fy + 1, '#3a3a6a'); P(fx + 2, fy + 1, '#3a3a6a'); g.globalAlpha = 1;
  }
}
