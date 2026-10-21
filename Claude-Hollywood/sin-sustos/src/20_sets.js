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
    ctx.fillStyle = 'rgba(150,60,60,.85)'; ctx.fillRect(a[0] - 14 * PS(ZB), a[1] - 8 * PS(ZB), 16 * PS(ZB), b[1] - a[1] + 30 * PS(ZB)); ctx.fillRect(b[0] - 2 * PS(ZB), a[1] - 8 * PS(ZB), 16 * PS(ZB), b[1] - a[1] + 30 * PS(ZB)); }
  /* la puerta con sus tres cerrojos (o.locks: cuántos echados) */
  { const a = PJ(D.x0, -D.h, ZB - 1), b = PJ(D.x1, 0, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(120,76,48)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(80,50,30)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeRect(a[0] + 12 * s, a[1] + 14 * s, b[0] - a[0] - 24 * s, (b[1] - a[1]) * .4); ctx.fillStyle = 'rgb(214,176,96)'; ctx.beginPath(); ctx.arc(b[0] - 14 * s, a[1] + (b[1] - a[1]) * .55, 3 * s, 0, TAU); ctx.fill();
    const L = o.locks ?? 0; for (let i = 0; i < 3; i++) { const y = a[1] + (b[1] - a[1]) * (.3 + i * .1), on = i < L; ctx.fillStyle = 'rgb(170,170,176)'; ctx.fillRect(b[0] - 26 * s, y, 18 * s, 4 * s); ctx.fillStyle = on ? 'rgb(220,220,226)' : 'rgb(120,120,126)'; ctx.fillRect(b[0] - (on ? 14 : 22) * s, y - 1 * s, 14 * s, 6 * s); } }
  /* pósters: un mar en calma y un gato (lo más tranquilo que encontró) */
  { const s = PS(ZB), a = PJ(-150, -210, ZB - 1), b = PJ(-30, -130, ZB - 1); ctx.fillStyle = 'rgb(240,232,214)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(150,200,230)'); g.addColorStop(.6, 'rgb(90,150,190)'); g.addColorStop(1, 'rgb(230,210,160)'); ctx.fillStyle = g; ctx.fillRect(a[0] + 4 * s, a[1] + 4 * s, b[0] - a[0] - 8 * s, b[1] - a[1] - 16 * s);
    ctx.fillStyle = 'rgb(80,70,60)'; ctx.font = `700 ${Math.max(3, 7 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('calma', (a[0] + b[0]) / 2, b[1] - 4 * s); }
  /* la balda con la foto de los amigos */
  put(PF.SHELF.z, () => { const s = PS(PF.SHELF.z); for (const y of PF.SHELF.ys) { const a = PJ(-X + 2, y, PF.SHELF.z - 50), b = PJ(-X + 2, y, PF.SHELF.z + 50), c = PJ(-X + 40, y, PF.SHELF.z + 50); ctx.fillStyle = 'rgb(130,92,62)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(PJ(-X + 40, y, PF.SHELF.z - 50)[0], PJ(-X + 40, y, PF.SHELF.z - 50)[1]); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < 5; i++) { const p = PJ(-X + 14, -170, PF.SHELF.z - 30 + i * 14); ctx.fillStyle = ['rgb(160,60,60)', 'rgb(60,90,140)', 'rgb(200,170,90)', 'rgb(90,120,80)', 'rgb(150,90,130)'][i]; ctx.fillRect(p[0] - 3 * s, p[1] - 22 * s, 6 * s, 22 * s); }
    if (!o.fotoHand) ssFoto(-X + 22, 120, PF.SHELF.z + 20, { down: o.fotoDown }); });
  /* la alfombra, el sofá con la manta, la mesita, la lámpara y la planta */
  { const P = poly3(Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return [Math.cos(a) * 180, -.5, 430 + Math.sin(a) * 90]; })); if (P) { ctx.fillStyle = 'rgb(70,100,120)'; ctx.fill(P); ctx.strokeStyle = 'rgb(200,170,120)'; ctx.lineWidth = Math.max(1, 3 * PS(430)); ctx.stroke(P); } }
  put(PF.SOFA.z1 - 1, () => { const S = PF.SOFA; box3({ x0: S.x0, x1: S.x1, y0: -90, y1: -42, z0: S.z1 - 20, z1: S.z1 }, { front: [130, 70, 60], top: [150, 84, 70] }); box3({ x0: S.x0, x1: S.x1, y0: -42, y1: 0, z0: S.z0, z1: S.z1 }, { front: [120, 62, 54], top: [150, 84, 72], left: [100, 52, 44], right: [100, 52, 44] });
    for (const sx of [-1, 1]) box3({ x0: sx < 0 ? S.x0 - 20 : S.x1, x1: sx < 0 ? S.x0 : S.x1 + 20, y0: -64, y1: 0, z0: S.z0, z1: S.z1 }, { front: [110, 58, 50], top: [140, 76, 64], left: [96, 50, 42], right: [96, 50, 42] });
    if (!o.blanketOn) { const a = PJ(S.x0 + 10, -88, S.z1 - 22), b = PJ(S.x0 + 90, -30, S.z1 - 22); ctx.fillStyle = 'rgb(150,40,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(30,40,70,.5)'; for (let k = 0; k < 6; k++) { ctx.fillRect(a[0] + k * (b[0] - a[0]) / 6, a[1], (b[0] - a[0]) / 18, b[1] - a[1]); ctx.fillRect(a[0], a[1] + k * (b[1] - a[1]) / 6, b[0] - a[0], (b[1] - a[1]) / 18); } } });
  put(PF.TABLE.z1, () => { const T = PF.TABLE; box3({ x0: T.x0, x1: T.x1, y0: T.top - 4, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [150, 100, 60], top: [176, 124, 80] }); for (const x of [T.x0 + 6, T.x1 - 6]) { const a = PJ(x, T.top, T.z0 + 4), b = PJ(x, 0, T.z0 + 4); ctx.strokeStyle = 'rgb(110,70,44)'; ctx.lineWidth = Math.max(1, 3 * PS(T.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  put(PF.LAMP.z, () => { const L = PF.LAMP, p = PJ(L.x, -150, L.z), q = PJ(L.x, 0, L.z), s = PS(L.z); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = (o.lamp ?? 0) > .5 ? 'rgb(255,226,160)' : 'rgb(200,170,120)'; ctx.beginPath(); ctx.moveTo(p[0] - 16 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 16 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 14 * s); ctx.closePath(); ctx.fill();
    if ((o.lamp ?? 0) > .02) LGT(p[0], p[1], 330 * s, '255,206,140', .6 * o.lamp); });
  put(ZB - 30, () => { const p = PJ(X - 50, 0, ZB - 30), s = PS(ZB - 30); ctx.fillStyle = 'rgb(160,90,60)'; ctx.fillRect(p[0] - 14 * s, p[1] - 26 * s, 28 * s, 26 * s); ctx.fillStyle = 'rgb(80,110,70)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 6 * s, p[1] - (34 + (3 - Math.abs(i - 3)) * 10) * s, 5 * s, 16 * s, (i - 3) * .3, 0, TAU); ctx.fill(); } });
  put(PF.TV.z, () => ssTele(t, PF.TV.x, PF.TV.z, o.tv ?? 0));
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
  rjCrossing(t, -1300);
  for (let k = Math.floor((CAM.x - 3000) / 900); k * 900 < CAM.x + 3000; k++) put(520, () => { const x = k * 900 + 300; if (pw > .5 && night > .5) { rjCone(x, 520); streetLampRJ(x, 520, t); } else { const top = PJ(x, -420, 520), b = PJ(x, 0, 520), s = PS(520); ctx.strokeStyle = 'rgb(60,64,70)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.lineTo(top[0] + 60 * s, top[1]); ctx.stroke(); ctx.fillStyle = 'rgb(150,156,166)'; ctx.fillRect(top[0] + 40 * s, top[1] - 3 * s, 40 * s, 6 * s); } });
  put(740, () => { if (pw > .5) rjSemaforo(t, -1080, 740); else { const b = PJ(-1080, 0, 740), p = PJ(-1080, -360, 740), s = PS(740); ctx.strokeStyle = 'rgb(54,58,64)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(p[0] - 14 * s, p[1] - 10 * s, 28 * s, 78 * s); } });
  if (o.cars && pw > .5) for (const C of RJ_CARS) put(C.lane ? 1010 : 850, () => night > .5 ? rjCar(C, t) : srCarDay(C, t));
  put(SR.SHELTER.z + 40, () => bill(RJX.shelter, SR.SHELTER.x, 0, SR.SHELTER.z + 40));
  put(SR.DOOR.z, () => srPortal(t, SR.DOOR.x, SR.DOOR.z, pw));
  if (o.walkers) for (const N of SR_WALK) put(N.z, () => srWalker(N, t, o.walkV));
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  ssVeil('70,80,130', night * (pw > .5 ? .35 : .7));
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== SINERGIA S.A. · PLANTA 30 =========================== */
const OF = { X: 900, ZB: 1000, Z0: -200, CEIL: -280, WIN: { y0: -250, y1: -110 }, ROWS: [400, 620, 840], COLS: [-600, -300, 0, 300, 600], DESK: { w: 160, d: 70, top: -56 },
  FERMIN: { x: 0, z: 400 }, CLOCK: { x: 300, y: -200 }, EMP: { x: -520, y: -190 }, CAFE: { x: -830, z: 900 } };
function oficinaPaint() {
  SSX.ofWall = matPlaster(1800, 280, { seed: 910, c: [196, 198, 200], cracks: 0 }); SSX.ofSide = matPlaster(1200, 280, { seed: 911, c: [180, 182, 186], cracks: 0 });
  SSX.ofFloor = (() => { const T = tex(1800, 1200, .5), g = T.g; g.fillStyle = 'rgb(118,124,134)'; g.fillRect(0, 0, 1800, 1200); for (let y = 0; y < 1200; y += 60) for (let x = 0; x < 1800; x += 60) { g.fillStyle = (x / 60 + y / 60) % 2 ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.05)'; g.fillRect(x, y, 60, 60); } g.strokeStyle = 'rgba(60,64,72,.3)'; g.lineWidth = 1; for (let x = 0; x <= 1800; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1200); g.stroke(); } for (let y = 0; y <= 1200; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1800, y); g.stroke(); } return T; })();
  SSX.ofCeil = (() => { const T = tex(1800, 1200, .4), g = T.g; g.fillStyle = 'rgb(214,216,218)'; g.fillRect(0, 0, 1800, 1200); g.strokeStyle = 'rgba(120,124,130,.45)'; g.lineWidth = 2; for (let x = 0; x <= 1800; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1200); g.stroke(); } for (let y = 0; y <= 1200; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1800, y); g.stroke(); } return T; })();
}
/* la vista por los ventanales: el cielo y las torres a lo lejos (las de 20_rejilla), vistas desde la planta 30 */
function ofVista(t, x0, x1, y0, y1, z, o = {}) {
  const a = PJ(x0, y0, z), b = PJ(x1, y1, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
  const night = o.night ?? 0, g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([170, 176, 186], [20, 24, 40], night))); g.addColorStop(1, cssc(mixc([206, 208, 212], [50, 56, 76], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const y0w = CAM.y; CAM.y = y0w - 2800; for (let k = -4; k <= 4; k++) bill(SSX.far[(k + 20) % 5], k * 1600 + 300, 0, 9000); for (let k = -3; k <= 3; k++) bill(SSX.mid[(k + 12) % 4], k * 1150, 0, 4200); CAM.y = y0w;
  ctx.fillStyle = cssc(mixc([206, 208, 212], [60, 66, 84], night), .35); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore();
  /* los montantes del ventanal */
  const s = PS(z); ctx.fillStyle = 'rgb(150,154,160)'; for (let x = x0; x <= x1 + 1; x += 200) { const p = PJ(x, y0, z), q = PJ(x, y1, z); ctx.fillRect(p[0] - 4 * s, p[1], 8 * s, q[1] - p[1]); } const p = PJ(x0, y1, z), q = PJ(x1, y1, z); ctx.fillRect(p[0], p[1] - 4 * s, q[0] - p[0], 8 * s);
}
/* una mesa de oficina con su monitor gris, la bandeja y el teclado (o.screen: el monitor encendido) */
function ofMesa(x, z, o = {}) { const D = OF.DESK, s = PS(z);
  box3({ x0: x - D.w / 2, x1: x + D.w / 2, y0: D.top - 3, y1: D.top, z0: z - D.d / 2, z1: z + D.d / 2 }, { front: [150, 152, 156], top: [176, 178, 182], left: [130, 132, 136], right: [130, 132, 136] });
  box3({ x0: x - D.w / 2 + 4, x1: x + D.w / 2 - 4, y0: D.top, y1: 0, z0: z - D.d / 2 + 2, z1: z - D.d / 2 + 6 }, { front: [126, 128, 134] });
  if (o.noMon) return box3({ x0: x - 22, x1: x + 22, y0: D.top - 2, y1: D.top, z0: z - 18, z1: z - 4 }, { top: [100, 102, 108], front: [80, 82, 88] });
  const mx = x + 40; box3({ x0: mx - 24, x1: mx + 24, y0: D.top - 36, y1: D.top - 6, z0: z + 10, z1: z + 16 }, { front: [70, 72, 78], top: [90, 92, 98], left: [60, 62, 66], right: [60, 62, 66] });
  { const a = PJ(mx - 21, D.top - 33, z + 9.5), b = PJ(mx + 21, D.top - 9, z + 9.5); if (o.screen) { ctx.fillStyle = 'rgb(150,170,190)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(80,90,110,.6)'; for (let k = 0; k < 5; k++) ctx.fillRect(a[0] + 3 * s, a[1] + (3 + k * 4) * s, (b[0] - a[0]) * (.4 + hsh(k, x) * .5), 1.4 * s); } }
  box3({ x0: mx - 5, x1: mx + 5, y0: D.top - 6, y1: D.top, z0: z + 12, z1: z + 16 }, { front: [70, 72, 78] });
  box3({ x0: x - 22, x1: x + 22, y0: D.top - 2, y1: D.top, z0: z - 18, z1: z - 4 }, { top: [100, 102, 108], front: [80, 82, 88] }); }
/* un becario de espaldas (comedor): la caja vista por detrás, con la cinta y la diadema */
function ofEspalda(x, y, z) { const c = silCanvas('becario', {}, 'rgb(176,134,84)'), cell = pxCell('becario', z), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, {}); const s = PS(z), p = PJ(x - 3, -y - 50, z), q = PJ(x - 3, -y - 6, z); ctx.fillStyle = 'rgba(228,210,160,.9)'; ctx.fillRect(p[0] - 1.5 * s, p[1], 3 * s, q[1] - p[1]); ctx.fillStyle = 'rgba(150,110,66,.9)'; ctx.fillRect(p[0] - 18 * s, p[1] + 14 * s, 36 * s, 2 * s);
  const st = PJ(x, -y, z); ctx.fillStyle = 'rgb(110,112,118)'; ctx.fillRect(st[0] - 1.5 * s, st[1], 3 * s, y * s); ctx.fillRect(st[0] - 10 * s, st[1], 20 * s, 2.5 * s); }
/* el reloj de pared (h = hora decimal) */
function ofReloj(x, y, z, h) { const p = PJ(x, y, z), s = PS(z), R = 26 * s; ctx.fillStyle = 'rgb(240,240,236)'; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,62,68)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke();
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.fillStyle = 'rgb(60,62,68)'; ctx.fillRect(p[0] + Math.cos(a) * R * .82 - .8 * s, p[1] + Math.sin(a) * R * .82 - .8 * s, 1.6 * s, 1.6 * s); }
  const hand = (a, L, w) => { ctx.lineWidth = Math.max(1, w * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(a) * L * R, p[1] - Math.cos(a) * L * R); ctx.stroke(); }; ctx.strokeStyle = 'rgb(40,40,46)'; hand((h % 12) / 12 * TAU, .5, 3); hand((h % 1) * TAU, .78, 2); }
/* el cuadro del empleado del mes: k = 0 vacío («próximamente») … 1 con la foto de Fermín y la estrella */
function ofEmpleado(x, y, z, k) { const a = PJ(x - 46, y - 34, z), b = PJ(x + 46, y + 34, z), s = PS(z); ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, b[0] - a[0] + 8 * s, b[1] - a[1] + 8 * s); ctx.fillStyle = 'rgb(236,234,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EMPLEADO DEL MES', (a[0] + b[0]) / 2, a[1] + 8 * s);
  if (k > .5) { const c = elencoCanvas('fermin', { happy: true }), cell = Math.max(1, Math.round(1.4 * s * U)), q = toPx(PJ(x, y + 26, z)); pxBlit(c, q[0], q[1], cell, {}); ctx.fillStyle = 'rgb(250,200,60)'; const st = PJ(x + 34, y - 18, z); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 4 : 9) * s, an = i / 10 * TAU - PI / 2; ctx.lineTo(st[0] + Math.cos(an) * r, st[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = 'rgb(150,148,144)'; ctx.font = `600 ${Math.max(3, 6 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('próximamente', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4 * s); } }
/* la cafetera: un solo botón («CAFÉ») y un chorro gris si o.pour */
function ofCafetera(t, x, z, pour = 0) { box3({ x0: x - 40, x1: x + 40, y0: -170, y1: 0, z0: z - 30, z1: z + 30 }, { front: [80, 84, 92], top: [100, 104, 112], right: [66, 70, 76] }); const s = PS(z - 30), a = PJ(x - 30, -160, z - 31), b = PJ(x + 30, -130, z - 31);
  ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAFÉ', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  const bt = PJ(x, -110, z - 31); ctx.fillStyle = 'rgb(200,60,60)'; ctx.beginPath(); ctx.arc(bt[0], bt[1], 6 * s, 0, TAU); ctx.fill(); const n = PJ(x, -84, z - 31); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(n[0] - 8 * s, n[1] - 6 * s, 16 * s, 8 * s);
  ssCafe(x, 50, z - 32); if (pour > .02) { const q = PJ(x, -60, z - 32); ctx.fillStyle = `rgba(150,140,130,${pour})`; ctx.fillRect(q[0] - 1.4 * s, n[1] + 2 * s, 2.8 * s, q[1] - n[1] - 2 * s); } }
/* drawOficina: o.comedor (la sala del comedor en vez de las mesas), o.hour (reloj), o.emp (cuadro 0…1), o.screens, o.night, o.items, o.fx */
function drawOficina(t, o = {}) {
  lightsBegin(); T0();
  const X = OF.X, ZB = OF.ZB, Z0 = OF.Z0, Wn = OF.WIN, uB = x => (x + X) / (2 * X);
  hplane(SSX.ofCeil, -X, X, Z0, ZB, OF.CEIL); hplane(SSX.ofFloor, -X, X, Z0, ZB, 0);
  { const zc = Math.max(Z0, CAM.z + 20), us = (zc - Z0) / (ZB - Z0); vplane(SSX.ofSide, [-X, zc], [-X, ZB], OF.CEIL, 0, { u0: us }); vplane(SSX.ofSide, [X, ZB], [X, zc], OF.CEIL, 0, { u1: 1 - us }); }
  vplane(SSX.ofWall, [-X, ZB], [X, ZB], OF.CEIL, Wn.y0, { v1: 1 - Wn.y0 / OF.CEIL }); vplane(SSX.ofWall, [-X, ZB], [X, ZB], Wn.y1, 0, { v0: 1 - Wn.y1 / OF.CEIL });
  ofVista(t, -X + 40, X - 40, Wn.y0, Wn.y1, ZB, { night: o.night ?? 0 });
  { const a = PJ(-X, Wn.y0, ZB), b = PJ(-X + 40, Wn.y1, ZB), c = PJ(X - 40, Wn.y0, ZB), d = PJ(X, Wn.y1, ZB); ctx.fillStyle = 'rgb(186,188,192)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]); }
  /* los fluorescentes del techo (paneles que brillan) */
  for (const z of [200, 480, 760]) for (const x of [-500, 0, 500]) { const P = poly3([[x - 90, OF.CEIL + .5, z - 20], [x + 90, OF.CEIL + .5, z - 20], [x + 90, OF.CEIL + .5, z + 20], [x - 90, OF.CEIL + .5, z + 20]]); if (P) { ctx.fillStyle = (o.power ?? 1) > .5 ? 'rgb(246,250,255)' : 'rgb(130,134,140)'; ctx.fill(P); } }
  /* el reloj, el cuadro del empleado del mes, el rótulo de la empresa */
  ofReloj(OF.CLOCK.x, OF.CLOCK.y, ZB - 1, o.hour ?? 9);
  ofEmpleado(OF.EMP.x, OF.EMP.y, ZB - 1, o.emp ?? 0);
  { const p = PJ(0, -265, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(80,82,88)'; ctx.font = `${Math.max(4, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.comedor ? 'COMEDOR · 13:00–13:12' : 'SINERGIA S.A. · PLANTA 30 · DEPARTAMENTO DE SELLOS', p[0], p[1]); }
  if (!o.comedor) {
    for (const z of OF.ROWS) for (const x of OF.COLS) { if (o.skip && o.skip(x, z)) continue; put(z - OF.DESK.d / 2, () => ofMesa(x, z, { screen: (o.screens ?? 1) > .5, noMon: x === OF.FERMIN.x && z === OF.FERMIN.z })); }
    put(OF.CAFE.z - 30, () => ofCafetera(t, OF.CAFE.x, OF.CAFE.z, o.pour ?? 0));
  } else {
    /* la mesa larga contra el ventanal: todos comen mirando a la pared */
    put(950, () => { box3({ x0: -760, x1: 760, y0: -64, y1: -60, z0: 870, z1: 950 }, { front: [160, 162, 166], top: [186, 188, 192] }); for (const x of [-740, 740]) box3({ x0: x - 4, x1: x + 4, y0: -60, y1: 0, z0: 900, z1: 908 }, { front: [110, 112, 118] });
      for (let i = 0; i < 9; i++) { const x = -640 + i * 160, a = PJ(x - 22, -64, 890), b = PJ(x + 22, -64, 890), s = PS(890); ctx.fillStyle = 'rgb(140,144,150)'; ctx.fillRect(a[0], a[1] - 3 * s, b[0] - a[0], 3 * s); const q = PJ(x, -66, 890); ctx.fillStyle = 'rgb(170,166,156)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 9 * s, 3 * s, 0, 0, TAU); ctx.fill(); } });
  }
  if (o.items) o.items(put, t);
  flush();
  /* el sol de la mañana que entra por la cristalera del fondo, con su polvo (de día y con la luz encendida o no) */
  { const k = 1 - clamp(o.night ?? 0); if (k > .05) luzVentana(t, { pts: [[-OF.X + 40, OF.WIN.y0, OF.ZB - 2], [OF.X - 40, OF.WIN.y0, OF.ZB - 2], [OF.X - 40, OF.WIN.y1, OF.ZB - 2], [-OF.X + 40, OF.WIN.y1, OF.ZB - 2]], dir: [-.35, .5, -1], a: .12 * k, dust: 70, col: [255, 236, 200] }); }
  if (o.fx0) o.fx0(t);
  ssVeil('80,90,130', o.night ?? 0);
  if ((o.power ?? 1) > .5) for (const z of [200, 480, 760]) for (const x of [-500, 0, 500]) { const p = PJ(x, OF.CEIL + 40, z); LGT(p[0], p[1], 300 * PS(z), '226,236,255', .07); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL MÓDULO 47-B (PISO CÁPSULA) =========================== */
const CP = { X: 210, ZB: 440, Z0: -120, CEIL: -230, WIN: { x0: -70, x1: 70, y0: -196, y1: -104 }, BED: { x0: 60, x1: 200, z0: 170, z1: 420, top: -34 }, TABLE: { x0: -170, x1: -60, z0: 300, z1: 370, top: -48 }, RADIO: { x: -140, z: 336 } };
function capsulaPaint() {
  SSX.cpWall = matPlaster(420, 230, { seed: 920, c: [168, 170, 174], cracks: 0 }); SSX.cpSide = matPlaster(560, 230, { seed: 921, c: [156, 158, 162], cracks: 0 });
  SSX.cpFloor = (() => { const T = tex(420, 560, 1), g = T.g; g.fillStyle = 'rgb(130,132,136)'; g.fillRect(0, 0, 420, 560); g.strokeStyle = 'rgba(80,82,88,.4)'; g.lineWidth = 1; for (let x = 0; x <= 420; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 560); g.stroke(); } for (let y = 0; y <= 560; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(420, y); g.stroke(); } return T; })();
  SSX.cpCeil = matWash(420, 560, [190, 192, 196], { seed: 922 });
}
/* drawCapsula: o.night (0 tarde gris … 1 noche), o.dark (apagón 0…1: solo queda la luna por la ventana), o.lamp (el panel del techo 0…1),
   o.radio (la radio rosa encendida), o.cake ({lit, smoke}), o.phone (Fermín con el teléfono), o.alarm (el despertador suena), o.items, o.fx */
function drawCapsula(t, o = {}) {
  lightsBegin(); T0();
  const X = CP.X, ZB = CP.ZB, Z0 = CP.Z0, Wn = CP.WIN, u = x => (x + X) / (2 * X), night = o.night ?? 1, dark = clamp(o.dark ?? 0);
  hplane(SSX.cpCeil, -X, X, Z0, ZB, CP.CEIL); hplane(SSX.cpFloor, -X, X, Z0, ZB, 0);
  { const zc = Math.max(Z0, CAM.z + 20), us = (zc - Z0) / (ZB - Z0); vplane(SSX.cpSide, [-X, zc], [-X, ZB], CP.CEIL, 0, { u0: us }); vplane(SSX.cpSide, [X, ZB], [X, zc], CP.CEIL, 0, { u1: 1 - us }); }
  vplane(SSX.cpWall, [-X, ZB], [Wn.x0, ZB], CP.CEIL, 0, { u1: u(Wn.x0) }); vplane(SSX.cpWall, [Wn.x1, ZB], [X, ZB], CP.CEIL, 0, { u0: u(Wn.x1) });
  vplane(SSX.cpWall, [Wn.x0, ZB], [Wn.x1, ZB], CP.CEIL, Wn.y0, { u0: u(Wn.x0), u1: u(Wn.x1), v1: 1 - Wn.y0 / CP.CEIL }); vplane(SSX.cpWall, [Wn.x0, ZB], [Wn.x1, ZB], Wn.y1, 0, { u0: u(Wn.x0), u1: u(Wn.x1), v0: 1 - Wn.y1 / CP.CEIL });
  /* la ventana: las torres (de noche con ventanas encendidas; en el apagón, a oscuras con la luna) */
  { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([150, 156, 168], [14, 18, 30], night))); g.addColorStop(1, cssc(mixc([190, 194, 200], [40, 46, 64], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const y0w = CAM.y; CAM.y = y0w - 1600; for (let k = -2; k <= 2; k++) bill(dark > .5 ? SSX.midOff[(k + 8) % 4] : SSX.mid[(k + 8) % 4], k * 900, 0, 4000); CAM.y = y0w;
    if (dark > .5) { ctx.fillStyle = 'rgb(236,240,250)'; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * .72, a[1] + (b[1] - a[1]) * .25, (b[1] - a[1]) * .1, 0, TAU); ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = 'rgb(120,124,130)'; ctx.lineWidth = Math.max(1, 5 * PS(ZB)); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    if (dark > .5) { const c = PJ(0, -150, ZB); LGT(c[0], c[1] + 120 * PS(ZB), 420 * PS(ZB), '170,190,240', .35); } }
  /* el rótulo del módulo y el panel del techo */
  { const p = PJ(-150, -200, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(p[0] - 26 * s, p[1] - 9 * s, 52 * s, 18 * s); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MÓDULO 47-B', p[0], p[1] + s); }
  { const P = poly3([[-60, CP.CEIL + .5, 200], [60, CP.CEIL + .5, 200], [60, CP.CEIL + .5, 260], [-60, CP.CEIL + .5, 260]]); if (P) { ctx.fillStyle = (o.lamp ?? 0) > .5 ? 'rgb(246,250,255)' : 'rgb(120,124,130)'; ctx.fill(P); } }
  /* la cama plegable con su manta gris (y la de cuadros de Almagre, doblada a los pies) */
  put(CP.BED.z1, () => { const B = CP.BED; box3({ x0: B.x0, x1: B.x1, y0: B.top, y1: 0, z0: B.z0, z1: B.z1 }, { front: [110, 112, 118], top: [176, 178, 184], left: [96, 98, 104] }); box3({ x0: B.x0 + 4, x1: B.x1 - 4, y0: B.top - 10, y1: B.top, z0: B.z1 - 50, z1: B.z1 - 6 }, { front: [210, 212, 216], top: [226, 228, 232], left: [190, 192, 196] });
    box3({ x0: B.x0 + 8, x1: B.x1 - 8, y0: B.top - 6, y1: B.top, z0: B.z0 + 10, z1: B.z0 + 50 }, { front: [150, 40, 46], top: [170, 54, 60], left: [120, 30, 36] }); });
  /* la mesita plegable con la radio rosa (lo único de color) y el despertador */
  put(CP.TABLE.z0, () => { const T = CP.TABLE; box3({ x0: T.x0, x1: T.x1, y0: T.top - 3, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [150, 152, 156], top: [174, 176, 180], right: [130, 132, 136] }); const a = PJ(T.x0 + 6, T.top, T.z0 + 6), b = PJ(T.x0 + 6, 0, T.z0 + 6); ctx.strokeStyle = 'rgb(110,112,118)'; ctx.lineWidth = Math.max(1, 3 * PS(T.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    radioPx(t, CP.RADIO.x, -T.top, CP.RADIO.z, !!o.radio); if (o.radio) { const p = PJ(CP.RADIO.x, T.top - 20, CP.RADIO.z); LGT(p[0], p[1], 120 * PS(CP.RADIO.z), '255,150,200', .45); }
    const c = PJ(-90, T.top, 330), s = PS(330), ring = o.alarm ? Math.sin(t * 60) * 1.5 * s : 0; ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(c[0] - 8 * s + ring, c[1] - 12 * s, 16 * s, 12 * s); ctx.fillStyle = 'rgb(20,30,24)'; ctx.fillRect(c[0] - 6 * s + ring, c[1] - 10 * s, 12 * s, 7 * s); ctx.fillStyle = dark > .5 ? 'rgb(40,60,50)' : 'rgb(120,255,150)'; ctx.font = `700 ${Math.max(3, 5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dark > .5 ? '--:--' : (o.clock || '21:00'), c[0] + ring, c[1] - 6.4 * s);
    if (o.cake) ssMagdalena(t, -116, -T.top, 318, o.cake); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  ssVeil(dark > .5 ? '30,34,60' : '70,74,110', Math.max(night * ((o.lamp ?? 0) > .5 ? .18 : .5), dark * .8));
  if ((o.lamp ?? 0) > .5) { const p = PJ(0, CP.CEIL + 30, 230); LGT(p[0], p[1] + 60, 360 * PS(230), '226,236,255', .22); }
  /* la luz de la ventana: gris de mañana, nada de noche con las torres encendidas y la luna en el apagón (con su polvo) */
  { const k = Math.max((1 - night) * ((o.lamp ?? 0) > .5 ? .6 : 1), dark); if (k > .03) luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [.28, .7, -1], a: (dark > .5 ? .13 : .1) * k, dust: 34, col: dark > .5 ? [176, 196, 255] : [214, 222, 236] }); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
