/* =====================================================================
   ¡PROTESTO! · LA SALA DE PLENOS DEL AYUNTAMIENTO (decorado nuevo: hecha en tres días por los antiguos villanos, y se nota)
   La cámara no gira, así que la sala tiene dos lados, como un plano y su contraplano:
   · drawSalaPR(t, o): el lado del ESTRADO (la cámara mira desde la galería hacia la jueza). Planta en cm:
       - el estrado alto de la jueza (x −210…210, frente en z 1220, 150 de alto); Fiel de pie detrás, a 100 de altura (z 1330);
       - la mesa del secretario (Severino) a la derecha del estrado (x 300…520, z 1170) y Don Caudal de vitrina en el rincón (x 610, z 1080);
       - el estrado del testigo en el centro (x −70…70, frente en z 880, barandilla a 100; el testigo a 24 de altura en z 930);
       - la mesa de la defensa a la izquierda (x −640…−330, z 690…770) y la de la acusación a la derecha (x 330…640);
       - la barandilla con su portillo en z 520 (el público solo se ve en el contraplano, de cara y entero);
       - tres ventanales altos en la pared izquierda (z 300…500, 650…850, 1000…1200): sol de mañana el primer día, lluvia el segundo
         (o.lluvia 0…1) y el sol que vuelve con el veredicto (o.sol 0…1);
       - al fondo: el escudo de Almagre, la Carta de Almagre enmarcada, el reloj y el cartel SALA DE PLENOS con la ele torcida.
   · drawGaleriaPR(t, o): el lado de la GALERÍA (la cámara mira desde el estrado hacia el público): cuatro filas de bancos
     (z 640, 790, 940, 1090; los de Dúplex, algo grises), la barandilla delante (z 520), la puerta doble del fondo (z 1300), el
     torniquete de Tarifa y los ventanales a la derecha. El público, sentado: el sprite detrás del respaldo.
   o.items(put, t), o.fx(t), o.lamps (0…1), o.publico (fn(put, t) para dibujar público en este lado).
   ===================================================================== */
const SP = { X0: -720, X1: 720, ZF: -800, ZB: 1500, Y0: -560, WINS: [[300, 500], [650, 850], [1000, 1200]], WY: [-470, -140],
  JUEZ: { x0: -210, x1: 210, z0: 1220, z1: 1430, top: -150 }, FIEL: { x: 0, y: 100, z: 1330 }, SEC: { x0: 300, x1: 520, z0: 1170, z1: 1240, top: -82 }, SEV: { x: 410, z: 1290 },
  CAUDAL: { x: 610, z: 1080 }, TEST: { x0: -70, x1: 70, z0: 880, z1: 960, top: -60 }, TESTIGO: { x: 0, y: 24, z: 930 }, TESTIGO_Y: { botones: 46, lina: 46, rosa: 62 }, SILLA_Y: 46,
  DEF: { x0: -640, x1: -330, z0: 690, z1: 770, top: -64 }, FIS: { x0: 330, x1: 640, z0: 690, z1: 770, top: -64 }, TARIMA: 0, BAR: { z: 520, top: -96 },
  TEO: { x: -560, z: 650 }, VAL: { x: -420, z: 644 }, TRI: { x: 470, z: 650 }, CENTRO: { x: -130, z: 600 }, LAMPS: [[-260, 760], [260, 760]], LAMPY: -380 };
/* el lado de la galería (otra caja: z crece hacia la puerta de entrada) */
const GP = { X0: -720, X1: 720, ZF: -400, ZB: 1300, Y0: -560, WINS: [[600, 800], [900, 1100]], WY: [-470, -140], BAR: { z: 520, top: -96 }, FILAS: [640, 790, 940, 1090], DOOR: [-120, 120, -330],
  TORNI: { x: 330, z: 1230 } };
const SPX = {};
/* ---------- pintar (una vez) ---------- */
/* el bisel de un panel levantado (x, y, w, h, b el ancho del bisel): la luz entra por arriba y por la izquierda (los ventanales) */
function salaBiselPR(g, x, y, w, h, b, k = 1) { const Q = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill(); };
  Q([[x, y], [x + w, y], [x + w - b, y + b], [x + b, y + b]], `rgba(255,232,196,${.26 * k})`); Q([[x, y], [x + b, y + b], [x + b, y + h - b], [x, y + h]], `rgba(255,232,196,${.12 * k})`);
  Q([[x, y + h], [x + b, y + h - b], [x + w - b, y + h - b], [x + w, y + h]], `rgba(30,14,6,${.4 * k})`); Q([[x + w, y], [x + w, y + h], [x + w - b, y + h - b], [x + w - b, y + b]], `rgba(30,14,6,${.3 * k})`); }
/* la boiserie (friso de madera de y0 a y0 + h): tablas con su veta, paneles levantados con moldura y bisel, el pasamanos arriba con su sombra,
   el rodapié, los roces de los respaldos y las patadas, y la mugre que sube del suelo. Todo pintado una vez en la textura de la pared */
function salaPanelesPR(g, w, y0, h, c, seed) { const r = mulberry32(seed), Y1 = y0 + h, cap = 10, zb = 14;
  woodGrain(g, 0, y0, w, h, c, r, { gap: 2.2 }); for (let x = 0; x < w; x += 30 + r() * 30) { g.fillStyle = 'rgba(40,20,10,.22)'; g.fillRect(x, y0, 1, h); }
  for (let x = 20; x < w - 60; x += 120) { const px = x, py = y0 + cap + 8, pw = 100, ph = h - cap - zb - 18, cc = shc(c, .05 + (r() - .5) * .1);
    /* la moldura hundida alrededor del panel: sombra arriba e izquierda, luz abajo y derecha */
    g.fillStyle = 'rgba(30,14,6,.55)'; g.fillRect(px - 3, py - 3, pw + 6, 3); g.fillRect(px - 3, py - 3, 3, ph + 6); g.fillStyle = 'rgba(255,226,184,.22)'; g.fillRect(px - 3, py + ph, pw + 6, 2.4); g.fillRect(px + pw, py - 3, 2.4, ph + 5);
    woodGrain(g, px, py, pw, ph, cc, r, { gap: 1.7 }); salaBiselPR(g, px, py, pw, ph, 7);
    /* el brillo de la cera en el campo del panel */ const gr = g.createLinearGradient(px, py, px + pw, py + ph); gr.addColorStop(0, 'rgba(255,236,200,.1)'); gr.addColorStop(.5, 'rgba(255,236,200,0)'); g.fillStyle = gr; g.fillRect(px + 7, py + 7, pw - 14, ph - 14); }
  /* el pasamanos: canto con luz, cara oscura y la sombra que echa sobre el yeso (arriba) y sobre los paneles (abajo) */
  { const gr = g.createLinearGradient(0, y0 - 9, 0, y0); gr.addColorStop(0, 'rgba(60,40,24,0)'); gr.addColorStop(1, 'rgba(60,40,24,.28)'); g.fillStyle = gr; g.fillRect(0, y0 - 9, w, 9); }
  g.fillStyle = cssc(shc(c, -.22)); g.fillRect(0, y0, w, cap); g.fillStyle = cssc(shc(c, .26)); g.fillRect(0, y0, w, 2.4); g.fillStyle = cssc(shc(c, .1)); g.fillRect(0, y0 + 2.4, w, 2); g.fillStyle = 'rgba(30,14,6,.55)'; g.fillRect(0, y0 + cap, w, 3); g.fillStyle = 'rgba(30,14,6,.2)'; g.fillRect(0, y0 + cap + 3, w, 3);
  /* el rodapié, más oscuro, con su canto de luz */ g.fillStyle = cssc(shc(c, -.38)); g.fillRect(0, Y1 - zb, w, zb); g.fillStyle = cssc(shc(c, .05)); g.fillRect(0, Y1 - zb, w, 1.6); g.fillStyle = 'rgba(30,14,6,.4)'; g.fillRect(0, Y1 - zb - 3, w, 3);
  /* roces de los respaldos (a 90 cm del suelo) y patadas en el rodapié; algún golpe claro donde saltó el barniz */
  for (let i = 0; i < w / 7; i++) { const x = r() * w, y = Y1 - 96 + r() * 16, L = 3 + r() * 16, dk = r() < .55; g.strokeStyle = dk ? `rgba(40,20,10,${.12 + r() * .2})` : `rgba(255,236,200,${.12 + r() * .18})`; g.lineWidth = .5 + r() * .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y + (r() - .5) * 2); g.stroke(); }
  for (let i = 0; i < w / 14; i++) { const x = r() * w, y = Y1 - zb - 18 + r() * 22; g.fillStyle = `rgba(30,24,22,${.1 + r() * .22})`; g.beginPath(); g.ellipse(x, y, 3 + r() * 7, .8 + r() * 1.4, (r() - .5) * .3, 0, TAU); g.fill(); }
  for (let i = 0; i < w / 60; i++) { g.fillStyle = 'rgba(214,186,140,.45)'; g.fillRect(r() * w, y0 + r() * 3, 2 + r() * 6, 1.4); }
  { const gr = g.createLinearGradient(0, Y1, 0, Y1 - 40); gr.addColorStop(0, 'rgba(40,26,18,.35)'); gr.addColorStop(1, 'rgba(40,26,18,0)'); g.fillStyle = gr; g.fillRect(0, Y1 - 40, w, 40); } }
/* el yeso de una pared de la sala (hecha en tres días, y se nota): los pases del rodillo, la moldura de colgar cuadros (o.rail), gotas de pintura
   que bajaron de la moldura (o.gotas: x en la textura), la cinta de pintor olvidada (o.cinta: [x, y]), el polvo arriba y las esquinas en sombra */
function salaParedPR(T, seed, o = {}) { const g = T.g, r = mulberry32(seed), Y = y => y - SP.Y0;
  for (let x = 0; x < T.w; x += 18 + r() * 16) { g.fillStyle = `rgba(${r() < .5 ? '255,250,236' : '120,100,80'},${.03 + r() * .03})`; g.fillRect(x, Y(-540), 14 + r() * 10, 380); }
  if (o.rail) { g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(0, Y(-520), T.w, 10); g.fillStyle = 'rgba(255,240,210,.4)'; g.fillRect(0, Y(-510), T.w, 3); }
  for (const x of o.gotas || []) { const L = 14 + r() * 30; g.fillStyle = 'rgba(206,192,166,.8)'; g.fillRect(x, Y(-507), 1.6, L); g.beginPath(); g.ellipse(x + .8, Y(-507) + L, 1.8, 2.4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,100,80,.25)'; g.fillRect(x + 1.6, Y(-507), .6, L); }
  if (o.cinta) { const [x, y] = o.cinta; g.save(); g.translate(x, y); g.rotate(-.06); g.fillStyle = 'rgba(232,214,150,.92)'; g.fillRect(0, 0, 46, 7); g.fillStyle = 'rgba(120,100,60,.3)'; g.fillRect(0, 6, 46, 1.2); g.fillStyle = 'rgba(232,214,150,.9)'; g.beginPath(); g.moveTo(46, 0); g.lineTo(52, 3); g.lineTo(46, 7); g.fill(); g.restore(); }
  texDesgaste(T, { ao: [30, 0, 40, 40], aoA: .32, col: [70, 56, 50], polvo: 40, polvoA: .1, manchas: 3, manchaR: 70, manchaCol: [150, 126, 96], seed: seed + 1 }); }
/* el suelo de tablas (T cubre x0…x0 + T.w, z de zb hacia delante; v = zb − z): las juntas de testa al tresbolillo con sus clavos, el camino gastado
   por donde pasa la gente (sendas: [x0, z0, x1, z1, ancho] en el mundo; el barniz pierde brillo y aclara), los arrastres de las sillas (arcos), las
   manchas de tinta y de café, y la oclusión contra las paredes */
function salaSueloPR(T, o) { const g = T.g, r = mulberry32(o.seed), X = x => x - o.x0, V = z => o.zb - z, pw = o.plank ?? 22;
  for (let y = 0; y < T.h; y += pw) for (let x = -r() * 260; x < T.w; x += 160 + r() * 200) { g.fillStyle = 'rgba(40,22,12,.55)'; g.fillRect(x, y, 1.1, pw); g.fillStyle = 'rgba(255,230,190,.14)'; g.fillRect(x + 1.1, y, .8, pw);
    g.fillStyle = 'rgba(30,20,16,.6)'; for (const dx of [-3, 3]) { g.beginPath(); g.arc(x + dx, y + pw * .3, .9, 0, TAU); g.arc(x + dx, y + pw * .7, .9, 0, TAU); g.fill(); } }
  g.save(); g.lineCap = 'round'; for (const [x0, z0, x1, z1, wd] of o.sendas || []) for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(232,214,180,${.05})`; g.lineWidth = wd * (1 - k * .16); g.beginPath(); g.moveTo(X(x0) + Math.sin(k) * 6, V(z0)); g.lineTo(X(x1) - Math.sin(k) * 6, V(z1)); g.stroke(); } g.restore();
  for (const [x, z] of o.sillas || []) for (let i = 0; i < 14; i++) { const cx = X(x) + (r() - .5) * 50, cy = V(z) + (r() - .5) * 26, R = 10 + r() * 24, a0 = r() * TAU; g.strokeStyle = r() < .6 ? `rgba(240,226,200,${.12 + r() * .14})` : `rgba(40,24,14,${.12 + r() * .14})`; g.lineWidth = .5 + r() * .6; g.beginPath(); g.arc(cx, cy, R, a0, a0 + .3 + r() * .6); g.stroke(); }
  for (const [x, z, rr, c] of o.manchas || []) { const gr = g.createRadialGradient(X(x), V(z), 0, X(x), V(z), rr); gr.addColorStop(0, `rgba(${c},.5)`); gr.addColorStop(.7, `rgba(${c},.3)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(X(x), V(z), rr, rr * .8, r(), 0, TAU); g.fill(); }
  texDesgaste(T, { ao: o.ao || [46, 0, 46, 46], aoA: .4, col: [50, 30, 24], manchas: 8, manchaR: 70, manchaCol: [90, 60, 40], grano: .18, seed: o.seed + 1 }); }
function salaPaintPR() {
  const W_ = SP.X1 - SP.X0, D_ = SP.ZB - SP.ZF, H_ = -SP.Y0, X = x => x - SP.X0, Y = y => y - SP.Y0, WOOD = [120, 74, 42], CAL = [226, 214, 190];
  /* el suelo de tablas recién barnizado: brilla en franjas */
  SPX.floor = matWood(W_, D_, { seed: 2301, c: [150, 96, 54], plank: 22, d: .8 }); { const g = SPX.floor.g; for (let i = 0; i < 9; i++) { const x = 80 + i * 160 + Math.sin(i) * 30, gr = g.createLinearGradient(x - 40, 0, x + 40, 0); gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(.5, 'rgba(255,240,210,.14)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(x - 40, 0, 80, D_); } }
  /* el camino del portillo al estrado y al del testigo, los de las mesas, los arrastres de las sillas, la tinta del secretario y el café de la defensa */
  salaSueloPR(SPX.floor, { seed: 2320, x0: SP.X0, zb: SP.ZB, sendas: [[0, 480, 0, 1210, 120], [-480, 650, -60, 800, 70], [480, 650, 60, 800, 70], [80, 1000, 380, 1290, 60]],
    sillas: [[-560, 820], [-420, 815], [470, 820], [560, 815], [410, 1290], [0, 960]], manchas: [[350, 1150, 7, '20,24,40'], [356, 1140, 3, '20,24,40'], [-470, 820, 9, '90,56,30'], [-140, 590, 14, '70,48,30']] });
  SPX.ceil = matPlaster(W_, D_, { seed: 2302, c: [214, 204, 182], d: .6 }); { const g = SPX.ceil.g; for (let z = 0; z < D_; z += 280) { g.fillStyle = 'rgba(80,60,40,.35)'; g.fillRect(0, z, W_, 18); } }
  /* la pared del fondo: friso de madera hasta 150, cal encima, moldura; el escudo de Almagre y la Carta enmarcada */
  SPX.back = matPlaster(W_, H_, { seed: 2303, c: CAL, d: .9 }); { const g = SPX.back.g; salaPanelesPR(g, W_, Y(-150), 150, WOOD, 31);
    g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(0, Y(-520), W_, 10); g.fillStyle = 'rgba(255,240,210,.4)'; g.fillRect(0, Y(-510), W_, 3);
    /* el escudo: un óvalo granate con el almagre (la tierra roja), la torre del reloj y una gota */
    const ex = X(0), ey = Y(-380); { const gr = g.createRadialGradient(ex + 10, ey + 12, 40, ex + 10, ey + 12, 90); gr.addColorStop(0, 'rgba(60,40,24,.35)'); gr.addColorStop(1, 'rgba(60,40,24,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(ex + 10, ey + 12, 82, 94, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgb(176,140,70)'; g.beginPath(); g.ellipse(ex, ey, 62, 74, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,40,36)'; g.beginPath(); g.ellipse(ex, ey, 54, 66, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(196,96,64)'; g.fillRect(ex - 54, ey + 18, 108, 30); g.fillStyle = 'rgb(236,214,160)'; g.fillRect(ex - 10, ey - 40, 20, 58); g.beginPath(); g.moveTo(ex - 14, ey - 40); g.lineTo(ex, ey - 58); g.lineTo(ex + 14, ey - 40); g.fill();
    g.fillStyle = 'rgb(60,40,30)'; g.beginPath(); g.arc(ex, ey - 26, 6, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,180,230)'; g.beginPath(); g.moveTo(ex + 32, ey - 10); g.bezierCurveTo(ex + 42, ey + 4, ex + 40, ey + 12, ex + 32, ey + 12); g.bezierCurveTo(ex + 24, ey + 12, ex + 22, ey + 4, ex + 32, ey - 10); g.fill();
    g.fillStyle = 'rgb(236,214,160)'; g.font = '700 16px "Playfair Display", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALMAGRE', ex, ey + 33);
    /* el canto dorado del escudo: brillo arriba a la izquierda, sombra abajo */ g.lineWidth = 3; g.strokeStyle = 'rgba(255,240,190,.55)'; g.beginPath(); g.ellipse(ex, ey, 59, 71, 0, PI * .95, PI * 1.6); g.stroke(); g.strokeStyle = 'rgba(90,60,20,.6)'; g.beginPath(); g.ellipse(ex, ey, 59, 71, 0, PI * -.1, PI * .7); g.stroke();
    /* la sombra del cartel SALA DE PLENOS (colgado delante, a 486) */ { const gr = g.createLinearGradient(0, Y(-498), 0, Y(-452)); gr.addColorStop(0, 'rgba(60,40,24,.3)'); gr.addColorStop(1, 'rgba(60,40,24,0)'); g.fillStyle = gr; g.fillRect(ex - 146, Y(-498), 300, 46); }
    /* la Carta de Almagre de 1887, enmarcada, a la izquierda */
    const cx0 = X(-470), cy0 = Y(-430); g.fillStyle = 'rgba(60,40,24,.28)'; g.fillRect(cx0 - 2, cy0 + 2, 182, 218); g.fillStyle = 'rgba(60,40,24,.18)'; g.fillRect(cx0 + 2, cy0 + 6, 182, 218); g.fillStyle = 'rgb(96,58,30)'; g.fillRect(cx0 - 8, cy0 - 8, 176, 216); salaBiselPR(g, cx0 - 8, cy0 - 8, 176, 216, 8, 1.3); g.fillStyle = 'rgb(240,228,196)'; g.fillRect(cx0, cy0, 160, 200);
    g.fillStyle = 'rgb(70,50,40)'; g.font = '700 15px "Playfair Display", Georgia, serif'; g.fillText('CARTA DE ALMAGRE', cx0 + 80, cy0 + 22); g.font = '11px "Playfair Display", Georgia, serif'; g.fillText('MDCCCLXXXVII', cx0 + 80, cy0 + 40);
    for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(70,50,40,.55)'; g.fillRect(cx0 + 16, cy0 + 56 + i * 11, 128 - (i % 4) * 14, 3); } g.fillStyle = 'rgb(160,30,30)'; g.beginPath(); g.arc(cx0 + 124, cy0 + 182, 9, 0, TAU); g.fill();
    /* la mancha de humedad de siempre y algún desconchón (tres días no dan para más) */
    for (const [x, y, r] of [[X(560), Y(-470), 50], [X(-640), Y(-240), 30]]) { const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(150,120,80,.25)'); rg.addColorStop(1, 'rgba(150,120,80,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    salaParedPR(SPX.back, 2330, { cinta: [X(640), Y(-505)], gotas: [X(-250), X(260), X(420)] }); }
  /* la pared izquierda (con los huecos de los ventanales) y la derecha (la puerta del despacho y el retrato de Próspero) */
  SPX.left = matPlaster(D_, H_, { seed: 2304, c: shc(CAL, -.06), d: .8 }); salaPanelesPR(SPX.left.g, D_, -150 - SP.Y0, 150, WOOD, 32); salaParedPR(SPX.left, 2331, { rail: true });
  SPX.right = matPlaster(D_, H_, { seed: 2305, c: shc(CAL, -.04), d: .8 }); { const g = SPX.right.g, Z = z => z - SP.ZF; salaPanelesPR(g, D_, Y(-150), 150, WOOD, 33);
    /* (la pared derecha va de z ZB a ZF: la textura empieza por el fondo) */ const U_ = z => SP.ZB - z;
    g.fillStyle = 'rgba(60,40,24,.3)'; g.fillRect(U_(1424), Y(-326), 160, 326); g.fillStyle = 'rgb(86,52,30)'; g.fillRect(U_(1420), Y(-320), 150, 320); salaBiselPR(g, U_(1420), Y(-320), 150, 320, 5, 1.2); g.fillStyle = 'rgb(110,70,40)'; g.fillRect(U_(1410), Y(-308), 130, 308);
    { const rr = mulberry32(2334); woodGrain(g, U_(1410), Y(-308), 130, 308, [110, 70, 40], rr, { gap: 2 }); for (const [dx, dy, ww, hh] of [[12, 16, 46, 120], [72, 16, 46, 120], [12, 160, 46, 130], [72, 160, 46, 130]]) { g.fillStyle = 'rgba(30,14,6,.4)'; g.fillRect(U_(1410) + dx - 2, Y(-308) + dy - 2, ww + 4, hh + 4); woodGrain(g, U_(1410) + dx, Y(-308) + dy, ww, hh, [118, 76, 44], rr, { gap: 1.7 }); salaBiselPR(g, U_(1410) + dx, Y(-308) + dy, ww, hh, 5); } }
    g.fillStyle = 'rgba(30,20,14,.35)'; g.beginPath(); g.ellipse(U_(1300) + 3, Y(-150) + 3, 6, 6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,170,90)'; g.beginPath(); g.arc(U_(1300), Y(-150), 5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,246,210,.8)'; g.beginPath(); g.arc(U_(1300) - 1.5, Y(-150) - 1.5, 1.6, 0, TAU); g.fill();
    g.fillStyle = 'rgba(40,24,14,.4)'; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; g.fillRect(U_(1300) + Math.cos(a) * (8 + hsh(i, 3) * 14), Y(-150) + Math.sin(a) * (8 + hsh(i, 4) * 14), 1.4, 1.4); }
    g.fillStyle = 'rgb(60,40,30)'; g.font = '13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('DESPACHO', U_(1345), Y(-290));
    /* el retrato de Próspero, de cuerpo entero y con el sombrero de copa */ const px = U_(700), py = Y(-430); g.fillStyle = 'rgba(60,40,24,.3)'; g.fillRect(px - 76, py - 4, 152, 200); g.fillStyle = 'rgb(160,120,50)'; g.fillRect(px - 70, py - 10, 140, 190); salaBiselPR(g, px - 70, py - 10, 140, 190, 9, 1.4); g.fillStyle = 'rgb(54,62,58)'; g.fillRect(px - 60, py, 120, 170);
    g.fillStyle = 'rgb(236,206,120)'; g.beginPath(); g.ellipse(px, py + 100, 32, 44, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(30,26,30)'; g.fillRect(px - 22, py + 22, 44, 40); g.fillRect(px - 32, py + 58, 64, 6);
    g.fillStyle = 'rgb(240,228,200)'; g.font = '700 10px "Playfair Display", serif'; g.fillText('D. PRÓSPERO, ALCALDE', px, py + 162); salaParedPR(SPX.right, 2332, { rail: true }); }
  /* fuera de los ventanales: el cielo y los edificios de la plaza, lejos (un plano a 20 m: 70 m de ancho y 29 de alto; el suelo cae en v = 0,897) */
  for (const [k, sky, roof] of [['outD', [[132, 182, 226], [222, 234, 242]], [168, 104, 78]], ['outL', [[104, 114, 132], [166, 174, 186]], [112, 86, 80]]]) {
    const TW = 3500, TH = 1450, GY = TH * .897, T = tex(TW, TH, .4), g = T.g, gr = g.createLinearGradient(0, 0, 0, GY); gr.addColorStop(0, cssc(sky[0])); gr.addColorStop(1, cssc(sky[1])); g.fillStyle = gr; g.fillRect(0, 0, TW, GY);
    if (k === 'outD') { g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { const x = (i * 397) % TW, y = 120 + (i * 53) % 260; g.beginPath(); g.ellipse(x, y, 90, 22, 0, 0, TAU); g.ellipse(x + 60, y - 12, 60, 20, 0, 0, TAU); g.fill(); } }
    g.fillStyle = cssc(shc(roof, -.35)); g.fillRect(0, GY, TW, TH - GY);
    const r = mulberry32(k === 'outD' ? 7 : 8); for (let x = -40; x < TW; x += 150 + r() * 110) { const w = 150 + r() * 120, h = 220 + r() * 380, c = shc(roof, (r() - .5) * .25), top = GY - h;
      g.fillStyle = cssc(c); g.fillRect(x, top, w, h); g.fillStyle = cssc(shc(c, -.25)); g.beginPath(); g.moveTo(x - 8, top); g.lineTo(x + w / 2, top - 50 - r() * 30); g.lineTo(x + w + 8, top); g.fill();
      g.fillStyle = cssc(shc(c, .12)); g.fillRect(x, top, 5, h);
      g.fillStyle = k === 'outD' ? 'rgba(60,70,90,.55)' : 'rgba(40,46,60,.65)'; for (let wy = top + 30; wy < GY - 40; wy += 54) for (let wx = x + 16; wx < x + w - 24; wx += 34) g.fillRect(wx, wy, 16, 26); }
    SPX[k] = T; }
  /* el frente del estrado de la jueza: paneles de madera oscura y el escudo pequeño */
  /* el frente del estrado: pilastras con estrías, tres paneles levantados con bisel, la moldura bajo el tablero (en sombra), el zócalo con las patadas
     de quien sube y el escudo pequeño con su canto dorado */
  SPX.bench = matWood(420, 150, { seed: 2306, c: [96, 56, 30], plank: 150, d: 1.2 }); { const g = SPX.bench.g, r = mulberry32(2316);
    for (let x = 14; x < 400; x += 136) { g.fillStyle = 'rgba(30,14,6,.55)'; g.fillRect(x - 2, 20, 124, 108); woodGrain(g, x, 22, 120, 104, [108, 64, 34], r, { gap: 1.8 }); salaBiselPR(g, x, 22, 120, 104, 10, 1.1); g.fillStyle = 'rgba(255,226,184,.2)'; g.fillRect(x - 2, 126, 124, 2); }
    for (const x of [0, 134, 270, 406]) { woodGrain(g, x, 8, 14, 124, [118, 72, 40], r, { gap: 1.4 }); g.fillStyle = 'rgba(30,14,6,.35)'; g.fillRect(x + 4, 18, 1.4, 104); g.fillRect(x + 9, 18, 1.4, 104); g.fillStyle = 'rgba(255,226,184,.22)'; g.fillRect(x + 5.4, 18, 1, 104); g.fillRect(x, 8, 1.4, 124); g.fillStyle = 'rgba(30,14,6,.4)'; g.fillRect(x + 12.6, 8, 1.4, 124); }
    g.fillStyle = 'rgba(30,14,6,.75)'; g.fillRect(0, 0, 420, 8); g.fillStyle = 'rgb(122,76,42)'; g.fillRect(0, 8, 420, 6); g.fillStyle = 'rgba(255,226,184,.3)'; g.fillRect(0, 8, 420, 1.4); g.fillStyle = 'rgba(30,14,6,.5)'; g.fillRect(0, 14, 420, 3);
    g.fillStyle = 'rgb(66,38,20)'; g.fillRect(0, 132, 420, 18); g.fillStyle = 'rgba(255,226,184,.22)'; g.fillRect(0, 132, 420, 1.6);
    for (let i = 0; i < 40; i++) { const x = 150 + r() * 120, y = 128 + r() * 20; g.fillStyle = `rgba(20,14,12,${.15 + r() * .25})`; g.beginPath(); g.ellipse(x, y, 3 + r() * 8, 1 + r() * 1.6, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(30,14,6,.4)'; g.beginPath(); g.ellipse(213, 77, 23, 28, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(176,140,70)'; g.beginPath(); g.ellipse(210, 74, 22, 27, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,40,36)'; g.beginPath(); g.ellipse(210, 74, 17, 22, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(255,240,190,.6)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(210, 74, 20, 25, 0, PI, PI * 1.6); g.stroke(); g.fillStyle = 'rgb(236,214,160)'; g.fillRect(207, 60, 6, 18); g.beginPath(); g.moveTo(205, 60); g.lineTo(210, 54); g.lineTo(215, 60); g.fill(); }
  /* los costados del estrado (210 de fondo): dos paneles */
  SPX.benchS = matWood(210, 150, { seed: 2317, c: [86, 50, 28], plank: 150, d: 1 }); { const g = SPX.benchS.g, r = mulberry32(2318); for (const x of [14, 110]) { g.fillStyle = 'rgba(30,14,6,.55)'; g.fillRect(x - 2, 20, 90, 108); woodGrain(g, x, 22, 86, 104, [100, 60, 32], r, { gap: 1.8 }); salaBiselPR(g, x, 22, 86, 104, 9); } g.fillStyle = 'rgba(30,14,6,.75)'; g.fillRect(0, 0, 210, 10); g.fillStyle = 'rgb(62,36,20)'; g.fillRect(0, 132, 210, 18); }
  /* el faldón de las mesas: tres paneles con bisel, el canto del tablero en sombra y las patadas de los zapatos abajo */
  SPX.panel = matWood(320, 100, { seed: 2307, c: [110, 68, 38], plank: 100, d: 1 }); { const g = SPX.panel.g, r = mulberry32(2319); for (let x = 10; x < 300; x += 100) { g.fillStyle = 'rgba(30,14,6,.5)'; g.fillRect(x - 2, 12, 92, 78); woodGrain(g, x, 14, 88, 74, [118, 74, 42], r, { gap: 1.7 }); salaBiselPR(g, x, 14, 88, 74, 7); }
    g.fillStyle = 'rgba(30,14,6,.7)'; g.fillRect(0, 0, 320, 6); g.fillStyle = 'rgb(70,42,22)'; g.fillRect(0, 92, 320, 8); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(20,14,12,${.12 + r() * .2})`; g.beginPath(); g.ellipse(r() * 320, 80 + r() * 18, 3 + r() * 6, 1 + r(), 0, 0, TAU); g.fill(); } }
  /* las cortinas de terciopelo granate, recogidas con su alzapaño (se ponen a los lados de cada ventanal) */
  SPX.cortina = matVelvet(70, 360, { seed: 2321, c: [118, 30, 36], folds: 4 }); { const g = SPX.cortina.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(70, 0); g.lineTo(70, 360); g.lineTo(46, 360); g.quadraticCurveTo(20, 300, 44, 220); g.quadraticCurveTo(64, 160, 54, 0); g.closePath(); g.fill(); g.restore();
    const gr = g.createLinearGradient(0, 0, 60, 0); gr.addColorStop(0, 'rgba(20,0,6,.35)'); gr.addColorStop(.6, 'rgba(255,220,220,.06)'); gr.addColorStop(1, 'rgba(20,0,6,.3)'); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(0, 0, 70, 360); g.restore();
    g.fillStyle = 'rgb(200,160,70)'; g.fillRect(0, 214, 50, 8); g.fillStyle = 'rgba(255,240,190,.6)'; g.fillRect(0, 214, 50, 2); g.fillStyle = 'rgb(200,160,70)'; g.beginPath(); g.ellipse(46, 230, 6, 14, 0, 0, TAU); g.fill(); }
  /* el lado de la galería: la pared de la entrada (puerta doble, el tablón y el reloj) y sus laterales */
  const GW = GP.X1 - GP.X0, GD = GP.ZB - GP.ZF, GX = x => x - GP.X0;
  SPX.gback = matPlaster(GW, H_, { seed: 2310, c: CAL, d: .9 }); { const g = SPX.gback.g; salaPanelesPR(g, GW, Y(-150), 150, WOOD, 41);
    g.fillStyle = 'rgba(90,60,30,.5)'; g.fillRect(0, Y(-520), GW, 10);
    const d0 = GX(GP.DOOR[0]), d1 = GX(GP.DOOR[1]); g.fillStyle = 'rgb(80,46,26)'; g.fillRect(d0 - 14, Y(GP.DOOR[2]) - 14, d1 - d0 + 28, -GP.DOOR[2] + 14); g.fillStyle = 'rgb(118,72,40)'; g.fillRect(d0, Y(GP.DOOR[2]), d1 - d0, -GP.DOOR[2]);
    g.fillStyle = 'rgba(30,14,6,.5)'; g.fillRect((d0 + d1) / 2 - 2, Y(GP.DOOR[2]), 4, -GP.DOOR[2]); for (const xx of [d0 + 20, (d0 + d1) / 2 + 20]) { g.fillStyle = 'rgba(30,14,6,.35)'; g.fillRect(xx, Y(-300), 80, 120); g.fillRect(xx, Y(-150), 80, 120); }
    g.fillStyle = 'rgb(200,170,90)'; g.fillRect((d0 + d1) / 2 - 14, Y(-160), 8, 4); g.fillRect((d0 + d1) / 2 + 6, Y(-160), 8, 4);
    g.fillStyle = 'rgb(240,228,196)'; g.font = '700 18px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SALIDA', (d0 + d1) / 2, Y(-360));
    /* el tablón: ORDEN DEL DÍA */ const bx = GX(-470), by = Y(-400); g.fillStyle = 'rgb(150,110,70)'; g.fillRect(bx - 80, by - 60, 160, 130); g.fillStyle = 'rgb(246,240,224)'; g.fillRect(bx - 60, by - 44, 120, 96); g.fillStyle = 'rgb(60,50,40)'; g.font = '700 13px "Bebas Neue", sans-serif'; g.fillText('ORDEN DEL DÍA', bx, by - 30);
    g.font = '11px "Space Mono", monospace'; g.fillText('1. JUICIO', bx, by - 8); g.fillText('2. MERIENDA', bx, by + 10); g.fillStyle = 'rgb(200,40,40)'; g.beginPath(); g.arc(bx, by - 52, 4, 0, TAU); g.fill(); }
  salaParedPR(SPX.gback, 2335, {});
  SPX.gside = matPlaster(GD, H_, { seed: 2311, c: shc(CAL, -.05), d: .8 }); salaPanelesPR(SPX.gside.g, GD, Y(-150), 150, WOOD, 42); salaParedPR(SPX.gside, 2336, { rail: true });
  SPX.gfloor = matWood(GW, GD, { seed: 2312, c: [150, 96, 54], plank: 22, d: .8 });
  /* la galería: el pasillo central de la puerta a la barandilla, los pasillos entre filas y los tacones del público delante de cada banco */
  salaSueloPR(SPX.gfloor, { seed: 2337, x0: GP.X0, zb: GP.ZB, sendas: [[0, 520, 0, 1300, 150], [330, 1180, 120, 1260, 70]], sillas: GP.FILAS.flatMap(z => [[-460, z - 34], [-230, z - 34], [230, z - 34], [460, z - 34]]), manchas: [[-300, 900, 12, '70,48,30'], [380, 700, 10, '60,50,40']] }); SPX.gceil = matPlaster(GW, GD, { seed: 2313, c: [214, 204, 182], d: .6 });
  for (const [T, k] of [[SPX.back, .12], [SPX.left, .22], [SPX.right, .16], [SPX.floor, .14], [SPX.ceil, .3], [SPX.gback, .14], [SPX.gside, .2], [SPX.gfloor, .14], [SPX.gceil, .3]]) texShade(T, [70, 60, 90], k);
}
/* ---------- utilería de la sala ---------- */
/* una mesa con faldón (las de defensa y acusación, la del secretario): tablero, faldón al frente y los papeles encima */
function mesaPR(M, o = {}) { sombraContacto(M.x0 + 4, M.x1 - 4, M.z0, M.z1, { r: 16, a: .5 }); box3({ x0: M.x0, x1: M.x1, y0: M.top, y1: M.top + 6, z0: M.z0, z1: M.z1 }, { front: [92, 56, 30], top: [130, 84, 46], left: [76, 44, 24], right: [76, 44, 24] });
  { const a = PJ(M.x0, M.top, M.z0), b = PJ(M.x1, M.top, M.z0); if (M.z0 - CAM.z > 14) { ctx.strokeStyle = 'rgba(255,226,184,.35)'; ctx.lineWidth = Math.max(.6 / U, 1.1 * PS(M.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  /* los costados del faldón (si se ven) y la sombra del tablero sobre él */ box3({ x0: M.x0 + 4, x1: M.x1 - 4, y0: M.top + 6, y1: 0, z0: M.z0, z1: M.z1 - 10 }, { left: [70, 42, 22], right: [70, 42, 22] });
  vplane(SPX.panel, [M.x0, M.z0], [M.x1, M.z0], M.top + 6, 0, { u1: Math.min(1, (M.x1 - M.x0) / 320) });
  if (o.papeles !== false) for (let i = 0; i < (o.n ?? 3); i++) { const x = lerp(M.x0 + 40, M.x1 - 40, (i + .5) / (o.n ?? 3)), z = (M.z0 + M.z1) / 2 + (i % 2 ? 6 : -4); const P = poly3([[x - 16, M.top - .4, z + 11], [x + 16, M.top - .4, z + 11], [x + 16, M.top - .4, z - 11], [x - 16, M.top - .4, z - 11]]); if (P) { ctx.fillStyle = 'rgb(240,236,224)'; ctx.fill(P); } }
  if (o.after) o.after(); }
/* el estrado de la jueza: el frente de paneles, el tablero y la tarima de detrás */
function estradoPR(t = 0, on = 0) { const J = SP.JUEZ, C = (pts, T, f) => () => quad3T(T, ...pts, { nu: 3, nv: 2, u0: f ? 1 : 0, u1: f ? 0 : 1 });
  sombraContacto(J.x0 - 6, J.x1 + 6, J.z0 - 6, J.z1, { r: 26, a: .6 });
  box3({ x0: J.x0 - 10, x1: J.x1 + 10, y0: J.top - 10, y1: J.top, z0: J.z0 - 12, z1: J.z1 }, { front: [70, 40, 22], top: [110, 70, 40], left: [60, 34, 18], right: [60, 34, 18] });
  vplane(SPX.bench, [J.x0, J.z0], [J.x1, J.z0], J.top, 0);
  box3({ x0: J.x0, x1: J.x1, y0: J.top, y1: 0, z0: J.z0, z1: J.z1 }, { left: C([[J.x0, J.top, J.z1], [J.x0, J.top, J.z0], [J.x0, 0, J.z0], [J.x0, 0, J.z1]], SPX.benchS), right: C([[J.x1, J.top, J.z0], [J.x1, J.top, J.z1], [J.x1, 0, J.z1], [J.x1, 0, J.z0]], SPX.benchS, true) });
  /* la moldura bajo el vuelo del tablero y el zócalo, con volumen; el canto del tablero recibe la luz */
  box3({ x0: J.x0 - 4, x1: J.x1 + 4, y0: J.top, y1: J.top + 6, z0: J.z0 - 5, z1: J.z0 }, { front: [84, 50, 26], bottom: [50, 28, 14], left: [64, 36, 18], right: [64, 36, 18] });
  box3({ x0: J.x0 - 5, x1: J.x1 + 5, y0: -16, y1: 0, z0: J.z0 - 5, z1: J.z0 }, { front: [62, 36, 18], top: [100, 64, 34], left: [52, 30, 16], right: [52, 30, 16] });
  if (J.z0 - 12 - CAM.z > 14) { const a = PJ(J.x0 - 10, J.top - 10, J.z0 - 12), b = PJ(J.x1 + 10, J.top - 10, J.z0 - 12); ctx.strokeStyle = 'rgba(255,226,184,.4)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(J.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* encima: la pila de expedientes atada con cinta y la lámpara de banquero (pantalla verde) */
  for (let k = 0; k < 4; k++) box3({ x0: J.x0 + 24 + k % 2 * 3, x1: J.x0 + 74 - k % 2 * 2, y0: J.top - 10 - (k + 1) * 4, y1: J.top - 10 - k * 4, z0: J.z0 + 4, z1: J.z0 + 40 }, { front: k % 2 ? [226, 214, 180] : [196, 176, 130], top: [236, 228, 206] });
  { const P = poly3([[J.x0 + 47, J.top - 26.2, J.z0 + 4], [J.x0 + 51, J.top - 26.2, J.z0 + 4], [J.x0 + 51, J.top - 10, J.z0 + 4], [J.x0 + 47, J.top - 10, J.z0 + 4]]); if (P) { ctx.fillStyle = 'rgb(170,40,40)'; ctx.fill(P); } }
  salaBanqueroPR(t, J.x1 - 50, J.top - 10, J.z0 + 26, on); }
/* la lámpara de banquero: pie de latón, varilla y la pantalla de vidrio verde; encendida, la boca brilla y deja su charco en el tablero (y el sobre) */
function salaBanqueroPR(t, x, y, z, on) { if (z - CAM.z < 14) return; const s = PS(z), b = PJ(x, y, z), k = clamp(on) * parpadeo(t, 7, 'bombilla');
  if (k > .02) { const sy = clamp(Math.abs(y - CAM.y) / Math.max(60, z - CAM.z), .08, .9), R = 60 * s; ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], R); g.addColorStop(0, `rgba(255,226,160,${.45 * k})`); g.addColorStop(1, 'rgba(255,226,160,0)'); ctx.translate(b[0], b[1]); ctx.scale(1, sy); ctx.translate(-b[0], -b[1]); ctx.fillStyle = g; ctx.fillRect(b[0] - R, b[1] - R, 2 * R, 2 * R); ctx.restore(); }
  ctx.fillStyle = 'rgb(150,116,56)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 8 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,236,180,.6)'; ctx.fillRect(b[0] - 5 * s, b[1] - 1.6 * s, 4 * s, 1 * s);
  const h = PJ(x, y - 26, z); ctx.strokeStyle = 'rgb(176,140,70)'; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(h[0], h[1]); ctx.stroke();
  const p = PJ(x, y - 30, z); ctx.fillStyle = 'rgb(30,92,62)'; ctx.beginPath(); ctx.moveTo(p[0] - 13 * s, p[1] - 4 * s); ctx.quadraticCurveTo(p[0], p[1] - 10 * s, p[0] + 13 * s, p[1] - 4 * s); ctx.lineTo(p[0] + 16 * s, p[1] + 4 * s); ctx.lineTo(p[0] - 16 * s, p[1] + 4 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(200,255,220,.35)'; ctx.fillRect(p[0] - 9 * s, p[1] - 5.5 * s, 7 * s, 1.4 * s); ctx.fillStyle = k > .02 ? `rgba(255,236,180,${.5 + .5 * k})` : 'rgb(170,160,130)'; ctx.fillRect(p[0] - 15 * s, p[1] + 3 * s, 30 * s, 1.8 * s);
  if (k > .02) LGT(p[0], p[1] + 6 * s, 50 * s / Math.max(1, CAM.zoom * .7), '255,226,160', .3 * k); }
/* el estrado del testigo: barandilla torneada de madera con su pasamanos */
function testigoPR() { const T = SP.TEST; sombraContacto(T.x0 - 6, T.x1 + 6, T.z0 - 4, T.z1, { r: 16, a: .5 }); box3({ x0: T.x0 - 6, x1: T.x1 + 6, y0: T.top - 6, y1: T.top, z0: T.z0 - 4, z1: T.z1 }, { front: [90, 54, 30], top: [128, 82, 44], left: [76, 44, 24], right: [76, 44, 24] });
  for (let x = T.x0; x <= T.x1 + .1; x += 20) cil3([x, T.top, T.z0], [x, -24, T.z0], 3.4, [120, 76, 42]); box3({ x0: T.x0 - 4, x1: T.x1 + 4, y0: -24, y1: 0, z0: T.z0 - 2, z1: T.z1 }, { front: [86, 52, 28], left: [70, 40, 22], right: [70, 40, 22] }); }
/* la barandilla de la galería con su portillo (abre: 0…1) */
function barandillaPR(z, x0, x1, abre = 0, gap = [-60, 60]) { sombraContacto(x0, gap[0], z - 3, z + 3, { r: 10, a: .32 }); sombraContacto(gap[1], x1, z - 3, z + 3, { r: 10, a: .32 }); box3({ x0, x1: gap[0], y0: -100, y1: -94, z0: z - 5, z1: z + 5 }, { front: [110, 70, 38], top: [140, 92, 52] }); box3({ x0: gap[1], x1, y0: -100, y1: -94, z0: z - 5, z1: z + 5 }, { front: [110, 70, 38], top: [140, 92, 52] });
  for (let x = x0; x < x1; x += 24) if (x < gap[0] - 4 || x > gap[1] + 4) cil3([x, -94, z], [x, 0, z], 2.6, [120, 76, 42]);
  /* el portillo: gira sobre su bisagra */ const a = abre * 1.3, hx = gap[0], L = gap[1] - gap[0], ex = hx + Math.cos(a) * L, ez = z + Math.sin(a) * L; const P = poly3([[hx, -90, z], [ex, -90, ez], [ex, -20, ez], [hx, -20, z]]); if (P) { ctx.fillStyle = 'rgb(104,64,34)'; ctx.fill(P); } }
/* el cartel SALA DE PLENOS sobre el estrado, con la ele torcida que se mece un poco */
function cartelSalaPR(t, x, y, z, k = 1) { const s = PS(z) * k, p = PJ(x, y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.fillStyle = 'rgb(70,40,22)'; ctx.fillRect(-150 * s, -22 * s, 300 * s, 44 * s); ctx.fillStyle = 'rgb(200,166,90)'; ctx.fillRect(-146 * s, -18 * s, 292 * s, 36 * s);
  ctx.fillStyle = 'rgb(60,34,20)'; ctx.font = `700 ${26 * s}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const txt = 'SALA DE PLENOS', w = ctx.measureText(txt).width; let xx = -w / 2;
  for (const ch of txt) { const cw = ctx.measureText(ch).width; ctx.save(); ctx.translate(xx + cw / 2, 1 * s); if (ch === 'L') { ctx.rotate(.32 + Math.sin(t * 1.3) * .02); ctx.translate(0, 3 * s); } ctx.fillText(ch, 0, 0); ctx.restore(); xx += cw; } ctx.restore(); }
/* el reloj de pared (h = hora decimal) */
function relojPR(x, y, z, h, k = 1) { const s = PS(z) * k, p = PJ(x, y, z), R = 34 * s; ctx.fillStyle = 'rgb(96,58,30)'; ctx.beginPath(); ctx.arc(p[0], p[1], R + 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,240,224)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(50,40,36)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillRect(p[0] + Math.sin(a) * R * .82 - s, p[1] - Math.cos(a) * R * .82 - s, 2 * s, 2 * s); }
  ctx.strokeStyle = 'rgb(40,30,28)'; ctx.lineCap = 'round'; for (const [a, l, w] of [[(h % 12) / 12 * TAU, .5, 3], [(h % 1) * TAU, .74, 2]]) { ctx.lineWidth = w * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(a) * R * l, p[1] - Math.cos(a) * R * l); ctx.stroke(); } ctx.lineCap = 'butt'; }
/* la lámpara colgante de tulipas (on 0…1): el florón en el techo, la vara, el cubo de latón con cuatro brazos curvos y las tulipas de vidrio
   esmerilado (encendidas, brillan por dentro y por la boca). El charco y el haz los pone drawSalaPR */
function lamparaPR(x, y, z, on, t = 0) { if (z - CAM.z < 14) return; const top = PJ(x, SP.Y0, z), c = PJ(x, y, z), s = PS(z), br = 'rgb(160,124,62)', k = clamp(on);
  ctx.fillStyle = 'rgb(206,196,176)'; ctx.beginPath(); ctx.ellipse(top[0], top[1] + 2 * s, 14 * s, 5 * s, 0, 0, PI); ctx.fill();
  ctx.strokeStyle = 'rgb(70,56,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 10 * s); ctx.stroke();
  ctx.fillStyle = br; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 4 * s, 7 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,190,.5)'; ctx.beginPath(); ctx.ellipse(c[0] - 2.5 * s, c[1] - 7 * s, 2 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = br; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.lineCap = 'round';
  for (const dx of [-56, -20, 20, 56]) { const q = [c[0] + dx * s, c[1] - 2 * s]; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[0] + dx * .6 * s, c[1] + 10 * s, q[0], q[1]); ctx.stroke(); }
  ctx.lineCap = 'butt';
  for (const dx of [-56, -20, 20, 56]) { const q = [c[0] + dx * s, c[1]], gl = ctx.createLinearGradient(q[0] - 10 * s, 0, q[0] + 10 * s, 0);
    if (k > .05) { gl.addColorStop(0, `rgba(240,200,140,${.7 + .3 * k})`); gl.addColorStop(.4, `rgba(255,246,220,${.8 + .2 * k})`); gl.addColorStop(1, `rgba(220,170,110,${.7 + .3 * k})`); } else { gl.addColorStop(0, 'rgb(170,166,156)'); gl.addColorStop(.4, 'rgb(226,222,212)'); gl.addColorStop(1, 'rgb(150,146,138)'); }
    ctx.fillStyle = br; ctx.fillRect(q[0] - 3 * s, q[1] - 2 * s, 6 * s, 4 * s);
    ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(q[0] - 4 * s, q[1] + 1 * s); ctx.bezierCurveTo(q[0] - 6 * s, q[1] + 8 * s, q[0] - 12 * s, q[1] + 12 * s, q[0] - 11 * s, q[1] + 17 * s);
    for (let i = 0; i < 4; i++) { const xa = q[0] - 11 * s + i * 5.5 * s; ctx.quadraticCurveTo(xa + 2.75 * s, q[1] + 19.5 * s, xa + 5.5 * s, q[1] + 17 * s); }
    ctx.bezierCurveTo(q[0] + 12 * s, q[1] + 12 * s, q[0] + 6 * s, q[1] + 8 * s, q[0] + 4 * s, q[1] + 1 * s); ctx.closePath(); ctx.fill();
    if (k > .05) { ctx.fillStyle = `rgba(255,250,230,${.8 * k})`; ctx.beginPath(); ctx.ellipse(q[0], q[1] + 17 * s, 8 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); LGT(q[0], q[1] + 12 * s, 70 * s / Math.max(1, CAM.zoom * .7), '255,220,160', .2 * k); } } }
/* el haz de una lámpara en el aire: un trapecio con degradado (no un cono de foco), muy suave, de la lámpara al suelo */
function salaHazPR(L, a = 1) { const k = (L.k ?? 1) * (L.vol ?? .16) * a; if (k < .004 || L.z - CAM.z < 30) return; const P = poly3([[L.x - 64, L.y, L.z], [L.x + 64, L.y, L.z], [L.x + L.rf * .8, 0, L.z], [L.x - L.rf * .8, 0, L.z]]); if (!P) return;
  const p0 = PJ(L.x, L.y, L.z), p1 = PJ(L.x, 0, L.z), g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); g.addColorStop(0, cssc(L.col, k * .5)); g.addColorStop(.6, cssc(L.col, k * .14)); g.addColorStop(1, cssc(L.col, 0));
  ctx.save(); ctx.fillStyle = g; ctx.fill(P); ctx.restore(); }
/* gotas de lluvia que bajan por los cristales (en el plano de la ventana: x fijo, de z0 a z1) */
function lluviaCristalPR(t, x, z0, z1, y0, y1, k) { if (k < .02) return; for (let i = 0; i < 40; i++) { const z = lerp(z0 + 6, z1 - 6, hsh(i, 1)), sp = .3 + hsh(i, 2) * .5, u = (t * sp + hsh(i, 3)) % 1, y = lerp(y0, y1, u), a = PJ(x, y, z), b = PJ(x, y - 18 - hsh(i, 4) * 26, z);
    ctx.strokeStyle = `rgba(220,232,246,${.35 * k})`; ctx.lineWidth = Math.max(.6 / U, 1.3 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* los ventanales de una pared x = xw (lado: -1 izquierda, 1 derecha): fuera, el cristal, el marco y los parteluces */
function ventanalesPR(t, xw, wins, wy, o) { const out = o.lluvia > .5 ? SPX.outL : SPX.outD, xo = xw + (xw < 0 ? -2000 : 2000);
  /* el fondo, una sola vez, lejos y grande: solo asoma por los huecos (la pared con huecos va después) */ vplane(out, [xo, -2500], [xo, 4500], -2600, 300, { strips: true, n: 12 });
  for (const [z0, z1] of wins) {
    const P = poly3([[xw, wy[0], z0], [xw, wy[0], z1], [xw, wy[1], z1], [xw, wy[1], z0]]); if (P) { ctx.fillStyle = o.lluvia > .5 ? 'rgba(150,164,180,.35)' : 'rgba(220,236,250,.18)'; ctx.fill(P); }
    lluviaCristalPR(t, xw, z0, z1, wy[0], wy[1], o.lluvia);
    holeReveal('x', xw, z0, z1, wy[0], wy[1], xw < 0 ? -24 : 24, [196, 186, 166]);
    for (let k = 1; k < 3; k++) { const z = lerp(z0, z1, k / 3), a = PJ(xw, wy[0], z), b = PJ(xw, wy[1], z); ctx.strokeStyle = 'rgb(236,230,216)'; ctx.lineWidth = Math.max(1, 5 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const y of [lerp(wy[0], wy[1], .33), lerp(wy[0], wy[1], .66)]) { const a = PJ(xw, y, z0), b = PJ(xw, y, z1); ctx.strokeStyle = 'rgb(236,230,216)'; ctx.lineWidth = Math.max(1, 4 * PS((z0 + z1) / 2)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
/* lo que viste un ventanal por dentro (va después de la pared): el alféizar de piedra con su sombra, la barra de latón y las cortinas granates
   recogidas a cada lado; y un reflejo leve en el cristal */
function salaCortinasPR(xw, wins, wy, o = {}) { const sd = xw < 0 ? 1 : -1, xi = xw + sd * 4, yT = wy[0] - 36;
  for (const [z0, z1] of wins) { if (Math.max(z0, z1) + 70 - CAM.z < 20) continue;
    reflejoVidrio([[xw, wy[0], z0], [xw, wy[0], z1], [xw, wy[1], z1], [xw, wy[1], z0]], { nx: sd, nz: 0, sky: o.lluvia > .5 ? [150, 160, 176] : [220, 232, 244], a: .55, band: .4 });
    const xa = Math.min(xw, xw + sd * 14), xb = Math.max(xw, xw + sd * 14); box3({ x0: xa, x1: xb, y0: wy[1], y1: wy[1] + 6, z0: z0 - 10, z1: z1 + 10 }, { top: [214, 206, 188], front: [170, 162, 146], left: [180, 172, 156], right: [180, 172, 156], bottom: [120, 112, 100] });
    cil3([xi + sd * 4, yT, z0 - 70], [xi + sd * 4, yT, z1 + 70], 2.4, [176, 140, 70]); for (const z of [z0 - 72, z1 + 72]) { const p = PJ(xi + sd * 4, yT, z), s = PS(z); ctx.fillStyle = 'rgb(196,160,80)'; ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); }
    quad3T(SPX.cortina, [xi, yT, z0 - 66], [xi, yT, z0 + 6], [xi, wy[1] + 30, z0 + 6], [xi, wy[1] + 30, z0 - 66], { nu: 2, nv: 3 });
    quad3T(SPX.cortina, [xi, yT, z1 + 66], [xi, yT, z1 - 6], [xi, wy[1] + 30, z1 - 6], [xi, wy[1] + 30, z1 + 66], { nu: 2, nv: 3 }); } }
/* los oclusores del sol: parteluces, travesaños y los machones entre ventanales */
function salaOccPR(xw, wins, wy) { const o = [], Q = (za, zb, ya, yb, a = .95) => o.push({ pts: [[xw, ya, za], [xw, ya, zb], [xw, yb, zb], [xw, yb, za]], a });
  wins.forEach(([z0, z1]) => { for (let k = 1; k < 3; k++) { const z = lerp(z0, z1, k / 3); Q(z - 2.5, z + 2.5, wy[0], wy[1], .9); } for (const f of [.33, .66]) { const y = lerp(wy[0], wy[1], f); Q(z0, z1, y - 2, y + 2, .9); } });
  for (let k = 0; k < wins.length - 1; k++) Q(wins[k][1], wins[k + 1][0], wy[0], wy[1]); return o; }
function salaSolPR(xw, wins, wy, o) { const sol = o.sol ?? 1, izq = xw < 0; SOL.win = { x: xw, z0: wins[0][0], z1: wins[wins.length - 1][1], y0: wy[0], y1: wy[1] }; SOL.n = 1; SOL.open = 1; SOL.gapTop = 0; SOL.dyn = []; SOL.ambA = .18; SOL.amb = [90, 80, 120];
  SOL.dir = [izq ? 1 : -1, .55, izq ? .28 : -.28]; SOL.col = [255, 214, 150]; SOL.k = 1.25 * sol; SOL.shaft = .11 * sol; SOL.on = sol > .01 ? 1 : 0; SOL.d = null; solNorm(); }
/* ---------- el lado del estrado ---------- */
function drawSalaPR(t, o = {}) {
  const lamps = o.lamps ?? 1, lluvia = o.lluvia ?? 0, sol = o.sol ?? (lluvia > .5 ? 0 : 1);
  lightsBegin(); T0(); salaSolPR(SP.X0, SP.WINS, SP.WY, { sol });
  const occ = salaOccPR(SP.X0, SP.WINS, SP.WY), L = SP.LAMPS.map(([x, z]) => ({ x, y: SP.LAMPY + 14, z, r0: 10, rf: 260, col: [255, 226, 176], k: lamps * (lluvia > .5 ? 1 : .55), vol: .18, glow: 160 }));
  ventanalesPR(t, SP.X0, SP.WINS, SP.WY, { lluvia });
  hplane(SPX.ceil, SP.X0, SP.X1, SP.ZF, SP.ZB, SP.Y0); hplane(SPX.floor, SP.X0, SP.X1, SP.ZF, SP.ZB, 0);
  solOn({ id: 'floor', t: 'h', y: 0, x0: SP.X0, x1: SP.X1, z0: SP.ZF, z1: SP.ZB, occ });
  for (const l of L) conoLuz(l);
  vplane(SPX.back, [SP.X0, SP.ZB], [SP.X1, SP.ZB], SP.Y0, 0);
  wallHoles(SPX.left, [SP.X0, SP.ZF], [SP.X0, SP.ZB], SP.Y0, 0, SP.WINS.map(([z0, z1]) => [z0 - SP.ZF, z1 - SP.ZF, SP.WY[0], SP.WY[1]]));
  vplane(SPX.right, [SP.X1, SP.ZB], [SP.X1, SP.ZF], SP.Y0, 0); solOn({ id: 'right', t: 'vx', x: SP.X1, z0: SP.ZF, z1: SP.ZB, y0: SP.Y0, y1: 0, occ });
  /* las molduras del techo, el rincón en sombra al pie de cada pared y lo que viste los ventanales */
  cornisa3D([SP.X0, SP.ZB], [SP.X1, SP.ZB], SP.Y0, { h: 14, d: 8, col: [222, 212, 190] }); cornisa3D([SP.X0, SP.ZF], [SP.X0, SP.ZB], SP.Y0, { h: 14, d: 8, col: [214, 204, 182] }); cornisa3D([SP.X1, SP.ZB], [SP.X1, SP.ZF], SP.Y0, { h: 14, d: 8, col: [214, 204, 182] });
  rinconSombra([SP.X0, SP.ZB], [SP.X1, SP.ZB], { h: 22, d: 30, a: .34 }); rinconSombra([SP.X0, Math.max(SP.ZF, CAM.z + 200)], [SP.X0, SP.ZB], { h: 22, d: 30, a: .3 }); rinconSombra([SP.X1, SP.ZB], [SP.X1, Math.max(SP.ZF, CAM.z + 200)], { h: 22, d: 30, a: .3 });
  salaCortinasPR(SP.X0, SP.WINS, SP.WY, { lluvia });
  cartelSalaPR(t, 0, -486, SP.ZB - 2); relojPR(470, -400, SP.ZB - 2, o.hour ?? 10);
  /* los muebles */
  const bank = lamps * (lluvia > .5 ? 1 : .6);
  put(SP.JUEZ.z0 - 1, () => estradoPR(t, bank)); put(SP.SEC.z0, () => mesaPR(SP.SEC, { n: 2, after: () => { salaBanqueroPR(t, SP.SEC.x0 + 34, SP.SEC.top, SP.SEC.z0 + 26, bank); const p = PJ(SP.SEC.x1 - 30, SP.SEC.top - 6, SP.SEC.z0 + 30), s = PS(SP.SEC.z0); ctx.fillStyle = 'rgb(200,170,90)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,40,40)'; ctx.fillRect(p[0] - 2 * s, p[1] - 6 * s, 4 * s, 4 * s); } }));
  put(SP.TEST.z0 - 1, () => testigoPR());
  put(SP.DEF.z0, () => mesaPR(SP.DEF, { n: 3 })); put(SP.FIS.z0, () => mesaPR(SP.FIS, { n: 2, after: () => { if (o.carpeta !== false) { const p = PJ(SP.FIS.x0 + 70, SP.FIS.top - 1, SP.FIS.z0 + 30), s = PS(SP.FIS.z0); ctx.fillStyle = 'rgb(80,86,96)'; ctx.fillRect(p[0] - 22 * s, p[1] - 4 * s, 44 * s, 6 * s); } } }));
  if (SP.BAR.z - CAM.z > 260) put(SP.BAR.z, () => barandillaPR(SP.BAR.z, SP.X0 + 20, SP.X1 - 20, o.portillo ?? 0));
  for (const [x, z] of SP.LAMPS) put(z - 1, () => lamparaPR(x, SP.LAMPY, z, lamps, t));
  if (o.publico) o.publico(put, t);
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: SP.X0 + 40, x1: 400, y0: SP.Y0 + 60, y1: -10, z0: 300, z1: SP.ZB - 40 }, 600, 23), { bands: [[0, 700], [700, 1100], [1100, 3000]], dim: .03, bright: sol, size: 1.3, dcol: [220, 210, 196] });
  flush();
  tint(lluvia > .5 ? '120,130,160' : '250,230,206', lluvia > .5 ? .22 : .08);
  solShafts(SP.ZB, SOL.shaft); for (const l of L) salaHazPR(l);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* ---------- el lado de la galería ---------- */
/* el banco de la galería visto de frente: el respaldo detrás (z + 18…24), el asiento a 42 y un faldón delante */
function bancoRespaldoPR(z, x0, x1, gris = 0) { const c = mixc([120, 76, 42], [150, 150, 150], gris); box3({ x0, x1, y0: -104, y1: -42, z0: z + 18, z1: z + 24 }, { front: shc(c, -.05), top: shc(c, .1) }); }
function bancoPR(z, x0, x1, gris = 0) { const c = mixc([120, 76, 42], [150, 150, 150], gris); sombraContacto(x0 + 4, x1 - 4, z - 20, z + 22, { r: 14, a: .5 });
  /* los costados de pino con el brazo redondeado, de suelo a respaldo */ for (const xs of [x0 - 4, x1]) box3({ x0: xs, x1: xs + 4, y0: -64, y1: 0, z0: z - 24, z1: z + 24 }, { front: shc(c, -.2), top: shc(c, .15), left: shc(c, -.3), right: shc(c, -.3) });
  box3({ x0, x1, y0: -44, y1: -38, z0: z - 22, z1: z + 18 }, { front: shc(c, -.1), top: c });
  box3({ x0: x0 + 6, x1: x1 - 6, y0: -38, y1: 0, z0: z - 18, z1: z + 14 }, { front: shc(c, -.3) }); }
function torniqueteGPR(t, x, z, giro = 0) { box3({ x0: x - 14, x1: x + 14, y0: -100, y1: 0, z0: z - 14, z1: z + 14 }, { front: [150, 150, 160], top: [190, 190, 200], left: [120, 120, 130], right: [120, 120, 130] });
  for (let k = 0; k < 3; k++) { const a = giro + k * TAU / 3, ex = x + Math.cos(a) * 60, ez = z + Math.sin(a) * 30; cil3([x, -80, z], [ex, -80, ez], 2.4, [200, 200, 210]); }
  const p = PJ(x, -112, z - 15), s = PS(z); ctx.fillStyle = 'rgb(250,240,214)'; ctx.fillRect(p[0] - 44 * s, p[1] - 10 * s, 88 * s, 20 * s); ctx.fillStyle = 'rgb(200,40,60)'; ctx.font = `${10 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GRATIS · POR ESTA VEZ', p[0], p[1]); }
function drawGaleriaPR(t, o = {}) {
  const lamps = o.lamps ?? 1, lluvia = o.lluvia ?? 0, sol = o.sol ?? (lluvia > .5 ? 0 : 1);
  lightsBegin(); T0(); salaSolPR(GP.X1, GP.WINS, GP.WY, { sol });
  const occ = salaOccPR(GP.X1, GP.WINS, GP.WY), L = [[-260, 900], [260, 900]].map(([x, z]) => ({ x, y: SP.LAMPY + 14, z, r0: 10, rf: 260, col: [255, 226, 176], k: lamps * (lluvia > .5 ? 1 : .55), vol: .16, glow: 160 }));
  ventanalesPR(t, GP.X1, GP.WINS, GP.WY, { lluvia });
  hplane(SPX.gceil, GP.X0, GP.X1, GP.ZF, GP.ZB, GP.Y0); hplane(SPX.gfloor, GP.X0, GP.X1, GP.ZF, GP.ZB, 0); solOn({ id: 'floor', t: 'h', y: 0, x0: GP.X0, x1: GP.X1, z0: GP.ZF, z1: GP.ZB, occ });
  for (const l of L) conoLuz(l);
  vplane(SPX.gback, [GP.X0, GP.ZB], [GP.X1, GP.ZB], GP.Y0, 0);
  vplane(SPX.gside, [GP.X0, GP.ZF], [GP.X0, GP.ZB], GP.Y0, 0); solOn({ id: 'left', t: 'vx', x: GP.X0, z0: GP.ZF, z1: GP.ZB, y0: GP.Y0, y1: 0, occ });
  wallHoles(SPX.gside, [GP.X1, GP.ZB], [GP.X1, GP.ZF], GP.Y0, 0, GP.WINS.map(([z0, z1]) => [GP.ZB - z1, GP.ZB - z0, GP.WY[0], GP.WY[1]]));
  cornisa3D([GP.X0, GP.ZB], [GP.X1, GP.ZB], GP.Y0, { h: 14, d: 8, col: [222, 212, 190] }); cornisa3D([GP.X0, GP.ZF], [GP.X0, GP.ZB], GP.Y0, { h: 14, d: 8, col: [214, 204, 182] }); cornisa3D([GP.X1, GP.ZB], [GP.X1, GP.ZF], GP.Y0, { h: 14, d: 8, col: [214, 204, 182] });
  rinconSombra([GP.X0, GP.ZB], [GP.X1, GP.ZB], { h: 22, d: 30, a: .34 }); rinconSombra([GP.X0, Math.max(GP.ZF, CAM.z + 200)], [GP.X0, GP.ZB], { h: 22, d: 30, a: .3 }); rinconSombra([GP.X1, GP.ZB], [GP.X1, Math.max(GP.ZF, CAM.z + 200)], { h: 22, d: 30, a: .3 });
  salaCortinasPR(GP.X1, GP.WINS, GP.WY, { lluvia });
  relojPR(-470, -470, GP.ZB - 2, o.hour ?? 10, .8);
  { let nb = 0; GP.FILAS.forEach((z, i) => { for (const [x0, x1] of [[-640, -80], [80, 640]]) { if (o.bancos != null && nb++ >= o.bancos) continue; const gr = i === 1 || (i === 3 && x0 > 0) ? .55 : 0, dy = o.bancoCae && nb === Math.ceil(o.bancos) ? o.bancoCae : 0;
    put(z + 24, () => bancoRespaldoPR(z, x0, x1, gr)); put(z - 20, () => bancoPR(z, x0, x1, gr)); } }); }
  if (o.torniquete !== false) put(GP.TORNI.z + 14, () => torniqueteGPR(t, GP.TORNI.x, GP.TORNI.z, o.giro ?? 0));
  for (const l of L) put(l.z - 1, () => lamparaPR(l.x, SP.LAMPY, l.z, lamps, t));
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: -400, x1: GP.X1 - 40, y0: GP.Y0 + 60, y1: -10, z0: 400, z1: GP.ZB - 40 }, 500, 29), { bands: [[0, 800], [800, 3000]], dim: .03, bright: sol, size: 1.3, dcol: [220, 210, 196] });
  flush();
  tint(lluvia > .5 ? '120,130,160' : '250,230,206', lluvia > .5 ? .22 : .08);
  solShafts(GP.ZB, SOL.shaft); for (const l of L) salaHazPR(l);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* la sillita de madera del testigo (el testigo se sube de pie al asiento, para verse por encima de la barandilla) */
function sillitaPR(x, z, h = SP.SILLA_Y) { const c = [130, 84, 46]; box3({ x0: x - 20, x1: x + 20, y0: -h, y1: -h + 5, z0: z - 16, z1: z + 16 }, { front: shc(c, -.05), top: shc(c, .12), left: shc(c, -.2), right: shc(c, -.2) });
  box3({ x0: x - 20, x1: x + 20, y0: -h - 46, y1: -h, z0: z + 14, z1: z + 18 }, { front: shc(c, -.1), top: shc(c, .1) });
  for (const [dx, dz] of [[-17, -13], [17, -13], [-17, 13], [17, 13]]) box3({ x0: x + dx - 2.5, x1: x + dx + 2.5, y0: -h + 5, y1: 0, z0: z + dz - 2.5, z1: z + dz + 2.5 }, { front: shc(c, -.25), left: shc(c, -.3), right: shc(c, -.3) }); }
