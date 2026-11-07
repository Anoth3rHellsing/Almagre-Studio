/* =====================================================================
   MAPAS DE ALMAGRE · LA RESERVA NATURAL DEL INVERNADERO (por dentro; zona compartida entre películas)
   Es el Invernadero de Cristal y Hierro del parque (vapor-y-bit/43_parque.js) visto desde dentro.
   Planta (cm, la cámara entra por la puerta y mira hacia +z):
     · la nave: x −900…900, de z 150 (puerta) a z 3300 (testero de vidrio); muros de vidrio de 520 de alto y bóveda
       de medio punto hasta y −1150; costillas de hierro cada 330;
     · la pasarela de madera por el centro (x −150…150) y parterres de tierra a los lados;
     · el estanque en x −560…560, z 1350…2150 (agua en y 4), con nenúfares, carpas y un puente de madera sobre la pasarela;
     · el rincón de Hortensia (x 520…860, z 500…800): macetas, regadera y semilleros; siempre vivo.
   drawReserva(t, o): o.ren (0 abandonada: vidrios rotos, plantas secas, estanque vacío … 1 reserva viva), o.dusk (0…1 atardecer),
     o.items(put, t), o.fx(t), o.sign (cartel de la entrada; por defecto si ren > .8), o.apartar (0…1: las plantas se arriman al vidrio).
   Personajes: en la pasarela y 0 (z 300…1300 y 2200…3000); sobre el puente y −30 (z 1350…2150).
   ===================================================================== */
const RSV = { X0: -900, X1: 900, Z0: 150, ZE: 3300, HW: 520, HV: 1150, RIB: 330, PATH: 150, POND: { x0: -560, x1: 560, z0: 1350, z1: 2150 }, CORNER: { x: 690, z: 650 } };
const RSVX = {};
/* la sección de la nave: muro recto hasta HW y luego medio arco hasta la clave */
const rsvArc = (k, n, side) => { const u = k / n, a = u * PI / 2, r = RSV.X1; return [side * r * Math.cos(a), -RSV.HW - (RSV.HV - RSV.HW) * Math.sin(a)]; };
/* pintar una planta y su versión seca (una vez): pinta en S y en D con otra paleta */
function rsvPlant(kind, seed, dry) {
  const r = mulberry32(seed), box = { palm: [-380, -900, 380, 4], monstera: [-200, -300, 200, 4], fern: [-180, -170, 180, 4], bird: [-140, -260, 140, 4], orchid: [-80, -120, 80, 4], bush: [-160, -180, 160, 4] }[kind], S = spr(box, .9), g = S.g;
  const G = dry ? [[150, 130, 80], [130, 110, 70], [170, 150, 96]] : [[56, 130, 70], [70, 150, 80], [40, 110, 60], [96, 170, 90]];
  const leaf = (x, y, a, L, w) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .5, -w, L, 0); g.quadraticCurveTo(L * .5, w, 0, 0); g.fill(); g.strokeStyle = cssc(shc(G[0], dry ? -.2 : .3), .6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); };
  if (kind === 'palm') { g.strokeStyle = dry ? 'rgb(120,100,80)' : 'rgb(110,90,66)'; g.lineWidth = 24; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -360, 0, -700); g.stroke();
    for (let k = 0; k < (dry ? 5 : 11); k++) { const a = -PI / 2 + (k - 5) * .32, L = 300 + r() * 60; for (let q = 1; q < 16; q++) { const u = q / 16, x = Math.cos(a) * L * u, y = -700 + Math.sin(a) * L * u * .55 + u * u * 160; leaf(x, y, a + (dry ? 1.9 : 1.4), 70 * (1 - u * .4), 8); leaf(x, y, a - (dry ? 1.9 : 1.4) + PI, -70 * (1 - u * .4) * -1, 8); } } }
  else if (kind === 'monstera') for (let k = 0; k < (dry ? 4 : 9); k++) { const a = -PI / 2 + (k - 4) * .35, L = 160 + r() * 90, ex = Math.cos(a) * L, ey = -40 + Math.sin(a) * L; g.strokeStyle = 'rgb(60,110,60)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(ex * .3, ey * .6, ex, ey); g.stroke(); g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.ellipse(ex, ey, 56, 44, a, 0, TAU); g.fill(); if (!dry) { g.save(); g.globalCompositeOperation = 'destination-out'; for (let h = 0; h < 4; h++) { g.beginPath(); g.ellipse(ex + Math.cos(a + 1.6) * (h - 1.5) * 18, ey + Math.sin(a + 1.6) * (h - 1.5) * 18, 6, 14, a + .3, 0, TAU); g.fill(); } g.restore(); } }
  else if (kind === 'fern') for (let k = 0; k < (dry ? 5 : 12); k++) { const a = -PI / 2 + (k - 5.5) * .24, L = 120 + r() * 50; for (let q = 1; q < 12; q++) { const u = q / 12, x = Math.cos(a) * L * u, y = Math.sin(a) * L * u + u * u * 70; leaf(x, y, a + 1.2, 26 * (1 - u * .6), 5); leaf(x, y, a - 1.2, 26 * (1 - u * .6), 5); } }
  else if (kind === 'bird') { for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * .25; leaf(0, 0, a, 180 + r() * 60, 26); } if (!dry) for (let k = 0; k < 3; k++) { const x = (k - 1) * 50, y = -200 - k * 10; g.fillStyle = 'rgb(250,140,40)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y - 30); g.lineTo(x + 20, y - 4); g.closePath(); g.fill(); g.fillStyle = 'rgb(90,90,220)'; g.beginPath(); g.moveTo(x + 10, y - 6); g.lineTo(x + 30, y - 40); g.lineTo(x + 26, y - 6); g.closePath(); g.fill(); } }
  else if (kind === 'orchid') { leaf(0, 0, -2.6, 60, 14); leaf(0, 0, -.5, 60, 14); g.strokeStyle = 'rgb(80,120,70)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(30, -80, 50, -100); g.stroke(); if (!dry) for (let k = 0; k < 5; k++) { const x = 18 + k * 8, y = -50 - k * 11; g.fillStyle = k % 2 ? 'rgb(240,150,220)' : 'rgb(250,200,240)'; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,60,140)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } }
  else { for (let i = 0; i < (dry ? 10 : 26); i++) { const x = (r() - .5) * 260, y = -40 - r() * 120, rr = 24 + r() * 26; g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.ellipse(x, y, rr, rr * .8, 0, 0, TAU); g.fill(); } if (!dry) for (let i = 0; i < 18; i++) { g.fillStyle = pick3(r, ['rgb(250,120,150)', 'rgb(255,220,90)', 'rgb(250,250,240)', 'rgb(150,140,250)']); g.beginPath(); g.arc((r() - .5) * 240, -50 - r() * 110, 6, 0, TAU); g.fill(); } }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S;
}
/* la vidriera de un muro lateral (u a lo largo del muro, de la puerta al fondo; v de arriba a abajo): pies de hierro en cada
   costilla, tres vidrios por tramo con dos travesaños, una banda de arquillos y círculos de hierro arriba, el zócalo de ladrillo
   abajo; el vidrio es translúcido con brillos y gotas de condensación. dirty = la versión abandonada (vidrio pardo, mugre, huecos rotos). */
function paintVidriera(w, h, dirty) {
  const T = tex(w, h, .9), g = T.g, r = mulberry32(dirty ? 433 : 431), bay = RSV.RIB, iron = dirty ? 'rgb(70,56,46)' : 'rgb(34,48,44)', zb = 60;
  /* el vidrio */ const gg = g.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, dirty ? 'rgba(170,160,120,.5)' : 'rgba(210,240,232,.26)'); gg.addColorStop(1, dirty ? 'rgba(130,120,90,.62)' : 'rgba(190,226,214,.34)'); g.fillStyle = gg; g.fillRect(0, 0, w, h - zb);
  for (let i = 0; i < w / 40; i++) { const x = r() * w; g.fillStyle = `rgba(255,255,255,${dirty ? .05 : .12 + r() * .1})`; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 30 + r() * 40, 0); g.lineTo(x - 60, h - zb); g.lineTo(x - 90 - r() * 40, h - zb); g.fill(); }
  for (let i = 0; i < w * 1.2; i++) { const x = r() * w, y = h - zb - Math.pow(r(), 2.5) * (h - zb); g.fillStyle = `rgba(255,255,255,${.2 + r() * .3})`; g.beginPath(); g.arc(x, y, .6 + r() * 1.4, 0, TAU); g.fill(); }
  if (dirty) { for (let i = 0; i < w / 6; i++) { g.fillStyle = `rgba(80,66,40,${r() * .25})`; g.beginPath(); g.arc(r() * w, r() * (h - zb), 4 + r() * 20, 0, TAU); g.fill(); } }
  /* los vidrios rotos (abandonada): huecos con aristas */
  if (dirty) { g.save(); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w / 260; i++) { const x = r() * w, y = 40 + r() * (h - zb - 120), s = 20 + r() * 40; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + r() * .6; g.lineTo(x + Math.cos(a) * s * (.5 + r()), y + Math.sin(a) * s * (.5 + r())); } g.fill(); } g.restore(); }
  /* el hierro: pies, montantes, travesaños, la banda de arquillos */
  g.strokeStyle = iron; g.fillStyle = iron;
  for (let x = 0; x <= w; x += bay) { g.fillRect(x - 6, 0, 12, h); for (let k = 1; k < 3; k++) g.fillRect(x + bay * k / 3 - 2.5, 0, 5, h - zb); }
  for (const y of [70, (h - zb) * .5, h - zb - 4]) g.fillRect(0, y - 2.5, w, 5);
  g.lineWidth = 3; for (let x = 0; x < w; x += bay / 3) { const cx = x + bay / 6, R = bay / 6 - 4; g.beginPath(); g.arc(cx, 70, R, PI, TAU); g.stroke(); g.beginPath(); g.arc(cx, 40, 9, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(cx - R, 70); g.quadraticCurveTo(cx, 20, cx + R, 70); g.stroke(); }
  g.fillRect(0, 0, w, 8);
  /* el zócalo de ladrillo */ const B = matBrick(w, zb, { seed: 437 }); g.drawImage(B.c, 0, h - zb, w, zb); g.fillStyle = 'rgba(50,40,30,.4)'; g.fillRect(0, h - zb, w, 4);
  if (!dirty) { g.fillStyle = 'rgba(60,110,70,.5)'; for (let i = 0; i < w / 8; i++) { const x = r() * w; g.beginPath(); g.ellipse(x, h - zb + 2, 6 + r() * 10, 3 + r() * 5, 0, PI, TAU); g.fill(); } }
  /* el hierro con cuerpo: un filete de luz a la izquierda de cada montante y sombra a la derecha (son tubos, no rayas) */
  for (let x = 0; x <= w; x += bay) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x - 6, 0, 2.2, h); g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(x + 2.6, 0, 3.4, h);
    for (let k = 1; k < 3; k++) { const xx = x + bay * k / 3; g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(xx - 2.5, 0, 1, h - zb); g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(xx + 1.1, 0, 1.4, h - zb); } }
  for (const y of [70, (h - zb) * .5, h - zb - 4]) { g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, y - 2.5, w, .9); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, y + 1.3, w, 1.2); }
  /* óxido: sube por el pie de cada montante desde el zócalo y chorrea bajo los travesaños */
  for (let x = 0; x <= w; x += bay / 3) { const post = Math.abs(x % bay) < 1 || Math.abs(x % bay - bay) < 1, L = (dirty ? 60 : 22) + r() * (dirty ? 90 : 34), rg = g.createLinearGradient(0, h - zb - L, 0, h - zb); rg.addColorStop(0, 'rgba(150,76,30,0)'); rg.addColorStop(1, `rgba(150,76,30,${dirty ? .8 : .6})`); g.fillStyle = rg; g.fillRect(x - (post ? 6 : 2.5), h - zb - L, post ? 12 : 5, L); }
  for (const y of [70, (h - zb) * .5]) for (let x = 0; x < w; x += bay / 3) { if (r() < .45) continue; const L = 6 + r() * (dirty ? 40 : 18), rg = g.createLinearGradient(0, y, 0, y + L); rg.addColorStop(0, `rgba(150,76,30,${dirty ? .7 : .45})`); rg.addColorStop(1, 'rgba(150,76,30,0)'); g.fillStyle = rg; g.fillRect(x + 8 + r() * (bay / 3 - 16), y + 2, 1.5 + r() * 2, L); }
  if (!dirty) {
    /* vaho en el bajo de cada vidrio (sube del zócalo húmedo) con regueros que lo limpian, y musgo en las esquinas de los cristales */
    for (let x = 0; x < w; x += bay / 3) { const x0 = x + 2.5, ww = bay / 3 - 5, y1 = h - zb - 4, vh = 40 + r() * 34, gv = g.createLinearGradient(0, y1 - vh, 0, y1); gv.addColorStop(0, 'rgba(236,246,244,0)'); gv.addColorStop(1, 'rgba(236,246,244,.44)'); g.fillStyle = gv; g.fillRect(x0, y1 - vh, ww, vh);
      g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = .4; for (let k = 0; k < 3; k++) { const xx = x0 + 6 + r() * (ww - 12), L = 10 + r() * vh; g.fillRect(xx, y1 - L, 1.2 + r(), L); } g.restore();
      for (const [cx, cy, up] of [[x0 + 1, y1 - 1, 0], [x0 + ww - 1, y1 - 1, 0], [x0 + 1, (h - zb) * .5 - 3, 0], [x0 + ww - 1, (h - zb) * .5 - 3, 0], [x0 + 1, 74, 1], [x0 + ww - 1, 74, 1]]) { if (r() < .45) continue; const rr = (up ? 3 : 4) + r() * (up ? 5 : 9); g.fillStyle = cssc(pick3(r, [[70, 110, 60], [96, 130, 70], [60, 96, 60]]), .55); g.beginPath(); g.ellipse(cx, cy, rr, rr * .7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(160,190,120,.3)'; g.beginPath(); g.arc(cx + (cx < x0 + 3 ? 1 : -1) * rr * .4, cy - rr * .3, rr * .35, 0, TAU); g.fill(); } }
  }
  return T;
}
/* la tierra de los parterres: mantillo oscuro con corteza de pino, piedritas y perlita, hojas secas, manchas de humedad y las líneas de goteo
   del riego de Hortensia (tubo negro con sus goteros); la sombra de la pasarela a los dos lados y la tierra apelmazada contra los muros */
function rsvTierra(w, h, seed) {
  const T = tex(w, h, 1), g = T.g, r = mulberry32(seed), base = [84, 62, 44];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(base, -.06))); gr.addColorStop(1, cssc(shc(base, .04))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 110, c = r() < .55 ? [50, 36, 28] : [124, 100, 70], rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, cssc(c, .38)); rg.addColorStop(1, cssc(c, 0)); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < w * h / 150; i++) { const x = r() * w, y = r() * h, L = 2 + r() * 5, ww = 1 + r() * 1.6, c = shc(pick3(r, [[110, 74, 48], [90, 60, 40], [130, 92, 60], [70, 48, 36], [150, 110, 70]]), (r() - .5) * .2); g.save(); g.translate(x, y); g.rotate(r() * PI); g.fillStyle = cssc(c); g.fillRect(-L / 2, -ww / 2, L, ww); g.fillStyle = 'rgba(255,230,190,.25)'; g.fillRect(-L / 2, -ww / 2, L, .5); g.restore(); }
  for (let i = 0; i < w * h / 900; i++) { const x = r() * w, y = r() * h, rr = .7 + r() * 1.6; g.fillStyle = 'rgba(40,28,20,.35)'; g.beginPath(); g.ellipse(x + .4, y + .7, rr, rr * .5, 0, 0, TAU); g.fill(); g.fillStyle = cssc(pick3(r, [[160, 150, 136], [200, 196, 186], [120, 110, 100]])); g.beginPath(); g.ellipse(x, y, rr, rr * .75, r() * 3, 0, TAU); g.fill(); }
  for (let i = 0; i < w * h / 2600; i++) { const x = r() * w, y = r() * h, s = 2.5 + r() * 3.5, c = pick3(r, [[196, 140, 60], [170, 96, 44], [140, 110, 60]]); g.save(); g.translate(x, y); g.rotate(r() * TAU); g.fillStyle = cssc(c, .9); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .5, s, 0); g.quadraticCurveTo(0, s * .5, -s, 0); g.fill(); g.strokeStyle = cssc(shc(c, -.35), .6); g.lineWidth = .3; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); g.restore(); }
  for (const x of [w * .14, w * .28, w * .72, w * .86]) { const wob = y => x + Math.sin(y * .02 + x) * 3 + N2(y * .01, x) * 4; g.strokeStyle = 'rgba(20,16,14,.75)'; g.lineWidth = 1.3; g.beginPath(); for (let y = 0; y <= h; y += 12) g.lineTo(wob(y), y); g.stroke();
    for (let y = 10; y < h; y += 46) { const xx = wob(y); g.fillStyle = 'rgb(60,56,52)'; g.fillRect(xx - 1.6, y - 1, 3.2, 2); const rg = g.createRadialGradient(xx, y, 0, xx, y, 9); rg.addColorStop(0, 'rgba(40,28,22,.4)'); rg.addColorStop(1, 'rgba(40,28,22,0)'); g.fillStyle = rg; g.fillRect(xx - 9, y - 9, 18, 18); } }
  const uc = w / 2, pw = w * RSV.PATH / (RSV.X1 - RSV.X0); g.globalCompositeOperation = 'multiply';
  for (const s of [-1, 1]) { const x0 = uc + s * pw, gg = g.createLinearGradient(x0, 0, x0 + s * 34, 0); gg.addColorStop(0, 'rgba(40,30,40,.5)'); gg.addColorStop(1, 'rgba(40,30,40,0)'); g.fillStyle = gg; g.fillRect(Math.min(x0, x0 + s * 34), 0, 34, h); }
  for (const s of [0, 1]) { const gg = g.createLinearGradient(s ? w : 0, 0, s ? w - 36 : 36, 0); gg.addColorStop(0, 'rgba(40,30,40,.45)'); gg.addColorStop(1, 'rgba(40,30,40,0)'); g.fillStyle = gg; g.fillRect(s ? w - 36 : 0, 0, 36, h); }
  g.globalCompositeOperation = 'source-over'; wcTex(g, T.c.width, T.c.height, .3, .3); return T;
}
/* la pasarela: tablones de verdad (matBoardwalk, a lo ancho), el centro gastado por los pasos, musgo en las rendijas junto al estanque
   y los cercos de humedad donde se encharca el riego. La misma textura hace de tablero del puente */
function rsvPasarela() {
  const T = matBoardwalk(300, 2400, { seed: 402, c: [170, 126, 84], plank: 17, len: 340, gap: 1.1, along: 'x', bleach: .1, d: 1 }), g = T.g, r = mulberry32(404), V = z => (RSV.ZE - z) / (RSV.ZE - RSV.Z0) * 2400;
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(240,226,200)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .035; g.lineWidth = 150 - k * 22; g.beginPath(); g.moveTo(150, -20); g.lineTo(150, 2420); g.stroke(); } g.restore();
  for (let i = 0; i < 160; i++) { const y = V(RSV.POND.z1 + 80) + r() * (V(RSV.POND.z0 - 80) - V(RSV.POND.z1 + 80)), x = r() < .5 ? r() * 40 : 300 - r() * 40; g.fillStyle = cssc(pick3(r, [[86, 120, 60], [110, 140, 70], [70, 100, 56]]), .5 + r() * .4); g.beginPath(); g.ellipse(x, y, 1.5 + r() * 3, .8 + r() * 1.4, 0, 0, TAU); g.fill(); }
  for (const [x, z, rr] of [[110, 640, 46], [210, 1180, 40], [120, 2480, 50]]) { const y = V(z), rg = g.createRadialGradient(x, y, rr * .5, x, y, rr); rg.addColorStop(0, 'rgba(60,40,24,.35)'); rg.addColorStop(1, 'rgba(60,40,24,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  texDesgaste(T, { seed: 405, ao: [0, 0, 8, 8], aoA: .4, manchas: 14, manchaR: 30, manchaCol: [80, 60, 44], grano: .12 });
  return texShade(T, [200, 184, 168], .08);
}
/* una mesa de trasplante de madera: macetas de barro, plantones, regadera, frascos y una caja de semilleros */
function rsvMesa(t, x, z, side, ren, seed) { const w = 260, d = 70, top = -86, wood = [140, 100, 64], r = mulberry32(seed);
  sombraContacto(x - (side < 0 ? 0 : d), x + (side < 0 ? d : 0), z - w / 2, z + w / 2, { r: 16, a: .42 });
  box3({ x0: x - (side < 0 ? 0 : d), x1: x + (side < 0 ? d : 0), y0: top, y1: top + 8, z0: z - w / 2, z1: z + w / 2 }, { front: shc(wood, -.1), top: shc(wood, .12), left: shc(wood, -.25), right: shc(wood, -.25) });
  for (const zz of [z - w / 2 + 10, z + w / 2 - 10]) for (const xx of [x + (side < 0 ? 8 : -8), x + (side < 0 ? d - 8 : -d + 8)]) box3({ x0: xx - 4, x1: xx + 4, y0: top + 8, y1: 0, z0: zz - 4, z1: zz + 4 }, { front: shc(wood, -.3), left: shc(wood, -.35), right: shc(wood, -.35) });
  box3({ x0: x - (side < 0 ? 0 : d), x1: x + (side < 0 ? d : 0), y0: -24, y1: -18, z0: z - w / 2, z1: z + w / 2 }, { front: shc(wood, -.2), top: shc(wood, 0) });
  const cx = x + side * -d / 2;
  for (let i = 0; i < 6; i++) { const zz = z - w / 2 + 26 + i * 40, p = PJ(cx + (r() - .5) * 20, top, zz), s = PS(zz), hgt = 16 + r() * 10; ctx.fillStyle = 'rgb(186,104,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 12 * s, p[1] - hgt * s); ctx.lineTo(p[0] + 12 * s, p[1] - hgt * s); ctx.lineTo(p[0] + 9 * s, p[1]); ctx.lineTo(p[0] - 9 * s, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(150,80,56)'; ctx.fillRect(p[0] - 13 * s, p[1] - hgt * s - 3 * s, 26 * s, 4 * s);
    if (ren > .3) { ctx.fillStyle = ['rgb(80,150,80)', 'rgb(110,170,90)', 'rgb(60,130,70)'][i % 3]; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(p[0] + (k - 1.5) * 5 * s, p[1] - (hgt + 8 + k % 2 * 6) * s, 7 * s, 4 * s, (k - 1.5) * .6, 0, TAU); ctx.fill(); } if (i % 3 === 1) { ctx.fillStyle = 'rgb(250,150,180)'; ctx.beginPath(); ctx.arc(p[0], p[1] - (hgt + 18) * s, 5 * s, 0, TAU); ctx.fill(); } } }
  { const zz = z + w / 2 - 30, p = PJ(cx, top, zz), s = PS(zz); ctx.fillStyle = 'rgba(200,230,226,.5)'; for (const [dx, hh] of [[-14, 26], [0, 34], [14, 20]]) { ctx.fillRect(p[0] + dx * s - 5 * s, p[1] - hh * s, 10 * s, hh * s); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(p[0] + dx * s - 3 * s, p[1] - hh * s + 3 * s, 2 * s, hh * s * .6); ctx.fillStyle = 'rgba(200,230,226,.5)'; } }
  { const zz = z - 10, p = PJ(cx, 0, zz - 60), s = PS(zz); ctx.fillStyle = 'rgb(80,140,150)'; ctx.fillRect(p[0] - 16 * s, p[1] - 26 * s, 32 * s, 26 * s); ctx.strokeStyle = 'rgb(80,140,150)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + 16 * s, p[1] - 20 * s); ctx.lineTo(p[0] + 40 * s, p[1] - 40 * s); ctx.stroke(); }
}
function reservaPaint() {
  RSVX.vid = paintVidriera(RSV.ZE - RSV.Z0, RSV.HW, false); RSVX.vidD = paintVidriera(RSV.ZE - RSV.Z0, RSV.HW, true);
  RSVX.soil = rsvTierra(1200, 1600, 401);
  { const T = tex(900, 1600, .8), g = T.g, r = mulberry32(403); for (let i = 0; i < 900; i++) { const x = r() * 900, y = r() * 1600, rr = 10 + r() * 30; g.fillStyle = cssc(pick3(r, [[70, 140, 70], [90, 160, 80], [60, 120, 64], [110, 170, 90]]), .8); g.beginPath(); g.ellipse(x, y, rr, rr * .6, r() * 3, 0, TAU); g.fill(); }
    for (let i = 0; i < 500; i++) { g.fillStyle = pick3(r, ['rgb(255,240,120)', 'rgb(250,150,190)', 'rgb(250,250,240)', 'rgb(170,150,250)']); g.beginPath(); g.arc(r() * 900, r() * 1600, 2.4, 0, TAU); g.fill(); } RSVX.moss = T; } RSVX.deck = rsvPasarela();
  /* el contorno del testero (para pintarlo y para reflejarlo) */ RSVX.arcPts = []; for (let k = 0; k <= 12; k++) RSVX.arcPts.push(rsvArc(k, 12, 1)); for (let k = 12; k >= 0; k--) RSVX.arcPts.push(rsvArc(k, 12, -1));
  RSVX.kinds = ['palm', 'monstera', 'fern', 'bird', 'orchid', 'bush']; RSVX.live = {}; RSVX.dry = {};
  for (const k of RSVX.kinds) { RSVX.live[k] = [0, 1].map(i => rsvPlant(k, 410 + i * 7 + k.length, false)); RSVX.dry[k] = [0, 1].map(i => rsvPlant(k, 410 + i * 7 + k.length, true)); }
  /* qué planta va dónde: dos franjas a los lados de la pasarela, más una palmera grande bajo la bóveda */
  RSVX.spots = []; const r = mulberry32(420);
  for (let z = 260; z < RSV.ZE - 80; z += 70) for (const side of [-1, 1]) for (let q = 0; q < 2; q++) { const near = q === 0, x = side * (RSV.PATH + (near ? 50 + r() * 200 : 280 + r() * 480)), kind = near ? ['fern', 'orchid', 'bush', 'fern'][(r() * 4) | 0] : RSVX.kinds[1 + ((r() * 5) | 0)];
    if (z > RSV.POND.z0 - 60 && z < RSV.POND.z1 + 60 && Math.abs(x) < RSV.POND.x1 + 40) continue; if (side > 0 && z < 900 && x > 480) continue; RSVX.spots.push([x, z, kind, (r() * 2) | 0, r() < .18]); }
  for (const [x, z] of [[-620, 2500], [640, 2700], [-700, 1100], [700, 1250]]) RSVX.spots.push([x, z, 'palm', (r() * 2) | 0, false]);
  /* las plantas de la orilla, que se reflejan en el estanque */ RSVX.pondSpots = RSVX.spots.filter(([x, z]) => z > RSV.POND.z0 - 260 && z < RSV.POND.z1 + 260 && Math.abs(x) < RSV.POND.x1 + 220);
}
/* los haces de sol que bajan de la bóveda [x, z, ancho, fase] (godRays los pinta; rsvPolvo los usa para encender el polvo) */
const RSV_RAYOS = [[-300, 900, 160, 0], [200, 1600, 200, 1.5], [-100, 2400, 180, 3], [400, 700, 120, 2]];
/* las gotas del riego que cuelgan de las hojas y caen [x, y de la hoja, z, periodo, fase]: las de la orilla, al agua (con sus anillos) */
const RSV_GOTAS = [[-300, -120, 1500, 3.1, 0], [-430, -150, 1900, 4.2, 1.3], [330, -110, 1650, 3.6, .7], [470, -140, 2020, 5, 2.2], [-600, -160, 800, 4.4, .4], [650, -130, 2450, 3.8, 1.9], [-520, -170, 2900, 5.2, .9], [700, -120, 1000, 4.6, 2.9]];
/* las costillas de hierro de la bóveda con sus correas y los largueros: tubo oscuro con su filete de luz, óxido a trechos y nudos con cuerpo
   en los cruces. Se pintan en la nave (k 1) y otra vez, reflejadas y más finas, en el estanque (k < 1) */
function rsvCostillas(ren, nz, k = 1) {
  const iron = mixc([86, 66, 54], [26, 38, 36], ren), lit = cssc(shc(iron, .5), .55), rust = `rgba(140,70,30,${.28 + .3 * (1 - ren)})`; ctx.lineCap = 'round';
  const arco = (z, P, half) => { for (let q = 0; q <= 20; q++) { const [x, y] = q < 10 ? rsvArc(q, 10, -1) : rsvArc(20 - q, 10, 1), p = PJ(x, y, z); q || half ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); } };
  for (let iz = 0; iz <= nz; iz++) { const z = Math.min(RSV.ZE, RSV.Z0 + iz * RSV.RIB), s = PS(z), w = Math.max(1, 12 * s * k), P = new Path2D(), a = PJ(-RSV.X1, 0, z), b = PJ(RSV.X1, 0, z); P.moveTo(a[0], a[1]); arco(z, P, true); P.lineTo(b[0], b[1]);
    ctx.lineWidth = w; ctx.strokeStyle = cssc(iron); ctx.stroke(P);
    if (w > 2.4) { ctx.save(); ctx.translate(-w * .2, -w * .22); ctx.lineWidth = w * .3; ctx.strokeStyle = lit; ctx.stroke(P); ctx.restore(); ctx.setLineDash([(20 + hsh(iz, 5) * 40) * s, (60 + hsh(iz, 6) * 140) * s]); ctx.lineDashOffset = hsh(iz, 7) * 200 * s; ctx.lineWidth = w * .66; ctx.strokeStyle = rust; ctx.stroke(P); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    /* los nudos: una placa redonda con su brillo donde la costilla cruza cada larguero */
    if (k === 1 && 8 * s * U > 1.3) { ctx.fillStyle = cssc(shc(iron, -.25)); for (let q = 0; q <= 20; q += 2) { const [x, y] = q < 10 ? rsvArc(q, 10, -1) : rsvArc(20 - q, 10, 1), p = PJ(x, y, z); ctx.beginPath(); ctx.arc(p[0], p[1], 8.5 * s, 0, TAU); ctx.fill(); } ctx.fillStyle = cssc(shc(iron, .55), .7); for (let q = 0; q <= 20; q += 2) { const [x, y] = q < 10 ? rsvArc(q, 10, -1) : rsvArc(20 - q, 10, 1), p = PJ(x, y, z); ctx.beginPath(); ctx.arc(p[0] - 2.6 * s, p[1] - 2.6 * s, 2.8 * s, 0, TAU); ctx.fill(); } ctx.fillStyle = cssc(iron); } }
  ctx.strokeStyle = cssc(iron);
  for (let iz = 0; iz < nz; iz++) { const z = RSV.Z0 + (iz + .5) * RSV.RIB; ctx.lineWidth = Math.max(1, 4 * PS(z) * k); ctx.beginPath(); arco(z, ctx, false); ctx.stroke(); }
  ctx.lineWidth = Math.max(.8, 2 * k); for (const [x, y] of [[-RSV.X1, -RSV.HW], [RSV.X1, -RSV.HW], [0, -RSV.HV], ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(q => rsvArc(q, 10, -1)), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(q => rsvArc(q, 10, 1))]) { const a = PJ(x, y, RSV.Z0), b = PJ(x, y, RSV.ZE); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.lineCap = 'butt';
}
/* la bóveda y las plantas de la orilla reflejadas en el agua (se llama dentro del recorte de waterPlane) */
function rsvReflejo(ren, nz, D, apX) {
  mirrorScene(4, () => { ctx.globalAlpha = .4;
    { const Q = poly3([[RSV.X0, 0, RSV.ZE]].concat(RSVX.arcPts.map(([x, y]) => [x, y, RSV.ZE]), [[RSV.X1, 0, RSV.ZE]])); if (Q) { ctx.fillStyle = cssc(mixc([228, 244, 238], [250, 210, 180], D)); ctx.fill(Q); } }
    rsvCostillas(ren, nz, .7); ctx.globalAlpha = 1;
    for (const [x0, z, kind, v] of RSVX.pondSpots) { const x = apX(x0); bill(RSVX.live[kind][v], x, 0, z, { a: .38 * ren, sx: x < 0 ? -1 : 1 }); } });
}
/* polvo y polen que flotan en la nave y se encienden al cruzar los haces de la bóveda; tres franjas en la lista de profundidad */
function rsvPolvo(t, ren, D, dx) {
  const motes = dustAmbient(t, { x0: -820, x1: 820, y0: -1000, y1: -30, z0: 320, z1: 3100 }, 170, 3), col = mixc([255, 244, 206], [255, 200, 150], D);
  for (const [za, zb] of [[0, 1200], [1200, 2100], [2100, 4000]]) put((za + zb) / 2 + .2, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    for (const m of motes) { if (m.z < za || m.z >= zb || m.z - CAM.z < 40) continue; let lit = 0; const u = (m.y + 1100) / 1100;
      for (const [x, z, w, ph] of RSV_RAYOS) { const dz = Math.abs(m.z - (z - 120 * u)); if (dz > 260) continue; const d = Math.abs(m.x - (x + dx * u + Math.sin(t * .3 + ph) * 20 * (1 - u))) / (w * .55); if (d < 1) lit = Math.max(lit, (1 - d * d) * (1 - dz / 260)); }
      const al = (.05 + lit * .8 * (.6 + .4 * Math.sin(t * 3 + m.tw * 30))) * (.7 + .3 * ren); if (al < .03) continue; const p = toPx(PJ(m.x, m.y, m.z)), r = Math.max(.6, m.r * PS(m.z) * U * 1.2); ctx.fillStyle = cssc(col, clamp(al)); ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
    ctx.restore(); T0(); });
}
/* una franja de sombra en el suelo a un lado de una arista (x0 → x1 en z0…z1): la que deja la pasarela sobre la tierra */
function rsvSombraFranja(x0, x1, z0, z1, y, a) { const P = poly3([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]]); if (!P) return; const p0 = PJ(x0, y, (z0 + z1) / 2), p1 = PJ(x1, y, (z0 + z1) / 2), g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, `rgba(30,22,30,${a})`); g.addColorStop(1, 'rgba(30,22,30,0)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); }
/* mariposas: posición y aleteo en función de t */
function rsvButterflies(t, n, ren) { for (let i = 0; i < n; i++) { const bx = (hsh(i, 1) - .5) * 1400, bz = 400 + hsh(i, 2) * 2600, x = bx + Math.sin(t * .5 + i) * 220 + Math.sin(t * 1.3 + i * 2) * 60, y = -160 - hsh(i, 3) * 260 + Math.sin(t * 1.7 + i) * 50, z = bz + Math.cos(t * .4 + i) * 160, p = PJ(x, y, z), s = PS(z) * 14, f = Math.abs(Math.sin(t * 14 + i * 3));
  const col = ['255,150,60', '120,180,255', '255,220,90', '240,120,200'][i % 4]; put(z, () => { ctx.fillStyle = `rgba(${col},${.95 * ren})`; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + d * s * .6 * f, p[1] - s * .2, s * .7 * f + s * .1, s * .55, d * .4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(p[0] + d * s * .45 * f, p[1] + s * .35, s * .45 * f + s * .08, s * .35, -d * .3, 0, TAU); ctx.fill(); } ctx.fillStyle = `rgba(40,30,30,${ren})`; ctx.fillRect(p[0] - s * .08, p[1] - s * .5, s * .16, s); }); } }
/* carpas bajo el agua */
function rsvKoi(t, ren) { const P = RSV.POND, cx = (P.x0 + P.x1) / 2, cz = (P.z0 + P.z1) / 2; for (let i = 0; i < 5; i++) { const a = t * (.3 + i * .05) + i * 1.3, x = cx + Math.cos(a) * (200 + i * 30), z = cz + Math.sin(a) * (220 + i * 20), p = PJ(x, 6, z), s = PS(z), d = -Math.sin(a), e = Math.cos(a) * .6;
  ctx.fillStyle = `rgba(${i % 2 ? '250,120,40' : '250,240,230'},${.7 * ren})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 24 * s, 7 * s, Math.atan2(e, d), 0, TAU); ctx.fill(); if (i % 2 === 0) { ctx.fillStyle = `rgba(230,70,40,${.6 * ren})`; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); } } }
function drawReserva(t, o = {}) {
  lightsBegin(); T0();
  const ren = clamp(o.ren ?? 1), D = clamp(o.dusk ?? 0), P = RSV.POND, n = 10, nz = Math.ceil((RSV.ZE - RSV.Z0) / RSV.RIB);
  /* (o.apartar 0…1: las plantas se arriman al vidrio y dejan la nave despejada; para ver una pelea, o un baile) */
  const ap = clamp(o.apartar ?? 0), apX = x => x + (x < 0 ? -1 : 1) * ap * Math.max(0, RSV.X1 - 60 - Math.abs(x)) * .85;
  /* lo que se ve a través del vidrio: cielo y copas del parque */
  /* (al atardecer el cielo va del violeta de arriba al naranja del horizonte, con el sol bajo a la izquierda) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, cssc(mixc([170, 210, 230], [124, 108, 156], D))); sk.addColorStop(.42, cssc(mixc([188, 222, 222], [232, 148, 112], D))); sk.addColorStop(.7, cssc(mixc([200, 230, 210], [255, 200, 144], D))); sk.addColorStop(1, cssc(mixc([120, 150, 110], [146, 118, 96], D))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H);
  if (D > .02) { const g = ctx.createRadialGradient(W * .12, H * .34, 0, W * .12, H * .34, W * .5); g.addColorStop(0, cssc([255, 232, 170], .9 * D)); g.addColorStop(.18, cssc([255, 190, 110], .5 * D)); g.addColorStop(1, cssc([255, 170, 100], 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
  if (typeof PKX !== 'undefined' && PKX.trees) for (let k = -2; k <= 2; k++) bill(PKX.trees[(k + 10) % PKX.trees.length], k * 1100, 0, RSV.ZE + 900, { a: .6 });
  /* el testero de vidrio del fondo */
  const skyR = mixc([214, 234, 230], [250, 206, 172], D);
  { const Q = poly3([[RSV.X0, 0, RSV.ZE]].concat(RSVX.arcPts.map(([x, y]) => [x, y, RSV.ZE]), [[RSV.X1, 0, RSV.ZE]])); if (Q) { ctx.fillStyle = `rgba(220,240,236,${.25 + (1 - ren) * .1})`; ctx.fill(Q); }
    if (ren > .05) reflejoVidrio([[RSV.X0, -RSV.HW, RSV.ZE], [RSV.X1, -RSV.HW, RSV.ZE], [RSV.X1, 0, RSV.ZE], [RSV.X0, 0, RSV.ZE]], { sky: skyR, band: .42, a: .5 * ren });
    /* el testero: montantes, abanico de radios en el arco y un rosetón */ const z = RSV.ZE, s = PS(z), iron = cssc(mixc([80, 64, 52], [36, 50, 46], ren)); ctx.strokeStyle = iron; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); for (let x = RSV.X0; x <= RSV.X1; x += 150) { const a = PJ(x, 0, z), b = PJ(x, -RSV.HW, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } for (const y of [-180, -360, -RSV.HW]) { const a = PJ(RSV.X0, y, z), b = PJ(RSV.X1, y, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    const c = PJ(0, -RSV.HW, z); ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); for (let k = 0; k <= 12; k++) { const [x, y] = rsvArc(k % 13, 12, k <= 6 ? 1 : -1), a = k / 12 * PI, e = PJ(Math.cos(a) * RSV.X1, -RSV.HW - Math.sin(a) * (RSV.HV - RSV.HW), z); ctx.moveTo(c[0], c[1]); ctx.lineTo(e[0], e[1]); } ctx.stroke();
    for (const R of [120, 230, 330]) { ctx.beginPath(); ctx.ellipse(c[0], c[1], R * s, R * s * (RSV.HV - RSV.HW) / RSV.X1 * .95, 0, PI, TAU); ctx.stroke(); } const ro = PJ(0, -RSV.HW - 250, z); ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.arc(ro[0], ro[1], 70 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; ctx.beginPath(); ctx.arc(ro[0] + Math.cos(a) * 40 * s, ro[1] + Math.sin(a) * 40 * s, 28 * s, 0, TAU); ctx.stroke(); } }
  /* suelo: parterres de tierra y la pasarela */
  hplane(RSVX.soil, RSV.X0, RSV.X1, RSV.Z0, RSV.ZE, 0);
  if (ren > .02) for (const s of [-1, 1]) hplane(RSVX.moss, s < 0 ? RSV.X0 : RSV.PATH, s < 0 ? -RSV.PATH : RSV.X1, RSV.Z0, RSV.ZE, -.5, { a: ren });
  /* la tierra apelmazada y en sombra al pie de los muros y a los lados de la pasarela */
  rinconSombra([RSV.X0, RSV.Z0], [RSV.X0, RSV.ZE], { h: 0, d: 54, a: .3 }); rinconSombra([RSV.X1, RSV.ZE], [RSV.X1, RSV.Z0], { h: 0, d: 54, a: .3 });
  rsvSombraFranja(-RSV.PATH, -RSV.PATH - 36, RSV.Z0, RSV.ZE, -.3, .42); rsvSombraFranja(RSV.PATH, RSV.PATH + 36, RSV.Z0, RSV.ZE, -.3, .42);
  hplane(RSVX.deck, -RSV.PATH, RSV.PATH, RSV.Z0, RSV.ZE, -6);
  for (const x of [-RSV.PATH, RSV.PATH]) { const Q = poly3([[x, -6, RSV.ZE], [x, -6, RSV.Z0], [x, 0, RSV.Z0], [x, 0, RSV.ZE]]); if (Q) { ctx.fillStyle = 'rgb(96,70,48)'; ctx.fill(Q); } }
  /* el estanque */
  { const pts = []; for (let k = 0; k < 20; k++) { const a = k / 20 * TAU; pts.push([(P.x0 + P.x1) / 2 + Math.cos(a) * (P.x1 - P.x0) / 2, (P.z0 + P.z1) / 2 + Math.sin(a) * (P.z1 - P.z0) / 2]); }
    const water = clamp(ren * 1.6 - .4);
    if (water > .02) { waterPlane(t, { pts, y: 4, sky: [mixc([200, 230, 220], [240, 190, 160], D), [70, 120, 100]], tint: [60, 110, 90], tintA: .45, refl: () => rsvReflejo(ren, nz, D, apX), rings: [[Math.floor(t / 1.4) * 1.4, -200, 1700, .5], [Math.floor(t / 1.9) * 1.9 + .5, 260, 1900, .5], [Math.floor(t / 3.1) * 3.1 + 1.2, -300, 1500, .4], [Math.floor(t / 4.2) * 4.2 + 2.6, 470, 2020, .4]], glitter: true, zg0: P.z0, zg1: P.z1, edgeC: [70, 60, 40] }); rsvKoi(t, water);
      for (let i = 0; i < 14; i++) { const a = hsh(i, 81) * TAU, rr = .25 + hsh(i, 82) * .65, x = Math.cos(a) * rr * (P.x1 - P.x0) / 2, z = (P.z0 + P.z1) / 2 + Math.sin(a) * rr * (P.z1 - P.z0) / 2; if (Math.abs(x) < RSV.PATH + 30) continue; const p = PJ(x, 3, z), s = PS(z); ctx.fillStyle = `rgba(80,150,70,${water})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 10 * s, 0, .3, TAU - .1); ctx.lineTo(p[0], p[1]); ctx.fill(); if (i % 4 === 0) { ctx.fillStyle = `rgba(255,190,220,${water})`; ctx.beginPath(); ctx.arc(p[0] + 6 * s, p[1] - 4 * s, 7 * s, 0, TAU); ctx.fill(); } } }
    else { const Q = poly3(pts.map(([x, z]) => [x, 3, z])); if (Q) { ctx.fillStyle = 'rgb(90,74,56)'; ctx.fill(Q); ctx.save(); ctx.clip(Q); ctx.strokeStyle = 'rgba(50,40,30,.6)'; ctx.lineWidth = 1; for (let k = 0; k < 20; k++) { const a = PJ((hsh(k, 83) - .5) * 1000, 3, P.z0 + hsh(k, 84) * 800), b = PJ((hsh(k, 85) - .5) * 1000, 3, P.z0 + hsh(k, 86) * 800); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); } } }
  /* el sol entra por el vidrio y dibuja la retícula de hierro en el suelo; charcos del riego en la pasarela */
  if (ren > .2) sombraReja(t, { x0: -880, x1: 880, z0: 260, z1: RSV.ZE - 100, y: -6 }, { cw: 110, cd: RSV.RIB / 3, bar: 12, dx: lerp(-120, 230, D), dz: -60, a: (.14 + .18 * ren) * (1 - D * .5), shade: .5, col: mixc([255, 236, 190], [255, 190, 140], D), mask: (x, z) => !(z > P.z0 - 30 && z < P.z1 + 30 && Math.abs(x) < P.x1) });
  if (ren > .5) for (const [x, z, rx, rz] of [[-40, 640, 70, 22], [60, 1180, 60, 18], [-30, 2480, 80, 24]]) put(z + 30, () => charcoPx(t, [x, z, rx, rz], { y: -6, sky: [mixc([226, 244, 236], [250, 210, 180], D), [150, 196, 176]], a: clamp((ren - .5) * 2), refl: o.refl, rip: [Math.floor(t / 3.1) * 3.1 + hsh(z, 1)] }));
  /* rocas alrededor del estanque */
  for (let k = 0; k < 22; k++) { const a = k / 22 * TAU, x = Math.cos(a) * ((P.x1 - P.x0) / 2 + 20), z = (P.z0 + P.z1) / 2 + Math.sin(a) * ((P.z1 - P.z0) / 2 + 20); if (Math.abs(x) < RSV.PATH + 20) continue; put(z, () => { const p = PJ(x, 0, z), s = PS(z), w = (26 + hsh(k, 87) * 26) * s;
    ctx.fillStyle = 'rgba(30,24,20,.38)'; ctx.beginPath(); ctx.ellipse(p[0] + w * .12, p[1] - w * .27, w * 1.08, w * .2, 0, 0, TAU); ctx.fill();   // la sombra que la pega al suelo
    const gr = ctx.createLinearGradient(p[0] - w, p[1] - w * .8, p[0] + w * .6, p[1]); const c = shc([140, 136, 126], (hsh(k, 88) - .5) * .3); gr.addColorStop(0, cssc(shc(c, .22))); gr.addColorStop(.55, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.32))); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(p[0], p[1] - w * .3, w, w * .55, 0, PI, 0); ctx.fill(); if (ren > .5) { ctx.fillStyle = 'rgba(90,150,80,.7)'; ctx.beginPath(); ctx.ellipse(p[0] - w * .2, p[1] - w * .7, w * .4, w * .15, 0, PI, 0); ctx.fill(); } }); }
  /* el puente de madera sobre el estanque: tablero, su sombra en el agua y la barandilla torneada (cil3) */
  put(P.z0 - 1, () => { sombraContacto(-RSV.PATH - 10, RSV.PATH + 10, P.z0 - 60, P.z1 + 60, { y: -6, r: 26, a: .45 }); box3({ x0: -RSV.PATH - 10, x1: RSV.PATH + 10, y0: -36, y1: -20, z0: P.z0 - 60, z1: P.z1 + 60 }, { front: [130, 90, 60], top: RSVX.deck, left: [110, 76, 50], right: [110, 76, 50] });
    for (const x of [-RSV.PATH - 10, RSV.PATH + 10]) { const col = [112, 78, 50]; for (let z = P.z0 - 60; z <= P.z1 + 60; z += 100) { cil3([x, -36, z], [x, -112, z], 3.4, col, { shine: .5 }); cil3([x, -70, z], [x, -78, z], 4.6, shc(col, -.1), { shine: .5 }); } cil3([x, -110, P.z0 - 60], [x, -110, P.z1 + 60], 3.6, shc(col, .12), { shine: .7 }); cil3([x, -74, P.z0 - 60], [x, -74, P.z1 + 60], 2.2, col, { shine: .5 }); } });
  /* las plantas (secas o vivas, según ren), cada una con su sombra de contacto en la tierra */
  for (const [x0, z, kind, v, keep] of RSVX.spots) put(z, () => { const x = apX(x0), live = RSVX.live[kind][v], dry = RSVX.dry[kind][v], sx = x < 0 ? -1 : 1, a = keep ? 1 : ren;
    { const p = PJ(x, 0, z), s = PS(z), rx = (kind === 'palm' ? 46 : (live.box[2] - live.box[0]) * .27) * s; if (rx * U > 1.5) { ctx.fillStyle = `rgba(30,24,18,${.3 * (.55 + .45 * a)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] + rx * .02, rx, rx * .22, 0, 0, TAU); ctx.fill(); } }
    if (a < 1) bill(dry, x, 0, z, { sx, a: kind === 'palm' ? 1 : .9 }); if (a > 0) { if (sx < 0 || kind === 'palm') billViento(live, x, 0, z, t, { a, amp: kind === 'palm' ? 14 : 6, n: kind === 'palm' ? 14 : 8 }); else bill(live, x, 0, z, { sx, a }); } });
  /* las gotas del riego que caen de las hojas (a la tierra, o al estanque con sus anillos) */
  if (ren > .5) for (const [x0, yT, z, per, ph] of RSV_GOTAS) { const x = apX(x0), agua = Math.abs(x) < P.x1 - 20 && Math.abs(x) > RSV.PATH + 30 && z > P.z0 + 40 && z < P.z1 - 40; put(z + .5, () => goteraCae(t, x, yT, agua ? 4 : 0, z, per, ph, { anillos: agua, col: [214, 238, 240] })); }
  /* las mesas de trasplante junto a los muros */
  for (const [x, z, side, sd] of [[-RSV.X1 + 4, 1000, -1, 1], [RSV.X1 - 4, 1250, 1, 2], [-RSV.X1 + 4, 2600, -1, 3], [RSV.X1 - 4, 2350, 1, 4]]) put(z + 140, () => rsvMesa(t, x, z, side, ren, 470 + sd));
  /* el rincón de Hortensia: macetas, regadera y semilleros (siempre vivo) */
  put(RSV.CORNER.z, () => { const C = RSV.CORNER, s = PS(C.z); sombraContacto(C.x - 140, C.x + 140, C.z - 40, C.z + 40, { r: 18, a: .42 }); box3({ x0: C.x - 140, x1: C.x + 140, y0: -70, y1: -60, z0: C.z - 40, z1: C.z + 40 }, { front: [150, 110, 70], top: [176, 136, 92] }); for (const dx of [-120, 120]) box3({ x0: C.x + dx - 5, x1: C.x + dx + 5, y0: -60, y1: 0, z0: C.z - 36, z1: C.z - 26 }, { front: [120, 86, 56] });
    /* la manguera enrollada en el suelo y la pizarra del riego apoyada en la mesa (lo que cuenta quién cuida esto) */
    { const hx = C.x + 40, hz = C.z + 130; ctx.fillStyle = 'rgba(30,24,18,.35)'; { const Q = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [hx + Math.cos(a) * 40, -.2, hz + Math.sin(a) * 36]; })); if (Q) ctx.fill(Q); }
      for (let k = 0; k < 4; k++) { const R = 34 - k * 7, Q = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [hx + Math.cos(a) * R, -2 - k * 2.2, hz + Math.sin(a) * R * .9]; })); if (Q) { ctx.strokeStyle = k % 2 ? 'rgb(58,116,68)' : 'rgb(76,142,86)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.stroke(Q); } } }
    { const b = PJ(C.x - 60, 0, C.z - 46), tp = PJ(C.x - 60, -58, C.z - 58), w = 34 * s; ctx.fillStyle = 'rgb(120,86,56)'; ctx.fillRect(tp[0] - w - 2 * s, tp[1] - 2 * s, w * 2 + 4 * s, b[1] - tp[1] + 2 * s); ctx.fillStyle = 'rgb(38,58,48)'; ctx.fillRect(tp[0] - w, tp[1], w * 2, b[1] - tp[1] - 2 * s);
      ctx.fillStyle = 'rgba(240,236,220,.9)'; ctx.font = `600 ${Math.max(3, 10 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Riego a las 18:00', tp[0], tp[1] + 13 * s); ctx.fillText('No pisar los semilleros', tp[0], tp[1] + 27 * s); ctx.fillText('— H.', tp[0] + 14 * s, tp[1] + 42 * s); ctx.textBaseline = 'alphabetic'; }
    for (let i = 0; i < 6; i++) { const p = PJ(C.x - 110 + i * 44, -70, C.z - 10), s = PS(C.z); ctx.fillStyle = 'rgb(196,110,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 14 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.lineTo(p[0] - 10 * s, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = ['rgb(80,160,80)', 'rgb(120,170,250)', 'rgb(250,140,180)'][i % 3]; ctx.beginPath(); ctx.arc(p[0], p[1] - 28 * s, 11 * s, 0, TAU); ctx.fill(); }
    const w = PJ(C.x + 60, 0, C.z - 70); ctx.fillStyle = 'rgb(90,150,170)'; ctx.fillRect(w[0] - 18 * s, w[1] - 30 * s, 36 * s, 30 * s); ctx.strokeStyle = 'rgb(90,150,170)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(w[0] + 18 * s, w[1] - 24 * s); ctx.lineTo(w[0] + 44 * s, w[1] - 44 * s); ctx.stroke(); });
  /* costillas de hierro y vidrio de la bóveda (con huecos rotos si está abandonada) */
  for (let iz = nz - 1; iz >= 0; iz--) { const za = RSV.Z0 + iz * RSV.RIB, zb = Math.min(RSV.ZE, za + RSV.RIB);
    put(za + RSV.RIB * .5 + 4000, () => { for (const side of [-1, 1]) {
      { const u0 = (za - RSV.Z0) / (RSV.ZE - RSV.Z0), u1 = (zb - RSV.Z0) / (RSV.ZE - RSV.Z0), wall = (T, a) => side > 0 ? vplaneC(T, [RSV.X1, za], [RSV.X1, zb], -RSV.HW, 0, { u0, u1, a }) : vplaneC(T, [RSV.X0, zb], [RSV.X0, za], -RSV.HW, 0, { u0: 1 - u1, u1: 1 - u0, a }); if (ren < .99) wall(RSVX.vidD, 1); if (ren > .01) wall(RSVX.vid, ren);
}
      for (let k = 0; k < n; k++) { const [x0, y0] = rsvArc(k, n, side), [x1, y1] = rsvArc(k + 1, n, side), broken = (1 - ren) > .3 && hsh(iz * 31 + k, 92 + side) < (1 - ren) * .35; const Q = poly3([[x0, y0, za], [x0, y0, zb], [x1, y1, zb], [x1, y1, za]]); if (Q && !broken) { ctx.fillStyle = ren > .5 ? `rgba(236,250,246,${.14 + (hsh(iz * 13 + k, side) < .18 ? .14 : 0)})` : `rgba(176,166,130,${.38 - ren * .3})`; ctx.fill(Q); } else if (Q && broken) { ctx.strokeStyle = 'rgba(220,236,236,.6)'; ctx.lineWidth = 1; const c = PJ((x0 + x1) / 2, (y0 + y1) / 2, (za + zb) / 2), d = PJ(x0, y0, za); ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); } } } });
  }
  /* el cristal de los muros refleja (Fresnel: más cuanto más de lado se mira) y lleva su banda de brillo: una pasada por muro, después de todos sus tramos */
  if (ren > .45) put(4100, () => { for (const side of [-1, 1]) reflejoVidrio(side > 0 ? [[RSV.X1, -RSV.HW, RSV.Z0], [RSV.X1, -RSV.HW, RSV.ZE], [RSV.X1, 0, RSV.ZE], [RSV.X1, 0, RSV.Z0]] : [[RSV.X0, -RSV.HW, RSV.ZE], [RSV.X0, -RSV.HW, RSV.Z0], [RSV.X0, 0, RSV.Z0], [RSV.X0, 0, RSV.ZE]], { nx: side, nz: 0, sky: skyR, band: .3, a: .55 * clamp((ren - .45) / .4) }); });
  for (let iz = 0; iz <= nz; iz++) { const z = Math.min(RSV.ZE, RSV.Z0 + iz * RSV.RIB); put(z + 3990.5, () => { const s = PS(z), iron = cssc(mixc([80, 64, 52], [26, 38, 36], ren)); ctx.strokeStyle = iron; ctx.lineWidth = Math.max(1, 3 * s);
    /* las ménsulas caladas donde el muro se junta con la bóveda: un cuarto de círculo con dos anillos */ for (const side of [-1, 1]) { const c = PJ(side * (RSV.X1 - 90), -RSV.HW - 90, z), r = 90 * s; ctx.beginPath(); ctx.arc(c[0], c[1], r, side > 0 ? 0 : PI / 2, side > 0 ? PI / 2 : PI); ctx.stroke(); for (const [dx, dy, rr] of [[.35, .35, .22], [.62, .1, .14], [.1, .62, .14]]) { ctx.beginPath(); ctx.arc(c[0] + side * dx * r, c[1] + dy * r, rr * r, 0, TAU); ctx.stroke(); } } }); }
  put(4000, () => { rsvCostillas(ren, nz, 1);
    /* los pies derechos de cada costilla, como tubos con cuerpo */ const iron = mixc([86, 66, 54], [26, 38, 36], ren); for (let iz = 0; iz <= nz; iz++) { const z = Math.min(RSV.ZE, RSV.Z0 + iz * RSV.RIB); for (const side of [-1, 1]) { cil3([side * RSV.X1, 0, z], [side * RSV.X1, -RSV.HW - 4, z], 6.5, iron, { shine: .7 }); cil3([side * RSV.X1, -8, z], [side * RSV.X1, -20, z], 9, shc(iron, -.1), { shine: .5 }); } } });
  /* enredaderas que cuelgan de la bóveda */
  put(3990, () => { for (let i = 0; i < 18; i++) { const z = 300 + hsh(i, 95) * 2800, side = i % 2 ? 1 : -1, [x, y] = rsvArc(1 + (i % 4), 10, side), L = 120 + hsh(i, 96) * 260 * (ren * .7 + .3), a = PJ(x, y, z), b = PJ(x - side * 20, y + L, z), s = PS(z); ctx.strokeStyle = cssc(ren > .5 ? [60, 130, 70] : [130, 110, 70]); ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + Math.sin(t * .6 + i) * 6 * s, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke();
    ctx.fillStyle = cssc(ren > .5 ? [80, 150, 80] : [150, 130, 80]); for (let q = 1; q < 8; q++) { const u = q / 8; ctx.beginPath(); ctx.ellipse(lerp(a[0], b[0], u) + (q % 2 ? 5 : -5) * s, lerp(a[1], b[1], u), 6 * s, 3 * s, q, 0, TAU); ctx.fill(); } } });
  /* cestas de flores que cuelgan de las costillas (reserva viva) */
  if (ren > .4) for (let iz = 1; iz < nz; iz += 2) for (const side of [-1, 1]) { const z = RSV.Z0 + iz * RSV.RIB, [x, y] = rsvArc(3, 10, side); put(z - 2, () => { const a = PJ(x * .55, y + 160, z), top = PJ(x * .55, y + 40, z), s = PS(z); ctx.strokeStyle = 'rgb(60,56,50)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.globalAlpha = clamp((ren - .4) / .4);
    ctx.fillStyle = 'rgb(150,110,70)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 22 * s, 12 * s, 0, 0, PI); ctx.fill(); for (let q = 0; q < 9; q++) { ctx.fillStyle = q % 3 ? 'rgb(80,150,80)' : ['rgb(250,120,170)', 'rgb(250,220,90)', 'rgb(170,150,250)'][(iz + q) % 3]; ctx.beginPath(); ctx.arc(a[0] + (q - 4) * 5 * s, a[1] - 4 * s + (q % 2) * 6 * s + (Math.abs(q - 4) > 2 ? 14 * s : 0), 6 * s, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }); }
  /* pájaros que cruzan la nave */
  if (ren > .6) for (let i = 0; i < 3; i++) { const ph = ((t * .07 + i * .33) % 1), z = 900 + i * 700, x = lerp(-1000, 1000, i % 2 ? ph : 1 - ph), y = -620 - Math.sin(ph * PI) * 200 + Math.sin(t * 9 + i) * 8; put(z, () => { const p = PJ(x, y, z), s = PS(z) * 12, f = Math.sin(t * 16 + i); ctx.fillStyle = ['rgb(60,120,200)', 'rgb(230,90,60)', 'rgb(250,200,60)'][i]; ctx.beginPath(); ctx.ellipse(p[0], p[1], s, s * .5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(p[0] - s * .3, p[1]); ctx.lineTo(p[0], p[1] - s * 1.4 * f); ctx.lineTo(p[0] + s * .5, p[1]); ctx.closePath(); ctx.fill(); }); }
  /* cristales rotos en el suelo y hojas secas (abandonada) */
  if (ren < 1) for (let i = 0; i < 40; i++) { const x = (hsh(i, 97) - .5) * 1700, z = 300 + hsh(i, 98) * 2900; put(z, () => { const p = PJ(x, -1, z), s = PS(z); if (i % 3) { ctx.fillStyle = `rgba(150,110,60,${1 - ren})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 8 * s, 3 * s, i, 0, TAU); ctx.fill(); } else { ctx.fillStyle = `rgba(220,240,240,${(1 - ren) * .8})`; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 4 * s); ctx.lineTo(p[0] + 12 * s, p[1]); ctx.lineTo(p[0] - 4 * s, p[1] + 3 * s); ctx.closePath(); ctx.fill(); } }); }
  /* el cartel de la entrada */
  if (o.sign ?? ren > .8) put(420, () => { const x = 300, z = 420, s = PS(z), b = PJ(x, 0, z), a = PJ(x, -170, z); ctx.strokeStyle = 'rgb(110,76,50)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0] - 50 * s, b[1]); ctx.lineTo(a[0] - 50 * s, a[1]); ctx.moveTo(b[0] + 50 * s, b[1]); ctx.lineTo(a[0] + 50 * s, a[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(150,104,64)'; ctx.fillRect(a[0] - 90 * s, a[1] - 20 * s, 180 * s, 70 * s); ctx.fillStyle = 'rgb(250,236,200)'; ctx.font = `700 ${Math.max(4, 14 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('RESERVA NATURAL', a[0], a[1] + 4 * s); ctx.fillText('DEL INVERNADERO', a[0], a[1] + 22 * s); ctx.font = `600 ${Math.max(3, 10 * s)}px "Caveat", cursive`; ctx.fillText('Guarda: Hortensia Verdejo', a[0], a[1] + 40 * s); });
  if (ren > .3) rsvButterflies(t, Math.round(10 * ren), clamp((ren - .3) / .5));
  /* polvo y polen en los haces */ const rayDX = 240 + 220 * D; rsvPolvo(t, ren, D, rayDX);
  /* al atardecer el sol bajo entra por la izquierda y calienta el muro de la derecha */
  if (D > .02) for (const z of [800, 1700, 2600]) { const p = PJ(RSV.X1 - 40, -280, z), s = PS(z); LGT(p[0], p[1], 520 * s, '255,176,110', .22 * D); }
  if (o.items) o.items(put, t);
  flush();
  /* luz: rayos por la bóveda y bruma baja */
  godRays(t, RSV_RAYOS, { y0: -1100, dx: rayDX, a: (.1 + .08 * ren) * (1 + .4 * D), col: mixc([255, 244, 200], [255, 180, 120], D) });
  { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const y = toPx(PJ(0, 0, 2200))[1], gr = ctx.createLinearGradient(0, y - H * .12, 0, y + H * .08); gr.addColorStop(0, 'rgba(230,246,236,0)'); gr.addColorStop(.6, `rgba(230,246,236,${.12 + .1 * ren})`); gr.addColorStop(1, 'rgba(230,246,236,0)'); ctx.fillStyle = gr; ctx.fillRect(0, y - H * .12, W, H * .2); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  /* el atardecer: el velo cálido de siempre, el sol bajo que entra por la izquierda (screen) y la sombra más fría a la derecha */
  if (D > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [226, 198, 200], D)); ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen'; const g1 = ctx.createLinearGradient(0, H * .1, W * .8, H * .5); g1.addColorStop(0, cssc([255, 172, 96], .3 * D)); g1.addColorStop(1, cssc([255, 172, 96], 0)); ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'multiply'; const g2 = ctx.createLinearGradient(W, 0, W * .4, 0); g2.addColorStop(0, cssc([150, 156, 210], .34 * D)); g2.addColorStop(1, cssc([150, 156, 210], 0)); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
