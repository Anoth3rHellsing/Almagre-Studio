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
/* el valle desde la montaña: cielo, la cordillera, laderas con pinos, Almagre en el fondo con el estanque blanco; versiones de tarde y de noche (con luces) */
function paintValle() {
  const W2 = 2400, H2 = 1200, mkV = night => { const c = mk(W2, H2), g = c.getContext('2d'), r = mulberry32(91);
    const sk = g.createLinearGradient(0, 0, 0, H2 * .6); if (night) { sk.addColorStop(0, 'rgb(12,16,40)'); sk.addColorStop(1, 'rgb(60,62,104)'); } else { sk.addColorStop(0, 'rgb(150,170,214)'); sk.addColorStop(.7, 'rgb(250,206,170)'); sk.addColorStop(1, 'rgb(255,226,186)'); } g.fillStyle = sk; g.fillRect(0, 0, W2, H2);
    if (!night) { const sg = g.createRadialGradient(1700, 520, 10, 1700, 520, 260); sg.addColorStop(0, 'rgba(255,240,200,.9)'); sg.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = sg; g.fillRect(1400, 260, 600, 600); }
    else for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,240,${.3 + r() * .7})`; g.fillRect(r() * W2, r() * H2 * .45, 1.6, 1.6); }
    const range = (y0, amp, col, seed, snow) => { const pts = [[0, H2]]; for (let i = 0; i <= 80; i++) { const x = i / 80 * W2, v = Math.abs(FBM(i * .09, seed)) * 2 + Math.abs(Math.sin(i * .21 + seed)) * .6; pts.push([x, y0 - v * amp]); } pts.push([W2, H2]); g.fillStyle = cssc(night ? shc(col, -.55) : col); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill();
      if (snow) { g.save(); g.clip(); g.fillStyle = night ? 'rgba(170,186,226,.8)' : 'rgba(250,252,255,.92)'; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i]; if (y < y0 - amp * .5) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y + 70); g.lineTo(x - 40, y + 80); g.fill(); } } g.restore(); } };
    range(560, 260, [170, 184, 214], 3, true); range(660, 180, [140, 156, 190], 7, true);
    /* las laderas con pinos */ const slope = (yA, yB, col, n, seed) => { g.fillStyle = cssc(night ? shc(col, -.6) : col); g.beginPath(); g.moveTo(0, yA); g.quadraticCurveTo(W2 * .5, yB, W2, yA - 60); g.lineTo(W2, H2); g.lineTo(0, H2); g.fill(); const rr = mulberry32(seed); for (let i = 0; i < n; i++) { const x = rr() * W2, y = lerp(yA, yB, Math.sin(x / W2 * PI)) + 10 + rr() * 160, h = 30 + rr() * 30; g.fillStyle = night ? 'rgb(20,30,40)' : 'rgb(48,76,70)'; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h * .35, y); g.lineTo(x - h * .35, y); g.fill(); g.fillStyle = night ? 'rgba(160,176,214,.8)' : 'rgba(250,252,255,.9)'; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h * .14, y - h * .55); g.lineTo(x - h * .14, y - h * .55); g.fill(); } };
    slope(760, 700, [214, 226, 240], 220, 11);
    /* el fondo del valle: Almagre con su estanque helado */ g.fillStyle = night ? 'rgb(50,56,84)' : 'rgb(232,236,244)'; g.fillRect(0, 900, W2, 300);
    const tx = 760, ty = 960; for (let i = 0; i < 40; i++) { const x = tx + (r() - .5) * 520, y = ty + (r() - .5) * 90; g.fillStyle = night ? 'rgb(70,64,80)' : cssc(pick3(r, [[214, 140, 110], [230, 200, 160], [200, 110, 90]])); g.fillRect(x, y, 14, 10); g.fillStyle = night ? 'rgb(170,180,214)' : 'rgb(250,252,255)'; g.fillRect(x - 1, y - 3, 16, 4);
      if (night && r() < .6) { g.fillStyle = 'rgba(255,206,130,.95)'; g.fillRect(x + 4, y + 4, 3, 3); } }
    g.fillStyle = night ? 'rgb(150,170,210)' : 'rgb(244,250,255)'; g.beginPath(); g.ellipse(tx - 160, ty + 40, 70, 18, 0, 0, TAU); g.fill(); g.strokeStyle = night ? 'rgba(80,90,130,.8)' : 'rgba(170,190,220,.9)'; g.lineWidth = 2; g.stroke();
    MTX.pond = [tx - 160, ty + 40]; MTX.town = [tx, ty];
    slope(1020, 980, [226, 234, 246], 120, 13);
    return c; };
  MTX.valle = mkV(false); MTX.valleN = mkV(true);
}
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
  box3({ x0: S.x - 260, x1: S.x + 200, y0: -420, y1: 0, z0: z - 160, z1: z + 160 }, { front: [176, 172, 168], top: [246, 250, 255], right: [140, 136, 132] });
  const w = PJ(S.x - 30, -330, z - 161); ctx.strokeStyle = 'rgb(60,60,70)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.arc(w[0], w[1], 70 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = t * 1.2 * (o.spin ?? 1) + k * PI / 3; ctx.beginPath(); ctx.moveTo(w[0], w[1]); ctx.lineTo(w[0] + Math.cos(a) * 70 * s, w[1] + Math.sin(a) * 70 * s); ctx.stroke(); }
  const c0 = PJ(S.x - 100, -330, z - 161), c1 = PJ(S.x - 2600, -100, z - 900); ctx.strokeStyle = 'rgba(40,40,50,.9)'; ctx.lineWidth = Math.max(1, 2.5 * s); ctx.beginPath(); ctx.moveTo(c0[0], c0[1] - 6 * s); ctx.lineTo(c1[0], c1[1]); ctx.moveTo(c0[0], c0[1] + 6 * s); ctx.lineTo(c1[0], c1[1] + 12 * s); ctx.stroke();
  const lab = PJ(S.x - 30, -200, z - 161); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `${Math.max(4, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TELEFÉRICO · PICO NEVADO 2.418 m', lab[0], lab[1]);
  if (o.cabin !== false) cabinaRoja(t, S.x - 120, -250, z - 200, 1, o.cabinItems); }
/* la cabina roja (en el mundo): caja con ventanas, brazo al cable; o.items(cx, cy, s) dibuja quién va dentro */
function cabinaRoja(t, x, y, z, k = 1, items) { const s = PS(z) * k, p = PJ(x, y, z), sw = Math.sin(t * 1.3) * .03; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw);
  ctx.strokeStyle = 'rgb(50,50,60)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(0, -80 * s); ctx.lineTo(0, -10 * s); ctx.stroke(); ctx.fillStyle = 'rgb(50,50,60)'; ctx.fillRect(-14 * s, -88 * s, 28 * s, 10 * s);
  ctx.fillStyle = 'rgb(206,52,56)'; ctx.beginPath(); ctx.roundRect(-70 * s, -10 * s, 140 * s, 120 * s, 14 * s); ctx.fill(); ctx.fillStyle = 'rgb(246,250,255)'; ctx.beginPath(); ctx.roundRect(-74 * s, -18 * s, 148 * s, 14 * s, 6 * s); ctx.fill();
  ctx.fillStyle = 'rgb(214,236,250)'; ctx.fillRect(-60 * s, 4 * s, 120 * s, 52 * s); if (items) { ctx.save(); ctx.beginPath(); ctx.rect(-60 * s, 4 * s, 120 * s, 52 * s); ctx.clip(); items(0, 56 * s, s); ctx.restore(); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(-60 * s, 4 * s); ctx.lineTo(-30 * s, 4 * s); ctx.lineTo(-60 * s, 40 * s); ctx.fill(); ctx.fillStyle = 'rgb(170,40,44)'; ctx.fillRect(-2 * s, 4 * s, 4 * s, 52 * s);
  ctx.fillStyle = 'rgb(250,240,220)'; ctx.font = `700 ${Math.max(3, 10 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PICO NEVADO', 0, 86 * s); ctx.restore(); }
function drawBalnearioExt(t, o = {}) {
  lightsBegin(); T0(); const L = BEX.LODGE, dk = clamp(o.dusk ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, cssc(mixc([140, 170, 220], [40, 46, 90], dk))); g.addColorStop(1, cssc(mixc([255, 222, 186], [230, 140, 120], dk))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  bill(MTX.cord, 0, 0, 40000);
  hplane(MTX.snow, -BEX.X, BEX.X, BEX.Z0, BEX.ZF, 0); hplane(MTX.snow, -BEX.X * 3, -BEX.X, BEX.Z0, BEX.ZF, 0); hplane(MTX.snow, BEX.X, BEX.X * 3, BEX.Z0, BEX.ZF, 0);
  /* el refugio: muro de bloques de hielo, el tejado con nieve, el rótulo, la puerta y las ventanas azules */
  put(L.z + 200, () => { for (const [x, flip] of [[L.x0, 1], [L.x1, -1]]) if (flip > 0 ? CAM.x < x : CAM.x > x) vplane(MTX.iceS, flip > 0 ? [x, L.z + 400] : [x, L.z], flip > 0 ? [x, L.z] : [x, L.z + 400], -L.h, 0); });
  put(L.z, () => {
    vplane(MTX.ice, [L.x0, L.z], [L.x1, L.z], -L.h, 0);
    const D = BEX.DOOR, a = PJ(D.x0, -D.h, L.z - 1), b = PJ(D.x1, 0, L.z - 1); ctx.fillStyle = 'rgb(60,110,160)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(170,230,255,.55)'; ctx.fillRect(a[0] + 6 * PS(L.z), a[1] + 6 * PS(L.z), b[0] - a[0] - 12 * PS(L.z), b[1] - a[1] - 6 * PS(L.z)); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 260 * PS(L.z), '150,220,255', .45);
    for (const x of [-560, -330, 210, 440]) { const wa = PJ(x, -380, L.z - 1), wb = PJ(x + 120, -230, L.z - 1); ctx.fillStyle = 'rgb(130,200,246)'; ctx.fillRect(wa[0], wa[1], wb[0] - wa[0], wb[1] - wa[1]); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(wa[0], wa[1], (wb[0] - wa[0]) * .3, wb[1] - wa[1]); ctx.strokeStyle = 'rgb(70,110,150)'; ctx.lineWidth = Math.max(1, 4 * PS(L.z)); ctx.strokeRect(wa[0], wa[1], wb[0] - wa[0], wb[1] - wa[1]); LGT((wa[0] + wb[0]) / 2, (wa[1] + wb[1]) / 2, 160 * PS(L.z), '150,220,255', .3); }
    /* el tejado a dos aguas, cargado de nieve */
    const rf = [[L.x0 - 80, -L.h, L.z - 60], [0, -L.ridge, L.z - 60], [L.x1 + 80, -L.h, L.z - 60]], P = poly3(rf); if (P) { ctx.fillStyle = 'rgb(90,70,60)'; ctx.fill(P); }
    const sn = poly3([[L.x0 - 96, -L.h + 8, L.z - 64], [0, -L.ridge - 30, L.z - 64], [L.x1 + 96, -L.h + 8, L.z - 64], [L.x1 + 40, -L.h + 30, L.z - 64], [0, -L.ridge + 30, L.z - 64], [L.x0 - 40, -L.h + 30, L.z - 64]]); if (sn) { ctx.fillStyle = 'rgb(246,250,255)'; ctx.fill(sn); }
    carambanos(L.x0 - 60, L.x1 + 60, -L.h + 30, L.z - 64, 34, 46, 3);
    const sg = PJ(0, -470, L.z - 62), s = PS(L.z); ctx.fillStyle = 'rgba(214,240,255,.95)'; ctx.font = `${Math.max(4, 64 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(120,200,255,.9)'; ctx.shadowBlur = 12 * s; ctx.fillText('BALNEARIO TÉMPANO', sg[0], sg[1]); ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgb(60,100,150)'; ctx.font = `600 ${Math.max(3, 18 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('Descanso a −18 °C · Aquí nada cambia', sg[0], sg[1] + 46 * s);
    /* la chimenea que echa frío */ const ch = PJ(380, -L.h - 220, L.z - 40); ctx.fillStyle = 'rgb(160,200,230)'; ctx.fillRect(ch[0] - 24 * s, ch[1], 48 * s, 120 * s); steamPuffs(t, toPx(ch)[0], toPx(ch)[1], 40 * s * U, .9, { n: 12, col: '220,240,255' }); });
  /* columnas de hielo del porche y la escalera */
  for (const x of [-220, 220]) put(L.z - 120, () => box3({ x0: x - 22, x1: x + 22, y0: -300, y1: 0, z0: L.z - 140, z1: L.z - 100 }, { front: [180, 220, 246], left: [150, 196, 230], right: [150, 196, 230], top: [236, 248, 255] }));
  put(L.z - 100, () => { box3({ x0: -260, x1: 260, y0: -320, y1: -296, z0: L.z - 150, z1: L.z }, { front: [200, 232, 250], bottom: [150, 190, 220], top: [246, 250, 255] }); carambanos(-250, 250, -296, L.z - 151, 16, 30, 7); });
  put(BEX.STATION.z + 160, () => estacionTele(t, o.station || {}));
  for (const [x, z, i] of [[-2400, 2200, 0], [-1100, 2400, 1], [1300, 2300, 2], [2100, 1900, 0], [2900, 2500, 1], [-2900, 1500, 2], [2600, 900, 2], [-2700, 500, 1]]) put(z, () => bill(MTX.pines[i], x, 0, z));
  BEX.BATHS.forEach(([x, z], i) => put(z + 60, () => banera(t, x, z, 'becarioA', i)));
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
  const c = PJ(x, y + 60, z); LGT(c[0], c[1], 700 * s, '190,230,255', .32 * on); LGF(c[0], c[1], 90 * s, '230,248,255', .35 * on); }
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
function recepcion(t, o = {}) { const D = SLH.DESK, s = PS(D.z0);
  /* el tablero de llaves detrás */ const kb = PJ(-760, -300, 760), kb2 = PJ(-520, -170, 760), sk = PS(760); ctx.fillStyle = 'rgb(110,80,60)'; ctx.fillRect(kb[0], kb[1], kb2[0] - kb[0], kb2[1] - kb[1]); for (let i = 0; i < 12; i++) { const q = PJ(-740 + (i % 6) * 38, -280 + Math.floor(i / 6) * 60, 759); ctx.fillStyle = 'rgb(214,180,90)'; ctx.fillRect(q[0] - 2 * sk, q[1], 4 * sk, 16 * sk); ctx.fillStyle = 'rgb(246,236,214)'; ctx.font = `700 ${Math.max(3, 7 * sk)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('−' + (18 - i), q[0], q[1] + 26 * sk); }
  if (o.items) o.items();
  box3({ x0: D.x0, x1: D.x1, y0: D.top, y1: 0, z0: D.z0, z1: D.z1 }, { front: [180, 220, 246], top: [226, 244, 252], right: [150, 196, 230], left: [150, 196, 230] });
  const p = PJ((D.x0 + D.x1) / 2, D.top + 30, D.z0 - 1); ctx.fillStyle = 'rgb(60,100,150)'; ctx.font = `${Math.max(3, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RECEPCIÓN', p[0], p[1]);
  const b = PJ(D.x1 - 40, D.top, D.z0 + 30); ctx.fillStyle = 'rgb(214,180,90)'; ctx.beginPath(); ctx.arc(b[0], b[1] - 4 * s, 7 * s, PI, TAU); ctx.fill(); ctx.fillRect(b[0] - 9 * s, b[1] - 4 * s, 18 * s, 3 * s); ctx.fillRect(b[0] - 1 * s, b[1] - 14 * s, 2 * s, 4 * s); }
function puertaCamara(t, o = {}) { const X = SLH.X - 1, D = SLH.DOOR, op = clamp(o.open ?? 0);
  const P = poly3([[X, -260, D.z0], [X, -260, D.z1], [X, 0, D.z1], [X, 0, D.z0]]); if (P) { ctx.fillStyle = op > .02 ? 'rgb(30,50,80)' : 'rgb(170,180,190)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,100,110)'; ctx.lineWidth = 3; ctx.stroke(P); }
  const h = PJ(X, -130, D.z0 + 30), s = PS(D.z0); ctx.fillStyle = 'rgb(120,130,144)'; ctx.fillRect(h[0] - 3 * s, h[1] - 20 * s, 6 * s, 40 * s);
  const lab = PJ(X, -300, (D.z0 + D.z1) / 2); ctx.fillStyle = 'rgb(200,50,56)'; ctx.font = `${Math.max(3, 15 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CÁMARA FRIGORÍFICA', lab[0], lab[1]); ctx.font = `${Math.max(3, 10 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('MANTENER CERRADA', lab[0], lab[1] + 18 * s); }
/* drawSalonHielo: o.win ('tarde' | 'noche'), o.sled (el trineo en la terraza: {lights}), o.tempano (función que lo dibuja delante del ventanal), o.chairs (quién está sentado), o.items, o.fx, o.frost (aliento 0…1: la sala se blanquea) */
function drawSalonHielo(t, o = {}) {
  lightsBegin(); T0(); const X = SLH.X, ZB = SLH.ZB, Wn = SLH.WIN;
  hplane(MTX.ceil, -X, X, SLH.Z0, ZB, SLH.CEIL); hplane(MTX.floor, -X, X, SLH.Z0, ZB, 0);
  ladosSala(MTX.iceS, X, SLH.Z0, ZB, SLH.CEIL);
  vplane(MTX.iceIn, [-X, ZB], [X, ZB], SLH.CEIL, Wn.y0, { v1: 1 - Wn.y0 / SLH.CEIL }); vplane(MTX.iceIn, [-X, ZB], [X, ZB], Wn.y1, 0, { v0: 1 - Wn.y1 / SLH.CEIL });
  vplane(MTX.iceIn, [-X, ZB], [Wn.x0, ZB], Wn.y0, Wn.y1, { u1: (Wn.x0 + X) / (2 * X), v0: 1 - Wn.y0 / SLH.CEIL, v1: 1 - Wn.y1 / SLH.CEIL }); vplane(MTX.iceIn, [Wn.x1, ZB], [X, ZB], Wn.y0, Wn.y1, { u0: (Wn.x1 + X) / (2 * X), v0: 1 - Wn.y0 / SLH.CEIL, v1: 1 - Wn.y1 / SLH.CEIL });
  /* el ventanal: el valle y, en la terraza, el Trineo Glaciar */
  { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB), ta = toPx(a), tb = toPx(b); valleDraw(o.win === 'noche' ? MTX.valleN : MTX.valle, .5 + CAM.x * .0001, .45, 1.15, [ta[0], ta[1], tb[0] - ta[0], tb[1] - ta[1]]);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); const P = poly3([[-2000, -.5, ZB], [2000, -.5, ZB], [2000, -.5, ZB + 900], [-2000, -.5, ZB + 900]]); if (P) { ctx.fillStyle = 'rgb(236,242,250)'; ctx.fill(P); } if (o.sled) trineoGlaciar(t, 420, ZB + 1100, o.sled); ctx.restore();
    ctx.fillStyle = 'rgba(200,236,255,.12)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const s = PS(ZB); ctx.fillStyle = 'rgb(150,196,230)'; for (let x = Wn.x0; x <= Wn.x1 + 1; x += 280) { const p = PJ(x, Wn.y0, ZB), q = PJ(x, Wn.y1, ZB); ctx.fillRect(p[0] - 6 * s, p[1], 12 * s, q[1] - p[1]); } ctx.fillRect(a[0], PJ(0, -250, ZB)[1] - 4 * s, b[0] - a[0], 8 * s);
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 900 * s, o.win === 'noche' ? '120,140,220' : '255,200,150', .3); }
  carambanos(-X, X, SLH.CEIL, ZB - 2, 40, 40, 11);
  put(SLH.DESK.z1, () => recepcion(t, { items: o.desk }));
  for (const [x, z, k] of SLH.SCULPT) put(z + 50, () => esculturaHielo(t, x, z, k));
  put(SLH.DOME.z + 80, () => maquetaAlmagre(t, SLH.DOME.x, SLH.DOME.z));
  put(SLH.DOOR.z1, () => puertaCamara(t, o.door || {}));
  for (const [x, z] of SLH.CHAIRS) put(z + 34, () => sillonHielo(x, z));
  if (o.tempano) put(SLH.TEMPANO.z, () => o.tempano());
  if (o.items) o.items(put, t);
  put(700, () => lamparaCarambanos(t, 0, SLH.CEIL + 20, 760));
  flush();
  tint([200, 226, 255], .12);
  if ((o.frost ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(236,248,255,${.6 * o.frost})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== LA CÁMARA FRIGORÍFICA =========================== */
const CFR = { X: 460, ZB: 760, Z0: -300, CEIL: -300, DOOR: { x0: 130, x1: 330 }, BLOCK: { x: -40, z: 520 }, PHOTO: { x: -260, z: 740 } };
function cajaEtiq(x, y, z, w, h, col, txt) { box3({ x0: x - w / 2, x1: x + w / 2, y0: -y - h, y1: -y, z0: z - 18, z1: z + 18 }, { front: col, top: shc(col, .3), left: shc(col, -.2), right: shc(col, -.2) }); const p = PJ(x, -y - h / 2, z - 19), s = PS(z); ctx.fillStyle = 'rgba(250,250,246,.9)'; ctx.fillRect(p[0] - w * .4 * s, p[1] - 6 * s, w * .8 * s, 12 * s); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `700 ${Math.max(3, 5.5 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1]);
  ctx.fillStyle = 'rgba(240,250,255,.85)'; const q = PJ(x - w / 2, -y - h, z - 18), r = PJ(x + w / 2, -y - h, z - 18); ctx.fillRect(q[0], q[1] - 2 * s, r[0] - q[0], 3 * s); }
function estanteria(x0, x1, z, rows, items) { for (const y of rows) { box3({ x0, x1, y0: -y - 3, y1: -y, z0: z - 24, z1: z + 24 }, { front: [150, 160, 176], top: [210, 220, 232] }); }
  for (const x of [x0, x1]) box3({ x0: x - 3, x1: x + 3, y0: -rows[rows.length - 1] - 40, y1: 0, z0: z - 24, z1: z - 20 }, { front: [120, 130, 146] }); if (items) items(); }
const CF_ITEMS = [[-0, 'HELADO VAINILLA 1994', [236, 220, 170]], [1, 'GUISANTES', [120, 190, 110]], [2, 'CROQUETAS', [214, 160, 90]], [0, 'POLOS DE LIMÓN', [240, 230, 120]], [1, 'HIELO PICADO', [200, 226, 246]], [2, 'TARTA (NO TOCAR)', [246, 170, 200]]];
function drawCamara(t, o = {}) {
  lightsBegin(); T0(); const X = CFR.X, ZB = CFR.ZB, D = CFR.DOOR, op = clamp(o.open ?? 0);
  hplane(MTX.steelS, -X, X, CFR.Z0, ZB, CFR.CEIL); hplane(MTX.grate, -X, X, CFR.Z0, ZB, 0); ladosSala(MTX.steelS, X, CFR.Z0, ZB, CFR.CEIL);
  vplane(MTX.steel, [-X, ZB], [D.x0, ZB], CFR.CEIL, 0, { u1: (D.x0 + X) / (2 * X) }); vplane(MTX.steel, [D.x1, ZB], [X, ZB], CFR.CEIL, 0, { u0: (D.x1 + X) / (2 * X) }); vplane(MTX.steel, [D.x0, ZB], [D.x1, ZB], CFR.CEIL, -230, { u0: (D.x0 + X) / (2 * X), u1: (D.x1 + X) / (2 * X), v1: 230 / 300 });
  /* la puerta del fondo: cerrada (acero con tirador) o abierta (la luz cálida del salón y el frío que sale) */
  { const a = PJ(D.x0, -230, ZB), b = PJ(D.x1, 0, ZB), s = PS(ZB);
    if (op > .02) { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(255,214,170)'); g.addColorStop(1, 'rgb(250,190,150)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 520 * s, '255,200,150', .55 * op);
      const fl = poly3([[D.x0, -.5, ZB], [D.x1, -.5, ZB], [D.x1 + 140, -.5, ZB - 420], [D.x0 - 60, -.5, ZB - 420]]); if (fl) { ctx.fillStyle = `rgba(255,206,160,${.4 * op})`; ctx.fill(fl); }
      const dw = PJ(D.x0 - op * 170, -230, ZB - op * 90), dw2 = PJ(D.x0 - op * 170, 0, ZB - op * 90); ctx.fillStyle = 'rgb(170,180,192)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(dw[0], dw[1]); ctx.lineTo(dw2[0], dw2[1]); ctx.lineTo(a[0], b[1]); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 10; i++) { const u = ((t * .5 + i / 10) % 1), q = PJ(D.x0 + 30 + hsh(i, 2) * 140, -10 - u * 30, ZB - 30 + u * 60 * 0), w = PJ(D.x0 + 30 + hsh(i, 2) * 140 + u * 60, -8, ZB + u * 10); ctx.fillStyle = `rgba(236,246,255,${.4 * op * (1 - u)})`; ctx.beginPath(); ctx.ellipse(lerp(q[0], w[0], u), q[1], (14 + u * 30) * s, (6 + u * 6) * s, 0, 0, TAU); ctx.fill(); } }
    else { ctx.fillStyle = 'rgb(176,186,198)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(110,120,134)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(90,98,110)'; const h = PJ(D.x0 + 30, -120, ZB - 1); ctx.fillRect(h[0] - 4 * s, h[1] - 30 * s, 8 * s, 60 * s); }
    const lamp = PJ((D.x0 + D.x1) / 2, -250, ZB - 1), on = o.beep && Math.floor(t * 4) % 2; ctx.fillStyle = on ? 'rgb(255,60,60)' : 'rgb(110,40,40)'; ctx.beginPath(); ctx.arc(lamp[0], lamp[1], 8 * s, 0, TAU); ctx.fill(); if (on) { LGF(lamp[0], lamp[1], 40 * s, '255,60,60', .7); LGT(lamp[0], lamp[1], 300 * s, '255,60,60', .3); ctx.fillStyle = 'rgb(255,80,80)'; ctx.font = `700 ${Math.max(3, 12 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PUERTA ABIERTA', lamp[0], lamp[1] - 20 * s); } }
  /* el evaporador del techo con su ventilador y carámbanos en las tuberías */
  put(400, () => { box3({ x0: -200, x1: 200, y0: CFR.CEIL, y1: CFR.CEIL + 60, z0: 360, z1: 440 }, { front: [190, 200, 212], bottom: [150, 160, 172] }); const c = PJ(0, CFR.CEIL + 30, 359), s = PS(360); ctx.strokeStyle = 'rgb(80,90,104)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(c[0], c[1], 24 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 3; k++) { const a = t * (o.fan ?? 6) + k * TAU / 3; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * 22 * s, c[1] + Math.sin(a) * 22 * s); ctx.stroke(); } carambanos(-200, 200, CFR.CEIL + 60, 359, 18, 30, 5);
    if (op < .5) for (let i = 0; i < 6; i++) { const u = ((t * .4 + i / 6) % 1), q = PJ(-150 + i * 60, CFR.CEIL + 70 + u * 160, 360); ctx.fillStyle = `rgba(236,246,255,${.25 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (10 + u * 26) * s, 0, TAU); ctx.fill(); } });
  /* estanterías: izquierda, fondo izquierda y derecha */
  put(ZB - 30, () => estanteria(-X + 20, D.x0 - 30, ZB - 30, [40, 110, 180, 250], () => { CF_ITEMS.forEach(([row, txt, col], i) => cajaEtiq(-X + 80 + (i % 3) * 110, [40, 110, 180][row] + 3, ZB - 30, 70, 46, col, txt)); }));
  for (const [x, flip] of [[-X + 30, 1], [X - 30, -1]]) for (const z of [180, 420, 620]) put(z + 24, () => { box3({ x0: x - (flip > 0 ? 0 : 60), x1: x + (flip > 0 ? 60 : 0), y0: -116, y1: -110, z0: z - 90, z1: z + 90 }, { front: [150, 160, 176], top: [210, 220, 232] });
    for (let k = 0; k < 3; k++) cajaEtiq(x + flip * 30, 116, z - 60 + k * 60, 44, 34, [[236, 220, 170], [200, 226, 246], [240, 200, 210]][(k + z / 20) % 3 | 0], ['1994', '1995', '1996'][k]); });
  /* la foto de 1994 dentro de un bloque de hielo, en la estantería del fondo */
  put(CFR.PHOTO.z - 10, () => { const P = CFR.PHOTO, a = PJ(P.x - 40, -300, P.z - 40), b = PJ(P.x + 40, -250, P.z - 40); ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(232,206,160)'; ctx.fillRect(a[0] + 3, a[1] + 3, b[0] - a[0] - 6, (b[1] - a[1]) * .7);
    const c = elencoCanvas('tempano', { happy: true }), cell = Math.max(1, Math.round(PS(P.z) * U * .9)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const ta = toPx(a), tb = toPx(b); ctx.drawImage(c, (ta[0] + tb[0]) / 2 - c.width * cell / 2, ta[1] + 3, c.width * cell, Math.min(c.height * cell, (tb[1] - ta[1]) * .7 - 4)); ctx.restore(); T0();
    ctx.save(); ctx.globalAlpha = .45; box3({ x0: P.x - 50, x1: P.x + 50, y0: -310, y1: -240, z0: P.z - 45, z1: P.z - 20 }, { front: [200, 230, 250], top: [236, 248, 255] }); ctx.restore(); if (o.glint) { const g = PJ(P.x + 30, -300, P.z - 46); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(g[0] - 2, g[1], 4, 10); LGF(g[0], g[1], 18, '255,255,255', .6); } });
  if (o.items) o.items(put, t);
  flush();
  tint([190, 214, 250], .22 * (1 - op * .6));
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
  for (const x of [-300, 0, 300]) { const p = PJ(x, CFR.CEIL + 4, 300); LGF(p[0], p[1] + 10, 120 * PS(300), '220,240,255', .2); }
}
/* =========================== EL SALÓN DEL PROFESOR (la sala del monólogo) ===========================
   Otra sala, no la recepción: el ventanal en arco sobre el valle al atardecer con su luz en haces y la escarcha que flota en ellos,
   el suelo de hielo oscuro que lo refleja todo, columnas de hielo, estandartes con el copo de Témpano que se mecen con la corriente
   del ventanal, dos lámparas-copo, la alfombra azul, la consola del Profesor y la puerta de la cámara frigorífica en la pared derecha. */
const SPROF = { X: 900, ZB: 1700, Z0: -400, CEIL: -620, WIN: { x0: -620, x1: 620, y0: -340, y1: -40, ry: 230 }, TEMPANO: { x: 0, z: 1560 }, CONSOLE: { x: 430, z: 1520 },
  CHAIRS: [[-470, 1060], [-290, 1100], [290, 1100], [470, 1060]], COLS: [[-700, 560], [-700, 980], [-700, 1400], [700, 560], [700, 980], [700, 1400]], DOOR: { z0: 1120, z1: 1330 } };
function salonProfesorPaint() { if (MTX.floorD) return; MTX.floorD = paintSueloHielo(1800, 2100, 761); texShade(MTX.floorD, [30, 50, 100], .55); MTX.iceD = paintBloquesHielo(1800, 620, 762, { bh: 60 }); texShade(MTX.iceD, [40, 60, 120], .42); MTX.iceDS = paintBloquesHielo(2100, 620, 763, { bh: 60 }); texShade(MTX.iceDS, [30, 50, 110], .5); MTX.ceilD = matWash(1800, 2100, [70, 96, 140], { seed: 764 }); }
/* el contorno del ventanal en arco (puntos 3D en la pared del fondo) */
function arcoVentanal(z) { const W_ = SPROF.WIN, pts = [[W_.x0, W_.y1, z]]; for (let i = 0; i <= 24; i++) { const a = PI + i / 24 * PI; pts.push([Math.cos(a) * (W_.x1 - W_.x0) / 2, W_.y0 + Math.sin(a) * W_.ry, z]); } pts.push([W_.x1, W_.y1, z]); return pts; }
function estandarte(t, x, z, side) { const top = -540, bot = -240, w = 150, n = 10, pts = []; for (let i = 0; i <= n; i++) { const v = i / n, sway = Math.sin(t * 1.4 + v * 2.2 + z * .01) * 14 * v * v; pts.push([x - side * 2, lerp(top, bot, v), z - w / 2 + sway]); }
  const right = pts.map(([px, py, pz]) => [px, py, pz + w]); const P = poly3(pts.concat(right.reverse())); if (P) { ctx.fillStyle = 'rgb(120,30,46)'; ctx.fill(P); }
  const c = PJ(x - side * 3, -420, z + Math.sin(t * 1.4 + 1.1 + z * .01) * 6), s = PS(z); ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(.45, 1); copoT(0, 0, 40 * s, 0, 'rgba(236,246,255,.9)'); ctx.restore();
  const tip = PJ(x - side * 2, bot + 20, z + Math.sin(t * 1.4 + 2.2 + z * .01) * 14); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(tip[0] - 2, tip[1], 4, 10 * s); }
function columnaHielo(x, z) { const r = 46; box3({ x0: x - r, x1: x + r, y0: SPROF.CEIL, y1: 0, z0: z - r, z1: z + r }, { front: [150, 196, 230], left: [120, 170, 214], right: [120, 170, 214] }); const a = PJ(x - r * .5, SPROF.CEIL, z - r - 1), b = PJ(x - r * .25, 0, z - r - 1); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  box3({ x0: x - r - 14, x1: x + r + 14, y0: SPROF.CEIL, y1: SPROF.CEIL + 40, z0: z - r - 14, z1: z + r + 14 }, { front: [200, 228, 248], bottom: [150, 190, 226] }); box3({ x0: x - r - 14, x1: x + r + 14, y0: -30, y1: 0, z0: z - r - 14, z1: z + r + 14 }, { front: [200, 228, 248], top: [220, 240, 252] });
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
  hplane(MTX.ceilD, -X, X, SPROF.Z0, ZB, SPROF.CEIL); hplane(MTX.floorD, -X, X, SPROF.Z0, ZB, 0);
  ladosSala(MTX.iceDS, X, SPROF.Z0, ZB, SPROF.CEIL); vplane(MTX.iceD, [-X, ZB], [X, ZB], SPROF.CEIL, 0);
  /* el ventanal: el valle al atardecer y la terraza con el trineo */
  { const arc = arcoVentanal(ZB - 1), P = poly3(arc); if (P) { ctx.save(); ctx.clip(P); const a = PJ(Wn.x0, Wn.y0 - Wn.ry, ZB), b = PJ(Wn.x1, Wn.y1, ZB), ta = toPx(a), tb = toPx(b); valleDraw(MTX.valle, .62 + CAM.x * .0001, .5, 1.2, [ta[0], ta[1], tb[0] - ta[0], tb[1] - ta[1]]);
      const F = poly3([[-3000, -.5, ZB], [3000, -.5, ZB], [3000, -.5, ZB + 1200], [-3000, -.5, ZB + 1200]]); if (F) { ctx.fillStyle = 'rgb(236,240,248)'; ctx.fill(F); } if (o.sled) trineoGlaciar(t, 520, ZB + 1100, o.sled);
      ctx.fillStyle = 'rgba(255,200,150,.12)'; ctx.fill(P); ctx.restore();
      ctx.strokeStyle = 'rgb(150,196,230)'; ctx.lineWidth = Math.max(2, 14 * PS(ZB)); ctx.stroke(P); for (const x of [-310, 0, 310]) { const p = PJ(x, Wn.y0 - Math.sqrt(Math.max(0, 1 - (x / 620) ** 2)) * Wn.ry, ZB - 1), q = PJ(x, Wn.y1, ZB - 1); ctx.lineWidth = Math.max(1, 8 * PS(ZB)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      const m = PJ(0, -300, ZB); LGT(m[0], m[1], 1100 * PS(ZB), '255,190,140', .35); } }
  /* la alfombra azul hasta el ventanal */ { const P = poly3([[-120, -.4, SPROF.Z0 + 400], [120, -.4, SPROF.Z0 + 400], [120, -.4, ZB - 60], [-120, -.4, ZB - 60]]); if (P) { ctx.fillStyle = 'rgba(40,70,130,.85)'; ctx.fill(P); ctx.strokeStyle = 'rgba(214,180,90,.8)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  /* el suelo recibe la luz del atardecer en manchas alargadas */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x0, x1] of [[-600, -320], [-290, -15], [15, 290], [320, 600]]) { const P = poly3([[x0, -.3, ZB - 20], [x1, -.3, ZB - 20], [x1 * 1.25 + 60, -.3, ZB - 1000], [x0 * 1.25 + 60, -.3, ZB - 1000]]); if (P) { const p0 = PJ(0, 0, ZB), p1 = PJ(0, 0, ZB - 1000), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, `rgba(255,180,120,${.22 * sh})`); g.addColorStop(1, 'rgba(255,180,120,0)'); ctx.fillStyle = g; ctx.fill(P); } } ctx.restore();
  /* la puerta de la cámara frigorífica en la pared derecha */
  put(SPROF.DOOR.z1, () => { const D = SPROF.DOOR, xw = X - 1, op = clamp(o.door?.open ?? 0), P = poly3([[xw, -280, D.z0], [xw, -280, D.z1], [xw, 0, D.z1], [xw, 0, D.z0]]); if (P) { ctx.fillStyle = op > .02 ? 'rgb(20,36,60)' : 'rgb(160,172,186)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,100,114)'; ctx.lineWidth = 3; ctx.stroke(P); }
    const lab = PJ(xw, -310, (D.z0 + D.z1) / 2), s = PS(D.z0); ctx.fillStyle = 'rgb(220,70,76)'; ctx.font = `${Math.max(3, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CÁMARA FRIGORÍFICA', lab[0], lab[1]); });
  for (const [x, z] of SPROF.COLS) put(z + 46, () => columnaHielo(x, z));
  for (const [x, z] of [[-X, 780], [-X, 1200], [X, 780]]) put(z + 80, () => estandarte(t, x, z, x < 0 ? -1 : 1));
  for (const [x, z] of SPROF.CHAIRS) put(z + 34, () => sillonHielo(x, z));
  put(SPROF.CONSOLE.z + 40, () => consolaTempano(t, o.console || {}));
  /* los reflejos de los personajes en el hielo (debajo de ellos) */
  for (const [id, f, x, z, a] of o.refl || []) put(z + .6, () => pxReflect(id, f, x, 0, z, t, { a: a ?? .28, amp: .3 }));
  if (o.tempano) put(SPROF.TEMPANO.z, () => o.tempano());
  if (o.items) o.items(put, t);
  for (const x of [-360, 360]) put(820, () => lamparaCopo(t, x, 900, 1));
  flush();
  /* los haces del atardecer en el aire, con la escarcha que flota dentro */
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x0, x1] of [[-600, -320], [-290, -15], [15, 290], [320, 600]]) { const P = poly3([[x0, -300, ZB - 4], [x1, -300, ZB - 4], [x1 * 1.25 + 60, 0, ZB - 1000], [x0 * 1.25 + 60, 0, ZB - 1000]]); if (P) { const p0 = PJ(0, -300, ZB), p1 = PJ(0, 0, ZB - 1000), g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, `rgba(255,190,140,${.13 * sh})`); g.addColorStop(1, 'rgba(255,190,140,.01)'); ctx.fillStyle = g; ctx.fill(P); } }
  for (let i = 0; i < 70; i++) { const u = hsh(i, 3), lane = i % 4, x0 = [-600, -290, 15, 320][lane], x1 = [-320, -15, 290, 600][lane], zz = lerp(ZB - 40, ZB - 960, u), yy = lerp(-300, 0, u) - 20 - hsh(i, 4) * 120 + Math.sin(t * .4 + i) * 20, xx = lerp(lerp(x0, x1, hsh(i, 5)), lerp(x0, x1, hsh(i, 5)) * 1.25 + 60, u) + Math.sin(t * .3 + i * 2) * 14;
    const p = PJ(xx, yy, zz), s = PS(zz), fl = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,236,210,${.55 * fl * sh})`; ctx.fillRect(p[0] - 1.2 * s, p[1] - 1.2 * s, 2.4 * s, 2.4 * s); } ctx.restore();
  tint([196, 210, 250], .1);
  if ((o.frost ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(236,248,255,${.6 * o.frost})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
