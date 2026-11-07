/* =====================================================================
   ESCENA 2a · LA CALLE ALMAGRE (07:35): travelling lateral rápido con cuatro planos de profundidad
   1 · primer plano fuera de foco en el bordillo (z ≈ 320): parquímetros, bocas de incendio, postes con cables
   2 · Teo corriendo por la acera de concreto agrietada (z = 560), charcos que reflejan el cielo y las fachadas
   2b · la calzada (z 760…1180) con taxis, coches, furgonetas de reparto y el autobús; alcantarillas que humean;
        la acera de enfrente con vecinos que caminan
   3 · fachadas de ladrillo con escaleras de incendio que humean por las calderas de la mañana (z = 1400)
   4 · la ciudad lejana en la neblina fría (z = 9000)
   Tonos fríos cian y gris; al final, la fachada cálida de Molienda Reserva.
   Pasada de calidad (nov. 2026): la acera (1:1, losas desgastadas, chicles, hierba en las juntas, el camino gastado de Teo, el bordillo de
   piedra), la calzada (parches, grietas selladas, rodadas, la línea central gastada, cunetas con sumideros), el bordillo de enfrente con
   volumen, el mobiliario del primer plano con volumen y sombra de contacto (parquímetros, bocas de incendio, papeleras, postes), las
   alcantarillas con marco, dibujo y vapor con cuerpo, farolas de hierro (farola3D) en las dos aceras y lo que el barrio deja en la acera.
   drawCalle(t, o): o.items(put, t) · o.teoX(t) · o.refl() y o.facadesMirror() (dentro de los charcos) · o.behind(t) · o.facades(t) ·
     o.floorFx(t) · o.fx(t) · o.gust(t) · o.night (0…1, nuevo: enciende las farolas con su cono y su charco; por defecto 0).
   ===================================================================== */
const CA = { ZF: 1400, ZT: 560, ZC: 300, R0: 760, R1: 1180, LA: 900, LB: 1060, END: 9640, X0: -1600, X1: 11600 };
const CAX = {};
const COOL = [132, 150, 172];
/* ---------- un edificio (sprite en cm, base en y = 0) ---------- */
function paintBuilding(seed, w, h, o = {}) {
  const r = mulberry32(seed), S = spr([-10, -h - 60, w + 10, 2], o.d ?? .9), g = S.g, kind = o.kind ?? (r() < .65 ? 'brick' : 'stucco');
  const wall = kind === 'brick' ? pick3(r, [[150, 76, 60], [128, 70, 58], [170, 96, 72], [118, 64, 56]]) : pick3(r, [[196, 184, 160], [170, 176, 168], [186, 160, 138]]);
  g.fillStyle = cssc(wall); g.fillRect(0, -h, w, h);
  S.wins = []; S.wall = wall;   // huecos de ventana (para 22_interiores.js)
  if (kind === 'brick') { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(CAX.brickTile.c, 'repeat'); g.translate(r() * 100, r() * 100); g.fillRect(-200, -h - 200, w + 400, h + 400); g.restore(); g.save(); g.globalAlpha = .45; g.fillStyle = cssc(wall); g.fillRect(0, -h, w, h); g.restore(); }
  else wcWash(g, rectP(0, -h, w, h), wall, .6, { reserve: false, amt: 2, seed, edge: false, step: 40, bloom: shc(wall, -.15) });
  /* cornisa, impostas por piso */
  const FL = 300, nf = Math.floor((h - 360) / FL);
  g.fillStyle = cssc(shc(wall, -.3)); g.fillRect(-6, -h - 14, w + 12, 18); g.fillStyle = cssc(shc(wall, .15)); g.fillRect(-6, -h - 18, w + 12, 5);
  for (let f = 0; f <= nf; f++) { g.fillStyle = cssc(shc(wall, -.18), .7); g.fillRect(0, -360 - f * FL, w, 6); }
  /* ventanas */
  const cols = Math.max(2, Math.floor(w / 190)), gap = w / cols;
  for (let f = 0; f < nf; f++) for (let c = 0; c < cols; c++) {
    const wx = gap * (c + .5) - 45, wy = -360 - f * FL - 220, lit = r() < .3, glass = lit ? [255, 214, 150] : [90, 110, 130];
    g.fillStyle = cssc(shc(wall, .22)); g.fillRect(wx - 8, wy - 10, 106, 10); g.fillRect(wx - 8, wy + 160, 106, 8);   // dintel y alféizar
    const gr = g.createLinearGradient(0, wy, 0, wy + 160); gr.addColorStop(0, cssc(shc(glass, .2))); gr.addColorStop(1, cssc(shc(glass, -.25))); g.fillStyle = gr; g.fillRect(wx, wy, 90, 160);
    if (!lit) { g.fillStyle = 'rgba(200,220,236,.35)'; g.beginPath(); g.moveTo(wx + 8, wy + 150); g.lineTo(wx + 50, wy + 8); g.lineTo(wx + 70, wy + 8); g.lineTo(wx + 28, wy + 150); g.fill(); }
    if (r() < .4) { g.fillStyle = cssc(pick3(r, [[200, 120, 120], [220, 210, 180], [120, 150, 170], [180, 160, 200]]), .8); g.fillRect(wx + (r() < .5 ? 0 : 55), wy, 35, 150); }   // cortinas
    g.strokeStyle = 'rgba(240,236,226,.9)'; g.lineWidth = 4; g.strokeRect(wx, wy, 90, 160); g.beginPath(); g.moveTo(wx, wy + 80); g.lineTo(wx + 90, wy + 80); g.stroke();
    S.wins.push([wx, wy, 90, 160]); if (o.holes) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(wx + 2, wy + 2, 86, 156); g.restore(); }   // o.holes: hueco troquelado para ver el interior
    if (r() < .18) { g.fillStyle = 'rgb(200,200,196)'; g.fillRect(wx + 15, wy + 95, 60, 40); g.fillStyle = 'rgba(80,80,86,.6)'; for (let k = 0; k < 6; k++) g.fillRect(wx + 18, wy + 100 + k * 6, 54, 2); }   // aire acondicionado
    if (r() < .3) { g.fillStyle = 'rgb(120,74,50)'; g.fillRect(wx - 4, wy + 160, 98, 12); for (let k = 0; k < 7; k++) { g.fillStyle = cssc(pick3(r, [[200, 60, 50], [90, 140, 70], [240, 180, 60]])); g.beginPath(); g.arc(wx + 6 + k * 13, wy + 156, 7, 0, TAU); g.fill(); } }
  }
  /* planta baja: tienda (lavandería, colmado, cortina metálica) o portal con escalinata */
  const shop = o.shop ?? ['laundry', 'bodega', 'shutter', 'door'][(r() * 4) | 0], sx = 30, sw = w - 60;
  g.fillStyle = cssc(shc(wall, -.35)); g.fillRect(0, -360, w, 360);
  if (shop === 'laundry') { g.fillStyle = 'rgb(214,226,232)'; g.fillRect(sx, -290, sw, 230); for (let k = 0; k < Math.floor(sw / 90); k++) { const cx = sx + 50 + k * 90, cy = -150; g.fillStyle = 'rgb(236,240,240)'; g.fillRect(cx - 38, cy - 50, 76, 100); g.fillStyle = 'rgb(70,90,110)'; g.beginPath(); g.arc(cx, cy, 28, 0, TAU); g.fill(); g.fillStyle = cssc(pick3(r, [[220, 80, 80], [80, 120, 200], [240, 220, 120]]), .8); g.beginPath(); g.arc(cx - 4, cy + 6, 18, 0, TAU); g.fill(); g.strokeStyle = 'rgb(180,186,190)'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 30, 0, TAU); g.stroke(); } g.fillStyle = 'rgb(40,110,160)'; g.fillRect(sx - 10, -350, sw + 20, 50); }
  else if (shop === 'bodega') { g.fillStyle = 'rgb(236,214,160)'; g.fillRect(sx, -290, sw, 230); for (let k = 0; k < 12; k++) { g.fillStyle = cssc(pick3(r, [[200, 60, 50], [230, 160, 40], [110, 160, 70], [240, 220, 120]])); g.fillRect(sx + 10 + r() * (sw - 40), -150 + r() * 60, 26, 26); } for (let k = 0; k < 5; k++) { const bx = sx + 20 + k * (sw - 40) / 5; g.fillStyle = 'rgb(140,100,60)'; g.fillRect(bx, -60, 70, 40); for (let q = 0; q < 6; q++) { g.fillStyle = cssc(pick3(r, [[220, 60, 50], [240, 170, 40], [120, 170, 60]])); g.beginPath(); g.arc(bx + 10 + q * 10, -64, 7, 0, TAU); g.fill(); } } g.fillStyle = 'rgb(46,96,70)'; g.fillRect(sx - 10, -350, sw + 20, 50); }
  else if (shop === 'shutter') { g.fillStyle = 'rgb(150,154,160)'; g.fillRect(sx, -300, sw, 300); for (let y = -300; y < 0; y += 9) { g.fillStyle = 'rgba(60,64,70,.5)'; g.fillRect(sx, y, sw, 2); } g.lineWidth = 9; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.strokeStyle = cssc(pick3(r, [[220, 70, 120], [70, 180, 200], [240, 200, 60]]), .85); g.beginPath(); const x0 = sx + 40 + r() * (sw - 200); g.moveTo(x0, -120 - r() * 60); g.bezierCurveTo(x0 + 60, -260, x0 + 100, -40, x0 + 170, -180); g.stroke(); } }
  else { g.fillStyle = 'rgb(70,46,36)'; g.fillRect(w / 2 - 55, -280, 110, 250); g.fillStyle = 'rgba(255,214,150,.5)'; g.fillRect(w / 2 - 45, -270, 90, 50); for (let k = 0; k < 3; k++) { g.fillStyle = cssc(shc(wall, .1 - k * .05)); g.fillRect(w / 2 - 90 - k * 12, -30 + k * 10, 180 + k * 24, 12); } }
  /* escalera de incendios: plataformas, barandillas, escaleras en zigzag, escalera colgante */
  if (o.escape !== false && nf >= 2) {
    const ex = w * (.15 + r() * .2), ew = Math.min(w * .6, 420), iron = 'rgb(34,32,36)';
    g.strokeStyle = iron; g.fillStyle = iron;
    for (let f = 0; f < nf; f++) { const py = -360 - f * FL - 40;
      g.fillRect(ex, py, ew, 7); for (let x = ex; x <= ex + ew; x += 14) g.fillRect(x, py, 2, 6);
      g.lineWidth = 3; g.beginPath(); g.moveTo(ex, py - 90); g.lineTo(ex + ew, py - 90); g.moveTo(ex, py - 45); g.lineTo(ex + ew, py - 45); g.stroke();
      g.lineWidth = 1.6; for (let x = ex; x <= ex + ew; x += 16) { g.beginPath(); g.moveTo(x, py); g.lineTo(x, py - 90); g.stroke(); }
      if (f < nf - 1) { const lx0 = f % 2 ? ex + ew - 40 : ex + 40, lx1 = f % 2 ? ex + 60 : ex + ew - 60; g.lineWidth = 3; g.beginPath(); g.moveTo(lx0, py); g.lineTo(lx1, py - FL); g.moveTo(lx0 + 22, py); g.lineTo(lx1 + 22, py - FL); g.stroke(); g.lineWidth = 2; for (let k = 1; k < 14; k++) { const u = k / 14; g.beginPath(); g.moveTo(lerp(lx0, lx1, u), lerp(py, py - FL, u)); g.lineTo(lerp(lx0, lx1, u) + 22, lerp(py, py - FL, u)); g.stroke(); } } }
    g.lineWidth = 3; const dl = ex + ew - 50; g.beginPath(); g.moveTo(dl, -400); g.lineTo(dl, -250); g.moveTo(dl + 26, -400); g.lineTo(dl + 26, -250); g.stroke(); for (let y = -400; y < -250; y += 14) { g.beginPath(); g.moveTo(dl, y); g.lineTo(dl + 26, y); g.stroke(); }
    S.escape = { x: ex, w: ew };
  }
  /* bajantes y manchas de humedad */
  g.fillStyle = 'rgba(60,60,66,.8)'; g.fillRect(w - 18, -h, 8, h);
  g.globalCompositeOperation = 'multiply'; for (let k = 0; k < 5; k++) { const x = r() * w, ll = 100 + r() * 300, sg = g.createLinearGradient(0, -h, 0, -h + ll); sg.addColorStop(0, 'rgba(70,64,70,.35)'); sg.addColorStop(1, 'rgba(70,64,70,0)'); g.fillStyle = sg; g.fillRect(x, -h, 20 + r() * 40, ll); } g.globalCompositeOperation = 'source-over';
  wcTex(g, S.c.width, S.c.height, .3, .25);
  S.w = w; S.h = h; S.vents = [[w * (.2 + r() * .6), -h - 20], [S.escape ? S.escape.x + 30 : w * .3, -400 - FL * (r() * 2 | 0)], [w * (.55 + r() * .3), -360 - FL - 60]];
  return S;
}
/* ---------- la fachada de Molienda Reserva (cálida, al final de la calle) ---------- */
function paintMoliendaFront() {
  const w = 900, h = 1150, S = spr([-20, -h - 80, w + 20, 2], .9), g = S.g;
  g.fillStyle = 'rgb(46,40,40)'; g.fillRect(0, -h, w, h);
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(CAX.brickTile.c, 'repeat'); g.fillRect(0, -h, w, h); g.restore();
  for (let f = 0; f < 2; f++) for (let c = 0; c < 4; c++) { const wx = 40 + c * 220, wy = -520 - f * 300 - 160; g.fillStyle = 'rgba(255,200,140,.6)'; g.fillRect(wx, wy, 120, 170); g.strokeStyle = 'rgb(30,28,30)'; g.lineWidth = 6; g.strokeRect(wx, wy, 120, 170); }
  /* escaparate: interior ámbar, siluetas, bombillas Edison */
  const gx = 30, gw = w - 60, gy = -380, gh = 340;
  const amb = g.createLinearGradient(0, gy, 0, gy + gh); amb.addColorStop(0, 'rgb(255,190,110)'); amb.addColorStop(1, 'rgb(150,80,40)'); g.fillStyle = amb; g.fillRect(gx, gy, gw, gh);
  for (let k = 0; k < 9; k++) { const bx = gx + 40 + k * (gw - 80) / 8; g.strokeStyle = 'rgba(40,30,20,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, gy); g.lineTo(bx, gy + 60 + (k % 3) * 18); g.stroke(); const rg = g.createRadialGradient(bx, gy + 66 + (k % 3) * 18, 1, bx, gy + 66 + (k % 3) * 18, 40); rg.addColorStop(0, 'rgba(255,240,200,1)'); rg.addColorStop(.2, 'rgba(255,200,120,.6)'); rg.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = rg; g.fillRect(bx - 40, gy + 26 + (k % 3) * 18, 80, 80); }
  for (let k = 0; k < 5; k++) { const px = gx + 120 + k * 150, ph = 120 + (k % 2) * 30; g.fillStyle = 'rgba(70,36,24,.65)'; g.beginPath(); g.ellipse(px, gy + gh - ph, 26, 30, 0, 0, TAU); g.fill(); g.fillRect(px - 40, gy + gh - ph + 24, 80, ph - 24); }
  g.fillStyle = 'rgba(110,60,40,.8)'; g.fillRect(gx, gy + gh - 90, gw, 14);
  g.strokeStyle = 'rgb(24,22,24)'; g.lineWidth = 10; g.strokeRect(gx, gy, gw, gh); for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(gx + k * gw / 4, gy); g.lineTo(gx + k * gw / 4, gy + gh); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(gx + 20, gy + gh); g.lineTo(gx + 160, gy); g.lineTo(gx + 230, gy); g.lineTo(gx + 90, gy + gh); g.fill();
  /* toldo y letrero */
  for (let k = 0; k < 18; k++) { const x0 = -10 + k * (w + 20) / 18; g.fillStyle = k % 2 ? 'rgb(110,36,48)' : 'rgb(90,28,38)'; g.beginPath(); g.moveTo(x0, -470); g.lineTo(x0 + (w + 20) / 18, -470); g.lineTo(x0 + (w + 20) / 18 + 4, -400); g.quadraticCurveTo(x0 + (w + 20) / 36, -388, x0 - 2, -400); g.fill(); }
  g.fillStyle = 'rgb(30,26,26)'; g.fillRect(w * .2, -600, w * .6, 110);
  marcaLogo(g, 'molienda', w * .2 + 30, -585, 80, { dark: true });
  wcTex(g, S.c.width, S.c.height, .25, .2);
  /* la puerta de vidrio con marco de acero negro, tirador y campanilla */
  { const dx = 620, dw = 120; g.fillStyle = 'rgb(22,20,22)'; g.fillRect(dx - 8, -340, dw + 16, 340); const dg = g.createLinearGradient(0, -330, 0, 0); dg.addColorStop(0, 'rgb(255,196,120)'); dg.addColorStop(1, 'rgb(170,96,50)'); g.fillStyle = dg; g.fillRect(dx, -330, dw, 322);
    g.fillStyle = 'rgba(70,36,24,.7)'; g.beginPath(); g.ellipse(dx + 70, -180, 22, 26, 0, 0, TAU); g.fill(); g.fillRect(dx + 44, -158, 52, 150);   // alguien dentro, en la barra
    g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(dx + 10, -8); g.lineTo(dx + 60, -330); g.lineTo(dx + 84, -330); g.lineTo(dx + 34, -8); g.fill();
    g.fillStyle = 'rgb(190,170,120)'; g.fillRect(dx + 14, -200, 6, 90); g.fillStyle = 'rgb(240,232,214)'; g.fillRect(dx + 34, -120, 54, 18); g.fillStyle = 'rgb(40,30,26)'; g.font = '700 11px "Space Mono", monospace'; g.fillText('ABIERTO', dx + 37, -107);
    g.fillStyle = 'rgb(200,170,90)'; g.beginPath(); g.arc(dx + dw - 10, -326, 7, 0, PI); g.fill(); g.fillStyle = 'rgb(60,56,52)'; g.fillRect(dx - 14, -2, dw + 28, 8); }   // campanilla y umbral
  S.door = { x: 620, w: 120 };
  return S;
}
/* ---------- vehículos (de perfil, mirando a la izquierda; las ruedas se dibujan vivas) ---------- */
function paintVehicle(kind, col, seed, brand, right) {   /* right: mira a la derecha (la carrocería se refleja; los rótulos no) */
  const L = kind === 'bus' ? 1100 : kind === 'van' ? 520 : 450, Ht = kind === 'bus' ? 300 : kind === 'van' ? 220 : 150, S = spr([-10, -Ht - 30, L + 10, 4], 1.4), g = S.g, r = mulberry32(seed), c = col;
  if (right) { g.translate(L, 0); g.scale(-1, 1); }
  const unflip = (cx, f) => { g.save(); if (right) { g.translate(cx, 0); g.scale(-1, 1); g.translate(-cx, 0); } f(); g.restore(); };
  const body = g.createLinearGradient(0, -Ht, 0, -20); body.addColorStop(0, cssc(shc(c, .25))); body.addColorStop(.45, cssc(c)); body.addColorStop(1, cssc(shc(c, -.3)));
  g.fillStyle = body; g.beginPath();
  if (kind === 'sedan' || kind === 'taxi') { g.moveTo(6, -36); g.lineTo(4, -78); g.quadraticCurveTo(8, -94, 40, -98); g.lineTo(130, -102); g.quadraticCurveTo(160, -104, 190, -146); g.quadraticCurveTo(205, -152, 300, -150); g.quadraticCurveTo(345, -146, 380, -104); g.lineTo(440, -98); g.quadraticCurveTo(452, -92, 450, -60); g.lineTo(446, -36); g.closePath(); }
  else if (kind === 'van') { g.moveTo(6, -36); g.lineTo(4, -90); g.quadraticCurveTo(10, -104, 50, -112); g.lineTo(110, -200); g.quadraticCurveTo(120, -214, 150, -214); g.lineTo(510, -214); g.quadraticCurveTo(520, -212, 520, -196); g.lineTo(518, -36); g.closePath(); }
  else { g.moveTo(4, -40); g.lineTo(2, -270); g.quadraticCurveTo(4, -296, 40, -298); g.lineTo(1080, -298); g.quadraticCurveTo(1098, -296, 1098, -276); g.lineTo(1096, -40); g.closePath(); }
  g.fill(); g.strokeStyle = 'rgba(20,20,26,.8)'; g.lineWidth = 2.5; g.stroke();
  const glass = (pts) => { const gg = g.createLinearGradient(0, -300, 0, -90); gg.addColorStop(0, 'rgb(170,196,214)'); gg.addColorStop(.6, 'rgb(90,110,130)'); gg.addColorStop(1, 'rgb(60,70,86)'); g.fillStyle = gg; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(pts[0][0] + 20, pts[0][1]); g.lineTo(pts[1][0] + 10, pts[1][1]); g.lineTo(pts[1][0] + 30, pts[1][1]); g.lineTo(pts[0][0] + 40, pts[0][1]); g.fill(); };
  if (kind === 'sedan' || kind === 'taxi') { glass([[150, -104], [196, -142], [262, -144], [262, -104]]); glass([[272, -104], [272, -144], [300, -144], [356, -104]]); g.fillStyle = cssc(shc(c, -.4)); g.fillRect(262, -146, 10, 44);
    g.strokeStyle = 'rgba(20,20,26,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(268, -100); g.lineTo(268, -40); g.moveTo(150, -100); g.lineTo(150, -44); g.moveTo(376, -100); g.lineTo(380, -44); g.stroke(); g.fillStyle = 'rgba(30,30,34,.8)'; g.fillRect(212, -86, 20, 4); g.fillRect(320, -86, 20, 4); g.fillRect(138, -116, 14, 10); }
  else if (kind === 'van') { glass([[60, -110], [114, -196], [150, -200], [150, -110]]); g.fillStyle = cssc(shc(c, -.15)); g.fillRect(170, -196, 330, 140); g.strokeStyle = 'rgba(20,20,26,.4)'; g.lineWidth = 1.5; g.strokeRect(170, -196, 330, 140); }
  else { for (let k = 0; k < 8; k++) glass([[60 + k * 125, -190], [60 + k * 125, -270], [170 + k * 125, -270], [170 + k * 125, -190]]); g.fillStyle = 'rgb(30,30,34)'; g.fillRect(10, -270, 40, 230); g.fillStyle = cssc(shc(c, -.25)); g.fillRect(60, -170, 1000, 110); }
  if (kind === 'taxi') { g.fillStyle = 'rgb(30,30,34)'; for (let k = 0; k < 24; k++) if (k % 2) g.fillRect(40 + k * 16, -76, 16, 8); else g.fillRect(40 + k * 16, -68, 16, 8); g.fillStyle = 'rgb(250,246,230)'; g.fillRect(222, -166, 64, 16); unflip(254, () => { g.fillStyle = 'rgb(30,30,34)'; g.font = '700 14px "Josefin Sans", sans-serif'; g.fillText('TAXI', 234, -153); }); unflip(205, () => { g.font = '700 10px "Josefin Sans", sans-serif'; g.fillStyle = 'rgb(30,30,34)'; g.fillText('ALMAGRE · 24 h', 160, -50); }); }
  if (brand) { const bx = kind === 'bus' ? 120 : 196, by = kind === 'bus' ? -158 : -184, bh = kind === 'bus' ? 80 : 100; const pw = kind === 'bus' ? 860 : 290; g.fillStyle = 'rgba(250,248,240,.95)'; g.fillRect(bx - 10, by - 6, pw, bh + 12); unflip(bx - 10 + pw / 2, () => marcaLogo(g, brand, bx, by, bh)); }
  g.fillStyle = 'rgb(250,240,200)'; g.fillRect(4, kind === 'bus' ? -110 : -84, 10, 14); g.fillStyle = 'rgb(200,40,36)'; g.fillRect(L - 10, kind === 'bus' ? -110 : -84, 8, 16);   // faro y piloto
  g.fillStyle = 'rgb(40,40,46)'; g.fillRect(0, -42, L, 10);   // parachoques/estribo
  const wr = kind === 'bus' ? 46 : 34, wx = kind === 'bus' ? [170, 900] : kind === 'van' ? [92, 420] : [86, 366];
  for (const x of wx) { g.fillStyle = 'rgb(24,24,28)'; g.beginPath(); g.arc(x, -wr, wr + 8, PI, TAU); g.fill(); }   // pasos de rueda
  wcTex(g, S.c.width, S.c.height, .15, .15);
  S.L = L; S.wr = wr; S.wx = right ? wx.map(x => L - x) : wx; return S;
}
const LANES = [
  { z: CA.LA, dir: 1, cars: [['sedan', [176, 46, 40], 0, 1180], ['taxi', [246, 196, 40], 1500, 1260], ['van', [236, 230, 218], 3100, 1000, 'molienda'], ['sedan', [170, 176, 184], 4600, 1150]] },
  { z: CA.LB, dir: -1, cars: [['bus', [60, 110, 150], 400, 820, 'kronotek'], ['taxi', [246, 196, 40], 2300, 1150], ['sedan', [52, 70, 104], 3500, 1080], ['van', [214, 220, 226], 4900, 960, 'nimbo']] },
];
function vehiclesPaint() { let k = 0; for (const Ln of LANES) for (const C of Ln.cars) C.S = paintVehicle(C[0], C[1], 600 + k++, C[4], Ln.dir > 0); for (const Ln of LANES) for (const C of Ln.cars) texShadeKeep(C.S, COOL, .22); }
const WRAP = 7200;
function vehicleAt(Ln, C, t) { const w0 = CAM.x - 3200, raw = C[2] + Ln.dir * C[3] * (t - 61.5); return { x: w0 + ((raw - w0) % WRAP + WRAP) % WRAP, z: Ln.z }; }
function vehicleDraw(Ln, C, t) {
  const S = C.S, P = vehicleAt(Ln, C, t), x0 = P.x - S.L / 2, flip = Ln.dir > 0, bob = Math.sin(t * 9 + C[2]) * .8;
  const sh = poly3([[P.x - S.L / 2, 14.5, P.z - 20], [P.x + S.L / 2, 14.5, P.z - 20], [P.x + S.L / 2 + 30, 14.5, P.z + 50], [P.x - S.L / 2 + 30, 14.5, P.z + 50]]); if (sh) { ctx.fillStyle = 'rgba(30,32,40,.4)'; ctx.fill(sh); }
  bill(S, x0, 15 + bob, P.z);
  const s = PS(P.z), rot = -Ln.dir * (t * C[3] / S.wr);
  for (const wx of S.wx) { const cxw = x0 + wx, c = PJ(cxw, 15 - S.wr, P.z), R_ = S.wr * s; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,154,162)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_ * .55, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,84,92)'; ctx.lineWidth = Math.max(1, R_ * .12); for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R_ * .5, c[1] + Math.sin(a) * R_ * .5); ctx.stroke(); } }
  /* estela de velocidad tenue detrás */
  ctx.strokeStyle = 'rgba(220,226,232,.25)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 3; k++) { const yy = -40 - k * 30, a = PJ(flip ? x0 : x0 + S.L, yy, P.z), b = PJ(flip ? x0 - 160 : x0 + S.L + 160, yy, P.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
}
/* ---------- alcantarillas (el único vapor de la calle) ---------- */
const MANHOLES = [{ x: 2300, z: 930, y: 14.5 }, { x: 7600, z: 1080, y: 14.5 }, { x: 6000, z: 590, y: -.4, walk: true }];
function manholeDraw(M) { const P = poly3(ellP(M.x, M.z, 38, 30, 22).map(([x, z]) => [x, M.y, z])); if (!P) return; const s = PS(M.z), ring = (rx, rz, dy) => poly3(ellP(M.x, M.z, rx, rz, 22).map(([x, z]) => [x, M.y - dy, z]));
  /* el cerco húmedo y oscuro alrededor (el vapor condensa), el marco de fundición, la tapa con su dibujo y el canto que recibe la luz */
  const H_ = ring(64, 50, 0); if (H_) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,66,70,.28)'; ctx.fill(H_); ctx.restore(); }
  const F = ring(44, 35, .3); if (F) { ctx.fillStyle = 'rgb(38,36,36)'; ctx.fill(F); }
  ctx.fillStyle = 'rgb(56,54,52)'; ctx.fill(P); ctx.strokeStyle = 'rgb(118,114,108)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(P);
  const I = ring(24, 19, .6); if (I) { ctx.strokeStyle = 'rgba(130,126,120,.6)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.stroke(I); }
  ctx.strokeStyle = 'rgba(130,126,120,.7)'; ctx.lineWidth = Math.max(.6, s); for (let k = -2; k <= 2; k++) { const a = PJ(M.x - 26, M.y - .6, M.z + k * 9), b = PJ(M.x + 26, M.y - .6, M.z + k * 9); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, p = PJ(M.x + Math.cos(a) * 12, M.y - .6, M.z + Math.sin(a) * 9.5), q = PJ(M.x + Math.cos(a) * 36, M.y - .6, M.z + Math.sin(a) * 28); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  if (M.z - CAM.z > 14) { const pts = ellP(M.x, M.z, 38, 30, 12, PI * .1, PI * .9).map(([x, z]) => PJ(x, M.y - 1, z)); ctx.strokeStyle = 'rgba(200,196,190,.4)'; ctx.lineWidth = Math.max(.8, 1.4 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  ctx.fillStyle = 'rgba(150,146,140,.6)'; for (const dx of [-30, 30]) { const p = PJ(M.x + dx, M.y - .8, M.z); ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.8, 2 * s), 0, TAU); ctx.fill(); } }
/* ---------- vecinos: caminan por la acera de enfrente; algunos esperan en la nuestra y miran pasar a Teo ---------- */
const WALKERS = Array.from({ length: 22 }, (_, i) => ({ id: NPCS[i % NPCS.length], x0: -1200 + i * 520 + hsh(i, 1) * 300, z: 1240 + hsh(i, 2) * 110, dir: hsh(i, 3) < .5 ? 1 : -1, v: 80 + hsh(i, 4) * 60 }));
const STANDERS = [{ id: 'carmen', x: 1900, z: 700 }, { id: 'mateo', x: 2050, z: 715 }, { id: 'anselmo', x: 4500, z: 705 }, { id: 'nora', x: 7000, z: 700 }, { id: 'ivan', x: 7150, z: 712 }, { id: 'lucia', x: 8450, z: 705 }];
function npcWalkDraw(N, t) { const x = N.x0 + N.dir * N.v * (t - 61.5); if (Math.abs(x - CAM.x) > 2600) return; const st = Math.floor(t / (.36 - N.v / 1000)) + N.x0; pxDraw(N.id, { legL: st % 2, legR: (st + 1) % 2, blink: (t * .4 + N.x0) % 1 < .05 }, x, Math.abs(Math.sin(t * 8 + N.x0)) * 1.5, N.z, { flip: N.dir < 0 }); }
function npcStandDraw(N, t, teoX) { if (Math.abs(N.x - CAM.x) > 2600) return; const d = teoX - N.x, near = Math.abs(d) < 260; pxShadow(N.id, N.x, N.z, 0, { a: .22 }); pxDraw(N.id, { wide: near, blink: !near && (t * .3 + N.x) % 1 < .05, happy: !near && d < -260 && d > -900 }, N.x, near ? 4 : 0, N.z, { flip: d < 0 }); }
/* ---------- objetos del bordillo (se desenfocan una vez: son el primer plano fuera de foco; el volumen va pintado en el sprite) ---------- */
/* un cilindro vertical pintado (sombreado de lado a lado) para los sprites del mobiliario */
function caleCil(g, x, y, w, h, c, o = {}) { const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, cssc(shc(c, -.38))); gr.addColorStop(.3, cssc(shc(c, o.shine ?? .18))); gr.addColorStop(.55, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.45))); g.fillStyle = gr; g.fillRect(x - w / 2, y, w, h); }
function paintMeter() { const S = spr([-20, -135, 20, 2], 3), g = S.g, c = [72, 76, 84];
  g.fillStyle = 'rgba(40,40,44,.9)'; g.beginPath(); g.ellipse(0, -1, 9, 3, 0, 0, TAU); g.fill(); caleCil(g, 0, -8, 11, 8, [60, 62, 68]);   // placa de anclaje
  caleCil(g, 0, -92, 6, 86, c, { shine: .3 });   // el poste
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(150,96,50,${.25 + hsh(i, 1) * .3})`; g.fillRect(-3 + hsh(i, 2) * 5, -84 + hsh(i, 3) * 70, 1 + hsh(i, 4) * 1.5, 2 + hsh(i, 5) * 6); }   // óxido
  /* la cabeza: caja redondeada con volumen, visor de cristal, bandera roja y el emblema */
  const hg = g.createLinearGradient(-14, 0, 14, 0); hg.addColorStop(0, 'rgb(40,56,72)'); hg.addColorStop(.3, 'rgb(96,120,142)'); hg.addColorStop(.6, 'rgb(70,90,110)'); hg.addColorStop(1, 'rgb(34,46,60)'); g.fillStyle = hg; g.beginPath(); g.ellipse(0, -110, 14, 22, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(-5, -124, 5, 7, -.3, 0, TAU); g.fill();   // brillo del metal
  g.fillStyle = 'rgb(28,34,42)'; g.beginPath(); g.ellipse(0, -114, 10, 11, 0, 0, TAU); g.fill(); const vg = g.createLinearGradient(-8, -124, 8, -104); vg.addColorStop(0, 'rgb(214,230,236)'); vg.addColorStop(.5, 'rgb(150,176,190)'); vg.addColorStop(1, 'rgb(90,110,124)'); g.fillStyle = vg; g.beginPath(); g.ellipse(0, -114, 8.5, 9.5, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-3, -118, 3, 4, -.5, 0, TAU); g.fill();   // reflejo del visor
  g.fillStyle = 'rgb(220,60,40)'; g.fillRect(-4, -117, 8, 3); g.fillStyle = 'rgb(30,30,34)'; g.fillRect(-6, -100, 12, 2.4); g.fillStyle = 'rgb(200,196,180)'; g.fillRect(-4, -100, 8, 1.2);   // bandera y ranura
  g.fillStyle = 'rgb(44,48,54)'; g.fillRect(-2.5, -89, 5, 3);
  marcaLogo(g, 'almagre', -5, -98, 10, { layout: 'emblema' }); return S; }
function paintHydrant() { const S = spr([-26, -80, 26, 2], 3), g = S.g, c = [196, 50, 40];
  g.fillStyle = 'rgba(40,30,30,.8)'; g.beginPath(); g.ellipse(0, -1, 15, 4, 0, 0, TAU); g.fill(); caleCil(g, 0, -9, 26, 9, shc(c, -.25));   // brida de la base
  caleCil(g, 0, -56, 24, 48, c, { shine: .24 });   // el cuerpo
  g.fillStyle = cssc(shc(c, -.3)); g.fillRect(-13, -58, 26, 4); g.fillRect(-13, -14, 26, 3);   // anillos
  const bg = g.createRadialGradient(-4, -70, 1, 0, -66, 14); bg.addColorStop(0, cssc(shc(c, .3))); bg.addColorStop(.6, cssc(c)); bg.addColorStop(1, cssc(shc(c, -.4))); g.fillStyle = bg; g.beginPath(); g.ellipse(0, -62, 12, 9, 0, PI, TAU); g.fill(); g.fillRect(-12, -62, 24, 4);   // casquete
  g.fillStyle = cssc(shc(c, -.1)); g.beginPath(); g.ellipse(0, -71, 4, 3, 0, 0, TAU); g.fill(); g.fillStyle = cssc(shc(c, -.45)); g.beginPath(); g.ellipse(0, -72, 2, 1.4, 0, 0, TAU); g.fill();   // tuerca de arriba
  for (const sx of [-1, 1]) { caleCil(g, sx * 17, -46, 12, 11, shc(c, -.12), { shine: .2 }); g.fillStyle = cssc(shc(c, -.45)); g.beginPath(); g.ellipse(sx * 22.5, -40.5, 2.5, 5.5, 0, 0, TAU); g.fill(); g.fillStyle = cssc(shc(c, .15)); g.beginPath(); g.ellipse(sx * 22.5, -40.5, 1.4, 3.6, 0, 0, TAU); g.fill(); }   // bocas laterales con su tapón
  g.strokeStyle = 'rgba(60,50,48,.85)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-14, -44); g.quadraticCurveTo(-24, -30, -20, -22); g.stroke(); for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(-16 - k * 1.3 - Math.sin(k) * 1.5, -40 + k * 3.2, 1.1, 0, TAU); g.stroke(); }   // la cadena del tapón
  for (let i = 0; i < 10; i++) { g.fillStyle = `rgba(${i % 2 ? '120,118,116' : '150,80,40'},${.3 + hsh(i, 7) * .4})`; g.beginPath(); g.ellipse(-9 + hsh(i, 8) * 18, -50 + hsh(i, 9) * 38, .8 + hsh(i, 10) * 2, .6 + hsh(i, 11) * 1.4, 0, 0, TAU); g.fill(); }   // desconchones y óxido
  g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-8, -52, 3, 40);   // la banda de brillo
  g.fillStyle = 'rgba(60,40,30,.35)'; g.fillRect(-13, -12, 26, 5);   // la mugre del pie
  return S; }
function paintPole() { const S = spr([-60, -760, 60, 2], 1.2), g = S.g, r = mulberry32(19); const wd = g.createLinearGradient(-9, 0, 9, 0); wd.addColorStop(0, 'rgb(62,48,40)'); wd.addColorStop(.3, 'rgb(120,96,74)'); wd.addColorStop(.6, 'rgb(104,82,62)'); wd.addColorStop(1, 'rgb(54,42,36)'); g.fillStyle = wd; g.fillRect(-9, -740, 18, 740);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(${r() < .5 ? '40,30,24' : '150,126,100'},${.12 + r() * .2})`; g.lineWidth = .6 + r(); const x = -8 + r() * 16, y = -r() * 730; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 2, y + 20 + r() * 60); g.stroke(); }   // la veta
  g.fillStyle = 'rgba(30,24,20,.5)'; g.fillRect(-9, -40, 18, 40); g.fillStyle = 'rgba(70,90,60,.35)'; for (let i = 0; i < 20; i++) g.fillRect(-9 + r() * 16, -30 - r() * 60, 2, 1 + r() * 2);   // alquitrán y musgo al pie
  for (let i = 0; i < 3; i++) { const y = -420 - i * 95; g.fillStyle = 'rgb(60,56,52)'; g.fillRect(-10, y, 20, 3); for (let k = 0; k < 7; k++) { g.fillStyle = `rgba(${k % 2 ? '70,70,74' : '40,40,44'},.95)`; g.fillRect(-9 + k * 2.6, y - 1, 1.6, 5); } }   // grapas y chinchetas de carteles viejos
  g.save(); g.translate(0, -300); g.rotate(.06); g.fillStyle = 'rgb(228,220,196)'; g.fillRect(-11, -30, 22, 30); g.fillStyle = 'rgb(90,70,60)'; for (let k = 0; k < 5; k++) g.fillRect(-8, -24 + k * 5, 16 - (k % 2) * 6, 1.2); g.fillStyle = 'rgba(80,60,50,.5)'; g.fillRect(-11, -4, 22, 4); g.restore();   // un anuncio pegado (medio despegado)
  g.fillStyle = 'rgb(50,44,40)'; g.fillRect(-55, -700, 110, 10); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(-55, -700, 110, 2); g.fillStyle = 'rgb(40,36,34)'; g.beginPath(); g.moveTo(-9, -690); g.lineTo(-40, -700); g.lineTo(-9, -700); g.fill(); g.beginPath(); g.moveTo(9, -690); g.lineTo(40, -700); g.lineTo(9, -700); g.fill();   // cruceta con tornapuntas
  for (const x of [-45, -15, 15, 45]) { g.fillStyle = 'rgb(200,204,196)'; g.fillRect(x - 3, -712, 6, 12); g.fillStyle = 'rgb(150,154,148)'; g.fillRect(x - 3.5, -706, 7, 2); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - 2, -711, 1.5, 8); }   // aisladores de porcelana
  const tg = g.createLinearGradient(-20, 0, 20, 0); tg.addColorStop(0, 'rgb(56,60,66)'); tg.addColorStop(.4, 'rgb(104,108,116)'); tg.addColorStop(1, 'rgb(50,54,60)'); g.fillStyle = tg; g.fillRect(-20, -620, 40, 50); g.fillStyle = 'rgb(70,74,80)'; g.fillRect(-22, -624, 44, 5); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-20, -575, 40, 5); for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(20,20,24,.5)'; g.fillRect(-15, -612 + k * 9, 30, 2); } g.fillStyle = 'rgba(150,80,36,.5)'; g.fillRect(-6, -570, 3, 30);   // el transformador con aletas y su reguero de óxido
  return S; }
/* la sombra de contacto redonda, barata: una elipse proyectada con un degradado radial en source-over (sin multiply, que en CPU obliga a
   leer el destino entero en cada relleno). x, z el pie; r el radio en cm; a la fuerza; y la altura del suelo */
function caleSombraPie(x, z, r, a, y = 0) { if (z - CAM.z < 30) return; const c = PJ(x, y - .25, z), s = PS(z), rx = r * s; if (c[0] + rx < -SW / 2 || c[0] - rx > SW / 2) return; const ry = rx * clamp((y - CAM.y) / Math.max(60, z - CAM.z), .12, 1);
  const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rx); g.addColorStop(0, `rgba(28,24,32,${a})`); g.addColorStop(.45, `rgba(28,24,32,${a * .55})`); g.addColorStop(1, 'rgba(28,24,32,0)'); ctx.save(); ctx.fillStyle = g; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); ctx.translate(-c[0], -c[1]); ctx.fillRect(c[0] - rx, c[1] - rx, rx * 2, rx * 2); ctx.restore(); }
/* la papelera de hierro del Ayuntamiento: cesta de pletinas con volumen, aro, poste, y lo que asoma */
function calePapeleraPaint() { const S = spr([-20, -84, 20, 2], 3), g = S.g, c = [50, 78, 58];
  g.fillStyle = 'rgba(30,30,30,.8)'; g.beginPath(); g.ellipse(0, -1, 7, 2.6, 0, 0, TAU); g.fill(); caleCil(g, 0, -36, 4.5, 35, [40, 42, 44], { shine: .3 }); caleCil(g, 0, -7, 9, 7, [40, 42, 44]);
  /* la cesta: pletinas verticales con hueco entre ellas (se ve a través), dos aros y la boca */
  for (let k = 0; k < 7; k++) { const x = -12 + k * 4, d = Math.abs(k - 3) / 3; g.fillStyle = cssc(shc(c, .2 - d * .55)); g.fillRect(x - 1.1, -72, 2.2, 38); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - 1.1, -72, .7, 38); }
  g.fillStyle = cssc(shc(c, -.3)); g.fillRect(-13.5, -54, 27, 2); g.fillStyle = cssc(shc(c, .05)); g.fillRect(-13.5, -73, 27, 2.6); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-13.5, -73, 27, .8);   // aros
  g.fillStyle = cssc(shc(c, -.2)); g.beginPath(); g.ellipse(0, -73, 13.5, 3.8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(26,28,28)'; g.beginPath(); g.ellipse(0, -73, 11.5, 2.8, 0, 0, TAU); g.fill();   // la boca
  g.fillStyle = 'rgb(226,222,210)'; g.beginPath(); g.moveTo(-7, -75); g.lineTo(-2, -82); g.lineTo(5, -78); g.lineTo(3, -73); g.closePath(); g.fill(); g.fillStyle = 'rgb(214,120,60)'; g.beginPath(); g.arc(7, -76, 2.8, 0, TAU); g.fill();   // un papel arrugado y un vaso
  g.fillStyle = 'rgba(150,80,36,.45)'; g.fillRect(4, -54, 1.6, 10);
  return S; }
/* ---------- los suelos de la calle, pintados pieza a pieza y desgastados ----------
   la acera (losas de hormigón con juntas, chicles, grietas con hierba, manchas, colillas y hojas junto al bordillo; la franja de piedra del
   bordillo arriba y, si o.far, la mugre al pie de las fachadas arriba y el bordillo abajo). La textura va 1:1 con el mundo. */
function caleAceraPaint(w, h, o = {}) {
  const T = matConcrete(w, h, { seed: o.seed ?? 31, c: [164, 168, 172], slab: 150, cracks: Math.round(w * h / 16000), d: 1.1 }), g = T.g, r = mulberry32((o.seed ?? 31) + 7), S = 150;
  /* juntas con sombra (las losas se hunden un poco en la junta) y cantos mordidos */
  g.save(); g.globalCompositeOperation = 'multiply'; for (let y = 0; y <= h; y += S) { const gr = g.createLinearGradient(0, y - 5, 0, y + 5); gr.addColorStop(0, 'rgba(60,62,70,0)'); gr.addColorStop(.5, 'rgba(60,62,70,.45)'); gr.addColorStop(1, 'rgba(60,62,70,0)'); g.fillStyle = gr; g.fillRect(0, y - 5, w, 10); } for (let x = 0; x <= w; x += S) { const gr = g.createLinearGradient(x - 5, 0, x + 5, 0); gr.addColorStop(0, 'rgba(60,62,70,0)'); gr.addColorStop(.5, 'rgba(60,62,70,.45)'); gr.addColorStop(1, 'rgba(60,62,70,0)'); g.fillStyle = gr; g.fillRect(x - 5, 0, 10, h); } g.restore();
  for (let y = 0; y <= h; y += S) for (let x = 0; x <= w; x += S) if (r() < .3) { g.fillStyle = 'rgba(96,98,104,.6)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 + r() * 6, y); g.lineTo(x, y + 3 + r() * 6); g.fill(); }
  /* losas con distinto desgaste: alguna repuesta (más clara y lisa), alguna hundida y oscura */
  for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) { const k = r(); if (k < .07) { g.fillStyle = 'rgba(200,202,204,.45)'; g.fillRect(x + 2, y + 2, S - 4, S - 4); } else if (k < .13) { g.fillStyle = 'rgba(70,72,80,.18)'; g.fillRect(x + 2, y + 2, S - 4, S - 4); } }
  /* chicles: manchas negras aplastadas con el cerco claro, y los viejos ya grises */
  for (let i = 0; i < w * h / 11000; i++) { const x = r() * w, y = r() * h, rr = 1.8 + r() * 2.4, old = r() < .5; g.fillStyle = old ? 'rgba(90,92,96,.7)' : 'rgba(30,30,34,.85)'; g.beginPath(); g.ellipse(x, y, rr, rr * .8, r() * 3, 0, TAU); g.fill(); if (!old) { g.strokeStyle = 'rgba(220,222,224,.35)'; g.lineWidth = .5; g.stroke(); } }
  /* hierba en las juntas: matas de briznas en los cruces y a lo largo de alguna junta */
  for (let y = 0; y <= h; y += S) for (let x = 0; x <= w; x += S) if (r() < .32) { const n = 6 + r() * 8, cx = x + (r() - .5) * 20, cy = y + (r() - .5) * 20; for (let k = 0; k < n; k++) { const a = r() * TAU, L = 3 + r() * 7; g.strokeStyle = cssc(pick3(r, [[96, 130, 60], [120, 150, 70], [80, 110, 56], [140, 160, 80]]), .9); g.lineWidth = .8; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + Math.cos(a) * L * .5, cy + Math.sin(a) * L * .5 - 2, cx + Math.cos(a) * L, cy + Math.sin(a) * L); g.stroke(); } }
  for (let i = 0; i < w / 40; i++) { const x = r() * w, y = Math.round(r() * h / S) * S; for (let k = 0; k < 5; k++) { g.strokeStyle = 'rgba(110,140,66,.85)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x + k * 1.5, y); g.lineTo(x + k * 1.5 + (r() - .5) * 3, y - 2 - r() * 4); g.stroke(); } }
  /* manchas de óxido, aceite y agua sucia */
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < w * h / 60000; i++) { const x = r() * w, y = r() * h, rr = 14 + r() * 40, c = pick3(r, ['150,100,60', '70,66,70', '110,104,96']), gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${c},.3)`); gr.addColorStop(.7, `rgba(${c},.12)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  /* colillas, hojas secas y papelitos, más junto al bordillo */
  const curbY = o.far ? h : 0; for (let i = 0; i < w / 6; i++) { const x = r() * w, d = Math.pow(r(), 2.2) * 120, y = o.far ? h - d : d, k = r(); if (k < .5) { g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = 'rgb(236,230,216)'; g.fillRect(-2.2, -.6, 4.4, 1.2); g.fillStyle = 'rgb(214,150,70)'; g.fillRect(.8, -.6, 1.4, 1.2); g.restore(); } else if (k < .85) { g.save(); g.translate(x, y); g.rotate(r() * TAU); const s = 2 + r() * 3; g.fillStyle = cssc(pick3(r, [[160, 110, 50], [130, 80, 40], [180, 140, 60]]), .85); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .55, s, 0); g.quadraticCurveTo(0, s * .55, -s, 0); g.fill(); g.restore(); } else { g.fillStyle = 'rgba(240,236,224,.9)'; g.fillRect(x, y, 3 + r() * 5, 2 + r() * 3); } }
  /* la franja de piedra del bordillo (granito en piezas de 1 m, canto que recibe la luz hacia la calzada, piezas descantilladas) */
  const curb = (y0, lit) => { for (let x = -r() * 100; x < w; x += 100) { const c = shc([170, 172, 174], (r() - .5) * .12), gr = g.createLinearGradient(0, y0, 0, y0 + 24); gr.addColorStop(0, cssc(shc(c, lit ? .14 : -.1))); gr.addColorStop(1, cssc(shc(c, lit ? -.08 : .1))); g.fillStyle = gr; g.fillRect(x, y0, 99, 24); g.fillStyle = 'rgba(50,50,56,.6)'; g.fillRect(x + 99, y0, 1.4, 24); for (let k = 0; k < 20; k++) { g.fillStyle = `rgba(${r() < .5 ? '60,60,66' : '236,236,238'},${r() * .25})`; g.fillRect(x + r() * 99, y0 + r() * 24, 1, 1); } if (r() < .25) { g.fillStyle = 'rgba(90,90,96,.55)'; g.beginPath(); g.moveTo(x + r() * 80, lit ? y0 : y0 + 24); g.lineTo(x + r() * 80 + 6 + r() * 8, lit ? y0 : y0 + 24); g.lineTo(x + r() * 80 + 4, lit ? y0 + 3 + r() * 3 : y0 + 20 - r() * 3); g.fill(); } }
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, lit ? y0 : y0 + 22.5, w, 1.5); g.fillStyle = 'rgba(40,40,46,.5)'; g.fillRect(0, lit ? y0 + 24 : y0 - 1, w, 1.4); };
  if (!o.far) curb(0, true); else curb(h - 24, false);
  /* el camino gastado por donde pasa la gente (la franja de Teo y de Ramiro), más claro y liso */
  if (o.path) { g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(226,226,222)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .04; g.lineWidth = o.path[1] * (1 - k * .15); g.beginPath(); g.moveTo(-20, o.path[0] + Math.sin(k) * 8); g.lineTo(w + 20, o.path[0] - Math.sin(k) * 8); g.stroke(); } g.restore(); }
  /* lo que le pasó: la mugre contra el bordillo y al pie de las fachadas, alguna mancha más, el grano */
  texDesgaste(T, { ao: o.far ? [40, 30, 0, 0] : [30, 0, 0, 0], aoA: .32, col: [48, 42, 40], manchas: Math.round(w * h / 80000), manchaR: 44, manchaCol: [96, 86, 78], grano: .22, seed: (o.seed ?? 31) + 3 });
  return T;
}
/* la calzada: asfalto con parches y grietas selladas, la línea central gastada, rodadas, la línea amarilla del bordillo, cunetas con
   hojas y sumideros, manchas de aceite. Arriba la cuneta de enfrente (z 1180), abajo la nuestra (z 760). */
function caleCalzadaPaint(w, h) {
  const T = matAsphalt(w, h, { seed: 41, lineY: 205 }), g = T.g, r = mulberry32(44);
  /* rodadas: dos bandas más pulidas y oscuras por carril */
  g.save(); g.globalCompositeOperation = 'multiply'; for (const cy of [h - 140, h - 320]) for (const dx of [-44, 44]) { const y = cy + dx, gr = g.createLinearGradient(0, y - 18, 0, y + 18); gr.addColorStop(0, 'rgba(40,40,46,0)'); gr.addColorStop(.5, 'rgba(40,40,46,.28)'); gr.addColorStop(1, 'rgba(40,40,46,0)'); g.fillStyle = gr; g.fillRect(0, y - 18, w, 36); } g.restore();
  /* parches grandes (asfalto nuevo, más oscuro, con el borde sellado claro) y grietas selladas con alquitrán */
  for (let i = 0; i < 5; i++) { const x = r() * w, y = 30 + r() * (h - 60), pw = 120 + r() * 220, ph = 50 + r() * 90, P = pPolys([wob(rectP(x, y, pw, ph), 5, i + 9, .04)]); g.fillStyle = 'rgba(46,48,54,.75)'; g.fill(P); g.strokeStyle = 'rgba(120,122,128,.5)'; g.lineWidth = 2.2; g.stroke(P); }
  g.lineCap = 'round'; for (let i = 0; i < 16; i++) { let x = r() * w, y = r() * h; g.strokeStyle = 'rgba(16,16,20,.75)'; g.lineWidth = 1.6 + r() * 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .3) * 30; y += (r() - .5) * 26; g.lineTo(x, y); } g.stroke(); }
  /* la línea central, gastada: le faltan trozos y la cruzan las rodadas */
  for (let x = 0; x < w; x += 300) for (let k = 0; k < 14; k++) { g.fillStyle = `rgba(74,76,82,${.5 + r() * .5})`; g.beginPath(); g.ellipse(x + r() * 160, 205 + r() * 10, 2 + r() * 6, 1 + r() * 2, 0, 0, TAU); g.fill(); }
  /* la línea amarilla de «no aparcar» junto a cada bordillo, descascarillada */
  for (const y of [14, h - 24]) for (let x = 0; x < w; x += 40) { if (r() < .18) continue; g.fillStyle = `rgba(214,170,50,${.35 + r() * .35})`; g.fillRect(x, y + (r() - .5) * 1.5, 34 + r() * 6, 8); }
  /* cunetas: franja oscura y húmeda pegada al bordillo con hojas, arena y algún sumidero */
  g.save(); g.globalCompositeOperation = 'multiply'; for (const [y0, y1] of [[0, 30], [h - 30, h]]) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, y0 ? 'rgba(40,38,42,0)' : 'rgba(40,38,42,.6)'); gr.addColorStop(1, y0 ? 'rgba(40,38,42,.6)' : 'rgba(40,38,42,0)'); g.fillStyle = gr; g.fillRect(0, y0, w, y1 - y0); } g.restore();
  for (let i = 0; i < w / 5; i++) { const top = r() < .5, d = Math.pow(r(), 2) * 26, x = r() * w, y = top ? d : h - d, k = r(); if (k < .6) { g.save(); g.translate(x, y); g.rotate(r() * TAU); const s = 2 + r() * 3; g.fillStyle = cssc(pick3(r, [[140, 96, 44], [110, 70, 36], [160, 120, 50]]), .85); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .55, s, 0); g.quadraticCurveTo(0, s * .55, -s, 0); g.fill(); g.restore(); } else { g.fillStyle = 'rgba(200,190,160,.7)'; g.fillRect(x, y, 1.5, 1.2); } }
  for (const [x, y] of [[260, h - 26], [860, h - 26], [560, 2]]) { g.fillStyle = 'rgb(28,28,30)'; g.fillRect(x, y, 70, 24); g.fillStyle = 'rgb(66,66,70)'; for (let k = 0; k < 6; k++) g.fillRect(x + 6 + k * 11, y + 4, 4, 16); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x, y + 20, 70, 4); }   // sumideros
  /* aceite en los carriles (manchas oscuras con un cerco irisado apenas) */
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 7; i++) { const x = r() * w, y = 60 + r() * (h - 120), rr = 18 + r() * 40, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,28,34,.55)'); gr.addColorStop(.75, 'rgba(60,50,80,.2)'); gr.addColorStop(1, 'rgba(60,50,80,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rr, rr * .6, r(), 0, TAU); g.fill(); } g.restore();
  texDesgaste(T, { manchas: 10, manchaR: 60, manchaCol: [60, 58, 64], grano: .2, seed: 45 });
  return T;
}
/* el frente del bordillo de enfrente (15 cm de granito): piezas con junta, el canto de arriba que recibe la luz y la mugre abajo */
function caleBordilloPaint(w, h) {
  const T = tex(w, h, 1.4), g = T.g, r = mulberry32(46);
  for (let x = -r() * 100; x < w; x += 100) { const c = shc([168, 170, 172], (r() - .5) * .14), gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(c, .1))); gr.addColorStop(1, cssc(shc(c, -.22))); g.fillStyle = gr; g.fillRect(x, 0, 99, h); g.fillStyle = 'rgba(40,40,46,.7)'; g.fillRect(x + 99, 0, 1.4, h); for (let k = 0; k < 24; k++) { g.fillStyle = `rgba(${r() < .5 ? '60,60,66' : '236,236,238'},${r() * .3})`; g.fillRect(x + r() * 99, r() * h, 1.2, 1.2); } if (r() < .3) { g.fillStyle = 'rgba(96,96,102,.6)'; g.beginPath(); g.moveTo(x + r() * 80, 0); g.lineTo(x + r() * 80 + 10, 0); g.lineTo(x + r() * 80 + 5, 3 + r() * 4); g.fill(); } }
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, w, 1.6); const mg = g.createLinearGradient(0, h - 7, 0, h); mg.addColorStop(0, 'rgba(50,46,44,0)'); mg.addColorStop(1, 'rgba(50,46,44,.6)'); g.fillStyle = mg; g.fillRect(0, h - 7, w, 7);
  for (let i = 0; i < w / 30; i++) { g.fillStyle = `rgba(150,90,40,${.2 + r() * .3})`; g.fillRect(r() * w, h * .4 + r() * h * .4, 1 + r() * 2, 2 + r() * 5); }
  wcTex(g, T.c.width, T.c.height, .25, .2); return T;
}
/* lo que la gente del barrio deja en la acera (una vez cada uno, en su sitio): una rayuela de tiza, un periódico mojado, un folleto */
function caleDecalesPaint() {
  const D = {}, mk2 = (w, h) => tex(w, h, 1.2);
  { const T = mk2(120, 260), g = T.g; g.strokeStyle = 'rgba(240,236,228,.85)'; g.lineWidth = 2; g.lineJoin = 'round'; g.font = '700 20px "Space Mono", monospace'; g.fillStyle = 'rgba(240,236,228,.8)'; g.textAlign = 'center'; const cells = [[40, 220, 1], [40, 180, 2], [40, 140, 3], [10, 100, 4], [70, 100, 5], [40, 60, 6], [10, 20, 7], [70, 20, 8]]; for (const [x, y, n] of cells) { g.strokeRect(x + (hsh(n, 1) - .5) * 2, y + (hsh(n, 2) - .5) * 2, 40, 40); g.fillText(String(n), x + 20, y + 28); } g.beginPath(); g.ellipse(60, -4, 30, 14, 0, 0, PI); g.stroke(); g.fillStyle = 'rgba(214,80,70,.8)'; g.fillRect(50, 150, 9, 6); D.rayuela = T; }
  { const T = mk2(90, 70), g = T.g, r = mulberry32(61); g.save(); g.translate(45, 35); g.rotate(.3); g.fillStyle = 'rgb(216,212,198)'; g.fill(pPolys([wob(rectP(-36, -24, 72, 48), 2, 3, .1)])); g.fillStyle = 'rgba(60,56,54,.8)'; g.fillRect(-30, -19, 44, 7); for (let k = 0; k < 9; k++) { g.fillStyle = `rgba(80,76,74,${.4 + r() * .3})`; g.fillRect(-30 + (k % 2) * 34, -8 + Math.floor(k / 2) * 6, 28 - r() * 8, 1.4); } g.fillStyle = 'rgba(120,110,100,.5)'; g.fillRect(16, -19, 14, 10); g.restore(); g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createRadialGradient(45, 35, 0, 45, 35, 48); gr.addColorStop(0, 'rgba(110,104,96,.35)'); gr.addColorStop(1, 'rgba(110,104,96,0)'); g.fillStyle = gr; g.fillRect(0, 0, 90, 70); g.restore(); D.periodico = T; }
  { const T = mk2(50, 40), g = T.g; g.save(); g.translate(25, 20); g.rotate(-.5); g.fillStyle = 'rgb(236,196,80)'; g.fillRect(-18, -12, 36, 24); g.fillStyle = 'rgb(200,60,50)'; g.fillRect(-14, -8, 28, 7); g.fillStyle = 'rgba(60,40,30,.7)'; for (let k = 0; k < 3; k++) g.fillRect(-14, 2 + k * 3, 22 - k * 5, 1.2); g.restore(); D.folleto = T; }
  return D;
}
/* dónde va cada decal: [tipo, x, z, ancho, fondo] (en la acera, planos: no tapan a nadie) */
const CALEDEC = [['rayuela', 2560, 520, 120, 260], ['periodico', 4260, 700, 90, 70], ['folleto', 7880, 660, 50, 40], ['periodico', 10120, 690, 90, 70]];
/* las farolas de la calle (hierro, con cuerpo): las de la acera de enfrente, al pie del bordillo, y las nuestras entre los vecinos y la calzada.
   De noche (o.night 0…1) se encienden con su cono y su charco. */
function caleFarolas(t, k) {
  const skip = x => x > CAX.molienda.x - 150 && x < CAX.molienda.x + 1050;
  for (let i = Math.floor((CAM.x - 2800) / 1300); i * 1300 < CAM.x + 2800; i++) {
    const xf = i * 1300 + 150, xn = i * 1300 + 250;
    if (!skip(xf)) put(1195, () => { caleSombraPie(xf, 1195, 24, .4); farola3D(t, xf, 1195, { h: 420, k, col: [36, 38, 44], luz: [255, 204, 130], rf: 230, glow: 110, vol: .08 }); });
    if (!skip(xn)) put(742, () => { caleSombraPie(xn, 742, 24, .4); farola3D(t, xn, 742, { h: 420, k, col: [36, 38, 44], luz: [255, 204, 130], rf: 230, glow: 110, vol: .08 }); });
  }
}
function paintSkyline() {
  const S = spr([-14000, -2600, 30000, 40], .1), g = S.g, r = mulberry32(17);
  let x = -14000; while (x < 30000) { const w = 300 + r() * 700, h = 600 + r() * 1900, c = mixc([150, 168, 188], [196, 206, 214], r() * .6); g.fillStyle = cssc(c); g.fillRect(x, -h, w, h + 40); g.fillStyle = cssc(shc(c, .12)); for (let y = -h + 40; y < -40; y += 70) for (let k = x + 30; k < x + w - 40; k += 60) if (r() < .5) g.fillRect(k, y, 30, 34); if (r() < .2) { g.fillStyle = cssc(c); g.fillRect(x + w * .45, -h - 300, 20, 300); } x += w + r() * 80; }
  return S;
}
function paintSkyCool() {
  const c = mk(1400, 900), g = c.getContext('2d'), r = mulberry32(23), gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, 'rgb(120,150,176)'); gr.addColorStop(.6, 'rgb(196,210,218)'); gr.addColorStop(1, 'rgb(226,226,220)'); g.fillStyle = gr; g.fillRect(0, 0, 1400, 900);
  for (let i = 0; i < 14; i++) wcWash(g, ellP(r() * 1400, 60 + r() * 400, 90 + r() * 200, 14 + r() * 20, 24), [236, 240, 244], .5, { reserve: false, mode: 'source-over', amt: 8, seed: i, edge: false });
  for (let i = 0; i < 8; i++) wcWash(g, ellP(r() * 1400, 120 + r() * 300, 120 + r() * 200, 20 + r() * 20, 24), [150, 164, 182], .3, { reserve: false, mode: 'source-over', amt: 10, seed: i + 50, edge: false });
  return { c };
}
function callePaint() {
  CAX.brickTile = matBrick(300, 240, { seed: 71, soot: 0, wash: .4, whitewash: false, d: .9 });
  CAX.sky = paintSkyCool(); CAX.skyline = paintSkyline();
  /* la acera (1:1 con el mundo: z 20…760, el bordillo arriba y el camino gastado por donde corre Teo), la de enfrente (z 1180…1400,
     la mugre de las fachadas arriba y el bordillo abajo), la calzada y el frente del bordillo de enfrente */
  CAX.walk = caleAceraPaint(1200, 740, { seed: 31, path: [CA.R0 - CA.ZT, 170] }); CAX.walkF = caleAceraPaint(1200, 220, { seed: 32, far: true }); CAX.curb = matWash(1200, 18, [150, 152, 156], { seed: 4 });
  CAX.road = caleCalzadaPaint(1200, 420); CAX.curbF = caleBordilloPaint(1200, 15);
  CAX.blds = []; const r = mulberry32(5); let x = CA.X0;
  const shops = ['bodega', 'laundry', 'door', 'shutter', 'bodega', 'door', 'laundry', 'shutter'];
  for (let i = 0; x < CA.END - 500; i++) { const w = 640 + r() * 300, h = 1100 + r() * 450, S = paintBuilding(100 + i, w, h, { shop: shops[i % shops.length], holes: CA.holes }); CAX.blds.push({ x, S }); x += w + (r() < .2 ? 40 : 0); }
  CAX.molienda = { x: CA.END - 680, S: paintMoliendaFront() };
  x = CA.END - 680 + 900; for (let i = 0; x < CA.X1; i++) { const w = 700, S = paintBuilding(300 + i, w, 1300, { holes: CA.holes }); CAX.blds.push({ x, S }); x += w; }
  CAX.meter = sprBlur(paintMeter(), 4); CAX.hydrant = sprBlur(paintHydrant(), 4); CAX.pole = sprBlur(paintPole(), 2); CAX.bin = sprBlur(calePapeleraPaint(), 4); CAX.decal = caleDecalesPaint();
  for (const k of ['walk', 'walkF', 'curb', 'road', 'curbF']) texShade(CAX[k], COOL, .22);
  vehiclesPaint();
  for (const B of CAX.blds) texShadeKeep(B.S, COOL, .3);
}
/* ---------- charcos (en la acera, por donde corre Teo) ---------- */
const CPUD2 = []; { const add = (x, z, rx, rz) => CPUD2.push({ x, z, rx, rz, pts: wob(ellP(x, z, rx, rz, 26), Math.min(rx, rz) * .35, x * .1, .02, true, 12) }); add(1400, 640, 120, 26); add(3000, 570, 150, 34); add(4700, 650, 90, 20); add(7300, 600, 130, 30); add(8900, 640, 100, 24); }
const GRATE = { x: 6000, z: 590 };
function callePuddles(t, refl, mirror) {
  const P = new Path2D(); let n = 0;
  for (const D of CPUD2) { const c = PJ(D.x, 0, D.z); if (c[0] < -SW / 2 - 400 || c[0] > SW / 2 + 400) continue; const pts = D.pts.map(([x, z]) => PJ(x, 0, z)); P.moveTo(...pts[0]); for (const p of pts) P.lineTo(...p); P.closePath(); n++; }
  if (!n) return;
  ctx.save(); ctx.clip(P);
  const top = PJ(0, 0, CA.ZF)[1], gr = ctx.createLinearGradient(0, top, 0, 500); gr.addColorStop(0, 'rgb(150,166,180)'); gr.addColorStop(1, 'rgb(206,216,222)'); ctx.fillStyle = gr; ctx.fillRect(-SW, -500, SW * 2, 1000);
  if (mirror) mirror();
  else { for (const B of CAX.blds) billMirror(B.S, B.x, CA.ZF, .55); billMirror(CAX.molienda.S, CAX.molienda.x, CA.ZF, .6); }
  if (refl) refl();
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,64,70,.45)'; ctx.lineWidth = 1.6; ctx.stroke(P);
}
/* ---------- la calle en t ---------- */
function drawCalle(t, o = {}) {
  lightsBegin(); T0();
  /* cielo y ciudad lejana */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(CAX.sky.c, (-CAM.x * .01 % 200) - 100, -40, W + 200, H * .8); ctx.restore(); T0();
  ctx.fillStyle = 'rgb(214,220,222)'; ctx.fillRect(-SW, PJ(0, 0, 9000)[1] - 10, SW * 2, 600);
  bill(CAX.skyline.S || CAX.skyline, 0, 0, 9000, { a: .85 });
  const hz = PJ(0, -400, 6000)[1]; const mist = ctx.createLinearGradient(0, hz - 200, 0, hz + 120); mist.addColorStop(0, 'rgba(220,226,230,0)'); mist.addColorStop(1, 'rgba(220,226,230,.85)'); ctx.fillStyle = mist; ctx.fillRect(-SW, hz - 200, SW * 2, 400);
  /* fachadas (o.behind: lo que va detrás de los huecos troquelados, como los interiores) */
  if (o.behind) o.behind(t);
  /* o.facades: otra calle (fachadas con volumen, 23_fachadas.js) en lugar de los cartones pintados */
  if (o.facades) o.facades(t);
  else {
    for (const B of CAX.blds) bill(B.S, B.x, 0, CA.ZF);
    bill(CAX.molienda.S, CAX.molienda.x, 0, CA.ZF);
    /* luz cálida del escaparate de Molienda sobre la acera */
    const mg = PJ(CAX.molienda.x + 450, -150, CA.ZF); LGT(mg[0], mg[1], 520 * PS(CA.ZF), '255,190,110', .55);
  }
  /* suelo: asfalto (delante), bordillo, acera */
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { const a = k * 1200, b = a + 1200; hplane(CAX.walkF, a, b, CA.R1, CA.ZF, 0); hplane(CAX.road, a, b, CA.R0, CA.R1, 15); vplane(CAX.curbF, [a, CA.R1], [b, CA.R1], 0, 15); rinconSombra([a, CA.R1], [b, CA.R1], { y: 15, h: 0, d: 24, a: .22 }); hplane(CAX.walk, a, b, 20, CA.R0, 0); }
  for (const M of MANHOLES) if (!M.walk) manholeDraw(M);
  callePuddles(t, o.refl, o.facadesMirror);
  /* la tapa de registro de la acera (de ahí sale el vapor que cruza Teo) y lo que el barrio deja en la acera */
  manholeDraw(MANHOLES[2]);
  for (const [k, x, z, w, d] of CALEDEC) if (Math.abs(x - CAM.x) < 2600) hplane(CAX.decal[k], x - w / 2, x + w / 2, z - d / 2, z + d / 2, -.2);
  if (o.floorFx) o.floorFx(t);
  if (o.items) o.items(put, t);
  /* el vapor de las alcantarillas: columnas que suben y, al pie, la bocanada baja que les da cuerpo */
  put(GRATE.z - 1, () => { humoSube(t, GRATE.x, 0, GRATE.z, { n: 5, per: 4, h: 110, r: 36, wx: 40, a: .14, seed: 7 }); steamCols(t, { x: GRATE.x, y: 0, z: GRATE.z }, { n: 8, h: 280, w: 8, a: .46, sway: 26, spread: 34, drift: o.gust ? o.gust(t) : 0 }); });
  for (const M of MANHOLES) if (!M.walk && Math.abs(M.x - CAM.x) < 3000) put(M.z - 1, () => { humoSube(t, M.x, M.y, M.z, { n: 5, per: 4.5, h: 120, r: 40, wx: 50, a: .14, seed: M.x }); steamCols(t, { x: M.x, y: M.y, z: M.z }, { n: 8, h: 320, w: 9, a: .44, sway: 30, spread: 30, drift: .25 }); });
  caleFarolas(t, o.night ?? 0);
  /* tráfico y vecinos */
  for (const Ln of LANES) for (const C of Ln.cars) { const P = vehicleAt(Ln, C, t); if (Math.abs(P.x - CAM.x) < 2800) put(P.z + (Ln.dir > 0 ? .1 : .2), () => vehicleDraw(Ln, C, t)); }
  for (const N of WALKERS) put(N.z, () => npcWalkDraw(N, t));
  const tx = o.teoX ? o.teoX(t) : -1e5; for (const N of STANDERS) put(N.z, () => npcStandDraw(N, t, tx));
  /* primer plano del bordillo: parquímetros, bocas de incendio, postes y cables */
  for (let k = Math.floor((CAM.x - 1500) / 380); k * 380 < CAM.x + 1500; k++) { const x = k * 380 + 200, h9 = hsh(k, 9), S = h9 < .25 ? CAX.hydrant : h9 < .42 ? CAX.bin : CAX.meter, rr = S === CAX.meter ? 7 : 15; put(250, () => { caleSombraPie(x, 250, rr + 16, .42); bill(S, x, 0, 250); }); }
  for (let k = Math.floor((CAM.x - 3000) / 1300); k * 1300 < CAM.x + 3000; k++) { const x = k * 1300 + 900; put(420, () => { caleSombraPie(x, 420, 30, .42); bill(CAX.pole, x, 0, 420); }); }
  put(410, () => { ctx.save(); ctx.lineCap = 'round'; for (let k = Math.floor((CAM.x - 3000) / 1300); k * 1300 < CAM.x + 3000; k++) { const x0 = k * 1300 + 900, x1 = x0 + 1300; for (const [dy, sag] of [[-470, 210], [-450, 250], [-420, 290], [-480, 170]]) { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(PJ(lerp(x0 + 9, x1 + 9, u), dy + sag * 4 * u * (1 - u), 420)); } ctx.strokeStyle = 'rgba(28,28,34,.9)'; ctx.lineWidth = Math.max(1, 1.5 * PS(420)); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); } } ctx.restore(); });
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0);
}
