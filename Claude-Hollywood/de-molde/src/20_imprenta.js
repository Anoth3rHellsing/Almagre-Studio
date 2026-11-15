/* =====================================================================
   DE MOLDE · LA IMPRENTA POR DENTRO (Calle de Molde, 1): el decorado grande de la película
   Planta (cm, la cámara mira hacia +z, hacia la calle):
     · suelo de tablas de x −720 a 720, z 150…1320; techo a 440 (y −440) con vigas de madera;
     · la pared del fondo da a la calle (z 1320): la puerta de cristal (x −160…10) y el escaparate (x 110…640). Desde dentro,
       lo que está pintado en el cristal se lee AL REVÉS (es la regla de la película); fuera, la Calle de Molde;
     · el chibalete (mueble de las cajas de tipos) contra el fondo, a la izquierda: x −690…−260, z 1180…1300, con la caja inclinada
       (mayúsculas arriba, minúsculas abajo) y una balda de cajas encima;
     · la mesa de imposición (sobre de mármol) en x −420…−120, z 700…820, a 90 de alto: la forma con los tipos, el rodillo, el tintero;
     · la prensa (una prensa de uvas de husillo, VINOS VERDEJO 1902): x 120…480, z 820…960; su platina baja con o.press;
     · dos cuerdas de tender con pliegos (z 560 y 1040, y −360); resmas de papel a la derecha; la lámpara de tulipa en (0, z 760).
   drawImprentaMO(t, o): o.luz ('dia' | 'noche' | 'velas' | 'alba'), o.lamp (0…1), o.velas (0…1), o.prensa (0 no está … 1 en su sitio;
     o.prensaX: desplazamiento mientras la traen), o.press (0…1 platina abajo), o.chib (0 cajas vacías … 1 llenas), o.pliegos (cuántos
     tendidos), o.forma (0…1 tipos en la forma), o.obra (0…1: polvo, cubos y escalera de la obra), o.items(put, t), o.fx(t).
   Personajes: de pie en el suelo (y 0) entre z 450 y 1100.
   ===================================================================== */
const IM = { X0: -720, X1: 720, Z0: 150, Z1: 1320, HT: 440, DOOR: [-160, 10, -250], WIN: [110, 640, -330, -70], CHIB: { x0: -690, x1: -260, z0: 1180, z1: 1300, h: 150 },
  MESA: { x0: -420, x1: -120, z0: 700, z1: 820, h: 90 }, PRENSA: { x0: 120, x1: 480, z0: 820, z1: 960 }, LAMP: { x: 0, y: -300, z: 760 }, LINES: [560, 1040], RES: { x0: 540, x1: 690, z0: 1080, z1: 1260 } };
const IMX = {};
/* ---------- texturas (una vez en la carga) ---------- */
/* una caja de tipos: compartimentos de madera y, dentro, el plomo (cada letra un puntito gris con su brillo) */
function imCajasPaint(w, h, lleno, seed) { const T = tex(w, h, 2), g = T.g, r = mulberry32(seed);
  g.fillStyle = 'rgb(120,78,46)'; g.fillRect(0, 0, w, h);
  const filas = 7, cols = 14, cw = w / cols, ch = h / filas;
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) { const x = i * cw, y = j * ch, ww = cw * (j > 3 && (i % 5 === 2) ? 2 : 1);
    g.fillStyle = 'rgb(70,44,28)'; g.fillRect(x + 1, y + 1, cw - 2, ch - 2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 1, y + 1, cw - 2, 2);
    if (lleno) { const n = 6 + (r() * 18) | 0; for (let k = 0; k < n; k++) { const px = x + 2 + r() * (cw - 5), py = y + 3 + r() * (ch - 6); g.fillStyle = `rgb(${120 + r() * 40},${122 + r() * 40},${130 + r() * 40})`; g.fillRect(px, py, 1.6, 1.2); g.fillStyle = 'rgba(230,236,244,.7)'; g.fillRect(px, py, .6, .5); } } }
  /* los listones y la etiqueta de latón de cada cajón */
  g.strokeStyle = 'rgb(176,124,78)'; g.lineWidth = 1.4; g.strokeRect(1, 1, w - 2, h - 2); g.beginPath(); g.moveTo(0, h * 4 / filas); g.lineTo(w, h * 4 / filas); g.lineWidth = 2.4; g.stroke();
  if (lleno) { g.fillStyle = 'rgb(236,226,200)'; g.font = '700 6px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('A B C D E F G', w * .5, h * .07 + 3); g.fillText('a b c d e f g', w * .5, h * .62 + 3); }
  texShade(T, [60, 40, 50], .2); return T; }
/* el frente del chibalete: cajones con su tirador y su tarjetero */
function imChibFrentePaint() { const C = IM.CHIB, w = C.x1 - C.x0, T = tex(w, C.h, 1.6), g = T.g, r = mulberry32(611);
  woodGrain(g, 0, 0, w, C.h, [134, 88, 52], r, {}); const filas = 5, cols = 3;
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) { const x = 8 + i * (w - 16) / cols, y = 6 + j * (C.h - 12) / filas, cw = (w - 16) / cols - 6, ch = (C.h - 12) / filas - 5;
    g.fillStyle = 'rgba(40,22,14,.55)'; g.fillRect(x - 1, y - 1, cw + 2, ch + 2); woodGrain(g, x, y, cw, ch, shc([150, 100, 62], (r() - .5) * .1), r, {});
    g.fillStyle = 'rgb(196,160,90)'; g.fillRect(x + cw / 2 - 9, y + ch / 2 - 4, 18, 6); g.fillStyle = 'rgb(240,232,210)'; g.fillRect(x + cw / 2 - 7, y + ch / 2 - 3, 14, 4); g.fillStyle = 'rgb(60,50,40)'; g.fillRect(x + cw / 2 - 5, y + ch / 2 - 2, 2 + r() * 8, 1.2); }
  texShade(T, [60, 40, 60], .25); return T; }
/* lo que se ve por el escaparate: la Calle de Molde (las casas de enfrente, el cielo y la acera) */
function imFueraPaint() { const w = 3600, h = 1400, T = tex(w, h, .5), g = T.g, r = mulberry32(620);
  const sk = g.createLinearGradient(0, 0, 0, h * .4); sk.addColorStop(0, 'rgb(150,190,230)'); sk.addColorStop(1, 'rgb(236,226,206)'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
  let x = 0; const cols = [[214, 176, 140], [196, 150, 120], [226, 206, 170], [176, 120, 96], [208, 196, 176]];
  while (x < w) { const bw = 420 + r() * 380, bh = 760 + r() * 360, c = cols[(r() * cols.length) | 0]; g.fillStyle = cssc(c); g.fillRect(x, h - 260 - bh, bw, bh);
    g.fillStyle = cssc(shc(c, -.25)); g.fillRect(x, h - 260 - bh, bw, 18); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const wx = x + 50 + i * (bw - 100) / 3, wy = h - 260 - bh + 90 + j * 220; g.fillStyle = 'rgb(70,80,96)'; g.fillRect(wx, wy, 70, 120); g.fillStyle = 'rgba(200,220,240,.35)'; g.fillRect(wx, wy, 30, 120); g.fillStyle = 'rgb(240,236,226)'; g.fillRect(wx - 6, wy + 120, 82, 8); }
    g.fillStyle = cssc(shc(c, -.4)); g.fillRect(x + bw / 2 - 50, h - 460, 100, 200); x += bw + 10; }
  g.fillStyle = 'rgb(176,172,166)'; g.fillRect(0, h - 260, w, 120); g.fillStyle = 'rgb(110,106,104)'; g.fillRect(0, h - 140, w, 140); g.fillStyle = 'rgb(214,210,200)'; g.fillRect(0, h - 146, w, 8);
  return T; }
/* el letrero pintado en el cristal, visto desde dentro: al revés */
function imCristalPaint(txt1, txt2, w, h, seed) { const T = tex(w, h, 1.6), g = T.g; g.save(); g.translate(w, 0); g.scale(-1, 1);
  g.fillStyle = 'rgb(232,196,90)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${h * .22}px "Playfair Display", Georgia, serif`; g.fillText(txt1, w / 2, h * .3);
  g.font = `600 ${h * .12}px "Space Mono", monospace`; g.fillText(txt2, w / 2, h * .52); g.strokeStyle = 'rgb(232,196,90)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w * .2, h * .42); g.lineTo(w * .8, h * .42); g.stroke(); g.restore(); return T; }
/* un pliego impreso (la cabecera, el titular y las columnas) */
function imPliegoPaint(seed, titular) { const T = tex(50, 70, 3), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(244,238,222)'; g.fillRect(0, 0, 50, 70);
  g.fillStyle = 'rgb(30,26,26)'; g.font = '700 6.4px "Playfair Display", serif'; g.textAlign = 'center'; g.fillText('El Eco de Almagre', 25, 8); g.fillRect(3, 10, 44, .6);
  g.font = '700 5.6px "Bebas Neue", sans-serif'; (titular || 'LA LUZ VUELVE').split('|').forEach((s, i) => g.fillText(s, 25, 17 + i * 5.6));
  for (let c = 0; c < 3; c++) for (let y = 28; y < 66; y += 2.2) if (r() > .08) g.fillRect(3 + c * 15, y, 12 * (y > 62 && r() < .5 ? .6 : 1), .8);
  return T; }
/* la pared de ladrillo (izquierda): el cartel viejo de las fiestas, las galeras colgadas y un reloj de pared */
function imParedIzqPaint(T) { const g = T.g, r = mulberry32(650);
  g.fillStyle = 'rgba(30,20,20,.35)'; g.fillRect(386, 98, 150, 200); for (let i = 0; i < 4; i++) g.fillRect(640 + i * 90 + 5, 126, 64, 112); g.beginPath(); g.arc(1045, 136, 44, 0, TAU); g.fill(); g.fillRect(124, 256, 200, 8);
  g.fillStyle = 'rgb(236,214,170)'; g.fillRect(380, 90, 150, 200); g.fillStyle = 'rgb(180,54,40)'; g.fillRect(392, 102, 126, 70); g.fillStyle = 'rgb(240,220,170)'; g.font = '700 22px "Cinzel", serif'; g.textAlign = 'center'; g.fillText('FIESTAS', 455, 136); g.font = '700 14px "Cinzel", serif'; g.fillText('DE ALMAGRE', 455, 158);
  g.fillStyle = 'rgb(60,40,30)'; g.font = '700 30px "Playfair Display", serif'; g.fillText('1931', 455, 222); g.font = '12px "Space Mono", monospace'; g.fillText('BAILE · CUCAÑA · BANDA', 455, 256); g.fillStyle = 'rgba(120,90,50,.25)'; g.fillRect(380, 90, 150, 200);
  for (let i = 0; i < 4; i++) { const x = 640 + i * 90; g.fillStyle = 'rgb(60,60,64)'; g.fillRect(x + 30, 110, 4, 10); g.fillStyle = 'rgb(150,152,160)'; g.fillRect(x, 120, 64, 110); g.fillStyle = 'rgb(110,112,120)'; g.fillRect(x + 6, 126, 52, 98); g.fillStyle = 'rgba(220,224,232,.5)'; g.fillRect(x + 6, 126, 6, 98); }
  g.fillStyle = 'rgb(90,60,40)'; g.beginPath(); g.arc(1040, 130, 44, 0, TAU); g.fill(); g.fillStyle = 'rgb(240,232,212)'; g.beginPath(); g.arc(1040, 130, 36, 0, TAU); g.fill(); g.strokeStyle = 'rgb(40,30,30)'; g.lineWidth = 3; g.beginPath(); g.moveTo(1040, 130); g.lineTo(1040, 104); g.moveTo(1040, 130); g.lineTo(1058, 136); g.stroke();
  g.fillStyle = 'rgb(140,94,56)'; g.fillRect(120, 250, 200, 8); for (let i = 0; i < 6; i++) { g.fillStyle = ['rgb(40,40,50)', 'rgb(140,40,36)', 'rgb(40,70,120)'][i % 3]; g.fillRect(132 + i * 30, 214, 22, 36); g.fillStyle = 'rgb(236,226,200)'; g.fillRect(134 + i * 30, 226, 18, 10); } }
/* la pared de yeso (derecha): el calendario de noviembre, la primera página enmarcada de 1931 y la pizarra de encargos */
function imParedDerPaint(T) { const g = T.g;
  g.fillStyle = 'rgb(250,246,236)'; g.fillRect(820, 110, 110, 150); g.fillStyle = 'rgb(180,40,40)'; g.fillRect(820, 110, 110, 30); g.fillStyle = '#fff'; g.font = '700 16px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('NOVIEMBRE', 875, 131);
  g.fillStyle = 'rgb(60,56,52)'; g.font = '10px "Space Mono", monospace'; for (let d = 1; d <= 30; d++) { const c = (d + 6) % 7, rr = Math.floor((d + 6) / 7); g.fillText(String(d), 834 + c * 14, 152 + rr * 20); }
  g.fillStyle = 'rgb(90,62,40)'; g.fillRect(470, 80, 190, 240); g.fillStyle = 'rgb(232,224,200)'; g.fillRect(482, 92, 166, 216); g.fillStyle = 'rgb(40,36,32)'; g.font = '700 17px "Playfair Display", serif'; g.fillText('El Eco de Almagre', 565, 118); g.fillRect(492, 126, 146, 2);
  g.font = '700 22px "Bebas Neue", sans-serif'; g.fillText('PRIMER NÚMERO', 565, 152); for (let c = 0; c < 3; c++) for (let y = 166; y < 296; y += 6) g.fillRect(494 + c * 50, y, 42, 2);
  g.fillStyle = 'rgb(40,50,44)'; g.fillRect(140, 120, 220, 150); g.strokeStyle = 'rgb(140,100,60)'; g.lineWidth = 8; g.strokeRect(140, 120, 220, 150); g.fillStyle = 'rgba(240,240,230,.85)'; g.font = '600 20px "Caveat", cursive'; g.textAlign = 'left';
  ['Encargos:', '- carteles playa', '- placas calles', '- El Eco (diario)'].forEach((l, i) => g.fillText(l, 156, 150 + i * 30)); }
/* el suelo de la imprenta (u = x − X0; v = (Z1 − z)·1200/1470): las juntas de testa con sus clavos, el camino gastado de la puerta al chibalete,
   a la mesa y a la prensa, la tinta (charcos, salpicaduras y el rastro del rodillo), los tipos de plomo que se cayeron al pie del chibalete,
   recortes de papel, y la sombra contra las paredes */
function imSueloPaint(T) { const g = T.g, r = mulberry32(607), U_ = x => x - IM.X0, V = z => (IM.Z1 - z) * T.h / (IM.Z1 - IM.Z0 + 300);
  for (let y = 0; y < T.h; y += 26) for (let x = -r() * 300; x < T.w; x += 180 + r() * 220) { g.fillStyle = 'rgba(30,18,10,.6)'; g.fillRect(x, y, 1.2, 26); g.fillStyle = 'rgba(255,226,180,.12)'; g.fillRect(x + 1.2, y, .8, 26); g.fillStyle = 'rgba(30,20,16,.65)'; for (const dx of [-4, 4]) { g.beginPath(); g.arc(x + dx, y + 7, 1, 0, TAU); g.arc(x + dx, y + 19, 1, 0, TAU); g.fill(); } }
  g.save(); g.lineCap = 'round'; for (const [x0, z0, x1, z1, w] of [[-75, 1310, -300, 900, 90], [-300, 900, -470, 1150, 70], [-300, 900, -270, 660, 80], [-200, 760, 300, 780, 80], [-75, 1310, 300, 1000, 70]]) for (let k = 0; k < 5; k++) { g.strokeStyle = 'rgba(214,190,150,.05)'; g.lineWidth = w * (1 - k * .16); g.beginPath(); g.moveTo(U_(x0) + Math.sin(k) * 8, V(z0)); g.lineTo(U_(x1) - Math.sin(k) * 8, V(z1)); g.stroke(); } g.restore();
  const tinta = (x, z, rr, a = .7) => { const gr = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), rr); gr.addColorStop(0, `rgba(16,14,20,${a})`); gr.addColorStop(.7, `rgba(16,14,20,${a * .6})`); gr.addColorStop(1, 'rgba(16,14,20,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(U_(x), V(z), rr, rr * (.6 + r() * .4), r() * 3, 0, TAU); g.fill(); };
  for (const [x, z, rr] of [[260, 790, 26], [330, 770, 12], [170, 980, 16], [-150, 690, 20], [-200, 680, 8], [420, 960, 10]]) tinta(x, z, rr);
  for (let i = 0; i < 90; i++) { const a = r() * TAU, d = 10 + r() * 90, [cx, cz] = r() < .6 ? [280, 800] : [-170, 690]; g.fillStyle = `rgba(16,14,20,${.4 + r() * .4})`; g.beginPath(); g.arc(U_(cx + Math.cos(a) * d), V(cz + Math.sin(a) * d * .6), .6 + r() * 1.6, 0, TAU); g.fill(); }
  { g.strokeStyle = 'rgba(20,18,24,.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(U_(-130), V(700)); g.quadraticCurveTo(U_(-40), V(730), U_(40), V(720)); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(20,18,24,.2)'; g.beginPath(); g.moveTo(U_(40), V(720)); g.lineTo(U_(110), V(716)); g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = -680 + r() * 420, z = 1100 + r() * 80; g.save(); g.translate(U_(x), V(z)); g.rotate(r() * TAU); g.fillStyle = 'rgb(150,152,160)'; g.fillRect(-1.2, -.8, 2.4, 1.6); g.fillStyle = 'rgba(230,236,244,.8)'; g.fillRect(-1.2, -.8, 1, .6); g.restore(); }
  for (let i = 0; i < 26; i++) { const x = -500 + r() * 1100, z = 500 + r() * 700; g.save(); g.translate(U_(x), V(z)); g.rotate(r() * TAU); g.fillStyle = `rgba(240,234,218,${.6 + r() * .3})`; g.fillRect(-4 - r() * 6, -2 - r() * 3, 8 + r() * 10, 4 + r() * 5); g.restore(); }
  texDesgaste(T, { ao: [40, 0, 50, 50], aoA: .45, col: [40, 28, 24], manchas: 10, manchaR: 80, manchaCol: [80, 60, 44], grano: .2, seed: 608 }); }
function imprentaPaintMO() {
  IMX.suelo = matWood(1440, 1200, { seed: 601, c: [128, 86, 54], plank: 26 }); imSueloPaint(IMX.suelo); texShade(IMX.suelo, [60, 40, 50], .3);
  IMX.pared = matPlaster(1200, 440, { seed: 602, c: [226, 214, 190] }); texShade(IMX.pared, [70, 60, 80], .2);
  IMX.ladrillo = matBrick(1200, 440, { seed: 603 }); texShade(IMX.ladrillo, [60, 50, 70], .25); imParedIzqPaint(IMX.ladrillo); imParedDerPaint(IMX.pared);
  /* lo que les pasó a las paredes: hollín arriba (la estufa y la lámpara), la mugre que sube del suelo, roces de hombros y de cajas, regueros de la gotera vieja */
  texDesgaste(IMX.ladrillo, { ao: [34, 0, 30, 30], aoA: .4, col: [40, 30, 30], mugre: 70, mugreA: .45, manchas: 6, manchaR: 80, manchaCol: [70, 56, 50], seed: 609 });
  texDesgaste(IMX.pared, { ao: [34, 0, 30, 30], aoA: .35, col: [60, 48, 44], mugre: 60, mugreA: .4, rozaduras: { y: 300, h: 40, n: 120 }, regueros: 4, regY: 30, manchas: 4, manchaR: 70, seed: 610 });
  IMX.techo = matWood(1440, 1200, { seed: 604, c: [110, 76, 50], plank: 40 }); texShade(IMX.techo, [30, 20, 30], .45);
  /* la pared del fondo: abajo zócalo de madera, arriba yeso con una mancha de humedad vieja */
  { const T = matPlaster(1440, 440, { seed: 605, c: [222, 208, 182] }), g = T.g, r = mulberry32(606); woodGrain(g, 0, 330, 1440, 110, [110, 72, 44], r, {}); g.fillStyle = 'rgba(40,24,14,.6)'; g.fillRect(0, 328, 1440, 3);
    g.fillStyle = 'rgba(150,130,100,.18)'; g.beginPath(); g.ellipse(1240, 60, 120, 50, .2, 0, TAU); g.fill();
    /* huellas de dedos entintados donde Cícero se apoya al salir del chibalete, y el cerco de humo de la estufa sobre su tubo */
    for (let i = 0; i < 14; i++) { const x = 470 + r() * 40, y = 190 + r() * 90; g.fillStyle = `rgba(20,18,24,${.12 + r() * .2})`; g.beginPath(); g.ellipse(x, y, 2 + r() * 2, 3 + r() * 2, r(), 0, TAU); g.fill(); }
    { const gr = g.createRadialGradient(505, 40, 0, 505, 40, 120); gr.addColorStop(0, 'rgba(40,34,30,.3)'); gr.addColorStop(1, 'rgba(40,34,30,0)'); g.fillStyle = gr; g.fillRect(385, 0, 240, 200); }
    texDesgaste(T, { ao: [34, 0, 40, 40], aoA: .4, col: [50, 40, 40], polvo: 30, polvoA: .1, manchas: 5, manchaR: 70, seed: 611 });
    texShade(T, [60, 50, 70], .22); IMX.fondo = T; }
  IMX.cajas = [imCajasPaint(430, 130, false, 612), imCajasPaint(430, 130, true, 613)]; IMX.chibF = imChibFrentePaint();
  IMX.fuera = imFueraPaint(); IMX.cristal = imCristalPaint('El Eco de Almagre', 'IMPRENTA · DESDE 1931 · A MANO', 530, 260, 621); IMX.puertaC = imCristalPaint('IMPRENTA', 'PASE', 170, 250, 622);
  IMX.marmol = matMarble(300, 120, { seed: 630 }); IMX.vinos = (() => { const T = tex(360, 40, 2), g = T.g, r = mulberry32(631); woodGrain(g, 0, 0, 360, 40, [120, 74, 40], r, {}); g.fillStyle = 'rgb(236,214,160)'; g.font = '700 18px "Cinzel", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VINOS VERDEJO · 1902', 180, 21); return T; })();
  IMX.pliegos = [0, 1, 2, 3].map(i => imPliegoPaint(640 + i, ['NO ES SINERGIA|ES LA TURBINA', 'LA LUZ VUELVE|AL AMANECER', 'NO ES SINERGIA|ES LA TURBINA', 'ALMAGRE|SE ENCIENDE SOLA'][i]));
}
LOAD_MO.push(['Componiendo la imprenta letra a letra…', () => imprentaPaintMO()]);
/* ---------- piezas ---------- */
function imVela(t, x, y, z, k = 1, i = 0) { const s = PS(z), p = PJ(x, y, z), fl = 1 + Math.sin(t * 13 + i * 2.1) * .08 + Math.sin(t * 31 + i) * .05;
  ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(p[0] - 3 * s, p[1] - 18 * s, 6 * s, 18 * s); ctx.fillStyle = 'rgb(200,190,170)'; ctx.fillRect(p[0] + 1 * s, p[1] - 18 * s, 2 * s, 18 * s);
  ctx.fillStyle = 'rgb(60,50,40)'; ctx.fillRect(p[0] - .5 * s, p[1] - 21 * s, 1 * s, 3 * s);
  if (k > .02) { ctx.fillStyle = `rgba(255,${200 + Math.sin(t * 9 + i) * 20},120,${k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 25 * s * fl, 2.6 * s, 5.4 * s * fl, Math.sin(t * 5 + i) * .1, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,220,${k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 24 * s, 1.1 * s, 2.4 * s, 0, 0, TAU); ctx.fill();
    LGT(p[0], p[1] - 25 * s, Math.min(320 * s, 260) * fl, '255,180,100', .42 * k / Math.max(1, CAM.zoom * .8)); LGF(p[0], p[1] - 25 * s, 30 * s, '255,230,170', .7 * k); } }
function imPrensa(t, o) { const P = IM.PRENSA, dx = o.prensaX ?? 0, a = clamp(o.prensa ?? 1), press = clamp(o.press ?? 0); if (a < .01) return;
  const X = x => x + dx, wood = [128, 82, 46], woodD = [92, 58, 32], top = [150, 100, 60];
  sombraContacto(X(P.x0), X(P.x1), P.z0, P.z1, { r: 26, a: .55 * a });
  /* la mesa (el lecho) con su cama de mármol y las patas */
  for (const [x, z] of [[P.x0 + 10, P.z0 + 10], [P.x1 - 30, P.z0 + 10], [P.x0 + 10, P.z1 - 30], [P.x1 - 30, P.z1 - 30]]) box3({ x0: X(x), x1: X(x + 20), y0: -90, y1: 0, z0: z, z1: z + 20 }, { front: woodD, left: woodD, right: woodD });
  box3({ x0: X(P.x0), x1: X(P.x1), y0: -100, y1: -84, z0: P.z0, z1: P.z1 }, { front: wood, top, left: woodD, right: woodD });
  hplane(IMX.marmol, X(P.x0 + 60), X(P.x1 - 60), P.z0 + 20, P.z1 - 20, -101);
  /* la cama entintada (donde baja la platina) y la pila de pliegos ya tirados a un lado */
  { const P2 = poly3([[X(190), -101.3, P.z0 + 40], [X(410), -101.3, P.z0 + 40], [X(410), -101.3, P.z1 - 40], [X(190), -101.3, P.z1 - 40]]); if (P2) { ctx.fillStyle = 'rgba(24,22,28,.55)'; ctx.fill(P2); } }
  for (let k = 0; k < 6; k++) box3({ x0: X(P.x1 - 56 + k % 2), x1: X(P.x1 - 8 - k % 3), y0: -102 - (k + 1) * 1.6, y1: -102 - k * 1.6, z0: P.z0 + 24, z1: P.z0 + 84 }, { front: k % 2 ? [236, 230, 214] : [222, 216, 200], top: [244, 240, 228] });
  /* los dos postes, el travesaño con su letrero y el husillo */
  const zc = (P.z0 + P.z1) / 2;
  for (const x of [P.x0 + 20, P.x1 - 60]) { box3({ x0: X(x), x1: X(x + 40), y0: -360, y1: -100, z0: zc - 24, z1: zc + 24 }, { front: wood, left: woodD, right: woodD });
    /* los herrajes: dos pletinas de hierro con sus pernos y el canto del poste que recibe la luz */ if (zc - 24 - CAM.z > 14) { const s = PS(zc - 24); for (const y of [-340, -130]) { const a1 = PJ(X(x) - 1, y, zc - 25), b1 = PJ(X(x + 40) + 1, y + 12, zc - 25); ctx.fillStyle = 'rgb(56,54,56)'; ctx.fillRect(a1[0], a1[1], b1[0] - a1[0], b1[1] - a1[1]); ctx.fillStyle = 'rgba(200,204,210,.5)'; for (const bx of [10, 30]) { const q = PJ(X(x + bx), y + 6, zc - 26); ctx.beginPath(); ctx.arc(q[0], q[1], 2.2 * s, 0, TAU); ctx.fill(); } }
      const e0 = PJ(X(x), -360, zc - 24), e1 = PJ(X(x), -100, zc - 24); ctx.strokeStyle = 'rgba(255,226,180,.3)'; ctx.lineWidth = Math.max(.6 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke(); } }
  box3({ x0: X(P.x0), x1: X(P.x1), y0: -400, y1: -360, z0: zc - 30, z1: zc + 30 }, { front: T => vplane(IMX.vinos, [X(P.x0), zc - 30], [X(P.x1), zc - 30], -400, -360), bottom: woodD, left: woodD, right: woodD, top });
  const xm = X((P.x0 + P.x1) / 2), py = lerp(-200, -118, press);
  cil3([xm, -360, zc], [xm, py - 14, zc], 11, [170, 140, 90]); /* la rosca */ { const s = PS(zc); ctx.strokeStyle = 'rgba(60,40,20,.6)'; ctx.lineWidth = Math.max(1, 1.6 * s); for (let y = -352; y < py - 16; y += 12) { const p1 = PJ(xm - 11, y, zc), p2 = PJ(xm + 11, y + 6, zc); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); } }
  /* la barra de la palanca, que gira al apretar */ { const ang = press * 1.4 + .3, L = 150, p1 = [xm - Math.cos(ang) * L, py - 30, zc - Math.sin(ang) * L * .6], p2 = [xm + Math.cos(ang) * L, py - 30, zc + Math.sin(ang) * L * .6]; cil3(p1, p2, 5, [60, 56, 54]); for (const q of [p1, p2]) { const p = PJ(...q), s = PS(q[2]); ctx.fillStyle = 'rgb(160,40,36)'; ctx.beginPath(); ctx.arc(p[0], p[1], 7 * s, 0, TAU); ctx.fill(); } }
  /* la platina (el pisón) */ box3({ x0: xm - 110, x1: xm + 110, y0: py - 14, y1: py, z0: zc - 60, z1: zc + 60 }, { front: [86, 84, 86], top: [120, 118, 120], left: [66, 64, 66], right: [66, 64, 66], bottom: [50, 50, 52] });
}
function imChibalete(t, o) { const C = IM.CHIB, f = clamp(o.chib ?? 1); sombraContacto(C.x0, C.x1, C.z0, C.z1, { r: 20, a: .55 });
  box3({ x0: C.x0, x1: C.x1, y0: -C.h, y1: 0, z0: C.z0, z1: C.z1 }, { front: T => vplane(IMX.chibF, [C.x0, C.z0], [C.x1, C.z0], -C.h, 0), right: [100, 66, 40], left: [100, 66, 40] });
  const A = [C.x0, -C.h - 70, C.z1], B = [C.x1, -C.h - 70, C.z1], Cc = [C.x1, -C.h, C.z0], D = [C.x0, -C.h, C.z0];
  quad3T(IMX.cajas[0], A, B, Cc, D, { nu: 8, nv: 6 }); if (f > .01) { ctx.save(); ctx.globalAlpha = f; quad3T(IMX.cajas[1], A, B, Cc, D, { nu: 8, nv: 6 }); ctx.restore(); }
  /* los cantos de la caja inclinada */ box3({ x0: C.x0 - 6, x1: C.x0, y0: -C.h - 76, y1: -C.h, z0: C.z0, z1: C.z1 }, { front: [110, 72, 44], left: [96, 62, 38], right: [96, 62, 38] }); box3({ x0: C.x1, x1: C.x1 + 6, y0: -C.h - 76, y1: -C.h, z0: C.z0, z1: C.z1 }, { front: [110, 72, 44], left: [96, 62, 38], right: [96, 62, 38] });
}
/* la balda de cajas sobre el chibalete y los tarros de tinta (en la pared del fondo) */
function imBalda(t, o) { const C = IM.CHIB, z = IM.Z1 - 2, s = PS(z);
  box3({ x0: C.x0, x1: C.x1, y0: -300, y1: -290, z0: z - 40, z1: z }, { front: [120, 80, 48], bottom: [80, 50, 30] });
  for (let i = 0; i < 4; i++) { const x0 = C.x0 + 10 + i * 104; box3({ x0, x1: x0 + 96, y0: -340, y1: -300, z0: z - 36, z1: z - 4 }, { front: [140, 94, 56], top: [160, 110, 66] }); const p = PJ(x0 + 48, -320, z - 36); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(p[0] - 12 * s, p[1] - 4 * s, 24 * s, 8 * s); }
  for (let i = 0; i < 5; i++) { const x = C.x0 + 30 + i * 80, p = PJ(x, -290, z - 20); ctx.fillStyle = i % 2 ? 'rgb(30,30,40)' : 'rgb(120,30,30)'; ctx.fillRect(p[0] - 9 * s, p[1] - 30 * s, 18 * s, 30 * s); ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(p[0] - 8 * s, p[1] - 22 * s, 16 * s, 9 * s); } }
function imMesa(t, o) { const M = IM.MESA; sombraContacto(M.x0 + 6, M.x1 - 6, M.z0 + 6, M.z1 - 6, { r: 22, a: .45 });
  for (const [x, z] of [[M.x0 + 10, M.z0 + 10], [M.x1 - 30, M.z0 + 10], [M.x0 + 10, M.z1 - 30], [M.x1 - 30, M.z1 - 30]]) box3({ x0: x, x1: x + 20, y0: -M.h, y1: 0, z0: z, z1: z + 20 }, { front: [92, 58, 32], left: [80, 50, 28], right: [80, 50, 28] });
  box3({ x0: M.x0, x1: M.x1, y0: -M.h - 8, y1: -M.h + 10, z0: M.z0, z1: M.z1 }, { front: [128, 82, 46], left: [100, 64, 36], right: [100, 64, 36] }); hplane(IMX.marmol, M.x0, M.x1, M.z0, M.z1, -M.h - 8);
  /* la forma: el marco de hierro (la rama) con las líneas de tipos */ const fo = clamp(o.forma ?? 0), y = -M.h - 9;
  { const P = poly3([[M.x0 + 40, y, M.z0 + 20], [M.x0 + 170, y, M.z0 + 20], [M.x0 + 170, y, M.z1 - 20], [M.x0 + 40, y, M.z1 - 20]]); if (P) { ctx.fillStyle = 'rgb(70,70,76)'; ctx.fill(P); } }
  for (let i = 0; i < 9; i++) { const zz = M.z0 + 30 + i * 8.6, len = (i === 0 || i === 1 ? 110 : 80 + hsh(i, 2) * 30) * clamp(fo * 9 - i), P = poly3([[M.x0 + 50, y - .5, zz], [M.x0 + 50 + len, y - .5, zz], [M.x0 + 50 + len, y - .5, zz + 4], [M.x0 + 50, y - .5, zz + 4]]); if (P && len > 1) { ctx.fillStyle = i < 2 ? 'rgb(170,174,184)' : 'rgb(140,144,152)'; ctx.fill(P); } }
  /* el tintero, la plancha entintada y el rodillo */ { const P = poly3([[M.x1 - 110, y, M.z0 + 25], [M.x1 - 20, y, M.z0 + 25], [M.x1 - 20, y, M.z1 - 30], [M.x1 - 110, y, M.z1 - 30]]); if (P) { ctx.fillStyle = 'rgb(28,26,30)'; ctx.fill(P); } }
  cil3([M.x1 - 100, y - 8, M.z1 - 18], [M.x1 - 30, y - 8, M.z1 - 18], 7, [40, 38, 44]); { const p = PJ(M.x1 - 40, y, M.z0 + 12), s = PS(M.z0); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(p[0] - 8 * s, p[1] - 12 * s, 16 * s, 12 * s); }
  if ((o.velas ?? 0) > .01) for (const [i, x, z] of [[0, M.x0 + 20, M.z0 + 10], [1, M.x1 - 14, M.z0 + 6], [2, (M.x0 + M.x1) / 2 + 40, M.z1 - 6]]) imVela(t, x, y, z, o.velas, i); }
function imPliegos(t, z, n, k0 = 0) { if (n <= 0) return; const a = PJ(IM.X0 + 120, -360, z), b = PJ(IM.X1 - 80, -360, z); ctx.strokeStyle = 'rgba(70,60,50,.8)'; ctx.lineWidth = Math.max(1, PS(z) * 1.4); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 10 * PS(z), b[0], b[1]); ctx.stroke();
  for (let i = 0; i < Math.min(9, n); i++) { const x = IM.X0 + 170 + i * 135, sw = Math.sin(t * 1.3 + i * 1.7 + z) * 3, T = IMX.pliegos[(i + k0) % 4], sag = Math.sin((i + .5) / 9 * PI) * 8;
    vplane(T, [x + sw, z], [x + 50 + sw, z], -358 + sag, -288 + sag); const p = PJ(x + 25, -360 + sag, z), s = PS(z); ctx.fillStyle = 'rgb(200,170,110)'; ctx.fillRect(p[0] - 2 * s, p[1] - 2 * s, 4 * s, 7 * s); } }
function imLampara(t, o) { const L = IM.LAMP, s = PS(L.z), top = PJ(L.x, -IM.HT, L.z), p = PJ(L.x, L.y, L.z), on = clamp(o.lamp ?? 0);
  ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(p[0], p[1] - 20 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(40,90,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 34 * s, p[1]); ctx.lineTo(p[0] - 34 * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(236,232,220)'; ctx.fillRect(p[0] - 34 * s, p[1] - 2 * s, 68 * s, 3 * s);
  ctx.fillStyle = on > .05 ? `rgb(255,${236},${190})` : 'rgb(200,196,180)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 4 * s, 8 * s, 0, TAU); ctx.fill();
  if (on > .02) { LGT(p[0], p[1] + 10 * s, 900 * s, '255,206,140', .55 * on); LGF(p[0], p[1] + 6 * s, 60 * s, '255,240,200', .8 * on); const q = PJ(L.x, 0, L.z); LGT(q[0], q[1], 700 * s, '255,196,130', .3 * on); } }
/* la estufa de hierro del rincón (entre el chibalete y la puerta) con el crisol de plomo encima: el tubo sube por la pared hasta el techo, la
   boca enseña la brasa y del crisol sale un hilo de vaho que huele a plomo. k (0…1): encendida */
function imEstufa(t, x, z, k = 1) { const R = 26, H = 64, iron = [52, 50, 52]; sombraContacto(x - R, x + R, z - R * .8, z + R * .8, { round: true, r: 12, a: .55 });
  for (const [dx, dz] of [[-18, -14], [18, -14], [-18, 14], [18, 14]]) cil3([x + dx, 0, z + dz], [x + dx * .8, -14, z + dz * .8], 2.4, iron);
  cil3([x, -14, z], [x, -14 - H, z], R, iron, { shine: .5 }); cil3([x, -14 - H, z], [x, -20 - H, z], R + 3, [70, 66, 66]);
  if (z - R - CAM.z > 14) { const s = PS(z - R), a1 = PJ(x - 12, -30, z - R - 1), b1 = PJ(x + 12, -48, z - R - 1), fl = .8 + .2 * Math.sin(t * 7) * Math.sin(t * 2.3); ctx.fillStyle = 'rgb(30,28,30)'; ctx.fillRect(a1[0] - 2 * s, b1[1] - 2 * s, b1[0] - a1[0] + 4 * s, a1[1] - b1[1] + 4 * s);
    ctx.fillStyle = k > .02 ? `rgba(255,${120 + 60 * fl},40,${.85 * k})` : 'rgb(40,36,36)'; ctx.fillRect(a1[0], b1[1], b1[0] - a1[0], a1[1] - b1[1]); ctx.fillStyle = 'rgba(30,28,30,.8)'; for (let i = 1; i < 4; i++) ctx.fillRect(a1[0] + (b1[0] - a1[0]) * i / 4 - .8 * s, b1[1], 1.6 * s, a1[1] - b1[1]);
    /* el resplandor de la brasa, pintado aquí mismo en un rectángulo pequeño: con LGT, de día, encendía la capa de luces entera solo por ella (+4 ms) */
    if (k > .02) { const cx = (a1[0] + b1[0]) / 2, cy = a1[1], R = 70 * s, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, `rgba(255,150,70,${.28 * k * fl})`); g.addColorStop(1, 'rgba(255,150,70,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); ctx.restore(); } }
  /* el crisol con el plomo (un espejo gris que brilla) y el cazo de colar apoyado */ cil3([x, -20 - H, z], [x, -36 - H, z], 13, [90, 86, 84], { shine: .7 }); { const p = PJ(x, -36 - H, z), s = PS(z); ctx.fillStyle = 'rgb(176,180,188)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 11 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(p[0] - 3 * s, p[1] - .6 * s, 4 * s, 1 * s, 0, 0, TAU); ctx.fill(); }
  cil3([x + 8, -38 - H, z], [x + 34, -52 - H, z - 6], 1.4, [60, 58, 60]);
  /* el tubo: sube, codo y entra en la pared */ cil3([x, -20 - H, z + 10], [x, -IM.HT + 60, z + 10], 7, [44, 42, 44]); cil3([x, -IM.HT + 60, z + 10], [x, -IM.HT + 60, IM.Z1], 7, [44, 42, 44]);
  if (k > .02) humoSube(t, x, -40 - H, z, { n: 6, per: 4, h: 90, r: 18, wx: 10, a: .12 * k, col: [210, 214, 220], seed: 61 }); }
/* el sol de la calle en el suelo (de día): lo que dejan el escaparate y el cristal de la puerta, alargado hacia dentro y hacia la izquierda */
function imSolSuelo(o) { const [d0, d1, dh] = IM.DOOR, [w0, w1, wt, wb] = IM.WIN, Z = IM.Z1, K = 520 / 330, DX = -240 / 330, a = o.a ?? 1, q = (x, h) => [x + DX * h, -.3, Z - K * h];
  ctx.save();   /* mezcla normal (sin GPU, un relleno en screen cuesta como la pantalla entera) */
  for (const [x0, x1, hb, ht, al] of [[w0 + 10, w1 - 10, -wb, -wt, .2], [d0 + 6, d1 - 6, 6, -dh - 4, .14]]) { const P = poly3([q(x0, hb), q(x1, hb), q(x1, ht), q(x0, ht)]); if (!P) continue;
    ctx.fillStyle = `rgba(255,226,170,${al * a * .7})`; ctx.fill(P); }   /* color liso: con la cámara encima, el degradado costaba 2 ms */
  ctx.restore(); }
/* los personajes en la imprenta: el decorado está a escala humana y el elenco es pequeño, así que aquí van a ×1,6 (con su sombra) */
const IMK = 1.6;
function vecIM(put_, t, id, f, x, z, o = {}) { put_(z - .4, () => pxShadow(id, x, z, o.y ?? 0, { w: 14 * IMK })); vecTP(put_, t, id, f, x, z, { ...o, k: IMK, shadow: false, h: (ALTO[id] ?? 70) * IMK }); }
/* el Barón Secamanos a la escala de la imprenta (flota, con su chorro de aire caliente) */
function baronIM(t, x, z, f = {}, o = {}) { const yy = 100 * IMK + baronBob(t), c = elencoCanvas('secamanos', f), cell = pxCell('secamanos', z, IMK), [fx, fy] = pxFoot(x, yy, z);
  pxShadow('secamanos', x, z, yy, { w: 18 * IMK, a: .25 }); if ((o.jet ?? .35) > 0) hotJet(t, x, yy, z, o.jet ?? .35, { ang: o.rot ?? 0, len: Math.min(o.jetLen ?? 140 * IMK, yy + 30), w: 22 * IMK });
  pxBlit(c, fx, fy, cell, { rot: o.rot, flip: o.flip }); posMark('secamanos', x, yy, z, 90 * IMK); }
function cuIM(id, x, z, k = 1, o = {}) { const A = altoTP(id) * IMK, y = o.y ?? 0, ps = 330 * k / A; return cEnc(x + (o.dx ?? 0), z, ps, -(A * .5 + y), o.sy ?? 70, z - (o.d ?? 420), -(A * .62 + y + (o.cy ?? 0))); }
/* ---------- la imprenta en t ---------- */
function drawImprentaMO(t, o = {}) {
  lightsBegin(); T0(); const luz = o.luz || 'dia', Z = IM.Z1, [d0, d1, dh] = IM.DOOR, [w0, w1, wt, wb] = IM.WIN;
  /* fuera, por los huecos: la calle (de día, al alba o de noche) */
  ctx.fillStyle = luz === 'dia' ? 'rgb(200,214,226)' : 'rgb(10,12,22)'; ctx.fillRect(-SW, -1000, SW * 2, 2000);
  vplane(IMX.fuera, [-1800, Z + 1400], [1800, Z + 1400], -1240, 160, { n: 1 });
  if (luz !== 'dia') { const P = poly3([[-1800, -1240, Z + 1390], [1800, -1240, Z + 1390], [1800, 160, Z + 1390], [-1800, 160, Z + 1390]]); if (P) { ctx.fillStyle = luz === 'alba' ? 'rgba(90,70,110,.55)' : 'rgba(8,10,26,.86)'; ctx.fill(P); }
    if (luz === 'noche' || luz === 'alba') for (let i = 0; i < 9; i++) { const p = PJ(-1500 + i * 380, -600 - (i % 3) * 200, Z + 1380), s = PS(Z + 1380); ctx.fillStyle = `rgba(255,214,140,${luz === 'alba' ? .3 : .75})`; ctx.fillRect(p[0], p[1], 60 * s, 90 * s); } }
  /* el cristal del escaparate y de la puerta (con su letrero al revés) */
  { const P = poly3([[w0, wt, Z], [w1, wt, Z], [w1, wb, Z], [w0, wb, Z]]); if (P) { ctx.fillStyle = luz === 'dia' ? 'rgba(220,236,246,.18)' : 'rgba(30,36,60,.25)'; ctx.fill(P); } vplane(IMX.cristal, [w0 + 10, Z - .5], [w1 - 10, Z - .5], wt + 10, wb - 10, { n: 1 }); vplane(IMX.puertaC, [d0 + 6, Z - .5], [d1 - 6, Z - .5], dh + 4, -6, { n: 1 }); }
  /* suelo, techo y paredes (la del fondo, con sus huecos) */
  hplane(IMX.suelo, IM.X0, IM.X1, IM.Z0 - 300, IM.Z1, 0); hplane(IMX.techo, IM.X0, IM.X1, IM.Z0 - 300, IM.Z1, -IM.HT);
  vplaneC(IMX.ladrillo, [IM.X0, IM.Z0 - 300], [IM.X0, IM.Z1], -IM.HT, 0); vplaneC(IMX.pared, [IM.X1, IM.Z1], [IM.X1, IM.Z0 - 300], -IM.HT, 0);
  wallHoles(IMX.fondo, [IM.X0, Z], [IM.X1, Z], -IM.HT, 0, [[d0 - IM.X0, d1 - IM.X0, dh, 0], [w0 - IM.X0, w1 - IM.X0, wt, wb]]);
  /* el rincón en sombra al pie de cada pared y, de día, el sol que entra por el escaparate */
  rinconSombra([IM.X0, Z], [d0, Z], { h: 24, d: 34, a: .38 }); rinconSombra([d1, Z], [IM.X1, Z], { h: 24, d: 34, a: .38 }); rinconSombra([IM.X0, Math.max(IM.Z0, CAM.z + 200)], [IM.X0, Z], { h: 24, d: 34, a: .34 }); rinconSombra([IM.X1, Z], [IM.X1, Math.max(IM.Z0, CAM.z + 200)], { h: 24, d: 34, a: .34 });
  if (luz === 'dia') imSolSuelo({});
  /* los marcos de la puerta y del escaparate */ for (const [x0, x1, yt, yb] of [[d0, d1, dh, 0], [w0, w1, wt, wb]]) { const s = PS(Z), a = PJ(x0, yt, Z - 1), b = PJ(x1, yb, Z - 1); ctx.strokeStyle = 'rgb(70,52,36)'; ctx.lineWidth = 7 * s; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  /* las vigas del techo */ for (let z = IM.Z0; z < IM.Z1; z += 260) put(z, () => box3({ x0: IM.X0, x1: IM.X1, y0: -IM.HT, y1: -IM.HT + 30, z0: z, z1: z + 26 }, { front: [92, 62, 40], bottom: [70, 46, 30] }));
  /* lo de la obra: polvo en el suelo, una escalera de pintor y cubos */
  const ob = clamp(o.obra ?? 0);
  if (ob > .01) { put(1100, () => { ctx.globalAlpha = ob; const s = PS(1100); for (const [x, z] of [[420, 1100], [560, 640], [-560, 520]]) { const p = PJ(x, 0, z), q = PS(z); ctx.fillStyle = 'rgb(214,210,200)'; ctx.fillRect(p[0] - 16 * q, p[1] - 30 * q, 32 * q, 30 * q); ctx.fillStyle = 'rgb(150,146,140)'; ctx.fillRect(p[0] - 16 * q, p[1] - 30 * q, 32 * q, 4 * q); }
      const a = PJ(300, 0, 1150), b = PJ(360, -280, 1170); ctx.strokeStyle = 'rgb(176,140,90)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(a[0] + 50 * s, a[1]); ctx.lineTo(b[0] + 30 * s, b[1]); for (let k = 1; k < 6; k++) { ctx.moveTo(lerp(a[0], b[0], k / 6), lerp(a[1], b[1], k / 6)); ctx.lineTo(lerp(a[0] + 50 * s, b[0] + 30 * s, k / 6), lerp(a[1], b[1], k / 6)); } ctx.stroke(); ctx.globalAlpha = 1; }); }
  put(IM.CHIB.z0, () => imChibalete(t, o)); put(Z - 60, () => imBalda(t, o));
  put(1268, () => imEstufa(t, -215, 1272, o.estufa ?? (luz === 'dia' ? .6 : 1)));
  put(IM.MESA.z0, () => imMesa(t, o));
  put(IM.PRENSA.z0, () => imPrensa(t, o));
  /* el cesto de duelas de la prensa de uvas (ahora para el papel mojado) y las resmas */
  if ((o.prensa ?? 1) > .5) put(700, () => { const x = 600, z = 700, s = PS(z); sombraContacto(x - 60, x + 60, z - 30, z + 30, { round: true, r: 14, a: .5 }); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI, p1 = PJ(x + Math.cos(a) * 60, -110, z + Math.sin(a) * 30), p2 = PJ(x + Math.cos(a) * 60, 0, z + Math.sin(a) * 30); ctx.strokeStyle = i % 2 ? 'rgb(140,94,54)' : 'rgb(120,78,44)'; ctx.lineWidth = 12 * s; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
    for (const y of [-20, -90]) { const a = PJ(x - 60, y, z), b = PJ(x + 60, y, z); ctx.strokeStyle = 'rgb(70,70,74)'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const P = poly3([[x - 56, -112, z - 26], [x + 56, -112, z - 26], [x + 56, -112, z + 26], [x - 56, -112, z + 26]]); if (P) { ctx.fillStyle = 'rgb(244,238,222)'; ctx.fill(P); } });
  { const R = IM.RES; put(R.z0, () => { sombraContacto(R.x0, R.x1, R.z0, R.z1, { r: 14, a: .5 }); for (let k = 0; k < 5; k++) box3({ x0: R.x0 + (k % 2) * 6, x1: R.x1 - (k % 2) * 4, y0: -(k + 1) * 24, y1: -k * 24, z0: R.z0, z1: R.z1 }, { front: k % 2 ? [236, 230, 214] : [226, 220, 204], top: [246, 242, 230], left: [200, 194, 180] }); }); }
  if ((o.velas ?? 0) > .01) { put(IM.PRENSA.z0 - 1, () => { imVela(t, IM.PRENSA.x0 + 30, -102, IM.PRENSA.z0 + 10, o.velas, 5); imVela(t, IM.PRENSA.x1 - 30, -102, IM.PRENSA.z0 + 10, o.velas, 6); }); put(IM.CHIB.z0 - 1, () => imVela(t, IM.CHIB.x1 - 20, -IM.CHIB.h - 2, IM.CHIB.z0 + 4, o.velas, 7)); }
  put(IM.LAMP.z, () => imLampara(t, o));
  { const n = o.pliegos | 0; if (n) { put(IM.LINES[0], () => imPliegos(t, IM.LINES[0], n, 1)); put(IM.LINES[1], () => imPliegos(t, IM.LINES[1], n - 9, 0)); } }
  if (o.items) o.items(put, t);
  /* el polvo que flota en el sol del escaparate */ if (luz === 'dia') polvoSala(t, { x0: -300, x1: 700, y0: -380, y1: -10, z0: 700, z1: 1300 }, { n: 80, seed: 62, bright: .9, dim: .05 });
  flush();
  /* de día: la luz que entra por el escaparate y el polvo que brilla en ella */
  if (luz === 'dia') { godRays(t, [[w0 + 80, Z - 20, 150, 0], [w0 + 260, Z - 20, 170, 1.3], [w0 + 430, Z - 20, 120, 2.6]], { a: .035, dx: -240, dz: 520, y0: wt }); }
  if (o.fx) o.fx(t);
  if (luz === 'noche') tint('40,46,96', .62); else if (luz === 'velas') tint('30,30,62', .68); else if (luz === 'alba') tint('120,110,170', .38); else tint('255,236,214', .06);
  lightsComp(0);
}
