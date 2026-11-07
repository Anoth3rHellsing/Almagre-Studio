/* =====================================================================
   ESCENA 3 · EL PARQUE DEL INVERNADERO (07:50): explosión de verdes, komorebi, humedad de la mañana
   Planta (cm): camino de grava z 440…640 (Teo en 540) · césped delante (z 150…440) con plantas fuera de foco ·
     bancos y faroles junto al estanque (z 680) · estanque z 780…1700 (agua en y = 6) con patos · orilla y sauces
     en z 1800 · la ciudad en z 9000 · el Invernadero de Cristal y Hierro: muro de vidrio en z = 800, x 4800…8400,
     con el pabellón central más alto (x 6300…6900) y la bóveda curva que se va hacia atrás.
   Pasada de calidad (nov. 2026): césped pintado pieza a pieza (matas, calvas, tréboles, flores, hojas, el atajo gastado), la orilla con
     barro, piedras, raíces, juncos (billViento) y nenúfares (lejos de donde nadan los patos: x 1950…4200 queda libre), el reflejo vivo
     de sauces y juncos en el agua, bancos (parqBanco3D) y faroles (farola3D) con volumen y sombra de contacto, hojas que caen, bruma baja
     sobre el estanque, el invernadero con zócalo, columnas y cornisa en relieve y el cielo reflejado en el vidrio (Fresnel por paño, como reflejoVidrio pero en un solo relleno); de
     noche, los faroles con su charco y su cono (parqNocheLuces, después del velo). Nada se mueve de sitio ni cambia la firma de drawParque.
   ===================================================================== */
const PK = { Z0: 440, Z1: 640, ZT: 540, ZW: 780, ZB: 1800, GH: { x0: 4800, x1: 8400, z: 800, h: 460, cx0: 6300, cx1: 6900, ch: 720 }, END: 9800 };
const PKX = {};
const POND = [[-900, 790], [600, 770], [2200, 785], [3600, 775], [4500, 800], [4650, 1100], [4500, 1700], [2000, 1760], [-900, 1720]];
/* ---------- pintores ---------- */
function paintWillow(seed) {
  const S = spr([-420, -1000, 420, 10], .55), g = S.g, r = mulberry32(seed);
  g.strokeStyle = 'rgb(70,56,44)'; g.lineCap = 'round'; g.lineWidth = 28; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-10, -300, 30, -500, 0, -700); g.stroke();
  for (let k = 0; k < 7; k++) { const a = -PI / 2 + (k - 3) * .38; g.lineWidth = 10 - k % 3 * 2; g.beginPath(); g.moveTo(0, -560 - k * 20); g.quadraticCurveTo(Math.cos(a) * 200, -720 - k * 10, Math.cos(a) * 340, -760 + Math.abs(k - 3) * 40); g.stroke(); }
  /* frondas que cuelgan: cientos de trazos finos con hojitas */
  const greens = [[150, 176, 78], [120, 160, 70], [170, 190, 96], [100, 140, 64], [190, 196, 110]];
  for (let i = 0; i < 260; i++) { const x0 = (r() - .5) * 760, y0 = -930 + Math.abs(x0) * .45 + r() * 120, L = 260 + r() * 460, c = pick3(r, greens), sw = (r() - .5) * 40;
    g.strokeStyle = cssc(shc(c, -.2), .55); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + sw, y0 + L * .5, x0 + sw * 1.6, y0 + L); g.stroke();
    g.fillStyle = cssc(c, .75); for (let k = 0; k < L / 14; k++) { const u = k * 14 / L, x = x0 + sw * 1.6 * u * u + sw * .4 * u, y = y0 + L * u; g.beginPath(); g.ellipse(x + (k % 2 ? 3 : -3), y, 2.2, 6, k % 2 ? .4 : -.4, 0, TAU); g.fill(); } }
  wcTex(g, S.c.width, S.c.height, .2, .2);
  return S;
}
function paintParkTree(seed, o = {}) {
  const w = o.w ?? 700, S = spr([-w / 2 - 40, -1100, w / 2 + 40, 10], o.d ?? .5), g = S.g, r = mulberry32(seed), gs = o.cols || [[64, 120, 60], [86, 140, 66], [110, 156, 70], [52, 100, 56], [150, 170, 80]];
  g.strokeStyle = 'rgb(66,52,42)'; g.lineCap = 'round'; g.lineWidth = 34; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(10, -200, -20, -400, 0, -560); g.stroke(); g.lineWidth = 14; for (const a of [-1, 1]) { g.beginPath(); g.moveTo(0, -420); g.quadraticCurveTo(a * 120, -560, a * 200, -700); g.stroke(); }
  for (let i = 0; i < 46; i++) { const x = (r() - .5) * w * .9, y = -620 - r() * 400 + Math.abs(x) * .4, rr = 70 + r() * 110, c = pick3(r, gs); wcWash(g, wob(ellP(x, y, rr, rr * .8, 20), rr * .25, i + seed, .02, true, 14), c, .7, { reserve: false, mode: 'source-over', amt: 2, seed: i, edge: true, edgeA: .2, step: 14 }); }
  /* claros por donde entra el sol (komorebi en la copa) */
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(0,0,0,${.5 + r() * .5})`; g.beginPath(); g.ellipse((r() - .5) * w * .8, -650 - r() * 350, 6 + r() * 16, 4 + r() * 10, r() * 3, 0, TAU); g.fill(); } g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 70; i++) { g.fillStyle = cssc(pick3(r, [[220, 236, 140], [200, 220, 120]]), .5); g.beginPath(); g.ellipse((r() - .5) * w * .8, -700 - r() * 350, 3 + r() * 6, 2 + r() * 4, 0, 0, TAU); g.fill(); }
  if (o.autumn) for (let i = 0; i < 40; i++) { g.fillStyle = cssc(pick3(r, [[214, 140, 50], [196, 96, 40], [230, 180, 70]]), .7); g.beginPath(); g.ellipse((r() - .5) * w * .8, -650 - r() * 380, 8 + r() * 14, 6 + r() * 10, 0, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .25, .25);
  return S;
}
function paintCanopy(seed) {   /* hojas del primer plano que enmarcan arriba (se desenfocan) */
  const S = spr([-700, -500, 700, 10], .6), g = S.g, r = mulberry32(seed);
  for (let i = 0; i < 90; i++) { const x = (r() - .5) * 1400, y = -480 + r() * 300, s = 22 + r() * 30, c = pick3(r, [[40, 84, 44], [60, 110, 56], [80, 130, 60], [30, 64, 40]]); g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = cssc(c, .95); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .6, s, 0); g.quadraticCurveTo(0, s * .6, -s, 0); g.fill(); g.restore(); }
  g.strokeStyle = 'rgb(56,44,36)'; g.lineWidth = 8; g.beginPath(); g.moveTo(-700, -330); g.quadraticCurveTo(0, -260, 700, -380); g.stroke();
  return sprBlur(S, 5);
}
function paintPlantsFG(seed) {   /* helechos, hierba alta y flores en primer plano (fuera de foco) */
  const S = spr([-160, -150, 160, 4], 1.2), g = S.g, r = mulberry32(seed);
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 280, L = 60 + r() * 90, a = -PI / 2 + (r() - .5) * 1.2, c = pick3(r, [[70, 120, 56], [96, 146, 66], [60, 100, 50]]); g.strokeStyle = cssc(c); g.lineWidth = 3; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + Math.cos(a) * L * .5, -L * .6, x + Math.cos(a) * L, Math.sin(a) * L); g.stroke();
    if (r() < .5) for (let k = 1; k < 8; k++) { const u = k / 8, px = x + Math.cos(a) * L * u, py = Math.sin(a) * L * u; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, py); g.lineTo(px - 10 * (1 - u), py - 6); g.moveTo(px, py); g.lineTo(px + 10 * (1 - u), py - 6); g.stroke(); } }
  for (let i = 0; i < 2; i++) { g.fillStyle = cssc(pick3(r, [[240, 220, 120], [250, 250, 240]]), .7); g.beginPath(); g.arc((r() - .5) * 260, -40 - r() * 40, 3 + r() * 2, 0, TAU); g.fill(); }
  return sprBlur(S, 4);
}
function paintBench() {   /* banco de hierro fundido negro con listones de madera húmedos de rocío */
  const S = spr([-100, -90, 100, 2], 2.6), g = S.g, iron = 'rgb(28,26,28)';
  for (const x of [-86, 80]) { g.fillStyle = iron; g.beginPath(); g.moveTo(x - 4, 0); g.quadraticCurveTo(x - 8, -24, x - 2, -44); g.lineTo(x + 6, -44); g.quadraticCurveTo(x + 2, -24, x + 6, 0); g.fill(); g.beginPath(); g.moveTo(x - 2, -44); g.quadraticCurveTo(x - 10, -66, x, -86); g.lineTo(x + 6, -86); g.quadraticCurveTo(x - 2, -66, x + 6, -44); g.fill(); g.strokeStyle = iron; g.lineWidth = 2; g.beginPath(); g.arc(x + 2, -30, 8, 0, TAU); g.stroke(); }
  for (const [y, h] of [[-48, 6], [-42, 6], [-60, 6], [-70, 6], [-80, 6]]) { const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgb(112,76,50)'); gr.addColorStop(1, 'rgb(70,46,32)'); g.fillStyle = gr; g.fillRect(-94, y, 188, h - 1); }
  const r = mulberry32(7); for (let i = 0; i < 70; i++) { const x = -92 + r() * 184, y = pick3(r, [-48, -42, -60, -70, -80]) + 1 + r() * 3; g.fillStyle = 'rgba(230,244,250,.85)'; g.beginPath(); g.arc(x, y, .5 + r() * .9, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(x - .2, y - .3, .4, .4); }   // gotas de rocío
  return S;
}
function paintLampPark() { const S = spr([-24, -360, 24, 2], 1.8), g = S.g, iron = 'rgb(30,28,30)'; g.fillStyle = iron; g.fillRect(-4, -330, 8, 330); g.fillRect(-12, -24, 24, 24); g.beginPath(); g.moveTo(-16, -330); g.lineTo(16, -330); g.lineTo(10, -352); g.lineTo(-10, -352); g.fill(); g.fillStyle = 'rgba(236,236,220,.85)'; g.fillRect(-9, -350, 18, 18); g.beginPath(); g.moveTo(-14, -352); g.lineTo(14, -352); g.lineTo(0, -362); g.fill(); marcaLogo(g, 'almagre', -5, -120, 10, { layout: 'emblema', mono: [140, 120, 80], monoBg: [30, 28, 30] }); return S; }
/* el muro de vidrio del invernadero: textura de 3600 × 460 con el interior (helechos, palmeras, enredaderas
   que presionan el vidrio), los paneles en distintos estados y el zócalo de piedra */
const GHP = [];   // estado de cada panel: [col, fila, tipo]  tipo: 0 limpio · 1 nuevo (parche) · 2 condensación · 3 musgo · 4 rajado
function paintGreenhouseWall() {
  const GH = PK.GH, w = GH.x1 - GH.x0, h = GH.ch, T = tex(w, h, .9), g = T.g, r = mulberry32(301), PW = 120, PH = 66;
  /* el interior: luz verde dorada, siluetas de plantas prehistóricas */
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(170,200,170)'); gr.addColorStop(.5, 'rgb(96,140,96)'); gr.addColorStop(1, 'rgb(40,70,44)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = r() * w, yb = h, L = 300 + r() * 380, c = pick3(r, [[40, 80, 46], [56, 100, 54], [30, 60, 38]]); for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * .32 + (r() - .5) * .1, ex = x + Math.cos(a) * L, ey = yb - 160 + Math.sin(a) * L * .9; g.strokeStyle = cssc(c, .85); g.lineWidth = 6; g.beginPath(); g.moveTo(x, yb - 160); g.quadraticCurveTo((x + ex) / 2, ey - 60, ex, ey); g.stroke(); for (let q = 1; q < 14; q++) { const u = q / 14, px = lerp(x, ex, u), py = lerp(yb - 160, ey, u) - Math.sin(u * PI) * 60; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a + 1.3) * 34 * (1 - u * .6), py + Math.sin(a + 1.3) * 34 * (1 - u * .6)); g.moveTo(px, py); g.lineTo(px + Math.cos(a - 1.3) * 34 * (1 - u * .6), py + Math.sin(a - 1.3) * 34 * (1 - u * .6)); g.stroke(); } } }   // helechos arborescentes
  for (let i = 0; i < 10; i++) { const x = r() * w; g.strokeStyle = 'rgba(60,50,40,.9)'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, 120); g.stroke(); for (let k = 0; k < 8; k++) { const a = -PI + k * PI / 7; g.strokeStyle = 'rgba(50,96,52,.9)'; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 20, 120); g.quadraticCurveTo(x + 20 + Math.cos(a) * 120, 60 + Math.sin(a) * 40, x + 20 + Math.cos(a) * 220, 140 + Math.abs(Math.cos(a)) * 40); g.stroke(); } }   // palmeras
  /* hojas pegadas al vidrio (más oscuras y nítidas) y enredaderas */
  for (let i = 0; i < 40; i++) { const x = r() * w, y = 100 + r() * (h - 140), s = 30 + r() * 50; g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = cssc(pick3(r, [[34, 76, 40], [50, 100, 50], [70, 120, 56]]), .95); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .7, s, 0); g.quadraticCurveTo(0, s * .7, -s, 0); g.fill(); g.strokeStyle = 'rgba(150,200,120,.4)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); g.restore(); }
  for (let i = 0; i < 8; i++) { let x = r() * w, y = h - 60; g.strokeStyle = 'rgba(56,96,48,.95)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 30; k++) { x += (r() - .5) * 40; y -= 14; g.lineTo(x, y); if (k % 3 === 0) { g.fillStyle = 'rgba(70,120,56,.95)'; g.beginPath(); g.ellipse(x + 8, y, 10, 6, .5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x, y); } } g.stroke(); }
  /* paneles: cada uno con su estado */
  const top = h - GH.h;
  for (let c = 0; c * PW < w; c++) { const x = c * PW, central = GH.x0 + x >= GH.cx0 && GH.x0 + x < GH.cx1, y0 = central ? 0 : top;
    for (let row = 0; y0 + row * PH < h - 60; row++) { const y = y0 + row * PH, ty = r() < .16 ? 1 : r() < .2 ? 2 : r() < .25 && y > h - 260 ? 3 : r() < .04 ? 4 : 0; GHP.push([c, row, ty, central]);
      g.fillStyle = ['rgba(220,236,240,.16)', 'rgba(240,250,255,.06)', 'rgba(236,240,240,.32)', 'rgba(220,236,240,.2)', 'rgba(220,236,240,.2)'][ty]; g.fillRect(x, y, PW, PH);
      if (ty === 1) { g.strokeStyle = 'rgba(150,150,140,.9)'; g.lineWidth = 3; g.strokeRect(x + 3, y + 3, PW - 6, PH - 6); }   // masilla nueva
      if (ty === 2) { const cg = g.createLinearGradient(0, y + PH, 0, y); cg.addColorStop(0, 'rgba(250,252,250,.6)'); cg.addColorStop(1, 'rgba(250,252,250,.1)'); g.fillStyle = cg; g.fillRect(x, y, PW, PH); for (let k = 0; k < 8; k++) { g.fillStyle = 'rgba(90,120,100,.35)'; g.fillRect(x + 6 + r() * (PW - 12), y + r() * PH * .4, 1.6, 10 + r() * 30); } }
      if (ty === 3) { for (let k = 0; k < 40; k++) { g.fillStyle = cssc(pick3(r, [[80, 150, 50], [110, 170, 60], [60, 120, 40]]), .85); g.beginPath(); g.arc(x + (r() < .5 ? r() * 30 : PW - r() * 30), y + PH - r() * 24, 2 + r() * 4, 0, TAU); g.fill(); } }
      if (ty === 4) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1; const cx = x + PW * (.3 + r() * .4), cy = y + PH * (.3 + r() * .4); for (let k = 0; k < 6; k++) { const a = r() * TAU; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 30); g.stroke(); } }
      g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.moveTo(x + 10, y + PH); g.lineTo(x + 50, y); g.lineTo(x + 66, y); g.lineTo(x + 26, y + PH); g.fill(); } }
  /* hierro forjado: montantes, travesaños, columnas con capitel, y el zócalo de piedra */
  g.fillStyle = 'rgb(36,48,46)'; for (let x = 0; x <= w; x += PW) { const central = GH.x0 + x >= GH.cx0 && GH.x0 + x <= GH.cx1; g.fillRect(x - 3, central ? 0 : top, 6, h); if ((x / PW) % 4 === 0) { g.fillRect(x - 7, central ? 0 : top, 14, h); g.fillRect(x - 12, (central ? 0 : top) + 20, 24, 8); } }
  for (let c = 0; c * PW < w; c++) { const x = c * PW, central = GH.x0 + x >= GH.cx0 && GH.x0 + x < GH.cx1, y0 = central ? 0 : top; for (let y = y0; y < h; y += PH) g.fillRect(x, y - 2, PW, 4); g.fillRect(x, y0 - 8, PW, 10); }
  /* el arco del pabellón central con su abanico */
  const ax = GH.cx0 - GH.x0, aw = GH.cx1 - GH.cx0; g.strokeStyle = 'rgb(36,48,46)'; g.lineWidth = 8; g.beginPath(); g.arc(ax + aw / 2, 230, aw / 2 - 20, PI, TAU); g.stroke(); for (let k = 0; k <= 10; k++) { const a = PI + k * PI / 10; g.lineWidth = 3; g.beginPath(); g.moveTo(ax + aw / 2, 230); g.lineTo(ax + aw / 2 + Math.cos(a) * (aw / 2 - 20), 230 + Math.sin(a) * (aw / 2 - 20)); g.stroke(); }
  const pl = g.createLinearGradient(0, h - 60, 0, h); pl.addColorStop(0, 'rgb(186,176,158)'); pl.addColorStop(1, 'rgb(140,130,116)'); g.fillStyle = pl; g.fillRect(0, h - 60, w, 60); g.fillStyle = 'rgba(80,120,60,.6)'; for (let i = 0; i < 400; i++) g.fillRect(r() * w, h - 20 - r() * 40, 2 + r() * 4, 1 + r() * 3);
  /* fuera del pabellón central, por encima del muro no hay nada (la bóveda va en 3D) */
  g.save(); g.setTransform(T.d, 0, 0, T.d, 0, 0); g.clearRect(0, 0, GH.cx0 - GH.x0, top - 8); g.clearRect(GH.cx1 - GH.x0, 0, GH.x1 - GH.cx1, top - 8); g.restore();
  wcTex(g, T.c.width, T.c.height, .2, .2);
  return T;
}
/* ---------- la pasada de calidad (nov. 2026): césped pieza a pieza, la orilla, juncos, nenúfares, banco y farol con volumen,
   el reflejo vivo del agua, el invernadero con relieve ---------- */
/* césped: matGrass y, encima, calvas de tierra con piedritas (más junto al camino), matas más altas con su sombra, tréboles, margaritas,
   dientes de león, hojas caídas y, si o.path, la franja gastada del atajo. o.shore = {h, top}: la orilla de barro con piedras y raíces
   en la fila de arriba (top) o de abajo de la textura (el agua está en ese lado). */
function parqCespedPaint(w, h, o = {}) {
  const T = matGrass(w, h, { seed: o.seed ?? 81, c: o.c, d: o.d ?? .9 }), g = T.g, r = mulberry32((o.seed ?? 81) + 11);
  for (let i = 0; i < (o.bare ?? Math.round(w * h / 45000)); i++) { const x = r() * w, y = o.bareY ? o.bareY[0] + r() * (o.bareY[1] - o.bareY[0]) : r() * h, rx = 14 + r() * 36, ry = rx * (.4 + r() * .4), P = pPolys([wob(ellP(x, y, rx, ry, 18), rx * .25, i + 3, .03)]);
    g.fillStyle = cssc(pick3(r, [[132, 108, 76], [118, 96, 66], [146, 122, 88]])); g.fill(P); g.save(); g.clip(P); for (let k = 0; k < 14; k++) { g.fillStyle = `rgba(${r() < .5 ? '90,70,50' : '190,176,150'},${.3 + r() * .4})`; g.beginPath(); g.ellipse(x + (r() - .5) * rx * 2, y + (r() - .5) * ry * 2, .8 + r() * 2, .6 + r() * 1.2, r() * 3, 0, TAU); g.fill(); } g.restore();
    g.strokeStyle = 'rgba(70,100,46,.6)'; g.lineWidth = .8; for (let k = 0; k < 10; k++) { const a = r() * TAU, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (r() - .5) * 4, py - 3 - r() * 4); g.stroke(); } }   // calvas, con la hierba que las invade
  for (let i = 0; i < w * h / 1800; i++) { const x = r() * w, y = r() * h, n = 5 + r() * 7, tall = r() < .25; g.fillStyle = 'rgba(40,70,30,.25)'; g.beginPath(); g.ellipse(x + 1.5, y + 1.5, 4 + (tall ? 3 : 0), 1.6, 0, 0, TAU); g.fill();
    for (let k = 0; k < n; k++) { const a = -PI / 2 + (k / n - .5) * 2.2, L = (4 + r() * 5) * (tall ? 1.8 : 1), c = pick3(r, [[120, 160, 70], [150, 184, 84], [96, 140, 58], [176, 196, 96]]); g.strokeStyle = cssc(c, .9); g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * .4, y + Math.sin(a) * L * .7, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } }   // matas
  for (let i = 0; i < w * h / 3000; i++) { const x = r() * w, y = r() * h; g.fillStyle = 'rgba(70,120,56,.8)'; for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; g.beginPath(); g.ellipse(x + Math.cos(a) * 1.4, y + Math.sin(a) * 1.4, 1.3, 1, a, 0, TAU); g.fill(); } }   // tréboles
  for (let i = 0; i < w * h / 7000; i++) { const x = r() * w, y = r() * h, k = r(); if (k < .5) { g.fillStyle = 'rgb(250,248,236)'; for (let q = 0; q < 6; q++) { const a = q / 6 * TAU; g.beginPath(); g.ellipse(x + Math.cos(a) * 1.6, y + Math.sin(a) * 1.6, 1.1, .7, a, 0, TAU); g.fill(); } g.fillStyle = 'rgb(240,200,60)'; g.beginPath(); g.arc(x, y, .9, 0, TAU); g.fill(); } else if (k < .8) { g.fillStyle = 'rgb(246,214,60)'; g.beginPath(); g.arc(x, y, 1.8, 0, TAU); g.fill(); } else { g.fillStyle = 'rgba(240,240,236,.85)'; g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,200,190,.6)'; for (let q = 0; q < 8; q++) { const a = q / 8 * TAU; g.fillRect(x + Math.cos(a) * 2, y + Math.sin(a) * 2, .5, .5); } } }   // margaritas, dientes de león (flor y vilano)
  for (let i = 0; i < w * h / 2500; i++) { const x = r() * w, y = r() * h, s = 2.5 + r() * 3, c = pick3(r, [[204, 140, 52], [186, 96, 40], [220, 176, 70], [160, 80, 40]]); g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = cssc(c, .9); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .55, s, 0); g.quadraticCurveTo(0, s * .55, -s, 0); g.fill(); g.strokeStyle = cssc(shc(c, -.35), .6); g.lineWidth = .3; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); g.restore(); }   // hojas caídas
  if (o.path) { g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(176,150,104)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .05; g.lineWidth = o.path[1] * (1 - k * .15); g.beginPath(); g.moveTo(-20, o.path[0]); g.lineTo(w + 20, o.path[0]); g.stroke(); } g.restore(); }   // el atajo
  if (o.shore) parqOrillaTex(g, w, h, o.shore, r);
  wcTex(g, T.c.width, T.c.height, .2, .2); return T;
}
/* la orilla pintada en la textura del césped (S.h de alto; S.top: en la fila de arriba, si no en la de abajo): barro oscuro y húmedo,
   piedras con sombra y brillo, raíces que bajan al agua, hierba que se asoma y la lámina de agua que lame el barro */
function parqOrillaTex(g, w, h, S, r) {
  const H_ = S.h ?? 26, top = S.top !== false; g.save(); if (!top) { g.translate(0, h); g.scale(1, -1); }
  const gr = g.createLinearGradient(0, 0, 0, H_); gr.addColorStop(0, 'rgba(58,44,32,.95)'); gr.addColorStop(.45, 'rgba(96,76,54,.7)'); gr.addColorStop(1, 'rgba(96,76,54,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, H_);
  for (let i = 0; i < w / 2; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,30,24' : '150,130,100'},${r() * .3})`; g.fillRect(r() * w, Math.pow(r(), 1.5) * H_, 1, 1); }
  for (let i = 0; i < w / 9; i++) { const x = r() * w, y = 2 + Math.pow(r(), 1.6) * (H_ - 6), rr = 1.2 + Math.pow(r(), 2) * 5, c = shc(pick3(r, [[150, 142, 128], [120, 112, 100], [176, 166, 150], [96, 92, 88]]), (r() - .5) * .2); g.fillStyle = 'rgba(30,24,18,.45)'; g.beginPath(); g.ellipse(x + rr * .3, y + rr * .45, rr * 1.05, rr * .7, 0, 0, TAU); g.fill(); g.fillStyle = cssc(c); g.beginPath(); g.ellipse(x, y, rr, rr * .72, r() * 3, 0, TAU); g.fill(); if (rr > 2) { g.fillStyle = 'rgba(255,250,240,.4)'; g.beginPath(); g.ellipse(x - rr * .3, y - rr * .25, rr * .35, rr * .22, 0, 0, TAU); g.fill(); } }
  for (let i = 0; i < w / 60; i++) { const x = r() * w; g.strokeStyle = 'rgba(70,52,36,.8)'; g.lineWidth = 1.2 + r(); g.beginPath(); g.moveTo(x, H_ * .6 + r() * H_ * .4); g.bezierCurveTo(x + 10, H_ * .4, x + 20 + r() * 20, H_ * .3, x + 40 + r() * 30, 2 + r() * 6); g.stroke(); }
  for (let i = 0; i < w / 3; i++) { const x = r() * w, y0 = 6 + r() * 14, L = 5 + r() * 10; g.strokeStyle = cssc(pick3(r, [[96, 140, 58], [130, 164, 70], [80, 120, 50]]), .9); g.lineWidth = .8; g.beginPath(); g.moveTo(x, y0 + L); g.quadraticCurveTo(x + (r() - .5) * 4, y0 + L * .4, x + (r() - .5) * 8, y0 - L * .2); g.stroke(); }
  g.fillStyle = 'rgba(230,240,240,.35)'; for (let x = 0; x < w; x += 3) g.fillRect(x, 0, 2, 1.2);
  g.restore();
}
/* un manojo de juncos y espadañas (se mece con billViento) */
function parqJuncoPaint(seed) { const S = spr([-44, -160, 44, 6], 1.6), g = S.g, r = mulberry32(seed); g.lineCap = 'round';
  g.fillStyle = 'rgba(60,46,34,.45)'; g.beginPath(); g.ellipse(0, 1, 24, 4, 0, 0, TAU); g.fill();
  for (let i = 0; i < 15; i++) { const x0 = (r() - .5) * 40, L = 80 + r() * 66, lean = (r() - .5) * 44, c = pick3(r, [[96, 140, 60], [120, 160, 70], [80, 120, 54], [150, 170, 80], [170, 150, 70]]); g.strokeStyle = cssc(c); g.lineWidth = 1.6 + r() * 1.3; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + lean * .3, -L * .55, x0 + lean, -L); g.stroke();
    const k = r(); if (k < .4) { const tx = x0 + lean, ty = -L; g.strokeStyle = cssc(c); g.lineWidth = 1; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + lean * .05, ty - 12); g.stroke(); g.fillStyle = 'rgb(96,60,36)'; g.beginPath(); g.ellipse(tx, ty + 9, 2.4, 10, lean * .008, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,200,.5)'; g.beginPath(); g.ellipse(tx - .8, ty + 7, .8, 6, 0, 0, TAU); g.fill(); }   // espadaña
    else if (k < .6) for (let q = 0; q < 3; q++) { const u = .45 + q * .17, px = x0 + lean * u * u, py = -L * u; g.strokeStyle = cssc(c); g.lineWidth = 1.1; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 8, py - 10, px + 14 + r() * 8, py - 4 - r() * 14); g.stroke(); } }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S; }
/* nenúfares: dónde están (lejos de donde nadan los patos y de donde duerme Ramiro) y cómo se pintan (hoja con su muesca, alguna flor) */
const PQNEN = (() => { const o = [], r = mulberry32(93); for (const [x0, x1, z0, z1] of [[-800, 1800, 806, 900], [4160, 4480, 820, 930], [-800, 4400, 1500, 1690]]) { const n = Math.round((x1 - x0) / 110); for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (r() < .5) continue; o.push([x, z, 13 + r() * 13, r() * TAU, r() < .22]); } } return o; })();
function parqNenufares(t) {
  /* elipses proyectadas a mano (centro, radio y aplastamiento según el ángulo de la cámara): sin poly3 por hoja */
  for (const [x, z, R, a0, fl] of PQNEN) { if (Math.abs(x - CAM.x) > 2600 || z - CAM.z < 60) continue; const y = 5.4 + Math.sin(t * .9 + x * .013) * .5, c = PJ(x, y, z), s = PS(z), rx = R * s, sq = clamp((y - CAM.y) / Math.max(60, z - CAM.z), .05, 1), ry = rx * sq * .9; if (c[0] + rx < -SW / 2 || c[0] - rx > SW / 2) continue;
    ctx.fillStyle = `rgb(${70 + (R * 7 | 0) % 30},${120 + (R * 13 | 0) % 40},${56 + (R * 5 | 0) % 20})`; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.ellipse(c[0], c[1], rx, ry, 0, a0 + .3, a0 + TAU - .3); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(200,230,170,.5)'; ctx.lineWidth = Math.max(.6, .9 * s); ctx.stroke();
    if (fl) { const q = PJ(x, y - 4, z - 2); ctx.fillStyle = 'rgb(246,210,220)'; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; ctx.beginPath(); ctx.ellipse(q[0] + Math.cos(a) * 4 * s, q[1] + Math.sin(a) * 2.6 * s, 3.4 * s, 1.8 * s, a, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(250,220,80)'; ctx.beginPath(); ctx.arc(q[0], q[1], 1.6 * s, 0, TAU); ctx.fill(); } }
}
/* piedras de la orilla con volumen (sombra, cuerpo y brillo), en la franja de barro antes del agua */
function parqPiedras() {
  /* solo las grandes (las chicas ya están pintadas en la orilla de la textura); elipses proyectadas a mano: sombra, cuerpo y brillo */
  for (let k = Math.floor((CAM.x - 2000) / 70); k * 70 < CAM.x + 2000; k++) { const h = hsh(k, 17); if (h < .7) continue; const x = k * 70 + h * 50, z = 752 + hsh(k, 18) * 26, R = 7 + hsh(k, 19) * 7; if (x < -880 || x > 4560 || z - CAM.z < 60) continue;
    const s = PS(z), sq = clamp((0 - CAM.y) / Math.max(60, z - CAM.z), .08, 1), c = PJ(x, -R * .3, z), g0 = PJ(x + R * .3, -.1, z - R * .2), rx = R * s; if (c[0] + rx < -SW / 2 - 20 || c[0] - rx > SW / 2 + 20) continue;
    const col = mixc([150, 142, 128], [110, 104, 96], hsh(k, 20));
    ctx.fillStyle = 'rgba(30,24,18,.4)'; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], rx * 1.15, rx * Math.max(.25, sq * .7), 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, rx * (.45 + sq * .25), 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(shc(col, .3), .8); ctx.beginPath(); ctx.ellipse(c[0] - rx * .25, c[1] - rx * .2, rx * .42, rx * .2, 0, 0, TAU); ctx.fill(); }
}
/* el banco de hierro fundido con listones de madera, con volumen: pies de fundición, listones (cajas con su tabla húmeda de rocío arriba),
   respaldo inclinado, travesaño, y la sombra de contacto que lo pega al césped. Ocupa x ± 94, z ± 20 (el respaldo hasta z + 30) */
function parqListonPaint() { const T = tex(188, 8, 2.2), g = T.g, r = mulberry32(7); g.fillStyle = 'rgb(112,76,50)'; g.fillRect(0, 0, 188, 8); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${r() < .5 ? '70,46,32' : '150,110,76'},${.25 + r() * .3})`; g.lineWidth = .5 + r(); const y = r() * 8; g.beginPath(); g.moveTo(r() * 40, y); g.lineTo(188 - r() * 40, y + (r() - .5) * 2); g.stroke(); } g.fillStyle = 'rgba(255,240,220,.18)'; g.fillRect(0, 0, 188, 1); g.fillStyle = 'rgba(40,24,16,.35)'; g.fillRect(0, 7, 188, 1);
  for (let i = 0; i < 90; i++) { const x = r() * 188, y = 1 + r() * 6; g.fillStyle = 'rgba(230,244,250,.85)'; g.beginPath(); g.arc(x, y, .5 + r() * .9, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(x - .2, y - .3, .4, .4); }   // gotas de rocío
  return T; }
function parqBanco3D(x, z) {
  if (z - CAM.z < 40) return; const iron = [30, 28, 30], wood = [112, 76, 50];
  sombraContacto(x - 92, x + 92, z - 20, z + 24, { r: 16, a: .42, n: 2 });
  /* respaldo: tres listones inclinados hacia atrás, de lejos a cerca */
  for (let i = 2; i >= 0; i--) { const u0 = i / 3, u1 = u0 + .27, y0 = lerp(-50, -88, u0), y1 = lerp(-50, -88, u1), z0 = lerp(z + 20, z + 30, u0), z1 = lerp(z + 20, z + 30, u1); const P = poly3([[x - 94, y0, z0], [x + 94, y0, z0], [x + 94, y1, z1], [x - 94, y1, z1]]); if (P) { ctx.fillStyle = cssc(shc(wood, -.06 + i * .05)); ctx.fill(P); } const E = poly3([[x - 94, y1, z1], [x + 94, y1, z1], [x + 94, y1 - 1.2, z1 + 2.6], [x - 94, y1 - 1.2, z1 + 2.6]]); if (E) { ctx.fillStyle = cssc(shc(wood, .3)); ctx.fill(E); } }
  for (const sx of [-1, 1]) { const px = x + sx * 86; cil3([px, -46, z + 18], [px, -90, z + 31], 2.6, iron, { shine: .45 }); }   // montantes del respaldo
  for (const sx of [-1, 1]) { const px = x + sx * 86; box3({ x0: px - 4, x1: px + 4, y0: -44, y1: 0, z0: z - 16, z1: z + 16 }, { front: shc(iron, .12), left: shc(iron, -.1), right: shc(iron, -.1), top: shc(iron, .3) }); box3({ x0: px - 7, x1: px + 7, y0: -4, y1: 0, z0: z - 18, z1: z + 18 }, { front: shc(iron, .05), top: shc(iron, .2), left: shc(iron, -.15), right: shc(iron, -.15) }); }   // pies de fundición
  cil3([x - 82, -10, z], [x + 82, -10, z], 1.8, iron, { shine: .4 });   // el travesaño
  for (let i = 3; i >= 0; i--) { const z0 = z - 18 + i * 9.4; box3({ x0: x - 94, x1: x + 94, y0: -44, y1: -40, z0, z1: z0 + 8 }, { front: shc(wood, -.3), top: PKX.liston, left: shc(wood, -.2), right: shc(wood, -.2) }); }   // listones del asiento
}
/* el reflejo de un sprite en el agua, vivo: en tiras que se mecen más cuanto más lejos del borde (los sauces y los juncos respiran) */
function parqEspejoVivo(S, x, z, a, t, o = {}) {
  const s = PS(z) * (o.k ?? 1), p = PJ(x, o.y || 0, z), b = S.box, n = o.n ?? 6; if (p[0] + b[2] * s < -SW / 2 || p[0] + b[0] * s > SW / 2) return;
  const hh = S.c.height, H_ = (b[3] - b[1]) * s, wd = (b[2] - b[0]) * s, amp = (o.amp ?? 5) * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, -1); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const v0 = i / n, dx = Math.sin(t * 1.4 + i * 1.3 + x * .004) * amp * (1 - v0) + Math.sin(t * 2.3 + i * .7) * amp * .3; ctx.drawImage(S.c, 0, v0 * hh, S.c.width, hh / n + .6, b[0] * s + dx, b[1] * s + v0 * H_, wd, H_ / n + .6); }
  ctx.restore();
}
/* hojas que caen bajo los árboles del paseo (cajas fijas al mundo, para que no viajen con la cámara) y matas de hierba al viento
   en los bordes del camino de grava */
function parqHojas(t) { for (let k = Math.floor((CAM.x - 1800) / 1800); k * 1800 < CAM.x + 1800; k++) { const x0 = k * 1800; if (x0 + 1800 > PK.GH.x0 - 200 && x0 < PK.GH.x1 + 200) continue; hojasPut(t, { x0, x1: x0 + 1800, y0: -640, y1: 0, z0: 300, z1: 720 }, { n: 7, seed: k + 20, vel: 26, wx: 50, cols: [[196, 140, 52], [176, 96, 40], [214, 176, 70], [120, 140, 60], [150, 70, 40]] }); } }
function parqMatas(t) { for (let k = Math.floor((CAM.x - 1700) / 600); k * 600 < CAM.x + 1700; k++) { const x0 = k * 600; hierbaViento(t, x0, x0 + 600, PK.Z0 - 6, { n: 3, h: 16, dz: 10, seed: k + 40 }); hierbaViento(t, x0, x0 + 600, PK.Z1 + 8, { n: 4, h: 20, dz: 12, seed: k + 80, cols: [[96, 140, 58], [120, 160, 66], [150, 176, 80], [170, 160, 80]] }); } }
/* el invernadero por fuera, con relieve: el zócalo de sillería con volumen y su sombra en la hierba, las columnas de hierro por delante
   del vidrio (las gruesas con capitel y basa) con la sombra que echan en el cristal, la cornisa de hierro, y el reflejo del cielo en cada
   columna de paneles según el ángulo (reflejoVidrio) */
function parqInvernaderoRelieve(t, N) {
  const GH = PK.GH, z = GH.z, iron = N ? [24, 32, 32] : [36, 48, 46], x0v = CAM.x - (SW / 2 + 40) / PS(z), x1v = CAM.x + (SW / 2 + 40) / PS(z);
  /* la sombra del zócalo en la hierba (un relleno en source-over) */
  { const P = poly3([[GH.x0, -.2, z - 12], [GH.x1, -.2, z - 12], [GH.x1, -.2, z - 48], [GH.x0, -.2, z - 48]]); if (P) { const a = PJ(CAM.x, 0, z - 12), b = PJ(CAM.x, 0, z - 48), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(26,30,30,.34)'); g.addColorStop(1, 'rgba(26,30,30,0)'); ctx.fillStyle = g; ctx.fill(P); } }
  box3({ x0: GH.x0, x1: GH.x1, y0: -60, y1: 0, z0: z - 12, z1: z }, { front: PKX.zocalo, top: [176, 168, 150], left: [128, 120, 106], right: [128, 120, 106] });
  /* el cielo en el vidrio: un solo degradado a lo ancho del muro con el reflejo de Fresnel de cada paño (cuatro paneles) según el ángulo */
  if (!N && x1v > GH.x0 && x0v < GH.x1) { ctx.save(); if (clip3([[GH.x0, -GH.h, z], [GH.cx0, -GH.h, z], [GH.cx0, -GH.ch, z], [GH.cx1, -GH.ch, z], [GH.cx1, -GH.h, z], [GH.x1, -GH.h, z], [GH.x1, -60, z], [GH.x0, -60, z]])) {
      const a = PJ(GH.x0, 0, z)[0], b = PJ(GH.x1, 0, z)[0], g = ctx.createLinearGradient(a, 0, b, 0);
      for (let x = GH.x0; x <= GH.x1; x += 240) { const vx = CAM.x - x, vz = CAM.z - z, cosv = Math.abs(vz / (Math.hypot(vx, vz) || 1)), fr = .06 + .5 * Math.pow(1 - cosv, 3), band = .5 + .5 * Math.sin(x * .011 + 1.7); g.addColorStop((x - GH.x0) / (GH.x1 - GH.x0), `rgba(210,226,236,${(fr + .1 * band * band) * .9})`); }
      ctx.fillStyle = g; const top = PJ(0, -GH.ch, z)[1], bot = PJ(0, -60, z)[1]; ctx.fillRect(Math.max(a, -SW / 2), top, Math.min(b, SW / 2) - Math.max(a, -SW / 2), bot - top); }
    ctx.restore(); }
  /* la cornisa-canalón */
  for (const [xa, xb, y] of [[GH.x0, GH.cx0, -GH.h], [GH.cx1, GH.x1, -GH.h], [GH.cx0, GH.cx1, -GH.ch]]) box3({ x0: xa, x1: xb, y0: y - 12, y1: y, z0: z - 16, z1: z }, { front: shc(iron, .08), bottom: shc(iron, -.35), left: shc(iron, -.2), right: shc(iron, -.2) });
  /* las columnas por delante del vidrio, en cuatro trazados (sombra en el vidrio, frentes, costados, capiteles y basas): pocos rellenos */
  const Sh = new Path2D(), Fr = new Path2D(), Sd = new Path2D(), Cp = new Path2D(), add = (P, pts) => { const q = poly3(pts); if (q) P.addPath(q); };
  for (let x = GH.x0; x <= GH.x1; x += 120) { if (x < x0v - 40 || x > x1v + 40) continue; const i = Math.round((x - GH.x0) / 120), thick = i % 4 === 0, central = x >= GH.cx0 && x <= GH.cx1, top = central ? -GH.ch : -GH.h, w = thick ? 7 : 3, d = thick ? 14 : 6;
    add(Sh, [[x + w, top, z], [x + w + d * .7, top + d * .5, z], [x + w + d * .7, -60, z], [x + w, -60, z]]);
    add(Fr, [[x - w, top - 2, z - d], [x + w, top - 2, z - d], [x + w, -60, z - d], [x - w, -60, z - d]]);
    const sx = CAM.x < x - w ? x - w : CAM.x > x + w ? x + w : null; if (sx !== null) add(Sd, [[sx, top - 2, z - d], [sx, top - 2, z], [sx, -60, z], [sx, -60, z - d]]);
    if (thick) { add(Cp, [[x - w - 5, top + 22, z - d - 4], [x + w + 5, top + 22, z - d - 4], [x + w + 5, top + 30, z - d - 4], [x - w - 5, top + 30, z - d - 4]]); add(Cp, [[x - w - 4, -72, z - d - 3], [x + w + 4, -72, z - d - 3], [x + w + 4, -60, z - d - 3], [x - w - 4, -60, z - d - 3]]); } }
  ctx.fillStyle = 'rgba(16,28,28,.26)'; ctx.fill(Sh); ctx.fillStyle = cssc(shc(iron, -.24)); ctx.fill(Sd); ctx.fillStyle = cssc(shc(iron, .1)); ctx.fill(Fr); ctx.fillStyle = cssc(shc(iron, .2)); ctx.fill(Cp);
}
/* de noche, después del velo: el charco de luz de cada farol en el suelo, el cristal encendido y el cono en el aire (conoVol, con los
   volúmenes que farola3D registró en el cuadro) */
function parqNocheLuces(t) {
  for (let k = Math.floor((CAM.x - 3000) / 1400); k * 1400 < CAM.x + 3000; k++) { const x = k * 1400 + 1100, z = 720; if (z - CAM.z < 40) continue; const c = PJ(x, -.4, z), s = PS(z), rx = 230 * s, ry = rx * clamp((0 - CAM.y) / Math.max(60, z - CAM.z) * 1.05, .06, 1); if (c[0] + rx < -SW / 2 || c[0] - rx > SW / 2) continue;
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rx); g.addColorStop(0, 'rgba(255,190,110,.34)'); g.addColorStop(.5, 'rgba(255,180,100,.16)'); g.addColorStop(1, 'rgba(255,180,100,0)'); ctx.fillStyle = g; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); ctx.translate(-c[0], -c[1]); ctx.fillRect(c[0] - rx, c[1] - rx, rx * 2, rx * 2); ctx.restore();
    const q = PJ(x, -340, z); ctx.fillStyle = 'rgba(255,236,190,.9)'; ctx.fillRect(q[0] - 7 * s, q[1] - 10 * s, 14 * s, 20 * s); }
  for (const L of VOLS) conoVol(L);
}
function paintParkSky() { const c = mk(1400, 900), g = c.getContext('2d'), r = mulberry32(29), gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, 'rgb(120,170,214)'); gr.addColorStop(.55, 'rgb(206,226,232)'); gr.addColorStop(1, 'rgb(252,236,200)'); g.fillStyle = gr; g.fillRect(0, 0, 1400, 900); for (let i = 0; i < 12; i++) wcWash(g, ellP(r() * 1400, 60 + r() * 380, 100 + r() * 200, 16 + r() * 18, 24), [250, 248, 244], .55, { reserve: false, mode: 'source-over', amt: 8, seed: i, edge: false }); return { c }; }
function parquePaint() {
  PKX.sky = paintParkSky(); PKX.path = matGravel(1200, 200, { seed: 71 });
  /* césped delante (calvas junto al camino, arriba de la textura), la orilla (barro y piedras arriba, donde empieza el agua; calvas
     junto al camino, abajo) y la orilla de enfrente (el agua abajo) */
  PKX.grass = parqCespedPaint(1200, 300, { seed: 81, bareY: [0, 90], bare: 7 }); PKX.bank = parqCespedPaint(1200, 140, { seed: 82, c: [100, 140, 70], shore: { h: 26, top: true }, bareY: [100, 140], bare: 6, path: [96, 70] }); PKX.far = parqCespedPaint(2000, 200, { seed: 83, c: [110, 150, 76], shore: { h: 22, top: false }, bare: 5 });
  PKX.willows = [paintWillow(11), paintWillow(12), paintWillow(13)]; PKX.trees = [paintParkTree(21), paintParkTree(22, { autumn: true }), paintParkTree(23), paintParkTree(24, { w: 900 })];
  PKX.canopy = [paintCanopy(31), paintCanopy(32)]; PKX.fg = [paintPlantsFG(41), paintPlantsFG(42), paintPlantsFG(43)]; PKX.bench = paintBench(); PKX.lamp = paintLampPark();
  PKX.liston = parqListonPaint(); PKX.juncos = [parqJuncoPaint(51), parqJuncoPaint(52), parqJuncoPaint(53)]; PKX.zocalo = texShade(matAshlar(PK.GH.x1 - PK.GH.x0, 60, { seed: 123, c: [186, 176, 158], bw: 90, bh: 29, d: .7 }), [70, 90, 80], .12);
  PKX.gh = paintGreenhouseWall(); PKX.ghCan = paintGhCanopy();
}
/* el follaje que se ve a través del techo: copas, frondas de palmera y enredaderas pegadas al vidrio, con huecos
   de cielo que se abren poco a poco hacia arriba (nunca un salto brusco de «hay plantas» a «no hay nada») */
function paintGhCanopy() {
  const w = PK.GH.x1 - PK.GH.x0, h = 640, T = tex(w, h, .35), g = T.g, r = mulberry32(311);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(150,186,170)'); gr.addColorStop(.35, 'rgb(96,142,100)'); gr.addColorStop(1, 'rgb(44,82,50)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = 60 + r() * 300, rr = 60 + r() * 90; g.fillStyle = `rgba(206,226,224,${.25 + r() * .3})`; g.beginPath(); g.ellipse(x, y * .7, rr, rr * .5, 0, 0, TAU); g.fill(); }   // claros de cielo, suaves
  for (let i = 0; i < 260; i++) { const x = r() * w, y = 80 + Math.pow(r(), .7) * (h - 60), rr = 30 + r() * 70, c = pick3(r, [[40, 84, 46], [58, 108, 58], [76, 128, 64], [34, 70, 40], [92, 140, 72]]); g.fillStyle = cssc(c, .9); for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + (r() - .5) * rr, y + (r() - .5) * rr * .6, rr * (.4 + r() * .4), rr * (.25 + r() * .25), r() * 3, 0, TAU); g.fill(); } }   // copas
  for (let i = 0; i < 46; i++) { const x = r() * w, y = h - r() * 260, c = pick3(r, [[38, 80, 44], [52, 100, 52]]); for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * .34, L = 120 + r() * 120, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L; g.strokeStyle = cssc(c, .9); g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + ex) / 2, ey - 30, ex, ey); g.stroke(); for (let q = 1; q < 10; q++) { const u = q / 10, px = lerp(x, ex, u), py = lerp(y, ey, u) - Math.sin(u * PI) * 30; g.lineWidth = 2.5; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a + 1.2) * 22, py + Math.sin(a + 1.2) * 22); g.moveTo(px, py); g.lineTo(px + Math.cos(a - 1.2) * 22, py + Math.sin(a - 1.2) * 22); g.stroke(); } } }   // frondas
  for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * h, s = 18 + r() * 34; g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = cssc(pick3(r, [[30, 70, 36], [46, 96, 46], [64, 116, 52]]), .95); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .7, s, 0); g.quadraticCurveTo(0, s * .7, -s, 0); g.fill(); g.restore(); }   // hojas pegadas al vidrio
  return T; }
/* testeros y laterales de vidrio: el arco cerrado (con plantas detrás) para que la estructura no quede hueca */
function ghFace(x, pts, t, seed) {
  const P = poly3(pts.map(([y, z]) => [x, y, z])); if (!P) return; const yTop = Math.min(...pts.map(p => p[0])), zs = pts.map(p => p[1]), z0 = Math.min(...zs), z1 = Math.max(...zs);
  ctx.save(); ctx.clip(P); const a = PJ(x, yTop, z0), b = PJ(x, 0, z0), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgb(150,184,170)'); gr.addColorStop(.4, 'rgb(84,130,90)'); gr.addColorStop(1, 'rgb(40,74,46)'); ctx.fillStyle = gr; ctx.fill(P);
  for (let i = 0; i < 40; i++) { const y = lerp(yTop * .95, -40, hsh(i, seed)), z = lerp(z0, z1, hsh(i, seed + 1)), c = PJ(x, y, z), rr = (30 + hsh(i, seed + 2) * 60) * PS(z); ctx.fillStyle = `rgba(${40 + hsh(i, 3) * 40 | 0},${84 + hsh(i, 4) * 50 | 0},${44 + hsh(i, 5) * 24 | 0},.85)`; ctx.beginPath(); ctx.ellipse(c[0], c[1], rr, rr * .6, hsh(i, 6) * 3, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(214,230,236,.18)'; ctx.fill(P);
  ctx.strokeStyle = 'rgb(36,48,46)'; for (let z = z0; z <= z1; z += 60) { const p = PJ(x, 0, z), q = PJ(x, yTop - 40, z); ctx.lineWidth = Math.max(.6, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  for (let y = -66; y > yTop; y -= 66) { const p = PJ(x, y, z0), q = PJ(x, y, z1); ctx.lineWidth = Math.max(.6, 1.6 * PS(z0)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  ctx.restore(); ctx.strokeStyle = 'rgb(36,48,46)'; ctx.lineWidth = Math.max(1, 4 * PS(z0)); ctx.stroke(P);
}
function ghEnds(t) {
  const GH = PK.GH, z0 = GH.z, arch = (yb, R, a0, a1, n = 10) => { const o = []; for (let k = 0; k <= n; k++) { const a = lerp(a0, a1, k / n); o.push([yb - R * Math.sin(a), z0 + R * (1 - Math.cos(a)) * 1.4]); } return o; };
  const lo = arch(-GH.h, 520, 0, 1.25), zb = lo[lo.length - 1][1], end = [[0, z0]].concat(lo, [[lo[lo.length - 1][0], zb], [0, zb]]);
  ghFace(GH.x0, end, t, 11); ghFace(GH.x1, end, t, 21);
  const hi = arch(-GH.ch, 380, 0, 1.25), zp = hi[hi.length - 1][1], aMeet = Math.acos(1 - (zp - z0) / (1.4 * 520)), side = [[-GH.h, z0]].concat(hi, [[-GH.h - 520 * Math.sin(aMeet), zp]], arch(-GH.h, 520, aMeet, 0, 8));
  ghFace(GH.cx0, side, t, 31); ghFace(GH.cx1, side, t, 41);
}
/* la bóveda curva: filas de paneles en 3D que se van hacia atrás */
function ghRoof(t, x0, x1, yb, z0, R, o = {}) {
  const PW = 120, rows = 8;
  for (let i = 0; i < rows; i++) { const a0 = i / rows * 1.25, a1 = (i + 1) / rows * 1.25, Y = a => yb - R * Math.sin(a), Z = a => z0 + R * (1 - Math.cos(a)) * 1.4;
    for (let x = x0; x < x1; x += PW) { const q = [[x, Y(a1), Z(a1)], [x + PW, Y(a1), Z(a1)], [x + PW, Y(a0), Z(a0)], [x, Y(a0), Z(a0)]], P = poly3(q); if (!P) continue;
      const h = hsh(x * .01, i), ty = h < .14 ? 1 : h < .3 ? 2 : 0, sky = mixc([190, 214, 232], [250, 244, 226], i / rows);
      if (o.T) { const u0 = (x - o.ux0) / (o.ux1 - o.ux0), u1 = (x + PW - o.ux0) / (o.ux1 - o.ux0), v = k => 1 - (k / rows) * (o.vk ?? 1); texStrip(o.T, u0, u1, v(i + 1), v(i), PJ(x, Y(a1), Z(a1)), PJ(x + PW, Y(a1), Z(a1)), PJ(x, Y(a0), Z(a0)), .8);
        ctx.fillStyle = cssc(ty === 1 ? shc(sky, .12) : ty === 2 ? [244, 248, 246] : sky, ty === 2 ? .45 : ty === 1 ? .22 : .14); ctx.fill(P); }
      else { ctx.fillStyle = cssc(ty === 1 ? shc(sky, .12) : ty === 2 ? mixc(sky, [240, 244, 240], .5) : mixc(sky, [120, 160, 120], .35), .92); ctx.fill(P); }
      const glint = Math.max(0, Math.sin((x - CAM.x) * .004 + i * .7 - t * .6)); if (glint > .92) { ctx.fillStyle = `rgba(255,255,240,${(glint - .92) * 8})`; ctx.fill(P); }
      ctx.strokeStyle = 'rgb(36,48,46)'; ctx.lineWidth = Math.max(.6, 2.4 * PS(Z(a0))); ctx.stroke(P); } }
}
