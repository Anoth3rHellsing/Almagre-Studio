/* =====================================================================
   DESDE REJILLA CON AMOR · LOS DECORADOS NUEVOS DE LA TORRE DE SINERGIA
   · la sala de la Junta (planta 60, de noche): madera oscura, la mesa larga, tres sillones, la pantalla con la fiesta de Fermín
     y el ventanal sobre Rejilla;
   · el vestíbulo: mármol gris, el mostrador de seguridad, el ARCO ESCÁNER de visitas (con su ranura de copias detrás) y el ascensor;
   · la copistería central (planta 50): filas de copiadoras, palés de folios, el ventanal y el sitio de Madame Dúplex;
   · el tejado al amanecer: la grava, el helipuerto, el pretil, el Gran Escáner sobre su raíl apuntando a Almagre y la consola.
   Todos miran hacia +z con la cámara en z < 0; el suelo está en y 0. Las paredes laterales empiezan delante de la cámara.
   ===================================================================== */
function drSides(T, X, Z0, ZB, CEIL) { const zc = Math.max(Z0, CAM.z + 20), us = (zc - Z0) / (ZB - Z0); vplane(T, [-X, zc], [-X, ZB], CEIL, 0, { u0: us }); vplane(T, [X, ZB], [X, zc], CEIL, 0, { u1: 1 - us }); }
/* el ventanal de la torre: la ciudad de noche (o al amanecer) vista desde arriba; o.refl (0…1): el cristal devuelve un reflejo que sube hacia
   arriba con una banda de brillo en diagonal (en el mismo relleno del aire: sin coste extra) */
function drVentanal(t, x0, x1, y0, y1, z, o = {}) {
  const a = PJ(x0, y0, z), b = PJ(x1, y1, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
  const night = o.night ?? 1, g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([250, 170, 130], [12, 16, 30], night))); g.addColorStop(1, cssc(mixc([255, 214, 170], [40, 46, 66], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const y0w = CAM.y; CAM.y = y0w - (o.up ?? 3400); for (let k = -4; k <= 4; k++) bill(SSX.far[(k + 20) % 5], k * 1600 + 300, 0, 9000); for (let k = -3; k <= 3; k++) bill(SSX.mid[(k + 12) % 4], k * 1150, 0, 4200); CAM.y = y0w;
  { const hz = mixc([255, 214, 180], [30, 36, 60], night), rf = o.refl ?? 0; if (rf > 0) { const sk = mixc([255, 236, 220], [90, 104, 150], night), gr = ctx.createLinearGradient(a[0], a[1], a[0] + (b[1] - a[1]) * .9, b[1]); gr.addColorStop(0, cssc(mixc(hz, sk, .6 * rf), .3 + .2 * rf)); gr.addColorStop(.32, cssc(hz, .3)); gr.addColorStop(.37, cssc(mixc(hz, [255, 255, 255], .4 * rf), .3 + .14 * rf)); gr.addColorStop(.42, cssc(hz, .3)); gr.addColorStop(1, cssc(hz, .28)); ctx.fillStyle = gr; } else ctx.fillStyle = cssc(hz, .3); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } ctx.restore();
  const s = PS(z); ctx.fillStyle = o.frame || 'rgb(40,38,40)'; for (let x = x0; x <= x1 + 1; x += 160) { const p = PJ(x, y0, z), q = PJ(x, y1, z); ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, q[1] - p[1]); } }
/* =========================== LA SALA DE LA JUNTA =========================== */
const JU = { X: 520, ZB: 800, Z0: -200, CEIL: -280, WIN: { x0: -480, x1: 480, y0: -250, y1: -60 }, SCR: { x0: -200, x1: 200, y0: -250, y1: -120 }, TABLE: { x0: -110, x1: 110, z0: 280, z1: 680, top: -52 } };
/* la pasada de calidad (sin tocar el ambiente: noche azul, la pantalla y la ciudad): boiserie de cuarterones sobre la madera, alfombra de
   pelo granate con su cenefa y el camino gastado alrededor de la mesa, techo de casetones con sus focos apagados, molduras y sombras */
function juntaPaint() {
  DRX.juWood = matWood(1040, 280, { seed: 930, c: [70, 44, 34], plank: 70 }); DRX.juSide = matWood(1000, 280, { seed: 931, c: [60, 38, 30], plank: 70 }); juBoiserie(DRX.juWood, 935); juBoiserie(DRX.juSide, 936);
  texShade(DRX.juWood, [40, 30, 50], .35); texShade(DRX.juSide, [40, 30, 50], .4);
  DRX.juFloor = juAlfombra(); DRX.juCeil = juTecho();
}
/* la boiserie: montantes cada 125 cm con su filo de luz, cuarterones con su moldura, la barra del friso a 90 cm, el rodapié oscuro y la oclusión */
function juBoiserie(T, seed) { const g = T.g, w = T.w, h = T.h, yR = h - 90;
  for (let x = 0; x < w; x += 125) { g.fillStyle = 'rgba(20,10,10,.4)'; g.fillRect(x, 0, 2.2, h); g.fillStyle = 'rgba(255,220,180,.1)'; g.fillRect(x + 2.2, 0, 1.2, h);
    for (const [py, ph] of [[yR + 12, 90 - 34], [20, yR - 34]]) { g.strokeStyle = 'rgba(20,10,10,.5)'; g.lineWidth = 1.8; g.strokeRect(x + 14, py, 97, ph); g.strokeStyle = 'rgba(255,220,180,.11)'; g.lineWidth = 1; g.strokeRect(x + 15.8, py + 1.8, 93.4, ph - 3.6);
      const gr = g.createLinearGradient(0, py, 0, py + ph); gr.addColorStop(0, 'rgba(255,220,180,.05)'); gr.addColorStop(1, 'rgba(10,4,4,.12)'); g.fillStyle = gr; g.fillRect(x + 17, py + 3, 91, ph - 6); } }
  g.fillStyle = 'rgba(30,16,12,.55)'; g.fillRect(0, yR - 5, w, 7); g.fillStyle = 'rgba(255,214,170,.16)'; g.fillRect(0, yR - 5, w, 1.4); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, yR + 2, w, 1.5);
  g.fillStyle = 'rgba(16,8,6,.6)'; g.fillRect(0, h - 11, w, 11); g.fillStyle = 'rgba(255,214,170,.12)'; g.fillRect(0, h - 11, w, 1.2);
  return texDesgaste(T, { seed, ao: [26, 14, 30, 30], aoA: .45, col: [20, 14, 30], rozaduras: { y: yR - 14, h: 10, n: 40 } }); }
/* la alfombra de la Junta (en planta: x −520…520; z 800 arriba … −200 abajo): pelo granate, las bandas del cepillado, la cenefa con su
   filete dorado, el camino aplastado alrededor de la mesa y la sombra de la mesa horneada (la mesa no se mueve) */
function juAlfombra() { const W_ = 1040, H_ = 1000, T = tex(W_, H_, .55), g = T.g, r = mulberry32(937), X = x => x + JU.X, Y = z => JU.ZB - z;
  g.fillStyle = 'rgb(70,22,30)'; g.fillRect(0, 0, W_, H_);
  for (let i = 0; i < W_ * H_ / 34; i++) { g.fillStyle = `rgba(${r() < .5 ? '150,64,74' : '20,4,10'},${r() * .12})`; g.fillRect(r() * W_, r() * H_, .8 + r() * 1.5, .7); }
  for (let y = 0; y < H_; y += 40) { g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(0, y, W_, 20); }
  for (const [m, lw, c] of [[46, 16, 'rgba(26,4,10,.45)'], [56, 1.6, 'rgba(206,164,96,.38)'], [34, 1.1, 'rgba(206,164,96,.26)']]) { g.strokeStyle = c; g.lineWidth = lw; g.strokeRect(m, m, W_ - 2 * m, H_ + 400); }
  for (let i = 0; i < 300; i++) { const a = r() * TAU, k = 1 + (r() - .5) * .16; g.fillStyle = `rgba(160,84,96,${.03 + r() * .045})`; g.beginPath(); g.ellipse(X(Math.cos(a) * 210 * k), Y(480 + Math.sin(a) * 280 * k), 10 + r() * 16, 6 + r() * 10, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 90; i++) { const u = r(); g.fillStyle = `rgba(160,84,96,${.03 + r() * .04})`; g.beginPath(); g.ellipse(X((r() - .5) * 140), Y(lerp(-200, 220, u)), 12 + r() * 14, 8 + r() * 8, 0, 0, TAU); g.fill(); }
  g.save(); g.globalCompositeOperation = 'multiply'; const Tb = JU.TABLE; for (let k = 0; k < 7; k++) { const e = k * 6; g.fillStyle = 'rgba(40,14,30,.09)'; g.fillRect(X(Tb.x0) - 14 + e, Y(Tb.z1) - 14 + e, Tb.x1 - Tb.x0 + 28 - 2 * e, Tb.z1 - Tb.z0 + 28 - 2 * e); } g.restore();
  return texDesgaste(T, { seed: 938, ao: [50, 0, 50, 50], aoA: .5, col: [20, 8, 20] }); }
/* el techo de casetones: vigas cada 130 × 125 cm con su filo de luz y un foco empotrado (apagado) en cada casetón */
function juTecho() { const T = matWash(1040, 1000, [40, 34, 36], { seed: 932 }), g = T.g;
  for (let x = 0; x <= 1040; x += 130) { g.fillStyle = 'rgba(10,6,8,.5)'; g.fillRect(x - 6, 0, 12, 1000); g.fillStyle = 'rgba(255,220,190,.09)'; g.fillRect(x - 6, 0, 1.4, 1000); }
  for (let y = 0; y <= 1000; y += 125) { g.fillStyle = 'rgba(10,6,8,.5)'; g.fillRect(0, y - 6, 1040, 12); g.fillStyle = 'rgba(255,220,190,.09)'; g.fillRect(0, y + 4.6, 1040, 1.4); }
  for (let x = 65; x < 1040; x += 130) for (let y = 62; y < 1000; y += 125) { g.fillStyle = 'rgb(22,18,20)'; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); g.fillStyle = 'rgba(190,176,150,.3)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); }
  return texDesgaste(T, { seed: 939, ao: [40, 0, 40, 40], aoA: .5, col: [10, 6, 14] }); }
/* drawJunta: o.screen (función (g, w, h, t) que pinta la pantalla), o.items, o.fx, o.flash (destello del escáner 0…1) */
function drawJunta(t, o = {}) {
  lightsBegin(); T0();
  const X = JU.X, ZB = JU.ZB, Wn = JU.WIN, S = JU.SCR, zs = Math.max(JU.Z0, CAM.z + 60);
  hplane(DRX.juCeil, -X, X, JU.Z0, ZB, JU.CEIL); hplane(DRX.juFloor, -X, X, JU.Z0, ZB, 0); drSides(DRX.juSide, X, JU.Z0, ZB, JU.CEIL);
  vplane(DRX.juWood, [-X, ZB], [X, ZB], JU.CEIL, 0);
  drVentanal(t, Wn.x0, Wn.x1, Wn.y0, Wn.y1, ZB - 1, { night: 1, refl: .7 });
  /* el alféizar de madera y su sombra */
  box3({ x0: Wn.x0 - 10, x1: Wn.x1 + 10, y0: Wn.y1, y1: Wn.y1 + 4, z0: ZB - 14, z1: ZB }, { front: [46, 28, 22], top: [80, 52, 40], left: [40, 24, 20], right: [40, 24, 20] }); ofSombraBajo(Wn.x0 - 10, Wn.x1 + 10, Wn.y1 + 4, 16, ZB - .5, .4);
  /* las molduras del techo y la sombra de los rincones */
  cornisa3D([-X, ZB], [X, ZB], JU.CEIL, { h: 12, d: 7, sh: 14, col: [56, 36, 30] }); cornisa3D([-X, zs], [-X, ZB], JU.CEIL, { h: 12, d: 7, sh: 14, col: [50, 32, 26] }); cornisa3D([X, ZB], [X, zs], JU.CEIL, { h: 12, d: 7, sh: 14, col: [50, 32, 26] });
  rinconSombra([-X, ZB], [X, ZB], { h: 30, d: 34, a: .4 }); rinconSombra([-X, zs], [-X, ZB], { h: 30, d: 34, a: .4 }); rinconSombra([X, ZB], [X, zs], { h: 30, d: 34, a: .4 });
  /* la pantalla colgada delante del ventanal (con sus dos cables al techo) */
  { const a = PJ(S.x0, S.y0, ZB - 40), b = PJ(S.x1, S.y1, ZB - 40), w = b[0] - a[0], h = b[1] - a[1], s = PS(ZB - 40); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.beginPath(); for (const x of [S.x0 + 40, S.x1 - 40]) { const p = PJ(x, JU.CEIL, ZB - 40), q = PJ(x, S.y0, ZB - 40); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
    ctx.fillStyle = 'rgb(16,16,20)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, w + 8 * s, h + 8 * s); ctx.fillStyle = 'rgba(120,130,150,.25)'; ctx.fillRect(a[0] - 4 * s, a[1] - 4 * s, w + 8 * s, 1.2 * s);
    if (o.screen) { if (!DRX.juScr) DRX.juScr = mk(480, 156); const c = DRX.juScr, g = c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); o.screen(g, 480, 156, t); g.restore(); ctx.drawImage(c, a[0], a[1], w, h); LGT(a[0] + w / 2, a[1] + h / 2, w * .9, '170,200,255', .35); } }
  /* la mesa larga, de madera oscura con brillo, su filete de latón y su sombra en la alfombra */
  put(JU.TABLE.z1, () => { const T = JU.TABLE; sombraContacto(-40, 40, T.z0 + 40, T.z1 - 40, { r: 30, a: .45 });
    box3({ x0: T.x0, x1: T.x1, y0: T.top - 5, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [50, 30, 24], top: [86, 54, 40], left: [40, 24, 20], right: [40, 24, 20] }); box3({ x0: -40, x1: 40, y0: T.top, y1: 0, z0: T.z0 + 40, z1: T.z1 - 40 }, { front: [30, 20, 18], left: [26, 16, 14], right: [26, 16, 14] });
    box3({ x0: -52, x1: 52, y0: -4, y1: 0, z0: T.z0 + 30, z1: T.z1 - 30 }, { front: [24, 16, 14], top: [40, 26, 22], left: [20, 12, 10], right: [20, 12, 10] });
    const P = poly3([[T.x0 + 10, T.top - 5.2, T.z0 + 10], [T.x1 - 10, T.top - 5.2, T.z0 + 10], [T.x1 - 10, T.top - 5.2, T.z1 - 10], [T.x0 + 10, T.top - 5.2, T.z1 - 10]]); if (P) { ctx.fillStyle = 'rgba(160,190,255,.08)'; ctx.fill(P); }
    { const a = PJ(T.x0, T.top - 4, T.z0 - .3), b = PJ(T.x1, T.top - 4, T.z0 - .3); ctx.strokeStyle = 'rgba(200,160,90,.55)'; ctx.lineWidth = Math.max(.6 / U, .8 * PS(T.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  if (o.items) o.items(put, t);
  flush();
  ssVeil('40,40,80', .4);
  /* la noche de la ciudad entra fría y baja por el ventanal y deja polvo flotando sobre la mesa */
  luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [.12, .42, -1], a: .11, dust: 70, col: [150, 176, 255] });
  { const a = PJ(0, S.y1 + 40, ZB - 40); LGT(a[0], a[1] + 160, 900 * PS(ZB), '150,180,255', .4); }
  if ((o.flash ?? 0) > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(170,250,255,${o.flash})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL VESTÍBULO =========================== */
const VE = { X: 700, ZB: 900, Z0: -200, CEIL: -360, ARCO: { x: 0, z: 520, w: 120, h: 190 }, SLOT: { x: 0, z: 600 }, DESK: { x0: -560, x1: -330, z0: 560, z1: 640, top: -60 }, LIFT: { x0: 260, x1: 440 } };
/* la pasada de calidad: losas de mármol pulido de 1 m (cada una con su veta y su tono, las juntas, el brillo de los focos horneado y el
   camino mate de los que entran hasta el arco), aplacado de piedra caliza en paneles, techo con focos empotrados, mostrador de acero
   cepillado con encimera de granito, el ascensor con su marco y su botonera, y la sombra de cada cosa */
const VE_FOCOS = [-500, -250, 0, 250, 500].flatMap(x => [150, 400, 650].map(z => [x, z]));
function vestibuloPaintDR() {
  DRX.veFloor = veLosas(); DRX.veWall = vePiedra(1400, 360, 941, [150, 152, 158]); DRX.veSide = vePiedra(1100, 360, 942, [136, 138, 144]); DRX.veCeil = veTecho(); DRX.veDesk = veAcero(230, 52);
}
/* el suelo (en planta: x −700…700; z 900 arriba … −200 abajo) */
function veLosas() { const T = matMarble(1400, 1100, { seed: 940, c: [176, 178, 182], d: .9, veins: 40 }), g = T.g, r = mulberry32(943), S = 100, X = x => x + VE.X, Y = z => VE.ZB - z;
  for (let y = 0; y < 1100; y += S) for (let x = 0; x < 1400; x += S) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '40,42,50'},${r() * .07})`; g.fillRect(x, y, S, S); g.fillStyle = 'rgba(60,62,70,.5)'; g.fillRect(x, y + S - .9, S, .9); g.fillRect(x + S - .9, y, .9, S); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x, y, S, .6); }
  g.save(); g.globalCompositeOperation = 'screen'; for (const [x, z] of VE_FOCOS) { const cx = X(x), cy = Y(z) + 30, rg = g.createRadialGradient(cx, cy, 0, cx, cy, 70); rg.addColorStop(0, 'rgba(236,240,255,.32)'); rg.addColorStop(.5, 'rgba(236,240,255,.1)'); rg.addColorStop(1, 'rgba(236,240,255,0)'); g.save(); g.translate(cx, cy); g.scale(.6, 1.6); g.translate(-cx, -cy); g.fillStyle = rg; g.fillRect(cx - 70, cy - 70, 140, 140); g.restore(); } g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 260; i++) { const z = lerp(-200, VE.ARCO.z - 30, r()), x = (r() - .5) * 150; g.fillStyle = `rgba(150,150,154,${.05 + r() * .06})`; g.beginPath(); g.ellipse(X(x), Y(z), 10 + r() * 18, 6 + r() * 10, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < 80; i++) { const z = lerp(300, 620, r()), x = lerp(-330, -120, r()); g.fillStyle = `rgba(150,150,154,${.04 + r() * .05})`; g.beginPath(); g.ellipse(X(x), Y(z), 8 + r() * 14, 5 + r() * 8, 0, 0, TAU); g.fill(); } g.restore();
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = .5; for (let i = 0; i < 120; i++) { const x = X((r() - .5) * 200), y = Y(lerp(-200, 500, r())); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 20, y + (r() - .5) * 6); g.stroke(); }
  return texDesgaste(T, { seed: 944, ao: [40, 0, 40, 40], aoA: .35, col: [50, 52, 66] }); }
/* aplacado de piedra caliza: paneles de 120 × 90 cm, cada uno con su tono, sus motas y alguna veta, juntas con filo de luz, y el desgaste */
function vePiedra(w, h, seed, c) { const T = tex(w, h, .9), g = T.g, r = mulberry32(seed), PW = 120, PH = 90;
  g.fillStyle = cssc(shc(c, -.3)); g.fillRect(0, 0, w, h);
  for (let y = h - PH, row = 0; y > -PH; y -= PH, row++) for (let x = (row % 2) * -60; x < w; x += PW) { const cc = shc(c, (r() - .5) * .08), gr = g.createLinearGradient(x, y, x + PW, y + PH); gr.addColorStop(0, cssc(shc(cc, .04))); gr.addColorStop(1, cssc(shc(cc, -.05))); g.fillStyle = gr; g.fillRect(x + .8, y + .8, PW - 1.6, PH - 1.6);
    for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,250' : '70,70,74'},${.06 + r() * .1})`; g.fillRect(x + r() * PW, y + r() * PH, .7 + r(), .6 + r() * .6); }
    if (r() < .35) { g.strokeStyle = 'rgba(110,110,118,.18)'; g.lineWidth = .6; g.beginPath(); let px = x + r() * PW, py = y + r() * PH; g.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - .3) * 16; py += (r() - .5) * 8; g.lineTo(clamp(px, x, x + PW), clamp(py, y, y + PH)); } g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x + .8, y + .8, PW - 1.6, .7); }
  return texDesgaste(T, { seed: seed + 3, ao: [40, 30, 40, 40], aoA: .35, col: [44, 46, 60], mugre: 24, mugreA: .25, mugreCol: [110, 108, 104], polvo: 40, polvoA: .1, manchas: 3, manchaR: 40, manchaCol: [130, 128, 120] }); }
/* el techo alto de yeso con los focos empotrados encendidos (los mismos que brillan en el suelo) */
function veTecho() { const T = matWash(1400, 1100, [190, 192, 196], { seed: 943 }), g = T.g, X = x => x + VE.X, Y = z => VE.ZB - z;
  for (const [x, z] of VE_FOCOS) { const cx = X(x), cy = Y(z), rg = g.createRadialGradient(cx, cy, 0, cx, cy, 40); rg.addColorStop(0, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(cx - 40, cy - 40, 80, 80);
    g.fillStyle = 'rgb(150,152,158)'; g.beginPath(); g.arc(cx, cy, 11, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,252,255)'; g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill(); }
  return texDesgaste(T, { seed: 945, ao: [50, 0, 50, 50], aoA: .35, col: [50, 52, 66] }); }
/* acero cepillado (el frente del mostrador): rayado horizontal, ranuras verticales cada 23 cm, el brillo y las marcas de las rodillas */
function veAcero(w, h) { const T = tex(w, h, 1.4), g = T.g, r = mulberry32(946); g.fillStyle = 'rgb(118,122,130)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 6; i++) { g.fillStyle = `rgba(${r() < .5 ? '230,234,240' : '40,42,48'},${r() * .1})`; g.fillRect(r() * w, r() * h, 6 + r() * 30, .5); }
  const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,.15)'); gr.addColorStop(.4, 'rgba(255,255,255,.14)'); gr.addColorStop(.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 23; x < w; x += 23) { g.fillStyle = 'rgba(30,32,38,.55)'; g.fillRect(x, 0, 1.2, h); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 1.2, 0, .7, h); }
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(50,52,58,${.08 + r() * .1})`; g.lineWidth = .5; const x = r() * w, y = h * (.55 + r() * .4); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2 + r() * 6, y + (r() - .5) * 2); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, w, 2); return T; }
/* el arco escáner: o.scan 0…1 (la cortina de luz baja), o.done (el letrero COPIA REALIZADA), o.slot 0…1 (la ranura de atrás se abre) */
function arcoEscaner(t, o = {}) { const A = VE.ARCO, z = A.z, s = PS(z);
  for (const x of [A.x - A.w / 2 - 14, A.x + A.w / 2]) { sombraContacto(x - 6, x + 20, z - 18, z + 18, { r: 12, a: .35 }); box3({ x0: x - 6, x1: x + 20, y0: -3, y1: 0, z0: z - 18, z1: z + 18 }, { front: [70, 74, 82], top: [110, 114, 122], left: [60, 64, 70], right: [60, 64, 70] });
    box3({ x0: x, x1: x + 14, y0: -A.h, y1: -3, z0: z - 12, z1: z + 12 }, { front: [90, 94, 104], left: [70, 74, 84], right: [70, 74, 84], top: [120, 124, 134] });
    const p = PJ(x, -A.h, z - 12.2), q = PJ(x + 14, -3, z - 12.2), gr = ctx.createLinearGradient(p[0], 0, q[0], 0); gr.addColorStop(0, 'rgba(255,255,255,.05)'); gr.addColorStop(.35, 'rgba(255,255,255,.22)'); gr.addColorStop(.6, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.2)'); ctx.fillStyle = gr; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    for (let k = 0; k < 5; k++) { const l = PJ(x + 7, -A.h + 30 + k * 30, z - 12.3); ctx.fillStyle = (Math.floor(t * 3 + k) % 5) ? 'rgba(40,44,50,.8)' : 'rgb(120,255,170)'; ctx.fillRect(l[0] - 1.5 * s, l[1] - 1.5 * s, 3 * s, 3 * s); } }
  box3({ x0: A.x - A.w / 2 - 14, x1: A.x + A.w / 2 + 14, y0: -A.h - 26, y1: -A.h, z0: z - 12, z1: z + 12 }, { front: [80, 84, 94], top: [120, 124, 134], left: [60, 64, 72], right: [60, 64, 72] });
  /* la línea amarilla del suelo, delante del arco */
  { const P = poly3([[A.x - 80, -.4, z - 70], [A.x + 80, -.4, z - 70], [A.x + 80, -.4, z - 64], [A.x - 80, -.4, z - 64]]); if (P) { ctx.fillStyle = 'rgba(220,180,50,.85)'; ctx.fill(P); } const q = PJ(A.x, -.4, z - 80), sq = PS(z - 80); ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(1, .3); ctx.fillStyle = 'rgba(200,160,40,.7)'; ctx.font = `${Math.max(3, 14 * sq)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ESPERE AQUÍ', 0, 0); ctx.restore(); }
  const p = PJ(A.x, -A.h - 13, z - 13); ctx.fillStyle = o.done ? (Math.floor(t * 6) % 2 ? 'rgb(120,255,170)' : 'rgb(40,90,60)') : 'rgb(255,180,60)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.done ? 'COPIA REALIZADA' : 'ESCÁNER DE VISITAS', p[0], p[1]);
  const sc = clamp(o.scan ?? 0); if (sc > 0 && sc < 1) { const y = -A.h + sc * A.h, a = PJ(A.x - A.w / 2, y, z), b = PJ(A.x + A.w / 2, y, z); ctx.fillStyle = 'rgba(150,240,255,.9)'; ctx.fillRect(a[0], a[1] - 2 * s, b[0] - a[0], 4 * s); LGT((a[0] + b[0]) / 2, a[1], 140 * s, '150,240,255', .8); const q = PJ(A.x - A.w / 2, -A.h, z); ctx.fillStyle = 'rgba(150,240,255,.12)'; ctx.fillRect(q[0], q[1], b[0] - q[0], a[1] - q[1]); }
}
/* la máquina de la ranura, detrás del arco (va aparte en la lista: detrás de la copia que sale) */
function maquinaRanura(t, o = {}) { const S = VE.SLOT; sombraContacto(S.x - 50, S.x + 50, S.z, S.z + 50, { r: 14, a: .4 });
  box3({ x0: S.x - 50, x1: S.x + 50, y0: -110, y1: 0, z0: S.z, z1: S.z + 50 }, { front: [100, 104, 112], top: [130, 134, 142], left: [80, 84, 90], right: [80, 84, 90] });
  { const p = PJ(S.x - 50, -110, S.z - .3), q = PJ(S.x + 50, 0, S.z - .3), s = PS(S.z); ctx.fillStyle = 'rgba(30,30,36,.4)'; ctx.fillRect(p[0], q[1] - 8 * s, q[0] - p[0], 8 * s); ctx.fillStyle = 'rgba(40,42,50,.5)'; for (let k = 0; k < 6; k++) ctx.fillRect(p[0] + 14 * s, q[1] - (26 + k * 4) * s, (q[0] - p[0]) - 28 * s, 1.4 * s); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(p[0], p[1], q[0] - p[0], 1.2 * s); }
  const sl = clamp(o.slot ?? 0), m = PJ(S.x - 30, -70, S.z - 1), n = PJ(S.x + 30, -66 + sl * 60, S.z - 1); ctx.fillStyle = sl > .05 ? 'rgb(20,20,24)' : 'rgb(50,52,58)'; ctx.fillRect(m[0], m[1], n[0] - m[0], Math.max(2, n[1] - m[1]));
  const lbl = PJ(S.x, -90, S.z - 1); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 7 * PS(S.z))}px "Bebas Neue", sans-serif`; ctx.fillText('SALIDA DE COPIAS', lbl[0], lbl[1]); }
function drawVestibuloDR(t, o = {}) {
  lightsBegin(); T0();
  const X = VE.X, ZB = VE.ZB, zs = Math.max(VE.Z0, CAM.z + 60);
  hplane(DRX.veCeil, -X, X, VE.Z0, ZB, VE.CEIL); hplane(DRX.veFloor, -X, X, VE.Z0, ZB, 0); drSides(DRX.veSide, X, VE.Z0, ZB, VE.CEIL);
  vplane(DRX.veWall, [-X, ZB], [X, ZB], VE.CEIL, 0);
  cornisa3D([-X, ZB], [X, ZB], VE.CEIL, { h: 8, d: 4, sh: 16, col: [180, 182, 188] }); cornisa3D([-X, zs], [-X, ZB], VE.CEIL, { h: 8, d: 4, sh: 16, col: [172, 174, 180] }); cornisa3D([X, ZB], [X, zs], VE.CEIL, { h: 8, d: 4, sh: 16, col: [172, 174, 180] });
  rinconSombra([-X, ZB], [X, ZB], { h: 34, d: 30, a: .3 }); rinconSombra([-X, zs], [-X, ZB], { h: 34, d: 30, a: .3 }); rinconSombra([X, ZB], [X, zs], { h: 34, d: 30, a: .3 });
  for (const [a, b] of [[[-X, ZB], [VE.LIFT.x0 - 14, ZB]], [[VE.LIFT.x1 + 14, ZB], [X, ZB]], [[-X, zs], [-X, ZB]], [[X, ZB], [X, zs]]]) zocalo3D(a, b, { h: 12, d: 1.4, col: [70, 72, 80] });
  /* el rótulo SINERGIA S.A. (letras de acero con su sombra en la piedra) y el ascensor */
  { const p = PJ(-120, -290, ZB - 1), s = PS(ZB); ctx.font = `${Math.max(4, 60 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(40,40,50,.3)'; ctx.fillText('SINERGIA S.A.', p[0] + 3 * s, p[1] + 4 * s);
    const gr = ctx.createLinearGradient(0, p[1] - 30 * s, 0, p[1] + 30 * s); gr.addColorStop(0, 'rgb(96,100,110)'); gr.addColorStop(.45, 'rgb(150,154,164)'); gr.addColorStop(.55, 'rgb(70,72,80)'); gr.addColorStop(1, 'rgb(54,56,64)'); ctx.fillStyle = gr; ctx.fillText('SINERGIA S.A.', p[0], p[1]);
    ctx.fillStyle = 'rgb(60,62,70)'; ctx.font = `600 ${Math.max(3, 14 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('Torre central · 60 plantas · sin sorpresas', p[0], p[1] + 40 * s); }
  { const L = VE.LIFT, open = clamp(o.lift ?? 0), a = PJ(L.x0, -230, ZB - 1), b = PJ(L.x1, 0, ZB - 1), w = b[0] - a[0], s = PS(ZB); ctx.fillStyle = 'rgba(40,40,50,.25)'; ctx.fillRect(a[0] - 10 * s, a[1] - 6 * s, w + 22 * s, b[1] - a[1] + 6 * s); ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, w + 16 * s, b[1] - a[1] + 8 * s); ctx.fillStyle = 'rgba(200,204,214,.35)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, w + 16 * s, 1.5 * s); ctx.fillStyle = 'rgb(255,226,170)'; ctx.fillRect(a[0], a[1], w, b[1] - a[1]);
    for (const [x0, ww] of [[a[0], w / 2 * (1 - open)], [a[0] + w / 2 + w / 2 * open, w / 2 * (1 - open)]]) { if (ww < .5) continue; const gr = ctx.createLinearGradient(x0, 0, x0 + ww, 0); gr.addColorStop(0, 'rgb(150,154,164)'); gr.addColorStop(.4, 'rgb(186,190,200)'); gr.addColorStop(.7, 'rgb(160,164,174)'); gr.addColorStop(1, 'rgb(140,144,154)'); ctx.fillStyle = gr; ctx.fillRect(x0, a[1], ww, b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 1; k < 6; k++) ctx.fillRect(x0, a[1] + (b[1] - a[1]) * k / 6, ww, .8 * s); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(a[0] + w / 2 - .5 * s, a[1], 1 * s, b[1] - a[1]);
    const n = PJ((L.x0 + L.x1) / 2, -250, ZB - 1); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(n[0] - 16 * s, n[1] - 8 * s, 32 * s, 16 * s); ctx.fillStyle = 'rgb(255,180,60)'; ctx.font = `700 ${Math.max(3, 12 * s)}px "Space Mono", monospace`; ctx.fillText(o.floor ?? '0', n[0], n[1]);
    const c = PJ(L.x1 + 30, -110, ZB - 1); ctx.fillStyle = 'rgb(150,154,164)'; ctx.fillRect(c[0] - 6 * s, c[1] - 14 * s, 12 * s, 28 * s); ctx.fillStyle = 'rgb(255,200,120)'; ctx.beginPath(); ctx.arc(c[0], c[1] - 5 * s, 2.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,94,104)'; ctx.beginPath(); ctx.arc(c[0], c[1] + 5 * s, 2.6 * s, 0, TAU); ctx.fill(); }
  /* el mostrador de seguridad: frente de acero cepillado, zócalo retranqueado, encimera de granito que vuela, dos monitores de vigilancia */
  put(VE.DESK.z0, () => { const D = VE.DESK, s = PS(D.z0); sombraContacto(D.x0, D.x1, D.z0, D.z1, { r: 18, a: .45 });
    box3({ x0: D.x0 + 5, x1: D.x1 - 5, y0: -9, y1: 0, z0: D.z0 + 5, z1: D.z1 }, { front: [34, 34, 38], right: [30, 30, 34], left: [30, 30, 34] });
    box3({ x0: D.x0, x1: D.x1, y0: D.top, y1: -9, z0: D.z0, z1: D.z1 }, { front: DRX.veDesk || [60, 62, 70], top: [96, 98, 106], right: [64, 66, 74], left: [64, 66, 74] });
    for (const mx of [D.x0 + 30, D.x1 - 30]) box3({ x0: mx - 18, x1: mx + 18, y0: D.top - 32, y1: D.top - 5, z0: D.z0 + 30, z1: D.z0 + 56 }, { front: [56, 58, 64], top: [74, 76, 82], left: [48, 50, 56], right: [48, 50, 56] });
    box3({ x0: D.x0 - 6, x1: D.x1 + 6, y0: D.top - 5, y1: D.top, z0: D.z0 - 6, z1: D.z1 }, { front: [46, 46, 52], top: [64, 64, 72], left: [40, 40, 46], right: [40, 40, 46] });
    if (CAM.y < D.top - 5) { const P = poly3([[D.x0 - 6, D.top - 5.05, D.z0 - 6], [D.x1 + 6, D.top - 5.05, D.z0 - 6], [D.x1 + 6, D.top - 5.05, D.z1], [D.x0 - 6, D.top - 5.05, D.z1]]); if (P) { const a = PJ(D.x0, D.top, D.z0), b = PJ(D.x1, D.top, D.z1), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(.3, 'rgba(255,255,255,0)'); g.addColorStop(.45, 'rgba(230,236,255,.2)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fill(P); } }
    const p = PJ((D.x0 + D.x1) / 2, D.top + 20, D.z0 - 1); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SEGURIDAD', p[0], p[1]);
    const q = PJ((D.x0 + D.x1) / 2, D.top + 34, D.z0 - 1); ctx.fillStyle = 'rgba(214,200,170,.8)'; ctx.font = `600 ${Math.max(2, 4.4 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('VISITAS: IDENTIFÍQUENSE · SIN EXCEPCIONES', q[0], q[1]); });
  /* plantas de plástico gris en sus maceteros */
  for (const x of [-640, 620]) put(ZB - 40, () => { const p = PJ(x, 0, ZB - 40), s = PS(ZB); sombraContacto(x - 18, x + 18, ZB - 58, ZB - 22, { r: 10, a: .4, round: true }); if (ZB - 40 - CAM.z > 20) cil3([x, 0, ZB - 40], [x, -30, ZB - 40], 15, [84, 86, 94], { shine: .6 }); else { ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(p[0] - 14 * s, p[1] - 30 * s, 28 * s, 30 * s); }
    ctx.fillStyle = 'rgb(130,136,130)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 6 * s, p[1] - (40 + (3 - Math.abs(i - 3)) * 10) * s, 5 * s, 16 * s, (i - 3) * .3, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(30,40,30,.25)'; for (let i = 0; i < 7; i += 2) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 6 * s + 1.5 * s, p[1] - (36 + (3 - Math.abs(i - 3)) * 10) * s, 2.5 * s, 12 * s, (i - 3) * .3, 0, TAU); ctx.fill(); } });
  put(VE.ARCO.z + 12, () => arcoEscaner(t, o.arco || {})); put(VE.SLOT.z + 50, () => maquinaRanura(t, o.arco || {}));
  if (o.items) o.items(put, t);
  flush();
  for (const x of [-400, 0, 400]) { const p = PJ(x, VE.CEIL + 20, 450); LGT(p[0], p[1] + 80, 320 * PS(450), '230,236,255', .1); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== LA COPISTERÍA CENTRAL (PLANTA 50) =========================== */
const CP5 = { X: 760, ZB: 1000, Z0: -200, CEIL: -280, WIN: { x0: -700, x1: 700, y0: -250, y1: -110 }, DUPLEX: { x: 0, z: 800 }, ROWS: [[-560, 420], [-560, 640], [560, 420], [560, 640]] };
/* la pasada de calidad: los materiales de la planta 30 (moqueta, falso techo, convector, fluorescentes con cuerpo; oficinaPaint), las
   copiadoras con cajones, tapa, panel y bandeja, los palés de madera bajo los folios y, de noche, el ventanal que devuelve el reflejo de
   los fluorescentes */
function copisteriaPaint() { if (!SSX.ofFloor) oficinaPaint(); }
/* una copiadora pequeña (las de fila), mirando hacia el pasillo: zócalo, dos cajones de papel con su tirador, el cuerpo, la tapa sobre el
   cristal, el panel con su pantalla y su luz, y la bandeja de salida con una copia */
function copiadoraFila(t, x, z, k = 0) { const s = PS(z), C = [206, 206, 202], L = [176, 176, 172];
  sombraContacto(x - 50, x + 50, z - 34, z + 34, { r: 14, a: .42 });
  box3({ x0: x - 46, x1: x + 46, y0: -5, y1: 0, z0: z - 30, z1: z + 30 }, { front: [60, 62, 68], left: [54, 56, 60], right: [54, 56, 60] });
  box3({ x0: x - 50, x1: x + 50, y0: -46, y1: -5, z0: z - 34, z1: z + 34 }, { front: [196, 196, 192], top: C, left: [164, 164, 160], right: [164, 164, 160] });
  { const a = PJ(x - 46, -26, z - 34.3), b = PJ(x + 46, -26, z - 34.3); ctx.strokeStyle = 'rgba(80,80,86,.6)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); const c = PJ(x - 46, -45, z - 34.3), d = PJ(x + 46, -45, z - 34.3); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(110,112,120)'; for (const y of [-37, -17]) { const h = PJ(x, y, z - 34.5); ctx.fillRect(h[0] - 10 * s, h[1] - 1.5 * s, 20 * s, 3 * s); } }
  box3({ x0: x - 50, x1: x + 50, y0: -64, y1: -46, z0: z - 30, z1: z + 34 }, { front: [210, 210, 206], top: C, left: L, right: L });
  box3({ x0: x - 48, x1: x + 44, y0: -70, y1: -64, z0: z - 26, z1: z + 32 }, { front: [186, 186, 182], top: [196, 196, 192], left: [160, 160, 156], right: [160, 160, 156] });
  box3({ x0: x + 14, x1: x + 50, y0: -68, y1: -64, z0: z - 38, z1: z - 26 }, { front: [70, 76, 86], top: [84, 90, 100], left: [60, 64, 72], right: [60, 64, 72] });
  { const p = PJ(x + 24, -66, z - 38.2); ctx.fillStyle = 'rgb(40,70,60)'; ctx.fillRect(p[0] - 6 * s, p[1] - 1.6 * s, 12 * s, 3.2 * s); ctx.fillStyle = 'rgba(140,255,190,.6)'; ctx.fillRect(p[0] - 5 * s, p[1] - .6 * s, 7 * s, 1 * s); }
  const p = PJ(x + 40, -66, z - 38.3); ctx.fillStyle = (Math.floor(t * 2 + k) % 3) ? 'rgb(120,220,150)' : 'rgb(40,90,60)'; ctx.fillRect(p[0] - 3 * s, p[1] - 1.5 * s, 6 * s, 3 * s);
  box3({ x0: x - 58, x1: x - 50, y0: -44, y1: -40, z0: z - 22, z1: z + 18 }, { front: [150, 150, 146], top: [170, 170, 166], left: [140, 140, 136] });
  const q = PJ(x - 54, -45, z - 2); ctx.fillStyle = 'rgb(246,246,240)'; ctx.fillRect(q[0] - 7 * s, q[1] - 1.5 * s, 10 * s, 2 * s); }
/* un palé de folios: el palé de madera (tres tacos y las tablas), los paquetes de 500 hojas con su faja y el plástico que brilla */
function paleFolios(x, z, n = 5) { sombraContacto(x - 34, x + 34, z - 22, z + 22, { r: 12, a: .42 });
  for (const dx of [-28, -3, 22]) box3({ x0: x + dx, x1: x + dx + 6, y0: -9, y1: -2, z0: z - 22, z1: z + 22 }, { front: [120, 92, 60], left: [96, 72, 46], right: [96, 72, 46] });
  box3({ x0: x - 34, x1: x + 34, y0: -2, y1: 0, z0: z - 22, z1: z + 22 }, { front: [150, 118, 80], top: [166, 132, 92] });
  box3({ x0: x - 34, x1: x + 34, y0: -12, y1: -9, z0: z - 22, z1: z + 22 }, { front: [160, 126, 84], top: [176, 140, 96], left: [130, 100, 66], right: [130, 100, 66] });
  for (let i = 0; i < n; i++) box3({ x0: x - 30, x1: x + 30, y0: -12 - (i + 1) * 12, y1: -12 - i * 12, z0: z - 20, z1: z + 20 }, { front: i % 2 ? [236, 236, 230] : [246, 246, 240], top: [252, 252, 248], left: [220, 220, 214], right: [220, 220, 214] });
  const p = PJ(x, -12 - n * 6, z - 21), s = PS(z); ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(p[0] - 30 * s, p[1] - 1 * s, 60 * s, 2 * s);
  const a = PJ(x - 30, -12 - n * 12, z - 20.5), b = PJ(x + 30, -12, z - 20.5), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(.2, 'rgba(255,255,255,0)'); g.addColorStop(.32, 'rgba(255,255,255,.35)'); g.addColorStop(.4, 'rgba(255,255,255,0)'); g.addColorStop(.7, 'rgba(255,255,255,0)'); g.addColorStop(.76, 'rgba(255,255,255,.2)'); g.addColorStop(.8, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
function drawCopisteria(t, o = {}) {
  lightsBegin(); T0();
  const X = CP5.X, ZB = CP5.ZB, Wn = CP5.WIN, night = o.night ?? 1, zs = Math.max(CP5.Z0, CAM.z + 120);
  hplane(SSX.ofCeil, -X, X, CP5.Z0, ZB, CP5.CEIL); hplane(SSX.ofFloor, -X, X, CP5.Z0, ZB, 0); drSides(SSX.ofSide, X, CP5.Z0, ZB, CP5.CEIL);
  vplane(SSX.ofWall, [-X, ZB], [X, ZB], CP5.CEIL, Wn.y0, { v1: 1 - Wn.y0 / CP5.CEIL }); vplane(SSX.ofWall, [-X, ZB], [X, ZB], Wn.y1, 0, { v0: 1 - Wn.y1 / CP5.CEIL });
  drVentanal(t, Wn.x0, Wn.x1, Wn.y0, Wn.y1, ZB - 1, { night, frame: 'rgb(150,154,160)', up: 2800, refl: 1 });
  /* el cristal: de noche devuelve la sala (el reflejo de los fluorescentes, en su sitio de espejo) */
  if (night > .3) { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    for (const z of OF_FL[1]) for (const x of OF_FL[0]) { const zm = 2 * ZB - z, P = poly3([[x - 90, CP5.CEIL, zm - 20], [x + 90, CP5.CEIL, zm - 20], [x + 90, CP5.CEIL, zm + 20], [x - 90, CP5.CEIL, zm + 20]]); if (P) { ctx.fillStyle = `rgba(200,214,236,${.22 * night})`; ctx.fill(P); } }
    ctx.restore(); }
  box3({ x0: Wn.x0 - 10, x1: Wn.x1 + 10, y0: Wn.y1 - 2, y1: Wn.y1 + 2, z0: ZB - 14, z1: ZB }, { front: [168, 170, 176], top: [214, 216, 220] }); ofSombraBajo(Wn.x0 - 10, Wn.x1 + 10, Wn.y1 + 2, 16, ZB - .5, .3);
  box3({ x0: -X + 20, x1: X - 20, y0: -54, y1: 0, z0: ZB - 22, z1: ZB }, { front: SSX.ofConv || [168, 170, 174], top: [150, 152, 156], left: [140, 142, 148], right: [140, 142, 148] });
  cornisa3D([-X, ZB], [X, ZB], CP5.CEIL, { h: 3, d: 2, sh: 10, col: [204, 206, 210] });
  rinconSombra([-X + 20, ZB - 22], [X - 20, ZB - 22], { h: 0, d: 30, a: .3 }); rinconSombra([-X, zs], [-X, ZB], { h: 30, d: 34, a: .32 }); rinconSombra([X, ZB], [X, zs], { h: 30, d: 34, a: .32 });
  zocalo3D([-X, zs], [-X, ZB], { h: 6, col: [98, 102, 110] }); zocalo3D([X, ZB], [X, zs], { h: 6, col: [98, 102, 110] });
  { const p = PJ(0, -266, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(70,72,80)'; ctx.font = `${Math.max(4, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PLANTA 50 · COPISTERÍA CENTRAL · TODO POR DUPLICADO', p[0], p[1]);
    const q = PJ(-420, -84, ZB - 1); ctx.fillStyle = 'rgb(232,230,222)'; ctx.fillRect(q[0] - 34 * s, q[1] - 8 * s, 68 * s, 16 * s); ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(q[0] - 34 * s, q[1] - 8 * s, 68 * s, 2.4 * s); ctx.fillStyle = 'rgb(90,90,90)'; ctx.font = `600 ${Math.max(3, 4.6 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('¿ATASCO? NO TOQUE NADA · AVISE A PLANTA 50', q[0], q[1] + 1.2 * s); }
  /* los fluorescentes (los de la planta 30: horneados en el falso techo; en vivo solo el que baja) y su temblor */
  const FL = []; { let i = 0; for (const z of OF_FL[1]) for (const x of OF_FL[0]) { const k = ofZumbido(t, (i + 4) % 9); if (k < .85) ofFluor(x, z, CP5.CEIL, k); FL.push([x, z, k]); i++; } }
  for (const [x, z] of CP5.ROWS) put(z + 34, () => copiadoraFila(t, x, z, x * .01 + z));
  for (const [x, z, n] of [[-300, 900, 6], [320, 900, 4], [-680, 880, 7], [660, 860, 5]]) put(z + 20, () => paleFolios(x, z, n));
  if (o.items) o.items(put, t);
  flush();
  ssVeil('70,80,130', o.night === 0 ? 0 : .3);
  for (const [x, z, k] of FL) if (k > .02) { const p = PJ(x, CP5.CEIL + 40, z); LGT(p[0], p[1], 300 * PS(z), '226,236,255', .07 * k); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL TEJADO DE LA TORRE AL AMANECER =========================== */
const TJ = { Z0: -800, ZE: 1300, X: 1200, ESC: { x: 200, z: 900 }, CON: { x: -380, z: 640 }, HELI: { x: -200, z: 1000, r: 220 } };
/* la pasada de calidad del tejado: la grava con las manchas de humedad de los charcos de anoche y los excrementos de las palomas, el pretil
   con los regueros bajo su albardilla, la albardilla con volumen, el raíl de verdad (dos carriles sobre traviesas), un extractor que echa vapor
   y la sombra del Gran Escáner y de la consola */
function tejadoPaint() { DRX.tjFloor = matGravel(2400, 1200, { seed: 950 }); texShade(DRX.tjFloor, [120, 90, 110], .3); DRX.tjWall = matConcrete(2400, 80, { seed: 951, c: [150, 150, 156], slab: 120 });
  { const g = DRX.tjFloor.g, r = mulberry32(952); g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 26; i++) { const x = r() * 2400, y = r() * 1200, rx = 30 + r() * 90, rg = g.createRadialGradient(x, y, 0, x, y, rx); rg.addColorStop(0, 'rgba(60,56,70,.28)'); rg.addColorStop(.7, 'rgba(60,56,70,.14)'); rg.addColorStop(1, 'rgba(60,56,70,0)'); g.fillStyle = rg; g.save(); g.translate(x, y); g.scale(1, .5); g.translate(-x, -y); g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); }
    g.globalCompositeOperation = 'source-over'; for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(236,234,226,${.4 + r() * .4})`; g.beginPath(); g.ellipse(r() * 2400, r() * 140, 1.5 + r() * 2.5, 1 + r() * 1.6, r() * 3, 0, TAU); g.fill(); } g.restore(); }
  texDesgaste(DRX.tjWall, { seed: 953, regueros: 30, regY: 0, mugre: 30, mugreA: .35, ao: [6, 10, 0, 0], aoA: .4, col: [40, 40, 56] }); }
/* el Gran Escáner: base con ruedas sobre un raíl, brazo y la barra de luz apuntando al horizonte (a Almagre).
   o.power 0…1 (se calienta), o.jam (atascado: folios y humo), o.recoil (sacudida) */
function granEscaner(t, o = {}) { const E = TJ.ESC, z = E.z, s = PS(z), pw = clamp(o.power ?? 0), sh = (o.recoil ?? 0) * Math.sin(t * 46) * 4;
  /* el raíl: traviesas de hormigón cada 60 cm y los dos carriles con su brillo */ { for (let x = E.x - 390; x <= E.x + 390; x += 60) { const P = poly3([[x - 7, -1, z + 18], [x + 7, -1, z + 18], [x + 7, -1, z + 62], [x - 7, -1, z + 62]]); if (P) { ctx.fillStyle = 'rgb(110,108,112)'; ctx.fill(P); } }
    for (const zr of [z + 28, z + 52]) { const a = PJ(E.x - 400, -3, zr), b = PJ(E.x + 400, -3, zr), c = PJ(E.x - 400, -.5, zr); ctx.strokeStyle = 'rgb(70,70,76)'; ctx.lineWidth = Math.max(1, (c[1] - a[1]) + 1.5 * s); ctx.beginPath(); ctx.moveTo(a[0], (a[1] + c[1]) / 2); ctx.lineTo(b[0], (a[1] + c[1]) / 2 + (b[1] - a[1])); ctx.stroke(); ctx.strokeStyle = 'rgba(220,200,190,.5)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  sombraContacto(E.x - 120 + sh, E.x + 120 + sh, z - 56, z + 56, { r: 26, a: .45 });
  box3({ x0: E.x - 130 + sh, x1: E.x + 130 + sh, y0: -120, y1: -20, z0: z - 60, z1: z + 60 }, { front: [200, 200, 196], top: [70, 76, 86], left: [160, 160, 158], right: [160, 160, 158] });
  for (const dx of [-100, 100]) { const c = PJ(E.x + dx + sh, -20, z - 60); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(c[0], c[1], 18 * s, 0, TAU); ctx.fill(); }
  box3({ x0: E.x - 20 + sh, x1: E.x + 20 + sh, y0: -300, y1: -120, z0: z - 20, z1: z + 20 }, { front: [180, 180, 176], left: [140, 140, 138], right: [140, 140, 138] });
  /* la cabeza: una tapa enorme, entreabierta, con la barra de luz por dentro */
  box3({ x0: E.x - 220 + sh, x1: E.x + 220 + sh, y0: -360, y1: -300, z0: z - 70, z1: z + 50 }, { front: [214, 214, 210], top: [80, 86, 96], left: [170, 170, 168], right: [170, 170, 168] });
  const bar = PJ(E.x - 210 + sh, -300, z - 71), bar2 = PJ(E.x + 210 + sh, -300, z - 71); const flick = .8 + .2 * Math.sin(t * 31);
  ctx.fillStyle = o.jam ? 'rgb(220,60,60)' : pw > .05 ? `rgba(150,240,255,${.5 + pw * .5 * flick})` : 'rgb(60,66,76)'; ctx.fillRect(bar[0], bar[1] - 4 * s, bar2[0] - bar[0], 8 * s);
  if (pw > .05 && !o.jam && !o.dim) { LGT((bar[0] + bar2[0]) / 2, bar[1], 380 * s, '150,240,255', .4 * pw); LGF((bar[0] + bar2[0]) / 2, bar[1], 90 * s, '200,250,255', .35 * pw); }
  const lab = PJ(E.x + sh, -330, z - 71); ctx.fillStyle = 'rgb(60,62,70)'; ctx.font = `${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('GRAN ESCÁNER · SINERGIA', lab[0], lab[1]);
  if (o.jam) for (let i = 0; i < 6; i++) { const u = ((t * .5 + i / 6) % 1), q = PJ(E.x + Math.sin(u * 5 + i) * 40 + (i - 3) * 50, -360 - u * 260, z); ctx.fillStyle = `rgba(90,90,96,${.55 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (10 + u * 50) * s, 0, TAU); ctx.fill(); } }
/* el haz del escáner hacia el horizonte (en pantalla, desde la barra hasta Almagre): o.k 0…1, o.prog 0…1 */
function hazEscaner(t, k, mirror) { if (k < .02) return; const E = TJ.ESC, a = PJ(E.x - 210, -300, E.z - 71), b = PJ(E.x + 210, -300, E.z - 71), far = PJ(0, -30, 20000), w = 40;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a[1], 0, far[1]); g.addColorStop(0, `rgba(150,240,255,${.35 * k})`); g.addColorStop(1, `rgba(150,240,255,${.05 * k})`); ctx.fillStyle = g;
  if (mirror) { const m = PJ(mirror[0], -mirror[1], mirror[2]), c = [(a[0] + b[0]) / 2, a[1]]; ctx.strokeStyle = `rgba(170,250,255,${.45 * k})`; ctx.lineWidth = 8 * PS(E.z); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(m[0], m[1]); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(far[0] + w, far[1]); ctx.lineTo(far[0] - w, far[1]); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) { const u = ((t * .8 + i / 5) % 1), y = lerp(a[1], far[1], u), x0 = lerp(a[0], far[0] - w, u), x1 = lerp(b[0], far[0] + w, u); ctx.fillStyle = `rgba(200,250,255,${.25 * k * (1 - u)})`; ctx.fillRect(x0, y - 1, x1 - x0, 2); } }
  ctx.restore(); }
/* la consola con la barra de progreso */
function consolaEsc(t, prog, jam) { const C = TJ.CON, z = C.z; sombraContacto(C.x - 70, C.x + 70, z - 30, z + 30, { r: 16, a: .45 }); box3({ x0: C.x - 70, x1: C.x + 70, y0: -80, y1: 0, z0: z - 30, z1: z + 30 }, { front: [80, 84, 92], top: [100, 104, 112], left: [60, 64, 70], right: [60, 64, 70] });
  const a = PJ(C.x - 66, -150, z + 10), b = PJ(C.x + 66, -84, z + 10), s = PS(z); ctx.fillStyle = 'rgb(16,20,24)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = jam ? (Math.floor(t * 4) % 2 ? 'rgb(255,80,80)' : 'rgb(120,30,30)') : 'rgb(120,255,170)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(jam ? 'ATASCO DE PAPEL' : 'COPIANDO ALMAGRE', (a[0] + b[0]) / 2, a[1] + 14 * s); ctx.fillText(jam ? 'BANDEJA 2' : Math.floor(prog * 100) + ' %', (a[0] + b[0]) / 2, a[1] + 28 * s);
  ctx.strokeStyle = 'rgb(120,255,170)'; ctx.lineWidth = Math.max(1, s); ctx.strokeRect(a[0] + 8 * s, b[1] - 18 * s, b[0] - a[0] - 16 * s, 8 * s); ctx.fillRect(a[0] + 9 * s, b[1] - 17 * s, (b[0] - a[0] - 18 * s) * prog, 6 * s); }
/* drawTejado: o.dawn 0…1 (de la noche al amanecer), o.esc (opciones del escáner), o.haz (k), o.mirror ([x, y, z] del espejo que corta el haz), o.prog, o.jam */
function drawTejado(t, o = {}) {
  lightsBegin(); T0(); const dw = clamp(o.dawn ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([20, 24, 50], [90, 120, 190], dw))); g.addColorStop(.55, cssc(mixc([50, 46, 80], [250, 170, 150], dw))); g.addColorStop(.75, cssc(mixc([70, 60, 90], [255, 214, 160], dw))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* el sol que asoma por detrás de Almagre, en el horizonte */
  { const p = PJ(0, 0, 30000); ctx.fillStyle = `rgba(255,230,170,${dw})`; ctx.beginPath(); ctx.arc(p[0] + 120, p[1] - 10, 30, PI, TAU); ctx.fill(); LGT(p[0] + 120, p[1] - 20, 420, '255,210,150', .5 * dw); }
  /* a lo lejos, las colinas con Almagre (y el llano hasta abajo); delante, las otras torres, más bajas */
  { const p = PJ(-20000, 0, 30000), q = PJ(20000, 0, 30000); ctx.fillStyle = cssc(mixc([40, 50, 56], [150, 170, 140], dw)); ctx.beginPath(); ctx.moveTo(p[0], p[1] + 2); for (let i = 0; i <= 40; i++) { const x = lerp(p[0], q[0], i / 40); ctx.lineTo(x, p[1] - 6 - Math.sin(i * .7) * 4 - Math.sin(i * .23) * 6); } ctx.lineTo(q[0], q[1] + 900); ctx.lineTo(p[0], p[1] + 900); ctx.closePath(); ctx.fill();
    const hz = ctx.createLinearGradient(0, p[1], 0, p[1] + 400); hz.addColorStop(0, cssc(mixc([60, 60, 80], [250, 200, 170], dw), .0)); hz.addColorStop(1, cssc(mixc([30, 34, 50], [140, 130, 140], dw), .9)); ctx.fillStyle = hz; ctx.fillRect(p[0], p[1], q[0] - p[0], 900);
    /* Almagre: los tejados de colores y la torre del reloj, diminutos */ const c = PJ(0, 0, 30000); for (let i = -6; i <= 6; i++) { ctx.fillStyle = ['rgb(214,110,80)', 'rgb(240,200,120)', 'rgb(200,90,90)', 'rgb(250,226,170)'][(i + 8) % 4]; ctx.fillRect(c[0] + i * 7 - 3, c[1] - 7 - (i % 2) * 2, 6, 6 + (i % 2) * 2); } ctx.fillStyle = 'rgb(220,190,140)'; ctx.fillRect(c[0] - 2, c[1] - 18, 4, 14); }
  { const y0 = CAM.y; CAM.y = y0 - 3200; for (let k = -6; k <= 6; k++) bill(SSX.far[(k + 30) % 5], k * 1400 + 500, 400 + (k % 3) * 300, 9000 + Math.abs(k) * 400); CAM.y = y0; }
  hplane(DRX.tjFloor, -TJ.X, TJ.X, TJ.Z0, TJ.ZE, 0);
  /* el pretil y el helipuerto */
  vplane(DRX.tjWall, [-TJ.X, TJ.ZE], [TJ.X, TJ.ZE], -70, 0);
  box3({ x0: -TJ.X, x1: TJ.X, y0: -76, y1: -70, z0: TJ.ZE - 6, z1: TJ.ZE + 10 }, { front: [170, 168, 170], top: [196, 192, 192] }); ofSombraBajo(-TJ.X, TJ.X, -70, 14, TJ.ZE - .5, .35); rinconSombra([-TJ.X, TJ.ZE], [TJ.X, TJ.ZE], { h: 0, d: 40, a: .3 });
  /* un extractor junto al pretil que echa vapor (y sus vientos de la antena) */
  put(1220, () => { sombraContacto(860, 960, 1190, 1250, { r: 16, a: .4 }); box3({ x0: 860, x1: 960, y0: -80, y1: 0, z0: 1190, z1: 1250 }, { front: [126, 128, 134], top: [150, 152, 158], left: [104, 106, 112], right: [104, 106, 112] });
    { const p = PJ(860, -80, 1189.6), q = PJ(960, -10, 1189.6), s = PS(1190); ctx.fillStyle = 'rgba(40,42,50,.55)'; for (let k = 0; k < 8; k++) ctx.fillRect(p[0] + 10 * s, p[1] + (8 + k * 7) * s, q[0] - p[0] - 20 * s, 2.4 * s); }
    if (1220 - CAM.z > 20) cil3([910, -80, 1220], [910, -112, 1220], 16, [110, 112, 118], { shine: .6 }); humoSube(t, 910, -112, 1220, { n: 7, per: 4, h: 200, r: 50, wx: 90, a: .22, col: [236, 232, 236], seed: 951 }); });
  put(1251, () => { const top = PJ(-900, -700, 1250); ctx.strokeStyle = 'rgba(50,52,60,.6)'; ctx.lineWidth = Math.max(.6 / U, .8 * PS(1250)); ctx.beginPath(); for (const [dx, dz] of [[-160, -60], [160, -60], [0, 40]]) { const b = PJ(-900 + dx, 0, 1250 + dz); ctx.moveTo(top[0], top[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); });
  { const H_ = TJ.HELI, P = poly3(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [H_.x + Math.cos(a) * H_.r, -.5, H_.z + Math.sin(a) * H_.r * .7]; })); if (P) { ctx.strokeStyle = 'rgba(250,220,80,.8)'; ctx.lineWidth = Math.max(1, 4 * PS(H_.z)); ctx.stroke(P); }
    const a = PJ(H_.x - 40, -.5, H_.z - 60), b = PJ(H_.x - 40, -.5, H_.z + 60), c = PJ(H_.x + 40, -.5, H_.z - 60), d = PJ(H_.x + 40, -.5, H_.z + 60), m = PJ(H_.x - 40, -.5, H_.z), n = PJ(H_.x + 40, -.5, H_.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.moveTo(m[0], m[1]); ctx.lineTo(n[0], n[1]); ctx.stroke(); }
  /* la antena con su luz roja */
  put(1250, () => { const b = PJ(-900, 0, 1250), p = PJ(-900, -700, 1250), s = PS(1250); ctx.strokeStyle = 'rgb(60,62,70)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); if ((t % 1.6) < .8) { ctx.fillStyle = 'rgb(255,60,50)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 60 * s, '255,50,40', .6); } });
  put(TJ.ESC.z + 60, () => granEscaner(t, o.esc || {}));
  put(TJ.CON.z + 30, () => consolaEsc(t, o.prog ?? 0, o.jam));
  if (o.items) o.items(put, t);
  flush();
  ssVeil('70,60,110', (1 - dw) * .5);
  hazEscaner(t, o.haz ?? 0, o.mirror);
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
