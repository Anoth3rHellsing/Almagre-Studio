/* =====================================================================
   SALA · EL VESTÍBULO (centro de la mansión, doble altura)
   Planta (cm): x -450…450 · z 0 (fachada, con la puerta y el ventanal en arco) … 1000 (fondo) · techo y = -820
     escalera: tramo 1 x -140…140, z 260…580, de y 0 a -200 (10 peldaños) · rellano z 580…660 ·
               tramo 2 z 660…900, de -200 a -420 (11 peldaños) · galería y = -420 en z 900…1000 con balaustrada
     puertas: biblioteca (pared izquierda, z 180…320) · comedor (derecha, z 180…320) · servicio/sótano (fondo, x -420…-320) ·
              arriba, en la galería: salón de música (x -370…-250) y galería de retratos (x 250…370)
     araña en x 0, z 520 · reloj de pie junto al fondo a la derecha (x 380, z 960) · retrato de Doña Rosaura sobre la galería
   ===================================================================== */
const VES = { x0: -450, x1: 450, zb: 1000, h: 820, gal: -420, gz: 900,
  f1: { z0: 260, z1: 580, y1: -200, n: 10 }, land: { z0: 580, z1: 660 }, f2: { z0: 660, z1: 900, y0: -200, y1: -420, n: 11 }, sw: 140,
  doorL: [180, 320, -270], doorR: [180, 320, -270], doorS: [-420, -320, -215], upL: [-370, -250, -650], upR: [250, 370, -650], clock: { x: 380, z: 966 } };
const VX = {};
function vestPaint() {
  const P = [[38, 64, 54], [74, 108, 88]], wood = [74, 44, 30];
  VX.back = mansionWall(900, 820, { seed: 11, paper: P, wains: 150, wood, frames: [[150, 300, 90, 120], [640, 280, 110, 140]], peel: 4, water: 4 });
  VX.left = mansionWall(1000, 820, { seed: 12, paper: P, wains: 150, wood, frames: [[700, 240, 100, 120]], peel: 3 });
  VX.right = mansionWall(1000, 820, { seed: 13, paper: P, wains: 150, wood, peel: 3, water: 2 });
  VX.ceil = matCoffer(900, 1000, { seed: 14, medallion: [450, 480, 70] });
  VX.floor = matMarble(900, 1000, { seed: 15, d: .7, veins: 40 });
  { const g = VX.floor.g, r = mulberry32(9); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 30; i++) { const x = r() * 900, y = r() * 1000, rr = 60 + r() * 160, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(170,150,120,.35)'); rg.addColorStop(1, 'rgba(170,150,120,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over'; }
  VX.runner = matRug(180, 270, { seed: 16, pal: [[120, 22, 30], [40, 30, 50], [196, 150, 70], [226, 210, 180], [70, 16, 20]] });
  VX.door = sprDoorLeaf(140, 270, [86, 52, 34], 3); VX.doorS = sprDoorLeaf(100, 215, [70, 46, 32], 4); VX.doorU = sprDoorLeaf(120, 230, [86, 52, 34], 5);
  VX.wood = matWood(320, 40, { seed: 17, c: [96, 58, 36], plank: 40 }); VX.tread = matWood(280, 40, { seed: 18, c: [110, 70, 44], plank: 40 });
  VX.slab = matWood(900, 30, { seed: 19, c: [80, 50, 32], plank: 30 });
  VX.chand = sprChandelier(21, 170);
  VX.clock = sprClockCase();
  VX.pRosaura = sprPortrait('rosaura', 150, 210, 31); VX.pEvaristo = sprPortrait('evaristo', 110, 150, 32); VX.pAbuela = sprPortrait('abuela', 100, 140, 33); VX.pCaballo = sprPortrait('caballo', 170, 120, 34); VX.pMar = sprPortrait('mar', 150, 100, 35);
  VX.sSillon = sprSheet('sillon', 2); VX.sSofa = sprSheet('sofa', 3); VX.sEstatua = sprSheet('estatua', 4); VX.sAlto = sprSheet('alto', 5);
  VX.candel = sprCandelabra(3, 6, { burnt: true });
  VX.consola = matWood(140, 80, { seed: 22, c: [70, 42, 28], plank: 80 });
  VX.view = sprNightView(600, 400, 3);
  VX.apl = ulSprAplique(23);
}
const vesStepY1 = i => -(i + 1) * 20;                        // tramo 1: altura de la huella del peldaño i
const vesStepY2 = i => -200 - (i + 1) * 20;                   // tramo 2
/* altura del suelo de la escalera en z (para quien sube o baja) */
function vesFloorY(z, x = 0) { const F1 = VES.f1, F2 = VES.f2; if (Math.abs(x) > VES.sw + 10) return 0;
  if (z < F1.z0) return 0; if (z < F1.z1) return vesStepY1(Math.floor((z - F1.z0) / ((F1.z1 - F1.z0) / F1.n))); if (z < VES.land.z1) return -200; if (z < F2.z1) return vesStepY2(Math.floor((z - F2.z0) / ((F2.z1 - F2.z0) / F2.n))); return VES.gal; }
/* un tramo: peldaños (contrahuella + huella con su alfombra y la varilla de latón) y los costados macizos */
function vesFlight(F, y0, yAt, t) {
  const n = F.n, dz = (F.z1 - F.z0) / n, sw = VES.sw;
  for (let i = n - 1; i >= 0; i--) {
    const z = F.z0 + i * dz, yt = yAt(i), yb = yt + 20;
    put(z + dz * .5, () => {
      vplane(VX.wood, [-sw, z], [sw, z], yt, yb, { n: 1, v0: .2, v1: .7 });
      const R = poly3([[-sw * .62, yt, z - .4], [sw * .62, yt, z - .4], [sw * .62, yb, z - .4], [-sw * .62, yb, z - .4]]); if (R) { ctx.fillStyle = 'rgb(116,24,30)'; ctx.fill(R); }
      if (CAM.y < yt) { hplane(VX.tread, -sw, sw, z, z + dz, yt, { n: 2 }); const C = poly3([[-sw * .62, yt, z + dz], [sw * .62, yt, z + dz], [sw * .62, yt, z], [-sw * .62, yt, z]]); if (C) { ctx.fillStyle = 'rgb(130,30,36)'; ctx.fill(C); ctx.strokeStyle = 'rgba(230,200,120,.35)'; ctx.lineWidth = .6; ctx.stroke(C); } }
      const a = PJ(-sw * .62, yt, z + dz * .15), b = PJ(sw * .62, yt, z + dz * .15); ctx.strokeStyle = 'rgb(206,166,80)'; ctx.lineWidth = Math.max(.8, 1.4 * PS(z)); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
      /* costados macizos del tramo (se ven si la cámara está fuera del ancho de la escalera) */
      for (const [x, vis] of [[-sw, CAM.x < -sw], [sw, CAM.x > sw]]) if (vis) { const P = poly3([[x, yt, z], [x, yt, z + dz], [x, 0, z + dz], [x, 0, z]]); if (P) { ctx.fillStyle = 'rgb(60,38,26)'; ctx.fill(P); } }
    });
  }
}
/* balaustrada de un tramo: pasamanos y balaustres torneados (un solo trazo) */
function vesRail(x, zA, yA, zB, yB, n, h = 92) {
  const P = new Path2D(), L = (p, q) => { const a = PJ(...p), b = PJ(...q); P.moveTo(a[0], a[1]); P.lineTo(b[0], b[1]); };
  for (let k = 0; k <= n; k++) { const u = k / n, z = lerp(zA, zB, u), y = lerp(yA, yB, u); L([x, y, z], [x, y - h + 6, z]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(54,34,24)'; ctx.lineWidth = Math.max(.8, 2.2 * PS((zA + zB) / 2)); ctx.stroke(P);
  const a = PJ(x, yA - h, zA), b = PJ(x, yB - h, zB); ctx.strokeStyle = 'rgb(84,52,34)'; ctx.lineWidth = Math.max(1.2, 6 * PS((zA + zB) / 2)); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,170,.25)'; ctx.lineWidth = Math.max(.5, 1.4 * PS((zA + zB) / 2)); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1); ctx.lineTo(b[0], b[1] - 1); ctx.stroke();
  ctx.restore();
}
/* poste de arranque con su farola de latón (apagada) */
function vesNewel(x, z, t) {
  box3({ x0: x - 12, x1: x + 12, y0: -120, y1: 0, z0: z - 12, z1: z + 12 }, { front: [74, 46, 30], left: [56, 34, 22], right: [56, 34, 22], top: [96, 60, 40] });
  const p = PJ(x, -120, z), s = PS(z); ctx.fillStyle = 'rgb(150,110,50)'; ctx.fillRect(p[0] - 3 * s, p[1] - 40 * s, 6 * s, 40 * s);
  ctx.fillStyle = 'rgba(214,220,226,.55)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 52 * s, 13 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(150,110,50)'; ctx.lineWidth = Math.max(.6, 1.4 * s); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 56 * s, 3.6 * s, 0, TAU); ctx.fill();
}
/* la sala entera. o = {doorL, doorR, doorS, upL, upR (ángulos), chandSwing, time: [h, m], t} */
function drawVestibulo(t, o = {}) {
  const R = VES, u = x => (x - R.x0) / (R.x1 - R.x0);
  /* techo, suelo y el damero de mármol negro (cada baldosa es un polígono: así no hay muaré) */
  hplane(VX.ceil, R.x0, R.x1, 0, R.zb, -R.h);
  hplane(VX.floor, R.x0, R.x1, 0, R.zb, 0);
  { const S = 60; ctx.fillStyle = 'rgb(34,32,36)'; const zc = Math.max(0, Math.floor((CAM.z + 40) / S) * S);
    for (let z = zc; z < R.zb; z += S) for (let x = R.x0; x < R.x1; x += S) if (((x - R.x0) / S + z / S) % 2 === 0) { const P = poly3([[x + 1, 0, z + S - 1], [x + S - 1, 0, z + S - 1], [x + S - 1, 0, z + 1], [x + 1, 0, z + 1]]); if (P) ctx.fill(P); }
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; const P = poly3([[R.x0, 0, R.zb], [R.x1, 0, R.zb], [R.x1, 0, 0], [R.x0, 0, 0]]); if (P) { ctx.fillStyle = 'rgba(200,184,160,.35)'; ctx.fill(P); } ctx.restore(); }
  hplane(VX.runner, -90, 90, 0, R.f1.z0, -.6);
  /* pared del fondo con sus huecos (puerta de servicio abajo, dos puertas en la galería) */
  const B = [R.doorS[0] - R.x0, R.doorS[1] - R.x0, R.doorS[2], 0], UL = [R.upL[0] - R.x0, R.upL[1] - R.x0, R.upL[2], R.gal], UR = [R.upR[0] - R.x0, R.upR[1] - R.x0, R.upR[2], R.gal];
  put(R.zb + 2, () => { wallHoles(VX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, [B, UL, UR]);
    doorZ(VX.doorS, R.doorS[0], R.doorS[1], R.doorS[2], R.zb, o.doorS ?? 0); doorFrameZ(R.doorS[0], R.doorS[1], R.doorS[2], R.zb);
    for (const [D, a] of [[R.upL, o.upL ?? 0], [R.upR, o.upR ?? 0]]) { doorZ(VX.doorU, D[0], D[1], D[2], R.zb, a, { depth: 200, yB: R.gal });
      const F = q => { const P = poly3(q); if (P) { ctx.fillStyle = 'rgb(70,44,30)'; ctx.fill(P); } }; F([[D[0] - 12, D[2] - 14, R.zb - 1], [D[1] + 12, D[2] - 14, R.zb - 1], [D[1] + 12, D[2], R.zb - 1], [D[0] - 12, D[2], R.zb - 1]]); F([[D[0] - 12, D[2], R.zb - 1], [D[0], D[2], R.zb - 1], [D[0], R.gal, R.zb - 1], [D[0] - 12, R.gal, R.zb - 1]]); F([[D[1], D[2], R.zb - 1], [D[1] + 12, D[2], R.zb - 1], [D[1] + 12, R.gal, R.zb - 1], [D[1], R.gal, R.zb - 1]]); }
    bill(VX.pRosaura, 0, -470, R.zb - 3); portraitEyes(VX.pRosaura, 0, -470, R.zb - 3, o.look ? o.look[0] : 0, o.look ? o.look[1] : -60);
  });
  /* paredes laterales con las puertas de la biblioteca y del comedor */
  put(R.zb + 1, () => {
    wallHoles(VX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, [[R.doorL[0], R.doorL[1], R.doorL[2], 0]]); doorX(VX.door, R.x0, R.doorL[0], R.doorL[1], R.doorL[2], o.doorL ?? 0); doorFrameX(R.x0, R.doorL[0], R.doorL[1], R.doorL[2]);
    wallHoles(VX.right, [R.x1, 0], [R.x1, R.zb], -R.h, 0, [[R.doorR[0], R.doorR[1], R.doorR[2], 0]]); doorX(VX.door, R.x1, R.doorR[0], R.doorR[1], R.doorR[2], o.doorR ?? 0); doorFrameX(R.x1, R.doorR[0], R.doorR[1], R.doorR[2]);
  });
  /* cuadros en las paredes laterales (con ojos que siguen a Fermín) */
  const look = o.look || [0, -60, 300], sidePortrait = (S, x, y, z, k) => { put(z + 1.5, () => { ctx.save(); const s = x < 0 ? 1 : -1, P = PJ(x + s * 3, y, z), Q = PJ(x + s * 3, y, z + S.box[2] - S.box[0]);
    /* retrato en una pared lateral: se pega en perspectiva con vplane sobre una textura del sprite */
    if (!S.T) { S.T = { c: S.c }; } vplaneC(S.T, [x + s * 3, z + (x < 0 ? 0 : S.box[2] - S.box[0])], [x + s * 3, z + (x < 0 ? S.box[2] - S.box[0] : 0)], y + S.box[1], y); ctx.restore(); }); };
  sidePortrait(VX.pEvaristo, R.x0, -230, 520); sidePortrait(VX.pCaballo, R.x0, -560, 240); sidePortrait(VX.pAbuela, R.x1, -240, 520); sidePortrait(VX.pMar, R.x1, -560, 260);
  /* galería superior: forjado, canto y balaustrada (con el hueco donde llega la escalera) */
  put(R.gz - 1, () => {
    box3({ x0: R.x0, x1: R.x1, y0: R.gal, y1: R.gal + 32, z0: R.gz, z1: R.zb }, { front: VX.slab, bottom: [52, 34, 24] });
    for (const [xa, xb] of [[R.x0, -R.sw], [R.sw, R.x1]]) { const P = new Path2D(), Lr = (p, q) => { const a = PJ(...p), b = PJ(...q); P.moveTo(a[0], a[1]); P.lineTo(b[0], b[1]); };
      for (let x = xa + 8; x < xb; x += 16) Lr([x, R.gal, R.gz + 6], [x, R.gal - 86, R.gz + 6]); ctx.strokeStyle = 'rgb(56,36,26)'; ctx.lineWidth = Math.max(.8, 2.2 * PS(R.gz)); ctx.stroke(P);
      const a = PJ(xa, R.gal - 90, R.gz + 6), b = PJ(xb, R.gal - 90, R.gz + 6); ctx.strokeStyle = 'rgb(84,52,34)'; ctx.lineWidth = Math.max(1.2, 6 * PS(R.gz)); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
  });
  /* la escalera */
  vesFlight(R.f1, 0, vesStepY1, t); vesFlight(R.f2, -200, vesStepY2, t);
  put(R.land.z0 + 40, () => { const P = poly3([[-R.sw, -200, R.land.z1], [R.sw, -200, R.land.z1], [R.sw, -200, R.land.z0], [-R.sw, -200, R.land.z0]]); if (P && CAM.y < -200) { ctx.fillStyle = 'rgb(118,28,34)'; ctx.fill(P); } });
  put(R.f1.z0 - 20, () => { vesRail(-R.sw - 4, R.f1.z0, 0, R.f1.z1, -200, 10); vesRail(R.sw + 4, R.f1.z0, 0, R.f1.z1, -200, 10); vesNewel(-R.sw - 4, R.f1.z0 - 6, t); vesNewel(R.sw + 4, R.f1.z0 - 6, t); });
  put(R.f2.z0 - 10, () => { vesRail(-R.sw - 4, R.land.z0, -200, R.land.z1, -200, 3); vesRail(R.sw + 4, R.land.z0, -200, R.land.z1, -200, 3); vesRail(-R.sw - 4, R.f2.z0, -200, R.f2.z1, R.gal, 11); vesRail(R.sw + 4, R.f2.z0, -200, R.f2.z1, R.gal, 11); });
  /* reloj de pie bajo la galería (las agujas marcan la hora de la escena) */
  put(R.clock.z, () => { sombraContacto(R.clock.x - 32, R.clock.x + 32, R.clock.z - 14, R.clock.z + 10, { a: .5, r: 12 }); bill(VX.clock, R.clock.x, 0, R.clock.z); const [hh, mm] = o.time || [0, 0]; clockHands(VX.clock, R.clock.x, R.clock.z, hh, mm, t * PI); });
  /* muebles tapados, consola con candelabro, estatua */
  put(420, () => { sombraContacto(-385, -275, 395, 445, { a: .55, r: 18 }); bill(VX.sSillon, -330, 0, 420); }); put(700, () => { sombraContacto(-395, -325, 685, 715, { a: .55, r: 16, round: true }); bill(VX.sEstatua, -360, 0, 700); });
  put(780, () => { sombraContacto(220, 440, 752, 808, { a: .55, r: 20 }); bill(VX.sSofa, 330, 0, 780); });
  put(560, () => { sombraContacto(370, 440, 520, 660, { a: .4, r: 14 }); box3({ x0: 370, x1: 440, y0: -86, y1: -80, z0: 520, z1: 660 }, { front: [80, 50, 32], left: [70, 42, 28], top: [96, 62, 40] }); for (const z of [530, 650]) box3({ x0: 376, x1: 384, y0: -80, y1: 0, z0: z - 4, z1: z + 4 }, { front: [60, 38, 24], left: [50, 30, 20] }); bill(VX.candel, 405, -86, 590); });
  /* la araña: cuelga de su cadena y se mece */
  put(520, () => { const sw = o.chandSwing ?? Math.sin(t * .9) * .02, top = PJ(0, -R.h, 520), hang = -R.h + 220, p = PJ(Math.sin(sw) * 220, hang, 520);
    ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(.8, 1.6 * PS(520)); ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(p[0], p[1] - 40 * PS(520)); ctx.stroke();
    bill(VX.chand, Math.sin(sw) * 220, hang, 520, { rot: sw * 1.2, px: 0, py: -40 }); });
  vesCalidad(t, o);
}
/* la pasada de calidad: apliques con sus velas, telarañas con volumen, y la luna en el aire (haces, polvo y rebote). o.velas (0–1, 1 por
   defecto) enciende los apliques; con o.ext (desde la fachada) solo las llamas */
function vesCalidad(t, o) {
  const R = VES, kv = (o.velas ?? 1) * .8;
  for (const [x, z, sd] of [[R.x0 + 7, 440, 1], [R.x0 + 7, 760, 2], [R.x1 - 7, 440, 3], [R.x1 - 7, 720, 4]]) put(z, () => ulAplique(t, VX.apl, x, -186, z, sd, kv, { ext: o.ext }));
  for (const sx of [-1, 1]) { put(R.zb - 4, () => ulTelarana(t, [sx * R.x1, R.gal + 32, R.zb], [-sx, 0, 0], [0, 1, 0], [0, 0, -1], 64, 7 + sx, { ext: o.ext }));
    put(R.zb - 4, () => ulTelarana(t, [sx * R.x1, -R.h, R.zb], [-sx, 0, 0], [0, 1, 0], [0, 0, -1], 80, 9 + sx, { ext: o.ext })); }
  if (o.ext) return;
  const L = { y: 0, zb: R.f1.z0 + 40, x0: R.x0, x1: R.x1 };
  for (const W_ of VES_WIN) ulHaz(W_, VES_MOON, L, .1); ulRebote([[VES_WIN[0], VES_MOON]], .14, L, 360);
  ulPolvoLuz(t, VES_WIN.map(W_ => [W_, VES_MOON]), { x0: -220, x1: 240, y0: -760, y1: -6, z0: 10, z1: 420 }, { n: 240, seed: 5 });
}
/* receptores para la linterna y la luna */
function vesRecv() { if (VES.recv) return VES.recv; const L = roomRecv(VES, [{ x0: VES.x0, x1: VES.x1, y0: VES.gal, y1: VES.gal + 32, z0: VES.gz, z1: VES.zb }, { x0: -VES.sw, x1: VES.sw, y0: -200, y1: 0, z0: VES.land.z0, z1: VES.land.z1 }]);
  for (const [F, yAt] of [[VES.f1, vesStepY1], [VES.f2, vesStepY2]]) { const dz = (F.z1 - F.z0) / F.n; for (let i = 0; i < F.n; i++) L.push({ t: 'h', y: yAt(i), x0: -VES.sw, x1: VES.sw, z0: F.z0 + i * dz, z1: F.z0 + (i + 1) * dz }, { t: 'vz', z: F.z0 + i * dz, x0: -VES.sw, x1: VES.sw, y0: yAt(i), y1: yAt(i) + 20 }); }
  return VES.recv = L; }
/* la luna entra por el ventanal en arco y por el montante de la puerta (en la fachada, detrás de la cámara) */
const VES_WIN = [{ x0: -150, x1: 150, y0: -760, y1: -440, z: 0, cols: 3, rows: 4 }, { x0: -110, x1: 110, y0: -320, y1: -276, z: 0, cols: 4, rows: 1 }];
const VES_MOON = n3([.12, 1, .4]);
/* donde cae la luna: el suelo delante de la escalera y las huellas del primer tramo */
function vesMoonRecv() { const L = [{ t: 'h', y: 0, x0: VES.x0, x1: VES.x1, z0: 0, z1: VES.f1.z0 }], F = VES.f1, dz = (F.z1 - F.z0) / F.n;
  for (let i = 0; i < F.n; i++) L.push({ t: 'h', y: vesStepY1(i), x0: -VES.sw, x1: VES.sw, z0: F.z0 + i * dz, z1: F.z0 + (i + 1) * dz }, { t: 'vz', z: F.z0 + i * dz, x0: -VES.sw, x1: VES.sw, y0: vesStepY1(i), y1: vesStepY1(i) + 20 });
  return L; }
