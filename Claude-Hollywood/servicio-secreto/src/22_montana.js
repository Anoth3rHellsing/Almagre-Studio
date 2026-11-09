/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LA CIMA DEL PICO NEVADO
   · el valle pintado (lo ve el teleférico, el ventanal del salón y el planeo final), de tarde o de noche;
   · el Balneario Témpano por fuera: la explanada nevada, el refugio de bloques de hielo con su tejado de nieve, los carámbanos,
     el rótulo, la estación del teleférico con la cabina roja y las bañeras de hielo con becarios en albornoz;
   · el salón de hielo por dentro: suelo pulido, paredes de bloques, la lámpara de carámbanos, la recepción con su campanilla y
     el tablero de llaves, las esculturas de hielo, la maqueta de Almagre bajo la cúpula, los sillones de hielo, la puerta de la
     cámara frigorífica con su portero y el ventanal sobre el valle con el Trineo Glaciar en la terraza;
   · la cámara frigorífica: acero escarchado, estanterías con helados de 1994, guisantes y croquetas, el evaporador del techo,
     la foto en un bloque de hielo y la puerta que, abierta, deja salir el frío.
   Todos miran hacia +z con la cámara en z < 0; el suelo está en y 0.
   ===================================================================== */
const MTX = {};
/* las paredes laterales de una sala, empezando delante de la cámara (si no, quedan triángulos negros) */
function ladosSala(T, X, Z0, ZB, CEIL) { const zc = Math.max(Z0, CAM.z + 20), us = (zc - Z0) / (ZB - Z0); vplane(T, [-X, zc], [-X, ZB], CEIL, 0, { u0: us }); vplane(T, [X, ZB], [X, zc], CEIL, 0, { u1: 1 - us }); }
/* ---------- pintores ---------- */
function paintBloquesHielo(w, h, seed, o = {}) {   /* bloques de hielo: degradado azul, bisel claro arriba-izquierda, oscuro abajo-derecha, algunos esmerilados, burbujas */
  const T = tex(w, h, o.d ?? .9), g = T.g, r = mulberry32(seed), bh = o.bh ?? 46; g.fillStyle = 'rgb(120,170,206)'; g.fillRect(0, 0, w, h);
  for (let y = 0, row = 0; y < h; y += bh, row++) { const off = row % 2 ? 0 : -40; for (let x = off; x < w; ) { const bw = 70 + r() * 40, frost = r() < .18, base = frost ? [214, 232, 246] : shc([150, 196, 228], (r() - .5) * .25);
      const gr = g.createLinearGradient(x, y, x + bw, y + bh); gr.addColorStop(0, cssc(shc(base, .25))); gr.addColorStop(1, cssc(shc(base, -.18))); g.fillStyle = gr; g.fillRect(x + 1.5, y + 1.5, bw - 3, bh - 3);
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x + 2, y + 2, bw - 6, 2); g.fillRect(x + 2, y + 2, 2, bh - 6); g.fillStyle = 'rgba(40,80,120,.35)'; g.fillRect(x + 3, y + bh - 4, bw - 5, 2); g.fillRect(x + bw - 4, y + 3, 2, bh - 5);
      if (!frost) for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(255,255,255,${.3 + r() * .4})`; g.beginPath(); g.arc(x + 8 + r() * (bw - 16), y + 8 + r() * (bh - 16), .8 + r() * 1.6, 0, TAU); g.fill(); }
      if (r() < .3) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + r() * bw, y + 4); g.lineTo(x + r() * bw, y + bh - 4); g.stroke(); }
      x += bw; } }
  g.fillStyle = 'rgba(30,60,96,.5)'; for (let y = 0; y < h; y += bh) g.fillRect(0, y, w, 1.5);
  return T;
}
function paintSueloHielo(w, h, seed) {   /* hielo pulido: losas grandes con juntas finas, rayas de patín y reflejos en franjas */
  const T = tex(w, h, .8), g = T.g, r = mulberry32(seed), gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(170,206,232)'); gr.addColorStop(1, 'rgb(206,230,246)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(90,140,186,.35)'; g.lineWidth = 1.5; for (let x = 0; x < w; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, y, 6 + r() * 30, 300 + r() * 400); }
  g.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, R = 30 + r() * 140, a = r() * TAU; g.lineWidth = .6 + r() * .6; g.beginPath(); g.ellipse(x, y, R, R * .35, 0, a, a + .6 + r()); g.stroke(); }
  return T;
}
function paintNieveLisa(w, h, seed) { const T = tex(w, h, .8), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(240,244,250)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { const x = r() * w, y = r() * h, rx = 60 + r() * 220, gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, `rgba(${r() < .6 ? '186,204,232' : '255,255,255'},${.2 + r() * .25})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rx, y - rx, rx * 2, rx * 2); }
  for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, a = r() * TAU; for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(150,170,206,.22)'; g.beginPath(); g.ellipse(x + Math.cos(a) * k * 24, y + Math.sin(a) * k * 24, 6, 9, a, 0, TAU); g.fill(); } }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${.5 + r() * .5})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); } return T; }
/* dibuja el valle a pantalla completa con desplazamiento (px, py en 0…1 del lienzo) y zoom */
function valleDraw(c, px = .5, py = .5, z = 1, clipR) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (clipR) { ctx.beginPath(); ctx.rect(...clipR); ctx.clip(); }
  const sc = Math.max(W / c.width, H / c.height) * z, w = c.width * sc, h = c.height * sc, x = (W - w) * px, y = (H - h) * py; ctx.drawImage(c, x, y, w, h); ctx.restore(); T0(); return { x, y, sc }; }
function paintCordillera() {   /* las cumbres detrás del balneario (sprite lejano) */
  const S = spr([-20000, -7000, 20000, 10], .04), g = S.g, r = mulberry32(57);
  for (const [amp, col, seed, base] of [[6500, [170, 186, 220], 21, 0], [4800, [130, 150, 190], 23, 0]]) { const pts = [[-20000, base]]; for (let i = 0; i <= 50; i++) { const x = lerp(-20000, 20000, i / 50), v = Math.abs(FBM(i * .12, seed)) * 1.6 + Math.abs(Math.sin(i * .3 + seed)) * .5; pts.push([x, base - v * amp]); } pts.push([20000, base]);
    wcWash(g, pts, col, .95, { reserve: false, mode: 'source-over', amt: 60, seed, edge: false, step: 200 }); g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.clip(); g.fillStyle = 'rgba(250,252,255,.9)'; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i]; if (y < -amp * .55) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 900, y + 1500); g.lineTo(x - 800, y + 1700); g.fill(); } } g.restore(); }
  return S; }
function montanaPaint() {
  MTX.ice = paintBloquesHielo(1400, 520, 701); MTX.iceIn = paintBloquesHielo(1600, 480, 702, { bh: 52 }); texShade(MTX.iceIn, [60, 90, 140], .18); MTX.iceS = paintBloquesHielo(1500, 480, 703, { bh: 52 }); texShade(MTX.iceS, [50, 80, 130], .32);
  MTX.floor = paintSueloHielo(1600, 1700, 704); MTX.snow = paintNieveLisa(2400, 1600, 705); MTX.ceil = matWash(1600, 1700, [196, 222, 240], { seed: 706 });
  MTX.steel = matSteel(900, 300, { seed: 707, c: [150, 164, 178] }); MTX.steelS = matSteel(900, 300, { seed: 708, c: [130, 144, 158] }); MTX.grate = matSteel(900, 900, { seed: 709, c: [110, 120, 134] });
  for (const T of [MTX.steel, MTX.steelS, MTX.grate]) { const g = T.c.getContext('2d'), r = mulberry32(710); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const fg = g.createLinearGradient(0, 0, 0, T.c.height); fg.addColorStop(0, 'rgba(240,248,255,.35)'); fg.addColorStop(.3, 'rgba(240,248,255,.08)'); fg.addColorStop(1, 'rgba(240,248,255,.22)'); g.fillStyle = fg; g.fillRect(0, 0, T.c.width, T.c.height); g.strokeStyle = 'rgba(246,250,255,.35)'; g.lineWidth = 1; for (let i = 0; i < 160; i++) { const x = r() * T.c.width, y = r() * T.c.height, a = r() * TAU, L = 6 + r() * 18; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.moveTo(x, y); g.lineTo(x + Math.cos(a + 1.05) * L * .6, y + Math.sin(a + 1.05) * L * .6); g.stroke(); } g.restore(); }
  { const g = MTX.grate.c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = 'rgba(40,46,60,.6)'; g.lineWidth = 2; for (let x = 0; x < MTX.grate.c.width; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, MTX.grate.c.height); g.stroke(); } g.restore(); }
  MTX.cord = paintCordillera(); paintValle();
  MTX.cordL = paintCordilleraVox(2400, 700, { seed: 5, pal: 'tarde', horizon: .92, fov: .6, hs: .3, camH: .04, near: .3, start: .45, hazeK: 1.2 }); MTX.cordLN = paintCordilleraVox(2400, 700, { seed: 5, pal: 'noche', horizon: .92, fov: .6, hs: .3, camH: .04, near: .3, start: .45, hazeK: 1.2 });
  MTX.bosque = paintBosqueLadera(false); MTX.bosqueN = paintBosqueLadera(true);
  MTX.muro = paintMuroHielo(2 * SLH.X, -SLH.CEIL, { seed: 901 }); MTX.muroS = paintMuroHielo(SLH.ZB - SLH.Z0, -SLH.CEIL, { seed: 902, shade: [[60, 90, 150], .25] }); MTX.pulido = paintSueloPulido(2 * SLH.X, SLH.ZB - SLH.Z0, 903); MTX.boveda = paintTechoHielo(2 * SLH.X, SLH.ZB - SLH.Z0, 904);
  MTX.panelB = paintPanelFrio(2 * CFR.X, -CFR.CEIL, 931); MTX.panelS = paintPanelFrio(CFR.ZB - CFR.Z0, -CFR.CEIL, 932, { shade: [[90, 110, 150], .2] }); MTX.panelC = paintPanelFrio(2 * CFR.X, CFR.ZB - CFR.Z0, 933, { c: [130, 140, 156] }); MTX.chapa = paintChapaFrio(2 * CFR.X, CFR.ZB - CFR.Z0);
  MTX.muroExt = paintMuroHielo(BEX.LODGE.x1 - BEX.LODGE.x0, 420, { seed: 907, base: [110, 168, 210], bh: 52 }); MTX.muroExtS = paintMuroHielo(400, 640, { seed: 908, base: [90, 146, 196], bh: 52, shade: [[90, 110, 160], .25] });
  MTX.cumbreB = paintCordilleraVox(2400, 800, { seed: 11, pal: 'tarde', horizon: .98, fov: .7, hs: .42, camH: .02, near: .15, start: .22, hazeK: .9, snow: .35 });
  MTX.muroD = paintMuroHielo(2 * SPROF.X, -SPROF.CEIL, { seed: 905, base: [34, 70, 120], bh: 66 }); MTX.muroDS = paintMuroHielo(SPROF.ZB - SPROF.Z0, -SPROF.CEIL, { seed: 906, base: [30, 62, 110], bh: 66, shade: [[50, 70, 130], .25] });
  MTX.pines = [0, 1, 2].map(i => paintPinoNevado(740 + i, 900 + i * 180)); MTX.pineBlur = sprBlur(MTX.pines[1], 7);
}
/* carámbanos colgando de un borde (x0…x1 a la altura y, profundidad z) */
function carambanos(x0, x1, y, z, n = 20, L = 30, seed = 1) { const s = PS(z); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, (i + .5) / n), l = L * (.4 + hsh(i, seed) * .9), p = PJ(x, y, z); ctx.fillStyle = 'rgba(220,240,255,.9)'; ctx.beginPath(); ctx.moveTo(p[0] - 3 * s, p[1]); ctx.lineTo(p[0] + 3 * s, p[1]); ctx.lineTo(p[0], p[1] + l * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - 1.6 * s, p[1], 1 * s, l * s * .5); } }
/* =========================== EL BALNEARIO POR FUERA =========================== */
const BEX = { Z0: -2000, ZF: 3200, X: 3000, LODGE: { x0: -760, x1: 760, z: 1500, h: 560, ridge: 940 }, DOOR: { x0: -90, x1: 90, h: 240 }, STATION: { x: -1650, z: 1100 }, BATHS: [[-520, 860], [0, 900], [520, 860]] };
/* las bañeras de hielo con un becario en albornoz dentro (los dientes le castañetean) */
function banera(t, x, z, who = 'becarioA', i = 0) {
  const W2 = 90, D = 60, H2 = 44;
  box3({ x0: x - W2, x1: x + W2, y0: -H2, y1: 0, z0: z + D - 10, z1: z + D }, { front: [150, 196, 228] });
  box3({ x0: x - W2 - 10, x1: x - W2, y0: -H2, y1: 0, z0: z - D, z1: z + D }, { front: [140, 186, 220], top: [210, 236, 250] }); box3({ x0: x + W2, x1: x + W2 + 10, y0: -H2, y1: 0, z0: z - D, z1: z + D }, { front: [140, 186, 220], top: [210, 236, 250] });
  const P = poly3([[x - W2, -H2 + 10, z - D], [x + W2, -H2 + 10, z - D], [x + W2, -H2 + 10, z + D], [x - W2, -H2 + 10, z + D]]); if (P) { ctx.fillStyle = 'rgba(110,170,214,.9)'; ctx.fill(P); }
  const c = elencoCanvas(who, { blink: blinkAt(t, i + 20), happy: i === 1 }), cell = pxCell(who, z), [fx, fy] = pxFoot(x + Math.sin(t * 40 + i) * .8, H2 - 18, z); pxBlit(c, fx, fy, cell, { crop: 13 });
  for (let k = 0; k < 4; k++) { const q = PJ(x - 60 + k * 36 + Math.sin(t + k + i) * 4, -H2 + 8, z - D + 20 + (k % 2) * 30), s = PS(z); ctx.fillStyle = 'rgba(236,248,255,.95)'; ctx.fillRect(q[0] - 6 * s, q[1] - 6 * s, 12 * s, 9 * s); }
  box3({ x0: x - W2 - 10, x1: x + W2 + 10, y0: -H2, y1: 0, z0: z - D - 10, z1: z - D }, { front: [170, 214, 240], top: [214, 238, 252] });
  const s = PS(z), lab = PJ(x, -H2 / 2, z - D - 11); ctx.fillStyle = 'rgb(40,80,130)'; ctx.font = `${Math.max(3, 10 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BAÑO A −18 °C', lab[0], lab[1]);
}
/* la estación de arriba del teleférico: un bloque de hormigón, la rueda del cable y la cabina roja */
function estacionTele(t, o = {}) { const S = BEX.STATION, z = S.z, s = PS(z);
  /* el edificio de hormigón con ventanas, el tejado plano cargado de nieve y el andén */
  box3({ x0: S.x - 260, x1: S.x + 200, y0: -420, y1: 0, z0: z - 160, z1: z + 160 }, { front: [176, 170, 166], right: [146, 140, 138], left: [146, 140, 138] });
  for (let k = 0; k < 3; k++) { const P = poly3([[S.x + 201, -330, z - 110 + k * 90], [S.x + 201, -330, z - 40 + k * 90], [S.x + 201, -230, z - 40 + k * 90], [S.x + 201, -230, z - 110 + k * 90]]); if (P) { ctx.fillStyle = 'rgb(255,214,150)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,86,84)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  box3({ x0: S.x - 280, x1: S.x + 220, y0: -450, y1: -420, z0: z - 180, z1: z + 180 }, { front: [120, 116, 114], right: [100, 96, 94], left: [100, 96, 94], top: [248, 250, 255] });
  box3({ x0: S.x - 276, x1: S.x + 216, y0: -478, y1: -450, z0: z - 176, z1: z + 176 }, { front: [250, 252, 255], right: [232, 238, 248], left: [232, 238, 248], top: [252, 252, 255] }); carambanos(S.x - 270, S.x + 210, -420, z - 181, 22, 36, 4);
  /* la gran rueda del cable y el cable que baja al valle */
  const w = PJ(S.x - 30, -330, z - 161); ctx.fillStyle = 'rgb(40,40,50)'; ctx.fillRect(w[0] - 90 * s, w[1] - 90 * s, 180 * s, 180 * s); ctx.strokeStyle = 'rgb(170,176,186)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.arc(w[0], w[1], 70 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = t * 1.2 * (o.spin ?? 1) + k * PI / 3; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(w[0], w[1]); ctx.lineTo(w[0] + Math.cos(a) * 70 * s, w[1] + Math.sin(a) * 70 * s); ctx.stroke(); }
  const c0 = PJ(S.x - 100, -330, z - 161), c1 = PJ(S.x - 2600, -100, z - 900); ctx.strokeStyle = 'rgba(40,40,50,.9)'; ctx.lineWidth = Math.max(1, 2.5 * s); ctx.beginPath(); ctx.moveTo(c0[0], c0[1] - 6 * s); ctx.lineTo(c1[0], c1[1]); ctx.moveTo(c0[0], c0[1] + 6 * s); ctx.lineTo(c1[0], c1[1] + 12 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(206,52,56)'; const lb = PJ(S.x - 230, -400, z - 161), lb2 = PJ(S.x + 170, -360, z - 161); ctx.fillRect(lb[0], lb[1], lb2[0] - lb[0], lb2[1] - lb[1]); ctx.fillStyle = 'rgb(250,244,230)'; ctx.font = `${Math.max(4, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TELEFÉRICO · PICO NEVADO 2.418 m', (lb[0] + lb2[0]) / 2, (lb[1] + lb2[1]) / 2);
  if (o.cabin !== false) cabinaRoja(t, S.x - 120, -250, z - 200, 1, o.cabinItems); }
/* la cabina roja (en el mundo): caja con ventanas, brazo al cable; o.items(cx, cy, s) dibuja quién va dentro */
function cabinaRoja(t, x, y, z, k = 1, items) { const s = PS(z) * k, p = PJ(x, y, z), sw = Math.sin(t * 1.3) * .03; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw);
  ctx.strokeStyle = 'rgb(50,50,60)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(0, -80 * s); ctx.lineTo(0, -10 * s); ctx.stroke(); ctx.fillStyle = 'rgb(50,50,60)'; ctx.fillRect(-14 * s, -88 * s, 28 * s, 10 * s);
  ctx.fillStyle = 'rgb(206,52,56)'; ctx.beginPath(); ctx.roundRect(-70 * s, -10 * s, 140 * s, 120 * s, 14 * s); ctx.fill(); ctx.fillStyle = 'rgb(246,250,255)'; ctx.beginPath(); ctx.roundRect(-74 * s, -18 * s, 148 * s, 14 * s, 6 * s); ctx.fill();
  ctx.fillStyle = 'rgb(214,236,250)'; ctx.fillRect(-60 * s, 4 * s, 120 * s, 52 * s); if (items) { ctx.save(); ctx.beginPath(); ctx.rect(-60 * s, 4 * s, 120 * s, 52 * s); ctx.clip(); items(0, 56 * s, s); ctx.restore(); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(-60 * s, 4 * s); ctx.lineTo(-30 * s, 4 * s); ctx.lineTo(-60 * s, 40 * s); ctx.fill(); ctx.fillStyle = 'rgb(170,40,44)'; ctx.fillRect(-2 * s, 4 * s, 4 * s, 52 * s);
  ctx.fillStyle = 'rgb(250,240,220)'; ctx.font = `700 ${Math.max(3, 10 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PICO NEVADO', 0, 86 * s); ctx.restore(); }
/* el palacio de hielo por fuera: el cuerpo de bloques con su friso y almenas, dos torres con cono de nieve y bandera,
   el arco de la entrada con luz azul dentro, ventanas que brillan, antorchas de llama fría y el rótulo de letras de hielo */
function palacioHielo(t, put_, dk) { const L = BEX.LODGE, z = L.z, H0 = 420, TW = 200, TH = 640;
  put_(z + 400, () => { for (const [x0, x1] of [[L.x0 - TW, L.x0], [L.x1, L.x1 + TW]]) { if (CAM.x < x0) vplane(MTX.muroExtS, [x0, z + 220], [x0, z], -TH, 0); if (CAM.x > x1) vplane(MTX.muroExtS, [x1, z], [x1, z + 220], -TH, 0); }
    if (CAM.x < L.x0) vplane(MTX.muroExtS, [L.x0, z + 400], [L.x0, z], -H0, 0); if (CAM.x > L.x1) vplane(MTX.muroExtS, [L.x1, z], [L.x1, z + 400], -H0, 0); });
  put_(z, () => {
    /* el cuerpo con el arco de entrada y cuatro ventanas */
    const D = BEX.DOOR, wins = [[-460, -330], [-260, -130], [130, 260], [330, 460]];
    { const a = PJ(D.x0, -D.h, z), b = PJ(D.x1, 0, z); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(60,140,200)'); g.addColorStop(1, 'rgb(150,220,255)'); ctx.fillStyle = g; const P = poly3([[D.x0, 0, z], [D.x0, -D.h + 90, z], ...Array.from({ length: 13 }, (_, k) => { const a2 = PI + k / 12 * PI; return [(D.x0 + D.x1) / 2 + Math.cos(a2) * 90, -D.h + 90 + Math.sin(a2) * 90, z]; }), [D.x1, -D.h + 90, z], [D.x1, 0, z]]); if (P) ctx.fill(P); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 320 * PS(z), '140,220,255', .5); }
    for (const [x0, x1] of wins) { const a = PJ(x0, -330, z), b = PJ(x1, -200, z); ctx.fillStyle = dk > .3 ? 'rgb(150,220,255)' : 'rgb(110,180,230)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 160 * PS(z), '150,220,255', .25 + dk * .2); }
    wallHoles(MTX.muroExt, [L.x0, z], [L.x1, z], -H0, 0, [[D.x0 - L.x0, D.x1 - L.x0, -D.h, 0], ...wins.map(([x0, x1]) => [x0 - L.x0, x1 - L.x0, -330, -200])]);
    holeReveal('z', z - 30, D.x0, D.x1, -D.h, 0, 30, [190, 226, 246]);
    for (const [x0, x1] of wins) { holeReveal('z', z - 16, x0, x1, -330, -200, 16, [200, 230, 248]); const m = PJ((x0 + x1) / 2, -330, z - 1), m2 = PJ((x0 + x1) / 2, -200, z - 1), s = PS(z); ctx.fillStyle = 'rgb(220,240,252)'; ctx.fillRect(m[0] - 3 * s, m[1], 6 * s, m2[1] - m[1]); }
    /* el arco: dovelas de hielo alrededor */ for (let k = 0; k <= 10; k++) { const a2 = PI + k / 10 * PI, cx = (D.x0 + D.x1) / 2, c = PJ(cx + Math.cos(a2) * 104, -D.h + 90 + Math.sin(a2) * 104, z - 2), s = PS(z); ctx.fillStyle = 'rgb(226,244,252)'; ctx.beginPath(); ctx.arc(c[0], c[1], 13 * s, 0, TAU); ctx.fill(); }
    /* almenas con nieve y el friso con el rótulo */
    for (let x = L.x0; x < L.x1; x += 80) { box3({ x0: x + 8, x1: x + 52, y0: -H0 - 50, y1: -H0, z0: z - 10, z1: z + 30 }, { front: [150, 200, 232], top: [246, 250, 255], left: [120, 176, 214], right: [120, 176, 214] }); const P = poly3([[x + 4, -H0 - 50, z - 12], [x + 56, -H0 - 50, z - 12], [x + 50, -H0 - 62, z - 12], [x + 10, -H0 - 62, z - 12]]); if (P) { ctx.fillStyle = 'rgb(250,252,255)'; ctx.fill(P); } }
    carambanos(L.x0, L.x1, -H0, z - 2, 40, 40, 3);
    const sg = PJ(0, -H0 + 46, z - 3), s = PS(z); ctx.save(); ctx.fillStyle = 'rgba(226,246,255,.98)'; ctx.font = `${Math.max(4, 54 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(120,210,255,.95)'; ctx.shadowBlur = 14 * s; ctx.fillText('BALNEARIO TÉMPANO', sg[0], sg[1]); ctx.shadowBlur = 0; ctx.fillStyle = 'rgb(40,80,130)'; ctx.font = `600 ${Math.max(3, 15 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('Descanso a −18 °C · Aquí nada cambia', sg[0], sg[1] + 40 * s); ctx.restore();
    /* las torres: fuste de bloques, ventana alta, cono de nieve y bandera */
    for (const [x0, x1] of [[L.x0 - TW, L.x0], [L.x1, L.x1 + TW]]) { vplane(MTX.muroExt, [x0, z - 40], [x1, z - 40], -TH, 0, { u1: TW / (L.x1 - L.x0) * 2 }); const cx = (x0 + x1) / 2, a = PJ(cx - 30, -TH + 170, z - 41), b = PJ(cx + 30, -TH + 260, z - 41); ctx.fillStyle = 'rgb(150,220,255)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 120 * s, '150,220,255', .3);
      const base = [PJ(x0 - 20, -TH, z - 44), PJ(x1 + 20, -TH, z - 44)], tip = PJ(cx, -TH - 260, z - 44); ctx.fillStyle = 'rgb(236,244,252)'; ctx.beginPath(); ctx.moveTo(base[0][0], base[0][1]); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(base[1][0], base[1][1]); ctx.fill(); ctx.fillStyle = 'rgba(150,176,220,.55)'; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(base[1][0], base[1][1]); ctx.lineTo((base[0][0] + base[1][0]) / 2 + 10 * s, base[0][1]); ctx.fill(); carambanos(x0 - 16, x1 + 16, -TH, z - 46, 8, 30, 9);
      const pole = PJ(cx, -TH - 260, z - 44), pole2 = PJ(cx, -TH - 360, z - 44); ctx.strokeStyle = 'rgb(80,80,90)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(pole[0], pole[1]); ctx.lineTo(pole2[0], pole2[1]); ctx.stroke();
      const fl = []; for (let k = 0; k <= 8; k++) { const v = k / 8, w = Math.sin(t * 5 + v * 4 + cx) * 8 * v; fl.push([pole2[0] + v * 70 * s, pole2[1] + w * s]); } ctx.fillStyle = 'rgb(116,28,46)'; ctx.beginPath(); fl.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let k = 8; k >= 0; k--) ctx.lineTo(fl[k][0], fl[k][1] + 40 * s); ctx.fill(); copoT(fl[4][0], fl[4][1] + 20 * s, 12 * s, 0, 'rgba(236,246,255,.95)'); }
    /* la chimenea que echa frío */ const ch = PJ(380, -H0 - 160, z + 40); ctx.fillStyle = 'rgb(160,200,230)'; ctx.fillRect(ch[0] - 24 * s, ch[1], 48 * s, 110 * s); steamPuffs(t, toPx(ch)[0], toPx(ch)[1], 40 * s * U, .9, { n: 12, col: '220,240,255' }); });
  /* las columnas de la entrada, el porche y las antorchas de llama fría */
  for (const x of [-150, 150]) put_(z - 100, () => { box3({ x0: x - 22, x1: x + 22, y0: -300, y1: 0, z0: z - 140, z1: z - 100 }, { front: [180, 220, 246], left: [150, 196, 230], right: [150, 196, 230], top: [236, 248, 255] });
    const p = PJ(x + (x < 0 ? -50 : 50), -200, z - 120), s = PS(z - 120); ctx.strokeStyle = 'rgb(70,70,80)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 200 * s); ctx.stroke(); const fl = Math.sin(t * 8 + x) * .2; ctx.fillStyle = 'rgb(140,220,255)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 10 * s, 9 * s, (20 + fl * 10) * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,250,255)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 4 * s, 9 * s, 0, 0, TAU); ctx.fill(); LGF(p[0], p[1] - 10 * s, 50 * s, '150,230,255', .7); LGT(p[0], p[1], 300 * s, '140,220,255', .35); });
  put_(z - 90, () => { box3({ x0: -200, x1: 200, y0: -320, y1: -296, z0: z - 150, z1: z }, { front: [200, 232, 250], bottom: [150, 190, 220], top: [246, 250, 255] }); carambanos(-190, 190, -296, z - 151, 16, 30, 7); for (let k = 0; k < 3; k++) box3({ x0: -150 - k * 16, x1: 150 + k * 16, y0: -(3 - k) * 12, y1: -(2 - k) * 12, z0: z - 150 - k * 24, z1: z - 100 }, { front: [214, 236, 250], top: [240, 248, 255] }); });
}
function drawBalnearioExt(t, o = {}) {
  lightsBegin(); T0(); const L = BEX.LODGE, dk = clamp(o.dusk ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, cssc(mixc([120, 150, 210], [40, 46, 90], dk))); g.addColorStop(1, cssc(mixc([255, 214, 180], [230, 140, 120], dk))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* las cumbres de detrás (con su base en el horizonte) y la bruma del llano de la cima */ { const hz = toPx(PJ(0, 0, 60000))[1], c = MTX.cumbreB, cw = W * 1.4, ch = cw * c.height / c.width, mg = ctx.createLinearGradient(0, hz - H * .3, 0, hz); mg.addColorStop(0, cssc(mixc([226, 214, 226], [90, 80, 120], dk), 0)); mg.addColorStop(.5, cssc(mixc([222, 212, 228], [90, 80, 120], dk))); mg.addColorStop(1, cssc(mixc([236, 236, 246], [120, 116, 150], dk))); ctx.fillStyle = mg; ctx.fillRect(0, hz - H * .3, W, H * .3 + 4); ctx.drawImage(c, -W * .2 - CAM.x * .02 * U, hz - ch * .97, cw, ch); ctx.fillStyle = cssc(mixc([236, 236, 246], [120, 116, 150], dk)); ctx.fillRect(0, hz - 2, W, H); }
  ctx.restore(); T0();
  hplane(MTX.snow, -BEX.X * 3, BEX.X * 3, BEX.Z0, BEX.ZF * 4, 0);
  /* montones de nieve, rocas y el camino pisado */
  for (const [x, z, r] of [[-2200, 2600, 260], [1800, 2800, 320], [2600, 1300, 200], [-2700, 1000, 220], [900, 3600, 400]]) put(z + r, () => { const P = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [x + Math.cos(a) * r, -Math.max(0, Math.sin(a)) * r * .35 - .5, z + Math.sin(a) * r * .35]; })); if (P) { ctx.fillStyle = 'rgb(246,248,252)'; ctx.fill(P); } const q = PJ(x + r * .3, -r * .1, z), s = PS(z); ctx.fillStyle = 'rgba(160,176,220,.35)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], r * .5 * s, r * .1 * s, 0, 0, TAU); ctx.fill(); });
  palacioHielo(t, put, dk);
  put(BEX.STATION.z + 160, () => estacionTele(t, o.station || {}));
  for (const [x, z, i] of [[-2400, 2200, 0], [-1100, 2500, 1], [1500, 2400, 2], [2100, 1900, 0], [2900, 2500, 1], [-2900, 1500, 2], [2600, 900, 2], [-2700, 500, 1], [1200, 2900, 0], [-300, 3200, 2]]) put(z, () => { const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgba(150,166,214,.35)'; ctx.beginPath(); ctx.ellipse(p[0] - 160 * s, p[1], 240 * s, 22 * s, 0, 0, TAU); ctx.fill(); bill(MTX.pines[i], x, 0, z); });
  BEX.BATHS.forEach(([x, z], i) => put(z + 60, () => { const P = poly3([[x - 130, -.4, z - 90], [x + 130, -.4, z - 90], [x + 130, -.4, z + 90], [x - 130, -.4, z + 90]]); if (P) { ctx.fillStyle = 'rgba(130,96,70,.85)'; ctx.fill(P); ctx.strokeStyle = 'rgba(90,60,40,.7)'; ctx.lineWidth = 1; for (let k = -120; k <= 120; k += 20) { const a = PJ(x + k, -.5, z - 90), b = PJ(x + k, -.5, z + 90); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    banera(t, x, z, 'becarioA', i); for (let k = 0; k < 4; k++) { const u = ((t * .25 + k / 4 + i * .3) % 1), q = PJ(x - 50 + k * 34, -50 - u * 120, z), s = PS(z); ctx.fillStyle = `rgba(236,246,255,${.35 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (14 + u * 30) * s, 0, TAU); ctx.fill(); } }));
  /* el camino de tablones de la estación a la puerta */
  { for (let k = 0; k < 12; k++) { const z = 700 + k * 64, x = lerp(-1300, -120, k / 11), P = poly3([[x - 50, -.5, z], [x + 50, -.5, z], [x + 50, -.5, z + 40], [x - 50, -.5, z + 40]]); if (P) { ctx.fillStyle = 'rgba(120,90,70,.75)'; ctx.fill(P); } } }
  if (o.items) o.items(put, t);
  flush();
  if (dk > .01) tint([170, 150, 200], .35 * dk);
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
  nieve(t, o.snow ?? .3, { speed: .8 });
}
/* =========================== EL SALÓN DE HIELO =========================== */
const SLH = { X: 820, ZB: 1500, Z0: -400, CEIL: -470, WIN: { x0: -560, x1: 560, y0: -430, y1: -70 }, DESK: { x0: -760, x1: -470, z0: 520, z1: 640, top: -78 }, DOME: { x: 560, z: 820 }, DOOR: { z0: 980, z1: 1180 },
  SCULPT: [[-700, 980, 'pato'], [-700, 1260, 'fuente']], CHAIRS: [[-560, 1040], [-380, 1080], [380, 1080], [560, 1040]], TEMPANO: { x: 0, z: 1330 } };
function lamparaCarambanos(t, x, y, z, on = 1) { const s = PS(z); for (const [r, n, L] of [[150, 18, 70], [100, 12, 100], [50, 8, 130]]) for (let i = 0; i < n; i++) { const a = i / n * TAU + r, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r * .5, p = PJ(px, y, pz), q = PJ(px, y + L * (.7 + hsh(i, r) * .4), pz), ss = PS(pz);
  ctx.fillStyle = 'rgba(220,244,255,.85)'; ctx.beginPath(); ctx.moveTo(p[0] - 4 * ss, p[1]); ctx.lineTo(p[0] + 4 * ss, p[1]); ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill(); if ((i + Math.floor(t * 3)) % 7 === 0) { ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(q[0] - 1.5 * ss, q[1] - 8 * ss, 3 * ss, 3 * ss); } }
  const c = PJ(x, y + 60, z); LGT(c[0], c[1], 520 * s, '255,214,170', .18 * on); LGF(c[0], c[1], 90 * s, '230,248,255', .35 * on); }
function esculturaHielo(t, x, z, kind) { const s = PS(z); box3({ x0: x - 50, x1: x + 50, y0: -90, y1: 0, z0: z - 50, z1: z + 50 }, { front: [200, 226, 244], top: [236, 248, 255], right: [170, 206, 232], left: [170, 206, 232] });
  const b = PJ(x, -90, z); ctx.save(); ctx.globalAlpha = .82; ctx.fillStyle = 'rgb(206,236,252)'; ctx.strokeStyle = 'rgba(120,180,226,.9)'; ctx.lineWidth = Math.max(1, 1.5 * s);
  if (kind === 'pato') { ctx.beginPath(); ctx.ellipse(b[0], b[1] - 30 * s, 46 * s, 28 * s, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(b[0] + 30 * s, b[1] - 74 * s, 20 * s, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(b[0] + 48 * s, b[1] - 76 * s); ctx.lineTo(b[0] + 70 * s, b[1] - 70 * s); ctx.lineTo(b[0] + 48 * s, b[1] - 66 * s); ctx.fill(); ctx.stroke(); ctx.fillRect(b[0] + 20 * s, b[1] - 64 * s, 16 * s, 20 * s); }
  else { ctx.beginPath(); ctx.ellipse(b[0], b[1] - 12 * s, 50 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillRect(b[0] - 8 * s, b[1] - 90 * s, 16 * s, 80 * s); ctx.beginPath(); ctx.ellipse(b[0], b[1] - 92 * s, 30 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(b[0] - 30 * s, b[1] - 50 * s, 3 * s, 30 * s); }
function maquetaAlmagre(t, x, z, o = {}) { const s = PS(z); box3({ x0: x - 120, x1: x + 120, y0: -80, y1: 0, z0: z - 80, z1: z + 80 }, { front: [110, 84, 66], top: [140, 110, 86], left: [90, 66, 50], right: [90, 66, 50] });
  const P = poly3([[x - 110, -81, z - 70], [x + 110, -81, z - 70], [x + 110, -81, z + 70], [x - 110, -81, z + 70]]); if (P) { ctx.fillStyle = 'rgb(240,246,252)'; ctx.fill(P); }
  for (let i = 0; i < 14; i++) { const hx = x - 90 + (i % 7) * 30, hz = z - 40 + Math.floor(i / 7) * 70 + (i % 2) * 8; if (Math.abs(hx - x) < 40 && Math.abs(hz - z) < 30) continue; const hc = [[236, 200, 150], [214, 140, 110], [240, 226, 190], [200, 110, 90]][i % 4]; box3({ x0: hx - 9, x1: hx + 9, y0: -81 - 18, y1: -81, z0: hz - 8, z1: hz + 8 }, { front: hc, top: [250, 252, 255], left: shc(hc, -.2), right: shc(hc, -.2) }); const wp = PJ(hx, -81 - 9, hz - 8.5); ctx.fillStyle = 'rgba(90,70,60,.8)'; ctx.fillRect(wp[0] - 2 * s, wp[1] - 3 * s, 4 * s, 5 * s); }
  const pond = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [x + Math.cos(a) * 34, -81.5, z + Math.sin(a) * 18]; })); if (pond) { ctx.fillStyle = 'rgb(160,206,240)'; ctx.fill(pond); }
  const c = PJ(x, -150, z), r = 112 * s; ctx.fillStyle = 'rgba(210,236,255,.14)'; ctx.beginPath(); ctx.ellipse(c[0], PJ(x, -81, z)[1], r, r * 1.05, 0, PI, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(c[0] - r * .45, c[1] - r * .1, r * .1, r * .35, -.4, 0, TAU); ctx.fill();
  const lab = PJ(x, -40, z - 81); ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(lab[0] - 80 * s, lab[1] - 12 * s, 160 * s, 24 * s); ctx.fillStyle = 'rgb(60,90,140)'; ctx.font = `${Math.max(3, 13 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ALMAGRE A −18 °C · PRÓXIMAMENTE', lab[0], lab[1]); }
function sillonHielo(x, z) { box3({ x0: x - 40, x1: x + 40, y0: -40, y1: 0, z0: z - 34, z1: z + 34 }, { front: [190, 222, 244], top: [226, 244, 252], left: [160, 200, 230], right: [160, 200, 230] }); box3({ x0: x - 40, x1: x + 40, y0: -100, y1: -40, z0: z + 22, z1: z + 34 }, { front: [200, 230, 248], top: [236, 248, 255] }); }
function puertaCamara(t, o = {}) { const X = SLH.X - 1, D = SLH.DOOR, op = clamp(o.open ?? 0);
  const P = poly3([[X, -260, D.z0], [X, -260, D.z1], [X, 0, D.z1], [X, 0, D.z0]]); if (P) { ctx.fillStyle = op > .02 ? 'rgb(30,50,80)' : 'rgb(170,180,190)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,100,110)'; ctx.lineWidth = 3; ctx.stroke(P); }
  const h = PJ(X, -130, D.z0 + 30), s = PS(D.z0); ctx.fillStyle = 'rgb(120,130,144)'; ctx.fillRect(h[0] - 3 * s, h[1] - 20 * s, 6 * s, 40 * s);
  const lab = PJ(X, -300, (D.z0 + D.z1) / 2); ctx.fillStyle = 'rgb(200,50,56)'; ctx.font = `${Math.max(3, 15 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CÁMARA FRIGORÍFICA', lab[0], lab[1]); ctx.font = `${Math.max(3, 10 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('MANTENER CERRADA', lab[0], lab[1] + 18 * s); }
/* drawSalonHielo: o.win ('tarde' | 'noche'), o.sled (el trineo en la terraza: {lights}), o.tempano (función que lo dibuja delante del ventanal), o.chairs (quién está sentado), o.items, o.fx, o.frost (aliento 0…1: la sala se blanquea)
   La sala de un hotel de hielo: paredes de bloques con luz dentro (sin dientes: vplaneC), pilastras con apliques de vela, el friso
   tallado, la bóveda con nervios, el ventanal con su jamba sobre el valle, el suelo pulido que refleja toda la sala (mirrorScene) y a
   quien pasa por encima (pxReflect), alfombras de piel, mesitas con cócteles, la recepción tallada con el tablero de llaves en la
   pared, las esculturas con su foco y la luz del atardecer que entra por el ventanal. */
const SLH_PIL = { L: [100, 500, 900, 1300], R: [100, 500, 860, 1330] };
function salonHieloArq(t, o, put_) {
  const X = SLH.X, ZB = SLH.ZB, Wn = SLH.WIN, CE = SLH.CEIL, zc = Math.max(SLH.Z0, CAM.z + 20), us = (zc - SLH.Z0) / (ZB - SLH.Z0);
  hplane(MTX.boveda, -X, X, SLH.Z0, ZB, CE);
  vplaneC(MTX.muroS, [-X, zc], [-X, ZB], CE, 0, { u0: us }); vplaneC(MTX.muroS, [X, ZB], [X, zc], CE, 0, { u1: 1 - us });
  /* el ventanal: el valle, la terraza con el trineo, la jamba de hielo y los parteluces */
  { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB), ta = toPx(a), tb = toPx(b); if (!MIR.on) valleDraw(o.win === 'noche' ? MTX.valleN : MTX.valle, .5 + CAM.x * .0001, .42, 1.1, [ta[0], ta[1], tb[0] - ta[0], tb[1] - ta[1]]);
    else { ctx.fillStyle = o.win === 'noche' ? 'rgb(40,46,90)' : 'rgb(250,200,170)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); const P = poly3([[-2000, -.5, ZB + 40], [2000, -.5, ZB + 40], [2000, -.5, ZB + 900], [-2000, -.5, ZB + 900]]); if (P) { ctx.fillStyle = 'rgb(236,242,250)'; ctx.fill(P); }
    for (let x = -2000; x <= 2000; x += 60) { const q = PJ(x, -90, ZB + 260), q2 = PJ(x, 0, ZB + 260); ctx.strokeStyle = 'rgba(120,150,190,.8)'; ctx.lineWidth = Math.max(1, 3 * PS(ZB + 260)); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); } { const q = PJ(-2000, -90, ZB + 260), q2 = PJ(2000, -90, ZB + 260); ctx.lineWidth = Math.max(1, 5 * PS(ZB + 260)); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); }
    if (o.sled && !MIR.on) trineoGlaciar(t, 420, ZB + 1100, o.sled); ctx.restore(); }
  wallHoles(MTX.muro, [-X, ZB], [X, ZB], CE, 0, [[Wn.x0 + X, Wn.x1 + X, Wn.y0, Wn.y1]]);
  holeReveal('z', ZB - 40, Wn.x0, Wn.x1, Wn.y0, Wn.y1, 40, [190, 222, 244]);
  { const s = PS(ZB); ctx.fillStyle = 'rgb(214,236,250)'; for (let x = Wn.x0 + 280; x < Wn.x1 - 1; x += 280) { const p = PJ(x, Wn.y0, ZB - 20), q = PJ(x, Wn.y1, ZB - 20); ctx.fillRect(p[0] - 7 * s, p[1], 14 * s, q[1] - p[1]); } const m = PJ(Wn.x0, -250, ZB - 20), m2 = PJ(Wn.x1, -250, ZB - 20); ctx.fillRect(m[0], m[1] - 5 * s, m2[0] - m[0], 10 * s);
    const sill = PJ(Wn.x0 - 30, Wn.y1, ZB - 46), sill2 = PJ(Wn.x1 + 30, Wn.y1 + 16, ZB - 46); ctx.fillStyle = 'rgb(240,248,255)'; ctx.fillRect(sill[0], sill[1], sill2[0] - sill[0], sill2[1] - sill[1]);
    if (!MIR.on) { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); for (const [cx, cy] of [[a[0], a[1]], [b[0], a[1]], [a[0], b[1]], [b[0], b[1]]]) { const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 * s); gr.addColorStop(0, 'rgba(246,252,255,.8)'); gr.addColorStop(1, 'rgba(246,252,255,0)'); ctx.fillStyle = gr; ctx.fillRect(cx - 120 * s, cy - 120 * s, 240 * s, 240 * s); }
      LGT((a[0] + b[0]) / 2, b[1], 700 * s, o.win === 'noche' ? '120,140,220' : '255,170,120', .2); } }
  carambanos(-X, X, CE, ZB - 2, 40, 40, 11);
  /* pilastras con apliques; vigas de la bóveda */
  for (const z of SLH_PIL.L) put_(z + 50, () => { pilastraHielo(-X, z, CE, -1); apliqueHielo(t, -X + 34, z, -250, -1); });
  for (const z of SLH_PIL.R) put_(z + 50, () => { pilastraHielo(X, z, CE, 1); apliqueHielo(t, X - 34, z, -250, 1); });
  for (const z of [300, 700, 1100]) put_(z + 20, () => box3({ x0: -X, x1: X, y0: CE, y1: CE + 34, z0: z - 18, z1: z + 18 }, { front: [150, 196, 230], bottom: [110, 160, 206] }));
  /* el tablero de llaves en la pared izquierda (detrás de la recepción) */
  put_(SLH.DESK.z1 + 120, () => { const x = -X + 2, z0 = SLH.DESK.z0 + 40, z1 = SLH.DESK.z1 + 160, P = poly3([[x, -330, z0], [x, -330, z1], [x, -170, z1], [x, -170, z0]]); if (P) { ctx.fillStyle = 'rgb(110,74,52)'; ctx.fill(P); ctx.strokeStyle = 'rgb(70,44,30)'; ctx.lineWidth = 3; ctx.stroke(P); }
    for (let i = 0; i < 12; i++) { const z = lerp(z0 + 20, z1 - 20, (i % 6) / 5), y = -300 + Math.floor(i / 6) * 70, q = PJ(x + 1, y, z), s = PS(z); ctx.fillStyle = 'rgb(214,180,90)'; ctx.fillRect(q[0] - 1.5 * s, q[1], 3 * s, 14 * s); if (i !== 7) { ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(q[0] - 4 * s, q[1] + 13 * s, 8 * s, 10 * s); } } });
  /* la recepción tallada: frente de hielo con luz, sobre de madera, libro, campanilla y lamparita */
  put_(SLH.DESK.z1, () => recepcionHielo(t, o));
  for (const [x, z, k] of SLH.SCULPT) put_(z + 50, () => { esculturaHielo(t, x, z, k); const p = PJ(x, -10, z - 52); LGT(p[0], p[1] - 40 * PS(z), 180 * PS(z), '150,220,255', .13); });
  put_(SLH.DOME.z + 80, () => maquetaAlmagre(t, SLH.DOME.x, SLH.DOME.z));
  put_(SLH.DOOR.z1, () => puertaCamara(t, o.door || {}));
  for (const [x, z] of SLH.CHAIRS) put_(z + 34, () => { sillonHielo(x, z); const P = poly3([[x - 36, -41, z - 30], [x + 36, -41, z - 30], [x + 36, -41, z + 20], [x - 36, -41, z + 20]]); if (P) { ctx.fillStyle = 'rgba(240,242,248,.95)'; ctx.fill(P); } });
  for (const [x, z] of [[-470, 1060], [470, 1060]]) put_(z + 22, () => mesitaHielo(t, x, z));
  put_(700, () => lamparaCarambanos(t, 0, CE + 20, 760));
  /* dos estandartes con el copo de Témpano a los lados del ventanal, mecidos por la corriente */
  for (const x of [-705, 705]) put_(ZB - 30, () => { const top = CE + 70, bot = -150, w = 110, n = 10, pts = []; for (let i = 0; i <= n; i++) { const v = i / n, sw = Math.sin(t * 1.3 + v * 2.4 + x) * 10 * v * v; pts.push([x - w / 2 + sw, lerp(top, bot, v), ZB - 30 - sw * .4]); } const P = poly3(pts.concat(pts.map(([px, py, pz]) => [px + w, py, pz]).reverse())); if (P) { ctx.fillStyle = 'rgb(116,28,46)'; ctx.fill(P); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = Math.max(1, 3 * PS(ZB)); ctx.stroke(P); }
    const c = PJ(x + Math.sin(t * 1.3 + 1.2 + x) * 4, -320, ZB - 31), s = PS(ZB); copoT(c[0], c[1], 44 * s, 0, 'rgba(236,246,255,.92)'); const r = PJ(x - w / 2 - 10, top, ZB - 30), r2 = PJ(x + w / 2 + 10, top, ZB - 30); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(r[0], r[1]); ctx.lineTo(r2[0], r2[1]); ctx.stroke(); });
}
function recepcionHielo(t, o) { const D = SLH.DESK, s = PS(D.z0);
  if (o.desk) o.desk();
  box3({ x0: D.x0, x1: D.x1, y0: D.top + 8, y1: 0, z0: D.z0, z1: D.z1 }, { front: [130, 186, 224], right: [110, 166, 210], left: [110, 166, 210] });
  { const a = PJ(D.x0 + 14, D.top + 22, D.z0 - 1), b = PJ(D.x1 - 14, -12, D.z0 - 1), g = ctx.createRadialGradient((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) * .6); g.addColorStop(0, 'rgba(200,244,255,.6)'); g.addColorStop(1, 'rgba(200,244,255,.05)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgba(240,252,255,.8)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  box3({ x0: D.x0 - 8, x1: D.x1 + 8, y0: D.top, y1: D.top + 8, z0: D.z0 - 8, z1: D.z1 + 4 }, { front: [110, 70, 46], top: [140, 96, 64], right: [90, 56, 36], left: [90, 56, 36] });
  const p = PJ((D.x0 + D.x1) / 2, D.top + 46, D.z0 - 2); ctx.fillStyle = 'rgb(40,80,130)'; ctx.font = `${Math.max(3, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RECEPCIÓN', p[0], p[1]);
  const bk = poly3([[D.x0 + 40, D.top - .5, D.z0 + 30], [D.x0 + 110, D.top - .5, D.z0 + 30], [D.x0 + 110, D.top - .5, D.z0 + 80], [D.x0 + 40, D.top - .5, D.z0 + 80]]); if (bk) { ctx.fillStyle = 'rgb(246,240,226)'; ctx.fill(bk); ctx.strokeStyle = 'rgb(150,40,46)'; ctx.lineWidth = 2; ctx.stroke(bk); }
  const b = PJ(D.x1 - 40, D.top, D.z0 + 30); ctx.fillStyle = 'rgb(214,180,90)'; ctx.beginPath(); ctx.arc(b[0], b[1] - 4 * s, 7 * s, PI, TAU); ctx.fill(); ctx.fillRect(b[0] - 9 * s, b[1] - 4 * s, 18 * s, 3 * s); ctx.fillRect(b[0] - 1 * s, b[1] - 14 * s, 2 * s, 4 * s);
  const l = PJ(D.x0 + 20, D.top - 60, D.z0 + 70), l2 = PJ(D.x0 + 20, D.top, D.z0 + 70); ctx.strokeStyle = 'rgb(160,130,80)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(l2[0], l2[1]); ctx.lineTo(l[0], l[1]); ctx.stroke(); ctx.fillStyle = 'rgb(250,226,170)'; ctx.beginPath(); ctx.moveTo(l[0] - 14 * s, l[1] + 10 * s); ctx.lineTo(l[0] + 14 * s, l[1] + 10 * s); ctx.lineTo(l[0] + 8 * s, l[1] - 6 * s); ctx.lineTo(l[0] - 8 * s, l[1] - 6 * s); ctx.fill(); LGT(l[0], l[1] + 10 * s, 200 * s, '255,190,120', .3); }
function drawSalonHielo(t, o = {}) {
  lightsBegin(); T0(); const X = SLH.X, ZB = SLH.ZB, Wn = SLH.WIN;
  /* el reflejo de la sala en el hielo pulido; luego el suelo (translúcido) encima */
  mirrorScene(0, () => salonHieloArq(t, o, put));
  hplane(MTX.pulido, -X, X, SLH.Z0, ZB, 0, { a: .74 });
  /* la luz del atardecer en el suelo y dos alfombras de piel */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x0, x1] of [[-560, -290], [-270, -10], [10, 270], [290, 560]]) { const P = poly3([[x0, -.3, ZB - 40], [x1, -.3, ZB - 40], [x1 * 1.2 + 40, -.3, ZB - 900], [x0 * 1.2 + 40, -.3, ZB - 900]]); if (P) { const p0 = PJ(0, 0, ZB), p1 = PJ(0, 0, ZB - 900), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, o.win === 'noche' ? 'rgba(120,140,220,.12)' : 'rgba(255,180,120,.2)'); g.addColorStop(1, 'rgba(255,180,120,0)'); ctx.fillStyle = g; ctx.fill(P); } } ctx.restore();
  put(1180, () => alfombraPiel(0, 1060, 330, 120, 3)); put(560, () => alfombraPiel(-560, 470, 200, 80, 7));
  SUELO_ESPEJO.on = 1; SUELO_ESPEJO.t = t;
  salonHieloArq(t, o, put);
  for (const [a, b] of [[[-X, SLH.Z0], [-X, ZB]], [[X, SLH.Z0], [X, ZB]], [[-X, ZB - 2], [X, ZB - 2]]]) hlNieveRincon(a, b, { d: 60, h: 30, a: .45 });
  if (o.tempano) put(SLH.TEMPANO.z, () => o.tempano());
  if (o.items) o.items(put, t);
  flush(); SUELO_ESPEJO.on = 0;
  /* el aire: escarcha que flota en la luz del ventanal */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 50; i++) { const u = hsh(i, 3), zz = lerp(ZB - 60, ZB - 900, u), xx = lerp(-500, 500, hsh(i, 5)) * (1 + u * .2) + Math.sin(t * .3 + i * 2) * 14, yy = -40 - hsh(i, 4) * 300 + Math.sin(t * .4 + i) * 20, p = PJ(xx, yy, zz), s = PS(zz), fl = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,236,214,${.45 * fl})`; ctx.fillRect(p[0] - 1.2 * s, p[1] - 1.2 * s, 2.4 * s, 2.4 * s); } ctx.restore();
  tint([110, 150, 214], .42);
  if ((o.frost ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(236,248,255,${.6 * o.frost})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== LA CÁMARA FRIGORÍFICA =========================== */
const CFR = { X: 460, ZB: 760, Z0: -300, CEIL: -300, DOOR: { x0: 130, x1: 330 }, BLOCK: { x: -40, z: 520 }, PHOTO: { x: -260, z: 740 } };
function cajaEtiq(x, y, z, w, h, col, txt) { box3({ x0: x - w / 2, x1: x + w / 2, y0: -y - h, y1: -y, z0: z - 18, z1: z + 18 }, { front: col, top: shc(col, .3), left: shc(col, -.2), right: shc(col, -.2) }); const p = PJ(x, -y - h / 2, z - 19), s = PS(z); ctx.fillStyle = 'rgba(250,250,246,.9)'; ctx.fillRect(p[0] - w * .4 * s, p[1] - 6 * s, w * .8 * s, 12 * s); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `700 ${Math.max(3, 5.5 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1]);
  ctx.fillStyle = 'rgba(240,250,255,.85)'; const q = PJ(x - w / 2, -y - h, z - 18), r = PJ(x + w / 2, -y - h, z - 18); ctx.fillRect(q[0], q[1] - 2 * s, r[0] - q[0], 3 * s); }
const CF_ITEMS = [[-0, 'HELADO VAINILLA 1994', [236, 220, 170]], [1, 'GUISANTES', [120, 190, 110]], [2, 'CROQUETAS', [214, 160, 90]], [0, 'POLOS DE LIMÓN', [240, 230, 120]], [1, 'HIELO PICADO', [200, 226, 246]], [2, 'TARTA (NO TOCAR)', [246, 170, 200]]];
/* estantería de rejilla de pie en una caja {x0, x1, z0, z1}: cuatro patas, baldas de varilla escarchadas */
function rackFrio(B, rows) { const col = [176, 186, 198], top = -rows[rows.length - 1] - 30;
  for (const x of [B.x0, B.x1]) for (const z of [B.z0, B.z1]) box3({ x0: x - 2.5, x1: x + 2.5, y0: top, y1: 0, z0: z - 2.5, z1: z + 2.5 }, { front: col, left: shc(col, -.2), right: shc(col, -.2) });
  const along = B.z1 - B.z0 > B.x1 - B.x0;
  for (const y of rows) { const P = poly3([[B.x0, -y, B.z0], [B.x1, -y, B.z0], [B.x1, -y, B.z1], [B.x0, -y, B.z1]]); if (P) { ctx.fillStyle = 'rgba(150,160,176,.35)'; ctx.fill(P); ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(206,216,230,.75)'; ctx.lineWidth = 1;
      if (along) for (let z = B.z0; z <= B.z1; z += 8) { const a = PJ(B.x0, -y, z), b = PJ(B.x1, -y, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } else for (let x = B.x0; x <= B.x1; x += 8) { const a = PJ(x, -y, B.z0), b = PJ(x, -y, B.z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
    if (along) box3({ x0: B.x0 < 0 ? B.x1 - 1 : B.x0, x1: B.x0 < 0 ? B.x1 + 1 : B.x0 + 1, y0: -y - 2, y1: -y + 1, z0: B.z0, z1: B.z1 }, { left: [210, 220, 232], right: [210, 220, 232] }); else box3({ x0: B.x0, x1: B.x1, y0: -y - 2, y1: -y + 1, z0: B.z0 - 1, z1: B.z0 + 1 }, { front: [210, 220, 232] }); } }
function drawCamara(t, o = {}) {
  lightsBegin(); T0(); const X = CFR.X, ZB = CFR.ZB, D = CFR.DOOR, op = clamp(o.open ?? 0), CE = CFR.CEIL, zc = Math.max(CFR.Z0, CAM.z + 20), us = (zc - CFR.Z0) / (ZB - CFR.Z0);
  hplane(MTX.panelC, -X, X, CFR.Z0, ZB, CE); hplane(MTX.chapa, -X, X, CFR.Z0, ZB, 0);
  vplaneC(MTX.panelS, [-X, zc], [-X, ZB], CE, 0, { u0: us }); vplaneC(MTX.panelS, [X, ZB], [X, zc], CE, 0, { u1: 1 - us });
  /* la puerta del fondo: cerrada (acero con tirador) o abierta (la luz cálida del salón y el frío que sale) */
  { const a = PJ(D.x0, -230, ZB), b = PJ(D.x1, 0, ZB), s = PS(ZB);
    if (op > .02) { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(255,214,170)'); g.addColorStop(1, 'rgb(250,190,150)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); LGT((a[0] + b[0]) / 2, b[1], 360 * s, '255,190,130', .32 * op);
      const fl = poly3([[D.x0, -.5, ZB], [D.x1, -.5, ZB], [D.x1 + 140, -.5, ZB - 420], [D.x0 - 60, -.5, ZB - 420]]); if (fl) { ctx.fillStyle = `rgba(255,206,160,${.4 * op})`; ctx.fill(fl); } }
    else { ctx.fillStyle = 'rgb(176,186,198)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let k = 0; k < 4; k++) ctx.fillRect(a[0] + (b[0] - a[0]) * (.1 + k * .22), a[1], 2 * s, b[1] - a[1]); ctx.fillStyle = 'rgb(90,98,110)'; const h = PJ(D.x0 + 30, -120, ZB - 1); ctx.fillRect(h[0] - 4 * s, h[1] - 30 * s, 8 * s, 60 * s); } }
  wallHoles(MTX.panelB, [-X, ZB], [X, ZB], CE, 0, [[D.x0 + X, D.x1 + X, -230, 0]]);
  holeReveal('z', ZB - 14, D.x0, D.x1, -230, 0, 14, [120, 130, 146]);
  { const s = PS(ZB); if (op > .02) { const a = PJ(D.x0, -230, ZB), dw = PJ(D.x0 - op * 170, -230, ZB - op * 90), dw2 = PJ(D.x0 - op * 170, 0, ZB - op * 90), b = PJ(D.x0, 0, ZB); ctx.fillStyle = 'rgb(170,180,192)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(dw[0], dw[1]); ctx.lineTo(dw2[0], dw2[1]); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill(); }
    cortinaTiras(t, D.x0, D.x1, -230, ZB - 16, op);
    if (op > .02) for (let i = 0; i < 10; i++) { const u = ((t * .5 + i / 10) % 1), q = PJ(D.x0 + 30 + hsh(i, 2) * 140 + u * 60, -10 - u * 10, ZB - 20 - u * 120); ctx.fillStyle = `rgba(236,246,255,${.4 * op * (1 - u)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], (14 + u * 30) * s, (6 + u * 6) * s, 0, 0, TAU); ctx.fill(); }
    const lamp = PJ((D.x0 + D.x1) / 2, -250, ZB - 1), on = o.beep && Math.floor(t * 4) % 2; ctx.fillStyle = on ? 'rgb(255,60,60)' : 'rgb(110,40,40)'; ctx.beginPath(); ctx.arc(lamp[0], lamp[1], 8 * s, 0, TAU); ctx.fill(); if (on) { LGF(lamp[0], lamp[1], 40 * s, '255,60,60', .7); LGT(lamp[0], lamp[1], 300 * s, '255,60,60', .3); ctx.fillStyle = 'rgb(255,80,80)'; ctx.font = `700 ${Math.max(3, 12 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PUERTA ABIERTA', lamp[0], lamp[1] - 20 * s); }
    /* el termómetro de la puerta */ const th = PJ(D.x1 + 50, -200, ZB - 1), th2 = PJ(D.x1 + 120, -170, ZB - 1); ctx.fillStyle = 'rgb(20,22,28)'; ctx.fillRect(th[0], th[1], th2[0] - th[0], th2[1] - th[1]); ctx.fillStyle = op > .5 ? 'rgb(255,170,80)' : 'rgb(255,70,60)'; ctx.font = `700 ${Math.max(3, 13 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(op > .5 ? '−9 °C' : '−24 °C', (th[0] + th2[0]) / 2, (th[1] + th2[1]) / 2); LGF((th[0] + th2[0]) / 2, (th[1] + th2[1]) / 2, 30 * s, '255,80,60', .3); }
  carambanos(-X, X, CE, ZB - 2, 30, 28, 13);
  /* el evaporador del techo: dos ventiladores, aletas escarchadas, carámbanos y el frío que cae */
  put(400, () => { box3({ x0: -220, x1: 220, y0: CE, y1: CE + 70, z0: 360, z1: 440 }, { front: [184, 194, 206], bottom: [140, 150, 164] }); const s = PS(360);
    for (let k = -5; k <= 5; k++) { const a = PJ(k * 18, CE + 8, 359), b = PJ(k * 18, CE + 62, 359); ctx.strokeStyle = 'rgba(110,120,134,.6)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (const fx of [-150, 150]) { const c = PJ(fx, CE + 35, 359); ctx.fillStyle = 'rgb(60,68,82)'; ctx.beginPath(); ctx.arc(c[0], c[1], 28 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(150,160,174)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 4; k++) { const a = t * (o.fan ?? 6) + k * TAU / 4 + fx; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * 24 * s, c[1] + Math.sin(a) * 24 * s); ctx.stroke(); } ctx.beginPath(); ctx.arc(c[0], c[1], 28 * s, 0, TAU); ctx.stroke(); }
    carambanos(-220, 220, CE + 70, 359, 22, 34, 5);
    if (op < .5) for (let i = 0; i < 8; i++) { const u = ((t * .35 + i / 8) % 1), q = PJ(-180 + i * 52, CE + 80 + u * 190, 380), s2 = PS(380); ctx.fillStyle = `rgba(236,246,255,${.22 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (10 + u * 34) * s2, 0, TAU); ctx.fill(); } });
  /* las estanterías de pie: al fondo a la izquierda, y a lo largo de las dos paredes */
  put(ZB - 30, () => { rackFrio({ x0: -X + 16, x1: D.x0 - 30, z0: ZB - 60, z1: ZB - 10 }, [40, 110, 180, 250]); CF_ITEMS.forEach(([row, txt, col], i) => cajaEtiq(-X + 80 + (i % 3) * 110, [40, 110, 180][row] + 3, ZB - 35, 70, 46, col, txt)); });
  for (const [x0, x1, z0, z1] of [[-X + 6, -X + 66, 380, 650], [X - 66, X - 6, 160, 650]]) put(z1, () => { rackFrio({ x0, x1, z0, z1 }, [30, 100, 170]); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const z = z0 + 30 + k * 62 + (r % 2) * 10; if ((k + r) % 3 === 2) continue; cajaEtiq((x0 + x1) / 2, [30, 100, 170][r] + 3, z, 44, 34 + (k % 2) * 8, [[236, 220, 170], [200, 226, 246], [240, 200, 210], [214, 160, 90]][(k + r) % 4], ['1994', '1995', '1996', 'GUISANTES'][(k + r * 2) % 4]); } });
  /* la foto de 1994 dentro de un bloque de hielo, en la estantería del fondo */
  put(CFR.PHOTO.z - 10, () => { const P = CFR.PHOTO, a = PJ(P.x - 40, -300, P.z - 40), b = PJ(P.x + 40, -250, P.z - 40); ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(232,206,160)'; ctx.fillRect(a[0] + 3, a[1] + 3, b[0] - a[0] - 6, (b[1] - a[1]) * .7);
    const c = elencoCanvas('tempano', { happy: true }), cell = Math.max(1, Math.round(PS(P.z) * U * .9)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const ta = toPx(a), tb = toPx(b); ctx.drawImage(c, (ta[0] + tb[0]) / 2 - c.width * cell / 2, ta[1] + 3, c.width * cell, Math.min(c.height * cell, (tb[1] - ta[1]) * .7 - 4)); ctx.restore(); T0();
    ctx.save(); ctx.globalAlpha = .45; box3({ x0: P.x - 50, x1: P.x + 50, y0: -310, y1: -240, z0: P.z - 45, z1: P.z - 20 }, { front: [200, 230, 250], top: [236, 248, 255] }); ctx.restore(); if (o.glint) { const g = PJ(P.x + 30, -300, P.z - 46); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(g[0] - 2, g[1], 4, 10); LGF(g[0], g[1], 18, '255,255,255', .6); } });
  for (const [x, z] of [[-250, 250], [250, 250], [0, 620]]) put(z + 30, () => luzJaula(t, x, z, CE, 1));
  if (o.items) o.items(put, t);
  flush();
  /* la niebla a ras de suelo, que se arrastra hacia la puerta si está abierta */
  for (let i = 0; i < 14; i++) { const u = ((t * (.04 + op * .1) + i / 14) % 1), z = lerp(80, ZB - 40, hsh(i, 3)), x = lerp(-X, X, (hsh(i, 4) + u * (op > .02 ? .4 : .15)) % 1), q = PJ(x, -8, z), s = PS(z); ctx.fillStyle = `rgba(230,242,255,${.07 + .03 * Math.sin(t + i)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], 130 * s, 10 * s, 0, 0, TAU); ctx.fill(); }
  tint([104, 134, 196], .5 * (1 - op * .3));
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL SALÓN DEL PROFESOR (la sala del monólogo) ===========================
   Otra sala, no la recepción: el ventanal en arco sobre el valle al atardecer con su luz en haces y la escarcha que flota en ellos,
   el suelo de hielo oscuro que lo refleja todo, columnas de hielo, estandartes con el copo de Témpano que se mecen con la corriente
   del ventanal, dos lámparas-copo, la alfombra azul, la consola del Profesor y la puerta de la cámara frigorífica en la pared derecha. */
const SPROF = { X: 900, ZB: 1700, Z0: -400, CEIL: -620, WIN: { x0: -620, x1: 620, y0: -340, y1: -40, ry: 230 }, TEMPANO: { x: 0, z: 1560 }, CONSOLE: { x: 430, z: 1520 },
  CHAIRS: [[-470, 1060], [-290, 1100], [290, 1100], [470, 1060]], COLS: [[-700, 560], [-700, 980], [-700, 1400], [700, 560], [700, 980], [700, 1400]], DOOR: { z0: 1120, z1: 1330 } };
function salonProfesorPaint() { if (MTX.floorD) return; MTX.floorD = paintSueloHielo(1800, 2100, 761); texShade(MTX.floorD, [30, 50, 100], .55); hlSueloAcabado(MTX.floorD, 765); MTX.iceD = paintBloquesHielo(1800, 620, 762, { bh: 60 }); texShade(MTX.iceD, [40, 60, 120], .42); MTX.iceDS = paintBloquesHielo(2100, 620, 763, { bh: 60 }); texShade(MTX.iceDS, [30, 50, 110], .5); MTX.ceilD = hlBoveda(1800, 2100, 764); }
/* ---------- la pasada de calidad del salón del Profesor ---------- */
/* la bóveda: sillares de hielo en hiladas a lo ancho con su luz dentro y juntas de nieve, un nervio de nieve compacta cada 3,5 m (paralelos a las
   tiras de hplane: sin dientes), más clara en el centro que en los arranques y el calor del atardecer que entra por el ventanal (y = 0 es el fondo) */
function hlBoveda(w, h, seed) {
  const T = tex(w, h, .7), g = T.g, r = mulberry32(seed), gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgb(30,50,90)'); gx.addColorStop(.5, 'rgb(80,112,160)'); gx.addColorStop(1, 'rgb(30,50,90)'); g.fillStyle = gx; g.fillRect(0, 0, w, h);
  for (let y = 0, row = 0; y < h; y += 64, row++) for (let x = row % 2 ? -70 : 0; x < w; ) { const bw = 120 + r() * 70, a = .06 + r() * .1; g.fillStyle = `rgba(190,226,252,${a})`; g.fillRect(x + 3, y + 3, bw - 6, 58);
      const cx = x + bw * (.3 + r() * .4), cy = y + 20 + r() * 24, rg = g.createRadialGradient(cx, cy, 0, cx, cy, bw * .5); rg.addColorStop(0, `rgba(170,236,255,${.12 + r() * .14})`); rg.addColorStop(1, 'rgba(170,236,255,0)'); g.fillStyle = rg; g.fillRect(x + 3, y + 3, bw - 6, 58);
      g.fillStyle = 'rgba(230,244,255,.32)'; g.fillRect(x + 3, y + 3, bw - 6, 1.6); g.fillStyle = 'rgba(10,24,50,.35)'; g.fillRect(x + 3, y + 59, bw - 6, 1.6); g.fillStyle = 'rgba(214,236,252,.4)'; g.fillRect(x, y, 3, 64); x += bw; }
  g.fillStyle = 'rgba(214,236,252,.45)'; for (let y = 0; y < h; y += 64) g.fillRect(0, y, w, 2.5);
  for (let y = 175; y < h; y += 350) { const gr = g.createLinearGradient(0, y - 16, 0, y + 30); gr.addColorStop(0, 'rgb(236,246,255)'); gr.addColorStop(.45, 'rgb(186,214,240)'); gr.addColorStop(.6, 'rgba(20,36,70,.55)'); gr.addColorStop(1, 'rgba(20,36,70,0)'); g.fillStyle = gr; g.fillRect(0, y - 16, w, 46); }
  { const gr = g.createLinearGradient(0, 0, 0, 700); gr.addColorStop(0, 'rgba(255,184,140,.42)'); gr.addColorStop(1, 'rgba(255,184,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 700); }
  for (let i = 0; i < w * h / 2500; i++) { g.fillStyle = `rgba(255,255,255,${.2 + r() * .5})`; g.fillRect(r() * w, r() * h, 1.4, 1.4); }
  texDesgaste(T, { ao: [0, 60, 140, 140], aoA: .5, seed: seed + 1, col: [10, 20, 50] }); return T;
}
/* el acabado del hielo oscuro del suelo (y = 1700 − z): escarcha junto a las paredes y alrededor de las columnas, rayas de patín, el brillo cálido
   del atardecer delante del ventanal y la nieve que entra por debajo de él */
function hlSueloAcabado(T, seed) { const g = T.g, w = T.w, h = T.h, r = mulberry32(seed);
  for (const [x0, x1] of [[0, 140], [w, w - 140]]) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgba(226,240,252,.42)'); gr.addColorStop(1, 'rgba(226,240,252,0)'); g.fillStyle = gr; g.fillRect(Math.min(x0, x1), 0, 140, h); }
  for (const [cx, cz] of SPROF.COLS) { const x = cx + w / 2, y = 1700 - cz, rg = g.createRadialGradient(x, y, 30, x, y, 120); rg.addColorStop(0, 'rgba(236,246,255,.5)'); rg.addColorStop(1, 'rgba(236,246,255,0)'); g.fillStyle = rg; g.fillRect(x - 120, y - 120, 240, 240); }
  g.strokeStyle = 'rgba(240,250,255,.5)'; g.lineWidth = .8; for (let i = 0; i < w * h / 1800; i++) { const x = r() < .5 ? r() * 130 : w - r() * 130, y = r() * h, a = r() * TAU, L = 3 + r() * 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.moveTo(x, y); g.lineTo(x + Math.cos(a + 1) * L * .6, y + Math.sin(a + 1) * L * .6); g.stroke(); }
  g.strokeStyle = 'rgba(220,240,255,.18)'; for (let i = 0; i < 50; i++) { const x = 200 + r() * (w - 400), y = 200 + r() * (h - 400), R = 80 + r() * 260, a = r() * TAU; g.lineWidth = .6 + r() * .8; g.beginPath(); g.ellipse(x, y, R, R * .45, r() * .6 - .3, a, a + .4 + r() * .8); g.stroke(); }
  { const gr = g.createLinearGradient(0, 0, 0, 500); gr.addColorStop(0, 'rgba(255,190,150,.22)'); gr.addColorStop(1, 'rgba(255,190,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, 500); const gs = g.createLinearGradient(0, 0, 0, 60); gs.addColorStop(0, 'rgba(240,248,255,.6)'); gs.addColorStop(1, 'rgba(240,248,255,0)'); g.fillStyle = gs; g.fillRect(0, 0, w, 60); }
}
/* la nieve que se acumula al pie de una pared de hielo (a → b, puntos [x, z] del pie): una banda blanca que entra d en el suelo y sube h por la pared */
function hlNieveRincon(a, b, o = {}) { const d = o.d ?? 60, h = o.h ?? 30, al = o.a ?? .5, dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let nx = -dz / L, nz = dx / L;
  if ((CAM.x - a[0]) * nx + (CAM.z - a[1]) * nz < 0) { nx = -nx; nz = -nz; } if (Math.max(a[1], b[1]) - CAM.z < 14) return; const A = [a[0], Math.max(a[1], CAM.z + 14)], B = [b[0], Math.max(b[1], CAM.z + 14)], mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2;
  const band = (pts, p0, p1, A_) => { const P = poly3(pts); if (!P) return; const q0 = PJ(...p0), q1 = PJ(...p1), gr = ctx.createLinearGradient(q0[0], q0[1], q1[0], q1[1]); gr.addColorStop(0, `rgba(236,246,255,${A_})`); gr.addColorStop(1, 'rgba(236,246,255,0)'); ctx.fillStyle = gr; ctx.fill(P); };
  band([[A[0], -.4, A[1]], [B[0], -.4, B[1]], [B[0] + nx * d, -.4, B[1] + nz * d], [A[0] + nx * d, -.4, A[1] + nz * d]], [mx, 0, mz], [mx + nx * d, 0, mz + nz * d], al);
  band([[A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], -h, B[1]], [A[0], -h, A[1]]], [mx, 0, mz], [mx, -h, mz], al * .8); }
/* el contorno del ventanal en arco (puntos 3D en la pared del fondo) */
function arcoVentanal(z) { const W_ = SPROF.WIN, pts = [[W_.x0, W_.y1, z]]; for (let i = 0; i <= 24; i++) { const a = PI + i / 24 * PI; pts.push([Math.cos(a) * (W_.x1 - W_.x0) / 2, W_.y0 + Math.sin(a) * W_.ry, z]); } pts.push([W_.x1, W_.y1, z]); return pts; }
function estandarte(t, x, z, side) { const top = -540, bot = -240, w = 150, n = 10, pts = []; for (let i = 0; i <= n; i++) { const v = i / n, sway = Math.sin(t * 1.4 + v * 2.2 + z * .01) * 14 * v * v; pts.push([x - side * 2, lerp(top, bot, v), z - w / 2 + sway]); }
  const right = pts.map(([px, py, pz]) => [px, py, pz + w]); const P = poly3(pts.concat(right.reverse())); if (P) { ctx.fillStyle = 'rgb(120,30,46)'; ctx.fill(P); }
  const c = PJ(x - side * 3, -420, z + Math.sin(t * 1.4 + 1.1 + z * .01) * 6), s = PS(z); ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(.45, 1); copoT(0, 0, 40 * s, 0, 'rgba(236,246,255,.9)'); ctx.restore();
  const tip = PJ(x - side * 2, bot + 20, z + Math.sin(t * 1.4 + 2.2 + z * .01) * 14); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(tip[0] - 2, tip[1], 4, 10 * s); }
function columnaHielo(x, z) { const r = 46;
  /* la nieve amontonada al pie */ { const P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU, k = 1 + .12 * Math.sin(i * 2.3 + x); return [x + Math.cos(a) * (r + 34) * k, -.6, z + Math.sin(a) * (r + 30) * k]; })); if (P) { ctx.fillStyle = 'rgba(236,246,255,.75)'; ctx.fill(P); } }
  box3({ x0: x - r, x1: x + r, y0: SPROF.CEIL, y1: 0, z0: z - r, z1: z + r }, { front: [150, 196, 230], left: [120, 170, 214], right: [120, 170, 214] });
  /* el fuste: la luz dentro del hielo (más clara en el eje), tres estrías y la escarcha que sube desde abajo */
  { const F = poly3([[x - r, SPROF.CEIL + 40, z - r - .5], [x + r, SPROF.CEIL + 40, z - r - .5], [x + r, -30, z - r - .5], [x - r, -30, z - r - .5]]); if (F) { const a = PJ(x - r, 0, z - r), b = PJ(x + r, 0, z - r), g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(40,80,140,.25)'); g.addColorStop(.42, 'rgba(220,246,255,.4)'); g.addColorStop(.6, 'rgba(200,236,255,.18)'); g.addColorStop(1, 'rgba(40,80,140,.3)'); ctx.fillStyle = g; ctx.fill(F);
      const s = PS(z - r); ctx.strokeStyle = 'rgba(70,120,180,.4)'; ctx.lineWidth = Math.max(.6, 2 * s); for (const fx of [-.5, 0, .5]) { const p = PJ(x + fx * r, SPROF.CEIL + 44, z - r - .6), q = PJ(x + fx * r, -34, z - r - .6); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      const f0 = PJ(x, -110, z - r), f1 = PJ(x, -30, z - r), gf = ctx.createLinearGradient(0, f0[1], 0, f1[1]); gf.addColorStop(0, 'rgba(240,250,255,0)'); gf.addColorStop(1, 'rgba(240,250,255,.55)'); ctx.fillStyle = gf; ctx.fill(F); } }
  const a = PJ(x - r * .5, SPROF.CEIL, z - r - 1), b = PJ(x - r * .25, 0, z - r - 1); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  box3({ x0: x - r - 14, x1: x + r + 14, y0: SPROF.CEIL, y1: SPROF.CEIL + 40, z0: z - r - 14, z1: z + r + 14 }, { front: [200, 228, 248], bottom: [150, 190, 226] }); box3({ x0: x - r - 8, x1: x + r + 8, y0: SPROF.CEIL + 40, y1: SPROF.CEIL + 52, z0: z - r - 8, z1: z + r + 8 }, { front: [176, 212, 240], bottom: [130, 172, 214] });
  box3({ x0: x - r - 14, x1: x + r + 14, y0: -30, y1: 0, z0: z - r - 14, z1: z + r + 14 }, { front: [200, 228, 248], top: [220, 240, 252] }); box3({ x0: x - r - 8, x1: x + r + 8, y0: -42, y1: -30, z0: z - r - 8, z1: z + r + 8 }, { front: [186, 220, 244], top: [230, 244, 252] });
  /* su reflejo en el hielo */ const f = poly3([[x - r, 0, z - r - 2], [x + r, 0, z - r - 2], [x + r * 1.2, 0, z - r - 260], [x - r * 1.2, 0, z - r - 260]]); if (f) { const p0 = PJ(x, 0, z - r), p1 = PJ(x, 0, z - r - 260), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, 'rgba(170,214,244,.45)'); g.addColorStop(1, 'rgba(170,214,244,0)'); ctx.fillStyle = g; ctx.fill(f); } }
function lamparaCopo(t, x, z, on = 1) { const y = SPROF.CEIL + 170, c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgba(200,220,240,.8)'; ctx.lineWidth = Math.max(1, 2 * s); const top = PJ(x, SPROF.CEIL, z); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  copoT(c[0], c[1], 90 * s, t * .1, 'rgba(230,246,255,.95)'); for (let i = 0; i < 6; i++) { const a = t * .1 + i * PI / 3, q = [c[0] + Math.cos(a) * 90 * s, c[1] + Math.sin(a) * 90 * s * .4]; ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(q[0], q[1], 4 * s, 0, TAU); ctx.fill(); LGF(q[0], q[1], 20 * s, '210,240,255', .5 * on); }
  LGT(c[0], c[1], 520 * s, '170,210,255', .32 * on); }
function consolaTempano(t, o = {}) { const C = SPROF.CONSOLE, z = C.z; box3({ x0: C.x - 110, x1: C.x + 110, y0: -96, y1: 0, z0: z - 40, z1: z + 40 }, { front: [60, 70, 90], top: [90, 104, 130], left: [44, 52, 70], right: [44, 52, 70] });
  const s = PS(z); for (let i = 0; i < 8; i++) { const p = PJ(C.x - 90 + i * 24, -84, z - 41); ctx.fillStyle = ['rgb(120,220,255)', 'rgb(255,90,90)', 'rgb(250,214,90)'][(i + Math.floor(t * 2)) % 3]; ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); }
  const l = PJ(C.x + 80, -96, z - 10), l2 = PJ(C.x + 80 + Math.sin(o.lever ?? 0) * 30, -150, z - 10); ctx.strokeStyle = 'rgb(170,176,190)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(l2[0], l2[1]); ctx.stroke(); ctx.fillStyle = 'rgb(220,60,60)'; ctx.beginPath(); ctx.arc(l2[0], l2[1], 9 * s, 0, TAU); ctx.fill();
  const scr = PJ(C.x - 90, -60, z - 41), scr2 = PJ(C.x + 50, -20, z - 41); ctx.fillStyle = 'rgb(10,30,50)'; ctx.fillRect(scr[0], scr[1], scr2[0] - scr[0], scr2[1] - scr[1]); ctx.fillStyle = 'rgb(120,220,255)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('ESTANQUE: −18 °C · 00:00', scr[0] + 4 * s, (scr[1] + scr2[1]) / 2); }
/* drawSalonProfesor: o.sled, o.tempano(), o.items, o.fx, o.frost, o.door ({open}), o.refl (lista de [id, f, x, z] que se reflejan en el hielo), o.shafts (0…1) */
function drawSalonProfesor(t, o = {}) {
  lightsBegin(); T0(); const X = SPROF.X, ZB = SPROF.ZB, Wn = SPROF.WIN, sh = o.shafts ?? 1;
  /* el reflejo de la sala en el hielo oscuro (paredes, columnas, estandartes, lámparas y el ventanal como mancha de luz) */
  const arq = put_ => { const zc = Math.max(SPROF.Z0, CAM.z + 20), us = (zc - SPROF.Z0) / (ZB - SPROF.Z0); hplane(MTX.ceilD, -X, X, SPROF.Z0, ZB, SPROF.CEIL);
    vplaneC(MTX.muroDS, [-X, zc], [-X, ZB], SPROF.CEIL, 0, { u0: us }); vplaneC(MTX.muroDS, [X, ZB], [X, zc], SPROF.CEIL, 0, { u1: 1 - us }); vplane(MTX.muroD, [-X, ZB], [X, ZB], SPROF.CEIL, 0);
    if (MIR.on) { const P = poly3(arcoVentanal(ZB - 1)); if (P) { ctx.fillStyle = 'rgb(250,196,160)'; ctx.fill(P); } }
    for (const [x, z] of SPROF.COLS) put_(z + 46, () => columnaHielo(x, z)); for (const [x, z] of [[-X, 780], [-X, 1200], [X, 780]]) put_(z + 80, () => estandarte(t, x, z, x < 0 ? -1 : 1)); for (const x of [-360, 360]) put_(820, () => lamparaCopo(t, x, 900, 1)); };
  mirrorScene(0, () => arq(put));
  hplane(MTX.floorD, -X, X, SPROF.Z0, ZB, 0, { a: .78 });
  { const zc = Math.max(SPROF.Z0, CAM.z + 20), us = (zc - SPROF.Z0) / (ZB - SPROF.Z0); hplane(MTX.ceilD, -X, X, SPROF.Z0, ZB, SPROF.CEIL); vplaneC(MTX.muroDS, [-X, zc], [-X, ZB], SPROF.CEIL, 0, { u0: us }); vplaneC(MTX.muroDS, [X, ZB], [X, zc], SPROF.CEIL, 0, { u1: 1 - us }); vplane(MTX.muroD, [-X, ZB], [X, ZB], SPROF.CEIL, 0); }
  /* el ventanal: el valle al atardecer y la terraza con el trineo */
  { const arc = arcoVentanal(ZB - 1), P = poly3(arc); if (P) { ctx.save(); ctx.clip(P); const a = PJ(Wn.x0, Wn.y0 - Wn.ry, ZB), b = PJ(Wn.x1, Wn.y1, ZB), ta = toPx(a), tb = toPx(b); valleDraw(MTX.valle, .62 + CAM.x * .0001, .5, 1.2, [ta[0], ta[1], tb[0] - ta[0], tb[1] - ta[1]]);
      const F = poly3([[-3000, -.5, ZB], [3000, -.5, ZB], [3000, -.5, ZB + 1200], [-3000, -.5, ZB + 1200]]); if (F) { ctx.fillStyle = 'rgb(236,240,248)'; ctx.fill(F); } if (o.sled) trineoGlaciar(t, 520, ZB + 1100, o.sled);
      ctx.fillStyle = 'rgba(255,200,150,.12)'; ctx.fill(P); ctx.restore();
      ctx.strokeStyle = 'rgb(150,196,230)'; ctx.lineWidth = Math.max(2, 14 * PS(ZB)); ctx.stroke(P); for (const x of [-310, 0, 310]) { const p = PJ(x, Wn.y0 - Math.sqrt(Math.max(0, 1 - (x / 620) ** 2)) * Wn.ry, ZB - 1), q = PJ(x, Wn.y1, ZB - 1); ctx.lineWidth = Math.max(1, 8 * PS(ZB)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      const m = PJ(0, -300, ZB); LGT(m[0], m[1], 1100 * PS(ZB), '255,190,140', .35); }
    /* la escarcha en las esquinas bajas del cristal, el alféizar de hielo con su nieve y los carámbanos del muro */
    { const s = PS(ZB), a = PJ(Wn.x0, Wn.y1, ZB - 1), b = PJ(Wn.x1, Wn.y1, ZB - 1), P2 = poly3(arc); if (P2) { ctx.save(); ctx.clip(P2); for (const c of [a, b]) { const gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 170 * s); gr.addColorStop(0, 'rgba(246,252,255,.75)'); gr.addColorStop(.5, 'rgba(246,252,255,.25)'); gr.addColorStop(1, 'rgba(246,252,255,0)'); ctx.fillStyle = gr; ctx.fillRect(c[0] - 170 * s, c[1] - 170 * s, 340 * s, 340 * s); }
        const gb = ctx.createLinearGradient(0, a[1], 0, a[1] - 40 * s); gb.addColorStop(0, 'rgba(246,252,255,.5)'); gb.addColorStop(1, 'rgba(246,252,255,0)'); ctx.fillStyle = gb; ctx.fillRect(a[0], a[1] - 40 * s, b[0] - a[0], 40 * s); ctx.restore(); } }
    box3({ x0: Wn.x0 - 34, x1: Wn.x1 + 34, y0: Wn.y1, y1: Wn.y1 + 14, z0: ZB - 44, z1: ZB - 1 }, { front: [176, 214, 242], top: [246, 250, 255] });
    { const s = PS(ZB - 44), pts = [], nn = 40; for (let i = 0; i <= nn; i++) { const x = lerp(Wn.x0 - 30, Wn.x1 + 30, i / nn); pts.push(PJ(x, Wn.y1 - 3 - 5 * Math.abs(Math.sin(i * 1.7)) - 3, ZB - 30)); } const e = PJ(Wn.x1 + 30, Wn.y1, ZB - 30), e0 = PJ(Wn.x0 - 30, Wn.y1, ZB - 30); ctx.fillStyle = 'rgb(248,252,255)'; ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.lineTo(e[0], e[1]); ctx.closePath(); ctx.fill(); }
    carambanos(Wn.x0 - 30, Wn.x1 + 30, Wn.y1 + 14, ZB - 45, 26, 14, 31); }
  carambanos(-X, X, SPROF.CEIL, ZB - 2, 44, 46, 29);
  for (const [a, b] of [[[-X, SPROF.Z0], [-X, ZB]], [[X, SPROF.Z0], [X, ZB]], [[-X, ZB - 2], [Wn.x0 - 40, ZB - 2]], [[Wn.x1 + 40, ZB - 2], [X, ZB - 2]]]) hlNieveRincon(a, b, { d: 70, h: 34, a: .5 });
  /* la alfombra azul hasta el ventanal */ { const P = poly3([[-120, -.4, SPROF.Z0 + 400], [120, -.4, SPROF.Z0 + 400], [120, -.4, ZB - 60], [-120, -.4, ZB - 60]]); if (P) { ctx.fillStyle = 'rgba(40,70,130,.85)'; ctx.fill(P); ctx.strokeStyle = 'rgba(214,180,90,.8)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  /* el suelo recibe la luz del atardecer en manchas alargadas */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x0, x1] of [[-600, -320], [-290, -15], [15, 290], [320, 600]]) { const P = poly3([[x0, -.3, ZB - 20], [x1, -.3, ZB - 20], [x1 * 1.25 + 60, -.3, ZB - 1000], [x0 * 1.25 + 60, -.3, ZB - 1000]]); if (P) { const p0 = PJ(0, 0, ZB), p1 = PJ(0, 0, ZB - 1000), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, `rgba(255,180,120,${.22 * sh})`); g.addColorStop(1, 'rgba(255,180,120,0)'); ctx.fillStyle = g; ctx.fill(P); } } ctx.restore();
  /* la puerta de la cámara frigorífica en la pared derecha */
  put(SPROF.DOOR.z1, () => { const D = SPROF.DOOR, xw = X - 1, op = clamp(o.door?.open ?? 0), P = poly3([[xw, -280, D.z0], [xw, -280, D.z1], [xw, 0, D.z1], [xw, 0, D.z0]]); if (P) { ctx.fillStyle = op > .02 ? 'rgb(20,36,60)' : 'rgb(160,172,186)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,100,114)'; ctx.lineWidth = 3; ctx.stroke(P); }
    const lab = PJ(xw, -310, (D.z0 + D.z1) / 2), s = PS(D.z0); ctx.fillStyle = 'rgb(220,70,76)'; ctx.font = `${Math.max(3, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CÁMARA FRIGORÍFICA', lab[0], lab[1]); });
  for (const [x, z] of SPROF.CHAIRS) put(z + 34, () => sillonHielo(x, z));
  put(SPROF.CONSOLE.z + 40, () => consolaTempano(t, o.console || {}));
  /* los reflejos de los personajes en el hielo (debajo de ellos) */
  for (const [id, f, x, z, a] of o.refl || []) put(z + .6, () => pxReflect(id, f, x, 0, z, t, { a: a ?? .28, amp: .3 }));
  SUELO_ESPEJO.on = 1; SUELO_ESPEJO.t = t; SUELO_ESPEJO.a = .26;
  if (o.tempano) put(SPROF.TEMPANO.z, () => o.tempano());
  if (o.items) o.items(put, t);
  for (const [x, z] of SPROF.COLS) put(z + 46, () => columnaHielo(x, z)); for (const [x, z] of [[-X, 780], [-X, 1200], [X, 780]]) put(z + 80, () => estandarte(t, x, z, x < 0 ? -1 : 1)); for (const x of [-360, 360]) put(820, () => lamparaCopo(t, x, 900, 1));
  flush(); SUELO_ESPEJO.on = 0; SUELO_ESPEJO.a = .3;
  /* los haces del atardecer en el aire, con la escarcha que flota dentro */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x0, x1] of [[-600, -320], [-290, -15], [15, 290], [320, 600]]) { const P = poly3([[x0, -300, ZB - 4], [x1, -300, ZB - 4], [x1 * 1.25 + 60, 0, ZB - 1000], [x0 * 1.25 + 60, 0, ZB - 1000]]); if (P) { const p0 = PJ(0, -300, ZB), p1 = PJ(0, 0, ZB - 1000), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, `rgba(255,190,140,${.13 * sh})`); g.addColorStop(1, 'rgba(255,190,140,.01)'); ctx.fillStyle = g; ctx.fill(P); } }
  for (let i = 0; i < 70; i++) { const u = hsh(i, 3), lane = i % 4, x0 = [-600, -290, 15, 320][lane], x1 = [-320, -15, 290, 600][lane], zz = lerp(ZB - 40, ZB - 960, u), yy = lerp(-300, 0, u) - 20 - hsh(i, 4) * 120 + Math.sin(t * .4 + i) * 20, xx = lerp(lerp(x0, x1, hsh(i, 5)), lerp(x0, x1, hsh(i, 5)) * 1.25 + 60, u) + Math.sin(t * .3 + i * 2) * 14;
    const p = PJ(xx, yy, zz), s = PS(zz), fl = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,236,210,${.55 * fl * sh})`; ctx.fillRect(p[0] - 1.2 * s, p[1] - 1.2 * s, 2.4 * s, 2.4 * s); } ctx.restore();
  tint([120, 140, 206], .4);
  if ((o.frost ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(236,248,255,${.6 * o.frost})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
