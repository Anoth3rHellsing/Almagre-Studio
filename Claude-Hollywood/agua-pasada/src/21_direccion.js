/* =====================================================================
   AGUA PASADA · LA DIRECCIÓN DE A.G.U.A. (el nivel más hondo del cuartel, al que nadie baja)
   Sala abovedada de latón y piedra mojada. Luz verdosa desde las rejillas del suelo; una gota que cae en un cubo cada segundo.
   Planta (cm, la cámara mira hacia +z):
     · sala x −700…700, de z 150 a la pared del fondo z 1100; techo a y −460 con tuberías
     · el estrado redondo del Grifo en (0, 840), radio 170, 22 de alto; el Grifo sale del suelo encima
     · el tanque de cristal en (−390, 900), radio 120, 330 de alto, con la maqueta de Almagre que se hunde (o.hundir 0…1)
     · el muro de manómetros y válvulas a la derecha del fondo (x 360…660); cuatro tuberías verticales gordas (x ±600, ±500)
     · la escalera de caracol en (−520, 420) por la que baja Rosa; el cubo de la gota en (190, 650)
     · grabado sobre el estrado: EL AGUA SIEMPRE ENCUENTRA UN HUECO
   drawDireccion(t, o): o.reveal (0 solo silueta … 1 el Grifo iluminado), o.hundir, o.items(put, t), o.fx(t), o.alarm (0…1 luz roja),
     o.flood (0…1: el agua sube por el suelo), o.grifo {f, x}
   ===================================================================== */
const DR = { X0: -700, X1: 700, ZF: 150, ZB: 1100, Y0: -460, DAIS: { x: 0, z: 840, r: 170, h: 22 }, TANK: { x: -390, z: 900, r: 120, h: 330 }, STAIR: { x: -520, z: 420, r: 80 }, BUCKET: { x: 190, z: 650 } };
const DIRX = {};
function direccionPaint() {
  const W_ = DR.X1 - DR.X0, H_ = -DR.Y0, D_ = DR.ZB - DR.ZF;
  DIRX.back = matSteel(W_, H_, { seed: 801, c: [86, 98, 84], smudge: 30, vert: true }); drRemaches(DIRX.back, 60, 46);
  { const g = DIRX.back.g, X = x => x - DR.X0, Y = y => y - DR.Y0; g.fillStyle = 'rgb(176,136,64)'; g.fillRect(X(-420), Y(-430), 840, 34); g.fillStyle = 'rgb(214,174,90)'; g.fillRect(X(-420), Y(-430), 840, 3);
    g.fillStyle = 'rgb(60,44,24)'; g.font = '24px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EL AGUA SIEMPRE ENCUENTRA UN HUECO', X(0), Y(-412));
    /* el emblema de A.G.U.A. antiguo, en latón */ g.strokeStyle = 'rgb(176,136,64)'; g.lineWidth = 4; g.beginPath(); g.arc(X(0), Y(-300), 70, 0, TAU); g.stroke(); g.fillStyle = 'rgb(176,136,64)'; g.beginPath(); g.moveTo(X(0), Y(-350)); g.bezierCurveTo(X(40), Y(-300), X(36), Y(-262), X(0), Y(-258)); g.bezierCurveTo(X(-36), Y(-262), X(-40), Y(-300), X(0), Y(-350)); g.fill();
    g.fillStyle = 'rgba(30,20,10,.6)'; g.font = '700 10px "Space Mono", monospace'; g.fillText('DIRECCIÓN · 1951', X(0), Y(-218));
    /* manchas de óxido verde que chorrean */ for (let i = 0; i < 26; i++) { const x = hsh(i, 1) * W_, y = hsh(i, 2) * H_ * .6, L = 40 + hsh(i, 3) * 160, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(60,140,110,.35)'); gr.addColorStop(1, 'rgba(60,140,110,0)'); g.fillStyle = gr; g.fillRect(x, y, 3 + hsh(i, 4) * 6, L); } }
  DIRX.side = matSteel(D_, H_, { seed: 802, c: [70, 82, 72], smudge: 20, vert: true }); drRemaches(DIRX.side, 60, 46);
  DIRX.floor = matConcrete(W_, D_, { seed: 803 }); texShade(DIRX.floor, [30, 70, 60], .6);
  { const g = DIRX.floor.g, U_ = x => x - DR.X0, V = z => DR.ZB - z; for (const [x, z] of [[-300, 500], [300, 500], [0, 380], [-120, 980], [450, 760]]) { g.fillStyle = 'rgb(20,30,28)'; g.fillRect(U_(x) - 40, V(z) - 20, 80, 40); g.fillStyle = 'rgb(120,255,200)'; for (let k = 0; k < 7; k++) g.fillRect(U_(x) - 36 + k * 11, V(z) - 17, 4, 34); } }
  DIRX.ceil = matSteel(W_, D_, { seed: 804, c: [40, 48, 44] });
  texShade(DIRX.back, [20, 50, 50], .45); texShade(DIRX.side, [20, 50, 50], .55); texShade(DIRX.ceil, [10, 30, 30], .6);
}
function drRemaches(T, sx, sy) { const g = T.g; for (let y = 10; y < T.h; y += sy) { g.fillStyle = 'rgba(20,30,26,.5)'; g.fillRect(0, y - 1, T.w, 1.4); for (let x = 8; x < T.w; x += 12) { g.fillStyle = 'rgba(200,210,190,.35)'; g.beginPath(); g.arc(x, y + 4, 1.4, 0, TAU); g.fill(); } } for (let x = 0; x < T.w; x += sx * 2) { g.fillStyle = 'rgba(20,30,26,.4)'; g.fillRect(x, 0, 1.4, T.h); } }
/* una tubería vertical gorda de latón con anillos y una válvula */
function drTuboV(x, z, r, t) { const a = PJ(x, DR.Y0, z), b = PJ(x, 0, z), s = PS(z), w = r * s, g = ctx.createLinearGradient(a[0] - w, 0, a[0] + w, 0); g.addColorStop(0, 'rgb(120,96,50)'); g.addColorStop(.3, 'rgb(214,170,90)'); g.addColorStop(1, 'rgb(60,44,24)'); ctx.fillStyle = g; ctx.fillRect(a[0] - w, a[1], 2 * w, b[1] - a[1]);
  for (let y = DR.Y0 + 60; y < 0; y += 90) { const p = PJ(x, y, z); ctx.fillStyle = 'rgb(90,70,36)'; ctx.fillRect(p[0] - w * 1.2, p[1] - 5 * s, w * 2.4, 10 * s); } }
/* un manómetro con la aguja que tiembla (k = presión 0…1) */
function drManometro(t, x, y, z, k, seed) { const c = PJ(x, y, z), s = PS(z), R = 18 * s; ctx.fillStyle = 'rgb(176,136,64)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,232,214)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R * .8, -.4, .6); ctx.stroke();
  const a = -2.4 + (clamp(k) * 2.8) + Math.sin(t * 13 + seed) * .05 * (1 + k * 3); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(.8, 1.4 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R * .85, c[1] + Math.sin(a) * R * .85); ctx.stroke(); }
/* una válvula de rueda roja */
function drValvula(x, y, z, ang = 0) { const c = PJ(x, y, z), s = PS(z), R = 14 * s; ctx.strokeStyle = 'rgb(180,40,40)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); for (let i = 0; i < 4; i++) { const a = ang + i * PI / 2; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R); ctx.stroke(); } }
/* el tanque de cristal con la maqueta de Almagre dentro (h = cuánto se ha hundido) */
function drTanque(t, front, hundir) { const T_ = DR.TANK, z = front ? T_.z - T_.r : T_.z + T_.r, a = PJ(T_.x - T_.r, -T_.h, z), b = PJ(T_.x + T_.r, 0, z), s = PS(z);
  if (!front) { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(40,130,130,.85)'); g.addColorStop(1, 'rgba(10,50,60,.95)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1] + 30 * s, b[0] - a[0], b[1] - a[1] - 30 * s);
    /* la maqueta del pueblo sobre su bandeja, bajando */ const zc = T_.z, base = -120 + hundir * 110, bs = PS(zc); const p0 = PJ(T_.x, -base, zc); ctx.fillStyle = 'rgb(120,110,90)'; ctx.fillRect(p0[0] - 90 * bs, p0[1], 180 * bs, 6 * bs);
    for (let i = 0; i < 9; i++) { const hx = T_.x - 80 + i * 20, hh = 14 + hsh(i, 2) * 26, p = PJ(hx, -base, zc); ctx.fillStyle = ['rgb(230,200,170)', 'rgb(200,170,150)', 'rgb(240,220,190)'][i % 3]; ctx.fillRect(p[0] - 7 * bs, p[1] - hh * bs, 14 * bs, hh * bs); ctx.fillStyle = 'rgb(176,80,60)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * bs, p[1] - hh * bs); ctx.lineTo(p[0], p[1] - (hh + 8) * bs); ctx.lineTo(p[0] + 8 * bs, p[1] - hh * bs); ctx.fill(); }
    const tw = PJ(T_.x, -base, zc); ctx.fillStyle = 'rgb(220,200,170)'; ctx.fillRect(tw[0] - 5 * bs, tw[1] - 60 * bs, 10 * bs, 60 * bs);
    /* el nivel del agua por encima de la maqueta */ const wl = PJ(T_.x, -(T_.h - 30), zc); ctx.fillStyle = 'rgba(30,110,120,.45)'; ctx.fillRect(a[0], wl[1], b[0] - a[0], b[1] - wl[1]);
    for (let i = 0; i < 12; i++) { const ph = (t * .3 + i / 12) % 1, bx = a[0] + (b[0] - a[0]) * hsh(i, 3), by = lerp(b[1], wl[1], ph); ctx.fillStyle = 'rgba(200,250,240,.6)'; ctx.beginPath(); ctx.arc(bx + Math.sin(t * 3 + i) * 3 * s, by, (1 + hsh(i, 4) * 2) * s, 0, TAU); ctx.fill(); }
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 260 * s, '90,230,210', .4); return; }
  ctx.fillStyle = 'rgba(200,250,250,.1)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .15, a[1], (b[0] - a[0]) * .06, b[1] - a[1]);
  for (const y of [-T_.h, -T_.h * .5, -10]) { const p = PJ(T_.x - T_.r - 6, y, z), q = PJ(T_.x + T_.r + 6, y, z); ctx.fillStyle = 'rgb(176,136,64)'; ctx.fillRect(p[0], p[1] - 6 * s, q[0] - p[0], 12 * s); } }
/* la escalera de caracol de hierro (peldaños alrededor de un poste) */
/* v2 · la escalera de pared: peldaños de hierro adosados a la pared izquierda (x −700), que bajan desde la trampilla del techo
   (atrás, z 1080) hasta el suelo (delante, z 300). Del lado abierto (x −560), la zanca y una barandilla de tubo con postes.
   Cada peldaño y cada tramo de barandilla van en la lista de profundidad por separado: quien baja queda siempre detrás de la barandilla. */
const DRS = { X0: -700, X1: -560, ZT: 1080, ZB: 300, N: 24 };
function drEscaleraPuts(put_, t) { const n = DRS.N, dz = (DRS.ZT - DRS.ZB) / n, rise = -DR.Y0 / n;
  /* el hueco del techo, oscuro, con luz verdosa que cae */ put_(DRS.ZT + 40, () => { const P = poly3([[DRS.X0, DR.Y0 + 1, DRS.ZT - 60], [DRS.X1 + 20, DR.Y0 + 1, DRS.ZT - 60], [DRS.X1 + 20, DR.Y0 + 1, DRS.ZT + 60], [DRS.X0, DR.Y0 + 1, DRS.ZT + 60]]); if (P) { ctx.fillStyle = 'rgb(8,14,12)'; ctx.fill(P); } const c = PJ(-630, DR.Y0, DRS.ZT); LGT(c[0], c[1] + 40 * PS(DRS.ZT), 260 * PS(DRS.ZT), '120,255,200', .3); });
  for (let i = 0; i < n; i++) { const z1 = DRS.ZT - i * dz, z0 = z1 - dz, y = DR.Y0 + (i + 1) * rise;
    put_((z0 + z1) / 2 + 2, () => { box3({ x0: DRS.X0, x1: DRS.X1, y0: y, y1: y + 7, z0, z1 }, { top: [70, 78, 72], front: [40, 46, 42], right: [50, 56, 52], bottom: [30, 34, 30] });
      /* la chapa estriada del peldaño */ const a = PJ(DRS.X0 + 10, y, (z0 + z1) / 2), b = PJ(DRS.X1 - 10, y, (z0 + z1) / 2); ctx.strokeStyle = 'rgba(160,200,180,.25)'; ctx.lineWidth = Math.max(.5, 1.2 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    /* la zanca del lado abierto (chapa inclinada bajo los peldaños) */
    put_((z0 + z1) / 2 + 1, () => { const P = poly3([[DRS.X1, y + 7, z1], [DRS.X1, y + 7 - rise, z0 - .5], [DRS.X1, y + 40 - rise, z0 - .5], [DRS.X1, y + 40, z1]]); if (P) { ctx.fillStyle = 'rgb(44,50,46)'; ctx.fill(P); } });
    /* la barandilla: tubo a 90 sobre la huella y un poste cada tres peldaños (delante de quien baja) */
    put_(z0 - 40, () => { const s = PS(z0), a = PJ(DRS.X1 + 6, y - 90 - rise, z0), b = PJ(DRS.X1 + 6, y - 90, z1); ctx.strokeStyle = 'rgb(150,120,60)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (i % 3 === 0) { const p = PJ(DRS.X1 + 6, y - 90, z1), q = PJ(DRS.X1 + 6, y, z1); ctx.strokeStyle = 'rgb(120,96,50)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }); }
  /* la última barandilla: un poste al pie */ put_(DRS.ZB - 40, () => { const p = PJ(DRS.X1 + 6, -90, DRS.ZB), q = PJ(DRS.X1 + 6, 0, DRS.ZB); ctx.strokeStyle = 'rgb(120,96,50)'; ctx.lineWidth = Math.max(1, 5 * PS(DRS.ZB)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }); }
/* posición en la escalera (u 0 arriba … 1 abajo): en medio del peldaño, de cara a la cámara */
const drEscPos = u => ({ x: -632, y: (1 - u) * -DR.Y0, z: DRS.ZT - u * (DRS.ZT - DRS.ZB) - 14, flip: false });
/* el estrado redondo del Grifo */
function drEstrado(t, glow) { const D = DR.DAIS, pts = (y) => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [D.x + Math.cos(a) * D.r, y, D.z + Math.sin(a) * D.r * .55]; });
  const side = poly3(pts(-D.h).slice(14).concat(pts(0).slice(14).reverse())); const top = poly3(pts(-D.h)); if (top) { ctx.fillStyle = 'rgb(70,80,72)'; ctx.fill(top); ctx.strokeStyle = 'rgb(176,136,64)'; ctx.lineWidth = Math.max(1, 3 * PS(D.z)); ctx.stroke(top); }
  const fr = PJ(D.x, 0, D.z - D.r * .55), s = PS(D.z); ctx.fillStyle = 'rgb(40,46,42)'; ctx.fillRect(fr[0] - D.r * s, fr[1] - D.h * s, 2 * D.r * s, D.h * s); if (glow > 0) { LGT(fr[0], fr[1] - 10 * s, 380 * s, '110,255,200', .5 * glow); } }
function drawDireccion(t, o = {}) {
  lightsBegin(); T0(); const rv = o.reveal ?? 0, alarm = o.alarm ?? 0;
  hplane(DIRX.ceil, DR.X0, DR.X1, DR.ZF, DR.ZB, DR.Y0); hplane(DIRX.floor, DR.X0, DR.X1, DR.ZF, DR.ZB, 0);
  vplane(DIRX.back, [DR.X0, DR.ZB], [DR.X1, DR.ZB], DR.Y0, 0);
  vplane(DIRX.side, [DR.X0, DR.ZF], [DR.X0, DR.ZB], DR.Y0, 0); vplane(DIRX.side, [DR.X1, DR.ZB], [DR.X1, DR.ZF], DR.Y0, 0);
  /* charcos verdes del suelo que reflejan las rejillas */
  for (const [x, z, rx, rz] of [[-200, 600, 160, 40], [260, 420, 120, 30], [420, 950, 140, 30]]) put(z + 40, () => charcoLluvia(t, x, z, rx, rz, { col: [20, 50, 46], glow: [110, 255, 200], rain: 0, a: .7 }));
  /* tuberías del techo con goteo y las cuatro verticales */
  cuPipe(DR.X0, DR.X1, DR.Y0 + 30, 1000, 12, t, 3); cuPipe(DR.X0, DR.X1, DR.Y0 + 50, 600, 16, t, 4.3);
  for (const x of [-600, -500, 500, 600]) put(DR.ZB - 30, () => drTuboV(x, DR.ZB - 30, x % 500 === 0 ? 24 : 18, t));
  /* manómetros y válvulas */
  put(DR.ZB - 5, () => { for (let i = 0; i < 6; i++) drManometro(t, 380 + (i % 3) * 90, -300 + Math.floor(i / 3) * 80, DR.ZB - 6, (o.pres ?? .4) + i * .05, i); drValvula(420, -120, DR.ZB - 6, t * (o.spinV ?? 0)); drValvula(560, -120, DR.ZB - 6, -t * (o.spinV ?? 0)); });
  /* el tanque, la escalera, el estrado, el cubo de la gota */
  put(DR.TANK.z + DR.TANK.r, () => drTanque(t, false, o.hundir ?? 0)); put(DR.TANK.z - DR.TANK.r, () => drTanque(t, true));
  drEscaleraPuts(put, t);
  put(DR.DAIS.z + DR.DAIS.r * .55, () => drEstrado(t, .4 + .6 * rv));
  put(DR.BUCKET.z, () => { cubo(DR.BUCKET.x, 0, DR.BUCKET.z, 'rgb(150,156,160)', { k: 2.2, full: true, water: true }); gotaCae(t, DR.BUCKET.x, DR.Y0 + 60, -38, DR.BUCKET.z, o.dripPer ?? 1); });
  /* el Grifo sobre el estrado: silueta en la oscuridad o iluminado */
  if (o.grifo !== false) { const G = o.grifo || {}, gx = G.x ?? DR.DAIS.x, gz = DR.DAIS.z, id = G.id || 'grifo', f = G.f || {};
    put(gz, () => { pxDraw(id, f, gx, DR.DAIS.h, gz, {}); if (rv < 1) { const c = silCanvas(id, f, 'rgb(8,14,14)'), cell = pxCell(id, gz), [fx, fy] = pxFoot(gx, DR.DAIS.h, gz); pxBlit(c, fx, fy, cell, { a: 1 - rv }); } posMark(id, gx, DR.DAIS.h, gz, 260);
      if (rv > 0) { const p = PJ(gx, -380, gz); LGT(p[0], p[1], 520 * PS(gz), '255,236,190', .4 * rv); } }); }
  if (o.items) o.items(put, t);
  flush();
  /* agua que sube por el suelo (o.flood) */
  if ((o.flood ?? 0) > 0) { const y = -o.flood * 300, P = poly3([[DR.X0, y, DR.ZF + 40], [DR.X1, y, DR.ZF + 40], [DR.X1, y, DR.ZB], [DR.X0, y, DR.ZB]]); if (P) { ctx.fillStyle = 'rgba(40,120,120,.55)'; ctx.fill(P); } }
  if (o.fx) o.fx(t);
  /* luz verde de abajo, cono sobre el estrado, alarma roja */
  for (const [x, z] of [[-300, 500], [300, 500], [0, 380]]) { const p = PJ(x, -10, z); LGT(p[0], p[1], 300 * PS(z), '110,255,200', .28); }
  if (alarm > 0) { const on = Math.floor(t * 2.4) % 2; tint('255,60,50', alarm * (on ? .3 : .12), 'screen'); }
  tint('60,110,110', .35);
  lightsComp(0);
}
