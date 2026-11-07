/* =====================================================================
   EL JURAMENTO ROTO · EL PATIO DE LA ACADEMIA CIRIAL (el claustro)
   Un claustro de piedra con arquería en tres lados, antorchas-vela entre los arcos, un piso alto con ventanas y, detrás,
   la Torre Mayor: una vela de piedra con su llama eterna. En medio, la pista de duelo del Torneo de Chispas (opcional).
   Planta (cm; la cámara mira hacia +z; el suelo de losas está en y 0):
     · la arquería del fondo en z 2400 (x −1600…1600): cinco arcos de 520 de vano (pilares cada 640), luz bajo la clave en y −420;
       el pasillo cubierto detrás (pared del fondo en z 2700) con puertas y antorchas; el piso alto, de y −520 a −900, con ventanas; el alero en y −920;
     · las arquerías laterales en x ±1600 (de z 300 a 2400), iguales; sus pasillos hasta x ±1900;
     · el árbol viejo en (−1150, z 1900); el pozo en (1150, z 1950);
     · la Torre Mayor detrás, en (500, z 7000), con la llama a 3200 de altura;
     · la pista de duelo (o.duel): tarima de piedra x −900…900, z 1250…1650, en y −24, con el círculo pintado; estandartes de las casas en los postes.
   drawPatio(t, o): o.hour (oriLight), o.snow (0…1 en el suelo y los aleros), o.fall (nieve que cae), o.rain (0…1), o.wind, o.torches (0…1; por defecto según la noche),
     o.windows (0…1), o.duel (la pista), o.banners (estandartes de las cuatro casas en la arquería), o.moon, o.season ('invierno' | 'otoño' | 'primavera'),
     o.items(put, t), o.fx0(t), o.fx(t).
   Personajes: en el suelo y 0 (z 400…2200); sobre la pista y 24.
   ===================================================================== */
const PT = { ZB: 2400, ZW: 2700, X: 1600, XW: 1900, BAY: 640, ARCH: -420, UP: [-520, -900], EAVE: -920, TREE: { x: -1150, z: 1900 }, WELL: { x: 1150, z: 1950 },
  TOWER: { x: 500, z: 5600 }, DUEL: { x0: -900, x1: 900, z0: 1250, z1: 1650, y: -24 } };
const PTX = {};
/* ---------- pintores (una vez) ---------- */
/* losas de piedra irregulares, una a una: cantos achaflanados, la cara con su luz, desconchones, alguna grieta, musgo en las juntas
   y las manchas oscuras donde se queda el agua (la pasada de calidad: antes eran rectángulos lisos) */
function ptFlags() {
  const w = 1200, h = 1200, T = tex(w, h, .9), g = T.g, r = mulberry32(7301); g.fillStyle = 'rgb(84,80,74)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,56,50' : '150,140,120'},${r() * .3})`; g.fillRect(r() * w, r() * h, 1.5, 1.5); }   // la arena de la junta
  for (let y = 0; y < h; y += 70) { let x = -r() * 80; const rh = 66 + r() * 8; while (x < w) { const ww = 90 + r() * 120, c = shc(pick3(r, [[176, 168, 152], [164, 158, 146], [186, 178, 160], [154, 150, 142], [170, 160, 140]]), (r() - .5) * .14);
      const x0 = x + 2.5 + r() * 1.5, x1 = x + ww - 2.5 - r() * 1.5, y0 = y + 2.5 + r() * 1.5, y1 = y + rh - 2.5 - r() * 1.5, k = () => 2 + r() * 5;
      const P = pPolys([[[x0 + k(), y0], [x1 - k(), y0 + r()], [x1, y0 + k()], [x1 - r(), y1 - k()], [x1 - k(), y1], [x0 + k(), y1 - r()], [x0, y1 - k()], [x0 + r(), y0 + k()]]]);
      const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, cssc(shc(c, .1))); gr.addColorStop(.6, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.14))); g.fillStyle = gr; g.fill(P);
      g.save(); g.clip(P);
      for (let m = 0; m < 4; m++) { g.fillStyle = cssc(shc(c, r() < .5 ? -.12 : .1), .35); g.beginPath(); g.ellipse(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 6 + r() * 26, 3 + r() * 9, r() * 3, 0, TAU); g.fill(); }
      for (let m = 0; m < 10; m++) { g.fillStyle = `rgba(${r() < .5 ? '70,64,56' : '240,234,220'},${.15 + r() * .2})`; g.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 2, 1 + r()); }   // el grano
      if (r() < .3) { g.strokeStyle = 'rgba(60,54,48,.5)'; g.lineWidth = .9; g.beginPath(); let px = x0 + r() * (x1 - x0), py = y0; g.moveTo(px, py); while (py < y1) { px += (r() - .5) * 10; py += 6 + r() * 8; g.lineTo(px, py); } g.stroke(); }   // la grieta
      if (r() < .2) { const cx = r() < .5 ? x0 : x1, cy = r() < .5 ? y0 : y1, sx = cx === x0 ? 1 : -1, sy = cy === y0 ? 1 : -1; g.fillStyle = cssc(shc(c, -.35), .8); g.beginPath(); g.moveTo(cx, cy + sy * 2); g.lineTo(cx + sx * (6 + r() * 10), cy + sy * 2); g.lineTo(cx + sx * 2, cy + sy * (6 + r() * 8)); g.fill(); }   // el desconchón
      g.restore();
      g.strokeStyle = 'rgba(255,250,236,.22)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0 + 4, y0 + .8); g.lineTo(x1 - 4, y0 + .8); g.stroke();
      g.strokeStyle = 'rgba(40,36,30,.45)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0 + 3, y1 + .3); g.lineTo(x1 - 3, y1 + .3); g.lineTo(x1 + .3, y0 + 4); g.stroke();
      x += ww; } }
  /* musgo en las juntas, más en el borde de abajo (la sombra) */
  for (let i = 0; i < 900; i++) { const y = Math.floor(r() * 17) * 70 + (r() < .5 ? 0 : 68), x = r() * w; g.fillStyle = cssc(pick3(r, [[80, 120, 60], [100, 136, 64], [70, 100, 56]]), .3 + r() * .4); g.beginPath(); g.ellipse(x, y + (r() - .5) * 2, 2 + r() * 7, 1 + r() * 1.6, 0, 0, TAU); g.fill(); }
  /* donde se encharca: manchas oscuras y lisas */
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 90, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(120,120,130,.4)'); rg.addColorStop(1, 'rgba(120,120,130,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  wcTex(g, T.c.width, T.c.height, .3, .3); return T;
}
/* sillería: bloques de piedra clara con juntas, uno a uno: arista de luz arriba, sombra abajo y a la derecha, la cara con su mancha y
   su labra, algún desconchón o grieta; encima, líquenes, los regueros de la lluvia y la humedad que sube del suelo */
function ptAshlar(w, h, seed, base = [196, 186, 168]) {
  const T = tex(w, h, 1), g = T.g, r = mulberry32(seed); g.fillStyle = cssc(shc(base, -.28)); g.fillRect(0, 0, w, h);
  for (let y = 0, k = 0; y < h; y += 40, k++) for (let x = -(k % 2) * 45; x < w; x += 90) {
    const c = shc(base, (r() - .5) * .14 - (r() < .12 ? .07 : 0)), bx = x + 1.5, by = y + 1.5, bw = 87, bh = 37;
    g.fillStyle = cssc(c); g.fillRect(bx, by, bw, bh);
    g.fillStyle = cssc(shc(c, r() < .5 ? -.07 : .06), .5); g.beginPath(); g.ellipse(bx + bw * (.25 + r() * .5), by + bh * (.3 + r() * .4), 14 + r() * 22, 5 + r() * 8, 0, 0, TAU); g.fill();
    g.fillStyle = cssc(shc(c, .14), .6); g.fillRect(bx, by, bw, 2); g.fillStyle = cssc(shc(c, .08), .4); g.fillRect(bx, by, 1.6, bh);
    g.fillStyle = cssc(shc(c, -.24), .65); g.fillRect(bx, by + bh - 2.4, bw, 2.4); g.fillRect(bx + bw - 1.8, by, 1.8, bh);
    if (r() < .45) { g.strokeStyle = `rgba(70,60,52,${.12 + r() * .12})`; g.lineWidth = .7; g.beginPath(); for (let m = 0; m < 3; m++) { const sx = bx + 6 + r() * (bw - 14), sy = by + 5 + r() * (bh - 10); g.moveTo(sx, sy); g.lineTo(sx + 3 + r() * 7, sy + (r() - .5) * 2); } g.stroke(); }
    if (r() < .13) { const cx = r() < .5 ? bx : bx + bw, cy = r() < .5 ? by : by + bh, sx = cx === bx ? 1 : -1, sy = cy === by ? 1 : -1; g.fillStyle = cssc(shc(c, -.32), .75); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sx * (5 + r() * 8), cy); g.lineTo(cx, cy + sy * (4 + r() * 6)); g.fill(); }
    if (r() < .05) { g.strokeStyle = 'rgba(40,34,30,.45)'; g.lineWidth = .8; g.beginPath(); let px = bx + r() * bw, py = by; g.moveTo(px, py); while (py < by + bh) { px += (r() - .5) * 6; py += 4 + r() * 5; g.lineTo(px, Math.min(py, by + bh)); } g.stroke(); } }
  for (let i = 0; i < w * h / 3000; i++) { g.fillStyle = cssc(pick3(r, [[150, 160, 90], [200, 190, 110], [120, 130, 80], [214, 210, 190]]), .25 + r() * .3); g.beginPath(); g.ellipse(r() * w, r() * h, 1.5 + r() * 5, 1 + r() * 3, r() * 3, 0, TAU); g.fill(); }   // líquenes y salitre
  for (let i = 0; i < w / 110; i++) { const x = r() * w, L = h * (.15 + r() * .45), gr = g.createLinearGradient(0, 0, 0, L); gr.addColorStop(0, 'rgba(50,44,40,.2)'); gr.addColorStop(1, 'rgba(50,44,40,0)'); g.fillStyle = gr; g.fillRect(x, 0, 3 + r() * 9, L); }   // los regueros
  const gb = g.createLinearGradient(0, h - 120, 0, h); gb.addColorStop(0, 'rgba(60,70,50,0)'); gb.addColorStop(1, 'rgba(60,70,50,.34)'); g.fillStyle = gb; g.fillRect(0, h - 120, w, 120);
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* la nieve del patio, a su medida (x −1900…1900, z −200…2700): ondas del viento, hondonadas azules, ventisqueros contra la arquería,
   los pasillos cubiertos sin nieve y los caminos pisados de los alumnos (nieve gris y apretada, huellas y alguna losa que asoma) */
function ptSnowP() {
  const w = 3800, h = 2900, T = tex(w, h, .3), g = T.g, r = mulberry32(7361), U_ = x => x + 1900, V_ = z => 2700 - z; g.fillStyle = 'rgb(234,238,248)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 140; i++) { const x = r() * w, y = r() * h, rr = 80 + r() * 260, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .55 ? '186,200,232' : '255,255,255'},.5)`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, L = 120 + r() * 380, b = (r() - .5) * 60; g.lineWidth = 6 + r() * 8; g.strokeStyle = 'rgba(150,170,214,.2)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y + b, x + L, y); g.stroke(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x, y - 5); g.quadraticCurveTo(x + L / 2, y + b - 5, x + L, y - 5); g.stroke(); }
  /* los caminos pisados: de los arcos al centro y del centro hacia acá; alrededor del pozo */
  const paths = [[[0, 2400], [-60, 1700], [0, 900], [80, -200]], [[-1280, 2400], [-900, 1500], [-300, 950], [0, 900]], [[1280, 2400], [1180, 2080]], [[1060, 1860], [600, 1200], [0, 900]], [[-1600, 1100], [-700, 1000], [0, 900]], [[1600, 700], [700, 760], [80, 600]]];
  const line = (P, lw, col) => { g.lineWidth = lw; g.strokeStyle = col; g.beginPath(); P.forEach(([x, z], i) => i ? g.lineTo(U_(x), V_(z)) : g.moveTo(U_(x), V_(z))); g.stroke(); };
  for (const P of paths) { line(P, 150, 'rgba(206,214,230,.55)'); line(P, 80, 'rgba(176,182,196,.45)'); }
  { const c = [U_(PT.WELL.x), V_(PT.WELL.z)]; g.strokeStyle = 'rgba(180,186,200,.5)'; g.lineWidth = 70; g.beginPath(); g.ellipse(c[0], c[1], 170, 150, 0, 0, TAU); g.stroke(); }
  /* huellas y losas que asoman a lo largo de los caminos */
  for (const P of paths) for (let s = 0; s < P.length - 1; s++) { const [ax, az] = P[s], [bx, bz] = P[s + 1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, n = Math.floor(L / 34);
    for (let i = 0; i < n; i++) { const u = i / n, sd = i % 2 ? 1 : -1, lane = (Math.floor(i / 40) % 3 - 1) * 26, x = U_(ax + (bx - ax) * u - uz * (sd * 9 + lane)), y = V_(az + (bz - az) * u + ux * (sd * 9 + lane)); g.save(); g.translate(x, y); g.rotate(Math.atan2(-uz, ux) + PI / 2); g.fillStyle = 'rgba(120,130,160,.35)'; g.beginPath(); g.ellipse(0, 0, 6, 11, 0, 0, TAU); g.fill(); g.restore(); }
    for (let i = 0; i < L / 90; i++) { const u = r(), x = U_(ax + (bx - ax) * u + (r() - .5) * 50), y = V_(az + (bz - az) * u + (r() - .5) * 50); g.fillStyle = `rgba(150,142,130,${.35 + r() * .3})`; g.beginPath(); g.ellipse(x, y, 14 + r() * 26, 8 + r() * 12, r() * .4, 0, TAU); g.fill(); } }
  /* los ventisqueros contra la arquería (el borde de la nieve) y la nieve que no entra bajo los pasillos */
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.94)'; g.fillRect(0, 0, w, V_(PT.ZB) - 30); g.fillRect(0, 0, U_(-PT.X) - 30, h); g.fillRect(U_(PT.X) + 30, 0, w, h); g.globalCompositeOperation = 'source-over';
  for (const [x0, y0, x1, y1, hz] of [[U_(-PT.X) - 30, V_(PT.ZB) - 30, U_(PT.X) + 30, V_(PT.ZB) + 70, 1], [U_(-PT.X) - 30, V_(PT.ZB), U_(-PT.X) + 70, h, 0], [U_(PT.X) - 70, V_(PT.ZB), U_(PT.X) + 30, h, 0]]) {
    const gr = hz ? g.createLinearGradient(0, y0, 0, y1) : g.createLinearGradient(x0 < w / 2 ? x0 : x1, 0, x0 < w / 2 ? x1 : x0, 0); gr.addColorStop(0, 'rgba(240,244,252,.2)'); gr.addColorStop(.35, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0); }
  for (let i = 0; i < 3200; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '170,186,220'},${.4 + r() * .4})`; g.fillRect(r() * w, r() * h, 4, 4); }   // el brillo
  return T;
}
/* la arquería: un tramo de sillería con los arcos troquelados (deja ver el pasillo de detrás) */
function ptArcade(nb) {
  const w = PT.BAY * nb, h = 520, T = ptAshlar(w, h, 7311 + nb), g = T.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
  for (let i = 0; i < nb; i++) { const cx = PT.BAY * (i + .5), hw = 230; g.beginPath(); g.moveTo(cx - hw, h); g.lineTo(cx - hw, h - 330); g.arc(cx, h - 330, hw, PI, TAU); g.lineTo(cx + hw, h); g.closePath(); g.fill(); }
  g.restore(); g.strokeStyle = 'rgba(60,50,44,.8)'; g.lineWidth = 9; for (let i = 0; i < nb; i++) { const cx = PT.BAY * (i + .5); g.beginPath(); g.arc(cx, h - 330, 238, PI, TAU); g.stroke(); for (let k = 0; k < 9; k++) { const a = PI + k / 8 * PI; g.beginPath(); g.moveTo(cx + Math.cos(a) * 232, h - 330 + Math.sin(a) * 232); g.lineTo(cx + Math.cos(a) * 270, h - 330 + Math.sin(a) * 270); g.stroke(); } }
  return T;
}
/* el piso alto: sillería con ventanas ojivales (se encienden de noche: posiciones en T.wins, en cm del tramo) */
function ptUpper(nb) {
  const w = PT.BAY * nb, h = 400, T = ptAshlar(w, h, 7321 + nb, [186, 176, 160]), g = T.g, wins = [];
  for (let i = 0; i < nb; i++) { const cx = PT.BAY * (i + .5); for (const dx of [-110, 110]) { const x = cx + dx; g.fillStyle = 'rgb(44,40,54)'; g.beginPath(); g.moveTo(x - 46, 330); g.lineTo(x - 46, 150); g.quadraticCurveTo(x, 70, x + 46, 150); g.lineTo(x + 46, 330); g.fill(); g.fillStyle = 'rgb(200,190,170)'; g.fillRect(x - 54, 330, 108, 14); wins.push([x, 220]); } }
  g.fillStyle = 'rgb(150,140,126)'; g.fillRect(0, 0, w, 22); T.wins = wins; return T;
}
/* la Torre Mayor (sprite lejano): vela de piedra con goterones, ventanas y la mecha */
function ptTower() { const S = spr([-420, -3300, 420, 10], .3), g = S.g, r = mulberry32(7331), gr = g.createLinearGradient(-360, 0, 360, 0); gr.addColorStop(0, 'rgb(250,244,228)'); gr.addColorStop(.6, 'rgb(224,214,194)'); gr.addColorStop(1, 'rgb(160,150,136)');
  g.fillStyle = gr; g.fillRect(-360, -3100, 720, 3110); g.fillStyle = 'rgb(244,236,220)'; g.beginPath(); g.ellipse(0, -3100, 360, 70, 0, 0, TAU); g.fill();
  for (let k = 0; k < 9; k++) { const x = -330 + r() * 660, L = 80 + r() * 400; g.fillStyle = 'rgb(250,246,232)'; g.beginPath(); g.ellipse(x, -3100 + L / 2, 22, L / 2, 0, 0, TAU); g.fill(); }
  const wins = []; for (let k = 0; k < 8; k++) { const y = -2800 + k * 330, x = (k % 2 ? -1 : 1) * 120; g.fillStyle = 'rgb(54,48,70)'; g.beginPath(); g.moveTo(x - 40, y + 70); g.lineTo(x - 40, y - 30); g.quadraticCurveTo(x, y - 80, x + 40, y - 30); g.lineTo(x + 40, y + 70); g.fill(); wins.push([x, y]); }
  g.strokeStyle = 'rgb(46,36,32)'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, -3110); g.lineTo(10, -3200); g.stroke(); wcTex(g, S.c.width, S.c.height, .3, .22); S.wins = wins; return S; }
function patioPaint() {
  PTX.flags = ptFlags(); PTX.arcB = ptArcade(5); PTX.arcS = ptArcade(4); PTX.upB = ptUpper(5); PTX.upS = ptUpper(4); PTX.back = ptAshlar(3800, 900, 7341, [130, 122, 112]); texShade(PTX.back, [30, 26, 40], .72);
  PTX.tower = ptTower(); PTX.tree = { bare: prcTree('bare'), leaf: prcTree('leaf'), bloom: prcTree('bloom') }; PTX.snow = PRX.snow || prcSnow(); PTX.roof = prcShingles(0);
  PTX.duel = ptAshlar(1800, 400, 7351, [170, 164, 156]); PTX.snowP = ptSnowP(); PTX.wellT = ptAshlar(360, 160, 7371, [168, 160, 148]);
}
/* los charcos del patio con lluvia (x, z, rx, rz): reflejan el cielo y, de noche, las ventanas y las antorchas */
const PT_CHARCOS = [[-1280, 1500, 160, 70], [-640, 1050, 220, 80], [-90, 1750, 180, 60], [640, 1350, 240, 90], [1280, 900, 170, 70], [260, 700, 260, 80], [-1000, 600, 200, 70], [900, 2050, 150, 50]];
/* ---------- piezas vivas ---------- */
/* una antorcha-vela de pared: soporte de hierro y una vela gruesa con llama (k encendida) */
function ptTorch(t, x, y, z, k, i) {
  const p = PJ(x, y, z), s = PS(z); ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(p[0] - 10 * s, p[1] + 8 * s, 20 * s, 5 * s); ctx.fillRect(p[0] - 2 * s, p[1] + 8 * s, 4 * s, 26 * s);
  ctx.fillStyle = 'rgb(240,232,214)'; ctx.fillRect(p[0] - 7 * s, p[1] - 22 * s, 14 * s, 30 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 7 * s, p[1] - 22 * s, 4 * s, 12 * s);
  if (k > .02) { const fl = () => { const ph = t * 9 + i, h = (22 + Math.sin(ph) * 3) * s; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [c, sc] of [['255,140,50', 1], ['255,220,130', .55]]) { ctx.fillStyle = `rgba(${c},${.95 * k})`; ctx.beginPath(); ctx.moveTo(p[0] - 6 * s * sc, p[1] - 22 * s); ctx.quadraticCurveTo(p[0] - 6 * s * sc, p[1] - 22 * s - h * .5 * sc, p[0] + Math.sin(ph * 1.3) * 2 * s, p[1] - 22 * s - h * sc); ctx.quadraticCurveTo(p[0] + 6 * s * sc, p[1] - 22 * s - h * .5 * sc, p[0] + 6 * s * sc, p[1] - 22 * s); ctx.fill(); } ctx.restore(); };
    EMIT.push(fl); LGT(p[0], p[1] - 30 * s, 260 * s, '255,170,90', .5 * k * GLOWK + .08 * k); LGF(p[0], p[1] - 34 * s, 30 * s, '255,230,170', .4 * k); }
}
/* un estandarte de casa colgado (sobre pared): ondea un poco */
const PT_BANNERS = [['brasa', [196, 40, 46], [240, 190, 60]], ['cobalto', [52, 82, 184], [196, 134, 70]], ['verdin', [40, 134, 72], [206, 212, 222]], ['ambar', [240, 196, 50], [44, 40, 44]]];
function ptBanner(t, x, y, z, i, wind, h = 220) {
  const [, c1, c2] = PT_BANNERS[i % 4], s = PS(z), top = PJ(x, y, z), n = 8, w = 90 * s, sw = (k) => Math.sin(t * 2.2 + k * .8 + i) * (3 + wind * 10) * s * k / n;
  ctx.fillStyle = cssc(c1); ctx.beginPath(); ctx.moveTo(top[0] - w / 2, top[1]); ctx.lineTo(top[0] + w / 2, top[1]); for (let k = 1; k <= n; k++) ctx.lineTo(top[0] + w / 2 + sw(k), top[1] + h * s * k / n); ctx.lineTo(top[0] + sw(n), top[1] + h * s * .82); for (let k = n; k >= 1; k--) ctx.lineTo(top[0] - w / 2 + sw(k), top[1] + h * s * k / n); ctx.closePath(); ctx.fill();
  ctx.fillStyle = cssc(c2); ctx.fillRect(top[0] - w / 2, top[1], w, 10 * s); const m = [top[0] + sw(4), top[1] + h * s * .45]; ctx.beginPath(); ctx.moveTo(m[0], m[1] - 34 * s); ctx.quadraticCurveTo(m[0] + 20 * s, m[1], m[0], m[1] + 34 * s); ctx.quadraticCurveTo(m[0] - 20 * s, m[1], m[0], m[1] - 34 * s); ctx.fill();
  ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(top[0] - w * .65, top[1]); ctx.lineTo(top[0] + w * .65, top[1]); ctx.stroke();
}
/* la lluvia (px) y sus salpicaduras en el suelo del patio */
function lluvia(t, k, wind = .2, y0 = 0, zr = [300, 2300]) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; const sl = .12 + wind * .5;
  for (const [n, sp, len, a, w] of [[130, 1000, 26, .22, .9], [80, 1400, 40, .3, 1.2], [30, 2000, 70, .36, 1.7]]) { ctx.strokeStyle = `rgba(200,212,236,${a * k})`; ctx.lineWidth = w * U * 1.3; ctx.beginPath();
    for (let i = 0; i < n * k; i++) { const x = (hsh(i, sp) * (W + 300) + t * sp * sl * U) % (W + 300) - 150, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 100)) - 50; ctx.moveTo(x, y); ctx.lineTo(x - len * sl * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0(); ctx.strokeStyle = `rgba(230,236,250,${.5 * k})`; ctx.lineWidth = 1;
  for (let i = 0; i < 70 * k; i++) { const per = .5 + hsh(i, 3) * .4, ph = ((t + hsh(i, 4) * per) % per) / per, z = zr[0] + hsh(i, 5) * (zr[1] - zr[0]), x = CAM.x + (hsh(i, 6) - .5) * 2 * (SW / 2) / PS(z), c = PJ(x, y0, z), r = (4 + ph * 14) * PS(z); ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .3, 0, 0, TAU); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
/* ---------- el patio entero ---------- */
function drawPatio(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz;
  const h = o.hour ?? 12, rain = clamp(o.rain ?? 0), L = oriLight(h, rain * .8), night = L.night, snow = clamp(o.snow ?? 0), wind = o.wind ?? (.2 + rain * .6), tk = o.torches ?? clamp((night - .15) * 2), wk = o.windows ?? clamp(night * 1.4), season = o.season ?? (snow > .3 ? 'invierno' : 'otoño');
  GLOWK = clamp(night * 1.15 + .12);
  /* el cielo, la luna y la Torre Mayor */
  cielo(L.top, L.bot); estrellas(t, clamp((night - .4) * 1.6) * (1 - rain), toPx([0, PJ(0, 0, 1e6)[1]])[1]);
  if (o.moon !== false && (o.moon || (night > .5 && rain < .3))) lunaCielo(t, { x: -3600, y: -17000, r: 30, ...(o.moon || {}), sky: cssc(L.top) });
  { const T = PT.TOWER, s = PS(T.z); bill(PTX.tower, T.x, 0, T.z); const fp = PJ(T.x + 10, -3200, T.z), fh = 150 * s;
    const fl = () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [c, sc] of [['255,140,50', 1], ['255,210,110', .6], ['255,250,220', .3]]) { ctx.fillStyle = `rgba(${c},.9)`; ctx.beginPath(); const wv = Math.sin(t * 3) * 10 * s; ctx.moveTo(fp[0] - 50 * s * sc, fp[1]); ctx.quadraticCurveTo(fp[0] - 50 * s * sc, fp[1] - fh * sc * .5, fp[0] + wv, fp[1] - fh * sc); ctx.quadraticCurveTo(fp[0] + 50 * s * sc, fp[1] - fh * sc * .5, fp[0] + 50 * s * sc, fp[1]); ctx.fill(); } ctx.restore(); };
    const eaveY = PJ(0, PT.EAVE - 10, PT.ZB)[1], above = f => () => { ctx.save(); ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, eaveY + 600); ctx.clip(); f(); ctx.restore(); }; fl(); EMIT.push(above(fl)); LGT(fp[0], fp[1] - fh * .4, fh * 4, '255,170,80', .4); if (wk > .02) { const ws = PTX.tower.wins.map(([wx, wy]) => PJ(T.x + wx, wy, T.z)); EMIT.push(above(() => { ctx.fillStyle = `rgba(255,206,130,${wk})`; for (const p of ws) ctx.fillRect(p[0] - 26 * s, p[1] - 30 * s, 52 * s, 90 * s); })); } }
  /* el suelo de losas, con nieve */
  hplane(PTX.flags, -PT.XW, PT.XW, -200, PT.ZW, 0);
  if (snow > .01) { ctx.globalAlpha = snow; hplane(PTX.snowP || PTX.snow, -PT.XW, PT.XW, -200, PT.ZW, -.3); ctx.globalAlpha = 1; }
  if (rain > .2) { const P = poly3([[-PT.X, -.4, PT.ZB], [PT.X, -.4, PT.ZB], [PT.X, -.4, 0], [-PT.X, -.4, 0]]); if (P) { ctx.fillStyle = `rgba(120,140,170,${.25 * rain})`; ctx.fill(P); }
    /* los charcos: el cielo encima y, después del velo, lo que se refleja en ellos (ventanas encendidas y antorchas, invertidas bajo la arquería) */
    const pc = PT_CHARCOS.map(([x, z, rx, rz]) => poly3(Array.from({ length: 16 }, (_, j) => { const a = j / 16 * TAU; return [x + Math.cos(a) * rx * (1 + .12 * Math.sin(j * 2.3 + x)), -.6, z + Math.sin(a) * rz * (1 + .1 * Math.cos(j * 1.9))]; }))).filter(Boolean);
    for (const P of pc) { ctx.fillStyle = cssc(mixc(L.top, [150, 170, 210], .4), .5 * rain); ctx.fill(P); ctx.strokeStyle = `rgba(30,30,40,${.25 * rain})`; ctx.lineWidth = 1; ctx.stroke(P); }
    if (pc.length && (wk > .02 || tk > .02)) { const s = PS(PT.ZB), refl = [];
      if (wk > .02) PTX.upB.wins.forEach(([wx], i) => { if (hsh(i, 41) <= .7) refl.push([-PT.X + wx, 640, 860, PT.ZB, 42, '255,206,130', .4 * wk]); });
      if (tk > .02) for (let i = 0; i < 4; i++) refl.push([-PT.X + PT.BAY * (i + 1), 260, 340, PT.ZW, 14, '255,170,90', .5 * tk]);
      EMIT.push(() => { ctx.save(); const U2 = new Path2D(); for (const P of pc) U2.addPath(P); ctx.clip(U2); ctx.globalCompositeOperation = 'lighter';
        for (const [x, y0, y1, z, hw, col, a] of refl) { const p = PJ(x, y0, z), q = PJ(x, y1, z), ww = hw * PS(z), wv = Math.sin(t * 3 + x) * 2 * s, gr = ctx.createLinearGradient(0, p[1], 0, q[1]); gr.addColorStop(0, `rgba(${col},${a * rain})`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(p[0] - ww + wv, p[1], ww * 2, q[1] - p[1]); }
        ctx.restore(); }); } }
  /* los pasillos cubiertos: pared del fondo y paredes laterales (oscuras), con antorchas */
  vplane(PTX.back, [-PT.XW, PT.ZW], [PT.XW, PT.ZW], -520, 0); vplane(PTX.back, [-PT.XW, 0], [-PT.XW, PT.ZW], -520, 0); vplane(PTX.back, [PT.XW, PT.ZW], [PT.XW, 0], -520, 0);
  for (const sx of [-1, 1]) for (const y of [-520, -.2]) { const P = poly3([[sx * PT.X, y, 0], [sx * PT.XW, y, 0], [sx * PT.XW, y, PT.ZW], [sx * PT.X, y, PT.ZW]]); if (P) { ctx.fillStyle = y < -1 ? 'rgb(50,46,50)' : 'rgba(40,36,44,.55)'; ctx.fill(P); } }
  for (const y of [-520, -.2]) { const P = poly3([[-PT.XW, y, PT.ZB], [PT.XW, y, PT.ZB], [PT.XW, y, PT.ZW], [-PT.XW, y, PT.ZW]]); if (P) { ctx.fillStyle = y < -1 ? 'rgb(50,46,50)' : 'rgba(40,36,44,.55)'; ctx.fill(P); } }
  /* las puertas del pasillo: marco de piedra, tablas, herrajes con clavos, la argolla y el umbral gastado */
  for (let i = 0; i < 5; i++) { const x = -PT.X + PT.BAY * (i + .5); put(PT.ZW - 2, () => { const d = PJ(x - 70, -260, PT.ZW - 1), e = PJ(x + 70, 0, PT.ZW - 1), s = PS(PT.ZW), dw = e[0] - d[0], dh = e[1] - d[1];
      ctx.fillStyle = 'rgb(96,90,84)'; ctx.fillRect(d[0] - 12 * s, d[1] - 12 * s, dw + 24 * s, dh + 12 * s); ctx.fillStyle = 'rgba(255,250,240,.12)'; ctx.fillRect(d[0] - 12 * s, d[1] - 12 * s, dw + 24 * s, 3 * s);
      ctx.fillStyle = 'rgb(70,46,36)'; ctx.fillRect(d[0], d[1], dw, dh); ctx.fillStyle = 'rgba(30,20,16,.45)'; for (let k = 1; k < 7; k++) ctx.fillRect(d[0] + dw * k / 7 - .7 * s, d[1], 1.4 * s, dh);
      ctx.fillStyle = 'rgba(255,220,180,.07)'; for (let k = 0; k < 7; k++) ctx.fillRect(d[0] + dw * k / 7 + 2 * s, d[1], 3 * s, dh);
      ctx.fillStyle = 'rgb(40,38,42)'; for (const f of [.2, .72]) { ctx.fillRect(d[0], d[1] + dh * f, dw, 7 * s); ctx.fillStyle = 'rgb(84,80,84)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(d[0] + dw * (k + .5) / 6, d[1] + dh * f + 3.5 * s, 1.6 * s, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(40,38,42)'; }
      ctx.strokeStyle = 'rgb(50,48,52)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.arc(d[0] + dw * .5 + 16 * s, d[1] + dh * .5, 7 * s, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(30,20,16,.5)'; ctx.fillRect(d[0] + dw * .48, d[1], dw * .04, dh); ctx.fillStyle = 'rgba(20,14,20,.35)'; ctx.fillRect(d[0], e[1] - 12 * s, dw, 12 * s); });
    if (i < 4) put(PT.ZW - 3, () => ptTorch(t, -PT.X + PT.BAY * (i + 1), -300, PT.ZW - 3, tk, i)); }
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const z = 300 + PT.BAY * (i + 1); put(z, () => ptTorch(t, sx * (PT.XW - 3), -300, z, tk, i + sx * 7)); }
  /* las arquerías (frente a los pasillos) y el piso alto con sus ventanas */
  put(PT.ZB, () => { vplane(PTX.arcB, [-PT.X, PT.ZB], [PT.X, PT.ZB], -520, 0); const P = poly3([[-PT.X - 20, -520, PT.ZB], [PT.X + 20, -520, PT.ZB], [PT.X + 20, PT.EAVE, PT.ZB], [-PT.X - 20, PT.EAVE, PT.ZB]]); if (P) { ctx.save(); ctx.clip(P); vplane(PTX.upB, [-PT.X - 20, PT.ZB], [PT.X + 20, PT.ZB], PT.EAVE, -520); ctx.restore(); }
    if (wk > .02) { const s = PS(PT.ZB), ws = PTX.upB.wins.map(([wx, wy]) => PJ(-PT.X + wx, PT.EAVE + wy, PT.ZB - 1)); EMIT.push(() => { for (const [i, p] of ws.entries()) { if (hsh(i, 41) > .7) continue; ctx.fillStyle = `rgba(255,206,130,${wk * (.8 + .2 * Math.sin(t + i))})`; ctx.beginPath(); ctx.moveTo(p[0] - 44 * s, p[1] + 108 * s); ctx.lineTo(p[0] - 44 * s, p[1] - 68 * s); ctx.quadraticCurveTo(p[0], p[1] - 146 * s, p[0] + 44 * s, p[1] - 68 * s); ctx.lineTo(p[0] + 44 * s, p[1] + 108 * s); ctx.fill(); } }); }
    const a = PJ(-PT.X - 60, PT.EAVE - 10, PT.ZB - 30), b = PJ(PT.X + 60, PT.EAVE + 14, PT.ZB - 30); ctx.fillStyle = 'rgb(100,64,58)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if (snow > .05) { ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.fillRect(a[0], a[1] - 12 * PS(PT.ZB) * snow, b[0] - a[0], 14 * PS(PT.ZB) * snow); }
    if (o.banners) for (let i = 0; i < 4; i++) ptBanner(t, -PT.X + PT.BAY * (i + 1), -500, PT.ZB - 6, i, wind); });
  for (const sx of [-1, 1]) put(PT.ZB + 2, () => { const a = sx < 0 ? [-PT.X, 300] : [PT.X, PT.ZB], b = sx < 0 ? [-PT.X, PT.ZB] : [PT.X, 300]; vplane(PTX.arcS, a, b, -520, 0);
    const P = poly3([[sx * PT.X, -520, 300], [sx * PT.X, -520, PT.ZB], [sx * PT.X, PT.EAVE, PT.ZB], [sx * PT.X, PT.EAVE, 300]]); if (P) { ctx.save(); ctx.clip(P); vplane(PTX.upS, sx < 0 ? [-PT.X, 300] : [PT.X, PT.ZB], sx < 0 ? [-PT.X, PT.ZB] : [PT.X, 300], PT.EAVE, -520); ctx.restore(); }
    const e0 = PJ(sx * (PT.X + 20), PT.EAVE, 300), e1 = PJ(sx * (PT.X + 20), PT.EAVE, PT.ZB); ctx.strokeStyle = 'rgb(100,64,58)'; ctx.lineWidth = Math.max(2, 22 * PS(1300)); ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke();
    if (snow > .05) { ctx.strokeStyle = `rgba(246,250,255,${snow})`; ctx.lineWidth = Math.max(2, 10 * PS(1300) * snow); ctx.beginPath(); ctx.moveTo(e0[0], e0[1] - 10 * PS(300)); ctx.lineTo(e1[0], e1[1] - 10 * PS(PT.ZB)); ctx.stroke(); } });
  /* lo que asienta la arquería: la sombra al pie de los pilares, la imposta con volumen entre los arcos y el piso alto, y su nieve */
  put(PT.ZB + 1, () => { for (const sx of [-1, 1]) { rinconSombra([sx * PT.X, 300], [sx * PT.X, PT.ZB], { h: 34, d: 60, a: .26 + snow * .08 }); cornisa3D([sx * PT.X, 300], [sx * PT.X, PT.ZB], -546, { h: 16, d: 12, sh: 22, col: [176, 166, 150] }); } });
  put(PT.ZB - 1, () => { rinconSombra([-PT.X, PT.ZB], [PT.X, PT.ZB], { h: 34, d: 70, a: .28 + snow * .08 }); cornisa3D([-PT.X - 20, PT.ZB], [PT.X + 20, PT.ZB], -546, { h: 16, d: 12, sh: 22, col: [176, 166, 150] });
    if (snow > .05) { const P = poly3([[-PT.X - 20, -551, PT.ZB - 12], [PT.X + 20, -551, PT.ZB - 12], [PT.X + 20, -545 + 3 * snow, PT.ZB - 12], [-PT.X - 20, -545 + 3 * snow, PT.ZB - 12]]); if (P) { ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.fill(P); } } });
  /* el árbol viejo y el pozo */
  put(PT.TREE.z, () => { const S = season === 'invierno' ? PTX.tree.bare : season === 'primavera' ? PTX.tree.bloom : PTX.tree.leaf; sombraContacto(PT.TREE.x - 120, PT.TREE.x + 120, PT.TREE.z - 30, PT.TREE.z + 30, { round: true, r: 50, a: .3 }); oriSway(S, PT.TREE.x, PT.TREE.z, wind, t, { k: 1.3 });
    const p = PJ(PT.TREE.x, 0, PT.TREE.z), s = PS(PT.TREE.z); ctx.fillStyle = 'rgb(140,134,124)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 120 * s, 26 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(60,54,50,.5)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,250,240,.18)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 3 * s, 116 * s, 22 * s, 0, PI, TAU); ctx.fill();
    if (snow > .1 && season === 'invierno') for (const [x, y] of S.tips) { if (hsh(x, y) > .5) continue; const q = PJ(PT.TREE.x + x * 1.3, y * 1.3, PT.TREE.z); ctx.fillStyle = `rgba(246,250,255,${.9 * snow})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], 11 * s, 4 * s, 0, PI, TAU); ctx.fill(); } });
  put(PT.WELL.z, () => { const W0 = PT.WELL; sombraContacto(W0.x - 90, W0.x + 90, W0.z - 90, W0.z + 90, { r: 34, a: .5 }); box3({ x0: W0.x - 90, x1: W0.x + 90, y0: -80, y1: 0, z0: W0.z - 90, z1: W0.z + 90 }, { front: PTX.wellT || [150, 142, 130], top: [70, 70, 80], left: PTX.wellT || [130, 122, 112], right: PTX.wellT || [130, 122, 112] });
    { const s = PS(W0.z), a = PJ(W0.x - 92, -84, W0.z - 92), b = PJ(W0.x + 92, -76, W0.z - 92); ctx.fillStyle = snow > .3 ? 'rgba(246,250,255,.95)' : 'rgb(182,174,160)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(30,26,34,.3)'; ctx.fillRect(a[0], b[1], b[0] - a[0], 4 * s); }
    { const s = PS(W0.z), c = PJ(W0.x, -170, W0.z), q = PJ(W0.x, -96, W0.z); ctx.strokeStyle = 'rgb(150,130,96)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(100,72,50)'; ctx.fillRect(q[0] - 12 * s, q[1], 24 * s, 18 * s); ctx.fillStyle = 'rgb(50,48,52)'; ctx.fillRect(q[0] - 13 * s, q[1] + 3 * s, 26 * s, 3 * s); ctx.fillRect(q[0] - 13 * s, q[1] + 12 * s, 26 * s, 3 * s); const ax = PJ(W0.x - 80, -170, W0.z), bx = PJ(W0.x + 80, -170, W0.z); ctx.strokeStyle = 'rgb(80,60,46)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(ax[0], ax[1]); ctx.lineTo(bx[0], bx[1]); ctx.stroke(); }
    for (const dx of [-80, 80]) { const a = PJ(W0.x + dx, -240, W0.z), b = PJ(W0.x + dx, -80, W0.z); ctx.strokeStyle = 'rgb(80,60,46)'; ctx.lineWidth = Math.max(1, 10 * PS(W0.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const r0 = PJ(W0.x - 120, -240, W0.z), r1 = PJ(W0.x + 120, -300, W0.z), s = PS(W0.z); ctx.fillStyle = 'rgb(110,64,56)'; ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo((r0[0] + r1[0]) / 2, r1[1]); ctx.lineTo(r1[0], r0[1]); ctx.fill();
    if (snow > .05) { ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.beginPath(); ctx.moveTo(r0[0], r0[1] - 2 * s); ctx.lineTo((r0[0] + r1[0]) / 2, r1[1] - 6 * s); ctx.lineTo(r1[0], r0[1] - 2 * s); ctx.lineTo((r0[0] + r1[0]) / 2, r1[1] + 4 * s); ctx.fill(); } });
  /* la pista de duelo del Torneo de Chispas */
  if (o.duel) { const D = PT.DUEL; put(D.z1, () => { sombraContacto(D.x0, D.x1, D.z0, D.z1, { r: 30, a: .45 }); box3({ x0: D.x0, x1: D.x1, y0: D.y, y1: 0, z0: D.z0, z1: D.z1 }, { front: [130, 124, 116], left: [110, 104, 98], right: [110, 104, 98] }); hplane(PTX.duel, D.x0, D.x1, D.z0, D.z1, D.y);
      { const a = PJ(D.x0, D.y, D.z0), b = PJ(D.x1, D.y + 4, D.z0); ctx.fillStyle = 'rgba(255,250,240,.25)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); if (snow > .05) { ctx.fillStyle = `rgba(246,250,255,${snow * .9})`; ctx.fillRect(a[0], a[1] - 3 * PS(D.z0), b[0] - a[0], 5 * PS(D.z0)); } }
      const C = poly3(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU; return [Math.cos(a) * 160, D.y - .5, 1450 + Math.sin(a) * 110]; })); if (C) { ctx.strokeStyle = 'rgba(250,246,236,.8)'; ctx.lineWidth = Math.max(1, 4 * PS(1450)); ctx.stroke(C); }
      for (const x of [-700, 700]) { const a = PJ(x, D.y - .5, D.z0 + 40), b = PJ(x, D.y - .5, D.z1 - 40); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
    [[-980, 1200], [980, 1200], [-980, 1700], [980, 1700]].forEach(([x, z], i) => put(z, () => { const a = PJ(x, -360, z), b = PJ(x, 0, z), s = PS(z); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ptBanner(t, x, -340, z, i, wind, 160); })); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  nieve(t, o.fall ?? 0, wind);
  lluvia(t, rain, wind);
  if (L.tint[0] + L.tint[1] + L.tint[2] < 762) velo(L.tint);
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
