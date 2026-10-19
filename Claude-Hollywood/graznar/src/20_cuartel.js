/* =====================================================================
   LICENCIA PARA GRAZNAR · EL CUARTEL DE A.G.U.A. (debajo del estanque)
   Planta (cm): pared del fondo z = 900 (hormigón verde agua, la pantalla de misión x −260…220, dos ojos de buey con peces)
     · paredes x ±620 · techo y −320 con tuberías que gotean · ascensor de burbuja x −480 (tubo de vidrio)
     · el laboratorio de la Tetera a la derecha: mesa baja x 220…540 (z 640…720, sobre y −42) con los artilugios
     · una lámpara colgante en x 140 (la que derriba la fedora bumerán)
   ===================================================================== */
const CU = { ZB: 900, X0: -620, X1: 620, Y0: -320, ZF: 150, SCR: { x0: -260, x1: 220, y0: -290, y1: -110 }, TUBE: { x: -480, z: 640, r: 46 }, LAB: { x0: 220, x1: 540, z0: 640, z1: 720, top: -42 }, LAMP: { x: 140, z: 620, y: -236 } };
const CUX = {};
function cuartelPaint() {
  CUX.wall = matPlaster(1240, 320, { seed: 401, c: [104, 156, 146], cracks: 2 }); CUX.wallS = matPlaster(760, 320, { seed: 402, c: [88, 136, 128], cracks: 1 });
  CUX.floor = matSubway(1240, 760, { seed: 403, c: [64, 92, 96], grout: [40, 56, 60], tw: 30, th: 30 }); CUX.ceil = matSteel(1240, 760, { seed: 404, c: [84, 104, 108] });
  for (const T of [CUX.wall, CUX.wallS]) texShade(T, [60, 90, 110], .25);
  CUX.scr = tex(480, 180, 2.2);
  /* el emblema de A.G.U.A. sobre la pantalla: una gota con un pato dentro */
  const S = spr([-160, -40, 160, 40], 3), g = S.g; g.fillStyle = 'rgb(232,226,200)'; g.font = '700 46px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A . G . U . A .', 20, 4);
  g.fillStyle = 'rgb(232,226,200)'; g.beginPath(); g.moveTo(-142, -30); g.bezierCurveTo(-120, 0, -118, 26, -142, 30); g.bezierCurveTo(-166, 26, -164, 0, -142, -30); g.fill(); g.fillStyle = 'rgb(104,156,146)'; g.beginPath(); g.ellipse(-142, 14, 9, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(-136, 6, 4, 0, TAU); g.fill();
  CUX.logo = S;
}
/* la pantalla de misión (se repinta cuando cambia lo que enseña): 'logo', 'mapa', 'grises', 'beige', 'alerta',
   o una función (g, w, h, t) que pinta lo que quiera otra película (Solo se nada dos veces) */
function cuScreen(t, mode) {
  const T = CUX.scr, g = T.g, w = T.w, h = T.h; g.save(); g.setTransform(T.d, 0, 0, T.d, 0, 0);
  g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,220,200,.12)'; g.lineWidth = .6; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (typeof mode === 'function') mode(g, w, h, t);
  else if (mode === 'mapa') {   /* Almagre desde arriba: calles, el parque, el estanque; puntos grises que se encienden */
    g.strokeStyle = 'rgba(120,230,210,.7)'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(20, 20 + i * 24); g.lineTo(w - 20, 26 + i * 22); g.stroke(); } for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(30 + i * 52, 10); g.lineTo(40 + i * 50, h - 10); g.stroke(); }
    g.fillStyle = 'rgba(80,200,120,.35)'; g.fillRect(290, 30, 140, 80); g.fillStyle = 'rgba(80,170,240,.55)'; g.beginPath(); g.ellipse(360, 72, 48, 22, 0, 0, TAU); g.fill();
    for (let i = 0; i < 12; i++) { const k = clamp((t - SC2.MAP - i * .25) / .3); if (k <= 0) continue; const x = 40 + hsh(i, 1) * (w - 80), y = 20 + hsh(i, 2) * (h - 40); g.fillStyle = `rgba(200,200,196,${k})`; g.fillRect(x - 5, y - 5, 10, 10); g.strokeStyle = `rgba(255,90,80,${k * (.5 + .5 * Math.sin(t * 6 + i))})`; g.lineWidth = 2; g.strokeRect(x - 9, y - 9, 18, 18); }
    g.fillStyle = 'rgb(255,110,90)'; g.font = '700 18px "Space Mono", monospace'; g.fillText('VECINOS DESAPARECIDOS: ' + Math.min(12, Math.max(0, Math.floor((t - SC2.MAP) / .25) + 1)), w / 2, h - 14);
  } else if (mode === 'grises') {   /* las «pruebas»: tres vecinos convertidos en objetos */
    ['anselmo', 'mateo', 'ines'].forEach((id, i) => { const P = plasticCanvas(id, {}), s = 70 / P.c.height * 1.6; g.drawImage(P.c, 70 + i * 150 - P.c.width * s / 2, 150 - P.c.height * s, P.c.width * s, P.c.height * s); g.fillStyle = 'rgb(160,220,210)'; g.font = '700 13px "Space Mono", monospace'; g.fillText(ELENCO[id].nombre.split(' ')[0].toUpperCase(), 70 + i * 150, 166); });
    g.fillStyle = 'rgb(255,110,90)'; g.font = '700 16px "Space Mono", monospace'; g.fillText('ESTADO: INANIMADO · COLOR: GRIS', w / 2, 16);
  } else if (mode === 'beige') {   /* la ficha del sospechoso */
    const c = elencoCanvas('beige', { angry: true }), s = 4.2; g.imageSmoothingEnabled = false; g.drawImage(c, 40, 10, c.width * s, c.height * s);
    g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: DOCTOR BEIGE', 180, 34);
    g.fillStyle = 'rgb(170,230,220)'; g.font = '700 13px "Space Mono", monospace'; ['Archivador de 3 cajones', 'Dueño de Sinergia S.A.', 'Base: la Isla Gris', 'Mascota: Grapita (grapadora)', 'Peligrosidad: MUY ABURRIDO'].forEach((s_, i) => g.fillText(s_, 180, 62 + i * 22));
  } else if (mode === 'alerta') { const on = Math.floor(t * 3) % 2; g.fillStyle = on ? 'rgb(120,20,24)' : 'rgb(40,10,12)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(255,220,200)'; g.font = '700 54px "Bebas Neue", sans-serif'; g.fillText('MISIÓN: SINERGIA', w / 2, h / 2); }
  else { g.drawImage(CUX.logo.c, w / 2 - 150, h / 2 - 38, 300, 76); g.fillStyle = 'rgba(160,230,220,.6)'; g.font = '700 12px "Space Mono", monospace'; g.fillText('AGENCIA GUBERNAMENTAL DE URGENCIAS ACUÁTICAS', w / 2, h - 22); }
  /* líneas de barrido del monitor */
  g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = (t * 30) % 4; y < h; y += 4) g.fillRect(0, y, w, 1.2);
  g.restore();
}
/* ojo de buey: agua turquesa, peces y burbujas detrás de un aro de latón */
function porthole(x, y, z, r, t) {
  const c = PJ(x, y, z), R = r * PS(z); ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, c[1] - R, 0, c[1] + R); g.addColorStop(0, 'rgb(90,190,190)'); g.addColorStop(1, 'rgb(14,60,80)'); ctx.fillStyle = g; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(200,240,230,.18)'; ctx.fillRect(c[0] - R + ((t * 18 + i * 37) % (2 * R)), c[1] - R, R * .08, 2 * R); }
  for (let i = 0; i < 3; i++) { const fx = c[0] + ((((t * (14 + i * 6) + i * 50) * PS(z) % (2.6 * R)) + 2.6 * R) % (2.6 * R)) - 1.3 * R, fy = c[1] + (hsh(i, x) - .5) * R * 1.2 + Math.sin(t * 2 + i) * R * .06, fs = R * (.16 + .06 * i);
    ctx.fillStyle = ['rgb(250,160,70)', 'rgb(240,220,90)', 'rgb(250,120,110)'][i]; ctx.beginPath(); ctx.ellipse(fx, fy, fs, fs * .5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx - fs * .9, fy); ctx.lineTo(fx - fs * 1.5, fy - fs * .5); ctx.lineTo(fx - fs * 1.5, fy + fs * .5); ctx.fill(); }
  ctx.fillStyle = 'rgba(230,250,250,.6)'; for (let i = 0; i < 8; i++) { const ph = (t * .4 + i / 8) % 1; ctx.beginPath(); ctx.arc(c[0] + (hsh(i, 7) - .5) * R * 1.4 + Math.sin(t * 3 + i) * 2, c[1] + R - ph * 2.2 * R, R * .04 * (1 + hsh(i, 8)), 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = 'rgb(196,150,70)'; ctx.lineWidth = Math.max(2, R * .16); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgb(150,110,50)'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R, R * .045, 0, TAU); ctx.fill(); }
  LGT(c[0], c[1], R * 2.2, '90,220,220', .35);
}
/* tubería horizontal de cobre verdoso con una gota que cae de vez en cuando */
function cuPipe(x0, x1, y, z, r, t, seed) {
  const a = PJ(x0, y, z), b = PJ(x1, y, z), s = PS(z), g = ctx.createLinearGradient(0, a[1] - r * s, 0, a[1] + r * s); g.addColorStop(0, 'rgb(150,170,150)'); g.addColorStop(.4, 'rgb(96,126,110)'); g.addColorStop(1, 'rgb(40,60,56)');
  ctx.fillStyle = g; ctx.fillRect(a[0], a[1] - r * s, b[0] - a[0], 2 * r * s);
  for (let x = x0 + 80; x < x1; x += 200) { const p = PJ(x, y, z); ctx.fillStyle = 'rgb(60,80,74)'; ctx.fillRect(p[0] - 3 * s, p[1] - r * s * 1.2, 6 * s, r * s * 2.4); }
  const ph = ((t + seed) % 2.6) / 2.6, dx = x0 + 160 + hsh(seed, 1) * (x1 - x0 - 320), dy = y + r + ph * (-y - r); if (ph < .9) { const d = PJ(dx, dy, z); ctx.fillStyle = 'rgba(180,230,230,.8)'; ctx.beginPath(); ctx.ellipse(d[0], d[1], 1.6 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
}
/* el ascensor de burbuja: tubo de vidrio con anillos de latón (la parte de atrás y la de delante por separado) */
function cuTube(front) {
  const T = CU.TUBE, zc = front ? T.z - T.r : T.z + T.r, a = PJ(T.x - T.r, CU.Y0, zc), b = PJ(T.x + T.r, 0, zc);
  if (!front) { ctx.fillStyle = 'rgba(150,220,220,.18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); return; }
  ctx.fillStyle = 'rgba(190,240,240,.12)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .18, a[1], (b[0] - a[0]) * .07, b[1] - a[1]);
  for (const y of [CU.Y0 + 6, -4]) { const p = PJ(T.x - T.r - 4, y, zc), q = PJ(T.x + T.r + 4, y, zc); ctx.fillStyle = 'rgb(186,146,70)'; ctx.fillRect(p[0], p[1] - 4 * PS(zc), q[0] - p[0], 8 * PS(zc)); }
}
/* la lámpara colgante del laboratorio (ang = cuánto se balancea) */
function cuLamp(t, ang) {
  const L = CU.LAMP, top = PJ(L.x, CU.Y0, L.z), s = PS(L.z), len = (L.y - CU.Y0), ex = L.x + Math.sin(ang) * len, ey = CU.Y0 + Math.cos(ang) * len, e = PJ(ex, ey, L.z);
  ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
  ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(-ang); ctx.fillStyle = 'rgb(40,70,66)'; ctx.beginPath(); ctx.moveTo(-22 * s, 18 * s); ctx.lineTo(22 * s, 18 * s); ctx.lineTo(8 * s, 0); ctx.lineTo(-8 * s, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,240,200,.95)'; ctx.beginPath(); ctx.ellipse(0, 18 * s, 18 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  LGT(e[0], e[1] + 30 * s, 260 * s, '255,230,180', .55);
}
/* los artilugios sobre la mesa: el bote de migas, el paraguas, el perchero con la fedora de repuesto */
function cuGadgets(t, o = {}) {
  const L = CU.LAB, y = L.top, z = 680;
  box3({ x0: L.x0, x1: L.x1, y0: y, y1: y + 6, z0: L.z0, z1: L.z1 }, { front: [150, 160, 168], top: [196, 204, 210] });
  for (const x of [L.x0 + 10, L.x1 - 16]) box3({ x0: x, x1: x + 6, y0: y + 6, y1: 0, z0: L.z0 + 4, z1: L.z0 + 10 }, { front: [90, 96, 104] });
  /* el bote de migas (vidrio con migas doradas y etiqueta «¡NO COMER!») */
  if (!o.noJar) { const p = PJ(300, y, z), s = PS(z); ctx.fillStyle = 'rgba(210,240,240,.35)'; ctx.fillRect(p[0] - 12 * s, p[1] - 26 * s, 24 * s, 26 * s); ctx.fillStyle = 'rgb(220,170,90)'; for (let i = 0; i < 14; i++) ctx.fillRect(p[0] - 10 * s + hsh(i, 1) * 18 * s, p[1] - (2 + hsh(i, 2) * 14) * s, 3 * s, 2.4 * s);
    ctx.fillStyle = 'rgb(120,60,50)'; ctx.fillRect(p[0] - 13 * s, p[1] - 30 * s, 26 * s, 5 * s); ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(p[0] - 10 * s, p[1] - 18 * s, 20 * s, 7 * s); ctx.fillStyle = 'rgb(200,40,40)'; ctx.font = `700 ${Math.max(4, 4.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('NO COMER', p[0], p[1] - 13 * s); }
  /* el paraguas rojo, cerrado, apoyado */
  if (!o.noUmb) { const a = PJ(400, y - 2, z), b = PJ(388, y - 62, z), s = PS(z); ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(200,50,50)'; ctx.beginPath(); ctx.moveTo(b[0], b[1] - 4 * s); ctx.lineTo(b[0] - 7 * s, b[1] + 40 * s); ctx.lineTo(b[0] + 7 * s, b[1] + 40 * s); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(a[0] + 4 * s, a[1] - 2 * s, 4 * s, PI, 0); ctx.stroke(); }
  /* la fedora de repuesto en su soporte */
  { const p = PJ(500, y, z), s = PS(z); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 1.5 * s, p[1] - 30 * s, 3 * s, 30 * s); ctx.fillStyle = 'rgb(74,64,60)'; ctx.fillRect(p[0] - 14 * s, p[1] - 33 * s, 28 * s, 4 * s); ctx.fillRect(p[0] - 8 * s, p[1] - 42 * s, 16 * s, 9 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(p[0] - 8 * s, p[1] - 36 * s, 16 * s, 3 * s); }
}
function drawCuartel(t, o = {}) {
  lightsBegin(); T0();
  const ZB = CU.ZB, S = CU.SCR;
  hplane(CUX.ceil, CU.X0, CU.X1, CU.ZF, ZB, CU.Y0); hplane(CUX.floor, CU.X0, CU.X1, CU.ZF, ZB, 0);
  vplane(CUX.wall, [CU.X0, ZB], [CU.X1, ZB], CU.Y0, 0);
  vplane(CUX.wallS, [CU.X0, CU.ZF], [CU.X0, ZB], CU.Y0, 0); vplane(CUX.wallS, [CU.X1, ZB], [CU.X1, CU.ZF], CU.Y0, 0);
  /* zócalo oscuro y la franja de aviso */
  { const P = poly3([[CU.X0, -30, ZB - 1], [CU.X1, -30, ZB - 1], [CU.X1, 0, ZB - 1], [CU.X0, 0, ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(40,60,62)'; ctx.fill(P); } }
  /* la pantalla, su marco y el emblema encima */
  cuScreen(t, o.screen ? o.screen(t) : 'logo');
  box3({ x0: S.x0 - 10, x1: S.x1 + 10, y0: S.y0 - 10, y1: S.y1 + 10, z0: ZB - 8, z1: ZB }, { front: [30, 36, 40] });
  vplane(CUX.scr, [S.x0, ZB - 9], [S.x1, ZB - 9], S.y0, S.y1);
  { const c = PJ((S.x0 + S.x1) / 2, (S.y0 + S.y1) / 2, ZB - 9); LGT(c[0], c[1], 380 * PS(ZB), o.screen && o.screen(t) === 'alerta' ? '255,80,70' : '90,220,210', .45); }
  bill(CUX.logo, (S.x0 + S.x1) / 2, S.y0 - 10, ZB - 2, { k: .5 });
  porthole(-470, -170, ZB - 1, 52, t); porthole(450, -170, ZB - 1, 52, t);
  /* tuberías */
  cuPipe(CU.X0, CU.X1, CU.Y0 + 26, 860, 10, t, 1); cuPipe(CU.X0, CU.X1, CU.Y0 + 40, 520, 13, t, 2.1);
  /* el tubo del ascensor (detrás), la mesa del laboratorio, la lámpara */
  put(CU.TUBE.z + CU.TUBE.r, () => cuTube(false));
  put(CU.LAB.z1, () => cuGadgets(t, o.lab || {}));
  put(CU.LAMP.z, () => cuLamp(t, o.lampAng ? o.lampAng(t) : Math.sin(t * .8) * .03));
  put(CU.TUBE.z - CU.TUBE.r - 1, () => cuTube(true));
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  /* luz general fría y verde de debajo del agua; los focos del techo */
  for (const x of [-360, 0, 360]) { const p = PJ(x, CU.Y0 + 10, 640); LGT(p[0], p[1] + 120 * PS(640), 420 * PS(640), '200,255,240', .22); }
  lightsComp(0);
}
