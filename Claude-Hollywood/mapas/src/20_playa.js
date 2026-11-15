/* =====================================================================
   MAPAS DE ALMAGRE · LA PLAYA (zona compartida entre películas)
   Planta (cm, la cámara mira al mar, hacia +z):
     · el paseo marítimo de tablas: z 150…420, a 40 cm sobre la arena (y −40), con barandilla y farolas en z 410;
     · la arena seca de z 420 a 1550 (y 0) y la mojada hasta la orilla, que va y viene alrededor de z 1700;
     · el mar desde la orilla hasta el horizonte; un cabo a la derecha (x 5000…14000, z 9000) con el faro en x 8200;
     · el muelle de madera en x −1800…−1600, de z 1450 a 3600, sobre pilotes (tablero en y −120);
     · la torre del socorrista en (900, z 1150; patas de ±110 × ±80, plataforma a 3 m, escalera a la derecha hacia z 975);
       el chiringuito «La Ola» en (−900, z 900; caseta x ±240, z 840…1020, tejado que vuela hasta z 770); palmeras en el paseo.
   drawPlaya(t, o): o.ren (0 sucia y rota … 1 renovada), o.sunset (0 mediodía … 1 atardecer), o.items(put, t), o.fx(t), o.umbrellas,
     o.tide (0 … 1: el mar se retira hasta 36 m y deja el fondo al aire, con charcas, estrellas y peces que saltan; «Solo se nada dos veces»),
     o.gaviotas (false: sin las gaviotas posadas en la orilla).
   La pasada de calidad (noviembre de 2026): arena con ondas, huellas, conchas y algas (matSand); la arena mojada brilla con el cielo y, por donde
     acaba de retirarse el agua, hace de espejo; la orilla va y viene con su espuma de encaje, el agua somera deja ver el fondo; el mar tiene
     rizos, olas con cara y cresta, y el camino del sol (largo y dorado al atardecer); tablones del paseo con clavos y arena en las rendijas
     (matBoardwalk), el canto con su sombra en la arena; barandilla y farolas de hierro con volumen (farola3D, encendidas al atardecer);
     torre y chiringuito con sal y mugre, patas y postes redondos, sombra de contacto bajo todo; nubes vivas y gaviotas en la orilla.
   Personajes: en la arena y 0 (z 600…1400), en el paseo y 40 (z 200…400), en el agua y 30 (z 1750…1900).
   ===================================================================== */
const PY = { ZB0: 150, ZB1: 420, BY: -40, ZW: 1700, ZS: 1550, TOWER: { x: 900, z: 1150 }, BAR: { x: -900, z: 900 }, PIER: { x0: -1800, x1: -1600, z0: 1450, z1: 3600, y: -120 },
  PALMS: [[-1500, 300], [1600, 320], [-3200, 330], [3300, 300]], LAMPS: [[-2400, 410], [-600, 410], [1200, 410], [2800, 410]],
  UMB: [[-300, 1000, 0], [300, 1250, 1], [1500, 900, 2], [-1300, 1300, 3], [2300, 1200, 0], [-2400, 1000, 1]] };
const PYX = {};
/* la orilla: z de la línea del agua en x (va y viene con un periodo de ~6 s) */
const pyShore = (x, t) => PY.ZW + Math.sin(x * .0016 + 1.3) * 40 + Math.sin(t * 1.05 + x * .0004) * 55;
/* la arena vieja de un color (se conserva por si alguien la pide); la playa usa matSand con su camino de huellas */
function paintSand(w, h, seed, wet) { const T = tex(w, h, .9), g = T.g, r = mulberry32(seed); g.fillStyle = wet ? 'rgb(196,170,128)' : 'rgb(238,214,166)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 60; i++) { g.fillStyle = `rgba(${r() < .5 ? '170,140,100' : '255,246,220'},${r() * .35})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; g.strokeStyle = 'rgba(180,150,110,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 10, x + 120, y); g.stroke(); }
  return T; }
/* la arena seca (z 420…1550): matSand con huellas que bajan del paseo a la orilla, y encima lo que el uso deja: la arena más removida y oscura al pie
   del paseo, montoncitos de algas secas en la línea de la pleamar (cerca de la arena mojada) y alguna colilla de sombrilla (los agujeros) */
/* una loseta de w × h a partir de otra de la mitad (pintada con matSand, cuyo grano cuesta por superficie) puesta cuatro veces en espejo: sale
   continua por los cuatro bordes y se pinta en una cuarta parte del tiempo */
function pyEspejo(B, w, h, d) { const T = tex(w, h, d), g = T.g; g.setTransform(1, 0, 0, 1, 0, 0); const cw = T.c.width / 2, ch = T.c.height / 2;
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.save(); g.translate(cw, ch); g.scale(sx, sy); g.drawImage(B.c, 0, 0, cw, ch); g.restore(); }
  g.setTransform(d, 0, 0, d, 0, 0); return T; }
function pyArenaPaint() {
  const T = pyEspejo(matSand(600, 350, { seed: 320, d: .6, shells: 22 }), 1200, 700, .6), g = T.g, r = mulberry32(324);
  for (const [x0, y0, x1, y1] of [[140, 690, 900, 10], [1020, 690, 560, 20], [300, 680, 80, 300]]) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / 22); for (let i = 0; i < n; i++) { const u = (i + .5) / n, sd = i % 2 ? 1 : -1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, x = x0 + ux * L * u - uy * sd * 6, y = y0 + uy * L * u + ux * sd * 6; g.save(); g.translate(x, y); g.rotate(Math.atan2(uy, ux) + PI / 2); g.fillStyle = 'rgba(110,86,52,.2)'; g.beginPath(); g.ellipse(0, 0, 3, 5, 0, 0, TAU); g.fill(); g.restore(); } }
  g.save(); g.globalCompositeOperation = 'multiply'; { const gr = g.createLinearGradient(0, 700, 0, 600); gr.addColorStop(0, 'rgba(150,120,90,.4)'); gr.addColorStop(1, 'rgba(150,120,90,0)'); g.fillStyle = gr; g.fillRect(0, 600, 1200, 100); }
  for (let i = 0; i < 40; i++) { const x = r() * 1200, y = 80 + r() * 560, rr = 20 + r() * 50, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(170,140,100,.22)'); gr.addColorStop(1, 'rgba(170,140,100,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  for (let i = 0; i < 70; i++) { const x = r() * 1200, y = r() * 28; g.strokeStyle = cssc(pick3(r, [[70, 64, 40], [96, 84, 50], [60, 70, 46]]), .5 + r() * .3); g.lineWidth = .8 + r(); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 4, y - 3, x + 8, y + 3, x + 12 + r() * 10, y + (r() - .5) * 3); g.stroke(); }
  for (let i = 0; i < 10; i++) { const x = r() * 1200, y = 150 + r() * 450; g.fillStyle = 'rgba(120,96,64,.4)'; g.beginPath(); g.ellipse(x, y, 3, 2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,246,226,.35)'; g.beginPath(); g.ellipse(x - 2, y + 1.5, 4, 2.4, 0, 0, PI); g.fill(); }
  return T; }
function paintPalm(seed) { const S = spr([-320, -820, 320, 4], .6), g = S.g, r = mulberry32(seed); g.strokeStyle = 'rgb(130,100,70)'; g.lineCap = 'round';
  for (let k = 0; k < 24; k++) { const u = k / 24, x = Math.sin(u * 1.6) * 60, y = -u * 640; g.lineWidth = 26 - u * 10; g.beginPath(); g.moveTo(Math.sin((k - 1) / 24 * 1.6) * 60, -(k - 1) / 24 * 640); g.lineTo(x, y); g.stroke(); g.strokeStyle = k % 2 ? 'rgb(120,90,62)' : 'rgb(140,110,78)'; }
  const tx = Math.sin(1.6) * 60, ty = -640; for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * .42 + (r() - .5) * .1, L = 240 + r() * 60; g.strokeStyle = 'rgb(60,120,60)'; g.lineWidth = 5; g.beginPath(); g.moveTo(tx, ty); const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .5 + 120; g.quadraticCurveTo(tx + Math.cos(a) * L * .5, ty - 60, ex, ey); g.stroke();
    for (let q = 2; q < 16; q++) { const u = q / 16, px = lerp(tx, ex, u), py = lerp(ty - 40 * Math.sin(u * PI), ey, u); g.strokeStyle = cssc(pick3(r, [[70, 140, 70], [90, 160, 80], [50, 110, 60]])); g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a + 1.3) * 40 * (1 - u * .5), py + 40); g.moveTo(px, py); g.lineTo(px + Math.cos(a - 1.3) * 40 * (1 - u * .5), py + 40); g.stroke(); } }
  for (const [dx, dy] of [[-14, 4], [12, 8], [0, 14]]) { g.fillStyle = 'rgb(110,80,40)'; g.beginPath(); g.arc(tx + dx, ty + dy, 13, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S; }
/* ---------- la torre y el chiringuito, con volumen (antes eran recortes planos: de lado se veían de cartón) ---------- */
/* la cabina de la torre: franjas rojas y blancas y la ventana corrida (ren 0: gris, con un cristal roto) */
function paintTowerCabPY(ren) { const T = tex(200, 135, 1.6), g = T.g, wood = ren ? 'rgb(240,240,234)' : 'rgb(150,140,124)', red = ren ? 'rgb(214,50,50)' : 'rgb(130,110,96)';
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? red : wood; g.fillRect(i * 33.4, 0, 34, 135); }
  g.fillStyle = 'rgb(220,214,200)'; g.fillRect(14, 16, 172, 54); g.fillStyle = ren ? 'rgb(52,70,88)' : 'rgb(46,50,54)'; g.fillRect(20, 22, 160, 42);
  g.fillStyle = 'rgba(200,230,255,.35)'; g.beginPath(); g.moveTo(30, 22); g.lineTo(60, 22); g.lineTo(36, 64); g.lineTo(20, 64); g.closePath(); g.fill(); g.fillRect(100, 22, 6, 42);
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 128, 200, 7);
  if (!ren) { g.strokeStyle = 'rgba(30,26,22,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(120, 22); g.lineTo(140, 44); g.lineTo(132, 64); g.moveTo(140, 44); g.lineTo(170, 40); g.stroke(); g.fillStyle = 'rgba(70,60,50,.5)'; g.fillRect(40, 80, 50, 40); }
  else { g.fillStyle = 'rgb(255,255,255)'; g.fillRect(84, 84, 32, 32); g.fillStyle = 'rgb(214,50,50)'; g.fillRect(96, 88, 8, 24); g.fillRect(88, 96, 24, 8); }   // la cruz de primeros auxilios
  wcTex(g, 200, 135, .15, .2); return T; }
/* la fachada del chiringuito: tablas azules y blancas, el mostrador abierto con sus estantes (ren 0: persiana cerrada y pintada) */
function paintBarFrontPY(ren) { const T = tex(480, 250, 1.4), g = T.g, r = mulberry32(ren ? 303 : 304);
  g.fillStyle = ren ? 'rgb(90,170,200)' : 'rgb(120,130,130)'; g.fillRect(0, 0, 480, 250); g.fillStyle = ren ? 'rgb(250,246,236)' : 'rgb(170,166,156)'; for (let x = 0; x < 480; x += 40) g.fillRect(x, 0, 6, 250);
  g.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < 480; x += 40) g.fillRect(x + 6, 0, 2, 250);
  g.fillStyle = 'rgb(120,84,56)'; g.fillRect(30, 40, 420, 130);
  if (ren) { const L = g.createLinearGradient(0, 48, 0, 160); L.addColorStop(0, 'rgb(250,226,176)'); L.addColorStop(1, 'rgb(214,170,120)'); g.fillStyle = L; g.fillRect(38, 48, 404, 114);
    for (const y of [86, 124]) { g.fillStyle = 'rgb(150,106,70)'; g.fillRect(38, y, 404, 6); }
    for (let i = 0; i < 26; i++) { const x = 46 + i * 15 + r() * 4, y = i < 13 ? 86 : 124, h = 18 + r() * 14, c = pick3(r, [[60, 140, 70], [214, 80, 50], [240, 190, 60], [90, 150, 210], [236, 236, 230], [150, 60, 120]]); g.fillStyle = cssc(c); g.fillRect(x, y - h, 9, h); g.fillRect(x + 3, y - h - 5, 3, 5); }
    g.fillStyle = 'rgb(40,40,44)'; g.fillRect(56, 132, 70, 26); g.fillStyle = 'rgb(240,236,226)'; g.font = '700 9px "Space Mono", monospace'; g.fillText('HELADOS', 62, 149);
    g.fillStyle = 'rgb(240,240,236)'; g.fillRect(330, 130, 90, 30); g.fillStyle = 'rgba(80,170,220,.8)'; for (let k = 0; k < 4; k++) g.fillRect(336 + k * 21, 136, 15, 18); }
  else { g.fillStyle = 'rgb(110,112,110)'; g.fillRect(38, 48, 404, 114); g.strokeStyle = 'rgb(90,92,90)'; g.lineWidth = 2; for (let y = 52; y < 160; y += 8) { g.beginPath(); g.moveTo(38, y); g.lineTo(442, y); g.stroke(); }
    g.fillStyle = 'rgb(60,60,70)'; g.font = '700 30px "Caveat", cursive'; g.textAlign = 'center'; g.fillText('CERRADO', 240, 116); g.fillStyle = 'rgba(200,60,140,.55)'; g.font = '700 22px "Caveat", cursive'; g.fillText('PEPE + LOLI', 330, 150); g.textAlign = 'left'; }
  wcTex(g, 480, 250, .15, .2); return T; }
/* el lado del chiringuito: las mismas tablas y, abierto, la pizarra con lo del día */
function paintBarSidePY(ren) { const T = tex(180, 250, 1.4), g = T.g;
  g.fillStyle = ren ? 'rgb(90,170,200)' : 'rgb(120,130,130)'; g.fillRect(0, 0, 180, 250); g.fillStyle = ren ? 'rgb(250,246,236)' : 'rgb(170,166,156)'; for (let x = 0; x < 180; x += 40) g.fillRect(x, 0, 6, 250);
  if (ren) { g.fillStyle = 'rgb(120,84,56)'; g.fillRect(40, 60, 100, 120); g.fillStyle = 'rgb(36,44,40)'; g.fillRect(46, 66, 88, 108); g.fillStyle = 'rgb(236,236,226)'; g.font = '700 13px "Caveat", cursive'; g.textAlign = 'center';
    ['HOY', 'Sardinas', 'Horchata', 'Polos', 'Café'].forEach((s_, i) => g.fillText(s_, 90, 84 + i * 20)); g.textAlign = 'left'; }
  wcTex(g, 180, 250, .15, .2); return T; }
/* el letrero de «La Ola» sobre el tejado */
function paintBarSignPY(ren) { const T = tex(400, 60, 1.6), g = T.g; g.fillStyle = ren ? 'rgb(250,246,236)' : 'rgb(150,146,136)'; g.fillRect(0, 0, 400, 60); g.strokeStyle = ren ? 'rgb(30,110,160)' : 'rgb(90,90,90)'; g.lineWidth = 4; g.strokeRect(4, 4, 392, 52);
  g.fillStyle = ren ? 'rgb(30,110,160)' : 'rgb(90,90,90)'; g.font = '700 34px "Pacifico", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('La Ola', 200, 30, 360); return T; }
function paintUmbPY(c) { const S = spr([-130, -230, 130, 4], 1.2), g = S.g; g.strokeStyle = 'rgb(220,220,214)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -200); g.stroke();
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgb(250,248,240)' : cssc(c); g.beginPath(); g.moveTo(0, -224); g.lineTo(-120 + i * 30, -170); g.lineTo(-90 + i * 30, -170); g.closePath(); g.fill(); }
  g.fillStyle = cssc(c); g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(-120 + i * 30, -170 + (i % 2) * 6); g.lineTo(120, -166); g.lineTo(-120, -166); g.fill(); return S; }
function paintTrashPY(seed) { const S = spr([-60, -40, 60, 2], 2), g = S.g, r = mulberry32(seed); for (let i = 0; i < 4; i++) { const k = (r() * 3) | 0; g.save(); g.translate((r() - .5) * 90, -8); g.rotate((r() - .5) * 1.4);
    if (k === 0) { g.fillStyle = 'rgba(120,180,140,.8)'; g.fillRect(-14, -5, 28, 10); g.fillRect(14, -3, 6, 6); } else if (k === 1) { g.fillStyle = 'rgb(60,60,66)'; g.beginPath(); g.ellipse(0, -8, 22, 14, 0, 0, TAU); g.fill(); } else { g.fillStyle = 'rgb(220,214,196)'; g.fillRect(-10, -8, 20, 14); } g.restore(); } return S; }
function paintCape() { const S = spr([-5000, -1400, 5000, 2], .1), g = S.g, r = mulberry32(310); g.fillStyle = 'rgb(110,140,120)'; g.beginPath(); g.moveTo(-5000, 0); for (let x = -5000; x <= 5000; x += 200) g.lineTo(x, -300 - Math.max(0, 900 - Math.abs(x - 1500) * .3) - r() * 60); g.lineTo(5000, 0); g.closePath(); g.fill();
  g.fillStyle = 'rgb(176,160,130)'; g.fillRect(-5000, -60, 10000, 60); return S; }
function paintLighthouse() { const S = spr([-90, -760, 90, 2], .5), g = S.g; for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? 'rgb(214,60,50)' : 'rgb(250,248,240)'; const y0 = -i * 90, w0 = 70 - i * 6, w1 = 70 - (i + 1) * 6; g.beginPath(); g.moveTo(-w0, y0); g.lineTo(w0, y0); g.lineTo(w1, y0 - 90); g.lineTo(-w1, y0 - 90); g.closePath(); g.fill(); }
  g.fillStyle = 'rgb(40,40,46)'; g.fillRect(-40, -700, 80, 14); g.fillStyle = 'rgb(255,236,170)'; g.fillRect(-28, -690, 56, 40); g.fillStyle = 'rgb(214,60,50)'; g.beginPath(); g.moveTo(-46, -690); g.lineTo(46, -690); g.lineTo(0, -750); g.closePath(); g.fill(); return S; }
/* vuelve una textura continua a lo ancho (para las losetas de 12 m de la arena y el paseo): cerca de los bordes se funde con su copia corrida medio
   ancho, así el borde derecho y el izquierdo enseñan lo mismo y no queda costura entre loseta y loseta */
function pyCoser(T, b = .2) { const c = T.c, w = c.width, h = c.height, m = mk(w, h), g = m.getContext('2d'); g.drawImage(c, -w / 2, 0); g.drawImage(c, w - w / 2, 0);
  g.globalCompositeOperation = 'destination-in'; const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(b, 'rgba(0,0,0,0)'); gr.addColorStop(1 - b, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const tg = c.getContext('2d'); tg.save(); tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.globalAlpha = 1; tg.drawImage(m, 0, 0); tg.restore(); return T; }
/* la arena mojada, de la arena seca (z 1550) al agua (hasta 36 m más allá con la marea baja): losetas de 12 × 4 m recortadas a su franja, para que
   con la marea baja la textura no se estire (estirada, el grano y las manchas se hacían rayas que van al horizonte) */
function pyMojada(z0, z1) { const P = poly3([[CAM.x - 6000, 0, z1], [CAM.x + 6000, 0, z1], [CAM.x + 6000, 0, z0], [CAM.x - 6000, 0, z0]]); if (!P) return; ctx.save(); ctx.clip(P);
  for (let zz = z0; zz < z1; zz += 400) { if (zz + 400 < CAM.z + 12) continue; for (let k = Math.floor((CAM.x - 6000) / 1200); k * 1200 < CAM.x + 6000; k++) hplane(PYX.wet, k * 1200, k * 1200 + 1200, zz, zz + 400, 0, { noclip: true }); }
  ctx.restore(); T0(); }
function playaPaint() {
  PYX.sand = pyArenaPaint(); texShade(PYX.sand, [220, 200, 210], .12); PYX.wet = pyEspejo(matSand(600, 200, { seed: 321, wet: true, d: .6, shells: 12 }), 1200, 400, .6); texShade(PYX.wet, [200, 196, 214], .1);
  PYX.deck = texDesgaste(pyCoser(matBoardwalk(1200, 270, { seed: 322, c: [176, 140, 98], plank: 18, len: 420, along: 'x', bleach: .4, d: .9 }), .12), { ao: [0, 26, 0, 0], manchas: 6, seed: 325 }); texShade(PYX.deck, [200, 170, 140], .12);
  PYX.palm = [0, 1].map(i => paintPalm(330 + i)); 
  PYX.cab = [0, 1].map(paintTowerCabPY); PYX.barF = [0, 1].map(paintBarFrontPY); PYX.barS = [0, 1].map(paintBarSidePY); PYX.barSign = [0, 1].map(paintBarSignPY);
  /* la sal y el sol: manchas blancas que bajan de los clavos, la mugre de la arena que sube y la pintura cansada arriba */
  PYX.cab.forEach((T, k) => texDesgaste(T, { ao: [10, 14, 6, 6], aoA: .3, regueros: k ? 5 : 9, regY: 70, regCol: [120, 110, 100], manchas: k ? 2 : 6, manchaR: 30, seed: 326 + k }));
  PYX.barF.forEach((T, k) => texDesgaste(T, { ao: [16, 20, 8, 8], aoA: .35, mugre: 46, mugreA: k ? .32 : .5, regueros: 6, regY: 170, polvo: 30, manchas: k ? 3 : 8, seed: 328 + k }));
  PYX.barS.forEach((T, k) => texDesgaste(T, { ao: [16, 20, 10, 10], aoA: .35, mugre: 46, mugreA: k ? .32 : .5, manchas: k ? 2 : 6, seed: 330 + k }));
  PYX.umb = [[220, 60, 60], [40, 130, 200], [250, 190, 40], [60, 170, 120]].map(paintUmbPY); PYX.trash = [0, 1, 2].map(i => paintTrashPY(340 + i));
  PYX.cape = paintCape(); PYX.light = paintLighthouse(); PYX.farol = typeof paintFarolPZ === 'function' ? paintFarolPZ() : null;
}
/* una línea en el mundo, con su grosor en cm */
function pyLinea(a, b, w, c) { const p = PJ(...a), q = PJ(...b); ctx.strokeStyle = typeof c === 'string' ? c : cssc(c); ctx.lineWidth = Math.max(1, w * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
/* la torre del socorrista, de verdad: cuatro patas abiertas con sus cruces, la plataforma con barandilla, la cabina de franjas
   con su tejado y la escalera de mano a la derecha, con dos largueros y peldaños. ren: de gris y rota (0) a blanca y roja (1) */
function pyTorre3(t, ren) {
  const X = PY.TOWER.x, Z = PY.TOWER.z, wood = mixc([150, 140, 124], [236, 236, 230], ren), woodD = shc(wood, -.18), red = mixc([130, 110, 96], [214, 50, 50], ren), k = ren > .5 ? 1 : 0, P = -300;
  const pata = (sx, sz) => cil3([X + sx * 110, 0, Z + sz * 80], [X + sx * 78, P, Z + sz * 56], 6, sz > 0 ? woodD : wood, { shine: .5 });
  /* la sombra: la de la plataforma, ancha y suave, y la de cada pie hundido en la arena */
  sombraContacto(X - 130, X + 130, Z - 90, Z + 90, { r: 50, a: .22, n: 3 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) sombraContacto(X + sx * 110 - 7, X + sx * 110 + 7, Z + sz * 80 - 7, Z + sz * 80 + 7, { round: true, r: 12, a: .45, n: 2 });
  const cruz = (sz) => { const z0 = Z + sz * 76, z1 = Z + sz * 60; pyLinea([X - 106, -40, z0], [X + 82, P + 30, z1], 6, sz > 0 ? woodD : wood); pyLinea([X + 106, -40, z0], [X - 82, P + 30, z1], 6, sz > 0 ? woodD : wood); };
  /* detrás: las patas y la cruz del fondo; de lado, las cruces del costado que se ve */
  pata(-1, 1); pata(1, 1); cruz(1);
  const lado = CAM.x < X ? -1 : 1; pyLinea([X + lado * 108, -40, Z - 78], [X + lado * 80, P + 30, Z + 56], 6, woodD); pyLinea([X + lado * 108, -40, Z + 78], [X + lado * 80, P + 30, Z - 56], 6, woodD);
  pata(-1, -1); pata(1, -1); cruz(-1);
  /* la plataforma y la barandilla de delante */
  box3({ x0: X - 122, x1: X + 122, y0: P - 14, y1: P + 8, z0: Z - 82, z1: Z + 82 }, { front: shc(wood, -.06), top: shc(wood, .05), left: woodD, right: woodD, bottom: woodD });
  /* la cabina, con su tejado a cuatro aguas */
  box3({ x0: X - 100, x1: X + 100, y0: P - 140, y1: P - 14, z0: Z - 60, z1: Z + 60 }, { front: PYX.cab[k], left: red, right: red });
  const R0 = P - 140, R1 = P - 192, q = pts => { const F = poly3(pts); if (F) ctx.fill(F); };
  ctx.fillStyle = cssc(shc(red, -.12)); if (CAM.x < X - 100) q([[X - 132, R0, Z + 86], [X - 132, R0, Z - 86], [X - 96, R1, Z - 52], [X - 96, R1, Z + 52]]); if (CAM.x > X + 100) q([[X + 132, R0, Z - 86], [X + 132, R0, Z + 86], [X + 96, R1, Z + 52], [X + 96, R1, Z - 52]]);
  ctx.fillStyle = cssc(red); q([[X - 132, R0, Z - 86], [X + 132, R0, Z - 86], [X + 96, R1, Z - 52], [X - 96, R1, Z - 52]]);
  ctx.fillStyle = cssc(shc(red, -.3)); q([[X - 132, R0, Z - 86], [X + 132, R0, Z - 86], [X + 132, R0 + 8, Z - 86], [X - 132, R0 + 8, Z - 86]]);
  for (const x of [-120, -60, 60, 120]) pyLinea([X + x, P - 14, Z - 80], [X + x, P - 64, Z - 80], 5, wood); pyLinea([X - 122, P - 64, Z - 80], [X + 122, P - 64, Z - 80], 5, wood); pyLinea([X - 122, P - 40, Z - 80], [X + 122, P - 40, Z - 80], 3, wood);
  /* la escalera de mano: dos largueros (que pasan la plataforma para agarrarse) y nueve peldaños */
  const A = (xx, u) => [X + xx, lerp(0, P - 46, u), lerp(Z - 176, Z - 74, u)];
  for (let i = 1; i <= 9; i++) { const u = i / 10.5; pyLinea(A(126, u), A(166, u), 5, wood); }
  pyLinea(A(126, 0), A(126, 1), 7, wood); pyLinea(A(166, 0), A(166, 1), 7, wood);
  if (!k) pyLinea([X - 40, P - 120, Z - 61], [X + 10, P - 60, Z - 61], 3, 'rgba(60,50,40,.7)');
  /* el salvavidas colgado de la barandilla, con su cabo */
  pySalvavidas(X - 90, P - 46, Z - 84, ren);
}
/* un salvavidas (aro rojo y blanco con su cabo) colgado en (x, y, z), de cara a la cámara */
function pySalvavidas(x, y, z, ren) { if (z - CAM.z < 14) return; const p = PJ(x, y, z), s = PS(z), R = 22 * s, red = cssc(mixc([140, 110, 96], [220, 50, 46], ren)), wh = cssc(mixc([170, 164, 150], [250, 248, 240], ren));
  ctx.lineWidth = Math.max(1, 9 * s); for (let k = 0; k < 8; k++) { ctx.strokeStyle = k % 2 ? wh : red; ctx.beginPath(); ctx.arc(p[0], p[1], R, k / 8 * TAU, (k + 1) / 8 * TAU + .02); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = Math.max(.6, 2 * s); ctx.beginPath(); ctx.arc(p[0], p[1], R + 4 * s, PI * .1, PI * .9); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(.6, 1.5 * s); ctx.beginPath(); ctx.arc(p[0], p[1], R - 1 * s, PI * 1.15, PI * 1.5); ctx.stroke();
  ctx.strokeStyle = 'rgb(220,206,170)'; ctx.lineWidth = Math.max(.6, 1.4 * s); ctx.beginPath(); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + .4; ctx.moveTo(p[0] + Math.cos(a) * (R - 4.5 * s), p[1] + Math.sin(a) * (R - 4.5 * s)); ctx.lineTo(p[0] + Math.cos(a + .5) * (R + 4.5 * s), p[1] + Math.sin(a + .5) * (R + 4.5 * s)); } ctx.stroke(); }
/* el chiringuito «La Ola», de verdad: la caseta de tablas con su mostrador, el tejado de cañizo que vuela por delante sobre dos
   postes, el letrero y, abierto, tres taburetes. Se pinta todo junto, de atrás adelante */
function pyChiringuito3(t, ren) {
  const X = PY.BAR.x, Z = PY.BAR.z, k = ren > .5 ? 1 : 0, wood = mixc([110, 106, 100], [150, 104, 66], ren), paja = mixc([150, 140, 120], [214, 182, 120], ren), F0 = Z - 60, FR = Z - 130;
  /* la sombra bajo el tejado que vuela (más oscura junto a la caseta) y la de contacto de la caseta */
  sombraContacto(X - 280, X + 280, FR, F0, { r: 40, a: .26, n: 3 }); sombraContacto(X - 240, X + 240, F0, Z + 120, { r: 18, a: .42, n: 3 });
  box3({ x0: X - 240, x1: X + 240, y0: -250, y1: 0, z0: F0, z1: Z + 120 }, { front: PYX.barF[k], left: PYX.barS[k], right: PYX.barS[k], top: shc(paja, -.2) });
  if (k) box3({ x0: X - 196, x1: X + 196, y0: -92, y1: -80, z0: F0 - 26, z1: F0 }, { front: shc(wood, -.15), top: shc(wood, .15), left: wood, right: wood });
  for (const sx of [-1, 1]) { sombraContacto(X + sx * 262 - 7, X + sx * 262 + 7, FR, FR + 12, { round: true, r: 10, a: .4, n: 2 }); cil3([X + sx * 262, 0, FR + 6], [X + sx * 262, -262, FR + 6], 6, shc(wood, -.1), { shine: .5 }); }
  /* el tejado: de cañizo, más alto detrás, con un flequillo de paja que cuelga por delante */
  const RA = -312, RB = -262, q = (pts, c) => { const F = poly3(pts); if (F) { ctx.fillStyle = cssc(c); ctx.fill(F); } };
  q([[X - 286, RA, Z + 140], [X + 286, RA, Z + 140], [X + 286, RB, FR], [X - 286, RB, FR]], paja);
  if (CAM.x < X - 286) q([[X - 286, RA, Z + 140], [X - 286, RB, FR], [X - 286, RB + 14, FR], [X - 286, RA + 14, Z + 140]], shc(paja, -.25));
  if (CAM.x > X + 286) q([[X + 286, RB, FR], [X + 286, RA, Z + 140], [X + 286, RA + 14, Z + 140], [X + 286, RB + 14, FR]], shc(paja, -.25));
  ctx.lineCap = 'round'; for (let i = 0; i < 72; i++) { const x = X - 284 + i * 8, l = 30 + hsh(i, 91) * 22, sw = Math.sin(t * 1.6 + i * .7) * 3; pyLinea([x, RB, FR], [x + sw, RB + l, FR - 2], 3.5, shc(paja, (hsh(i, 92) - .5) * .3)); } ctx.lineCap = 'butt';
  vplane(PYX.barSign[k], [X - 170, FR - 4], [X + 170, FR - 4], RB - 56, RB - 6, { n: 1 });
  if (k) for (const dx of [-130, 0, 130]) { const x = X + dx, z = F0 - 70; pyLinea([x, 0, z], [x, -62, z], 5, 'rgb(80,80,86)'); const c = PJ(x, -64, z), s = PS(z); ctx.fillStyle = 'rgb(214,70,60)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 20 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,40,36)'; ctx.fillRect(c[0] - 20 * s, c[1], 40 * s, 4 * s); }
}
/* el muelle de madera sobre pilotes (ren 0: tablas que faltan) */
function pyPier(t, ren) {
  const P = PY.PIER, n = 18; for (let i = n - 1; i >= 0; i--) { const z0 = lerp(P.z0, P.z1, i / n), z1 = lerp(P.z0, P.z1, (i + 1) / n);
    for (const x of [P.x0 + 10, P.x1 - 10]) { const a = PJ(x, P.y, z0), b = PJ(x, 60, z0); ctx.strokeStyle = 'rgb(90,70,52)'; ctx.lineWidth = Math.max(1, 8 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (ren < .5 && hsh(i, 41) < .3) continue;
    const Q = poly3([[P.x0, P.y, z1], [P.x1, P.y, z1], [P.x1, P.y, z0], [P.x0, P.y, z0]]); if (Q) { ctx.fillStyle = cssc(mixc([130, 110, 90], [186, 146, 100], ren)); ctx.fill(Q); }
    const F = poly3([[P.x0, P.y, z0], [P.x1, P.y, z0], [P.x1, P.y + 14, z0], [P.x0, P.y + 14, z0]]); if (F) { ctx.fillStyle = 'rgb(110,84,60)'; ctx.fill(F); }
    for (const x of [P.x0, P.x1]) { const a = PJ(x, P.y, z0), b = PJ(x, P.y - 90, z0), c = PJ(x, P.y - 90, z1); ctx.strokeStyle = 'rgb(120,96,70)'; ctx.lineWidth = Math.max(1, 3 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); } }
}
/* gaviotas: uves que planean (función de t) */
function pyGulls(t, n = 7) { ctx.strokeStyle = 'rgba(250,250,250,.95)'; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 3000 + hsh(i, 1) * 5000, x = ((hsh(i, 2) * 12000 + t * (80 + hsh(i, 3) * 60)) % 12000) - 6000 + CAM.x, y = -900 - hsh(i, 4) * 900 + Math.sin(t * .7 + i) * 60, p = PJ(x, y, z), s = PS(z) * 40, f = Math.sin(t * 6 + i * 2) * .5;
  ctx.lineWidth = Math.max(1, s * .12); ctx.beginPath(); ctx.moveTo(p[0] - s, p[1] - s * (.3 + f * .4)); ctx.quadraticCurveTo(p[0] - s * .4, p[1] - s * .5, p[0], p[1]); ctx.quadraticCurveTo(p[0] + s * .4, p[1] - s * .5, p[0] + s, p[1] - s * (.3 + f * .4)); ctx.stroke(); } ctx.lineCap = 'butt'; }
/* el fondo del mar al aire cuando baja la marea: charcas que brillan, estrellas, conchas y peces que saltan (TD = cuánto se retiró) */
function pySeabed(t, TD) {
  for (let i = 0; i < 26; i++) { const z = PY.ZW + 80 + hsh(i, 41) * (TD - 120), x = CAM.x + (hsh(i, 42) - .5) * 5000; if (z > PY.ZW + TD - 60) continue;
    const P = poly3(Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU, r = (60 + hsh(i, 43) * 140) * (1 + .2 * Math.sin(a * 3 + i)); return [x + Math.cos(a) * r * 1.8, -.5, z + Math.sin(a) * r * .7]; }));
    if (P) { ctx.fillStyle = 'rgba(120,190,200,.75)'; ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.stroke(P); } }
  for (let i = 0; i < 40; i++) { const z = PY.ZW + 40 + hsh(i, 44) * (TD - 80), x = CAM.x + (hsh(i, 45) - .5) * 4000; if (z > PY.ZW + TD - 40) continue; const p = PJ(x, 0, z), s = PS(z), k = i % 4;
    if (k === 0) { ctx.fillStyle = 'rgb(236,120,80)'; ctx.beginPath(); for (let a = 0; a < 10; a++) { const r = (a % 2 ? 4 : 10) * s, an = a / 10 * TAU - PI / 2; ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r * .5); } ctx.closePath(); ctx.fill(); }
    else if (k === 1) { ctx.fillStyle = 'rgb(250,236,220)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 3 * s, 0, PI, 0); ctx.fill(); }
    else { const per = 1.6 + hsh(i, 46), ph = ((t + hsh(i, 47) * per) % per) / per, up = ph < .3 ? Math.sin(ph / .3 * PI) * 30 * s : 0, q = [p[0], p[1] - up];
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ph < .3 ? (ph / .3 - .5) * 2.4 : (i % 2 ? .2 : -.2)); ctx.fillStyle = k === 2 ? 'rgb(200,210,220)' : 'rgb(250,170,70)'; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-14 * s, -4 * s); ctx.lineTo(-14 * s, 4 * s); ctx.closePath(); ctx.fill(); ctx.restore(); } }
}
/* el mar vivo: rizos que se mueven (claros donde reflejan el cielo, oscuros donde no) y el camino del sol, estrecho y lejano a mediodía, ancho,
   largo y dorado al atardecer. sun = el sol en pantalla; zn = donde empieza el agua */
function pyMarVivo(t, sun, SU, zn) {
  const xr = SW / 2 + 40;
  for (let i = 0; i < 110; i++) { const u = hsh(i, 61), z = zn + 200 + u * u * 28000, s = PS(z), x = CAM.x + ((hsh(i, 62) - .5) * 2 * xr - CAM.tx) / s + Math.sin(t * .35 + i) * 50, p = PJ(x, 0, z), L = (160 + hsh(i, 63) * 520) * s, lt = i % 3 !== 0, a = (lt ? .16 : .1) * (.6 + .4 * Math.sin(t * .8 + i * 2.3));
    if (a < .02) continue; ctx.fillStyle = lt ? cssc(mixc([220, 240, 250], [255, 214, 170], SU), a) : cssc(mixc([20, 70, 100], [90, 50, 70], SU), a); ctx.fillRect(p[0] - L / 2, p[1], L, Math.max(.5 / U, 3.2 * s)); }
  const n = Math.round(70 + 70 * SU); ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const u = hsh(i, 71), near = 1 - u, z = zn + 150 + u * u * 36000, s = PS(z), sp = lerp(10, 90, near) * (.5 + SU) * (.4 + Math.abs(hsh(i, 72) - .5) * 1.6), x = sun[0] + (hsh(i, 73) < .5 ? -1 : 1) * sp * hsh(i, 74), y = PJ(0, 0, z)[1], fl = Math.sin(t * 2.3 + i * 1.7);
    if (fl < .1 - .3 * SU) continue; const L = (6 + 26 * near) * (1 + SU * 1.4) * (.5 + hsh(i, 75)); ctx.fillStyle = cssc(mixc([255, 255, 236], [255, 196, 120], SU), (.35 + .45 * SU) * fl); ctx.fillRect(x - L / 2, y, L, Math.max(.6 / U, 4 * s)); }
  ctx.restore(); }
/* la orilla (TD: lo que se retiró la marea): la arena que el agua acaba de dejar brilla como un espejo con el cielo (y el sol al atardecer), el agua
   somera deja ver la arena, la espuma de encaje va y viene con el borde y detrás queda una línea de burbujas */
function pyOrilla(t, TD, SU, sun) {
  const xs = []; for (let x = CAM.x - 6000; x <= CAM.x + 6000; x += 150) xs.push(x);
  const zMin = x => PY.ZW + Math.sin(x * .0016 + 1.3) * 40 - 58 + TD, sh = xs.map(x => [x, 0, pyShore(x, t) + TD]);
  /* el espejo de la arena mojada */
  { const P = poly3(xs.map(x => [x, -.2, zMin(x)]).concat(sh.slice().reverse().map(q => [q[0], -.2, q[2] + 4]))); if (P) { const a = PJ(0, 0, PY.ZW - 60 + TD), b = PJ(0, 0, PY.ZW + 60 + TD), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([170, 210, 236], [250, 170, 130], SU), .3)); g.addColorStop(1, cssc(mixc([200, 226, 240], [255, 200, 150], SU), .5)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P);
      ctx.clip(P); const gw = (40 + 90 * SU), g2 = ctx.createLinearGradient(sun[0] - gw, 0, sun[0] + gw, 0); g2.addColorStop(0, 'rgba(255,220,170,0)'); g2.addColorStop(.5, cssc(mixc([255, 250, 230], [255, 190, 110], SU), .5 + .3 * SU)); g2.addColorStop(1, 'rgba(255,220,170,0)'); ctx.fillStyle = g2; ctx.fillRect(sun[0] - gw, a[1] - 40, gw * 2, b[1] - a[1] + 80); ctx.restore(); } }
  /* el agua somera: casi transparente en el borde, más honda hacia dentro */
  { const back = [[CAM.x + 6000, 0, PY.ZW + 400 + TD], [CAM.x - 6000, 0, PY.ZW + 400 + TD]], P = poly3(sh.concat(back)); if (P) { const a = PJ(0, 0, PY.ZW - 50 + TD), b = PJ(0, 0, PY.ZW + 400 + TD), g = ctx.createLinearGradient(0, a[1], 0, b[1]); const c = mixc([110, 200, 200], [230, 160, 130], SU); g.addColorStop(0, cssc(shc(c, .2), .45)); g.addColorStop(.35, cssc(c, .8)); g.addColorStop(1, cssc(mixc([60, 150, 176], [190, 120, 120], SU), .95)); ctx.fillStyle = g; ctx.fill(P); } }
  /* la espuma: una banda blanca pegada al borde con agujeros de encaje, y la línea de burbujas que la sigue */
  { const fo = sh.map((q, i) => [q[0], -.1, q[2] + 24 + 14 * Math.sin(t * 1.7 + i * .9)]), P = poly3(sh.map(q => [q[0], -.1, q[2]]).concat(fo.slice().reverse())); if (P) { ctx.fillStyle = cssc(mixc([250, 252, 255], [255, 236, 220], SU), .7); ctx.fill(P); }
    ctx.fillStyle = cssc(mixc([120, 200, 206], [220, 160, 130], SU), .6); for (let i = 0; i < 90; i++) { const x = CAM.x + (hsh(i, 81) - .5) * 4000, zz = pyShore(x, t) + TD + 6 + hsh(i, 82) * 26, p = PJ(x, -.1, zz), s = PS(zz); if (zz - CAM.z < 20) continue; ctx.beginPath(); ctx.ellipse(p[0], p[1], (4 + hsh(i, 83) * 10) * s, (2 + hsh(i, 84) * 3) * s, 0, 0, TAU); ctx.fill(); } }
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2.4; ctx.beginPath(); sh.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.2; ctx.beginPath(); sh.forEach((q, i) => { const p = PJ(q[0], 0, q[2] + 60 + Math.sin(t * 2 + q[0] * .01) * 10); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
}
/* la barandilla del paseo con volumen: postes y dos pasamanos de tubo (ren 0: oxidada, con postes y tramos que faltan) */
function pyBarandilla3(ren) {
  const col = mixc([110, 100, 90], [246, 244, 236], ren), z = PY.ZB1 - 8, xr = (SW / 2 + 60) / PS(z), x0 = Math.floor((CAM.x - xr) / 160) * 160, x1 = CAM.x + xr;
  for (let x = x0; x < x1; x += 160) { if (ren < .5 && hsh(x, 61) < .25) continue; cil3([x, PY.BY, z], [x, PY.BY - 104, z], 3.2, col, { shine: .7 }); }
  for (const y of [-100, -60]) { const r = y === -100 ? 3 : 2.2; if (ren >= .5) { cil3([x0, PY.BY + y, z], [x1, PY.BY + y, z], r, col, { shine: .8 }); continue; }
    let a = null; for (let x = x0; x <= x1; x += 160) { const gap = hsh(Math.floor(x / 160), 62 + y) < .2; if (gap || x + 160 > x1) { if (a !== null && x > a) cil3([a, PY.BY + y, z], [x, PY.BY + y, z], r, col, { shine: .8 }); a = gap ? null : (a ?? x); if (gap) continue; } else if (a === null) a = x; } }
  if (ren < .6) { ctx.fillStyle = cssc([150, 80, 40], (.6 - ren) * .7); for (let x = x0; x < x1; x += 160) { const p = PJ(x, PY.BY - 100, z), s = PS(z); ctx.fillRect(p[0] - 2 * s, p[1], 4 * s, (20 + hsh(x, 63) * 40) * s); } }
}
/* gaviotas posadas en la arena mojada, que andan un poco y picotean (función de t) */
function pyGaviotasPie(t, put_, TD) {
  for (let i = 0; i < 4; i++) { const h = k => hsh(i + 90, k), x = (h(1) - .5) * 3600 + Math.sin(t * .2 + i) * 120, z = PY.ZS + 40 + h(2) * 90 + TD * .6, dir = Math.cos(t * .2 + i) > 0 ? 1 : -1, peck = Math.sin(t * 1.9 + i * 3) > .6;
    put_(z, () => { if (z - CAM.z < 40) return; const p = PJ(x, 0, z), s = PS(z); if (s * 30 < 1.5 || p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20) return;
      ctx.fillStyle = 'rgba(40,30,30,.25)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 14 * s, 3.5 * s, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgb(230,150,60)'; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(p[0] - 3 * s, p[1]); ctx.lineTo(p[0] - 2 * s, p[1] - 10 * s); ctx.moveTo(p[0] + 3 * s, p[1]); ctx.lineTo(p[0] + 2 * s, p[1] - 10 * s); ctx.stroke();
      ctx.fillStyle = 'rgb(246,246,242)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 17 * s, 15 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,156,166)'; ctx.beginPath(); ctx.ellipse(p[0] - dir * 3 * s, p[1] - 19 * s, 13 * s, 5 * s, -dir * .15, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.moveTo(p[0] - dir * 12 * s, p[1] - 20 * s); ctx.lineTo(p[0] - dir * 22 * s, p[1] - 17 * s); ctx.lineTo(p[0] - dir * 12 * s, p[1] - 15 * s); ctx.fill();
      const hx = p[0] + dir * 13 * s, hy = p[1] - (peck ? 12 : 27) * s; ctx.fillStyle = 'rgb(250,250,248)'; ctx.beginPath(); ctx.arc(hx, hy, 5.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(240,190,50)'; ctx.beginPath(); ctx.moveTo(hx + dir * 4 * s, hy - 1 * s); ctx.lineTo(hx + dir * 12 * s, hy + .5 * s); ctx.lineTo(hx + dir * 4 * s, hy + 2 * s); ctx.fill(); ctx.fillStyle = 'rgb(30,30,30)'; ctx.fillRect(hx + dir * 1.5 * s, hy - 2 * s, 1.4 * s, 1.4 * s); }); }
}
function drawPlaya(t, o = {}) {
  lightsBegin(); T0();
  const ren = clamp(o.ren ?? 1), SU = clamp(o.sunset ?? 0), hz = PJ(0, 0, 1e6)[1], TD = clamp(o.tide ?? 0) * 3600;
  /* cielo, nubes vivas (con la panza en sombra y rosadas al atardecer), cirros y el sol */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = toPx([0, hz])[1], sk = ctx.createLinearGradient(0, 0, 0, top); sk.addColorStop(0, cssc(mixc([90, 160, 220], [60, 60, 120], SU))); sk.addColorStop(.7, cssc(mixc([170, 210, 240], [240, 140, 120], SU))); sk.addColorStop(1, cssc(mixc([236, 240, 236], [255, 200, 130], SU))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, Math.max(1, top + 2));
  if (SU > .2) { ctx.strokeStyle = 'rgb(255,196,176)'; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = top * (.12 + hsh(i, 5) * .45), x = ((hsh(i, 6) * (W + 600) + t * 3 * H / 1080) % (W + 600)) - 300, L = W * (.08 + hsh(i, 7) * .14), lw = H * (.003 + hsh(i, 8) * .004);
      for (const [k, a] of [[5, .05], [2.4, .08]]) { ctx.globalAlpha = (SU - .2) * a; ctx.lineWidth = lw * k; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + L / 2, y - H * .006, x + L, y + H * .004); ctx.stroke(); } } ctx.globalAlpha = 1; }   // cirros: tres pasadas, de ancho y tenue a fino
  ctx.restore(); T0();
  /* (dos pasadas con la misma semilla: la panza en sombra y, un poco más arriba, la parte que da el sol; así la nube tiene volumen) */
  { const clip = [0, 0, W, Math.max(1, toPx([0, hz])[1])]; nubesVivas(t, { n: 6, y0: .036, y1: .206, k: 1.1, a: .34 - SU * .06, seed: 7, speed: 9, col: mixc([150, 166, 196], [150, 80, 110], SU), clip });
    nubesVivas(t, { n: 6, y0: .022, y1: .192, k: .95, a: .6 - SU * .1, seed: 7, speed: 9, col: mixc([255, 255, 255], [255, 206, 180], SU), clip }); }
  const sun = PJ(CAM.x * .2 + 1800 - SU * 600, lerp(-14000, -1200, SU), 60000), sr = lerp(60, 90, SU); { const g = ctx.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], sr * 4); g.addColorStop(0, cssc(mixc([255, 255, 230], [255, 220, 150], SU), .9)); g.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = g; ctx.fillRect(sun[0] - sr * 4, sun[1] - sr * 4, sr * 8, sr * 8); ctx.fillStyle = cssc(mixc([255, 252, 236], [255, 160, 90], SU)); ctx.beginPath(); ctx.arc(sun[0], sun[1], sr * .4, 0, TAU); ctx.fill(); }
  /* gaviotas que cruzan, cada tanto */
  bandada(t, Math.floor(t / 18) * 18 + 3, 10, { y: .2 + hsh(Math.floor(t / 18), 2) * .1, n: 4, col: mixc([60, 66, 80], [40, 30, 40], SU), dir: hsh(Math.floor(t / 18), 3) < .5 ? 1 : -1, size: .01 });
  /* el cabo con el faro */
  bill(PYX.cape, 9500, 0, 9000); bill(PYX.light, 8200, -330, 9000);
  if (SU > .3) { const p = PJ(8200, -1000, 9000), a = t * .9; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,236,170,${(SU - .3) * .3})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a) * 900, p[1] - 30 + Math.sin(a) * 40); ctx.lineTo(p[0] + Math.cos(a + .08) * 900, p[1] + 30 + Math.sin(a) * 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* el mar: degradado hacia el horizonte (con la bruma clara en la línea), rizos, el camino del sol y olas con cara y cresta que avanzan */
  { const sh = PJ(0, 0, PY.ZW + 200 + TD)[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const a = toPx([0, hz])[1], b = toPx([0, sh])[1] + 40, gr = ctx.createLinearGradient(0, a, 0, b); gr.addColorStop(0, cssc(mixc([120, 160, 196], [200, 130, 130], SU))); gr.addColorStop(.04, cssc(mixc([60, 110, 170], [110, 80, 120], SU))); gr.addColorStop(.6, cssc(mixc([50, 150, 180], [170, 110, 120], SU))); gr.addColorStop(1, cssc(mixc([90, 200, 200], [220, 150, 120], SU))); ctx.fillStyle = gr; ctx.fillRect(0, a, W, b - a); ctx.restore(); T0(); }
  pyMarVivo(t, sun, SU, PY.ZW + TD);
  for (let k = 0; k < 4; k++) { const ph = (t / 6 + k / 4) % 1, z = lerp(5200 + TD, PY.ZW + 60 + TD, ph), a = Math.sin(ph * PI) * .5, wid = Math.floor(t / 6 + k / 4), X0 = CAM.x - 6000, cr = []; for (let x = X0; x <= CAM.x + 6000; x += 200) cr.push([x, 0, z + Math.sin(x * .002 + k) * 40]);
    const F = poly3(cr.concat(cr.slice().reverse().map(q => [q[0], 0, q[2] + 70 + 40 * ph]))); if (F) { ctx.fillStyle = cssc(mixc([30, 110, 140], [120, 70, 90], SU), a * .3); ctx.fill(F); }
    ctx.strokeStyle = `rgba(250,252,255,${a})`; ctx.lineWidth = Math.max(.8, 3 * PS(z)); ctx.beginPath(); cr.forEach((q, i) => { const p = PJ(...q); if (!i || hsh(i, wid * 7 + k) < .22) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.stroke(); }
  /* arena mojada, la orilla que va y viene y su espuma */
  pyMojada(PY.ZS, PY.ZW + 120 + TD);
  { const P = poly3([[CAM.x - 6000, -.1, PY.ZW + 120 + TD], [CAM.x + 6000, -.1, PY.ZW + 120 + TD], [CAM.x + 6000, -.1, PY.ZS], [CAM.x - 6000, -.1, PY.ZS]]); if (P) { const a = PJ(0, 0, PY.ZS), b = PJ(0, 0, PY.ZW + TD), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, cssc(mixc([150, 190, 220], [240, 160, 130], SU), .22)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }   // el cielo en la arena mojada
  if (TD > 1) pySeabed(t, TD);
  pyOrilla(t, TD, SU, sun);
  for (let k = Math.floor((CAM.x - 6000) / 1200); k * 1200 < CAM.x + 6000; k++) hplane(PYX.sand, k * 1200, k * 1200 + 1200, PY.ZB1, PY.ZS + 10, 0);
  /* el paseo marítimo (tablas, canto con su sombra en la arena, barandilla) */
  if (CAM.z < PY.ZB1 + 60) { const P = poly3([[CAM.x - 4000, -.2, PY.ZB1 + 70], [CAM.x + 4000, -.2, PY.ZB1 + 70], [CAM.x + 4000, -.2, PY.ZB1], [CAM.x - 4000, -.2, PY.ZB1]]); if (P) { const a = PJ(0, 0, Math.max(PY.ZB1, CAM.z + 12)), b = PJ(0, 0, PY.ZB1 + 70), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(70,50,50,.35)'); g.addColorStop(1, 'rgba(70,50,50,0)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { hplane(PYX.deck, k * 1200, k * 1200 + 1200, PY.ZB0, PY.ZB1, PY.BY); if (CAM.z + 12 < PY.ZB0) hplane(PYX.deck, k * 1200, k * 1200 + 1200, PY.ZB0 - (PY.ZB1 - PY.ZB0), PY.ZB0 + 6, PY.BY); const F = poly3([[k * 1200, PY.BY, PY.ZB1], [k * 1200 + 1200, PY.BY, PY.ZB1], [k * 1200 + 1200, 0, PY.ZB1], [k * 1200, 0, PY.ZB1]]);
    if (F) { const a = PJ(0, PY.BY, PY.ZB1), b = PJ(0, 0, PY.ZB1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(176,140,100)'); g.addColorStop(.12, 'rgb(140,104,70)'); g.addColorStop(1, 'rgb(100,72,50)'); ctx.fillStyle = g; ctx.fill(F);
      if (PS(PY.ZB1) > .25) { ctx.fillStyle = 'rgba(50,34,24,.45)'; const s = PS(PY.ZB1); for (let x = k * 1200; x < k * 1200 + 1200; x += 240) { const p = PJ(x, PY.BY + 4, PY.ZB1); ctx.fillRect(p[0], p[1], 2 * s, 34 * s); } } } }
  if (ren < 1) for (let i = 0; i < 12; i++) { const x = (hsh(i, 51) - .5) * 8000, z = lerp(PY.ZB0 + 40, PY.ZB1 - 40, hsh(i, 52)), P = poly3([[x, PY.BY - .5, z + 30], [x + 120, PY.BY - .5, z + 30], [x + 120, PY.BY - .5, z], [x, PY.BY - .5, z]]); if (P) { ctx.fillStyle = `rgba(40,30,24,${(1 - ren) * .9})`; ctx.fill(P); } }
  /* la barandilla solo si la cámara está antes de ella (si no, sus postes salen gigantes delante) */
  if (CAM.z < PY.ZB1 - 20) put(PY.ZB1 - 8, () => pyBarandilla3(ren));
  PY.LAMPS.forEach(([x, z]) => put(z, () => { if (z - CAM.z < 14) return; sombraContacto(x - 12, x + 12, z - 12, z + 12, { y: PY.BY, round: true, r: 16, a: .4, n: 2 }); farola3D(t, x, z, { y: PY.BY, h: 400, col: mixc([96, 70, 54], [44, 52, 60], ren), k: clamp((SU - .4) * 1.7) * ren, rf: 190 }); }));
  /* el muelle, las palmeras, la torre, el chiringuito, sombrillas y basura */
  put(PY.PIER.z0, () => pyPier(t, ren));
  PY.PALMS.forEach(([x, z], i) => put(z, () => { sombraContacto(x - 16, x + 16, z - 12, z + 12, { y: PY.BY, round: true, r: 40, a: .3, n: 3 }); billViento(PYX.palm[i % 2], x, PY.BY, z, t, { amp: 30, rigid: .25, n: 16 }); }));
  put(PY.TOWER.z, () => { if (ren > .5) banderaViento(t, PY.TOWER.x + 60, -600, PY.TOWER.z, 90, 50, [230, 70, 60], { pole: 180 }); pyTorre3(t, ren);
    if (ren > .5) { const p = PJ(PY.TOWER.x - 100, -490, PY.TOWER.z), s = PS(PY.TOWER.z), q = PJ(PY.TOWER.x - 100, -620, PY.TOWER.z); ctx.strokeStyle = 'rgb(60,60,60)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(70,190,90)'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); for (let i = 0; i <= 6; i++) ctx.lineTo(q[0] + i * 10 * s, q[1] + Math.sin(t * 5 - i) * 3 * s); ctx.lineTo(q[0] + 60 * s, q[1] + 36 * s); ctx.lineTo(q[0], q[1] + 36 * s); ctx.closePath(); ctx.fill(); } });
  put(PY.BAR.z, () => { pyChiringuito3(t, ren); if (ren > .5 && SU > .3) { const p = PJ(PY.BAR.x, -150, PY.BAR.z - 10); LGT(p[0], p[1], 300 * PS(PY.BAR.z), '255,200,130', .5 * SU); } });
  if (o.umbrellas ?? ren > .5) PY.UMB.forEach(([x, z, c]) => put(z, () => { const A = o.umbrellas !== undefined ? 1 : clamp((ren - .5) * 2), T = poly3([[x - 60, -.5, z + 40], [x + 60, -.5, z + 40], [x + 60, -.5, z - 60], [x - 60, -.5, z - 60]]); if (T) { ctx.fillStyle = ['rgba(240,120,150,.9)', 'rgba(90,170,230,.9)', 'rgba(250,220,90,.9)', 'rgba(120,210,150,.9)'][c]; ctx.fill(T); }
    sombraContacto(x - 90, x + 130, z - 30, z + 60, { round: true, r: 30, a: .24 * A, n: 3 }); sombraContacto(x - 3, x + 3, z - 3, z + 3, { round: true, r: 6, a: .4 * A, n: 1 }); bill(PYX.umb[c], x, 0, z, { a: A }); }));
  if (ren < 1) for (let i = 0; i < 18; i++) { const x = (hsh(i, 71) - .5) * 7000, z = 600 + hsh(i, 72) * 1000; put(z, () => bill(PYX.trash[i % 3], x, 0, z, { a: 1 - ren })); }
  if (o.gaviotas !== false) pyGaviotasPie(t, put, TD);
  if (o.items) o.items(put, t);
  flush();
  pyGulls(t);
  if (o.fx) o.fx(t);
  if (SU > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [250, 190, 170], SU)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
