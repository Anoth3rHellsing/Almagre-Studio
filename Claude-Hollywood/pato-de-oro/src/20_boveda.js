/* =====================================================================
   EL PATO DE ORO · LA BÓVEDA CAUDAL (bajo Ciudad Rejilla) y EL SÓTANO DE SINERGIA
   Cuatro decorados que comparten texturas (se pintan una vez en bovedaPaint()):
   1. LA GALERÍA (drawGaleria) · planta en cm, la cámara mira hacia +z:
        sala de mármol x −900…900, z −200…1600 (fondo), techo de casetones a y −460;
        el fondo: cinco hornacinas con vitrinas iluminadas (x −640, −320, 0, 320, 640) y el friso «BÓVEDA CAUDAL · CUSTODIA DESDE 1962»;
        las paredes laterales con pilastras de mármol verde y apliques; a la izquierda el despacho (puerta de cristal esmerilado, z 700…900)
        y el reloj (z 1200); a la derecha el arco de salida al pasillo (z 600…860) con la luz roja;
        en el centro, dos pedestales: el Pato de Oro en (−110, 1000) y el sitio de «la pareja» en (110, 1000); cordones de terciopelo;
        la araña dorada en (0, y −380, 900). Personajes de pie en y 0 entre z 500 y 1300.
        o: clock ('23:52'), office (0…1 puerta del despacho), alarm (0…1 la luz roja que gira), statue ({x, z, …} o false), pareja (fn),
           exitDoor (0…1: la reja del arco baja), lockdown (0…1: las persianas de acero bajan sobre las vitrinas), items, fx.
   2. EL PASILLO DE LOS LÁSERES (drawPasillo): corredor de acero x −260…260, z 0…2400, techo y −330; rejilla en el suelo;
        al fondo, la puerta acorazada redonda vista desde dentro. o.lasers = [{z, y0, y1, on, hit}], o.sensors (n apagados), o.vent (0…1 la rejilla
        del techo abierta en z 1200), o.door (0…1 abierta), o.red (0…1 alarma).
   3. EL FOSO (drawFoso): sala de piedra x −900…900, z 0…2000; el suelo de este lado hasta z 900, el foso de agua entre z 900 y 1300 (agua a y 70),
        la pasarela de acero x −45…45 cruzando el foso, el otro lado hasta la puerta acorazada en el fondo (z 2000, radio 260, abriéndose o cerrándose).
        o.water ({rings}), o.door (0…1), o.count (texto de la cuenta atrás), o.gold (0…1 agua dorada), items, fx.
   4. LA PUERTA POR FUERA (drawPuertaFuera): pasillo de hormigón del sótano de Rejilla con la puerta acorazada empotrada (z 1000, radio 260)
        y su cerradura de tiempo: dial grande, pantalla con «CERRADURA DE TIEMPO · 100 AÑOS» y la cuenta. Personajes en y 0 entre z 500 y 900.
   5. EL SÓTANO DE SINERGIA (drawSotano): hormigón, bombilla colgada, trastos (archivadores viejos, cajas, un ventilador, una papelera),
        el montacargas al fondo (o.lift 0…1 baja).
   ===================================================================== */
const BV = { X: 900, ZB: 1600, Z0: -200, CE: -460, VIT: [-640, -320, 0, 320, 640], PED: [[-110, 1000], [110, 1000]], OFF: { z0: 700, z1: 900, h: 300 }, EXIT: { z0: 600, z1: 860, h: 300 }, CLOCK: 1200 };
const PS2 = { X: 260, Z1: 2400, CE: -330 };
const FS = { X: 900, ZB: 2000, Z0: 0, CE: -520, M0: 900, M1: 1300, WY: 18, PW: 45, DR: 260 };
const BVX = {};
function bovedaPaint() {
  /* mármol crema de las paredes con zócalo verde y filete dorado */
  const wall = (w, seed) => { const T = matMarble(w, 460, { seed, c: [232, 224, 206], veins: 26 }), g = T.g;
    g.fillStyle = 'rgb(38,82,62)'; g.fillRect(0, 380, w, 80); g.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x < w; x += 60) g.fillRect(x, 380, 2, 80);
    g.fillStyle = 'rgb(206,166,70)'; g.fillRect(0, 374, w, 6); g.fillRect(0, 40, w, 4); g.fillStyle = 'rgb(160,120,44)'; g.fillRect(0, 380, w, 2);
    texShade(T, [90, 70, 60], .1); return T; };
  BVX.muro = wall(1800, 901); BVX.muroL = wall(1800, 902);
  /* el suelo: damero de mármol crema y verde con junta dorada, pulido */
  BVX.suelo = (() => { const T = tex(1800, 1800, 1), g = T.g, r = mulberry32(903); for (let y = 0; y < 1800; y += 100) for (let x = 0; x < 1800; x += 100) { const d = ((x + y) / 100) % 2; g.fillStyle = d ? 'rgb(44,90,68)' : 'rgb(232,226,212)'; g.fillRect(x, y, 100, 100);
      g.strokeStyle = d ? 'rgba(120,170,140,.35)' : 'rgba(150,140,130,.3)'; g.lineWidth = 1; for (let k = 0; k < 2; k++) { g.beginPath(); let px = x + r() * 100, py = y + r() * 100; g.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (r() - .5) * 40; py += (r() - .3) * 30; g.lineTo(px, py); } g.stroke(); } }
    g.strokeStyle = 'rgb(206,166,70)'; g.lineWidth = 2; for (let k = 0; k <= 1800; k += 100) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1800); g.moveTo(0, k); g.lineTo(1800, k); g.stroke(); }
    texShade(T, [60, 50, 50], .12); return T; })();
  /* el techo de casetones (madera oscura con molduras doradas) */
  BVX.techo = (() => { const T = tex(1800, 1800, .8), g = T.g; g.fillStyle = 'rgb(56,40,32)'; g.fillRect(0, 0, 1800, 1800); for (let y = 0; y < 1800; y += 150) for (let x = 0; x < 1800; x += 150) { g.fillStyle = 'rgb(76,56,44)'; g.fillRect(x + 14, y + 14, 122, 122); g.fillStyle = 'rgb(40,28,24)'; g.fillRect(x + 30, y + 30, 90, 90); g.fillStyle = 'rgb(206,166,70)'; g.fillRect(x + 72, y + 72, 6, 6); } return T; })();
  /* acero del pasillo: paneles con remaches, y la rejilla del suelo */
  /* el pasillo: la pared de cajas de seguridad (el nombre BVX.acero se queda: el juego la reconoce para pintarla plana), la rejilla gastada y el techo de chapa */
  BVX.acero = bvCajasPared(2400, 330, 904);
  BVX.rejilla = bvRejilla(520, 2400, 910);
  BVX.techoP = (() => { const T = matSteel(520, 2400, { seed: 905, c: [70, 74, 82], vert: true }), g = T.g;
    for (let y = 0; y < 2400; y += 120) { g.fillStyle = 'rgba(20,22,28,.55)'; g.fillRect(0, y, 520, 2); g.fillStyle = 'rgba(200,206,216,.12)'; g.fillRect(0, y + 2, 520, 1); for (let x = 14; x < 520; x += 46) { g.fillStyle = 'rgba(16,18,22,.6)'; g.beginPath(); g.arc(x, y + 7, 1.6, 0, TAU); g.fill(); } }
    for (const x of [150, 370]) { g.fillStyle = 'rgba(20,22,28,.5)'; g.fillRect(x, 0, 2, 2400); }
    texDesgaste(T, { ao: [0, 0, 46, 46], aoA: .5, manchas: 18, manchaR: 50, manchaCol: [90, 74, 60], seed: 905, col: [20, 24, 36] }); return T; })();
  /* piedra del foso (con la humedad que sube del agua) y su losa gastada */
  BVX.piedra = (() => { const T = tex(1800, 520, 1), g = T.g, r = mulberry32(906); g.fillStyle = 'rgb(70,66,62)'; g.fillRect(0, 0, 1800, 520); for (let y = 0; y < 520; y += 52) { const off = (y / 52) % 2 ? 0 : 60; for (let x = -off; x < 1800; x += 120) { const c = shc([128, 122, 112], (r() - .5) * .25), bw = 116 - r() * 3, gr = g.createLinearGradient(x, y, x + 40, y + 50); gr.addColorStop(0, cssc(shc(c, .1))); gr.addColorStop(1, cssc(shc(c, -.1))); g.fillStyle = gr; g.fillRect(x + 2, y + 2, bw, 48);
        g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(x + 3, y + 3, bw - 4, 2); g.fillStyle = 'rgba(20,18,16,.3)'; g.fillRect(x + 3, y + 47, bw - 2, 2);
        for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(${r() < .5 ? '40,36,32' : '220,214,200'},${.08 + r() * .1})`; g.beginPath(); g.ellipse(x + 8 + r() * (bw - 16), y + 8 + r() * 34, 1 + r() * 4, .8 + r() * 2, r() * 3, 0, TAU); g.fill(); }
        if (r() < .12) { g.strokeStyle = 'rgba(30,26,22,.4)'; g.lineWidth = .8; g.beginPath(); let px = x + r() * bw, py = y + 3; g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - .5) * 14; py += 12; g.lineTo(px, py); } g.stroke(); } } }
    /* la marca del agua y el verdín abajo, los regueros de las juntas y el hollín de las lámparas */
    { const gr = g.createLinearGradient(0, 520, 0, 380); gr.addColorStop(0, 'rgba(60,90,70,.55)'); gr.addColorStop(.35, 'rgba(70,100,80,.3)'); gr.addColorStop(1, 'rgba(70,100,80,0)'); g.fillStyle = gr; g.fillRect(0, 380, 1800, 140); g.fillStyle = 'rgba(30,46,40,.35)'; g.fillRect(0, 452, 1800, 3); }
    texDesgaste(T, { ao: [60, 20, 0, 0], aoA: .5, regueros: 40, regY: 0, regCol: [50, 60, 56], manchas: 12, manchaR: 46, manchaCol: [90, 96, 86], seed: 906, col: [24, 26, 34] }); texShade(T, [60, 60, 70], .16); return T; })();
  BVX.losa = (() => { const T = tex(1800, 2000, .8), g = T.g, r = mulberry32(907); g.fillStyle = 'rgb(70,66,60)'; g.fillRect(0, 0, 1800, 2000); for (let y = 0; y < 2000; y += 120) for (let x = 0; x < 1800; x += 120) { const c = shc([150, 142, 130], (r() - .5) * .2), gr = g.createLinearGradient(x, y, x + 120, y + 120); gr.addColorStop(0, cssc(shc(c, .06))); gr.addColorStop(1, cssc(shc(c, -.08))); g.fillStyle = gr; g.fillRect(x + 2, y + 2, 116, 116);
      for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(${r() < .5 ? '50,46,40' : '230,224,210'},${.06 + r() * .1})`; g.beginPath(); g.ellipse(x + r() * 116, y + r() * 116, 2 + r() * 8, 1 + r() * 4, r() * 3, 0, TAU); g.fill(); } if (r() < .1) { g.fillStyle = 'rgba(40,36,30,.35)'; g.beginPath(); g.moveTo(x + 2, y + 2 + r() * 40); g.lineTo(x + 20 + r() * 30, y + 2); g.lineTo(x + 2, y + 2); g.fill(); } }   // un pico roto
    /* el camino gastado hasta la pasarela (más liso y claro) y la humedad del borde del foso */
    { const gr = g.createLinearGradient(780, 0, 1020, 0); gr.addColorStop(0, 'rgba(255,250,236,0)'); gr.addColorStop(.5, 'rgba(255,250,236,.12)'); gr.addColorStop(1, 'rgba(255,250,236,0)'); g.fillStyle = gr; g.fillRect(780, 0, 240, 2000); }
    for (const [y0, dir] of [[2000 - 900, 1], [2000 - 1300, -1]]) { const gr = g.createLinearGradient(0, y0, 0, y0 + dir * 90); gr.addColorStop(0, 'rgba(40,50,56,.45)'); gr.addColorStop(1, 'rgba(40,50,56,0)'); g.fillStyle = gr; g.fillRect(0, Math.min(y0, y0 + dir * 90), 1800, 90); }
    texDesgaste(T, { manchas: 30, manchaR: 60, seed: 907, ao: [0, 0, 60, 60], aoA: .35, col: [30, 30, 40] }); texShade(T, [70, 66, 70], .15); return T; })();
  /* hormigón del sótano y del pasillo de la puerta: el zócalo pintado, la humedad que baja del techo y la mugre que sube del suelo */
  BVX.horm = bvHormigon(2400, 420, 908);
  BVX.hormS = matConcrete(2400, 1600, { seed: 909, c: [120, 118, 114], slab: 200 }); texDesgaste(BVX.hormS, { manchas: 30, manchaR: 90, manchaCol: [90, 84, 74], seed: 909 });
  BVX.sueloS = bvSueloSotano(1400, 1100, 911);
  /* copias para las paredes por software: vplaneSW lee los píxeles (getImageData) y eso saca la textura de la GPU; la misma textura pintada con vplane
     en la pared del fondo se volvía a subir en cada cuadro (unos 10 ms). Las paredes de los lados usan la copia; la del fondo, la original */
  BVX.hormL = bvCopia(BVX.horm); BVX.piedraL = bvCopia(BVX.piedra);
  BVX.sueloP = bvSueloPuerta(1800, 1000, 912);
}
/* ---------- texturas de la pasada de calidad ---------- */
/* un trozo del hormigón ya pintado (BVX.hormS, 2400 × 1600) como base de otro suelo: pintar otro matConcrete costaba medio segundo de carga */
function bvDeHormigon(w, h, x0, y0) { const S = BVX.hormS, T = tex(w, h, .8); T.g.drawImage(S.c, x0 * S.d, y0 * S.d, w * S.d, h * S.d, 0, 0, w, h); return T; }
function bvCopia(T) { const c = mk(T.c.width, T.c.height), g = c.getContext('2d'); g.drawImage(T.c, 0, 0); return { c, g, w: T.w, h: T.h, d: T.d }; }
/* la pared de cajas de seguridad del pasillo (w a lo largo del pasillo, h del techo al suelo): la cornisa con su rejilla de ventilación, los módulos
   de cajas cada 2 m (filas de pequeñas, medianas y grandes, cada puerta con su placa de latón numerada, sus dos cerraduras y sus bisagras), el zócalo
   de chapa pateado, el brillo de las tiras de luz del techo (cada 4 m, como en drawPasillo) y el desgaste: roces, huellas junto a las cerraduras, mugre abajo */
function bvCajasPared(w, h, seed) {
  const T = tex(w, h, 1), g = T.g, r = mulberry32(seed), Z0 = h - 34;
  g.fillStyle = 'rgb(52,56,64)'; g.fillRect(0, 0, w, h);
  /* la cornisa: chapa con remaches y rejillas de ventilación */
  { const gr = g.createLinearGradient(0, 0, 0, 30); gr.addColorStop(0, 'rgb(60,64,72)'); gr.addColorStop(1, 'rgb(104,110,120)'); g.fillStyle = gr; g.fillRect(0, 0, w, 30); g.fillStyle = 'rgba(16,18,22,.7)'; g.fillRect(0, 29, w, 2.5); g.fillStyle = 'rgba(230,236,244,.3)'; g.fillRect(0, 26, w, 1);
    for (let x = 300; x < w; x += 400) { g.fillStyle = 'rgb(22,24,28)'; g.fillRect(x, 7, 124, 15); g.fillStyle = 'rgb(120,126,136)'; for (let k = 0; k < 15; k++) g.fillRect(x + 3 + k * 8, 8, 3.4, 13); g.fillStyle = 'rgba(60,40,24,.35)'; g.fillRect(x, 20, 124, 2); }
    for (let x = 12; x < w; x += 48) { g.fillStyle = 'rgb(40,44,50)'; g.beginPath(); g.arc(x, 18, 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(220,226,236,.5)'; g.beginPath(); g.arc(x - .4, 17.6, .7, 0, TAU); g.fill(); }
    for (let x = 100, i = 0; x < w; x += 400, i++) { g.fillStyle = 'rgb(28,52,96)'; g.fillRect(x, 7, 70, 15); g.strokeStyle = 'rgb(220,226,236)'; g.lineWidth = .8; g.strokeRect(x + 1.5, 8.5, 67, 12); g.fillStyle = 'rgb(236,240,248)'; g.font = '700 7px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SECCIÓN ' + 'ABCDEFG'[i % 7], x + 35, 15); } }
  /* una puerta de caja: hueco oscuro, acero cepillado, bisel, placa numerada, dos cerraduras (la del banco y la del cliente), bisagras y, si es grande, tirador */
  let num = 101;
  const door = (x, y, dw, dh) => { const c = shc([150, 156, 166], (r() - .5) * .12 + (r() < .07 ? -.2 : 0) + (r() < .05 ? .1 : 0));
    g.fillStyle = 'rgb(40,44,52)'; g.fillRect(x - 1.2, y - 1.2, dw + 2.4, dh + 2.4);
    const gr = g.createLinearGradient(x, y, x, y + dh); gr.addColorStop(0, cssc(shc(c, .1))); gr.addColorStop(.5, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.1))); g.fillStyle = gr; g.fillRect(x, y, dw, dh);
    for (let k = 0; k < dh * .8; k++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '40,44,52'},${.04 + r() * .06})`; g.fillRect(x + 1, y + r() * dh, dw * (.3 + r() * .7), .5); }
    g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x, y, dw, 1); g.fillRect(x, y, 1, dh); g.fillStyle = 'rgba(10,12,16,.5)'; g.fillRect(x, y + dh - 1.3, dw, 1.3); g.fillRect(x + dw - 1.3, y, 1.3, dh);
    if (dh > 34) { g.strokeStyle = 'rgba(20,24,30,.35)'; g.lineWidth = .8; g.strokeRect(x + 4, y + 4, dw - 8, dh - 8); g.strokeStyle = 'rgba(255,255,255,.25)'; g.strokeRect(x + 4.8, y + 4.8, dw - 8, dh - 8); }
    const pw = Math.min(17, dw * .4), px = x + dw / 2 - pw / 2, py = y + 3; g.fillStyle = 'rgb(186,148,70)'; g.fillRect(px, py, pw, 5.5); g.fillStyle = 'rgba(255,236,170,.7)'; g.fillRect(px, py, pw, .8); g.fillStyle = 'rgb(56,36,12)'; g.font = '700 4.4px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num++), px + pw / 2, py + 3);
    const ky = y + Math.min(dh * .62, dh - 6); for (const kx of [x + dw / 2 - 6.5, x + dw / 2 + 6.5]) { const rg = g.createRadialGradient(kx, ky, 0, kx, ky, 7); rg.addColorStop(0, 'rgba(60,56,52,.14)'); rg.addColorStop(1, 'rgba(60,56,52,0)'); g.fillStyle = rg; g.fillRect(kx - 7, ky - 7, 14, 14);
      g.fillStyle = 'rgb(150,132,96)'; g.beginPath(); g.arc(kx, ky, 2.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,190,.6)'; g.beginPath(); g.arc(kx - .6, ky - .6, .9, 0, TAU); g.fill(); g.fillStyle = 'rgb(12,12,14)'; g.beginPath(); g.arc(kx, ky - .5, .8, 0, TAU); g.fill(); g.fillRect(kx - .35, ky - .5, .7, 1.8); }
    g.fillStyle = 'rgb(70,74,82)'; for (const hy of [y + 3, y + dh - 7]) g.fillRect(x + 1, hy, 2, 4);
    if (dh > 50) { g.fillStyle = 'rgb(200,204,212)'; g.fillRect(x + dw - 9, y + dh * .35, 3, dh * .3); g.fillStyle = 'rgba(20,24,30,.5)'; g.fillRect(x + dw - 6, y + dh * .35, 1, dh * .3); }
    if (r() < .025) { g.fillStyle = 'rgb(176,40,46)'; g.fillRect(x + dw / 2 - 7, y + dh / 2 - 2, 14, 4); g.fillStyle = 'rgb(246,236,214)'; g.font = '700 2.6px "Space Mono", monospace'; g.fillText('PRECINTO', x + dw / 2, y + dh / 2 + .2); } };
  /* los módulos: un pilar cada 2 m y siete filas (cuatro de cajas pequeñas, dos medianas, una de grandes) */
  const rows = [24, 24, 24, 24, 38, 38, 62];
  for (let x0 = 0; x0 < w; x0 += 200) { const gp = g.createLinearGradient(x0, 0, x0 + 9, 0); gp.addColorStop(0, 'rgb(40,44,50)'); gp.addColorStop(.4, 'rgb(118,124,134)'); gp.addColorStop(1, 'rgb(64,68,76)'); g.fillStyle = gp; g.fillRect(x0, 31, 9, Z0 - 31);
    let y = 35; for (const rh of rows) { const n = rh > 50 ? 2 : 4, dw = (186 - (n - 1) * 3) / n; for (let k = 0; k < n; k++) door(x0 + 12 + k * (dw + 3), y, dw, rh); y += rh + 3; } }
  /* el zócalo de chapa: pateado, con roces de los carros y la mugre */
  { const gr = g.createLinearGradient(0, Z0, 0, h); gr.addColorStop(0, 'rgb(96,100,108)'); gr.addColorStop(1, 'rgb(64,68,74)'); g.fillStyle = gr; g.fillRect(0, Z0, w, h - Z0); g.fillStyle = 'rgba(230,236,244,.35)'; g.fillRect(0, Z0, w, 1); g.fillStyle = 'rgba(14,16,20,.6)'; g.fillRect(0, Z0 - 2, w, 2);
    for (let x = 0; x < w; x += 100) { g.fillStyle = 'rgba(16,18,22,.5)'; g.fillRect(x, Z0, 1, h - Z0); for (const yy of [Z0 + 5, h - 5]) { g.fillStyle = 'rgb(44,48,54)'; g.beginPath(); g.arc(x + 6, yy, 1.4, 0, TAU); g.fill(); } } }
  /* el brillo de las tiras de luz del techo sobre las puertas (cada 4 m) */
  g.save(); g.globalCompositeOperation = 'screen'; for (let zc = 215; zc < w + 200; zc += 400) for (const xc of [zc, w - zc]) { const rg = g.createRadialGradient(xc, 0, 0, xc, 0, 230); rg.addColorStop(0, 'rgba(190,206,236,.24)'); rg.addColorStop(.5, 'rgba(190,206,236,.08)'); rg.addColorStop(1, 'rgba(190,206,236,0)'); g.fillStyle = rg; g.fillRect(xc - 230, 0, 460, 230); } g.restore();
  texDesgaste(T, { ao: [40, 40, 0, 0], aoA: .5, mugre: 56, mugreA: .45, mugreCol: [80, 76, 70], rozaduras: { y: Z0 - 70, h: 90, n: w / 3 }, manchas: 30, manchaR: 36, manchaCol: [90, 86, 80], seed: seed + 1, col: [24, 28, 44] });
  texShade(T, [44, 54, 90], .2); return T;
}
/* la rejilla del suelo del pasillo (x de pared a pared, y hacia la cámara: y = 2400 − z): paneles de 104 × 120 con su marco, travesaños finos a lo ancho
   (paralelos a las tiras de hplane: sin dientes) y pocas pletinas a lo largo; debajo, la oscuridad con dos tuberías; las canaletas de chapa junto a las paredes;
   el centro pulido por los pasos, polvo y pelusa en los lados, manchas de aceite y lo que se ha caído entre las rejas */
function bvRejilla(w, h, seed) {
  const T = tex(w, h, 1), g = T.g, r = mulberry32(seed);
  g.fillStyle = 'rgb(14,15,18)'; g.fillRect(0, 0, w, h);
  for (const px of [150, 380]) { const gr = g.createLinearGradient(px - 26, 0, px + 26, 0); gr.addColorStop(0, 'rgb(14,15,18)'); gr.addColorStop(.45, 'rgb(46,44,42)'); gr.addColorStop(1, 'rgb(14,15,18)'); g.fillStyle = gr; g.fillRect(px - 26, 0, 52, h); for (let y = 60; y < h; y += 300) { g.fillStyle = 'rgb(30,30,32)'; g.fillRect(px - 30, y, 60, 8); } }
  for (let py = 0; py < h; py += 120) for (let px = 16; px < w - 16; px += 97) { const c = shc([96, 102, 112], (r() - .5) * .12 + (r() < .1 ? .14 : 0));
    g.fillStyle = cssc(c); for (let y = py + 5; y < py + 116; y += 6) g.fillRect(px + 4, y, 89, 2.6); g.fillStyle = 'rgba(226,232,242,.22)'; for (let y = py + 5; y < py + 116; y += 6) g.fillRect(px + 4, y, 89, .7);
    g.fillStyle = cssc(shc(c, -.12)); for (const bx of [px + 30, px + 63]) g.fillRect(bx, py + 4, 3.5, 112);
    g.fillStyle = cssc(shc(c, .1)); g.fillRect(px, py, 97, 4); g.fillRect(px, py + 116, 97, 4); g.fillRect(px, py, 4, 120); g.fillRect(px + 93, py, 4, 120); g.fillStyle = 'rgba(10,12,14,.6)'; g.fillRect(px, py + 119, 97, 1);
    for (const [cx, cy] of [[px + 6, py + 6], [px + 91, py + 6], [px + 6, py + 114], [px + 91, py + 114]]) { g.fillStyle = 'rgb(54,58,64)'; g.fillRect(cx - 2, cy - 2, 4, 4); } }
  /* el charco de luz de cada tira del techo (z 215 + 400·k), horneado: un óvalo claro, más brillante en el centro */
  g.save(); g.globalCompositeOperation = 'screen'; for (let zc = 215; zc < h; zc += 400) { const y = h - zc, rg = g.createRadialGradient(w / 2, y, 0, w / 2, y, 240); rg.addColorStop(0, 'rgba(170,190,230,.42)'); rg.addColorStop(.5, 'rgba(170,190,230,.16)'); rg.addColorStop(1, 'rgba(170,190,230,0)'); g.fillStyle = rg; g.save(); g.translate(w / 2, y); g.scale(1, .8); g.translate(-w / 2, -y); g.fillRect(w / 2 - 240, y - 240, 480, 480); g.restore(); } g.restore();
  /* las canaletas junto a las paredes */
  for (const x0 of [0, w - 16]) { const gr = g.createLinearGradient(x0, 0, x0 + 16, 0); gr.addColorStop(0, x0 ? 'rgb(84,88,96)' : 'rgb(50,52,58)'); gr.addColorStop(1, x0 ? 'rgb(50,52,58)' : 'rgb(84,88,96)'); g.fillStyle = gr; g.fillRect(x0, 0, 16, h); }
  /* el desgaste: el centro pulido por los pasos, polvo gris en los lados, aceite y lo que se ha caído */
  { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.35, 'rgba(236,240,248,.1)'); gr.addColorStop(.5, 'rgba(236,240,248,.16)'); gr.addColorStop(.65, 'rgba(236,240,248,.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  for (const [x0, x1] of [[0, 90], [w, w - 90]]) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgba(120,112,100,.4)'); gr.addColorStop(1, 'rgba(120,112,100,0)'); g.fillStyle = gr; g.fillRect(Math.min(x0, x1), 0, 90, h); }
  for (let i = 0; i < 60; i++) { const x = r() < .5 ? r() * 70 : w - r() * 70, y = r() * h; g.fillStyle = `rgba(150,142,128,${.2 + r() * .3})`; g.beginPath(); g.ellipse(x, y, 2 + r() * 6, 1 + r() * 2.5, r() * 3, 0, TAU); g.fill(); }   // pelusa
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 16; i++) { const x = 60 + r() * (w - 120), y = r() * h, rr = 10 + r() * 30, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(40,36,44,.5)'); rg.addColorStop(1, 'rgba(40,36,44,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  for (let i = 0; i < 7; i++) { const x = 30 + r() * (w - 60), y = r() * h, k = r(); if (k < .4) { g.fillStyle = 'rgb(214,176,80)'; g.beginPath(); g.ellipse(x, y, 2.2, 1.6, 0, 0, TAU); g.fill(); } else if (k < .7) { g.fillStyle = 'rgb(236,230,214)'; g.save(); g.translate(x, y); g.rotate(r() * 3); g.fillRect(-5, -3, 10, 6); g.restore(); } else { g.fillStyle = 'rgb(176,40,46)'; g.fillRect(x, y, 3, 6); g.fillStyle = 'rgb(186,150,70)'; g.fillRect(x + .8, y - 3, 1.4, 3); } }   // monedas, papelitos, una etiqueta de llave
  return T;
}
/* hormigón de muro con el zócalo pintado (gris verdoso con filete amarillo), humedad que baja del techo, salitre y mugre abajo */
function bvHormigon(w, h, seed) {
  const T = matConcrete(w, h, { seed, c: [140, 140, 136], slab: 160, d: .9 }), g = T.g, r = mulberry32(seed + 3), Z = h - 110;
  { const gr = g.createLinearGradient(0, Z, 0, h); gr.addColorStop(0, 'rgba(92,112,106,.88)'); gr.addColorStop(1, 'rgba(70,88,84,.92)'); g.fillStyle = gr; g.fillRect(0, Z, w, h - Z); g.fillStyle = 'rgb(206,170,62)'; g.fillRect(0, Z - 4, w, 4); g.fillStyle = 'rgba(20,24,24,.35)'; g.fillRect(0, Z, w, 1.2);
    for (let i = 0; i < w / 5; i++) { const x = r() * w, y = Z + r() * (h - Z), rr = .8 + r() * 3.5; g.fillStyle = 'rgba(150,150,144,.6)'; g.beginPath(); g.ellipse(x, y, rr * 1.5, rr, 0, 0, TAU); g.fill(); } }   // la pintura saltada
  texDesgaste(T, { ao: [50, 30, 0, 0], aoA: .5, mugre: 70, mugreA: .45, regueros: 46, regY: 0, regCol: [80, 76, 64], manchas: 36, manchaR: 70, manchaCol: [110, 104, 86], seed: seed + 4, col: [30, 30, 40] });
  for (let i = 0; i < 30; i++) { const x = r() * w, y = Z + 10 + r() * 60, rr = 6 + r() * 20; g.fillStyle = `rgba(236,236,226,${.1 + r() * .15})`; g.beginPath(); g.ellipse(x, y, rr, rr * .4, 0, 0, TAU); g.fill(); }   // salitre
  return T;
}
/* el suelo del sótano de Sinergia (x −700…700, y = 1100 − z): hormigón con el camino pulido desde el montacargas, las roderas de la transpaleta,
   el rectángulo amarillo y negro de delante del montacargas, manchas de aceite, el charco de la gotera y el polvo de los rincones */
function bvSueloSotano(w, h, seed) {
  const T = bvDeHormigon(w, h, 0, 0), g = T.g, r = mulberry32(seed + 1), cx = w / 2;
  { const gr = g.createLinearGradient(cx - 260, 0, cx + 260, 0); gr.addColorStop(0, 'rgba(240,236,226,0)'); gr.addColorStop(.5, 'rgba(240,236,226,.16)'); gr.addColorStop(1, 'rgba(240,236,226,0)'); g.fillStyle = gr; g.fillRect(cx - 260, 0, 520, h); }
  for (const dx of [-40, 40]) { const gr = g.createLinearGradient(cx + dx - 9, 0, cx + dx + 9, 0); gr.addColorStop(0, 'rgba(40,36,34,0)'); gr.addColorStop(.5, 'rgba(40,36,34,.2)'); gr.addColorStop(1, 'rgba(40,36,34,0)'); g.fillStyle = gr; g.fillRect(cx + dx - 9, 0, 18, h * .8); }
  /* el aviso del montacargas */ { const x0 = cx - 190, x1 = cx + 190, y0 = 6, y1 = 90; g.fillStyle = 'rgb(206,170,50)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); g.fillStyle = 'rgb(34,32,30)'; for (let x = x0 - 100; x < x1; x += 28) { g.beginPath(); g.moveTo(x, y1); g.lineTo(x + 14, y1); g.lineTo(x + 14 + 84, y0); g.lineTo(x + 84, y0); g.fill(); } g.restore();
    g.fillStyle = 'rgba(128,126,120,.55)'; for (let i = 0; i < 90; i++) { const x = cx + (r() - .5) * 380, y = y0 + r() * (y1 - y0), rr = 1 + r() * 5; g.beginPath(); g.ellipse(x, y, rr * 1.6, rr, 0, 0, TAU); g.fill(); } }   // gastado
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 14; i++) { const x = r() * w, y = 100 + r() * (h - 100), rr = 14 + r() * 50, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(60,52,50,.5)'); rg.addColorStop(1, 'rgba(60,52,50,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    { const x = 140, y = 120, rg = g.createRadialGradient(x, y, 0, x, y, 70); rg.addColorStop(0, 'rgba(70,76,90,.5)'); rg.addColorStop(.8, 'rgba(70,76,90,.35)'); rg.addColorStop(1, 'rgba(70,76,90,0)'); g.fillStyle = rg; g.beginPath(); g.ellipse(x, y, 70, 46, 0, 0, TAU); g.fill(); } g.restore();   // el charco de la gotera (x −560, z 980)
  g.fillStyle = 'rgba(236,240,248,.3)'; g.beginPath(); g.ellipse(132, 114, 30, 10, -.2, 0, TAU); g.fill();
  texDesgaste(T, { ao: [70, 0, 80, 80], aoA: .45, seed: seed + 2, col: [30, 28, 36] }); return T;
}
/* el suelo del pasillo de la puerta acorazada (x −900…900, y = 1000 − z): hormigón, la chapa de umbral delante de la puerta y el arco de barrido pintado */
function bvSueloPuerta(w, h, seed) {
  const T = bvDeHormigon(w, h, 600, 560), g = T.g, r = mulberry32(seed + 1), cx = w / 2;
  { g.save(); g.beginPath(); g.ellipse(cx, 0, 340, 300, 0, 0, PI); g.ellipse(cx, 0, 316, 278, 0, PI, 0, true); g.clip(); g.fillStyle = 'rgb(206,170,50)'; g.fillRect(cx - 340, 0, 680, 300); g.fillStyle = 'rgb(34,32,30)'; for (let a = 0; a < PI; a += .09) { const x = cx + Math.cos(a) * 330, y = Math.sin(a) * 290; g.save(); g.translate(x, y); g.rotate(a + .6); g.fillRect(-4, -20, 8, 40); g.restore(); } g.restore(); }
  { const gr = g.createLinearGradient(0, 0, 0, 56); gr.addColorStop(0, 'rgb(150,154,160)'); gr.addColorStop(1, 'rgb(110,114,120)'); g.fillStyle = gr; g.fillRect(cx - 300, 0, 600, 56); g.fillStyle = 'rgba(40,44,50,.5)'; for (let y = 4; y < 56; y += 6) for (let x = cx - 296 + (y % 12 ? 3 : 0); x < cx + 296; x += 7) { g.save(); g.translate(x, y); g.rotate((x / 7 | 0) % 2 ? .6 : -.6); g.fillRect(-2.4, -.6, 4.8, 1.2); g.restore(); } g.fillStyle = 'rgba(20,22,26,.6)'; g.fillRect(cx - 300, 56, 600, 2); }
  { const gr = g.createLinearGradient(cx - 300, 0, cx + 300, 0); gr.addColorStop(0, 'rgba(240,236,226,0)'); gr.addColorStop(.5, 'rgba(240,236,226,.12)'); gr.addColorStop(1, 'rgba(240,236,226,0)'); g.fillStyle = gr; g.fillRect(cx - 300, 56, 600, h); }
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 10; i++) { const x = r() * w, y = 80 + r() * (h - 80), rr = 14 + r() * 40, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(60,54,52,.4)'); rg.addColorStop(1, 'rgba(60,54,52,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  texDesgaste(T, { ao: [60, 0, 90, 90], aoA: .45, seed: seed + 2, col: [30, 28, 36] }); return T;
}
/* ---------- piezas ---------- */
/* una vitrina en su hornacina: peana, urna de cristal, foco y el objeto */
function vitrinaObj(kind, cx, cy, s, t) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); const G = ORO.G, g = ORO.g, Y = ORO.Y;
  if (kind === 'lingotes') { for (const [x, y] of [[-26, 0], [0, 0], [26, 0], [-13, -12], [13, -12], [0, -24]]) { ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y); ctx.lineTo(x + 10, y - 12); ctx.lineTo(x - 10, y - 12); ctx.fill(); ctx.fillStyle = G; ctx.fillRect(x - 10, y - 12, 20, 3); ctx.fillStyle = Y; ctx.fillRect(x - 8, y - 11, 6, 1.5); } }
  else if (kind === 'despertador') { ctx.fillStyle = G; ctx.beginPath(); ctx.arc(0, -22, 20, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,244,226)'; ctx.beginPath(); ctx.arc(0, -22, 15, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,30,20)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, -33); ctx.moveTo(0, -22); ctx.lineTo(8, -22); ctx.stroke(); for (const sx of [-1, 1]) { ctx.fillStyle = G; ctx.beginPath(); ctx.arc(sx * 14, -42, 7, 0, TAU); ctx.fill(); ctx.fillRect(sx * 14 - 2, 0 - 6, 4, 6); } }
  else if (kind === 'diente') { ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(-14, -40); ctx.quadraticCurveTo(0, -48, 14, -40); ctx.lineTo(12, -18); ctx.lineTo(8, 0); ctx.lineTo(2, -14); ctx.lineTo(-2, -14); ctx.lineTo(-8, 0); ctx.lineTo(-12, -18); ctx.fill(); ctx.fillStyle = Y; ctx.fillRect(-9, -38, 5, 10); }
  else if (kind === 'trofeo') { ctx.fillStyle = G; ctx.fillRect(-16, -8, 32, 8); ctx.fillRect(-4, -26, 8, 18); ctx.beginPath(); ctx.moveTo(-18, -56); ctx.lineTo(18, -56); ctx.quadraticCurveTo(16, -26, 0, -26); ctx.quadraticCurveTo(-16, -26, -18, -56); ctx.fill(); ctx.strokeStyle = G; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-20, -46, 7, PI * .5, PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(20, -46, 7, -PI * .5, PI * .5); ctx.stroke();
    ctx.fillStyle = 'rgb(60,40,10)'; ctx.font = '700 4.5px "Space Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText('EMPLEADO', 0, -46); ctx.fillText('DEL MES', 0, -41); ctx.fillText('1984', 0, -35); }
  else if (kind === 'copa') { ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(-14, -50); ctx.lineTo(14, -50); ctx.lineTo(4, -24); ctx.lineTo(4, -6); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.lineTo(-4, -6); ctx.lineTo(-4, -24); ctx.fill(); ctx.fillStyle = Y; ctx.fillRect(-9, -48, 4, 14); }
  else if (kind === 'telefono') { ctx.fillStyle = G; ctx.fillRect(-20, -14, 40, 14); ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(10, -22); ctx.lineTo(-10, -22); ctx.fill(); ctx.fillRect(-24, -30, 48, 7); ctx.fillStyle = 'rgb(250,244,226)'; ctx.beginPath(); ctx.arc(0, -8, 5, 0, TAU); ctx.fill(); }
  ctx.restore(); }
function vitrina(t, x, z, kind, o = {}) {
  const s = PS(z), lit = o.lit ?? 1;
  box3({ x0: x - 70, x1: x + 70, y0: -110, y1: 0, z0: z - 40, z1: z + 40 }, { front: [52, 40, 34], top: [206, 166, 70], left: [40, 30, 26], right: [40, 30, 26] });
  { const p = PJ(x, -60, z - 41); ctx.fillStyle = ORO.g; ctx.fillRect(p[0] - 24 * s, p[1] - 6 * s, 48 * s, 12 * s); ctx.fillStyle = 'rgb(60,40,10)'; ctx.font = `700 ${5 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.label ?? kind.toUpperCase(), p[0], p[1]); }
  /* el objeto (a escala de mundo) y la urna */
  { const c = PJ(x, -112, z), k = s * (o.k ?? 1.3); vitrinaObj(kind, c[0], c[1], k, t); }
  { const P = poly3([[x - 60, -230, z - 34], [x + 60, -230, z - 34], [x + 60, -112, z - 34], [x - 60, -112, z - 34]]); if (P) { ctx.fillStyle = `rgba(210,236,240,${.12})`; ctx.fill(P); ctx.strokeStyle = 'rgba(206,166,70,.9)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(P); }
    const a = PJ(x - 50, -220, z - 35), b = PJ(x - 34, -130, z - 35); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 8 * s, a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0] - 8 * s, b[1]); ctx.fill(); }
  box3({ x0: x - 64, x1: x + 64, y0: -238, y1: -230, z0: z - 38, z1: z + 38 }, { front: [206, 166, 70], top: [226, 190, 96] });
  if (lit > .01) { const c = PJ(x, -170, z); LGT(c[0], c[1], 140 * s, '255,226,150', .5 * lit); }
}
/* la araña dorada colgada del techo (velas eléctricas) */
function arana(t, x, y, z, k = 1) { const s = PS(z) * k; epLine([x, BV.CE, z], [x, y - 60, z], 2, 'rgb(150,110,40)'); const c = PJ(x, y, z);
  ctx.strokeStyle = ORO.G; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 90 * s, 18 * s, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(c[0], c[1] - 30 * s, 50 * s, 10 * s, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2, px = c[0] + Math.cos(a) * 90 * s, py = c[1] + Math.sin(a) * 18 * s; ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(px - 2 * s, py - 14 * s, 4 * s, 12 * s); ctx.fillStyle = 'rgb(255,226,140)'; ctx.beginPath(); ctx.arc(px, py - 17 * s, 3 * s, 0, TAU); ctx.fill(); LGT(px, py - 17 * s, 40 * s, '255,214,130', .5); }
  ctx.fillStyle = ORO.g; ctx.beginPath(); ctx.arc(c[0], c[1] + 10 * s, 12 * s, 0, TAU); ctx.fill(); LGT(c[0], c[1], 500 * s, '255,214,140', .25); }
/* un cordón de terciopelo entre dos postes dorados */
function cordon(x0, z0, x1, z1) { for (const [x, z] of [[x0, z0], [x1, z1]]) { epLine([x, 0, z], [x, -80, z], 6, 'rgb(206,166,70)'); const p = PJ(x, -84, z), s = PS(z); ctx.fillStyle = ORO.Y; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); }
  const a = PJ(x0, -76, z0), b = PJ(x1, -76, z1), m = PJ((x0 + x1) / 2, -50, (z0 + z1) / 2), s = PS((z0 + z1) / 2); ctx.strokeStyle = 'rgb(160,24,40)'; ctx.lineWidth = Math.max(1.5, 5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]); ctx.stroke(); }
/* la luz giratoria de alarma (en el mundo) */
function sirena(t, x, y, z, a) { if (a <= .01) return; const s = PS(z), p = PJ(x, y, z), ang = t * 7; ctx.fillStyle = `rgba(255,60,50,${.6 + .4 * a})`; ctx.beginPath(); ctx.arc(p[0], p[1], 10 * s, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 12 * s, p[1], 24 * s, 5 * s);
  LGT(p[0] + Math.cos(ang) * 200 * s, p[1] + 40 * s, 400 * s, '255,40,30', .5 * a * (.5 + .5 * Math.max(0, Math.cos(ang)))); LGT(p[0], p[1], 60 * s, '255,60,50', .8 * a); }
/* la puerta acorazada redonda: de frente en el plano z, centro (x, y), radio r; open 0…1 (gira sobre la bisagra de la izquierda y se aparta) */
function puertaRedonda(t, x, y, z, r, o = {}) { const s = PS(z), c = PJ(x, y, z), R = r * s, op = clamp(o.open ?? 0);
  /* el marco empotrado */ ctx.fillStyle = 'rgb(70,74,80)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.14, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.02, 0, TAU); ctx.fill();
  /* lo que hay detrás del hueco */ if (op > 0) { ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip(); const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R); g.addColorStop(0, o.behind ?? 'rgb(255,230,170)'); g.addColorStop(1, 'rgb(90,70,50)'); ctx.fillStyle = g; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R); ctx.restore(); if (o.glow !== false) LGT(c[0], c[1], R * 2, '255,226,160', .5 * op); }
  /* la hoja: se estrecha al girar y se desplaza a la izquierda */ const sq = Math.cos(op * 1.45), dx = -R * (1 - sq) * 1.05;
  ctx.save(); ctx.translate(c[0] + dx, c[1]); ctx.scale(Math.max(.06, sq), 1);
  const g2 = ctx.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); g2.addColorStop(0, 'rgb(196,200,208)'); g2.addColorStop(1, 'rgb(110,114,122)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(80,84,92)'; ctx.lineWidth = Math.max(1, 6 * s); for (const k of [.92, .72]) { ctx.beginPath(); ctx.arc(0, 0, R * k, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.fillStyle = 'rgb(220,224,230)'; ctx.beginPath(); ctx.arc(Math.cos(a) * R * .82, Math.sin(a) * R * .82, R * .04, 0, TAU); ctx.fill(); }
  /* la rueda grande de tres radios y el dial */ const wa = o.wheel ?? 0; ctx.strokeStyle = ORO.G; ctx.lineWidth = Math.max(2, R * .06); for (let i = 0; i < 3; i++) { const a = wa + i * TAU / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R * .5, Math.sin(a) * R * .5); ctx.stroke(); ctx.fillStyle = ORO.Y; ctx.beginPath(); ctx.arc(Math.cos(a) * R * .5, Math.sin(a) * R * .5, R * .05, 0, TAU); ctx.fill(); }
  ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(0, 0, R * .14, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(244,236,214)'; ctx.beginPath(); ctx.arc(0, 0, R * .1, 0, TAU); ctx.fill();
  ctx.fillStyle = ORO.G; ctx.font = `${R * .14}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAUDAL & HIJOS · 1962', 0, R * .66);
  ctx.restore();
  /* los cerrojos que entran y salen */ const bolt = clamp(1 - op * 3); ctx.fillStyle = 'rgb(200,204,212)'; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + PI / 8; ctx.save(); ctx.translate(c[0] + Math.cos(a) * R * 1.0, c[1] + Math.sin(a) * R * 1.0); ctx.rotate(a); ctx.fillRect(-R * .06 * bolt, -R * .025, R * .14 * bolt, R * .05); ctx.restore(); }
}
/* la cerradura de tiempo: pantalla con la cuenta y el dial grande (para el plano de Fermín) */
function cerraduraTiempo(t, x, y, z, o = {}) { const s = PS(z), p = PJ(x, y, z);
  ctx.fillStyle = 'rgb(50,52,58)'; ctx.fillRect(p[0] - 70 * s, p[1] - 110 * s, 140 * s, 220 * s); ctx.strokeStyle = 'rgb(206,166,70)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(p[0] - 70 * s, p[1] - 110 * s, 140 * s, 220 * s);
  ctx.fillStyle = 'rgb(16,20,18)'; ctx.fillRect(p[0] - 60 * s, p[1] - 100 * s, 120 * s, 50 * s); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(255,90,70)'; ctx.font = `700 ${8 * s}px "Space Mono", monospace`; ctx.fillText('CERRADURA DE TIEMPO', p[0], p[1] - 90 * s); ctx.font = `700 ${18 * s}px "Space Mono", monospace`; ctx.fillStyle = o.green ? 'rgb(120,255,140)' : (Math.floor(t * 2) % 2 ? 'rgb(255,90,70)' : 'rgb(255,170,150)'); ctx.fillText(o.count ?? '100 AÑOS', p[0], p[1] - 70 * s);
  const c = [p[0], p[1] + 30 * s], R = 44 * s; ctx.fillStyle = ORO.g; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(244,236,214)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * .82, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,30,20)'; for (let i = 0; i < 40; i++) { const a = i * TAU / 40 + (o.spin ?? 0), r0 = R * (i % 5 ? .72 : .62); ctx.save(); ctx.translate(c[0] + Math.cos(a) * r0, c[1] + Math.sin(a) * r0); ctx.rotate(a); ctx.fillRect(0, -.5 * s, R * .1, Math.max(1, s)); ctx.restore(); }
  ctx.font = `700 ${7 * s}px "Space Mono", monospace`; for (let i = 0; i < 4; i++) { const a = i * TAU / 4 - PI / 2 + (o.spin ?? 0); ctx.fillText(String(i * 25).padStart(2, '0'), c[0] + Math.cos(a) * R * .48, c[1] + Math.sin(a) * R * .48); }
  ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(c[0], c[1], R * .2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.moveTo(c[0], c[1] - R * 1.02); ctx.lineTo(c[0] - 4 * s, c[1] - R * 1.18); ctx.lineTo(c[0] + 4 * s, c[1] - R * 1.18); ctx.fill();
  return c; }
/* un láser rojo entre dos puntos 3D, con su brillo; o.k = intensidad */
function laser(a, b, k = 1) { if (k <= .01) return; const A = PJ(...a), B = PJ(...b), s = PS((a[2] + b[2]) / 2);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,40,40,${.25 * k})`; ctx.lineWidth = Math.max(3, 10 * s); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
  ctx.strokeStyle = `rgba(255,120,110,${.9 * k})`; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.stroke(); ctx.restore(); LGT((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, Math.hypot(B[0] - A[0], B[1] - A[1]) * .6, '255,40,40', .18 * k); }
/* ---------- 1 · la galería ---------- */
function drawGaleria(t, o = {}) {
  lightsBegin(); T0(); const X = BV.X, ZB = BV.ZB, CE = BV.CE, zc = Math.max(BV.Z0, CAM.z + 20), us = (zc - BV.Z0) / (ZB - BV.Z0); fill('#120e0c');
  hplane(BVX.techo, -X, X, BV.Z0, ZB, CE); hplane(BVX.suelo, -X, X, BV.Z0, ZB, 0);
  /* la alfombra roja del centro, hasta los pedestales (geometría: en la textura se torcía con el estirado de las tiras) */
  { const zn = Math.max(BV.Z0, CAM.z + 15); for (const [x0, x1, c] of [[-150, 150, 'rgb(206,166,70)'], [-140, 140, 'rgb(150,28,44)']]) { const P = poly3([[x0, -.5, zn], [x1, -.5, zn], [x1, -.5, 900], [x0, -.5, 900]]); if (P) { ctx.fillStyle = c; ctx.fill(P); } } }
  /* el fondo con las hornacinas (troqueladas) */
  wallHoles(BVX.muro, [-X, ZB], [X, ZB], CE, 0, BV.VIT.map(x => [x - 110 + X, x + 110 + X, -330, 0]));
  for (const x of BV.VIT) { holeReveal('z', ZB - 60, x - 110, x + 110, -330, 0, 60, [196, 186, 168]); const a = PJ(x - 110, -330, ZB), b = PJ(x + 110, 0, ZB); ctx.fillStyle = 'rgb(70,24,30)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const P = poly3([[x - 110, -330, ZB - 60], [x + 110, -330, ZB - 60], [x, -400, ZB - 60]]); if (P) { ctx.fillStyle = 'rgb(206,166,70)'; ctx.fill(P); } }
  /* el friso con las letras */ { const p = PJ(0, -420, ZB - 2), s = PS(ZB); ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(p[0] - 470 * s, p[1] - 26 * s, 940 * s, 52 * s); ctx.fillStyle = ORO.G; ctx.font = `${44 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BÓVEDA CAUDAL · CUSTODIA DESDE 1962', p[0], p[1] + 2 * s); }
  /* las paredes de los lados: la izquierda con el despacho, la derecha con el arco de salida */
  { const O = BV.OFF, E = BV.EXIT;
    wallHoles(BVX.muroL, [-X, zc], [-X, ZB], CE, 0, [[O.z0 - zc, O.z1 - zc, -O.h, 0]], { u0: us });
    wallHoles(BVX.muroL, [X, ZB], [X, zc], CE, 0, [[ZB - E.z1, ZB - E.z0, -E.h, 0]], { u1: 1 - us });
    /* el rincón donde el zócalo toca el damero (fuera de las puertas) y bajo las hornacinas */
    for (const [a, b] of [[[-X, zc], [-X, O.z0]], [[-X, O.z1], [-X, ZB]], [[X, zc], [X, E.z0]], [[X, E.z1], [X, ZB]], [[-X, ZB], [X, ZB]]]) if (Math.max(a[1], b[1]) > zc) rinconSombra([a[0], Math.max(a[1], zc)], [b[0], Math.max(b[1], zc)], { h: 30, d: 46, a: .3 });
    /* el despacho: luz cálida detrás del cristal esmerilado; la puerta se abre hacia dentro */
    { const op = clamp(o.office ?? 0), P = poly3([[-X, -O.h, O.z0], [-X, -O.h, O.z1], [-X, 0, O.z1], [-X, 0, O.z0]]); if (P) { ctx.fillStyle = 'rgb(255,214,150)'; ctx.fill(P); }
      const ang = op * 1.2, zz = O.z0 + (O.z1 - O.z0) * Math.cos(ang), xx = -X + (O.z1 - O.z0) * Math.sin(ang), Q = poly3([[-X, -O.h, O.z0], [xx, -O.h, zz], [xx, 0, zz], [-X, 0, O.z0]]);
      if (Q) { ctx.fillStyle = 'rgb(70,50,36)'; ctx.fill(Q); } const G3 = poly3([[lerp(-X, xx, .15), -O.h + 30, lerp(O.z0, zz, .15)], [lerp(-X, xx, .85), -O.h + 30, lerp(O.z0, zz, .85)], [lerp(-X, xx, .85), -O.h + 170, lerp(O.z0, zz, .85)], [lerp(-X, xx, .15), -O.h + 170, lerp(O.z0, zz, .15)]]); if (G3) { ctx.fillStyle = 'rgba(240,232,210,.85)'; ctx.fill(G3); }
      if (op < .5) { const p = PJ(-X + 2, -O.h + 90, (O.z0 + O.z1) / 2), s = PS(O.z0); ctx.fillStyle = 'rgb(150,110,40)'; ctx.font = `${12 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('DESPACHO', p[0], p[1] - 8 * s); ctx.fillText('D. CAUDAL', p[0], p[1] + 8 * s); }
      { const p = PJ(-X + 4, -O.h / 2, O.z1 - 30); LGT(p[0], p[1], 300 * PS(O.z1), '255,200,130', .3 + .4 * op); } }
    /* el arco de salida: luz roja y, si se cierra, la reja de acero que baja */
    { const P = poly3([[X, -E.h, E.z1], [X, -E.h, E.z0], [X, 0, E.z0], [X, 0, E.z1]]); if (P) { ctx.fillStyle = 'rgb(50,20,22)'; ctx.fill(P); } const d = clamp(o.exitDoor ?? 0);
      if (d > 0) { const yb = -E.h + E.h * d; for (let z = E.z0 + 10; z < E.z1; z += 26) epLine([X - 2, -E.h, z], [X - 2, yb, z], 5, 'rgb(150,156,166)'); epLine([X - 2, yb, E.z0], [X - 2, yb, E.z1], 8, 'rgb(120,126,136)'); }
      const p = PJ(X - 4, -E.h - 30, (E.z0 + E.z1) / 2), s = PS(E.z0); ctx.fillStyle = 'rgb(40,160,90)'; ctx.fillRect(p[0] - 20 * s, p[1] - 8 * s, 40 * s, 16 * s); ctx.fillStyle = '#fff'; ctx.font = `700 ${7 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SALIDA', p[0], p[1]); }
    /* el reloj de la pared izquierda */ { const p = PJ(-X + 2, -300, BV.CLOCK), s = PS(BV.CLOCK); ctx.fillStyle = 'rgb(30,26,24)'; ctx.fillRect(p[0] - 40 * s, p[1] - 18 * s, 80 * s, 36 * s); ctx.strokeStyle = ORO.G; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(p[0] - 40 * s, p[1] - 18 * s, 80 * s, 36 * s);
      ctx.fillStyle = 'rgb(255,120,90)'; ctx.font = `700 ${22 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.clock ?? '23:52', p[0], p[1]); } }
  /* pilastras de mármol verde y apliques */
  for (const side of [-1, 1]) for (const z of [300, 1000, 1450]) { if (side < 0 && z === 1000 && false) continue; const x = side * X;
    put(z + 40, () => { box3({ x0: side < 0 ? x : x - 40, x1: side < 0 ? x + 40 : x, y0: CE, y1: 0, z0: z - 40, z1: z + 40 }, { front: [44, 92, 70], left: [36, 76, 58], right: [36, 76, 58] }); box3({ x0: side < 0 ? x : x - 50, x1: side < 0 ? x + 50 : x, y0: CE, y1: CE + 30, z0: z - 50, z1: z + 50 }, { front: [206, 166, 70], left: [170, 130, 50], right: [170, 130, 50], bottom: [150, 110, 40] });
      const p = PJ(x - side * 46, -260, z - 42), s = PS(z); ctx.fillStyle = ORO.G; ctx.fillRect(p[0] - 5 * s, p[1], 10 * s, 20 * s); ctx.fillStyle = 'rgb(255,236,190)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * s, 7 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 160 * s, '255,214,140', .5); }); }
  /* las vitrinas en sus hornacinas */
  const kinds = [['lingotes', 'LINGOTES'], ['despertador', 'DESPERTADOR'], ['trofeo', 'EMPLEADO DEL MES'], ['diente', 'DIENTE DE ORO'], ['copa', 'COPA']];
  BV.VIT.forEach((x, i) => put(ZB - 40, () => { vitrina(t, x, ZB - 50, kinds[i][0], { label: kinds[i][1] }); const sh = clamp(o.lockdown ?? 0); if (sh > 0) { const a = PJ(x - 110, -330, ZB - 70), b = PJ(x + 110, -330 + 330 * sh, ZB - 70); ctx.fillStyle = 'rgb(130,136,146)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(40,44,50,.5)'; for (let y = a[1]; y < b[1]; y += 8 * PS(ZB)) ctx.fillRect(a[0], y, b[0] - a[0], Math.max(1, PS(ZB))); } }));
  /* los cordones y los pedestales */
  put(820, () => cordon(-260, 820, 260, 820));
  /* las sombras de los pedestales en el mármol (siempre: el pedestal está aunque se lleven la estatua) */
  for (const [x, z] of BV.PED) put(z + PED.d / 2 + 1, () => sombraContacto(x - PED.w / 2 - 8, x + PED.w / 2 + 8, z - PED.d / 2 - 8, z + PED.d / 2 + 8, { r: 26, a: .42 }));
  if (o.statue !== false) { const S = o.statue || {}; put(BV.PED[0][1], () => pedestal(t, BV.PED[0][0], BV.PED[0][1], { k: 1, ...S })); }
  if (o.pareja) put(BV.PED[1][1], () => o.pareja(BV.PED[1][0], BV.PED[1][1]));
  put(900, () => arana(t, 0, -380, 900));
  sirena(t, X - 60, CE + 40, 700, o.alarm ?? 0); sirena(t, -X + 60, CE + 40, 1300, o.alarm ?? 0);
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('70,50,40', .12);
  if ((o.alarm ?? 0) > .01) tint('255,80,70', .18 * o.alarm * (.6 + .4 * Math.sin(t * 7)), 'multiply');
  lightsComp(0); lightsComp(1);
}
/* ---------- 2 · el pasillo de los láseres ---------- */
/* la fuerza de una tira de luz del techo (la de z 1400 es un fluorescente cansado que parpadea) */
const bvTiraK = (t, z) => z === 1400 ? parpadeo(t, 3, 'fluor') : 1;
/* las paredes laterales de estos decorados van por software (vplaneSW: exactas, sin el zigzag de las tiras en las filas de cajas, y más baratas);
   si alguien ha cambiado vplaneC mientras dibuja (el juego pinta plano el acero del pasillo), se respeta su versión */
const bvVPC = vplaneC;
const bvPared = (T, a, b, y0, y1, o) => vplaneC === bvVPC ? vplaneSW(T, a, b, y0, y1, o) : vplaneC(T, a, b, y0, y1, o);
function drawPasillo(t, o = {}) {
  lightsBegin(); T0(); const X = PS2.X, Z1 = PS2.Z1, CE = PS2.CE, zc = Math.max(0, CAM.z + 20), us = zc / Z1; fill('#0c0c10');
  hplane(BVX.techoP, -X, X, 0, Z1, CE); hplane(BVX.rejilla, -X, X, 0, Z1, 0);
  /* el charco de luz de cada tira está horneado en la rejilla; aquí solo se registra su cono para que brille el polvo (lo que haría conoLuz, sin pintar el charco cada cuadro) */
  for (let z = 200; z < Z1; z += 400) VOLS.push({ x: 0, y: CE + 4, z: z + 15, r0: 60, rf: 230, col: [200, 220, 255], k: .5 * bvTiraK(t, z) });
    bvPared(BVX.acero, [-X, zc], [-X, Z1], CE, 0, { u0: us }); bvPared(BVX.acero, [X, Z1], [X, zc], CE, 0, { u1: 1 - us });
  rinconSombra([-X, zc], [-X, Z1], { h: 34, d: 40, a: .4 }); rinconSombra([X, zc], [X, Z1], { h: 34, d: 40, a: .4 });
  /* el fondo: el arco que da a la galería (luz cálida, el damero y una vitrina al fondo) */ { const P = poly3([[-X, CE, Z1], [X, CE, Z1], [X, 0, Z1], [-X, 0, Z1]]); if (P) { ctx.fillStyle = 'rgb(70,74,82)'; ctx.fill(P); }
    const a = PJ(-150, -260, Z1 - 1), b = PJ(150, 0, Z1 - 1), s = PS(Z1); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(150,110,70)'); g.addColorStop(.7, 'rgb(236,214,170)'); g.addColorStop(1, 'rgb(200,180,150)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(44,90,68)'; for (let i = 0; i < 6; i++) ctx.fillRect(a[0] + i * (b[0] - a[0]) / 6, b[1] - 14 * s, (b[0] - a[0]) / 12, 14 * s); ctx.fillStyle = 'rgb(206,166,70)'; ctx.fillRect((a[0] + b[0]) / 2 - 20 * s, a[1] + 120 * s, 40 * s, 60 * s);
    LGT((a[0] + b[0]) / 2, b[1] - 60 * s, 260 * s, '255,214,150', .2); }
  /* tiras de luz en el techo y la rejilla de ventilación */
  for (let z = 200; z < Z1; z += 400) put(z, () => { const k = bvTiraK(t, z); box3({ x0: -68, x1: 68, y0: CE, y1: CE + 7, z0: z - 6, z1: z + 36 }, { front: [60, 64, 72], bottom: [44, 48, 54], left: [52, 56, 62], right: [52, 56, 62] });
    const a = PJ(-60, CE + 7.5, z), b = PJ(60, CE + 7.5, z + 30); ctx.fillStyle = cssc(mixc([90, 96, 110], [226, 240, 255], k)); ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(2, b[1] - a[1])); LGT((a[0] + b[0]) / 2, a[1], 260 * PS(z), '200,220,255', .35 * k * clamp((Z1 - z) / 1200)); });
  polvoSala(t, { x0: -X + 20, x1: X - 20, y0: CE + 20, y1: -10, z0: 100, z1: Z1 - 100 }, { n: 110, dim: .03, bright: .7, seed: 9 });
  { const z = 1200, v = clamp(o.vent ?? 0); put(z - 50, () => { const P = poly3([[-70, CE + 1, z - 50], [70, CE + 1, z - 50], [70, CE + 1, z + 50], [-70, CE + 1, z + 50]]); if (P) { ctx.fillStyle = 'rgb(20,20,24)'; ctx.fill(P); }
      if (v < 1) { const yy = CE + 1 + v * 110, Q = poly3([[-70, yy, z - 50], [70, yy, z - 50], [70, CE + 1 + v * 20, z + 50], [-70, CE + 1 + v * 20, z + 50]]); if (Q) { ctx.fillStyle = 'rgb(150,156,166)'; ctx.fill(Q); ctx.strokeStyle = 'rgb(60,64,70)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(Q); } } }); }
  /* los sensores del techo (se apagan uno a uno) */
  const ns = 6; for (let i = 0; i < ns; i++) { const z = 400 + i * 300, td = o.dead ? o.dead(i) : null, on = td === null || t < td; put(z, () => { box3({ x0: -20, x1: 20, y0: CE, y1: CE + 16, z0: z - 14, z1: z + 14 }, { front: [40, 42, 48], bottom: [30, 32, 36] }); const p = PJ(0, CE + 18, z - 15), s = PS(z); ctx.fillStyle = on ? (Math.floor(t * 3 + i) % 2 ? 'rgb(255,60,50)' : 'rgb(160,20,20)') : 'rgb(40,40,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * s, 0, TAU); ctx.fill(); if (on) LGT(p[0], p[1], 30 * s, '255,40,30', .5); else { const u = t - td; if (u > 0 && u < .6) for (let k = 0; k < 6; k++) { ctx.fillStyle = 'rgb(255,220,120)'; ctx.fillRect(p[0] + (hsh(k, i) - .5) * 40 * s * u * 3, p[1] + u * u * 80 * s * hsh(k, 9), 2 * s, 2 * s); } } }); }
  /* los láseres de pared a pared con sus emisores */
  for (const L of o.lasers ?? []) put(L.z, () => { for (const x of [-X + 2, X - 2]) box3({ x0: x - 8, x1: x + 8, y0: (x < 0 ? L.y0 : L.y1) - 10, y1: (x < 0 ? L.y0 : L.y1) + 10, z0: L.z - 8, z1: L.z + 8 }, { front: [30, 30, 34], left: [20, 20, 24], right: [20, 20, 24] }); laser([-X + 8, L.y0, L.z], [X - 8, L.y1, L.z], L.on ?? 1); if (L.hit) L.hit(); });
  if (o.items) o.items(put, t);
  flush();
  /* el haz de cada tira en el aire: un trapecio con degradado (un cono de verdad costaba demasiado con la cámara cerca) */
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let z = 200; z < Z1; z += 400) { if (z + 15 - CAM.z < 40) continue; const k = bvTiraK(t, z) * clamp((Z1 - z) / 1200 + .35), P = poly3([[-60, CE + 8, z + 15], [60, CE + 8, z + 15], [210, -1, z + 15], [-210, -1, z + 15]]); if (!P) continue;
    const a = PJ(0, CE, z + 15), b = PJ(0, 0, z + 15), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, `rgba(190,210,250,${.07 * k})`); gr.addColorStop(1, 'rgba(190,210,250,0)'); ctx.fillStyle = gr; ctx.fill(P); } ctx.restore();
  if (o.fx) o.fx(t);
  tint('40,50,80', .2); if ((o.red ?? 0) > .01) tint('255,70,60', .2 * o.red * (.6 + .4 * Math.sin(t * 7)));
  lightsComp(0); lightsComp(1);
}
/* ---------- 3 · el foso ---------- */
function drawFoso(t, o = {}) {
  lightsBegin(); T0(); const X = FS.X, ZB = FS.ZB, CE = FS.CE, zc = Math.max(FS.Z0, CAM.z + 20), us = (zc - FS.Z0) / (ZB - FS.Z0), gold = clamp(o.gold ?? 0); fill('#0e0c0c');
  hplane(BVX.techo, -X, X, FS.Z0, ZB, CE);
  /* el agua del foso (más abajo que el suelo) y sus paredes de piedra */
  { const ws = [[-X, FS.M0], [X, FS.M0], [X, FS.M1], [-X, FS.M1]]; waterPlane(t, { pts: ws, y: FS.WY, sky: [mixc([70, 130, 140], [230, 190, 80], gold), mixc([30, 70, 84], [170, 130, 40], gold)], rings: o.rings || [], zg0: FS.M0, zg1: FS.M1, edge: false, refl: o.refl });
    for (const z of [FS.M1]) vplane(BVX.piedra, [-X, z], [X, z], 0, FS.WY, { v0: .8, v1: 1 }); }
  hplane(BVX.losa, -X, X, FS.Z0, FS.M0, 0); hplane(BVX.losa, -X, X, FS.M1, ZB, 0);
  box3({ x0: -X, x1: X, y0: 0, y1: FS.WY, z0: FS.M0 - 4, z1: FS.M0 }, { front: [86, 82, 76] });
  bvPared(BVX.piedraL, [-X, zc], [-X, ZB], CE, FS.WY, { u0: us }); bvPared(BVX.piedraL, [X, ZB], [X, zc], CE, FS.WY, { u1: 1 - us });
  { const P = poly3([[-X, CE, ZB], [X, CE, ZB], [X, 0, ZB], [-X, 0, ZB]]); if (P) { ctx.fillStyle = 'rgb(84,80,74)'; ctx.fill(P); } vplane(BVX.piedra, [-X, ZB - 1], [X, ZB - 1], CE, 0); }
  /* la puerta acorazada del fondo y la cuenta atrás encima */
  puertaRedonda(t, 0, -FS.DR - 10, ZB - 4, FS.DR, { open: o.door ?? 0, wheel: o.wheel ?? 0, behind: 'rgb(170,190,200)', glow: false });
  if (o.count) { const p = PJ(0, -FS.DR * 2 - 70, ZB - 4), s = PS(ZB); ctx.fillStyle = 'rgb(16,18,18)'; ctx.fillRect(p[0] - 150 * s, p[1] - 32 * s, 300 * s, 64 * s); ctx.strokeStyle = 'rgb(206,166,70)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(p[0] - 150 * s, p[1] - 32 * s, 300 * s, 64 * s); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgb(255,90,70)'; ctx.font = `700 ${11 * s}px "Space Mono", monospace`; ctx.fillText('CERRADURA DE TIEMPO · 100 AÑOS', p[0], p[1] - 14 * s); ctx.font = `700 ${28 * s}px "Space Mono", monospace`; ctx.fillStyle = Math.floor(t * 2) % 2 ? 'rgb(255,90,70)' : 'rgb(255,190,170)'; ctx.fillText(o.count, p[0], p[1] + 12 * s); LGT(p[0], p[1], 300 * s, '255,60,50', .3); }
  /* la pasarela: una tabla de acero estrecha sobre el agua */
  put(FS.M0, () => { box3({ x0: -FS.PW, x1: FS.PW, y0: -6, y1: 8, z0: FS.M0 - 20, z1: FS.M1 + 20 }, { top: [150, 156, 166], front: [100, 104, 112], left: [90, 94, 100], right: [90, 94, 100] }); const s = PS(FS.M0); for (let z = FS.M0; z < FS.M1; z += 50) { const a = PJ(-FS.PW, -6, z), b = PJ(FS.PW, -6, z); ctx.strokeStyle = 'rgba(60,64,70,.6)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  /* lámparas verdes de banquero en las paredes */
  for (const side of [-1, 1]) for (const z of [500, 1500]) put(z, () => { if (z - CAM.z < 40) return; const x = side * (X - 10), p = PJ(x, -300, z), s = PS(z);
    /* la luz que la lámpara echa sobre la piedra (arriba y abajo de la pantalla) y la placa de latón */
    { const w = poly3([[side * (X - 1), -420, z - 70], [side * (X - 1), -420, z + 70], [side * (X - 1), -170, z + 110], [side * (X - 1), -170, z - 110]]); if (w) { const g = ctx.createLinearGradient(0, PJ(x, -330, z)[1], 0, PJ(x, -170, z)[1]); g.addColorStop(0, 'rgba(255,214,150,.22)'); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(w); ctx.restore(); } }
    ctx.fillStyle = ORO.g; ctx.fillRect(p[0] - 5 * s, p[1] - 4 * s, 10 * s, 34 * s); ctx.fillStyle = 'rgb(40,120,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 26 * s, 10 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(160,230,180,.35)'; ctx.beginPath(); ctx.ellipse(p[0] - 8 * s, p[1] - 5 * s, 9 * s, 3 * s, -.2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(p[0] - 20 * s, p[1] - 1 * s, 40 * s, 2.4 * s); ctx.fillStyle = ORO.G; ctx.fillRect(p[0] - 2 * s, p[1], 4 * s, 30 * s); LGT(p[0], p[1] + 20 * s, 300 * s, '255,226,170', .5); LGT(p[0], p[1] + 2 * s, 40 * s, '255,236,190', .3); });
  /* la gotera del techo que cae al foso (los rincones de la piedra están horneados en la losa y en el muro) */
  put(1100, () => goteraCae(t, 620, CE + 10, FS.WY, 1100, 3.4, 1.2, { col: [170, 200, 210] }));

  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('50,60,70', .15); if ((o.red ?? 0) > .01) tint('255,70,60', .2 * o.red * (.6 + .4 * Math.sin(t * 7)));
  lightsComp(0); lightsComp(1);
}
/* ---------- 4 · la puerta por fuera ---------- */
function drawPuertaFuera(t, o = {}) {
  lightsBegin(); T0(); const X = 900, ZB = 1000, CE = -420, zc = Math.max(0, CAM.z + 20), us = zc / ZB; fill('#101010');
  hplane(BVX.hormS, -X, X, 0, ZB, CE); hplane(BVX.sueloP, -X, X, 0, ZB, 0);
  bvPared(BVX.hormL, [-X, zc], [-X, ZB], CE, 0, { u0: us }); bvPared(BVX.hormL, [X, ZB], [X, zc], CE, 0, { u1: 1 - us }); vplane(BVX.horm, [-X, ZB], [X, ZB], CE, 0);
  /* tuberías con sus abrazaderas, una llave de paso roja y la señal */ for (const y of [-380, -350]) epLine([-X, y, ZB - 20], [X, y, ZB - 20], 10, 'rgb(90,96,104)');
  { const s = PS(ZB); for (let x = -X + 100; x < X; x += 200) { const p = PJ(x, -394, ZB - 20), q = PJ(x, -336, ZB - 20); ctx.fillStyle = 'rgb(54,58,64)'; ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, q[1] - p[1]); }
    for (const y of [-380, -350]) { const a = PJ(-X, y - 3, ZB - 21), b = PJ(X, y - 3, ZB - 21); ctx.strokeStyle = 'rgba(220,226,236,.35)'; ctx.lineWidth = Math.max(.6, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const v = PJ(-300, -380, ZB - 30); ctx.strokeStyle = 'rgb(176,40,40)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(v[0], v[1] - 16 * s, 12 * s, 0, TAU); ctx.moveTo(v[0] - 12 * s, v[1] - 16 * s); ctx.lineTo(v[0] + 12 * s, v[1] - 16 * s); ctx.moveTo(v[0], v[1] - 28 * s); ctx.lineTo(v[0], v[1] - 4 * s); ctx.stroke(); }
  { const p = PJ(-560, -300, ZB - 2), s = PS(ZB); ctx.fillStyle = 'rgba(20,20,24,.35)'; ctx.fillRect(p[0] - 66 * s, p[1] - 16 * s, 140 * s, 40 * s); ctx.fillStyle = 'rgb(250,210,40)'; ctx.fillRect(p[0] - 70 * s, p[1] - 20 * s, 140 * s, 40 * s); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `700 ${10 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BÓVEDA CAUDAL', p[0], p[1] - 7 * s); ctx.fillText('PROHIBIDO EL PASO', p[0], p[1] + 8 * s);
    for (const [dx, dy] of [[-64, -14], [64, -14], [-64, 14], [64, 14]]) { ctx.fillStyle = 'rgb(120,110,80)'; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] + dy * s, 1.6 * s, 0, TAU); ctx.fill(); } }
  /* el hueco del muro alrededor de la puerta: el grosor del hormigón, biselado, con su anillo de pernos */
  { const c = PJ(0, -FS.DR - 10, ZB - 4), s = PS(ZB), R = FS.DR * s, g = ctx.createRadialGradient(c[0], c[1] - R * .3, R * .9, c[0], c[1], R * 1.36); g.addColorStop(0, 'rgb(150,150,146)'); g.addColorStop(.6, 'rgb(118,118,114)'); g.addColorStop(1, 'rgb(84,84,82)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.34, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,40,44,.6)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.34, 0, TAU); ctx.stroke(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; ctx.fillStyle = 'rgb(70,72,78)'; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * R * 1.24, c[1] + Math.sin(a) * R * 1.24, R * .025, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(230,232,238,.5)'; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * R * 1.24 - R * .008, c[1] + Math.sin(a) * R * 1.24 - R * .008, R * .01, 0, TAU); ctx.fill(); } }
  puertaRedonda(t, 0, -FS.DR - 10, ZB - 4, FS.DR, { open: o.door ?? 0, wheel: o.wheel ?? 0 });
  { const s = PS(ZB), p = PJ(420, -190, ZB - 3); ctx.fillStyle = 'rgba(20,20,24,.4)'; ctx.fillRect(p[0] - 64 * s, p[1] - 100 * s, 140 * s, 222 * s); }   // la sombra de la caja de la cerradura en el muro
  const C = cerraduraTiempo(t, 420, -190, ZB - 6, { count: o.count, spin: o.spin ?? 0, green: o.green });
  /* la cámara de vigilancia de la esquina (su piloto rojo parpadea) */
  { const x = X - 30, z = ZB - 40, s = PS(z); if (z - CAM.z > 30) { box3({ x0: x - 40, x1: x, y0: CE + 40, y1: CE + 64, z0: z - 20, z1: z }, { front: [216, 216, 210], bottom: [150, 150, 146], left: [190, 190, 184] }); const l = PJ(x - 42, CE + 52, z - 10); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(l[0], l[1], 7 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(120,160,220,.7)'; ctx.beginPath(); ctx.arc(l[0] - 2 * s, l[1] - 2 * s, 2.4 * s, 0, TAU); ctx.fill();
      if (Math.floor(t * 1.5) % 2) { const q = PJ(x - 34, CE + 44, z - 21); ctx.fillStyle = 'rgb(255,60,50)'; ctx.beginPath(); ctx.arc(q[0], q[1], 2 * s, 0, TAU); ctx.fill(); LGT(q[0], q[1], 16 * s, '255,60,50', .5); } } }
  /* la lámpara del techo: campana de chapa con su cono de luz en el suelo */
  lamparaColgante(t, { x: 0, y: CE + 46, z: 600, y0: CE, kind: 'campana', r: 26, rf: 330, col: [255, 226, 170], metal: [70, 74, 70], shade: [60, 70, 64], glow: 160, vol: .1 });
  { const p = PJ(0, CE + 70, 600); LGT(p[0], p[1], 700 * PS(600), '255,230,170', .32); }
  if (o.items) o.items(put, t, C);
  flush();
  if (o.fx) o.fx(t);
  tint('60,60,80', .18); if ((o.red ?? 0) > .01) tint('255,70,60', .2 * o.red * (.6 + .4 * Math.sin(t * 7)));
  lightsComp(0); lightsComp(1);
}
/* ---------- 5 · el sótano de Sinergia ---------- */
function drawSotano(t, o = {}) {
  lightsBegin(); T0(); const X = 700, ZB = 1100, CE = -380, zc = Math.max(0, CAM.z + 20), us = zc / ZB; fill('#0c0c0e');
  hplane(BVX.hormS, -X, X, 0, ZB, CE); hplane(BVX.sueloS, -X, X, 0, ZB, 0);
  bvPared(BVX.hormL, [-X, zc], [-X, ZB], CE, 0, { u0: us }); bvPared(BVX.hormL, [X, ZB], [X, zc], CE, 0, { u1: 1 - us }); vplane(BVX.horm, [-X, ZB], [X, ZB], CE, 0);
  /* la bombilla que se mece: su charco de luz en el suelo (se va con ella) */
  const sw = Math.sin(t * 1.1) * 14; conoLuz({ x: sw, y: -142, z: 640, r0: 6, rf: 300, col: [255, 220, 150], k: .5, glow: 1 });
  /* tuberías: dos por la pared izquierda, una que cruza el techo al fondo (la de la gotera) y la canaleta de cables de la derecha */
  for (const [x, y, w, c] of [[-X + 26, -352, 12, 'rgb(86,90,94)'], [-X + 54, -334, 8, 'rgb(120,92,70)']]) { epLine([x, y, zc], [x, y, ZB - 10], w, c); for (let z = 200; z < ZB; z += 300) if (z > zc) epLine([x, y - w / 2 - 2, z], [-X, y - w / 2 - 2, z], 3, 'rgb(50,52,56)'); }
  epLine([-X, -362, 980], [-280, -362, 980], 10, 'rgb(86,90,94)'); epLine([-280, -362, 980], [-280, CE, 980], 10, 'rgb(86,90,94)'); { const p = PJ(-560, -362, 980), s = PS(980); ctx.fillStyle = 'rgb(70,72,76)'; ctx.fillRect(p[0] - 9 * s, p[1] - 8 * s, 18 * s, 16 * s); ctx.fillStyle = 'rgba(150,90,50,.6)'; ctx.fillRect(p[0] - 9 * s, p[1] + 4 * s, 18 * s, 5 * s); }
  epLine([X - 16, -300, zc], [X - 16, -300, ZB - 4], 5, 'rgb(64,64,68)');
  /* el cuadro eléctrico de la pared derecha */
  { const x = X - 1, z0 = 380, z1 = 470; if (z1 - CAM.z > 30) { box3({ x0: x - 14, x1: x, y0: -270, y1: -150, z0, z1 }, { left: [150, 154, 150], front: [126, 130, 126], bottom: [90, 92, 90] }); const P = poly3([[x - 15, -262, z0 + 8], [x - 15, -262, z1 - 8], [x - 15, -158, z1 - 8], [x - 15, -158, z0 + 8]]); if (P) { ctx.strokeStyle = 'rgba(40,40,44,.6)'; ctx.lineWidth = 1; ctx.stroke(P); }
    const s = PS(z0), q = PJ(x - 15, -236, (z0 + z1) / 2); ctx.fillStyle = 'rgb(250,210,40)'; ctx.beginPath(); ctx.moveTo(q[0], q[1] - 12 * s); ctx.lineTo(q[0] + 6 * s, q[1] + 6 * s); ctx.lineTo(q[0] - 6 * s, q[1] + 6 * s); ctx.fill(); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `700 ${Math.max(2, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', q[0], q[1] + 1 * s);
    epLine([x - 8, -270, (z0 + z1) / 2], [x - 8, CE, (z0 + z1) / 2], 4, 'rgb(64,64,68)'); } }
  /* el montacargas al fondo: el hueco con sus guías y cables, la plataforma que baja, la reja de tijera, los postes con franjas y la botonera */
  { const L = clamp(o.lift ?? 1), x0 = -160, x1 = 160, gt = o.gate ?? 0, P = poly3([[x0, -330, ZB - 2], [x1, -330, ZB - 2], [x1, 0, ZB - 2], [x0, 0, ZB - 2]]); if (P) { const a = PJ(0, -330, ZB), b = PJ(0, 0, ZB), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(8,8,10)'); g.addColorStop(1, 'rgb(34,32,30)'); ctx.fillStyle = g; ctx.fill(P); }
    const yb = -330 * (1 - L);
    for (const x of [x0 + 18, x1 - 18]) epLine([x, -330, ZB - 3], [x, 0, ZB - 3], 5, 'rgb(58,60,64)');
    for (const x of [-30, 30]) epLine([x, -330, ZB - 30], [x, yb - 10, ZB - 30], 1.5, 'rgb(100,100,100)');
    box3({ x0, x1, y0: yb - 10, y1: yb, z0: ZB - 60, z1: ZB - 2 }, { front: [110, 110, 104], top: [140, 140, 130] });
    { const s = PS(ZB - 60), a = PJ(x0, yb - 10, ZB - 61), b = PJ(x1, yb - 6, ZB - 61); ctx.fillStyle = 'rgb(206,170,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, b[1] - a[1])); ctx.fillStyle = 'rgb(30,30,30)'; for (let x = x0; x < x1; x += 24) { const q = PJ(x, yb - 10, ZB - 61); ctx.fillRect(q[0], q[1], 10 * s, Math.max(1, b[1] - a[1])); } }
    for (let x = x0; x <= x1; x += 24) epLine([x, -330, ZB - 4], [x, -330 + 330 * gt, ZB - 4], 2, 'rgb(150,150,140)');
    if (gt > .02) { const yg = -330 + 330 * gt; ctx.strokeStyle = 'rgb(130,130,122)'; ctx.lineWidth = Math.max(1, 1.4 * PS(ZB)); ctx.beginPath(); for (let x = x0; x < x1; x += 24) for (let y = -330; y < yg - 1; y += 40) { const y2 = Math.min(yg, y + 40), a = PJ(x, y, ZB - 4), b = PJ(x + 24, y2, ZB - 4), c = PJ(x + 24, y, ZB - 4), d = PJ(x, y2, ZB - 4); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); } ctx.stroke(); epLine([x0, yg, ZB - 4], [x1, yg, ZB - 4], 4, 'rgb(150,150,140)'); }
    epLine([x0, -330, ZB - 3], [x1, -330, ZB - 3], 4, 'rgb(150,150,140)');
    for (const x of [x0 - 14, x1 + 14]) { box3({ x0: x - 10, x1: x + 10, y0: -360, y1: 0, z0: ZB - 20, z1: ZB - 2 }, { front: [210, 170, 40], left: [170, 130, 30], right: [170, 130, 30] });
      const s = PS(ZB - 20); ctx.save(); const F = poly3([[x - 10, -360, ZB - 20.5], [x + 10, -360, ZB - 20.5], [x + 10, 0, ZB - 20.5], [x - 10, 0, ZB - 20.5]]); if (F) { ctx.clip(F); ctx.fillStyle = 'rgb(30,30,30)'; for (let y = -360; y < 0; y += 40) { const a = PJ(x - 10, y, ZB - 20.5), b = PJ(x + 10, y - 20, ZB - 20.5); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0], b[1] + 18 * s); ctx.lineTo(a[0], a[1] + 18 * s); ctx.fill(); } const g = ctx.createLinearGradient(0, PJ(0, -60, ZB)[1], 0, PJ(0, 0, ZB)[1]); g.addColorStop(0, 'rgba(60,50,40,0)'); g.addColorStop(1, 'rgba(60,50,40,.5)'); ctx.fillStyle = g; ctx.fill(F); } ctx.restore(); }
    box3({ x0: x0 - 24, x1: x1 + 24, y0: -380, y1: -350, z0: ZB - 20, z1: ZB - 2 }, { front: [210, 170, 40], bottom: [150, 110, 20] });
    for (let k = 0; k < 7; k++) { const a = PJ(x0 - 24 + k * 52, -350, ZB - 21), b = PJ(x0 - 4 + k * 52, -380, ZB - 21); ctx.fillStyle = 'rgb(30,30,30)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0] + 8 * PS(ZB), b[1]); ctx.lineTo(a[0] + 8 * PS(ZB), a[1]); ctx.fill(); }
    /* la botonera y la placa de carga */
    { const s = PS(ZB); box3({ x0: 220, x1: 262, y0: -176, y1: -110, z0: ZB - 12, z1: ZB - 2 }, { front: [150, 150, 144], left: [120, 120, 116], right: [120, 120, 116] }); const u = PJ(241, -160, ZB - 13), d = PJ(241, -128, ZB - 13); ctx.fillStyle = L < 1 && L > 0 ? (Math.floor(t * 3) % 2 ? 'rgb(255,200,80)' : 'rgb(140,100,40)') : 'rgb(80,200,110)'; ctx.beginPath(); ctx.arc(u[0], u[1], 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,50,46)'; ctx.beginPath(); ctx.arc(d[0], d[1], 5 * s, 0, TAU); ctx.fill(); LGT(u[0], u[1], 16 * s, '255,220,140', .35);
      const pl = PJ(241, -76, ZB - 3); ctx.fillStyle = 'rgb(232,226,206)'; ctx.fillRect(pl[0] - 36 * s, pl[1] - 12 * s, 72 * s, 24 * s); ctx.fillStyle = 'rgb(40,40,40)'; ctx.font = `700 ${Math.max(2, 6.5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MONTACARGAS', pl[0], pl[1] - 4.5 * s); ctx.fillText('MÁX. 500 KG', pl[0], pl[1] + 5 * s); } }
  /* trastos con su sombra: archivadores con cajones y fichas, cajas precintadas (una encima de otra), una silla rota, un ventilador viejo y una papelera */
  const junk = [[-560, 900, 'arch'], [-440, 980, 'arch'], [460, 940, 'caja'], [560, 860, 'caja'], [520, 1000, 'caja'], [-560, 640, 'silla'], [380, 640, 'vent'], [600, 560, 'pap']];
  junk.forEach(([x, z, k], i) => put(z, () => { const s = PS(z);
    if (k === 'arch') { sombraContacto(x - 40, x + 40, z - 34, z + 34, { r: 18, a: .55, n: 2 }); box3({ x0: x - 40, x1: x + 40, y0: -140, y1: 0, z0: z - 34, z1: z + 34 }, { front: [150, 150, 140], top: [170, 170, 160], left: [120, 120, 112], right: [120, 120, 112] });
      for (let d = 0; d < 4; d++) { const y0 = -136 + d * 34, op = i === 1 && d === 1 ? 14 : 0; if (op) box3({ x0: x - 36, x1: x + 36, y0: y0 + 2, y1: y0 + 30, z0: z - 34 - op, z1: z - 34 }, { front: [156, 156, 146], top: [236, 230, 210], left: [126, 126, 118], right: [126, 126, 118] });
        const a = PJ(x - 36, y0 + 2, z - 34.5 - op), b = PJ(x + 36, y0 + 30, z - 34.5 - op); ctx.strokeStyle = 'rgba(60,60,56,.7)'; ctx.lineWidth = Math.max(.6, s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const m = PJ(x, y0 + 12, z - 35 - op); ctx.fillStyle = 'rgb(200,200,192)'; ctx.fillRect(m[0] - 12 * s, m[1] + 4 * s, 24 * s, 3 * s); ctx.fillStyle = 'rgb(236,232,214)'; ctx.fillRect(m[0] - 7 * s, m[1] - 5 * s, 14 * s, 7 * s); }
      const r0 = PJ(x - 38, -130, z - 35), r1 = PJ(x - 30, -60, z - 35); ctx.fillStyle = 'rgba(120,70,40,.35)'; ctx.fillRect(r0[0], r0[1], r1[0] - r0[0], r1[1] - r0[1]); }
    else if (k === 'caja') { sombraContacto(x - 45, x + 45, z - 35, z + 35, { r: 16, a: .5, n: 2 }); const top = i === 2 ? 52 : 0; box3({ x0: x - 45, x1: x + 45, y0: -70, y1: 0, z0: z - 35, z1: z + 35 }, { front: [176, 140, 96], top: [196, 160, 110], left: [150, 116, 78], right: [150, 116, 78] });
      const lab = (yb, h2, zz, w2) => { const p = PJ(x, yb - h2 / 2, zz - 36), q = PJ(x, yb - h2, zz - 36); ctx.fillStyle = 'rgba(214,190,130,.9)'; ctx.fillRect(p[0] - 5 * s, q[1], 10 * s, (p[1] - q[1]) * .5); ctx.fillStyle = 'rgb(240,236,222)'; ctx.fillRect(p[0] - w2 * .3 * s, p[1] - 6 * s, w2 * .6 * s, 12 * s); ctx.fillStyle = 'rgb(60,50,40)'; ctx.font = `700 ${Math.max(2, 4.6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(i === 3 ? 'ARCHIVO 1998' : 'SINERGIA', p[0], p[1]); };
      lab(0, 70, z, 90); if (top) { box3({ x0: x - 32, x1: x + 30, y0: -70 - top, y1: -70, z0: z - 28, z1: z + 26 }, { front: [186, 150, 104], top: [206, 172, 120], left: [160, 124, 84], right: [160, 124, 84] }); } }
    else if (k === 'silla') { sombraContacto(x - 30, x + 30, z - 30, z + 30, { r: 12, a: .4, n: 2 }); for (const [dx, dz, br] of [[-26, -26, 0], [26, -26, 1], [-26, 26, 0], [26, 26, 0]]) epLine([x + dx, 0, z + dz], br ? [x + dx + 4, -30, z + dz] : [x + dx, -44, z + dz], 3, 'rgb(60,60,60)');
      box3({ x0: x - 30, x1: x + 30, y0: -50, y1: -44, z0: z - 30, z1: z + 30 }, { front: [80, 60, 50], top: [100, 76, 60] }); box3({ x0: x - 30, x1: x + 30, y0: -110, y1: -76, z0: z + 26, z1: z + 30 }, { front: [86, 64, 52], top: [104, 80, 62] }); for (const dx of [-26, 26]) epLine([x + dx, -50, z + 28], [x + dx, -110, z + 28], 3, 'rgb(60,60,60)');
      epLine([x + 50, -2, z - 50], [x + 80, -2, z - 30], 3, 'rgb(60,60,60)'); }
    else if (k === 'vent') { sombraContacto(x - 22, x + 22, z - 22, z + 22, { r: 10, a: .45, round: true, n: 2 }); const b = PJ(x, 0, z); ctx.fillStyle = 'rgb(60,60,66)'; ctx.beginPath(); ctx.ellipse(b[0], b[1] - 2 * s, 22 * s, 6 * s, 0, 0, TAU); ctx.fill(); epLine([x, 0, z], [x, -110, z], 4, 'rgb(70,70,76)');
      const c = PJ(x, -124, z - 2); ctx.fillStyle = 'rgb(66,66,72)'; ctx.fillRect(c[0] - 7 * s, c[1] - 4 * s, 14 * s, 16 * s); ctx.fillStyle = 'rgba(150,154,160,.7)'; for (let k2 = 0; k2 < 3; k2++) { const a = .4 + k2 * TAU / 3; ctx.beginPath(); ctx.ellipse(c[0] + Math.cos(a) * 11 * s, c[1] + Math.sin(a) * 11 * s, 10 * s, 5 * s, a, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = 'rgb(96,96,102)'; ctx.lineWidth = Math.max(.6, 1.4 * s); ctx.beginPath(); ctx.arc(c[0], c[1], 22 * s, 0, TAU); ctx.stroke(); ctx.lineWidth = Math.max(.5, .7 * s); for (let k2 = 0; k2 < 8; k2++) { const a = k2 * TAU / 8; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * 22 * s, c[1] + Math.sin(a) * 22 * s); ctx.stroke(); } }
    else { sombraContacto(x - 20, x + 20, z - 20, z + 20, { r: 8, a: .45, round: true, n: 2 }); const a = PJ(x - 20, -54, z - 20), b = PJ(x + 20, 0, z - 20), a2 = PJ(x - 16, 0, z - 20); ctx.fillStyle = 'rgb(70,74,70)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], a[1]); ctx.lineTo(b[0] - (a2[0] - a[0]), b[1]); ctx.lineTo(a2[0], b[1]); ctx.fill(); ctx.strokeStyle = 'rgba(30,32,30,.6)'; ctx.lineWidth = Math.max(.5, s); for (let k2 = 1; k2 < 5; k2++) { const q = PJ(x - 20 + k2 * 8, -54, z - 20.5), q2 = PJ(x - 18 + k2 * 7.2, 0, z - 20.5); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); }
      for (let k2 = 0; k2 < 4; k2++) { const q = PJ(x - 12 + k2 * 8, -58 - hsh(k2, 3) * 8, z - 18 + k2 * 4); ctx.fillStyle = k2 % 2 ? 'rgb(236,232,214)' : 'rgb(220,214,190)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 7 * s, 4 * s, k2, 0, TAU); ctx.fill(); }
      for (const [dx, dz] of [[-50, -30], [40, -60]]) { const P2 = poly3([[x + dx - 8, -.4, z + dz - 5], [x + dx + 8, -.4, z + dz - 6], [x + dx + 9, -.4, z + dz + 6], [x + dx - 7, -.4, z + dz + 5]]); if (P2) { ctx.fillStyle = 'rgb(226,222,206)'; ctx.fill(P2); } } } }));
  /* la bombilla colgada que se mece (en la lista: los que pasan detrás quedan detrás), la gotera de la tubería y el polvo en la luz */
  put(640, () => { const p = PJ(sw, -150, 640), s = PS(640); epLine([0, CE, 640], [sw, -160, 640], 2, 'rgb(30,30,30)'); ctx.fillStyle = 'rgb(46,42,38)'; ctx.fillRect(p[0] - 3.5 * s, p[1] - 15 * s, 7 * s, 9 * s); ctx.fillStyle = 'rgb(255,236,170)'; ctx.beginPath(); ctx.arc(p[0], p[1], 8 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,255,236)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 1 * s, 3.5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 600 * s, '255,220,150', .6); LGT(p[0], p[1], 30 * s, '255,236,190', .4); });
  put(980, () => goteraCae(t, -560, -354, 0, 980, 2.8, 0, { col: [190, 200, 210] }));
  polvoSala(t, { x0: -520, x1: 520, y0: -360, y1: -10, z0: 300, z1: 1000 }, { n: 50, dim: .04, bright: .85, seed: 14 });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('40,40,60', .25);
  lightsComp(0); lightsComp(1);
}
