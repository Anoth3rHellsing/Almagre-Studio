/* =====================================================================
   LAS BURBUJAS SON ETERNAS · EL CLUB DE LA PLANTA 100 (Torre Sinergia): un bar de 1962 en sombra donde nadie ha bebido nunca
   Se construye como la sala de la Junta de «Agua pasada» (drawJuntaAP): una sola luz con cuerpo (la lámpara verde sobre la mesa
   redonda), el cono en el aire con el polvo brillando dentro y todo lo demás a oscuras: la barra larga con su canto cromado y el
   frente de caoba acolchada, la botellería con espejo y botellas que llevan décadas sin abrirse, los tres taburetes, el cenicero de
   pie sin ceniza, el perchero vacío, las cortinas pesadas y la moqueta roja con el camino gastado. Elegante y triste.
   Planta (cm, la cámara mira hacia +z): sala x −700…700, z 150…1400, techo a y −330 (suelo, techo y paredes laterales se prolongan
   hasta z −450 por si una cámara general se queda detrás de la planta).
     · la barra a lo largo de la pared del fondo: z 1250…1330, x −650…200, alta hasta y −110; detrás, en la pared, la botellería con
       espejo (x −680…230, y −300…−120); el Conde se pone detrás con vecTP en (−330, 0, 1290) y asoma por encima del tablero;
     · tres taburetes cromados de asiento rojo delante: z 1150, x −500, −300, −100 (asiento a y −76);
     · la mesa redonda de la Junta a la derecha: centro (380, 760), r 110, tablero a y −75, tapete verde; la Junta la pone la escena
       con actor(put_, 'junta', …, 380, 0, 760): la mesa entra en la lista por su borde de delante (z 650), así les tapa los pies;
     · cuatro sillas de respaldo alto: (240, 600) y (240, 920) a la izquierda, (520, 920) atrás a la derecha y LA CUARTA, (520, 640),
       vacía, con un paño blanco doblado en el asiento (CLB.SILLAS[3]); las dos de delante miran a la mesa con el respaldo hacia
       fuera (en x), para que desde una cámara frontal se vea el asiento y el paño; las de atrás, con el respaldo a la pared;
     · la lámpara verde (la misma pantalla esmaltada de la Junta, juntaLampara) colgada en (380, −250, 760); el cenicero de pie en
       (130, 1140); el perchero en (−610, 400); el foco cenital de la cuarta silla en el techo, sobre ella.
   drawClubCB(t, o): o.lamp (0…1), o.barra (0…1, la lucecita bajo la botellería), o.silla (0…1, el foco cenital sobre la cuarta
     silla), o.items(put, t), o.fx(t). Termina como drawJuntaAP: flush, tinte azul oscuro, el cono en el aire y las luces.
   ===================================================================== */
const CLB = { X0: -700, X1: 700, Z0: 150, ZB: 1400, Y0: -330, ZX: -450,
  BAR: { x0: -650, x1: 200, z0: 1250, z1: 1330, top: -110 }, BOT: { x0: -680, x1: 230, y0: -300, y1: -120, shelves: [-276, -224, -172] },
  MESA: { x: 380, z: 760, r: 110, top: -75 },
  /* [x, z, lado del respaldo: 'xm' hacia −x, 'xp' hacia +x, 'zp' hacia el fondo]; la cuarta silla es la última */
  SILLAS: [[240, 600, 'xm'], [240, 920, 'zp'], [520, 920, 'zp'], [520, 640, 'xp']],
  LAMP: { x: 380, y: -250, z: 760 }, TABURETES: [[-500, 1150], [-300, 1150], [-100, 1150]],
  CENICERO: { x: 130, z: 1140 }, PERCHERO: { x: -610, z: 400 }, SPOT: { x: 520, z: 640 } };
const CLBX = {};
LOAD_MO.push(['Abriendo el Club…', () => clubPaintCB()]);
/* ---------- pintores (una vez) ---------- */
/* la moqueta: roja oscura con trama, rombos con florón, cenefa junto a las paredes, el camino gastado hacia la barra y manchas viejas */
function clubMoquetaCB(w, h) { const T = tex(w, h, .7), g = T.g, r = mulberry32(2201);
  g.fillStyle = 'rgb(96,30,38)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 12; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,12,20' : '170,80,90'},${.05 + r() * .09})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }
  for (let y = 0; y < h + 30; y += 60) for (let x = ((y / 60) % 2) * 30; x < w + 30; x += 60) { g.strokeStyle = 'rgba(160,66,76,.4)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x + 22, y); g.lineTo(x, y + 22); g.lineTo(x - 22, y); g.closePath(); g.stroke();
    g.fillStyle = 'rgba(190,130,80,.32)'; g.beginPath(); g.arc(x, y, 3.6, 0, TAU); g.fill(); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; g.beginPath(); g.ellipse(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 5, 2.2, a, 0, TAU); g.fill(); } }
  g.strokeStyle = 'rgba(200,160,96,.38)'; g.lineWidth = 4; g.strokeRect(40, 40, w - 80, h - 80); g.lineWidth = 1.4; g.strokeRect(52, 52, w - 104, h - 104);
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(210,180,170)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .035; g.lineWidth = 150 - k * 26; g.beginPath(); g.moveTo(w * .52, h); g.quadraticCurveTo(w * .36, h * .55, w * .42, 150); g.stroke(); g.beginPath(); g.moveTo(w * .46, h * .62); g.quadraticCurveTo(w * .62, h * .56, w * .74, h * .5); g.stroke(); } g.restore();
  for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 40, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,10,14,.32)'); gr.addColorStop(1, 'rgba(30,10,14,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (const [x, y, ww, hh, dx, dy] of [[0, 0, w, 70, 0, 1], [0, 0, 70, h, 1, 0], [w - 70, 0, 70, h, -1, 0]]) { const gr = g.createLinearGradient(dx < 0 ? w : x, y, dx < 0 ? w - 70 : x + 70 * dx, y + 70 * dy); gr.addColorStop(0, 'rgba(30,20,24,.5)'); gr.addColorStop(1, 'rgba(30,20,24,0)'); g.fillStyle = gr; g.fillRect(x, y, ww, hh); }
  wcTex(g, T.c.width, T.c.height, .25, .2); texShade(T, [40, 34, 60], .3); return T; }
/* paneles de caoba: la madera con montantes verticales, zócalo, moldura a media altura y cornisa */
function clubPanelesCB(w, h, seed) { const T = matWood(w, h, { seed, c: [82, 50, 38], plank: h, d: 1 }), g = T.g;
  for (let x = 20; x < w; x += 125) { g.fillStyle = 'rgba(20,10,8,.5)'; g.fillRect(x, 18, 3.5, h - 30); g.fillStyle = 'rgba(255,220,180,.09)'; g.fillRect(x + 3.5, 18, 1.5, h - 30); }
  g.fillStyle = 'rgba(20,10,8,.55)'; g.fillRect(0, h - 100 - 3, w, 6); g.fillStyle = 'rgba(255,220,180,.12)'; g.fillRect(0, h - 97, w, 2);
  g.fillStyle = 'rgb(38,24,20)'; g.fillRect(0, h - 14, w, 14); g.fillStyle = 'rgba(255,220,180,.1)'; g.fillRect(0, h - 14, w, 1.5);
  g.fillStyle = 'rgb(46,28,22)'; g.fillRect(0, 0, w, 18); g.fillStyle = 'rgba(255,230,190,.14)'; g.fillRect(0, 16, w, 2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 18, w, 5);
  return T; }
/* la pared del fondo (u = x −700…700, v = y −330…0): paneles, la botellería con espejo, estantes de vidrio y botellas en sombra,
   el rótulo del Club, el aparador bajo el espejo, un cuadro oscuro, el reloj parado y una placa de latón */
function clubFondoCB() { const W_ = CLB.X1 - CLB.X0, H_ = -CLB.Y0, T = clubPanelesCB(W_, H_, 2202), g = T.g, X = x => x - CLB.X0, Y = y => y - CLB.Y0, r = mulberry32(2203), B = CLB.BOT;
  /* el espejo con su marco de latón */
  g.fillStyle = 'rgb(150,120,60)'; g.fillRect(X(B.x0) - 8, Y(B.y0) - 8, B.x1 - B.x0 + 16, B.y1 - B.y0 + 16);
  const mg = g.createLinearGradient(X(B.x0), Y(B.y0), X(B.x1), Y(B.y1)); mg.addColorStop(0, 'rgb(74,76,96)'); mg.addColorStop(.45, 'rgb(52,54,72)'); mg.addColorStop(.5, 'rgb(70,72,92)'); mg.addColorStop(1, 'rgb(40,40,58)'); g.fillStyle = mg; g.fillRect(X(B.x0), Y(B.y0), B.x1 - B.x0, B.y1 - B.y0);
  /* lo que refleja: un resplandor verdoso de la lámpara y la sombra de la sala */ { const gl = g.createRadialGradient(X(-40), Y(-230), 10, X(-40), Y(-230), 300); gl.addColorStop(0, 'rgba(120,170,130,.22)'); gl.addColorStop(1, 'rgba(120,170,130,0)'); g.fillStyle = gl; g.fillRect(X(B.x0), Y(B.y0), B.x1 - B.x0, B.y1 - B.y0); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(200,210,230,${.03 + r() * .05})`; g.fillRect(X(B.x0) + r() * (B.x1 - B.x0), Y(B.y0), 1.5, B.y1 - B.y0); }
  /* los estantes de vidrio y las botellas (cada una con su forma, su tapón, una etiqueta y un brillo), todas en sombra */
  for (const sy of B.shelves) { g.fillStyle = 'rgba(30,26,40,.6)'; g.fillRect(X(B.x0) + 6, Y(sy) + 3, B.x1 - B.x0 - 12, 6); g.fillStyle = 'rgba(210,230,240,.55)'; g.fillRect(X(B.x0) + 6, Y(sy), B.x1 - B.x0 - 12, 2.2); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(X(B.x0) + 6, Y(sy) - 1, B.x1 - B.x0 - 12, 1);
    let x = B.x0 + 30; while (x < B.x1 - 40) { const bw = 12 + r() * 12, bh = 30 + r() * 16, kind = r(), col = pick3(r, [[28, 60, 40], [60, 34, 20], [70, 70, 60], [40, 24, 44], [20, 46, 60], [90, 60, 24]]);
      const bx = X(x), by = Y(sy) - 1; g.fillStyle = cssc(col); g.beginPath();
      if (kind < .35) { g.roundRect(bx, by - bh, bw, bh, [bw * .3, bw * .3, 2, 2]); } else if (kind < .7) { g.moveTo(bx, by); g.lineTo(bx, by - bh * .55); g.quadraticCurveTo(bx, by - bh * .72, bx + bw * .36, by - bh * .78); g.lineTo(bx + bw * .36, by - bh); g.lineTo(bx + bw * .64, by - bh); g.lineTo(bx + bw * .64, by - bh * .78); g.quadraticCurveTo(bx + bw, by - bh * .72, bx + bw, by - bh * .55); g.lineTo(bx + bw, by); g.closePath(); } else { g.moveTo(bx + bw * .5, by); g.lineTo(bx, by - bh * .3); g.lineTo(bx + bw * .3, by - bh); g.lineTo(bx + bw * .7, by - bh); g.lineTo(bx + bw, by - bh * .3); g.closePath(); }
      g.fill(); g.fillStyle = 'rgb(160,140,90)'; g.fillRect(bx + bw * .36, by - bh - 3, bw * .28, 4);
      if (r() < .7) { g.fillStyle = `rgba(${r() < .5 ? '210,200,170' : '180,150,120'},.45)`; g.fillRect(bx + bw * .15, by - bh * .5, bw * .7, bh * .22); }
      g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(bx + bw * .14, by - bh * .9, bw * .1, bh * .8);
      g.fillStyle = 'rgba(120,110,100,.25)'; g.fillRect(bx, by - bh - 4, bw, 2);   // el polvo de arriba
      x += bw + 6 + r() * 14; } }
  /* la tira de la lucecita bajo la botellería (apagada: latón) */ g.fillStyle = 'rgb(120,96,50)'; g.fillRect(X(B.x0), Y(B.y1) - 6, B.x1 - B.x0, 6);
  /* el rótulo sobre el espejo */ g.fillStyle = 'rgb(176,142,70)'; g.font = '28px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CLUB  SINERGIA  ·  1962', X((B.x0 + B.x1) / 2), Y(B.y0) - 20);
  /* el aparador bajo el espejo (lo tapa la barra casi siempre) */ g.fillStyle = 'rgb(50,30,24)'; g.fillRect(X(B.x0), Y(-110), B.x1 - B.x0, 110); for (let x = B.x0 + 10; x < B.x1 - 60; x += 90) { g.strokeStyle = 'rgba(255,220,180,.1)'; g.lineWidth = 1.5; g.strokeRect(X(x) + 4, Y(-100), 78, 84); g.fillStyle = 'rgb(150,120,60)'; g.fillRect(X(x) + 70, Y(-58), 6, 3); }
  /* a la derecha de la barra: un cuadro oscuro (un mar de noche con una luna pequeña), el reloj (marca la una) y una placa de latón */
  g.fillStyle = 'rgb(110,84,40)'; g.fillRect(X(360) - 7, Y(-286) - 7, 214, 124); g.fillStyle = 'rgb(28,32,46)'; g.fillRect(X(360), Y(-286), 200, 110);
  { const sk = g.createLinearGradient(0, Y(-286), 0, Y(-176)); sk.addColorStop(0, 'rgb(30,36,60)'); sk.addColorStop(.62, 'rgb(50,56,84)'); sk.addColorStop(.63, 'rgb(24,30,44)'); sk.addColorStop(1, 'rgb(16,20,30)'); g.fillStyle = sk; g.fillRect(X(360), Y(-286), 200, 110); g.fillStyle = 'rgb(200,204,196)'; g.beginPath(); g.arc(X(500), Y(-262), 7, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,204,196,.25)'; for (let k = 0; k < 7; k++) g.fillRect(X(494) + (r() - .5) * 10, Y(-216) + k * 7, 12 - k, 1.2); }
  g.fillStyle = 'rgb(150,120,60)'; g.beginPath(); g.arc(X(640), Y(-240), 27, 0, TAU); g.fill(); g.fillStyle = 'rgb(226,220,200)'; g.beginPath(); g.arc(X(640), Y(-240), 23, 0, TAU); g.fill(); g.strokeStyle = 'rgb(40,34,30)'; g.lineWidth = 1.5; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(X(640) + Math.sin(a) * 18, Y(-240) - Math.cos(a) * 18); g.lineTo(X(640) + Math.sin(a) * 21, Y(-240) - Math.cos(a) * 21); g.stroke(); }
  g.lineWidth = 2.4; g.beginPath(); g.moveTo(X(640), Y(-240)); g.lineTo(X(640) + Math.sin(PI / 6) * 12, Y(-240) - Math.cos(PI / 6) * 12); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(640), Y(-240)); g.lineTo(X(640), Y(-240) - 19); g.stroke();
  g.fillStyle = 'rgb(170,140,70)'; g.fillRect(X(410), Y(-160), 100, 22); g.fillStyle = 'rgb(60,44,24)'; g.font = '12px "Bebas Neue", sans-serif'; g.fillText('RESERVADO · JUNTA DE SINERGIA', X(460), Y(-149));
  for (let i = 0; i < 6; i++) { const x = r() * W_, y = Y(-60) + r() * 50, rr = 40 + r() * 60, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(20,12,10,.3)'); gr.addColorStop(1, 'rgba(20,12,10,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  texShade(T, [40, 34, 60], .3); return T; }
/* las paredes laterales (u = z 150…1400): paneles con dos cortinas pesadas de terciopelo granate, su galería y un aplique apagado */
function clubLadoCB() { const D_ = CLB.ZB - CLB.Z0, H_ = -CLB.Y0, T = clubPanelesCB(D_, H_, 2204), g = T.g, Y = y => y - CLB.Y0, U_ = z => z - CLB.Z0, r = mulberry32(2205);
  for (const [z0, z1] of [[200, 600], [700, 1100]]) { const x0 = U_(z0), w = z1 - z0;
    for (let x = x0; x < x0 + w; x += 24) { const gr = g.createLinearGradient(x, 0, x + 24, 0); gr.addColorStop(0, 'rgb(62,18,26)'); gr.addColorStop(.4, 'rgb(112,36,46)'); gr.addColorStop(.75, 'rgb(84,26,34)'); gr.addColorStop(1, 'rgb(52,14,22)'); g.fillStyle = gr; g.fillRect(x, Y(-312), Math.min(24, x0 + w - x), 312 - 4); }
    /* el bajo recogido en el suelo y los pliegues que se abren */ for (let x = x0; x < x0 + w; x += 24) { g.fillStyle = 'rgba(30,8,12,.5)'; g.beginPath(); g.ellipse(x + 12, Y(-6), 13, 4, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < 18; i++) { const x = x0 + r() * w; g.fillStyle = `rgba(255,200,180,${.04 + r() * .05})`; g.fillRect(x, Y(-300), 2, 280); }
    /* la galería de madera con un cordón dorado */ g.fillStyle = 'rgb(44,26,20)'; g.fillRect(x0 - 10, Y(-330), w + 20, 26); g.fillStyle = 'rgba(255,220,170,.14)'; g.fillRect(x0 - 10, Y(-330), w + 20, 2); g.fillStyle = 'rgb(176,142,70)'; g.fillRect(x0 - 10, Y(-308), w + 20, 2.5); for (let x = x0; x < x0 + w; x += 48) { g.fillStyle = 'rgba(176,142,70,.6)'; g.beginPath(); g.moveTo(x, Y(-305)); g.quadraticCurveTo(x + 24, Y(-290), x + 48, Y(-305)); g.lineTo(x + 48, Y(-303)); g.quadraticCurveTo(x + 24, Y(-288), x, Y(-303)); g.fill(); }
    /* el alzapaño, suelto y polvoriento */ g.fillStyle = 'rgb(176,142,70)'; g.fillRect(x0 + w - 14, Y(-180), 10, 4); }
  /* el aplique entre las cortinas: brazo de latón y pantallita de pergamino, apagado */ { const x = U_(650), y = Y(-210); g.fillStyle = 'rgb(130,104,50)'; g.fillRect(x - 3, y, 6, 22); g.fillRect(x - 10, y + 18, 20, 4); g.fillStyle = 'rgb(120,104,84)'; g.beginPath(); g.moveTo(x - 12, y + 2); g.lineTo(x + 12, y + 2); g.lineTo(x + 9, y - 16); g.lineTo(x - 9, y - 16); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - 12, y, 24, 2); }
  for (let i = 0; i < 5; i++) { const x = r() * D_, y = Y(-60) + r() * 50, rr = 40 + r() * 60, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(20,12,10,.3)'); gr.addColorStop(1, 'rgba(20,12,10,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  texShade(T, [40, 34, 60], .42); return T; }
/* el techo: escayola oscura con artesonado y el rosetón del que cuelga la lámpara */
function clubTechoCB() { const W_ = CLB.X1 - CLB.X0, D_ = CLB.ZB - CLB.Z0 + (CLB.Z0 - CLB.ZX), T = matWash(W_, D_, [40, 36, 42], { seed: 2206 }), g = T.g, X = x => x - CLB.X0, V = z => CLB.ZB - z;
  for (let x = 0; x <= W_; x += 200) { g.fillStyle = 'rgba(14,12,16,.6)'; g.fillRect(x - 6, 0, 12, D_); g.fillStyle = 'rgba(200,190,200,.1)'; g.fillRect(x + 6, 0, 2, D_); }
  for (let v = 0; v <= D_; v += 200) { g.fillStyle = 'rgba(14,12,16,.6)'; g.fillRect(0, v - 6, W_, 12); g.fillStyle = 'rgba(200,190,200,.1)'; g.fillRect(0, v + 6, W_, 2); }
  const cx = X(CLB.LAMP.x), cy = V(CLB.LAMP.z); for (const [rr, a] of [[46, .5], [34, .35], [20, .5], [9, .7]]) { g.strokeStyle = `rgba(200,190,200,${a * .3})`; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, rr, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(14,12,16,.5)'; g.beginPath(); g.arc(cx, cy, rr + 2.5, 0, TAU); g.stroke(); }
  for (let i = 0; i < 20; i++) { const x = hsh(i, 1) * W_, y = hsh(i, 2) * D_, rr = 50 + hsh(i, 3) * 140, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(16,12,14,.5)'); gr.addColorStop(1, 'rgba(16,12,14,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  texShade(T, [40, 34, 60], .5); return T; }
/* el frente de la barra: cuero oxblood capitoné (rombos con botones), el remate cromado arriba y la chapa de pie abajo */
function clubBarraFrenteCB() { const B = CLB.BAR, w = B.x1 - B.x0, h = -B.top, T = tex(w, h, 1.6), g = T.g, r = mulberry32(2207);
  g.fillStyle = 'rgb(104,40,38)'; g.fillRect(0, 0, w, h);
  const SX = 28, SY = 26; for (let row = 0, y = 14; y < h - 10; y += SY, row++) for (let x = (row % 2) * SX / 2 + 6; x < w; x += SX) {
    const gr = g.createRadialGradient(x - SX * .22, y - SY * .3, 2, x, y, SX * .62); gr.addColorStop(0, 'rgba(190,110,96,.5)'); gr.addColorStop(.55, 'rgba(104,40,38,0)'); gr.addColorStop(1, 'rgba(40,12,14,.45)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - SY / 2); g.lineTo(x + SX / 2, y); g.lineTo(x, y + SY / 2); g.lineTo(x - SX / 2, y); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(40,12,14,.35)'; g.lineWidth = .8; g.stroke(); g.fillStyle = 'rgb(44,16,18)'; g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,220,200,.35)'; g.beginPath(); g.arc(x - .7, y - .7, .8, 0, TAU); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,220,200,${.04 + r() * .06})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, .8); }   // roces
  const cg = g.createLinearGradient(0, 0, 0, 8); cg.addColorStop(0, 'rgb(236,240,246)'); cg.addColorStop(.5, 'rgb(150,156,166)'); cg.addColorStop(.8, 'rgb(220,224,232)'); cg.addColorStop(1, 'rgb(90,94,104)'); g.fillStyle = cg; g.fillRect(0, 0, w, 8);
  const kg = g.createLinearGradient(0, h - 12, 0, h); kg.addColorStop(0, 'rgb(90,94,104)'); kg.addColorStop(.5, 'rgb(150,156,166)'); kg.addColorStop(1, 'rgb(60,62,70)'); g.fillStyle = kg; g.fillRect(0, h - 12, w, 12); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(0,0,0,${.1 + r() * .2})`; g.fillRect(r() * w, h - 12 + r() * 12, 4 + r() * 20, 1); }
  texShade(T, [40, 34, 60], .22); return T; }
/* el tablero de la barra: madera oscura pulida con una franja de brillo; encima, una bandeja de plata con cuatro copas boca abajo
   y un cuenco; todo con una pátina de polvo */
function clubBarraTopCB() { const B = CLB.BAR, w = B.x1 - B.x0, d = B.z1 - B.z0 + 6, T = matWood(w, d, { seed: 2208, c: [56, 34, 26], plank: d, d: 1.4 }), g = T.g, r = mulberry32(2209);
  const sh = g.createLinearGradient(0, 0, 0, d); sh.addColorStop(0, 'rgba(255,240,220,.04)'); sh.addColorStop(.38, 'rgba(255,240,220,.22)'); sh.addColorStop(.5, 'rgba(255,240,220,.06)'); sh.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = sh; g.fillRect(0, 0, w, d);
  const tx = 500, ty = d * .5; g.fillStyle = 'rgb(150,154,160)'; g.beginPath(); g.ellipse(tx, ty, 34, 24, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(196,200,206)'; g.beginPath(); g.ellipse(tx, ty, 30, 20, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.stroke();
  for (const [dx, dy] of [[-16, -6], [-5, 6], [8, -6], [18, 5]]) { g.fillStyle = 'rgb(226,230,236)'; g.beginPath(); g.arc(tx + dx, ty + dy, 6, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,124,130,.6)'; g.beginPath(); g.arc(tx + dx, ty + dy, 3.4, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(tx + dx - 2, ty + dy - 2, 1.4, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(176,142,70)'; g.beginPath(); g.ellipse(650, ty + 4, 14, 10, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(90,70,40)'; g.beginPath(); g.ellipse(650, ty + 4, 10, 6, 0, 0, TAU); g.fill();
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(210,200,190,${.04 + r() * .08})`; g.fillRect(r() * w, r() * d, 1, 1); }
  texShade(T, [40, 34, 60], .25); return T; }
/* el tablero de la mesa redonda: aro de caoba, filete de latón y el tapete verde con su fieltro */
function clubMesaCB() { const R = CLB.MESA.r, S = R * 2 + 4, T = tex(S, S, 1.6), g = T.g, c = S / 2, r = mulberry32(2210);
  const wg = g.createRadialGradient(c - 20, c - 20, R * .6, c, c, R + 2); wg.addColorStop(0, 'rgb(104,62,44)'); wg.addColorStop(1, 'rgb(60,36,26)'); g.fillStyle = wg; g.beginPath(); g.arc(c, c, R + 1, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(255,220,180,.18)'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(c, c, R - 2 - i * .8, r() * TAU, r() * TAU + 1.2); g.stroke(); }
  g.strokeStyle = 'rgb(190,156,80)'; g.lineWidth = 2.2; g.beginPath(); g.arc(c, c, R - 13, 0, TAU); g.stroke();
  const fg = g.createRadialGradient(c, c, 0, c, c, R - 14); fg.addColorStop(0, 'rgb(72,128,78)'); fg.addColorStop(.6, 'rgb(56,108,64)'); fg.addColorStop(1, 'rgb(40,84,50)'); g.fillStyle = fg; g.beginPath(); g.arc(c, c, R - 14, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.arc(c, c, R - 14, 0, TAU); g.clip(); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,50,26' : '120,180,120'},${.06 + r() * .1})`; g.fillRect(r() * S, r() * S, 1, 1); }
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(30,60,36,.35)'; g.lineWidth = .8; const x = c + (r() - .5) * R, y = c + (r() - .5) * R; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 30, y + (r() - .5) * 30); g.stroke(); } g.restore();
  texShade(T, [40, 34, 60], .22); return T; }
function clubPaintCB() { if (CLBX.floor) return;
  CLBX.floor = clubMoquetaCB(CLB.X1 - CLB.X0, CLB.ZB - CLB.ZX); CLBX.ceil = clubTechoCB(); CLBX.back = clubFondoCB(); CLBX.side = clubLadoCB();
  CLBX.barFront = clubBarraFrenteCB(); CLBX.barTop = clubBarraTopCB(); CLBX.mesa = clubMesaCB();
  CLBX.cromo = (() => { const T = tex(120, 8, 2), g = T.g, gr = g.createLinearGradient(0, 0, 0, 8); gr.addColorStop(0, 'rgb(240,244,250)'); gr.addColorStop(.45, 'rgb(140,146,156)'); gr.addColorStop(.7, 'rgb(220,224,232)'); gr.addColorStop(1, 'rgb(70,74,84)'); g.fillStyle = gr; g.fillRect(0, 0, 120, 8); return T; })();
}
/* ---------- piezas (cada cuadro) ---------- */
const anilloCB = (x, y, z, R, n = 20) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [x + Math.cos(a) * R, y, z + Math.sin(a) * R]; });
/* la lámpara verde de la Junta, colgada aquí: se reutiliza juntaLampara llevándole su posición un momento */
function lamparaClubCB(on) { const L0 = JAP.LAMP, Y0 = JAP.Y0; JAP.LAMP = CLB.LAMP; JAP.Y0 = CLB.Y0; try { juntaLampara(on); } finally { JAP.LAMP = L0; JAP.Y0 = Y0; } }
/* taburete de bar: base y columna cromadas, aro reposapiés y asiento de escay rojo */
function tabureteCB(x, z) { const cro = [196, 200, 208], red = [160, 30, 40];
  { const P = poly3(anilloCB(x, -.4, z, 23)); if (P) { ctx.fillStyle = 'rgba(10,8,12,.45)'; ctx.fill(P); } }
  cil3([x, 0, z], [x, -5, z], 19, [150, 154, 160]); { const P = poly3(anilloCB(x, -5, z, 19)); if (P) { ctx.fillStyle = cssc(shc(cro, .08)); ctx.fill(P); } }
  cil3([x, -5, z], [x, -66, z], 3.6, cro, { shine: 1.2 });
  for (let i = 0; i < 12; i++) { const a0 = i / 12 * TAU, a1 = (i + 1) / 12 * TAU; cil3([x + Math.cos(a0) * 15, -26, z + Math.sin(a0) * 15], [x + Math.cos(a1) * 15, -26, z + Math.sin(a1) * 15], 1.3, cro); }
  cil3([x, -66, z], [x, -76, z], 20, red, { shine: .5 }); { const P = poly3(anilloCB(x, -76, z, 20)); if (P) { ctx.fillStyle = cssc(shc(red, .1)); ctx.fill(P); ctx.strokeStyle = cssc(shc(red, .3)); ctx.lineWidth = Math.max(.6, 1.2 * PS(z)); ctx.stroke(P); } } }
/* silla de respaldo alto: patas y asiento de caoba con cuero granate; lado = dónde va el respaldo ('xm', 'xp', 'zp').
   o.pano: el paño blanco doblado en el asiento; o.spot: la fuerza del foco cenital (pinta su charco en el asiento) */
function sillaClubCB(x, z, lado, o = {}) { const W2 = 24, D2 = 22, SY = -44, BH = -152, wood = [46, 26, 22], woodD = [32, 18, 16], cuero = [96, 28, 32];
  { const P = poly3([[x - W2 - 4, -.4, z - D2 - 4], [x + W2 + 4, -.4, z - D2 - 4], [x + W2 + 4, -.4, z + D2 + 4], [x - W2 - 4, -.4, z + D2 + 4]]); if (P) { ctx.fillStyle = 'rgba(10,8,12,.4)'; ctx.fill(P); } }
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) box3({ x0: x + sx * (W2 - 4) - 2.2, x1: x + sx * (W2 - 4) + 2.2, y0: SY + 4, y1: 0, z0: z + sz * (D2 - 4) - 2.2, z1: z + sz * (D2 - 4) + 2.2 }, { front: woodD, left: woodD, right: woodD });
  box3({ x0: x - W2, x1: x + W2, y0: SY - 6, y1: SY + 4, z0: z - D2, z1: z + D2 }, { front: wood, left: woodD, right: woodD, top: cuero });
  if (o.spot > .01) { const P = poly3([[x - W2, SY - 6.3, z - D2], [x + W2, SY - 6.3, z - D2], [x + W2, SY - 6.3, z + D2], [x - W2, SY - 6.3, z + D2]]); if (P) { const c = PJ(x, SY - 6, z), s = PS(z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 40 * s); g.addColorStop(0, `rgba(255,240,214,${.55 * o.spot})`); g.addColorStop(1, 'rgba(255,240,214,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
  if (o.pano) { const px0 = x - 15, px1 = x + 15, pz0 = z - 12, pz1 = z + 12, py = SY - 6;
    box3({ x0: px0, x1: px1, y0: py - 5, y1: py, z0: pz0, z1: pz1 }, { front: [214, 208, 196], left: [200, 194, 184], right: [200, 194, 184], top: [238, 234, 224] });
    box3({ x0: px0 + 3, x1: px1 - 3, y0: py - 8, y1: py - 5, z0: pz0 + 2, z1: pz1 - 3 }, { front: [224, 218, 206], left: [206, 200, 190], right: [206, 200, 190], top: [244, 240, 232] });
    if (CAM.y < py - 8) for (const fx of [x - 5, x + 6]) { const P = poly3([[fx, py - 8.3, pz0 + 3], [fx + 1, py - 8.3, pz0 + 3], [fx + 1, py - 8.3, pz1 - 4], [fx, py - 8.3, pz1 - 4]]); if (P) { ctx.fillStyle = 'rgba(150,144,134,.8)'; ctx.fill(P); } }
    if (o.spot > .01) { const c = PJ(x, py - 8, z), s = PS(z); LGT(c[0], c[1], 36 * s, '255,240,214', .35 * o.spot); } }
  const bx0 = lado === 'xp' ? x + W2 - 6 : x - W2, bx1 = lado === 'xm' ? x - W2 + 6 : x + W2, bz0 = lado === 'zp' ? z + D2 - 6 : z - D2, bz1 = z + D2;
  box3({ x0: bx0, x1: bx1, y0: BH, y1: SY - 6, z0: bz0, z1: bz1 }, { front: lado === 'zp' ? cuero : wood, left: lado === 'xp' ? cuero : wood, right: lado === 'xm' ? cuero : wood, top: shc(wood, .15) });
  /* el remate del respaldo, un poco más ancho */ box3({ x0: bx0 - 1.5, x1: bx1 + 1.5, y0: BH - 4, y1: BH, z0: bz0 - 1.5, z1: bz1 + 1.5 }, { front: shc(wood, .1), left: wood, right: wood, top: shc(wood, .2) }); }
/* la mesa redonda de la Junta: pie, base, canto y tablero con el tapete; el charco de la lámpara encima */
function mesaClubCB(on, L) { const M = CLB.MESA, N = 28, ring = (y, R) => anilloCB(M.x, y, M.z, R, N);
  { const P = poly3(ring(-.4, 62)); if (P) { ctx.fillStyle = 'rgba(8,6,12,.5)'; ctx.fill(P); } }
  cil3([M.x, 0, M.z], [M.x, -7, M.z], 48, [54, 38, 30]); { const P = poly3(ring(-7, 48)); if (P) { ctx.fillStyle = 'rgb(68,48,38)'; ctx.fill(P); } }
  cil3([M.x, -7, M.z], [M.x, M.top + 5, M.z], 11, [74, 50, 38], { shine: .6 }); cil3([M.x, M.top + 5, M.z], [M.x, M.top + 1, M.z], 30, [60, 40, 30]);
  const top = ring(M.top, M.r), bot = ring(M.top + 6, M.r);
  for (let i = 0; i < N; i++) { const j = (i + 1) % N, fx = (top[i][0] + top[j][0]) / 2, fz = (top[i][2] + top[j][2]) / 2, nx = fx - M.x, nz = fz - M.z; if (nx * (CAM.x - fx) + nz * (CAM.z - fz) < 0) continue;
    const P = poly3([top[i], top[j], bot[j], bot[i]]); if (P) { ctx.fillStyle = cssc(shc([80, 50, 36], -.15 + .25 * (nx / M.r))); ctx.fill(P); } }
  ctx.save(); if (clip3(ring(M.top - .2, M.r + 1.5))) hplane(CLBX.mesa, M.x - M.r - 2, M.x + M.r + 2, M.z - M.r - 2, M.z + M.r + 2, M.top - .2); ctx.restore();
  if (on > .02 && CAM.y < M.top) { const P = poly3(ring(M.top - .3, M.r - 2)); if (P) { const c = PJ(L.x, M.top, L.z), s = PS(L.z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 150 * s); g.addColorStop(0, `rgba(255,232,186,${.42 * on})`); g.addColorStop(.6, `rgba(255,232,186,${.14 * on})`); g.addColorStop(1, 'rgba(255,232,186,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } } }
/* el cenicero de pie: base, columna fina y el platillo cromado con la arena, sin una sola colilla */
function ceniceroCB(x, z) { const cro = [190, 194, 202];
  cil3([x, 0, z], [x, -3, z], 13, [140, 144, 150]); { const P = poly3(anilloCB(x, -3, z, 13, 16)); if (P) { ctx.fillStyle = cssc(shc(cro, .05)); ctx.fill(P); } }
  cil3([x, -3, z], [x, -62, z], 1.8, cro, { shine: 1.2 }); cil3([x, -62, z], [x, -66, z], 11, cro, { shine: 1 });
  { const P = poly3(anilloCB(x, -66, z, 11, 16)); if (P) { ctx.fillStyle = cssc(shc(cro, .15)); ctx.fill(P); } const Q = poly3(anilloCB(x, -66.2, z, 7, 14)); if (Q) { ctx.fillStyle = 'rgb(176,168,150)'; ctx.fill(Q); } } }
/* el perchero vacío: tres pies, columna de latón, cuatro ganchos curvos y la bola de arriba */
function percheroCB(x, z) { const lat = [150, 120, 62];
  for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + .5; cil3([x, -2, z], [x + Math.cos(a) * 22, -.5, z + Math.sin(a) * 22], 2, shc(lat, -.2)); }
  cil3([x, -2, z], [x, -176, z], 2.4, lat, { shine: .9 }); cil3([x, -120, z], [x, -124, z], 4, shc(lat, .1));
  for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + .4, dx = Math.cos(a) * 15, dz = Math.sin(a) * 15; cil3([x, -170, z], [x + dx, -166, z + dz], 1.4, lat); cil3([x + dx, -166, z + dz], [x + dx * 1.1, -176, z + dz * 1.1], 1.4, lat); }
  const p = PJ(x, -180, z), s = PS(z); const g = ctx.createRadialGradient(p[0] - 1.2 * s, p[1] - 1.2 * s, 0, p[0], p[1], 4.5 * s); g.addColorStop(0, cssc(shc(lat, .5))); g.addColorStop(1, cssc(shc(lat, -.3))); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 4.5 * s, 0, TAU); ctx.fill(); }
/* la barra: cuerpo con el frente acolchado, el canto cromado, el tablero y el reposapiés de tubo */
function barraClubCB() { const B = CLB.BAR;
  box3({ x0: B.x0, x1: B.x1, y0: B.top, y1: 0, z0: B.z0, z1: B.z1 }, { front: CLBX.barFront, right: [52, 32, 26], left: [52, 32, 26] });
  box3({ x0: B.x0 - 3, x1: B.x1 + 3, y0: B.top - 7, y1: B.top, z0: B.z0 - 4, z1: B.z1 + 2 }, { front: CLBX.cromo, right: [160, 164, 172], left: [160, 164, 172] });
  if (CAM.y < B.top - 7) hplane(CLBX.barTop, B.x0 - 3, B.x1 + 3, B.z0 - 4, B.z1 + 2, B.top - 7.2);
  cil3([B.x0 + 10, -22, B.z0 - 18], [B.x1 - 10, -22, B.z0 - 18], 2.4, [190, 194, 202], { shine: 1.2 }); for (const x of [B.x0 + 40, (B.x0 + B.x1) / 2, B.x1 - 40]) cil3([x, -22, B.z0 - 18], [x, -22, B.z0 + 1], 1.6, [150, 154, 160]); }
/* ---------- el Club entero ---------- */
function drawClubCB(t, o = {}) {
  lightsBegin(); T0(); SOL.on = 0; SOL.win = { x: -1e5, z0: 0, z1: 0, y0: 0, y1: 0 }; SOL.d = null;
  const lamp = o.lamp ?? 1, barra = o.barra ?? 0, silla = o.silla ?? 0, M = CLB.MESA, B = CLB.BOT, D_ = CLB.ZB - CLB.Z0;
  const L = { x: CLB.LAMP.x, y: CLB.LAMP.y + 4, z: CLB.LAMP.z, yf: M.top - .5, r0: 30, rf: 160, col: [255, 226, 170], k: lamp, vol: .5, glow: 200 };
  const L2 = { x: CLB.SPOT.x, y: CLB.Y0 + 8, z: CLB.SPOT.z, yf: -50.5, r0: 9, rf: 60, col: [255, 240, 214], k: silla, vol: .3, glow: 70 };
  /* techo y suelo (con su prolongación hacia la cámara), luego las paredes: el fondo plano y las laterales con vplaneC (sin dientes) */
  hplane(CLBX.ceil, CLB.X0, CLB.X1, CLB.ZX, CLB.ZB, CLB.Y0); hplane(CLBX.floor, CLB.X0, CLB.X1, CLB.ZX, CLB.ZB, 0);
  vplane(CLBX.back, [CLB.X0, CLB.ZB], [CLB.X1, CLB.ZB], CLB.Y0, 0);
  const uX = (CLB.Z0 - CLB.ZX) / D_;
  vplaneC(CLBX.side, [CLB.X0, CLB.ZX], [CLB.X0, CLB.Z0], CLB.Y0, 0, { u0: 1 - uX, u1: 1 }); vplaneC(CLBX.side, [CLB.X0, CLB.Z0], [CLB.X0, CLB.ZB], CLB.Y0, 0);
  vplaneC(CLBX.side, [CLB.X1, CLB.ZB], [CLB.X1, CLB.Z0], CLB.Y0, 0); vplaneC(CLBX.side, [CLB.X1, CLB.Z0], [CLB.X1, CLB.ZX], CLB.Y0, 0, { u0: 0, u1: uX });
  /* la lucecita bajo la botellería: un resplandor en el espejo y las botellas, y su halo */
  if (barra > .02) { const P = poly3([[B.x0, B.y0, CLB.ZB - .5], [B.x1, B.y0, CLB.ZB - .5], [B.x1, B.y1 + 10, CLB.ZB - .5], [B.x0, B.y1 + 10, CLB.ZB - .5]]); if (P) { const a = PJ(0, B.y1, CLB.ZB), b = PJ(0, B.y0, CLB.ZB), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(255,214,160,${.5 * barra})`); g.addColorStop(.5, `rgba(255,214,160,${.14 * barra})`); g.addColorStop(1, 'rgba(255,214,160,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); }
    const c = PJ((B.x0 + B.x1) / 2, B.y1 - 10, CLB.ZB), s = PS(CLB.ZB); LGT(c[0], c[1], 420 * s, '255,210,150', .3 * barra); }
  conoLuz(L); if (silla > .01) conoLuz(L2);
  /* la barra y los taburetes */
  put(CLB.BAR.z0, barraClubCB);
  for (const [x, z] of CLB.TABURETES) put(z, () => tabureteCB(x, z));
  put(CLB.CENICERO.z, () => ceniceroCB(CLB.CENICERO.x, CLB.CENICERO.z)); put(CLB.PERCHERO.z, () => percheroCB(CLB.PERCHERO.x, CLB.PERCHERO.z));
  /* la mesa entra por su borde de delante: la Junta, en su centro, queda detrás del tablero */
  put(M.z - M.r, () => mesaClubCB(lamp, L));
  CLB.SILLAS.forEach(([x, z, lado], i) => put(z - 24, () => sillaClubCB(x, z, lado, i === 3 ? { pano: true, spot: silla } : {})));
  put(CLB.LAMP.z - 1, () => lamparaClubCB(lamp));
  /* el foco cenital de la cuarta silla: un cilindro negro en el techo con la lente encendida */
  put(CLB.SPOT.z - 1, () => { const S = CLB.SPOT; cil3([S.x, CLB.Y0, S.z], [S.x, CLB.Y0 + 14, S.z], 7, [26, 24, 28], { shine: .3 }); const P = poly3(anilloCB(S.x, CLB.Y0 + 14.2, S.z, 6.4, 14)); if (P) { ctx.fillStyle = silla > .05 ? `rgba(255,244,220,${.4 + .6 * silla})` : 'rgb(40,40,44)'; ctx.fill(P); } });
  if (o.items) o.items(put, t);
  /* el polvo: casi invisible en la sombra, brilla dentro del cono (y del foco de la silla) */
  dustPut(dustAmbient(t, { x0: 160, x1: 600, y0: -300, y1: -70, z0: 560, z1: 960 }, 560, 37), { bands: [[0, 700], [700, 2000]], dim: .02, bright: 1, size: 1.2, dcol: [170, 160, 170] });
  flush();
  tint('34,34,60', .46);
  conoVol(L); if (silla > .01) conoVol(L2);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
