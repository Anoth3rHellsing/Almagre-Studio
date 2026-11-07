/* =====================================================================
   MAPAS DE ALMAGRE · LA RIBERA (zona compartida entre películas)
   La orilla del río Almagre, a las afueras del pueblo: la casita de Tito sobre pilotes, el sauce, el huerto, el puente y el molino.
   Planta (cm, la cámara mira hacia +z; el prado está en y 0):
     · el prado de acá: z 150…1350 (ORI.BANK), con el sendero que va del puente a la escalera de la casita;
     · el río: z 1350…2330 (ORI.FAR), agua en y 35 (ORI.WL); con crecida sube hasta y −25 y tapa el prado;
     · la casita de Tito: x 300…900, z 1100…1500, suelo en y −120 sobre pilotes; porche z 960…1100 con escalera a la izquierda
       (x 330…430); puerta x 530…620; ventanas x 340…470 y 730…860; chimenea a la derecha;
     · el sauce en (−800, z 1220), el banco de carpintero en (−560, z 860), el huerto de ciruelos a la izquierda (x −2600…−1600),
       el horno de barro en (1500, z 820) y el tendedero de la casa a un poste en (1750, z 1180);
     · el puente de madera en x −1900…−1640, de z 1250 a 2420 (tablero en y 0 en las orillas y −70 en medio: oriBridgeY(z));
     · la otra orilla: el molino en (2750, z 2750) con su rueda en el agua (2440, z 2400), chopos en z 3100…3500, campos y,
       al fondo, las colinas y los tejados de Almagre con la torre del Ayuntamiento.
   drawRibera(t, o):
     · luz y tiempo: o.hour (6 amanecer … 13 … 18,5 atardecer … 22 noche), o.mist (niebla sobre el río 0…1), o.storm (0…1),
       o.wind (0…1; por defecto = storm), o.flash (0…1 relámpago), o.rain (0…1; por defecto = storm);
     · el río: o.flood (0…1: el agua sube y cubre el prado), o.fish (peces que saltan), o.debris (ramas y tablas que baja el agua);
     · la casa: o.house ('ok' | 'gone' | 'new' | 'build'), o.build (0…1 la obra de la casa nueva), o.hpos ({dx, dy, roll, snap}: la casa
       arrastrada), o.lit (ventanas 0…1), o.shut (contraventanas 0…1), o.smoke, o.sign (letrero de la casa nueva);
     · lo de Tito: o.lanterns ({n, k, garland}), o.scarves (n bufandas tendidas), o.birdhouses (n en el banco), o.hung (n en el sauce),
       o.oven (fuego 0…1), o.plums (ciruelas en los árboles 0…1), o.shake ([x, z, k]: un ciruelo que se sacude), o.mud (barro y restos 0…1),
       o.fireflies (0…1), o.bunting (banderines en la casa nueva);
     · ganchos: o.items(put, t), o.fx0(t) (antes de la noche), o.fx(t) (encima de todo).
   Personajes: en el prado y 0 (z 300…1300); en el porche y 120 (z 980…1090; la barandilla mide 45); en la escalera y 40, 80 (x 380, z 935 y 905); en el puente y = −oriBridgeY(z) (x −1770).
   ===================================================================== */
const ORI = { BANK: 1350, FAR: 2330, WL: 35, HOUSE: { x0: 300, x1: 900, z0: 1100, z1: 1500, floor: -120, eave: -380, ridge: -560, cx: 600, cz: 1300 },
  PORCH: { z0: 960, z1: 1100 }, STEPS: { x0: 330, x1: 430, z0: 880, z1: 960 }, DOOR: { x0: 530, x1: 620 }, WINS: [[340, 470], [730, 860]],
  WILLOW: { x: -800, z: 1220 }, BENCH: { x: -560, z: 860 }, PLUMS: [[-2500, 840], [-2080, 560], [-1640, 760]], OVEN: { x: 1500, z: 820 },
  LINE: { a: [905, -330, 990], b: [1750, -330, 1180] }, BRIDGE: { x0: -1900, x1: -1640, z0: 1250, z1: 2420, top: -70 },
  MILL: { x: 2750, z: 2750, wheel: { x: 2440, z: 2400, r: 170 } } };
const ORX = { emit: [] };
const oriBridgeY = z => { const u = clamp((z - ORI.BRIDGE.z0) / (ORI.BRIDGE.z1 - ORI.BRIDGE.z0)); return ORI.BRIDGE.top * Math.sin(u * PI); };
/* ---------- la luz del día: [hora, cielo arriba, cielo abajo, tinte (multiply), noche 0…1] ---------- */
const ORI_SKY = [[5.5, [40, 46, 90], [150, 110, 140], [130, 130, 180], .7], [6.5, [112, 122, 182], [255, 198, 164], [255, 230, 214], .2], [8, [120, 178, 228], [214, 232, 240], [255, 255, 255], 0],
  [16, [110, 170, 226], [222, 236, 244], [255, 255, 255], 0], [18, [98, 112, 170], [255, 186, 124], [255, 218, 186], .1], [19.3, [52, 54, 106], [216, 122, 110], [196, 170, 196], .45],
  [21, [14, 18, 46], [46, 56, 100], [92, 104, 168], .85], [24.5, [10, 12, 34], [30, 38, 74], [80, 92, 156], .9]];
function oriLight(h, storm = 0) {
  let i = 0; while (i < ORI_SKY.length - 2 && h > ORI_SKY[i + 1][0]) i++;
  const A = ORI_SKY[i], B = ORI_SKY[i + 1], u = sm(clamp((h - A[0]) / (B[0] - A[0]))), m = (a, b) => mixc(a, b, u);
  const L = { top: m(A[1], B[1]), bot: m(A[2], B[2]), tint: m(A[3], B[3]), night: lerp(A[4], B[4], u) };
  if (storm > 0) { const k = storm * .85; L.top = mixc(L.top, shc([60, 66, 80], -L.night * .6), k); L.bot = mixc(L.bot, shc([110, 114, 124], -L.night * .6), k); L.tint = mixc(L.tint, shc([170, 176, 190], -L.night * .5), storm * .6); L.night = Math.max(L.night, storm * .35); }
  return L;
}
/* ---------- pintores (una vez) ---------- */
/* tablas verticales de una pared: ren 0 = azul viejo desconchado · 1 = de colores (la casa nueva, pintada por Beige) */
function oriBoards(ren) {
  const w = 600, h = 440, T = tex(w, h, 1.3), g = T.g, r = mulberry32(ren ? 521 : 520), PW = 30, WOOD = [176, 140, 100];
  const COLS = ren ? [[236, 120, 140], [250, 196, 90], [120, 196, 150], [110, 160, 226], [196, 150, 226], [250, 160, 110]] : [[150, 172, 182], [140, 162, 172], [158, 178, 186]];
  for (let x = 0, k = 0; x < w; x += PW, k++) { const c = shc(ren ? COLS[k % COLS.length] : pick3(r, COLS), (r() - .5) * .08), wc = shc(WOOD, (r() - .5) * .2);
    /* cada tabla es madera de verdad (veta vertical con nudos) y, encima, la pintura, que deja transparentarse la veta */
    g.save(); g.translate(x + PW, 0); g.rotate(PI / 2); woodGrain(g, 0, 0, h, PW, wc, r, { gap: 3.2, wave: 1.4, nk: 2, fq: .015 }); g.restore();
    const gr = g.createLinearGradient(x, 0, x + PW, 0); gr.addColorStop(0, cssc(shc(c, .08), .86)); gr.addColorStop(.8, cssc(c, .84)); gr.addColorStop(1, cssc(shc(c, -.16), .9)); g.fillStyle = gr; g.fillRect(x, 0, PW, h);
    /* la casa vieja: la pintura se levanta a desconchones y deja ver la madera, con el borde de la pintura en relieve */
    if (!ren) for (let i = 0; i < 5; i++) { const y = 40 + r() * (h - 80), hh = 8 + r() * 36, ww = 3 + r() * 7, cx = x + 4 + r() * (PW - 8), rot = (r() - .5) * .3;
      g.save(); g.beginPath(); g.ellipse(cx, y, ww, hh / 2, rot, 0, TAU); g.clip(); g.fillStyle = cssc(shc(wc, -.04)); g.fillRect(cx - ww - 2, y - hh, ww * 2 + 4, hh * 2); g.strokeStyle = 'rgba(70,40,24,.3)'; g.lineWidth = .5; for (let j = 0; j < 4; j++) { const xx = cx - ww + (j + .5) / 4 * ww * 2; g.beginPath(); g.moveTo(xx, y - hh); g.lineTo(xx + (r() - .5) * 1.5, y + hh); g.stroke(); } g.restore();
      g.strokeStyle = cssc(shc(c, .35), .75); g.lineWidth = .7; g.beginPath(); g.ellipse(cx, y, ww + .5, hh / 2 + .5, rot, 0, TAU); g.stroke(); }
    /* la rendija entre tablas, el canto en sombra y el canto que recibe luz */
    g.fillStyle = 'rgba(40,30,24,.6)'; g.fillRect(x + PW - 1.4, 0, 1.4, h); g.fillStyle = 'rgba(255,250,240,.16)'; g.fillRect(x, 0, .8, h);
    /* los clavos de los largueros, con su brillo y (en la vieja) su reguero de óxido */
    for (const y of [24, 178, 320, h - 24]) { g.fillStyle = 'rgba(50,42,38,.85)'; g.beginPath(); g.arc(x + PW / 2, y, 1.3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x + PW / 2 - .4, y - .4, .5, 0, TAU); g.fill();
      if (!ren && r() < .5) { const gg = g.createLinearGradient(0, y, 0, y + 14); gg.addColorStop(0, 'rgba(140,80,40,.45)'); gg.addColorStop(1, 'rgba(140,80,40,0)'); g.fillStyle = gg; g.fillRect(x + PW / 2 - 1, y, 2, 14); } } }
  /* el listón horizontal que remata el hastial (donde apoya el tejadillo del porche) */
  g.fillStyle = cssc(ren ? [250, 244, 230] : [196, 196, 184]); g.fillRect(0, 176, w, 8); g.fillStyle = 'rgba(40,30,24,.35)'; g.fillRect(0, 184, w, 3);
  /* lo que le pasó a la pared: la sombra del alero arriba, regueros bajo el listón, el zócalo húmedo con verdín y manchas */
  texDesgaste(T, { seed: ren ? 2 : 1, ao: [18, 0, 0, 0], aoA: .35, mugre: ren ? 30 : 70, mugreA: ren ? .22 : .4, mugreCol: [60, 80, 50], regueros: ren ? 0 : 6, regY: 186, manchas: ren ? 0 : 5, manchaR: 40 });
  wcTex(g, T.c.width, T.c.height, .25, .2);
  return T;
}
/* el sauce llorón: tronco torcido y cortinas de ramas finas que casi tocan el suelo */
function oriWillow() {
  const S = spr([-560, -820, 560, 8], .62), g = S.g, r = mulberry32(531);
  g.strokeStyle = 'rgb(92,70,52)'; g.lineCap = 'round'; g.lineWidth = 60; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-30, -200, 40, -340, 10, -520); g.stroke();
  g.lineWidth = 24; for (const [a, b] of [[-220, -640], [200, -620], [-60, -720], [120, -700]]) { g.beginPath(); g.moveTo(10, -460); g.quadraticCurveTo(a * .4, -560, a, b); g.stroke(); }
  g.strokeStyle = 'rgba(60,44,34,.5)'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = -22 + r() * 44; g.beginPath(); g.moveTo(x, -10); g.quadraticCurveTo(x + (r() - .5) * 20, -200, x + (r() - .5) * 10, -400); g.stroke(); }
  const G = [[96, 140, 70], [120, 164, 84], [80, 120, 60], [140, 180, 96]];
  for (let i = 0; i < 70; i++) { const x = (r() - .5) * 900, y = -600 - r() * 200 + Math.abs(x) * .25; wcWash(g, ellP(x, y, 80 + r() * 60, 50 + r() * 40, 14), pick3(r, G), .5, { reserve: false, seed: i, amt: 4, edge: false }); }
  for (let i = 0; i < 260; i++) { const x0 = (r() - .5) * 980, y0 = -620 + Math.abs(x0) * .3 - r() * 120, L = 380 + r() * 300 - Math.abs(x0) * .2, c = pick3(r, G);
    g.strokeStyle = cssc(shc(c, (r() - .5) * .3), .55 + r() * .3); g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + x0 * .06, y0 + L * .3, x0 + x0 * .1, y0 + L * .7, x0 + x0 * .12 + (r() - .5) * 20, Math.min(-16, y0 + L)); g.stroke(); }
  wcTex(g, S.c.width, S.c.height, .3, .25); return S;
}
/* ciruelo con fruta (las ciruelas van en otro sprite para poder quitarlas) */
function oriPlum(seed) {
  const S = spr([-260, -440, 260, 6], .8), g = S.g, r = mulberry32(540 + seed), F = spr([-260, -440, 260, 6], .8), f = F.g;
  g.strokeStyle = 'rgb(96,70,54)'; g.lineCap = 'round'; g.lineWidth = 22; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-12, -120, 6, -220); g.stroke();
  g.lineWidth = 10; for (const [a, b] of [[-120, -320], [110, -330], [0, -380]]) { g.beginPath(); g.moveTo(6, -210); g.lineTo(a, b); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 420, y = -300 + (r() - .5) * 200 + Math.abs(x) * .2; wcWash(g, ellP(x, y, 60 + r() * 40, 44 + r() * 30, 14), pick3(r, [[70, 120, 64], [92, 140, 72], [56, 100, 54]]), .6, { reserve: false, seed: i + seed * 9, amt: 3, edge: false }); }
  for (let i = 0; i < 40; i++) { const x = (r() - .5) * 380, y = -320 + (r() - .5) * 160 + Math.abs(x) * .2; f.fillStyle = cssc(pick3(r, [[128, 60, 140], [104, 44, 120], [150, 76, 156]])); f.beginPath(); f.ellipse(x, y, 7, 8, 0, 0, TAU); f.fill(); f.fillStyle = 'rgba(255,255,255,.4)'; f.beginPath(); f.arc(x - 2, y - 3, 2, 0, TAU); f.fill(); }
  wcTex(g, S.c.width, S.c.height, .3, .25); S.fruit = F; return S;
}
/* chopo (álamo) de la otra orilla: alto y estrecho */
function oriPoplar(seed) { const S = spr([-120, -1300, 120, 6], .35), g = S.g, r = mulberry32(550 + seed); g.strokeStyle = 'rgb(110,96,80)'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -1100); g.stroke();
  for (let i = 0; i < 30; i++) { const y = -200 - r() * 1050, w = 90 * Math.sin(clamp((-y - 150) / 1100) * PI) + 20; wcWash(g, ellP((r() - .5) * 30, y, w, 70 + r() * 40, 12), pick3(r, [[96, 140, 70], [120, 160, 84], [80, 120, 62]]), .55, { reserve: false, seed: i + seed * 7, amt: 3, edge: false }); }
  return S; }
/* el molino: base de piedra, cuerpo de madera, tejado de teja y la rueda aparte (gira) */
function oriMill() {
  const S = spr([-420, -900, 420, 6], .55), g = S.g, r = mulberry32(560);
  /* la base: sillería con líquenes y la humedad del río; el cuerpo: tablas con veta; el tejado: teja árabe (texturas del motor, pintadas en el sprite) */
  const A = matAshlar(760, 300, { seed: 561, bw: 70, bh: 36, d: .4, c: [172, 162, 146] }); g.drawImage(A.c, -380, -300, 760, 300);
  const Wd = matWood(680, 320, { seed: 562, c: [178, 128, 84], plank: 36, d: .4, gap: 3 }); g.drawImage(Wd.c, -340, -620, 680, 320); for (let x = -340; x < 340; x += 68) { g.fillStyle = 'rgba(80,50,30,.35)'; g.fillRect(x, -620, 2, 320); }
  g.fillStyle = 'rgba(40,24,16,.35)'; g.fillRect(-340, -620, 680, 16); g.fillStyle = 'rgba(40,24,16,.25)'; g.fillRect(-380, -300, 760, 10);   // la sombra del alero y la del cuerpo sobre la base
  const Rt = matRoofTiles(820, 300, { seed: 563, c: [160, 70, 54], d: .4, tw: 20, th: 26 }); g.save(); g.beginPath(); g.moveTo(-410, -596); g.lineTo(0, -886); g.lineTo(410, -596); g.closePath(); g.clip(); g.drawImage(Rt.c, -410, -892, 820, 300); g.restore();
  g.strokeStyle = 'rgb(236,228,210)'; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-412, -596); g.lineTo(0, -888); g.lineTo(412, -596); g.stroke();   // los aleros
  for (const [x, y] of [[-200, -520], [140, -520], [-30, -760]]) { const gl = g.createLinearGradient(x, y, x + 80, y + 90); gl.addColorStop(0, 'rgb(70,62,58)'); gl.addColorStop(.5, 'rgb(96,100,104)'); gl.addColorStop(1, 'rgb(50,44,42)'); g.fillStyle = gl; g.fillRect(x, y, 80, 90); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 6, y + 6, 26, 36);
    g.strokeStyle = 'rgb(240,230,210)'; g.lineWidth = 6; g.strokeRect(x, y, 80, 90); g.beginPath(); g.moveTo(x + 40, y); g.lineTo(x + 40, y + 90); g.moveTo(x, y + 45); g.lineTo(x + 80, y + 45); g.stroke(); g.fillStyle = 'rgb(214,206,190)'; g.fillRect(x - 8, y + 90, 96, 8); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - 8, y + 98, 96, 6); }   // ventanas con cristal, alféizar y su sombra
  g.fillStyle = 'rgb(90,64,44)'; g.fillRect(40, -260, 110, 260); for (let k = 1; k < 4; k++) { g.fillStyle = 'rgba(40,26,18,.5)'; g.fillRect(40 + k * 27, -260, 2, 260); } g.fillStyle = 'rgb(60,60,64)'; g.fillRect(44, -220, 100, 6); g.fillRect(44, -90, 100, 6);   // la puerta de tablas con sus herrajes
  wcTex(g, S.c.width, S.c.height, .3, .25); return S;
}
/* las colinas del fondo con Almagre: tejados, la torre del reloj del Ayuntamiento y la cúpula del teatro */
function oriHills() {
  const S = spr([-9000, -2600, 9000, 20], .08), g = S.g, r = mulberry32(570);
  for (const [base, c, amp] of [[-1500, [150, 170, 190], 900], [-800, [120, 150, 130], 600]]) { g.fillStyle = cssc(c); g.beginPath(); g.moveTo(-9000, 20); for (let x = -9000; x <= 9000; x += 200) g.lineTo(x, base - amp * (.5 + .5 * Math.sin(x * .0004 + base)) * (.6 + .4 * Math.sin(x * .0011))); g.lineTo(9000, 20); g.closePath(); g.fill(); }
  /* el pueblo: casitas de colores en la ladera */
  /* (cada casa se asienta en su trozo de ladera: de arriba abajo, y la tierra de la de delante tapa los cimientos de la de detrás;
     antes las de arriba quedaban flotando sobre la colina) */
  const casas = []; for (let i = 0; i < 70; i++) { const x = -3600 + r() * 7600, y = -700 - r() * 300 - Math.max(0, 1 - Math.abs(x) / 3000) * 300, w = 160 + r() * 200, h = 160 + r() * 160;
    casas.push({ x, y, w, h, c: pick3(r, [[240, 220, 190], [236, 196, 150], [230, 230, 220], [220, 180, 160], [200, 210, 220]]), t: pick3(r, [[170, 80, 60], [150, 70, 54], [180, 100, 70]]) }); }
  casas.sort((a, b) => a.y - b.y);
  for (const { x, y, w, h, c, t: tc } of casas) {
    g.fillStyle = 'rgb(120,150,130)'; g.beginPath(); g.moveTo(x - 40, y - 4); g.lineTo(x + w + 40, y - 4); g.lineTo(x + w + 320, y + 900); g.lineTo(x - 320, y + 900); g.closePath(); g.fill();
    g.fillStyle = cssc(c); g.fillRect(x, y - h, w, h);
    g.fillStyle = cssc(tc); g.beginPath(); g.moveTo(x - 20, y - h); g.lineTo(x + w / 2, y - h - 90); g.lineTo(x + w + 20, y - h); g.closePath(); g.fill();
    g.fillStyle = 'rgba(60,60,80,.5)'; for (let k = 0; k < 2; k++) g.fillRect(x + 30 + k * (w - 90), y - h + 50, 30, 40); }
  /* la torre del reloj */
  g.fillStyle = 'rgb(236,198,146)'; g.fillRect(-180, -2000, 360, 1200); g.fillStyle = 'rgb(120,70,60)'; g.beginPath(); g.moveTo(-220, -2000); g.lineTo(0, -2400); g.lineTo(220, -2000); g.closePath(); g.fill();
  g.fillStyle = 'rgb(252,248,236)'; g.beginPath(); g.arc(0, -1750, 110, 0, TAU); g.fill(); g.strokeStyle = 'rgb(60,50,40)'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, -1750); g.lineTo(0, -1830); g.moveTo(0, -1750); g.lineTo(60, -1750); g.stroke();
  wcTex(g, S.c.width, S.c.height, .3, .2); return S;
}
/* juncos y espadañas de la orilla */
function oriReeds(seed) { const S = spr([-160, -260, 160, 4], .9), g = S.g, r = mulberry32(580 + seed);
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 280, h = 120 + r() * 130, bend = (r() - .5) * 40; g.strokeStyle = cssc(pick3(r, [[96, 130, 70], [120, 150, 80], [80, 110, 60]])); g.lineWidth = 3; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + bend * .3, -h * .5, x + bend, -h); g.stroke();
    if (r() < .35) { g.fillStyle = 'rgb(110,74,48)'; g.beginPath(); g.ellipse(x + bend, -h + 14, 5, 18, bend * .004, 0, TAU); g.fill(); } }
  for (let i = 0; i < 14; i++) { const x = (r() - .5) * 300, h = 60 + r() * 80; g.fillStyle = cssc(pick3(r, [[110, 150, 80], [90, 130, 70]]), .9); g.beginPath(); g.moveTo(x - 6, 0); g.quadraticCurveTo(x, -h, x + (r() - .5) * 30, -h); g.quadraticCurveTo(x + 2, -h * .4, x + 6, 0); g.fill(); }
  return S; }
/* el horno de barro: cúpula, boca oscura y chimenea corta */
function oriOven() { const S = spr([-180, -260, 180, 4], 1.2), g = S.g, r = mulberry32(566);
  /* la base de ladrillo (textura del motor) y la sombra de la cúpula encima */
  const Bk = matBrick(340, 70, { seed: 567, d: 1.2, soot: 2, whitewash: false, bw: 24, bh: 7.5 }); g.drawImage(Bk.c, -170, -70, 340, 70); g.fillStyle = 'rgba(30,20,14,.3)'; g.fillRect(-170, -70, 340, 4);
  /* la cúpula de barro: cuerpo, la luz que le entra por la izquierda, el grano, las grietas y el hollín alrededor de la boca */
  g.fillStyle = 'rgb(206,140,96)'; g.beginPath(); g.ellipse(0, -70, 150, 150, 0, PI, TAU); g.fill();
  const sh = g.createRadialGradient(-56, -160, 10, 0, -70, 176); sh.addColorStop(0, 'rgba(255,236,210,.38)'); sh.addColorStop(.55, 'rgba(200,120,80,0)'); sh.addColorStop(1, 'rgba(90,40,20,.5)'); g.fillStyle = sh; g.beginPath(); g.ellipse(0, -70, 150, 150, 0, PI, TAU); g.fill();
  for (let i = 0; i < 700; i++) { const a = PI + r() * PI, rr = Math.sqrt(r()) * 148; g.fillStyle = `rgba(${r() < .5 ? '120,70,40' : '255,230,200'},${r() * .2})`; g.fillRect(Math.cos(a) * rr, -70 + Math.sin(a) * rr, 1.3, 1.3); }
  for (let i = 0; i < 6; i++) { const a = PI + .25 + r() * 2.6; let x = Math.cos(a) * 64, y = -70 + Math.sin(a) * 64; g.strokeStyle = 'rgba(80,40,20,.45)'; g.lineWidth = .9; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += Math.cos(a + (r() - .5) * .9) * 11; y += Math.sin(a + (r() - .5) * .9) * 11; g.lineTo(x, y); } g.stroke(); }
  const so = g.createRadialGradient(0, -84, 44, 0, -84, 118); so.addColorStop(0, 'rgba(30,20,16,.55)'); so.addColorStop(1, 'rgba(30,20,16,0)'); g.fillStyle = so; g.beginPath(); g.ellipse(0, -70, 150, 150, 0, PI, TAU); g.fill();
  g.fillStyle = 'rgb(40,24,18)'; g.beginPath(); g.ellipse(0, -70, 56, 62, 0, PI, TAU); g.fill(); g.strokeStyle = 'rgba(120,76,44,.85)'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -70, 59, 65, 0, PI, TAU); g.stroke();   // la boca y su arco de ladrillo
  g.fillStyle = 'rgb(170,110,76)'; g.fillRect(70, -250, 40, 80); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(100, -250, 10, 80); g.fillStyle = 'rgb(90,64,50)'; g.fillRect(62, -258, 56, 10);   // la chimenea corta con su sombrerete
  g.save(); g.translate(152, -70); g.rotate(-.18); g.fillStyle = 'rgb(176,140,100)'; g.fillRect(-3, -150, 6, 150); g.fillRect(-16, -176, 32, 30); g.fillStyle = 'rgba(40,24,14,.3)'; g.fillRect(1, -150, 2, 150); g.restore();   // la pala del pan, apoyada
  wcTex(g, S.c.width, S.c.height, .25, .2); return S; }
/* la leña apilada junto al horno (un sprite aparte, detrás) */
function oriLogs() { const S = spr([-80, -70, 80, 4], 1.4), g = S.g, r = mulberry32(568);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 5 - row; i++) { const x = -56 + i * 28 + row * 14, y = -12 - row * 22, R = 12 + r() * 2, c = shc([150, 112, 76], (r() - .5) * .2);
    g.fillStyle = cssc(shc(c, -.45)); g.fillRect(x - R, y - R * .6, R * 2, R * 1.2); g.fillStyle = cssc(c); g.beginPath(); g.ellipse(x + 4, y, R, R * .92, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(90,60,36,.55)'; g.lineWidth = .9; for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(x + 4, y, R * k / 4, R * .92 * k / 4, 0, 0, TAU); g.stroke(); } g.strokeStyle = 'rgba(60,36,20,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + 4, y); g.lineTo(x + 4 + R * .7, y - R * .4); g.stroke(); }
  return S; }
/* nubes de acuarela (blancas) y de tormenta (se oscurecen al pintarlas con un tinte) */
function oriCloud(seed, dark) { const S = spr([-1300, -700, 1300, 120], .2), g = S.g, r = mulberry32(590 + seed), top = dark ? [92, 96, 112] : [250, 250, 252], bot = dark ? [54, 58, 72] : [200, 206, 222];
  for (let i = 0; i < 18; i++) { const x = (r() - .5) * 1500, y = -200 - r() * 180 + Math.abs(x) * .12, rx = 150 + r() * 190; wcWash(g, ellP(x, y, rx, rx * .55, 18), top, .6, { reserve: false, seed: i + seed, amt: 6, edge: false, mode: 'source-over' }); }
  for (let i = 0; i < 9; i++) { const x = (r() - .5) * 1500; wcWash(g, ellP(x, -60, 230, 56, 18), bot, .5, { reserve: false, seed: i + 40 + seed, amt: 6, edge: false, mode: 'source-over' }); }
  return S; }
function oriPaint() {
  ORX.grass = matGrass(1400, 1300, { seed: 501, c: [100, 142, 66] }); ORX.grassFar = matGrass(1600, 1600, { seed: 502, c: [118, 156, 78], d: .45 });
  /* el prado no es un verde liso: rodales secos y de trébol, y la franja húmeda y oscura junto al agua (el borde de arriba de la textura es la orilla) */
  { const T = ORX.grass, g = T.g, r = mulberry32(503); g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 26; i++) { const x = r() * T.w, y = r() * T.h, rr = 60 + r() * 160, c = r() < .5 ? [170, 170, 90] : [70, 110, 60], rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, cssc(c, .35)); rg.addColorStop(1, cssc(c, 0)); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    const gb = g.createLinearGradient(0, 0, 0, 90); gb.addColorStop(0, 'rgba(50,70,40,.55)'); gb.addColorStop(1, 'rgba(50,70,40,0)'); g.fillStyle = gb; g.fillRect(0, 0, T.w, 90); g.restore();
    for (let i = 0; i < 500; i++) { const x = r() * T.w, y = r() * T.h; g.fillStyle = cssc(pick3(r, [[200, 210, 120], [60, 90, 40], [120, 160, 70]]), .5); g.beginPath(); g.arc(x, y, 1 + r() * 1.6, 0, TAU); g.fill(); }
    for (let i = 0; i < 90; i++) { const x = r() * T.w, y = r() * T.h; g.fillStyle = cssc(pick3(r, [[150, 170, 100], [90, 130, 70]]), .8); for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * 2.1) * 2.2, y + Math.sin(k * 2.1) * 2.2, 2.2, 1.6, k * 2.1, 0, TAU); g.fill(); } } }   // trébol
  ORX.deck = matWood(620, 540, { seed: 504, c: [168, 124, 82], plank: 14, scratch: 40, d: 1 });
  { const T = ORX.deck, g = T.g; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(226,206,170)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .045; g.lineWidth = 90 - k * 14; g.beginPath(); g.moveTo(90, 540); g.quadraticCurveTo(170, 470, 285, 404); g.stroke(); } g.restore();   // el camino gastado de la escalera a la puerta
    texDesgaste(T, { seed: 3, ao: [40, 0, 24, 24], aoA: .4, manchas: 5, manchaR: 50 }); texShade(T, [90, 70, 60], .12); }
  ORX.tiles = [matRoofTiles(640, 420, { seed: 505, c: [150, 92, 70], d: 1.1, cols: [[160, 100, 76], [136, 86, 66], [172, 118, 90], [120, 80, 62], [128, 118, 84]] }), matRoofTiles(640, 420, { seed: 506, c: [206, 76, 70], d: 1.1 })];   // teja vieja con musgo · teja nueva
  ORX.brick = matBrick(70, 180, { seed: 507, d: 2, soot: 3, wash: .2, bw: 17, bh: 5.5 });   // la chimenea
  ORX.path = matGravel(1200, 300, { seed: 508, c: [162, 136, 102], dens: 34, leaves: 2400, edges: false, d: .6 });   // el sendero
  { const T = ORX.path, g = T.g; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(226,210,180)'; for (let k = 0; k < 4; k++) { g.globalAlpha = .05; g.lineWidth = 120 - k * 24; g.beginPath(); g.moveTo(0, 170); g.lineTo(T.w, 230); g.stroke(); } g.restore(); }
  /* la orilla: barro húmedo que se funde con la hierba (el borde de arriba de la textura toca el agua) */
  ORX.shore = matSand(1400, 80, { seed: 509, wet: true, c: [112, 94, 70], shells: 0, d: .7 });
  { const T = ORX.shore, g = T.g, r = mulberry32(5091); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,50,40' : '150,140,120'},${.25 + r() * .3})`; g.beginPath(); g.ellipse(r() * T.w, r() * 40, 1.5 + r() * 3, 1 + r() * 1.5, r() * 3, 0, TAU); g.fill(); }
    const wet = g.createLinearGradient(0, 0, 0, 24); wet.addColorStop(0, 'rgba(40,46,40,.5)'); wet.addColorStop(1, 'rgba(40,46,40,0)'); g.fillStyle = wet; g.fillRect(0, 0, T.w, 24);
    g.globalCompositeOperation = 'destination-out'; const fd = g.createLinearGradient(0, 30, 0, T.h); fd.addColorStop(0, 'rgba(0,0,0,0)'); fd.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = fd; g.fillRect(0, 30, T.w, T.h - 30); g.globalCompositeOperation = 'source-over'; }
  /* el canto de tierra de la otra orilla: barro, raíces y piedras */
  ORX.bankTex = tex(1400, 70, 1); { const T = ORX.bankTex, g = T.g, r = mulberry32(5092); const gr = g.createLinearGradient(0, 0, 0, 70); gr.addColorStop(0, 'rgb(96,120,64)'); gr.addColorStop(.18, 'rgb(118,92,66)'); gr.addColorStop(1, 'rgb(84,70,54)'); g.fillStyle = gr; g.fillRect(0, 0, 1400, 70);
    for (let i = 0; i < 1400; i += 3) { g.fillStyle = `rgba(${r() < .5 ? '50,40,30' : '170,150,120'},${r() * .25})`; g.fillRect(i + r() * 3, 12 + r() * 58, 1.5, 1.5); }
    for (let i = 0; i < 40; i++) { const x = r() * 1400; g.strokeStyle = 'rgba(70,50,34,.6)'; g.lineWidth = 1 + r() * 1.5; g.beginPath(); g.moveTo(x, 12); g.bezierCurveTo(x + (r() - .5) * 20, 30, x + (r() - .5) * 30, 44, x + (r() - .5) * 40, 50 + r() * 18); g.stroke(); }   // raíces
    for (let i = 0; i < 70; i++) { const x = r() * 1400, y = 30 + r() * 36, R = 2 + r() * 5; g.fillStyle = cssc(pick3(r, [[140, 134, 124], [110, 104, 96], [160, 150, 136]])); g.beginPath(); g.ellipse(x, y, R, R * .7, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(x - R * .3, y - R * .3, R * .3, 0, TAU); g.fill(); }
    const dk = g.createLinearGradient(0, 40, 0, 70); dk.addColorStop(0, 'rgba(30,34,30,0)'); dk.addColorStop(1, 'rgba(30,34,30,.55)'); g.fillStyle = dk; g.fillRect(0, 40, 1400, 30); wcTex(g, T.c.width, T.c.height, .25, .2); }
  ORX.wall = [oriBoards(0), oriBoards(1)]; ORX.willow = oriWillow(); ORX.plum = [1, 2, 3].map(oriPlum); ORX.poplar = [1, 2].map(oriPoplar);
  ORX.mill = oriMill(); ORX.hills = oriHills(); ORX.reeds = [1, 2].map(oriReeds); ORX.oven = oriOven(); ORX.logs = oriLogs(); ORX.clouds = [1, 2, 3].map(i => oriCloud(i)); ORX.cloudsDark = [4, 5, 6].map(i => oriCloud(i, true));
  { const S = spr([-300, -120, 300, 120], .5); const gr = S.g.createRadialGradient(0, 0, 0, 0, 0, 280); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); S.g.fillStyle = gr; S.g.save(); S.g.scale(1, .4); S.g.fillRect(-300, -300, 600, 600); S.g.restore(); ORX.fog = S; }
}
/* ---------- utilería viva ---------- */
/* un farolillo de papel en (x, y, z) del mundo: col, encendido k (0…1), balanceo sw */
const ORI_LCOL = [[236, 80, 80], [250, 170, 70], [250, 220, 90], [236, 110, 170], [90, 190, 190], [150, 120, 220]];
function oriLantern(x, y, z, col, k, sw = 0, emit = true) {
  const p = PJ(x, y, z), s = PS(z), R = 13 * s; if (z - CAM.z < 20) return;
  ctx.strokeStyle = 'rgba(40,30,30,.8)'; ctx.lineWidth = Math.max(.5, .8 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - R * 2.2); ctx.lineTo(p[0] + sw * R, p[1] - R); ctx.stroke();
  const c = [p[0] + sw * R, p[1]], body = () => { ctx.fillStyle = cssc(mixc(shc(col, -.15), shc(col, .3), k)); ctx.beginPath(); ctx.ellipse(c[0], c[1], R * 1.05, R, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = cssc(shc(col, -.35), .5); ctx.lineWidth = Math.max(.5, .6 * s); for (const dx of [-.5, 0, .5]) { ctx.beginPath(); ctx.ellipse(c[0], c[1], Math.abs(dx) * R * 1.05 + .1, R, 0, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = 'rgb(40,34,34)'; ctx.fillRect(c[0] - R * .45, c[1] - R * 1.05, R * .9, R * .22); ctx.fillRect(c[0] - R * .45, c[1] + R * .85, R * .9, R * .22);
    if (k > .05) { const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R); g.addColorStop(0, cssc(shc(col, .75), .85 * k)); g.addColorStop(.7, cssc(shc(col, .35), .35 * k)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(c[0], c[1], R * 1.05, R, 0, 0, TAU); ctx.fill(); } };
  body();
  if (k > .05 && emit) { ORX.emit.push(body); LGT(c[0], c[1], 90 * s, col.join(','), .55 * k); LGF(c[0], c[1], 24 * s, '255,240,200', .35 * k); }
}
/* catenaria entre dos puntos (para el tendedero y la guirnalda): n puntos */
function oriSag(A, B, sag, n) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) + sag * 4 * u * (1 - u), lerp(A[2], B[2], u)]); } return P; }
/* el humo de la chimenea o del horno (px): bocanadas que suben y se tuercen con el viento */
function oriSmoke(t, x, y, z, k, wind = 0) {
  if (k < .02) return;
  /* bocanadas con cuerpo (humoSube): nacen pequeñas, crecen, se van con el viento y se deshacen; dos capas, la de dentro más densa */
  humoSube(t, x, y, z, { n: 11, per: 4.6, h: 330, r: 58, wx: 60 + wind * 420, a: .3 * k, col: [232, 232, 238], seed: Math.round(x * .01) });
  humoSube(t, x, y - 10, z, { n: 6, per: 3.2, h: 200, r: 30, wx: 40 + wind * 300, a: .28 * k, col: [214, 214, 222], seed: Math.round(x * .01) + 3 });
}
/* un palo con volumen (cil3) si en pantalla mide más de un par de píxeles de grueso; si no, un trazo (barato de lejos) */
function oriVara(a, b, r, col, o = {}) {
  const s = PS(Math.min(a[2], b[2])); if (r * s * U > 2.2) { cil3(a, b, r, col, { shine: o.shine ?? .5, lt: o.lt }); return; }
  if (a[2] - CAM.z < 10 && b[2] - CAM.z < 10) return; const p = PJ(...a), q = PJ(...b); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(.8, 2 * r * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
}
/* la orilla de acá: la franja de barro húmedo que se funde con la hierba, las piedras (cada una con su luz) y la espuma donde el agua toca el prado */
function oriShore(t, wl, fl) {
  if (fl > .5) return; const a = clamp(1 - fl * 2), z1 = ORI.BANK - 2, z0 = ORI.BANK - 72;
  for (let k = Math.floor((CAM.x - 7000) / 1400); k * 1400 < CAM.x + 7000; k++) hplane(ORX.shore, k * 1400, k * 1400 + 1400, z0, z1, -.3, { a });
  for (let i = 0; i < 60; i++) { const x = -4400 + hsh(i, 101) * 8800, z = ORI.BANK - 56 + hsh(i, 102) * 62, s = PS(z), p = PJ(x, -.4, z); if (p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20) continue;
    const R = (5 + hsh(i, 103) * 11) * s, c = pick3(() => hsh(i, 104), [[140, 134, 124], [112, 106, 98], [164, 154, 140], [120, 110, 96]]);
    ctx.fillStyle = cssc(shc(c, -.5), .45 * a); ctx.beginPath(); ctx.ellipse(p[0] + R * .25, p[1] + R * .2, R * 1.05, R * .45, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(z > ORI.BANK - 14 ? shc(c, -.25) : c, a); ctx.beginPath(); ctx.ellipse(p[0], p[1] - R * .2, R, R * .55, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,252,240,${.35 * a})`; ctx.beginPath(); ctx.ellipse(p[0] - R * .3, p[1] - R * .4, R * .35, R * .18, 0, 0, TAU); ctx.fill(); }
  /* la espuma del borde: una línea que respira */
  ctx.strokeStyle = `rgba(244,250,252,${(.3 + .12 * Math.sin(t * 1.3)) * a})`; ctx.lineWidth = Math.max(1, 3 * PS(ORI.BANK)); ctx.beginPath();
  for (let x = CAM.x - 3600; x <= CAM.x + 3600; x += 60) { const p = PJ(x, Math.min(0, wl) - .2, ORI.BANK - 3 + Math.sin(x * .011 + t * 1.8) * 5 + Math.sin(x * .004 - t * .7) * 4); x === CAM.x - 3600 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } ctx.stroke();
}
/* una casita de pájaro (x, y = altura de la base, z) */
const ORI_BH = [[236, 120, 120], [120, 180, 230], [250, 210, 90], [140, 200, 130], [210, 150, 230], [250, 160, 100]];
function oriBirdhouse(x, y, z, i, s0 = 1) { const s = PS(z) * s0, p = PJ(x, y, z), c = ORI_BH[i % ORI_BH.length];
  ctx.fillStyle = cssc(c); ctx.fillRect(p[0] - 14 * s, p[1] - 30 * s, 28 * s, 30 * s); ctx.fillStyle = cssc(shc(c, -.2)); ctx.fillRect(p[0] + 10 * s, p[1] - 30 * s, 4 * s, 30 * s);
  ctx.fillStyle = 'rgb(150,70,54)'; ctx.beginPath(); ctx.moveTo(p[0] - 19 * s, p[1] - 28 * s); ctx.lineTo(p[0], p[1] - 46 * s); ctx.lineTo(p[0] + 19 * s, p[1] - 28 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(40,30,28)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 18 * s, 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,90,60)'; ctx.fillRect(p[0] - 1 * s, p[1] - 10 * s, 2 * s, 6 * s); }
/* el puente de madera: tablero arqueado, barandillas y pilas en el agua */
function oriBridge(t, wl) {
  const B = ORI.BRIDGE, n = 16;
  for (let i = n - 1; i >= 0; i--) { const za = lerp(B.z0, B.z1, i / n), zb = lerp(B.z0, B.z1, (i + 1) / n), ya = oriBridgeY(za), yb = oriBridgeY(zb);
    put(za, () => {
      /* las pilas: en tierra, hasta el prado (no a través de él); en el agua, hasta la lámina, con su marca de humedad */
      if (i % 4 === 2) for (const x of [B.x0 + 20, B.x1 - 20]) { const inW = !(za < ORI.BANK || za > ORI.FAR); oriVara([x, ya, za], [x, inW ? wl : 0, za], 8, [80, 60, 44]); if (inW) { const p = PJ(x, wl, za), s = PS(za); ctx.fillStyle = 'rgba(60,72,64,.5)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 10 * s, 3 * s, 0, 0, TAU); ctx.fill(); } }
      /* el tablero: tablones de verdad (textura) por tramos; sin textura, el relleno de antes */
      /* el tablero: cuatro tablones por tramo, cada uno con su tono, su junta y sus clavos (polígonos: más barato que una textura en un plano inclinado) */
      for (let k = 0; k < 4; k++) { const z0 = lerp(za, zb, k / 4), z1 = lerp(za, zb, (k + 1) / 4), y0 = oriBridgeY(z0), y1 = oriBridgeY(z1), T = poly3([[B.x0, y0, z0], [B.x1, y0, z0], [B.x1, y1, z1], [B.x0, y1, z1]]); if (!T) continue;
        ctx.fillStyle = cssc(shc([164, 122, 80], (hsh(i * 4 + k, 7) - .5) * .22)); ctx.fill(T); ctx.strokeStyle = 'rgba(60,40,26,.55)'; ctx.lineWidth = Math.max(.6, 1.6 * PS(z0)); const a = PJ(B.x0, y0, z0), b = PJ(B.x1, y0, z0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        if (PS(z0) * U > .5) { ctx.fillStyle = 'rgba(60,44,36,.8)'; for (const xx of [B.x0 + 30, B.x1 - 30]) { const q = PJ(xx, lerp(y0, y1, .5), lerp(z0, z1, .5)); ctx.fillRect(q[0] - PS(z0), q[1] - PS(z0) * .5, 2 * PS(z0), PS(z0)); } } }
      for (const [x, sx] of [[B.x0, -1], [B.x1, 1]]) { if ((CAM.x - x) * sx > 0) { const F = poly3([[x, ya, za], [x, yb, zb], [x, yb + 18, zb], [x, ya + 18, za]]); if (F) { ctx.fillStyle = 'rgb(110,78,52)'; ctx.fill(F); } } }
      /* la barandilla: poste, pasamanos y el larguero de media altura, con volumen */
      for (const x of [B.x0 + 8, B.x1 - 8]) { oriVara([x, ya, za], [x, ya - 90, za], 3, [130, 94, 64]); oriVara([x, ya - 90, za], [x, yb - 90, zb], 2.2, [140, 102, 70]); oriVara([x, ya - 46, za], [x, yb - 46, zb], 1.6, [120, 86, 58]); }
    }); }
}
/* ---------- la casita de Tito (geometría viva: se puede arrastrar, romper y reconstruir) ---------- */
function oriHouse(t, o, wl) {
  const Hs = ORI.HOUSE, mode = o.house ?? 'ok', hp = o.hpos || {}, dx = hp.dx ?? 0, dy = hp.dy ?? 0, roll = hp.roll ?? 0, snap = clamp(hp.snap ?? 0);
  const u = mode === 'build' ? clamp(o.build ?? 0) : mode === 'gone' ? -1 : 1, isNew = mode === 'new' || mode === 'build', wind = o.wind ?? o.storm ?? 0;
  const W = (x, y, z) => [x + dx, y + dy, z], P3 = (x, y, z) => PJ(x + dx, y + dy, z), Q = pts => poly3(pts.map(p => W(...p)));
  const wallT = ORX.wall[isNew ? 1 : 0], paint = isNew ? clamp((u - .82) / .14) : 0, Lh = oriLight(o.hour ?? 12, clamp(o.storm ?? 0)), floatMode = !!o.hpos;
  /* los pilotes (con la crecida, los de delante se tuercen y se parten): troncos con volumen; en el agua llegan hasta la lámina, con su marca de humedad y su reflejo */
  const stilts = []; for (const x of [Hs.x0 + 20, Hs.cx, Hs.x1 - 20]) for (const z of [ORI.PORCH.z0 + 6, Hs.z0, 1300, Hs.z1 - 10]) stilts.push([x, z]);
  const drawStilts = (only) => { for (const [x, z] of stilts) { if (only && !only(z)) continue; const inW = z > ORI.BANK - 60, y1 = inW ? wl : 6, broken = mode === 'gone' || snap > .5; const top = broken ? lerp(-40, -70, hsh(x, z)) : Hs.floor;
      const lean = snap * (z < 1200 ? .35 : .1) * (hsh(x, z + 3) > .5 ? 1 : -1), s = PS(z), colS = broken ? [76, 58, 44] : isNew ? [120, 92, 66] : [86, 66, 50];
      if (broken) { oriVara([x, top, z], [x, y1, z], 7, colS); const a2 = PJ(x, top, z);
        ctx.fillStyle = 'rgb(200,170,120)'; ctx.beginPath(); ctx.moveTo(a2[0] - 7 * s, a2[1]); ctx.lineTo(a2[0] - 2 * s, a2[1] - 10 * s); ctx.lineTo(a2[0] + 3 * s, a2[1] - 4 * s); ctx.lineTo(a2[0] + 7 * s, a2[1] - 12 * s); ctx.lineTo(a2[0] + 7 * s, a2[1]); ctx.fill(); }
      else oriVara(W(x, top, z), W(x + lean * 120, y1, z), 7, colS);
      if (inW && !floatMode) { const xw = x + (broken ? 0 : lean * 120), p = PJ(xw, wl, z); ctx.fillStyle = 'rgba(56,70,60,.55)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 2.8 * s, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = cssc(colS, .32); ctx.lineWidth = Math.max(1, 11 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let k = 1; k <= 4; k++) ctx.lineTo(p[0] + Math.sin(t * 2 + k * 1.3 + x * .01) * 2.5 * s, p[1] + k * 11 * s); ctx.stroke(); }
      else if (!inW && !broken && !floatMode) sombraContacto(x - 8, x + 8, z - 8, z + 8, { y: 0, r: 10, a: .4, round: true, n: 2 }); } };
  if (mode === 'gone') {
    /* cada tocón en su profundidad (juntos en una sola, los de detrás se pintaban encima de los juncos de la orilla) */
    for (const z of new Set(stilts.map(s => s[1]))) put(z, () => drawStilts(zz => zz === z));
    /* la escalera, maciza hasta el suelo: tres peldaños de obra que ya no llevan a ninguna parte (antes, tablas en el aire) */
    put(ORI.STEPS.z0, () => { const S = ORI.STEPS; for (let k = 0; k < 3; k++) box3({ x0: S.x0, x1: S.x1, y0: -40 * (k + 1), y1: 0, z0: S.z0 + k * 27, z1: S.z1 }, { front: [118, 88, 62], top: [150, 114, 80], left: [96, 72, 52], right: [96, 72, 52] }); });
    return;
  }
  /* arrastrada (floatMode): todo en una sola pieza, con giro de pantalla */
  const tops = [];   // piezas: [z, fn]
  const fl = Hs.floor, uw = mode === 'build' ? clamp((u - .3) / .3) : 1, ur = mode === 'build' ? clamp((u - .6) / .2) : 1, ufl = mode === 'build' ? clamp((u - .12) / .18) : 1;
  const eaveY = lerp(fl, Hs.eave, uw), MUL = (P, col) => { if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = col; ctx.fill(P); ctx.restore(); };
  tops.push([Hs.z1, () => drawStilts(z => z > Hs.z0 + 1)]);
  if (mode === 'build' && uw < 1) tops.push([ORI.PORCH.z0 - 4, () => drawStilts(z => z < Hs.z0 - 1)]);   // en obra, los pilotes de delante ya están puestos
  /* la sombra de la casa en el prado (lo que la pega al suelo), el suelo de la casa (el canto que se ve) y la tarima del porche */
  if (ufl > 0) tops.push([Hs.z0 + 2, () => { if (!floatMode && ufl > .5) sombraContacto(Hs.x0 - 10, Hs.x1 + 10, ORI.PORCH.z0 + 10, ORI.BANK - 30, { y: 0, r: 60, a: .38, n: 2 });
    const F = Q([[Hs.x0 - 10, fl, ORI.PORCH.z0], [Hs.x1 + 10, fl, ORI.PORCH.z0], [Hs.x1 + 10, fl + 22, ORI.PORCH.z0], [Hs.x0 - 10, fl + 22, ORI.PORCH.z0]]); if (F) { ctx.fillStyle = 'rgb(110,80,56)'; ctx.fill(F); ctx.fillStyle = 'rgba(255,240,220,.18)'; const e = Q([[Hs.x0 - 10, fl, ORI.PORCH.z0], [Hs.x1 + 10, fl, ORI.PORCH.z0], [Hs.x1 + 10, fl + 3, ORI.PORCH.z0], [Hs.x0 - 10, fl + 3, ORI.PORCH.z0]]); if (e) ctx.fill(e); }
    hplane(ORX.deck, Hs.x0 - 10 + dx, lerp(Hs.x0, Hs.x1 + 10, ufl) + dx, ORI.PORCH.z0, Hs.z1, fl + dy); }]);
  /* las paredes: lateral (si se ve), frontal con su hastial; la obra sube de abajo arriba */
  if (uw > 0) tops.push([Hs.z0 + 1, () => {
    if (CAM.x < Hs.x0 + dx) vplane(wallT, [Hs.x0 + dx, Hs.z1], [Hs.x0 + dx, Hs.z0], eaveY + dy, fl + dy, { v0: 1 - uw * .6 });
    if (CAM.x > Hs.x1 + dx) vplane(wallT, [Hs.x1 + dx, Hs.z0], [Hs.x1 + dx, Hs.z1], eaveY + dy, fl + dy, { v0: 1 - uw * .6 });
    vplane(wallT, [Hs.x0 + dx, Hs.z0], [Hs.x1 + dx, Hs.z0], eaveY + dy, fl + dy, { v0: 1 - uw * .6 });
    if (mode === 'build' && paint < 1) { const F = Q([[Hs.x0, eaveY, Hs.z0 - 1], [Hs.x1, eaveY, Hs.z0 - 1], [Hs.x1, fl, Hs.z0 - 1], [Hs.x0, fl, Hs.z0 - 1]]); if (F) { ctx.fillStyle = `rgba(196,160,112,${1 - paint})`; ctx.fill(F); } }
    if (ur > 0) { ctx.save(); const G = Q([[Hs.x0, Hs.eave, Hs.z0], [Hs.x1, Hs.eave, Hs.z0], [Hs.cx, lerp(Hs.eave, Hs.ridge, ur), Hs.z0]]); if (G) { ctx.clip(G); vplane(wallT, [Hs.x0 + dx, Hs.z0], [Hs.x1 + dx, Hs.z0], Hs.ridge + dy, Hs.eave + dy, { v0: 0, v1: .41 });
      if (mode === 'build' && paint < 1) { ctx.fillStyle = `rgba(196,160,112,${1 - paint})`; ctx.fill(G); } } ctx.restore(); }
    if (uw < 1) return;
    /* la puerta (tablas, marco, umbral y pomo), las ventanas (con su luz), las jardineras y el letrero */
    const D = ORI.DOOR, zd = Hs.z0 - 1, door = Q([[D.x0, -330, zd], [D.x1, -330, zd], [D.x1, fl, zd], [D.x0, fl, zd]]), sD = PS(Hs.z0);
    if (door) { ctx.fillStyle = isNew ? 'rgb(90,150,120)' : 'rgb(110,78,56)'; ctx.fill(door);
      ctx.save(); ctx.clip(door); ctx.strokeStyle = 'rgba(40,26,18,.45)'; ctx.lineWidth = Math.max(.7, 1.3 * sD); for (let k = 1; k < 4; k++) { const a = P3(lerp(D.x0, D.x1, k / 4), -330, zd), b = P3(lerp(D.x0, D.x1, k / 4), fl, zd); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      for (const yy of [-300, -236, -150]) { const a = P3(D.x0, yy, zd), b = P3(D.x1, yy, zd); ctx.strokeStyle = 'rgba(40,26,18,.35)'; ctx.lineWidth = Math.max(1, 7 * sD); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,220,.14)'; ctx.lineWidth = Math.max(.6, 1.5 * sD); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 4 * sD); ctx.lineTo(b[0], b[1] - 4 * sD); ctx.stroke(); }   // los travesaños
      const gd = Q([[D.x0, -330, zd], [D.x1, -330, zd], [D.x1, -300, zd], [D.x0, -300, zd]]); if (gd) { ctx.fillStyle = 'rgba(30,20,16,.3)'; ctx.fill(gd); } ctx.restore();   // la sombra del dintel
      ctx.strokeStyle = isNew ? 'rgb(250,244,230)' : 'rgb(196,196,184)'; ctx.lineWidth = Math.max(1, 6 * sD); ctx.stroke(door);
      const um = Q([[D.x0 - 4, fl - 3, zd - 2], [D.x1 + 4, fl - 3, zd - 2], [D.x1 + 4, fl + 3, zd - 2], [D.x0 - 4, fl + 3, zd - 2]]); if (um) { ctx.fillStyle = 'rgb(150,120,86)'; ctx.fill(um); }   // el umbral
      const k = P3(D.x1 - 18, -220, zd - 1); ctx.fillStyle = 'rgb(230,200,90)'; ctx.beginPath(); ctx.arc(k[0], k[1], 3 * sD, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(k[0] - sD, k[1] - sD, 1.1 * sD, 0, TAU); ctx.fill(); }
    const lit = clamp(o.lit ?? 0), shut = clamp(o.shut ?? 0);
    for (const [x0, x1] of ORI.WINS) { const y0 = -320, y1 = -200, z = Hs.z0 - 1, G = Q([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]); if (!G) continue;
      /* el cristal: de día oscuro y con el cielo reflejado (Fresnel); de noche, la luz cálida de dentro */
      ctx.fillStyle = lit > .02 ? cssc(mixc([60, 66, 80], [255, 210, 140], lit)) : 'rgb(60,72,86)'; ctx.fill(G);
      const Cq = Q([[x1 - 36, y0, z], [x1, y0, z], [x1, y1, z], [x1 - 26, y1, z]]); if (Cq) { ctx.fillStyle = cssc(mixc(isNew ? [236, 200, 120] : [206, 186, 160], [255, 230, 170], lit), .85); ctx.fill(Cq); ctx.strokeStyle = 'rgba(60,40,30,.25)'; ctx.lineWidth = Math.max(.6, sD); for (let k = 1; k < 4; k++) { const a = P3(x1 - 36 + k * 8, y0, z), b = P3(x1 - 26 + k * 6, y1, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }   // la cortina recogida a un lado
      if (lit < .7) reflejoVidrio([W(x0, y0, z), W(x1, y0, z), W(x1, y1, z), W(x0, y1, z)], { sky: mixc(Lh.top, Lh.bot, .5), band: .3 + (x0 > Hs.cx ? .2 : 0), a: (1 - lit) * (1 - Lh.night * .6) });
      if (lit > .02) { const gl = () => { ctx.fillStyle = `rgba(255,214,150,${.42 * lit * (1 - shut * .9)})`; ctx.fill(G); }; if (!floatMode) ORX.emit.push(gl); else gl(); const c = P3((x0 + x1) / 2, (y0 + y1) / 2, z); LGT(c[0], c[1], 220 * PS(z), '255,200,130', .35 * lit * (1 - shut * .7)); }
      const c1 = Q([[x0, y0, z - 1], [x0 + 28, y0, z - 1], [x0 + 16, y1, z - 1], [x0, y1, z - 1]]), c2 = Q([[x1 - 28, y0, z - 1], [x1, y0, z - 1], [x1, y1, z - 1], [x1 - 16, y1, z - 1]]);
      ctx.fillStyle = isNew ? 'rgba(250,240,250,.9)' : 'rgba(240,230,210,.85)'; if (c1) ctx.fill(c1); if (c2) ctx.fill(c2);
      const a = P3(x0, y0, z), b = P3(x1, y1, z), s = PS(z); ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.beginPath(); ctx.moveTo((a[0] + b[0]) / 2, a[1]); ctx.lineTo((a[0] + b[0]) / 2, b[1]); ctx.moveTo(a[0], (a[1] + b[1]) / 2); ctx.lineTo(b[0], (a[1] + b[1]) / 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(60,46,36,.35)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.strokeRect(a[0] + 3 * s, a[1] + 3 * s, b[0] - a[0] - 6 * s, b[1] - a[1] - 6 * s);   // la sombra del marco en el cristal
      const si = Q([[x0 - 6, y1 + 3, z - 6], [x1 + 6, y1 + 3, z - 6], [x1 + 6, y1 + 3, z], [x0 - 6, y1 + 3, z]]); if (si && CAM.y - dy < y1) { ctx.fillStyle = isNew ? 'rgb(250,244,230)' : 'rgb(214,210,196)'; ctx.fill(si); }   // el alféizar
      /* las contraventanas: abiertas a los lados o cerradas, con sus tablas y su sombra en la pared */
      const sw = (x1 - x0) / 2, sc = isNew ? [236, 110, 120] : [96, 120, 140];
      for (const [hx, dir] of [[x0, -1], [x1, 1]]) { const open = 1 - shut, xa = hx, xb = hx + dir * sw * (2 * open - 1) * .98, xm = Math.min(xa, xb), xM = Math.max(xa, xb); const S = Q([[xm, y0 - 6, z - 2], [xM, y0 - 6, z - 2], [xM, y1 + 6, z - 2], [xm, y1 + 6, z - 2]]); if (!S) continue;
        const Ss = Q([[xm + 5, y0 - 1, z - 1], [xM + 5, y0 - 1, z - 1], [xM + 5, y1 + 12, z - 1], [xm + 5, y1 + 12, z - 1]]); MUL(Ss, 'rgba(70,60,80,.4)');
        ctx.fillStyle = cssc(sc); ctx.fill(S); ctx.save(); ctx.clip(S); ctx.strokeStyle = 'rgba(30,24,30,.4)'; ctx.lineWidth = Math.max(.6, 1.2 * s); for (let k = 1; k < 4; k++) { const a2 = P3(lerp(xm, xM, k / 4), y0 - 6, z - 2), b2 = P3(lerp(xm, xM, k / 4), y1 + 6, z - 2); ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke(); }
        for (const yy of [y0 + 14, y1 - 14]) { const a2 = P3(xm, yy, z - 2), b2 = P3(xM, yy, z - 2); ctx.strokeStyle = cssc(shc(sc, -.3), .8); ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke(); } ctx.restore(); ctx.strokeStyle = 'rgba(40,30,30,.5)'; ctx.lineWidth = 1; ctx.stroke(S); }
      /* la jardinera con geranios: frente, tapa y su sombra en la pared */
      const Js = Q([[x0 - 8, y1 + 30, z - .5], [x1 + 8, y1 + 30, z - .5], [x1 + 8, y1 + 54, z - .5], [x0 - 8, y1 + 54, z - .5]]); MUL(Js, 'rgba(70,60,80,.42)');
      const Jt = Q([[x0 - 8, y1 + 6, z - 14], [x1 + 8, y1 + 6, z - 14], [x1 + 8, y1 + 6, z - 1], [x0 - 8, y1 + 6, z - 1]]); if (Jt && CAM.y - dy < y1 + 6) { ctx.fillStyle = 'rgb(70,50,38)'; ctx.fill(Jt); }
      const J = Q([[x0 - 8, y1 + 6, z - 14], [x1 + 8, y1 + 6, z - 14], [x1 + 4, y1 + 30, z - 14], [x0 - 4, y1 + 30, z - 14]]); if (J) { ctx.fillStyle = 'rgb(150,90,60)'; ctx.fill(J); ctx.fillStyle = 'rgba(255,230,200,.2)'; const Je = Q([[x0 - 8, y1 + 6, z - 14], [x1 + 8, y1 + 6, z - 14], [x1 + 8, y1 + 9, z - 14], [x0 - 8, y1 + 9, z - 14]]); if (Je) ctx.fill(Je); }
      for (let i = 0; i < 6; i++) { const q = P3(lerp(x0, x1, (i + .5) / 6), y1 + 2 - hsh(i, x0) * 8, z - 16); ctx.fillStyle = 'rgb(80,130,70)'; ctx.fillRect(q[0] - 4 * PS(z), q[1] + 3 * PS(z), 8 * PS(z), 3 * PS(z)); ctx.fillStyle = ['rgb(236,70,90)', 'rgb(250,240,240)', 'rgb(236,110,170)'][i % 3]; ctx.beginPath(); ctx.arc(q[0], q[1], 5 * PS(z), 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(q[0] - 1.5 * PS(z), q[1] - 1.5 * PS(z), 1.6 * PS(z), 0, TAU); ctx.fill(); } }
    /* la sombra del tejadillo del porche sobre la pared (y sobre lo alto de las ventanas) */
    { const Sh = Q([[Hs.x0 - 10, -334, Hs.z0 - 3], [Hs.x1 + 10, -334, Hs.z0 - 3], [Hs.x1 + 10, -256, Hs.z0 - 3], [Hs.x0 - 10, -256, Hs.z0 - 3]]); if (Sh) { const a = P3(Hs.cx, -334, Hs.z0), b = P3(Hs.cx, -256, Hs.z0), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, 'rgba(50,40,60,.45)'); g.addColorStop(1, 'rgba(50,40,60,0)'); MUL(Sh, g); } }
    if (isNew && (o.sign ?? true) && paint > .5) { const a = P3(Hs.cx - 170, -440, Hs.z0 - 3), b = P3(Hs.cx + 170, -380, Hs.z0 - 3), s = PS(Hs.z0); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(120,80,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      ctx.fillStyle = 'rgb(176,64,70)'; ctx.font = `${Math.max(4, 20 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASA DE TITO · HECHA POR TODOS', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1 * s); }
  }]);
  /* el tejado: dos faldones de teja (o su cara de abajo si la cámara está más baja) y la chimenea */
  if (ur > 0) tops.push([Hs.z0, () => { const rY = lerp(Hs.eave, Hs.ridge, ur), z0 = Hs.z0 - 24, z1 = Hs.z1 + 20, col = isNew ? [206, 76, 70] : [150, 92, 70], TT = ORX.tiles ? ORX.tiles[isNew ? 1 : 0] : null;
    for (const [ex, side] of [[Hs.x0 - 34, -1], [Hs.x1 + 34, 1]]) { const ey = Hs.eave + 16, F = Q([[Hs.cx, rY, z0], [ex, ey, z0], [ex, ey, z1], [Hs.cx, rY, z1]]); if (!F) continue;
      const camAbove = (ex - Hs.cx) * ((CAM.y - dy) - rY) - (ey - rY) * ((CAM.x - dx) - Hs.cx); const top = side < 0 ? camAbove > 0 : camAbove < 0;
      /* el faldón visto desde arriba: teja árabe de verdad (quad3T), el de la derecha a contraluz; desde abajo, la tablazón y los cabios */
      if (top && TT) { quad3T(TT, W(Hs.cx, rY, z1), W(Hs.cx, rY, z0), W(ex, ey, z0), W(ex, ey, z1), { nu: 4, nv: 2 }); if (side > 0) MUL(F, 'rgba(150,130,150,.45)'); else MUL(F, 'rgba(255,250,240,1)'); }
      else { ctx.fillStyle = top ? cssc(shc(col, side > 0 ? -.12 : .04)) : 'rgb(96,70,52)'; ctx.fill(F);
        if (top) { ctx.strokeStyle = cssc(shc(col, -.35), .7); ctx.lineWidth = 1; for (let k = 1; k < 7; k++) { const v = k / 7, a = P3(lerp(Hs.cx, ex, v), lerp(rY, ey, v), z0), b = P3(lerp(Hs.cx, ex, v), lerp(rY, ey, v), z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
        else { ctx.strokeStyle = 'rgba(50,34,24,.5)'; ctx.lineWidth = Math.max(1, 5 * PS(z0)); for (let k = 0; k < 9; k++) { const zz = lerp(z0, z1, (k + .5) / 9), a = P3(Hs.cx, rY, zz), b = P3(ex, ey, zz); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
      /* el canto del hastial (la tabla de remate) y su sombra sobre la pared */
      const a = P3(Hs.cx, rY, z0), b = P3(ex, ey, z0); ctx.strokeStyle = isNew ? 'rgb(250,240,226)' : 'rgb(110,80,60)'; ctx.lineWidth = Math.max(1, 12 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,250,240,.25)'; ctx.lineWidth = Math.max(.6, 2 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 5 * PS(z0)); ctx.lineTo(b[0], b[1] - 5 * PS(z0)); ctx.stroke(); }
    /* la cumbrera: la hilada de cobijas que remata el tejado */
    if (ur >= 1) { const a = P3(Hs.cx, rY - 2, z0), b = P3(Hs.cx, rY - 2, z1); ctx.strokeStyle = cssc(shc(col, -.3)); ctx.lineWidth = Math.max(1, 9 * PS(z0)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; }
    /* la chimenea: ladrillo con su remate, y el humo con cuerpo */
    if (ur >= 1) { const CB = { x0: 760 + dx, x1: 830 + dx, y0: -640 + dy, y1: -460 + dy, z0: 1380, z1: 1440 }, BT = floatMode ? null : ORX.brick;   /* (arrastrada, las caras laterales irían por vplaneSW, que no gira con la casa) */
      box3(CB, BT ? { front: BT, right: [150, 96, 72], left: [160, 104, 76], top: [70, 56, 50] } : { front: [170, 110, 80], top: [120, 80, 60], right: [140, 90, 66], left: [150, 98, 70] });
      if (BT) MUL(Q([[760, -640, 1380], [830, -640, 1380], [830, -460, 1380], [760, -460, 1380]]), 'rgba(170,150,160,.5)');   // la cara de delante, a la sombra del sol de poniente
      box3({ x0: CB.x0 - 6, x1: CB.x1 + 6, y0: CB.y0 - 9, y1: CB.y0, z0: CB.z0 - 6, z1: CB.z1 + 6 }, { front: [96, 84, 76], left: [80, 70, 64], right: [80, 70, 64], top: [52, 46, 44] });
      if (o.smoke) oriSmoke(t, 795 + dx, -652 + dy, 1410, o.smoke, wind); }
  }]);
  /* el porche: su tejadillo (teja por arriba, tablazón y viguetas por abajo), postes, barandilla, escalera y los farolillos del alero */
  if (uw >= 1) {
    tops.push([Hs.z0 - 2, () => { const zf = ORI.PORCH.z0 - 6, A = [Hs.x0 - 10, -380, Hs.z0], B = [Hs.x1 + 10, -380, Hs.z0], C = [Hs.x1 + 10, -334, zf], Dd = [Hs.x0 - 10, -334, zf], F = Q([A, B, C, Dd]); if (!F) return;
      const above = (CAM.y - dy) < lerp(-334, -380, (CAM.z - zf) / (Hs.z0 - zf)), TT = ORX.tiles ? ORX.tiles[isNew ? 1 : 0] : null;
      if (above && TT) { quad3T(TT, W(...A), W(...B), W(...C), W(...Dd), { nu: 4, nv: 1, v0: .55, v1: 1 }); MUL(F, 'rgba(255,250,240,1)'); }
      else { ctx.fillStyle = isNew ? 'rgb(206,170,120)' : 'rgb(120,92,66)'; ctx.fill(F); ctx.strokeStyle = 'rgba(60,40,30,.45)'; ctx.lineWidth = Math.max(1, 4 * PS(zf)); for (let x = Hs.x0 + 30; x < Hs.x1; x += 76) { const a = P3(x, -380, Hs.z0), b = P3(x, -334, zf); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
      const fa = Q([[Hs.x0 - 10, -336, zf], [Hs.x1 + 10, -336, zf], [Hs.x1 + 10, -320, zf], [Hs.x0 - 10, -320, zf]]); if (fa) { ctx.fillStyle = isNew ? 'rgb(250,244,230)' : 'rgb(176,156,126)'; ctx.fill(fa); ctx.fillStyle = 'rgba(40,30,24,.3)'; const fb = Q([[Hs.x0 - 10, -323, zf], [Hs.x1 + 10, -323, zf], [Hs.x1 + 10, -320, zf], [Hs.x0 - 10, -320, zf]]); if (fb) ctx.fill(fb); } }]);   // el tablero del frente (fascia)
    tops.push([ORI.PORCH.z0 - 4, () => { const z = ORI.PORCH.z0 + 4, s = PS(z), pc = isNew ? [250, 244, 230] : [130, 100, 72], rl = isNew ? [250, 244, 230] : [140, 108, 78];
      /* la sombra de la barandilla y de los postes sobre la tarima */
      if (!floatMode) { const Sb = Q([[ORI.STEPS.x1, fl, z], [Hs.x1, fl, z], [Hs.x1, fl, z + 26], [ORI.STEPS.x1, fl, z + 26]]); if (Sb) { const a = P3(Hs.cx, fl, z), b = P3(Hs.cx, fl, z + 26), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, 'rgba(40,30,40,.4)'); g.addColorStop(1, 'rgba(40,30,40,0)'); MUL(Sb, g); } }
      for (const x of [Hs.x0, Hs.cx - 120, Hs.cx + 120, Hs.x1]) { oriVara(W(x, fl, z), W(x, -334, z), 5, pc, { shine: .6 }); if (!floatMode) sombraContacto(x - 6, x + 6, z - 6, z + 6, { y: fl, r: 8, a: .35, round: true, n: 2 }); }
      oriVara(W(ORI.STEPS.x1, fl - 45, z), W(Hs.x1, fl - 45, z), 2.8, rl); oriVara(W(ORI.STEPS.x1, fl - 5, z), W(Hs.x1, fl - 5, z), 1.8, shc(rl, -.1));
      for (let x = ORI.STEPS.x1 + 30; x < Hs.x1; x += 40) oriVara(W(x, fl - 5, z), W(x, fl - 45, z), 1.4, rl);
      /* los farolillos del alero */
      const L = o.lanterns; if (L) for (let i = 0; i < 7; i++) { const x = Hs.x0 + 30 + i * 90, sw = Math.sin(t * (1.2 + wind * 3) + i) * (.15 + wind * .8); oriLantern(x + dx, -318 + dy, ORI.PORCH.z0 - 2, ORI_LCOL[i % 6], i < (L.n ?? 7) ? (L.k ?? 1) : 0, sw, !floatMode); }
      if (o.bunting && isNew) { const P = oriSag([Hs.x0 - 10, -372, ORI.PORCH.z0 - 4], [Hs.x1 + 10, -372, ORI.PORCH.z0 - 4], 26, 12); for (let i = 0; i < 12; i++) { const a = P3(...P[i]), b = P3(...P[i + 1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 16 * s]; ctx.fillStyle = cssc(ORI_LCOL[i % 6]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(m[0], m[1]); ctx.closePath(); ctx.fill(); } }
      drawStilts(z => z < Hs.z0 - 1); }]);
    if (!floatMode) tops.push([ORI.STEPS.z0 - 2, () => { const S = ORI.STEPS; sombraContacto(S.x0, S.x1, S.z0, S.z1, { y: 0, r: 18, a: .42 });
      for (let k = 0; k < 3; k++) { const B = { x0: S.x0, x1: S.x1, y0: -40 * (k + 1), y1: -40 * k, z0: S.z0 + k * 27, z1: S.z1 }; box3(B, { front: isNew ? [214, 170, 120] : [118, 88, 62], top: isNew ? [236, 196, 146] : [150, 114, 80], left: [96, 72, 52], right: [96, 72, 52] });
        /* la huella: el canto que recibe luz y la sombra del peldaño de arriba */
        const e = poly3([[B.x0, B.y0, B.z0], [B.x1, B.y0, B.z0], [B.x1, B.y0 + 3, B.z0], [B.x0, B.y0 + 3, B.z0]]); if (e) { ctx.fillStyle = 'rgba(255,240,220,.25)'; ctx.fill(e); }
        if (k < 2) MUL(poly3([[B.x0, B.y0, B.z0 + 27], [B.x1, B.y0, B.z0 + 27], [B.x1, B.y0, B.z0 + 27 + 14], [B.x0, B.y0, B.z0 + 27 + 14]]), 'rgba(60,50,60,.4)'); } }]);
  }
  if (floatMode) { const c = P3(Hs.cx, -250, Hs.z0); put(Hs.z0 + (hp.dz ?? 0), () => { ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(roll); ctx.translate(-c[0], -c[1]); for (const [, f] of tops.sort((a, b) => b[0] - a[0])) { f(); T0(); ctx.translate(c[0], c[1]); ctx.rotate(roll); ctx.translate(-c[0], -c[1]); ctx.globalAlpha = 1; } ctx.restore(); }); }
  else for (const [z, f] of tops) put(z, f);
}
/* ---------- el agua del río (y la crecida sobre el prado) ---------- */
function oriWater(t, o, L, wl) {
  const fl = clamp(o.flood ?? 0), X0 = CAM.x - 9000, X1 = CAM.x + 9000, P = poly3([[X0, wl, ORI.FAR], [X1, wl, ORI.FAR], [X1, wl, ORI.BANK - 10], [X0, wl, ORI.BANK - 10]]); if (!P) return;
  const col0 = mixc(mixc(L.bot, [70, 120, 130], .45), [130, 104, 70], fl), col1 = mixc(mixc(L.top, [40, 80, 96], .5), [104, 82, 56], fl);
  ctx.save(); ctx.clip(P); const a = PJ(0, wl, ORI.FAR)[1], b = PJ(0, wl, ORI.BANK)[1], gr = ctx.createLinearGradient(0, a, 0, b); gr.addColorStop(0, cssc(col0)); gr.addColorStop(1, cssc(col1)); ctx.fillStyle = gr; ctx.fillRect(-SW, a - 10, SW * 2, b - a + 40);
  /* reflejos de la otra orilla: el molino y los chopos, temblando */
  if (fl < .6) { ctx.globalAlpha = .3 * (1 - fl); billMirror(ORX.mill, ORI.MILL.x, ORI.MILL.z, .35 * (1 - fl), { y: wl }); for (let i = 0; i < 9; i++) billMirror(ORX.poplar[i % 2], -3000 + i * 800, 3200 + (i % 3) * 120, .25, { y: wl }); ctx.globalAlpha = 1; }
  /* la corriente: rayas claras que bajan hacia la derecha (más rápidas con la crecida) */
  const v = 60 + fl * 420; ctx.strokeStyle = cssc(mixc([240, 248, 255], [250, 236, 206], fl), .35 + fl * .4);
  for (let i = 0; i < 70; i++) { const z = ORI.BANK + 20 + hsh(i, 1) * (ORI.FAR - ORI.BANK - 40), Lx = 6000, x = X0 + 3000 + ((hsh(i, 2) * Lx + t * v * (.6 + hsh(i, 3) * .8)) % Lx), p = PJ(x, wl, z), q = PJ(x + 60 + hsh(i, 4) * 120, wl, z);
    ctx.lineWidth = Math.max(.6, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  if (fl > .2) for (let i = 0; i < 26; i++) { const z = ORI.BANK + 40 + hsh(i, 91) * (ORI.FAR - ORI.BANK - 80), x = X0 + 3000 + ((hsh(i, 92) * 7000 + t * v * 1.1) % 7000), s = PS(z); ctx.strokeStyle = `rgba(255,252,240,${.7 * fl})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath();
    for (let k = 0; k <= 8; k++) { const p = PJ(x + k * 30, wl - Math.sin(k / 8 * PI) * 14, z); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
  /* hojas que bajan; con la crecida, ramas y tablas */
  for (let i = 0; i < 14; i++) { const z = ORI.BANK + 60 + hsh(i, 11) * 800, x = X0 + 4000 + ((hsh(i, 12) * 9000 + t * v * .7) % 9000), p = PJ(x, wl, z), s = PS(z);
    if (o.debris && i % 2) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t + i) * .3); ctx.fillStyle = i % 4 === 1 ? 'rgb(150,110,70)' : 'rgb(96,74,52)'; ctx.fillRect(-60 * s, -5 * s, 120 * s, 10 * s); ctx.restore(); }
    else { ctx.fillStyle = cssc(pick3(() => hsh(i, 13), [[220, 160, 60], [190, 110, 50], [150, 170, 80]])); ctx.beginPath(); ctx.ellipse(p[0], p[1], 8 * s, 3.4 * s, Math.sin(t + i), 0, TAU); ctx.fill(); } }
  /* peces que saltan (cada uno con su periodo) */
  if (o.fish) for (let i = 0; i < 3; i++) { const per = 5 + i * 1.7, ph = ((t + i * 2.3) % per), x = -400 + i * 900 + Math.floor((t + i * 2.3) / per) * 137 % 600, z = 1650 + i * 180; if (ph > 1.2) continue;
    const u = ph / .7; if (u <= 1) { const p = PJ(x + u * 80, wl - Math.sin(u * PI) * 50, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((u - .5) * 2); ctx.fillStyle = 'rgb(200,210,214)'; ctx.beginPath(); ctx.ellipse(0, 0, 14 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-12 * s, 0); ctx.lineTo(-22 * s, -6 * s); ctx.lineTo(-22 * s, 6 * s); ctx.fill(); ctx.restore(); }
    const ra = ph - .1; if (ra > 0) for (const xx of [x, x + 80]) { const c = PJ(xx, wl, z), r = (10 + ra * 60) * PS(z); ctx.strokeStyle = `rgba(255,255,255,${.5 * (1 - ra / 1.1)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .25, 0, 0, TAU); ctx.stroke(); } }
  ctx.restore();
  /* el canto de tierra de la otra orilla: barro con raíces y piedras, por tramos (de lejos, el relleno de antes) */
  if (ORX.bankTex && PS(ORI.FAR) * 60 * U > 6) for (let k = Math.floor((CAM.x - 9000) / 1400); k * 1400 < CAM.x + 9000; k++) vplane(ORX.bankTex, [k * 1400, ORI.FAR], [k * 1400 + 1400, ORI.FAR], -2, wl + 30);
  else { const F = poly3([[X0, -2, ORI.FAR], [X1, -2, ORI.FAR], [X1, wl + 30, ORI.FAR], [X0, wl + 30, ORI.FAR]]); if (F) { ctx.fillStyle = 'rgb(110,88,64)'; ctx.fill(F); } }
  /* el reflejo del canto en el agua, temblando */
  { const F = poly3([[X0, wl, ORI.FAR - 2], [X1, wl, ORI.FAR - 2], [X1, wl, ORI.FAR - 60], [X0, wl, ORI.FAR - 60]]); if (F) { const a = PJ(0, wl, ORI.FAR - 2)[1], b = PJ(0, wl, ORI.FAR - 60)[1], g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, 'rgba(84,70,54,.5)'); g.addColorStop(1, 'rgba(84,70,54,0)'); ctx.fillStyle = g; ctx.fill(F); } }
}
/* la lluvia (px, inclinada con el viento) y sus salpicaduras en el prado y en el río */
function oriRain(t, k, wind) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; const sl = .15 + wind * .5;
  for (const [n, sp, len, a, w] of [[120, 1000, 26, .2, .9], [80, 1400, 40, .28, 1.2], [30, 2000, 70, .34, 1.7]]) { ctx.strokeStyle = `rgba(200,212,236,${a * k})`; ctx.lineWidth = w * U * 1.3; ctx.beginPath();
    for (let i = 0; i < n * k; i++) { const x = (hsh(i, sp) * (W + 300) + t * sp * sl * U) % (W + 300) - 150, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 100)) - 50; ctx.moveTo(x, y); ctx.lineTo(x - len * sl * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
  ctx.strokeStyle = `rgba(230,236,250,${.5 * k})`; ctx.lineWidth = 1;
  for (let i = 0; i < 60 * k; i++) { const per = .5 + hsh(i, 3) * .4, ph = ((t + hsh(i, 4) * per) % per) / per, z = 300 + hsh(i, 5) * 2000, x = CAM.x + (hsh(i, 6) - .5) * 2 * (SW / 2) / PS(z), c = PJ(x, z > ORI.BANK ? ORI.WL : 0, z), r = (4 + ph * 14) * PS(z);
    ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(c[0], c[1], r, r * .3, 0, 0, TAU); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
/* el relámpago: un rayo quebrado en el cielo y el destello de toda la pantalla */
function oriFlash(t, k, seed) {
  if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (k > .4) { const x0 = W * (.2 + hsh(seed, 1) * .6); ctx.strokeStyle = `rgba(240,240,255,${k})`; ctx.lineWidth = 3 * U; ctx.shadowColor = 'rgba(200,210,255,.9)'; ctx.shadowBlur = 20 * U; ctx.beginPath(); ctx.moveTo(x0, 0); let x = x0, y = 0; for (let i = 0; i < 9; i++) { x += (hsh(seed, i + 2) - .5) * 80 * U; y += H * .045; ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(200,210,240,${.55 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
}
/* ---------- la Ribera entera ---------- */
function drawRibera(t, o = {}) {
  lightsBegin(); T0(); ORX.emit = [];
  const h = o.hour ?? 12, storm = clamp(o.storm ?? 0), wind = o.wind ?? storm, L = oriLight(h, storm), fl = clamp(o.flood ?? 0), wl = lerp(ORI.WL, -25, sm(fl)), hz = PJ(0, 0, 1e6)[1];
  /* el cielo, el sol o la luna, las estrellas, las nubes */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = toPx([0, hz])[1], sk = ctx.createLinearGradient(0, 0, 0, top); sk.addColorStop(0, cssc(L.top)); sk.addColorStop(1, cssc(L.bot)); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, Math.max(1, top + 4));
  if (L.night > .4) for (let i = 0; i < 120; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * top * .9; ctx.fillStyle = `rgba(255,255,240,${(L.night - .4) * (.4 + .6 * Math.abs(Math.sin(t * .8 + i))) * (1 - storm)})`; ctx.fillRect(x, y, 1.6 * U, 1.6 * U); }
  ctx.restore(); T0();
  if (h > 5.8 && h < 19.6) { const u = (h - 6) / 13, sp = PJ(CAM.x * .1 + lerp(-9000, 9000, u), -9000 - Math.sin(u * PI) * 16000, 60000), R = 70, g = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], R * 4);
    g.addColorStop(0, cssc(mixc([255, 252, 230], [255, 200, 140], 1 - Math.sin(u * PI)), .9 * (1 - storm))); g.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = g; ctx.fillRect(sp[0] - R * 4, sp[1] - R * 4, R * 8, R * 8); }
  else if (L.night > .5 && storm < .5) { const mp = PJ(CAM.x * .1 + 3000, -26000, 60000); ctx.fillStyle = 'rgba(240,240,226,.95)'; ctx.beginPath(); ctx.arc(mp[0], mp[1], 26, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(L.top); ctx.beginPath(); ctx.arc(mp[0] + 10, mp[1] - 6, 22, 0, TAU); ctx.fill();
    /* el reguero de la luna en el río: destellos que se mecen */
    if (fl < .6) ORX.emit.push(() => { const k = (L.night - .5) * 2 * (1 - storm * 2); for (let i = 0; i < 16; i++) { const z = lerp(ORI.FAR - 20, ORI.BANK + 60, i / 15), s = PS(z), y = PJ(0, wl, z)[1], w = (30 + i * 12) * s * (.45 + .55 * Math.abs(Math.sin(t * 1.6 + i * 2.1))); ctx.fillStyle = `rgba(236,240,230,${.32 * k * (1 - i / 22)})`; ctx.fillRect(mp[0] - w / 2 + Math.sin(t * .8 + i) * 6 * s, y, w, Math.max(.8, 2.2 * s)); } }); }
  if (storm > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, toPx([0, hz])[1]); g.addColorStop(0, `rgba(40,42,56,${.85 * storm})`); g.addColorStop(1, `rgba(80,84,100,${.3 * storm})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, toPx([0, hz])[1] + 2); ctx.restore(); T0(); }
  for (let i = 0; i < 7; i++) { const z = 30000 + i * 5000, x = ((hsh(i, 1) * 70000 + t * (50 + wind * 900)) % 70000) - 35000 + CAM.x * .6, y = -16000 - hsh(i, 2) * 9000 - i * 900;
    if (storm < .98) { ctx.globalAlpha = .9 * (1 - storm); bill(ORX.clouds[i % 3], x, y, z, { k: 14 }); }
    if (storm > .02) { ctx.globalAlpha = storm; bill(ORX.cloudsDark[i % 3], x, y + 3000, z, { k: 18 }); } ctx.globalAlpha = 1; }
  /* el fondo: colinas con Almagre, campos y la otra orilla (la calima tapa la franja entre el final del campo y el horizonte, y las colinas se repiten a los lados) */
  { const Hz = poly3([[CAM.x - 90000, -.6, ORI.FAR + 2], [CAM.x + 90000, -.6, ORI.FAR + 2], [CAM.x + 90000, -.6, 2e6], [CAM.x - 90000, -.6, 2e6]]); if (Hz) { const a = PJ(0, 0, ORI.FAR)[1], b = PJ(0, 0, 2e6)[1], g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, cssc([112, 150, 76])); g.addColorStop(.5, cssc(mixc([118, 156, 78], L.bot, .3))); g.addColorStop(1, cssc(mixc(L.bot, [150, 170, 190], .55))); ctx.fillStyle = g; ctx.fill(Hz); } }   // la base opaca de toda la otra orilla: así los campos no se pintan sobre negro ni queda una rendija bajo las colinas
  bill(ORX.hills, 0, 0, 16000, { k: 1.4 }); for (const hx of [-25200, 25200]) bill(ORX.hills, hx, 0, 16000, { k: 1.4 });
  for (let k = Math.floor((CAM.x - 9000) / 1600); k * 1600 < CAM.x + 9000; k++) hplane(ORX.grassFar, k * 1600, k * 1600 + 1600, ORI.FAR, 16000, 0);
  for (let i = 0; i < 8; i++) { const z0 = 4200 + i * 600, P = poly3([[CAM.x - 12000, -.5, z0 + 560], [CAM.x + 12000, -.5, z0 + 560], [CAM.x + 12000, -.5, z0], [CAM.x - 12000, -.5, z0]]); if (P) { ctx.fillStyle = cssc([[196, 180, 110], [140, 170, 90], [210, 196, 130], [120, 156, 84]][i % 4], .55); ctx.fill(P); } }
  for (let i = 0; i < 14; i++) { const x = -5200 + i * 760 + hsh(i, 5) * 200, z = 3100 + (i % 3) * 170; put(z, () => oriSway(ORX.poplar[i % 2], x, z, wind * .6, t + i)); }
  put(ORI.MILL.z, () => { bill(ORX.mill, ORI.MILL.x, 0, ORI.MILL.z); if (L.night > .5) { const p = PJ(ORI.MILL.x - 160, -470, ORI.MILL.z - 2); ORX.emit.push(() => { ctx.fillStyle = 'rgba(255,214,140,.85)'; ctx.fillRect(p[0], p[1], 80 * PS(ORI.MILL.z), 90 * PS(ORI.MILL.z)); }); LGT(p[0], p[1], 200 * PS(ORI.MILL.z), '255,200,130', .5); } });
  put(ORI.MILL.wheel.z, () => { const Wh = ORI.MILL.wheel, c = PJ(Wh.x, wl - Wh.r + 40, Wh.z), s = PS(Wh.z), R = Wh.r * s, a = t * (.6 + fl * 2.4); ctx.strokeStyle = 'rgb(96,70,50)'; ctx.lineWidth = Math.max(1, 10 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(c[0], c[1], R * .25, 0, TAU); ctx.stroke();
    for (let k = 0; k < 12; k++) { const an = a + k * TAU / 12; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(an) * R * .25, c[1] + Math.sin(an) * R * .25); ctx.lineTo(c[0] + Math.cos(an) * R, c[1] + Math.sin(an) * R); ctx.stroke(); ctx.fillStyle = 'rgb(120,90,62)'; ctx.save(); ctx.translate(c[0] + Math.cos(an) * R, c[1] + Math.sin(an) * R); ctx.rotate(an); ctx.fillRect(-4 * s, -18 * s, 34 * s, 36 * s); ctx.restore(); }
    const wy = PJ(Wh.x, wl, Wh.z)[1]; ctx.fillStyle = 'rgba(240,248,255,.6)'; for (let k = 0; k < 8; k++) { const ph = (t * 1.6 + k / 8) % 1; ctx.beginPath(); ctx.arc(c[0] - R + ph * R * 2, wy - Math.sin(ph * PI) * 10 * s, 5 * s * (1 - ph), 0, TAU); ctx.fill(); } });
  /* el río */
  oriWater(t, o, L, wl);
  /* el prado de acá, la orilla de barro y el sendero de tierra (grava gastada recortada al camino), con matas de hierba en sus bordes */
  for (let k = Math.floor((CAM.x - 7000) / 1400); k * 1400 < CAM.x + 7000; k++) { hplane(ORX.grass, k * 1400, k * 1400 + 1400, 150, ORI.BANK, 0); if (CAM.z + 12 < 150) hplane(ORX.grass, k * 1400, k * 1400 + 1400, 150 - (ORI.BANK - 150), 156, 0); }
  oriShore(t, wl, fl);
  { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20, x = lerp(-1770, 380, u), z = lerp(1250, 900, u) - Math.sin(u * PI) * 160; pts.push([x, z]); }
    const Lp = pts.map(([x, z]) => [x - 55, -.4, z]), Rp = pts.map(([x, z]) => [x + 55, -.4, z + 30]).reverse(), P = poly3(Lp.concat(Rp));
    if (P) { if (ORX.path) { ctx.save(); ctx.clip(P); hplane(ORX.path, -1900, 500, 850, 1300, -.4); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = 'rgba(90,76,56,.3)'; ctx.lineWidth = Math.max(1, 10 * PS(1000)); ctx.stroke(P); ctx.restore(); } else { ctx.fillStyle = 'rgba(176,150,110,.85)'; ctx.fill(P); } }
    if (fl < .3) for (let i = 0; i < 12; i++) { const [x, z] = pts[Math.floor(i * 20 / 12) + 1], sd = i % 2 ? 1 : -1, zz = z + 15 + sd * 70; put(zz, () => hierbaViento(t, x - 50, x + 50, zz, { n: 2, h: 20, dz: 20, seed: 20 + i })); } }
  put(262, () => hierbaViento(t, CAM.x - 2600, CAM.x + 2600, 262, { n: 44, h: 18, dz: 44, seed: 31 }));
  if (fl < .3) put(ORI.BANK - 54, () => hierbaViento(t, CAM.x - 3600, CAM.x + 3600, ORI.BANK - 54, { n: 54, h: 24, dz: 30, seed: 32, cols: [[86, 128, 54], [110, 150, 62], [70, 110, 46], [140, 166, 76]] }));
  /* la orilla: juncos, piedras y flores del prado */
  for (let i = 0; i < 18; i++) { const x = -3400 + i * 420 + hsh(i, 21) * 160; if (x > 260 && x < 960) continue; if (x > -1960 && x < -1580) continue; const z = ORI.BANK - 20 - hsh(i, 22) * 40; put(z, () => oriSway(ORX.reeds[i % 2], x, z, wind * .8, t * 1.3 + i, { y: Math.min(0, wl) })); }
  for (let i = 0; i < 9; i++) { const x = -3000 + i * 700 + hsh(i, 23) * 300, z = 2400 + hsh(i, 24) * 120; put(z, () => oriSway(ORX.reeds[i % 2], x, z, wind * .8, t * 1.3 + i, { k: .9 })); }
  for (let i = 0; i < 70; i++) { const x = -3500 + hsh(i, 31) * 7000, z = 250 + hsh(i, 32) * 1050; if (fl > .3 && z > lerp(ORI.BANK, 700, fl)) continue; put(z, () => { const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = ['rgb(250,240,240)', 'rgb(250,214,80)', 'rgb(236,130,170)', 'rgb(170,150,236)'][i % 4]; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * 3 * s, p[1] - 8 * s + Math.sin(a) * 3 * s, 2.4 * s, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(250,220,90)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 8 * s, 1.8 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,120,60)'; ctx.lineWidth = Math.max(.5, s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] - 6 * s); ctx.stroke(); }); }
  /* la crecida sobre el prado: una lámina de agua que avanza (va a la lista en la orilla: lo que está encima se ve) */
  if (fl > .02) put(ORI.BANK + 1, () => { const zf = lerp(ORI.BANK, 560, sm(fl)), X0 = CAM.x - 6000, X1 = CAM.x + 6000, pts = []; for (let x = X0; x <= X1; x += 200) pts.push([x, Math.min(-1, wl), zf + Math.sin(x * .004 + t * 1.5) * 30]); const P = poly3(pts.concat([[X1, Math.min(-1, wl), ORI.BANK + 10], [X0, Math.min(-1, wl), ORI.BANK + 10]]));
    if (P) { ctx.fillStyle = cssc(mixc([150, 126, 90], L.bot, .25), .9); ctx.fill(P); ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(250,244,226,.75)';
      for (let i = 0; i < 40; i++) { const z = lerp(zf, ORI.BANK, hsh(i, 81)), x = X0 + 2000 + ((hsh(i, 82) * 8000 + t * 380) % 8000), p = PJ(x, Math.min(-1, wl), z), q = PJ(x + 140, Math.min(-1, wl), z); ctx.lineWidth = Math.max(.6, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore();
      ctx.strokeStyle = 'rgba(250,246,236,.85)'; ctx.lineWidth = 2.2; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); } });
  /* el barro y los restos después */
  /* charcos en el barro (tras la tormenta): reflejan el cielo de la hora, el sauce y a quien pase (o.refl) */
  if ((o.mud ?? 0) > .05) for (const [x, z, w] of [[-1300, 700, 170], [-420, 760, 140], [300, 690, 200], [1250, 740, 160], [-880, 1010, 140], [2560, 1250, 150]]) put(z + 30, () => charcoPx(t, [x, z, w * o.mud, w * .3 * o.mud], { sky: [L.top, L.bot], mirror: () => { if (ORX.willow) billMirror(ORX.willow, ORI.WILLOW.x, ORI.WILLOW.z, .45); }, refl: o.refl, rain: o.rain ?? 0, glint: .35, wet: .4 }));
  if ((o.mud ?? 0) > .01) for (let i = 0; i < 26; i++) { const x = -1800 + hsh(i, 41) * 3600, z = 650 + hsh(i, 42) * 650; put(z, () => { const p = PJ(x, -.5, z), s = PS(z); ctx.fillStyle = `rgba(96,76,54,${.75 * o.mud})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (80 + hsh(i, 43) * 160) * s, (14 + hsh(i, 44) * 20) * s, 0, 0, TAU); ctx.fill();
    if (i % 3 === 0) { ctx.fillStyle = `rgba(150,170,180,${.6 * o.mud})`; ctx.beginPath(); ctx.ellipse(p[0] + 20 * s, p[1], 50 * s, 8 * s, 0, 0, TAU); ctx.fill(); } if (i % 4 === 1) { ctx.save(); ctx.translate(p[0], p[1] - 4 * s); ctx.rotate((hsh(i, 45) - .5) * .8); ctx.fillStyle = `rgba(110,80,56,${o.mud})`; ctx.fillRect(-50 * s, -4 * s, 100 * s, 8 * s); ctx.restore(); } }); }
  /* el sauce (con casitas de pájaro colgadas y la guirnalda de farolillos), el huerto, el banco, el horno, el tendedero */
  put(ORI.WILLOW.z, () => { if (fl < .5) sombraContacto(ORI.WILLOW.x - 380, ORI.WILLOW.x + 380, ORI.WILLOW.z - 140, ORI.WILLOW.z + 140, { y: 0, round: true, r: 120, a: .3 * (1 - L.night * .5), n: 2 }); oriSway(ORX.willow, ORI.WILLOW.x, ORI.WILLOW.z, wind, t);
    for (let i = 0; i < (o.hung ?? 0); i++) { const x = ORI.WILLOW.x - 240 + i * 110, y = -300 - (i % 2) * 60, z = ORI.WILLOW.z - 80, p = PJ(x, y - 50, z), q = PJ(x, y - 120, z); ctx.strokeStyle = 'rgba(60,50,40,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); oriBirdhouse(x, y, z, i + 2, .9); } });
  if (o.lanterns && o.lanterns.garland && (o.house ?? 'ok') !== 'gone' && !o.hpos) put(ORI.PORCH.z0 + 60, () => { const P = oriSag([300, -330, ORI.PORCH.z0], [-640, -420, ORI.WILLOW.z - 70], 60, 7); ctx.strokeStyle = 'rgba(40,34,30,.7)'; ctx.lineWidth = Math.max(1, PS(1000)); ctx.beginPath(); P.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    for (let i = 1; i < 7; i++) oriLantern(P[i][0], P[i][1] + 24, P[i][2], ORI_LCOL[(i + 3) % 6], i + 7 <= (o.lanterns.n ?? 13) ? (o.lanterns.k ?? 1) : 0, Math.sin(t * (1.2 + wind * 3) + i) * (.15 + wind * .8)); });
  ORI.PLUMS.forEach(([x, z], i) => put(z, () => { const sh = o.shake && Math.abs(o.shake[0] - x) < 10 ? o.shake[2] : 0; sombraContacto(x - 190, x + 190, z - 70, z + 70, { y: 0, round: true, r: 80, a: .3 * (1 - L.night * .5), n: 2 }); oriSway(ORX.plum[i], x, z, wind * .5 + sh, t * (sh ? 9 : 1)); if ((o.plums ?? 1) > .01) oriSway(ORX.plum[i].fruit, x, z, wind * .5 + sh, t * (sh ? 9 : 1), { a: o.plums ?? 1 }); }));
  put(ORI.BENCH.z, () => { const B = ORI.BENCH, pata = (dxx, dz, c) => oriVara([B.x + dxx, -74, B.z + dz], [B.x + dxx, 0, B.z + dz], 4, c, { shine: .4 });
    sombraContacto(B.x - 130, B.x + 130, B.z - 40, B.z + 40, { y: 0, r: 26, a: .4 });
    for (const dxx of [-115, 115]) pata(dxx, 36, [92, 66, 46]);   // las patas de atrás, antes que el tablero (que las tapa por arriba)
    box3({ x0: B.x - 130, x1: B.x + 130, y0: -86, y1: -74, z0: B.z - 40, z1: B.z + 40 }, { front: [150, 110, 76], top: ORX.deck || [186, 146, 104], left: [130, 96, 66], right: [130, 96, 66] });
    { const tr = poly3([[B.x - 130, -86, B.z - 40], [B.x + 130, -86, B.z - 40], [B.x + 130, -83, B.z - 40], [B.x - 130, -83, B.z - 40]]); if (tr) { ctx.fillStyle = 'rgba(255,240,220,.3)'; ctx.fill(tr); } }   // el canto que recibe luz
    for (const dxx of [-115, 115]) pata(dxx, -36, [110, 80, 56]);
    /* las herramientas de Tito: el serrucho colgado del tablero y el bote de clavos */
    { const s = PS(B.z - 42), a = PJ(B.x - 60, -74, B.z - 42), b = PJ(B.x - 40, -20, B.z - 42); ctx.fillStyle = 'rgb(200,204,210)'; ctx.beginPath(); ctx.moveTo(a[0] - 3 * s, a[1]); ctx.lineTo(a[0] + 9 * s, a[1]); ctx.lineTo(b[0] + 4 * s, b[1]); ctx.lineTo(b[0] - 1 * s, b[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(120,80,50)'; ctx.fillRect(a[0] - 4 * s, a[1] - 12 * s, 11 * s, 13 * s);
      const j = PJ(B.x + 96, -86, B.z + 10); ctx.fillStyle = 'rgb(176,180,186)'; ctx.fillRect(j[0] - 7 * s, j[1] - 14 * s, 14 * s, 14 * s); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(j[0] - 5 * s, j[1] - 12 * s, 2 * s, 10 * s); ctx.fillStyle = 'rgb(80,80,84)'; ctx.fillRect(j[0] - 6 * s, j[1] - 15 * s, 12 * s, 2 * s); }
    for (let i = 0; i < (o.birdhouses ?? 0); i++) oriBirdhouse(B.x - 100 + (i % 6) * 40, -86, B.z - 10 + Math.floor(i / 6) * 25, i, .8);
    for (let i = 0; i < 16; i++) { const p = PJ(B.x + (hsh(i, 51) - .5) * 300, -.5, B.z - 60 + hsh(i, 52) * 120), s = PS(B.z); ctx.fillStyle = 'rgba(236,206,150,.8)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, 2 * s, hsh(i, 53) * 3, 0, TAU); ctx.fill(); } });
  if (ORX.logs) put(ORI.OVEN.z + 70, () => { sombraContacto(ORI.OVEN.x + 130, ORI.OVEN.x + 270, ORI.OVEN.z + 50, ORI.OVEN.z + 90, { y: 0, r: 16, a: .4 }); bill(ORX.logs, ORI.OVEN.x + 200, 0, ORI.OVEN.z + 70); });
  put(ORI.OVEN.z, () => { sombraContacto(ORI.OVEN.x - 170, ORI.OVEN.x + 170, ORI.OVEN.z - 60, ORI.OVEN.z + 60, { y: 0, r: 40, a: .42, round: true, n: 2 }); bill(ORX.oven, ORI.OVEN.x, 0, ORI.OVEN.z); const k = o.oven ?? 0; if (k > .02) { const p = PJ(ORI.OVEN.x, -110, ORI.OVEN.z - 2), s = PS(ORI.OVEN.z); const fire = () => { const g = ctx.createRadialGradient(p[0], p[1] + 20 * s, 0, p[0], p[1] + 20 * s, 60 * s); g.addColorStop(0, `rgba(255,230,140,${k})`); g.addColorStop(.6, `rgba(255,120,40,${.8 * k})`); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 30 * s, 52 * s, 56 * s, 0, PI, TAU); ctx.fill(); }; fire(); ORX.emit.push(fire); LGT(p[0], p[1], 260 * s, '255,150,60', .6 * k); oriSmoke(t, ORI.OVEN.x + 90, -250, ORI.OVEN.z, k * .8, wind); } });
  if ((o.house ?? 'ok') !== 'gone' && !o.hpos && (o.house !== 'build' || (o.build ?? 0) > .98)) put(ORI.LINE.b[2], () => { const A = ORI.LINE.a, B = ORI.LINE.b; sombraContacto(B[0] - 6, B[0] + 6, B[2] - 6, B[2] + 6, { y: 0, r: 10, a: .4, round: true, n: 2 }); oriVara([B[0], 0, B[2]], [B[0], B[1] - 20, B[2]], 4.5, [110, 84, 60]);
    const P = oriSag(A, B, 40, 14); ctx.strokeStyle = 'rgba(230,226,214,.9)'; ctx.lineWidth = 1; ctx.beginPath(); P.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    const n = o.scarves ?? 0, SC = [[214, 56, 60], [80, 130, 220], [250, 200, 70], [90, 170, 110], [236, 120, 170], [150, 110, 210]];
    for (let i = 0; i < n; i++) { const q = P[2 + i * 2], s = PS(q[2]), c = SC[i % 6], wv = Math.sin(t * (2 + wind * 6) + i) * (8 + wind * 30), top = PJ(...q), bot = PJ(q[0] + wv + wind * 30, q[1] + 80, q[2]);
      ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(top[0] - 12 * s, top[1]); ctx.lineTo(top[0] + 12 * s, top[1]); ctx.quadraticCurveTo(bot[0] + 20 * s, (top[1] + bot[1]) / 2, bot[0] + 12 * s, bot[1]); ctx.lineTo(bot[0] - 12 * s, bot[1]); ctx.quadraticCurveTo(bot[0] - 6 * s, (top[1] + bot[1]) / 2, top[0] - 12 * s, top[1]); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, 2 * s); for (const v of [.35, .6]) { const y = lerp(top[1], bot[1], v), x = lerp(top[0], bot[0], v); ctx.beginPath(); ctx.moveTo(x - 11 * s, y); ctx.lineTo(x + 11 * s, y); ctx.stroke(); }
      for (let f = 0; f < 4; f++) { ctx.fillStyle = cssc(c); ctx.fillRect(bot[0] - 11 * s + f * 7 * s, bot[1], 2 * s, 8 * s); } } });
  /* el puente y la casa */
  oriBridge(t, wl);
  oriHouse(t, { ...o, wind }, wl);
  if (o.items) o.items(put, t);
  flush();
  /* la niebla de la mañana sobre el agua */
  if ((o.mist ?? 0) > .01) for (let i = 0; i < 10; i++) { const z = lerp(ORI.FAR + 300, ORI.BANK + 250, i / 9), x = ((hsh(i, 61) * 7000 + t * 30) % 7000) - 3500 + CAM.x; bill(ORX.fog, x, wl - 10, z, { a: o.mist * .32, k: 2.4 + hsh(i, 62) * 1.6 }); } ctx.globalAlpha = 1;
  /* luciérnagas */
  if ((o.fireflies ?? 0) > .01) for (let i = 0; i < 40; i++) { const z = 400 + hsh(i, 71) * 1600, x = (hsh(i, 72) - .5) * 4000 + Math.sin(t * .4 + i) * 80, y = -40 - hsh(i, 73) * 160 + Math.sin(t * .7 + i * 2) * 20, b = Math.max(0, Math.sin(t * 2 + i * 1.7)); if (b < .1) continue; const p = PJ(x, y, z); ORX.emit.push(() => { ctx.fillStyle = `rgba(230,255,140,${b * o.fireflies})`; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.8, 2.2 * PS(z)), 0, TAU); ctx.fill(); }); LGF(p[0], p[1], 16 * PS(z), '220,255,120', .4 * b * o.fireflies); }
  if (o.fx0) o.fx0(t);
  oriRain(t, o.rain ?? storm, wind);
  /* la luz de la hora: un tinte multiplicado y, encima, lo que brilla */
  { const tn = L.tint; if (tn[0] + tn[1] + tn[2] < 762) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(tn); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
  for (const f of ORX.emit) { f(); T0(); ctx.globalAlpha = 1; }
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
  oriFlash(t, o.flash ?? 0, Math.floor(t * 3));
}
/* dibujar un sprite que se mece (árboles, juncos, colgajos): cizalla desde la base, k = fuerza */
function oriSway(S, x, z, k, t, o = {}) {
  if (z - CAM.z < 10) return; const s = PS(z) * (o.k ?? 1), p = PJ(x, o.y ?? 0, z), b = S.box; if (p[0] + b[2] * s < -SW / 2 - 200 || p[0] + b[0] * s > SW / 2 + 200) return;
  const sh = (k ?? 0) * (.04 + .05 * Math.sin(t * 1.7)) + Math.sin(t * .9) * .006;
  ctx.save(); if (o.a !== undefined) ctx.globalAlpha = o.a; ctx.translate(p[0], p[1]); ctx.transform(1, 0, -sh, 1, 0, 0); ctx.drawImage(S.c, b[0] * s, b[1] * s, (b[2] - b[0]) * s, (b[3] - b[1]) * s); ctx.restore();
}
