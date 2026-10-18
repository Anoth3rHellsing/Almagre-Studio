/* =====================================================================
   MAPA 2 · EL VESTÍBULO DE LA MANSIÓN BLACKWELL (con la escalera, el comedor y la puerta principal)
   Mármol blanco por todas partes, suelo de ajedrez, molduras doradas. Todo decorado en lila y dorado para Lisa:
   guirnaldas, globos, el cartel «FELIZ CUMPLEAÑOS LISA», las letras de globo «LISA», el cisne de hielo, el pastel
   de tres pisos. En el gran retrato de familia, Dot queda en el borde, medio cortada por el marco.
   Planta (cm): pared del fondo z = 1200 · x −1000…1000 · techo y = −560
     escalera a la izquierda contra el fondo: arriba x −880 (y −380), abajo x −260 · retrato encima
     puerta principal doble en el centro x −120…80 (afuera: el porche y la avenida) · arco del comedor x 260…840
     comedor detrás del arco (z 1200…1800): mesa larga, pastel, sillas; el cisne de hielo junto al arco
   ===================================================================== */
const MN = { ZB: 1200, X0: -1000, X1: 1000, Y0: -560, ZF: 260,
  ST: { xTop: -880, xBot: -260, yTop: -380, z0: 1040, z1: 1186, n: 20 },
  DOOR: { x0: -120, x1: 80, y0: -300, fan: -372 }, ARCH: { x0: 260, x1: 840, y0: -390 },
  DZ: 1800, TABLE: { x0: 360, x1: 780, z0: 1440, z1: 1580, top: -78 }, SWAN: { x: 900, z: 1250, top: -96 }, CLOCK: { x: 930, z: 1188 } };
const MNX = {};
const LILA = [196, 168, 226], LILAD = [150, 120, 196], ORO = [226, 186, 90], OROD = [176, 136, 56];
/* suelo de ajedrez de mármol (u = x, v del fondo al frente) */
function manChecker(w, h, o = {}) {
  const T = tex(w, h, 1), g = T.g, r = mulberry32(o.seed ?? 7), sq = o.sq ?? 60, wM = matMarble(240, 240, { seed: 3, c: [240, 238, 234], veins: 10, d: 1 }), bM = matMarble(240, 240, { seed: 4, c: [70, 66, 78], veins: 8, d: 1 });
  for (let y = 0; y < h; y += sq) for (let x = 0; x < w; x += sq) { const M = ((x + y) / sq) % 2 ? bM : wM; g.drawImage(M.c, r() * 120, r() * 120, sq, sq, x, y, sq, sq); }
  g.strokeStyle = 'rgba(120,110,100,.35)'; g.lineWidth = .8; for (let x = 0; x <= w; x += sq) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += sq) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  /* brillo suave del pulido */
  const sh = g.createLinearGradient(0, 0, 0, h); sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.fillRect(0, 0, w, h);
  return T;
}
/* pared: yeso marfil con paneles moldurados, zócalo de mármol blanco y filetes dorados */
function manWall(w, h, o = {}) {
  const T = tex(w, h, 1.1), g = T.g, c = o.c ?? [240, 234, 222];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(c, .05))); gr.addColorStop(1, cssc(shc(c, -.05))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  wcWash(g, rectP(0, 0, w, h), c, .35, { reserve: false, mode: 'multiply', amt: 3, seed: o.seed ?? 5, edge: false, step: 40 });
  const M = matMarble(w, 120, { seed: 8, c: [244, 242, 238], veins: 18 }); g.drawImage(M.c, 0, 0, M.c.width, M.c.height, 0, h - 120, w, 120);
  g.fillStyle = cssc(ORO, .9); g.fillRect(0, h - 122, w, 3); g.fillRect(0, 22, w, 3);
  g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(0, 0, w, 20); g.fillStyle = 'rgba(120,100,80,.25)'; g.fillRect(0, 20, w, 2);
  const pw = o.panel ?? 180; for (let x = 30; x + pw - 30 < w; x += pw) { g.strokeStyle = 'rgba(150,130,100,.35)'; g.lineWidth = 2; g.strokeRect(x, 60, pw - 60, h - 220); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1; g.strokeRect(x + 2, 62, pw - 64, h - 224); g.strokeStyle = cssc(ORO, .5); g.strokeRect(x + 8, 68, pw - 76, h - 236); }
  wcTex(g, T.c.width, T.c.height, .2, .18);
  return T;
}
/* el retrato de familia: óleo oscuro con los cuatro (Karl, Nora, Lisa al centro); Dot en el borde derecho, cortada */
function manPortrait() {
  const T = tex(380, 220, 2), g = T.g;
  const bg = g.createLinearGradient(0, 0, 0, 220); bg.addColorStop(0, 'rgb(58,40,44)'); bg.addColorStop(1, 'rgb(30,22,26)'); g.fillStyle = bg; g.fillRect(0, 0, 380, 220);
  const lt = g.createRadialGradient(170, 90, 10, 170, 90, 200); lt.addColorStop(0, 'rgba(255,214,160,.35)'); lt.addColorStop(1, 'rgba(255,214,160,0)'); g.fillStyle = lt; g.fillRect(0, 0, 380, 220);
  g.fillStyle = 'rgb(90,40,48)'; g.fillRect(20, 150, 340, 70);   // un sofá de terciopelo
  g.imageSmoothingEnabled = false;
  const fig = (id, f, x, s) => { const c = elencoCanvas(id, f); g.drawImage(c, x - c.width * s / 2, 214 - c.height * s, c.width * s, c.height * s); };
  fig('karl', { mouth: 'small' }, 104, 4.4); fig('nora', { mouth: 'smile' }, 168, 4.4); fig('lisa', { eyes: 'happy', mouth: 'smile' }, 236, 4.4); fig('dot', { mouth: 'small', brows: 'sad' }, 378, 4.4);
  /* veladura de óleo y craquelado */
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(200,160,110,.35)'; g.fillRect(0, 0, 380, 220); g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 60; i++) { g.strokeStyle = 'rgba(20,10,10,.12)'; g.lineWidth = .4; g.beginPath(); const x = hsh(i, 1) * 380, y = hsh(i, 2) * 220; g.moveTo(x, y); g.lineTo(x + (hsh(i, 3) - .5) * 30, y + (hsh(i, 4) - .5) * 30); g.stroke(); }
  return T;
}
/* lo que se ve por la puerta abierta: el porche, la avenida Mapleview en otoño, la verja */
function manOutside() {
  const T = tex(900, 520, 1.1), g = T.g, r = mulberry32(31);
  const sk = g.createLinearGradient(0, 0, 0, 300); sk.addColorStop(0, 'rgb(170,196,222)'); sk.addColorStop(1, 'rgb(236,226,214)'); g.fillStyle = sk; g.fillRect(0, 0, 900, 520);
  for (let i = 0; i < 5; i++) wcWash(g, ellP(r() * 900, 30 + r() * 100, 80 + r() * 90, 10 + r() * 8, 18), [250, 246, 240], .6, { reserve: false, mode: 'source-over', amt: 4, seed: i, edge: false });
  /* mansiones de enfrente, lejos y con neblina */
  for (let k = 0; k < 4; k++) { const x = 40 + k * 230, w = 180, h = 150 + r() * 60; wcWash(g, rectP(x, 300 - h, w, h), mixc([226, 220, 214], [200, 196, 206], r()), .85, { reserve: false, mode: 'source-over', amt: 1, seed: k + 3, edge: false }); g.fillStyle = 'rgba(130,120,130,.5)'; g.beginPath(); g.moveTo(x - 8, 300 - h); g.lineTo(x + w / 2, 300 - h - 50); g.lineTo(x + w + 8, 300 - h); g.fill(); for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(120,130,150,.5)'; g.fillRect(x + 20 + j * 40, 300 - h + 40, 16, 26); } }
  /* arces */
  for (let i = 0; i < 9; i++) { const x = r() * 900, y = 250 + r() * 30; g.fillStyle = 'rgba(80,60,50,.8)'; g.fillRect(x - 3, y, 6, 60); for (let k = 0; k < 26; k++) { g.fillStyle = cssc(pick3(r, LEAFC), .9); g.beginPath(); g.arc(x + (r() - .5) * 90, y - r() * 70, 8 + r() * 14, 0, TAU); g.fill(); } }
  /* acera, calzada, la verja de hierro y el sendero del porche */
  g.fillStyle = 'rgb(176,170,166)'; g.fillRect(0, 316, 900, 30); g.fillStyle = 'rgb(110,108,112)'; g.fillRect(0, 300, 900, 16);
  g.fillStyle = 'rgb(206,200,190)'; g.fillRect(0, 346, 900, 174); for (let i = 0; i < 40; i++) { g.fillStyle = cssc(pick3(r, LEAFC), .85); g.beginPath(); g.ellipse(r() * 900, 350 + r() * 160, 5, 3, r() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgb(30,30,36)'; g.lineWidth = 2.4; for (let x = 0; x < 900; x += 18) { g.beginPath(); g.moveTo(x, 346); g.lineTo(x, 300); g.stroke(); g.fillStyle = 'rgb(30,30,36)'; g.beginPath(); g.moveTo(x - 3, 302); g.lineTo(x, 294); g.lineTo(x + 3, 302); g.fill(); } g.fillRect(0, 312, 900, 3); g.fillRect(0, 336, 900, 3);
  wcTex(g, T.c.width, T.c.height, .2, .2);
  return T;
}
/* sprites: globo, letra de globo, el cisne de hielo, el pastel, el candelabro, el reloj, una silla, el poste de la escalera */
function manBalloon(col) { const S = spr([-20, -150, 20, 2], 2), g = S.g, c = col; const gr = g.createRadialGradient(-6, -132, 2, 0, -122, 22); gr.addColorStop(0, cssc(shc(c, .5))); gr.addColorStop(.35, cssc(c)); gr.addColorStop(1, cssc(shc(c, -.3))); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -122, 18, 22, 0, 0, TAU); g.fill(); g.fillStyle = cssc(shc(c, -.3)); g.beginPath(); g.moveTo(-3, -99); g.lineTo(3, -99); g.lineTo(0, -96); g.fill(); g.strokeStyle = 'rgba(240,240,240,.7)'; g.lineWidth = .6; g.beginPath(); g.moveTo(0, -96); g.quadraticCurveTo(6, -50, 0, 0); g.stroke(); return S; }
function manLetter(ch) { const S = spr([-26, -64, 26, 0], 2), g = S.g; g.font = '900 62px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'bottom'; const gr = g.createLinearGradient(-20, -64, 20, 0); gr.addColorStop(0, 'rgb(255,240,190)'); gr.addColorStop(.4, cssc(ORO)); gr.addColorStop(1, cssc(OROD)); g.fillStyle = gr; g.fillText(ch, 0, 0); g.strokeStyle = 'rgba(120,90,30,.7)'; g.lineWidth = 1.2; g.strokeText(ch, 0, 0); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-14, -56, 4, 18); return S; }
function manSwan() {
  const S = spr([-60, -110, 60, 2], 2.4), g = S.g, ice = 'rgba(214,236,250,.86)';
  g.fillStyle = 'rgb(200,196,190)'; g.fillRect(-56, -12, 112, 14); g.fillStyle = 'rgba(160,200,230,.5)'; g.fillRect(-48, -16, 96, 4);   // bandeja de plata
  g.fillStyle = ice; g.beginPath(); g.ellipse(0, -30, 46, 18, 0, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(-30, -40); g.quadraticCurveTo(-56, -64, -44, -78); g.quadraticCurveTo(-20, -50, 10, -44); g.fill();   // ala
  g.beginPath(); g.moveTo(22, -34); g.quadraticCurveTo(40, -60, 28, -86); g.quadraticCurveTo(22, -104, 34, -106); g.lineTo(40, -100); g.quadraticCurveTo(30, -96, 36, -84); g.quadraticCurveTo(48, -56, 32, -30); g.fill();   // cuello
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-26, -40, 30, 2); g.fillRect(28, -96, 2, 26); g.fillRect(-40, -70, 2, 20);
  g.strokeStyle = 'rgba(120,170,210,.6)'; g.lineWidth = 1; g.stroke(); return S;
}
function manCake() {
  const S = spr([-40, -96, 40, 2], 2.6), g = S.g, W_ = [250, 246, 244];
  const tier = (w, y0, h) => { wcWash(g, rectP(-w, y0, w * 2, h), W_, .98, { reserve: false, mode: 'source-over', amt: .3, seed: w, edge: false }); g.fillStyle = cssc(LILA); for (let x = -w; x < w; x += 6) { g.beginPath(); g.arc(x + 3, y0 + 1, 3, 0, PI); g.fill(); } g.fillStyle = cssc(ORO); g.fillRect(-w, y0 + h - 3, w * 2, 2); };
  g.fillStyle = 'rgb(220,214,206)'; g.fillRect(-40, -4, 80, 6); tier(34, -34, 30); tier(24, -60, 26); tier(14, -82, 22);
  g.fillStyle = cssc(LILAD); g.font = 'italic 7px Georgia, serif'; g.textAlign = 'center'; g.fillText('Lisa', 0, -16);
  for (const x of [-6, 0, 6]) { g.fillStyle = 'rgb(240,230,250)'; g.fillRect(x - 1, -92, 2, 10); }
  return S;
}
function manChandelier() {
  const S = spr([-70, -170, 70, 0], 2), g = S.g;
  g.strokeStyle = cssc(OROD); g.lineWidth = 2; g.beginPath(); g.moveTo(0, -170); g.lineTo(0, -110); g.stroke();
  for (let k = 0; k < 3; k++) { const y = -100 + k * 28, w = 60 - k * 14; g.strokeStyle = cssc(ORO); g.lineWidth = 2.4; g.beginPath(); g.ellipse(0, y, w, 8, 0, 0, TAU); g.stroke(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = Math.cos(a) * w; g.fillStyle = 'rgba(230,244,255,.9)'; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + 2, y + 12); g.lineTo(x, y + 16); g.lineTo(x - 2, y + 12); g.fill(); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(x - 1.5, y - 12, 3, 10); g.fillStyle = 'rgba(255,220,150,.9)'; g.beginPath(); g.ellipse(x, y - 14, 1.6, 3, 0, 0, TAU); g.fill(); } }
  return S;
}
function manClock() { const S = spr([-26, -220, 26, 2], 2), g = S.g; wcWash(g, rectP(-24, -220, 48, 222), [92, 56, 40], .98, { reserve: false, mode: 'source-over', amt: .4, seed: 7 }); g.fillStyle = 'rgb(244,236,214)'; g.beginPath(); g.arc(0, -180, 17, 0, TAU); g.fill(); g.strokeStyle = cssc(ORO); g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(30,20,20,.4)'; g.fillRect(-14, -150, 28, 100); g.strokeStyle = cssc(ORO); g.beginPath(); g.moveTo(0, -150); g.lineTo(0, -80); g.stroke(); return S; }
function manChair() { const S = spr([-22, -110, 22, 2], 2), g = S.g; g.fillStyle = 'rgb(236,230,220)'; g.fillRect(-20, -110, 40, 64); g.fillStyle = cssc(LILA); g.fillRect(-16, -104, 32, 52); g.fillStyle = cssc(ORO); g.fillRect(-20, -110, 40, 4); g.fillStyle = 'rgb(200,190,176)'; g.fillRect(-18, -46, 4, 48); g.fillRect(14, -46, 4, 48); return S; }
function manBanner() { const T = tex(540, 64, 2), g = T.g; g.fillStyle = cssc(LILA); g.beginPath(); g.moveTo(0, 0); g.lineTo(540, 0); g.lineTo(530, 32); g.lineTo(540, 64); g.lineTo(0, 64); g.lineTo(10, 32); g.closePath(); g.fill(); g.fillStyle = cssc(ORO); g.fillRect(0, 4, 540, 3); g.fillRect(0, 57, 540, 3); g.fillStyle = 'rgb(255,250,236)'; g.font = '700 30px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FELIZ CUMPLEAÑOS LISA', 270, 34); return T; }
function manDoorLeaf() { const T = tex(100, 300, 1.6), g = T.g; wcWash(g, rectP(0, 0, 100, 300), [80, 50, 38], .98, { reserve: false, mode: 'source-over', amt: .4, seed: 3 }); for (const [y, h] of [[16, 120], [160, 124]]) { g.strokeStyle = 'rgba(30,16,10,.6)'; g.lineWidth = 2; g.strokeRect(14, y, 72, h); g.strokeStyle = 'rgba(200,150,110,.25)'; g.strokeRect(17, y + 3, 66, h - 6); } g.fillStyle = 'rgba(180,210,230,.75)'; g.fillRect(24, 26, 52, 98); for (let k = 0; k < 3; k++) { g.fillStyle = 'rgba(40,30,30,.6)'; g.fillRect(24 + k * 26, 26, 1.6, 98); } g.fillStyle = cssc(ORO); g.fillRect(86, 150, 5, 14); return T; }
function manGift(c, i) { const S = spr([-30, -60, 30, 2], 2), g = S.g, h = 34 + i * 8, w = 26 - i * 3; wcWash(g, rectP(-w, -h, w * 2, h), c, .98, { reserve: false, mode: 'source-over', amt: .3, seed: i, edge: false }); g.fillStyle = cssc(i === 1 ? LILA : ORO); g.fillRect(-3, -h, 6, h); g.fillRect(-w, -h * .55, w * 2, 5); g.beginPath(); g.ellipse(-7, -h - 4, 8, 5, -.4, 0, TAU); g.ellipse(7, -h - 4, 8, 5, .4, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,248,240)'; g.fillRect(w - 16, -12, 14, 9); g.fillStyle = 'rgb(120,90,150)'; g.font = 'italic 5px Georgia'; g.fillText('Lisa', w - 15, -5); return S; }
function manFlowers() { const S = spr([-60, -150, 60, 2], 2), g = S.g, r = mulberry32(8); g.fillStyle = 'rgb(240,236,230)'; g.beginPath(); g.ellipse(0, -2, 56, 8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(220,214,206)'; g.fillRect(-6, -78, 12, 76); g.beginPath(); g.ellipse(0, -2, 26, 5, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgb(236,232,240)'; g.beginPath(); g.moveTo(-16, -78); g.lineTo(16, -78); g.lineTo(10, -100); g.lineTo(-10, -100); g.fill(); for (let i = 0; i < 70; i++) { const a = -PI / 2 + (r() - .5) * 2.4, d = 16 + r() * 34; g.fillStyle = cssc(r() < .25 ? [120, 160, 100] : r() < .6 ? LILA : r() < .8 ? [250, 246, 250] : LILAD); g.beginPath(); g.arc(Math.cos(a) * d, -100 + Math.sin(a) * d * .8, 4 + r() * 4, 0, TAU); g.fill(); } return S; }
function manCeiling(w, h) { const T = tex(w, h, .6), g = T.g; g.fillStyle = 'rgb(246,242,234)'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 220) for (let x = 0; x < w; x += 250) { g.fillStyle = 'rgb(234,228,218)'; g.fillRect(x + 22, y + 22, 206, 176); g.strokeStyle = cssc(ORO, .7); g.lineWidth = 3; g.strokeRect(x + 32, y + 32, 186, 156); g.fillStyle = 'rgba(160,140,110,.25)'; g.fillRect(x + 22, y + 22, 206, 8); g.beginPath(); g.arc(x + 125, y + 110, 26, 0, TAU); g.strokeStyle = 'rgba(200,180,140,.6)'; g.lineWidth = 2; g.stroke(); } texShade(T, [190, 176, 170], .18); return T; }
function manPaint() {
  MNX.marbleF = matMarble(2000, 1540, { seed: 3, c: [240, 238, 234], veins: 60, d: .6 });
  MNX.wall = manWall(2000, 560, { seed: 5 }); MNX.wallL = manWall(940, 560, { seed: 6 }); MNX.wallR = manWall(940, 560, { seed: 7 });
  MNX.dwall = manWall(1000, 560, { seed: 9, c: [232, 226, 236], panel: 200 }); MNX.ceil = matPlaster(2000, 1540, { seed: 11, c: [246, 242, 236], cracks: 0 });
  MNX.portrait = manPortrait(); MNX.out = manOutside(); MNX.banner = manBanner(); MNX.leaf = manDoorLeaf(); MNX.leafR = { ...MNX.leaf, c: (() => { const c = mk(MNX.leaf.c.width, MNX.leaf.c.height), g = c.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(MNX.leaf.c, 0, 0); return c; })() };
  MNX.gift = [[196, 168, 226], [226, 186, 90], [240, 236, 246]].map((c, i) => manGift(c, i)); MNX.flowers = manFlowers(); MNX.ceilC = manCeiling(2000, 1540);
  MNX.balloons = [LILA, ORO, [236, 220, 246], LILAD, [250, 236, 200]].map(manBalloon); MNX.letters = 'LISA'.split('').map(manLetter);
  MNX.swan = manSwan(); MNX.cake = manCake(); MNX.chand = manChandelier(); MNX.clock = manClock(); MNX.chair = manChair();
  MNX.cloth = matLinen(420, 140, { seed: 6, c: [214, 196, 236], folds: 8 }); MNX.clothF = matLinen(420, 70, { seed: 7, c: [200, 180, 228], folds: 14 });
  MNX.step = matMarble(160, 60, { seed: 12, c: [244, 242, 238], veins: 6 }); MNX.riser = matMarble(160, 20, { seed: 13, c: [232, 230, 226], veins: 3 });
  const C = [190, 176, 170]; texShade(MNX.wallL, C, .25); texShade(MNX.wallR, C, .22); texShade(MNX.ceil, C, .2);
}
/* ---------- geometría ---------- */
/* baldosas negras del ajedrez: cuadros de 60 cm proyectados uno a uno (nítidos a cualquier distancia) */
function manTiles(x0, x1, z0, z1, sq = 60) {
  const zs = Math.max(z0, CAM.z + 40);
  for (let z = Math.floor(z0 / sq) * sq; z < z1; z += sq) { if (z + sq < zs) continue; for (let x = Math.floor(x0 / sq) * sq; x < x1; x += sq) { if (((x / sq) + (z / sq)) % 2 === 0) continue;
    const a = Math.max(x, x0), b = Math.min(x + sq, x1), c = Math.max(z, zs), d = Math.min(z + sq, z1); if (b <= a || d <= c) continue;
    const P = poly3([[a, 0, d], [b, 0, d], [b, 0, c], [a, 0, c]]); if (!P) continue; const k = hsh(x * .1, z * .1); ctx.fillStyle = `rgb(${62 + k * 14},${58 + k * 12},${70 + k * 14})`; ctx.fill(P); } }
}
const manStepY = x => { const S = MN.ST, u = clamp((x - S.xTop) / (S.xBot - S.xTop)); return S.yTop * (1 - Math.floor(u * S.n) / S.n); };   // altura de la escalera en x (y negativa arriba)
const manBal = (i, tw) => Math.sin(tw * (.6 + hsh(i, 5) * .5) + i * 2.1) * 4;
/* o: tw (tiempo del mundo, se congela), door (0–1 abierta), courier (dibujar al repartidor), pop (globo de la puerta reventado: t desde), clockH (hora), swanDrip, items(put) */
function drawMansion(t, o = {}) {
  const ZB = MN.ZB, tw = o.tw ?? t, D = MN.DOOR, A = MN.ARCH, u = x => (x - MN.X0) / (MN.X1 - MN.X0), v = y => (y - MN.Y0) / -MN.Y0;
  lightsBegin(); T0();
  /* afuera, por la puerta */
  vplane(MNX.out, [-560, 2300], [520, 2300], -520, 120);
  { const P = poly3([[-300, 0, ZB], [260, 0, ZB], [260, 0, 1700], [-300, 0, 1700]]); if (P) { ctx.fillStyle = 'rgb(196,190,182)'; ctx.fill(P); } }
  if (o.courier) o.courier();
  /* el comedor detrás del arco */
  hplane(MNX.marbleF, A.x0 - 40, A.x1 + 60, ZB, MN.DZ, 0); manTiles(A.x0 - 40, A.x1 + 60, ZB, MN.DZ);
  vplane(MNX.dwall, [A.x0 - 40, MN.DZ], [A.x1 + 60, MN.DZ], MN.Y0, 0);
  vplane(MNX.dwall, [A.x1 + 60, MN.DZ], [A.x1 + 60, ZB], MN.Y0, 0, { u1: .6 });
  { const P = poly3([[A.x1 - 120, -250, MN.DZ - 1], [A.x1 - 30, -250, MN.DZ - 1], [A.x1 - 30, 0, MN.DZ - 1], [A.x1 - 120, 0, MN.DZ - 1]]); if (P) { ctx.fillStyle = 'rgba(255,206,150,.85)'; ctx.fill(P); } const L = PJ(A.x1 - 75, -120, MN.DZ); LGT(L[0], L[1], 220 * PS(MN.DZ), '255,200,140', .4); }   // la puerta de la cocina, con luz
  /* mesa con mantel lila, sillas detrás, platos y el pastel */
  const Tb = MN.TABLE;
  put(Tb.z1 + 40, () => { for (let i = 0; i < 5; i++) bill(MNX.chair, Tb.x0 + 40 + i * 86, 0, Tb.z1 + 30); });
  put(Tb.z0, () => { box3({ x0: Tb.x0, x1: Tb.x1, y0: Tb.top, y1: Tb.top + 40, z0: Tb.z0, z1: Tb.z1 }, { front: MNX.clothF, top: MNX.cloth, right: [180, 160, 212], left: [190, 170, 220] });
    for (let i = 0; i < 6; i++) { const x = Tb.x0 + 40 + i * 68, p = PJ(x, Tb.top, Tb.z0 + 36), s = PS(Tb.z0 + 36); ctx.fillStyle = 'rgb(250,250,252)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 14 * s, 3.2 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = cssc(ORO, .8); ctx.lineWidth = s; ctx.stroke(); }
    if (o.cake !== false) bill(MNX.cake, (Tb.x0 + Tb.x1) / 2, Tb.top, (Tb.z0 + Tb.z1) / 2); if (o.tableItems) o.tableItems(); });
  /* el cisne de hielo en su mesita junto al arco: gotea */
  const Sw = MN.SWAN;
  put(Sw.z, () => { box3({ x0: Sw.x - 60, x1: Sw.x + 60, y0: Sw.top, y1: 0, z0: Sw.z - 40, z1: Sw.z + 40 }, { front: [236, 230, 222], top: [244, 240, 234], left: [220, 214, 206] }); bill(MNX.swan, Sw.x, Sw.top, Sw.z);
    const per = 1.7, ph = (o.dripT ?? tw) % per / per, dp = PJ(Sw.x - 30, Sw.top + lerp(-6, -Sw.top, ph * ph), Sw.z - 40), s = PS(Sw.z); if (o.drip !== false) { ctx.fillStyle = 'rgba(200,230,250,.9)'; ctx.beginPath(); ctx.ellipse(dp[0], dp[1], 1.4 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); }
    if (o.dropHold !== undefined) { const hp = PJ(Sw.x - 30, Sw.top - 6 + o.dropHold, Sw.z - 40); ctx.fillStyle = 'rgba(220,240,255,.95)'; ctx.beginPath(); ctx.ellipse(hp[0], hp[1], 1.6 * s, 2.8 * s, 0, 0, TAU); ctx.fill(); } });
  /* techo y suelo del vestíbulo */
  hplane(MNX.ceilC, MN.X0, MN.X1, MN.ZF, ZB, MN.Y0);
  hplane(MNX.marbleF, MN.X0, MN.X1, MN.ZF, ZB, 0); manTiles(MN.X0, MN.X1, MN.ZF, ZB);
  if (o.floorFx) o.floorFx();
  /* pared del fondo, con el hueco de la puerta (y su abanico) y el arco */
  const wseg = (x0, x1, y0, y1) => vplane(MNX.wall, [x0, ZB], [x1, ZB], y0, y1, { u0: u(x0), u1: u(x1), v0: v(y0), v1: v(y1) });
  wseg(MN.X0, D.x0, MN.Y0, 0); wseg(D.x0, D.x1, MN.Y0, D.fan); wseg(D.x1, A.x0, MN.Y0, 0); wseg(A.x0, A.x1, MN.Y0, A.y0); wseg(A.x1, MN.X1, MN.Y0, 0);
  vplane(MNX.wallL, [MN.X0, MN.ZF], [MN.X0, ZB], MN.Y0, 0); vplane(MNX.wallR, [MN.X1, ZB], [MN.X1, MN.ZF], MN.Y0, 0);
  const rv = (pts, c, a = 1) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c, a); ctx.fill(P); } };
  /* el abanico de vidrio de colores sobre la puerta */
  { const cx = (D.x0 + D.x1) / 2, r = (D.x1 - D.x0) / 2, cols = [[200, 80, 110], [230, 190, 90], [90, 150, 200], [120, 180, 120], [180, 120, 200]];
    for (let k = 0; k < 5; k++) { const a0 = PI + k / 5 * PI, a1 = PI + (k + 1) / 5 * PI, pts = [[cx, D.y0, ZB]]; for (let i = 0; i <= 6; i++) { const a = lerp(a0, a1, i / 6); pts.push([cx + Math.cos(a) * r, D.y0 + Math.sin(a) * (D.y0 - D.fan), ZB]); } rv(pts, cols[k], .9); }
    rv([[D.x0 - 14, D.y0 - 4, ZB - 1], [D.x1 + 14, D.y0 - 4, ZB - 1], [D.x1 + 14, D.y0 + 4, ZB - 1], [D.x0 - 14, D.y0 + 4, ZB - 1]], ORO); }
  /* jambas del arco y columnas */
  for (const x of [A.x0, A.x1]) { rv([[x - 26, A.y0 - 10, ZB - 2], [x + 26, A.y0 - 10, ZB - 2], [x + 26, 0, ZB - 2], [x - 26, 0, ZB - 2]], [246, 244, 240]); rv([[x - 26, A.y0 - 22, ZB - 3], [x + 26, A.y0 - 22, ZB - 3], [x + 26, A.y0 - 10, ZB - 3], [x - 26, A.y0 - 10, ZB - 3]], ORO); rv([[x - 18, -20, ZB - 3], [x + 18, -20, ZB - 3], [x + 18, 0, ZB - 3], [x - 18, 0, ZB - 3]], [220, 216, 210]); }
  rv([[A.x0 - 26, A.y0 - 30, ZB - 2.5], [A.x1 + 26, A.y0 - 30, ZB - 2.5], [A.x1 + 26, A.y0, ZB - 2.5], [A.x0 - 26, A.y0, ZB - 2.5]], [246, 244, 240]);
  /* marco de la puerta */
  for (const q of [[D.x0 - 16, D.fan - 12, D.x0, 0], [D.x1, D.fan - 12, D.x1 + 16, 0]]) rv([[q[0], q[1], ZB - 1], [q[2], q[1], ZB - 1], [q[2], q[3], ZB - 1], [q[0], q[3], ZB - 1]], [246, 244, 240]);
  /* las hojas de la puerta (giran hacia dentro sobre sus bisagras) */
  const da = (o.door ?? 0) * 1.35;
  put(ZB - 3, () => { for (const [hx, dir] of [[D.x0, 1], [D.x1, -1]]) { const w = (D.x1 - D.x0) / 2, b = [hx + dir * Math.cos(da) * w, ZB - Math.sin(da) * w]; vplane(dir > 0 ? MNX.leaf : MNX.leafR, dir > 0 ? [hx, ZB] : b, dir > 0 ? b : [hx, ZB], D.y0, 0, { n: da > .02 ? 12 : 1 }); } });
  /* el retrato sobre la escalera y su marco dorado */
  const Pz = ZB - 2; rv([[-790, -486, Pz + .5], [-350, -486, Pz + .5], [-350, -234, Pz + .5], [-790, -234, Pz + .5]], OROD); rv([[-780, -478, Pz + .2], [-360, -478, Pz + .2], [-360, -242, Pz + .2], [-780, -242, Pz + .2]], ORO);
  vplane(MNX.portrait, [-760, Pz], [-380, Pz], -462, -258); { const L = PJ(-570, -500, Pz); LGT(L[0], L[1], 200 * PS(Pz), '255,220,170', .25); }
  /* el cartel sobre el arco y la guirnalda de banderines a lo ancho */
  vplane(MNX.banner, [A.x0 + 20, ZB - 6], [A.x1 - 20, ZB - 6], A.y0 - 92, A.y0 - 40);
  { const pts = []; for (let i = 0; i <= 40; i++) { const uu = i / 40, x = lerp(MN.X0 + 40, MN.X1 - 40, uu); pts.push([x, -530 + Math.sin(uu * PI * 3) ** 2 * 34 + Math.sin(tw * .8 + uu * 6) * 1.5]); }
    ctx.strokeStyle = 'rgba(200,190,170,.9)'; ctx.lineWidth = Math.max(1, PS(ZB) * 1.4); ctx.beginPath(); pts.forEach(([x, y], i) => { const p = PJ(x, y, ZB - 8); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    for (let i = 0; i < 40; i += 1) { const [x, y] = pts[i], [x2, y2] = pts[i + 1], c = i % 2 ? LILA : ORO; rv([[x, y, ZB - 8], [x2, y2, ZB - 8], [(x + x2) / 2, (y + y2) / 2 + 28, ZB - 8]], c, .95); } }
  /* las letras de globo L I S A junto a la puerta */
  MNX.letters.forEach((S, i) => bill(S, 130 + i * 30, -170 + Math.sin(tw * .9 + i) * 2, ZB - 10));
  /* el reloj de pie (marca la hora del montaje) */
  put(MN.CLOCK.z, () => { bill(MNX.clock, MN.CLOCK.x, 0, MN.CLOCK.z); const h = o.clockH ?? 9.1, c = PJ(MN.CLOCK.x, -180, MN.CLOCK.z - 1), s = PS(MN.CLOCK.z); ctx.strokeStyle = 'rgb(30,24,24)'; ctx.lineCap = 'round'; for (const [a, L, wd] of [[h / 12 * TAU, 9, 2.2], [(h % 1) * TAU, 14, 1.4]]) { ctx.lineWidth = wd * s; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(a) * L * s, c[1] - Math.cos(a) * L * s); ctx.stroke(); } });
  /* la escalera: peldaños de mármol con alfombra burdeos, barandilla blanca con pasamanos */
  const S = MN.ST, run = (S.xBot - S.xTop) / S.n;
  put(S.z1 + 1, () => {
    for (let i = 0; i < S.n; i++) { const x0 = S.xTop + i * run, x1 = x0 + run, y = S.yTop * (1 - i / S.n), y1 = S.yTop * (1 - (i + 1) / S.n);
      box3({ x0, x1: x1 + .5, y0: y, y1: 0, z0: S.z0, z1: S.z1 }, { front: (pts) => { const P = poly3([[x0, y, S.z0], [x1, y, S.z0], [x1, y1, S.z0], [x0, y1, S.z0]]); if (P) { ctx.fillStyle = 'rgb(236,234,230)'; ctx.fill(P); } }, top: MNX.step });
      const P = poly3([[x0, y, S.z0 + 40], [x1, y, S.z0 + 40], [x1, y, S.z1 - 40], [x0, y, S.z1 - 40]]); if (P) { ctx.fillStyle = 'rgb(120,30,44)'; ctx.fill(P); } }
    /* el costado de la escalera (zanca) hasta el suelo */
    const side = [[S.xTop, S.yTop, S.z0], [S.xBot, 0, S.z0], [S.xBot, 0, S.z0], [S.xTop - 0, 0, S.z0]]; { const P = poly3([[S.xTop, S.yTop - 2, S.z0 - 1], [S.xBot, -2, S.z0 - 1], [S.xBot, 10, S.z0 - 1], [S.xTop, S.yTop + 30, S.z0 - 1]]); if (P) { ctx.fillStyle = 'rgb(226,222,216)'; ctx.fill(P); } }
  });
  /* el descansillo de arriba y el pasillo del piso superior (de ahí baja Dot) */
  put(S.z1 + 2, () => { box3({ x0: MN.X0, x1: S.xTop + 2, y0: S.yTop, y1: S.yTop + 26, z0: S.z0 - 10, z1: S.z1 }, { front: [236, 232, 226], top: MNX.step, bottom: [214, 208, 200] });
    const P = poly3([[MN.X0, S.yTop - 250, ZB - 1], [S.xTop - 10, S.yTop - 250, ZB - 1], [S.xTop - 10, S.yTop, ZB - 1], [MN.X0, S.yTop, ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(120,96,84)'; ctx.fill(P); }
    for (let x = MN.X0 + 10; x < S.xTop; x += 22) { const a = PJ(x, S.yTop, S.z0 - 6), b = PJ(x, S.yTop - 92, S.z0 - 6); ctx.strokeStyle = 'rgb(250,248,244)'; ctx.lineWidth = Math.max(1, PS(S.z0) * 3); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  put(S.z0 - 2, () => {
    /* barandilla (delante de quien sube o baja) */
    ctx.strokeStyle = 'rgb(250,248,244)'; ctx.lineWidth = Math.max(1, PS(S.z0) * 3); ctx.beginPath(); for (let i = 0; i <= S.n; i += 1) { const x = S.xTop + i * run, y = S.yTop * (1 - i / S.n), a = PJ(x + 6, y, S.z0 + 6), b = PJ(x + 6, y - 92, S.z0 + 6); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    ctx.strokeStyle = 'rgb(130,80,56)'; ctx.lineWidth = Math.max(1.5, PS(S.z0) * 6); ctx.beginPath(); { const a = PJ(S.xTop - 20, S.yTop - 94, S.z0 + 6), b = PJ(S.xBot + 20, -94, S.z0 + 6); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    /* poste del arranque con su pomo y un ramo de globos atado */
    rv([[S.xBot + 6, -120, S.z0 + 2], [S.xBot + 30, -120, S.z0 + 2], [S.xBot + 30, 0, S.z0 + 2], [S.xBot + 6, 0, S.z0 + 2]], [246, 244, 240]); { const p = PJ(S.xBot + 18, -126, S.z0 + 2); ctx.fillStyle = 'rgb(140,90,64)'; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * PS(S.z0), 0, TAU); ctx.fill(); }
  });
  /* globos: ramos junto a la escalera, el arco y la puerta (flotan; el de la puerta revienta) */
  const groups = [[S.xBot + 18, S.z0 - 4, 5], [A.x0 - 50, ZB - 30, 4], [A.x1 + 50, ZB - 30, 4], [D.x1 + 40, ZB - 30, 3]];
  groups.forEach(([gx, gz, n], gi) => put(gz, () => { for (let i = 0; i < n; i++) { const id = gi * 10 + i; if (gi === 3 && i === 1 && o.pop !== undefined && o.pop >= 0) { if (o.pop < .25) { const p = PJ(gx + 6, -128, gz), s = PS(gz); ctx.strokeStyle = cssc(LILA); ctx.lineWidth = 2 * s; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, r0 = (10 + o.pop * 160) * s; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(a) * r0 * .5, p[1] + Math.sin(a) * r0 * .5); ctx.lineTo(p[0] + Math.cos(a) * r0, p[1] + Math.sin(a) * r0); ctx.stroke(); } } continue; }
    bill(MNX.balloons[id % MNX.balloons.length], gx + (i - (n - 1) / 2) * 26 + manBal(id, tw), -(gi === 0 ? 120 : 0) + (i % 2) * -18 + manBal(id + 3, tw) * .6, gz + i * 2); } }));
  /* mesa redonda del centro con lilas, y los regalos de Lisa junto al arco */
  put(ZB - 40, () => { box3({ x0: -720, x1: -560, y0: -84, y1: 0, z0: ZB - 60, z1: ZB - 20 }, { front: [236, 232, 226], top: [246, 244, 240] }); bill(MNX.flowers, -640, -84, ZB - 40); });
  if (o.gifts !== false) put(ZB - 60, () => { for (let i = 0; i < (o.nGifts ?? 6); i++) bill(MNX.gift[i % 3], A.x0 - 150 + (i % 3) * 52 + Math.floor(i / 3) * 24, -Math.floor(i / 3) * 40, ZB - 60 - (i % 3) * 6); });
  /* el candelabro (cuelga en medio del vestíbulo) */
  put(820, () => { bill(MNX.chand, 0, MN.Y0 + 170, 820); const L = PJ(0, MN.Y0 + 120, 820); LGT(L[0], L[1], 520 * PS(820), '255,214,160', .35); });
  if (o.items) o.items(put, t);
  flush();
  lightsComp(0);
}
FILM_LOAD.push(['Puliendo el mármol de la mansión Blackwell…', () => manPaint()]);
