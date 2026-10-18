/* =====================================================================
   MAPA 1 · LA HABITACIÓN DE DOT (Mansión Blackwell, último piso)
   Fría y casi vacía: papel pintado gris azulado que se despega, tablas desnudas sin alfombra, techo alto con una
   grieta, sin aislante (la ventana tiembla y se ve el vaho). La ventana de guillotina da al lago de Lakeview con
   patos y la orilla de enfrente en llamas de otoño. Lo único de color es lo suyo: los bocetos de moda en la
   pared, el cuaderno con arcoíris, la mascarilla en el escritorio.
   Planta (cm): pared del fondo z = 700 · x −460…460 · techo y = −330 · ventana x −330…−110, y −250…−70
     escritorio bajo la ventana · cama x −60…170 junto a la pared · puerta x 250…360 al pasillo (luz cálida)
   ===================================================================== */
const HB = { ZB: 700, X0: -460, X1: 460, Y0: -330, ZF: 160, WIN: { x0: -330, x1: -110, y0: -250, y1: -70 }, DOOR: [250, 360, -232], BED: { x0: -60, x1: 170, z0: 548, z1: 694, top: -52 }, DESK: { x0: -350, x1: -140, z0: 610, z1: 690, top: -76 } };
const HBX = {};
/* papel pintado: rayas finas y un damasco desvaído; manchas de humedad y una esquina despegada */
function habWallpaper(w, h, o = {}) {
  const T = tex(w, h, 1.3), g = T.g, r = mulberry32(o.seed ?? 3), c = o.c ?? [184, 196, 206];
  g.fillStyle = cssc(c); g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 24) { g.fillStyle = cssc(shc(c, -.07)); g.fillRect(x, 0, 9, h); g.fillStyle = cssc(shc(c, .08)); g.fillRect(x + 11, 0, 1.2, h); }
  for (let y = 18; y < h; y += 44) for (let x = 12 + ((y / 44) % 2) * 12; x < w; x += 48) { g.fillStyle = cssc(shc(c, -.12), .5); g.beginPath(); g.ellipse(x, y, 4, 7, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x, y, 8, 2.4, 0, 0, TAU); g.fill(); }
  g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h * .5, rr = 30 + r() * 90, rg = g.createRadialGradient(x, y, rr * .4, x, y, rr); rg.addColorStop(0, 'rgba(176,160,130,.0)'); rg.addColorStop(.8, 'rgba(176,156,120,.32)'); rg.addColorStop(1, 'rgba(176,156,120,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 5; i++) { const x = r() * w, ll = 60 + r() * 140, sg = g.createLinearGradient(0, 0, 0, ll); sg.addColorStop(0, 'rgba(120,110,100,.3)'); sg.addColorStop(1, 'rgba(120,110,100,0)'); g.fillStyle = sg; g.fillRect(x, 0, 10 + r() * 20, ll); }
  g.globalCompositeOperation = 'source-over';
  if (o.peel) for (const [px, py] of o.peel) { g.fillStyle = 'rgb(214,204,186)'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 40, py + 6); g.lineTo(px + 26, py + 46); g.closePath(); g.fill(); g.fillStyle = cssc(shc(c, .12)); g.beginPath(); g.moveTo(px + 40, py + 6); g.lineTo(px + 26, py + 46); g.lineTo(px + 52, py + 30); g.closePath(); g.fill(); g.strokeStyle = 'rgba(80,70,60,.4)'; g.stroke(); }
  wcTex(g, T.c.width, T.c.height, .3, .25);
  return T;
}
/* lo que se ve por la ventana: cielo de amanecer, la orilla de enfrente en otoño, el lago */
function habOutside(night) {
  const T = tex(900, 520, 1.1), g = T.g, r = mulberry32(17);
  const sk = g.createLinearGradient(0, 0, 0, 300); sk.addColorStop(0, 'rgb(150,176,206)'); sk.addColorStop(.7, 'rgb(236,206,200)'); sk.addColorStop(1, 'rgb(250,224,200)'); g.fillStyle = sk; g.fillRect(0, 0, 900, 300);
  for (let i = 0; i < 7; i++) wcWash(g, ellP(r() * 900, 40 + r() * 150, 60 + r() * 90, 7 + r() * 8, 18), [250, 236, 230], .5, { reserve: false, mode: 'source-over', amt: 4, seed: i, edge: false });
  /* colinas y bosque de la orilla de enfrente */
  wcWash(g, [[0, 250], [180, 220], [420, 236], [640, 210], [900, 232], [900, 300], [0, 300]], [150, 150, 176], .7, { reserve: false, mode: 'source-over', amt: 2, seed: 3, edge: false });
  for (let i = 0; i < 160; i++) { const x = r() * 900, y = 252 + r() * 44, rr = 6 + r() * 12; g.fillStyle = cssc(mixc(pick3(r, LEAFC), [214, 200, 210], .35 + r() * .25), .9); g.beginPath(); g.ellipse(x, y, rr, rr * .8, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = 60 + r() * 780; g.fillStyle = 'rgba(232,226,226,.9)'; g.fillRect(x, 262, 16, 18); g.fillStyle = 'rgba(150,120,130,.9)'; g.beginPath(); g.moveTo(x - 3, 262); g.lineTo(x + 8, 252); g.lineTo(x + 19, 262); g.fill(); }
  /* el lago: el cielo reflejado en franjas, la orilla reflejada, brillos */
  const lk = g.createLinearGradient(0, 300, 0, 520); lk.addColorStop(0, 'rgb(196,186,196)'); lk.addColorStop(1, 'rgb(110,132,156)'); g.fillStyle = lk; g.fillRect(0, 300, 900, 220);
  for (let i = 0; i < 90; i++) { const x = r() * 900, y = 300 + r() * 26; g.fillStyle = cssc(mixc(pick3(r, LEAFC), [180, 170, 190], .55), .5); g.fillRect(x, y, 10 + r() * 30, 1.5 + r() * 2); }
  for (let i = 0; i < 70; i++) { const y = 310 + r() * 210; g.fillStyle = `rgba(255,246,236,${.1 + r() * .2})`; g.fillRect(r() * 900, y, 20 + r() * 70, 1 + r() * 1.5); }
  const mist = g.createLinearGradient(0, 230, 0, 320); mist.addColorStop(0, 'rgba(246,236,236,0)'); mist.addColorStop(.6, 'rgba(246,236,236,.55)'); mist.addColorStop(1, 'rgba(246,236,236,0)'); g.fillStyle = mist; g.fillRect(0, 230, 900, 90);
  wcTex(g, T.c.width, T.c.height, .2, .2);
  return T;
}
/* utilería pintada */
function habPaint() {
  HBX.wall = habWallpaper(920, 330, { seed: 3, peel: [[860, 20]] });
  HBX.wallL = habWallpaper(540, 330, { seed: 4 }); HBX.wallR = habWallpaper(540, 330, { seed: 5, peel: [[30, 210]] });
  HBX.floor = matWood(920, 540, { seed: 8, c: [150, 136, 120], plank: 18, gap: 2, knots: true, nk: 5, scratch: 60 });
  HBX.ceil = matPlaster(920, 540, { seed: 9, c: [214, 216, 218], cracks: 4 });
  HBX.out = habOutside(false);
  HBX.hall = matPlaster(300, 300, { seed: 12, c: [196, 160, 120], cracks: 1 }); HBX.hallF = matWood(300, 240, { seed: 13, c: [110, 70, 46], plank: 14 });
  HBX.blanket = matLinen(240, 150, { seed: 3, c: [150, 160, 176], folds: 14 }); HBX.sheet = matLinen(240, 150, { seed: 4, c: [226, 228, 230], folds: 6 });
  HBX.deskTop = matWood(220, 90, { seed: 21, c: [118, 86, 64], plank: 90 }); HBX.deskFront = matWood(220, 76, { seed: 22, c: [104, 74, 54], plank: 26 });
  HBX.trim = matWash(60, 60, [226, 228, 230], { seed: 2 });
  const C = [150, 166, 200]; texShade(HBX.wall, C, .3); texShade(HBX.wallL, C, .52); texShade(HBX.wallR, C, .46); texShade(HBX.floor, C, .36); texShade(HBX.ceil, C, .55);
  /* bocetos de moda clavados en la pared (lo único con color) */
  HBX.sketches = [0, 1, 2, 3, 4].map(i => habSketch(i));
  /* la cabecera de hierro, la lámpara, la silla con el blazer, el cuaderno, la mascarilla, el armario */
  HBX.headboard = habHeadboard(); HBX.lamp = habLamp(); HBX.chair = habChair(true); HBX.chairE = habChair(false); HBX.wardrobe = habWardrobe();
  HBX.note = habNotebook(); HBX.mask = habMaskProp();
}
function habSketch(i) {
  const S = spr([-22, -30, 22, 0], 3), g = S.g, r = mulberry32(40 + i);
  g.fillStyle = 'rgb(244,240,230)'; g.fillRect(-21, -29, 42, 29); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(-21, -2, 42, 2);
  /* figurín: cabeza, vestido con vuelo, en tinta y un lavado de color */
  const col = [[230, 120, 170], [120, 170, 230], [240, 200, 90], [170, 120, 220], [110, 200, 160]][i];
  wcWash(g, [[-6, -19], [6, -19], [11, -5], [-11, -5]], col, .85, { reserve: false, mode: 'source-over', amt: .8, seed: i, edge: false });
  g.strokeStyle = 'rgba(40,36,50,.8)'; g.lineWidth = .5; g.beginPath(); g.arc(0, -23, 2.4, 0, TAU); g.moveTo(0, -20.5); g.lineTo(0, -18); g.moveTo(-6, -19); g.lineTo(-11, -5); g.lineTo(11, -5); g.lineTo(6, -19); g.moveTo(-3, -5); g.lineTo(-4, -2); g.moveTo(3, -5); g.lineTo(4, -2); g.stroke();
  for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgba(60,60,80,.35)'; g.beginPath(); g.moveTo(-18, -26 + k * 3); g.lineTo(-11 + r() * 4, -26 + k * 3); g.stroke(); }
  g.fillStyle = 'rgb(200,40,60)'; g.beginPath(); g.arc(0, -28, 1.2, 0, TAU); g.fill();   // chincheta
  return S;
}
function habHeadboard() {
  const S = spr([-6, -112, 6, 2], 2.5), g = S.g; g.fillStyle = 'rgb(46,46,56)'; g.fillRect(-3, -112, 6, 114); g.beginPath(); g.arc(0, -114, 4.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,210,230,.35)'; g.fillRect(-2.4, -110, 1.2, 108); return S;
}
function habLamp() {
  const S = spr([-16, -46, 16, 1], 3), g = S.g; g.fillStyle = 'rgb(60,62,70)'; g.fillRect(-9, -2, 18, 3); g.fillRect(-1, -32, 2, 30); g.fillStyle = 'rgb(214,206,190)'; g.beginPath(); g.moveTo(-13, -30); g.lineTo(13, -30); g.lineTo(8, -46); g.lineTo(-8, -46); g.closePath(); g.fill(); g.fillStyle = 'rgba(120,100,80,.25)'; g.fillRect(-13, -32, 26, 2); return S;
}
function habChair(blazer) {
  const S = spr([-26, -100, 26, 2], 2.5), g = S.g, wood = 'rgb(116,82,58)'; g.fillStyle = wood;
  g.fillRect(-22, -100, 5, 102); g.fillRect(17, -100, 5, 102); g.fillRect(-22, -98, 44, 6); g.fillRect(-22, -76, 44, 4); g.fillRect(-24, -48, 48, 6); g.fillRect(-20, -42, 4, 44); g.fillRect(16, -42, 4, 44);
  if (blazer) { g.fillStyle = 'rgb(42,50,86)'; g.beginPath(); g.moveTo(-24, -100); g.lineTo(24, -100); g.lineTo(27, -50); g.lineTo(14, -44); g.lineTo(10, -70); g.lineTo(-10, -70); g.lineTo(-14, -44); g.lineTo(-27, -50); g.closePath(); g.fill();
    g.fillStyle = 'rgb(28,32,60)'; g.fillRect(-2, -100, 4, 30); g.fillStyle = 'rgb(200,40,52)'; g.fillRect(-1.5, -98, 3, 22); g.fillStyle = 'rgb(244,154,60)'; g.fillRect(8, -92, 2, 2); g.fillStyle = 'rgb(76,142,222)'; g.fillRect(10, -92, 2, 2); }
  return S;
}
function habWardrobe() {
  const S = spr([-50, -210, 50, 2], 2), g = S.g; const w = [96, 70, 52];
  wcWash(g, rectP(-50, -210, 100, 212), w, .97, { reserve: false, mode: 'source-over', amt: .5, seed: 4 });
  g.strokeStyle = 'rgba(40,24,16,.6)'; g.lineWidth = 1.2; g.strokeRect(-44, -196, 42, 184); g.strokeRect(2, -196, 42, 184); g.fillStyle = 'rgb(200,180,120)'; g.fillRect(-6, -110, 2, 8); g.fillRect(4, -110, 2, 8);
  g.fillStyle = 'rgba(30,20,20,.25)'; g.fillRect(-50, -210, 100, 8); return S;
}
function habNotebook() { const S = spr([-14, -3, 14, 0], 4), g = S.g; g.fillStyle = 'rgb(240,236,226)'; g.fillRect(-14, -3, 28, 3); g.fillStyle = 'rgb(60,70,120)'; g.fillRect(-14, -3, 28, 1); for (let k = 0; k < 6; k++) { g.fillStyle = cssc([[228, 64, 64], [244, 154, 60], [244, 222, 80], [92, 188, 96], [76, 142, 222], [150, 96, 200]][k]); g.fillRect(-6 + k * 2, -2.4, 2, 1); } return S; }
function habMaskProp() { const S = spr([-8, -3, 8, 0], 5), g = S.g; for (let k = 0; k < 6; k++) { g.fillStyle = cssc([[228, 64, 64], [244, 154, 60], [244, 222, 80], [92, 188, 96], [76, 142, 222], [150, 96, 200]][k]); g.fillRect(-7, -3 + k * .5, 14, .5); } g.strokeStyle = 'rgba(240,240,240,.9)'; g.lineWidth = .4; g.beginPath(); g.arc(-8, -1.5, 1.5, 0, TAU); g.arc(8, -1.5, 1.5, 0, TAU); g.stroke(); return S; }

/* ---------- dibujar ---------- */
/* o: hall (0–1, luz del pasillo encendida), lying (Dot acostada), sit, ducks (t), freeze */
function drawHabitacion(t, o = {}) {
  const ZB = HB.ZB, W_ = HB.WIN, [dx0, dx1, dy] = HB.DOOR, u = x => (x - HB.X0) / (HB.X1 - HB.X0), v = y => (y - HB.Y0) / -HB.Y0;
  lightsBegin(); T0();
  /* fuera: el lago (plano lejano) y los patos que cruzan */
  vplane(HBX.out, [-1500, 2400], [900, 2400], -1150, 230);
  for (let i = 0; i < 3; i++) { const x = -560 + ((t * 9 + i * 160) % 700), p = PJ(x, 178 + i * 14, 2400), s = PS(2400); ctx.fillStyle = 'rgba(60,64,70,.85)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] + 6 * s, p[1] - 3 * s, 1.8 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,250,246,.35)'; ctx.lineWidth = s; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1] + 2 * s); ctx.lineTo(p[0] - 30 * s, p[1] + 3 * s); ctx.stroke(); }
  /* hojas que caen por fuera de la ventana (recortadas al hueco) */
  ctx.save(); if (clip3([[W_.x0, W_.y0, ZB], [W_.x1, W_.y0, ZB], [W_.x1, W_.y1, ZB], [W_.x0, W_.y1, ZB]])) leafFall(o.leafT ?? t, { x0: W_.x0 - 160, x1: W_.x1 + 60, y0: W_.y0 - 160, y1: W_.y1 + 120, z0: ZB + 60, z1: ZB + 260 }, 14, 3, { wind: 26 }); ctx.restore();
  /* pasillo detrás de la puerta: luz cálida (encendida cuando llega Karl) */
  const hl = o.hall ?? 0;
  hplane(HBX.hallF, dx0 - 20, dx1 + 60, ZB, ZB + 260, 0);
  vplane(HBX.hall, [dx0 - 20, ZB + 260], [dx1 + 60, ZB + 260], -300, 0); vplane(HBX.hall, [dx1 + 60, ZB], [dx1 + 60, ZB + 260], -300, 0, { u1: .9 });
  { const P = poly3([[dx0, dy, ZB], [dx1, dy, ZB], [dx1, 0, ZB], [dx0, 0, ZB]]); if (P) { ctx.fillStyle = `rgba(20,16,24,${.75 - .55 * hl})`; ctx.fill(P); } }
  if (hl > .01) { const L = PJ((dx0 + dx1) / 2, -170, ZB + 200); LGT(L[0], L[1], 260 * PS(ZB), '255,196,130', .6 * hl); }
  /* techo y suelo */
  hplane(HBX.ceil, HB.X0, HB.X1, HB.ZF, ZB, HB.Y0);
  hplane(HBX.floor, HB.X0, HB.X1, HB.ZF, ZB, 0);
  /* la luz fría de la ventana sobre las tablas */
  { const P = poly3([[W_.x0 + 60, 0, ZB - 20], [W_.x1 + 120, 0, ZB - 20], [W_.x1 + 260, 0, 380], [W_.x0 + 150, 0, 380]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(150,170,210,.2)'; ctx.fill(P); ctx.restore(); } }
  /* pared del fondo alrededor de la ventana y la puerta */
  vplane(HBX.wall, [HB.X0, ZB], [W_.x0, ZB], HB.Y0, 0, { u1: u(W_.x0) });
  vplane(HBX.wall, [W_.x0, ZB], [W_.x1, ZB], HB.Y0, W_.y0, { u0: u(W_.x0), u1: u(W_.x1), v1: v(W_.y0) });
  vplane(HBX.wall, [W_.x0, ZB], [W_.x1, ZB], W_.y1, 0, { u0: u(W_.x0), u1: u(W_.x1), v0: v(W_.y1) });
  vplane(HBX.wall, [W_.x1, ZB], [dx0, ZB], HB.Y0, 0, { u0: u(W_.x1), u1: u(dx0) });
  vplane(HBX.wall, [dx0, ZB], [dx1, ZB], HB.Y0, dy, { u0: u(dx0), u1: u(dx1), v1: v(dy) });
  vplane(HBX.wall, [dx1, ZB], [HB.X1, ZB], HB.Y0, 0, { u0: u(dx1) });
  vplane(HBX.wallL, [HB.X0, HB.ZF], [HB.X0, ZB], HB.Y0, 0); vplane(HBX.wallR, [HB.X1, ZB], [HB.X1, HB.ZF], HB.Y0, 0);
  /* moldura del techo, zócalo y marcos */
  const rv = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  rv([[HB.X0, HB.Y0, ZB - 1], [HB.X1, HB.Y0, ZB - 1], [HB.X1, HB.Y0 + 14, ZB - 1], [HB.X0, HB.Y0 + 14, ZB - 1]], [196, 200, 206]);
  rv([[HB.X0, -12, ZB - 1], [dx0 - 8, -12, ZB - 1], [dx0 - 8, 0, ZB - 1], [HB.X0, 0, ZB - 1]], [186, 190, 196]); rv([[dx1 + 8, -12, ZB - 1], [HB.X1, -12, ZB - 1], [HB.X1, 0, ZB - 1], [dx1 + 8, 0, ZB - 1]], [186, 190, 196]);
  for (const q of [[[dx0 - 9, dy - 9, ZB - 1], [dx1 + 9, dy - 9, ZB - 1], [dx1 + 9, dy, ZB - 1], [dx0 - 9, dy, ZB - 1]], [[dx0 - 9, dy, ZB - 1], [dx0, dy, ZB - 1], [dx0, 0, ZB - 1], [dx0 - 9, 0, ZB - 1]], [[dx1, dy, ZB - 1], [dx1 + 9, dy, ZB - 1], [dx1 + 9, 0, ZB - 1], [dx1, 0, ZB - 1]]]) rv(q, [206, 208, 212]);
  /* la puerta abierta hacia dentro del pasillo (hoja de lado) */
  rv([[dx1, dy, ZB], [dx1 - 4, dy, ZB + 96], [dx1 - 4, 0, ZB + 96], [dx1, 0, ZB]], [150, 120, 96]);
  /* ventana de guillotina: vidrio, marcos, travesaño y parteluces; la cortina gris a un lado */
  const gl = poly3([[W_.x0, W_.y0, ZB], [W_.x1, W_.y0, ZB], [W_.x1, W_.y1, ZB], [W_.x0, W_.y1, ZB]]);
  if (gl) { ctx.save(); ctx.clip(gl); ctx.fillStyle = 'rgba(190,210,236,.12)'; ctx.fillRect(-SW, -600, SW * 2, 1200); const a = PJ(W_.x0 + 40, W_.y0, ZB), b = PJ(W_.x0 + 90, W_.y1, ZB); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 30, a[1]); ctx.lineTo(b[0] + 30, b[1]); ctx.lineTo(b[0], b[1]); ctx.fill(); ctx.restore(); }
  const fr = [226, 228, 232], fz = ZB - 2, ym = (W_.y0 + W_.y1) / 2;
  for (const q of [[W_.x0 - 10, W_.y0 - 10, W_.x1 + 10, W_.y0], [W_.x0 - 10, W_.y1, W_.x1 + 10, W_.y1 + 12], [W_.x0 - 10, W_.y0, W_.x0, W_.y1], [W_.x1, W_.y0, W_.x1 + 10, W_.y1], [W_.x0, ym - 4, W_.x1, ym + 4], [(W_.x0 + W_.x1) / 2 - 2.5, W_.y0, (W_.x0 + W_.x1) / 2 + 2.5, W_.y1]]) rv([[q[0], q[1], fz], [q[2], q[1], fz], [q[2], q[3], fz], [q[0], q[3], fz]], fr);
  rv([[W_.x0 - 16, W_.y1 + 12, fz], [W_.x1 + 16, W_.y1 + 12, fz], [W_.x1 + 16, W_.y1 + 18, fz - 14], [W_.x0 - 16, W_.y1 + 18, fz - 14]], [206, 208, 214]);   // alféizar
  /* la ventana tiembla un poco con el viento (no hay aislante) */
  const rat = Math.max(0, Math.sin(t * 1.3) * Math.sin(t * 7.1)) * 1.2;
  rv([[W_.x0 + rat, ym - 4, fz - 1], [W_.x1 + rat, ym - 4, fz - 1], [W_.x1 + rat, ym + 1, fz - 1], [W_.x0 + rat, ym + 1, fz - 1]], [210, 214, 220]);
  { const cx0 = W_.x1 + 8, P = poly3([[cx0, W_.y0 - 30, fz - 4], [cx0 + 46, W_.y0 - 30, fz - 4], [cx0 + 52 + Math.sin(t * .9) * 3, W_.y1 + 30, fz - 6], [cx0 + 4, W_.y1 + 30, fz - 6]]); if (P) { ctx.fillStyle = 'rgba(176,180,190,.92)'; ctx.fill(P); ctx.strokeStyle = 'rgba(90,94,110,.4)'; ctx.lineWidth = 1; ctx.stroke(P); } }
  /* resplandor frío de la ventana */
  const wc = PJ((W_.x0 + W_.x1) / 2, ym, ZB); LGT(wc[0], wc[1], 340 * PS(ZB), '200,214,240', .35);
  /* bocetos en la pared entre la ventana y la cama */
  HBX.sketches.forEach((S, i) => bill(S, -70 + i * 50 + (i % 2) * 6, -150 - (i % 2) * 40, ZB - 1.5));
  /* muebles en la lista de profundidad */
  const D = HB.DESK, Bd = HB.BED;
  put(D.z0, () => { box3({ x0: D.x0, x1: D.x1, y0: D.top, y1: 0, z0: D.z0, z1: D.z1 }, { front: HBX.deskFront, top: HBX.deskTop, right: [80, 58, 44] });
    bill(HBX.lamp, D.x0 + 26, D.top, D.z1 - 20); bill(HBX.note, D.x0 + 110, D.top, D.z0 + 30); if (!o.maskTaken) bill(HBX.mask, D.x0 + 160, D.top, D.z0 + 26); });
  put(600, () => bill(o.blazerOn ? HBX.chairE : HBX.chair, -400, 0, 600));
  put(HB.ZB - 50, () => bill(HBX.wardrobe, 410, 0, ZB - 50));
  /* la cama: cabecera de barras, colchón, sábana, manta fina; Dot dentro (acostada o sentada) */
  put(Bd.z1 - 4, () => { for (let k = 0; k < 7; k++) bill(HBX.headboard, Bd.x1 - 4, -Bd.top * 0 + 0, Bd.z0 + 8 + k * (Bd.z1 - Bd.z0 - 16) / 6); });
  put(Bd.z0, () => {
    box3({ x0: Bd.x0, x1: Bd.x1, y0: -30, y1: -10, z0: Bd.z0, z1: Bd.z1 }, { front: [70, 70, 84], top: [70, 70, 84], left: [56, 56, 70] });   // somier
    for (const x of [Bd.x0 + 4, Bd.x1 - 4]) { const P = poly3([[x - 2, -34, Bd.z0], [x + 2, -34, Bd.z0], [x + 2, 0, Bd.z0], [x - 2, 0, Bd.z0]]); if (P) { ctx.fillStyle = 'rgb(46,46,56)'; ctx.fill(P); } }
    box3({ x0: Bd.x0 + 2, x1: Bd.x1 - 2, y0: Bd.top, y1: -30, z0: Bd.z0 + 2, z1: Bd.z1 - 2 }, { front: HBX.sheet, top: HBX.sheet, left: [200, 204, 210] });
    /* almohada */
    box3({ x0: Bd.x1 - 54, x1: Bd.x1 - 8, y0: Bd.top - 12, y1: Bd.top, z0: Bd.z0 + 30, z1: Bd.z1 - 20 }, { front: [236, 238, 242], top: [244, 246, 248], left: [220, 222, 228] });
    if (o.lying) { const f = { pajamas: true, eyes: o.lyingEyes || 'closed', mouth: 'none', ...(o.lyingF || {}) }; habLying('dot', f, Bd.x1 - 70, Bd.top - 6, (Bd.z0 + Bd.z1) / 2 - 10); }
    if (o.sit) { const c = elencoCanvas('dot', o.sitF); pxDraw('dot', o.sitF, Bd.x1 - 68, (c.height - (o.sitCrop ?? 22)) * -HUM_CELL - Bd.top + 4 - 0, (Bd.z0 + Bd.z1) / 2 - 18, { crop: o.sitCrop ?? 22 }); if (o.breathT !== undefined) breath(o.breathT, Bd.x1 - 60, Bd.top - 128, (Bd.z0 + Bd.z1) / 2 - 18, { dir: -1 }); }
    /* manta fina: cubre del pecho a los pies */
    const bx1 = o.lying ? Bd.x1 - 92 : o.sit ? Bd.x1 - 40 : Bd.x1 - 60, by = Bd.top - (o.lying ? 9 : 4);
    box3({ x0: Bd.x0 - 4, x1: bx1, y0: by, y1: -26, z0: Bd.z0 - 4, z1: Bd.z1 - 2 }, { front: HBX.blanket, top: HBX.blanket, left: [120, 130, 150] });
    if (o.lying && o.breathT !== undefined) breath(o.breathT, Bd.x1 - 40, Bd.top - 22, (Bd.z0 + Bd.z1) / 2 - 10, { dir: 1, per: 4.2 });
  });
  if (o.items) o.items(put, t);
  flush();
  lightsComp(0);
}
/* Dot acostada: el sprite girado 90° con la cabeza en la almohada (a la derecha) */
function habLying(id, f, x, y, z) {
  const c = elencoCanvas(id, f), cell = pxCell(id, z), p = toPx(PJ(x, y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(PI / 2);
  ctx.drawImage(c, Math.round(-c.width * cell / 2), Math.round(-c.height * cell * .28), c.width * cell, c.height * cell); ctx.restore(); T0();
}
