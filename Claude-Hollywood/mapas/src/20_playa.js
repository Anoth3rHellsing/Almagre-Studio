/* =====================================================================
   MAPAS DE ALMAGRE · LA PLAYA (zona compartida entre películas)
   Planta (cm, la cámara mira al mar, hacia +z):
     · el paseo marítimo de tablas: z 150…420, a 40 cm sobre la arena (y −40), con barandilla y farolas en z 410;
     · la arena seca de z 420 a 1550 (y 0) y la mojada hasta la orilla, que va y viene alrededor de z 1700;
     · el mar desde la orilla hasta el horizonte; un cabo a la derecha (x 5000…14000, z 9000) con el faro en x 8200;
     · el muelle de madera en x −1800…−1600, de z 1450 a 3600, sobre pilotes (tablero en y −120);
     · la torre del socorrista en (900, z 1150); el chiringuito «La Ola» en (−900, z 900); palmeras en el paseo.
   drawPlaya(t, o): o.ren (0 sucia y rota … 1 renovada), o.sunset (0 mediodía … 1 atardecer), o.items(put, t), o.fx(t), o.umbrellas,
     o.tide (0 … 1: el mar se retira hasta 36 m y deja el fondo al aire, con charcas, estrellas y peces que saltan; «Solo se nada dos veces»).
   Personajes: en la arena y 0 (z 600…1400), en el paseo y 40 (z 200…400), en el agua y 30 (z 1750…1900).
   ===================================================================== */
const PY = { ZB0: 150, ZB1: 420, BY: -40, ZW: 1700, ZS: 1550, TOWER: { x: 900, z: 1150 }, BAR: { x: -900, z: 900 }, PIER: { x0: -1800, x1: -1600, z0: 1450, z1: 3600, y: -120 },
  PALMS: [[-1500, 300], [1600, 320], [-3200, 330], [3300, 300]], LAMPS: [[-2400, 410], [-600, 410], [1200, 410], [2800, 410]],
  UMB: [[-300, 1000, 0], [300, 1250, 1], [1500, 900, 2], [-1300, 1300, 3], [2300, 1200, 0], [-2400, 1000, 1]] };
const PYX = {};
/* la orilla: z de la línea del agua en x (va y viene con un periodo de ~6 s) */
const pyShore = (x, t) => PY.ZW + Math.sin(x * .0016 + 1.3) * 40 + Math.sin(t * 1.05 + x * .0004) * 55;
function paintSand(w, h, seed, wet) { const T = tex(w, h, .9), g = T.g, r = mulberry32(seed); g.fillStyle = wet ? 'rgb(196,170,128)' : 'rgb(238,214,166)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 60; i++) { g.fillStyle = `rgba(${r() < .5 ? '170,140,100' : '255,246,220'},${r() * .35})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; g.strokeStyle = 'rgba(180,150,110,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 60, y - 10, x + 120, y); g.stroke(); }
  return T; }
function paintPalm(seed) { const S = spr([-320, -820, 320, 4], .6), g = S.g, r = mulberry32(seed); g.strokeStyle = 'rgb(130,100,70)'; g.lineCap = 'round';
  for (let k = 0; k < 24; k++) { const u = k / 24, x = Math.sin(u * 1.6) * 60, y = -u * 640; g.lineWidth = 26 - u * 10; g.beginPath(); g.moveTo(Math.sin((k - 1) / 24 * 1.6) * 60, -(k - 1) / 24 * 640); g.lineTo(x, y); g.stroke(); g.strokeStyle = k % 2 ? 'rgb(120,90,62)' : 'rgb(140,110,78)'; }
  const tx = Math.sin(1.6) * 60, ty = -640; for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * .42 + (r() - .5) * .1, L = 240 + r() * 60; g.strokeStyle = 'rgb(60,120,60)'; g.lineWidth = 5; g.beginPath(); g.moveTo(tx, ty); const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .5 + 120; g.quadraticCurveTo(tx + Math.cos(a) * L * .5, ty - 60, ex, ey); g.stroke();
    for (let q = 2; q < 16; q++) { const u = q / 16, px = lerp(tx, ex, u), py = lerp(ty - 40 * Math.sin(u * PI), ey, u); g.strokeStyle = cssc(pick3(r, [[70, 140, 70], [90, 160, 80], [50, 110, 60]])); g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a + 1.3) * 40 * (1 - u * .5), py + 40); g.moveTo(px, py); g.lineTo(px + Math.cos(a - 1.3) * 40 * (1 - u * .5), py + 40); g.stroke(); } }
  for (const [dx, dy] of [[-14, 4], [12, 8], [0, 14]]) { g.fillStyle = 'rgb(110,80,40)'; g.beginPath(); g.arc(tx + dx, ty + dy, 13, 0, TAU); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S; }
/* la torre del socorrista: ren 0 gris y rota; ren 1 roja y blanca con su bandera */
function paintTowerPY(ren) { const S = spr([-160, -520, 160, 4], 1), g = S.g, wood = ren ? 'rgb(236,236,230)' : 'rgb(150,140,124)', red = ren ? 'rgb(214,50,50)' : 'rgb(130,110,96)';
  g.strokeStyle = wood; g.lineWidth = 14; for (const [a, b] of [[-110, -70], [110, 70]]) { g.beginPath(); g.moveTo(a, 0); g.lineTo(b, -300); g.stroke(); } g.lineWidth = 8; g.beginPath(); g.moveTo(-96, -90); g.lineTo(96, -200); g.moveTo(96, -90); g.lineTo(-96, -200); g.stroke();
  g.fillStyle = wood; g.fillRect(-120, -310, 240, 20); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? red : wood; g.fillRect(-100 + i * 33.3, -440, 33.3, 130); } g.fillStyle = 'rgb(40,50,60)'; g.fillRect(-70, -420, 140, 50);
  g.fillStyle = red; g.beginPath(); g.moveTo(-130, -440); g.lineTo(130, -440); g.lineTo(100, -490); g.lineTo(-100, -490); g.closePath(); g.fill();
  g.strokeStyle = wood; g.lineWidth = 6; for (let y = -40; y > -300; y -= 40) { g.beginPath(); g.moveTo(130, y); g.lineTo(170, y - 10); g.stroke(); }
  if (!ren) { g.fillStyle = 'rgba(60,50,40,.6)'; g.fillRect(-20, -440, 60, 40); g.strokeStyle = 'rgba(60,50,40,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-90, -420); g.lineTo(-40, -330); g.stroke(); }
  return S; }
/* el chiringuito «La Ola»: caseta de madera con tejado de cañizo; ren 0 con persiana cerrada y pintada; ren 1 abierto */
function paintBarPY(ren) { const S = spr([-280, -380, 280, 4], .9), g = S.g, r = mulberry32(ren ? 301 : 302);
  g.fillStyle = ren ? 'rgb(90,170,200)' : 'rgb(120,130,130)'; g.fillRect(-240, -250, 480, 250); g.fillStyle = ren ? 'rgb(250,246,236)' : 'rgb(170,166,156)'; for (let x = -240; x < 240; x += 40) g.fillRect(x, -250, 6, 250);
  for (let i = 0; i < 90; i++) { g.strokeStyle = cssc(pick3(r, [[200, 170, 110], [180, 150, 96], [220, 190, 130]])); g.lineWidth = 3; const x = -270 + r() * 540; g.beginPath(); g.moveTo(x, -360); g.lineTo(x + (r() - .5) * 20, -246); g.stroke(); }
  g.fillStyle = ren ? 'rgb(250,246,236)' : 'rgb(150,146,136)'; g.fillRect(-250, -380, 500, 40); g.fillStyle = ren ? 'rgb(30,110,160)' : 'rgb(90,90,90)'; g.font = '700 30px "Pacifico", cursive'; g.textAlign = 'center'; g.fillText('La Ola', 0, -350);
  if (ren) { g.fillStyle = 'rgb(70,50,40)'; g.fillRect(-200, -200, 400, 110); g.fillStyle = 'rgb(250,214,150)'; g.fillRect(-190, -190, 380, 90); for (let i = 0; i < 6; i++) { g.fillStyle = ['rgb(250,120,60)', 'rgb(90,180,90)', 'rgb(240,200,60)'][i % 3]; g.fillRect(-170 + i * 60, -150, 30, 50); } g.fillStyle = 'rgb(150,100,60)'; g.fillRect(-240, -90, 480, 22); }
  else { g.fillStyle = 'rgb(110,112,110)'; g.fillRect(-200, -200, 400, 130); g.strokeStyle = 'rgb(90,92,90)'; for (let y = -195; y < -70; y += 10) { g.beginPath(); g.moveTo(-200, y); g.lineTo(200, y); g.stroke(); } g.fillStyle = 'rgb(60,60,70)'; g.font = '700 26px "Caveat", cursive'; g.fillText('CERRADO', 0, -130); }
  return S; }
function paintUmbPY(c) { const S = spr([-130, -230, 130, 4], 1.2), g = S.g; g.strokeStyle = 'rgb(220,220,214)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -200); g.stroke();
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgb(250,248,240)' : cssc(c); g.beginPath(); g.moveTo(0, -224); g.lineTo(-120 + i * 30, -170); g.lineTo(-90 + i * 30, -170); g.closePath(); g.fill(); }
  g.fillStyle = cssc(c); g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(-120 + i * 30, -170 + (i % 2) * 6); g.lineTo(120, -166); g.lineTo(-120, -166); g.fill(); return S; }
function paintTrashPY(seed) { const S = spr([-60, -40, 60, 2], 2), g = S.g, r = mulberry32(seed); for (let i = 0; i < 4; i++) { const k = (r() * 3) | 0; g.save(); g.translate((r() - .5) * 90, -8); g.rotate((r() - .5) * 1.4);
    if (k === 0) { g.fillStyle = 'rgba(120,180,140,.8)'; g.fillRect(-14, -5, 28, 10); g.fillRect(14, -3, 6, 6); } else if (k === 1) { g.fillStyle = 'rgb(60,60,66)'; g.beginPath(); g.ellipse(0, -8, 22, 14, 0, 0, TAU); g.fill(); } else { g.fillStyle = 'rgb(220,214,196)'; g.fillRect(-10, -8, 20, 14); } g.restore(); } return S; }
function paintCape() { const S = spr([-5000, -1400, 5000, 2], .1), g = S.g, r = mulberry32(310); g.fillStyle = 'rgb(110,140,120)'; g.beginPath(); g.moveTo(-5000, 0); for (let x = -5000; x <= 5000; x += 200) g.lineTo(x, -300 - Math.max(0, 900 - Math.abs(x - 1500) * .3) - r() * 60); g.lineTo(5000, 0); g.closePath(); g.fill();
  g.fillStyle = 'rgb(176,160,130)'; g.fillRect(-5000, -60, 10000, 60); return S; }
function paintLighthouse() { const S = spr([-90, -760, 90, 2], .5), g = S.g; for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? 'rgb(214,60,50)' : 'rgb(250,248,240)'; const y0 = -i * 90, w0 = 70 - i * 6, w1 = 70 - (i + 1) * 6; g.beginPath(); g.moveTo(-w0, y0); g.lineTo(w0, y0); g.lineTo(w1, y0 - 90); g.lineTo(-w1, y0 - 90); g.closePath(); g.fill(); }
  g.fillStyle = 'rgb(40,40,46)'; g.fillRect(-40, -700, 80, 14); g.fillStyle = 'rgb(255,236,170)'; g.fillRect(-28, -690, 56, 40); g.fillStyle = 'rgb(214,60,50)'; g.beginPath(); g.moveTo(-46, -690); g.lineTo(46, -690); g.lineTo(0, -750); g.closePath(); g.fill(); return S; }
function paintClouds(seed) { const c = mk(1400, 400), g = c.getContext('2d'), r = mulberry32(seed); for (let i = 0; i < 9; i++) { const x = r() * 1400, y = 60 + r() * 220, w = 120 + r() * 220; for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(x + (k - 3) * w * .2, y - Math.sin(k / 5 * PI) * w * .12, w * .22, w * .14, 0, 0, TAU); g.fill(); } } return c; }
function playaPaint() {
  PYX.sand = paintSand(1200, 1200, 320, false); PYX.wet = paintSand(1200, 400, 321, true); PYX.deck = matWood(1200, 270, { seed: 322, c: [176, 136, 92], plank: 30 }); texShade(PYX.deck, [200, 170, 140], .15);
  PYX.palm = [0, 1].map(i => paintPalm(330 + i)); PYX.tower = [paintTowerPY(0), paintTowerPY(1)]; PYX.bar = [paintBarPY(0), paintBarPY(1)];
  PYX.umb = [[220, 60, 60], [40, 130, 200], [250, 190, 40], [60, 170, 120]].map(paintUmbPY); PYX.trash = [0, 1, 2].map(i => paintTrashPY(340 + i));
  PYX.cape = paintCape(); PYX.light = paintLighthouse(); PYX.clouds = paintClouds(350); PYX.farol = typeof paintFarolPZ === 'function' ? paintFarolPZ() : null;
}
/* el muelle de madera sobre pilotes (ren 0: tablas que faltan) */
function pyPier(t, ren) {
  const P = PY.PIER, n = 18; for (let i = n - 1; i >= 0; i--) { const z0 = lerp(P.z0, P.z1, i / n), z1 = lerp(P.z0, P.z1, (i + 1) / n);
    for (const x of [P.x0 + 10, P.x1 - 10]) { const a = PJ(x, P.y, z0), b = PJ(x, 60, z0); ctx.strokeStyle = 'rgb(90,70,52)'; ctx.lineWidth = Math.max(1, 8 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (ren < .5 && hsh(i, 41) < .3) continue;
    const Q = poly3([[P.x0, P.y, z1], [P.x1, P.y, z1], [P.x1, P.y, z0], [P.x0, P.y, z0]]); if (Q) { ctx.fillStyle = cssc(mixc([130, 110, 90], [186, 146, 100], ren)); ctx.fill(Q); }
    const F = poly3([[P.x0, P.y, z0], [P.x1, P.y, z0], [P.x1, P.y + 14, z0], [P.x0, P.y + 14, z0]]); if (F) { ctx.fillStyle = 'rgb(110,84,60)'; ctx.fill(F); }
    for (const x of [P.x0, P.x1]) { const a = PJ(x, P.y, z0), b = PJ(x, P.y - 90, z0), c = PJ(x, P.y - 90, z1); ctx.strokeStyle = 'rgb(120,96,70)'; ctx.lineWidth = Math.max(1, 3 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); } }
}
/* gaviotas: uves que planean (función de t) */
function pyGulls(t, n = 7) { ctx.strokeStyle = 'rgba(250,250,250,.95)'; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const z = 3000 + hsh(i, 1) * 5000, x = ((hsh(i, 2) * 12000 + t * (80 + hsh(i, 3) * 60)) % 12000) - 6000 + CAM.x, y = -900 - hsh(i, 4) * 900 + Math.sin(t * .7 + i) * 60, p = PJ(x, y, z), s = PS(z) * 40, f = Math.sin(t * 6 + i * 2) * .5;
  ctx.lineWidth = Math.max(1, s * .12); ctx.beginPath(); ctx.moveTo(p[0] - s, p[1] - s * (.3 + f * .4)); ctx.quadraticCurveTo(p[0] - s * .4, p[1] - s * .5, p[0], p[1]); ctx.quadraticCurveTo(p[0] + s * .4, p[1] - s * .5, p[0] + s, p[1] - s * (.3 + f * .4)); ctx.stroke(); } ctx.lineCap = 'butt'; }
/* el fondo del mar al aire cuando baja la marea: charcas que brillan, estrellas, conchas y peces que saltan (TD = cuánto se retiró) */
function pySeabed(t, TD) {
  for (let i = 0; i < 26; i++) { const z = PY.ZW + 80 + hsh(i, 41) * (TD - 120), x = CAM.x + (hsh(i, 42) - .5) * 5000; if (z > PY.ZW + TD - 60) continue;
    const P = poly3(Array.from({ length: 10 }, (_, k) => { const a = k / 10 * TAU, r = (60 + hsh(i, 43) * 140) * (1 + .2 * Math.sin(a * 3 + i)); return [x + Math.cos(a) * r * 1.8, -.5, z + Math.sin(a) * r * .7]; }));
    if (P) { ctx.fillStyle = 'rgba(120,190,200,.75)'; ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.stroke(P); } }
  for (let i = 0; i < 40; i++) { const z = PY.ZW + 40 + hsh(i, 44) * (TD - 80), x = CAM.x + (hsh(i, 45) - .5) * 4000; if (z > PY.ZW + TD - 40) continue; const p = PJ(x, 0, z), s = PS(z), k = i % 4;
    if (k === 0) { ctx.fillStyle = 'rgb(236,120,80)'; ctx.beginPath(); for (let a = 0; a < 10; a++) { const r = (a % 2 ? 4 : 10) * s, an = a / 10 * TAU - PI / 2; ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r * .5); } ctx.closePath(); ctx.fill(); }
    else if (k === 1) { ctx.fillStyle = 'rgb(250,236,220)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 3 * s, 0, PI, 0); ctx.fill(); }
    else { const per = 1.6 + hsh(i, 46), ph = ((t + hsh(i, 47) * per) % per) / per, up = ph < .3 ? Math.sin(ph / .3 * PI) * 30 * s : 0, q = [p[0], p[1] - up];
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ph < .3 ? (ph / .3 - .5) * 2.4 : (i % 2 ? .2 : -.2)); ctx.fillStyle = k === 2 ? 'rgb(200,210,220)' : 'rgb(250,170,70)'; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-14 * s, -4 * s); ctx.lineTo(-14 * s, 4 * s); ctx.closePath(); ctx.fill(); ctx.restore(); } }
}
function drawPlaya(t, o = {}) {
  lightsBegin(); T0();
  const ren = clamp(o.ren ?? 1), SU = clamp(o.sunset ?? 0), hz = PJ(0, 0, 1e6)[1], TD = clamp(o.tide ?? 0) * 3600;
  /* cielo, sol y nubes */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = toPx([0, hz])[1], sk = ctx.createLinearGradient(0, 0, 0, top); sk.addColorStop(0, cssc(mixc([90, 160, 220], [60, 60, 120], SU))); sk.addColorStop(.7, cssc(mixc([170, 210, 240], [240, 140, 120], SU))); sk.addColorStop(1, cssc(mixc([236, 240, 236], [255, 200, 130], SU))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, Math.max(1, top + 2)); ctx.globalAlpha = .8 - SU * .3; ctx.drawImage(PYX.clouds, ((-CAM.x * .02 + t * 4) % 1400) - 1400, 0, 1400 * W / 1400, 400 * H / 900); ctx.drawImage(PYX.clouds, ((-CAM.x * .02 + t * 4) % 1400), 0, W, 400 * H / 900); ctx.restore(); T0();
  const sun = PJ(CAM.x * .2 + 1800 - SU * 600, lerp(-14000, -1200, SU), 60000), sr = lerp(60, 90, SU); { const g = ctx.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], sr * 4); g.addColorStop(0, cssc(mixc([255, 255, 230], [255, 220, 150], SU), .9)); g.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = g; ctx.fillRect(sun[0] - sr * 4, sun[1] - sr * 4, sr * 8, sr * 8); ctx.fillStyle = cssc(mixc([255, 252, 236], [255, 160, 90], SU)); ctx.beginPath(); ctx.arc(sun[0], sun[1], sr * .4, 0, TAU); ctx.fill(); }
  /* gaviotas que cruzan, cada tanto */
  bandada(t, Math.floor(t / 18) * 18 + 3, 10, { y: .2 + hsh(Math.floor(t / 18), 2) * .1, n: 4, col: mixc([60, 66, 80], [40, 30, 40], SU), dir: hsh(Math.floor(t / 18), 3) < .5 ? 1 : -1, size: .01 });
  /* el cabo con el faro */
  bill(PYX.cape, 9500, 0, 9000); bill(PYX.light, 8200, -330, 9000);
  if (SU > .3) { const p = PJ(8200, -1000, 9000), a = t * .9; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,236,170,${(SU - .3) * .3})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a) * 900, p[1] - 30 + Math.sin(a) * 40); ctx.lineTo(p[0] + Math.cos(a + .08) * 900, p[1] + 30 + Math.sin(a) * 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* el mar: degradado hacia el horizonte, reflejo del sol y crestas que avanzan */
  { const sh = PJ(0, 0, PY.ZW + 200 + TD)[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const a = toPx([0, hz])[1], b = toPx([0, sh])[1] + 40, gr = ctx.createLinearGradient(0, a, 0, b); gr.addColorStop(0, cssc(mixc([60, 110, 170], [110, 80, 120], SU))); gr.addColorStop(.6, cssc(mixc([50, 150, 180], [170, 110, 120], SU))); gr.addColorStop(1, cssc(mixc([90, 200, 200], [220, 150, 120], SU))); ctx.fillStyle = gr; ctx.fillRect(0, a, W, b - a); ctx.restore(); T0(); }
  for (let i = 0; i < 60; i++) { const z = 2500 + hsh(i, 1) * 30000, x = sun[0] / PS(z) + CAM.x + (hsh(i, 2) - .5) * z * .08, p = PJ(x, 0, z); if (Math.sin(t * 2 + i * 1.7) < .3) continue; ctx.fillStyle = cssc(mixc([255, 255, 240], [255, 200, 140], SU), .7); ctx.fillRect(p[0] - 12 * PS(z) * 10, p[1], 24 * PS(z) * 10, Math.max(.6, PS(z) * 6)); }
  for (let k = 0; k < 4; k++) { const ph = (t / 6 + k / 4) % 1, z = lerp(5200 + TD, PY.ZW + 60 + TD, ph), a = Math.sin(ph * PI) * .5; ctx.strokeStyle = `rgba(250,252,255,${a})`; ctx.lineWidth = Math.max(.8, 3 * PS(z)); ctx.beginPath(); for (let x = CAM.x - 6000; x <= CAM.x + 6000; x += 200) { const p = PJ(x, 0, z + Math.sin(x * .002 + k) * 40); x === CAM.x - 6000 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
  /* arena mojada, la orilla que va y viene y su espuma */
  for (let k = Math.floor((CAM.x - 6000) / 1200); k * 1200 < CAM.x + 6000; k++) hplane(PYX.wet, k * 1200, k * 1200 + 1200, PY.ZS, PY.ZW + 120 + TD, 0);
  if (TD > 1) pySeabed(t, TD);
  { const pts = []; for (let x = CAM.x - 6000; x <= CAM.x + 6000; x += 150) pts.push([x, 0, pyShore(x, t) + TD]); const back = [[CAM.x + 6000, 0, PY.ZW + 400 + TD], [CAM.x - 6000, 0, PY.ZW + 400 + TD]], P = poly3(pts.concat(back)); if (P) { ctx.fillStyle = cssc(mixc([110, 200, 200], [230, 160, 130], SU), .85); ctx.fill(P); }
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(q[0], 0, q[2] + 40 + Math.sin(t * 2 + q[0] * .01) * 10); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  for (let k = Math.floor((CAM.x - 6000) / 1200); k * 1200 < CAM.x + 6000; k++) hplane(PYX.sand, k * 1200, k * 1200 + 1200, PY.ZB1, PY.ZS + 10, 0);
  /* el paseo marítimo (tablas, canto, barandilla) */
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { hplane(PYX.deck, k * 1200, k * 1200 + 1200, PY.ZB0, PY.ZB1, PY.BY); if (CAM.z + 12 < PY.ZB0) hplane(PYX.deck, k * 1200, k * 1200 + 1200, PY.ZB0 - (PY.ZB1 - PY.ZB0), PY.ZB0 + 6, PY.BY); const F = poly3([[k * 1200, PY.BY, PY.ZB1], [k * 1200 + 1200, PY.BY, PY.ZB1], [k * 1200 + 1200, 0, PY.ZB1], [k * 1200, 0, PY.ZB1]]); if (F) { ctx.fillStyle = 'rgb(140,104,70)'; ctx.fill(F); } }
  if (ren < 1) for (let i = 0; i < 12; i++) { const x = (hsh(i, 51) - .5) * 8000, z = lerp(PY.ZB0 + 40, PY.ZB1 - 40, hsh(i, 52)), P = poly3([[x, PY.BY - .5, z + 30], [x + 120, PY.BY - .5, z + 30], [x + 120, PY.BY - .5, z], [x, PY.BY - .5, z]]); if (P) { ctx.fillStyle = `rgba(40,30,24,${(1 - ren) * .9})`; ctx.fill(P); } }
  /* la barandilla solo si la cámara está antes de ella (si no, sus postes salen gigantes delante) */
  if (CAM.z < PY.ZB1 - 20) put(PY.ZB1 - 8, () => { ctx.strokeStyle = cssc(mixc([110, 100, 90], [250, 248, 240], ren)); for (let x = Math.floor((CAM.x - 4000) / 160) * 160; x < CAM.x + 4000; x += 160) { if (ren < .5 && hsh(x, 61) < .25) continue; const a = PJ(x, PY.BY, PY.ZB1 - 8), b = PJ(x, PY.BY - 100, PY.ZB1 - 8); ctx.lineWidth = Math.max(1, 5 * PS(PY.ZB1)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const y of [-100, -60]) { ctx.lineWidth = Math.max(1, 4 * PS(PY.ZB1)); ctx.beginPath(); let on = false; for (let x = CAM.x - 4000; x < CAM.x + 4000; x += 160) { const p = PJ(x, PY.BY + y, PY.ZB1 - 8), gap = ren < .5 && hsh(Math.floor(x / 160), 62 + y) < .2; if (gap) { on = false; continue; } on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; } ctx.stroke(); } });
  PY.LAMPS.forEach(([x, z]) => put(z, () => { if (PYX.farol) bill(PYX.farol, x, PY.BY, z); if (SU > .4) { const p = PJ(x, PY.BY - 390, z); LGT(p[0], p[1], 260 * PS(z), '255,214,150', (SU - .4) * .9); } }));
  /* el muelle, las palmeras, la torre, el chiringuito, sombrillas y basura */
  put(PY.PIER.z0, () => pyPier(t, ren));
  PY.PALMS.forEach(([x, z], i) => put(z, () => billViento(PYX.palm[i % 2], x, PY.BY, z, t, { amp: 30, rigid: .25, n: 16 })));
  put(PY.TOWER.z, () => { if (ren > .5) banderaViento(t, PY.TOWER.x + 60, -600, PY.TOWER.z, 90, 50, [230, 70, 60], { pole: 180 }); if (ren < 1) bill(PYX.tower[0], PY.TOWER.x, 0, PY.TOWER.z); if (ren > 0) bill(PYX.tower[1], PY.TOWER.x, 0, PY.TOWER.z, { a: ren }); ctx.globalAlpha = 1;
    if (ren > .5) { const p = PJ(PY.TOWER.x - 100, -490, PY.TOWER.z), s = PS(PY.TOWER.z), q = PJ(PY.TOWER.x - 100, -620, PY.TOWER.z); ctx.strokeStyle = 'rgb(60,60,60)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(70,190,90)'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); for (let i = 0; i <= 6; i++) ctx.lineTo(q[0] + i * 10 * s, q[1] + Math.sin(t * 5 - i) * 3 * s); ctx.lineTo(q[0] + 60 * s, q[1] + 36 * s); ctx.lineTo(q[0], q[1] + 36 * s); ctx.closePath(); ctx.fill(); } });
  put(PY.BAR.z, () => { if (ren < 1) bill(PYX.bar[0], PY.BAR.x, 0, PY.BAR.z); if (ren > 0) bill(PYX.bar[1], PY.BAR.x, 0, PY.BAR.z, { a: ren }); ctx.globalAlpha = 1; if (ren > .5 && SU > .3) { const p = PJ(PY.BAR.x, -150, PY.BAR.z - 10); LGT(p[0], p[1], 300 * PS(PY.BAR.z), '255,200,130', .5 * SU); } });
  if (o.umbrellas ?? ren > .5) PY.UMB.forEach(([x, z, c]) => put(z, () => { const T = poly3([[x - 60, -.5, z + 40], [x + 60, -.5, z + 40], [x + 60, -.5, z - 60], [x - 60, -.5, z - 60]]); if (T) { ctx.fillStyle = ['rgba(240,120,150,.9)', 'rgba(90,170,230,.9)', 'rgba(250,220,90,.9)', 'rgba(120,210,150,.9)'][c]; ctx.fill(T); } bill(PYX.umb[c], x, 0, z, { a: o.umbrellas !== undefined ? 1 : clamp((ren - .5) * 2) }); }));
  if (ren < 1) for (let i = 0; i < 18; i++) { const x = (hsh(i, 71) - .5) * 7000, z = 600 + hsh(i, 72) * 1000; put(z, () => bill(PYX.trash[i % 3], x, 0, z, { a: 1 - ren })); }
  if (o.items) o.items(put, t);
  flush();
  pyGulls(t);
  if (o.fx) o.fx(t);
  if (SU > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [250, 190, 170], SU)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
