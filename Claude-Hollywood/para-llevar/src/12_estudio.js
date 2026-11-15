/* =====================================================================
   ¿PARA LLEVAR? · EL ESTUDIO DE TEO DE NOCHE (viernes, 23:12)
   La habitación es la de «Entre el Vapor y el Bit» (30_estudio.js y 31_utileria.js, sin tocar); aquí van las piezas
   que allí vivían en los archivos de escena (cama, mesita, reloj, estantería, escritorio, cuadros, la ventana de noche),
   sin sus tiempos fijos, y lo nuevo: el flexo, la fila de vasos de la semana y el despertador que se pone a las 06:30.
   ===================================================================== */
const NIGHT = { x0: -540, x1: -462, z0: 650, z1: 726, top: -56 };
const DSK = { x0: 320, x1: 470, z0: 690, z1: 760, top: -76 };
/* por la ventana: azoteas de noche, la luna y el neón del Hotel Medialuna (el de la película original) */
function estudioOutsideNight(neon) {
  const T = tex(700, 360, 1.2), g = T.g, r = mulberry32(55);
  const sk = g.createLinearGradient(0, 0, 0, 360); sk.addColorStop(0, 'rgb(8,12,32)'); sk.addColorStop(.7, 'rgb(28,32,70)'); sk.addColorStop(1, 'rgb(60,50,90)'); g.fillStyle = sk; g.fillRect(0, 0, 700, 360);
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(230,236,255,${.3 + r() * .6})`; g.fillRect(r() * 700, r() * 200, 1, 1); }
  const mg = g.createRadialGradient(560, 80, 6, 560, 80, 70); mg.addColorStop(0, 'rgba(220,230,255,.5)'); mg.addColorStop(1, 'rgba(220,230,255,0)'); g.fillStyle = mg; g.fillRect(490, 10, 140, 140); g.fillStyle = 'rgb(236,238,250)'; g.beginPath(); g.arc(560, 80, 16, 0, TAU); g.fill();
  let x = -10; while (x < 700) { const w = 50 + r() * 90, h = 70 + r() * 110; g.fillStyle = 'rgb(30,30,52)'; g.fillRect(x, 360 - h, w, h); for (let k = 0; k < 10; k++) if (r() < .45) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},140,${.5 + r() * .4})`; g.fillRect(x + 6 + r() * (w - 14), 360 - h + 8 + r() * (h - 20), 5, 7); } x += w + 6; }
  x = -20; while (x < 700) { const w = 80 + r() * 120, h = 40 + r() * 70; g.fillStyle = 'rgb(16,16,30)'; g.fillRect(x, 360 - h, w, h); x += w + 10; }
  g.fillStyle = 'rgb(20,20,34)'; g.fillRect(170, 150, 270, 90); g.font = '46px "Pacifico", cursive'; g.textAlign = 'center';
  if (neon) { g.shadowColor = 'rgba(80,255,255,1)'; g.shadowBlur = 18; g.fillStyle = 'rgb(170,255,255)'; g.fillText('Medialuna', 318, 212); g.shadowColor = 'rgba(255,80,220,1)'; g.fillStyle = 'rgb(255,170,240)'; g.strokeStyle = 'rgb(255,170,240)'; g.lineWidth = 5; g.beginPath(); g.arc(200, 190, 22, PI * .3, PI * 1.7); g.stroke(); g.shadowBlur = 0; }
  else { g.fillStyle = 'rgba(120,130,150,.5)'; g.fillText('Medialuna', 318, 212); g.strokeStyle = 'rgba(130,110,130,.5)'; g.lineWidth = 5; g.beginPath(); g.arc(200, 190, 22, PI * .3, PI * 1.7); g.stroke(); }
  g.font = '700 13px "Josefin Sans", sans-serif'; g.fillStyle = neon ? 'rgb(255,200,240)' : 'rgba(150,140,160,.6)'; g.fillText('H O T E L', 318, 168);
  return T;
}
const neonOn = t => { const c = (t * .37) % 1, k = Math.floor(t * 18); return c < .82 ? true : (hsh(k, 3) > .55); };
function estudioNochePaint() { estudioPaint(); utileriaPaint(); estudioSol(true); ESX.outN1 = estudioOutsideNight(true); ESX.outN0 = estudioOutsideNight(false); }
/* ---------- muebles ---------- */
function drawBedN() {
  vplane(PROPS.head, [BED.x0, BED.z1], [BED.x0, BED.z0], -122, 0); amb3([[BED.x0, -122, BED.z1], [BED.x0, -122, BED.z0], [BED.x0, 0, BED.z0], [BED.x0, 0, BED.z1]], .38);
  box3({ x0: BED.x0, x1: BED.x1, y0: -30, y1: 0, z0: BED.z0, z1: BED.z1 }, { front: PROPS.woodA, right: PROPS.woodB, top: [120, 80, 52] });
  box3({ x0: BED.x0 + 4, x1: BED.x1 - 4, y0: BED.top, y1: -30, z0: BED.z0 + 4, z1: BED.z1 - 4 }, { front: PROPS.mattress, right: PROPS.mattress, top: PROPS.mattTop });
  bill(PROPS.pillow[0], BED.x0 + 46, BED.top, BED.z1 - 40); bill(PROPS.pillow[1], BED.x0 + 40, BED.top, BED.z0 + 60);
}
/* el despertador Kronotek: texto de 7 segmentos, parpadeo y su luz roja */
function drawClockN(txt, blinkOn = true, alarm = false) {
  const N = NIGHT; box3({ x0: N.x0, x1: N.x1, y0: N.top, y1: 0, z0: N.z0, z1: N.z1 }, { front: PROPS.night, right: PROPS.woodB, top: PROPS.woodA });
  const x0 = -526, x1 = -478, z = 682, y0 = -80, y1 = -56;
  box3({ x0, x1, y0, y1, z0: z, z1: z + 18 }, { top: [56, 56, 62], right: [36, 36, 40] }); vplane(PROPS.clock, [x0, z], [x1, z], y0, y1);
  const a = PJ(x0 + 3, y0 + 3, z), b = PJ(x1 - 3, y0 + 16, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const A = toPx(a), B = toPx(b), hp = (B[1] - A[1]) * .78;
  seg7(ctx, txt, A[0] + (B[0] - A[0]) * .1, A[1] + (B[1] - A[1]) * .11, hp, blinkOn ? 'rgb(255,60,48)' : 'rgba(120,20,20,.6)', 'rgba(90,14,14,.35)'); ctx.restore(); T0();
  if (blinkOn) { const c = PJ((x0 + x1) / 2, y0 + 9, z); LGT(c[0], c[1], (alarm ? 90 : 50) * PS(z), '255,60,40', alarm ? .7 : .35); }
}
function drawShelfN() {
  const X0 = 90, X1 = 300, Z0 = 726, Z1 = 760, Y0 = -228;
  box3({ x0: X0, x1: X1, y0: Y0, y1: 0, z0: Z0, z1: Z1 }, { front: PROPS.shelf, left: PROPS.woodB, top: [110, 74, 50] });
  amb3([[X0, Y0, Z0], [X1, Y0, Z0], [X1, 0, Z0], [X0, 0, Z0]], .28);
}
function drawDeskN() {
  const { x0: X0, x1: X1, z0: Z0, z1: Z1, top: Y0 } = DSK, wood = PROPS.woodA;
  for (const [x, z] of [[X0 + 4, Z0 + 4], [X1 - 8, Z0 + 4], [X0 + 4, Z1 - 8], [X1 - 8, Z1 - 8]]) box3({ x0: x, x1: x + 5, y0: Y0 + 4, y1: 0, z0: z, z1: z + 5 }, { front: [86, 56, 38], left: [70, 46, 32], right: [70, 46, 32] });
  box3({ x0: X0, x1: X1, y0: Y0 + 4, y1: Y0 + 14, z0: Z0 + 2, z1: Z1 }, { front: wood });
  box3({ x0: X0 - 2, x1: X1 + 2, y0: Y0, y1: Y0 + 4, z0: Z0, z1: Z1 }, { front: [92, 60, 40], top: PROPS.desk, left: [80, 52, 36] });
  amb3([[X0 - 2, Y0, Z0], [X1 + 2, Y0, Z0], [X1 + 2, Y0 + 14, Z0], [X0 - 2, Y0 + 14, Z0]], .3);
}
function drawWallDecorN() {
  bill(PROPS.cuts, -240, -112, 756); bill(PROPS.knives, -95, -150, 756);
  bill(PROPS.diploma, 655, -206, 757); bill(PROPS.jacket, 498, -196, 757);
}
/* el flexo: base, dos brazos y la pantalla; k = encendido (0–1); su luz cálida cae sobre el escritorio */
function flexo(t, k = 1) {
  const bx = 452, bz = 742, y = DSK.top, j = [bx - 8, y - 46, bz - 6], hd = [bx - 44, y - 64, bz - 14], P = (x, yy, z) => PJ(x, yy, z), s = PS(bz);
  ctx.fillStyle = 'rgb(40,46,52)'; const b0 = P(bx, y, bz); ctx.beginPath(); ctx.ellipse(b0[0], b0[1], 12 * s, 4 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(54,60,66)'; ctx.lineWidth = Math.max(1, 2.6 * s); ctx.beginPath(); ctx.moveTo(...P(bx, y - 2, bz)); ctx.lineTo(...P(...j)); ctx.lineTo(...P(hd[0] + 8, hd[1], hd[2])); ctx.stroke();
  const h = P(...hd); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(.5); ctx.fillStyle = 'rgb(46,52,58)'; ctx.beginPath(); ctx.moveTo(-14 * s, 0); ctx.lineTo(14 * s, 0); ctx.lineTo(8 * s, -10 * s); ctx.lineTo(-8 * s, -10 * s); ctx.closePath(); ctx.fill();
  if (k > .05) { ctx.fillStyle = `rgba(255,236,190,${.9 * k})`; ctx.beginPath(); ctx.ellipse(0, 0, 12 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  if (k > .02) { const c = P(hd[0] - 10, y - 2, hd[2] - 10); LGT(c[0], c[1], 150 * s, '255,214,150', .75 * k); LGT(h[0], h[1], 60 * s, '255,240,200', .5 * k); noxGlow(c[0], c[1], 240 * s, k); }
}
/* un hueco en el velo de la habitación (la luz del flexo «abre» la oscuridad); en este archivo, el velo es un multiply con huecos */
let ROOMV = null;
function noxGlow(x, y, r, k) { if (!ROOMV) return; ROOMV.push([x, y, r, k]); }
/* un vaso de papel de Molienda sobre el escritorio (de pie o tumbado), con o sin tapa */
function vasoPapel(x, z, o = {}) {
  const y = DSK.top, s = PS(z), p = PJ(x, y, z), h = 26 * s, w0 = 7 * s, w1 = 9.5 * s;
  ctx.save(); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot);
  ctx.fillStyle = 'rgb(244,240,232)'; ctx.beginPath(); ctx.moveTo(-w0, 0); ctx.lineTo(w0, 0); ctx.lineTo(w1, -h); ctx.lineTo(-w1, -h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(176,120,80)'; ctx.fillRect(-w1 * .92, -h * .62, w1 * 1.84, h * .3);   // la funda de cartón
  ctx.fillStyle = 'rgb(214,176,96)'; ctx.fillRect(-w1 * .3, -h * .55, w1 * .6, h * .16);
  if (o.heart) { ctx.fillStyle = 'rgb(214,70,100)'; heartPath(ctx, 0, -h * .2, 3.2 * s); ctx.fill(); }
  if (o.lid !== false) { ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(-w1 - 1 * s, -h - 3 * s, 2 * w1 + 2 * s, 3.4 * s); ctx.fillRect(-w1 * .7, -h - 5 * s, w1 * 1.4, 2.4 * s); }
  else { ctx.fillStyle = 'rgb(120,80,50)'; ctx.beginPath(); ctx.ellipse(0, -h, w1, 2.4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* corazón (para vasos, servilletas, la espuma): centro (x, y) y radio r */
function heartPath(g, x, y, r) { g.beginPath(); g.moveTo(x, y + r * 1.1); g.bezierCurveTo(x - r * 1.9, y - r * .2, x - r * .9, y - r * 1.6, x, y - r * .5); g.bezierCurveTo(x + r * .9, y - r * 1.6, x + r * 1.9, y - r * .2, x, y + r * 1.1); g.closePath(); }
/* ---------- la habitación entera ---------- */
function drawEstudioN(t, o = {}) {
  const on = neonOn(t), save = ESX.out; ESX.out = on ? ESX.outN1 : ESX.outN0;
  ESX.occWall = monOcc(t, 0); SOL.dyn = []; ESX.occFloor = [];
  estudioShell(t); ESX.out = save;
  drawWallDecorN();
  put(740, drawShelfN); put(725, drawDeskN); put(705, () => drawMonstera(t, 0)); put(700, drawBedN); put(735, () => drawClockN(o.clock || '23:12', o.clockBlink ?? true, o.alarm));   // la mesita está detrás de la cama, a su izquierda: va antes (con 690 se pintaba encima)
  put(626, () => bill(PROPS.clothes, -185, 0, 626));
  put(741, () => flexo(t, o.lamp ?? 1));
  if (o.cups) for (const C of o.cups) put(C.z, () => vasoPapel(C.x, C.z, C));
  if (o.items) o.items(put, t);
  const room = { x0: -560, x1: 700, y0: -290, y1: -5, z0: 300, z1: 755 };
  dustPut(dustAmbient(t, room, 160, 3), { bands: [[0, 560], [560, 650], [650, 2000]], dim: .1, bright: 1 });
  flush();
  /* el neón se cuela por la ventana: cian y magenta que tartamudean */
  if (on) { const c = PJ(-540, -160, 490), zk = Math.max(1, CAM.zoom), s = PS(490) / zk, mg = (Math.floor(t * .5) % 2) ? '255,90,220' : '90,255,255'; LGT(c[0], c[1], 300 * s, mg, .24 / zk); }
}
function sceneEstudioN(t, cam, o = {}) {
  estudioSol(true); SOL.on = 1; SOL.ambA = .25; camSet(cam);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#05060f'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  lightsBegin(); T0(); ROOMV = []; drawEstudioN(t, o);
  /* la noche: multiply azul, con un hueco cálido donde da el flexo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(118,126,190)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  for (const [x, y, r, k] of ROOMV) { const q = toPx([x, y]), R = r * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R); g.addColorStop(0, `rgba(170,136,80,${.75 * Math.min(1, k)})`); g.addColorStop(1, 'rgba(150,120,70,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - R, q[1] - R, 2 * R, 2 * R); ctx.restore(); T0(); }
  ROOMV = null;
  if (o.after) o.after(t);
  lightsComp(0);
  postFx(t, { tone: [214, 214, 255], vig: .72 });
}
