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
/* el ventanal de la torre: la ciudad de noche (o al amanecer) vista desde arriba */
function drVentanal(t, x0, x1, y0, y1, z, o = {}) {
  const a = PJ(x0, y0, z), b = PJ(x1, y1, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
  const night = o.night ?? 1, g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([250, 170, 130], [12, 16, 30], night))); g.addColorStop(1, cssc(mixc([255, 214, 170], [40, 46, 66], night))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const y0w = CAM.y; CAM.y = y0w - (o.up ?? 3400); for (let k = -4; k <= 4; k++) bill(SSX.far[(k + 20) % 5], k * 1600 + 300, 0, 9000); for (let k = -3; k <= 3; k++) bill(SSX.mid[(k + 12) % 4], k * 1150, 0, 4200); CAM.y = y0w;
  ctx.fillStyle = cssc(mixc([255, 214, 180], [30, 36, 60], night), .3); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore();
  const s = PS(z); ctx.fillStyle = o.frame || 'rgb(40,38,40)'; for (let x = x0; x <= x1 + 1; x += 160) { const p = PJ(x, y0, z), q = PJ(x, y1, z); ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, q[1] - p[1]); } }
/* =========================== LA SALA DE LA JUNTA =========================== */
const JU = { X: 520, ZB: 800, Z0: -200, CEIL: -280, WIN: { x0: -480, x1: 480, y0: -250, y1: -60 }, SCR: { x0: -200, x1: 200, y0: -250, y1: -120 }, TABLE: { x0: -110, x1: 110, z0: 280, z1: 680, top: -52 } };
function juntaPaint() {
  DRX.juWood = matWood(1040, 280, { seed: 930, c: [70, 44, 34], plank: 70 }); DRX.juSide = matWood(1000, 280, { seed: 931, c: [60, 38, 30], plank: 70 }); texShade(DRX.juWood, [40, 30, 50], .35); texShade(DRX.juSide, [40, 30, 50], .4);
  DRX.juFloor = (() => { const T = tex(1040, 1000, .5), g = T.g; g.fillStyle = 'rgb(70,22,30)'; g.fillRect(0, 0, 1040, 1000); for (let y = 0; y < 1000; y += 40) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, 1040, 20); } return T; })();
  DRX.juCeil = matWash(1040, 1000, [40, 34, 36], { seed: 932 });
}
/* drawJunta: o.screen (función (g, w, h, t) que pinta la pantalla), o.items, o.fx, o.flash (destello del escáner 0…1) */
function drawJunta(t, o = {}) {
  lightsBegin(); T0();
  const X = JU.X, ZB = JU.ZB, Wn = JU.WIN, S = JU.SCR;
  hplane(DRX.juCeil, -X, X, JU.Z0, ZB, JU.CEIL); hplane(DRX.juFloor, -X, X, JU.Z0, ZB, 0); drSides(DRX.juSide, X, JU.Z0, ZB, JU.CEIL);
  vplane(DRX.juWood, [-X, ZB], [X, ZB], JU.CEIL, 0);
  drVentanal(t, Wn.x0, Wn.x1, Wn.y0, Wn.y1, ZB - 1, { night: 1 });
  /* la pantalla colgada delante del ventanal */
  { const a = PJ(S.x0, S.y0, ZB - 40), b = PJ(S.x1, S.y1, ZB - 40), w = b[0] - a[0], h = b[1] - a[1]; ctx.fillStyle = 'rgb(16,16,20)'; ctx.fillRect(a[0] - 4 * PS(ZB), a[1] - 4 * PS(ZB), w + 8 * PS(ZB), h + 8 * PS(ZB));
    if (o.screen) { if (!DRX.juScr) DRX.juScr = mk(480, 156); const c = DRX.juScr, g = c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); o.screen(g, 480, 156, t); g.restore(); ctx.drawImage(c, a[0], a[1], w, h); LGT(a[0] + w / 2, a[1] + h / 2, w * .9, '170,200,255', .35); } }
  /* la mesa larga, de madera oscura con brillo */
  put(JU.TABLE.z1, () => { const T = JU.TABLE; box3({ x0: T.x0, x1: T.x1, y0: T.top - 5, y1: T.top, z0: T.z0, z1: T.z1 }, { front: [50, 30, 24], top: [86, 54, 40], left: [40, 24, 20], right: [40, 24, 20] }); box3({ x0: -40, x1: 40, y0: T.top, y1: 0, z0: T.z0 + 40, z1: T.z1 - 40 }, { front: [30, 20, 18], left: [26, 16, 14], right: [26, 16, 14] });
    const P = poly3([[T.x0 + 10, T.top - 5.2, T.z0 + 10], [T.x1 - 10, T.top - 5.2, T.z0 + 10], [T.x1 - 10, T.top - 5.2, T.z1 - 10], [T.x0 + 10, T.top - 5.2, T.z1 - 10]]); if (P) { ctx.fillStyle = 'rgba(160,190,255,.08)'; ctx.fill(P); } });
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
function vestibuloPaintDR() {
  DRX.veFloor = matMarble(1400, 1100, { seed: 940, c: [176, 178, 182] }); DRX.veWall = matPlaster(1400, 360, { seed: 941, c: [150, 152, 158], cracks: 0 }); DRX.veSide = matPlaster(1100, 360, { seed: 942, c: [136, 138, 144], cracks: 0 }); DRX.veCeil = matWash(1400, 1100, [190, 192, 196], { seed: 943 });
}
/* el arco escáner: o.scan 0…1 (la cortina de luz baja), o.done (el letrero COPIA REALIZADA), o.slot 0…1 (la ranura de atrás se abre) */
function arcoEscaner(t, o = {}) { const A = VE.ARCO, z = A.z, s = PS(z);
  for (const x of [A.x - A.w / 2 - 14, A.x + A.w / 2]) box3({ x0: x, x1: x + 14, y0: -A.h, y1: 0, z0: z - 12, z1: z + 12 }, { front: [90, 94, 104], left: [70, 74, 84], right: [70, 74, 84], top: [120, 124, 134] });
  box3({ x0: A.x - A.w / 2 - 14, x1: A.x + A.w / 2 + 14, y0: -A.h - 26, y1: -A.h, z0: z - 12, z1: z + 12 }, { front: [80, 84, 94], top: [120, 124, 134], left: [60, 64, 72], right: [60, 64, 72] });
  const p = PJ(A.x, -A.h - 13, z - 13); ctx.fillStyle = o.done ? (Math.floor(t * 6) % 2 ? 'rgb(120,255,170)' : 'rgb(40,90,60)') : 'rgb(255,180,60)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.done ? 'COPIA REALIZADA' : 'ESCÁNER DE VISITAS', p[0], p[1]);
  const sc = clamp(o.scan ?? 0); if (sc > 0 && sc < 1) { const y = -A.h + sc * A.h, a = PJ(A.x - A.w / 2, y, z), b = PJ(A.x + A.w / 2, y, z); ctx.fillStyle = 'rgba(150,240,255,.9)'; ctx.fillRect(a[0], a[1] - 2 * s, b[0] - a[0], 4 * s); LGT((a[0] + b[0]) / 2, a[1], 140 * s, '150,240,255', .8); const q = PJ(A.x - A.w / 2, -A.h, z); ctx.fillStyle = 'rgba(150,240,255,.12)'; ctx.fillRect(q[0], q[1], b[0] - q[0], a[1] - q[1]); }
}
/* la máquina de la ranura, detrás del arco (va aparte en la lista: detrás de la copia que sale) */
function maquinaRanura(t, o = {}) {
  box3({ x0: VE.SLOT.x - 50, x1: VE.SLOT.x + 50, y0: -110, y1: 0, z0: VE.SLOT.z, z1: VE.SLOT.z + 50 }, { front: [100, 104, 112], top: [130, 134, 142], left: [80, 84, 90], right: [80, 84, 90] });
  const sl = clamp(o.slot ?? 0), m = PJ(VE.SLOT.x - 30, -70, VE.SLOT.z - 1), n = PJ(VE.SLOT.x + 30, -66 + sl * 60, VE.SLOT.z - 1); ctx.fillStyle = sl > .05 ? 'rgb(20,20,24)' : 'rgb(50,52,58)'; ctx.fillRect(m[0], m[1], n[0] - m[0], Math.max(2, n[1] - m[1]));
  const lbl = PJ(VE.SLOT.x, -90, VE.SLOT.z - 1); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 7 * PS(VE.SLOT.z))}px "Bebas Neue", sans-serif`; ctx.fillText('SALIDA DE COPIAS', lbl[0], lbl[1]); }
function drawVestibuloDR(t, o = {}) {
  lightsBegin(); T0();
  const X = VE.X, ZB = VE.ZB;
  hplane(DRX.veCeil, -X, X, VE.Z0, ZB, VE.CEIL); hplane(DRX.veFloor, -X, X, VE.Z0, ZB, 0); drSides(DRX.veSide, X, VE.Z0, ZB, VE.CEIL);
  vplane(DRX.veWall, [-X, ZB], [X, ZB], VE.CEIL, 0);
  /* el rótulo SINERGIA S.A. y el ascensor */
  { const p = PJ(-120, -290, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(60,62,70)'; ctx.font = `${Math.max(4, 60 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A.', p[0], p[1]); ctx.font = `600 ${Math.max(3, 14 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('Torre central · 60 plantas · sin sorpresas', p[0], p[1] + 40 * s); }
  { const L = VE.LIFT, open = clamp(o.lift ?? 0), a = PJ(L.x0, -230, ZB - 1), b = PJ(L.x1, 0, ZB - 1), w = b[0] - a[0], s = PS(ZB); ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, w + 16 * s, b[1] - a[1] + 8 * s); ctx.fillStyle = 'rgb(255,226,170)'; ctx.fillRect(a[0], a[1], w, b[1] - a[1]);
    ctx.fillStyle = 'rgb(170,174,184)'; ctx.fillRect(a[0], a[1], w / 2 * (1 - open), b[1] - a[1]); ctx.fillRect(a[0] + w / 2 + w / 2 * open, a[1], w / 2 * (1 - open), b[1] - a[1]); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(a[0] + w / 2 - .5 * s, a[1], 1 * s, b[1] - a[1]);
    const n = PJ((L.x0 + L.x1) / 2, -250, ZB - 1); ctx.fillStyle = 'rgb(255,180,60)'; ctx.font = `700 ${Math.max(3, 12 * s)}px "Space Mono", monospace`; ctx.fillText(o.floor ?? '0', n[0], n[1]); }
  /* el mostrador de seguridad */
  put(VE.DESK.z0, () => { const D = VE.DESK; box3({ x0: D.x0, x1: D.x1, y0: D.top, y1: 0, z0: D.z0, z1: D.z1 }, { front: [60, 62, 70], top: [96, 98, 106], right: [50, 52, 58] }); const p = PJ((D.x0 + D.x1) / 2, D.top + 20, D.z0 - 1), s = PS(D.z0); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 12 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SEGURIDAD', p[0], p[1]); });
  /* plantas de plástico gris y bancos */
  for (const x of [-640, 620]) put(ZB - 40, () => { const p = PJ(x, 0, ZB - 40), s = PS(ZB); ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(p[0] - 14 * s, p[1] - 30 * s, 28 * s, 30 * s); ctx.fillStyle = 'rgb(130,136,130)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 6 * s, p[1] - (40 + (3 - Math.abs(i - 3)) * 10) * s, 5 * s, 16 * s, (i - 3) * .3, 0, TAU); ctx.fill(); } });
  put(VE.ARCO.z + 12, () => arcoEscaner(t, o.arco || {})); put(VE.SLOT.z + 50, () => maquinaRanura(t, o.arco || {}));
  if (o.items) o.items(put, t);
  flush();
  for (const x of [-400, 0, 400]) { const p = PJ(x, VE.CEIL + 20, 450); LGT(p[0], p[1] + 80, 320 * PS(450), '230,236,255', .1); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== LA COPISTERÍA CENTRAL (PLANTA 50) =========================== */
const CP5 = { X: 760, ZB: 1000, Z0: -200, CEIL: -280, WIN: { x0: -700, x1: 700, y0: -250, y1: -110 }, DUPLEX: { x: 0, z: 800 }, ROWS: [[-560, 420], [-560, 640], [560, 420], [560, 640]] };
function copisteriaPaint() { if (!SSX.ofFloor) oficinaPaint(); }
/* una copiadora pequeña (las de fila), mirando hacia el pasillo */
function copiadoraFila(t, x, z, k = 0) { box3({ x0: x - 50, x1: x + 50, y0: -70, y1: 0, z0: z - 34, z1: z + 34 }, { front: [206, 206, 202], top: [70, 76, 86], left: [170, 170, 168], right: [170, 170, 168] }); const s = PS(z), p = PJ(x + 30, -56, z - 35); ctx.fillStyle = (Math.floor(t * 2 + k) % 3) ? 'rgb(120,220,150)' : 'rgb(40,90,60)'; ctx.fillRect(p[0] - 4 * s, p[1] - 2 * s, 8 * s, 4 * s);
  const q = PJ(x - 54, -36, z); ctx.fillStyle = 'rgb(246,246,240)'; ctx.fillRect(q[0] - 8 * s, q[1] - 2 * s, 12 * s, 3 * s); }
function paleFolios(x, z, n = 5) { for (let i = 0; i < n; i++) box3({ x0: x - 30, x1: x + 30, y0: -(i + 1) * 12, y1: -i * 12, z0: z - 20, z1: z + 20 }, { front: i % 2 ? [236, 236, 230] : [246, 246, 240], top: [252, 252, 248], left: [220, 220, 214] }); const p = PJ(x, -n * 6, z - 21), s = PS(z); ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(p[0] - 30 * s, p[1] - 1 * s, 60 * s, 2 * s); }
function drawCopisteria(t, o = {}) {
  lightsBegin(); T0();
  const X = CP5.X, ZB = CP5.ZB, Wn = CP5.WIN;
  hplane(SSX.ofCeil, -X, X, CP5.Z0, ZB, CP5.CEIL); hplane(SSX.ofFloor, -X, X, CP5.Z0, ZB, 0); drSides(SSX.ofSide, X, CP5.Z0, ZB, CP5.CEIL);
  vplane(SSX.ofWall, [-X, ZB], [X, ZB], CP5.CEIL, Wn.y0, { v1: 1 - Wn.y0 / CP5.CEIL }); vplane(SSX.ofWall, [-X, ZB], [X, ZB], Wn.y1, 0, { v0: 1 - Wn.y1 / CP5.CEIL });
  drVentanal(t, Wn.x0, Wn.x1, Wn.y0, Wn.y1, ZB - 1, { night: o.night ?? 1, frame: 'rgb(150,154,160)', up: 2800 });
  { const p = PJ(0, -266, ZB - 1), s = PS(ZB); ctx.fillStyle = 'rgb(70,72,80)'; ctx.font = `${Math.max(4, 16 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PLANTA 50 · COPISTERÍA CENTRAL · TODO POR DUPLICADO', p[0], p[1]); }
  for (const z of [200, 480, 760]) for (const x of [-450, 0, 450]) { const P = poly3([[x - 90, CP5.CEIL + .5, z - 20], [x + 90, CP5.CEIL + .5, z - 20], [x + 90, CP5.CEIL + .5, z + 20], [x - 90, CP5.CEIL + .5, z + 20]]); if (P) { ctx.fillStyle = 'rgb(246,250,255)'; ctx.fill(P); } }
  for (const [x, z] of CP5.ROWS) put(z + 34, () => copiadoraFila(t, x, z, x * .01 + z));
  for (const [x, z, n] of [[-300, 900, 6], [320, 900, 4], [-680, 880, 7], [660, 860, 5]]) put(z + 20, () => paleFolios(x, z, n));
  if (o.items) o.items(put, t);
  flush();
  ssVeil('70,80,130', o.night === 0 ? 0 : .3);
  for (const z of [200, 480, 760]) for (const x of [-450, 0, 450]) { const p = PJ(x, CP5.CEIL + 40, z); LGT(p[0], p[1], 300 * PS(z), '226,236,255', .07); }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* =========================== EL TEJADO DE LA TORRE AL AMANECER =========================== */
const TJ = { Z0: -800, ZE: 1300, X: 1200, ESC: { x: 200, z: 900 }, CON: { x: -380, z: 640 }, HELI: { x: -200, z: 1000, r: 220 } };
function tejadoPaint() { DRX.tjFloor = matGravel(2400, 1200, { seed: 950 }); texShade(DRX.tjFloor, [120, 90, 110], .3); DRX.tjWall = matConcrete(2400, 80, { seed: 951, c: [150, 150, 156], slab: 120 }); }
/* el Gran Escáner: base con ruedas sobre un raíl, brazo y la barra de luz apuntando al horizonte (a Almagre).
   o.power 0…1 (se calienta), o.jam (atascado: folios y humo), o.recoil (sacudida) */
function granEscaner(t, o = {}) { const E = TJ.ESC, z = E.z, s = PS(z), pw = clamp(o.power ?? 0), sh = (o.recoil ?? 0) * Math.sin(t * 46) * 4;
  /* el raíl */ { const a = PJ(E.x - 400, -.5, z + 40), b = PJ(E.x + 400, -.5, z + 40); ctx.strokeStyle = 'rgb(90,90,96)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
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
function consolaEsc(t, prog, jam) { const C = TJ.CON, z = C.z; box3({ x0: C.x - 70, x1: C.x + 70, y0: -80, y1: 0, z0: z - 30, z1: z + 30 }, { front: [80, 84, 92], top: [100, 104, 112], left: [60, 64, 70], right: [60, 64, 70] });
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
