/* =====================================================================
   MAPA 3 · LAKEVIEW: LA MANSIÓN DESDE EL LAGO, LA AVENIDA MAPLEVIEW Y EL CAMINO DEL LAGO
   Otoño eterno. Delante el lago con patos y el pretil de piedra; luego la carretera junto al lago, la acera con
   arces rojos y la verja; al fondo la mansión Blackwell (victoriana, blanca, con torreón y globos lila en las
   ventanas) entre otras mansiones. El cielo pasa del amanecer despejado a nublado (o.cloud 0–1).
   Planta (cm): lago z 120…640 · pretil z 660 · calzada z 700…1050 · acera y arces z 1080…1200 · verja z 1220 ·
     mansión Blackwell x −500…500 en z 1700 · vecinas a los lados
   ===================================================================== */
const EX = { LAKE0: 100, LAKE1: 640, WALL: 660, R0: 700, R1: 1050, WALK: 1200, FENCE: 1230, HOUSE: 1700, X0: -4000, X1: 9000 };
const EXX = {};
function extSky(o = {}) {
  const T = tex(3000, 900, .5), g = T.g, r = mulberry32(o.seed ?? 4), c = o.cloudy;
  const sk = g.createLinearGradient(0, 0, 0, 900); if (c) { sk.addColorStop(0, 'rgb(120,128,146)'); sk.addColorStop(1, 'rgb(186,184,192)'); } else { sk.addColorStop(0, 'rgb(126,160,204)'); sk.addColorStop(.62, 'rgb(240,204,196)'); sk.addColorStop(1, 'rgb(252,226,196)'); }
  g.fillStyle = sk; g.fillRect(0, 0, 3000, 900);
  if (!c) { const sg = g.createRadialGradient(2200, 760, 10, 2200, 760, 500); sg.addColorStop(0, 'rgba(255,240,210,.95)'); sg.addColorStop(.2, 'rgba(255,220,180,.5)'); sg.addColorStop(1, 'rgba(255,220,180,0)'); g.fillStyle = sg; g.fillRect(0, 0, 3000, 900); }
  for (let i = 0; i < (c ? 30 : 12); i++) wcWash(g, ellP(r() * 3000, 80 + r() * 520, 120 + r() * 260, 20 + r() * 40, 22), c ? [96 + r() * 30, 100 + r() * 30, 118 + r() * 30] : [252, 240, 236], c ? .8 : .55, { reserve: false, mode: 'source-over', amt: 8, seed: i, edge: false });
  return T;
}
/* la mansión Blackwell: tres plantas, mansarda de pizarra, torreón, miradores, porche con columnas, globos en las ventanas */
function extMansion(o = {}) {
  const S = spr([-560, -1260, 560, 4], .7), g = S.g, wall = o.wall ?? [244, 240, 232], trim = [214, 206, 192], roof = [86, 88, 104], lila = o.balloons !== false;
  const wr = (x, y, w, h, c, a = 1) => wcWash(g, rectP(x, y, w, h), c, a, { reserve: false, mode: 'source-over', amt: .6, seed: x + y, edge: false });
  wr(-500, -900, 1000, 900, wall); wr(-500, -905, 1000, 18, trim);
  /* mansarda y torreón */
  g.fillStyle = cssc(roof); g.beginPath(); g.moveTo(-520, -900); g.lineTo(-470, -1060); g.lineTo(470, -1060); g.lineTo(520, -900); g.fill(); g.fillStyle = cssc(shc(roof, .2)); for (let x = -460; x < 460; x += 22) g.fillRect(x, -1060, 2, 160);
  wr(-160, -1150, 320, 260, wall); g.fillStyle = cssc(roof); g.beginPath(); g.moveTo(-180, -1150); g.lineTo(0, -1260); g.lineTo(180, -1150); g.fill(); g.fillStyle = cssc(OROD); g.fillRect(-3, -1290, 6, 40);
  for (const x of [-360, -150, 150, 360]) { wr(x - 40, -1040, 80, 110, wall); g.fillStyle = 'rgb(60,66,90)'; g.fillRect(x - 24, -1020, 48, 74); g.fillStyle = cssc(roof); g.beginPath(); g.moveTo(x - 50, -1040); g.lineTo(x, -1090); g.lineTo(x + 50, -1040); g.fill(); }
  /* ventanas (dos plantas) con marcos y algunas con globos lila */
  for (let f = 0; f < 2; f++) for (let k = 0; k < 8; k++) { const x = -440 + k * 120 + (k > 3 ? 20 : 0), y = -820 + f * 300; if (Math.abs(x) < 70 && f === 1) continue;
    wr(x - 6, y - 8, 72, 160, trim); g.fillStyle = 'rgb(70,80,104)'; g.fillRect(x, y, 60, 140); g.fillStyle = 'rgba(220,230,250,.3)'; g.fillRect(x + 4, y + 4, 22, 60);
    g.fillStyle = 'rgba(250,250,250,.9)'; g.fillRect(x + 28, y, 4, 140); g.fillRect(x, y + 68, 60, 4);
    if (lila && (k + f) % 3 === 0) for (let b = 0; b < 3; b++) { g.fillStyle = cssc(b % 2 ? ORO : LILA); g.beginPath(); g.ellipse(x + 14 + b * 16, y + 50 + (b % 2) * 12, 9, 11, 0, 0, TAU); g.fill(); } }
  /* miradores laterales */
  for (const x of [-500, 380]) { wr(x - 20, -880, 140, 880, shc(wall, -.04)); }
  /* porche con columnas y escalinata */
  wr(-220, -330, 440, 30, trim); for (const x of [-200, -100, 90, 190]) { wr(x - 10, -300, 20, 300, [250, 248, 244]); }
  g.fillStyle = 'rgb(80,50,38)'; g.fillRect(-60, -280, 120, 280); g.fillStyle = cssc(OROD); g.fillRect(-60, -320, 120, 30); for (let k = 0; k < 5; k++) { const a0 = PI + k / 5 * PI; g.fillStyle = cssc([[200, 80, 110], [230, 190, 90], [90, 150, 200], [120, 180, 120], [180, 120, 200]][k]); g.beginPath(); g.moveTo(0, -290); g.arc(0, -290, 60, a0, a0 + PI / 5); g.fill(); }
  for (let k = 0; k < 4; k++) wr(-120 - k * 20, -k * 20 + 4 - 20, 240 + k * 40, 20, [230, 226, 220]);
  /* cartel de globos sobre la puerta */
  if (lila) { g.fillStyle = cssc(LILA); g.fillRect(-150, -380, 300, 36); g.fillStyle = '#fff'; g.font = '700 22px Georgia'; g.textAlign = 'center'; g.fillText('LISA 19', 0, -354); }
  wcTex(g, S.c.width, S.c.height, .25, .2);
  return S;
}
function extNeighbor(seed) {
  const S = spr([-420, -1000, 420, 4], .6), g = S.g, r = mulberry32(seed), wall = pick3(r, [[226, 214, 200], [206, 210, 214], [220, 200, 196], [200, 206, 196]]), h = 700 + r() * 200;
  wcWash(g, rectP(-400, -h, 800, h), wall, .95, { reserve: false, mode: 'source-over', amt: .6, seed, edge: false });
  g.fillStyle = 'rgb(90,90,104)'; g.beginPath(); g.moveTo(-420, -h); g.lineTo(-300, -h - 200 - r() * 80); g.lineTo(300, -h - 200); g.lineTo(420, -h); g.fill();
  for (let f = 0; f < 2; f++) for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(70,80,100,.9)'; g.fillRect(-340 + k * 150, -h + 80 + f * 260, 54, 130); g.fillStyle = 'rgba(250,250,250,.8)'; g.fillRect(-340 + k * 150 + 25, -h + 80 + f * 260, 3, 130); }
  wcTex(g, S.c.width, S.c.height, .25, .2); return S;
}
function extMaple(seed) {
  const S = spr([-220, -560, 220, 4], .9), g = S.g, r = mulberry32(seed);
  g.fillStyle = 'rgb(70,50,44)'; g.beginPath(); g.moveTo(-16, 0); g.lineTo(-10, -260); g.lineTo(10, -260); g.lineTo(16, 0); g.fill(); g.strokeStyle = 'rgb(70,50,44)'; g.lineWidth = 8; for (const [a, b] of [[-90, -380], [80, -400], [-40, -440], [60, -330]]) { g.beginPath(); g.moveTo(0, -240); g.lineTo(a, b); g.stroke(); }
  for (let i = 0; i < 260; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 190; g.fillStyle = cssc(mixc(pick3(r, LEAFC), [255, 230, 200], r() * .2), .92); g.beginPath(); g.arc(Math.cos(a) * d * 1.05, -360 + Math.sin(a) * d * .8, 10 + r() * 18, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .25, .2); return S;
}
function extLamp() { const S = spr([-20, -420, 20, 2], 1.4), g = S.g; g.fillStyle = 'rgb(30,30,36)'; g.fillRect(-4, -380, 8, 382); g.fillRect(-14, -8, 28, 10); g.beginPath(); g.moveTo(-16, -380); g.lineTo(16, -380); g.lineTo(10, -420); g.lineTo(-10, -420); g.fill(); g.fillStyle = 'rgba(250,230,190,.9)'; g.fillRect(-10, -414, 20, 30); return S; }
/* el roadster de Dot (marca inventada Alondra, modelo R5): rosa descolorido, capota bajada, faros escamoteables. Pixel art */
function extCar() {
  const PX = 6, w = 70, h = 22, c = mk(w, h), g = c.getContext('2d'), P = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
  const B = '#d88aa8', Bd = '#b06a88', Bl = '#f0b4c8', K = '#1e1a20', G = '#9fb4c8';
  P(4, 9, 62, 8, B); P(2, 11, 66, 6, B); P(6, 7, 22, 3, B); P(44, 7, 20, 3, B); P(2, 15, 66, 2, Bd); P(8, 9, 50, 1, Bl);
  P(28, 4, 3, 5, K); P(30, 3, 12, 1, G); P(31, 4, 10, 4, 'rgba(160,190,210,.5)');   // parabrisas
  P(42, 7, 4, 2, K);   // capota plegada
  P(62, 10, 4, 2, '#fff4c0'); P(2, 11, 3, 2, '#c03040');   // faros y piloto
  P(0, 16, 70, 1, K); P(14, 12, 1, 4, Bd); P(36, 12, 1, 4, Bd); P(38, 12, 3, 1, '#888');
  c.wheels = [[14, 17], [56, 17]]; c.px = PX; c.w = w; c.h = h; return c;
}
function extPaint() {
  EXX.sky = extSky(); EXX.skyC = extSky({ cloudy: true, seed: 9 });
  EXX.house = extMansion(); EXX.nb = [11, 12, 13, 14, 15].map(extNeighbor); EXX.maples = [1, 2, 3, 4].map(extMaple); EXX.lamp = extLamp();
  EXX.road = matAsphalt(2400, 360, { seed: 3 }); EXX.walk = matConcrete(2400, 140, { seed: 5, c: [196, 190, 186] }); EXX.lawn = matGrass(2400, 480, { seed: 7 });
  EXX.wall = matWash(2400, 60, [176, 170, 162], { seed: 3 }); EXX.car = extCar();
  /* hojas caídas sobre la acera y la hierba */
  for (const T of [EXX.walk, EXX.lawn]) { const g = T.g, r = mulberry32(5); for (let i = 0; i < 900; i++) { g.fillStyle = cssc(pick3(r, LEAFC), .85); g.beginPath(); g.ellipse(r() * T.w, r() * T.h, 4 + r() * 4, 2 + r() * 2, r() * 3, 0, TAU); g.fill(); } }
}
/* el coche en el mundo: cuerpo pixel, ruedas que giran, Dot al volante (con la mascarilla) */
function extCarDraw(x, z, t, o = {}) {
  const C = EXX.car, cell = Math.max(1, Math.round(C.px * PS(z) * U)), p = toPx(PJ(x, 0, z)), dir = o.flip ? -1 : 1, x0 = Math.round(p[0] - C.w * cell / 2), y0 = Math.round(p[1] - C.h * cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  /* Dot sentada: su sprite recortado asoma por encima de la puerta */
  if (o.driver !== false) { const f = o.f || { legs: 'sit', arms: 'wheel', mask: true, eyes: 'cold' }, d = elencoCanvas('dot', f), dc = pxCell('dot', z); ctx.drawImage(d, 0, 0, d.width, 26, Math.round(p[0] - dir * 6 * cell - d.width * dc / 2), y0 + 9 * cell - 26 * dc + 4 * dc, d.width * dc, 26 * dc); }
  ctx.translate(p[0], 0); ctx.scale(dir, 1); ctx.translate(-p[0], 0); ctx.drawImage(C, x0, y0, C.w * cell, C.h * cell);
  for (const [wx, wy] of C.wheels) { const cx = x0 + wx * cell, cy = y0 + wy * cell, r = 4 * cell; ctx.fillStyle = '#16141a'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#9a9aa8'; ctx.beginPath(); ctx.arc(cx, cy, r * .5, 0, TAU); ctx.fill(); const a = -(o.roll ?? 0); ctx.fillStyle = '#16141a'; for (let k = 0; k < 4; k++) { const an = a + k * PI / 2; ctx.fillRect(Math.round(cx + Math.cos(an) * r * .3 - cell / 2), Math.round(cy + Math.sin(an) * r * .3 - cell / 2), cell, cell); } }
  if (o.lights) { ctx.fillStyle = '#fff4c0'; ctx.fillRect(x0 + 61 * cell, y0 + 8 * cell, 4 * cell, 2 * cell); }
  ctx.restore(); T0();
  if (o.lights) { const q = PJ(x + dir * 210, -60, z); LGT(q[0], q[1], 160 * PS(z), '255,240,190', .3); }
}
/* o: cloud (0–1), tw, car {x, z, ...}, ducks, splash {t0, x, z}, items(put) */
function drawExterior(t, o = {}) {
  const tw = o.tw ?? t, cl = clamp(o.cloud ?? 0);
  lightsBegin(); T0();
  /* cielo y la orilla de enfrente */
  vplane(EXX.sky, [CAM.x - 9000, 30000], [CAM.x + 9000, 30000], -9000, -200); if (cl > .01) vplane(EXX.skyC, [CAM.x - 9000, 30000], [CAM.x + 9000, 30000], -9000, -200, { a: cl });
  /* mansiones al fondo y arces delante de la verja */
  const houses = [[-2400, 0], [-1300, 1], [1300, 2], [2400, 3], [3500, 4], [4600, 0], [5700, 1], [6800, 2], [7900, 3]];
  for (const [x, i] of houses) put(EX.HOUSE + 40, () => bill(EXX.nb[i], x, 0, EX.HOUSE + 40));
  put(EX.HOUSE, () => bill(EXX.house, 0, 0, EX.HOUSE));
  hplane(EXX.lawn, EX.X0, EX.X1, EX.FENCE, EX.HOUSE + 200, 0);
  put(EX.FENCE, () => { ctx.strokeStyle = 'rgb(30,30,36)'; ctx.lineWidth = Math.max(1, 2 * PS(EX.FENCE)); ctx.beginPath(); for (let x = Math.floor((CAM.x - 2400) / 30) * 30; x < CAM.x + 2400; x += 30) { if (Math.abs(x) < 120) continue; const a = PJ(x, 0, EX.FENCE), b = PJ(x, -120, EX.FENCE); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } for (const y of [-110, -20]) { const a = PJ(CAM.x - 2400, y, EX.FENCE), b = PJ(CAM.x + 2400, y, EX.FENCE); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); });
  for (let k = Math.floor((CAM.x - 2600) / 520); k * 520 < CAM.x + 2600; k++) { const x = k * 520 + 160; if (Math.abs(x) < 420) continue; put(EX.WALK - 20, () => bill(EXX.maples[((k % 4) + 4) % 4], x, 0, EX.WALK - 20)); }
  for (let k = Math.floor((CAM.x - 2600) / 900); k * 900 < CAM.x + 2600; k++) { const x = k * 900 + 420; put(EX.R1 + 20, () => bill(EXX.lamp, x, 0, EX.R1 + 20)); }
  /* acera, calzada, el pretil y el lago */
  for (let k = Math.floor((CAM.x - 4000) / 2400); k * 2400 < CAM.x + 4000; k++) { const a = k * 2400, b = a + 2400; hplane(EXX.walk, a, b, EX.R1, EX.FENCE, 0); hplane(EXX.road, a, b, EX.R0, EX.R1, 0); }
  { const P = poly3([[CAM.x - 4000, 0, EX.R1], [CAM.x + 4000, 0, EX.R1], [CAM.x + 4000, -14, EX.R1], [CAM.x - 4000, -14, EX.R1]]); if (P) { ctx.fillStyle = 'rgb(150,146,144)'; ctx.fill(P); } }
  /* la línea del centro */
  for (let k = Math.floor((CAM.x - 3000) / 300); k * 300 < CAM.x + 3000; k++) { const P = poly3([[k * 300, 0, 880], [k * 300 + 150, 0, 880], [k * 300 + 150, 0, 870], [k * 300, 0, 870]]); if (P) { ctx.fillStyle = 'rgba(240,226,180,.75)'; ctx.fill(P); } }
  put(EX.WALL, () => { for (let k = Math.floor((CAM.x - 4000) / 2400); k * 2400 < CAM.x + 4000; k++) box3({ x0: k * 2400, x1: k * 2400 + 2400, y0: -40, y1: 0, z0: EX.WALL - 30, z1: EX.WALL }, { front: EXX.wall, top: [196, 190, 182] }); });
  put(EX.LAKE1 - 1, () => {
    waterPlane(tw, { pts: [[CAM.x - 5000, EX.LAKE0], [CAM.x + 5000, EX.LAKE0], [CAM.x + 5000, EX.LAKE1], [CAM.x - 5000, EX.LAKE1]], y: 30, sky: cl > .5 ? [[150, 156, 170], [96, 108, 126]] : [[236, 210, 206], [136, 152, 180]], tint: cl > .5 ? [90, 100, 120] : [120, 140, 170], tintA: .35, zg0: 200, zg1: 600, edge: false,
      rings: o.rings || [], refl: () => { if (o.ducks !== false) for (let i = 0; i < 5; i++) { const x = CAM.x - 900 + ((tw * 14 + i * 330) % 1800), z = 300 + i * 50; pxReflect('ramiro', { blink: blinkAt(tw, i) }, x, 30, z, tw, { a: .3 }); } } });
    if (o.ducks !== false) for (let i = 0; i < 5; i++) { const sc = o.scatter !== undefined && tw > o.scatter ? tw - o.scatter : 0, x = CAM.x - 900 + ((tw * 14 + i * 330) % 1800) + sc * (i % 2 ? 260 : -260), z = 300 + i * 50 + sc * 40; pxDraw('ramiro', { quack: sc > 0 && Math.floor(tw * 6 + i) % 2 === 0, chick: i === 4 }, x, -30 + (sc > 0 ? Math.abs(Math.sin(sc * 9)) * 12 : 0), z, {}); }
    if (o.splash) { const a = tw - o.splash.t0; if (a > 0 && a < 1.4) { const p = PJ(o.splash.x, 30, o.splash.z), s = PS(o.splash.z); for (let k = 0; k < 18; k++) { const an = -PI / 2 + (hsh(k, 3) - .5) * 2.2, v = 40 + hsh(k, 4) * 80, xx = p[0] + Math.cos(an) * v * a * s, yy = p[1] + (Math.sin(an) * v * a + 200 * a * a) * s; ctx.fillStyle = `rgba(230,240,250,${1 - a / 1.4})`; ctx.fillRect(xx, yy, 3 * s, 3 * s); } } }
  });
  if (o.car) put(o.car.z, () => extCarDraw(o.car.x, o.car.z, t, o.car));
  /* hojas que caen delante de todo */
  put(300, () => leafFall(tw, { x0: CAM.x - 1400, x1: CAM.x + 1400, y0: -900, y1: 40, z0: 500, z1: 1300 }, 40, 21, { wind: o.wind ?? 40 }));
  if (o.items) o.items(put, t);
  flush();
  lightsComp(0);
}
FILM_LOAD.push(['Pintando Lakeview en otoño…', () => extPaint()]);
