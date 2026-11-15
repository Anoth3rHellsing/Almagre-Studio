/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · EL ESTANQUE DEL PARQUE EN INVIERNO (de noche, en fiesta y de día)
   Planta (cm, la cámara mira hacia +z):
     · orilla de acá: nieve de z 0 a 640, con el camino pisado en z 380–520, bancos, farolas, arbustos, papelera y huellas;
     · el estanque helado: elipse de centro (0, 1500), radio 2300 × 820 (z 680…2320); juncos helados en el borde,
       el pantalán de madera a la derecha (x 1500…1900, z 760…1200) y una barca boca abajo con nieve;
     · orilla de allá: nieve de z 2300 a 3300, pinos y árboles desnudos; el Invernadero (x −1700, z 3600) y el kiosco de patines;
     · al fondo: los tejados nevados de Almagre (z 9000) y el Pico Nevado (z 40000) con el balneario y el cable del teleférico.
   drawEstanque(t, o): o.night 0…1, o.fiesta (farolillos, puestos, pancarta, brasero), o.dawn (mañana), o.snow (nieve que cae 0…1),
     o.freeze 0…1 (la ola de escarcha: todo azul), o.hole ([x, z] del agujero del taladro), o.cracks ([x, z, u]), o.items(put, t), o.fx(t).
   La gente sobre el hielo está en y 0 entre z 700 y 1600; en la orilla de acá, z 380–600.
   ===================================================================== */
const EQ = { CX: 0, CZ: 1500, RX: 2300, RZ: 820, Z0: -4000, ZF: 3300, X0: -5200, X1: 5200,
  LAMPS: [[-2300, 560], [-900, 560], [600, 560], [2100, 560], [-1500, 2420], [300, 2440], [1900, 2400]], BENCHES: [[-3000, 600], [2500, 610]],
  JETTY: { x0: 1500, x1: 1840, z0: 820, z1: 1240 }, STALL: { x: 1350, z: 420 }, BRAZIER: { x: 500, z: 470 }, SNOWMAN: { x: -420, z: 700 } };
const EQX = {};
const iceIn = (x, z, m = 1) => ((x - EQ.CX) / (EQ.RX * m)) ** 2 + ((z - EQ.CZ) / (EQ.RZ * m)) ** 2 < 1;
/* ---------- pintores ---------- */
function paintNieveSuelo(w, h, seed) {   /* nieve: blanco con sombras azules del viento, huellas viejas, ramitas y hojas secas que asoman */
  const T = tex(w, h, .8), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(236,242,250)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rx = 80 + r() * 260, ry = 14 + r() * 40, gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, `rgba(${r() < .6 ? '176,196,226' : '255,255,255'},${.25 + r() * .25})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, a = r() * TAU; for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(150,170,206,.25)'; g.beginPath(); g.ellipse(x + Math.cos(a) * k * 26 + (k % 2 ? 6 : -6), y + Math.sin(a) * k * 26, 5, 8, a, 0, TAU); g.fill(); } }
  g.strokeStyle = 'rgba(90,70,56,.55)'; g.lineWidth = 1.4; for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 18, y - 4 - r() * 8); g.stroke(); }
  for (let i = 0; i < 50; i++) { g.fillStyle = cssc(pick3(r, [[176, 110, 60], [150, 96, 50], [196, 150, 80]]), .5); g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 4, 2 + r() * 2, r() * 3, 0, TAU); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${.4 + r() * .6})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }   // brillos
  return T;
}
function paintCaminoPisado(w, h, seed) {   /* el camino: nieve aplastada, gris azulada, con roderas, huellas y la grava que asoma */
  const T = tex(w, h, .8), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(206,214,226)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { g.fillStyle = cssc(pick3(r, [[150, 140, 130], [120, 116, 110], [176, 170, 160]]), .5); g.beginPath(); g.ellipse(r() * w, r() * h, 2 + r() * 3, 1.5 + r() * 2, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 260; i++) { const x = r() * w, y = h * (.2 + r() * .6); g.fillStyle = 'rgba(160,176,200,.45)'; g.beginPath(); g.ellipse(x, y, 5, 8, r(), 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let x = 0; x < w; x += 4) { g.fillRect(x, 0, 4, 3 + Math.sin(x * .05) * 3 + r() * 4); g.fillRect(x, h - 4 - Math.sin(x * .07) * 3 - r() * 4, 4, 8); }
  return T;
}
function paintHielo(w, h, seed) {   /* el hielo: hielo negro donde es profundo, blanco lechoso en la orilla, ventisqueros, rayas de patines, grietas y burbujas atrapadas */
  const T = tex(w, h, .7), g = T.g, r = mulberry32(seed), gr = g.createRadialGradient(w / 2, h * .55, 40, w / 2, h / 2, w * .55); gr.addColorStop(0, 'rgb(70,104,136)'); gr.addColorStop(.6, 'rgb(130,166,196)'); gr.addColorStop(1, 'rgb(206,224,240)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rx = 80 + r() * 220; wcWash(g, wob(ellP(x, y, rx, rx * (.25 + r() * .3), 22), rx * .2, i + seed, .02, true, 14), [44, 74, 104], .25, { reserve: false, mode: 'source-over', amt: 2, seed: i, edge: false }); }
  for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, rx = 60 + r() * 300, ry = 6 + r() * 22; g.fillStyle = `rgba(240,248,255,${.3 + r() * .4})`; g.beginPath(); g.ellipse(x, y, rx, ry, (r() - .5) * .3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(236,246,255,.45)'; g.lineWidth = 1; for (let i = 0; i < 120; i++) { const x = r() * w, y = r() * h, R = 60 + r() * 300, a0 = r() * TAU; g.beginPath(); g.ellipse(x, y, R, R * .3, 0, a0, a0 + .5 + r() * 1.4); g.stroke(); }
  g.strokeStyle = 'rgba(250,254,255,.7)'; for (let i = 0; i < 18; i++) { let x = r() * w, y = r() * h, a = r() * TAU; g.lineWidth = .8 + r(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (r() - .5) * 1.1; x += Math.cos(a) * 26; y += Math.sin(a) * 14; g.lineTo(x, y); if (r() < .3) { g.moveTo(x, y); g.lineTo(x + Math.cos(a + 1.2) * 18, y + Math.sin(a + 1.2) * 10); g.moveTo(x, y); } } g.stroke(); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; for (let k = 0; k < 8; k++) { g.fillStyle = `rgba(250,252,255,${.5 + r() * .5})`; g.beginPath(); g.arc(x + (r() - .5) * 30, y + (r() - .5) * 12, 1 + r() * 3, 0, TAU); g.fill(); } }
  for (let i = 0; i < 24; i++) { g.fillStyle = cssc(pick3(r, [[176, 110, 60], [150, 96, 50], [120, 80, 40]]), .55); g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 3); g.beginPath(); g.ellipse(0, 0, 6, 3, 0, 0, TAU); g.fill(); g.restore(); }
  return T;
}
function paintPinoNevado(seed, hgt = 900) {
  const w = hgt * .56, S = spr([-w / 2 - 20, -hgt - 20, w / 2 + 20, 10], .45), g = S.g, r = mulberry32(seed), tiers = 7;
  g.fillStyle = 'rgb(70,52,40)'; g.fillRect(-14, -80, 28, 84);
  for (let i = 0; i < tiers; i++) { const u = i / tiers, yb = -60 - u * (hgt - 120), wt = w / 2 * (1 - u * .82), ht = (hgt - 60) / tiers * 1.6, col = shc([40, 76, 64], (r() - .5) * .12);
    const pts = [[-wt, yb], [-wt * .5, yb - ht * .45], [0, yb - ht], [wt * .5, yb - ht * .45], [wt, yb], [wt * .6, yb - 10], [0, yb - 16], [-wt * .6, yb - 10]];
    wcWash(g, wob(pts, 6, i + seed, .04, true, 10), col, .9, { reserve: false, mode: 'source-over', amt: 2, seed: i + seed, edge: true, edgeA: .3, step: 10 });
    const sn = [[-wt * .9, yb - 6], [-wt * .45, yb - ht * .45 - 4], [0, yb - ht - 2], [wt * .45, yb - ht * .45 - 4], [wt * .9, yb - 6], [wt * .5, yb - ht * .3 + 4], [0, yb - ht * .62], [-wt * .5, yb - ht * .3 + 4]];
    wcWash(g, wob(sn, 5, i + seed + 50, .05, true, 8), [246, 250, 255], .95, { reserve: false, mode: 'source-over', amt: 2, seed: i + seed + 9, edge: true, edgeA: .15, step: 8 });
    g.fillStyle = 'rgba(170,196,226,.5)'; g.beginPath(); g.ellipse(wt * .3, yb - ht * .3, wt * .3, 5, -.3, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S;
}
function paintArbolDesnudo(seed, hgt = 1000) {   /* árbol sin hojas: ramas en tinta y la nieve encima de cada rama */
  const S = spr([-hgt * .5, -hgt - 20, hgt * .5, 10], .5), g = S.g, r = mulberry32(seed); g.lineCap = 'round';
  const br = (x, y, a, L, w, d) => { if (d > 6 || L < 12) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, mx = (x + x2) / 2 + (r() - .5) * L * .2, my = (y + y2) / 2;
    g.strokeStyle = 'rgb(58,48,44)'; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx, my, x2, y2); g.stroke();
    if (Math.abs(Math.cos(a)) > .25 || d > 1) { g.strokeStyle = 'rgba(248,252,255,.95)'; g.lineWidth = Math.max(1.5, w * .55); g.beginPath(); g.moveTo(x, y - w * .45); g.quadraticCurveTo(mx, my - w * .5, x2, y2 - w * .4); g.stroke(); }
    const n = d < 2 ? 3 : 2; for (let k = 0; k < n; k++) br(x2, y2, a + (r() - .5) * 1.4 + (k - (n - 1) / 2) * .5, L * (.6 + r() * .18), w * .62, d + 1); };
  br(0, 0, -PI / 2 + (r() - .5) * .1, hgt * .32, hgt * .045, 0);
  wcTex(g, S.c.width, S.c.height, .2, .2); return S;
}
function paintArbusto(seed) { const S = spr([-120, -110, 120, 6], .7), g = S.g, r = mulberry32(seed);
  for (let i = 0; i < 9; i++) { const x = (r() - .5) * 160, y = -40 - r() * 40, rr = 30 + r() * 30; wcWash(g, wob(ellP(x, y, rr, rr * .7, 16), 6, i + seed, .04, true, 10), [60, 84, 70], .85, { reserve: false, mode: 'source-over', amt: 2, seed: i, edge: true, edgeA: .2 }); }
  for (let i = 0; i < 8; i++) { const x = (r() - .5) * 170, y = -66 - r() * 30, rr = 26 + r() * 26; wcWash(g, wob(ellP(x, y, rr, rr * .45, 14), 5, i + seed + 30, .04, true, 8), [248, 252, 255], .95, { reserve: false, mode: 'source-over', amt: 2, seed: i + 40, edge: true, edgeA: .12 }); }
  return S; }
function paintFarolNieve() { const S = spr([-30, -400, 30, 4], 1.6), g = S.g, iron = 'rgb(34,34,40)'; g.fillStyle = iron; g.fillRect(-5, -340, 10, 340); g.fillRect(-14, -26, 28, 26); for (let k = 0; k < 4; k++) g.fillRect(-8, -120 - k * 50, 16, 4);
  g.beginPath(); g.moveTo(-20, -340); g.lineTo(20, -340); g.lineTo(14, -368); g.lineTo(-14, -368); g.closePath(); g.fill(); g.fillStyle = 'rgba(250,236,200,.95)'; g.fillRect(-12, -366, 24, 24); g.fillStyle = iron; g.beginPath(); g.moveTo(-19, -368); g.lineTo(19, -368); g.lineTo(0, -384); g.closePath(); g.fill();
  g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.ellipse(0, -384, 16, 7, 0, PI, TAU); g.fill(); g.beginPath(); g.ellipse(-14, -26, 10, 4, 0, PI, TAU); g.ellipse(14, -26, 10, 4, 0, PI, TAU); g.fill();
  g.strokeStyle = 'rgba(214,236,252,.9)'; g.lineWidth = 2; for (const x of [-16, -6, 8, 17]) { g.beginPath(); g.moveTo(x, -341); g.lineTo(x + .5, -330 - (x % 3) * 2); g.stroke(); } return S; }
function paintBancoNieve() { const S = spr([-110, -90, 110, 4], 1.2), g = S.g; g.fillStyle = 'rgb(30,30,34)'; for (const x of [-90, 80]) { g.fillRect(x, -44, 8, 44); g.fillRect(x - 2, -86, 6, 44); }
  g.fillStyle = 'rgb(130,86,56)'; for (let k = 0; k < 3; k++) g.fillRect(-100, -48 + k * 0, 200, 4); for (let k = 0; k < 3; k++) g.fillRect(-100, -84 + k * 12, 200, 7);
  g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.moveTo(-104, -48); g.quadraticCurveTo(0, -66, 104, -48); g.lineTo(104, -44); g.lineTo(-104, -44); g.fill(); g.beginPath(); g.moveTo(-102, -84); g.quadraticCurveTo(0, -96, 102, -84); g.lineTo(102, -82); g.lineTo(-102, -82); g.fill(); return S; }
function paintInvernaderoNieve() {   /* el Invernadero del parque: bóvedas de hierro y vidrio con la nieve encima; las ventanas guardan su sitio para la luz de noche */
  const S = spr([-900, -760, 900, 10], .55), g = S.g; S.wins = [];
  const vault = (cx, w, h) => { g.fillStyle = 'rgba(150,180,190,.85)'; g.beginPath(); g.moveTo(cx - w, 0); g.lineTo(cx - w, -h * .55); g.quadraticCurveTo(cx - w, -h, cx, -h); g.quadraticCurveTo(cx + w, -h, cx + w, -h * .55); g.lineTo(cx + w, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgb(40,46,50)'; g.lineWidth = 5; g.stroke(); g.lineWidth = 2.4; for (let k = -4; k <= 4; k++) { const x = cx + k * w / 5; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, -h * .55 - (1 - (k / 5) ** 2) * h * .45 + 4); g.stroke(); S.wins.push([x - w / 10 + 4, -h * .5, w / 5 - 8, h * .45]); } for (const y of [-h * .2, -h * .42]) { g.beginPath(); g.moveTo(cx - w, y); g.lineTo(cx + w, y); g.stroke(); }
    g.fillStyle = 'rgb(246,250,255)'; g.beginPath(); g.moveTo(cx - w * .9, -h * .7); g.quadraticCurveTo(cx - w * .7, -h * 1.02, cx, -h - 18); g.quadraticCurveTo(cx + w * .7, -h * 1.02, cx + w * .9, -h * .7); g.quadraticCurveTo(cx, -h * .86, cx - w * .9, -h * .7); g.fill(); };
  vault(-520, 360, 520); vault(520, 360, 520); vault(0, 280, 740);
  g.fillStyle = 'rgb(40,46,50)'; g.fillRect(-10, -800, 20, 60); g.fillStyle = 'rgb(246,250,255)'; g.fillRect(-900, -24, 1800, 34);
  return S; }
function paintAlmagreNieve() {   /* los tejados de Almagre con nieve, chimeneas y la torre del reloj; las ventanas se guardan para encenderlas de noche */
  const S = spr([-6000, -1800, 6000, 10], .16), g = S.g, r = mulberry32(77); S.wins = [];
  for (let i = 0; i < 46; i++) { const x = -6000 + i * 262 + r() * 60, w = 200 + r() * 140, h = 500 + r() * 700, wall = pick3(r, [[226, 196, 160], [214, 160, 120], [236, 216, 186], [196, 140, 110], [230, 206, 150]]);
    g.fillStyle = cssc(wall); g.fillRect(x, -h, w, h); g.fillStyle = cssc(shc(wall, -.15)); g.fillRect(x + w * .8, -h, w * .2, h);
    g.fillStyle = 'rgb(160,80,64)'; g.beginPath(); g.moveTo(x - 20, -h); g.lineTo(x + w / 2, -h - 180 - r() * 60); g.lineTo(x + w + 20, -h); g.fill();
    g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.moveTo(x - 24, -h + 4); g.lineTo(x + w / 2, -h - 190); g.lineTo(x + w + 24, -h + 4); g.lineTo(x + w * .8, -h - 20); g.lineTo(x + w / 2, -h - 120); g.lineTo(x + w * .2, -h - 20); g.fill();
    if (r() < .6) { const cx = x + w * (.2 + r() * .5); g.fillStyle = 'rgb(140,90,70)'; g.fillRect(cx, -h - 200, 30, 120); g.fillStyle = 'rgb(248,252,255)'; g.fillRect(cx - 4, -h - 206, 38, 12); }
    for (let fy = 0; fy < Math.floor(h / 220); fy++) for (let fx = 0; fx < 2; fx++) { const wx = x + 30 + fx * (w - 100) / 1.2, wy = -h + 80 + fy * 220; g.fillStyle = 'rgb(70,70,90)'; g.fillRect(wx, wy, 60, 90); S.wins.push([wx, wy, 60, 90]); } }
  g.fillStyle = 'rgb(220,200,170)'; g.fillRect(-150, -1700, 300, 1700); g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.moveTo(-200, -1700); g.lineTo(0, -1800); g.lineTo(200, -1700); g.fill(); g.fillStyle = 'rgb(250,246,230)'; g.beginPath(); g.arc(0, -1450, 90, 0, TAU); g.fill(); S.clock = [0, -1450];
  wcTex(g, S.c.width, S.c.height, .15, .15); return S; }
function paintPicoNevado() {   /* la montaña: roca azulada, nieve, el bosque en la falda; arriba, el balneario con su luz azul, y el teleférico */
  const S = spr([-30000, -16200, 30000, 10], .025), g = S.g, r = mulberry32(55);
  const ridge = (x0, x1, top, col, seed) => { const pts = [[x0, 0]]; for (let i = 0; i <= 60; i++) { const u = i / 60, x = lerp(x0, x1, u), e = Math.exp(-(Math.abs(u - .5) ** 1.1) / .16); pts.push([x, -top * e - FBM(u * 6, seed) * top * .12]); } pts.push([x1, 0]); wcWash(g, pts, col, .95, { reserve: false, mode: 'source-over', amt: 120, seed, edge: false, step: 300 }); return pts; };
  ridge(-30000, 30000, 8000, [160, 178, 206], 3); const P = ridge(-26000, 26000, 15000, [132, 150, 184], 7);
  g.save(); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.clip();
  for (let i = 0; i < 70; i++) { const x = (r() - .5) * 30000, y = -5000 - r() * 10000; g.fillStyle = 'rgba(250,252,255,.85)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1400 + r() * 1800, y + 2600); g.lineTo(x - 1200 - r() * 1600, y + 2800); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(248,252,255,.95)'; g.beginPath(); g.moveTo(-9000, -9600); g.lineTo(0, -15100); g.lineTo(9000, -9600); g.lineTo(5000, -9000); g.lineTo(0, -10600); g.lineTo(-4000, -9200); g.closePath(); g.fill();
  for (let i = 0; i < 260; i++) { const x = (r() - .5) * 46000, y = -r() * 7000; g.fillStyle = cssc(pick3(r, [[44, 70, 70], [56, 84, 76], [36, 60, 60]]), .9); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 260, y + 900); g.lineTo(x - 260, y + 900); g.fill(); g.fillStyle = 'rgba(248,252,255,.9)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 90, y + 300); g.lineTo(x - 90, y + 300); g.fill(); }
  g.restore();
  /* el balneario arriba y el cable del teleférico que baja hacia el pueblo */
  S.spa = [0, -15300]; g.fillStyle = 'rgb(200,226,246)'; g.fillRect(-700, -15700, 1400, 500); g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.moveTo(-860, -15660); g.lineTo(0, -16000); g.lineTo(860, -15660); g.fill();
  g.strokeStyle = 'rgba(40,40,50,.8)'; g.lineWidth = 50; g.beginPath(); g.moveTo(600, -15400); g.quadraticCurveTo(9000, -7000, 22000, -400); g.stroke(); for (const u of [.3, .55, .8]) { const x = lerp(600, 22000, u), y = lerp(-15400, -400, u) + Math.sin(u * PI) * 3000; g.fillStyle = 'rgb(60,60,70)'; g.fillRect(x - 60, y, 120, 1500); }
  S.cable = [[600, -15400], [9000, -7000], [22000, -400]];
  return S; }
function paintCasetaChoco() {   /* el puesto de Valeria: caseta de madera con tejadillo nevado, rótulo y tazas */
  const S = spr([-170, -330, 170, 4], 1.0), g = S.g; g.fillStyle = 'rgb(150,96,60)'; g.fillRect(-150, -240, 300, 240); for (let x = -150; x < 150; x += 20) { g.fillStyle = x % 40 ? 'rgb(136,86,54)' : 'rgb(160,104,66)'; g.fillRect(x, -240, 20, 240); }
  g.fillStyle = 'rgb(60,40,30)'; g.fillRect(-130, -200, 260, 90); g.fillStyle = 'rgb(255,214,150)'; g.fillRect(-124, -194, 248, 80);
  g.fillStyle = 'rgb(120,74,46)'; g.fillRect(-160, -110, 320, 16); g.fillStyle = 'rgb(200,60,70)'; g.beginPath(); g.moveTo(-180, -240); g.lineTo(0, -320); g.lineTo(180, -240); g.closePath(); g.fill();
  g.fillStyle = 'rgb(248,252,255)'; g.beginPath(); g.moveTo(-186, -238); g.lineTo(0, -326); g.lineTo(186, -238); g.lineTo(150, -232); g.lineTo(0, -300); g.lineTo(-150, -232); g.closePath(); g.fill();
  g.fillStyle = 'rgb(250,240,220)'; g.fillRect(-120, -270, 240, 30); g.fillStyle = 'rgb(120,60,40)'; g.font = '700 22px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHOCOLATE CALIENTE', 0, -255);
  for (let i = 0; i < 5; i++) { g.fillStyle = cssc(FAROL_COL[i]); g.fillRect(-100 + i * 44, -128, 18, 18); g.fillStyle = 'rgb(110,60,34)'; g.fillRect(-98 + i * 44, -128, 14, 4); }
  return S; }
function estanquePaint() {
  EQX.snow = paintNieveSuelo(2600, 1300, 801); EQX.path = paintCaminoPisado(2600, 140, 802); EQX.ice = paintHielo(2400, 900, 803);
  EQX.pines = [0, 1, 2, 3].map(i => paintPinoNevado(810 + i, 800 + i * 140)); EQX.bare = [0, 1, 2].map(i => paintArbolDesnudo(820 + i, 900 + i * 160)); EQX.bush = [0, 1].map(i => paintArbusto(830 + i));
  EQX.lamp = paintFarolNieve(); EQX.bench = paintBancoNieve(); EQX.gh = paintInvernaderoNieve(); EQX.town = paintAlmagreNieve(); EQX.peak = paintPicoNevado(); EQX.stall = paintCasetaChoco();
  /* versiones de noche de lo lejano (las luces se pintan encima) */
  for (const k of ['town', 'peak', 'gh']) { const S = EQX[k], c = mk(S.c.width, S.c.height); c.getContext('2d').drawImage(S.c, 0, 0); EQX[k + 'N'] = { ...S, c }; nightBake(EQX[k + 'N'], '70,84,140', 1); }
  for (const k of ['pines', 'bare']) EQX[k + 'N'] = EQX[k].map(S => { const c = mk(S.c.width, S.c.height); c.getContext('2d').drawImage(S.c, 0, 0); const N = { ...S, c }; nightBake(N, '90,104,160', 1); return N; });
}
/* el cielo: noche con estrellas y luna, o mañana de invierno (dawn) */
function estanqueCielo(t, N, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .62);
  g.addColorStop(0, cssc(mixc([150, 186, 226], [10, 14, 34], N))); g.addColorStop(1, cssc(mixc(o.dawn ? [252, 226, 206] : [226, 232, 240], [44, 50, 86], N))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (N > .3) { for (let i = 0; i < 120; i++) { const x = ((hsh(i, 1) * W * 1.4 - CAM.x * .01) % W + W) % W, y = hsh(i, 2) * H * .45; ctx.fillStyle = `rgba(255,255,240,${(N - .3) * (.3 + .7 * hsh(i, 3)) * (.7 + .3 * Math.sin(t * 2 + i))})`; ctx.fillRect(x, y, 1.6, 1.6); }
    const mx = W * .78 - CAM.x * .004, my = H * .14; const gr = ctx.createRadialGradient(mx, my, 10, mx, my, H * .16); gr.addColorStop(0, `rgba(230,236,255,${.35 * N})`); gr.addColorStop(1, 'rgba(230,236,255,0)'); ctx.fillStyle = gr; ctx.fillRect(mx - H * .2, my - H * .2, H * .4, H * .4); ctx.fillStyle = `rgba(244,246,236,${N})`; ctx.beginPath(); ctx.arc(mx, my, H * .035, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* ---------- el decorado ---------- */
function drawEstanque(t, o = {}) {
  lightsBegin(); T0(); const N = clamp(o.night ?? 0), fz = clamp(o.freeze ?? 0), fi = o.fiesta ? 1 : 0; EQX.emit = [];
  estanqueCielo(t, N, o);
  /* lo lejano: el Pico Nevado y Almagre (con sus ventanas de noche) */
  { const y0 = CAM.y; bill(N > .5 ? EQX.peakN : EQX.peak, 9000, 0, 60000); const sp = EQX.peak.spa, p = PJ(9000 + sp[0], sp[1], 60000), s = PS(60000); if (N > .3) { LGF(p[0], p[1], 600 * s, '150,210,255', .5 * N); ctx.fillStyle = 'rgba(170,230,255,.9)'; ctx.fillRect(p[0] - 300 * s, p[1] - 200 * s, 600 * s, 160 * s); }
    if (o.sledLights) { const q = PJ(9000 + 3000, -12000 + o.sledLights * 11000, 60000); ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.4, 0, TAU); ctx.fill(); LGF(q[0], q[1], 40, '220,240,255', .8); }
    CAM.y = y0; }
  bill(N > .5 ? EQX.townN : EQX.town, 0, 0, 9000);
  if (N > .2) { const S = EQX.town, s = PS(9000); for (const [i, q] of S.wins.entries()) if (hsh(i, 41) < .55) { const a = PJ(q[0], q[1], 8999); ctx.fillStyle = `rgba(255,206,130,${.9 * N})`; ctx.fillRect(a[0], a[1], q[2] * s, q[3] * s); }
    const c = PJ(S.clock[0], S.clock[1], 8999); LGF(c[0], c[1], 140 * s, '255,240,200', .5 * N); }
  /* el suelo nevado y el camino de acá */
  for (let k = -2; k < 2; k++) hplane(EQX.snow, k * 2600, k * 2600 + 2600, EQ.Z0, EQ.ZF, 0);
  for (let k = -2; k < 2; k++) hplane(EQX.path, k * 2600, k * 2600 + 2600, 380, 520, -.2);
  /* el hielo (recortado a la elipse) y su orilla */
  { const ring = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * TAU; return [EQ.CX + Math.cos(a) * EQ.RX, -.4, EQ.CZ + Math.sin(a) * EQ.RZ]; });
    ctx.save(); if (clip3(ring)) { hplane(EQX.ice, EQ.CX - EQ.RX, EQ.CX + EQ.RX, EQ.CZ - EQ.RZ, EQ.CZ + EQ.RZ, -.4);
      if (N > .05) for (const [x, z] of EQ.LAMPS) { const p = PJ(x, -.4, Math.min(z + 200, 2200)), s = PS(z); ctx.fillStyle = `rgba(255,200,130,${.18 * N})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 40 * s, 300 * s, 0, 0, TAU); ctx.fill(); }
      if (fz > 0) { ctx.fillStyle = `rgba(230,246,255,${.5 * fz})`; ctx.fillRect(-SW, -600, SW * 2, 1200); }
      if (o.cracks) for (const c of o.cracks) grietas(c[0], c[1], c[2], 6, 420, c[3] ?? 3);
      if (o.hole) { const [hx, hz] = o.hole, P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return [hx + Math.cos(a) * 16, -.5, hz + Math.sin(a) * 10]; })); if (P) { ctx.fillStyle = 'rgb(20,36,54)'; ctx.fill(P); } } }
    ctx.restore();
    const P = poly3(ring); if (P) { ctx.strokeStyle = 'rgba(250,252,255,.95)'; ctx.lineWidth = Math.max(2, 28 * PS(EQ.CZ)); ctx.stroke(P); ctx.strokeStyle = 'rgba(150,176,210,.6)'; ctx.lineWidth = Math.max(1, 6 * PS(EQ.CZ)); ctx.stroke(P); } }
  /* juncos helados en la orilla */
  for (let i = 0; i < 70; i++) { const a = hsh(i, 61) * TAU, x = EQ.CX + Math.cos(a) * EQ.RX * 1.01, z = EQ.CZ + Math.sin(a) * EQ.RZ * 1.01; if (z < 1000 && x > -2500 && x < 1900) continue;
    put(z, () => { const s = PS(z), b = PJ(x, 0, z); ctx.strokeStyle = 'rgb(120,104,70)'; ctx.lineWidth = Math.max(1, 2.2 * s); for (let k = 0; k < 4; k++) { const tp = PJ(x + (k - 1.5) * 8 + Math.sin(t + i) * 2, -(46 + hsh(i * 4 + k, 3) * 40), z); ctx.beginPath(); ctx.moveTo(b[0] + (k - 1.5) * 3 * s, b[1]); ctx.lineTo(tp[0], tp[1]); ctx.stroke(); if (k === 1) { ctx.fillStyle = 'rgb(110,70,40)'; ctx.fillRect(tp[0] - 2.5 * s, tp[1], 5 * s, 16 * s); ctx.fillStyle = 'rgb(248,252,255)'; ctx.fillRect(tp[0] - 3 * s, tp[1] - 1 * s, 6 * s, 3 * s); } } }); }
  /* el pantalán con nieve y la barca boca abajo */
  put(EQ.JETTY.z1, () => { const J = EQ.JETTY; for (let z = J.z0; z < J.z1; z += 40) box3({ x0: J.x0, x1: J.x1, y0: -36, y1: -30, z0: z, z1: z + 36 }, { front: [120, 84, 60], top: [236, 242, 250] }); for (const [x, z] of [[J.x0, J.z0], [J.x1, J.z0], [J.x0, J.z1 - 20], [J.x1, J.z1 - 20]]) box3({ x0: x - 8, x1: x + 8, y0: -50, y1: 10, z0: z - 8, z1: z + 8 }, { front: [90, 62, 44], top: [248, 252, 255], left: [70, 48, 34], right: [70, 48, 34] }); });
  put(620, () => { const x = 2300, z = 620, s = PS(z), a = PJ(x - 140, -40, z), b = PJ(x + 140, 0, z); ctx.fillStyle = 'rgb(60,90,120)'; ctx.beginPath(); ctx.moveTo(a[0], b[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - 20 * s, b[0], b[1]); ctx.fill(); ctx.fillStyle = 'rgb(248,252,255)'; ctx.beginPath(); ctx.moveTo(a[0] + 10 * s, b[1] - 20 * s); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - 34 * s, b[0] - 10 * s, b[1] - 20 * s); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1], a[0] + 10 * s, b[1] - 20 * s); ctx.fill(); });
  /* la orilla de allá: el Invernadero, pinos y árboles desnudos; de noche, el Invernadero brilla por dentro */
  put(3600, () => { bill(N > .5 ? EQX.ghN : EQX.gh, -1700, 0, 3600); if (N > .2) { const s = PS(3600); for (const q of EQX.gh.wins) { const a = PJ(-1700 + q[0], q[1], 3599); ctx.fillStyle = `rgba(255,214,140,${.35 * N})`; ctx.fillRect(a[0], a[1], q[2] * s, q[3] * s); } const c = PJ(-1700, -300, 3599); LGT(c[0], c[1], 900 * s, '255,200,120', .35 * N); } });
  const TR = [[-3600, 2700, 'p', 0], [-2900, 3000, 'b', 0], [-2200, 2600, 'p', 1], [-800, 3100, 'p', 2], [-300, 2700, 'b', 1], [500, 2900, 'p', 3], [1100, 2650, 'b', 2], [1800, 3050, 'p', 0], [2600, 2700, 'p', 1], [3300, 3000, 'b', 0], [4100, 2750, 'p', 2],
    [-4300, 900, 'p', 3], [-3800, 1500, 'b', 1], [4200, 1100, 'p', 1], [3700, 1700, 'b', 2], [-4700, 300, 'b', 2], [3200, 260, 'p', 0]];
  for (const [x, z, k, i] of TR) put(z, () => bill(k === 'p' ? (N > .5 ? EQX.pinesN : EQX.pines)[i] : (N > .5 ? EQX.bareN : EQX.bare)[i], x, 0, z));
  for (const [x, z, i] of [[-2600, 520, 0], [-3500, 300, 1], [3000, 560, 0], [3600, 420, 1], [-3400, 600, 1]]) put(z, () => bill(EQX.bush[i], x, 0, z));
  /* bancos, farolas (con su luz de noche) y la papelera */
  for (const [x, z] of EQ.BENCHES) put(z, () => bill(EQX.bench, x, 0, z));
  for (const [x, z] of EQ.LAMPS) put(z, () => { bill(EQX.lamp, x, 0, z); if (N > .05) { const p = PJ(x, -354, z), s = PS(z), lit = 1 - fz * .8; LGT(p[0], p[1], 340 * s, '255,200,130', .6 * N * lit); LGT(p[0], PJ(x, 0, z)[1], 300 * s, '255,190,120', .35 * N * lit); LGF(p[0], p[1], 30 * s, '255,236,190', .7 * N * lit);
      /* después del velo: el farol encendido (los cuatro cristales con su cuerpo) y, si está junto al hielo, su reflejo */
      const a = PJ(x - 12, -366, z - 1), b = PJ(x + 12, -342, z - 1), k = N * lit; EQX.emit.push(() => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(255,214,140,${.5 * k})`); g.addColorStop(1, `rgba(255,170,90,${.4 * k})`); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = `rgba(255,250,230,${.7 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); eqBrillo(p, 26 * s, [255, 210, 150], .55 * k); });
      if (z > EQ.CZ + EQ.RZ - 300 || z < EQ.CZ - EQ.RZ + 300) eqReflejo(x, Math.max(EQ.CZ - EQ.RZ + 40, Math.min(z, EQ.CZ + EQ.RZ - 40)), 300, [255, 200, 130], .5 * k); } });
  put(500, () => { const x = -2050, z = 500, s = PS(z); box3({ x0: x - 22, x1: x + 22, y0: -80, y1: 0, z0: z - 20, z1: z + 20 }, { front: [60, 90, 70], top: [248, 252, 255], left: [46, 70, 54], right: [46, 70, 54] }); });
  /* la fiesta: el puesto de chocolate, el brasero, la pancarta y los farolillos sobre el hielo */
  if (fi) {
    put(EQ.STALL.z, () => { bill(EQX.stall, EQ.STALL.x, 0, EQ.STALL.z); if (N > .05) { const p = PJ(EQ.STALL.x, -150, EQ.STALL.z - 1), s = PS(EQ.STALL.z); LGT(p[0], p[1], 300 * s, '255,200,130', .55 * N * (1 - fz * .7)); } const st = PJ(EQ.STALL.x + 60, -120, EQ.STALL.z - 2); steamPuffs(t, toPx(st)[0], toPx(st)[1], 26 * PS(EQ.STALL.z) * U, 1 - fz, { n: 10 }); });
    put(EQ.BRAZIER.z, () => { const B = EQ.BRAZIER, s = PS(B.z), b = PJ(B.x, -60, B.z); ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(b[0] - 26 * s, b[1], 52 * s, 20 * s); ctx.fillRect(b[0] - 3 * s, b[1] + 20 * s, 6 * s, 40 * s);
      const fl = (1 - fz) ; for (let i = 0; i < 6; i++) { const ph = (t * 3 + i * .3) % 1, x = b[0] + (i - 2.5) * 7 * s, y = b[1] - ph * 40 * s; ctx.fillStyle = `rgba(255,${160 + i * 12},70,${(1 - ph) * fl})`; ctx.beginPath(); ctx.ellipse(x, y, 6 * s * (1 - ph * .5), 12 * s * (1 - ph * .4), 0, 0, TAU); ctx.fill(); }
      if (fl > .05) { LGT(b[0], b[1] - 20 * s, 380 * s, '255,170,80', .6 * N * fl); LGF(b[0], b[1] - 10 * s, 40 * s, '255,220,150', .6 * fl); } if (fz > .3) { ctx.fillStyle = `rgba(200,230,255,${fz})`; ctx.fillRect(b[0] - 26 * s, b[1] - 6 * s, 52 * s, 8 * s); } });
    put(2350, () => { const a = PJ(-700, -420, 2350), b = PJ(700, -340, 2350), s = PS(2350); for (const x of [-700, 700]) { const p = PJ(x, 0, 2350), q = PJ(x, -440, 2350); ctx.strokeStyle = 'rgb(90,62,44)'; ctx.lineWidth = Math.max(1, 8 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(60,110,170)'; ctx.font = `${Math.max(4, 54 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FIESTA DEL PRIMER HIELO', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); });
    for (const [A, B] of [[EQ.LAMPS[0], EQ.LAMPS[1]], [EQ.LAMPS[1], EQ.LAMPS[2]], [EQ.LAMPS[2], EQ.LAMPS[3]], [EQ.LAMPS[4], EQ.LAMPS[5]], [EQ.LAMPS[5], EQ.LAMPS[6]], [EQ.LAMPS[1], EQ.LAMPS[4]], [EQ.LAMPS[2], EQ.LAMPS[5]]])
      eqFarolillos(t, A, B, -330, 9, { on: N, cold: fz });
    /* las bombillas de la pancarta */
    put(2349, () => { const lit = N * (1 - fz); for (let i = 0; i <= 14; i++) { const x = lerp(-690, 690, i / 14), p = PJ(x, -426, 2349), s = PS(2349), on = lit * (.75 + .25 * Math.sin(t * 3 + i * 1.7)); ctx.fillStyle = 'rgb(50,46,40)'; ctx.fillRect(p[0] - 2 * s, p[1] - 9 * s, 4 * s, 4 * s); ctx.fillStyle = cssc(mixc([90, 90, 96], [255, 236, 190], on)); ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.8, 7 * s), 0, TAU); ctx.fill();
      if (on > .05) EQX.emit.push(() => eqBrillo(p, 26 * s, [255, 226, 160], .8 * on)); } });
  }
  if (o.items) o.items(put, t);
  flush();
  /* noche: velo azul (la escarcha lo vuelve más frío) y luces encima */
  if (N > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], mixc([136, 150, 204], [100, 140, 206], fz), N)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  else if (o.dawn) tint([255, 236, 214], .25);
  if (fz > .01) tint([170, 210, 250], .35 * fz);
  /* lo que brilla, después del velo: faroles, farolillos, bombillas y sus reflejos en el hielo */
  for (const f of EQX.emit) { f(); T0(); } EQX.emit.length = 0;
  lightsComp(0); if (o.fx) o.fx(t); lightsComp(1);
  if ((o.snow ?? 0) > .01) nieve(t, o.snow, { camx: CAM.x * PS(1000) * U * .2 });
}
/* ---------- las luces con cuerpo de la fiesta (la pasada de calidad) ---------- */
/* un brillo nítido a resolución completa (el de la capa de luces va a media resolución y emborrona): p en pantalla, r el radio */
function eqBrillo(p, r, col, k) { if (k < .02 || r < .3) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, cssc(col, .9 * k)); g.addColorStop(.25, cssc(col, .35 * k)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore(); }
/* el reflejo de una luz en el hielo: una estela vertical que tiembla, en el hielo a la profundidad z (se pinta después del velo) */
function eqReflejo(x, z, L, col, k) { if (k < .02 || z - CAM.z < 30) return; const p = PJ(x, -.5, z), q = PJ(x, -.5, z - L), s = PS(z); EQX.emit.push(() => { const h = Math.max(4, q[1] - p[1]); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, p[1], 0, p[1] + h); g.addColorStop(0, cssc(col, .32 * k)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; for (let i = 0; i < 4; i++) { const w = (10 - i * 2) * s, y0 = p[1] + i * h * .18; ctx.fillRect(p[0] - w + Math.sin(T * 2 + i + x) * 2 * s, y0, w * 2, h * (1 - i * .2)); } ctx.restore(); }); }
/* los farolillos de papel en un hilo entre dos postes, cada uno a su profundidad (con el hilo recto de antes, un farolillo de la orilla de acá
   se dibujaba detrás de quien patinaba en el centro). Cada farolillo: cuerpo de papel con sus costillas, tapas oscuras y borla; encendido, su luz
   (LGT), el cuerpo que brilla después del velo y su reflejo en el hielo. o.on 0…1, o.cold 0…1 (helados: azules y apagados) */
function eqFarolillos(t, A, B, y, n, o = {}) { const on = o.on ?? 1, cold = clamp(o.cold ?? 0), sag = o.sag ?? 60, lit = on * (1 - cold), P3 = u => [lerp(A[0], B[0], u), y + Math.sin(u * PI) * sag, lerp(A[1], B[1], u)];
  /* el hilo, en tramos (cada uno a su profundidad) */
  for (let i = 0; i < n; i++) put(Math.max(P3(i / n)[2], P3((i + 1) / n)[2]) - 4, () => { ctx.strokeStyle = 'rgba(40,36,40,.85)'; ctx.lineWidth = Math.max(.6, 1.2 * PS(P3((i + .5) / n)[2])); ctx.beginPath(); for (let k = 0; k <= 4; k++) { const q = P3((i + k / 4) / n); if (q[2] - CAM.z < 12) continue; const pp = PJ(...q); k ? ctx.lineTo(pp[0], pp[1]) : ctx.moveTo(pp[0], pp[1]); } ctx.stroke(); });
  for (let i = 1; i < n; i++) { const [x, yy, z] = P3(i / n); if (z - CAM.z < 20) continue; put(z - 5, () => { const s = PS(z), sw = Math.sin(t * 1.6 + i + x * .01) * 2 * s, p = PJ(x, yy + 22, z), c = [p[0] + sw, p[1]], col = mixc(FAROL_COL[i % 6], [170, 200, 230], cold), rx = 13 * s, ry = 16 * s;
      ctx.strokeStyle = 'rgba(40,36,40,.85)'; ctx.lineWidth = Math.max(.5, .8 * s); ctx.beginPath(); ctx.moveTo(p[0], PJ(x, yy, z)[1]); ctx.lineTo(c[0], c[1] - ry); ctx.stroke();
      const g = ctx.createRadialGradient(c[0] - rx * .2, c[1] - ry * .1, 0, c[0], c[1], rx * 1.1); g.addColorStop(0, cssc(mixc(shc(col, -.25), [255, 246, 220], lit * .8))); g.addColorStop(1, cssc(shc(col, lit > .3 ? .05 : -.3))); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, ry, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = cssc(shc(col, -.35), .55); ctx.lineWidth = Math.max(.4, .7 * s); for (const f of [-.5, 0, .5]) { ctx.beginPath(); ctx.ellipse(c[0], c[1] + f * ry, rx * Math.sqrt(1 - f * f), ry * .12, 0, 0, PI); ctx.stroke(); }
      ctx.fillStyle = 'rgba(40,36,40,.9)'; ctx.fillRect(c[0] - rx * .45, c[1] - ry - 2.5 * s, rx * .9, 3 * s); ctx.fillRect(c[0] - rx * .4, c[1] + ry - .5 * s, rx * .8, 2.5 * s); ctx.fillStyle = cssc(shc(col, -.2)); ctx.fillRect(c[0] - .7 * s, c[1] + ry + 2 * s, 1.4 * s, 6 * s);
      if (cold > .3) { ctx.fillStyle = `rgba(240,250,255,${cold})`; ctx.fillRect(c[0] - rx, c[1] - ry - 1 * s, rx * 2, 3.5 * s); }
      if (lit > .02) { LGT(c[0], c[1], 90 * s, `${col[0]},${col[1]},${col[2]}`, .4 * lit); const cc = c.slice(), ke = lit * clamp(rx * U / 7, .35, 1); EQX.emit.push(() => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createRadialGradient(cc[0], cc[1], 0, cc[0], cc[1], rx); g2.addColorStop(0, cssc(mixc(col, [255, 250, 230], .6), .75 * ke)); g2.addColorStop(.7, cssc(col, .4 * ke)); g2.addColorStop(1, cssc(col, .1 * ke)); ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(cc[0], cc[1], rx * .92, ry * .92, 0, 0, TAU); ctx.fill(); ctx.restore(); eqBrillo(cc, 40 * s, col, .5 * ke); });   /* lo que brilla después del velo no sabe de profundidad: los farolillos lejanos (pequeños) brillan menos, así lo que pasa por delante apenas se nota */
        if (iceIn(x, z, .97)) eqReflejo(x, z, 220, col, .6 * lit); } }); } }
