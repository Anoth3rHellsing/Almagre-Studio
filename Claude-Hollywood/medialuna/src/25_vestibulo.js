/* =====================================================================
   FRECUENCIA MEDIALUNA · LA VIDA DEL VESTÍBULO (lo que Doña Paz fue juntando en cuarenta años)
   Cuadros (la media luna sobre el mar, la foto de Paz de niña con su radio, un bordado), reloj de pared,
   lámpara de techo, alfombra, estantería, perchero, la cesta de lana, el libro de huéspedes y el gato.
   ===================================================================== */
function paintFrameArt(w, h, art) { const T = tex(w, h, 3), g = T.g; g.fillStyle = 'rgb(150,110,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(200,160,90)'; g.fillRect(3, 3, w - 6, h - 6); g.fillStyle = 'rgb(120,84,46)'; g.fillRect(7, 7, w - 14, h - 14); g.save(); g.beginPath(); g.rect(9, 9, w - 18, h - 18); g.clip(); g.translate(9, 9); art(g, w - 18, h - 18); g.restore(); return T; }
function vestibuloPaint() {
  /* la media luna sobre el mar */
  HLX.pic1 = paintFrameArt(160, 100, (g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgb(40,40,90)'); s.addColorStop(.6, 'rgb(150,90,140)'); s.addColorStop(1, 'rgb(240,170,140)'); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgb(255,236,190)'; g.beginPath(); g.arc(w * .65, h * .3, 12, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,40,90)'; g.beginPath(); g.arc(w * .65 + 6, h * .3 - 3, 11, 0, TAU); g.fill();
    g.fillStyle = 'rgb(60,70,120)'; g.fillRect(0, h * .66, w, h * .34); g.fillStyle = 'rgba(255,230,190,.6)'; for (let i = 0; i < 5; i++) g.fillRect(w * .6 + (i % 2) * 6, h * .7 + i * 4, 18 - i * 3, 1.5); });
  /* la foto de Paz de niña, debajo de las sábanas con la radio (sepia) */
  HLX.pic2 = paintFrameArt(80, 90, (g, w, h) => { g.fillStyle = 'rgb(206,180,140)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(170,140,104)'; g.beginPath(); g.ellipse(w / 2, h * .62, w * .45, h * .3, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(150,116,150)'; g.beginPath(); g.arc(w * .38, h * .42, 11, 0, TAU); g.fill(); g.fillStyle = 'rgb(110,80,60)'; g.fillRect(w * .52, h * .38, 18, 13); g.fillStyle = 'rgb(220,196,150)'; g.fillRect(w * .55, h * .41, 12, 4); g.fillStyle = 'rgba(80,60,40,.25)'; g.fillRect(0, 0, w, h); });
  /* el bordado: «Aquí nadie se queda en la calle» */
  HLX.sampler = paintFrameArt(130, 90, (g, w, h) => { g.fillStyle = 'rgb(244,232,206)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgb(190,80,100)'; g.setLineDash([2, 2]); g.strokeRect(4, 4, w - 8, h - 8); g.setLineDash([]);
    g.fillStyle = 'rgb(150,50,70)'; g.font = '700 13px "Caveat", cursive'; g.textAlign = 'center'; g.fillText('Aquí nadie', w / 2, h * .38); g.fillText('se queda en la calle', w / 2, h * .62);
    for (const x of [16, w - 16]) { g.fillStyle = 'rgb(90,140,90)'; g.beginPath(); g.arc(x, h * .82, 4, 0, TAU); g.fill(); g.fillStyle = 'rgb(236,110,150)'; g.beginPath(); g.arc(x, h * .82 - 6, 3, 0, TAU); g.fill(); } });
  /* la alfombra granate con cenefa */
  { const T = tex(520, 160, 1.4), g = T.g; g.fillStyle = 'rgb(130,40,52)'; g.fillRect(0, 0, 520, 160); g.strokeStyle = 'rgb(214,170,100)'; g.lineWidth = 6; g.strokeRect(14, 14, 492, 132); g.lineWidth = 2; g.strokeRect(26, 26, 468, 108);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgb(214,170,100)' : 'rgb(70,110,120)'; g.beginPath(); g.moveTo(60 + i * 50, 80); g.lineTo(80 + i * 50, 60); g.lineTo(100 + i * 50, 80); g.lineTo(80 + i * 50, 100); g.closePath(); g.fill(); } HLX.rug = T; }
  /* la estantería: libros, una tetera, fotos */
  { const T = tex(150, 200, 2), g = T.g, r = mulberry32(892); g.fillStyle = 'rgb(96,60,40)'; g.fillRect(0, 0, 150, 200); g.fillStyle = 'rgb(70,42,28)'; for (let k = 0; k < 4; k++) { g.fillRect(6, 8 + k * 48, 138, 40); }
    for (let k = 0; k < 4; k++) { let x = 8; while (x < 136) { const w = 5 + r() * 8, hh = 22 + r() * 14; if (r() < .12 && x < 110) { g.fillStyle = ['rgb(236,226,206)', 'rgb(236,120,168)'][(r() * 2) | 0]; g.beginPath(); g.ellipse(x + 10, 46 + k * 48 - 8, 10, 8, 0, 0, TAU); g.fill(); x += 24; continue; } g.fillStyle = cssc([[150, 50, 60], [60, 90, 120], [200, 170, 90], [70, 110, 80], [160, 110, 140]][(r() * 5) | 0]); g.fillRect(x, 46 + k * 48 - hh, w, hh); x += w + 1; } }
    HLX.books = T; }
}
/* el gato del hotel, enroscado y dormido (respira; la cola se mueve de vez en cuando) */
function sleepyCat(x, y, z, t) {
  const s = PS(z), p = PJ(x, -y, z), br = 1 + Math.sin(t * 2.2) * .04;
  ctx.fillStyle = 'rgb(214,130,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 9 * s * br, 20 * s, 10 * s * br, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(190,104,44)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 10 * s + i * 7 * s, p[1] - 17 * s * br, 3 * s, 6 * s);
  ctx.fillStyle = 'rgb(214,130,60)'; ctx.beginPath(); ctx.arc(p[0] + 15 * s, p[1] - 10 * s, 7.5 * s, 0, TAU); ctx.fill();
  for (const dx of [10, 19]) { ctx.beginPath(); ctx.moveTo(p[0] + (dx - 3) * s, p[1] - 14 * s); ctx.lineTo(p[0] + dx * s, p[1] - 21 * s); ctx.lineTo(p[0] + (dx + 3) * s, p[1] - 14 * s); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgb(40,24,20)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(p[0] + 11 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 14 * s, p[1] - 9 * s); ctx.moveTo(p[0] + 17 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 20 * s, p[1] - 9 * s); ctx.stroke();
  const sw = (t % 7) < 1 ? Math.sin((t % 7) * PI * 2) * 6 : 0; ctx.strokeStyle = 'rgb(190,104,44)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p[0] - 18 * s, p[1] - 4 * s); ctx.quadraticCurveTo(p[0] - 30 * s, p[1] - (14 + sw) * s, p[0] - 14 * s, p[1] - 20 * s); ctx.stroke(); ctx.lineCap = 'butt';
}
function lobbyDecor(t, o = {}) {
  const ZB = HL.ZB, C = HL.CTR;
  /* paredes: cuadros, reloj, estantería */
  vplane(HLX.pic1, [-390, ZB - 2], [-230, ZB - 2], -250, -150); vplane(HLX.pic2, [-200, ZB - 2], [-120, ZB - 2], -240, -150); vplane(HLX.sampler, [270, ZB - 2], [400, ZB - 2], -240, -150);
  { const c = PJ(-40, -232, ZB - 3), s = PS(ZB); ctx.fillStyle = 'rgb(120,80,50)'; ctx.beginPath(); ctx.arc(c[0], c[1], 26 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,236,214)'; ctx.beginPath(); ctx.arc(c[0], c[1], 21 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgb(40,30,30)'; ctx.lineWidth = Math.max(1, 2 * s); const hh = (o.hour ?? 8) + t / 3600, mm = (hh % 1) * 60 + t / 60; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(hh / 12 * TAU) * 11 * s, c[1] - Math.cos(hh / 12 * TAU) * 11 * s); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(mm / 60 * TAU) * 17 * s, c[1] - Math.cos(mm / 60 * TAU) * 17 * s); ctx.stroke(); }
  vplane(HLX.books, [HL.X1 - 2, 780], [HL.X1 - 2, 640], -200, 0);
  /* suelo: la alfombra */
  hplane(HLX.rug, -330, 210, 380, 540, -.5);
  /* lámpara de techo con tulipa de cristal ámbar */
  put(600, () => { const a = PJ(60, HL.Y0, 600), b = PJ(60, -236, 600), s = PS(600); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(236,170,90)'; ctx.beginPath(); ctx.moveTo(b[0] - 22 * s, b[1] + 16 * s); ctx.quadraticCurveTo(b[0], b[1] - 8 * s, b[0] + 22 * s, b[1] + 16 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(255,236,180)'; ctx.fillRect(b[0] - 6 * s, b[1] + 14 * s, 12 * s, 4 * s); LGT(b[0], b[1] + 20 * s, 360 * s, '255,200,130', .5); });
  /* perchero junto a la puerta: sombrero y paraguas */
  put(500, () => { const x = -400, z = 500, s = PS(z), b = PJ(x, 0, z), a = PJ(x, -190, z); ctx.strokeStyle = 'rgb(80,50,34)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(a[0], a[1]); ctx.moveTo(b[0] - 20 * s, b[1]); ctx.lineTo(b[0] + 20 * s, b[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(60,50,70)'; ctx.beginPath(); ctx.ellipse(a[0] + 8 * s, a[1] + 6 * s, 16 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(a[0] - 2 * s, a[1] - 6 * s, 20 * s, 10 * s);
    const u = PJ(x + 14, -120, z); ctx.fillStyle = 'rgb(150,50,70)'; ctx.beginPath(); ctx.moveTo(u[0], u[1]); ctx.lineTo(u[0] + 9 * s, u[1] + 70 * s); ctx.lineTo(u[0] - 5 * s, u[1] + 70 * s); ctx.closePath(); ctx.fill(); });
  /* mesita con flores, la cesta de lana con las agujas y el gato en el sillón */
  put(690, () => { box3({ x0: -236, x1: -196, y0: -60, y1: 0, z0: 640, z1: 680 }, { front: [110, 70, 46], top: [140, 96, 64], right: [90, 56, 38] }); const p = PJ(-216, -60, 660), s = PS(660); ctx.fillStyle = 'rgb(110,150,200)'; ctx.fillRect(p[0] - 5 * s, p[1] - 16 * s, 10 * s, 16 * s);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = ['rgb(236,110,150)', 'rgb(250,214,90)', 'rgb(255,250,240)'][i % 3]; ctx.beginPath(); ctx.arc(p[0] + (i - 2) * 5 * s, p[1] - (22 + (i % 2) * 6) * s, 4 * s, 0, TAU); ctx.fill(); } });
  put(570, () => { const x = -300, z = 570, s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgb(176,130,80)'; ctx.beginPath(); ctx.moveTo(p[0] - 24 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 24 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 19 * s, p[1]); ctx.lineTo(p[0] - 19 * s, p[1]); ctx.closePath(); ctx.fill();
    for (const [dx, col] of [[-10, '196,160,214'], [6, '236,120,168'], [-1, '120,190,220']]) { ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] - 26 * s, 9 * s, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgb(214,170,100)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - 4 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 14 * s, p[1] - 50 * s); ctx.moveTo(p[0] + 2 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 10 * s, p[1] - 52 * s); ctx.stroke(); });
  put(639, () => sleepyCat(-315, 44, 640, t));
  /* en el mostrador: el libro de huéspedes y una lámpara de banquero */
  put(C.z0 - .5, () => { const s = PS(C.z0), b = PJ(150, C.top, C.z0 + 18); ctx.fillStyle = 'rgb(120,40,50)'; ctx.fillRect(b[0] - 22 * s, b[1] - 3 * s, 44 * s, 4 * s); ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(b[0] - 20 * s, b[1] - 5 * s, 19 * s, 3 * s); ctx.fillRect(b[0] + 1 * s, b[1] - 5 * s, 19 * s, 3 * s);
    const l = PJ(-50, C.top, C.z0 + 30); ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(l[0] - 2 * s, l[1] - 24 * s, 4 * s, 24 * s); ctx.fillRect(l[0] - 8 * s, l[1] - 2 * s, 16 * s, 2 * s); ctx.fillStyle = 'rgb(40,110,70)'; ctx.beginPath(); ctx.ellipse(l[0], l[1] - 26 * s, 13 * s, 6 * s, 0, PI, 0); ctx.fill(); LGT(l[0], l[1] - 20 * s, 120 * s, '255,214,150', .45); });
}
