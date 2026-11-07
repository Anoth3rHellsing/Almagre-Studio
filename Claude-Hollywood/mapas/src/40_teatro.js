/* =====================================================================
   MAPAS DE ALMAGRE · EL TEATRO PRINCIPAL (zona compartida entre películas; estreno en «¡Tic, tac, talento!»)
   Un teatro a la italiana entero, en dos vistas, con su caja de efectos de espectáculo.
   VISTA HACIA EL ESCENARIO (drawTeatro) · planta (cm), la cámara mira hacia +z:
     · la sala: suelo de moqueta (y 0) de z −300 a 1160; paredes de damasco en x ±1900; techo pintado en y −1350 con la araña en (0, −1050, 700);
       butacas de terciopelo en 7 filas (z 300…960, cada 110) y dos bloques (x −1500…−180 y 180…1500, pasillo central);
       palcos dorados a los dos lados (dos pisos, y −420 y −760, z 900…1340), con público dentro;
     · el foso de la orquesta: z 1160…1390, fondo en y 60, barandilla de latón; el piano cabe en (−520, z 1290);
     · la mesa del jurado: x −1520…−1120, z 1110 (tres sillas, mirando al escenario de tres cuartos);
     · el escenario: suelo de tablas en y −110 (1,10 m sobre la sala), de z 1400 (proscenio, con candilejas) a z 2700;
       embocadura dorada (hueco x −1000…1000, de y −110 a −910) con el reloj del espectáculo en el escudo (0, −1045)
       y el aplausómetro en el pilar izquierdo; telón de terciopelo en z 1420 (dos hojas) y bambalina con flecos;
       patas negras en z 1650, 1950, 2300; dos varas de focos en y −880 (z 1750 y 2250); pantalla LED de fondo en z 2700.
     · los actores pisan el escenario en y 110 (altura sobre la sala), entre z 1550 y 2450.
   ENTRE BAMBALINAS (drawBastidores), el escenario visto desde el fondo hacia el telón cerrado (otra planta: suelo en y 0):
     el revés del telón en z 1100 (x −1000…1000) con la luz de la sala colándose por debajo; las patas y el peine de cuerdas con sacos (derecha);
     la mesa del regidor con su flexo y las luces de aviso (−1150, z 800); el espejo de camerino con bombillas (−1350, z 500);
     el burro de vestuario (1180, z 620); la mesa de utilería (900, z 900); luces de trabajo azules. La gente pisa y 0 entre z 400 y 1000.
   VISTA HACIA LA SALA (drawPlatea), el contraplano desde el escenario: el público de cara (filas en z 300…1000),
     el anfiteatro (y −470, z 1000…1450), los palcos, la cabina de los cañones y la araña.
   drawTeatro(t, o): o.curtain (0 cerrado … 1 abierto), o.house (luz de sala 0…1), o.wash ({col, k}: luz de escenario),
     o.screen (programa de la pantalla: 'off' 'logo' 'llamas' 'corazon' 'luna' 'estrellas' 'dojo' 'disco' 'ecualizador' 'jardin' 'fiesta'
       o una función (g, w, h, t)), o.clock (segundos que le quedan al número, o null), o.applause (0…1+), o.chase (bombillas que corren),
     o.foot (candilejas 0…1), o.spots ([[x, z, r, col, k]]: manchas de luz en el escenario), o.follow ([x, z, r, k]: el cañón de seguimiento),
     o.movers (k: cabezas móviles), o.fog (humo bajo 0…1), o.haze (bruma 0…1), o.mirror (bola de espejos 0…1), o.lasers (0…1),
     o.piano (estado del piano de la mansión, si está el módulo) , o.audience (true o lista), o.jury(put) , o.ghostLight, o.items(put, t), o.fx(t)
   La caja de efectos (en px o en el mundo, para cualquier película): teBeam, tePool, teFollow, teMovers, teLasers, teMirror, teConfetti,
     teSparks, teFire, teFog, teStreamers, teScreen.
   ===================================================================== */
const TE = { SY: -110, ZS: 1400, ZB: 2700, PX: 1000, PT: -910, HX: 1900, ZBACK: -300, CEIL: -1350, CZ: 1420,
  PIT: { z0: 1160, z1: 1390, y: 60 }, ROWS: [300, 410, 520, 630, 740, 850, 960], JURY: { x0: -1520, x1: -1120, z: 1110 },
  BOX: { x: 1640, z0: 900, z1: 1340, ys: [-420, -760] }, CHAND: { x: 0, y: -1050, z: 700 }, LEGS: [1650, 1950, 2300], TRUSS: [1750, 2250], CLOCK: { x: 0, y: -1045, r: 95 },
  CYC: { x0: -1100, x1: 1100, y0: -1000, y1: -110 } };
const TEX = {};
/* ---------- materiales y sprites (una vez) ---------- */
function teDamask(w, h, seed, base) {
  const T = tex(w, h, .8), g = T.g, r = mulberry32(seed); g.fillStyle = cssc(base); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 80) for (let x = (y / 80 % 2) * 40; x < w; x += 80) { g.fillStyle = cssc(shc(base, .1), .55); g.beginPath(); g.moveTo(x, y - 30); g.quadraticCurveTo(x + 22, y - 6, x, y + 30); g.quadraticCurveTo(x - 22, y - 6, x, y - 30); g.fill(); g.beginPath(); g.ellipse(x, y, 8, 8, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < w * h / 400; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,220,200'},${r() * .08})`; g.fillRect(r() * w, r() * h, 2, 2); }
  g.fillStyle = 'rgba(30,10,10,.5)'; g.fillRect(0, h - 60, w, 60); g.fillStyle = 'rgb(196,150,70)'; g.fillRect(0, h - 64, w, 6); g.fillRect(0, 0, w, 6);   // zócalo y moldura
  return T;
}
/* una moldura dorada pintada en una textura (de x a x + w, alto h): bisel claro arriba, oro en medio, sombra abajo */
function teGoldBand(g, x, y, w, h) { const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgb(250,224,150)'); gr.addColorStop(.45, 'rgb(200,152,70)'); gr.addColorStop(1, 'rgb(120,82,32)'); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, y + 1, w, 1); g.fillStyle = 'rgba(40,20,0,.45)'; g.fillRect(x, y + h - 1.2, w, 1.2); }
/* la pared de la sala: papel de damasco rojo con el motivo en oro viejo (matWallpaper), zócalo de madera con cuarterones, las molduras doradas
   y el desgaste de cien años de estrenos: oclusión en los bordes, roces a la altura de los hombros, mugre abajo y polvo arriba */
function teWallPaint(w, h, seed, base) {
  const T = matWallpaper(w, h, { seed, c: base, ink: [206, 160, 84], motif: 'damasco', cell: 58, roll: 106, a: .5, d: .9 }), g = T.g, r = mulberry32(seed + 3), zh = 90, y0 = h - zh;
  const gz = g.createLinearGradient(0, y0, 0, h); gz.addColorStop(0, 'rgb(84,46,32)'); gz.addColorStop(1, 'rgb(58,30,22)'); g.fillStyle = gz; g.fillRect(0, y0, w, zh);
  for (let x = 0; x < w; x += 160) { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + 12, y0 + 14, 136, 58); g.fillStyle = 'rgb(94,54,38)'; g.fillRect(x + 16, y0 + 18, 128, 50); g.fillStyle = 'rgba(255,220,180,.16)'; g.fillRect(x + 16, y0 + 18, 128, 1.6); g.fillRect(x + 16, y0 + 18, 1.6, 50); g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(x + 16, y0 + 66.5, 128, 1.6); }
  for (let i = 0; i < w * zh / 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,220,180' : '20,10,8'},${r() * .12})`; g.fillRect(r() * w, y0 + r() * zh, 2 + r() * 20, .7); }
  teGoldBand(g, 0, y0 - 8, w, 8); teGoldBand(g, 0, 0, w, 9);
  texDesgaste(T, { seed: seed + 5, ao: [50, 26, 36, 36], aoA: .38, mugre: 46, mugreA: .3, polvo: 70, polvoA: .1, rozaduras: { y: h - 150, h: 34, n: Math.round(w / 9) }, manchas: 6, manchaR: 46, manchaCol: [80, 40, 40], grano: .1 });
  return T;
}
/* la moqueta: tejido con su dibujo de rombos, el pasillo central con cenefa de oro gastado por el medio, el desgaste delante de cada fila
   (donde van los pies) y alguna mancha de refresco */
function teCarpet(w, h) { const T = tex(w, h, .7), g = T.g, r = mulberry32(901); g.fillStyle = 'rgb(118,26,40)'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(${y % 6 ? '255,200,200' : '40,0,10'},.05)`; g.fillRect(0, y, w, 1.2); }
  for (let y = 0; y < h; y += 60) for (let x = 0; x < w; x += 60) { g.strokeStyle = 'rgba(214,160,80,.28)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 30, y + 10); g.lineTo(x + 50, y + 30); g.lineTo(x + 30, y + 50); g.lineTo(x + 10, y + 30); g.closePath(); g.stroke(); g.fillStyle = 'rgba(214,160,80,.22)'; g.beginPath(); g.arc(x + 30, y + 30, 4, 0, TAU); g.fill(); g.fillStyle = 'rgba(214,160,80,.16)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
  const ax0 = w * (1720 / 3800), ax1 = w * (2080 / 3800);   // el pasillo (x −180…180) en un suelo de −1900…1900
  g.fillStyle = 'rgb(96,18,30)'; g.fillRect(ax0, 0, ax1 - ax0, h);   // (las cenefas doradas del pasillo van en vivo, teCenefas: pintadas aquí salen en dientes)
  for (let y = 20; y < h; y += 40) { g.fillStyle = 'rgba(206,160,84,.35)'; g.beginPath(); g.moveTo(w / 2, y - 8); g.lineTo(w / 2 + 8, y); g.lineTo(w / 2, y + 8); g.lineTo(w / 2 - 8, y); g.closePath(); g.fill(); }
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(176,96,96)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .05; g.lineWidth = (ax1 - ax0) * (.8 - k * .12); g.beginPath(); g.moveTo(w / 2, -20); g.lineTo(w / 2, h + 20); g.stroke(); } g.restore();
  const V = z => (1160 - z) / 1460 * h; for (const z of TE.ROWS) { const y = V(z - 38), gr = g.createLinearGradient(0, y - 10, 0, y + 10); gr.addColorStop(0, 'rgba(40,10,14,0)'); gr.addColorStop(.5, 'rgba(40,10,14,.3)'); gr.addColorStop(1, 'rgba(40,10,14,0)'); g.fillStyle = gr; g.fillRect(0, y - 10, w, 20); }
  for (let i = 0; i < w * h / 300; i++) { g.fillStyle = `rgba(0,0,0,${r() * .12})`; g.fillRect(r() * w, r() * h, 2, 2); }
  texDesgaste(T, { seed: 906, ao: [0, 0, 60, 60], aoA: .4, manchas: 10, manchaR: 26, manchaCol: [60, 20, 20], grano: .15 });
  return T; }
/* las tablas del escenario: cada tabla con su veta (woodGrain) y su testa, rozaduras de los ensayos, polvo pisado y las marcas de cinta de colores */
/* las tablas del escenario, a lo ancho (las juntas largas quedan horizontales en pantalla: con la cámara rasante sobre las tablas no salen
   en dientes): cada tabla con su veta (woodGrain), su testa y sus clavos, rozaduras de los ensayos, polvo pisado y las marcas de cinta */
function teBoards(w, h) { const T = tex(w, h, .7), g = T.g, r = mulberry32(902); g.fillStyle = 'rgb(40,26,18)'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 24) { let x = -r() * 300; while (x < w) { const L = 220 + r() * 260, c = shc([118, 82, 52], (r() - .5) * .34), x0 = Math.max(0, x); woodGrain(g, x0, y + 1.4, Math.min(x + L, w) - x0 - 1.4, 22.6, c, r, { gap: 2.4, wave: 1.4, nk: 1 }); g.fillStyle = 'rgba(255,230,200,.16)'; g.fillRect(x0, y + 1.6, L, 1); g.fillStyle = 'rgba(20,10,6,.75)'; g.fillRect(x + L - 1.4, y, 1.6, 24); for (const xx of [x + 6, x + L - 8]) for (const yy of [y + 6, y + 17]) { g.fillStyle = 'rgba(30,20,14,.7)'; g.fillRect(xx, yy, 1.6, 1.6); } x += L; } g.fillStyle = 'rgba(20,10,6,.8)'; g.fillRect(0, y, w, 1.6); }
  for (let i = 0; i < 220; i++) { const x = r() * w, y = r() * h, L = 6 + r() * 40; g.strokeStyle = `rgba(${r() < .5 ? '240,220,190' : '30,18,10'},${.08 + r() * .14})`; g.lineWidth = .5 + r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * L, y + (r() - .5) * L * .4); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = cssc(pick3(r, [[250, 210, 60], [240, 240, 240], [90, 200, 250], [240, 90, 90]]), .75); const x = r() * w, y = r() * h; g.fillRect(x, y, 10, 2.5); if (r() < .4) g.fillRect(x + 4, y - 4, 2.5, 10); }   // marcas de cinta de los ensayos
  texDesgaste(T, { seed: 907, ao: [0, 0, 30, 30], aoA: .3, mugre: 30, mugreA: .25, manchas: 8, manchaR: 40, manchaCol: [40, 30, 24], grano: .12 });
  return T; }
/* el telón: terciopelo de verdad (matVelvet: el pelo cambia de brillo por bandas y lleva sus pliegues) con la pelusa de la tela vieja encima;
   la luz y la sombra de cada pliegue se pintan en cada cuadro */
function teVelvet() { const T = matVelvet(400, 400, { seed: 903, c: [150, 20, 34], folds: 10, d: 1 }), g = T.g, r = mulberry32(904); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,0,10' : '255,120,130'},${r() * .06})`; g.fillRect(r() * 400, r() * 400, 1, 3); } return T; }
/* la embocadura: marco dorado con molduras, columnas, el escudo con el reloj y el hueco recortado */
function teFrame() {
  const S = spr([-1320, -1220, 1320, 8], .45), g = S.g, gold = (y0, y1) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgb(250,214,120)'); gr.addColorStop(.45, 'rgb(196,146,60)'); gr.addColorStop(1, 'rgb(130,90,34)'); return gr; };
  /* pared de alrededor (rojo oscuro) y el marco */
  g.fillStyle = 'rgb(96,20,30)'; g.fillRect(-1320, -1220, 2640, 1228);
  g.fillStyle = gold(-1200, 0); g.fillRect(-1240, -1160, 2480, 1168);
  /* el relieve del marco: tres molduras concéntricas con su bisel (luz arriba y a la izquierda, sombra abajo y a la derecha) */
  const bevel = (x0, y0, x1, y1, bw, k) => { g.fillStyle = `rgba(255,240,200,${.38 * k})`; g.fillRect(x0, y0, x1 - x0, bw); g.fillRect(x0, y0, bw, y1 - y0); g.fillStyle = `rgba(60,30,0,${.42 * k})`; g.fillRect(x0, y1 - bw, x1 - x0, bw); g.fillRect(x1 - bw, y0, bw, y1 - y0); };
  bevel(-1240, -1160, 1240, 8, 10, 1); g.fillStyle = 'rgba(60,30,0,.22)'; g.fillRect(-1190, -1110, 2380, 1100); bevel(-1190, -1110, 1190, -10, 7, .8); g.fillStyle = gold(-1100, -20); g.fillRect(-1170, -1090, 2340, 1070); bevel(-1170, -1090, 1170, -20, 6, .7);
  /* la sombra que el marco echa en la pared de alrededor */
  for (const sx of [-1, 1]) { const gs = g.createLinearGradient(sx * 1240, 0, sx * 1300, 0); gs.addColorStop(0, 'rgba(0,0,0,.5)'); gs.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gs; g.fillRect(sx < 0 ? -1300 : 1240, -1160, 60, 1168); } { const gs = g.createLinearGradient(0, -1160, 0, -1215); gs.addColorStop(0, 'rgba(0,0,0,.45)'); gs.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gs; g.fillRect(-1300, -1215, 2600, 55); }
  /* columnas con estrías (cada estría es un canal con su luz y su sombra), basa y capitel con bisel */
  for (const sx of [-1, 1]) { const x0 = sx < 0 ? -1200 : 1040; const gc = g.createLinearGradient(x0, 0, x0 + 160, 0); gc.addColorStop(0, 'rgb(190,178,152)'); gc.addColorStop(.3, 'rgb(240,232,208)'); gc.addColorStop(.7, 'rgb(226,216,190)'); gc.addColorStop(1, 'rgb(150,136,110)'); g.fillStyle = gc; g.fillRect(x0, -1000, 160, 1000);
    for (let k = 0; k < 6; k++) { const fx = x0 + 18 + k * 24, gf = g.createLinearGradient(fx, 0, fx + 10, 0); gf.addColorStop(0, 'rgba(120,100,70,.7)'); gf.addColorStop(.5, 'rgba(90,76,52,.5)'); gf.addColorStop(1, 'rgba(255,250,236,.45)'); g.fillStyle = gf; g.fillRect(fx, -960, 10, 900); g.fillStyle = 'rgba(120,100,70,.5)'; g.beginPath(); g.ellipse(fx + 5, -960, 5, 4, 0, PI, 0); g.fill(); g.beginPath(); g.ellipse(fx + 5, -60, 5, 4, 0, 0, PI); g.fill(); }
    g.fillStyle = gold(-1060, -980); g.fillRect(x0 - 16, -1060, 192, 70); bevel(x0 - 16, -1060, x0 + 176, -990, 6, .9); g.fillStyle = gold(-60, 0); g.fillRect(x0 - 16, -60, 192, 60); bevel(x0 - 16, -60, x0 + 176, 0, 6, .9);
    for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgb(120,80,30)'; g.lineWidth = 6; g.beginPath(); g.arc(x0 + 40 + k * 40, -1030, 16, 0, PI); g.stroke(); g.strokeStyle = 'rgba(255,240,200,.55)'; g.lineWidth = 2; g.beginPath(); g.arc(x0 + 38 + k * 40, -1033, 15, PI * .1, PI * .9); g.stroke(); } }
  /* friso con hojas de acanto (cada una con su sombra) y las ovas y dardos de la moldura del hueco */
  for (let x = -1000; x < 1000; x += 60) { g.fillStyle = 'rgba(90,56,16,.6)'; g.beginPath(); g.ellipse(x + 33, -956, 22, 10, -.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(250,226,150,.75)'; g.beginPath(); g.ellipse(x + 30, -960, 22, 10, -.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(120,80,30,.55)'; g.beginPath(); g.ellipse(x + 30, -960, 12, 5, -.5, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(120,80,30)'; g.fillRect(-1240, -1166, 2480, 10); g.fillRect(-1010, -925, 2020, 14); g.fillStyle = 'rgba(255,240,200,.4)'; g.fillRect(-1240, -1166, 2480, 2); g.fillRect(-1010, -925, 2020, 2);
  for (let x = -990; x < 990; x += 36) { g.fillStyle = 'rgb(236,200,110)'; g.beginPath(); g.ellipse(x + 18, -900, 11, 8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,50,10,.6)'; g.beginPath(); g.ellipse(x + 18, -898, 7, 5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,250,230,.6)'; g.beginPath(); g.ellipse(x + 15, -903, 3, 2, 0, 0, TAU); g.fill(); }
  for (const sx of [-1, 1]) for (let y = -880; y < -20; y += 36) { const x = sx * 1018; g.fillStyle = 'rgb(236,200,110)'; g.beginPath(); g.ellipse(x, y + 18, 8, 11, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,50,10,.6)'; g.beginPath(); g.ellipse(x, y + 20, 5, 7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,250,230,.6)'; g.beginPath(); g.ellipse(x - 2, y + 14, 2, 3, 0, 0, TAU); g.fill(); }
  /* volutas de acanto en las esquinas altas */
  for (const sx of [-1, 1]) { for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgb(130,86,30)'; g.lineWidth = 7; g.beginPath(); g.arc(sx * (1100 - k * 60), -1090 + k * 14, 34 - k * 8, 0, TAU * .8); g.stroke(); g.strokeStyle = 'rgba(255,240,200,.55)'; g.lineWidth = 2.5; g.beginPath(); g.arc(sx * (1100 - k * 60) - 3, -1093 + k * 14, 33 - k * 8, PI, PI * 1.6); g.stroke(); } }
  /* el escudo con el reloj: lo dibuja teClock encima; aquí la cartela con su sombra y su bisel, y las volutas */
  g.fillStyle = 'rgba(40,20,0,.5)'; g.beginPath(); g.moveTo(-224, -920); g.quadraticCurveTo(-254, -1100, -114, -1160); g.lineTo(126, -1160); g.quadraticCurveTo(266, -1100, 236, -920); g.closePath(); g.fill();
  g.fillStyle = gold(-1200, -900); g.beginPath(); g.moveTo(-230, -930); g.quadraticCurveTo(-260, -1110, -120, -1170); g.lineTo(120, -1170); g.quadraticCurveTo(260, -1110, 230, -930); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,244,210,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-226, -934); g.quadraticCurveTo(-256, -1106, -120, -1164); g.lineTo(120, -1164); g.stroke(); g.strokeStyle = 'rgba(70,40,0,.55)'; g.beginPath(); g.moveTo(120, -1166); g.quadraticCurveTo(256, -1106, 226, -934); g.stroke();
  for (const sx of [-1, 1]) { g.strokeStyle = 'rgb(140,96,40)'; g.lineWidth = 10; g.beginPath(); g.arc(sx * 290, -1000, 50, sx < 0 ? 0 : PI, sx < 0 ? PI * 1.5 : PI * 2.5); g.stroke(); g.beginPath(); g.arc(sx * 330, -1040, 26, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,240,200,.5)'; g.lineWidth = 3; g.beginPath(); g.arc(sx * 330 - 2, -1043, 25, PI, PI * 1.7); g.stroke(); }
  g.fillStyle = 'rgba(40,16,10,.5)'; g.font = '700 46px "Playfair Display", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [s, x] of [['TEATRO', -640], ['PRINCIPAL', 640]]) g.fillText(s, x + 3, -1057);
  g.fillStyle = 'rgb(96,20,30)'; for (const [s, x] of [['TEATRO', -640], ['PRINCIPAL', 640]]) g.fillText(s, x, -1060);
  /* el pan de oro: motas que brillan y el craquelado oscuro de la hoja vieja */
  { const r = mulberry32(905); for (let i = 0; i < 1100; i++) { const x = -1240 + r() * 2480, y = -1160 + r() * 1160; if (x > -1000 && x < 1000 && y > -910) continue; g.fillStyle = r() < .6 ? `rgba(255,248,214,${.2 + r() * .4})` : `rgba(80,40,0,${.15 + r() * .25})`; g.fillRect(x, y, 1.5 + r() * 4, 1 + r() * 2); } }
  /* el hueco */
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(-1000, -910, 2000, 920); g.globalCompositeOperation = 'source-over';
  /* sombra interior del hueco */
  const sh = g.createLinearGradient(0, -910, 0, -860); sh.addColorStop(0, 'rgba(0,0,0,.5)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(-1000, -910, 2000, 50);
  return S;
}
/* el pelo del terciopelo de una butaca (rayitas claras y oscuras) y el ribete dorado */
function teVelvetPile(g, x, y, w, h, r) { for (let i = 0; i < w * h / 9; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,180,190' : '40,0,10'},${r() * .14})`; g.fillRect(x + r() * w, y + r() * h, .8, 2 + r() * 2); } }
/* la butaca de espaldas: respaldo de terciopelo con capitoné y ribete, brazos de madera con cantonera de latón, la placa del número
   y la sombra de contacto en la moqueta (va dentro del sprite: así ninguna butaca flota) */
function teSeatBack() { const S = spr([-40, -104, 40, 9], 2), g = S.g, r = mulberry32(921);
  g.fillStyle = 'rgba(20,8,10,.5)'; g.beginPath(); g.ellipse(0, 2, 38, 7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(20,8,10,.3)'; g.beginPath(); g.ellipse(0, 3, 42, 9, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgb(52,16,20)'; g.beginPath(); g.roundRect(-30, -100, 60, 100, 12); g.fill();
  const gr = g.createLinearGradient(-30, 0, 30, 0); gr.addColorStop(0, 'rgb(146,26,38)'); gr.addColorStop(.42, 'rgb(190,46,58)'); gr.addColorStop(.6, 'rgb(176,40,52)'); gr.addColorStop(1, 'rgb(112,18,30)'); g.fillStyle = gr; g.beginPath(); g.roundRect(-26, -96, 52, 70, 10); g.fill();
  g.save(); g.beginPath(); g.roundRect(-26, -96, 52, 70, 10); g.clip(); teVelvetPile(g, -26, -96, 52, 70, r); const gt = g.createLinearGradient(0, -96, 0, -70); gt.addColorStop(0, 'rgba(255,220,220,.28)'); gt.addColorStop(1, 'rgba(255,220,220,0)'); g.fillStyle = gt; g.fillRect(-26, -96, 52, 26); g.restore();
  for (const [bx, by] of [[-9, -78], [9, -78], [0, -58], [-9, -40], [9, -40]]) { g.fillStyle = 'rgba(40,0,8,.55)'; g.beginPath(); g.arc(bx, by, 2.4, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,200,200,.35)'; g.beginPath(); g.arc(bx - .8, by - .8, 1, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(214,170,80,.8)'; g.lineWidth = 1.4; g.beginPath(); g.roundRect(-26, -96, 52, 70, 10); g.stroke();
  for (const sx of [-1, 1]) { const ax = sx * 31; g.fillStyle = 'rgb(70,42,30)'; g.beginPath(); g.roundRect(ax - 5, -62, 10, 36, 3); g.fill(); g.fillStyle = 'rgba(255,220,180,.25)'; g.fillRect(ax - 5, -62, 10, 2); g.fillStyle = 'rgb(214,170,80)'; g.fillRect(ax - 5, -64, 10, 3); }
  g.fillStyle = 'rgb(196,150,70)'; g.fillRect(-30, -28, 60, 4); g.fillStyle = 'rgba(255,240,200,.5)'; g.fillRect(-30, -28, 60, 1); g.fillStyle = 'rgb(240,220,170)'; g.fillRect(-6, -40, 12, 8); g.fillStyle = 'rgba(60,30,10,.7)'; g.fillRect(-4, -37, 8, 2); return S; }
/* la butaca de cara (la platea): asiento y respaldo de terciopelo con su pelo, brazos de madera y la sombra de contacto */
function teSeatFront() { const S = spr([-40, -100, 40, 9], 2), g = S.g, r = mulberry32(922);
  g.fillStyle = 'rgba(20,8,10,.5)'; g.beginPath(); g.ellipse(0, 2, 38, 7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(20,8,10,.3)'; g.beginPath(); g.ellipse(0, 3, 42, 9, 0, 0, TAU); g.fill();
  const gr = g.createLinearGradient(-30, 0, 30, 0); gr.addColorStop(0, 'rgb(126,22,34)'); gr.addColorStop(.42, 'rgb(182,44,56)'); gr.addColorStop(1, 'rgb(106,16,28)');
  g.fillStyle = gr; g.beginPath(); g.roundRect(-28, -98, 56, 56, 10); g.fill(); g.save(); g.beginPath(); g.roundRect(-28, -98, 56, 56, 10); g.clip(); teVelvetPile(g, -28, -98, 56, 56, r); g.restore(); g.strokeStyle = 'rgba(214,170,80,.7)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(-28, -98, 56, 56, 10); g.stroke();
  const gs = g.createLinearGradient(0, -48, 0, -26); gs.addColorStop(0, 'rgb(176,40,52)'); gs.addColorStop(1, 'rgb(120,22,34)'); g.fillStyle = gs; g.beginPath(); g.roundRect(-30, -48, 60, 22, 6); g.fill(); g.fillStyle = 'rgba(255,220,220,.2)'; g.fillRect(-26, -47, 52, 2);
  g.fillStyle = 'rgb(60,40,30)'; g.fillRect(-32, -60, 6, 60); g.fillRect(26, -60, 6, 60); g.fillStyle = 'rgba(255,220,180,.2)'; g.fillRect(-32, -60, 1.5, 60); g.fillRect(26, -60, 1.5, 60); g.fillStyle = 'rgb(196,150,70)'; g.fillRect(-32, -62, 6, 4); g.fillRect(26, -62, 6, 4); return S; }
/* la araña: eje y aros de latón con cuerpo, brazos curvos, velas de bombilla con su halo y los colgantes de cristal con brillo y arcoíris */
function teChandelier() { const S = spr([-260, -40, 260, 380], .9), g = S.g, r = mulberry32(923);
  const brass = (x0, x1, y, h) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgb(120,86,36)'); gr.addColorStop(.3, 'rgb(240,206,120)'); gr.addColorStop(.6, 'rgb(200,152,70)'); gr.addColorStop(1, 'rgb(110,76,30)'); g.fillStyle = gr; g.fillRect(x0, y, x1 - x0, h); };
  brass(-4, 4, -40, 300); for (const y of [-20, 60, 130, 200, 270]) brass(-9, 9, y, 10);
  for (let tier = 0; tier < 3; tier++) { const ry = 120 + tier * 70, rx = 230 - tier * 60, n = 14 - tier * 3;
    g.strokeStyle = 'rgb(130,92,40)'; g.lineWidth = 8; g.beginPath(); g.ellipse(0, ry + 2, rx, rx * .22, 0, 0, TAU); g.stroke(); g.strokeStyle = 'rgb(230,190,100)'; g.lineWidth = 4; g.beginPath(); g.ellipse(0, ry, rx, rx * .22, 0, PI, TAU); g.stroke(); g.strokeStyle = 'rgb(186,140,62)'; g.beginPath(); g.ellipse(0, ry, rx, rx * .22, 0, 0, PI); g.stroke();
    for (let k = 0; k < n; k++) { const a = k / n * TAU, x = Math.cos(a) * rx, y = ry + Math.sin(a) * rx * .22;
      g.strokeStyle = 'rgb(200,152,70)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, ry - 40); g.quadraticCurveTo(x * .6, ry - 50, x, y - 6); g.stroke();
      for (let d = 0; d < 4; d++) { g.fillStyle = `rgba(226,238,255,${.8 - d * .12})`; g.beginPath(); g.ellipse(x, y + 12 + d * 14, 4, 7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x - 1.4, y + 9 + d * 14, 1.2, 2.4, 0, 0, TAU); g.fill(); if (d === 1) { g.fillStyle = `rgba(${r() < .5 ? '255,180,220' : '160,220,255'},.5)`; g.fillRect(x + 1, y + 24, 2, 4); } }
      const hg = g.createRadialGradient(x, y - 10, 0, x, y - 10, 22); hg.addColorStop(0, 'rgba(255,240,200,.75)'); hg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = hg; g.fillRect(x - 22, y - 32, 44, 44);
      g.fillStyle = 'rgb(240,226,200)'; g.fillRect(x - 2.5, y - 16, 5, 12); g.fillStyle = 'rgb(255,240,196)'; g.beginPath(); g.ellipse(x, y - 20, 4, 6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x - 1, y - 22, 1.6, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgba(226,238,255,.85)'; for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse(0, 320 + k * 8, 10 - k, 14, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(-3, 318, 2, 8, 0, 0, TAU); g.fill(); return S; }
/* el aplique: placa oval de latón con bisel, brazo con cuerpo y dos tulipas de cristal esmerilado encendidas por dentro */
function teSconce() { const S = spr([-30, -70, 30, 10], 2), g = S.g;
  const pg = g.createLinearGradient(-10, -36, 10, 0); pg.addColorStop(0, 'rgb(236,200,120)'); pg.addColorStop(.5, 'rgb(190,142,64)'); pg.addColorStop(1, 'rgb(110,76,30)'); g.fillStyle = pg; g.beginPath(); g.ellipse(0, -16, 9, 18, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,244,210,.5)'; g.lineWidth = 1; g.beginPath(); g.ellipse(-1, -18, 7, 15, 0, PI * .9, PI * 1.8); g.stroke();
  g.strokeStyle = 'rgb(196,150,70)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -16); g.quadraticCurveTo(-26, -8, -20, -26); g.moveTo(0, -16); g.quadraticCurveTo(26, -8, 20, -26); g.stroke(); g.strokeStyle = 'rgba(255,244,210,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-2, -18); g.quadraticCurveTo(-22, -12, -19, -24); g.stroke();
  for (const x of [-20, 20]) { const tg = g.createLinearGradient(x - 8, 0, x + 8, 0); tg.addColorStop(0, 'rgb(240,206,150)'); tg.addColorStop(.4, 'rgb(255,246,220)'); tg.addColorStop(1, 'rgb(226,190,130)'); g.fillStyle = tg; g.beginPath(); g.moveTo(x - 8, -24); g.lineTo(x + 8, -24); g.lineTo(x + 6, -52); g.quadraticCurveTo(x, -56, x - 6, -52); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x - 4, -48, 1.6, 20); g.fillStyle = 'rgb(160,120,50)'; g.fillRect(x - 9, -26, 18, 3); }
  return S; }
function teRing() { const S = spr([-60, -60, 60, 60], 2), g = S.g, gr = g.createRadialGradient(0, 0, 0, 0, 0, 60); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-60, -60, 120, 120); return S; }
/* las siluetas del público (de espaldas, en la vista hacia el escenario): cabezas y hombros variados */
function teHeads() { const out = []; for (let v = 0; v < 8; v++) { const S = spr([-36, -70, 36, 2], 2), g = S.g, r = mulberry32(950 + v); g.fillStyle = 'rgb(16,10,16)';
  const w = 26 + r() * 10, hh = 30 + r() * 26; g.beginPath(); g.roundRect(-w, -hh * .5, w * 2, hh * .5 + 2, 10); g.fill(); g.beginPath(); g.ellipse(0, -hh * .5 - 14, 16 + r() * 8, 16 + r() * 10, 0, 0, TAU); g.fill();
  if (v % 3 === 0) { g.fillRect(-14, -hh * .5 - 46, 28, 22); g.fillRect(-22, -hh * .5 - 26, 44, 5); }   // sombrero
  if (v % 4 === 1) { g.beginPath(); g.moveTo(-6, -hh * .5 - 28); g.lineTo(0, -hh * .5 - 46); g.lineTo(6, -hh * .5 - 28); g.fill(); }   // antena, rabito, coleta…
  out.push(S); } return out; }
function teatroPaint() {
  TEX.wall = teWallPaint(1600, 1400, 911, [124, 26, 38]); TEX.wallS = teWallPaint(1600, 1400, 912, [104, 20, 32]); TEX.carpet = teCarpet(1600, 1400); TEX.boards = teBoards(2800, 1310);
  TEX.ceil = matPlaster(1600, 1600, { seed: 913, c: [214, 190, 150], cracks: 0 }); TEX.velvet = teVelvet(); TEX.frame = teFrame(); TEX.seat = teSeatBack(); TEX.seatF = teSeatFront();
  TEX.chand = teChandelier(); TEX.sconce = teSconce(); TEX.ring = teRing(); TEX.heads = teHeads(); TEX.black = matPlaster(800, 800, { seed: 914, c: [24, 22, 26], cracks: 0 });
  /* los muebles de bastidores: la mesa de utilería de madera vieja y la del regidor de chapa pintada, con su roce y su mugre */
  TEX.mesaU = texDesgaste(matWood(220, 80, { seed: 916, c: [92, 66, 50], plank: 20, scratch: 30, d: 1.2 }), { seed: 917, ao: [6, 10, 8, 8], mugre: 24, rozaduras: { y: 6, h: 14, n: 30 }, grano: .1 });
  TEX.mesaR = texDesgaste(matMetalPanel(240, 100, { seed: 918, c: [58, 56, 66], pw: 80, ph: 50, d: 1.2 }), { seed: 919, ao: [6, 10, 8, 8], mugre: 30, grano: .1 });
  TEX.fog = sprBlur((() => { const S = spr([-200, -80, 200, 80], .5); S.g.fillStyle = 'rgba(255,255,255,.55)'; S.g.beginPath(); S.g.ellipse(0, 0, 170, 56, 0, 0, TAU); S.g.fill(); return S; })(), 8);
  TEX.scr = tex(880, 360, 1.1); TEX.led = teLedMask(); TEX.flight = teFlightTex(); TEX.telonB = teTelonRev();
  /* el techo pintado: un cielo con nubes y un anillo de oro */
  { const g = TEX.ceil.g; const gr = g.createRadialGradient(800, 800, 100, 800, 800, 800); gr.addColorStop(0, 'rgba(140,180,230,.9)'); gr.addColorStop(.6, 'rgba(200,214,236,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1600, 1600);
    g.strokeStyle = 'rgb(196,150,70)'; g.lineWidth = 30; g.beginPath(); g.arc(800, 800, 640, 0, TAU); g.stroke(); g.lineWidth = 8; g.beginPath(); g.arc(800, 800, 560, 0, TAU); g.stroke();
    const r = mulberry32(915); for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(400 + r() * 800, 400 + r() * 800, 60 + r() * 80, 26 + r() * 20, r() * 3, 0, TAU); g.fill(); } }
}
/* ---------- utilidades de proyección para superficies de cara a la cámara (z constante: son rectángulos en pantalla) ---------- */
const teRect = (x0, y0, x1, y1, z) => { const a = PJ(x0, y0, z), b = PJ(x1, y1, z); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };
const teEll = (cx, cz, rx, rz, y, n = 32) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [cx + Math.cos(a) * rx, y, cz + Math.sin(a) * rz]; });
/* ---------- la pantalla LED del fondo: programas ---------- */
function teScreen(t, mode, g, w, h) {
  g.save(); g.fillStyle = '#05060a'; g.fillRect(0, 0, w, h);
  const P = typeof mode === 'function' ? null : mode;
  if (typeof mode === 'function') mode(g, w, h, t);
  else if (P === 'logo' || P === 'fiesta') { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, P === 'fiesta' ? 'rgb(120,20,90)' : 'rgb(30,14,60)'); gr.addColorStop(1, 'rgb(10,6,20)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + t * .2; g.strokeStyle = `rgba(255,214,120,${.08 + .06 * Math.sin(t * 3 + i)})`; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h * .55); g.lineTo(w / 2 + Math.cos(a) * w, h * .55 + Math.sin(a) * w); g.stroke(); }
    teBulbText(g, '¡TIC, TAC,', w / 2, h * .33, 46, t); teBulbText(g, 'TALENTO!', w / 2, h * .66, 58, t + .5); }
  else if (P === 'llamas') { for (let i = 0; i < 70; i++) { const x = (i / 70) * w, ph = (t * 1.6 + hsh(i, 1)) % 1, y = h - ph * h * (.6 + hsh(i, 2) * .5), r = 40 * (1 - ph) + 10; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,230,140,${.8 * (1 - ph)})`); gr.addColorStop(.5, `rgba(255,120,30,${.5 * (1 - ph)})`); gr.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
  else if (P === 'corazon' || P === 'taza') { g.fillStyle = 'rgb(40,24,18)'; g.fillRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = h * .42; g.fillStyle = 'rgb(240,236,226)'; g.beginPath(); g.arc(cx, cy, R * 1.12, 0, TAU); g.fill(); g.fillStyle = 'rgb(176,112,60)'; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
    const k = typeof g.heartK === 'number' ? g.heartK : 1; if (P === 'corazon') { g.fillStyle = 'rgb(250,244,230)'; g.save(); g.translate(cx, cy + R * .05); g.scale(k, k); g.beginPath(); g.moveTo(0, R * .55); g.bezierCurveTo(-R * .9, -R * .05, -R * .45, -R * .7, 0, -R * .25); g.bezierCurveTo(R * .45, -R * .7, R * .9, -R * .05, 0, R * .55); g.fill(); g.restore(); } }
  else if (P === 'luna' || P === 'estrellas') { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(10,14,40)'); gr.addColorStop(1, 'rgb(40,50,100)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,240,${.3 + .6 * Math.abs(Math.sin(t * (1 + hsh(i, 3)) + i))})`; g.fillRect(hsh(i, 1) * w, hsh(i, 2) * h, 2, 2); }
    if (P === 'luna') { g.fillStyle = 'rgb(240,236,214)'; g.beginPath(); g.arc(w * .72, h * .3, h * .16, 0, TAU); g.fill(); g.fillStyle = 'rgba(160,160,170,.4)'; g.beginPath(); g.arc(w * .69, h * .27, h * .04, 0, TAU); g.fill();
      g.fillStyle = 'rgb(20,22,44)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 20) g.lineTo(x, h * .82 - Math.sin(x * .02) * 20 - (Math.abs(x - w * .3) < 60 ? 80 : 0)); g.lineTo(w, h); g.fill(); g.fillRect(w * .3 - 20, h * .56, 40, h * .3); g.beginPath(); g.moveTo(w * .3 - 30, h * .56); g.lineTo(w * .3, h * .46); g.lineTo(w * .3 + 30, h * .56); g.fill(); } }
  else if (P === 'dojo') { g.fillStyle = 'rgb(250,236,200)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(230,80,60,.85)' : 'rgba(250,236,200,0)'; g.beginPath(); g.moveTo(w / 2, h * .72); const a0 = PI + i / 16 * PI, a1 = PI + (i + 1) / 16 * PI; g.lineTo(w / 2 + Math.cos(a0) * w, h * .72 + Math.sin(a0) * w); g.lineTo(w / 2 + Math.cos(a1) * w, h * .72 + Math.sin(a1) * w); g.fill(); }
    g.fillStyle = 'rgb(220,40,40)'; g.beginPath(); g.arc(w / 2, h * .72, h * .26, 0, TAU); g.fill(); g.fillStyle = 'rgb(30,24,28)'; g.font = `${h * .2}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('CUAC-FU', w / 2, h * .2); }
  else if (P === 'disco' || P === 'ecualizador') { const cols = 22, rows = 9, cw = w / cols, ch = h / rows;
    for (let c = 0; c < cols; c++) { const lvl = P === 'ecualizador' ? Math.floor(rows * (.3 + .6 * Math.abs(Math.sin(t * (3 + hsh(c, 1) * 4) + c * .7)) * (.6 + .4 * Math.sin(t * 2.2)))) : 0;
      for (let rr = 0; rr < rows; rr++) { const on = P === 'disco' ? ((c + rr + Math.floor(t * 4)) % 4 === 0 || (c * 7 + rr * 3 + Math.floor(t * 2)) % 11 === 0) : rows - 1 - rr < lvl;
        g.fillStyle = on ? `hsl(${P === 'disco' ? (c * 20 + t * 60) % 360 : 300 - (rows - rr) * 26},90%,${55 + 10 * Math.sin(t * 5 + c)}%)` : 'rgba(255,255,255,.04)'; g.fillRect(c * cw + 2, rr * ch + 2, cw - 4, ch - 4); } }
    if (P === 'ecualizador') { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, h * .36, w, h * .28); g.fillStyle = 'rgb(255,150,200)'; g.font = `${h * .2}px "Pacifico", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Medialuna 88.8', w / 2, h * .5); } }
  else if (P === 'jardin') { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(250,200,170)'); gr.addColorStop(.6, 'rgb(250,236,200)'); gr.addColorStop(1, 'rgb(150,200,140)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,240,180,.8)'; g.beginPath(); g.arc(w * .5, h * .62, h * .2, 0, TAU); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = cssc(mixc([90, 160, 90], [60, 120, 70], hsh(i, 1))); g.beginPath(); g.ellipse((i + .5) * w / 9, h, w / 9, h * (.2 + hsh(i, 2) * .25), 0, PI, 0); g.fill(); } }
  else if (P === 'reloj') { teClockFace(g, w / 2, h / 2, h * .42, typeof g.clockS === 'number' ? g.clockS : 60, t); }
  /* la trama de LEDs y el brillo */
  g.fillStyle = 'rgba(0,0,0,.28)'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
  g.restore();
}
/* texto de bombillas (para la pantalla y los carteles): letras con puntos que se encienden por turnos */
function teBulbText(g, s, x, y, size, t) { g.save(); g.font = `${size * 1.6}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,190,90,.25)'; g.fillText(s, x, y);
  g.lineWidth = size * .14; g.strokeStyle = 'rgb(255,214,120)'; g.strokeText(s, x, y); g.fillStyle = 'rgb(255,240,200)'; g.fillText(s, x, y);
  const wTot = g.measureText(s).width; for (let i = 0; i < 26; i++) { const on = (i + Math.floor(t * 8)) % 3 === 0; g.fillStyle = on ? 'rgb(255,250,220)' : 'rgba(255,190,90,.5)'; g.beginPath(); g.arc(x - wTot / 2 + i / 25 * wTot, y - size * 1.05, size * .07, 0, TAU); g.arc(x - wTot / 2 + i / 25 * wTot, y + size * 1.05, size * .07, 0, TAU); g.fill(); }
  g.restore(); }
/* la esfera del reloj del espectáculo (en px de un lienzo): números, minutero rojo y el arco que se vacía */
function teClockFace(g, cx, cy, R, s, t) {
  g.save(); g.fillStyle = 'rgb(250,246,232)'; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.lineWidth = R * .08; g.strokeStyle = 'rgb(160,110,40)'; g.stroke();
  const left = clamp(s / 60); g.strokeStyle = left > .25 ? 'rgba(80,170,90,.9)' : 'rgba(220,60,50,.95)'; g.lineWidth = R * .14; g.beginPath(); g.arc(cx, cy, R * .8, -PI / 2, -PI / 2 + left * TAU); g.stroke();
  g.fillStyle = 'rgb(40,30,30)'; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.arc(cx + Math.sin(a) * R * .92, cy - Math.cos(a) * R * .92, R * .035, 0, TAU); g.fill(); }
  g.font = `700 ${R * .42}px "Space Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(Math.max(0, Math.ceil(s))).padStart(2, '0'), cx, cy + R * .05);
  const a = (1 - left) * TAU; g.strokeStyle = 'rgb(200,40,40)'; g.lineWidth = R * .05; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * R * .74, cy - Math.cos(a) * R * .74); g.stroke();
  g.fillStyle = 'rgb(200,40,40)'; g.beginPath(); g.arc(cx, cy, R * .07, 0, TAU); g.fill(); g.restore();
}
/* =========================== LA CAJA DE EFECTOS =========================== */
/* haz de luz volumétrico de A a B (mundo), ancho w0 en el foco y w1 en el destino (cm); polvo dentro y, si o.pool, la mancha en el suelo */
function teBeam(t, A, B, col, a, o = {}) {
  /* si el foco está detrás de la cámara (la cabina vista desde la platea), el haz empieza 300u delante de ella, con su ancho y su brillo de ese punto: si no, cubre la pantalla de leche */
  if (a < .01) return; let P = A, uc = 0; if (A[2] - CAM.z < 300) { uc = (300 + CAM.z - A[2]) / (B[2] - A[2]); if (uc >= 1) return; P = [lerp(A[0], B[0], uc), lerp(A[1], B[1], uc), lerp(A[2], B[2], uc)]; }
  const p = toPx(PJ(...P)), q = toPx(PJ(...B)), w0 = lerp(o.w0 ?? 14, o.w1 ?? 120, uc) * PS(P[2]) * U, w1 = (o.w1 ?? 120) * PS(B[2]) * U, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, `rgba(${col},${(uc ? 0 : .5) * a})`); g.addColorStop(.25, `rgba(${col},${.22 * a})`); g.addColorStop(1, `rgba(${col},${.08 * a})`); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(p[0] + nx * w0, p[1] + ny * w0); ctx.lineTo(q[0] + nx * w1, q[1] + ny * w1); ctx.lineTo(q[0] - nx * w1, q[1] - ny * w1); ctx.lineTo(p[0] - nx * w0, p[1] - ny * w0); ctx.closePath(); ctx.fill();
  /* el núcleo, más estrecho y brillante */
  ctx.fillStyle = `rgba(${col},${.12 * a})`; ctx.beginPath(); ctx.moveTo(p[0] + nx * w0 * .4, p[1] + ny * w0 * .4); ctx.lineTo(q[0] + nx * w1 * .35, q[1] + ny * w1 * .35); ctx.lineTo(q[0] - nx * w1 * .35, q[1] - ny * w1 * .35); ctx.lineTo(p[0] - nx * w0 * .4, p[1] - ny * w0 * .4); ctx.closePath(); ctx.fill();
  /* polvo que flota dentro del haz */
  if (o.dust !== false) for (let i = 0; i < 14; i++) { const u = (hsh(i, 1) + t * .03 * (1 + hsh(i, 2))) % 1, side = (hsh(i, 3) - .5) * 1.6, ww = lerp(w0, w1, u), x = p[0] + dx * u + nx * ww * side + Math.sin(t + i) * 2, y = p[1] + dy * u + ny * ww * side; ctx.fillStyle = `rgba(${col},${.5 * a * Math.sin(u * PI)})`; ctx.fillRect(x, y, 1.6 * U, 1.6 * U); }
  /* el foco: un punto blanco y su destello */
  if (!uc) { const r = Math.max(3, w0 * 1.6); const fg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 3); fg.addColorStop(0, `rgba(255,255,255,${.9 * a})`); fg.addColorStop(.3, `rgba(${col},${.5 * a})`); fg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = fg; ctx.fillRect(p[0] - r * 3, p[1] - r * 3, r * 6, r * 6); }
  ctx.restore(); T0();
  if (o.pool) tePool(B[0], B[2], o.pool, col, a * .9, B[1]);
}
/* mancha de luz en el suelo (y), con borde suave: tres elipses superpuestas en «lighter»; abre también la oscuridad de la sala */
function tePool(x, z, r, col, a, y = TE.SY) {
  if (a < .01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [k, al] of [[1.25, .12], [1, .16], [.7, .2]]) { const P = poly3(teEll(x, z, r * k, r * k * .55, y - .5, 28)); if (P) { ctx.fillStyle = `rgba(${col},${al * a})`; ctx.fill(P); } }
  ctx.restore(); const c = PJ(x, y, z); teHole(c[0], c[1], r * 1.6 * PS(z), a);
}
/* el cañón de seguimiento: desde la cabina del fondo de la sala hasta el artista (x, z, radio r) */
function teFollow(t, x, z, r, a, col = '255,250,236', y = TE.SY) { teBeam(t, [0, -900, -260], [x, y - 60, z], col, a * .8, { w0: 10, w1: r * .9, dust: true }); tePool(x, z, r, col, a, y); }
/* las cabezas móviles de la vara delantera: pan/tilt en función del tiempo; mode = 'barrido' | 'abanico' | 'centro' | 'publico' */
function teMovers(t, k, mode = 'barrido', cols = ['255,90,160', '90,200,255', '255,220,90', '150,255,140', '200,120,255', '255,140,60']) {
  if (k < .01) return; const n = 6;
  for (let i = 0; i < n; i++) { const x0 = -900 + i * 360, A = [x0, -860, TE.TRUSS[0]], ph = t * 1.3 + i * .9; let tx, tz, ty = TE.SY;
    if (mode === 'abanico') { tx = x0 * 1.6 + Math.sin(ph) * 200; tz = 1500; } else if (mode === 'centro') { tx = Math.sin(ph * .5) * 80; tz = 2000; } else if (mode === 'publico') { tx = x0 * 1.4 + Math.sin(ph) * 500; tz = 300 + (i % 3) * 300; ty = -100; } else { tx = Math.sin(ph) * 800; tz = 1700 + Math.cos(ph * .7) * 500; }
    teBeam(t, A, [tx, ty, tz], cols[i % cols.length], k * .85, { w0: 10, w1: 110, pool: mode === 'publico' ? 0 : 120 }); }
}
/* láseres en abanico desde un punto del escenario hacia la sala (en px) */
function teLasers(t, k, o = {}) {
  if (k < .01) return; const src = toPx(PJ(o.x ?? 0, o.y ?? -700, o.z ?? 2650)), n = o.n ?? 14, col = o.col || '120,255,180';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * (o.spread ?? 2.2) + Math.sin(t * (o.speed ?? 1.4)) * .35 + PI / 2, L = W * 1.2, ex = src[0] + Math.cos(a) * L, ey = src[1] + Math.sin(a) * L * .6 + H * .2;
    const cc = o.rainbow ? `hsl(${(i * 26 + t * 90) % 360},100%,62%)` : `rgba(${col},1)`; ctx.globalAlpha = k * (.35 + .25 * Math.sin(t * 9 + i)); ctx.strokeStyle = cc; ctx.lineWidth = 1.2 * U; ctx.beginPath(); ctx.moveTo(src[0], src[1]); ctx.lineTo(ex, ey); ctx.stroke(); ctx.globalAlpha *= .3; ctx.lineWidth = 5 * U; ctx.stroke(); }
  ctx.globalAlpha = k; const g = ctx.createRadialGradient(src[0], src[1], 0, src[0], src[1], 30 * U); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(src[0] - 30 * U, src[1] - 30 * U, 60 * U, 60 * U);
  ctx.restore(); T0();
}
/* la bola de espejos: esfera de facetas que gira y manchitas de luz que barren toda la pantalla */
function teMirror(t, k, x = 0, y = -980, z = 1250) {
  if (k < .01 || z - CAM.z < 40) return; const c = toPx(PJ(x, y, z)), R = 70 * PS(z) * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.strokeStyle = 'rgb(160,160,170)'; ctx.lineWidth = Math.max(1, U); ctx.beginPath(); ctx.moveTo(c[0], c[1] - R); ctx.lineTo(c[0], c[1] - R - H); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgb(120,124,140)'; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R);
  const f = Math.max(2, R / 7); for (let yy = -R; yy < R; yy += f) for (let xx = -R; xx < R; xx += f) { const v = hsh(Math.floor((xx + t * 40 * U) / f), Math.floor(yy / f)); ctx.fillStyle = `rgb(${150 + v * 105 | 0},${150 + v * 105 | 0},${170 + v * 85 | 0})`; ctx.fillRect(c[0] + xx + 1, c[1] + yy + 1, f - 2, f - 2); }
  const sh = ctx.createRadialGradient(c[0] - R * .3, c[1] - R * .3, R * .1, c[0], c[1], R); sh.addColorStop(0, 'rgba(255,255,255,.4)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = sh; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R); ctx.restore();
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const a = hsh(i, 1) * TAU + t * .5, d = hsh(i, 2), x2 = W / 2 + Math.cos(a) * W * .9 * d, y2 = H * .45 + Math.sin(a * 1.3) * H * .7 * d, s = (2 + hsh(i, 3) * 3) * U;
    ctx.fillStyle = `rgba(${['255,255,255', '255,200,230', '200,230,255'][i % 3]},${.6 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(x2, y2, s * 2, s); }
  ctx.restore(); T0();
}
/* confeti en el mundo: n papelitos caen desde y0 sobre el rectángulo (x0…x1, z0…z1) a partir de t0; brillan al girar */
function teConfetti(t, t0, o = {}) {
  if (t < t0) return; const n = o.n ?? 220, x0 = o.x0 ?? -1000, x1 = o.x1 ?? 1000, z0 = o.z0 ?? 1450, z1 = o.z1 ?? 2400, y0 = o.y0 ?? -950, floor = o.floor ?? TE.SY;
  for (let i = 0; i < n; i++) { const st = t0 + hsh(i, 11) * (o.spread ?? 2), a = t - st; if (a < 0) continue; const x = lerp(x0, x1, hsh(i, 12)) + Math.sin(a * 1.6 + i) * 40, z = lerp(z0, z1, hsh(i, 13)), y = Math.min(floor - 1, y0 + a * (110 + hsh(i, 14) * 70)); if (z - CAM.z < 30) continue;
    const p = PJ(x, y, z), s = PS(z), flip = Math.abs(Math.sin(a * 6 + i)), w = 7 * s * (y >= floor - 1 ? 1 : flip + .2), h = 4 * s; ctx.fillStyle = ['rgb(255,90,130)', 'rgb(255,214,80)', 'rgb(90,200,255)', 'rgb(140,240,140)', 'rgb(220,140,255)', 'rgb(255,255,255)'][i % 6]; ctx.globalAlpha = y >= floor - 1 ? .8 : 1; ctx.fillRect(p[0] - w / 2, p[1] - h / 2, w, h); }
  ctx.globalAlpha = 1;
}
/* fuente de chispas frías en (x, z) del escenario, encendida de t0 a t0 + dur (en px, aditiva) */
function teSparks(t, t0, x, z, dur = 3, h = 300) {
  const a = t - t0; if (a < 0 || a > dur + 1.2 || z - CAM.z < 30) return; const base = toPx(PJ(x, TE.SY, z)), s = PS(z) * U, k = a < dur ? 1 : 1 - (a - dur) / 1.2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) { const life = .7 + hsh(i, 1) * .6, ph = ((a + hsh(i, 2) * life) % life) / life, vx = (hsh(i, 3) - .5) * 120, vy = h * (.8 + hsh(i, 4) * .4), x2 = base[0] + vx * ph * s, y2 = base[1] - (vy * ph - 260 * ph * ph) * s * 1.6;
    ctx.fillStyle = `rgba(255,${200 + hsh(i, 5) * 55 | 0},${120 + hsh(i, 6) * 100 | 0},${k * (1 - ph)})`; ctx.fillRect(x2, y2, 2.2 * U, 2.2 * U); }
  const g = ctx.createRadialGradient(base[0], base[1], 0, base[0], base[1], 60 * s); g.addColorStop(0, `rgba(255,230,160,${.7 * k})`); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(base[0] - 60 * s, base[1] - 60 * s, 120 * s, 120 * s);
  ctx.restore(); T0(); const c = PJ(x, TE.SY - 80, z); teHole(c[0], c[1], 260 * PS(z), k); LGT(c[0], c[1], 300 * PS(z), '255,200,120', .4 * k);
}
/* columna de fuego (el flambeado de Teo, la pirotecnia): de t0 a t0 + dur, altura h */
function teFire(t, t0, x, z, dur = 1.2, h = 420, y = TE.SY) {
  const a = t - t0; if (a < 0 || a > dur + .6 || z - CAM.z < 30) return; const k = a < .15 ? a / .15 : a < dur ? 1 : 1 - (a - dur) / .6, base = toPx(PJ(x, y, z)), s = PS(z) * U, HH = h * s * (.7 + .3 * k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const ph = (t * 2.2 + hsh(i, 1)) % 1, xx = base[0] + Math.sin(t * 9 + i) * 14 * s * (1 - ph) + (hsh(i, 2) - .5) * 40 * s * ph, yy = base[1] - ph * HH, r = (50 - 30 * ph) * s;
    const g = ctx.createRadialGradient(xx, yy, 0, xx, yy, r); g.addColorStop(0, `rgba(255,${240 - ph * 120 | 0},${160 - ph * 140 | 0},${.5 * k * (1 - ph)})`); g.addColorStop(1, 'rgba(255,80,0,0)'); ctx.fillStyle = g; ctx.fillRect(xx - r, yy - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); const c = PJ(x, y - h * .4, z); teHole(c[0], c[1], h * 1.4 * PS(z), k); LGT(c[0], c[1], h * 1.6 * PS(z), '255,150,60', .7 * k);
}
/* humo bajo sobre el escenario (pre-desenfocado en la carga; aquí solo se pega) */
function teFog(t, k, y = TE.SY, z0 = 1450, z1 = 2600) {
  /* va a la cola por profundidad (antes de flush): pintado encima de todo, tapaba al público de las primeras filas */
  if (k < .01) return; for (let i = 0; i < 10; i++) { const z = lerp(z1, z0, i / 9), x = ((hsh(i, 1) * 2600 + t * (20 + hsh(i, 2) * 30)) % 2600) - 1300; put(z, () => { bill(TEX.fog, x, y + 10, z, { a: k * .3, k: 1.4 + hsh(i, 3) }); ctx.globalAlpha = 1; }); }
}
/* serpentinas que caen enroscándose (en px), de t0 a t0 + 4 */
function teStreamers(t, t0, n = 26) { const a = t - t0; if (a < 0 || a > 6) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineWidth = 3 * U; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x0 = hsh(i, 1) * W, y0 = -40 * U + a * (160 + hsh(i, 2) * 120) * U - 300 * U * hsh(i, 3); if (y0 < -200 * U) continue; ctx.strokeStyle = ['rgb(255,90,130)', 'rgb(255,214,80)', 'rgb(90,200,255)', 'rgb(140,240,140)'][i % 4]; ctx.globalAlpha = Math.min(1, (6 - a) / 1.5);
    ctx.beginPath(); for (let k = 0; k < 14; k++) { const yy = y0 - k * 12 * U, xx = x0 + Math.sin(k * .8 + a * 4 + i) * 14 * U; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore(); T0(); }
/* ---------- la oscuridad de la sala: un velo con agujeros donde hay luz (a media resolución) ---------- */
const TEV = { c: null, g: null, holes: [], rects: [] };
const teHole = (x, y, r, k) => { if (k > .01 && r > .5) TEV.holes.push([x, y, r, k]); };
const teHoleRect = (x0, y0, x1, y1, k, soft = 40) => { if (k > .01) TEV.rects.push([x0, y0, x1, y1, k, soft]); };
function teVeil(a, col = [10, 8, 16]) {
  const holes = TEV.holes, rects = TEV.rects; TEV.holes = []; TEV.rects = []; if (a <= .005) return;
  const w = Math.ceil(W / 2), h = Math.ceil(H / 2); if (!TEV.c || TEV.c.width !== w || TEV.c.height !== h) { TEV.c = mk(w, h); TEV.g = TEV.c.getContext('2d'); }
  const g = TEV.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.globalAlpha = 1; g.fillStyle = cssc(col); g.fillRect(0, 0, w, h);
  g.setTransform(U / 2, 0, 0, U / 2, W / 4 + SHX / 2, H / 4 + SHY / 2); g.globalCompositeOperation = 'destination-out';
  for (const [x0, y0, x1, y1, k, soft] of rects) { for (let i = 0; i < 4; i++) { const e = soft * (1 - i / 4); g.globalAlpha = clamp(k) * .3; g.fillStyle = '#000'; g.fillRect(x0 - e, y0 - e, x1 - x0 + 2 * e, y1 - y0 + 2 * e); } }
  for (const [x, y, r, k] of holes) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${clamp(k)})`); gr.addColorStop(.35, `rgba(0,0,0,${clamp(k) * .8})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = clamp(a); ctx.drawImage(TEV.c, 0, 0, W, H); ctx.restore(); T0();
}
/* ---------- piezas del escenario ---------- */
/* una hoja del telón (side −1 izquierda, 1 derecha) abierta u (0…1): se recoge hacia su lado formando pliegues más apretados */
function teCurtainHalf(t, side, u, lit) {
  const z = TE.CZ, inner = lerp(0, side * (TE.PX - 170), u), outer = side * (TE.PX + 40), x0 = Math.min(inner, outer), x1 = Math.max(inner, outer), r = teRect(x0, TE.PT + 20, x1, TE.SY, z); if (r[2] < 1) return;
  const [rx, ry, rw, rh] = r.map(v => v);
  ctx.drawImage(TEX.velvet.c, rx, ry, rw, rh);
  const n = Math.round(lerp(14, 9, u)), g = ctx.createLinearGradient(rx, 0, rx + rw, 0), sway = Math.sin(t * 1.3) * .08 + (u > 0 && u < 1 ? Math.sin(t * 7) * .15 : 0);
  for (let k = 0; k <= n * 2; k++) { const f = k / (n * 2), v = .5 + .5 * Math.sin(f * n * TAU + sway * TAU + side); g.addColorStop(f, `rgba(${v > .5 ? '255,140,150' : '20,0,8'},${Math.abs(v - .5) * (v > .5 ? .35 : .9)})`); }
  ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
  /* luz de las candilejas desde abajo y sombra arriba */
  const vg = ctx.createLinearGradient(0, ry, 0, ry + rh); vg.addColorStop(0, 'rgba(0,0,0,.45)'); vg.addColorStop(.7, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(255,200,130,${.25 * lit})`); ctx.fillStyle = vg; ctx.fillRect(rx, ry, rw, rh);
  /* el fleco dorado del bajo */
  const f = teRect(x0, TE.SY - 16, x1, TE.SY, z - 1); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(f[0], f[1], f[2], f[3] * .4); ctx.fillStyle = 'rgba(214,170,80,.8)'; for (let x = f[0]; x < f[0] + f[2]; x += Math.max(2, 3 * U)) ctx.fillRect(x, f[1] + f[3] * .4, Math.max(1, U), f[3] * .6);
  /* el galón del fleco con cuerpo (brillo arriba, sombra abajo) y la sombra de cada pliegue sobre el fleco */
  ctx.fillStyle = 'rgba(255,240,190,.55)'; ctx.fillRect(f[0], f[1], f[2], Math.max(.5 / U, f[3] * .1)); ctx.fillStyle = 'rgba(80,40,0,.5)'; ctx.fillRect(f[0], f[1] + f[3] * .32, f[2], Math.max(.5 / U, f[3] * .1));
  ctx.fillStyle = g; ctx.globalAlpha = .6; ctx.fillRect(f[0], f[1] + f[3] * .4, f[2], f[3] * .6); ctx.globalAlpha = 1;
  /* abierto, la hoja recogida lleva su alzapaño: el cordón dorado que la ciñe y la borla que cuelga */
  if (u > .3) { const xs = side * (TE.PX + 10), c = PJ(xs, -330, z - 3), s = PS(z), k = clamp((u - .3) / .4), w = Math.abs(rx + (side < 0 ? rw : 0) - c[0]) * 1.05; ctx.globalAlpha = k;
    ctx.strokeStyle = 'rgb(150,104,40)'; ctx.lineWidth = Math.max(1, 9 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[0] - side * w * .5, c[1] + 30 * s, c[0] - side * w, c[1] + 4 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(236,196,110)'; ctx.lineWidth = Math.max(.6, 4 * s); ctx.stroke();
    const b = [c[0] - side * w * .7, c[1] + 22 * s]; ctx.fillStyle = 'rgb(200,152,70)'; ctx.beginPath(); ctx.arc(b[0], b[1], 9 * s, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(b[0] - 7 * s, b[1] + 6 * s); ctx.lineTo(b[0] + 7 * s, b[1] + 6 * s); ctx.lineTo(b[0] + 11 * s, b[1] + 62 * s); ctx.lineTo(b[0] - 11 * s, b[1] + 62 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(90,50,10,.5)'; for (let q = -3; q <= 3; q++) ctx.fillRect(b[0] + q * 3 * s, b[1] + 14 * s, Math.max(.5, s), 46 * s); ctx.fillStyle = 'rgba(255,244,210,.7)'; ctx.beginPath(); ctx.arc(b[0] - 3 * s, b[1] - 3 * s, 3 * s, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
}
function teValance(t) {
  const z = TE.CZ - 6, r = teRect(-TE.PX - 30, TE.PT - 10, TE.PX + 30, TE.PT + 110, z); ctx.drawImage(TEX.velvet.c, r[0], r[1], r[2], r[3]);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(r[0], r[1], r[2], r[3] * .3);
  /* los drapeados (cinco ondas) con su ribete y borlas */
  const n = 6, sw = r[2] / n, s = PS(z); for (let i = 0; i < n; i++) { const x = r[0] + i * sw, P = new Path2D(); P.moveTo(x, r[1] + r[3] * .7); P.quadraticCurveTo(x + sw / 2, r[1] + r[3] * 1.35, x + sw, r[1] + r[3] * .7); P.lineTo(x + sw, r[1]); P.lineTo(x, r[1]); P.closePath();
    ctx.fillStyle = 'rgb(150,20,34)'; ctx.fill(P);
    /* el drapeado: cada caída es una tela que cuelga de sus dos puntas (pliegues en abanico, oscuro en las puntas y claro en la panza) */
    ctx.save(); ctx.clip(P); const gx = ctx.createLinearGradient(x, 0, x + sw, 0); gx.addColorStop(0, 'rgba(20,0,8,.55)'); gx.addColorStop(.2, 'rgba(20,0,8,0)'); gx.addColorStop(.5, 'rgba(255,140,150,.12)'); gx.addColorStop(.8, 'rgba(20,0,8,0)'); gx.addColorStop(1, 'rgba(20,0,8,.55)'); ctx.fillStyle = gx; ctx.fillRect(x, r[1], sw, r[3] * 1.4);
    ctx.lineWidth = Math.max(.6, 2.2 * U * s); for (let q = 1; q < 4; q++) { const yy = r[1] + r[3] * (.18 + q * .17); ctx.strokeStyle = 'rgba(20,0,8,.35)'; ctx.beginPath(); ctx.moveTo(x, r[1] + r[3] * .08 * q); ctx.quadraticCurveTo(x + sw / 2, yy + r[3] * .25, x + sw, r[1] + r[3] * .08 * q); ctx.stroke(); ctx.strokeStyle = 'rgba(255,150,160,.14)'; ctx.beginPath(); ctx.moveTo(x, r[1] + r[3] * .08 * q + 2 * U * s); ctx.quadraticCurveTo(x + sw / 2, yy + r[3] * .25 + 2 * U * s, x + sw, r[1] + r[3] * .08 * q + 2 * U * s); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = 'rgb(150,104,40)'; ctx.lineWidth = Math.max(1, 5 * U * s); ctx.beginPath(); ctx.moveTo(x, r[1] + r[3] * .7); ctx.quadraticCurveTo(x + sw / 2, r[1] + r[3] * 1.35, x + sw, r[1] + r[3] * .7); ctx.stroke();
    ctx.strokeStyle = 'rgb(226,184,96)'; ctx.lineWidth = Math.max(1, 3 * U * s); ctx.stroke();
    /* la borla: bellota de oro con su faldón de hilos */ const bx = x, by = r[1] + r[3] * .74; ctx.fillStyle = 'rgb(200,152,70)'; ctx.beginPath(); ctx.ellipse(bx, by, 5 * U * s, 6 * U * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx - 4 * U * s, by + 4 * U * s); ctx.lineTo(bx + 4 * U * s, by + 4 * U * s); ctx.lineTo(bx + 7 * U * s, by + 26 * U * s); ctx.lineTo(bx - 7 * U * s, by + 26 * U * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(90,50,10,.5)'; ctx.fillRect(bx - .5 * U * s, by + 8 * U * s, Math.max(.5, U * s), 17 * U * s); ctx.fillStyle = 'rgba(255,244,210,.75)'; ctx.beginPath(); ctx.arc(bx - 1.6 * U * s, by - 2 * U * s, 1.8 * U * s, 0, TAU); ctx.fill(); }
}
/* bombillas de marquesina alrededor del hueco; las encendidas corren (chase) */
function teMarquee(t, k, chase) {
  if (k < .01) return; const z = TE.CZ - 24, pts = []; for (let x = -TE.PX; x <= TE.PX; x += 50) pts.push([x, TE.PT - 22]); for (let y = TE.PT; y <= TE.SY - 40; y += 50) { pts.push([-TE.PX - 22, y]); pts.push([TE.PX + 22, y]); }
  const s = PS(z); pts.forEach(([x, y], i) => { const on = chase ? (i + Math.floor(t * 10)) % 3 === 0 : true, p = PJ(x, y, z), R = 7 * s; ctx.fillStyle = on ? `rgba(255,244,210,${k})` : `rgba(160,110,60,${.6 * k})`; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill(); if (on) LGF(p[0], p[1], 40 * s, '255,214,140', .3 * k); });
}
function teFootlights(t, k) {
  const z = TE.ZS - 4, s = PS(z); const a = PJ(-TE.PX, TE.SY, z), b = PJ(TE.PX, TE.SY + 14, z); ctx.fillStyle = 'rgb(40,32,30)'; ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 10 * s);
  /* la canaleta de latón que esconde las candilejas: frente con brillo y sombra (que no deslumbren al público) */
  { const gr = ctx.createLinearGradient(0, a[1] - 14 * s, 0, a[1] + 4 * s); gr.addColorStop(0, 'rgb(236,200,120)'); gr.addColorStop(.35, 'rgb(176,128,56)'); gr.addColorStop(1, 'rgb(86,58,24)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(a[0], a[1] + 4 * s); ctx.lineTo(a[0], a[1] - 8 * s); ctx.quadraticCurveTo(a[0], a[1] - 14 * s, a[0] + 8 * s, a[1] - 14 * s); ctx.lineTo(b[0] - 8 * s, a[1] - 14 * s); ctx.quadraticCurveTo(b[0], a[1] - 14 * s, b[0], a[1] - 8 * s); ctx.lineTo(b[0], a[1] + 4 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,248,220,.5)'; ctx.fillRect(a[0] + 8 * s, a[1] - 13.5 * s, b[0] - a[0] - 16 * s, Math.max(.5 / U, 1.2 * s)); }
  for (let x = -TE.PX + 40; x < TE.PX; x += 80) { const p = PJ(x, TE.SY - 4, z); ctx.fillStyle = `rgba(255,${220 + 30 * k | 0},${160 + 60 * k | 0},${.4 + .6 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 10 * s, 14 * s, 5 * s, 0, PI, 0); ctx.fill(); ctx.fillStyle = `rgba(255,255,240,${.7 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 11 * s, 6 * s, 2 * s, 0, PI, 0); ctx.fill();
    if (k > .02) { LGT(p[0], p[1] - 60 * s, 200 * s, '255,210,150', .18 * k); teHole(p[0], p[1] - 80 * s, 240 * s, .6 * k); } }
}
function teApplause(t, v) {
  const z = TE.CZ - 26, x = -1120, n = 12, s = PS(z); const top = PJ(x, -860, z), bot = PJ(x, -260, z); ctx.fillStyle = 'rgb(40,30,30)'; ctx.fillRect(top[0] - 34 * s, top[1] - 40 * s, 68 * s, bot[1] - top[1] + 60 * s);
  ctx.fillStyle = 'rgb(250,236,200)'; ctx.font = `${Math.max(4, 18 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('APLAUSÓMETRO', top[0], top[1] - 24 * s);
  for (let i = 0; i < n; i++) { const y = lerp(bot[1], top[1], (i + .5) / n), on = v * n > i, col = i < 6 ? [90, 220, 120] : i < 10 ? [255, 210, 70] : [255, 70, 60], hh = (bot[1] - top[1]) / n * .7; ctx.fillStyle = on ? cssc(col) : 'rgba(255,255,255,.08)'; ctx.fillRect(top[0] - 22 * s, y - hh / 2, 44 * s, hh); if (on) LGF(top[0], y, 40 * s, col.join(','), .25); }
}
/* las varas de focos: celosía, PAR colgados con su lente encendida y las cabezas móviles encima */
function teTruss(t, z, lit) {
  const a = PJ(-1150, -880, z), b = PJ(1150, -840, z), s = PS(z); ctx.strokeStyle = 'rgb(150,150,160)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.beginPath(); for (let x = a[0], i = 0; x < b[0]; x += 30 * s, i++) { ctx.moveTo(x, i % 2 ? a[1] : b[1]); ctx.lineTo(x + 30 * s, i % 2 ? b[1] : a[1]); } ctx.stroke();
  for (let x = -1050; x <= 1050; x += 150) { const p = PJ(x, -830, z); ctx.fillStyle = 'rgb(30,30,36)'; ctx.fillRect(p[0] - 12 * s, p[1], 24 * s, 34 * s); const on = lit ? lit(x) : null; if (on) { ctx.fillStyle = `rgba(${on},1)`; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 34 * s, 10 * s, 4 * s, 0, 0, TAU); ctx.fill(); LGF(p[0], p[1] + 34 * s, 50 * s, on, .4); } }
}
function teLegs() { for (const z of TE.LEGS) for (const sx of [-1, 1]) put(z, () => { const r = teRect(sx < 0 ? -1350 : TE.PX - 40, TE.PT, sx < 0 ? -TE.PX + 40 : 1350, TE.SY, z); ctx.fillStyle = 'rgb(16,14,18)'; ctx.fillRect(...r); ctx.fillStyle = 'rgba(255,255,255,.04)'; for (let x = r[0]; x < r[0] + r[2]; x += 8 * U) ctx.fillRect(x, r[1], 2 * U, r[3]); });
  for (const z of TE.LEGS) put(z + 1, () => { const r = teRect(-1350, TE.PT - 300, 1350, TE.PT + 60, z); ctx.fillStyle = 'rgb(14,12,16)'; ctx.fillRect(...r); }); }
/* la luz fantasma: una bombilla desnuda en su pie, en el centro del escenario */
function teGhostLight(t, x = 0, z = 1800, k = 1) { const b = PJ(x, TE.SY, z), top = PJ(x, TE.SY - 170, z), s = PS(z); ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(b[0] - 18 * s, b[1] - 4 * s, 36 * s, 6 * s); ctx.fillRect(b[0] - 2 * s, top[1], 4 * s, b[1] - top[1]);
  ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); for (let i = 0; i < 6; i++) { ctx.moveTo(top[0] - 12 * s, top[1] - 8 * s - i * 6 * s); ctx.lineTo(top[0] + 12 * s, top[1] - 8 * s - i * 6 * s); } ctx.stroke();
  ctx.fillStyle = `rgba(255,236,190,${.3 + .7 * k})`; ctx.beginPath(); ctx.ellipse(top[0], top[1] - 22 * s, 9 * s, 12 * s, 0, 0, TAU); ctx.fill();
  if (k > .02) { teHole(top[0], top[1], 700 * s, k); LGT(top[0], top[1], 600 * s, '255,220,160', .55 * k); LGF(top[0], top[1] - 22 * s, 60 * s, '255,240,200', .6 * k); } }
/* los palcos de un lado (sx −1 izquierda / 1 derecha): fondo, gente (o.boxPeople), antepecho dorado con cortinas */
function teBoxes(t, sx, people) {
  const B = TE.BOX, x = sx * B.x;
  for (const ys of B.ys) put(B.z0 + 1, () => {
    vplane(TEX.wallS, sx < 0 ? [-TE.HX, B.z1] : [TE.HX, B.z0], sx < 0 ? [-TE.HX, B.z0] : [TE.HX, B.z1], ys - 330, ys);
    if (people) people(ys, sx);
    /* el antepecho: faldón dorado con su moldura abajo, balaustrada torneada (cil3) y la baranda tapizada de terciopelo arriba */
    const F = poly3([[x, ys - 30, B.z0], [x, ys - 30, B.z1], [x, ys + 20, B.z1], [x, ys + 20, B.z0]]); if (F) { ctx.fillStyle = 'rgb(176,128,56)'; ctx.fill(F); }
    const F2 = poly3([[x, ys - 22, B.z0 + 10], [x, ys - 22, B.z1 - 10], [x, ys + 10, B.z1 - 10], [x, ys + 10, B.z0 + 10]]); if (F2) { ctx.fillStyle = 'rgb(120,26,38)'; ctx.fill(F2); }
    { const M = poly3([[x, ys + 20, B.z0], [x, ys + 20, B.z1], [x, ys + 34, B.z1], [x, ys + 34, B.z0]]); if (M) { ctx.fillStyle = 'rgb(120,82,32)'; ctx.fill(M); } const L = poly3([[x, ys - 30, B.z0], [x, ys - 30, B.z1], [x, ys - 26, B.z1], [x, ys - 26, B.z0]]); if (L) { ctx.fillStyle = 'rgb(246,214,140)'; ctx.fill(L); } }
    for (let z = B.z0 + 20; z < B.z1 - 8; z += 40) cil3([x, ys - 30, z], [x, ys - 98, z], 5, [200, 152, 70], { shine: .9 });
    cil3([x, ys - 104, B.z0], [x, ys - 104, B.z1], 8, [150, 24, 38], { shine: .5 }); cil3([x, ys - 97, B.z0], [x, ys - 97, B.z1], 3, [214, 170, 80], { shine: 1 });
    for (let z = B.z0 + 40; z < B.z1; z += 60) { const p = PJ(x, ys - 6, z); ctx.fillStyle = 'rgba(214,170,80,.8)'; ctx.beginPath(); ctx.arc(p[0], p[1], 6 * PS(z), 0, TAU); ctx.fill(); }
    for (const z of [B.z0, (B.z0 + B.z1) / 2, B.z1]) { const a = PJ(x, ys - 330, z), b = PJ(x, ys + 20, z); ctx.fillStyle = 'rgb(196,150,70)'; ctx.fillRect(a[0] - 8 * PS(z), a[1], 16 * PS(z), b[1] - a[1]); }
    for (const [za, zb] of [[B.z0, B.z0 + 70], [B.z1 - 70, B.z1]]) { const C = poly3([[x, ys - 330, za], [x, ys - 330, zb], [x, ys - 120, sx < 0 ? za : zb], [x, ys - 120, sx < 0 ? za : zb]]); if (C) { ctx.fillStyle = 'rgb(140,22,36)'; ctx.fill(C); } }
  });
}
/* ---------- lo que ve quien pisa las tablas (la cámara del juego sobre el escenario) y quien espera entre bambalinas ---------- */
/* la máscara de la pantalla LED (mismo encuadre que TEX.scr): las juntas de las cabinas de 50 cm, cada cabina con su tono, dos apagadas,
   una columna de píxeles muerta y los tornillos de las esquinas; se pega encima del programa con un drawImage */
function teLedMask() { const w = 880, h = 360, T = tex(w, h, 1.1), g = T.g, r = mulberry32(931), cw = w / 44, ch = h / 17.8;
  for (let j = 0; j < 18; j++) for (let i = 0; i < 44; i++) { const v = r(), dead = (i === 31 && j === 4) || (i === 9 && j === 13); g.fillStyle = dead ? 'rgba(0,0,0,.42)' : v < .5 ? `rgba(0,0,0,${v * .12})` : `rgba(255,255,255,${(v - .5) * .05})`; g.fillRect(i * cw, j * ch, cw, ch); }
  g.fillStyle = 'rgba(0,0,0,.45)'; for (let i = 0; i <= 44; i++) g.fillRect(i * cw - .5, 0, 1, h); for (let j = 0; j <= 18; j++) g.fillRect(0, j * ch - .5, w, 1);
  g.fillStyle = 'rgba(140,140,150,.35)'; for (let i = 0; i <= 44; i += 2) for (let j = 0; j <= 18; j += 2) g.fillRect(i * cw - 1, j * ch - 1, 2, 2);
  g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(cw * 22.4, 0, .8, h); g.fillStyle = 'rgba(255,60,200,.35)'; g.fillRect(cw * 37.7, ch * 6, .7, ch * 5);
  return T; }
/* la cara de una caja de flete: contrachapado negro con su veta, perfil de aluminio, cantoneras de bola, cierres de mariposa, el estarcido del
   teatro y la cinta con lo que lleva dentro, escrita a rotulador */
function teFlightTex() { const T = tex(120, 80, 2), g = T.g, r = mulberry32(932); g.fillStyle = 'rgb(30,30,34)'; g.fillRect(0, 0, 120, 80);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${r() * .06})`; g.fillRect(r() * 120, r() * 80, 2 + r() * 14, .6); }
  for (const [x, y, w2, h2] of [[0, 0, 120, 4], [0, 76, 120, 4], [0, 0, 4, 80], [116, 0, 4, 80], [0, 38, 120, 3]]) { const gr = g.createLinearGradient(x, y, x + (w2 < h2 ? w2 : 0), y + (w2 < h2 ? 0 : h2)); gr.addColorStop(0, 'rgb(220,224,228)'); gr.addColorStop(1, 'rgb(110,114,120)'); g.fillStyle = gr; g.fillRect(x, y, w2, h2); }
  for (const [x, y] of [[4, 4], [116, 4], [4, 76], [116, 76]]) { g.fillStyle = 'rgb(150,154,160)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - 1.5, y - 1.5, 1.6, 0, TAU); g.fill(); }
  for (const x of [26, 94]) { g.fillStyle = 'rgb(176,180,186)'; g.fillRect(x - 6, 33, 12, 13); g.fillStyle = 'rgb(90,94,100)'; g.beginPath(); g.arc(x, 40, 3.2, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(236,232,220,.85)'; g.font = '700 9px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TEATRO PRINCIPAL', 60, 18);
  g.save(); g.translate(60, 60); g.rotate(-.04); g.fillStyle = 'rgb(232,228,214)'; g.fillRect(-34, -6, 68, 12); g.fillStyle = 'rgb(30,30,60)'; g.font = '700 8px "Caveat", cursive'; g.fillText('FOCOS · VARA 2', 0, 1); g.restore();
  for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(200,200,206,${.1 + r() * .2})`; g.lineWidth = .6; const x = r() * 120, y = 6 + r() * 68; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 + r() * 12, y + (r() - .5) * 3); g.stroke(); }
  return T; }
/* una caja de flete (centro x, z; ancho w, fondo d, alto h) apoyada en y0, con su sombra si va en el suelo */
function teFlight(x, z, w, d, h, y0 = 0) { if (z - d / 2 - CAM.z < 20) return; const B = { x0: x - w / 2, x1: x + w / 2, y0: y0 - h, y1: y0, z0: z - d / 2, z1: z + d / 2 }; if (!y0) sombraContacto(B.x0, B.x1, B.z0, B.z1, { r: 18, a: .6 }); box3(B, { front: TEX.flight, top: [44, 44, 50], left: [24, 24, 28], right: [24, 24, 28] });
  if (CAM.y < B.y0) { const a = PJ(B.x0, B.y0, B.z0), b = PJ(B.x1, B.y0, B.z0); ctx.fillStyle = 'rgba(220,224,228,.6)'; ctx.fillRect(a[0], a[1] - Math.max(.5 / U, PS(B.z0)), b[0] - a[0], Math.max(.5 / U, 1.5 * PS(B.z0))); } }
/* cables por el suelo (y): polilíneas [[x, z]…], cada una con su color; la cinta americana que los sujeta cada tanto */
function teCables(lista, y = 0) { for (const [pts, col] of lista) { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; if (Math.max(z0, z1) - CAM.z < 20) continue; const a = PJ(x0, y - .6, Math.max(z0, CAM.z + 20)), b = PJ(x1, y - .6, Math.max(z1, CAM.z + 20)), s = PS((z0 + z1) / 2);
      ctx.lineCap = 'round'; ctx.strokeStyle = cssc(shc(col, -.4)); ctx.lineWidth = Math.max(.6 / U, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] + .6 * s); ctx.lineTo(b[0], b[1] + .6 * s); ctx.stroke(); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(.5 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = cssc(shc(col, .5), .5); ctx.lineWidth = Math.max(.4 / U, .6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] - .5 * s); ctx.lineTo(b[0], b[1] - .5 * s); ctx.stroke();
      if (i % 2 === 0) { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, Q = poly3([[mx - 7, y - .8, mz + 5], [mx + 7, y - .8, mz + 5], [mx + 7, y - .8, mz - 5], [mx - 7, y - .8, mz - 5]]); if (Q) { ctx.fillStyle = 'rgba(176,176,182,.92)'; ctx.fill(Q); } } } } ctx.lineCap = 'butt'; }
/* marcas de cinta en el suelo: [x, z, tipo ('T' | 'X' | 'L' | 'flecha'), color, giro]; las fosforescentes brillan en la penumbra */
function teMarcas(lista, y = 0) { for (const [x, z, k, col, a = 0] of lista) { if (z - CAM.z < 30) continue; const ca = Math.cos(a), sa = Math.sin(a), R = (u, v) => [x + u * ca - v * sa, y - .5, z + u * sa + v * ca], q = (u0, v0, u1, v1) => { const P = poly3([R(u0, v1), R(u1, v1), R(u1, v0), R(u0, v0)]); if (P) ctx.fill(P); };
  ctx.fillStyle = cssc(col, .9); if (k === 'T') { q(-12, -2.5, 12, 2.5); q(-2.5, -14, 2.5, 0); } else if (k === 'X') { const P = poly3([R(-10, -12), R(-6, -12), R(10, 12), R(6, 12)]), P2 = poly3([R(6, -12), R(10, -12), R(-6, 12), R(-10, 12)]); if (P) ctx.fill(P); if (P2) ctx.fill(P2); } else if (k === 'L') { q(-12, -2.5, 12, 2.5); q(-12, -2.5, -7, 14); }
  else { const P = poly3([R(-4, -16), R(4, -16), R(4, 2), R(10, 2), R(0, 16), R(-10, 2), R(-4, 2)]); if (P) { ctx.fill(P); const c = PJ(x, y, z); LGF(c[0], c[1], 22 * PS(z), col.join(','), .35); } } } }
/* lo que hay en las tablas del escenario (y TE.SY): las marcas de los ensayos, los cables de la pantalla y la trampilla */
const TE_MARCAS = [[-300, 1950, 'T', [250, 210, 60]], [300, 1950, 'T', [90, 200, 250]], [0, 1880, 'X', [240, 240, 240]], [-520, 2300, 'L', [240, 90, 90]], [520, 2350, 'L', [240, 90, 90], PI / 2], [-150, 2500, 'T', [250, 210, 60]], [180, 2520, 'X', [150, 240, 120]],
  [0, 2600, 'T', [240, 240, 240]], [-640, 2080, 'flecha', [190, 255, 140], -PI / 2], [640, 2080, 'flecha', [190, 255, 140], PI / 2], [420, 1830, 'X', [240, 140, 200]]];
const TE_CABLES = [[[[-900, 2655], [-1000, 2560], [-1150, 2490], [-1400, 2470]], [56, 56, 62]], [[[700, 2655], [820, 2600], [1000, 2585], [1400, 2560]], [200, 110, 40]], [[[-200, 2655], [-260, 2610], [-500, 2590], [-760, 2620], [-1050, 2640]], [40, 40, 46]]];
/* entre bambalinas (y 0): el cable del regidor, la alargadera naranja, las marcas y las flechas fosforescentes hacia la escena */
const TE_CABLESB = [[[[-1020, 860], [-900, 985], [-500, 1012], [0, 1002], [500, 994], [900, 1010], [1280, 1000]], [40, 40, 46]], [[[-1500, 640], [-1300, 690], [-1160, 760], [-1060, 790]], [200, 110, 40]]];
const TE_MARCASB = [[-300, 760, 'T', [250, 210, 60]], [150, 820, 'X', [240, 240, 240]], [420, 700, 'L', [90, 200, 250]], [-620, 900, 'T', [240, 90, 90]], [0, 1058, 'X', [240, 240, 240]], [-960, 760, 'flecha', [190, 255, 140], -PI / 2], [960, 760, 'flecha', [190, 255, 140], PI / 2], [640, 600, 'T', [150, 240, 120]]];
const TE_FLIGHT = [[-560, 1040, 130, 56, 74, 0], [-556, 1040, 96, 46, 44, -74], [-390, 1050, 84, 48, 58, 0], [520, 1036, 140, 60, 82, 0], [690, 1050, 72, 46, 52, 0]];
function tePisoEscena(t) { const y = TE.SY;
  /* las roderas del carro del piano y las rozaduras de los ensayos */ ctx.save(); ctx.lineCap = 'round'; for (const dx of [-40, 40]) { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12, x = lerp(900, -300, u) + dx + Math.sin(u * PI) * 160, z = lerp(2560, 1990, u); if (z - CAM.z > 30) pts.push([PJ(x, y - .4, z), PS(z)]); }
    for (let k = 0; k < pts.length - 1; k++) { ctx.strokeStyle = 'rgba(20,12,8,.32)'; ctx.lineWidth = Math.max(.5 / U, 3 * pts[k][1]); ctx.beginPath(); ctx.moveTo(pts[k][0][0], pts[k][0][1]); ctx.lineTo(pts[k + 1][0][0], pts[k + 1][0][1]); ctx.stroke(); } }
  for (let i = 0; i < 18; i++) { const x = (hsh(i, 51) - .5) * 1600, z = 1820 + hsh(i, 52) * 820, L = 20 + hsh(i, 53) * 60, a = (hsh(i, 54) - .5) * .8; if (z - CAM.z < 40) continue; const p = PJ(x, y - .4, z), q = PJ(x + Math.cos(a) * L, y - .4, z + Math.sin(a) * L * .4); ctx.strokeStyle = hsh(i, 55) < .6 ? 'rgba(20,12,8,.3)' : 'rgba(255,236,210,.18)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore();
  /* la trampilla: la junta oscura alrededor, la tapa algo más clara, las bisagras de latón y la argolla embutida */
  { const x0 = -110, x1 = 110, z0 = 2080, z1 = 2260, Q = (a, b, c, d, col) => { const P = poly3([[a, y - .5, d], [b, y - .5, d], [b, y - .5, c], [a, y - .5, c]]); if (P) { ctx.fillStyle = col; ctx.fill(P); } };
    Q(x0, x1, z0, z1, 'rgba(255,230,190,.07)'); Q(x0 - 2, x1 + 2, z1, z1 + 2.5, 'rgba(12,6,4,.85)'); Q(x0 - 2, x1 + 2, z0 - 2.5, z0, 'rgba(12,6,4,.85)'); Q(x0 - 2.5, x0, z0, z1, 'rgba(12,6,4,.85)'); Q(x1, x1 + 2.5, z0, z1, 'rgba(12,6,4,.85)'); Q(x0, x1, z0, z0 + 1.2, 'rgba(255,236,210,.25)');
    for (const hx of [-70, 70]) { Q(hx - 9, hx + 9, z1 - 4, z1 + 4, 'rgb(170,130,60)'); Q(hx - 9, hx + 9, z1 - 4, z1 - 2.5, 'rgba(255,240,200,.6)'); }
    const c = PJ(0, y - .5, z0 + 16), s = PS(z0 + 16); ctx.fillStyle = 'rgba(10,6,4,.8)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 9 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(196,150,70)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1] - .4 * s, 6 * s, 1.8 * s, 0, 0, TAU); ctx.stroke(); }
  teMarcas(TE_MARCAS, y); teCables(TE_CABLES, y); }
/* la tarima negra de la pantalla con su cinta de peligro, las torres de celosía que la sujetan y el reflejo de la pantalla en las tablas */
function teTarima(t, r, on) { const T = TEX.scr, base = r[1] + r[3];
  if (on && TE.ZB - CAM.z > 200) { ctx.save(); ctx.beginPath(); ctx.rect(r[0], base, r[2], r[3] * .1); ctx.clip(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .16; ctx.translate(0, 2 * base); ctx.scale(1, -1); ctx.drawImage(T.c, r[0], r[1], r[2], r[3]); ctx.restore(); T0(); }
  for (const sx of [-1, 1]) { const x = sx * 1150; for (const dx of [-15, 15]) cil3([x + dx, TE.SY, 2690], [x + dx, -1050, 2690], 2.6, [150, 150, 158], { shine: 1 }); const s = PS(2690); ctx.strokeStyle = 'rgba(150,150,158,.8)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * s); ctx.beginPath(); for (let y = TE.SY, k = 0; y > -1050; y -= 30, k++) { const a = PJ(x + (k % 2 ? -15 : 15), y, 2690), b = PJ(x + (k % 2 ? 15 : -15), y - 30, 2690); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
  const B = { x0: -1120, x1: 1120, y0: TE.SY - 30, y1: TE.SY, z0: 2655, z1: 2700 }; sombraContacto(B.x0, B.x1, B.z0, B.z1, { y: TE.SY, r: 20, a: .5 }); box3(B, { front: [26, 26, 30], top: [52, 52, 58] });
  const a = PJ(B.x0, B.y0, B.z0), b = PJ(B.x1, B.y0 + 6, B.z0); if (b[1] - a[1] > .3) { ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.fillStyle = 'rgb(230,190,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(24,24,26)'; const st = Math.max(2, 10 * PS(B.z0)), hh = b[1] - a[1]; ctx.beginPath(); for (let x = a[0] - hh; x < b[0]; x += st * 2) { ctx.moveTo(x, b[1]); ctx.lineTo(x + st, b[1]); ctx.lineTo(x + st + hh, a[1]); ctx.lineTo(x + hh, a[1]); } ctx.fill(); ctx.restore(); }
  if (on) { const c = PJ(0, TE.SY, B.z0); LGT(c[0], c[1], 900 * PS(B.z0), '190,170,255', .12); } }
/* el revés del telón visto entre bambalinas (2100 × 880 cm), horneado una vez: terciopelo, la penumbra, los pliegues con su cresta y su valle
   y la sombra de arriba (pintado en cada cuadro eran cuatro pasadas a pantalla completa) */
function teTelonRev() { const w = 1400, h = 587, T = tex(w, h, 1.1), g = T.g; g.drawImage(TEX.velvet.c, 0, 0, w, h); g.fillStyle = 'rgba(30,0,8,.5)'; g.fillRect(0, 0, w, h);
  const n = 30, gf = g.createLinearGradient(0, 0, w, 0); for (let k = 0; k <= n * 3; k++) { const f = k / (n * 3), v = Math.sin(f * n * TAU + Math.sin(f * 7) * .8); gf.addColorStop(f, v > 0 ? `rgba(255,130,140,${v * .1})` : `rgba(0,0,0,${-v * .55})`); } g.fillStyle = gf; g.fillRect(0, 0, w, h);
  const gv = g.createLinearGradient(0, 0, 0, h); gv.addColorStop(0, 'rgba(0,0,0,.5)'); gv.addColorStop(.6, 'rgba(0,0,0,0)'); g.fillStyle = gv; g.fillRect(0, 0, w, h * .6); return T; }
/* el haz de un foco colgado en el aire (L como en conoLuz): un solo trapecio con degradado en «screen»; conoVol pinta tres envolventes
   y con la cámara cerca de los conos costaba diez veces más */
function teHaz(L) { const k = (L.k ?? 1) * (L.vol ?? .2); if (k < .004 || L.z - CAM.z < 30) return; const a = PJ(L.x, L.y, L.z), b = PJ(L.x, L.yf ?? 0, L.z), s = PS(L.z), r0 = L.r0 * s, r1 = L.rf * s * .9;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(L.col, Math.min(1, k * 1.6))); g.addColorStop(.55, cssc(L.col, k * .6)); g.addColorStop(1, cssc(L.col, k * .25)); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(a[0] - r0, a[1]); ctx.lineTo(a[0] + r0, a[1]); ctx.lineTo(b[0] + r1, b[1]); ctx.lineTo(b[0] - r1, b[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
/* el polvo que flota sobre las tablas y brilla dentro de los haces de la vara (volIn); dos franjas de profundidad */
function tePolvoEscena(t) { const motes = dustAmbient(t, { x0: -800, x1: 800, y0: -820, y1: TE.SY - 6, z0: 1800, z1: 2640 }, 150, 31);
  for (const [za, zb] of [[1700, 2100], [2100, 2700]]) put((za + zb) / 2 + .3, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    for (const m of motes) { if (m.z < za || m.z >= zb || m.z - CAM.z < 40) continue; const v = volIn([m.x, m.y, m.z]), al = (.03 + (v ? Math.min(1, v.k) * .9 : 0)) * (.6 + .4 * Math.sin(t * 3 + m.tw * 30)); if (al < .025) continue; const p = toPx(PJ(m.x, m.y, m.z)), rr = Math.max(.6, m.r * PS(m.z) * U); ctx.fillStyle = cssc(v ? v.col : [220, 210, 230], clamp(al)); ctx.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
    ctx.restore(); T0(); }); }
/* ---------- piezas con cuerpo de la sala (las usan las dos vistas) ---------- */
/* las cenefas doradas del pasillo central de la moqueta (franjas en el suelo, de z0 a z1) */
function teCenefas(z0, z1) { for (const x of [-170, 166]) { const P = poly3([[x, -.3, z1], [x + 4, -.3, z1], [x + 4, -.3, z0], [x, -.3, z0]]); if (P) { ctx.fillStyle = 'rgba(206,160,84,.85)'; ctx.fill(P); } const Q = poly3([[x + (x < 0 ? 8 : -4), -.3, z1], [x + (x < 0 ? 9.5 : -2.5), -.3, z1], [x + (x < 0 ? 9.5 : -2.5), -.3, z0], [x + (x < 0 ? 8 : -4), -.3, z0]]); if (Q) { ctx.fillStyle = 'rgba(206,160,84,.45)'; ctx.fill(Q); } } }
/* el canto de un tablero visto de frente (x0…x1 en z, a la altura y): filete de luz arriba y la sombra que el vuelo deja debajo */
function teCanto(x0, x1, y, z) { if (z - CAM.z < 20) return; const a = PJ(x0, y, z - .5), b = PJ(x1, y, z - .5), s = PS(z); ctx.fillStyle = 'rgba(255,236,210,.3)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(.5 / U, 1.4 * s)); const g = ctx.createLinearGradient(0, a[1] + 6 * s, 0, a[1] + 22 * s); g.addColorStop(0, 'rgba(10,6,12,.45)'); g.addColorStop(1, 'rgba(10,6,12,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1] + 6 * s, b[0] - a[0], 16 * s); }
/* las paredes de la sala (listas de [a, b], pies de pared): cornisa dorada al techo con su sombra y el rincón oscuro donde la pared toca la moqueta
   (si el primer argumento es false, sin el rincón) */
function teMolduras(...walls) { const rincon = walls[0] !== false; if (!rincon) walls.shift(); for (const [a, b] of walls) { cornisa3D(a, b, TE.CEIL, { h: 40, d: 16, sh: 36, col: [184, 138, 62] }); cornisa3D(a, b, TE.CEIL + 40, { h: 10, d: 8, sh: 14, col: [226, 186, 104] }); if (rincon) rinconSombra(a, b, { h: 34, d: 46, a: .42, col: [30, 10, 16] }); } }
/* un aplique de pared (x en la pared, z): el sprite y las dos llamas, que tiemblan con k (parpadeo de vela × luz de sala) */
function teAplique(x, z, k) { bill(TEX.sconce, x, -330, z, { k: 1.2 }); if (k < .02 || z - CAM.z < 20) return; const s = PS(z);
  for (const dx of [-24, 24]) { const p = PJ(x + dx, -330 - 64, z); ctx.fillStyle = `rgba(255,246,220,${.85 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 4 * s, 7 * s, 0, 0, TAU); ctx.fill(); LGF(p[0], p[1], 26 * s, '255,230,170', .5 * k); } }
/* la araña: el sprite, un vaivén mínimo, los cristales que destellan (función de t) y su cono de luz sobre el patio de butacas (conoLuz) */
function teArana(t, x, y, z, L) { const sw = Math.sin(t * .4) * .006; bill(TEX.chand, x, y, z, { rot: sw, px: 0, py: -40 }); if (z - CAM.z < 20) return; const s = PS(z), k = L.k / .35;
  if (k > .02) { for (let i = 0; i < 16; i++) { const tw = Math.sin(t * (1.3 + hsh(i, 1)) * 3 + i * 2.1); if (tw < .82) continue; const tier = i % 3, rx = 230 - tier * 60, a = hsh(i, 2) * TAU, p = PJ(x + Math.cos(a) * rx * .9, y + 140 + tier * 70 + 20, z); LGF(p[0], p[1], 14 * s, '255,250,240', (tw - .82) * 4 * k); }
    if (L.k > .08) conoLuz(L); } }
/* =========================== LA VISTA HACIA EL ESCENARIO =========================== */
function drawTeatro(t, o = {}) {
  lightsBegin(); T0(); TEV.holes = []; TEV.rects = [];
  const cur = clamp(o.curtain ?? 0), house = clamp(o.house ?? 1), wash = o.wash || { col: [255, 236, 210], k: .8 };
  /* la sala: techo, paredes, suelo */
  hplane(TEX.ceil, -TE.HX, TE.HX, TE.ZBACK, TE.ZS, TE.CEIL);
  vplane(TEX.wall, [-TE.HX, TE.ZBACK], [-TE.HX, TE.ZS], TE.CEIL, 0); vplane(TEX.wall, [TE.HX, TE.ZS], [TE.HX, TE.ZBACK], TE.CEIL, 0);
  hplane(TEX.carpet, -TE.HX, TE.HX, TE.ZBACK, TE.PIT.z0, 0);
  teCenefas(TE.ZBACK, TE.PIT.z0); teMolduras([[-TE.HX, TE.ZBACK], [-TE.HX, TE.ZS - 21]], [[TE.HX, TE.ZS - 21], [TE.HX, TE.ZBACK]]);
  /* el escenario por dentro (fondo): suelo de tablas, pared negra, pantalla, varas, patas */
  vplane(TEX.black, [-1400, TE.ZB + 10], [1400, TE.ZB + 10], TE.PT - 300, TE.SY);
  hplane(TEX.boards, -1400, 1400, TE.ZS, TE.ZB + 10, TE.SY); tePisoEscena(t);
  /* con la cámara sobre las tablas (el juego): los haces de la vara de atrás bajan al escenario, con su charco y el polvo dentro */
  const enEscena = CAM.z > TE.ZS - 200, WB = enEscena ? [-400, 0, 400].map(x => ({ x, y: -860, z: TE.TRUSS[1], r0: 14, rf: 230, yf: TE.SY, col: wash.col, k: .6 * clamp(wash.k) * (.35 + .65 * cur), vol: .34, glow: 80 })) : [];
  for (const L of WB) conoLuz(L); if (enEscena) tePolvoEscena(t);
  { const C = TE.CYC, r = teRect(C.x0, C.y0, C.x1, C.y1, TE.ZB); const T = TEX.scr; T.g.save(); T.g.setTransform(T.d, 0, 0, T.d, 0, 0); if (o.screenK) { T.g.heartK = o.screenK.heart; T.g.clockS = o.screenK.clock; } teScreen(t, o.screen ?? 'off', T.g, T.w, T.h); T.g.drawImage(TEX.led.c, 0, 0, T.w, T.h); T.g.restore();
    ctx.drawImage(T.c, r[0], r[1], r[2], r[3]); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 6 * PS(TE.ZB)); ctx.strokeRect(r[0], r[1], r[2], r[3]); teTarima(t, r, (o.screen ?? 'off') !== 'off');
    if ((o.screen ?? 'off') !== 'off') { teHoleRect(r[0], r[1], r[0] + r[2], r[1] + r[3], .85, 10); LGT(r[0] + r[2] / 2, r[1] + r[3] * .7, r[2] * .55, o.screenGlow || '200,180,255', .35); } }
  for (const z of TE.TRUSS) put(z, () => teTruss(t, z, o.truss ? x => o.truss(x, z) : null));
  teLegs();
  /* la luz general del escenario: el hueco de la embocadura se abre en el velo según el telón y la luz */
  { const r = teRect(-TE.PX, TE.PT, TE.PX, TE.SY + 10, TE.ZB - 300); const k = clamp(wash.k) * (.35 + .65 * cur); teHoleRect(r[0], r[1], r[0] + r[2], r[1] + r[3], k, 60);
    if (k > .02) { const c = PJ(0, TE.SY - 300, 1900); LGT(c[0], c[1], 1200 * PS(1900), wash.col.join(','), .25 * k); } }
  for (const [x, z, r, col, k] of o.spots || []) tePool(x, z, r, col, k);
  /* el telón, la bambalina, el proscenio y las candilejas, la embocadura */
  put(TE.CZ, () => { teCurtainHalf(t, -1, cur, o.foot ?? 1); teCurtainHalf(t, 1, cur, o.foot ?? 1); });
  put(TE.CZ - 6, () => teValance(t));
  put(TE.ZS - 2, () => { vplane(TEX.black, [-TE.PX, TE.ZS - 3], [TE.PX, TE.ZS - 3], TE.SY, TE.PIT.y); const a = PJ(-TE.PX, TE.SY + 6, TE.ZS - 4), b = PJ(TE.PX, TE.SY + 12, TE.ZS - 4); ctx.fillStyle = 'rgb(196,150,70)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); teFootlights(t, o.foot ?? 1); });
  put(TE.ZS - 20, () => { bill(TEX.frame, 0, 0, TE.ZS - 20); teMarquee(t, o.marquee ?? 1, o.chase ?? true); teApplause(t, o.applause ?? 0);
    if (o.clock !== undefined && o.clock !== null) { const c = toPx(PJ(TE.CLOCK.x, TE.CLOCK.y, TE.ZS - 22)), R = TE.CLOCK.r * PS(TE.ZS - 22) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); teClockFace(ctx, c[0], c[1], R, o.clock, t); ctx.restore(); T0(); const q = PJ(TE.CLOCK.x, TE.CLOCK.y, TE.ZS - 22); teHole(q[0], q[1], R / U * 2, .9); LGF(q[0], q[1], R / U * 2.4, '255,240,200', .25); } });
  vplane(TEX.wallS, [-TE.HX, TE.ZS - 21], [-1320, TE.ZS - 21], TE.CEIL, 0); vplane(TEX.wallS, [1320, TE.ZS - 21], [TE.HX, TE.ZS - 21], TE.CEIL, 0);
  /* el foso: fondo oscuro, el piano, los atriles con su lucecita y la barandilla con su faldón */
  put(TE.PIT.z1 - 1, () => { hplane(TEX.black, -TE.PX - 100, TE.PX + 100, TE.PIT.z0, TE.PIT.z1, TE.PIT.y); });
  if (o.piano && typeof drawPiano === 'function') put(o.piano.z, () => drawPiano(t, o.piano));
  for (const x of [-200, 150, 420]) put(1250, () => { const p = PJ(x, -40, 1250), s = PS(1250); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p[0] - 1.5 * s, p[1], 3 * s, 100 * s); ctx.fillRect(p[0] - 22 * s, p[1] - 4 * s, 44 * s, 28 * s); LGT(p[0], p[1], 90 * s, '255,230,170', .4); teHole(p[0], p[1], 120 * s, .5); });
  put(TE.PIT.z0 - 5, () => { const a = PJ(-TE.PX - 120, -90, TE.PIT.z0 - 5), b = PJ(TE.PX + 120, 0, TE.PIT.z0 - 5), s = PS(TE.PIT.z0); ctx.fillStyle = 'rgb(110,22,34)'; ctx.fillRect(a[0], a[1] + 8 * s, b[0] - a[0], b[1] - a[1] - 8 * s); ctx.fillStyle = 'rgba(30,6,10,.45)'; ctx.fillRect(a[0], b[1] - 16 * s, b[0] - a[0], 16 * s); for (let x = -TE.PX - 120; x <= TE.PX + 120; x += 140) cil3([x, 0, TE.PIT.z0 - 5], [x, -90, TE.PIT.z0 - 5], 3, [214, 170, 80], { shine: 1 }); cil3([-TE.PX - 120, -92, TE.PIT.z0 - 5], [TE.PX + 120, -92, TE.PIT.z0 - 5], 4.5, [214, 170, 80], { shine: 1 }); });
  /* la mesa del jurado */
  put(TE.JURY.z, () => { const J = TE.JURY; if (o.jury) o.jury(); sombraContacto(J.x0, J.x1, J.z, J.z + 60, { r: 18, a: .5 }); box3({ x0: J.x0, x1: J.x1, y0: -78, y1: 0, z0: J.z, z1: J.z + 60 }, { front: [60, 30, 30], top: [110, 70, 50], right: [50, 26, 26] });
    const p = PJ((J.x0 + J.x1) / 2, -40, J.z), s = PS(J.z); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(p[0] - 70 * s, p[1] - 14 * s, 140 * s, 28 * s); ctx.fillStyle = 'rgb(60,30,30)'; ctx.font = `${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('JURADO', p[0], p[1] + 1 * s);
    for (const x of [J.x0 + 70, (J.x0 + J.x1) / 2, J.x1 - 70]) { const l = PJ(x + 30, -100, J.z + 20); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(l[0] - 2 * s, l[1], 4 * s, 22 * s); ctx.fillStyle = 'rgb(40,120,60)'; ctx.beginPath(); ctx.ellipse(l[0], l[1], 12 * s, 6 * s, 0, PI, 0); ctx.fill(); LGT(l[0], l[1] + 10 * s, 100 * s, '255,230,170', .5); teHole(l[0], l[1] + 30 * s, 150 * s, .6); } });
  /* el patio de butacas (de espaldas: siluetas) */
  const people = o.audience !== false, cheer = o.cheer ?? 0;
  for (const [ri, z] of TE.ROWS.entries()) for (const side of [-1, 1]) for (let i = 0; i < 18; i++) { const x = side * (180 + i * 74 + (ri % 2) * 20); if (Math.abs(x) > 1560) continue;
    put(z, () => { if (people && hsh(i * 7 + ri, side) < .86) { const v = Math.floor(hsh(i, ri * 3 + side) * TEX.heads.length), j = cheer > 0 ? Math.max(0, Math.sin(t * 9 + i * 1.7 + ri)) * 16 * cheer : 0; bill(TEX.heads[v], x, -80 - j, z + 6, { k: .95 }); } bill(TEX.seat, x, 0, z); }); }
  /* los palcos con su público */
  teBoxes(t, -1, o.boxPeople || ((ys, sx) => teBoxHeads(t, ys, sx, cheer))); teBoxes(t, 1, o.boxPeople || ((ys, sx) => teBoxHeads(t, ys, sx, cheer)));
  /* apliques de las paredes y la araña */
  for (const sx of [-1, 1]) for (const z of [-100, 300, 700]) put(z, () => { const fl = parpadeo(t, z * .01 + sx * 3, 'vela'); teAplique(sx * (TE.HX - 2), z, house * fl); const p = PJ(sx * (TE.HX - 20), -380, z); LGT(p[0], p[1], 260 * PS(z), '255,210,150', .7 * house * fl); LGF(p[0], p[1], 40 * PS(z), '255,240,200', .6 * house * fl); teHole(p[0], p[1], 280 * PS(z), house); });
  const chL = { x: TE.CHAND.x, y: TE.CHAND.y + 330, z: TE.CHAND.z, r0: 120, rf: 700, yf: 0, col: [255, 222, 170], k: .35 * house, vol: .16, glow: 300 };
  put(TE.CHAND.z, () => { teArana(t, TE.CHAND.x, TE.CHAND.y, TE.CHAND.z, chL); const p = PJ(TE.CHAND.x, TE.CHAND.y + 160, TE.CHAND.z); LGT(p[0], p[1], 900 * PS(TE.CHAND.z), '255,220,170', .6 * house); LGF(p[0], p[1], 260 * PS(TE.CHAND.z), '255,240,210', .5 * house + .08); teHole(p[0], p[1], 700 * PS(TE.CHAND.z), .4 + .6 * house); });
  /* las señales de salida */
  for (const sx of [-1, 1]) put(0, () => { const p = PJ(sx * (TE.HX - 2), -260, 1000), s = PS(1000); ctx.fillStyle = 'rgb(40,200,110)'; ctx.fillRect(p[0] - 34 * s, p[1] - 12 * s, 68 * s, 24 * s); ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(4, 14 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SALIDA', p[0], p[1]); LGF(p[0], p[1], 60 * s, '60,255,140', .35); teHole(p[0], p[1], 80 * s, .7); });
  if (o.ghostLight !== undefined) put(o.ghostLight.z ?? 1800, () => teGhostLight(t, o.ghostLight.x ?? 0, o.ghostLight.z ?? 1800, o.ghostLight.k ?? 1));
  teFog(t, o.fog ?? 0);
  if (o.items) o.items(put, t);
  flush();
  /* después de lo sólido: humo, la oscuridad de la sala y lo que brilla en ella */
  if (o.fx0) o.fx0(t);
  for (const L of WB) teHaz(L);
  /* sobre las tablas, la luz de las candilejas sube desde el borde del escenario (abajo del cuadro) */
  if (enEscena && (o.foot ?? 1) > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, H, 0, H * .74); g.addColorStop(0, `rgba(255,200,130,${.18 * (o.foot ?? 1)})`); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.fillRect(0, H * .74, W, H * .26); ctx.restore(); T0(); }
  if (o.follow) teFollow(t, ...o.follow);
  lightsComp(0);   // la luz antes que el velo: así la oscuridad de la sala también apaga su resplandor (si no, las butacas quedan lechosas)
  teVeil(lerp(.86, 0, house) * (o.dark ?? 1));
  teMovers(t, o.movers ?? 0, o.moverMode);
  if ((o.haze ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(${(o.hazeCol || [120, 110, 160]).join(',')},${.12 * o.haze})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  teLasers(t, o.lasers ?? 0, o.laserOpts || {});
  teMirror(t, o.mirror ?? 0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
/* público de los palcos (siluetas iluminadas por el escenario) */
function teBoxHeads(t, ys, sx, cheer) { for (let i = 0; i < 4; i++) { const z = TE.BOX.z0 + 70 + i * 100, x = sx * (TE.BOX.x + 60 + (i % 2) * 40); if (hsh(i, ys + sx) < .2) continue; const j = cheer > 0 ? Math.max(0, Math.sin(t * 9 + i * 2)) * 10 * cheer : 0; bill(TEX.heads[(i + (ys < -600 ? 3 : 0)) % TEX.heads.length], x, ys - 90 - j, z, { k: .9 }); } }
/* =========================== EL CONTRAPLANO: LA SALA VISTA DESDE EL ESCENARIO =========================== */
const TP = { ROWS: [300, 400, 500, 600, 700, 800, 900], ZW: 1300, BAL: { y: -470, z0: 980, z1: 1300 }, BOOTH: { y: -900, z: 1295 } };
const TP_POOL = ['mateo', 'ines', 'lucia', 'anselmo', 'carmen', 'ivan', 'nora', 'becario', 'clemencia', 'bruno', 'brote', 'aguada', 'rosa', 'tetera', 'teo', 'valeria'];
function drawPlatea(t, o = {}) {
  lightsBegin(); T0(); TEV.holes = []; TEV.rects = [];
  const house = clamp(o.house ?? .2), cheer = o.cheer ?? 0, stage = clamp(o.stage ?? 1);
  hplane(TEX.ceil, -TE.HX, TE.HX, 0, TP.ZW, TE.CEIL);
  vplane(TEX.wall, [-TE.HX, 0], [-TE.HX, TP.ZW], TE.CEIL, 0); vplane(TEX.wall, [TE.HX, TP.ZW], [TE.HX, 0], TE.CEIL, 0);
  vplane(TEX.wallS, [-TE.HX, TP.ZW], [TE.HX, TP.ZW], TE.CEIL, 0);
  hplane(TEX.carpet, -TE.HX, TE.HX, 0, TP.ZW, 0);
  teCenefas(0, TP.ZW); teMolduras(false, [[-TE.HX, 0], [-TE.HX, TP.ZW]], [[-TE.HX, TP.ZW], [TE.HX, TP.ZW]], [[TE.HX, TP.ZW], [TE.HX, 0]]);   // (el rincón queda tapado por el público)
  /* las puertas del fondo con su letrero y la cabina de los cañones */
  for (const sx of [-1, 1]) { const r = teRect(sx * 1100 - 110, -260, sx * 1100 + 110, 0, TP.ZW - 2); ctx.fillStyle = 'rgb(70,30,24)'; ctx.fillRect(...r); ctx.fillStyle = 'rgb(196,150,70)'; ctx.fillRect(r[0] + r[2] / 2 - 2 * U * PS(TP.ZW), r[1], 4 * U * PS(TP.ZW), r[3]);
    const e = PJ(sx * 1100, -300, TP.ZW - 3), s = PS(TP.ZW); ctx.fillStyle = 'rgb(40,200,110)'; ctx.fillRect(e[0] - 34 * s, e[1] - 12 * s, 68 * s, 24 * s); ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(4, 14 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SALIDA', e[0], e[1]); teHole(e[0], e[1], 90 * s, .8); LGF(e[0], e[1], 60 * s, '60,255,140', .35); }
  { const r = teRect(-300, TP.BOOTH.y - 90, 300, TP.BOOTH.y + 60, TP.BOOTH.z); ctx.fillStyle = 'rgb(20,18,24)'; ctx.fillRect(...r); for (const x of [-150, 150]) { const p = PJ(x, TP.BOOTH.y, TP.BOOTH.z - 2); const k = o.followGlare ?? .7; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 90 * PS(TP.BOOTH.z)); g.addColorStop(0, `rgba(255,255,240,${k})`); g.addColorStop(1, 'rgba(255,255,240,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 90 * PS(TP.BOOTH.z), p[1] - 90 * PS(TP.BOOTH.z), 180 * PS(TP.BOOTH.z), 180 * PS(TP.BOOTH.z)); ctx.restore(); teHole(p[0], p[1], 120 * PS(TP.BOOTH.z), k); } }
  /* el público: butacas de cara y la gente sentada (lista o.audience [[id, fila, x, f]] + relleno) */
  const seated = (id, x, z, f = {}, seed = 0) => { const c = elencoCanvas(id, { blink: blinkAt0(t, seed), happy: cheer > .3, ...f }), cell = pxCell(id, z), j = cheer > 0 ? Math.max(0, Math.sin(t * 8.5 + seed * 1.7)) * 14 * cheer : 0, [fx, fy] = pxFoot(x, 42 + j, z);
    pxBlit(c, fx, fy, cell, { flip: x > 0 }); };
  const named = new Map((o.audience || []).map(a => [a[1] + ':' + a[2], a]));
  for (const [ri, z] of TP.ROWS.entries()) for (const side of [-1, 1]) for (let i = 0; i < 16; i++) { const x = side * (180 + i * 80 + (ri % 2) * 22); if (Math.abs(x) > 1500) continue;
    put(z, () => { bill(TEX.seatF, x, 0, z); const key = ri + ':' + Math.round(x), nm = named.get(key);
      if (nm) seated(nm[0], x, z - 8, nm[3] || {}, i * 3 + ri);
      else if (o.fill !== false && hsh(i * 5 + ri, side + 9) < .82) seated(TP_POOL[Math.floor(hsh(i * 13 + ri, side) * TP_POOL.length)], x, z - 8, {}, i * 7 + ri); }); }
  /* el anfiteatro: su antepecho dorado y el público de arriba */
  put(TP.BAL.z0 - 2, () => { const B = TP.BAL; hplane(TEX.carpet, -TE.HX, TE.HX, B.z0, TP.ZW, B.y); for (let i = 0; i < 26; i++) { const x = -1500 + i * 120, z = B.z0 + 120 + (i % 2) * 80; if (hsh(i, 31) < .2) continue; const id = TP_POOL[Math.floor(hsh(i, 32) * TP_POOL.length)], c = elencoCanvas(id, { happy: cheer > .3, blink: blinkAt0(t, i) }), j = cheer > 0 ? Math.max(0, Math.sin(t * 8 + i)) * 10 * cheer : 0, [fx, fy] = pxFoot(x, -B.y + 70 + j, z); pxBlit(c, fx, fy, pxCell(id, z), {}); }
    const F = teRect(-TE.HX, B.y - 100, TE.HX, B.y + 50, B.z0); { const gg = ctx.createLinearGradient(0, F[1], 0, F[1] + F[3]); gg.addColorStop(0, 'rgb(246,214,140)'); gg.addColorStop(.12, 'rgb(186,138,62)'); gg.addColorStop(.85, 'rgb(150,104,44)'); gg.addColorStop(1, 'rgb(86,56,22)'); ctx.fillStyle = gg; } ctx.fillRect(...F); ctx.fillStyle = 'rgb(120,26,38)'; ctx.fillRect(F[0], F[1] + F[3] * .2, F[2], F[3] * .6);
    { const gr = ctx.createLinearGradient(0, F[1] + F[3] * .2, 0, F[1] + F[3] * .8); gr.addColorStop(0, 'rgba(20,0,6,.45)'); gr.addColorStop(.3, 'rgba(255,160,170,.08)'); gr.addColorStop(1, 'rgba(20,0,6,.3)'); ctx.fillStyle = gr; ctx.fillRect(F[0], F[1] + F[3] * .2, F[2], F[3] * .6); }
    { const sh = teRect(-TE.HX, B.y + 50, TE.HX, B.y + 90, B.z0 + 2), gs = ctx.createLinearGradient(0, sh[1], 0, sh[1] + sh[3]); gs.addColorStop(0, 'rgba(20,6,10,.55)'); gs.addColorStop(1, 'rgba(20,6,10,0)'); ctx.fillStyle = gs; ctx.fillRect(...sh); } for (let x = -1800; x <= 1800; x += 200) { const p = PJ(x, B.y - 25, B.z0 - 1); ctx.fillStyle = 'rgba(214,170,80,.9)'; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * PS(B.z0), 0, TAU); ctx.fill(); } });
  /* los palcos a los lados (los más cercanos al escenario) */
  for (const sx of [-1, 1]) for (const ys of TE.BOX.ys) put(400, () => { const x = sx * TE.BOX.x; vplane(TEX.wallS, sx < 0 ? [-TE.HX, 640] : [TE.HX, 160], sx < 0 ? [-TE.HX, 160] : [TE.HX, 640], ys - 330, ys);
    for (let i = 0; i < 3; i++) { const z = 220 + i * 150, id = TP_POOL[(i * 5 + (ys < -600 ? 7 : 0) + (sx > 0 ? 3 : 0)) % TP_POOL.length], c = elencoCanvas(id, { happy: cheer > .3 }), [fx, fy] = pxFoot(sx * (TE.BOX.x + 70), -ys + 40, z); pxBlit(c, fx, fy, pxCell(id, z), { flip: sx > 0 }); }
    const F = poly3([[x, ys - 110, 640], [x, ys - 110, 160], [x, ys + 20, 160], [x, ys + 20, 640]]); if (F) { ctx.fillStyle = 'rgb(176,128,56)'; ctx.fill(F); } });
  const chP = { x: 0, y: TE.CHAND.y + 330, z: 500, r0: 120, rf: 560, yf: 0, col: [255, 222, 170], k: .35 * house, vol: .16, glow: 300 };
  put(500, () => { teArana(t, 0, TE.CHAND.y, 500, chP); const p = PJ(0, TE.CHAND.y + 160, 500); LGT(p[0], p[1], 900 * PS(500), '255,220,170', .6 * house); LGF(p[0], p[1], 260 * PS(500), '255,240,210', .5 * house + .1); teHole(p[0], p[1], 700 * PS(500), .4 + .6 * house); });
  for (const sx of [-1, 1]) for (const z of [700, 1100]) put(z, () => { const fl = parpadeo(t, z * .01 + sx * 5, 'vela'); teAplique(sx * (TE.HX - 2), z, house * fl); const p = PJ(sx * (TE.HX - 20), -380, z); LGT(p[0], p[1], 260 * PS(z), '255,210,150', .7 * house * fl); teHole(p[0], p[1], 280 * PS(z), house); });
  /* el primer plano: la barandilla del foso */
  put(120, () => { const s = PS(120), b = PJ(0, 0, 120)[1]; for (let x = -1800; x <= 1800; x += 160) { const p = PJ(x, -90, 120), w = 6 * s; ctx.fillStyle = 'rgb(176,128,56)'; ctx.fillRect(p[0] - w / 2, p[1], w, b - p[1]); ctx.fillStyle = 'rgba(255,240,190,.7)'; ctx.fillRect(p[0] - w * .3, p[1], w * .22, b - p[1]); ctx.fillStyle = 'rgba(70,40,10,.6)'; ctx.fillRect(p[0] + w * .22, p[1], w * .28, b - p[1]); } cil3([-TE.HX, -92, 120], [TE.HX, -92, 120], 4.5, [214, 170, 80], { shine: 1 }); });
  if (o.items) o.items(put, t);
  flush();
  /* la luz que llega del escenario a la cara del público: una franja cálida en las primeras filas */
  { const r = teRect(-TE.HX, -330, TE.HX, 60, 500); teHoleRect(r[0], r[1], r[0] + r[2], r[1] + r[3], .5 * stage, 120); const c = PJ(0, -150, 450); LGT(c[0], c[1], 1400 * PS(450), (o.stageCol || [255, 220, 170]).join(','), .25 * stage); }
  if (o.fx0) o.fx0(t);
  teVeil(lerp(.8, 0, house));
  lightsComp(0);
  teMirror(t, o.mirror ?? 0, 0, -980, 260);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
const blinkAt0 = (t, k = 0) => ((t + hsh(k, 7) * 3) % (3 + hsh(k, 8) * 1.2)) < .12;

/* =========================== ENTRE BAMBALINAS =========================== */
function drawBastidores(t, o = {}) {
  lightsBegin(); T0(); TEV.holes = []; TEV.rects = [];
  const murmur = o.murmur ?? 1;
  hplane(TEX.boards, -1500, 1500, 0, 1200, 0); vplane(TEX.black, [-1500, 1200], [1500, 1200], -1100, 0);
  vplane(TEX.black, [-1500, 0], [-1500, 1200], -1100, 0); vplane(TEX.black, [1500, 1200], [1500, 0], -1100, 0);
  rinconSombra([-1500, 1200], [1500, 1200], { h: 40, d: 60, a: .5 }); rinconSombra([-1500, 0], [-1500, 1200], { h: 30, d: 50, a: .45 }); rinconSombra([1500, 1200], [1500, 0], { h: 30, d: 50, a: .45 });
  /* las luces de trabajo azules del peine: un cono que llega al suelo y deja su charco */ const WL = [[-700, 400], [700, 400], [0, 900]].map(([x, z], i) => ({ x, y: -1000, z, r0: 18, rf: 300, yf: 0, col: [110, 140, 220], k: .42 * parpadeo(t, 7 + i, 'bombilla'), vol: .14, glow: 120 }));
  for (const L of WL) conoLuz(L);
  /* el revés del telón: terciopelo más oscuro, sus costuras y la luz de la sala por abajo */
  { const r = teRect(-1050, -880, 1050, 0, 1100); ctx.drawImage(TEX.telonB.c, ...r);
    /* el resplandor de la sala que sube por el bajo de los pliegues */ if (murmur > .01) { const y0 = r[1] + r[3] * .88, gv = ctx.createLinearGradient(0, y0, 0, r[1] + r[3]); gv.addColorStop(0, 'rgba(255,170,110,0)'); gv.addColorStop(1, `rgba(255,190,130,${.22 * murmur})`); ctx.fillStyle = gv; ctx.fillRect(r[0], y0, r[2], r[3] * .12); }
    const m = PJ(0, -8, 1099); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(m[0] - 2 * PS(1100), r[1], 4 * PS(1100), r[3]);
    const lk = teRect(-1050, -14, 1050, 0, 1098); const lg = ctx.createLinearGradient(0, lk[1], 0, lk[1] + lk[3]); lg.addColorStop(0, 'rgba(255,200,130,0)'); lg.addColorStop(1, `rgba(255,214,150,${.7 * murmur})`); ctx.fillStyle = lg; ctx.fillRect(...lk);
    teHoleRect(lk[0], lk[1] - 20, lk[0] + lk[2], lk[1] + lk[3], .5 * murmur, 30); for (let x = -900; x <= 900; x += 300) { const p = PJ(x, -10, 1090); LGT(p[0], p[1], 260 * PS(1090), '255,200,130', .3 * murmur); }
    /* el pie del telón arrastrando por las tablas: bolsas de terciopelo con su sombra; entre ellas se cuela la luz de la sala */
    const hemS = new Path2D(), hemP = new Path2D(); for (let i = 0; i < 30; i++) { if (i % 4 === 3) continue; const xa = -1050 + i * 70, xb = xa + 70, d = 10 + hsh(i, 61) * 18, pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([lerp(xa, xb, u), -.6, 1100 - d * Math.sin(u * PI)]); } pts.push([xb, -.6, 1100], [xa, -.6, 1100]);
      const sh = poly3(pts.map(([x, y, z]) => [x + 4, y + .2, z - 6])); if (sh) hemS.addPath(sh); const P = poly3(pts); if (P) hemP.addPath(P); }
    { const a = PJ(0, 0, 1072), b = PJ(0, 0, 1100), gr = ctx.createLinearGradient(0, b[1], 0, a[1]); gr.addColorStop(0, 'rgb(70,10,20)'); gr.addColorStop(1, 'rgb(36,4,12)'); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill(hemS); ctx.fillStyle = gr; ctx.fill(hemP); }
    /* la línea de telón (cinta blanca a trozos), las marcas, los cables con su cinta */
    { const L = new Path2D(); for (let x = -1000; x < 1000; x += 60) { const P = poly3([[x, -.4, 1072], [x + 30, -.4, 1072], [x + 30, -.4, 1066], [x, -.4, 1066]]); if (P) L.addPath(P); } ctx.fillStyle = 'rgba(236,236,230,.75)'; ctx.fill(L); }
    teMarcas(TE_MARCASB, 0); teCables(TE_CABLESB, 0); }
  /* las cajas de flete delante del telón (detrás de la franja por donde se pasa) */
  TE_FLIGHT.forEach(([x, z, w, d, h, y0], i) => put(z + d / 2 - (y0 ? 1e-3 * -y0 : 0) - i * 1e-4, () => teFlight(x, z, w, d, h, y0)));
  /* las patas negras y las varas del peine con sus cuerdas y sacos (lado derecho) */
  for (const [z, sx] of [[300, -1], [300, 1], [700, -1], [700, 1]]) put(z, () => { const r = teRect(sx < 0 ? -1500 : 1050, -1100, sx < 0 ? -1050 : 1500, 0, z); ctx.fillStyle = 'rgb(18,16,20)'; ctx.fillRect(...r); });
  put(950, () => { const s = PS(950); for (let i = 0; i < 9; i++) { const x = 1300 + i * 18, yb = -60 - (i % 3) * 120, b = PJ(x, yb, 950); cil3([x, -1100, 950], [x, yb, 950], 1.2, [200, 184, 150], { shine: .6 }); const gs = ctx.createRadialGradient(b[0] - 3 * s, b[1] + 6 * s, 1, b[0], b[1] + 10 * s, 15 * s); gs.addColorStop(0, 'rgb(196,166,120)'); gs.addColorStop(1, 'rgb(110,86,56)'); ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(b[0], b[1] + 10 * s, 9 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(60,40,20,.6)'; ctx.lineWidth = Math.max(.5, s); ctx.beginPath(); ctx.moveTo(b[0] - 7 * s, b[1] + 2 * s); ctx.lineTo(b[0] + 7 * s, b[1] + 2 * s); ctx.stroke(); }
    for (const [x, n] of [[1320, 3], [1420, 2]]) { sombraContacto(x - 24, x + 24, 1000, 1030, { r: 10, a: .55 }); for (let k = 0; k < n; k++) box3({ x0: x - 22, x1: x + 22, y0: -10 - k * 10, y1: -k * 10 - .5, z0: 1002, z1: 1028 }, { front: [56, 56, 60], top: [86, 86, 92], left: [44, 44, 48] }); }
    const rail = teRect(1280, -110, 1480, -90, 950); ctx.fillStyle = 'rgb(90,70,50)'; ctx.fillRect(...rail); ctx.fillStyle = 'rgba(255,220,180,.25)'; ctx.fillRect(rail[0], rail[1], rail[2], Math.max(.5 / U, 2 * s)); for (let i = 0; i < 9; i++) { const p = PJ(1300 + i * 18, -116, 949); ctx.fillStyle = 'rgb(220,220,220)'; ctx.fillRect(p[0] - 1.5 * s, p[1] - 6 * s, 3 * s, 14 * s); } });
  /* la mesa del regidor: flexo, guion, luces de aviso (roja: espera; verde: ¡adentro!) */
  put(800, () => { mueble3D({ x0: -1260, x1: -1020, y0: -100, y1: 0, z0: 800, z1: 880 }, { front: TEX.mesaR, top: [80, 76, 86], right: [40, 36, 44] }, { r: 22, a: .6 }); teCanto(-1260, -1020, -100, 800); const s = PS(800), l = PJ(-1080, -150, 830);
    ctx.strokeStyle = 'rgb(60,60,66)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(l[0], l[1] + 50 * s); ctx.lineTo(l[0] - 10 * s, l[1]); ctx.lineTo(l[0] + 20 * s, l[1] - 10 * s); ctx.stroke(); LGT(l[0] + 20 * s, l[1], 160 * s, '120,170,255', .6); teHole(l[0] + 20 * s, l[1] + 30 * s, 200 * s, .8);
    const g = PJ(-1200, -102, 840); ctx.fillStyle = 'rgb(240,236,220)'; ctx.fillRect(g[0], g[1] - 4 * s, 60 * s, 8 * s); for (const [x, c, on] of [[-1240, '255,60,60', o.cue === 'rojo'], [-1215, '60,255,120', o.cue === 'verde']]) { const p = PJ(x, -180, 805); ctx.fillStyle = on ? `rgb(${c})` : 'rgb(60,60,60)'; ctx.beginPath(); ctx.arc(p[0], p[1], 6 * s, 0, TAU); ctx.fill(); if (on) { LGF(p[0], p[1], 60 * s, c, .6); teHole(p[0], p[1], 90 * s, .9); } } });
  /* el espejo de camerino con bombillas */
  put(500, () => { const r = teRect(-1480, -260, -1250, -80, 500), s = PS(500); ctx.fillStyle = 'rgb(60,50,40)'; ctx.fillRect(r[0] - 6 * s, r[1] - 6 * s, r[2] + 12 * s, r[3] + 12 * s); const g = ctx.createLinearGradient(r[0], r[1], r[0] + r[2], r[1] + r[3]); g.addColorStop(0, 'rgb(150,170,190)'); g.addColorStop(1, 'rgb(70,80,100)'); ctx.fillStyle = g; ctx.fillRect(...r);
    { const gg = ctx.createLinearGradient(r[0], r[1], r[0] + r[2] * .6, r[1] + r[3]); gg.addColorStop(.3, 'rgba(255,255,255,0)'); gg.addColorStop(.42, 'rgba(255,255,255,.22)'); gg.addColorStop(.5, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(...r); }
    for (let i = 0; i <= 6; i++) for (const y of [r[1] - 3 * s, r[1] + r[3] + 3 * s]) { const x = r[0] + i / 6 * r[2], k = i === 4 && y > r[1] ? parpadeo(t, 3, 'fluor') : 1; ctx.fillStyle = `rgba(255,240,200,${.35 + .65 * k})`; ctx.beginPath(); ctx.arc(x, y, 4 * s, 0, TAU); ctx.fill(); if (k > .5) LGF(x, y, 14 * s, '255,236,190', .35); } const c = PJ(-1365, -170, 500); LGT(c[0], c[1], 260 * s, '255,230,180', .6); teHole(c[0], c[1], 300 * s, .9);
    /* el tocador: tablero con la caja de maquillaje, la peluca en su cabeza de corcho y el taburete delante */
    mueble3D({ x0: -1490, x1: -1240, y0: -74, y1: -66, z0: 440, z1: 500 }, { front: [86, 62, 44], top: [120, 90, 64] }, { y: 0, r: 30, a: .5 }); for (const x of [-1480, -1250]) box3({ x0: x - 4, x1: x + 4, y0: -66, y1: 0, z0: 446, z1: 454 }, { front: [70, 50, 36] });
    { const q = PJ(-1430, -74, 470); ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(q[0] - 16 * s, q[1] - 10 * s, 32 * s, 10 * s); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['rgb(230,120,140)', 'rgb(250,220,180)', 'rgb(140,90,200)', 'rgb(240,240,240)'][i]; ctx.fillRect(q[0] - 13 * s + i * 7 * s, q[1] - 8 * s, 5 * s, 5 * s); }
      const h2 = PJ(-1300, -74, 470); ctx.fillStyle = 'rgb(196,160,120)'; ctx.fillRect(h2[0] - 2 * s, h2[1] - 18 * s, 4 * s, 18 * s); ctx.beginPath(); ctx.ellipse(h2[0], h2[1] - 28 * s, 10 * s, 12 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,170,60)'; ctx.beginPath(); ctx.ellipse(h2[0], h2[1] - 32 * s, 13 * s, 11 * s, 0, PI * .9, PI * 2.1); ctx.fill(); }
    sombraContacto(-1385, -1335, 395, 435, { r: 16, a: .5, round: true }); cil3([-1360, -46, 415], [-1360, -40, 415], 22, [60, 40, 44], { shine: .5 }); for (const [dx, dz] of [[-15, -12], [15, -12], [-15, 12], [15, 12]]) cil3([-1360 + dx * .7, -40, 415 + dz * .7], [-1360 + dx, 0, 415 + dz], 1.8, [150, 150, 156], { shine: 1 }); });
  /* el burro de vestuario */
  put(620, () => { const s = PS(620); sombraContacto(1070, 1310, 590, 650, { r: 26, a: .5 }); const met = [170, 170, 180];
    for (const x of [1080, 1300]) { cil3([x, -12, 590], [x, -12, 650], 2.2, met); cil3([x, -12, 620], [x, -192, 620], 2.4, met, { shine: 1 }); for (const z of [590, 650]) cil3([x, -12, z], [x, 0, z], 3.2, [40, 40, 44], { shine: .3 }); } cil3([1080, -192, 620], [1300, -192, 620], 2.4, met, { shine: 1 });
    for (let i = 0; i < 7; i++) { const x = 1100 + i * 30, p = PJ(x, -186, 619), col = [[200, 60, 90], [60, 120, 200], [240, 200, 80], [120, 190, 120], [240, 240, 240], [160, 100, 200], [240, 140, 60]][i], sw = Math.sin(t * .9 + i) * 1.5 * s;
      ctx.strokeStyle = 'rgb(120,120,130)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * s, 3 * s, PI, TAU); ctx.stroke();
      const P = new Path2D(); P.moveTo(p[0] - 10 * s, p[1]); P.lineTo(p[0] + 10 * s, p[1]); P.lineTo(p[0] + 14 * s + sw, p[1] + 90 * s); P.lineTo(p[0] - 14 * s + sw, p[1] + 90 * s); P.closePath(); const gr = ctx.createLinearGradient(p[0] - 14 * s, 0, p[0] + 14 * s, 0); gr.addColorStop(0, cssc(shc(col, -.4))); gr.addColorStop(.4, cssc(shc(col, .1))); gr.addColorStop(1, cssc(shc(col, -.3))); ctx.fillStyle = gr; ctx.fill(P);
      ctx.strokeStyle = cssc(shc(col, -.45), .6); ctx.lineWidth = Math.max(.5, .8 * s); ctx.beginPath(); for (const f of [-.4, .1, .5]) { ctx.moveTo(p[0] + f * 10 * s, p[1] + 10 * s); ctx.lineTo(p[0] + f * 14 * s + sw, p[1] + 88 * s); } ctx.stroke(); } });
  /* la mesa de utilería con cosas de los números */
  put(900, () => { mueble3D({ x0: 800, x1: 1020, y0: -80, y1: 0, z0: 900, z1: 960 }, { front: TEX.mesaU, top: [100, 76, 60], left: [60, 44, 34] }, { r: 22, a: .6 }); teCanto(800, 1020, -80, 900); const s = PS(900);
    { const L = PJ(810, -60, 899); ctx.fillStyle = 'rgb(240,236,220)'; ctx.fillRect(L[0], L[1], 84 * s, 18 * s); ctx.fillStyle = 'rgb(40,30,30)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Caveat", cursive`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('UTILERÍA · NO TOCAR', L[0] + 2 * s, L[1] + 9 * s); }
    for (const [x, c, w, h] of [[830, 'rgb(214,176,120)', 50, 6], [890, 'rgb(250,206,60)', 26, 26], [940, 'rgb(240,90,100)', 18, 30], [990, 'rgb(90,180,240)', 18, 30]]) { const p = PJ(x, -80 - h, 902); ctx.fillStyle = c; ctx.fillRect(p[0] - w / 2 * s, p[1], w * s, h * s); } });
  /* luces de trabajo azules */
  for (const [x, z] of [[-700, 400], [700, 400], [0, 900]]) { const p = PJ(x, -900, z); LGT(p[0], p[1] + 700 * PS(z), 600 * PS(z), '110,140,220', .35); teHole(p[0], p[1] + 800 * PS(z), 700 * PS(z), .55); }
  polvoSala(t, { x0: -1100, x1: 1100, y0: -1000, y1: -20, z0: 300, z1: 1050 }, { n: 160, seed: 23, dim: .03, bright: .9, size: 1.2, dcol: [150, 170, 220] });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  for (const L of WL) teHaz(L);
  lightsComp(0);
  teVeil(.75, [8, 10, 22]);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
