/* =====================================================================
   EL JURAMENTO ROTO · LA SALA COMÚN DE VERDÍN (bajo el lago)
   Una bóveda baja de piedra verdosa hundida bajo el Lago Pabilero: al fondo, dos ojos de buey enormes por donde se ve el agua
   (algas que se mecen, peces, la luz que baja de arriba); a la derecha, la chimenea de fuego verde; sofás bajos de terciopelo,
   una alfombra redonda y faroles de cristal verde colgados de cadenas.
   Planta (cm; la cámara mira hacia +z; el suelo está en y 0):
     · paredes en x ±1000 y el fondo en z 2300; la bóveda arranca en y −380 y tiene la clave en y −620; arcos fajones en z 700, 1300 y 1900;
     · los ojos de buey del fondo: centros en (±470, −300, z 2300), radio 230;
     · la chimenea en la pared derecha (x 1000, z 1150…1550), con el fuego en (950, −40, 1350);
     · los sofás: x −700…−260 y 260…700, de z 1500 a 1640, de cara a la cámara; la mesita en (0, z 1250); la alfombra centrada en (0, z 1250);
     · los faroles: (±420, −430, z 900) y (0, −470, z 1700).
   drawVerdin(t, o): o.fire (0…1), o.lamps (0…1), o.water (0…1 la luz del agua), o.moon (0…1: luz de luna que baja por el agua; o.moonCol 'r,g,b'),
     o.items(put, t), o.fx0(t), o.fx(t).
   Personajes: en el suelo y 0 (z 500…1450); sentados en un sofá, y 40 (z 1520).
   ===================================================================== */
const VD = { X: 1000, ZB: 2300, SPR: -380, KEY: -620, RIBS: [700, 1300, 1900], PORT: [-470, 470], PY: -300, PR: 230, HEARTH: { z0: 1150, z1: 1550 },
  SOFAS: [[-700, -260], [260, 700]], SZ: [1500, 1640], LAMPS: [[-420, -430, 900], [420, -430, 900], [0, -470, 1700]] };
const VDX = {};
function verdinPaint() {
  VDX.floor = ptAshlar(1600, 1600, 7801, [100, 112, 102]); texShade(VDX.floor, [20, 40, 30], .35);
  VDX.wall = ptAshlar(2400, 700, 7802, [112, 128, 118]); texShade(VDX.wall, [20, 50, 40], .3);
  VDX.back = ptAshlar(2000, 700, 7804, [112, 128, 118]); texShade(VDX.back, [20, 50, 40], .3);
  VDX.vault = ptAshlar(2000, 2400, 7803, [84, 98, 90]); texShade(VDX.vault, [10, 30, 24], .5);
  VDX.rug = vdRugTex(); VDX.sofa = vdSofa();
  /* bajo el lago todo rezuma: regueros que bajan de la bóveda, verdín que sube del suelo y manchas */
  for (const [T, sd] of [[VDX.wall, 7805], [VDX.back, 7806]]) texDesgaste(T, { seed: sd, ao: [90, 0, 0, 0], aoA: .45, col: [10, 30, 24], mugre: 120, mugreA: .45, mugreCol: [50, 90, 60], regueros: 26, regY: 0, regCol: [40, 70, 56], manchas: 10, manchaCol: [60, 100, 80] });
  texDesgaste(VDX.floor, { seed: 7807, manchas: 16, manchaR: 120, manchaCol: [60, 90, 80] });
}
/* la alfombra redonda (x −520…520, z 950…1550): anillos verdes y plata, la greca, el medallón con la ola y el flequillo; gastada donde se pisa */
function vdRugTex() { const w = 1040, h = 600, T = tex(w, h, .6), g = T.g, r = mulberry32(7808), cx = w / 2, cy = h / 2, E_ = (k, c) => { g.fillStyle = cssc(c); g.beginPath(); g.ellipse(cx, cy, 520 * k, 300 * k, 0, 0, TAU); g.fill(); };
  E_(1, [214, 210, 186]); E_(.96, [30, 86, 58]); E_(.9, [176, 180, 170]); E_(.87, [24, 70, 50]); E_(.6, [44, 110, 76]); E_(.56, [190, 194, 180]); E_(.53, [30, 86, 58]); E_(.24, [190, 194, 180]); E_(.2, [24, 70, 50]);
  g.strokeStyle = 'rgba(200,206,190,.55)'; g.lineWidth = 6; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, x = cx + Math.cos(a) * 520 * .735, y = cy + Math.sin(a) * 300 * .735; g.beginPath(); g.ellipse(x, y, 22, 13, a, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgb(200,206,190)'; g.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, x = cx - 70 + u * 140, y = cy + Math.sin(u * TAU * 1.5) * 18; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineTo(cx + 70, cy + 30); g.lineTo(cx - 70, cy + 30); g.fill();
  g.strokeStyle = 'rgba(226,222,200,.8)'; g.lineWidth = 2; for (let i = 0; i < 200; i++) { const a = i / 200 * TAU, x = cx + Math.cos(a) * 520, y = cy + Math.sin(a) * 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 12, y + Math.sin(a) * 7); g.stroke(); }
  const gw = g.createRadialGradient(cx, cy + 60, 0, cx, cy + 60, 300); gw.addColorStop(0, 'rgba(220,230,210,.14)'); gw.addColorStop(1, 'rgba(220,230,210,0)'); g.fillStyle = gw; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < .5 ? '10,30,20' : '220,240,220'},${r() * .14})`; g.fillRect(r() * w, r() * h, 2, 2); }
  wcTex(g, T.c.width, T.c.height, .25, .2); return T; }
/* el terciopelo de los sofás: verde con el pelo que brilla a franjas, el capitoné (botones y pliegues en rombo) y el vivo de abajo */
function vdSofa() { const w = 440, h = 64, T = tex(w, h, 2), g = T.g, r = mulberry32(7809); g.fillStyle = 'rgb(42,90,64)'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { g.fillStyle = cssc(shc([42, 90, 64], N2(x * .05, 3) * .14), .8); g.fillRect(x, 0, 2.2, h); }
  g.strokeStyle = 'rgba(16,40,28,.5)'; g.lineWidth = 1; for (let x = -40; x < w + 40; x += 36) { g.beginPath(); g.moveTo(x, 4); g.lineTo(x + 18, 22); g.lineTo(x, 40); g.lineTo(x - 18, 22); g.closePath(); g.stroke(); }
  for (let x = -40; x < w + 40; x += 36) for (const [dx, y] of [[0, 4], [18, 22], [0, 40]]) { g.fillStyle = 'rgb(20,50,34)'; g.beginPath(); g.arc(x + dx, y, 1.8, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,240,210,.4)'; g.beginPath(); g.arc(x + dx - .5, y - .5, .7, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(200,240,210,.12)'; g.fillRect(0, 0, w, 3); g.fillStyle = 'rgb(176,146,80)'; g.fillRect(0, h - 5, w, 2); g.fillStyle = 'rgba(10,30,20,.4)'; g.fillRect(0, h - 3, w, 3);
  wcTex(g, T.c.width, T.c.height, .2, .2); return T; }
/* el agua vista por un ojo de buey (en pantalla: centro c, radio R, s = escala); mk = luz de luna */
function vdAgua(t, c, R, s, i, mk, mcol) {
  ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, c[1] - R, 0, c[1] + R); g.addColorStop(0, 'rgb(46,120,118)'); g.addColorStop(.55, 'rgb(18,64,66)'); g.addColorStop(1, 'rgb(8,30,34)'); ctx.fillStyle = g; ctx.fillRect(c[0] - R, c[1] - R, R * 2, R * 2);
  /* la luz que baja de la superficie */
  ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 4; k++) { const x = c[0] + (k - 1.5) * R * .5 + Math.sin(t * .4 + k * 2 + i) * R * .12, w = R * (.12 + .06 * Math.sin(t * .7 + k));
    const gr = ctx.createLinearGradient(0, c[1] - R, 0, c[1] + R); gr.addColorStop(0, `rgba(${mk > .02 ? mcol : '170,240,220'},${.16 + .1 * mk})`); gr.addColorStop(1, 'rgba(170,240,220,0)'); ctx.fillStyle = gr;
    ctx.beginPath(); ctx.moveTo(x - w * .4, c[1] - R); ctx.lineTo(x + w * .4, c[1] - R); ctx.lineTo(x + w + R * .2, c[1] + R); ctx.lineTo(x - w + R * .2, c[1] + R); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  /* las algas */
  for (let k = 0; k < 7; k++) { const x = c[0] + (k / 6 - .5) * R * 1.8 + (hsh(k, i) - .5) * R * .2, h = R * (.8 + hsh(k, i + 3) * .9), sw = Math.sin(t * 1.1 + k * 1.7 + i) * R * .12;
    ctx.strokeStyle = k % 2 ? 'rgba(24,80,50,.95)' : 'rgba(14,56,40,.95)'; ctx.lineWidth = Math.max(2, (10 + 6 * hsh(k, 9)) * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, c[1] + R); ctx.quadraticCurveTo(x - sw, c[1] + R - h * .5, x + sw * 1.4, c[1] + R - h); ctx.stroke(); }
  /* los peces: siluetas que cruzan despacio */
  for (let k = 0; k < 3; k++) { const per = 9 + k * 3, ph = ((t + k * 4.1 + i * 2.3) % per) / per, dir = k % 2 ? -1 : 1, x = c[0] + dir * lerp(-R * 1.3, R * 1.3, ph), y = c[1] + (k - 1) * R * .38 + Math.sin(t * 1.3 + k) * R * .05, L = (34 + k * 10) * s;
    ctx.fillStyle = 'rgba(10,34,36,.85)'; ctx.beginPath(); ctx.ellipse(x, y, L, L * .34, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - dir * L * .9, y); ctx.lineTo(x - dir * L * 1.5, y - L * .36); ctx.lineTo(x - dir * L * 1.5, y + L * .36); ctx.fill(); }
  /* burbujas */
  ctx.fillStyle = 'rgba(200,250,240,.5)'; for (let k = 0; k < 9; k++) { const ph = ((t * .25 + hsh(k, i + 7)) % 1), x = c[0] + (hsh(k, i + 1) - .5) * R * 1.5 + Math.sin(t * 3 + k) * 3 * s, y = c[1] + R - ph * R * 2; ctx.beginPath(); ctx.arc(x, y, (2 + 2 * hsh(k, 4)) * s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* un farol de cristal verde colgado de su cadena (en el mundo: x, y de la lámpara, z) */
function vdFarol(t, x, y, z, k) {
  const s = PS(z), top = PJ(x, VD.KEY + 20, z), p = PJ(x, y, z), sw = Math.sin(t * .8 + x) * 3 * s;
  ctx.strokeStyle = 'rgb(40,44,40)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(p[0] + sw, p[1] - 30 * s); ctx.stroke();
  const glass = () => { ctx.fillStyle = `rgba(${k > .02 ? '150,240,170' : '40,70,50'},${.55 + .4 * k})`; ctx.beginPath(); ctx.moveTo(p[0] + sw - 18 * s, p[1] - 26 * s); ctx.lineTo(p[0] + sw + 18 * s, p[1] - 26 * s); ctx.lineTo(p[0] + sw + 13 * s, p[1] + 14 * s); ctx.lineTo(p[0] + sw - 13 * s, p[1] + 14 * s); ctx.fill(); };
  glass(); ctx.fillStyle = 'rgb(34,38,34)'; ctx.fillRect(p[0] + sw - 22 * s, p[1] - 32 * s, 44 * s, 7 * s); ctx.fillRect(p[0] + sw - 15 * s, p[1] + 13 * s, 30 * s, 6 * s);
  if (k > .02) { EMIT.push(glass); LGT(p[0] + sw, p[1], 320 * s, '120,230,150', .24 * k); LGF(p[0] + sw, p[1], 40 * s, '170,255,190', .25 * k); }
}
function drawVerdin(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz, X = VD.X, ZB = VD.ZB, fk = clamp(o.fire ?? .9), lk = clamp(o.lamps ?? 1), wk = clamp(o.water ?? 1), mk = clamp(o.moon ?? 0), mcol = o.moonCol || '200,214,240';
  GLOWK = 1;
  /* la bóveda, el suelo y las paredes */
  hplane(VDX.vault, -X, X, -200, ZB, VD.KEY); hplane(VDX.floor, -X, X, -200, ZB, 0);
  vplane(VDX.wall, [-X, -200], [-X, ZB], VD.KEY, 0); vplane(VDX.wall, [X, ZB], [X, -200], VD.KEY, 0); vplane(VDX.back, [-X, ZB], [X, ZB], VD.KEY, 0);
  /* el pie de las paredes, el charco de la gotera y la gotera misma */
  rinconSombra([-X, -200], [-X, ZB], { h: 60, d: 70, a: .36, col: [10, 30, 24] }); rinconSombra([X, ZB], [X, -200], { h: 60, d: 70, a: .36, col: [10, 30, 24] }); rinconSombra([-X, ZB], [X, ZB], { h: 60, d: 70, a: .36, col: [10, 30, 24] });
  { const P = poly3(Array.from({ length: 30 }, (_, i) => { const a = i / 30 * TAU; return [Math.cos(a) * 520, -.4, 1250 + Math.sin(a) * 300]; })); if (P) { sombraContacto(-520, 520, 950, 1550, { round: true, r: 20, a: .25, y: -.2 }); ctx.save(); ctx.clip(P); hplane(VDX.rug, -520, 520, 950, 1550, -.4); ctx.restore(); ctx.strokeStyle = 'rgba(200,214,180,.55)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  for (const [x, z] of [[-760, 2000], [840, 560]]) { const P = poly3(Array.from({ length: 14 }, (_, j) => { const a = j / 14 * TAU; return [x + Math.cos(a) * 60 * (1 + .15 * Math.sin(j * 2.3)), -.6, z + Math.sin(a) * 34]; })); if (P) { ctx.fillStyle = 'rgba(60,110,100,.45)'; ctx.fill(P); ctx.strokeStyle = 'rgba(160,230,210,.22)'; ctx.lineWidth = 1; ctx.stroke(P); } put(z, () => goteraCae(t, x, VD.SPR - 20, 0, z, 3.1 + x * .0004, x * .001, { col: [150, 220, 200] })); }
  /* los ojos de buey */
  for (let i = 0; i < 2; i++) { const x = VD.PORT[i], c = PJ(x, VD.PY, ZB - 1), s = PS(ZB), R = VD.PR * s;
    const water = () => { vdAgua(t, c, R, s, i, mk, mcol); if (wk < 1) { ctx.fillStyle = `rgba(4,12,14,${1 - wk})`; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill(); } };
    water(); EMIT.push(water);
    ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = Math.max(2, 26 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R + 12 * s, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgb(90,70,36)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R + 26 * s, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,56,30,.9)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(c[0] - R, c[1]); ctx.lineTo(c[0] + R, c[1]); ctx.moveTo(c[0], c[1] - R); ctx.lineTo(c[0], c[1] + R); ctx.stroke();
    ctx.fillStyle = 'rgb(176,146,80)'; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * (R + 12 * s), c[1] + Math.sin(a) * (R + 12 * s), 4 * s, 0, TAU); ctx.fill(); }
    if (wk > .02) { const f = PJ(x * .8, 0, ZB - 500); LGT(c[0], c[1], 420 * s, mk > .02 ? mcol : '90,200,190', .22 * wk); LGT(f[0], f[1], 360 * PS(ZB - 500), '90,200,190', .1 * wk); } }
  /* los arcos fajones de la bóveda, con sus pilastras */
  for (const z of VD.RIBS) put(z - 30, () => { const pts = [], s = PS(z); for (let i = 0; i <= 24; i++) { const a = i / 24 * PI; pts.push([-Math.cos(a) * (X - 2), VD.SPR + (VD.KEY - VD.SPR) * Math.sin(a), z - 30]); }
    for (let i = 24; i >= 0; i--) { const a = i / 24 * PI; pts.push([-Math.cos(a) * (X - 60), VD.SPR + 50 + (VD.KEY + 50 - VD.SPR - 50) * Math.sin(a), z - 30]); }
    const P = poly3(pts); if (P) { ctx.fillStyle = 'rgb(96,108,98)'; ctx.fill(P); ctx.strokeStyle = 'rgba(30,40,34,.6)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(P); }
    for (const sx of [-1, 1]) box3({ x0: sx < 0 ? -X : X - 60, x1: sx < 0 ? -X + 60 : X, y0: VD.SPR + 50, y1: 0, z0: z - 60, z1: z }, { front: [104, 118, 106], left: [80, 92, 84], right: [80, 92, 84] }); });
  /* la chimenea de fuego verde (pared derecha) */
  put(VD.HEARTH.z1 + 40, () => { const x = X - 2, z0 = VD.HEARTH.z0, z1 = VD.HEARTH.z1, F = poly3([[x, -300, z0 - 50], [x, -300, z1 + 50], [x, 0, z1 + 50], [x, 0, z0 - 50]]); if (F) { ctx.fillStyle = 'rgb(70,84,76)'; ctx.fill(F); }
    const M = poly3([[x - 1, -210, z0 + 30], [x - 1, -210, z1 - 30], [x - 1, 0, z1 - 30], [x - 1, 0, z0 + 30]]); if (M) { ctx.fillStyle = 'rgb(12,18,16)'; ctx.fill(M); }
    const sh = poly3([[x - 1, -310, z0 - 70], [x - 1, -310, z1 + 70], [x - 1, -330, z1 + 70], [x - 1, -330, z0 - 70]]); if (sh) { ctx.fillStyle = 'rgb(60,50,40)'; ctx.fill(sh); }
    if (fk > .02) { const zc = (z0 + z1) / 2, c = PJ(x - 50, -30, zc), s = PS(zc), fire = () => { ctx.fillStyle = 'rgb(50,40,30)'; for (const [dx, a] of [[-24, .3], [8, -.25]]) { ctx.save(); ctx.translate(c[0] + dx * s, c[1] + 20 * s); ctx.rotate(a); ctx.fillRect(-30 * s, -5 * s, 60 * s, 10 * s); ctx.restore(); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const ph = t * 5 + i * 2.1, hh = (32 + 20 * Math.sin(ph) + (i % 3) * 8) * s * (.4 + .6 * fk), dx = (i - 2.5) * 9 * s, w = (10 + (i % 2) * 4) * s;
          for (const [kk, col] of [[1, '40,150,70'], [.6, '110,230,120'], [.3, '220,255,220']]) { ctx.fillStyle = `rgba(${col},.55)`; ctx.beginPath(); ctx.moveTo(c[0] + dx - w * kk, c[1] + 20 * s); ctx.quadraticCurveTo(c[0] + dx - w * kk * 1.1, c[1] + 20 * s - hh * kk * .55, c[0] + dx + Math.sin(ph * 1.3) * 4 * s, c[1] + 20 * s - hh * kk); ctx.quadraticCurveTo(c[0] + dx + w * kk * 1.1, c[1] + 20 * s - hh * kk * .55, c[0] + dx + w * kk, c[1] + 20 * s); ctx.fill(); } } ctx.restore(); };
      fire(); EMIT.push(fire); LGT(c[0], c[1], 480 * s, '110,240,140', .45 * fk); LGF(c[0], c[1], 80 * s, '110,240,140', .3 * fk); } });
  /* los sofás de terciopelo verde y la mesita */
  for (const [x0, x1] of VD.SOFAS) put(VD.SZ[0] + 2, () => { const [z0, z1] = VD.SZ; sombraContacto(x0 - 30, x1 + 30, z0, z1, { r: 30, a: .5 }); box3({ x0, x1, y0: -100, y1: -36, z0: z1 - 34, z1 }, { front: VDX.sofa || [40, 86, 62], top: [56, 110, 80] });
    box3({ x0, x1, y0: -40, y1: -8, z0, z1 }, { front: [44, 92, 66], top: [60, 118, 86], left: [34, 70, 50], right: [34, 70, 50] });
    /* los tres cojines del asiento: su costura, el bombeo y la luz del canto */
    { const s = PS(z0); for (let k = 0; k < 3; k++) { const xa = lerp(x0, x1, k / 3) + 3, xb = lerp(x0, x1, (k + 1) / 3) - 3, a = PJ(xa, -40, z0), b = PJ(xb, -8, z0); ctx.fillStyle = 'rgba(200,240,210,.12)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 3 * s); ctx.fillStyle = 'rgba(10,30,20,.35)'; ctx.fillRect(b[0] - 1.5 * s, a[1], 3 * s, b[1] - a[1]); ctx.fillRect(a[0], b[1] - 3 * s, b[0] - a[0], 3 * s); } }
    for (const xa of [x0 - 30, x1]) box3({ x0: xa, x1: xa + 30, y0: -66, y1: -8, z0, z1 }, { front: [36, 76, 54], top: [52, 104, 76], left: [30, 64, 46], right: [30, 64, 46] });
    for (const xl of [x0 - 20, x1 + 10]) { const a = PJ(xl, -8, z0 + 4), b = PJ(xl, 0, z0 + 4); ctx.fillStyle = 'rgb(60,40,28)'; ctx.fillRect(a[0] - 3, a[1], 6, b[1] - a[1]); } });
  put(1180, () => { sombraContacto(-110, 110, 1190, 1310, { r: 18, a: .4 }); box3({ x0: -110, x1: 110, y0: -48, y1: -40, z0: 1190, z1: 1310 }, { front: [80, 54, 36], top: [110, 76, 50] }); for (const x of [-96, 96]) { const a = PJ(x, -40, 1195), b = PJ(x, 0, 1195); ctx.strokeStyle = 'rgb(60,40,28)'; ctx.lineWidth = Math.max(1, 5 * PS(1195)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const p = PJ(-30, -48, 1250), s = PS(1250); ctx.fillStyle = 'rgb(90,40,40)'; ctx.fillRect(p[0] - 24 * s, p[1] - 6 * s, 40 * s, 6 * s); ctx.fillStyle = 'rgb(226,214,186)'; ctx.fillRect(p[0] - 22 * s, p[1] - 8 * s, 36 * s, 2 * s); });
  /* los faroles */
  for (const [x, y, z] of VD.LAMPS) put(z - 1, () => vdFarol(t, x, y, z, lk));
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  /* la luz: verde y fría (los faroles, el fuego y el agua brillan encima) */
  velo([132, 156, 148]);
  emitFlush();
  /* las ondas de luz del agua sobre el suelo */
  if (wk > .02) for (let k = 0; k < 10; k++) { const x = (hsh(k, 1) - .5) * 1600 + Math.sin(t * .6 + k) * 60, z = 900 + hsh(k, 2) * 1300, p = PJ(x, 0, z); LGT(p[0], p[1], (120 + 60 * Math.sin(t * 1.4 + k * 2)) * PS(z), mk > .02 ? mcol : '120,230,210', .05 * wk); }
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
