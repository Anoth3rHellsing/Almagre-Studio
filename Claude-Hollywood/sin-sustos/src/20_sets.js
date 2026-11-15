/* =====================================================================
   FERMÍN, SIN SUSTOS · LOS DECORADOS NUEVOS
   · el 4.º B de la calle Almagre (el piso de Fermín, de noche): papel pintado de rayas, sofá, mesita, tele de tubo, ventana a los tejados;
   · Ciudad Rejilla de día y a oscuras (las torres y oficinas de «Frecuencia Medialuna», sin lluvia), con el apagón torre a torre;
   · la planta 30 de Sinergia S.A.: filas de mesas iguales, fluorescentes, el reloj, la cafetera y el cuadro del empleado del mes; el comedor;
   · el módulo 47-B: un piso cápsula gris donde lo único de color es lo que Fermín trajo de Almagre.
   Todos miran hacia +z con la cámara en z < 0; el suelo está en y 0.
   ===================================================================== */
/* ---------- velo de noche (va antes de las luces, que suman encima) ---------- */
function ssVeil(col, a) { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = clamp(a); ctx.fillStyle = `rgb(${col})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* papel pintado de rayas con flores pequeñas */
function ssWallpaper(w, h, c1, c2, seed) { const T = tex(w, h, 1.1), g = T.g, r = mulberry32(seed); for (let x = 0; x < w; x += 24) { g.fillStyle = cssc((x / 24) % 2 ? c1 : c2); g.fillRect(x, 0, 24, h); }
  for (let y = 16; y < h; y += 40) for (let x = 12 + ((y / 40) % 2) * 24; x < w; x += 48) { g.fillStyle = 'rgba(200,90,80,.25)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,130,80,.25)'; g.fillRect(x - 4, y + 3, 3, 2); }
  wcTex(g, T.c.width, T.c.height, .22, .2); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(120,90,60,${.05 + r() * .05})`; g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 40, 10 + r() * 30, 0, 0, TAU); g.fill(); } return T; }
/* =========================== EL 4.º B DE LA CALLE ALMAGRE =========================== */
/* lo gastado de un suelo pintado: a lo largo del camino pts (en cm de la textura), una banda de ancho w más clara y mate (el barniz que
   se va), con los bordes un poco sucios */
function ssGastado(T, pts, w, seed, o = {}) { const g = T.g, r = mulberry32(seed), cl = o.col || '236,226,206', dk = o.dk || '70,50,36'; g.save();
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(L / 4);
    for (let k = 0; k < n; k++) { const u = k / n, x = lerp(x0, x1, u) + (r() - .5) * w * .5, y = lerp(y0, y1, u) + (r() - .5) * w * .5, rr = w * (.25 + r() * .3);
      g.fillStyle = `rgba(${cl},${(o.a ?? .05) * (.6 + r() * .8)})`; g.beginPath(); g.ellipse(x, y, rr, rr * .7, r() * 3, 0, TAU); g.fill();
      if (r() < .3) { g.fillStyle = `rgba(${dk},${.04 + r() * .05})`; g.beginPath(); g.ellipse(x + (r() < .5 ? -1 : 1) * w * .45, y, 2 + r() * 5, 1.5 + r() * 3, 0, 0, TAU); g.fill(); } } }
  g.restore(); return T; }
const PF = { X: 340, ZB: 620, Z0: -150, CEIL: -250, DOOR: { x0: -300, x1: -200, h: 210 }, WIN: { x0: 110, x1: 300, y0: -210, y1: -92 }, SOFA: { x0: -120, x1: 120, z0: 520, z1: 600, seat: -42 },
  TABLE: { x0: -70, x1: 70, z0: 360, z1: 420, top: -36 }, TV: { x: 250, z: 330 }, SHELF: { x0: -330, x1: -200, z: 470, ys: [-120, -170] }, LAMP: { x: 190, z: 560 } };
function pisoPaint() {
  SSX.pfWall = ssWallpaper(680, 250, [214, 190, 150], [204, 178, 140], 901); SSX.pfSide = ssWallpaper(780, 250, [196, 172, 134], [186, 162, 126], 902);
  SSX.pfFloor = matParquet(680, 780, { seed: 903, cols: [[150, 106, 66], [136, 94, 58], [162, 118, 76]] }); SSX.pfCeil = matWash(680, 780, [222, 212, 196], { seed: 904 });
  SSX.pfOut = (() => { const T = tex(300, 200, 1.4), g = T.g, r = mulberry32(905); const sk = g.createLinearGradient(0, 0, 0, 200); sk.addColorStop(0, 'rgb(18,22,44)'); sk.addColorStop(1, 'rgb(56,50,84)'); g.fillStyle = sk; g.fillRect(0, 0, 300, 200);
    g.fillStyle = 'rgb(250,246,220)'; g.beginPath(); g.arc(230, 46, 14, 0, TAU); g.fill(); g.fillStyle = 'rgba(250,246,220,.15)'; g.beginPath(); g.arc(230, 46, 30, 0, TAU); g.fill();
    let x = -10; while (x < 300) { const w = 30 + r() * 50, h = 50 + r() * 90; g.fillStyle = 'rgb(30,28,46)'; g.fillRect(x, 200 - h, w, h); g.beginPath(); g.moveTo(x - 4, 200 - h); g.lineTo(x + w / 2, 200 - h - 18); g.lineTo(x + w + 4, 200 - h); g.fill(); for (let k = 0; k < 4; k++) if (r() < .55) { g.fillStyle = `rgba(255,${190 + r() * 40},120,${.6 + r() * .4})`; g.fillRect(x + 4 + r() * (w - 12), 200 - h + 10 + r() * (h - 30), 6, 8); g.fillStyle = 'rgb(30,28,46)'; } x += w + 3; }
    /* la torre del Ayuntamiento con su reloj, a lo lejos */
    g.fillStyle = 'rgb(36,32,52)'; g.fillRect(120, 70, 28, 130); g.beginPath(); g.moveTo(116, 70); g.lineTo(134, 46); g.lineTo(152, 70); g.fill(); g.fillStyle = 'rgba(255,230,170,.85)'; g.beginPath(); g.arc(134, 86, 7, 0, TAU); g.fill(); return T; })();
  /* la pasada de calidad: lo que le ha pasado al piso (la sombra en los rincones, los roces del respaldo del sofá, la mugre del rodapié, el
     barniz gastado del camino de la puerta al sofá y a la ventana) */
  texDesgaste(SSX.pfWall, { seed: 906, ao: [20, 22, 26, 26], aoA: .4, col: [60, 44, 50], mugre: 22, mugreA: .28, rozaduras: { y: 152, h: 16, n: 70 }, manchas: 4, manchaR: 36, manchaCol: [150, 120, 90] });
  texDesgaste(SSX.pfSide, { seed: 907, ao: [20, 22, 26, 26], aoA: .4, col: [60, 44, 50], mugre: 22, mugreA: .28, manchas: 3, manchaR: 36, manchaCol: [150, 120, 90] });
  { const X = x => x + PF.X, Y = z => PF.ZB - z; ssGastado(SSX.pfFloor, [[X(-250), Y(612)], [X(-210), Y(460)], [X(-120), Y(330)], [X(-60), Y(120)], [X(-20), Y(-150)]], 70, 908); ssGastado(SSX.pfFloor, [[X(-210), Y(460)], [X(-40), Y(470)], [X(180), Y(470)]], 50, 909); }
  texDesgaste(SSX.pfFloor, { seed: 910, ao: [30, 0, 24, 24], aoA: .42, col: [50, 30, 34] });
}
/* la foto enmarcada de los amigos (en la balda; o.down = boca abajo) */
function ssFoto(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), w = 26 * s, h = 20 * s;
  if (o.down) { ctx.fillStyle = 'rgb(120,80,50)'; ctx.fillRect(p[0] - w / 2, p[1] - 3 * s, w, 3 * s); return; }
  ctx.fillStyle = 'rgb(176,120,60)'; ctx.fillRect(p[0] - w / 2, p[1] - h, w, h); ctx.fillStyle = 'rgb(250,236,200)'; ctx.fillRect(p[0] - w / 2 + 2.5 * s, p[1] - h + 2.5 * s, w - 5 * s, h - 5 * s);
  for (const [dx, r, c] of [[-7, 3.4, 'rgb(246,190,90)'], [-2, 2.6, 'rgb(250,214,60)'], [3, 3, 'rgb(255,160,40)'], [8, 2.8, 'rgb(220,230,250)']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] - 7 * s, r * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(200,70,70)'; ctx.font = `700 ${Math.max(3, 3 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('¡Almagre!', p[0], p[1] - 13.5 * s); }
/* la tele de tubo, de espaldas a la cámara (la luz azul es lo que emite); o.tv 0…1 */
function ssTele(t, x, z, on) { box3({ x0: x - 50, x1: x + 50, y0: -40, y1: 0, z0: z - 30, z1: z + 30 }, { front: [110, 74, 50], top: [130, 90, 60], left: [90, 60, 40] });
  box3({ x0: x - 40, x1: x + 40, y0: -110, y1: -40, z0: z - 24, z1: z + 30 }, { front: [70, 66, 62], top: [86, 82, 78], left: [56, 52, 50], right: [56, 52, 50] });
  const a = PJ(x - 22, -110, z), b = PJ(x + 30, -136, z + 10), s = PS(z); ctx.strokeStyle = 'rgb(80,80,84)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] - 18 * s, a[1] - 26 * s); ctx.moveTo(a[0] + 10 * s, a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  if (on > .02) { const c = PJ(x, -75, z + 32), fl = .8 + .2 * Math.sin(t * 13) * Math.sin(t * 5.3); LGT(c[0], c[1] - 10 * s, 420 * s, '150,190,255', .5 * on * fl); LGF(c[0] - 46 * s, c[1], 30 * s, '170,210,255', .25 * on); } }
function drawPiso(t, o = {}) {
  lightsBegin(); T0();
  const X = PF.X, ZB = PF.ZB, Z0 = PF.Z0, D = PF.DOOR, Wn = PF.WIN, u = x => (x + X) / (2 * X), vh = y => y / PF.CEIL;
  hplane(SSX.pfCeil, -X, X, Z0, ZB, PF.CEIL); hplane(SSX.pfFloor, -X, X, Z0, ZB, 0);
  { const zc = Math.max(Z0, CAM.z + 20), us = (zc - Z0) / (ZB - Z0); vplane(SSX.pfSide, [-X, zc], [-X, ZB], PF.CEIL, 0, { u0: us }); vplane(SSX.pfSide, [X, ZB], [X, zc], PF.CEIL, 0, { u1: 1 - us }); }
  /* la pared del fondo con la puerta y la ventana troqueladas */
  vplane(SSX.pfWall, [-X, ZB], [D.x0, ZB], PF.CEIL, 0, { u1: u(D.x0) }); vplane(SSX.pfWall, [D.x0, ZB], [D.x1, ZB], PF.CEIL, -D.h, { u0: u(D.x0), u1: u(D.x1), v1: 1 - vh(-D.h) });
  vplane(SSX.pfWall, [D.x1, ZB], [Wn.x0, ZB], PF.CEIL, 0, { u0: u(D.x1), u1: u(Wn.x0) }); vplane(SSX.pfWall, [Wn.x1, ZB], [X, ZB], PF.CEIL, 0, { u0: u(Wn.x1) });
  vplane(SSX.pfWall, [Wn.x0, ZB], [Wn.x1, ZB], PF.CEIL, Wn.y0, { u0: u(Wn.x0), u1: u(Wn.x1), v1: 1 - vh(Wn.y0) }); vplane(SSX.pfWall, [Wn.x0, ZB], [Wn.x1, ZB], Wn.y1, 0, { u0: u(Wn.x0), u1: u(Wn.x1), v0: 1 - vh(Wn.y1) });
  /* la ventana: los tejados de Almagre (o el amanecer) */
  { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.drawImage(SSX.pfOut.c, a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if ((o.dawn ?? 0) > .01) { ctx.fillStyle = `rgba(255,170,130,${.6 * o.dawn})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } ctx.restore();
    ctx.strokeStyle = 'rgb(236,226,206)'; ctx.lineWidth = Math.max(1, 5 * PS(ZB)); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.beginPath(); ctx.moveTo((a[0] + b[0]) / 2, a[1]); ctx.lineTo((a[0] + b[0]) / 2, b[1]); ctx.stroke();
    reflejoVidrio([[Wn.x0, Wn.y0, ZB], [Wn.x1, Wn.y0, ZB], [Wn.x1, Wn.y1, ZB], [Wn.x0, Wn.y1, ZB]], { sky: [90, 100, 150], a: .45, band: .3 });
    box3({ x0: Wn.x0 - 12, x1: Wn.x1 + 12, y0: Wn.y1, y1: Wn.y1 + 4, z0: ZB - 10, z1: ZB }, { front: [214, 204, 186], top: [236, 228, 212], left: [190, 180, 160], right: [190, 180, 160] }); ofSombraBajo(Wn.x0 - 12, Wn.x1 + 12, Wn.y1 + 4, 14, ZB - .5, .3);
    /* las cortinas, con sus pliegues */
    const S_ = PS(ZB); for (const x0 of [a[0] - 14 * S_, b[0] - 2 * S_]) { const w = 16 * S_, y0 = a[1] - 8 * S_, h = b[1] - a[1] + 30 * S_, gr = ctx.createLinearGradient(x0, 0, x0 + w, 0); gr.addColorStop(0, 'rgba(120,44,46,.9)'); gr.addColorStop(.25, 'rgba(170,74,72,.9)'); gr.addColorStop(.5, 'rgba(116,40,44,.9)'); gr.addColorStop(.75, 'rgba(164,70,68,.9)'); gr.addColorStop(1, 'rgba(110,38,42,.9)'); ctx.fillStyle = gr; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgba(40,20,30,.3)'; ctx.fillRect(x0, y0 + h - 3 * S_, w, 3 * S_); }
    ctx.fillStyle = 'rgb(150,120,80)'; ctx.fillRect(a[0] - 18 * S_, a[1] - 11 * S_, b[0] - a[0] + 36 * S_, 2.5 * S_); }
  /* la puerta con sus tres cerrojos (o.locks: cuántos echados) */
  { const a = PJ(D.x0, -D.h, ZB - 1), b = PJ(D.x1, 0, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgba(50,34,40,.25)'; ctx.fillRect(a[0] - 7 * s, a[1] - 6 * s, b[0] - a[0] + 17 * s, b[1] - a[1] + 6 * s); ctx.fillStyle = 'rgb(226,214,190)'; ctx.fillRect(a[0] - 9 * s, a[1] - 9 * s, b[0] - a[0] + 18 * s, b[1] - a[1] + 9 * s); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(a[0] - 9 * s, a[1] - 9 * s, b[0] - a[0] + 18 * s, 1.4 * s); ctx.fillStyle = 'rgb(120,76,48)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(80,50,30)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeRect(a[0] + 12 * s, a[1] + 14 * s, b[0] - a[0] - 24 * s, (b[1] - a[1]) * .4); ctx.fillStyle = 'rgb(214,176,96)'; ctx.beginPath(); ctx.arc(b[0] - 14 * s, a[1] + (b[1] - a[1]) * .55, 3 * s, 0, TAU); ctx.fill();
    const L = o.locks ?? 0; for (let i = 0; i < 3; i++) { const y = a[1] + (b[1] - a[1]) * (.3 + i * .1), on = i < L; ctx.fillStyle = 'rgb(170,170,176)'; ctx.fillRect(b[0] - 26 * s, y, 18 * s, 4 * s); ctx.fillStyle = on ? 'rgb(220,220,226)' : 'rgb(120,120,126)'; ctx.fillRect(b[0] - (on ? 14 : 22) * s, y - 1 * s, 14 * s, 6 * s); } }
  /* la moldura del techo, el rodapié de madera y la sombra de los rincones */
  { const zs = Math.max(Z0, CAM.z + 60); cornisa3D([-X, ZB], [X, ZB], PF.CEIL, { h: 8, d: 5, sh: 12, col: [228, 220, 202] }); cornisa3D([-X, zs], [-X, ZB], PF.CEIL, { h: 8, d: 5, sh: 0, col: [220, 212, 194] }); cornisa3D([X, ZB], [X, zs], PF.CEIL, { h: 8, d: 5, sh: 0, col: [220, 212, 194] });
    rinconSombra([-X, ZB], [X, ZB], { h: 26, d: 24, a: .3 });   /* los rincones de los lados ya van horneados en el papel y el parqué (un relleno multiply tan grande junto a la cámara costaba) */
    const zcol = [150, 108, 72]; zocalo3D([-X, ZB], [D.x0 - 9, ZB], { h: 10, col: zcol }); zocalo3D([D.x1 + 9, ZB], [X, ZB], { h: 10, col: zcol }); zocalo3D([-X, zs], [-X, ZB], { h: 10, col: zcol, sombra: false }); zocalo3D([X, ZB], [X, zs], { h: 10, col: zcol, sombra: false }); }
  /* pósters: un mar en calma y un gato (lo más tranquilo que encontró) */
  { const s = PS(ZB), a = PJ(-150, -210, ZB - 1), b = PJ(-30, -130, ZB - 1); ctx.fillStyle = 'rgb(240,232,214)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(150,200,230)'); g.addColorStop(.6, 'rgb(90,150,190)'); g.addColorStop(1, 'rgb(230,210,160)'); ctx.fillStyle = g; ctx.fillRect(a[0] + 4 * s, a[1] + 4 * s, b[0] - a[0] - 8 * s, b[1] - a[1] - 16 * s);
    ctx.fillStyle = 'rgb(80,70,60)'; ctx.font = `700 ${Math.max(3, 7 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('calma', (a[0] + b[0]) / 2, b[1] - 4 * s); }
  /* la balda con la foto de los amigos */
  put(PF.SHELF.z, () => { const s = PS(PF.SHELF.z); for (const y of PF.SHELF.ys) { const a = PJ(-X + 2, y, PF.SHELF.z - 50), b = PJ(-X + 2, y, PF.SHELF.z + 50), c = PJ(-X + 40, y, PF.SHELF.z + 50); ctx.fillStyle = 'rgb(130,92,62)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(PJ(-X + 40, y, PF.SHELF.z - 50)[0], PJ(-X + 40, y, PF.SHELF.z - 50)[1]); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < 5; i++) { const p = PJ(-X + 14, -170, PF.SHELF.z - 30 + i * 14); ctx.fillStyle = ['rgb(160,60,60)', 'rgb(60,90,140)', 'rgb(200,170,90)', 'rgb(90,120,80)', 'rgb(150,90,130)'][i]; ctx.fillRect(p[0] - 3 * s, p[1] - 22 * s, 6 * s, 22 * s); }
    if (!o.fotoHand) ssFoto(-X + 22, 120, PF.SHELF.z + 20, { down: o.fotoDown }); });
  /* la alfombra, el sofá con la manta, la mesita, la lámpara y la planta */
  { const ring = (k, n = 28) => poly3(Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [Math.cos(a) * 180 * k, -.5, 430 + Math.sin(a) * 90 * k]; })), s = PS(430);
    const sh = ring(1.04); if (sh) { ctx.fillStyle = 'rgba(40,24,30,.25)'; ctx.fill(sh); }
    const P = ring(1); if (P) { ctx.fillStyle = 'rgb(70,100,120)'; ctx.fill(P); ctx.strokeStyle = 'rgb(200,170,120)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(P);
      for (const [k, c, w] of [[.9, 'rgb(196,166,118)', 1.6], [.82, 'rgb(150,70,66)', 2.4], [.62, 'rgb(200,170,120)', 1.2], [.35, 'rgb(150,70,66)', 2]]) { const R = ring(k); if (R) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(.7 / U, w * s); ctx.stroke(R); } }
      const C = ring(.2, 14); if (C) { ctx.fillStyle = 'rgb(196,166,118)'; ctx.fill(C); }
      ctx.save(); ctx.clip(P); const c = PJ(-40, 0, 470), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 160 * s); g.addColorStop(0, 'rgba(220,214,190,.16)'); g.addColorStop(1, 'rgba(220,214,190,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 160 * s, c[1] - 160 * s, 320 * s, 320 * s); ctx.restore(); } }
  put(PF.SOFA.z1 - 1, () => { const S = PF.SOFA; sombraContacto(S.x0 - 20, S.x1 + 20, S.z0, S.z1, { r: 16, a: .45 }); box3({ x0: S.x0, x1: S.x1, y0: -90, y1: -42, z0: S.z1 - 20, z1: S.z1 }, { front: [130, 70, 60], top: [150, 84, 70] }); box3({ x0: S.x0, x1: S.x1, y0: -42, y1: 0, z0: S.z0, z1: S.z1 }, { front: [120, 62, 54], top: [150, 84, 72], left: [100, 52, 44], right: [100, 52, 44] });
    for (const sx of [-1, 1]) box3({ x0: sx < 0 ? S.x0 - 20 : S.x1, x1: sx < 0 ? S.x0 : S.x1 + 20, y0: -64, y1: 0, z0: S.z0, z1: S.z1 }, { front: [110, 58, 50], top: [140, 76, 64], left: [96, 50, 42], right: [96, 50, 42] });
    { const s = PS(S.z0), m = PJ(0, -42, S.z0 - .5), q = PJ(0, -2, S.z0 - .5); ctx.strokeStyle = 'rgba(70,30,30,.5)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(q[0], q[1]); const l = PJ(S.x0, -36, S.z0 - .5), r2 = PJ(S.x1, -36, S.z0 - .5); ctx.moveTo(l[0], l[1]); ctx.lineTo(r2[0], r2[1]); ctx.stroke();
      for (const x of [S.x0 + 4, S.x1 - 8]) box3({ x0: x, x1: x + 4, y0: -4, y1: 0, z0: S.z0 + 2, z1: S.z0 + 6 }, { front: [60, 40, 30] }); }
    if (!o.blanketOn) { const a = PJ(S.x0 + 10, -88, S.z1 - 22), b = PJ(S.x0 + 90, -30, S.z1 - 22); ctx.fillStyle = 'rgb(150,40,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(30,40,70,.5)'; for (let k = 0; k < 6; k++) { ctx.fillRect(a[0] + k * (b[0] - a[0]) / 6, a[1], (b[0] - a[0]) / 18, b[1] - a[1]); ctx.fillRect(a[0], a[1] + k * (b[1] - a[1]) / 6, b[0] - a[0], (b[1] - a[1]) / 18); } } });
  put(PF.TABLE.z1, () => { const T = PF.TABLE; sombraContacto(T.x0 + 4, T.x1 - 4, T.z0 + 4, T.z1 - 4, { r: 12, a: .35 });
    for (const x of [T.x0 + 4, T.x1 - 8]) for (const z of [T.z0 + 3, T.z1 - 7]) box3({ x0: x, x1: x + 4, y0: T.top, y1: 0, z0: z, z1: z + 4 }, { front: [110, 70, 44], left: [96, 60, 38], right: [96, 60, 38] });
    box3({ x0: T.x0, x1: T.x1, y0: T.top - 4, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [150, 100, 60], top: [176, 124, 80], left: [130, 86, 52], right: [130, 86, 52] });
    if (CAM.y < T.top - 4) { const P = poly3([[T.x0, T.top - 4.05, T.z0], [T.x1, T.top - 4.05, T.z0], [T.x1, T.top - 4.05, T.z1], [T.x0, T.top - 4.05, T.z1]]); if (P) { const a = PJ(T.x0, T.top, T.z0), b = PJ(T.x1, T.top, T.z1), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(.3, 'rgba(255,240,220,0)'); g.addColorStop(.5, 'rgba(255,240,220,.16)'); g.addColorStop(.7, 'rgba(255,240,220,0)'); ctx.fillStyle = g; ctx.fill(P); } } });
  put(PF.LAMP.z, () => { const L = PF.LAMP, p = PJ(L.x, -150, L.z), q = PJ(L.x, 0, L.z), s = PS(L.z); sombraContacto(L.x - 14, L.x + 14, L.z - 10, L.z + 10, { r: 8, a: .4, round: true });
    if (L.z - CAM.z > 20) { cil3([L.x, 0, L.z], [L.x, -2.5, L.z], 13, [56, 48, 40], { shine: .5 }); cil3([L.x, -2.5, L.z], [L.x, -140, L.z], 1.3, [70, 60, 48], { shine: .7 }); }
    if ((o.lamp ?? 0) > .02) { const f = PJ(L.x, 0, L.z); LGT(f[0], f[1], 180 * s, '255,206,140', .25 * o.lamp); } ctx.fillStyle = (o.lamp ?? 0) > .5 ? 'rgb(255,226,160)' : 'rgb(200,170,120)'; ctx.beginPath(); ctx.moveTo(p[0] - 16 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 16 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 14 * s); ctx.closePath(); ctx.fill();
    { const g = ctx.createLinearGradient(p[0] - 16 * s, 0, p[0] + 16 * s, 0); g.addColorStop(0, 'rgba(60,40,20,.3)'); g.addColorStop(.35, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(60,40,20,.35)'); ctx.fillStyle = g; ctx.fill(); }
    if ((o.lamp ?? 0) > .02) LGT(p[0], p[1], 330 * s, '255,206,140', .6 * o.lamp); });
  put(ZB - 30, () => { const p = PJ(X - 50, 0, ZB - 30), s = PS(ZB - 30); sombraContacto(X - 66, X - 34, ZB - 46, ZB - 14, { r: 10, a: .4, round: true }); ctx.fillStyle = 'rgb(160,90,60)'; ctx.fillRect(p[0] - 14 * s, p[1] - 26 * s, 28 * s, 26 * s); { const g = ctx.createLinearGradient(p[0] - 14 * s, 0, p[0] + 14 * s, 0); g.addColorStop(0, 'rgba(60,20,10,.35)'); g.addColorStop(.35, 'rgba(255,220,180,.2)'); g.addColorStop(1, 'rgba(60,20,10,.4)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 14 * s, p[1] - 26 * s, 28 * s, 26 * s); ctx.fillStyle = 'rgb(176,104,72)'; ctx.fillRect(p[0] - 16 * s, p[1] - 28 * s, 32 * s, 5 * s); } ctx.fillStyle = 'rgb(80,110,70)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 6 * s, p[1] - (34 + (3 - Math.abs(i - 3)) * 10) * s, 5 * s, 16 * s, (i - 3) * .3, 0, TAU); ctx.fill(); } });
  put(PF.TV.z, () => { sombraContacto(PF.TV.x - 50, PF.TV.x + 50, PF.TV.z - 30, PF.TV.z + 30, { r: 14, a: .42 }); ssTele(t, PF.TV.x, PF.TV.z, o.tv ?? 0); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  ssVeil(o.dawnVeil ? '120,110,150' : '60,60,110', o.night ?? .55);
  /* la luna (o el amanecer) que entra por la ventana del fondo, con su polvo: va después del velo de la noche para que se vea */
  { const dw = clamp(o.dawn ?? 0), Wn = PF.WIN; luzVentana(t, { pts: [[Wn.x0, Wn.y0, PF.ZB - 2], [Wn.x1, Wn.y0, PF.ZB - 2], [Wn.x1, Wn.y1, PF.ZB - 2], [Wn.x0, Wn.y1, PF.ZB - 2]], dir: [-.3, .62, -1], a: lerp(.07, .16, dw), dust: 40, col: mixc([170, 186, 255], [255, 186, 140], dw) }); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== CIUDAD REJILLA DE DÍA Y A OSCURAS =========================== */
const SR = { SHELTER: { x: 1400, z: 580 }, DOOR: { x: -300, z: RJ.ZF - 6 } };
function rejillaFSPaint() {
  if (!RJX.far) rejillaPaint();
  SSX.far = Array.from({ length: 5 }, (_, i) => paintTower(700 + i * 60, 3800 + (i % 3) * 900, 700 + i, { lit: .05, c: [70, 76, 88], d: .12 }));
  SSX.farOff = Array.from({ length: 5 }, (_, i) => paintTower(700 + i * 60, 3800 + (i % 3) * 900, 700 + i, { lit: 0, c: [70, 76, 88], d: .12 }));
  SSX.mid = Array.from({ length: 4 }, (_, i) => paintTower(900, 3600 + (i % 2) * 600, 720 + i, { lit: .08, c: [86, 90, 100], d: .14 }));
  SSX.midOff = Array.from({ length: 4 }, (_, i) => paintTower(900, 3600 + (i % 2) * 600, 720 + i, { lit: 0, c: [86, 90, 100], d: .14 }));
  SSX.billSin = paintBillboard(['REJILLA: SIN SORPRESAS', 'Sinergia S.A. · desde siempre']); SSX.billSi = paintBillboard(['SONREÍR SÍ COTIZA', 'firmado: Almagre'], 700, 260);
  SSX.walkD = matConcrete(1200, 300, { seed: 760, c: [150, 152, 156], slab: 100 }); SSX.roadD = matAsphalt(1200, 340, { seed: 761 }); for (const T of [SSX.walkD, SSX.roadD]) texShade(T, [120, 126, 140], .25);
  /* el desgaste: la acera con sus manchas y la mugre al pie de las fachadas; el asfalto con las gotas de aceite en el centro de cada carril y el brillo de las rodadas */
  texDesgaste(SSX.walkD, { seed: 762, ao: [30, 0, 0, 0], aoA: .3, col: [50, 52, 64], manchas: 9, manchaR: 26, manchaCol: [96, 94, 90] });
  { const g = SSX.roadD.g, r = mulberry32(763); g.save(); for (const y of [90, 250]) { g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 46; i++) { const x = r() * 1200, yy = y + (r() - .5) * 26, rr = 2 + r() * 9; g.fillStyle = `rgba(40,40,50,${.12 + r() * .2})`; g.beginPath(); g.ellipse(x, yy, rr * 1.6, rr, 0, 0, TAU); g.fill(); }
      g.globalCompositeOperation = 'source-over'; for (const dy of [-46, 46]) { g.fillStyle = 'rgba(150,154,164,.07)'; g.fillRect(0, y + dy - 9, 1200, 18); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(170,174,184,${.04 + r() * .06})`; g.fillRect(r() * 1200, y + dy + (r() - .5) * 16, 20 + r() * 80, .8); } } } g.restore(); }
  if (!AVE.rj.length) AVE.rj = rejillaRow(61, -4200, 4400, RJ.ZF).map(facadePaint);
}
/* los becarios cruzan todos a la vez y con el mismo paso (el mismo pie, el mismo segundo) */
const SR_WALK = Array.from({ length: 12 }, (_, i) => ({ x0: -2600 + i * 460, z: 680 + (i % 3) * 22, dir: i % 2 ? -1 : 1 }));
function srWalker(N, t, v = 110) { const span = 6000, x = ((N.x0 + N.dir * v * t) % span + span) % span - 3000; if (Math.abs(x - CAM.x) > 2400) return; pxShadow('becario', x, N.z); pxDraw('becario', walk(t, .4), x, 0, N.z, { flip: N.dir < 0 }); }
/* el portal de los módulos (la casa de Fermín en Rejilla): número, timbres y la luz de la entrada */
function srPortal(t, x, z, on = 1) { const a = PJ(x - 80, -240, z), b = PJ(x + 80, 0, z), s = PS(z); ctx.fillStyle = 'rgb(70,74,80)'; ctx.fillRect(a[0] - 10 * s, a[1] - 10 * s, b[0] - a[0] + 20 * s, b[1] - a[1] + 10 * s); ctx.fillStyle = on > .5 ? 'rgb(170,190,210)' : 'rgb(40,44,52)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.strokeStyle = 'rgb(50,54,60)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo((a[0] + b[0]) / 2, a[1]); ctx.lineTo((a[0] + b[0]) / 2, b[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(a[0] + 10 * s, a[1] - 40 * s, b[0] - a[0] - 20 * s, 24 * s); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(4, 18 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MÓDULOS 1–90', (a[0] + b[0]) / 2, a[1] - 28 * s);
  if (on > .02) LGT((a[0] + b[0]) / 2, b[1] - 60 * s, 260 * s, '200,220,255', .35 * on); }
/* un coche gris de día (sin faros ni reflejos: los de 26_ciudad son para la lluvia) */
function srCarDay(C, t) { if (!AVE.cars) AVE.cars = [[78, 82, 92], [104, 108, 116], [58, 62, 70]].map(paintCarRJ); const dir = C.lane ? -1 : 1, z = C.lane ? 1010 : 850, span = 9000, x = ((C.x0 + dir * C.v * t) % span + span) % span - 4500; if (Math.abs(x - CAM.x) > 2600) return;
  const sh = poly3([[x - 230, 0, z - 10], [x + 230, 0, z - 10], [x + 250, 0, z + 50], [x - 210, 0, z + 50]]); if (sh) { ctx.fillStyle = 'rgba(40,44,54,.3)'; ctx.fill(sh); } bill(AVE.cars[C.k], x, 0, z, { sx: dir }); }
/* la pasada de calidad de la calle: lo que está pegado al suelo (bordillos de granito con su sombra en la cuneta, las tapas de alcantarilla)
   se pinta en el acto, después del asfalto; lo que tiene volumen y vida (papeleras, el vapor de las alcantarillas, las palomas de día, los
   papeles que arrastra el aire) va a la lista con srVida */
function srCalle(t, night) { const x0 = CAM.x - 4200, x1 = CAM.x + 4200, Q = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = typeof c === 'string' ? c : cssc(c); ctx.fill(P); } return P; };
  /* la cuneta del bordillo de enfrente (la sombra en el asfalto), su cara y los dos cantos de granito */
  { const P = poly3([[x0, 7.8, RJ.ZR1 - 26], [x1, 7.8, RJ.ZR1 - 26], [x1, 7.8, RJ.ZR1], [x0, 7.8, RJ.ZR1]]); if (P) { const a = PJ(CAM.x, 8, RJ.ZR1), b = PJ(CAM.x, 8, RJ.ZR1 - 26), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(30,30,40,.4)'); g.addColorStop(1, 'rgba(30,30,40,0)'); ctx.fillStyle = g; ctx.fill(P); } }
  Q([[x0, 0, RJ.ZR1], [x1, 0, RJ.ZR1], [x1, 8, RJ.ZR1], [x0, 8, RJ.ZR1]], [118, 120, 124]);
  for (const [za, zb] of [[RJ.ZR1, RJ.ZR1 + 16], [RJ.ZR0 - 16, RJ.ZR0]]) { Q([[x0, -.3, za], [x1, -.3, za], [x1, -.3, zb], [x0, -.3, zb]], [164, 164, 162]); const p = PJ(CAM.x, -.3, za), q = PJ(CAM.x, -.3, zb), s = PS(za);
    ctx.strokeStyle = 'rgba(70,72,78,.5)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); for (let x = Math.ceil(x0 / 100) * 100; x < x1; x += 100) { const a = PJ(x, -.3, za), b = PJ(x, -.3, zb); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
  /* las tapas de alcantarilla del carril de en medio */
  for (let k = Math.floor((CAM.x - 3400) / 1700); k * 1700 < CAM.x + 3400; k++) { const x = k * 1700 + 900, z = 930, ring = (R, n = 18) => poly3(Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [x + Math.cos(a) * R, 7.7, z + Math.sin(a) * R]; }));
    const A = ring(34); if (!A) continue; ctx.fillStyle = 'rgb(58,58,62)'; ctx.fill(A); const B = ring(30); if (B) { ctx.fillStyle = 'rgb(74,74,78)'; ctx.fill(B); ctx.save(); ctx.clip(B); ctx.strokeStyle = 'rgba(40,40,44,.8)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(z)); ctx.beginPath();
      for (let i = -3; i <= 3; i++) { const a = PJ(x + i * 8, 7.6, z - 34), b = PJ(x + i * 8, 7.6, z + 34), c = PJ(x - 34, 7.6, z + i * 8), d = PJ(x + 34, 7.6, z + i * 8); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); } ctx.stroke(); ctx.restore(); ctx.strokeStyle = 'rgba(150,150,156,.35)'; ctx.stroke(B); } } }
function srVida(t, night) {
  /* las papeleras, contra las fachadas de enfrente (en la acera de delante taparían a quien pasa) */
  for (let k = Math.floor((CAM.x - 3000) / 1800); k * 1800 < CAM.x + 3000; k++) { const x = k * 1800 + 520, z = 1252; put(z + 14, () => { if (z - CAM.z < 20) return; sombraContacto(x - 15, x + 15, z - 15, z + 15, { r: 10, a: .4, round: true }); cil3([x, -4, z], [x, -72, z], 14, [86, 90, 98], { shine: .5 }); cil3([x, -72, z], [x, -76, z], 15.5, [64, 66, 72], { shine: .6 }); cil3([x - 6, 0, z], [x - 6, -4, z], 3, [50, 52, 58]); cil3([x + 6, 0, z], [x + 6, -4, z], 3, [50, 52, 58]); }); }
  /* el vapor de algunas alcantarillas (sale de su tapa) */
  for (let k = Math.floor((CAM.x - 3400) / 1700); k * 1700 < CAM.x + 3400; k++) if (((k % 2) + 2) % 2 === 0) { const x = k * 1700 + 900; put(931, () => humoSube(t, x, 4, 930, { n: 7, per: 4.5, h: 170, r: 46, wx: 70, a: night > .5 ? .14 : .2, col: [226, 228, 232], seed: k + 50 })); }
  /* los papeles: unos quietos junto a las fachadas y uno que arrastra el aire, todos en la acera de enfrente (por la de delante se anda) */
  for (let i = 0; i < 14; i++) { const x = Math.floor((CAM.x - 3000) / 6000) * 6000 + hsh(i, 771) * 12000 - 3000, z = 1150 + hsh(i, 772) * 120; if (Math.abs(x - CAM.x) > 3200) continue; put(z, () => { const a = hsh(i, 773) * 3, P = poly3([[x - 12 * Math.cos(a), -.4, z - 8 * Math.sin(a)], [x + 9, -.4, z - 6], [x + 12 * Math.cos(a), -.4, z + 8 * Math.sin(a)], [x - 9, -.4, z + 6]]); if (P) { ctx.fillStyle = i % 4 ? 'rgba(214,214,206,.8)' : 'rgba(190,176,150,.8)'; ctx.fill(P); } }); }
  { const x = ((t * 90) % 7000 + 7000) % 7000 - 3500 + Math.floor(CAM.x / 7000) * 7000, z = 1170 + Math.sin(t * .7) * 20, y = -Math.abs(Math.sin(t * 2.6)) * 18, rot = t * 3.1; if (Math.abs(x - CAM.x) < 2600) put(z, () => { const p = PJ(x, y - 4, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(rot) * .8); ctx.scale(1, .35 + .65 * Math.abs(Math.cos(rot))); ctx.fillStyle = 'rgba(232,232,226,.9)'; ctx.fillRect(-9 * s, -6 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgba(120,120,130,.5)'; for (let l = 0; l < 3; l++) ctx.fillRect(-6 * s, (-3 + l * 3) * s, 11 * s, .8 * s); ctx.restore(); }); }
  /* las palomas grises de la acera de enfrente, picoteando (solo de día) */
  if (night < .5) for (let i = 0; i < 12; i++) { const base = Math.floor(CAM.x / 5000) * 5000, x = base + hsh(i, 781) * 10000 - 5000 + Math.sin(t * .2 + i) * 30, z = 1160 + hsh(i, 782) * 100; if (Math.abs(x - CAM.x) > 3000) continue; put(z, () => srPaloma(t, x, z, i)); }
}
/* una paloma gris (unos 30 cm): cuerpo, cabeza que sube y baja al picotear, el brillo del cuello y las patas */
function srPaloma(t, x, z, i) { if (z - CAM.z < 20) return; const s = PS(z), f = hsh(i, 783) < .5 ? 1 : -1, ph = (t * (1.1 + hsh(i, 784) * .6) + hsh(i, 785)) % 1, peck = ph < .18 ? Math.sin(ph / .18 * PI) : 0, hop = ((t * .23 + hsh(i, 786)) % 1) < .04 ? Math.sin(((t * .23 + hsh(i, 786)) % 1) / .04 * PI) * 6 : 0;
  const p = PJ(x, -hop, z), sh = PJ(x, -.3, z); ctx.fillStyle = 'rgba(30,30,40,.25)'; ctx.beginPath(); ctx.ellipse(sh[0], sh[1], 12 * s, 2.5 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(170,110,110)'; ctx.lineWidth = Math.max(.5 / U, 1 * s); ctx.beginPath(); ctx.moveTo(p[0] - 2 * s, p[1] - 6 * s); ctx.lineTo(p[0] - 2 * s, p[1]); ctx.moveTo(p[0] + 2 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 3 * s, p[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(118,122,132)'; ctx.beginPath(); ctx.ellipse(p[0] - f * 2 * s, p[1] - 11 * s, 12 * s, 6.5 * s, -f * .15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,94,104)'; ctx.beginPath(); ctx.ellipse(p[0] - f * 9 * s, p[1] - 12 * s, 6 * s, 3 * s, -f * .3, 0, TAU); ctx.fill();
  const hx = p[0] + f * (9 + peck * 4) * s, hy = p[1] - (17 - peck * 12) * s; ctx.fillStyle = 'rgb(110,140,130)'; ctx.beginPath(); ctx.ellipse(p[0] + f * 6 * s, p[1] - 14 * s + peck * 4 * s, 4 * s, 4.5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(104,108,120)'; ctx.beginPath(); ctx.arc(hx, hy, 3.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,56,54)'; ctx.fillRect(hx + f * 3 * s - (f < 0 ? 3 * s : 0), hy - .3 * s, 3 * s, 1.4 * s); ctx.fillStyle = 'rgb(220,120,60)'; ctx.fillRect(hx + f * 1 * s - .6 * s, hy - 1.6 * s, 1.2 * s, 1.2 * s); }
/* drawRJ: o.night (0 día gris … 1 noche), o.power (luces de la ciudad 0…1; o.off(i) = apagado de la torre i, para el apagón en cadena),
   o.walkers, o.cars, o.bill2 ('no' | 'si' | 0…1 parpadeo entre los dos), o.items, o.fx */
function drawRJ(t, o = {}) {
  lightsBegin(); T0();
  const night = clamp(o.night ?? 0), pw = clamp(o.power ?? 1), off = o.off || (() => 1 - pw);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, cssc(mixc([150, 156, 168], [16, 20, 32], night))); sk.addColorStop(.6, cssc(mixc([184, 188, 196], [36, 42, 58], night))); sk.addColorStop(1, cssc(mixc([206, 208, 212], [60, 66, 84], night))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H);
  if (night > .5 && pw < .5) { ctx.fillStyle = 'rgba(240,244,255,.9)'; for (let i = 0; i < 70; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * H * .5; ctx.fillRect(x, y, 1.5, 1.5); } ctx.fillStyle = 'rgb(236,240,250)'; ctx.beginPath(); ctx.arc(W * .78, H * .16, H * .035, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(236,240,250,.12)'; ctx.beginPath(); ctx.arc(W * .78, H * .16, H * .08, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  /* torres: lejos (9 km de cuadrícula), en medio y la fila de oficinas de delante */
  for (let k = -4; k <= 4; k++) { const i = (k + 20) % 5, d = clamp(off(k + 4)), S = d > .5 ? SSX.farOff[i] : SSX.far[i]; bill(S, k * 1600 + 300, 0, 9000); if (night > .5 && d < .5 && (t * .8 + k * .37) % 1.6 < .8) { const p = PJ(k * 1600 + 300, S.box[1] - 20, 9000); ctx.fillStyle = 'rgb(255,60,50)'; ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); LGT(p[0], p[1], 40, '255,50,40', .6); } }
  ctx.fillStyle = cssc(mixc([200, 204, 210], [60, 66, 84], night), .45); ctx.fillRect(-SW, -1200, SW * 2, 2400);
  for (let k = -3; k <= 3; k++) { const i = (k + 12) % 4, d = clamp(off(k + 3 + 9)), S = d > .5 ? SSX.midOff[i] : SSX.mid[i]; bill(S, k * 1150, 0, RJ.ZM); }
  { const cur = o.bill1 === 'sin' ? SSX.billSin : RJX.bill; bill(cur, -1500, -1700, RJ.ZM - 100); if (pw > .5) { const p = PJ(-1500, -1860, RJ.ZM - 100); LGT(p[0], p[1], 900 * PS(RJ.ZM), '220,230,255', .35 * (.4 + night * .6)); } }
  ctx.fillStyle = cssc(mixc([200, 204, 210], [60, 66, 84], night), .25); ctx.fillRect(-SW, -1200, SW * 2, 2400);
  { const fo = { night: night > .5 ? 1 : 0, lod: 'auto', tipo: 'oficina', litCol: o.litCol ?? [214, 228, 255], glow: o.glow ?? '200,222,255', npc: ['becario'] }; for (const B of AVE.rj) facadeDraw(B, t, { ...fo, litP: (o.litP ?? .58) * (1 - clamp(off(20 + B.i))) }); facadeSides(AVE.rj, fo); }
  put(RJ.ZF - 30, () => { bill(SSX.billSin, -1900, -1000, RJ.ZF - 30); if (pw > .3) { const p = PJ(-1900, -1130, RJ.ZF - 30); LGT(p[0], p[1], 520 * PS(RJ.ZF), '220,230,255', .4); } });
  if (pw > .3) for (const B of AVE.rj) if (B.i % 3 === 1) put(RJ.ZF - 26, () => rjTicker(t + B.i * 3, B.x + 40, B.x + B.w - 40, -B.GH - 14, RJ.ZF - 26));
  put(RJ.ZF - 30, () => { const b2 = o.bill2 ?? 'no', f = typeof b2 === 'number' ? b2 : b2 === 'si' ? 1 : 0, S = f > .5 ? SSX.billSi : RJX.bill2; bill(S, 600, -1000, RJ.ZF - 30); if (pw > .3 || f > 0) { const p = PJ(600, -1130, RJ.ZF - 30); LGT(p[0], p[1], 520 * PS(RJ.ZF), f > .5 ? '255,200,120' : '220,230,255', .5); } });
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { const a = k * 1200, b = a + 1200; hplane(SSX.walkD, a, b, RJ.ZR1, RJ.ZF, 0); hplane(SSX.roadD, a, b, RJ.ZR0, RJ.ZR1, 8); hplane(SSX.walkD, a, b, 150, RJ.ZR0, 0); }
  /* charcos (o.wet 0…1): reflejan las torres, la luz de las farolas y a quien pase (o.refl) */
  { const WET = clamp(o.wet ?? 0); if (WET > .02) { const mir = () => { for (let k = -3; k <= 3; k++) { const i = (k + 12) % 4, d = clamp(off(k + 3 + 9)); billMirror(d > .5 ? SSX.midOff[i] : SSX.mid[i], k * 1150, RJ.ZM, .12); } }, lamps = [];
      if (pw > .5 && night > .5) for (let k = Math.floor((CAM.x - 3000) / 900); k * 900 < CAM.x + 3000; k++) lamps.push([k * 900 + 360, 410, 520, [220, 230, 255]]);
      for (const [x, z, w] of [[-320, 575, 150], [520, 690, 230], [1100, 570, 170], [1440, 600, 130], [2000, 690, 200], [-1700, 580, 200], [700, 640, 120]]) charcoPx(t, [x, z, w * WET, w * .3 * WET], { sky: [mixc([170, 176, 190], [40, 46, 66], night), mixc([200, 204, 212], [80, 86, 110], night)], mirror: mir, lights: lamps, refl: o.refl, rain: o.rain ?? WET, glint: .25, wet: .45 }); } }
  srCalle(t, night);
  rjCrossing(t, -1300);
  for (let k = Math.floor((CAM.x - 3000) / 900); k * 900 < CAM.x + 3000; k++) put(520, () => { const x = k * 900 + 300; if (pw > .5 && night > .5) { rjCone(x, 520); streetLampRJ(x, 520, t); } else { const top = PJ(x, -420, 520), b = PJ(x, 0, 520), s = PS(520); ctx.strokeStyle = 'rgb(60,64,70)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.lineTo(top[0] + 60 * s, top[1]); ctx.stroke(); ctx.fillStyle = 'rgb(150,156,166)'; ctx.fillRect(top[0] + 40 * s, top[1] - 3 * s, 40 * s, 6 * s); } });
  put(740, () => { if (pw > .5) rjSemaforo(t, -1080, 740); else { const b = PJ(-1080, 0, 740), p = PJ(-1080, -360, 740), s = PS(740); ctx.strokeStyle = 'rgb(54,58,64)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 78 * s); } });
  if (o.cars && pw > .5) for (const C of RJ_CARS) put(C.lane ? 1010 : 850, () => night > .5 ? rjCar(C, t) : srCarDay(C, t));
  put(SR.SHELTER.z + 40, () => bill(RJX.shelter, SR.SHELTER.x, 0, SR.SHELTER.z + 40));
  put(SR.DOOR.z, () => srPortal(t, SR.DOOR.x, SR.DOOR.z, pw));
  srVida(t, night);
  if (o.walkers) for (const N of SR_WALK) put(N.z, () => srWalker(N, t, o.walkV));
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  ssVeil('70,80,130', night * (pw > .5 ? .35 : .7));
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== SINERGIA S.A. · PLANTA 30 =========================== */
/* los fluorescentes del techo (x, z): los mismos en la planta 30 y en la copistería de la 50, horneados en el falso techo */
const OF_FL = [[-500, 0, 500], [200, 480, 760]];
const OF = { X: 900, ZB: 1000, Z0: -200, CEIL: -280, WIN: { y0: -250, y1: -110 }, ROWS: [400, 620, 840], COLS: [-600, -300, 0, 300, 600], DESK: { w: 160, d: 70, top: -56 },
  FERMIN: { x: 0, z: 400 }, CLOCK: { x: 300, y: -200 }, EMP: { x: -520, y: -190 }, CAFE: { x: -830, z: 900 } };
/* la pasada de calidad: Sinergia sigue siendo gris, igual y aburrida; lo que cambia son los materiales (moqueta de losetas, falso techo
   de placas, chapa perforada, cristal con persianas), la luz con origen (fluorescentes con cuerpo que tiemblan, uno que zumba) y el
   desgaste de los que se sientan ahí todos los días (el pasillo, las ruedas de las sillas, el café) */
function oficinaPaint() {
  SSX.ofWall = matPlaster(1800, 280, { seed: 910, c: [196, 198, 200], cracks: 0 });
  { const g = SSX.ofWall.g; g.fillStyle = 'rgba(40,40,50,.2)'; g.fillRect(1431, 190, 60, 14); g.fillStyle = 'rgb(232,230,222)'; g.fillRect(1430, 189, 60, 14); g.fillStyle = 'rgb(90,90,90)'; g.font = '600 4.6px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NO DEJE NADA SOBRE EL CONVECTOR', 1460, 196.5); }   // el aviso, al lado del convector
  texDesgaste(SSX.ofWall, { seed: 913, ao: [24, 20, 30, 30], aoA: .35, col: [50, 54, 70], mugre: 26, mugreA: .3, mugreCol: [110, 108, 104], rozaduras: { y: 196, h: 26, n: 160 }, manchas: 5, manchaR: 40, manchaCol: [130, 128, 120] });
  SSX.ofSide = matPlaster(1200, 280, { seed: 911, c: [180, 182, 186], cracks: 0 });
  texDesgaste(SSX.ofSide, { seed: 914, ao: [24, 20, 30, 30], aoA: .35, col: [50, 54, 70], mugre: 30, mugreA: .32, mugreCol: [110, 108, 104], rozaduras: { y: 200, h: 24, n: 90 }, manchas: 4, manchaR: 40, manchaCol: [130, 128, 120] });
  SSX.ofFloor = ofMoqueta(); SSX.ofCeil = ofTecho(); SSX.ofFald = ofFaldon(); SSX.ofConv = ofConvector();
}
/* la sombra que echa un saliente (alféizar, balda, mostrador) en la pared de debajo: de y hacia abajo h cm, en la pared z (que mira a la cámara) */
function ofSombraBajo(x0, x1, y, h, z, a = .3) { if (z - CAM.z < 14) return; const P = poly3([[x0, y, z], [x1, y, z], [x1, y + h, z], [x0, y + h, z]]); if (!P) return; const p = PJ(x0, y, z), q = PJ(x0, y + h, z), gr = ctx.createLinearGradient(0, p[1], 0, q[1]);
  gr.addColorStop(0, `rgba(30,28,44,${a})`); gr.addColorStop(1, 'rgba(30,28,44,0)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = gr; ctx.fill(P); ctx.restore(); }
/* la moqueta de losetas de 50 cm (en planta: x −900…900; z 1000 arriba … −200 abajo): cada loseta con el pelo en una dirección (se ponen a
   cuarto de vuelta: un damero de brillos), alguna cambiada más nueva, las juntas, los pasillos gastados, las ruedas de las sillas, las
   manchas de café y, horneada, la luz de los fluorescentes (no se mueven: así no cuesta nada por cuadro) */
function ofMoqueta() {
  const W_ = 1800, H_ = 1200, S = 50, T = tex(W_, H_, .6), g = T.g, r = mulberry32(912), c = [108, 114, 126], X = x => x + 900, Y = z => 1000 - z;
  const fib = [0, 1, 2, 3].map(k => { const n = 32, cv = mk(n, n), q = cv.getContext('2d'), rr = mulberry32(915 + k); q.fillStyle = cssc(shc(c, (k - 1.5) * .015)); q.fillRect(0, 0, n, n);
    for (let i = 0; i < 700; i++) { const x = rr() * n, y = rr() * n, L = 1.2 + rr() * 2.6; q.fillStyle = `rgba(${rr() < .5 ? '235,238,246' : '18,22,34'},${.05 + rr() * .12})`; if (k % 2) q.fillRect(x, y, .8, L); else q.fillRect(x, y, L, .8); } return cv; });
  for (let j = 0; j * S < H_; j++) for (let i = 0; i * S < W_; i++) { const x = i * S, y = j * S; g.drawImage(fib[(i + j) % 2 + (r() < .5 ? 0 : 2)], x, y, S, S);
    g.fillStyle = r() < .04 ? 'rgba(132,142,164,.24)' : `rgba(${r() < .5 ? '255,255,255' : '0,0,10'},${r() * .05})`; g.fillRect(x, y, S, S);
    g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, y, S, .8); g.fillStyle = 'rgba(20,24,36,.3)'; g.fillRect(x, y + S - .9, S, .9); g.fillRect(x + S - .9, y, .9, S); }
  /* los pasillos gastados: el pelo aplastado brilla y los bordes cogen mugre (el de en medio, el de delante y el camino a la cafetera) */
  const gast = (x0, y0, x1, y1, vert) => { const gr = vert ? g.createLinearGradient(x0, 0, x1, 0) : g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, 'rgba(90,80,64,0)'); gr.addColorStop(.18, 'rgba(90,80,64,.1)'); gr.addColorStop(.36, 'rgba(225,228,236,.07)'); gr.addColorStop(.5, 'rgba(225,228,236,.1)'); gr.addColorStop(.64, 'rgba(225,228,236,.07)'); gr.addColorStop(.82, 'rgba(90,80,64,.1)'); gr.addColorStop(1, 'rgba(90,80,64,0)');
    g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let i = 0; i < (x1 - x0) * (y1 - y0) / 400; i++) { g.fillStyle = `rgba(${r() < .6 ? '220,224,232' : '80,72,60'},${.03 + r() * .05})`; g.beginPath(); g.ellipse(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 3 + r() * 9, 2 + r() * 5, 0, 0, TAU); g.fill(); } };
  gast(X(-900), Y(575), X(900), Y(455)); gast(X(-900), Y(350), X(900), Y(230)); gast(X(-800), Y(880), X(-650), Y(500), true);
  /* las manchas de café (más junto a la cafetera) */
  g.save(); g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 18; i++) { const near = i < 7, x = near ? X(-790 + r() * 170) : r() * W_, y = near ? Y(760 + r() * 120) : r() * H_, rr = 3 + r() * 8; g.fillStyle = `rgba(150,120,90,${.3 + r() * .3})`; g.beginPath(); g.ellipse(x, y, rr, rr * (.6 + r() * .4), r() * 3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(110,84,60,.4)'; g.lineWidth = .7; g.stroke(); }
  g.restore();
  /* la luz de los fluorescentes, horneada: un charco frío y alargado bajo cada uno */
  g.save(); g.globalCompositeOperation = 'screen'; for (const z of [200, 480, 760]) for (const x of [-500, 0, 500]) { const cx = X(x), cy = Y(z), rg = g.createRadialGradient(cx, cy, 0, cx, cy, 170); rg.addColorStop(0, 'rgba(196,210,234,.17)'); rg.addColorStop(.6, 'rgba(196,210,234,.06)'); rg.addColorStop(1, 'rgba(196,210,234,0)');
    g.save(); g.translate(cx, cy); g.scale(1.5, 1); g.translate(-cx, -cy); g.fillStyle = rg; g.fillRect(cx - 170, cy - 170, 340, 340); g.restore(); } g.restore();
  texDesgaste(T, { seed: 916, ao: [40, 0, 40, 40], aoA: .4, col: [40, 44, 60] });
  /* la copia sin mesas (el comedor y la copistería pisan la misma moqueta) */
  { const C = tex(W_, H_, .6); C.g.setTransform(1, 0, 0, 1, 0, 0); C.g.drawImage(T.c, 0, 0); C.g.setTransform(.6, 0, 0, .6, 0, 0); SSX.ofFloorC = C; }
  g.save(); g.globalCompositeOperation = 'multiply';
  /* las ruedas de las sillas: detrás de cada mesa, donde se sienta cada uno, un círculo aplastado, más oscuro, con las rodadas */
  for (const z of OF.ROWS) for (const x of OF.COLS) { const cx = X(x - 30), cy = Y(z + 52), rg = g.createRadialGradient(cx, cy, 4, cx, cy, 34); rg.addColorStop(0, 'rgba(70,72,84,.28)'); rg.addColorStop(.7, 'rgba(70,72,84,.18)'); rg.addColorStop(1, 'rgba(70,72,84,0)'); g.fillStyle = rg; g.fillRect(cx - 34, cy - 34, 68, 68);
    g.strokeStyle = 'rgba(40,42,54,.14)'; g.lineWidth = .8; for (let k = 0; k < 7; k++) { const a = r() * TAU, L = 10 + r() * 18; g.beginPath(); g.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 4); g.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L * .7); g.stroke(); } }
  /* la sombra de las mesas y de las mamparas, horneada (las que alguna escena quita, las de la fila de atrás con x ≤ 300, la llevan en vivo) */
  for (const z of OF.ROWS) for (const x of OF.COLS) { if (!ofSombraHorneada(x, z)) continue; const x0 = X(x - 77), y0 = Y(z + 32); for (let k = 0; k < 6; k++) { const e = 16 - k * 3; g.fillStyle = 'rgba(40,40,58,.075)'; g.fillRect(x0 - e, y0 - e * .7, 154 + 2 * e, 64 + 1.4 * e); }
    if (z > 600 && z < 800 && x < OF.COLS[OF.COLS.length - 1]) for (let k = 0; k < 4; k++) { const e = 8 - k * 2; g.fillStyle = 'rgba(40,40,58,.07)'; g.fillRect(X(x + 150) - 3 - e, Y(z + 33) - e * .7, 6 + 2 * e, 66 + 1.4 * e); } }
  g.restore();
  return T;
}
/* ¿la sombra de esta mesa va horneada en la moqueta? (todas menos las de la fila de atrás que la entrevista y el viernes quitan) */
function ofSombraHorneada(x, z) { return !(z > 800 && x <= 300); }
/* el falso techo de placas de 60 cm (fibra mineral con sus poros) en su perfilería blanca; alguna placa con el cerco de una gotera y una mal encajada */
function ofTecho() {
  const W_ = 1800, H_ = 1200, S = 60, T = tex(W_, H_, .45), g = T.g, r = mulberry32(917), c = [206, 208, 210];
  const por = [0, 1, 2].map(k => { const n = 28, cv = mk(n, n), q = cv.getContext('2d'), rr = mulberry32(918 + k); q.fillStyle = cssc(shc(c, (k - 1) * .02)); q.fillRect(0, 0, n, n);
    for (let i = 0; i < 90; i++) { q.fillStyle = `rgba(90,92,100,${.12 + rr() * .2})`; q.fillRect(rr() * n, rr() * n, .7 + rr() * .8, .6 + rr() * .6); }
    for (let i = 0; i < 12; i++) { q.strokeStyle = 'rgba(110,112,120,.12)'; q.lineWidth = .5; const x = rr() * n, y = rr() * n; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + rr() * 6, y + (rr() - .5) * 4, x + rr() * 8, y + (rr() - .5) * 6); q.stroke(); } return cv; });
  g.fillStyle = 'rgb(228,230,232)'; g.fillRect(0, 0, W_, H_);
  for (let y = 0; y < H_; y += S) for (let x = -30; x < W_; x += S) { g.drawImage(por[(r() * 3) | 0], x + 1.2, y + 1.2, S - 2.4, S - 2.4); g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '40,40,50'},${r() * .05})`; g.fillRect(x + 1.2, y + 1.2, S - 2.4, S - 2.4);
    g.fillStyle = 'rgba(60,62,72,.25)'; g.fillRect(x + 1.2, y + 1.2, S - 2.4, .8); }
  for (let i = 0; i < 6; i++) { const x = -30 + ((r() * 30) | 0) * S + S / 2, y = ((r() * 20) | 0) * S + S / 2, rr = 10 + r() * 16, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(176,150,110,.22)'); rg.addColorStop(.8, 'rgba(176,150,110,.16)'); rg.addColorStop(.92, 'rgba(140,110,70,.4)'); rg.addColorStop(1, 'rgba(140,110,70,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  /* los nueve fluorescentes, horneados encendidos (no se mueven; en vivo solo se pinta encima el que parpadea, ofFluor) */
  for (const z of OF_FL[1]) for (const x of OF_FL[0]) { const cx = x + 900, cy = 1000 - z, rg = g.createRadialGradient(cx, cy, 10, cx, cy, 130); rg.addColorStop(0, 'rgba(255,255,255,.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.save(); g.translate(cx, cy); g.scale(1, .5); g.translate(-cx, -cy); g.fillRect(cx - 130, cy - 130, 260, 260); g.restore();
    g.fillStyle = 'rgb(194,196,200)'; g.fillRect(cx - 93, cy - 23, 186, 46); g.fillStyle = 'rgb(206,216,232)'; g.fillRect(cx - 90, cy - 20, 180, 40); g.fillStyle = 'rgb(252,254,255)'; for (const dz of [-9, 9]) g.fillRect(cx - 86, cy + dz - 3.5, 172, 7);
    g.fillStyle = 'rgb(172,180,196)'; for (let i = 1; i < 8; i++) g.fillRect(cx - 90 + i * 22.5 - .8, cy - 20, 1.6, 40); g.fillRect(cx - 90, cy - .8, 180, 1.6); g.fillStyle = 'rgba(60,62,72,.3)'; g.fillRect(cx - 93, cy + 21, 186, 2); }
  /* una placa mal encajada: asoma la oscuridad del plénum por un lado */
  { const x = -30 + 26 * S, y = 3 * S; g.fillStyle = 'rgb(40,42,48)'; g.fillRect(x + 1.2, y + 1.2, S - 2.4, 5); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 1.2, y + 6, S - 2.4, 6); }
  texDesgaste(T, { seed: 919, ao: [40, 0, 40, 40], aoA: .3, col: [60, 62, 80] });
  return T;
}
/* el faldón de las mesas: chapa gris perforada, con su canto de luz y la sombra que le echa el tablero */
function ofFaldon() { const T = tex(150, 48, 1.5), g = T.g; g.fillStyle = 'rgb(122,124,130)'; g.fillRect(0, 0, 150, 48); g.fillStyle = 'rgba(40,42,50,.55)'; for (let y = 6; y < 44; y += 4) for (let x = 6 + (y % 8 ? 2 : 0); x < 146; x += 4) g.fillRect(x, y, 1.3, 1.3);
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 46, 150, 1.2); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, 150, 1.5); const gr = g.createLinearGradient(0, 0, 0, 48); gr.addColorStop(0, 'rgba(0,0,0,.25)'); gr.addColorStop(.35, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 150, 48); return T; }
/* el convector bajo los ventanales: chapa lacada con la rejilla de salida arriba, las juntas de los paneles, las patadas y el polvo */
function ofConvector() { const W_ = 1720, T = tex(W_, 54, .9), g = T.g, r = mulberry32(926); g.fillStyle = 'rgb(168,170,174)'; g.fillRect(0, 0, W_, 54);
  const gr = g.createLinearGradient(0, 0, 0, 54); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(0, 0, W_, 54);
  g.fillStyle = 'rgba(40,42,50,.6)'; for (let x = 6; x < W_ - 6; x += 5) g.fillRect(x, 5, 2.4, 12);
  for (let x = 0; x <= W_; x += 172) { g.fillStyle = 'rgba(40,42,50,.45)'; g.fillRect(x, 0, 1.2, 54); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x + 1.2, 0, .8, 54); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(50,46,44,${.1 + r() * .2})`; g.fillRect(r() * W_, 40 + r() * 13, 4 + r() * 12, .8 + r()); }
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 52.5, W_, 1.5); return T; }
/* un fluorescente empotrado en el falso techo, con cuerpo: el marco, el fondo que se hunde, los dos tubos y la rejilla de lamas; k (0…1) cuánto luce.
   Los de OF_FL ya están horneados encendidos en SSX.ofCeil: esto se pinta encima solo cuando uno baja (parpadea o se apaga) */
function ofFluor(x, z, y, k, w = 90, d = 20) { if (z - CAM.z < 20) return;
  const Q = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } }, yy = y + .4, s = PS(z);
  Q([[x - w - 3, yy, z - d - 3], [x + w + 3, yy, z - d - 3], [x + w + 3, yy, z + d + 3], [x - w - 3, yy, z + d + 3]], [194, 196, 200]);
  Q([[x - w, yy, z - d], [x + w, yy, z - d], [x + w, yy, z + d], [x - w, yy, z + d]], mixc([92, 96, 104], [206, 216, 232], k));
  for (const dz of [-d * .45, d * .45]) Q([[x - w + 4, yy, z + dz - 3.5], [x + w - 4, yy, z + dz - 3.5], [x + w - 4, yy, z + dz + 3.5], [x - w + 4, yy, z + dz + 3.5]], mixc([150, 152, 156], [252, 254, 255], k));
  ctx.strokeStyle = cssc(mixc([118, 122, 130], [172, 180, 196], k)); ctx.lineWidth = Math.max(.6 / U, 1.1 * s); ctx.beginPath();
  for (let i = 1; i < 8; i++) { const xx = x - w + i * w / 4, a = PJ(xx, yy, z - d), b = PJ(xx, yy, z + d); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  { const a = PJ(x - w, yy, z), b = PJ(x + w, yy, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
/* lo que luce cada fluorescente (i, del 0 al 8): casi siempre entero, con el temblor de la red; el de la derecha del centro (i = 5) zumba y parpadea a ratos */
function ofZumbido(t, i) { if (i === 5) { const c = (t + 1.3) % 5.2; if (c < .9) return hsh(Math.floor(t * 18), 41) < .45 ? .3 : .95; } return parpadeo(t, i + 3, 'bombilla'); }
/* la vista por los ventanales: el cielo y las torres a lo lejos (las de 20_rejilla), vistas desde la planta 30; o.blinds: las persianas
   venecianas, cada una bajada a su altura, y el reflejo del cristal */
function ofVista(t, x0, x1, y0, y1, z, o = {}) {
  const a = PJ(x0, y0, z), b = PJ(x1, y1, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
  const night = o.night ?? 0, g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([170, 176, 186], [20, 24, 40], night))); g.addColorStop(1, cssc(mixc([206, 208, 212], [50, 56, 76], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const y0w = CAM.y; CAM.y = y0w - 2800; for (let k = -4; k <= 4; k++) bill(SSX.far[(k + 20) % 5], k * 1600 + 300, 0, 9000); for (let k = -3; k <= 3; k++) bill(SSX.mid[(k + 12) % 4], k * 1150, 0, 4200); CAM.y = y0w;
  /* el aire entre la torre y la ciudad; con o.blinds, el brillo del cristal en bandas diagonales estrechas (un reflejoVidrio a lo ancho del ventanal costaba casi 2 ms) */
  ctx.fillStyle = cssc(mixc([206, 208, 212], [60, 66, 84], night), .35); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  if (o.blinds) { const hh = b[1] - a[1], ww = b[0] - a[0]; ctx.fillStyle = cssc(mixc([255, 255, 255], [150, 170, 220], night), .1); for (const [u, w] of [[.18, .05], [.27, .02], [.63, .04]]) { const xa = a[0] + ww * u; ctx.beginPath(); ctx.moveTo(xa, a[1]); ctx.lineTo(xa + ww * w, a[1]); ctx.lineTo(xa + ww * w - hh * .8, b[1]); ctx.lineTo(xa - hh * .8, b[1]); ctx.closePath(); ctx.fill(); }
    /* las persianas venecianas, cada una bajada a su altura: el ventanal está de frente a la cámara, así que basta con rectángulos en pantalla,
       todos en cuatro rellenos (el paño, las sombras de las lamas cada 4 cm, la barra de abajo y los cordones). Una capa pintada y escalada
       con drawImage costaba 1,7 ms por cuadro; esto, unas décimas */
    const sl = mixc([200, 202, 206], [96, 100, 112], night), s = PS(z - 1), gap = 4 * s * U >= 2.5, P0 = new Path2D(), P1 = new Path2D(), P2 = new Path2D(), P3 = new Path2D();
    for (let i = 0, x = x0; x < x1 - 1; x += 200, i++) { const hb = hsh(i, 925) < .2 ? 0 : (.15 + hsh(i, 926) * .55) * (y1 - y0); if (hb < 1) continue;
      const p = PJ(x + 3, y0, z - 1), q = PJ(x + 197, y0 + hb, z - 1); P0.rect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
      for (let yy = y0 + 2.4; yy < y0 + hb; yy += gap ? 4 : 12) { const r = PJ(x + 3, yy, z - 1); P1.rect(p[0], r[1], q[0] - p[0], Math.max(.5 / U, .7 * s)); }
      P2.rect(p[0] - 1 * s, q[1], q[0] - p[0] + 2 * s, 3 * s); const c0 = PJ(x + 180, y0, z - 1); P3.rect(c0[0], c0[1], Math.max(.5 / U, .8 * s), q[1] - c0[1] + 30 * s); }
    ctx.fillStyle = cssc(sl, .9); ctx.fill(P0); ctx.fillStyle = cssc(shc(sl, -.32)); ctx.fill(P1); ctx.fillStyle = cssc(shc(sl, -.15)); ctx.fill(P2); ctx.fillStyle = cssc(shc(sl, -.3)); ctx.fill(P3); }
  ctx.restore();
  /* los montantes del ventanal */
  const s = PS(z); ctx.fillStyle = 'rgb(150,154,160)'; for (let x = x0; x <= x1 + 1; x += 200) { const p = PJ(x, y0, z), q = PJ(x, y1, z); ctx.fillRect(p[0] - 4 * s, p[1], 8 * s, q[1] - p[1]); } const p = PJ(x0, y1, z), q = PJ(x1, y1, z); ctx.fillRect(p[0], p[1] - 4 * s, q[0] - p[0], 8 * s);
}
/* una mesa de oficina con su monitor gris, la bandeja y el teclado (o.screen: el monitor encendido; o.noMon: la de Fermín, despejada):
   tablero de laminado con el canto oscuro y el brillo de los fluorescentes, patas de panel, faldón de chapa perforada y su sombra en la moqueta */
function ofMesa(x, z, o = {}) { const D = OF.DESK, s = PS(z), x0 = x - D.w / 2, x1 = x + D.w / 2, z0 = z - D.d / 2, z1 = z + D.d / 2, h = hsh(x * .013 + 3, z * .011), near = D.w * s > SW * .09;   /* near: la mesa ocupa bastante pantalla (los detalles pequeños solo entonces) */
  if (ofFuera(x0 - 20, x1 + 20, z0, z1 + 30)) return;
  if (!ofSombraHorneada(x, z)) sombraContacto(x0 + 3, x1 - 3, z0 + 3, z1 - 3, { r: 18, a: .4, n: near ? 3 : 2 });
  for (const lx of [x0 + 2, x1 - 5]) box3({ x0: lx, x1: lx + 3, y0: D.top, y1: 0, z0: z0 + 3, z1: z1 - 3 }, near ? { front: [100, 102, 108], left: [124, 126, 132], right: [92, 94, 100] } : { left: [124, 126, 132], right: [92, 94, 100] });
  box3({ x0: x0 + 5, x1: x1 - 5, y0: D.top, y1: -8, z0: z0 + 2, z1: z0 + 5 }, { front: SSX.ofFald || [126, 128, 134] });
  box3({ x0, x1, y0: D.top - 3, y1: D.top, z0, z1 }, { front: [98, 102, 110], top: [176, 178, 182], left: [120, 122, 128], right: [120, 122, 128] });
  if (near && CAM.y < D.top - 3) { const P = poly3([[x0, D.top - 3.05, z0], [x1, D.top - 3.05, z0], [x1, D.top - 3.05, z1], [x0, D.top - 3.05, z1]]); if (P) { const a = PJ(x, D.top - 3, z0), b = PJ(x, D.top - 3, z1), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.55, 'rgba(236,242,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,.04)'); ctx.fillStyle = gr; ctx.fill(P); } }
  if (o.noMon) return box3({ x0: x - 22, x1: x + 22, y0: D.top - 2, y1: D.top, z0: z - 18, z1: z - 4 }, { top: [100, 102, 108], front: [80, 82, 88] });
  const T_ = D.top - 3, mx = x + 40;
  /* la bandeja de entrada con su montón de folios, y en algunas mesas la taza o el teléfono */
  box3({ x0: x - 74, x1: x - 42, y0: T_ - 7, y1: T_, z0: z + 2, z1: z + 26 }, near ? { front: [86, 88, 94], top: [236, 236, 230], left: [70, 72, 78], right: [70, 72, 78] } : { front: [86, 88, 94], top: [236, 236, 230] });
  if (!near) {} else if (h < .5) { const c = PJ(x - 30, T_, z + 8), r = 3.6 * s; ctx.fillStyle = 'rgb(214,214,210)'; ctx.fillRect(c[0] - r, c[1] - 8 * s, 2 * r, 8 * s); ctx.fillStyle = 'rgb(90,70,56)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 8 * s, r, r * .35, 0, 0, TAU); ctx.fill(); }
  else box3({ x0: x - 40, x1: x - 20, y0: T_ - 6, y1: T_, z0: z + 6, z1: z + 20 }, { front: [70, 72, 78], top: [96, 98, 104], left: [56, 58, 62], right: [56, 58, 62] });
  /* el monitor: la joroba de tubo detrás, la caja, el cristal con su brillo y el pie */
  if (near) box3({ x0: mx - 16, x1: mx + 16, y0: T_ - 32, y1: T_ - 8, z0: z + 16, z1: z + 30 }, { top: [80, 82, 88], left: [58, 60, 64], right: [58, 60, 64] });
  box3({ x0: mx - 24, x1: mx + 24, y0: D.top - 36, y1: D.top - 6, z0: z + 10, z1: z + 16 }, { front: [70, 72, 78], top: [90, 92, 98], left: [60, 62, 66], right: [60, 62, 66] });
  { const a = PJ(mx - 21, D.top - 33, z + 9.5), b = PJ(mx + 21, D.top - 9, z + 9.5), w = b[0] - a[0], hh = b[1] - a[1];
    if (o.screen) { ctx.fillStyle = 'rgb(150,170,190)'; ctx.fillRect(a[0], a[1], w, hh); ctx.fillStyle = 'rgba(80,90,110,.6)'; for (let k = 0; k < 5; k++) ctx.fillRect(a[0] + 3 * s, a[1] + (3 + k * 4) * s, w * (.4 + hsh(k, x) * .5), 1.4 * s); }
    else { ctx.fillStyle = 'rgb(36,40,46)'; ctx.fillRect(a[0], a[1], w, hh); }
    if (near) { const gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(.25, 'rgba(255,255,255,0)'); gr.addColorStop(.35, 'rgba(255,255,255,.22)'); gr.addColorStop(.42, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], w, hh); }
    ctx.strokeStyle = 'rgba(30,32,36,.7)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.strokeRect(a[0], a[1], w, hh); }
  box3({ x0: mx - 5, x1: mx + 5, y0: D.top - 6, y1: D.top, z0: z + 12, z1: z + 16 }, { front: [70, 72, 78] });
  if (near) box3({ x0: mx - 12, x1: mx + 12, y0: T_ - 1, y1: T_, z0: z + 6, z1: z + 20 }, { front: [60, 62, 66], top: [80, 82, 88] });
  box3({ x0: x - 22, x1: x + 22, y0: D.top - 2, y1: D.top, z0: z - 18, z1: z - 4 }, { top: [100, 102, 108], front: [80, 82, 88] });
  if (near) box3({ x0: x + 30, x1: x + 36, y0: T_ - 2, y1: T_, z0: z - 16, z1: z - 8 }, { top: [96, 98, 104], front: [70, 72, 78] }); }
/* ¿la caja x0…x1 × z0…z1 queda entera fuera del cuadro (por los lados) o detrás de la cámara? (para no dibujar lo que no se ve) */
function ofFuera(x0, x1, z0, z1) { if (z1 - CAM.z < 14) return true; const zn = Math.max(z0, CAM.z + 14), a = Math.min(PJ(x0, 0, zn)[0], PJ(x0, 0, z1)[0]), b = Math.max(PJ(x1, 0, zn)[0], PJ(x1, 0, z1)[0]), m = SW / 2 + 40; return b < -m || a > m; }
/* la mampara de tela entre dos mesas de las filas de atrás (las de delante no llevan: taparían el pasillo): bastidor de aluminio y tela gris azulada */
function ofMampara(x, z) { const z0 = z - 33, z1 = z + 33; if (ofFuera(x - 10, x + 10, z0, z1)) return;
  if (z > 800) sombraContacto(x - 3, x + 3, z0, z1, { r: 8, a: .3, n: 2 });
  for (const zz of [z0 + 4, z1 - 8]) box3({ x0: x - 6, x1: x + 6, y0: -6, y1: 0, z0: zz, z1: zz + 4 }, { front: [120, 124, 130], top: [150, 154, 160], left: [110, 114, 120], right: [110, 114, 120] });
  box3({ x0: x - 2, x1: x + 2, y0: -104, y1: -6, z0, z1 }, { front: [168, 172, 180], top: [186, 190, 196], left: [112, 118, 132], right: [100, 106, 120] });
  const P = CAM.x < x ? [[x - 2.05, -100, z0 + 2], [x - 2.05, -100, z1 - 2], [x - 2.05, -10, z1 - 2], [x - 2.05, -10, z0 + 2]] : [[x + 2.05, -100, z0 + 2], [x + 2.05, -100, z1 - 2], [x + 2.05, -10, z1 - 2], [x + 2.05, -10, z0 + 2]], Q = poly3(P);
  if (Q) { const a = PJ(x, -100, z), b = PJ(x, -10, z), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,24,40,.22)'); ctx.fillStyle = gr; ctx.fill(Q); ctx.strokeStyle = 'rgba(150,154,162,.9)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(z)); ctx.stroke(Q); } }
/* un becario de espaldas (comedor): la caja vista por detrás, con la cinta y la diadema */
function ofEspalda(x, y, z) { const c = silCanvas('becario', {}, 'rgb(176,134,84)'), cell = pxCell('becario', z), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, {}); const s = PS(z), p = PJ(x - 3, -y - 50, z), q = PJ(x - 3, -y - 6, z); ctx.fillStyle = 'rgba(228,210,160,.9)'; ctx.fillRect(p[0] - 1.5 * s, p[1], 3 * s, q[1] - p[1]); ctx.fillStyle = 'rgba(150,110,66,.9)'; ctx.fillRect(p[0] - 18 * s, p[1] + 14 * s, 36 * s, 2 * s);
  const st = PJ(x, -y, z); ctx.fillStyle = 'rgb(110,112,118)'; ctx.fillRect(st[0] - 1.5 * s, st[1], 3 * s, y * s); ctx.fillRect(st[0] - 10 * s, st[1], 20 * s, 2.5 * s); }
/* el reloj de pared (h = hora decimal) */
function ofReloj(x, y, z, h) { const p = PJ(x, y, z), s = PS(z), R = 26 * s; ctx.fillStyle = 'rgba(40,42,56,.22)'; ctx.beginPath(); ctx.arc(p[0] + 2.5 * s, p[1] + 3.5 * s, R * 1.04, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(240,240,236)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,62,68)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke();
  const gl = ctx.createLinearGradient(p[0] - R, p[1] - R, p[0] + R, p[1] + R); gl.addColorStop(.2, 'rgba(255,255,255,0)'); gl.addColorStop(.32, 'rgba(255,255,255,.35)'); gl.addColorStop(.42, 'rgba(255,255,255,0)');
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.fillStyle = 'rgb(60,62,68)'; ctx.fillRect(p[0] + Math.cos(a) * R * .82 - .8 * s, p[1] + Math.sin(a) * R * .82 - .8 * s, 1.6 * s, 1.6 * s); }
  const hand = (a, L, w) => { ctx.lineWidth = Math.max(1, w * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(a) * L * R, p[1] - Math.cos(a) * L * R); ctx.stroke(); }; ctx.strokeStyle = 'rgb(40,40,46)'; hand((h % 12) / 12 * TAU, .5, 3); hand((h % 1) * TAU, .78, 2);
  ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(p[0], p[1], R * .92, 0, TAU); ctx.fill(); }
/* el cuadro del empleado del mes: k = 0 vacío («próximamente») … 1 con la foto de Fermín y la estrella */
function ofEmpleado(x, y, z, k) { const a = PJ(x - 46, y - 34, z), b = PJ(x + 46, y + 34, z), s = PS(z); ctx.fillStyle = 'rgba(40,42,56,.22)'; ctx.fillRect(a[0] - 1 * s, a[1] + 1 * s, b[0] - a[0] + 12 * s, b[1] - a[1] + 10 * s);
  ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, b[0] - a[0] + 8 * s, b[1] - a[1] + 8 * s); ctx.fillStyle = 'rgba(255,240,190,.35)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, b[0] - a[0] + 8 * s, 1.4 * s); ctx.fillStyle = 'rgb(236,234,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EMPLEADO DEL MES', (a[0] + b[0]) / 2, a[1] + 8 * s);
  if (k > .5) { const c = elencoCanvas('fermin', { happy: true }), cell = Math.max(1, Math.round(1.4 * s * U)), q = toPx(PJ(x, y + 26, z)); pxBlit(c, q[0], q[1], cell, {}); ctx.fillStyle = 'rgb(250,200,60)'; const st = PJ(x + 34, y - 18, z); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 4 : 9) * s, an = i / 10 * TAU - PI / 2; ctx.lineTo(st[0] + Math.cos(an) * r, st[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = 'rgb(150,148,144)'; ctx.font = `600 ${Math.max(3, 6 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('próximamente', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4 * s); } }
/* la cafetera: un solo botón («CAFÉ») y un chorro gris si o.pour; con su sombra, la bandeja de goteo, la torre de vasos y la papelera al lado */
function ofCafetera(t, x, z, pour = 0) { sombraContacto(x - 40, x + 40, z - 30, z + 30, { r: 16, a: .45 }); sombraContacto(x + 52, x + 72, z - 18, z + 2, { r: 8, a: .35, round: true });
  box3({ x0: x - 40, x1: x + 40, y0: -170, y1: 0, z0: z - 30, z1: z + 30 }, { front: [80, 84, 92], top: [100, 104, 112], right: [66, 70, 76] }); const s = PS(z - 30), a = PJ(x - 30, -160, z - 31), b = PJ(x + 30, -130, z - 31);
  { const p = PJ(x - 40, -170, z - 30.5), q = PJ(x + 40, 0, z - 30.5), gr = ctx.createLinearGradient(p[0], 0, q[0], 0); gr.addColorStop(0, 'rgba(255,255,255,.1)'); gr.addColorStop(.15, 'rgba(255,255,255,0)'); gr.addColorStop(.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); ctx.fillStyle = gr; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.fillStyle = 'rgba(30,30,34,.35)'; ctx.fillRect(p[0], q[1] - 10 * s, q[0] - p[0], 10 * s); }
  ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAFÉ', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  const bt = PJ(x, -110, z - 31); ctx.fillStyle = 'rgb(200,60,60)'; ctx.beginPath(); ctx.arc(bt[0], bt[1], 6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,220,.5)'; ctx.beginPath(); ctx.arc(bt[0] - 2 * s, bt[1] - 2 * s, 2 * s, 0, TAU); ctx.fill();
  { const c = PJ(x + 26, -112, z - 31); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(c[0] - 1.5 * s, c[1] - 6 * s, 3 * s, 12 * s); }
  const n = PJ(x, -84, z - 31); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(n[0] - 8 * s, n[1] - 6 * s, 16 * s, 8 * s);
  box3({ x0: x - 18, x1: x + 18, y0: -62, y1: -58, z0: z - 40, z1: z - 30 }, { front: [56, 58, 64], top: [120, 122, 128] });
  ssCafe(x, 50, z - 32); if (pour > .02) { const q = PJ(x, -60, z - 32); ctx.fillStyle = `rgba(150,140,130,${pour})`; ctx.fillRect(q[0] - 1.4 * s, n[1] + 2 * s, 2.8 * s, q[1] - n[1] - 2 * s); }
  cil3([x - 30, -170, z - 12], [x - 30, -196, z - 12], 4.4, [232, 232, 228], { shine: .4 });
  cil3([x + 62, 0, z - 8], [x + 62, -34, z - 8], 11, [96, 100, 108], { shine: .5 }); }
/* drawOficina: o.comedor (la sala del comedor en vez de las mesas), o.hour (reloj), o.emp (cuadro 0…1), o.screens, o.night, o.power, o.pour, o.skip, o.items, o.fx0, o.fx */
function drawOficina(t, o = {}) {
  lightsBegin(); T0();
  const X = OF.X, ZB = OF.ZB, Z0 = OF.Z0, Wn = OF.WIN, pw = (o.power ?? 1) > .5, zc = Math.max(Z0, CAM.z + 20);
  hplane(SSX.ofCeil, -X, X, Z0, ZB, OF.CEIL); hplane(o.comedor ? SSX.ofFloorC || SSX.ofFloor : SSX.ofFloor, -X, X, Z0, ZB, 0);
  { const us = (zc - Z0) / (ZB - Z0); vplane(SSX.ofSide, [-X, zc], [-X, ZB], OF.CEIL, 0, { u0: us }); vplane(SSX.ofSide, [X, ZB], [X, zc], OF.CEIL, 0, { u1: 1 - us }); }
  vplane(SSX.ofWall, [-X, ZB], [X, ZB], OF.CEIL, Wn.y0, { v1: 1 - Wn.y0 / OF.CEIL }); vplane(SSX.ofWall, [-X, ZB], [X, ZB], Wn.y1, 0, { v0: 1 - Wn.y1 / OF.CEIL });
  ofVista(t, -X + 40, X - 40, Wn.y0, Wn.y1, ZB, { night: o.night ?? 0, blinds: true });
  { const a = PJ(-X, Wn.y0, ZB), b = PJ(-X + 40, Wn.y1, ZB), c = PJ(X - 40, Wn.y0, ZB), d = PJ(X, Wn.y1, ZB); ctx.fillStyle = 'rgb(186,188,192)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]); }
  /* la perfilería del techo contra las paredes, el alféizar, el convector y la sombra de los rincones */
  cornisa3D([-X, ZB], [X, ZB], OF.CEIL, { h: 3, d: 2, sh: 10, col: [204, 206, 210] }); cornisa3D([-X, zc], [-X, ZB], OF.CEIL, { h: 3, d: 2, sh: 0, col: [196, 198, 202] }); cornisa3D([X, ZB], [X, zc], OF.CEIL, { h: 3, d: 2, sh: 0, col: [196, 198, 202] });
  box3({ x0: -X + 40, x1: X - 40, y0: -112, y1: -108, z0: ZB - 14, z1: ZB }, { front: [168, 170, 176], top: [214, 216, 220] }); ofSombraBajo(-X + 40, X - 40, -108, 16, ZB - .6, .3);
  box3({ x0: -X + 40, x1: X - 40, y0: -54, y1: 0, z0: ZB - 22, z1: ZB }, { front: SSX.ofConv || [168, 170, 174], top: [150, 152, 156], left: [140, 142, 148], right: [140, 142, 148] });
  rinconSombra([-X + 40, ZB - 22], [X - 40, ZB - 22], { h: 0, d: 30, a: .3 }); { const zs = Math.max(Z0, CAM.z + 120); zocalo3D([-X, zs], [-X, ZB], { h: 6, col: [98, 102, 110], sombra: false }); zocalo3D([X, ZB], [X, zs], { h: 6, col: [98, 102, 110], sombra: false }); }
  { const pW = (x, pts, c) => { const P = poly3(pts.map(([y, z]) => [x, y, z])); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } return P; }, xl = -X + .6, xr = X - .6;
    /* en la pared de la izquierda, el tablón de corcho con las circulares de la empresa (todas iguales) */
    pW(xl, [[-196, 96], [-196, 330], [-106, 330], [-106, 96]], [150, 122, 92]); pW(xl + .1, [[-192, 100], [-192, 326], [-110, 326], [-110, 100]], [176, 146, 110]);
    const big = 96 - CAM.z > 20 && Math.abs(PJ(xl, -150, 96)[0] - PJ(xl, -150, 330)[0]) > 50;
    if (big) for (let i = 0; i < 6; i++) { const z = 112 + i * 36 + hsh(i, 3) * 6, y = -184 + (i % 2) * 34 + hsh(i, 4) * 6; pW(xl + .2, [[y, z], [y, z + 26], [y + 34, z + 26], [y + 34, z]], i === 3 ? [214, 206, 180] : [232, 232, 226]);
      for (let l = 0; l < 4; l++) pW(xl + .3, [[y + 8 + l * 6, z + 4], [y + 8 + l * 6, z + 22], [y + 9.4 + l * 6, z + 22], [y + 9.4 + l * 6, z + 4]], [150, 150, 150]); pW(xl + .3, [[y + 1, z + 12], [y + 1, z + 15], [y + 4, z + 15], [y + 4, z + 12]], [180, 60, 60]); }
    /* en la de la derecha, la puerta de emergencia con su barra y el rótulo verde, y el extintor */
    pW(xr, [[-218, 96], [-218, 214], [0, 214], [0, 96]], [120, 124, 132]); pW(xr - .1, [[-210, 102], [-210, 208], [0, 208], [0, 102]], [158, 162, 168]); pW(xr - .2, [[-104, 108], [-104, 202], [-96, 202], [-96, 108]], [96, 100, 108]);
    pW(xr - .2, [[-240, 128], [-240, 182], [-224, 182], [-224, 128]], [40, 140, 80]);
    if (300 - CAM.z > 20) { cil3([X - 10, -40, 300], [X - 10, -96, 300], 7, [150, 54, 48], { shine: .6 }); cil3([X - 10, -96, 300], [X - 10, -104, 300], 3, [50, 50, 54]); } }
  /* los fluorescentes, con cuerpo, cada uno con su temblor */
  const FL = []; { let i = 0; for (const z of OF_FL[1]) for (const x of OF_FL[0]) { const k = pw ? ofZumbido(t, i) : 0; if (k < .85) ofFluor(x, z, OF.CEIL, k); FL.push([x, z, k]); i++; } }
  /* el reloj, el cuadro del empleado del mes, el rótulo de la empresa */
  ofReloj(OF.CLOCK.x, OF.CLOCK.y, ZB - 1, o.hour ?? 9);
  ofEmpleado(OF.EMP.x, OF.EMP.y, ZB - 1, o.emp ?? 0);
  { const p = PJ(0, -265, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(80,82,88)'; ctx.font = `${Math.max(4, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.comedor ? 'COMEDOR · 13:00–13:12' : 'SINERGIA S.A. · PLANTA 30 · DEPARTAMENTO DE SELLOS', p[0], p[1]);
  }
  if (!o.comedor) {
    for (const z of OF.ROWS) for (const x of OF.COLS) { if (o.skip && o.skip(x, z)) continue; put(z - OF.DESK.d / 2, () => ofMesa(x, z, { screen: (o.screens ?? 1) > .5, noMon: x === OF.FERMIN.x && z === OF.FERMIN.z }));
      if (z > 600 && x < OF.COLS[OF.COLS.length - 1] && !(o.skip && o.skip(x + 300, z))) put(z - 34, () => ofMampara(x + 150, z)); }
    put(OF.CAFE.z - 30, () => ofCafetera(t, OF.CAFE.x, OF.CAFE.z, o.pour ?? 0));
  } else {
    /* la mesa larga contra el ventanal: todos comen mirando a la pared */
    put(950, () => { sombraContacto(-760, 760, 872, 948, { r: 14, a: .38 });
      for (const x of [-740, -250, 250, 740]) for (const z of [878, 942]) box3({ x0: x - 2.5, x1: x + 2.5, y0: -60, y1: 0, z0: z - 2.5, z1: z + 2.5 }, { front: [118, 122, 130], left: [100, 104, 110], right: [100, 104, 110] });
      box3({ x0: -760, x1: 760, y0: -64, y1: -60, z0: 870, z1: 950 }, { front: [104, 108, 116], top: [186, 188, 192] });
      if (CAM.y < -64) { const P = poly3([[-760, -64.05, 870], [760, -64.05, 870], [760, -64.05, 950], [-760, -64.05, 950]]); if (P) { const a = PJ(0, -64, 870), b = PJ(0, -64, 950), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.6, 'rgba(236,242,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,.03)'); ctx.fillStyle = gr; ctx.fill(P); } }
      for (let i = 0; i < 9; i++) { const x = -640 + i * 160, a = PJ(x - 22, -64, 890), b = PJ(x + 22, -64, 890), s = PS(890); ctx.fillStyle = 'rgb(140,144,150)'; ctx.fillRect(a[0], a[1] - 3 * s, b[0] - a[0], 3 * s); ctx.fillStyle = 'rgba(60,62,70,.5)'; ctx.fillRect(a[0], a[1] - .8 * s, b[0] - a[0], .8 * s); const q = PJ(x, -66, 890); ctx.fillStyle = 'rgb(170,166,156)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 9 * s, 3 * s, 0, 0, TAU); ctx.fill(); } });
  }
  if (o.items) o.items(put, t);
  flush();
  /* el sol de la mañana que entra por la cristalera del fondo, con su polvo (de día y con la luz encendida o no) */
  { const k = 1 - clamp(o.night ?? 0); if (k > .05) luzVentana(t, { pts: [[-OF.X + 40, OF.WIN.y0, OF.ZB - 2], [OF.X - 40, OF.WIN.y0, OF.ZB - 2], [OF.X - 40, OF.WIN.y1, OF.ZB - 2], [-OF.X + 40, OF.WIN.y1, OF.ZB - 2]], dir: [-.35, .5, -1], a: .09 * k, dust: 70, col: [255, 236, 200] }); }
  if (o.fx0) o.fx0(t);
  ssVeil('80,90,130', o.night ?? 0);
  for (const [x, z, k] of FL) if (k > .02) { const p = PJ(x, OF.CEIL + 40, z); LGT(p[0], p[1], 300 * PS(z), '226,236,255', .07 * k); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL MÓDULO 47-B (PISO CÁPSULA) =========================== */
const CP = { X: 210, ZB: 440, Z0: -120, CEIL: -230, WIN: { x0: -70, x1: 70, y0: -196, y1: -104 }, BED: { x0: 60, x1: 200, z0: 170, z1: 420, top: -34 }, TABLE: { x0: -170, x1: -60, z0: 300, z1: 370, top: -48 }, RADIO: { x: -140, z: 336 } };
/* la pasada de calidad: la cápsula sigue gris y triste (eso cuenta la película); lo que gana son los materiales (paneles prefabricados con
   sus juntas y tornillos, vinilo de losetas, la humedad bajo la ventana, el radiador, la cama de tubo) y la luz con origen. Lo único con
   color sigue siendo lo que Fermín trajo de Almagre: la radio rosa, la manta de cuadros y la postal */
/* un paño de paneles prefabricados (w × h cm): juntas verticales cada pw cm, tornillos arriba y abajo, y su desgaste */
function cpPanelTex(w, h, c, seed, pw) { const T = matPlaster(w, h, { seed, c, cracks: 0 }), g = T.g, r = mulberry32(seed + 7);
  for (let x = pw; x < w; x += pw) { g.fillStyle = 'rgba(60,62,70,.45)'; g.fillRect(x - .8, 0, 1.6, h); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + .8, 0, .8, h); }
  for (let x = pw / 2; x < w; x += pw) for (const y of [8, h - 10]) for (const dx of [-pw / 2 + 6, pw / 2 - 6]) { g.fillStyle = 'rgba(70,72,80,.6)'; g.beginPath(); g.arc(x + dx, y, 1.3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(x + dx - .3, y - .3, .6, 0, TAU); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(40,44,40,${.1 + r() * .25})`; g.beginPath(); g.arc((r() < .5 ? r() * 30 : w - r() * 30), r() * 26, .6 + r() * 1.6, 0, TAU); g.fill(); }   // moho en las esquinas de arriba
  return texDesgaste(T, { seed: seed + 9, ao: [26, 24, 22, 22], aoA: .4, col: [46, 50, 66], mugre: 26, mugreA: .32, mugreCol: [104, 104, 100], rozaduras: { y: h - 46, h: 14, n: 40 }, manchas: 3, manchaR: 30, manchaCol: [120, 120, 112], grano: .12 }); }
function capsulaPaint() {
  const W_ = 420, D_ = 560, Wn = CP.WIN;
  SSX.cpWall = cpPanelTex(W_, 230, [168, 170, 174], 920, 105);
  /* la humedad que baja de las esquinas de la ventana */
  { const g = SSX.cpWall.g, r = mulberry32(927), x0 = Wn.x0 + 210, x1 = Wn.x1 + 210, y = 230 + Wn.y1; g.save(); g.globalCompositeOperation = 'multiply';
    for (const [x, L] of [[x0 + 4, 70], [x1 - 6, 96], [x0 + 40, 40], [x1 - 50, 54]]) { const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(120,116,96,.34)'); gr.addColorStop(1, 'rgba(120,116,96,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x - 8 - r() * 6, y + L * .6, x - 2, y + L); g.lineTo(x + 3, y + L); g.quadraticCurveTo(x + 8 + r() * 6, y + L * .6, x + 5, y); g.fill(); }
    const gr = g.createRadialGradient(210, 230 + Wn.y0 - 10, 4, 210, 230 + Wn.y0 - 10, 60); gr.addColorStop(0, 'rgba(110,108,96,.3)'); gr.addColorStop(1, 'rgba(110,108,96,0)'); g.fillStyle = gr; g.fillRect(150, 0, 120, 60); g.restore(); }
  SSX.cpSide = cpPanelTex(D_, 230, [156, 158, 162], 921, 112);
  /* el suelo de vinilo en losetas de 30 cm: motas, juntas, las marcas de los tacones, el camino gastado y la sombra horneada bajo la cama y la mesa */
  SSX.cpFloor = (() => { const T = tex(W_, D_, 1), g = T.g, r = mulberry32(928), X = x => x + 210, Y = z => 440 - z; g.fillStyle = 'rgb(130,132,136)'; g.fillRect(0, 0, W_, D_);
    for (let y = 0; y < D_; y += 30) for (let x = 0; x < W_; x += 30) { g.fillStyle = cssc(shc([130, 132, 136], (r() - .5) * .07)); g.fillRect(x, y, 30, 30);
      for (let k = 0; k < 26; k++) { g.fillStyle = `rgba(${r() < .5 ? '220,222,226' : '70,72,78'},${.18 + r() * .25})`; g.fillRect(x + r() * 30, y + r() * 30, .6 + r() * 1.2, .5 + r() * .8); }
      g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x, y, 30, .7); g.fillStyle = 'rgba(50,52,60,.4)'; g.fillRect(x, y + 29.3, 30, .7); g.fillRect(x + 29.3, y, .7, 30); }
    g.strokeStyle = 'rgba(30,30,34,.35)'; g.lineWidth = .7; for (let i = 0; i < 26; i++) { const x = 60 + r() * 300, y = 160 + r() * 380; g.beginPath(); g.arc(x, y, 3 + r() * 6, r() * 3, r() * 3 + .8 + r()); g.stroke(); }
    g.save(); g.globalCompositeOperation = 'multiply'; const B = CP.BED, Tb = CP.TABLE;
    for (const [x0, x1, y0, y1, a] of [[X(B.x0) - 6, X(B.x1) + 6, Y(B.z1) - 6, Y(B.z0) + 4, .42], [X(Tb.x0) - 4, X(Tb.x1) + 4, Y(Tb.z1) - 4, Y(Tb.z0) + 4, .2]]) { for (let k = 0; k < 6; k++) { const e = k * 4; g.fillStyle = `rgba(50,52,70,${a / 6})`; g.fillRect(x0 + e, y0 + e * .6, x1 - x0 - 2 * e, y1 - y0 - 1.2 * e); } }
    for (let i = 0; i < 160; i++) { const u = r(), x = lerp(X(-20), X(30), u) + (r() - .5) * 70, y = lerp(Y(-120), Y(300), r()); g.fillStyle = `rgba(${r() < .7 ? '170,172,176' : '90,86,80'},${.04 + r() * .06})`; g.beginPath(); g.ellipse(x, y, 4 + r() * 10, 3 + r() * 6, 0, 0, TAU); g.fill(); }
    g.restore(); return texDesgaste(T, { seed: 929, ao: [34, 0, 30, 30], aoA: .45, col: [40, 42, 60], grano: .1 }); })();
  SSX.cpCeil = matWash(W_, D_, [190, 192, 196], { seed: 922 }); texDesgaste(SSX.cpCeil, { seed: 930, ao: [30, 0, 30, 30], aoA: .4, col: [50, 52, 70], manchas: 2, manchaR: 40, manchaCol: [150, 140, 116] });
  /* el radiador de chapa (aletas verticales) */
  SSX.cpRad = (() => { const T = tex(112, 60, 2), g = T.g; g.fillStyle = 'rgb(176,178,182)'; g.fillRect(0, 0, 112, 60); for (let x = 2; x < 112; x += 4) { const gr = g.createLinearGradient(x, 0, x + 4, 0); gr.addColorStop(0, 'rgba(255,255,255,.25)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(40,42,50,.35)'); g.fillStyle = gr; g.fillRect(x, 3, 4, 54); }
    g.fillStyle = 'rgba(40,42,50,.4)'; g.fillRect(0, 0, 112, 3); g.fillRect(0, 57, 112, 3); g.fillStyle = 'rgba(120,90,60,.35)'; g.fillRect(14, 57, 3, 3); g.fillRect(96, 55, 4, 5); return T; })();
}
/* drawCapsula: o.night (0 tarde gris … 1 noche), o.dark (apagón 0…1: solo queda la luna por la ventana), o.lamp (el panel del techo 0…1),
   o.radio (la radio rosa encendida), o.cake ({lit, smoke}), o.phone (Fermín con el teléfono), o.alarm (el despertador suena), o.clock, o.items, o.fx0, o.fx */
function drawCapsula(t, o = {}) {
  lightsBegin(); T0();
  const X = CP.X, ZB = CP.ZB, Z0 = CP.Z0, Wn = CP.WIN, u = x => (x + X) / (2 * X), night = o.night ?? 1, dark = clamp(o.dark ?? 0), zc = Math.max(Z0, CAM.z + 20), lampK = (o.lamp ?? 0) > .5 ? parpadeo(t, 47, 'fluor') : 0;
  hplane(SSX.cpCeil, -X, X, Z0, ZB, CP.CEIL); hplane(SSX.cpFloor, -X, X, Z0, ZB, 0);
  { const us = (zc - Z0) / (ZB - Z0); vplane(SSX.cpSide, [-X, zc], [-X, ZB], CP.CEIL, 0, { u0: us }); vplane(SSX.cpSide, [X, ZB], [X, zc], CP.CEIL, 0, { u1: 1 - us }); }
  vplane(SSX.cpWall, [-X, ZB], [Wn.x0, ZB], CP.CEIL, 0, { u1: u(Wn.x0) }); vplane(SSX.cpWall, [Wn.x1, ZB], [X, ZB], CP.CEIL, 0, { u0: u(Wn.x1) });
  vplane(SSX.cpWall, [Wn.x0, ZB], [Wn.x1, ZB], CP.CEIL, Wn.y0, { u0: u(Wn.x0), u1: u(Wn.x1), v1: 1 - Wn.y0 / CP.CEIL }); vplane(SSX.cpWall, [Wn.x0, ZB], [Wn.x1, ZB], Wn.y1, 0, { u0: u(Wn.x0), u1: u(Wn.x1), v0: 1 - Wn.y1 / CP.CEIL });
  /* la ventana: las torres (de noche con ventanas encendidas; en el apagón, a oscuras con la luna); el vaho abajo y el reflejo del cristal */
  { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB), s = PS(ZB); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([150, 156, 168], [14, 18, 30], night))); g.addColorStop(1, cssc(mixc([190, 194, 200], [40, 46, 64], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const y0w = CAM.y; CAM.y = y0w - 1600; for (let k = -2; k <= 2; k++) bill(dark > .5 ? SSX.midOff[(k + 8) % 4] : SSX.mid[(k + 8) % 4], k * 900, 0, 4000); CAM.y = y0w;
    if (dark > .5) { ctx.fillStyle = 'rgb(236,240,250)'; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * .72, a[1] + (b[1] - a[1]) * .25, (b[1] - a[1]) * .1, 0, TAU); ctx.fill(); }
    const vh = ctx.createLinearGradient(0, b[1] - 26 * s, 0, b[1]); vh.addColorStop(0, 'rgba(200,206,214,0)'); vh.addColorStop(1, `rgba(200,206,214,${dark > .5 ? .18 : .35})`); ctx.fillStyle = vh; ctx.fillRect(a[0], b[1] - 26 * s, b[0] - a[0], 26 * s);
    ctx.restore();
    reflejoVidrio([[Wn.x0, Wn.y0, ZB], [Wn.x1, Wn.y0, ZB], [Wn.x1, Wn.y1, ZB], [Wn.x0, Wn.y1, ZB]], { sky: dark > .5 ? [90, 100, 140] : mixc([210, 214, 222], [80, 84, 110], night), a: .5, band: .36 });
    ctx.strokeStyle = 'rgb(120,124,130)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgba(220,222,228,.5)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.strokeRect(a[0] - 2.5 * s, a[1] - 2.5 * s, b[0] - a[0] + 5 * s, b[1] - a[1] + 5 * s);
    ctx.fillStyle = 'rgb(120,124,130)'; const m = (a[0] + b[0]) / 2; ctx.fillRect(m - 2 * s, a[1], 4 * s, b[1] - a[1]); ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(m + 3 * s, (a[1] + b[1]) / 2 - 6 * s, 2.4 * s, 12 * s);
    if (dark > .5) { const c = PJ(0, -150, ZB); LGT(c[0], c[1] + 120 * PS(ZB), 420 * PS(ZB), '170,190,240', .35); } }
  /* el alféizar, el radiador bajo la ventana y la sombra de los rincones */
  box3({ x0: Wn.x0 - 10, x1: Wn.x1 + 10, y0: Wn.y1, y1: Wn.y1 + 4, z0: ZB - 9, z1: ZB }, { front: [150, 152, 158], top: [186, 188, 194], left: [130, 132, 138], right: [130, 132, 138] }); ofSombraBajo(Wn.x0 - 10, Wn.x1 + 10, Wn.y1 + 4, 14, ZB - .5, .3);
  for (const x of [-46, 46]) box3({ x0: x - 1.5, x1: x + 1.5, y0: -16, y1: 0, z0: ZB - 8, z1: ZB - 5 }, { front: [120, 122, 128] });
  box3({ x0: -56, x1: 56, y0: -76, y1: -16, z0: ZB - 10, z1: ZB - 4 }, { front: SSX.cpRad || [176, 178, 182], top: [150, 152, 158], left: [140, 142, 148], right: [140, 142, 148] }); ofSombraBajo(-56, 56, -16, 12, ZB - .5, .25);
  rinconSombra([-X, ZB], [X, ZB], { h: 24, d: 26, a: .3 });   /* los de los lados, horneados en los paneles y el vinilo */
  /* el rótulo del módulo, las normas pegadas con celo, la postal de Almagre y el panel del techo */
  { const p = PJ(-150, -200, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgba(40,42,56,.25)'; ctx.fillRect(p[0] - 25 * s, p[1] - 7 * s, 54 * s, 18 * s); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(p[0] - 26 * s, p[1] - 9 * s, 52 * s, 18 * s); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MÓDULO 47-B', p[0], p[1] + s);
    for (const dx of [-23, 23]) { ctx.fillStyle = 'rgb(120,116,104)'; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1], 1 * s, 0, TAU); ctx.fill(); }
    const q = PJ(-150, -150, ZB - 1), w = 34 * s, h = 44 * s; ctx.fillStyle = 'rgba(40,42,56,.18)'; ctx.fillRect(q[0] - w / 2 + 1.5 * s, q[1] - h / 2 + 2 * s, w, h); ctx.fillStyle = 'rgb(232,232,226)'; ctx.fillRect(q[0] - w / 2, q[1] - h / 2, w, h);
    ctx.fillStyle = 'rgba(236,236,210,.55)'; ctx.fillRect(q[0] - w / 2 - 2 * s, q[1] - h / 2 - 1.5 * s, 9 * s, 4 * s); ctx.fillRect(q[0] + w / 2 - 7 * s, q[1] - h / 2 - 1.5 * s, 9 * s, 4 * s);
    ctx.fillStyle = 'rgb(70,70,72)'; ctx.font = `${Math.max(2, 5 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('NORMAS DEL MÓDULO', q[0], q[1] - h / 2 + 6 * s); ctx.font = `600 ${Math.max(2, 2.6 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'left';
    if (2.6 * s * U > 4) ['1. Silencio desde las 22:00.', '2. Nada en las paredes.', '3. Sin visitas.', '4. Sin sorpresas.'].forEach((L, i) => ctx.fillText(L, q[0] - w / 2 + 3 * s, q[1] - h / 2 + (14 + i * 6.5) * s));
    else { ctx.fillStyle = 'rgba(70,70,72,.5)'; for (let i = 0; i < 4; i++) ctx.fillRect(q[0] - w / 2 + 3 * s, q[1] - h / 2 + (13 + i * 6.5) * s, w * (.55 + hsh(i, 7) * .3), 1.2 * s); }
    ctx.textAlign = 'center';
    /* la postal de Almagre, encima de la mesa: lo único de color en la pared */
    const c = PJ(-118, -96, ZB - 1), cw = 22 * s, ch = 15 * s; ctx.fillStyle = 'rgba(40,42,56,.2)'; ctx.fillRect(c[0] - cw / 2 + 1.2 * s, c[1] - ch / 2 + 1.6 * s, cw, ch); ctx.fillStyle = 'rgb(250,240,214)'; ctx.fillRect(c[0] - cw / 2, c[1] - ch / 2, cw, ch);
    const sk = ctx.createLinearGradient(0, c[1] - ch / 2, 0, c[1] + ch / 2); sk.addColorStop(0, 'rgb(150,200,236)'); sk.addColorStop(1, 'rgb(250,214,160)'); ctx.fillStyle = sk; ctx.fillRect(c[0] - cw / 2 + 1.2 * s, c[1] - ch / 2 + 1.2 * s, cw - 2.4 * s, ch - 5 * s);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = ['rgb(214,110,80)', 'rgb(240,200,120)', 'rgb(200,90,90)', 'rgb(250,226,170)', 'rgb(214,110,80)', 'rgb(160,190,120)'][i]; ctx.fillRect(c[0] - cw / 2 + (2 + i * 3.2) * s, c[1] + ch / 2 - (8 + (i % 2) * 2) * s, 2.8 * s, (4 + (i % 2) * 2) * s); }
    ctx.fillStyle = 'rgb(200,70,70)'; ctx.font = `700 ${Math.max(2, 3 * s)}px "Caveat", cursive`; ctx.fillText('Almagre', c[0], c[1] + ch / 2 - 1.6 * s); ctx.fillStyle = 'rgba(236,236,210,.6)'; ctx.fillRect(c[0] - 3 * s, c[1] - ch / 2 - 1.5 * s, 6 * s, 3 * s); }
  { const y = CP.CEIL + .5, Q = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
    Q([[-64, y, 196], [64, y, 196], [64, y, 264], [-64, y, 264]], [176, 178, 184]); Q([[-60, y, 200], [60, y, 200], [60, y, 260], [-60, y, 260]], lampK > .02 ? mixc([170, 174, 182], [246, 250, 255], lampK) : [120, 124, 130]);
    for (const [x, z] of [[-30, 214], [-22, 218], [34, 246]]) { const p = PJ(x, y, z), s = PS(z); ctx.fillStyle = 'rgba(40,40,44,.6)'; ctx.fillRect(p[0] - 1.2 * s, p[1] - .8 * s, 2.4 * s, 1.6 * s); } }
  /* la cama plegable de tubo, con su colchón, la manta gris arrugada, la almohada y la de cuadros de Almagre doblada a los pies */
  put(CP.BED.z1, () => { const B = CP.BED, T_ = B.top; sombraContacto(B.x0, B.x1, B.z0, B.z1, { r: 14, a: .45 });
    for (const [x, z] of [[B.x0 + 3, B.z0 + 3], [B.x1 - 3, B.z0 + 3], [B.x0 + 3, B.z1 - 3], [B.x1 - 3, B.z1 - 3]]) box3({ x0: x - 1.6, x1: x + 1.6, y0: T_ + 10, y1: 0, z0: z - 1.6, z1: z + 1.6 }, { front: [96, 98, 104], left: [80, 82, 88], right: [80, 82, 88] });
    box3({ x0: B.x0, x1: B.x1, y0: T_ + 10, y1: T_ + 15, z0: B.z0, z1: B.z1 }, { front: [104, 106, 112], top: [120, 122, 128], left: [90, 92, 98], right: [90, 92, 98] });
    box3({ x0: B.x0 + 2, x1: B.x1 - 2, y0: T_, y1: T_ + 10, z0: B.z0 + 2, z1: B.z1 - 2 }, { front: [178, 180, 186], top: [176, 178, 184], left: [166, 168, 174] });
    { const s = PS(B.z0), a = PJ(B.x0 + 2, T_ + 5, B.z0 + 1.8), b = PJ(B.x1 - 2, T_ + 5, B.z0 + 1.8); ctx.strokeStyle = 'rgba(120,122,130,.55)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); for (let x = B.x0 + 16; x < B.x1 - 8; x += 18) { const p = PJ(x, T_ + 2, B.z0 + 1.8), q = PJ(x, T_ + 8, B.z0 + 1.8); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
    box3({ x0: B.x0 + 2, x1: B.x1 - 2, y0: T_ - 3, y1: T_, z0: B.z0 + 46, z1: B.z1 - 56 }, { front: [128, 130, 136], top: [150, 152, 158], left: [118, 120, 126] });
    if (CAM.y < T_ - 3) { ctx.strokeStyle = 'rgba(90,92,100,.45)'; ctx.lineWidth = Math.max(.6 / U, 1 * PS(300)); ctx.beginPath(); for (let i = 0; i < 6; i++) { const x0 = B.x0 + 12 + hsh(i, 61) * 90, z0 = B.z0 + 60 + hsh(i, 62) * 140, p = PJ(x0, T_ - 3.1, z0), q = PJ(x0 + 14 + hsh(i, 63) * 20, T_ - 3.1, z0 + 20 + hsh(i, 64) * 30); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + q[0]) / 2 + 3, (p[1] + q[1]) / 2 - 2, q[0], q[1]); } ctx.stroke(); }
    box3({ x0: B.x0 + 4, x1: B.x1 - 4, y0: T_ - 10, y1: T_, z0: B.z1 - 50, z1: B.z1 - 6 }, { front: [210, 212, 216], top: [226, 228, 232], left: [190, 192, 196] });
    box3({ x0: B.x0 + 8, x1: B.x1 - 8, y0: T_ - 6, y1: T_, z0: B.z0 + 10, z1: B.z0 + 50 }, { front: [150, 40, 46], top: [170, 54, 60], left: [120, 30, 36] });
    { const s = PS(B.z0 + 10), a = PJ(B.x0 + 8, T_ - 6, B.z0 + 9.8), b = PJ(B.x1 - 8, T_, B.z0 + 9.8); ctx.fillStyle = 'rgba(30,40,70,.45)'; for (let k = 0; k < 7; k++) ctx.fillRect(a[0] + (k + .3) * (b[0] - a[0]) / 7, a[1], 2.2 * s, b[1] - a[1]); ctx.fillStyle = 'rgba(250,226,170,.5)'; ctx.fillRect(a[0], a[1] + (b[1] - a[1]) * .45, b[0] - a[0], 1 * s);
      if (CAM.y < T_ - 6) { const P = poly3([[B.x0 + 8, T_ - 6.1, B.z0 + 10], [B.x1 - 8, T_ - 6.1, B.z0 + 10], [B.x1 - 8, T_ - 6.1, B.z0 + 50], [B.x0 + 8, T_ - 6.1, B.z0 + 50]]); if (P) { ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(30,40,70,.4)'; ctx.lineWidth = 2.2 * s; ctx.beginPath(); for (let k = 1; k < 7; k++) { const p = PJ(B.x0 + 8 + k * (B.x1 - B.x0 - 16) / 7, T_ - 6.1, B.z0 + 10), q = PJ(B.x0 + 8 + k * (B.x1 - B.x0 - 16) / 7, T_ - 6.1, B.z0 + 50); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } for (let k = 1; k < 4; k++) { const p = PJ(B.x0 + 8, T_ - 6.1, B.z0 + 10 + k * 10), q = PJ(B.x1 - 8, T_ - 6.1, B.z0 + 10 + k * 10); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); } } } });
  /* la mesita plegable con la radio rosa (lo único de color) y el despertador */
  put(CP.TABLE.z0, () => { const T = CP.TABLE; sombraContacto(T.x0 + 4, T.x1 - 4, T.z0 + 4, T.z1 - 4, { r: 10, a: .3 });
    for (const [x, z] of [[T.x0 + 5, T.z0 + 5], [T.x1 - 5, T.z0 + 5], [T.x0 + 5, T.z1 - 5], [T.x1 - 5, T.z1 - 5]]) box3({ x0: x - 1.2, x1: x + 1.2, y0: T.top, y1: 0, z0: z - 1.2, z1: z + 1.2 }, { front: [110, 112, 118], left: [96, 98, 104], right: [96, 98, 104] });
    box3({ x0: T.x0, x1: T.x1, y0: T.top - 3, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [124, 126, 132], top: [174, 176, 180], right: [130, 132, 136], left: [130, 132, 136] });
    radioPx(t, CP.RADIO.x, -T.top, CP.RADIO.z, !!o.radio); if (o.radio) { const p = PJ(CP.RADIO.x, T.top - 20, CP.RADIO.z); LGT(p[0], p[1], 120 * PS(CP.RADIO.z), '255,150,200', .45); }
    const c = PJ(-90, T.top, 330), s = PS(330), ring = o.alarm ? Math.sin(t * 60) * 1.5 * s : 0; ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(c[0] - 8 * s + ring, c[1] - 12 * s, 16 * s, 12 * s); ctx.fillStyle = 'rgb(20,30,24)'; ctx.fillRect(c[0] - 6 * s + ring, c[1] - 10 * s, 12 * s, 7 * s); ctx.fillStyle = dark > .5 ? 'rgb(40,60,50)' : 'rgb(120,255,150)'; ctx.font = `700 ${Math.max(3, 5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dark > .5 ? '--:--' : (o.clock || '21:00'), c[0] + ring, c[1] - 6.4 * s);
    if (o.cake) ssMagdalena(t, -116, -T.top, 318, o.cake); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  ssVeil(dark > .5 ? '30,34,60' : '70,74,110', Math.max(night * ((o.lamp ?? 0) > .5 ? .18 : .5), dark * .8));
  if (lampK > .02) { const p = PJ(0, CP.CEIL + 30, 230); LGT(p[0], p[1] + 60, 360 * PS(230), '226,236,255', .22 * lampK); }
  /* la luz de la ventana: gris de mañana, nada de noche con las torres encendidas y la luna en el apagón (con su polvo) */
  { const k = Math.max((1 - night) * ((o.lamp ?? 0) > .5 ? .6 : 1), dark); if (k > .03) luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [.28, .7, -1], a: (dark > .5 ? .13 : .1) * k, dust: 34, col: dark > .5 ? [176, 196, 255] : [214, 222, 236] }); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
