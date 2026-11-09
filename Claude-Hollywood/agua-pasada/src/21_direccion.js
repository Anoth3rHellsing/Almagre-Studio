/* =====================================================================
   AGUA PASADA v4 · LA DIRECCIÓN DE A.G.U.A. (nivel −7, el fondo del cuartel al que nadie baja)
   Sala alta de ladrillo mojado con bóveda de cañón, zócalo de chapa remachada y latón. Hecha con el estándar de la habitación
   de Teo: la luz de sodio de una farola de la calle entra por una rejilla alta de la pared izquierda (franjas en el suelo y
   haces en el aire con el polvo brillando dentro), lámparas de campana con su cono, el tanque que brilla, rejillas del suelo con
   vapor y charcos que reflejan. Las paredes van con mapeo exacto (sin dientes) y la escalera es de verdad (escalera3D).
   Planta (cm, la cámara mira hacia +z):
     · sala x −700…700, de z 150 a la pared del fondo z 1100; muros hasta y −600 y bóveda hasta y −760
     · el estrado redondo del Grifo en (0, 840), radio 170, 22 de alto; el Grifo sale del suelo encima
     · el tanque de cristal en (−390, 900), radio 120, 330 de alto, con la maqueta de Almagre que se hunde (o.hundir 0…1)
     · el muro de manómetros y ruedas a la derecha del fondo (x 360…660); cuatro tuberías verticales (x ±600, ±500)
     · la escalera de hierro pegada a la pared izquierda: sube de z 300 (pie) a la pasarela del fondo (y −400, z 1000…1100)
     · la rejilla de la calle en lo alto de la pared izquierda (z 450…900, y −580…−510): la luz de sodio
     · el cubo de la gota en (190, 650); el teléfono en su pedestal en (150, 770)
   drawDireccion(t, o): o.reveal (0 silueta … 1 el Grifo iluminado: se encienden las lámparas del estrado), o.hundir, o.pres,
     o.spinV, o.alarm (0…1 baliza roja), o.flood (0…1 el agua sube), o.grifo {f, x, id} | false, o.items(put, t), o.fx(t),
     o.lamps (0…1, las lámparas de servicio), o.street (0…1 la luz de la calle)
   drEscPos(u): dónde está quien baja la escalera (u 0 arriba … 1 abajo) → {x, y (altura, positiva), z, key}
   ===================================================================== */
const DR = { X0: -700, X1: 700, ZF: 150, ZB: 1100, Y0: -460, YW: -600, YV: -760, DAIS: { x: 0, z: 840, r: 170, h: 22 }, TANK: { x: -390, z: 900, r: 120, h: 330 },
  BUCKET: { x: 190, z: 650 }, TEL: { x: 150, z: 770 }, GAL: { y: -400, z0: 1000, x1: -180 }, GRATE: { z0: 430, z1: 930, y0: -590, y1: -470 } };
const DIRX = {};
const DR_LATON = [196, 152, 72], DR_SODIO = [255, 178, 96];
/* la escalera: pie en z 300, arriba la pasarela (y −400, z 1000) */
const DR_ESC = () => escalera3D({ x: -632, z: 300, dir: 'z+', w: 128, rise: 400, run: 700, n: 22, wall: 'left', openRisers: true, every: 2,
  col: { tread: [74, 84, 80], stringer: [46, 54, 52], rail: DR_LATON, post: [140, 108, 52] } });
function direccionSol() {
  const G = DR.GRATE; SOL.win = { x: DR.X0, z0: G.z0, z1: G.z1, y0: G.y0, y1: G.y1 }; SOL.dir = [1, .78, .26]; SOL.d = null; SOL.n = 6; SOL.open = .7; SOL.gapTop = 0;
  SOL.col = DR_SODIO; SOL.k = 1.15; SOL.amb = [30, 70, 80]; SOL.ambA = 0; SOL.shaft = .16;
}
/* ---------- pintar una vez ---------- */
function direccionPaint() {
  const W_ = DR.X1 - DR.X0, H_ = -DR.YW, D_ = DR.ZB - DR.ZF, X = x => x - DR.X0, Y = y => y - DR.YW;
  const brk = { cols: [[92, 58, 48], [104, 66, 52], [80, 50, 42], [112, 76, 60], [72, 46, 40], [96, 70, 58]], mortar: [120, 116, 104], soot: 16, wash: .35 };
  /* pared del fondo: ladrillo oscuro y mojado, zócalo de chapa remachada, banda de latón con el lema y el emblema antiguo */
  DIRX.back = matBrick(W_, H_, { seed: 801, ...brk });
  { const g = DIRX.back.g;
    drZocalo(g, 0, H_ - 120, W_, 120);
    g.fillStyle = cssc(shc(DR_LATON, -.25)); g.fillRect(X(-430), Y(-560), 860, 40); g.fillStyle = cssc(DR_LATON); g.fillRect(X(-430), Y(-560), 860, 3); g.fillStyle = cssc(shc(DR_LATON, -.55)); g.fillRect(X(-430), Y(-523), 860, 3);
    g.fillStyle = 'rgb(40,30,18)'; g.font = '26px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EL AGUA SIEMPRE ENCUENTRA UN HUECO', X(0), Y(-540));
    g.strokeStyle = cssc(DR_LATON); g.lineWidth = 5; g.beginPath(); g.arc(X(0), Y(-420), 74, 0, TAU); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(X(0), Y(-420), 64, 0, TAU); g.stroke();
    g.fillStyle = cssc(DR_LATON); g.beginPath(); g.moveTo(X(0), Y(-472)); g.bezierCurveTo(X(42), Y(-420), X(38), Y(-382), X(0), Y(-378)); g.bezierCurveTo(X(-38), Y(-382), X(-42), Y(-420), X(0), Y(-472)); g.fill();
    g.fillStyle = 'rgba(255,240,200,.35)'; g.beginPath(); g.ellipse(X(-12), Y(-420), 6, 16, -.3, 0, TAU); g.fill();
    g.fillStyle = 'rgba(30,20,10,.65)'; g.font = '700 11px "Space Mono", monospace'; g.fillText('1951', X(0), Y(-336));
    drVerdin(g, W_, H_, 40, 802); drHumedad(g, W_, H_, 803); }
  /* paredes de los lados (la izquierda lleva el hueco de la rejilla) */
  DIRX.left = matBrick(D_, H_, { seed: 804, ...brk }); drZocalo(DIRX.left.g, 0, H_ - 120, D_, 120); drVerdin(DIRX.left.g, D_, H_, 24, 805); drHumedad(DIRX.left.g, D_, H_, 806);
  DIRX.right = matBrick(D_, H_, { seed: 807, ...brk }); drZocalo(DIRX.right.g, 0, H_ - 120, D_, 120); drVerdin(DIRX.right.g, D_, H_, 24, 808); drHumedad(DIRX.right.g, D_, H_, 809);
  /* el tímpano del fondo (bajo la bóveda): ladrillo como el del muro, sin rótulos, y más hollín arriba */
  DIRX.timpano = matBrick(W_, DR.YW - DR.YV + 4, { seed: 812, ...brk }); drHumedad(DIRX.timpano.g, W_, DR.YW - DR.YV + 4, 813);
  /* la bóveda: ladrillo a sardinel con arcos fajones pintados (se pone en tiras con mapeo exacto) */
  DIRX.vault = matBrick(900, D_, { seed: 810, ...brk, cols: [[70, 46, 40], [80, 52, 44], [62, 42, 36], [86, 60, 48]], soot: 30, wash: .5 });
  { const g = DIRX.vault.g; for (const z of [400, 700, 1000]) { const v = DR.ZB - z; g.fillStyle = 'rgba(30,24,20,.6)'; g.fillRect(0, v - 14, 900, 28); g.fillStyle = 'rgba(160,130,100,.18)'; g.fillRect(0, v - 14, 900, 2); } }
  /* suelo: hormigón mojado, con las rejillas que brillan desde abajo (sus huecos en verde) */
  DIRX.floor = matConcrete(W_, D_, { seed: 811, c: [118, 128, 124], slab: 100 });
  { const g = DIRX.floor.g, U_ = x => x - DR.X0, V = z => DR.ZB - z;
    for (const [x, z] of DR_REJ) { g.fillStyle = 'rgb(16,24,22)'; g.fillRect(U_(x) - 44, V(z) - 22, 88, 44); g.fillStyle = 'rgb(100,220,180)'; for (let k = 0; k < 8; k++) g.fillRect(U_(x) - 40 + k * 10.4, V(z) - 19, 4.2, 38); g.strokeStyle = 'rgb(60,64,60)'; g.lineWidth = 3; g.strokeRect(U_(x) - 44, V(z) - 22, 88, 44); }
    /* el camino gastado del pie de la escalera al estrado y regueros de agua hacia los sumideros */
    for (let i = 0; i < 40; i++) { const u = i / 40, x = lerp(-630, 0, u), z = lerp(330, 720, u); g.fillStyle = 'rgba(200,210,200,.05)'; g.beginPath(); g.ellipse(U_(x), V(z), 50, 24, 0, 0, TAU); g.fill(); }
    /* v5 · el óxido que sueltan las rejillas, el cerco del cubo de la gota, la marca redonda donde estuvo el tanque viejo y el agua que corre
       por las juntas hacia los sumideros; la mugre en los rincones y la humedad que nunca se seca (texDesgaste) */
    for (const [x, z] of DR_REJ) { const rg = g.createRadialGradient(U_(x), V(z), 20, U_(x), V(z), 80); rg.addColorStop(0, 'rgba(150,84,46,.35)'); rg.addColorStop(1, 'rgba(150,84,46,0)'); g.fillStyle = rg; g.fillRect(U_(x) - 80, V(z) - 80, 160, 160); }
    for (const [x, z, R] of [[DR.BUCKET.x, DR.BUCKET.z, 40], [DR.TANK.x, DR.TANK.z, 150]]) { g.strokeStyle = 'rgba(30,40,40,.35)'; g.lineWidth = 3; g.beginPath(); g.ellipse(U_(x), V(z), R, R, 0, 0, TAU); g.stroke(); const rg = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), R * 1.4); rg.addColorStop(0, 'rgba(20,40,44,.3)'); rg.addColorStop(1, 'rgba(20,40,44,0)'); g.fillStyle = rg; g.fillRect(U_(x) - R * 1.4, V(z) - R * 1.4, R * 2.8, R * 2.8); }
    for (let i = 0; i < 14; i++) { const r2 = mulberry32(830 + i), [sx, sz] = DR_REJ[i % DR_REJ.length]; let x = U_(sx + (r2() - .5) * 500), y = V(sz + (r2() - .5) * 300); g.strokeStyle = 'rgba(16,30,32,.28)'; g.lineWidth = 3 + r2() * 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (U_(sx) - x) * .25 + (r2() - .5) * 20; y += (V(sz) - y) * .25 + (r2() - .5) * 20; g.lineTo(x, y); } g.stroke(); } }
  texDesgaste(DIRX.floor, { seed: 814, ao: [70, 0, 80, 80], aoA: .55, col: [16, 30, 34], manchas: 22, manchaR: 120, manchaCol: [40, 60, 64] });
  /* bajo los manómetros y las ruedas, el óxido que chorrea; la mugre que sube por el zócalo */
  { const g = DIRX.back.g, X = x => x - DR.X0, Y = y => y - DR.YW; for (let i = 0; i < 6; i++) { const x = X(380 + (i % 3) * 90), y = Y(-300 + Math.floor(i / 3) * 80), gr = g.createLinearGradient(0, y, 0, y + 120); gr.addColorStop(0, 'rgba(140,76,40,.5)'); gr.addColorStop(1, 'rgba(140,76,40,0)'); g.fillStyle = gr; g.fillRect(x - 2, y, 4, 120); }
    for (const x of [420, 560]) { const gr = g.createLinearGradient(0, Y(-130), 0, Y(0)); gr.addColorStop(0, 'rgba(140,76,40,.45)'); gr.addColorStop(1, 'rgba(140,76,40,.05)'); g.fillStyle = gr; g.fillRect(X(x) - 3, Y(-130), 6, 130); } }
  for (const T of [DIRX.back, DIRX.left, DIRX.right]) texDesgaste(T, { seed: 815, mugre: 170, mugreCol: [30, 46, 44], mugreA: .45 });
  for (const [T, k] of [[DIRX.back, .4], [DIRX.left, .55], [DIRX.right, .5], [DIRX.vault, .6], [DIRX.timpano, .7], [DIRX.floor, .45]]) texShade(T, [20, 52, 56], k);
  /* el hueco de la rejilla se recorta de la pared izquierda después de sombrear (si no, el multiply lo vuelve opaco) */
  { const g = DIRX.left.g, G = DR.GRATE; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(G.z0 - DR.ZF, G.y0 - DR.YW, G.z1 - G.z0, G.y1 - G.y0); g.restore(); }
  /* lo de fuera de la rejilla: la acera de noche vista desde abajo y la farola de sodio */
  DIRX.out = tex(600, 200, 1); { const g = DIRX.out.g, gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, 'rgb(40,30,40)'); gr.addColorStop(1, 'rgb(255,190,110)'); g.fillStyle = gr; g.fillRect(0, 0, 600, 200);
    const rg = g.createRadialGradient(380, 40, 4, 380, 40, 180); rg.addColorStop(0, 'rgba(255,236,190,1)'); rg.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = rg; g.fillRect(0, 0, 600, 200); }
  DIRX.malla = mallaTex(240, 300, { cell: 8, col: [120, 128, 120] });
  direccionSol();
}
const DR_REJ = [[-300, 520], [300, 500], [0, 400], [-120, 980], [450, 760]];
/* v5 · las goteras del colector (x, z, periodo, fase): bajo el tubo de z 600 y el del fondo */
const DR_GOT = [[-420, 600, 3.1, 0, 76], [330, 600, 2.4, 1.3, 76], [-60, 1000, 3.7, .6, 42]];
/* zócalo de chapa remachada (en la textura de una pared) */
function drZocalo(g, x, y, w, h) { const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgb(84,98,88)'); gr.addColorStop(1, 'rgb(52,62,56)'); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(200,220,200,.25)'; g.fillRect(x, y, w, 2); g.fillStyle = 'rgba(10,16,14,.5)'; g.fillRect(x, y + 3, w, 2);
  for (let px = x; px < x + w; px += 120) { g.fillStyle = 'rgba(10,16,14,.45)'; g.fillRect(px, y, 1.6, h); for (let py = y + 10; py < y + h; py += 22) for (const dx of [6, 114]) { g.fillStyle = 'rgba(10,16,14,.5)'; g.beginPath(); g.arc(px + dx + .6, py + .6, 2, 0, TAU); g.fill(); g.fillStyle = 'rgba(210,226,210,.45)'; g.beginPath(); g.arc(px + dx, py, 1.6, 0, TAU); g.fill(); } }
  for (let i = 0; i < w / 6; i++) { const px = x + hsh(i, 41) * w, L = 6 + hsh(i, 42) * 40, gr2 = g.createLinearGradient(0, y + 4, 0, y + 4 + L); gr2.addColorStop(0, 'rgba(120,70,40,.4)'); gr2.addColorStop(1, 'rgba(120,70,40,0)'); g.fillStyle = gr2; g.fillRect(px, y + 4, 1.5 + hsh(i, 43) * 3, L); } }
/* verdín que chorrea desde las juntas y manchas de humedad */
function drVerdin(g, w, h, n, seed) { for (let i = 0; i < n; i++) { const x = hsh(i, seed) * w, y = hsh(i, seed + 1) * h * .55, L = 60 + hsh(i, seed + 2) * 220, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(70,140,110,.4)'); gr.addColorStop(1, 'rgba(70,140,110,0)'); g.fillStyle = gr; g.fillRect(x, y, 3 + hsh(i, seed + 3) * 8, L); } }
function drHumedad(g, w, h, seed) { for (let i = 0; i < 6; i++) { const x = hsh(i, seed) * w, y = h * (.45 + hsh(i, seed + 1) * .4), r = 60 + hsh(i, seed + 2) * 140, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(20,30,30,.35)'); gr.addColorStop(1, 'rgba(20,30,30,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }
/* ---------- piezas con volumen ---------- */
/* tubería vertical de latón con bridas y una abrazadera a la pared */
function drTuboV(x, z, r, t) { cil3([x, 0, z], [x, DR.YW, z], r, DR_LATON, { shine: 1.1 });
  for (let y = -60; y > DR.YW; y -= 110) cil3([x, y + 6, z], [x, y - 6, z], r * 1.32, shc(DR_LATON, -.2)); }
/* tubería horizontal a lo ancho con gotera */
function drTuboH(x0, x1, y, z, r, t, seed) { cil3([x0, y, z], [x1, y, z], r, [96, 126, 112], { shine: .8 });
  for (let x = x0 + 80; x < x1; x += 200) cil3([x - 5, y, z], [x + 5, y, z], r * 1.3, [60, 82, 74]);
  const ph = ((t + seed) % 2.6) / 2.6, dx = x0 + 160 + hsh(seed, 1) * (x1 - x0 - 320), dy = y + r + ph * (-y - r); if (ph < .92) { const d = PJ(dx, dy, z), s = PS(z); ctx.fillStyle = 'rgba(190,236,236,.85)'; ctx.beginPath(); ctx.ellipse(d[0], d[1], 1.6 * s, 2.8 * s, 0, 0, TAU); ctx.fill(); } }
/* manómetro con bisel de latón y la aguja que tiembla (k = presión 0…1) */
function drManometro(t, x, y, z, k, seed) { const c = PJ(x, y, z), s = PS(z), R = 18 * s;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(c[0] + 3 * s, c[1] + 4 * s, R * 1.2, 0, TAU); ctx.fill();
  const gb = ctx.createLinearGradient(c[0] - R, c[1] - R, c[0] + R, c[1] + R); gb.addColorStop(0, cssc(shc(DR_LATON, .4))); gb.addColorStop(1, cssc(shc(DR_LATON, -.5))); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.18, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(232,228,210)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R * .8, -.4, .6); ctx.stroke();
  ctx.strokeStyle = 'rgb(40,40,40)'; ctx.lineWidth = Math.max(.5, .8 * s); for (let i = 0; i <= 10; i++) { const a = -2.4 + i * .28; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * R * .82, c[1] + Math.sin(a) * R * .82); ctx.lineTo(c[0] + Math.cos(a) * R * .94, c[1] + Math.sin(a) * R * .94); ctx.stroke(); }
  const a = -2.4 + clamp(k) * 2.8 + Math.sin(t * 13 + seed) * .05 * (1 + k * 3); ctx.strokeStyle = 'rgb(20,20,24)'; ctx.lineWidth = Math.max(.8, 1.4 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R * .85, c[1] + Math.sin(a) * R * .85); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(c[0] - R * .35, c[1] - R * .4, R * .45, R * .18, -.6, 0, TAU); ctx.fill(); }
/* rueda de válvula en un plano z = const: aro, cuatro radios y cubo, con volumen (cil3); ang en radianes */
function drRueda(x, y, z, R, ang, col = [176, 40, 40], r = 3.2) { const N = 18;
  cil3([x, y, z + 1], [x, y, z + 14], r * 1.4, [60, 60, 64]);
  for (let i = 0; i < 4; i++) { const a = ang + i * PI / 2; cil3([x, y, z], [x + Math.cos(a) * R, y + Math.sin(a) * R, z], r * .8, shc(col, -.1)); }
  for (let i = 0; i < N; i++) { const a0 = ang + i / N * TAU, a1 = ang + (i + 1) / N * TAU; cil3([x + Math.cos(a0) * R, y + Math.sin(a0) * R, z], [x + Math.cos(a1) * R, y + Math.sin(a1) * R, z], r, col); }
  cil3([x, y, z - 2], [x, y, z], r * 1.8, shc(col, -.25), { caps: true }); }
/* el tanque de cristal: cilindro con agua, la maqueta de Almagre que se hunde, burbujas y aros de latón */
function drTanque(t, front, hundir) { const T_ = DR.TANK, z = T_.z, s = PS(z), ring = (y, k = 1) => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return PJ(T_.x + Math.cos(a) * T_.r * k, y, z + Math.sin(a) * T_.r * k); });
  const L = PJ(T_.x - T_.r, 0, z), Rr = PJ(T_.x + T_.r, 0, z), top = PJ(T_.x, -T_.h, z);
  if (!front) {
    for (const y of [-T_.h, -T_.h * .5, -6]) cil3Ring(T_.x, y, z, T_.r * 1.04, shc(DR_LATON, -.35), 4.5, 'back');
    /* el agua (silueta del cilindro hasta el nivel) */ const wl = -(T_.h - 30), P = pPolys([hull2(ring(0).concat(ring(wl)))]);
    const g = ctx.createLinearGradient(0, top[1], 0, L[1]); g.addColorStop(0, 'rgba(50,150,150,.92)'); g.addColorStop(1, 'rgba(8,46,56,.98)'); ctx.fillStyle = g; ctx.fill(P);
    /* la maqueta del pueblo sobre su bandeja, bajando */ const base = -120 + hundir * 110, p0 = PJ(T_.x, -base, z); ctx.fillStyle = 'rgb(110,104,88)'; ctx.fillRect(p0[0] - 90 * s, p0[1], 180 * s, 6 * s);
    for (let i = 0; i < 9; i++) { const hx = T_.x - 80 + i * 20, hh = 14 + hsh(i, 2) * 26, p = PJ(hx, -base, z); ctx.fillStyle = ['rgb(200,186,160)', 'rgb(176,160,140)', 'rgb(214,200,176)'][i % 3]; ctx.fillRect(p[0] - 7 * s, p[1] - hh * s, 14 * s, hh * s); ctx.fillStyle = 'rgb(150,70,56)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - hh * s); ctx.lineTo(p[0], p[1] - (hh + 8) * s); ctx.lineTo(p[0] + 8 * s, p[1] - hh * s); ctx.fill();
      ctx.fillStyle = 'rgba(255,220,140,.7)'; ctx.fillRect(p[0] - 3 * s, p[1] - hh * .6 * s, 2 * s, 3 * s); }
    const tw = PJ(T_.x, -base, z); ctx.fillStyle = 'rgb(200,184,160)'; ctx.fillRect(tw[0] - 5 * s, tw[1] - 60 * s, 10 * s, 60 * s);
    /* superficie del agua (elipse) y cáusticas que tiemblan */ ctx.fillStyle = 'rgba(120,230,220,.35)'; ctx.fill(pPolys([ring(wl)]));
    for (let i = 0; i < 16; i++) { const ph = (t * .3 + i / 16) % 1, a = hsh(i, 3) * TAU, rr = hsh(i, 5) * .85, bx = T_.x + Math.cos(a) * T_.r * rr, bz = z + Math.sin(a) * T_.r * rr * .2 - T_.r * .3, by = lerp(-10, wl, ph), p = PJ(bx + Math.sin(t * 3 + i) * 3, by, bz); ctx.fillStyle = 'rgba(210,252,244,.6)'; ctx.beginPath(); ctx.arc(p[0], p[1], (1 + hsh(i, 4) * 2.2) * s, 0, TAU); ctx.fill(); }
    LGT((L[0] + Rr[0]) / 2, (top[1] + L[1]) / 2, 300 * s, '90,230,210', .45);
    return; }
  /* el cristal de delante: reflejos verticales y aros de latón con volumen */
  const P = pPolys([hull2(ring(0).concat(ring(-T_.h)))]); ctx.fillStyle = 'rgba(200,250,250,.07)'; ctx.fill(P);
  const gx = ctx.createLinearGradient(L[0], 0, Rr[0], 0); gx.addColorStop(.08, 'rgba(255,255,255,0)'); gx.addColorStop(.16, 'rgba(255,255,255,.26)'); gx.addColorStop(.22, 'rgba(255,255,255,0)'); gx.addColorStop(.82, 'rgba(255,255,255,0)'); gx.addColorStop(.88, 'rgba(255,255,255,.12)'); gx.addColorStop(.93, 'rgba(255,255,255,0)'); ctx.fillStyle = gx; ctx.fill(P);
  for (const y of [-T_.h, -T_.h * .5, -6]) cil3Ring(T_.x, y, z, T_.r * 1.04, DR_LATON, 4.5, 'front'); }
/* aro de latón (anillo horizontal) hecho con tramos de cilindro; solo la mitad de delante si front */
function cil3Ring(x, y, z, R, col, r, half) { const N = 24; for (let i = 0; i < N; i++) { const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, sn = Math.sin((a0 + a1) / 2); if ((half === true || half === 'front') && sn > 0) continue; if (half === 'back' && sn <= 0) continue; cil3([x + Math.cos(a0) * R, y, z + Math.sin(a0) * R], [x + Math.cos(a1) * R, y, z + Math.sin(a1) * R], r, col); } }
/* el estrado: cilindro bajo con borde de latón y luz verde por la ranura */
function drEstrado(t, glow) { const D = DR.DAIS, ring = y => Array.from({ length: 32 }, (_, i) => { const a = i / 32 * TAU; return [D.x + Math.cos(a) * D.r, y, D.z + Math.sin(a) * D.r]; });
  const side = poly3(ring(0).filter(p => p[2] <= D.z).concat(ring(-D.h).filter(p => p[2] <= D.z).reverse())); if (side) { ctx.fillStyle = 'rgb(36,44,40)'; ctx.fill(side); }
  const top = poly3(ring(-D.h)); if (top) { ctx.fillStyle = 'rgb(62,72,66)'; ctx.fill(top); }
  cil3Ring(D.x, -D.h, D.z, D.r, DR_LATON, 3, true); cil3Ring(D.x, -4, D.z, D.r + 2, shc(DR_LATON, -.3), 2.4, true);
  const fr = PJ(D.x, -8, D.z - D.r), s = PS(D.z); if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const sl = poly3(ring(-11).filter(p => p[2] <= D.z).concat(ring(-7).filter(p => p[2] <= D.z).reverse())); if (sl) { ctx.fillStyle = `rgba(110,255,200,${.6 * glow})`; ctx.fill(sl); } ctx.restore(); LGT(fr[0], fr[1], 300 * s, '110,255,200', .35 * glow); } }
/* un archivador de chapa con cajones */
function drArchivador(x, z, w = 60, h = 140) { box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: 0, z0: z - 34, z1: z + 34 }, { front: [70, 80, 76], top: [96, 106, 100], left: [52, 60, 56], right: [52, 60, 56] });
  for (let k = 0; k < 4; k++) { const y = -h + 8 + k * (h - 12) / 4, a = PJ(x - w / 2 + 5, y, z - 35), b = PJ(x + w / 2 - 5, y + (h - 12) / 4 - 4, z - 35); ctx.strokeStyle = 'rgba(20,26,24,.8)'; ctx.lineWidth = 1; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const hdl = PJ(x, y + 10, z - 36), s = PS(z); ctx.fillStyle = cssc(DR_LATON); ctx.fillRect(hdl[0] - 9 * s, hdl[1], 18 * s, 3 * s); ctx.fillStyle = 'rgb(220,214,190)'; ctx.fillRect(hdl[0] - 7 * s, hdl[1] - 9 * s, 14 * s, 6 * s); } }
/* la pasarela del fondo: chapa a y −400 con su barandilla de tubo hacia la cámara y las ménsulas */
function drPasarela(put_) { const G = DR.GAL, y = G.y, z0 = G.z0, z1 = DR.ZB - 2, x0 = DR.X0 + 2, x1 = G.x1;
  put_(z1 - 1, () => { box3({ x0, x1, y0: y, y1: y + 8, z0, z1 }, { top: [70, 80, 76], front: [44, 52, 50], bottom: [36, 42, 40], right: [40, 46, 44] });
    for (let x = x0 + 80; x < x1; x += 160) { const P = poly3([[x, y + 8, z0 + 4], [x, y + 8, z1], [x, y + 90, z1]]); if (P) { ctx.fillStyle = 'rgb(40,46,44)'; ctx.fill(P); } } });
  for (let x = DR_ESC().pos(1).x + 70; x <= x1; x += 40) put_(z0 - .4, () => cil3([x, y, z0 + 3], [x, y - 92, z0 + 3], 1.6, [130, 100, 50]));
  put_(z0 - .5, () => { cil3([-560, y - 92, z0 + 3], [x1, y - 92, z0 + 3], 2.6, DR_LATON); cil3([-560, y - 46, z0 + 3], [x1, y - 46, z0 + 3], 1.6, [130, 100, 50]); cil3([x1, y, z0 + 3], [x1, y - 92, z0 + 3], 2.6, DR_LATON); cil3([x1, y - 92, z0 + 3], [x1, y - 92, z1], 2.6, DR_LATON); });
  /* la puerta de hierro del fondo, cerrada, con su ojo de buey */
  put_(z1 + 1, () => { const P = poly3([[-640, y, DR.ZB - 1], [-470, y, DR.ZB - 1], [-470, y - 196, DR.ZB - 1], [-640, y - 196, DR.ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(46,56,52)'; ctx.fill(P); ctx.strokeStyle = 'rgb(24,30,28)'; ctx.lineWidth = Math.max(1, 3 * PS(DR.ZB)); ctx.stroke(P); }
    const c = PJ(-555, y - 140, DR.ZB - 1.5), s = PS(DR.ZB); ctx.fillStyle = cssc(DR_LATON); ctx.beginPath(); ctx.arc(c[0], c[1], 22 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,70,70)'; ctx.beginPath(); ctx.arc(c[0], c[1], 16 * s, 0, TAU); ctx.fill(); }); }
/* la lámpara de campana colgada (esmalte verde) */
function drLampara(x, y, z, on) { const top = PJ(x, DR.YV + 60, z), c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgb(20,24,22)'; ctx.lineWidth = Math.max(.6, 1.4 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 18 * s); ctx.stroke();
  const g = ctx.createLinearGradient(c[0] - 30 * s, 0, c[0] + 30 * s, 0); g.addColorStop(0, 'rgb(30,70,52)'); g.addColorStop(.35, 'rgb(70,130,100)'); g.addColorStop(1, 'rgb(20,46,36)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(c[0] - 30 * s, c[1]); ctx.quadraticCurveTo(c[0] - 26 * s, c[1] - 14 * s, c[0] - 8 * s, c[1] - 18 * s); ctx.lineTo(c[0] + 8 * s, c[1] - 18 * s); ctx.quadraticCurveTo(c[0] + 26 * s, c[1] - 14 * s, c[0] + 30 * s, c[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > .05 ? `rgba(255,240,200,${.4 + .6 * on})` : 'rgb(60,60,56)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 28 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
/* posición en la escalera (u 0 arriba … 1 abajo): en medio del peldaño, de cara a la cámara; key = su clave de profundidad */
function drEscPos(u) { const E = DR_ESC(), p = E.pos(1 - u); return { x: p.x + 6, y: -p.y, z: p.z - 4, flip: false, key: E.key(1 - u) - .01 }; }
/* v4 · el tímpano: el medio punto de ladrillo que la bóveda deja sobre la pared del fondo (sin él, allí se veía negro) y su arco de remate */
function drTimpano() { const R = (DR.X1 - DR.X0) / 2, n = 28, arc = []; for (let i = 0; i <= n; i++) { const a = PI - i / n * PI; arc.push(PJ(Math.cos(a) * R, DR.YW - Math.sin(a) * (DR.YW - DR.YV), DR.ZB)); }
  if (DR.ZB - CAM.z < 20) return; const s = PS(DR.ZB);
  ctx.save(); ctx.beginPath(); arc.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  vplane(DIRX.timpano, [DR.X0, DR.ZB], [DR.X1, DR.ZB], DR.YV - 2, DR.YW + 2);
  const g = ctx.createLinearGradient(0, arc[n >> 1][1], 0, arc[0][1]); g.addColorStop(0, 'rgba(6,10,10,.55)'); g.addColorStop(1, 'rgba(6,10,10,.15)'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  /* el arco de remate: una rosca de ladrillo a sardinel, más oscura, y la línea de luz de su canto */
  ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgb(44,32,28)'; ctx.lineWidth = Math.max(1.5, 16 * s); ctx.beginPath(); arc.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,120,96,.35)'; ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.setLineDash([3 * s, 5 * s]); ctx.beginPath(); arc.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] + 7 * s) : ctx.moveTo(p[0], p[1] + 7 * s)); ctx.stroke(); ctx.setLineDash([]); }
/* ---------- la sala ---------- */
function drawDireccion(t, o = {}) {
  direccionSol(); SOL.on = 1; SOL.k = 1.15 * (o.street ?? 1); lightsBegin(); T0();
  const rv = o.reveal ?? 0, alarm = o.alarm ?? 0, lamps = o.lamps ?? .55, G = DR.GRATE;
  /* lo de fuera de la rejilla (detrás de la pared) */
  vplane(DIRX.out, [DR.X0 - 60, G.z0 - 40], [DR.X0 - 60, G.z1 + 40], G.y0 - 40, G.y1 + 20);
  /* la bóveda de cañón (de pared a pared) en tiras con mapeo exacto */
  { const N = 14, R = (DR.X1 - DR.X0) / 2; for (let i = 0; i < N; i++) { const a0 = PI - i / N * PI, a1 = PI - (i + 1) / N * PI, P = a => [Math.cos(a) * R, DR.YW - Math.sin(a) * (DR.YW - DR.YV)];
    const A = P(a0), B = P(a1); quad3T(DIRX.vault, [A[0], A[1], DR.ZB], [B[0], B[1], DR.ZB], [B[0], B[1], DR.ZF], [A[0], A[1], DR.ZF], { u0: i / N, u1: (i + 1) / N, nu: 1, nv: 6 }); } }
  /* el suelo, sus franjas de sodio y los charcos de luz de las lámparas */
  hplane(DIRX.floor, DR.X0, DR.X1, DR.ZF, DR.ZB, 0);
  SOL.dyn = o.dyn || []; const occF = DR_REJA_OCC(); solOn({ id: 'floor', t: 'h', y: 0, x0: DR.X0, x1: DR.X1, z0: DR.ZF, z1: DR.ZB, occ: occF });
  const LAMPS = [{ x: 170, y: -330, z: 700, r0: 26, rf: 150, col: [210, 240, 190], k: .75 * lamps, vol: .3 }, { x: -200, y: -340, z: 560, r0: 26, rf: 160, col: [210, 240, 190], k: .6 * lamps, vol: .26 },
    { x: 0, y: -520, z: 840, r0: 40, rf: 230, col: [255, 238, 200], k: rv, vol: .32, glow: 260 }];
  for (const L of LAMPS) conoLuz(L);
  /* v5 · lo que pega cada pieza al suelo: el tanque, el estrado, los archivadores, el cubo, el pie de la escalera y los tubos */
  sombraContacto(DR.TANK.x - DR.TANK.r, DR.TANK.x + DR.TANK.r, DR.TANK.z - DR.TANK.r, DR.TANK.z + DR.TANK.r, { round: true, r: 40, a: .75 });
  sombraContacto(DR.DAIS.x - DR.DAIS.r, DR.DAIS.x + DR.DAIS.r, DR.DAIS.z - DR.DAIS.r, DR.DAIS.z + DR.DAIS.r, { round: true, r: 30, a: .7 });
  sombraContacto(200, 330, DR.ZB - 74, DR.ZB - 6, { r: 18, a: .55 }); sombraContacto(DR.BUCKET.x - 20, DR.BUCKET.x + 20, DR.BUCKET.z - 20, DR.BUCKET.z + 20, { round: true, r: 10, a: .5 });
  for (const x of [-600, -500, 500, 600]) sombraContacto(x - 24, x + 24, DR.ZB - 54, DR.ZB - 6, { round: true, r: 14, a: .45 });
  rinconSombra([DR.X0, DR.ZB], [DR.X1, DR.ZB], { h: 40, d: 60, a: .4 }); rinconSombra([DR.X0, DR.ZF], [DR.X0, DR.ZB], { h: 40, d: 50, a: .36 }); rinconSombra([DR.X1, DR.ZF], [DR.X1, DR.ZB], { h: 40, d: 50, a: .36 });
  /* paredes */
  vplane(DIRX.back, [DR.X0, DR.ZB], [DR.X1, DR.ZB], DR.YW, 0); drTimpano();
  solOn({ id: 'back', t: 'vz', z: DR.ZB, x0: DR.X0, x1: DR.X1, y0: DR.YW, y1: 0, occ: occF });
  /* la pared izquierda de una pieza: el hueco de la rejilla ya está recortado en su textura */
  holeReveal('x', DR.X0, G.z0, G.z1, G.y0, G.y1, -40, [60, 66, 62]); vplane(DIRX.left, [DR.X0, DR.ZF], [DR.X0, DR.ZB], DR.YW, 0);
  vplane(DIRX.right, [DR.X1, DR.ZB], [DR.X1, DR.ZF], DR.YW, 0);
  /* los barrotes de la rejilla (delante del hueco) y su resplandor */
  for (let z = G.z0 + 20; z < G.z1; z += 30) cil3([DR.X0 + 2, G.y0, z], [DR.X0 + 2, G.y1, z], 2.2, [40, 40, 40]);
  { const c = PJ(DR.X0, (G.y0 + G.y1) / 2, (G.z0 + G.z1) / 2); LGT(c[0], c[1], 420 * PS((G.z0 + G.z1) / 2), DR_SODIO.join(','), .35 * SOL.k); }
  /* tuberías del techo y las cuatro verticales, manómetros y ruedas */
  put(1000, () => drTuboH(DR.X0, DR.X1, DR.YW + 30, 1000, 12, t, 3)); put(600, () => drTuboH(DR.X0, DR.X1, DR.YW + 60, 600, 16, t, 4.3));
  for (const x of [-600, -500, 500, 600]) put(DR.ZB - 30, () => drTuboV(x, DR.ZB - 30, Math.abs(x) === 500 ? 24 : 18, t));
  put(DR.ZB - 5, () => { for (let i = 0; i < 6; i++) drManometro(t, 380 + (i % 3) * 90, -320 + Math.floor(i / 3) * 80, DR.ZB - 8, (o.pres ?? .4) + i * .05, i); drRueda(420, -140, DR.ZB - 16, 20, t * (o.spinV ?? 0)); drRueda(560, -140, DR.ZB - 16, 20, -t * (o.spinV ?? 0)); });
  /* archivadores del fondo a la derecha y una mesa con el libro de registro */
  put(DR.ZB - 40, () => { drArchivador(300, DR.ZB - 40); drArchivador(230, DR.ZB - 40, 60, 120); });
  /* el tanque, la escalera con la pasarela, el estrado, el cubo de la gota */
  put(DR.TANK.z + DR.TANK.r, () => drTanque(t, false, o.hundir ?? 0)); put(DR.TANK.z - DR.TANK.r, () => drTanque(t, true));
  const E = DR_ESC(); E.put(put); drPasarela(put);
  put(DR.DAIS.z + DR.DAIS.r, () => drEstrado(t, .4 + .6 * rv));
  put(DR.BUCKET.z, () => { cubo(DR.BUCKET.x, 0, DR.BUCKET.z, 'rgb(150,156,160)', { k: 2.2, full: true, water: true }); gotaCae(t, DR.BUCKET.x, DR.YW + 90, -38, DR.BUCKET.z, o.dripPer ?? 1); });
  /* v5 · goteras del colector del techo, cada una con su charco que tiembla */
  for (const [x, z, per, ph, dy] of DR_GOT) { put(z + 30, () => charcoLluvia(t, x, z, 46, 14, { col: [18, 40, 40], glow: [110, 255, 200], rain: .4, a: .6 })); put(z, () => goteraCae(t, x, DR.YW + dy, 0, z, per, ph)); }
  /* charcos que reflejan las rejillas y las lámparas */
  for (const [x, z, rx, rz] of [[-200, 600, 160, 40], [260, 420, 120, 30], [420, 950, 140, 30]]) put(z + 40, () => charcoLluvia(t, x, z, rx, rz, { col: [18, 46, 44], glow: [110, 255, 200], rain: 0, a: .7 }));
  /* lámparas colgadas */
  for (const L of LAMPS) if (L.k > .01 || L.x !== 0) put(L.z, () => drLampara(L.x, L.y, L.z, L.k));
  /* el Grifo sobre el estrado: silueta en la oscuridad o iluminado */
  if (o.grifo !== false) { const Gf = o.grifo || {}, gx = Gf.x ?? DR.DAIS.x, gz = DR.DAIS.z, id = Gf.id || 'grifo', f = Gf.f || {};
    put(gz, () => { pxDraw(id, f, gx, DR.DAIS.h, gz, {}); if (rv < 1) { const c = silCanvas(id, f, 'rgb(6,12,12)'), cell = pxCell(id, gz), [fx, fy] = pxFoot(gx, DR.DAIS.h, gz); pxBlit(c, fx, fy, cell, { a: 1 - rv }); } posMark(id, gx, DR.DAIS.h, gz, 260); }); }
  if (o.items) o.items(put, t);
  /* vapor de las rejillas del suelo y polvo en el aire (brilla en los haces de sodio y en los conos) */
  for (const [x, z] of DR_REJ) put(z - 1, () => steamCols(t, { x, y: -2, z }, { n: 3, h: 150, w: 3, col: [200, 250, 230], a: .16, sway: 18 }));
  dustPut(dustAmbient(t, { x0: DR.X0, x1: DR.X1 - 200, y0: DR.YW, y1: -8, z0: 260, z1: DR.ZB - 20 }, 900, 11), { bands: [[0, 600], [600, 860], [860, 2000]], dim: .03, bright: 1, size: 1.25, dcol: [150, 200, 190] });
  flush();
  tint('70,120,124', .3);
  solShafts(DR.ZB, SOL.shaft); for (const L of LAMPS) conoVol(L);
  /* agua que sube por el suelo (o.flood) */
  if ((o.flood ?? 0) > 0) { const y = -o.flood * 300, P = poly3([[DR.X0, y, DR.ZF + 40], [DR.X1, y, DR.ZF + 40], [DR.X1, y, DR.ZB], [DR.X0, y, DR.ZB]]); if (P) { ctx.fillStyle = 'rgba(40,120,120,.55)'; ctx.fill(P); } }
  if (o.fx) o.fx(t);
  /* luz verde de las rejillas del suelo; baliza roja de alarma que gira */
  for (const [x, z] of DR_REJ.slice(0, 3)) { const p = PJ(x, -10, z); LGT(p[0], p[1], 260 * PS(z), '110,255,200', .22); }
  if (alarm > 0) { const b = PJ(560, -470, DR.ZB - 10), s = PS(DR.ZB), ph = (t * 1.6) % 1, on = .5 + .5 * Math.cos(ph * TAU); ctx.fillStyle = `rgba(255,60,50,${.6 + .4 * on})`; ctx.beginPath(); ctx.arc(b[0], b[1], 14 * s, 0, TAU); ctx.fill();
    LGT(b[0], b[1], 900 * s, '255,60,50', alarm * .5 * on); tint('255,60,50', alarm * .12 * on, 'screen'); }
  lightsComp(0);
}
/* las sombras de los barrotes de la rejilla (para el suelo y la pared del fondo) */
function DR_REJA_OCC() { const G = DR.GRATE, o = []; for (let z = G.z0 + 20; z < G.z1; z += 30) o.push({ pts: [[DR.X0 + 2, G.y0, z - 2.5], [DR.X0 + 2, G.y0, z + 2.5], [DR.X0 + 2, G.y1, z + 2.5], [DR.X0 + 2, G.y1, z - 2.5]], a: .9 }); return o; }
