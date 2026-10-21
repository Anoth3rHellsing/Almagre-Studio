/* =====================================================================
   EL JURAMENTO ROTO · EL PÁRAMO DEL NORTE (y la ruina donde se esconde Lucio)
   Colinas de brezo morado bajo un cielo enorme, un sendero de tierra, piedras en pie y una ruina: un arco de piedra
   con un trozo de muro. Viento que peina el brezo; niebla baja; la luna.
   Planta (cm; la cámara mira hacia +z; el suelo está en y 0):
     · el sendero va de (−300, z 300) a (500, z 3000), serpenteando;
     · la ruina: el arco en (600, z 1900) (pilares en x 420 y 780, clave en y −420), el muro de x 780 a 1400; las piedras en pie en RU.STONES;
     · colinas en z 6000…20000; el brezo en matas por todo el suelo.
   drawParamo(t, o): o.hour (oriLight), o.mist (0…1), o.moon (false | {…}), o.wind, o.snow, o.items(put, t), o.fx0(t), o.fx(t).
   Personajes: en el suelo y 0 (z 600…2400).
   ===================================================================== */
const RU = { ARCH: { x: 600, z: 1900, x0: 420, x1: 780, top: -420 }, WALL: { x0: 780, x1: 1400, z: 1920, h: 220 }, STONES: [[-900, 2300, 260], [-1300, 2600, 200], [-600, 2900, 230], [1700, 2600, 280]] };
const RUX = {};
function paramoHills() { const S = spr([-30000, -3000, 30000, 30], .03), g = S.g, r = mulberry32(7701);
  for (const [base, c, amp, f] of [[-1400, [110, 104, 130], 1600, .00025], [-700, [86, 90, 96], 900, .0004], [-300, [70, 70, 64], 500, .0007]]) { g.fillStyle = cssc(c); g.beginPath(); g.moveTo(-30000, 30); for (let x = -30000; x <= 30000; x += 200) g.lineTo(x, base - amp * (.5 + .5 * Math.sin(x * f + base)) * (.6 + .4 * Math.sin(x * f * 2.3))); g.lineTo(30000, 30); g.closePath(); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .3, .2); return S; }
function paramoHeather() { const T = tex(1200, 1200, .8), g = T.g, r = mulberry32(7702); g.fillStyle = 'rgb(92,84,70)'; g.fillRect(0, 0, 1200, 1200);
  for (let i = 0; i < 70; i++) { const x = r() * 1200, y = r() * 1200, rr = 50 + r() * 140, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${pick3(r, ['130,80,120', '90,110,70', '120,100,70'])},.55)`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = cssc(pick3(r, [[150, 90, 140], [120, 70, 120], [90, 110, 70], [140, 120, 80]]), .7); g.fillRect(r() * 1200, r() * 1200, 2 + r() * 2, 1.5); }
  wcTex(g, T.c.width, T.c.height, .25, .3); return T; }
function paramoClump(seed) { const S = spr([-90, -70, 90, 4], 1.4), g = S.g, r = mulberry32(7710 + seed);
  for (let i = 0; i < 60; i++) { const x = (r() - .5) * 160, h = 20 + r() * 50; g.strokeStyle = cssc(pick3(r, [[96, 110, 70], [80, 96, 60], [110, 120, 80]])); g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + (r() - .5) * 10, -h * .6, x + (r() - .5) * 16, -h); g.stroke(); if (r() < .5) { g.fillStyle = cssc(pick3(r, [[176, 110, 170], [150, 90, 150], [196, 140, 190]])); g.fillRect(x - 2, -h - 2, 4, 6); } }
  return S; }
function paramoArch() { const S = spr([-260, -500, 260, 6], 1), g = S.g, r = mulberry32(7720), stone = (x, y, w, h) => { g.fillStyle = cssc(shc([140, 134, 124], (r() - .5) * .2)); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(50,46,44,.6)'; g.lineWidth = 2; g.strokeRect(x, y, w, h); };
  for (const x0 of [-200, 130]) for (let y = -40; y > -360; y -= 40) stone(x0 + (r() - .5) * 6, y, 70, 40);
  for (let k = 0; k < 9; k++) { const a = PI + k / 8 * PI, x = Math.cos(a) * 170, y = -360 + Math.sin(a) * 120; g.save(); g.translate(x, y); g.rotate(a + PI / 2); stone(-22, -30, 44, 60); g.restore(); }
  g.fillStyle = 'rgba(80,110,60,.7)'; for (let i = 0; i < 40; i++) g.fillRect(-200 + r() * 400, -440 + r() * 400, 6, 4);
  wcTex(g, S.c.width, S.c.height, .3, .3); return S; }
function paramoStone(seed) { const S = spr([-70, -300, 70, 4], 1.2), g = S.g; wcWash(g, [[-60, 4], [-66, -150], [-40, -280], [10, -296], [50, -240], [62, -100], [56, 4]], [120, 116, 110], .95, { reserve: false, seed, amt: 3, edge: true }); g.fillStyle = 'rgba(90,120,70,.6)'; g.fillRect(-50, -60, 40, 20); wcTex(g, S.c.width, S.c.height, .3, .3); return S; }
function paramoPaint() { RUX.hills = paramoHills(); RUX.ground = paramoHeather(); RUX.clumps = [1, 2, 3].map(paramoClump); RUX.arch = paramoArch(); RUX.stone = [1, 2].map(paramoStone); RUX.wall = ptAshlar(700, 240, 7730, [140, 134, 124]); RUX.fog = LGX.fog || ORX.fog; RUX.snow = PRX.snow || prcSnow(); RUX.clouds = [1, 2, 3].map(i => oriCloud(i + 60, true)); }
function drawParamo(t, o = {}) {
  lightsBegin(); T0(); EMIT = []; const put = putz;
  const L = oriLight(o.hour ?? 22), night = L.night, wind = o.wind ?? .6, snow = clamp(o.snow ?? 0);
  GLOWK = clamp(night * 1.15 + .12);
  cielo(L.top, L.bot); estrellas(t, clamp((night - .4) * 1.6), toPx([0, PJ(0, 0, 1e6)[1]])[1]);
  if (o.moon !== false && (o.moon || night > .5)) lunaCielo(t, { x: 2400, y: -12000, r: 36, ...(o.moon || {}), sky: cssc(L.top) });
  for (let i = 0; i < 5; i++) { const z = 30000 + i * 5000, x = ((hsh(i, 1) * 60000 + t * (40 + wind * 200)) % 60000) - 30000 + CAM.x * .6; ctx.globalAlpha = .55 * (o.clouds ?? .6); bill(RUX.clouds[i % 3], x, -11000 - i * 1200, z, { k: 12 }); ctx.globalAlpha = 1; }
  bill(RUX.hills, CAM.x * .2, 0, 14000, { k: 1 });
  for (let k = Math.floor((CAM.x - 9000) / 1200); k * 1200 < CAM.x + 9000; k++) hplane(RUX.ground, k * 1200, k * 1200 + 1200, 0, 14000, 0);
  if (snow > .01) { ctx.globalAlpha = snow; for (let k = Math.floor((CAM.x - 9000) / 900); k * 900 < CAM.x + 9000; k++) hplane(RUX.snow, k * 900, k * 900 + 900, 0, 14000, -.3); ctx.globalAlpha = 1; }
  /* el sendero */
  { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, x = lerp(-300, 500, u) + Math.sin(u * 7) * 160, z = lerp(300, 3600, u); pts.push([x, z]); } const L1 = pts.map(([x, z]) => [x - 60, -.4, z]), R1 = pts.map(([x, z]) => [x + 60, -.4, z]).reverse(), P = poly3(L1.concat(R1)); if (P) { ctx.fillStyle = cssc(mixc([140, 116, 86], [220, 226, 240], snow * .7), .85); ctx.fill(P); } }
  /* matas de brezo que se mecen */
  for (let i = 0; i < 80; i++) { const near = i < 18, side = hsh(i, 4) < .5 ? -1 : 1, x = near ? CAM.x + side * (520 + hsh(i, 1) * 900) : CAM.x + (hsh(i, 1) - .5) * 6000, z = near ? CAM.z + 300 + hsh(i, 2) * 700 : 900 + hsh(i, 2) * 4000; put(z, () => oriSway(RUX.clumps[i % 3], x, z, wind, t * 1.4 + i, { k: (near ? 1.2 : .8) + hsh(i, 3) * .5 })); }
  /* la ruina y las piedras en pie */
  put(RU.ARCH.z, () => bill(RUX.arch, RU.ARCH.x, 0, RU.ARCH.z, { k: 1.4 }));
  put(RU.WALL.z, () => { box3({ x0: RU.WALL.x0, x1: RU.WALL.x1, y0: -RU.WALL.h, y1: 0, z0: RU.WALL.z, z1: RU.WALL.z + 60 }, { front: RUX.wall, top: [150, 144, 134] }); for (let i = 0; i < 6; i++) { const x = RU.WALL.x0 + 60 + i * 100, h = RU.WALL.h - (hsh(i, 9) * 80); const p = PJ(x, -h, RU.WALL.z - 1), q = PJ(x + 90, -RU.WALL.h - 5, RU.WALL.z - 1); if (hsh(i, 8) < .4) { ctx.fillStyle = cssc(L.top); ctx.fillRect(p[0], q[1], q[0] - p[0], p[1] - q[1]); } } });
  RU.STONES.forEach(([x, z, h], i) => put(z, () => bill(RUX.stone[i % 2], x, 0, z, { k: h / 260 })));
  if (o.items) o.items(put, t);
  flush();
  if ((o.mist ?? 0) > .01 && RUX.fog) for (let i = 0; i < 10; i++) { const z = 1200 + i * 700, x = ((hsh(i, 61) * 8000 + t * (40 + wind * 120)) % 8000) - 4000 + CAM.x; bill(RUX.fog, x, -20, z, { a: o.mist * .35, k: 3 + hsh(i, 62) * 2 }); } ctx.globalAlpha = 1;
  if (o.fx0) o.fx0(t);
  nieve(t, o.fall ?? 0, wind);
  if (L.tint[0] + L.tint[1] + L.tint[2] < 762) velo(L.tint);
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
