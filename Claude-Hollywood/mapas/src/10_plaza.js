/* =====================================================================
   MAPAS DE ALMAGRE · LA PLAZA MAYOR Y EL AYUNTAMIENTO (zona compartida entre películas)
   Planta (cm, la cámara mira hacia +z):
     · el Ayuntamiento en z 1800, x −900…900: cuerpo de dos plantas (1300 de alto), torre del reloj al centro
       (x −200…200, hasta 2250 con la veleta), balcón central en el primer piso (y −640, sale hasta z 1700),
       puerta grande en planta baja y escalinata de tres peldaños (z 1660…1800);
     · fachadas vecinas con volumen e interiores (motor 23_fachadas) a los lados, x ±1100…±4600, más atrás (z 2220);
     · suelo de adoquín de x −4600 a 4600, z 150…1800, con un anillo de losas alrededor de la fuente;
     · la fuente en (0, z 1000): pilón octogonal de radio 230 y 50 de alto, columna con taza a 170;
     · el quiosco de música en (−1500, z 1250): plataforma octogonal (radio 260, 70 de alto), 8 columnas, tejado de zinc;
     · naranjos en alcorques, bancos mirando a la fuente (girados hacia ella: `rot` de PZ.BENCHES), faroles de hierro.
   drawPlaza(t, o): o.ren (0 abandonada … 1 renovada), o.water (0…1 agua de la fuente; por defecto = ren), o.night (0…1),
     o.fiesta (guirnaldas de papel picado), o.flag (bandera en el balcón), o.items(put, t), o.fx(t), o.lit (ventanas encendidas 0…1),
     o.lampRot ([ángulo por farola], para doblarlas), o.balcony(t) y o.kiosco(t) (lo que pasa en el balcón y en el quiosco), o.hour,
     o.snow (0…1: nieve en el suelo, la fuente helada, gorros de nieve en el quiosco, los naranjos, los bancos, los faroles y la cornisa;
     llamar antes a plazaNievePaint() en la carga), o.wet (0…1: charcos tras la lluvia que reflejan cielo, farolas y a quien pase en o.refl),
     o.rain (ondas de las gotas en los charcos), o.palomas (false para quitar las palomas). Los naranjos se mecen con el viento (VIENTO) y por el cielo pasan nubes y pájaros.
   La pasada de calidad (noviembre de 2026): adoquín pieza a pieza con el camino gastado hacia el portón y la fuente (pzAdoquinPaint + pzDesgastePaint),
     losas con junta y humedad alrededor del pilón, sillería con desgaste en la planta baja del Ayuntamiento (cornisa, impostas, pilastras, alféizares con
     su sombra, dovelas y faroles de la puerta), cornisa y zócalo con volumen, bancos de listones y pies de hierro con sombra de contacto, farolas con
     cuerpo que de noche tienen cono, charco y polillas, el pilón con las caras de piedra, la humedad y los chorros que salpican, el quiosco con columnas
     de verdad y tarima de madera, sombra bajo cada cosa, palomas que picotean y dos sumideros.
   Personajes: de pie en el adoquín (y 0) entre z 400 y 900; en el balcón, y 640 en z 1720; en el quiosco, y 70.
   ===================================================================== */
const PZ = { ZA: 1800, X0: -4600, X1: 4600, Z0: 150, FU: { x: 0, z: 1000, r: 230, h: 50 }, KI: { x: -1500, z: 1250, r: 260, h: 70, col: 320 },
  BAL: { x0: -170, x1: 170, y: -640, z0: 1700 }, DOOR: { x0: -120, x1: 120, h: 340 },
  TREES: [[-2600, 760], [-2300, 1450], [2400, 720], [2650, 1420], [-800, 1550], [850, 1560]],
  BENCHES: [[-560, 760, .55], [560, 760, -.55], [-380, 1300, 2.6], [380, 1300, -2.6], [-1900, 620, 0], [1900, 620, 0]],
  LAMPS: [[-1000, 600], [1000, 600], [-2000, 1150], [2000, 1150], [-600, 1700], [600, 1700]] };
const PZX = {};
/* ---------- pintores ---------- */
/* el adoquín viejo de piedras redondeadas (lo siguen pidiendo otras calles, como la Calle de Molde); la plaza usa pzAdoquinPaint */
function paintCobble(w, h, seed) {
  const T = tex(w, h, 1.1), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(120,110,100)'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 18) { const off = (y / 18) % 2 ? 0 : 11; for (let x = -off; x < w; x += 22) { const c = shc([168, 156, 140], (r() - .5) * .22); g.fillStyle = cssc(c); g.beginPath(); g.roundRect(x + 1.2, y + 1.2, 19.6, 15.6, 5); g.fill(); g.fillStyle = 'rgba(255,250,240,.18)'; g.fillRect(x + 3, y + 2.5, 12, 3); } }
  for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 120, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .5 ? '90,80,70' : '210,200,184'},.22)`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  return T;
}
/* el adoquín de la plaza, pieza a pieza: hiladas corridas de piedras de 19 × 14 con junta de arena, cada una con su tono, su canto de luz y su sombra
   abajo y a la derecha, alguna con la labra marcada; manchas grandes de uso, musgo y arena clara en las juntas. Lo que no puede repetirse por loseta
   (el camino gastado, la mugre al pie de las casas) va aparte, en pzDesgastePaint. kz: la textura se pinta kz veces más baja de lo que mide y el
   suelo la estira en profundidad (las piedras se pintan aplastadas y salen bien): un lienzo menor (una textura grande de más hacía que Chromium
   sin GPU volviera a subirla en cada cuadro en los primeros planos: de 3 a 25 ms) */
function pzAdoquinPaint(w, h, seed, kz = 1) {
  const T = tex(w, h / kz, .8), g = T.g, r = mulberry32(seed), SW_ = 19, SH_ = 14, J = 2.2, joint = [104, 96, 84]; g.scale(1, 1 / kz);
  const tonos = [[164, 154, 140], [146, 142, 136], [176, 166, 150], [138, 128, 118], [160, 146, 128], [150, 150, 146], [170, 158, 138]];
  g.fillStyle = cssc(joint); g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 500; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,54,46' : '230,220,200'},${r() * .3})`; g.fillRect(r() * w, r() * h, 1.4, 1.4); }
  for (let y = 0, row = 0; y < h + SH_; y += SH_ + J, row++) { const off = (row % 2) * (SW_ + J) / 2;
    for (let x = -off - SW_; x < w; x += SW_ + J) {
      const bw = SW_ + (r() - .5) * 3, bh = SH_ + (r() - .5) * 2, bx = x + (r() - .5), by = y + (r() - .5) * .8, c = shc(pick3(r, tonos), (r() - .5) * .2);
      g.fillStyle = cssc(c); g.beginPath(); g.roundRect(bx, by, bw, bh, 2.2); g.fill();
      g.fillStyle = 'rgba(255,250,240,.2)'; g.fillRect(bx + 1.5, by + .6, bw - 3, 1);
      g.fillStyle = 'rgba(30,24,20,.35)'; g.fillRect(bx + 1, by + bh - 1.1, bw - 1, 1.1); g.fillRect(bx + bw - 1, by + 1.5, 1, bh - 2);
      if (r() < .3) { g.fillStyle = cssc(shc(c, r() < .5 ? -.18 : .14), .35); g.beginPath(); g.ellipse(bx + bw * (.3 + r() * .4), by + bh * (.3 + r() * .4), 2 + r() * 4, 1.2 + r() * 2, r() * 3, 0, TAU); g.fill(); }
    } }
  /* manchas grandes de uso: las oscuras multiplican, las claras aclaran */
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 60 + r() * 220, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(120,110,96,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 24; i++) { const x = r() * w, y = r() * h, rr = 80 + r() * 200, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(90,84,70,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  for (let i = 0; i < w * h / 1400; i++) { g.fillStyle = cssc(pick3(r, [[96, 120, 60], [120, 140, 70], [206, 190, 150]]), .3 + r() * .3); g.beginPath(); g.ellipse(r() * w, r() * h, .8 + r() * 2.4, .5 + r() * 1.2, r() * 3, 0, TAU); g.fill(); }
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* las losas de piedra alrededor de la fuente (el anillo de radio 400): losas grandes de 100 × 60 en hiladas, junta oscura, cada una con su tono, su labra
   y alguna esquina saltada; alrededor del pilón, la humedad de siempre con verdín en las juntas */
function pzLosasPaint() {
  const S = 1000, T = tex(S, S, .6), g = T.g, r = mulberry32(262), BW = 100, BH = 60, J = 1.8, tonos = [[206, 196, 178], [190, 180, 164], [216, 204, 184], [180, 172, 158]];
  g.fillStyle = 'rgb(118,108,96)'; g.fillRect(0, 0, S, S);
  for (let y = 0, row = 0; y < S; y += BH + J, row++) { const off = (row % 2) * BW / 2;
    for (let x = -off - BW; x < S; x += BW + J) { const bw = BW * (.8 + r() * .4), c = shc(pick3(r, tonos), (r() - .5) * .08), gr = g.createLinearGradient(x, y, x + bw, y + BH); gr.addColorStop(0, cssc(shc(c, .06))); gr.addColorStop(1, cssc(shc(c, -.07))); g.fillStyle = gr; g.fillRect(x, y, bw, BH);
      g.save(); g.beginPath(); g.rect(x, y, bw, BH); g.clip(); for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < .5 ? '255,250,240' : '90,80,70'},${.05 + r() * .08})`; g.lineWidth = .6; const sx = x + r() * bw, sy = y + r() * BH; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 3 + r() * 12, sy + (r() - .5) * 3); g.stroke(); }
      for (let k = 0; k < 2; k++) { g.fillStyle = cssc(shc(c, r() < .5 ? -.12 : .1), .3); g.beginPath(); g.ellipse(x + r() * bw, y + r() * BH, 3 + r() * 12, 2 + r() * 5, r() * 3, 0, TAU); g.fill(); } g.restore();
      g.fillStyle = 'rgba(255,250,240,.22)'; g.fillRect(x + 1, y + .4, bw - 2, .8); g.fillStyle = 'rgba(40,30,24,.4)'; g.fillRect(x + .5, y + BH - 1, bw, 1); g.fillRect(x + bw - .9, y + 1, .9, BH);
      if (r() < .12) { const cx = r() < .5 ? x : x + bw, cy = r() < .5 ? y : y + BH; g.fillStyle = 'rgb(118,108,96)'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + (cx === x ? 1 : -1) * (3 + r() * 6), cy); g.lineTo(cx, cy + (cy === y ? 1 : -1) * (3 + r() * 5)); g.closePath(); g.fill(); }
      x += bw - BW; } }
  g.save(); g.globalCompositeOperation = 'multiply'; const hg = g.createRadialGradient(S / 2, S / 2, 200, S / 2, S / 2, 360); hg.addColorStop(0, 'rgba(70,80,80,.5)'); hg.addColorStop(.35, 'rgba(90,100,96,.28)'); hg.addColorStop(1, 'rgba(120,120,120,0)'); g.fillStyle = hg; g.fillRect(0, 0, S, S); g.restore();
  for (let i = 0; i < 160; i++) { const a = r() * TAU, rr = 232 + r() * 60; g.fillStyle = cssc(pick3(r, [[86, 120, 70], [110, 140, 80], [70, 100, 60]]), .25 + r() * .3); g.beginPath(); g.ellipse(S / 2 + Math.cos(a) * rr, S / 2 + Math.sin(a) * rr, 2 + r() * 6, 1 + r() * 3, a, 0, TAU); g.fill(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,54,46' : '240,236,226'},${r() * .2})`; g.fillRect(r() * S, r() * S, 1, 1); }
  wcTex(g, T.c.width, T.c.height, .25, .2); return T;
}
/* lo que el uso ha dejado en el adoquín, a lo ancho de toda la plaza (una sola textura a baja densidad, transparente, sobre las losetas repetidas):
   el camino gastado y más claro del frente al portón que rodea la fuente, los que entran por los lados, la ida al quiosco y la vuelta a la fuente;
   la mugre al pie del Ayuntamiento y de las casas, la tierra que sale de los alcorques, alguna mancha vieja y el musgo de los rincones sin sol */
function pzDesgastePaint() {
  const W_ = PZ.X1 - PZ.X0, Z1 = PZ.ZA + 520, H_ = Z1 - PZ.Z0, T = tex(W_, H_, .12), g = T.g, r = mulberry32(263), X = x => x - PZ.X0, V = z => Z1 - z;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgb(238,230,214)';
  const path = (pts, pr) => { for (let k = 0; k < 5; k++) { g.globalAlpha = .045; g.lineWidth = pr * (1 - k * .16); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), V(p[1])) : g.moveTo(X(p[0]), V(p[1]))); g.stroke(); } };
  path([[0, PZ.Z0 - 100], [0, 520], [-60, 760], [-440, 1000], [-300, 1300], [0, 1430], [0, PZ.ZA]], 260);
  path([[0, 520], [60, 760], [440, 1000], [300, 1300], [0, 1430]], 200);
  path([[PZ.X0, 260], [-2600, 520], [-1200, 820], [-450, 980]], 220); path([[PZ.X1, 260], [2600, 520], [1200, 820], [450, 980]], 220);
  path([[-1500, 1000], [-1500, 1250]], 160);
  g.globalAlpha = .05; g.lineWidth = 150; g.beginPath(); g.ellipse(X(0), V(1000), 470, 470, 0, 0, TAU); g.stroke();
  g.restore();
  g.save(); g.globalCompositeOperation = 'multiply';
  { const gr = g.createLinearGradient(0, V(PZ.ZA), 0, V(PZ.ZA - 90)); gr.addColorStop(0, 'rgba(80,70,60,.45)'); gr.addColorStop(1, 'rgba(80,70,60,0)'); g.fillStyle = gr; g.fillRect(X(-900), V(PZ.ZA), 1800, 90); }
  for (const [x0, x1] of [[PZ.X0, -1100], [1100, PZ.X1]]) { const gr = g.createLinearGradient(0, V(Z1), 0, V(Z1 - 160)); gr.addColorStop(0, 'rgba(60,70,50,.4)'); gr.addColorStop(1, 'rgba(60,70,50,0)'); g.fillStyle = gr; g.fillRect(X(x0), V(Z1), x1 - x0, 160); }
  for (let i = 0; i < 30; i++) { const x = r() * W_, y = r() * H_, rr = 40 + r() * 160, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${r() < .5 ? '100,90,80' : '70,80,60'},${.1 + r() * .14})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (const [x, z] of PZ.TREES) { const gr = g.createRadialGradient(X(x), V(z), 0, X(x), V(z), 150); gr.addColorStop(0, 'rgba(70,64,54,.35)'); gr.addColorStop(1, 'rgba(70,64,54,0)'); g.fillStyle = gr; g.fillRect(X(x) - 150, V(z) - 150, 300, 300); }
  g.restore();
  for (let i = 0; i < 500; i++) { const x = r() < .5 ? r() * 900 : W_ - r() * 900, y = r() * H_; g.fillStyle = cssc(pick3(r, [[96, 120, 60], [120, 140, 70], [80, 110, 56]]), .15 + r() * .2); g.beginPath(); g.ellipse(x, y, 4 + r() * 14, 2 + r() * 6, r() * 3, 0, TAU); g.fill(); }
  return T;
}
/* el Ayuntamiento: ren 0 = desconchado y con letras caídas; ren 1 = recién pintado, con jardineras. Con relieve: planta baja de sillería con su mugre,
   pilastras, impostas y cornisa con dentículos y su sombra, alféizares y claves en las ventanas, dovelas en el portón, dos faroles de hierro y la placa */
function paintAyto(ren) {
  const S = spr([-1000, -2300, 1000, 0], .62), g = S.g, r = mulberry32(ren ? 211 : 212);
  const wall = ren ? [236, 198, 146] : [184, 166, 140], trim = ren ? [250, 240, 220] : [200, 192, 178], stone = ren ? [206, 190, 166] : [160, 150, 136];
  const sombra = (x, y, w, h, a, dir = 1) => { const gr = g.createLinearGradient(0, dir > 0 ? y : y + h, 0, dir > 0 ? y + h : y); gr.addColorStop(0, `rgba(60,46,40,${a})`); gr.addColorStop(1, 'rgba(60,46,40,0)'); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = gr; g.fillRect(x, y, w, h); g.restore(); };
  wcWash(g, rectP(-900, -1300, 1800, 1300), wall, .95, { reserve: false, mode: 'source-over', amt: .6, seed: 3, edge: false, step: 40 });
  /* la planta baja, de sillería (cada sillar con su tono y su labra), con la mugre que sube del suelo */
  { const A = matAshlar(1800, 380, { seed: ren ? 264 : 265, c: stone, bw: 120, bh: 63, j: 2, d: 1, cols: ren ? [[214, 198, 172], [196, 184, 164], [222, 208, 184], [188, 172, 148]] : [[170, 160, 146], [150, 140, 128], [176, 168, 154], [140, 132, 120]] });
    texDesgaste(A, { mugre: ren ? 40 : 90, mugreA: ren ? .35 : .6, manchas: ren ? 3 : 10, regueros: ren ? 0 : 8, regY: 0, seed: 266 }); g.drawImage(A.c, -900, -380, 1800, 380); }
  /* pilastras (en las esquinas y flanqueando el cuerpo central) e impostas entre plantas, con su sombra */
  for (const [x0, w] of [[-900, 60], [840, 60], [-280, 50], [230, 50]]) { g.fillStyle = cssc(trim, .55); g.fillRect(x0, -1284, w, 904); g.fillStyle = 'rgba(255,255,250,.3)'; g.fillRect(x0, -1284, 3, 904); g.fillStyle = 'rgba(60,46,40,.14)'; g.fillRect(x0 + w - 4, -1284, 4, 904); sombra(x0 + w, -1284, 10, 904, .12); g.fillStyle = cssc(trim); g.fillRect(x0 - 4, -1284, w + 8, 16); g.fillRect(x0 - 4, -392, w + 8, 12); }
  g.fillStyle = cssc(trim); g.fillRect(-900, -782, 1800, 14); sombra(-900, -768, 1800, 18, .22); sombra(-900, -796, 1800, 8, .08, -1);
  /* la torre del reloj */
  wcWash(g, rectP(-200, -2000, 400, 720), shc(wall, -.04), .95, { reserve: false, mode: 'source-over', amt: .5, seed: 4, edge: false, step: 30 });
  for (const x of [-200, 186]) { g.fillStyle = cssc(trim, .5); g.fillRect(x, -1980, 14, 680); }   // las esquineras de la torre
  g.fillStyle = cssc(trim); g.fillRect(-220, -2010, 440, 30); g.fillRect(-930, -1330, 1860, 46); g.fillRect(-920, -1290, 1840, 14); g.fillRect(-900, -400, 1800, 22);
  for (let x = -896; x < 896; x += 50) { g.fillStyle = cssc(shc(trim, -.04)); g.fillRect(x, -1276, 16, 12); }   // dentículos
  sombra(-900, -1264, 1800, 34, .28); sombra(-200, -1980, 400, 26, .22); sombra(-900, -378, 1800, 16, .22);
  g.fillStyle = ren ? 'rgb(120,70,60)' : 'rgb(110,90,80)'; g.beginPath(); g.moveTo(-230, -1990); g.lineTo(0, -2240); g.lineTo(230, -1990); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,240,220,.25)'; g.lineWidth = 2; for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(-230 + k * 230 / 6, -1990 - k * 250 / 6); g.lineTo(230 - k * 230 / 6, -1990 - k * 250 / 6); g.stroke(); }   // las tejas del chapitel
  g.fillStyle = cssc(trim); g.beginPath(); g.arc(0, -1650, 130, 0, TAU); g.fill(); g.fillStyle = 'rgba(60,46,40,.22)'; g.beginPath(); g.arc(0, -1650, 130, PI * .1, PI * .9); g.lineTo(0, -1650); g.fill(); g.fillStyle = ren ? 'rgb(252,248,236)' : 'rgb(214,206,190)'; g.beginPath(); g.arc(0, -1650, 112, 0, TAU); g.fill();
  g.strokeStyle = 'rgb(60,50,46)'; g.lineWidth = 6; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(Math.sin(a) * 92, -1650 - Math.cos(a) * 92); g.lineTo(Math.sin(a) * 104, -1650 - Math.cos(a) * 104); g.stroke(); }
  g.fillStyle = 'rgb(70,56,50)'; for (const x of [-120, 120]) { g.beginPath(); g.roundRect(x - 40, -1430, 80, 120, [40, 40, 0, 0]); g.fill(); g.fillStyle = 'rgba(200,190,170,.5)'; for (let k = 0; k < 4; k++) g.fillRect(x - 32, -1380 + k * 18, 64, 5); g.fillStyle = 'rgb(70,56,50)'; }   // ventanucos de la torre, con sus lamas
  /* el rótulo bajo la cornisa */
  g.fillStyle = ren ? 'rgb(150,110,40)' : 'rgb(120,104,84)'; g.font = '700 64px "Playfair Display", serif'; g.textAlign = 'center'; const txt = ren ? 'AYUNTAMIENTO  DE  ALMAGRE' : 'AYUN AMIEN O  DE  ALMA RE'; g.fillText(txt, 0, -1190);
  if (ren) { g.fillStyle = 'rgba(60,46,40,.18)'; g.fillText(txt, 3, -1187); g.fillStyle = 'rgb(150,110,40)'; g.fillText(txt, 0, -1190); }   // letras de bronce con su sombra
  /* ventanas: dos plantas, arcos arriba; la central del primer piso es la puerta del balcón */
  S.wins = [];
  for (const [yb, h] of [[-470, 240], [-830, 260]]) for (let i = 0; i < 6; i++) {
    const X = i < 3 ? -760 + i * 200 : 360 + (i - 3) * 200, top = yb - h; g.fillStyle = cssc(trim); g.beginPath(); g.roundRect(X - 64, top - 14, 128, h + 30, [64, 64, 4, 4]); g.fill();
    g.fillStyle = cssc(shc(trim, -.06)); g.beginPath(); g.moveTo(X - 12, top - 20); g.lineTo(X + 12, top - 20); g.lineTo(X + 8, top + 6); g.lineTo(X - 8, top + 6); g.closePath(); g.fill();   // la clave del arco
    const vg = g.createLinearGradient(0, top, 0, yb); vg.addColorStop(0, 'rgb(78,90,108)'); vg.addColorStop(1, 'rgb(44,50,60)'); g.fillStyle = vg; g.beginPath(); g.roundRect(X - 50, top, 100, h, [50, 50, 0, 0]); g.fill();
    g.fillStyle = 'rgba(200,214,236,.25)'; g.beginPath(); g.moveTo(X - 40, top + 60); g.lineTo(X - 10, top + 20); g.lineTo(X - 10, top + 50); g.lineTo(X - 40, top + 90); g.closePath(); g.fill();
    g.save(); g.beginPath(); g.roundRect(X - 50, top, 100, h, [50, 50, 0, 0]); g.clip(); g.fillStyle = 'rgba(20,16,20,.35)'; g.fillRect(X + 42, top, 8, h); g.fillRect(X - 50, top, 100, 10); g.restore();   // la sombra de la jamba y del dintel
    g.strokeStyle = cssc(trim); g.lineWidth = 6; g.beginPath(); g.moveTo(X, top + 10); g.lineTo(X, yb); g.moveTo(X - 50, top + h * .45); g.lineTo(X + 50, top + h * .45); g.stroke();
    g.fillStyle = cssc(trim); g.fillRect(X - 70, yb, 140, 12); g.fillStyle = 'rgba(255,255,250,.35)'; g.fillRect(X - 70, yb, 140, 2); sombra(X - 70, yb + 12, 140, 22, .3);   // el alféizar y su sombra
    if (ren && r() < .5) { g.strokeStyle = 'rgba(90,80,70,.12)'; g.lineWidth = 3; for (const dx of [-52, 54]) { g.beginPath(); g.moveTo(X + dx, yb + 34); g.lineTo(X + dx + 2, yb + 34 + 40 + r() * 50); g.stroke(); } }   // los regueros del alféizar
    S.wins.push([X - 50, top, 100, h]);
    if (ren) { g.fillStyle = 'rgb(130,80,50)'; g.fillRect(X - 60, yb + 6, 120, 26); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(X - 60, yb + 26, 120, 6); for (let k = 0; k < 9; k++) { g.fillStyle = k % 3 ? 'rgb(214,40,56)' : 'rgb(70,130,64)'; g.beginPath(); g.arc(X - 50 + k * 12.5, yb + 2 - (k % 2) * 8, 9, 0, TAU); g.fill(); } }
    else if (r() < .3) { g.fillStyle = 'rgb(150,120,90)'; for (let k = 0; k < 3; k++) { g.save(); g.translate(X, top + h * .5 + (k - 1) * 40); g.rotate((r() - .5) * .3); g.fillRect(-58, -12, 116, 24); g.restore(); } } }
  /* puerta del balcón y puerta grande (con dovelas, faroles de hierro y la placa) */
  g.fillStyle = cssc(trim); g.beginPath(); g.roundRect(-110, -970, 220, 330, [110, 110, 0, 0]); g.fill(); g.fillStyle = ren ? 'rgb(96,56,40)' : 'rgb(90,72,62)'; g.beginPath(); g.roundRect(-92, -952, 184, 312, [92, 92, 0, 0]); g.fill();
  g.fillStyle = 'rgba(200,214,236,.25)'; g.fillRect(-80, -870, 70, 210); g.fillRect(10, -870, 70, 210); g.fillStyle = 'rgba(20,16,20,.3)'; g.fillRect(-92, -952, 184, 10);
  g.fillStyle = cssc(stone); g.beginPath(); g.roundRect(-150, -380, 300, 380, [150, 150, 0, 0]); g.fill();
  for (let k = 0; k < 9; k++) { const a0 = PI + k / 9 * PI, a1 = PI + (k + 1) / 9 * PI; g.fillStyle = cssc(shc(stone, k % 2 ? -.08 : .06)); g.beginPath(); g.arc(0, -230, 150, a0, a1); g.arc(0, -230, 118, a1, a0, true); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,30,24,.35)'; g.lineWidth = 1.5; g.stroke(); }   // las dovelas
  for (const x of [-150, 118]) { g.fillStyle = cssc(shc(stone, .04)); g.fillRect(x, -230, 32, 230); g.fillStyle = 'rgba(40,30,24,.3)'; for (let y = -230; y < 0; y += 58) g.fillRect(x, y, 32, 1.5); }   // las jambas, de sillares
  g.fillStyle = ren ? 'rgb(110,64,44)' : 'rgb(96,78,66)'; g.beginPath(); g.roundRect(-120, -350, 240, 350, [120, 120, 0, 0]); g.fill();
  g.strokeStyle = 'rgba(40,24,18,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -350); g.lineTo(0, 0); for (let y = -300; y < 0; y += 70) { g.moveTo(-110, y); g.lineTo(110, y); } g.stroke();
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect(-120, -350, 240, 40, [120, 120, 0, 0]); g.fill();
  g.fillStyle = 'rgb(214,176,96)'; for (const x of [-22, 22]) { g.beginPath(); g.arc(x, -170, 9, 0, TAU); g.fill(); }
  for (const x of [-180, 180]) { g.fillStyle = 'rgb(36,34,38)'; g.fillRect(x - 3, -300, 6, 30); g.beginPath(); g.moveTo(x - 14, -300); g.lineTo(x + 14, -300); g.lineTo(x + 9, -250); g.lineTo(x - 9, -250); g.closePath(); g.fill(); g.fillStyle = ren ? 'rgba(255,236,196,.8)' : 'rgba(170,170,160,.6)'; g.fillRect(x - 8, -296, 16, 40); g.fillStyle = 'rgb(36,34,38)'; g.fillRect(x - 1, -296, 2, 40); g.beginPath(); g.moveTo(x - 17, -300); g.lineTo(x + 17, -300); g.lineTo(x, -316); g.closePath(); g.fill(); }   // los faroles de la puerta
  g.fillStyle = ren ? 'rgb(196,156,72)' : 'rgb(130,116,90)'; g.fillRect(170, -214, 46, 64); g.fillStyle = 'rgba(60,40,20,.5)'; for (let k = 0; k < 5; k++) g.fillRect(176, -204 + k * 11, 34 - (k % 2) * 10, 3);   // la placa
  /* desgaste: grietas, manchas de humedad y desconchones; o pintura fresca */
  if (!ren) { g.strokeStyle = 'rgba(70,56,48,.55)'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { let x = -880 + r() * 1760, y = -1280 + r() * 1100; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (r() - .5) * 60; y += 20 + r() * 40; g.lineTo(x, y); } g.stroke(); }
    for (let k = 0; k < 10; k++) { const x = -880 + r() * 1700, y = -1250 + r() * 1000, w = 60 + r() * 140, h = 40 + r() * 90; g.fillStyle = 'rgba(206,196,180,.9)'; g.beginPath(); g.ellipse(x, y, w / 2, h / 2, r(), 0, TAU); g.fill(); }
    g.save(); g.globalCompositeOperation = 'multiply'; for (let k = 0; k < 8; k++) { const x = -880 + r() * 1760, sg = g.createLinearGradient(0, -1290, 0, -600); sg.addColorStop(0, 'rgba(90,80,70,.5)'); sg.addColorStop(1, 'rgba(90,80,70,0)'); g.fillStyle = sg; g.fillRect(x, -1290, 30 + r() * 60, 700); } g.restore(); }
  else { g.save(); g.globalCompositeOperation = 'multiply'; for (const x of [-900, 840]) { const gr = g.createLinearGradient(x, 0, x + 60, 0); gr.addColorStop(0, 'rgba(90,80,70,.16)'); gr.addColorStop(1, 'rgba(90,80,70,0)'); g.fillStyle = gr; g.fillRect(x, -1284, 60, 904); } g.restore(); }
  wcTex(g, S.c.width, S.c.height, .25, .2);
  return S;
}
/* naranjo en su alcorque: ren 0 seco y sin fruta; ren 1 frondoso con naranjas y azahar */
function paintNaranjo(seed, ren) {
  const S = spr([-260, -560, 260, 4], .7), g = S.g, r = mulberry32(seed);
  g.fillStyle = 'rgb(120,104,90)'; g.beginPath(); g.ellipse(0, -6, 120, 22, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(90,70,52)'; g.beginPath(); g.ellipse(0, -10, 100, 14, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgb(84,64,48)'; g.lineCap = 'round'; g.lineWidth = 22; g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(6, -120, -8, -220, 0, -280); g.stroke(); g.lineWidth = 9; for (const a of [-1, 1]) { g.beginPath(); g.moveTo(0, -250); g.quadraticCurveTo(a * 70, -310, a * 120, -360); g.stroke(); }
  g.strokeStyle = 'rgba(255,240,220,.22)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-5, -30); g.bezierCurveTo(1, -120, -13, -200, -5, -260); g.stroke();   // la luz en el tronco
  const greens = ren ? [[56, 120, 60], [76, 140, 66], [96, 156, 72], [44, 100, 52]] : [[120, 116, 70], [140, 120, 76], [110, 96, 64]];
  const n = ren ? 60 : 16; for (let i = 0; i < n; i++) { const x = (r() - .5) * 400, y = -330 - r() * 200 + Math.abs(x) * .35, rr = 40 + r() * 60; wcWash(g, wob(ellP(x, y, rr, rr * .8, 18), rr * .2, i + seed, .03, true, 12), pick3(r, greens), ren ? .75 : .5, { reserve: false, mode: 'source-over', amt: 1.5, seed: i, edge: true, edgeA: .2 }); }
  if (ren) for (let i = 0; i < 22; i++) { const x = (r() - .5) * 360, y = -300 - r() * 190 + Math.abs(x) * .3; g.fillStyle = 'rgb(250,140,30)'; g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,220,150,.8)'; g.beginPath(); g.arc(x - 3, y - 3, 3.5, 0, TAU); g.fill(); }
  if (ren) for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,250,.9)'; g.beginPath(); g.arc((r() - .5) * 380, -330 - r() * 180, 3.5, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .2, .2);
  return S;
}
function paintBenchPZ() { const S = spr([-110, -90, 110, 2], 2), g = S.g; g.fillStyle = 'rgb(36,34,36)'; for (const x of [-90, 80]) { g.fillRect(x, -44, 10, 44); g.fillRect(x - 6, -90, 8, 50); }
  for (let k = 0; k < 3; k++) { g.fillStyle = k % 2 ? 'rgb(150,100,62)' : 'rgb(166,112,70)'; g.fillRect(-104, -50 + k * 6, 208, 5); } for (let k = 0; k < 3; k++) { g.fillStyle = 'rgb(156,104,64)'; g.fillRect(-104, -88 + k * 12, 208, 8); } return S; }
function paintFarolPZ() { const S = spr([-40, -430, 40, 2], 1.6), g = S.g; g.fillStyle = 'rgb(30,30,34)'; g.fillRect(-16, -30, 32, 30); g.fillRect(-6, -360, 12, 330); g.fillRect(-12, -300, 24, 10);
  g.beginPath(); g.moveTo(-22, -360); g.lineTo(22, -360); g.lineTo(14, -420); g.lineTo(-14, -420); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,236,190,.85)'; g.fillRect(-14, -412, 28, 46); g.fillStyle = 'rgb(30,30,34)'; g.fillRect(-1, -412, 2, 46); g.beginPath(); g.moveTo(-26, -420); g.lineTo(26, -420); g.lineTo(0, -440); g.closePath(); g.fill(); return S; }
function paintWeeds(seed) { const S = spr([-60, -50, 60, 2], 2), g = S.g, r = mulberry32(seed); for (let i = 0; i < 26; i++) { const x = (r() - .5) * 100, h = 14 + r() * 40; g.strokeStyle = cssc(pick3(r, [[110, 130, 60], [140, 140, 70], [90, 110, 54]])); g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + (r() - .5) * 20, -h * .6, x + (r() - .5) * 30, -h); g.stroke(); } return S; }
function paintTrashPZ(seed) { const S = spr([-40, -24, 40, 2], 2), g = S.g, r = mulberry32(seed); for (let i = 0; i < 3; i++) { g.fillStyle = pick3(r, ['rgb(220,214,200)', 'rgb(120,140,160)', 'rgb(180,60,50)']); g.save(); g.translate((r() - .5) * 50, -6); g.rotate(r() * 3); g.fillRect(-10, -6, 20, 12); g.restore(); } return S; }
function plazaPaint() {
  PZX.cob = pzAdoquinPaint(1150, PZ.ZA + 520 - PZ.Z0, 220, 2); texShade(PZX.cob, [150, 140, 150], .22);
  PZX.wear = pzDesgastePaint(); PZX.losas = pzLosasPaint(); texShade(PZX.losas, [150, 140, 150], .15);
  PZX.ayto = [paintAyto(0), paintAyto(1)];
  PZX.tree = PZ.TREES.map((_, i) => [paintNaranjo(230 + i, 0), paintNaranjo(230 + i, 1)]);
  PZX.bench = paintBenchPZ(); PZX.farol = paintFarolPZ();
  PZX.weeds = [0, 1, 2].map(i => paintWeeds(240 + i)); PZX.trash = [0, 1].map(i => paintTrashPZ(250 + i));
  PZX.tarima = matWood(560, 560, { seed: 267, c: [168, 128, 86], plank: 14, gap: 2, d: .5 }); texShade(PZX.tarima, [150, 140, 150], .2);
  if (typeof facadeStreet === 'function') { PZX.sides = streetSpanPZ(271, PZ.X0, -1100).concat(streetSpanPZ(273, 1100, PZ.X1)).map(facadePaint); }
}
/* tramo de fachadas que no se mete en el hueco del Ayuntamiento */
function streetSpanPZ(seed, x0, x1) { const L = facadeStreet(seed, x0, x1, { z: PZ.ZA + 420, styles: ['brownstone', 'brownstone', 'tenement', 'loft'] }).filter(B => B.x < x1 - 380); const B = L[L.length - 1]; if (B && B.x + B.w > x1) B.w = x1 - B.x; return L; }
/* ---------- piezas vivas ---------- */
const octo = (cx, cz, r, y, a0 = PI / 8) => Array.from({ length: 8 }, (_, i) => { const a = a0 + i / 8 * TAU; return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; });
/* sombra de contacto de una sola pasada (la de 27_calidad.js, sombraContacto, hace n pasadas en multiply: en Chromium sin GPU cada una cuesta;
   con veinte muebles en un plano general sumaban milisegundos): una elipse en el suelo (x0…x1 × z0…z1, ensanchada o.r cm) con un degradado radial
   que se desvanece hacia fuera, en source-over. o.y la altura del suelo, o.a la fuerza */
function pzSombra(x0, x1, z0, z1, o = {}) {
  const y = (o.y ?? 0) - .25, R = o.r ?? 14, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (z1 + R - CAM.z < 20) return;
  const c = PJ(cx, y, cz), a = PJ(x0 - R, y, cz), b = PJ(x1 + R, y, cz), f = PJ(cx, y, z0 - R * .6), k = PJ(cx, y, z1 + R * .6), rx = Math.max(.5, (b[0] - a[0]) / 2), ry = Math.max(.3, Math.abs(f[1] - k[1]) / 2);
  if (c[0] + rx < -SW / 2 || c[0] - rx > SW / 2) return; const col = o.col || [30, 24, 34], A = o.a ?? .45, g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, cssc(col, A)); g.addColorStop(o.round ? .45 : .6, cssc(col, A * .8)); g.addColorStop(1, cssc(col, 0));
  ctx.save(); ctx.translate(c[0], (f[1] + k[1]) / 2); ctx.scale(rx, ry); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill(); ctx.restore();
}
/* una caja girada sobre el suelo (para los bancos, que miran a la fuente): centro (cx, cz), giro a, medidas locales lx0…lx1 (a lo largo) y lz0…lz1
   (hacia donde mira), de y0 (arriba) a y1 (abajo). Solo se pintan las caras que ven a la cámara y la de arriba */
function pzCajaRot(cx, cz, a, lx0, lx1, lz0, lz1, y0, y1, c, solo) {
  const ca = Math.cos(a), sa = Math.sin(a), Wp = (lx, lz, y) => [cx + lx * ca + lz * sa, y, cz - lx * sa + lz * ca];
  const C = [[lx0, lz0], [lx1, lz0], [lx1, lz1], [lx0, lz1]], F = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); } };
  let best = null, bd = 0;
  for (let k = 0; k < 4; k++) { const p = C[k], q = C[(k + 1) % 4], A = Wp(p[0], p[1], y0), B = Wp(q[0], q[1], y0), ex = B[0] - A[0], ez = B[2] - A[2], L = Math.hypot(ex, ez) || 1, nx = ez / L, nz = -ex / L, mx = (A[0] + B[0]) / 2, mz = (A[2] + B[2]) / 2, d = (CAM.x - mx) * nx + (CAM.z - mz) * nz;
    if (d <= 0) continue; const f = [[A, B, Wp(q[0], q[1], y1), Wp(p[0], p[1], y1)], shc(c, Math.abs(nz) > .7 ? (nz < 0 ? 0 : -.1) : -.18)];
    if (solo) { if (d / Math.hypot(CAM.x - mx, CAM.z - mz) > bd) { bd = d / Math.hypot(CAM.x - mx, CAM.z - mz); best = f; } } else F(...f); }
  if (best) F(...best); if (CAM.y < y0 && !solo) F(C.map(p => Wp(p[0], p[1], y0)), shc(c, .12));
}
/* un banco de la plaza con volumen: dos pies de fundición con sus montantes, tres listones de asiento y dos de respaldo, girado hacia donde mira (a),
   y su sombra de contacto en el adoquín. ren 0: la madera gris y descolorida */
function pzBanco3(x, z, a, ren) {
  if (z - CAM.z < 14) return; const s = PS(z), pc = PJ(x, 0, z); if (pc[0] < -SW / 2 - 140 * s || pc[0] > SW / 2 + 140 * s) return;
  const wood = mixc([132, 120, 102], [172, 114, 66], ren), iron = [42, 40, 44], ca = Math.abs(Math.cos(a)), sa = Math.abs(Math.sin(a));
  pzSombra(x - 104 * ca - 26 * sa, x + 104 * ca + 26 * sa, z - 104 * sa - 26 * ca, z + 104 * sa + 26 * ca, { r: 12, a: .42 });
  const B = (lx0, lx1, lz0, lz1, y0, y1, c, solo) => pzCajaRot(x, z, a, lx0, lx1, lz0, lz1, y0, y1, c, solo);
  if (s * 208 < 14) { B(-104, 104, -14, 27, -51, -44, wood); B(-104, 104, -17, -12, -90, -66, shc(wood, .04)); return; }   // de lejos, dos tablas
  for (const sx of [-1, 1]) { B(sx * 92 - 4, sx * 92 + 4, 16, 24, -46, 0, iron, 1); B(sx * 92 - 4, sx * 92 + 4, -14, -6, -46, 0, iron, 1); B(sx * 92 - 3, sx * 92 + 3, -18, -11, -92, -46, iron, 1); }   // patas delanteras y traseras, montantes del respaldo (de hierro fino: basta la cara que mira a la cámara)
  B(-104, 104, -14, 27, -51, -46, wood); B(-104, 104, -17, -12, -90, -66, shc(wood, .04));   // asiento y respaldo (de una pieza; los listones, pintados)
  const ca2 = Math.cos(a), sa2 = Math.sin(a), Wp = (lx, lz, y) => PJ(x + lx * ca2 + lz * sa2, y, z - lx * sa2 + lz * ca2); ctx.strokeStyle = 'rgba(40,24,14,.55)'; ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.beginPath();
  for (const lz of [-3, 12]) { const p = Wp(-104, lz, -51), q = Wp(104, lz, -51); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } { const p = Wp(-104, -12, -78), q = Wp(104, -12, -78); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
}
/* la farola de hierro de la plaza, con cuerpo: basa, fuste con anillo, el farol de cuatro cristales con su techito y el remate; de noche (k) el cristal
   se enciende, hay halo, charco de luz en el adoquín y polillas. ren 0: el hierro con óxido. Mide lo mismo que el sprite viejo (el farol de −360 a −420) */
function pzFarola(t, x, z, k, ren) {
  if (z - CAM.z < 14) return; const col = mixc([74, 60, 50], [40, 42, 46], ren), luz = [255, 214, 150], s = PS(z);
  pzSombra(x - 16, x + 16, z - 16, z + 16, { round: true, r: 18, a: .45 });
  cil3([x, 0, z], [x, -40, z], 13, col, { shine: .5 }); cil3([x, -40, z], [x, -362, z], 5.5, col, { shine: .8 });
  if (s > .5) { cil3([x, -296, z], [x, -308, z], 8.5, col, { shine: .6 }); cil3([x, -350, z], [x, -362, z], 9, col, { shine: .6 }); }   // los anillos, solo de cerca
  const c = PJ(x, -362, z), w0 = 22 * s, w1 = 15 * s, hh = 58 * s;
  ctx.fillStyle = cssc(mixc([70, 80, 92], luz, k * .9), .92); ctx.beginPath(); ctx.moveTo(c[0] - w0 + 2 * s, c[1]); ctx.lineTo(c[0] + w0 - 2 * s, c[1]); ctx.lineTo(c[0] + w1 - 2 * s, c[1] - hh); ctx.lineTo(c[0] - w1 + 2 * s, c[1] - hh); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); for (const sd of [-1, 1]) { ctx.moveTo(c[0] + sd * w0, c[1]); ctx.lineTo(c[0] + sd * w1, c[1] - hh); } ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0], c[1] - hh); ctx.stroke();
  ctx.fillStyle = cssc(col); ctx.fillRect(c[0] - w0 - 2 * s, c[1] - 2 * s, w0 * 2 + 4 * s, 4 * s);
  ctx.beginPath(); ctx.moveTo(c[0] - w1 - 6 * s, c[1] - hh + 1); ctx.lineTo(c[0] + w1 + 6 * s, c[1] - hh + 1); ctx.lineTo(c[0], c[1] - hh - 22 * s); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(c[0], c[1] - hh - 24 * s, 3 * s, 0, TAU); ctx.fill();
  if (k > .02) { ctx.fillStyle = cssc([255, 250, 230], .9 * k); ctx.beginPath(); ctx.ellipse(c[0], c[1] - hh * .5, w1 * .55, hh * .3, 0, 0, TAU); ctx.fill();
    LGT(c[0], c[1] - hh * .5, 300 * s, luz.join(','), .55 * k); LGT(c[0], PJ(x, 0, z)[1], 240 * s, '255,200,140', .3 * k);
    { const f = PJ(x, -.3, z), rx = 250 * s, ry = rx * clamp(-CAM.y / Math.max(60, z - CAM.z) * 1.05, .06, 1), g = ctx.createRadialGradient(f[0], f[1], 0, f[0], f[1], rx); g.addColorStop(0, cssc(luz, .3 * k)); g.addColorStop(.5, cssc(luz, .12 * k)); g.addColorStop(1, cssc(luz, 0)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.translate(f[0], f[1]); ctx.scale(1, ry / rx); ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }   // el charco de luz en el adoquín
    for (let i = 0; i < 4; i++) { const a = t * (3 + i) + i * 2 + x, p = PJ(x + Math.cos(a) * 20 + Math.sin(a * 1.7) * 8, -392 + Math.sin(a * 2.3) * 12, z + Math.sin(a) * 14); ctx.fillStyle = cssc([255, 240, 200], .7 * k); ctx.fillRect(p[0] - s, p[1] - s, 2 * s, 1.5 * s); } }
  if (ren < .6) { ctx.fillStyle = cssc([140, 80, 40], (.6 - ren) * .6); for (let i = 0; i < 4; i++) { const p = PJ(x + (hsh(i, 9) - .5) * 8, -40 - hsh(i, 8) * 280, z); ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, (10 + hsh(i, 7) * 30) * s); } }
}
/* un sumidero en el adoquín: la rejilla de hierro con sus barrotes y el cerco */
function pzSumidero(x, z) { const P = poly3([[x - 22, -.3, z + 22], [x + 22, -.3, z + 22], [x + 22, -.3, z - 22], [x - 22, -.3, z - 22]]); if (!P) return; ctx.fillStyle = 'rgb(44,42,44)'; ctx.fill(P); ctx.strokeStyle = 'rgba(20,18,20,.6)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(P);
  ctx.strokeStyle = 'rgb(96,92,92)'; ctx.lineWidth = Math.max(.6, 2.5 * PS(z)); ctx.beginPath(); for (let k = -2; k <= 2; k++) { const a = PJ(x + k * 7, -.4, z - 18), b = PJ(x + k * 7, -.4, z + 18); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
/* la humedad del suelo alrededor del pilón cuando hay agua: tres anillos de sombra que se funden */
function pzHaloHumedo(water) { const F = PZ.FU; for (let k = 3; k >= 1; k--) { const P = poly3(octo(F.x, F.z, F.r + 4 + k * 32, -.6)); if (P) { ctx.fillStyle = cssc([60, 70, 76], .07 * water); ctx.fill(P); } } }
/* palomas que picotean alrededor de la fuente (función de t: cada una da vueltas despacio por su rincón, baja la cabeza a ratos y, cada 23 s, se van
   todas de un vuelo y vuelven) */
function pzPalomas(t, put_) {
  const cyc = t % 23, fly = cyc > 20.4, fu = (cyc - 20.4) / 2.6;
  for (let i = 0; i < 6; i++) { const h = k => hsh(i + 50, k), cx = (h(1) - .5) * 1300, cz = 1060 + h(2) * 300, R = 40 + h(3) * 80, w = .25 + h(4) * .3, ph = t * w + h(5) * 9, x = cx + Math.cos(ph) * R, z = cz + Math.sin(ph) * R * .5, dir = Math.sin(ph) < 0 ? 1 : -1;
    if (Math.hypot(x, (z - PZ.FU.z) * 1.6) < 420) continue;
    const y = fly ? -Math.sin(fu * PI) * (120 + h(6) * 120) : 0, peck = !fly && Math.sin(t * 2.4 + h(7) * 9) > .55;
    put_(z, () => { const p = PJ(x, y, z), s = PS(z); if (s * 14 < 1.2 || z - CAM.z < 14 || p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20) return;
      if (s < .9) { ctx.fillStyle = cssc([[96, 100, 112], [120, 118, 126], [80, 84, 96], [150, 140, 136]][i % 4]); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 11 * s, 7 * s, 0, 0, TAU); ctx.ellipse(p[0] + (Math.sin(ph) < 0 ? 9 : -9) * s, p[1] - (peck ? 6 : 15) * s, 4.2 * s, 4.2 * s, 0, 0, TAU); ctx.fill(); return; }   // de lejos, cuerpo y cabeza
      if (!fly) { ctx.fillStyle = 'rgba(30,26,34,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 10 * s, 3 * s, 0, 0, TAU); ctx.fill(); }
      const c = [[96, 100, 112], [120, 118, 126], [80, 84, 96], [150, 140, 136]][i % 4]; ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 11 * s, 7 * s, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = cssc(shc(c, -.2)); ctx.beginPath(); ctx.moveTo(p[0] - dir * 8 * s, p[1] - 9 * s); ctx.lineTo(p[0] - dir * 17 * s, p[1] - 7 * s); ctx.lineTo(p[0] - dir * 15 * s, p[1] - 3 * s); ctx.closePath(); ctx.fill();
      const hx = p[0] + dir * 9 * s, hy = p[1] - (peck ? 6 : 15) * s; ctx.fillStyle = 'rgb(70,80,110)'; ctx.beginPath(); ctx.arc(hx, hy, 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,170,60)'; ctx.fillRect(hx + (dir > 0 ? 3.5 * s : -6.5 * s), hy - .8 * s, 3 * s, 1.6 * s);
      if (fly) { const f = Math.sin(t * 22 + i) * 9; ctx.strokeStyle = cssc(c); ctx.lineWidth = Math.max(1, 3 * s); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0], p[1] - 9 * s); ctx.lineTo(p[0] + sd * 14 * s, p[1] - (14 + f) * s); ctx.stroke(); } }
      else { ctx.fillStyle = 'rgb(200,90,70)'; ctx.fillRect(p[0] - 3 * s, p[1] - 2 * s, 1.5 * s, 3 * s); ctx.fillRect(p[0] + 2 * s, p[1] - 2 * s, 1.5 * s, 3 * s); } });
  }
}
/* la fuente: caras de atrás, agua (o fondo seco), columna, chorros y caras de delante. Cada cara del pilón es piedra con su degradado, sus juntas y, con agua,
   la humedad que sube del pie; la corona con el canto de luz y el borde mojado por dentro; la columna y la taza con volumen; los chorros salpican */
function plazaFountain(t, ren, water) {
  const F = PZ.FU, out = octo(F.x, F.z, F.r, 0), outT = octo(F.x, F.z, F.r, -F.h), inn = octo(F.x, F.z, F.r - 26, -F.h), stoneC = mixc([150, 142, 130], [222, 212, 196], ren), s = PS(F.z);
  const faces = []; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, mz = (out[i][2] + out[j][2]) / 2; faces.push({ i, j, back: mz > F.z }); }
  const wall = (f, k) => { const a = outT[f.i], b = outT[f.j], P = poly3([a, b, out[f.j], out[f.i]]); if (!P) return; const pa = PJ(...a), pb = PJ(...b), pf = PJ(a[0], 0, a[2]), c = shc(stoneC, k), gr = ctx.createLinearGradient(0, pa[1], 0, pf[1]); gr.addColorStop(0, cssc(shc(c, .08))); gr.addColorStop(1, cssc(shc(c, -.14))); ctx.fillStyle = gr; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(60,50,44,.35)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); for (const u of [.36, .7]) { const q0 = PJ(a[0], -F.h * (1 - u), a[2]), q1 = PJ(b[0], -F.h * (1 - u), b[2]); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); }
    const vu = .35 + .3 * hsh(f.i, 3), v0 = PJ(lerp(a[0], b[0], vu), -F.h, lerp(a[2], b[2], vu)), v1 = PJ(lerp(a[0], b[0], vu), 0, lerp(a[2], b[2], vu)); ctx.moveTo(v0[0], v0[1]); ctx.lineTo(v1[0], v1[1]); ctx.stroke();
    if (water > .02) { const w0 = PJ(a[0], -F.h * .45, a[2]), wg = ctx.createLinearGradient(0, w0[1], 0, pf[1]); wg.addColorStop(0, 'rgba(50,60,60,0)'); wg.addColorStop(1, `rgba(50,60,60,${.45 * water})`); ctx.fillStyle = wg; ctx.fill(P); }
    if (ren < .6) { ctx.fillStyle = cssc([90, 110, 70], (.6 - ren) * .5); for (let m = 0; m < 5; m++) { const u = hsh(f.i * 7 + m, 4), p = PJ(lerp(a[0], b[0], u), -hsh(m, 5) * 20, lerp(a[2], b[2], u)); ctx.beginPath(); ctx.ellipse(p[0], p[1], (3 + hsh(m, 6) * 5) * s, 2 * s, 0, 0, TAU); ctx.fill(); } }
    ctx.restore(); ctx.strokeStyle = 'rgba(255,250,240,.35)'; ctx.lineWidth = Math.max(.6, 1.5 * s); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); };
  for (const f of faces) if (f.back) wall(f, -.2);
  /* el interior del pilón */
  const P = poly3(inn); if (P) { ctx.fillStyle = cssc(mixc([120, 112, 100], [90, 110, 120], water)); ctx.fill(P); }
  const jets = Array.from({ length: 8 }, (_, k) => { const a = k / 8 * TAU; return [F.x + Math.cos(a) * 66 + Math.cos(a) * 125, F.z + Math.sin(a) * 60 + Math.sin(a) * 125 * .9]; });
  if (water > .02) waterPlane(t, { pts: inn.map(p => [p[0], p[2]]), y: -F.h + 12 - 10 * water, sky: [[200, 226, 236], [110, 160, 176]], tint: [90, 150, 170], tintA: .3, rings: [[Math.floor(t / .7) * .7, F.x + 60, F.z - 40, .5], [Math.floor(t / .9) * .9 + .3, F.x - 70, F.z + 30, .5]].concat(jets.map(([jx, jz], k) => [Math.floor((t + k * .11) / .9) * .9 - k * .11, jx, jz, .4])), glitter: true, zg0: F.z - F.r, zg1: F.z + F.r, edge: false });
  else { ctx.save(); if (P) ctx.clip(P); ctx.strokeStyle = 'rgba(70,60,50,.5)'; ctx.lineWidth = 1; for (let k = 0; k < 12; k++) { const a = PJ(F.x + (hsh(k, 1) - .5) * 300, -F.h + 10, F.z + (hsh(k, 2) - .5) * 300), b = PJ(F.x + (hsh(k, 3) - .5) * 300, -F.h + 10, F.z + (hsh(k, 4) - .5) * 300); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (let k = 0; k < 14; k++) { const p = PJ(F.x + (hsh(k, 5) - .5) * 320, -F.h + 10, F.z + (hsh(k, 6) - .5) * 320); ctx.fillStyle = k % 2 ? 'rgb(150,110,60)' : 'rgb(120,90,50)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * PS(F.z), 3 * PS(F.z), k, 0, TAU); ctx.fill(); } ctx.restore(); }
  /* borde de piedra (la corona), con el canto de luz por fuera y el borde mojado por dentro */
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, Q = poly3([outT[i], outT[j], inn[j], inn[i]]); if (Q) { ctx.fillStyle = cssc(shc(stoneC, .15)); ctx.fill(Q); } }
  if (water > .02) { const R = poly3(inn); if (R) { ctx.strokeStyle = `rgba(40,54,60,${.4 * water})`; ctx.lineWidth = Math.max(1, 5 * s); ctx.stroke(R); } }
  /* la columna y la taza */
  cil3([F.x, -F.h, F.z], [F.x, -F.h - 14, F.z], 26, shc(stoneC, -.02), { shine: .3 }); cil3([F.x, -F.h - 14, F.z], [F.x, -170, F.z], 16, shc(stoneC, -.06), { shine: .35 });
  const c = PJ(F.x, -170, F.z); { const g2 = ctx.createLinearGradient(c[0] - 74 * s, 0, c[0] + 74 * s, 0); g2.addColorStop(0, cssc(shc(stoneC, -.12))); g2.addColorStop(.4, cssc(shc(stoneC, .12))); g2.addColorStop(1, cssc(shc(stoneC, -.18))); ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(c[0], c[1], 74 * s, 16 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(stoneC, -.15)); ctx.beginPath(); ctx.ellipse(c[0], c[1] + 4 * s, 70 * s, 22 * s, 0, 0, PI); ctx.fill(); }
  if (water > .02) { ctx.fillStyle = cssc([150, 190, 200], .85 * water); ctx.beginPath(); ctx.ellipse(c[0], c[1] - 1.5 * s, 62 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.5 * water})`; ctx.beginPath(); ctx.ellipse(c[0] - 20 * s, c[1] - 3 * s, 16 * s, 2 * s, 0, 0, TAU); ctx.fill(); }
  cil3([F.x, -170, F.z], [F.x, -224, F.z], 10, stoneC, { shine: .4 }); const tp = PJ(F.x, -236, F.z); ctx.fillStyle = cssc(shc(stoneC, .06)); ctx.beginPath(); ctx.arc(tp[0], tp[1], 13 * s, 0, TAU); ctx.fill();
  /* los chorros: arcos de gotas que caen en la taza y de la taza al pilón, y lo que salpican al caer */
  if (water > .02) { ctx.save(); ctx.globalAlpha = water; ctx.strokeStyle = 'rgba(220,240,250,.8)'; ctx.lineWidth = Math.max(1, 2.2 * s);
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, ex = Math.cos(a) * 125, ez = Math.sin(a) * 125 * .9; const y0 = -170, y1 = -F.h + 12; ctx.beginPath(); for (let u = 0; u <= 1.001; u += .1) { const p = PJ(F.x + Math.cos(a) * 66 + ex * u, y0 - 50 * u + (y1 - y0 + 50) * u * u, F.z + Math.sin(a) * 60 + ez * u); u ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    for (let k = 0; k < 30; k++) { const ph = (t * 1.3 + hsh(k, 7)) % 1, a = hsh(k, 8) * TAU, p = PJ(F.x + Math.cos(a) * (10 + ph * 50), -240 - Math.sin(ph * PI) * 50 + ph * 70, F.z + Math.sin(a) * (10 + ph * 40)); ctx.fillStyle = `rgba(230,245,255,${1 - ph})`; ctx.fillRect(p[0] - 1.5 * s, p[1] - 1.5 * s, 3 * s, 3 * s); }
    jets.forEach(([jx, jz], k) => { for (let m = 0; m < 3; m++) { const ph = (t * 2.2 + hsh(k * 3 + m, 9)) % 1, p = PJ(jx + (hsh(k * 3 + m, 10) - .5) * 24, -F.h + 12 - 10 * water - Math.sin(ph * PI) * 18, jz + (hsh(k * 3 + m, 11) - .5) * 16); ctx.fillStyle = `rgba(240,250,255,${.8 * (1 - ph)})`; ctx.fillRect(p[0] - s, p[1] - s, 2 * s, 2 * s); } });
    ctx.restore(); }
  for (const f of faces) if (!f.back) wall(f, -.06);
}
/* el quiosco de música (ren: de oxidado a blanco y verde; fiesta: guirnalda de bombillas): zócalo con su degradado y sus regueros, tarima de madera,
   columnas de verdad con basa y capitel, barandilla con balaustres, el tejado de zinc con sus junturas y el remate; y su sombra en el adoquín */
function plazaKiosco(t, ren, o = {}) {
  const K = PZ.KI, base = octo(K.x, K.z, K.r, 0), top = octo(K.x, K.z, K.r, -K.h), cols = octo(K.x, K.z, K.r - 20, -K.h), roofB = octo(K.x, K.z, K.r + 30, -K.h - K.col), apex = [K.x, -K.h - K.col - 190, K.z], s = PS(K.z);
  const wallC = mixc([150, 130, 110], [244, 238, 226], ren), roofC = mixc([120, 86, 64], [70, 130, 100], ren), ironC = mixc([110, 80, 60], [60, 110, 90], ren);
  const order = [0, 1, 2, 3, 4, 5, 6, 7].sort((a, b) => (base[b][2] + base[(b + 1) % 8][2]) - (base[a][2] + base[(a + 1) % 8][2]));
  pzSombra(K.x - K.r, K.x + K.r, K.z - K.r, K.z + K.r, { round: true, r: 40, a: .42 });
  for (const i of order) { const j = (i + 1) % 8, P = poly3([top[i], top[j], base[j], base[i]]); if (!P) continue; const k = -.15 - (base[i][2] + base[j][2] > 2 * K.z ? .1 : 0), a = PJ(...top[i]), b = PJ(base[i][0], 0, base[i][2]), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, cssc(shc(wallC, k + .06))); gr.addColorStop(.75, cssc(shc(wallC, k - .04))); gr.addColorStop(1, cssc(shc(wallC, k - .22))); ctx.fillStyle = gr; ctx.fill(P);
    if (ren < .7) { ctx.save(); ctx.clip(P); ctx.fillStyle = cssc([120, 70, 40], (.7 - ren) * .5); for (let m = 0; m < 3; m++) { const u = hsh(i * 3 + m, 11), p = PJ(lerp(top[i][0], top[j][0], u), -K.h, lerp(top[i][2], top[j][2], u)); ctx.fillRect(p[0] - 2 * s, p[1], 4 * s, (20 + hsh(m, 12) * 40) * s); } ctx.restore(); } }
  { const P = poly3(top); if (P) { ctx.save(); ctx.clip(P); if (PZX.tarima) hplane(PZX.tarima, K.x - 280, K.x + 280, K.z - 280, K.z + 280, -K.h, { n: 10 }); else { ctx.fillStyle = cssc(shc(wallC, .05)); ctx.fill(P); } if (ren < 1) { ctx.fillStyle = cssc([110, 100, 90], (1 - ren) * .26); ctx.fill(P); } ctx.restore(); T0(); ctx.strokeStyle = 'rgba(255,255,250,.5)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(P); } }
  if (o.items) o.items();
  /* columnas (con basa y capitel) y barandilla con balaustres */
  for (let i = 0; i < 8; i++) { const [cx, , cz] = cols[i]; cil3([cx, -K.h, cz], [cx, -K.h - 12, cz], 7, ironC, { shine: .5 }); cil3([cx, -K.h - 12, cz], [cx, -K.h - K.col + 14, cz], 4.2, ironC, { shine: .8 }); cil3([cx, -K.h - K.col + 14, cz], [cx, -K.h - K.col, cz], 7, ironC, { shine: .5 });
    const j = (i + 1) % 8; cil3([cx, -K.h - 72, cz], [cols[j][0], -K.h - 72, cols[j][2]], 2.6, ironC, { shine: .6 }); cil3([cx, -K.h - 34, cz], [cols[j][0], -K.h - 34, cols[j][2]], 2, ironC, { shine: .6 });
    ctx.strokeStyle = cssc(ironC); ctx.lineWidth = Math.max(.6, 1.8 * PS(cz)); ctx.beginPath(); for (let k = 1; k < 5; k++) { const u = k / 5, bx = lerp(cx, cols[j][0], u), bz = lerp(cz, cols[j][2], u), a = PJ(bx, -K.h - 34, bz), b = PJ(bx, -K.h - 72, bz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
  /* el tejado: ocho faldones hasta la punta, con las junturas del zinc, el alero en sombra y el remate */
  for (const i of order) { const j = (i + 1) % 8, P = poly3([roofB[i], roofB[j], apex]); if (P) { ctx.fillStyle = cssc(shc(roofC, (i % 2 ? -.08 : .04) - (roofB[i][2] > K.z ? .15 : 0))); ctx.fill(P); } }
  ctx.strokeStyle = cssc(shc(roofC, .3), .6); ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = PJ(...roofB[i]), b = PJ(...apex); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  ctx.strokeStyle = cssc(shc(roofC, -.3)); ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); roofB.concat([roofB[0]]).forEach((p, i) => { const q = PJ(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
  ctx.strokeStyle = cssc(shc(wallC, .1)); ctx.lineWidth = Math.max(1, 1.5 * s); ctx.stroke();
  cil3(apex, [apex[0], apex[1] - 34, apex[2]], 3, ironC, { shine: .6 }); { const q = PJ(apex[0], apex[1] - 38, apex[2]); ctx.fillStyle = cssc(ironC); ctx.beginPath(); ctx.arc(q[0], q[1], 5 * s, 0, TAU); ctx.fill(); }
  if (o.bulbs) for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { const j = (i + 1) % 8, u = k / 4, p = PJ(lerp(roofB[i][0], roofB[j][0], u), roofB[i][1] + 10 + Math.sin(u * PI) * 16, lerp(roofB[i][2], roofB[j][2], u)); ctx.fillStyle = ['rgb(255,220,140)', 'rgb(255,140,170)', 'rgb(140,220,255)'][(i + k) % 3]; ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); LGF(p[0], p[1], 30 * s, '255,214,160', .5 * (o.night ?? 0) + .15); }
}
/* papel picado: cuerdas entre farolas con banderitas de colores que ondean */
function papelPicado(t, a, b, y, sag, n = 16) {
  const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([lerp(a[0], b[0], u), y + Math.sin(u * PI) * sag, lerp(a[1], b[1], u)]); }
  const P = pts.map(p => PJ(...p)); ctx.strokeStyle = 'rgb(60,50,50)'; ctx.lineWidth = 1; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1], s = PS(pts[i][2]), w = Math.sin(t * 3 + i) * 3 * s; ctx.fillStyle = ['rgb(236,90,120)', 'rgb(250,200,70)', 'rgb(90,180,220)', 'rgb(120,200,110)', 'rgb(200,120,230)'][i % 5]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo((p[0] + q[0]) / 2 + w, (p[1] + q[1]) / 2 + 26 * s); ctx.closePath(); ctx.fill(); }
}
/* la bandera de Almagre en el asta del balcón: rojo almagre con un sol dorado */
function plazaFlag(t, x, y, z, k = 1) {
  const s = PS(z), b = PJ(x, y, z), top = PJ(x, y - 260 * k, z); ctx.strokeStyle = 'rgb(60,56,52)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  const W_ = 150 * k * s, H_ = 90 * k * s, P = []; const wv = typeof vientoAt === 'function' ? clamp(.4 + vientoAt(t, x) * .8, .3, 1.4) : 1; for (let i = 0; i <= 10; i++) { const u = i / 10; P.push([top[0] + u * W_ * Math.min(1, wv), top[1] + Math.sin(t * 4 * wv - u * 5) * 8 * s * u * wv + (1 - Math.min(1, wv)) * u * H_ * .5]); }
  ctx.fillStyle = 'rgb(176,64,44)'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = 10; i >= 0; i--) ctx.lineTo(P[i][0], P[i][1] + H_); ctx.closePath(); ctx.fill();
  const m = P[5]; ctx.fillStyle = 'rgb(250,206,80)'; ctx.beginPath(); ctx.arc(m[0], m[1] + H_ / 2, 16 * k * s, 0, TAU); ctx.fill();
}
/* ---------- la plaza entera ---------- */
/* ---------- la nieve (o.snow): el suelo nevado con el camino pisado, la fuente helada y los gorros de nieve ---------- */
function plazaNievePaint() { if (PZX.snowT) return; const T = tex(1200, 1000, .8), g = T.g, r = mulberry32(240); g.fillStyle = 'rgb(236,242,250)'; g.fillRect(0, 0, 1200, 1000);
  for (let i = 0; i < 90; i++) { const x = r() * 1200, y = r() * 1000, rx = 60 + r() * 200, gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, `rgba(${r() < .6 ? '180,198,228' : '255,255,255'},${.25 + r() * .25})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rx, y - rx, rx * 2, rx * 2); }
  for (let i = 0; i < 26; i++) { const x = r() * 1200, y = r() * 1000, a = r() * TAU; for (let k = 0; k < 7; k++) { g.fillStyle = 'rgba(150,170,206,.28)'; g.beginPath(); g.ellipse(x + Math.cos(a) * k * 22 + (k % 2 ? 5 : -5), y + Math.sin(a) * k * 22, 4, 7, a, 0, TAU); g.fill(); } }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${.4 + r() * .6})`; g.fillRect(r() * 1200, r() * 1000, 1.2, 1.2); }
  PZX.snowT = T; }
function pzNieveCap(x, y, z, w, h = 8) { const p = PJ(x, y, z), s = PS(z); ctx.fillStyle = 'rgb(246,250,255)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s, h * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(170,196,226,.5)'; ctx.fillRect(p[0] - w * s, p[1] - 1 * s, w * 2 * s, 2 * s); }
function pzNieveFuente(t, k) { const F = PZ.FU, inn = octo(F.x, F.z, F.r - 26, -F.h + 4), rim = octo(F.x, F.z, F.r - 12, -F.h - 2), P = poly3(inn); ctx.save(); ctx.globalAlpha = k;
  if (P) { ctx.fillStyle = 'rgb(200,226,244)'; ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.2; ctx.stroke(P); } const R = poly3(rim); if (R) { ctx.strokeStyle = 'rgb(248,252,255)'; ctx.lineWidth = Math.max(2, 18 * PS(F.z)); ctx.stroke(R); }
  pzNieveCap(F.x, -172, F.z, 78, 12); const s = PS(F.z); for (let i = 0; i < 9; i++) { const a = PJ(F.x - 70 + i * 17, -166, F.z - 30); ctx.fillStyle = 'rgba(214,238,252,.9)'; ctx.beginPath(); ctx.moveTo(a[0] - 3 * s, a[1]); ctx.lineTo(a[0] + 3 * s, a[1]); ctx.lineTo(a[0], a[1] + (14 + (i % 3) * 10) * s); ctx.fill(); } ctx.restore(); }
function pzNieveKiosco(k) { const K = PZ.KI, roofB = octo(K.x, K.z, K.r + 30, -K.h - K.col), apex = [K.x, -K.h - K.col - 190, K.z], cut = roofB.map(p => [lerp(p[0], apex[0], .3), lerp(p[1], apex[1], .3), lerp(p[2], apex[2], .3)]);
  const order = [0, 1, 2, 3, 4, 5, 6, 7].sort((a, b) => (roofB[b][2] + roofB[(b + 1) % 8][2]) - (roofB[a][2] + roofB[(a + 1) % 8][2])); ctx.save(); ctx.globalAlpha = k;
  for (const i of order) { const j = (i + 1) % 8, P = poly3([cut[i], cut[j], apex]); if (P) { ctx.fillStyle = roofB[i][2] > K.z ? 'rgb(214,226,240)' : 'rgb(246,250,255)'; ctx.fill(P); } } ctx.restore(); }
function drawPlaza(t, o = {}) {
  lightsBegin(); T0();
  const ren = clamp(o.ren ?? 1), water = clamp(o.water ?? ren * 2 - 1), N = clamp(o.night ?? 0), Z = PZ.ZA, trimC = mixc([200, 192, 178], [250, 240, 220], ren), stoneC = mixc([160, 150, 136], [206, 190, 166], ren);
  /* cielo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H * .7); sk.addColorStop(0, cssc(mixc([120, 170, 220], [14, 18, 40], N))); sk.addColorStop(1, cssc(mixc([236, 226, 210], [50, 50, 90], N))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (N > .3) for (let i = 0; i < 80; i++) { const p = PJ(CAM.x + (hsh(i, 1) - .5) * 30000, -3000 - hsh(i, 2) * 6000, 20000); ctx.fillStyle = `rgba(255,255,240,${(N - .3) * (.4 + .6 * hsh(i, 3)) * (.7 + .3 * Math.sin(t * (1 + hsh(i, 4) * 2) + i))})`; ctx.fillRect(p[0], p[1], 1.6, 1.6); }
  if (N < .7) { nubesVivas(t, { y0: .02, y1: .2, n: 5, a: .45 * (1 - N), seed: 3, col: mixc([255, 255, 255], [120, 110, 150], N) }); if (ren > .5) bandada(t, Math.floor(t / 24) * 24 + 4, 9, { y: .14, n: 5, a: .6 * (1 - N) }); }
  if (typeof CAX !== 'undefined' && CAX.skyline) bill(CAX.skyline, 0, 0, 9000, { a: .7 });
  /* el suelo de adoquín (losetas de 23 m a lo ancho, toda la plaza de fondo), encima el desgaste de toda la plaza y el anillo de losas de la fuente */
  /* con la cámara por detrás de z 150 el adoquín sigue hasta sus pies (la franja de delante, con la misma escala de textura) */
  const pzFloor = (T, y, o2) => { const TW = T.w || 1200, D = Z + 520 - PZ.Z0; for (let k = Math.floor(PZ.X0 / TW); k * TW < PZ.X1; k++) { hplane(T, k * TW, k * TW + TW, PZ.Z0, Z + 520, y, o2); if (CAM.z + 12 < PZ.Z0) hplane(T, k * TW, k * TW + TW, PZ.Z0 - D, PZ.Z0 + 6, y, o2); } };
  pzFloor(PZX.cob, 0);
  if (PZX.wear) hplane(PZX.wear, PZ.X0, PZ.X1, PZ.Z0, Z + 520, -.4, { n: 14 });   /* (pocas tiras: es una veladura suave y cada tira es un drawImage) */
  if (ren < 1) { const Q = poly3([[PZ.X0, -.4, Z + 520], [PZ.X1, -.4, Z + 520], [PZ.X1, -.4, Math.min(PZ.Z0, CAM.z + 20)], [PZ.X0, -.4, Math.min(PZ.Z0, CAM.z + 20)]]); if (Q) { ctx.fillStyle = cssc([104, 96, 80], (1 - ren) * .16); ctx.fill(Q); } }   /* (veladuras en source-over: un multiply de pantalla entera cuesta en Chromium sin GPU) */
  { const R = PZ.FU.r + 170, P = poly3(octo(PZ.FU.x, PZ.FU.z, R, -.5)); if (P) { ctx.save(); ctx.clip(P); if (PZX.losas) hplane(PZX.losas, PZ.FU.x - 500, PZ.FU.x + 500, PZ.FU.z - 500, PZ.FU.z + 500, -.5); else { ctx.fillStyle = cssc(mixc([150, 140, 126], [200, 186, 160], ren)); ctx.fill(P); }
      if (ren < 1) { ctx.fillStyle = cssc([118, 110, 94], (1 - ren) * .22); ctx.fill(P); } ctx.restore(); T0(); ctx.strokeStyle = 'rgba(70,60,50,.45)'; ctx.lineWidth = Math.max(1, 2 * PS(PZ.FU.z)); ctx.stroke(P); }
    if (water > .02) pzHaloHumedo(water); }
  for (const x of [-660, 660]) pzSumidero(x, 940);
  /* charcos tras la lluvia (o.wet 0…1): reflejan el cielo, el Ayuntamiento como mancha cálida y las farolas encendidas */
  const WET = clamp(o.wet ?? 0); if (WET > .02) { const zq = Math.min(PZ.Z0, CAM.z - 100); const Qg = poly3([[PZ.X0, -.2, zq], [PZ.X1, -.2, zq], [PZ.X1, -.2, Z], [PZ.X0, -.2, Z]]); if (Qg) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc([170, 176, 196], .45 * WET); ctx.fill(Qg); ctx.restore(); } }
  const aytoMirror = () => { if (ren < 1) billMirror(PZX.ayto[0], 0, Z, .55); if (ren > 0) billMirror(PZX.ayto[1], 0, Z, .55 * ren); };
  if (WET > .02) for (const [x, z, rx, rz] of [[-620, 560, 330, 70], [420, 700, 260, 54], [-200, 1380, 300, 50], [1500, 900, 380, 70], [-2000, 1000, 320, 60], [980, 400, 200, 40], [-1300, 320, 240, 44]]) put(z + 40, () => charcoPx(t, [x, z, rx * WET, rz * WET], { mirror: aytoMirror, sky: [mixc([150, 190, 230], [20, 26, 60], N), mixc([226, 210, 190], [60, 56, 90], N)], refl: o.refl, rain: o.rain, glint: .3 + .2 * (1 - N), lights: N > .1 ? PZ.LAMPS.map(([lx, lz]) => [lx, 400, lz, [255, 210, 140]]) : null }));
  const SN = clamp(o.snow ?? 0); if (SN > 0 && PZX.snowT) pzFloor(PZX.snowT, -.3, { a: SN * .92 });
  /* el Ayuntamiento, la escalinata y el balcón */
  put(Z + 1, () => { for (const [x, vis] of [[-900, CAM.x < -900], [900, CAM.x > 900]]) if (vis) { const P = poly3([[x, -1300, Z], [x, -1300, Z + 420], [x, 0, Z + 420], [x, 0, Z]]); if (P) { ctx.fillStyle = cssc(mixc([150, 136, 116], [196, 160, 120], ren)); ctx.fill(P); } } });
  put(Z + .5, () => { if (ren < 1) bill(PZX.ayto[0], 0, 0, Z); if (ren > 0) bill(PZX.ayto[1], 0, 0, Z, { a: ren }); ctx.globalAlpha = 1;
    /* la cornisa y el zócalo con volumen, y la sombra del rincón donde la fachada toca el adoquín (la escalinata tapa el centro) */
    if (typeof cornisa3D === 'function') { cornisa3D([-930, Z], [930, Z], -1330, { h: 46, d: 26, sh: 44, col: trimC }); zocalo3D([-900, Z], [-262, Z], { h: 34, d: 5, col: shc(stoneC, -.18), sd: 14 }); zocalo3D([262, Z], [900, Z], { h: 34, d: 5, col: shc(stoneC, -.18), sd: 14 }); rinconSombra([-900, Z], [900, Z], { h: 50, d: 70, a: .26 }); }
    /* el reloj (parado a las 4:20 si está abandonado) */
    const c = PJ(0, -1650, Z - 2), s = PS(Z), hh = ren > .5 ? (o.hour ?? 10) + t / 3600 : 4.33, mm = ren > .5 ? ((o.hour ?? 10) % 1) * 60 + t / 60 : 20; ctx.strokeStyle = 'rgb(40,32,30)'; ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1, 9 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(hh / 12 * TAU) * 56 * s, c[1] - Math.cos(hh / 12 * TAU) * 56 * s); ctx.stroke();
    ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(mm / 60 * TAU) * 88 * s, c[1] - Math.cos(mm / 60 * TAU) * 88 * s); ctx.stroke(); ctx.lineCap = 'butt';
    if (N > .1) { const L = o.lit ?? .7; for (const [i, q] of (PZX.ayto[1].wins || []).entries()) if (hsh(i, 21) < L) { const a = PJ(q[0], q[1], Z - 1), b = PJ(q[0] + q[2], q[1] + q[3], Z - 1); ctx.fillStyle = `rgba(255,206,130,${.85 * N})`; ctx.beginPath(); ctx.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], [(b[0] - a[0]) / 2, (b[0] - a[0]) / 2, 0, 0]); ctx.fill(); LGF((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) * 2, '255,190,120', .35 * N); }
      const cl = PJ(0, -1650, Z - 3); LGF(cl[0], cl[1], 160 * s, '255,240,200', .5 * N * ren);
      if (ren > .5) for (const lx of [-180, 180]) { const q = PJ(lx, -276, Z - 2); ctx.fillStyle = `rgba(255,228,170,${.9 * N})`; ctx.fillRect(q[0] - 7 * s, q[1] - 20 * s, 14 * s, 38 * s); LGF(q[0], q[1], 110 * s, '255,200,130', .45 * N); LGT(q[0], PJ(lx, 0, Z - 30)[1], 150 * s, '255,200,130', .18 * N); } } });
  for (let k = 0; k < 3; k++) put(Z - 40 - k * 46, () => { box3({ x0: -260 + k * 30, x1: 260 - k * 30, y0: -(3 - k) * 18, y1: 0, z0: Z - 46 - k * 46, z1: Z - k * 46 }, { front: mixc([170, 160, 146], [214, 204, 188], ren), top: mixc([186, 176, 160], [232, 224, 208], ren), left: [150, 140, 126], right: [150, 140, 126] });
    const a = PJ(-260 + k * 30, -(3 - k) * 18, Z - 46 - k * 46), b = PJ(260 - k * 30, -(3 - k) * 18, Z - 46 - k * 46); ctx.strokeStyle = 'rgba(255,250,240,.4)'; ctx.lineWidth = Math.max(.6, 1.5 * PS(Z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    if (k === 0) pzSombra(-262, 262, Z - 56, Z - 46, { r: 22, a: .3 }); });
  put(PZ.BAL.z0 - 1, () => { const B = PZ.BAL;
    /* la sombra del balcón en la fachada y las dos ménsulas que lo sostienen */
    { const P = poly3([[B.x0 - 14, B.y + 6, Z - .5], [B.x1 + 14, B.y + 6, Z - .5], [B.x1 + 14, B.y + 74, Z - .5], [B.x0 - 14, B.y + 74, Z - .5]]); if (P) { const a = PJ(0, B.y + 6, Z), b = PJ(0, B.y + 74, Z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(50,40,40,.3)'); gr.addColorStop(1, 'rgba(50,40,40,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
    for (const sx of [-1, 1]) box3({ x0: sx * 120 - 16, x1: sx * 120 + 16, y0: B.y + 6, y1: B.y + 50, z0: B.z0 + 36, z1: Z }, { front: shc(trimC, -.1), bottom: shc(trimC, -.3), left: shc(trimC, -.2), right: shc(trimC, -.2) });
    box3({ x0: B.x0, x1: B.x1, y0: B.y - 14, y1: B.y + 6, z0: B.z0, z1: Z }, { front: mixc([176, 166, 150], [240, 232, 214], ren), bottom: [130, 120, 108], top: mixc([186, 176, 160], [236, 226, 210], ren) });
    const s = PS(B.z0); ctx.strokeStyle = 'rgb(40,38,40)'; ctx.lineWidth = Math.max(1, 2.5 * s); const a = PJ(B.x0, B.y - 14, B.z0), b = PJ(B.x1, B.y - 14, B.z0), h = 45 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] - h); ctx.lineTo(b[0], b[1] - h); for (let x = B.x0; x <= B.x1; x += 22) { const p = PJ(x, B.y - 14, B.z0); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] - h); } ctx.stroke();
    ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] - h); ctx.lineTo(b[0], b[1] - h); ctx.stroke();
    if (SN > 0) { ctx.globalAlpha = SN; pzNieveCap(0, B.y - 14, B.z0 + 2, (B.x1 - B.x0) / 2 + 10, 7); ctx.globalAlpha = 1; }
    if (o.flag ?? ren > .5) plazaFlag(t, B.x1 - 10, B.y - 14, B.z0 + 10, .8); if (o.balcony) o.balcony(t); });
  if (SN > 0) put(Z - .2, () => { const a = PJ(-900, -1304, Z - 1), b = PJ(900, -1280, Z - 1); ctx.fillStyle = cssc([246, 250, 255], SN); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); for (let i = 0; i < 30; i++) { const q = PJ(-880 + i * 60, -1280, Z - 1), s = PS(Z); ctx.fillStyle = cssc([214, 238, 252], .9 * SN); ctx.beginPath(); ctx.moveTo(q[0] - 3 * s, q[1]); ctx.lineTo(q[0] + 3 * s, q[1]); ctx.lineTo(q[0], q[1] + (12 + (i % 4) * 9) * s); ctx.fill(); } });
  /* las fachadas vecinas */
  if (PZX.sides) facadesDraw(PZX.sides, t, { night: N, lod: 'auto', litP: .4 });
  /* la fuente y el quiosco */
  put(PZ.FU.z, () => { plazaFountain(t, ren, water); if (SN > 0) pzNieveFuente(t, SN); });
  put(PZ.KI.z, () => { plazaKiosco(t, ren, { bulbs: o.fiesta, night: N, items: o.kiosco ? () => o.kiosco(t) : null }); if (SN > 0) pzNieveKiosco(SN); });
  /* naranjos, bancos, faroles, hierbajos, basura y palomas */
  PZ.TREES.forEach(([x, z], i) => put(z, () => { pzSombra(x - 120, x + 120, z - 44, z + 44, { round: true, r: 50, a: .22 + .16 * ren }); if (ren < 1) billViento(PZX.tree[i][0], x, 0, z, t, { amp: 8, rigid: .35 }); if (ren > 0) billViento(PZX.tree[i][1], x, 0, z, t, { a: ren, amp: 12, rigid: .35 }); ctx.globalAlpha = 1;
    if (SN > 0) { ctx.globalAlpha = SN; for (const [dx, dy, w] of [[-120, -470, 90], [40, -530, 110], [150, -460, 80], [-40, -420, 70]]) pzNieveCap(x + dx, dy, z - 2, w, 22); ctx.globalAlpha = 1; } }));
  PZ.BENCHES.forEach(([x, z, rot], i) => put(z, () => { pzBanco3(x, z, rot, ren); if (SN > 0) { ctx.globalAlpha = SN; pzNieveCap(x, -50, z - 1, 104, 6); pzNieveCap(x, -88, z - 1, 102, 4); ctx.globalAlpha = 1; } }));
  PZ.LAMPS.forEach(([x, z], i) => put(z, () => { const rot = o.lampRot ? o.lampRot[i] || 0 : 0;
    if (rot) { bill(PZX.farol, x, 0, z, { rot, px: 0, py: 0 }); if (N > .05) { const p = PJ(x, -390, z), s = PS(z); LGT(p[0], p[1], 300 * s, '255,214,150', .55 * N); LGT(p[0], PJ(x, 0, z)[1], 240 * s, '255,200,140', .3 * N); } }
    else { pzFarola(t, x, z, N, ren); if (SN > 0) { ctx.globalAlpha = SN; pzNieveCap(x, -420, z - 1, 20, 8); ctx.globalAlpha = 1; } } }));
  if (ren < 1) for (let i = 0; i < 26; i++) { const x = (hsh(i, 31) - .5) * 6000, z = 300 + hsh(i, 32) * 1400; if (Math.hypot(x - PZ.FU.x, (z - PZ.FU.z) * 1.4) < 300) continue; put(z, () => bill(i % 4 === 3 ? PZX.trash[i % 2] : PZX.weeds[i % 3], x, 0, z, { a: 1 - ren })); }
  if (o.palomas !== false && SN < .5) pzPalomas(t, put);
  if (o.fiesta) put(560, () => { papelPicado(t, PZ.LAMPS[0], PZ.LAMPS[4], -380, 60); papelPicado(t, PZ.LAMPS[1], PZ.LAMPS[5], -380, 60); papelPicado(t, PZ.LAMPS[0], PZ.LAMPS[1], -390, 80, 22); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  /* noche: velo y luces encima */
  if (N > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [70, 78, 130], N)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
