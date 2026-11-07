/* =====================================================================
   SALA · EL COMEDOR (planta baja, ala derecha)
   Planta (cm): x -600…600 · z 0 (fachada: 4 ventanas) … 900 · techo -420
     mesa del banquete x -420…420, z 380…560, tablero a y = -78, con mantel que cae hasta -24
     sillas de respaldo alto: 5 al fondo (z 600, se ven de frente) y 5 delante (z 340, se ven de espaldas) + cabeceras
     fondo: aparador con vajilla (x -260…260) y el bodegón encima · pared derecha (exterior): dos ventanales
     pared izquierda: la puerta al vestíbulo (z 180…320) · araña sobre la mesa
   Cada cosa de la mesa (platos, copas, candelabros, el pavo, la tarta) es una pieza suelta: saltan cuando Fermín
   corre por encima (bote = función del momento en que pasa por su x).
   ===================================================================== */
const COM = { x0: -600, x1: 600, zb: 900, h: 420, win: [-450, -150, 150, 450].map(x => ({ x0: x - 70, x1: x + 70, y0: -330, y1: -90, z: 0, cols: 2, rows: 3 })),
  sideW: [[230, 370], [560, 700]], door: [180, 320, -270], T: { x0: -420, x1: 420, z0: 380, z1: 560, y: -78 } };
const CX = {};
function sprDinChair(back, seed = 1) {   /* silla de comedor de respaldo alto tapizado: de frente (asiento visible) o de espaldas */
  const S = spr([-30, -140, 30, 2], 2), g = S.g, r = mulberry32(seed), wd = [70, 40, 26], vel = [110, 36, 46];
  g.fillStyle = cssc(wd); g.fillRect(-26, -140, 6, 140); g.fillRect(20, -140, 6, 140); g.fillRect(-26, -142, 52, 10);
  g.fillStyle = cssc(shc(wd, .1)); g.beginPath(); g.moveTo(-26, -142); g.quadraticCurveTo(0, -160, 26, -142); g.fill();
  if (!back) { const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, cssc(shc(vel, -.25))); gr.addColorStop(.5, cssc(shc(vel, .15))); gr.addColorStop(1, cssc(shc(vel, -.3))); g.fillStyle = gr; g.fillRect(-20, -130, 40, 70);
    for (let y = -124; y < -64; y += 12) for (let x = -14; x <= 14; x += 14) { g.fillStyle = 'rgba(30,8,10,.6)'; g.beginPath(); g.arc(x + (y / 12 % 2) * 7, y, 1, 0, TAU); g.fill(); }
    g.fillStyle = cssc(vel); g.fillRect(-28, -54, 56, 10); g.fillStyle = cssc(shc(vel, .2)); g.fillRect(-28, -54, 56, 3); g.fillStyle = cssc(wd); g.fillRect(-28, -44, 56, 6); }
  else { g.fillStyle = cssc(shc(wd, -.15)); g.fillRect(-20, -130, 40, 72); woodGrain(g, -18, -128, 36, 68, shc(wd, -.05), r, { gap: 1.6 }); g.fillStyle = cssc(wd); g.fillRect(-28, -50, 56, 8); }
  for (const x of [-26, 20]) g.fillRect(x, -44, 6, 44);
  g.fillStyle = 'rgba(170,160,140,.25)'; g.fillRect(-26, -150, 52, 12);
  wcTex(g, S.c.width, S.c.height, .2, .2);
  return S;
}
function sprTableItem(kind, seed = 1) {
  const r = mulberry32(seed);
  if (kind === 'plato') { const S = spr([-16, -8, 16, 1], 3), g = S.g; g.fillStyle = 'rgb(236,232,222)'; g.beginPath(); g.ellipse(0, -2.5, 15, 4.5, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(40,70,120,.6)'; g.lineWidth = .8; g.beginPath(); g.ellipse(0, -2.5, 12, 3.4, 0, 0, TAU); g.stroke(); g.fillStyle = 'rgba(120,110,90,.5)'; g.beginPath(); g.ellipse(0, -2.6, 7, 2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(160,150,130,.4)'; g.beginPath(); g.ellipse(-3, -3, 4, 1, 0, 0, TAU); g.fill(); return S; }
  if (kind === 'copa') { const S = spr([-6, -26, 6, 1], 4), g = S.g; g.fillStyle = 'rgba(220,236,240,.55)'; g.beginPath(); g.moveTo(-5, -24); g.lineTo(5, -24); g.quadraticCurveTo(5, -12, 0, -11); g.quadraticCurveTo(-5, -12, -5, -24); g.fill(); g.fillStyle = 'rgba(110,20,30,.8)'; g.beginPath(); g.moveTo(-4, -18); g.lineTo(4, -18); g.quadraticCurveTo(3.6, -12.5, 0, -12); g.quadraticCurveTo(-3.6, -12.5, -4, -18); g.fill(); g.fillStyle = 'rgba(220,236,240,.7)'; g.fillRect(-.6, -11, 1.2, 10); g.beginPath(); g.ellipse(0, -.8, 4, 1.2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(-3.4, -23, 1, 8); return S; }
  if (kind === 'botella') { const S = spr([-6, -40, 6, 1], 4), g = S.g; g.fillStyle = 'rgb(30,50,36)'; g.fillRect(-4.4, -26, 8.8, 26); g.beginPath(); g.moveTo(-4.4, -26); g.quadraticCurveTo(-4, -32, -1.4, -33); g.lineTo(1.4, -33); g.quadraticCurveTo(4, -32, 4.4, -26); g.fill(); g.fillRect(-1.4, -40, 2.8, 8); g.fillStyle = 'rgb(220,206,170)'; g.fillRect(-4.4, -18, 8.8, 9); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-3, -25, 1.2, 22); return S; }
  if (kind === 'pavo') { const S = spr([-34, -30, 34, 1], 3), g = S.g; g.fillStyle = 'rgb(214,206,190)'; g.beginPath(); g.ellipse(0, -2, 32, 6, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgb(176,140,80)'; g.lineWidth = 1; g.stroke();
    g.strokeStyle = 'rgb(226,214,190)'; g.lineWidth = 1.6; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(-16, -8); g.quadraticCurveTo(k * 3, -26, 14, -8); g.stroke(); } g.lineWidth = 3; g.beginPath(); g.moveTo(-18, -6); g.lineTo(18, -6); g.stroke(); for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 14, -8); g.lineTo(sx * 24, -16); g.stroke(); g.fillStyle = 'rgb(232,220,196)'; g.beginPath(); g.arc(sx * 25, -17, 2.6, 0, TAU); g.fill(); } cobweb(g, -10, -26, 12, .2, 1.4, .6, 3); return S; }
  if (kind === 'tarta') { const S = spr([-22, -50, 22, 1], 3), g = S.g; g.fillStyle = 'rgb(176,150,110)'; g.beginPath(); g.ellipse(0, -2, 20, 4, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(206,190,170)'; g.fillRect(-15, -22, 30, 20); g.fillStyle = 'rgb(150,140,110)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(-14 + k * 3.5, -22, 2.2, 3 + r() * 3, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(90,110,60,.6)'; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(-14 + r() * 28, -20 + r() * 16, .8 + r() * 1.8, 0, TAU); g.fill(); }
    for (let k = 0; k < 3; k++) { g.fillStyle = 'rgb(236,226,200)'; g.fillRect(-8 + k * 8 - .8, -30 + k % 2 * 2, 1.6, 8); } g.fillStyle = 'rgba(220,236,246,.22)'; g.beginPath(); g.moveTo(-20, -2); g.lineTo(-20, -36); g.quadraticCurveTo(0, -50, 20, -36); g.lineTo(20, -2); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = .8; g.stroke(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-16, -34, 2, 22); return S; }
  if (kind === 'frutero') { const S = spr([-20, -30, 20, 1], 3), g = S.g; g.fillStyle = 'rgb(186,170,140)'; g.beginPath(); g.ellipse(0, -14, 18, 4, 0, 0, TAU); g.fill(); g.fillRect(-2, -14, 4, 12); g.beginPath(); g.ellipse(0, -1.5, 8, 2, 0, 0, TAU); g.fill();
    for (let k = 0; k < 7; k++) { g.fillStyle = cssc(pick3(r, [[110, 100, 70], [90, 80, 60], [130, 110, 80], [80, 90, 60]])); g.beginPath(); g.arc(-12 + r() * 24, -18 - r() * 8, 4 + r() * 2, 0, TAU); g.fill(); } g.fillStyle = 'rgba(60,90,40,.6)'; for (let k = 0; k < 8; k++) { g.beginPath(); g.arc(-12 + r() * 24, -20 - r() * 6, .8, 0, TAU); g.fill(); } return S; }
  if (kind === 'sopera') { const S = spr([-20, -34, 20, 1], 3), g = S.g; g.fillStyle = 'rgb(232,228,216)'; g.beginPath(); g.ellipse(0, -14, 16, 12, 0, 0, PI); g.fill(); g.fillRect(-16, -16, 32, 3); g.beginPath(); g.ellipse(0, -16, 14, 8, 0, PI, TAU); g.fill(); g.fillRect(-2, -28, 4, 4); g.strokeStyle = 'rgba(40,70,120,.7)'; g.lineWidth = 1; g.beginPath(); g.ellipse(0, -10, 12, 4, 0, 0, PI); g.stroke(); for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 18, -12, 3, 4, 0, 0, TAU); g.stroke(); } return S; }
  return null;
}
function comPaint() {
  const wood = [70, 38, 26];
  CX.back = mansionWall(1200, 420, { seed: 51, paper: [[96, 26, 36], [140, 60, 62]], motif: 'stripe', wains: 110, wood, frames: [[120, 160, 80, 100], [980, 150, 90, 110]], peel: 3, water: 3 });
  CX.left = mansionWall(900, 420, { seed: 52, paper: [[96, 26, 36], [140, 60, 62]], motif: 'stripe', wains: 110, wood, peel: 2 });
  CX.right = mansionWall(900, 420, { seed: 53, paper: [[96, 26, 36], [140, 60, 62]], motif: 'stripe', wains: 110, wood, peel: 2, water: 2 });
  CX.ceil = matCoffer(1200, 900, { seed: 54, cell: 110, c: [206, 194, 170], medallion: [600, 430, 60] });
  CX.floor = matBoards(1200, 900, { seed: 55, c: [96, 58, 36] }); CX.rug = matRug(1000, 380, { seed: 56, pal: [[40, 46, 70], [110, 30, 36], [190, 150, 80], [220, 206, 176], [26, 30, 50]] });
  CX.cloth = matLinen(860, 200, { seed: 57, c: [226, 222, 210] }); { const g = CX.cloth.g, r = mulberry32(5); for (let k = 0; k < 14; k++) wcWash(g, ellP(r() * 860, r() * 200, 8 + r() * 26, 5 + r() * 14, 14), pick3(r, [[120, 40, 50], [150, 120, 80], [100, 90, 70]]), .25, { reserve: false, amt: 3, seed: k, edgeA: .5 }); }
  CX.clothSide = matLinen(860, 54, { seed: 58, c: [214, 210, 198], folds: 30 }); { const g = CX.clothSide.g; for (let x = 0; x < 860; x += 6) { g.fillStyle = 'rgba(80,70,60,.25)'; g.beginPath(); g.arc(x + 3, 54, 3, PI, TAU); g.fill(); } for (let x = 0; x < 860; x += 13) { const gr = g.createLinearGradient(x, 0, x + 13, 0); gr.addColorStop(0, 'rgba(90,80,70,.18)'); gr.addColorStop(.5, 'rgba(255,255,255,.1)'); gr.addColorStop(1, 'rgba(90,80,70,.18)'); g.fillStyle = gr; g.fillRect(x, 0, 13, 54); } }
  CX.side = matWood(520, 100, { seed: 59, c: [74, 44, 28], plank: 100 });
  CX.chairF = sprDinChair(false, 1); CX.chairB = sprDinChair(true, 2);
  CX.door = sprDoorLeaf(140, 270, [86, 52, 34], 9);
  CX.view = sprNightView(700, 420, 9); CX.curtain = sprCurtain(110, 340, [60, 30, 60], 8);
  CX.chand = sprChandelier(61, 190); CX.candel5 = sprCandelabra(5, 62); CX.candel3 = sprCandelabra(3, 63);
  /* bodegón (frutas, una liebre y una jarra) */
  CX.still = (() => { const w = 240, h = 160, S = spr([-w / 2, -h, w / 2, 0], 1.2), g = S.g, b = 12; giltFrame(g, -w / 2, -h, w, h, b, 4); const ix = -w / 2 + b, iy = -h + b, iw = w - 2 * b, ih = h - 2 * b, r = mulberry32(8);
    g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip(); const bg = g.createRadialGradient(ix + iw * .4, iy + ih * .4, 4, ix + iw * .5, iy + ih * .5, iw); bg.addColorStop(0, 'rgb(90,70,44)'); bg.addColorStop(1, 'rgb(24,18,12)'); g.fillStyle = bg; g.fillRect(ix, iy, iw, ih);
    g.fillStyle = 'rgb(110,80,50)'; g.fillRect(ix, iy + ih * .7, iw, ih * .3); wcWash(g, ellP(ix + iw * .7, iy + ih * .55, 26, 34, 18), [180, 160, 120], .95, { reserve: false, mode: 'source-over', seed: 1 });
    for (let k = 0; k < 7; k++) wcWash(g, ellP(ix + iw * (.15 + r() * .4), iy + ih * (.62 + r() * .1), 9 + r() * 6, 8 + r() * 5, 14), pick3(r, [[170, 40, 30], [200, 140, 40], [120, 140, 50], [90, 40, 80]]), .97, { reserve: false, mode: 'source-over', seed: k + 3 });
    wcWash(g, [[ix + iw * .3, iy + ih * .2], [ix + iw * .4, iy + ih * .15], [ix + iw * .45, iy + ih * .6], [ix + iw * .32, iy + ih * .62]], [110, 90, 70], .95, { reserve: false, mode: 'source-over', seed: 9 });
    g.fillStyle = 'rgba(200,160,60,.18)'; g.fillRect(ix, iy, iw, ih); g.restore(); return S; })();
  /* vajilla del aparador: platos de pie en el estante, soperas y fuentes */
  CX.china = (() => { const S = spr([-250, -150, 250, 0], 1.4), g = S.g, r = mulberry32(12); g.fillStyle = 'rgb(60,36,24)'; g.fillRect(-250, -150, 500, 150); for (const y of [-100, -50]) { g.fillStyle = 'rgb(80,50,32)'; g.fillRect(-246, y, 492, 4); }
    for (const yb of [-104, -54]) for (let x = -236; x < 236; x += 26 + r() * 8) { const rr = 10 + r() * 3; g.fillStyle = 'rgb(232,228,218)'; g.beginPath(); g.arc(x, yb - rr, rr, 0, TAU); g.fill(); g.strokeStyle = cssc(pick3(r, [[40, 70, 120], [120, 40, 50], [60, 100, 70]]), .8); g.lineWidth = 1.2; g.beginPath(); g.arc(x, yb - rr, rr * .75, 0, TAU); g.stroke(); g.fillStyle = 'rgba(40,70,120,.4)'; g.beginPath(); g.arc(x, yb - rr, rr * .3, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(220,236,246,.18)'; g.fillRect(-250, -150, 500, 150); cobweb(g, -250, -150, 30, 0, PI / 2, .5, 3); return S; })();
  /* las piezas de la mesa (posición, tipo); se reparten una vez */
  const r = mulberry32(77), items = [];
  for (let k = 0; k < 5; k++) { const x = -330 + k * 165; items.push(['plato', x, 410], ['plato', x, 530], ['copa', x + 26, 432], ['copa', x + 22, 506]); }
  items.push(['pavo', 0, 470], ['tarta', -240, 470], ['frutero', 240, 470], ['sopera', 120, 450], ['botella', -120, 440], ['botella', 330, 470], ['candel5', -110, 480], ['candel5', 330, 480]);
  CX.items = items.map(([k, x, z], i) => ({ k, x, z, S: k === 'candel5' ? CX.candel5 : sprTableItem(k, i + 3), seed: i }));
}
/* bote de una pieza cuando Fermín corre por la mesa: pass(x) = momento en que pasa por esa x (o null) */
function itemBounce(t, it, pass) { if (!pass) return [0, 0]; const tp = pass(it.x); if (tp === null || t < tp) return [0, 0]; const a = t - tp; if (a > 1.6) return [0, (hsh(it.seed, 3) - .5) * 6];
  const h = 26 * Math.abs(Math.sin(a * 9)) * Math.exp(-a * 3) * (.6 + hsh(it.seed, 1) * .6); return [h, (hsh(it.seed, 2) - .5) * .5 * Math.exp(-a * 2) * Math.sin(a * 14)]; }
/* o = {door, pass, candles (0–1), look, cast} */
function drawComedor(t, o = {}) {
  const R = COM, TB = R.T;
  hplane(CX.ceil, R.x0, R.x1, 0, R.zb, -R.h); hplane(CX.floor, R.x0, R.x1, 0, R.zb, 0); hplane(CX.rug, -500, 500, 280, 660, -.6);
  put(R.zb + 2, () => { vplane(CX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, { n: 1 }); bill(CX.still, 0, -240, R.zb - 3);
    sombraContacto(-270, 270, R.zb - 60, R.zb - 2, { a: .45, r: 16 }); box3({ x0: -270, x1: 270, y0: -96, y1: 0, z0: R.zb - 60, z1: R.zb - 2 }, { front: CX.side, top: [90, 56, 36], left: [56, 34, 22], right: [56, 34, 22] });
    bill(CX.china, 0, -96, R.zb - 40); for (const [i, x] of [-200, 200].entries()) { bill(CX.candel3, x, -96, R.zb - 30); ulLuzVelas(t, CX.candel3, x, -96, R.zb - 30, 41 + i, (o.candles ?? 0) * .7, { ext: o.ext, r: 150, dy: 70, suelo: -96, rs: 70 }); }
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const P = poly3([[sx * 270 * (k / 3 + .02) - 8, -80, R.zb - 61], [sx * 270 * (k / 3 + .02) + 8, -80, R.zb - 61], [sx * 270 * (k / 3 + .02) + 8, -76, R.zb - 61], [sx * 270 * (k / 3 + .02) - 8, -76, R.zb - 61]]); if (P) { ctx.fillStyle = 'rgb(180,140,70)'; ctx.fill(P); } } });
  put(R.zb + 1, () => {
    wallHoles(CX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, [[R.door[0], R.door[1], R.door[2], 0]]); doorX(CX.door, R.x0, R.door[0], R.door[1], R.door[2], o.door ?? 0); doorFrameX(R.x0, R.door[0], R.door[1], R.door[2]);
    wallHoles(CX.right, [R.x1, 0], [R.x1, R.zb], -R.h, 0, R.sideW.map(([a, b]) => [a, b, -360, -60]));
    for (const [a, b] of R.sideW) sideWindow(R.x1, a, b, -360, -60, CX.view, { wall: [110, 50, 56], cols: 2, rows: 4 });
  });
  for (const [a, b] of R.sideW) for (const z of [a - 20, b + 20]) put(z, () => vplaneC({ c: CX.curtain.c }, [R.x1 - 14, z + 55], [R.x1 - 14, z - 55], -354, 2, { n: 8 }));
  /* sillas del fondo (de frente) detrás de la mesa */
  for (let k = 0; k < 5; k++) { const x = -330 + k * 165; put(TB.z1 + 40, () => { sombraContacto(x - 27, x + 27, TB.z1 + 22, TB.z1 + 58, { a: .45, r: 10 }); bill(CX.chairF, x, 0, TB.z1 + 40); }); }
  /* la mesa: tablero con mantel que cae, y encima cada pieza con su bote */
  put((TB.z0 + TB.z1) / 2, () => {
    sombraContacto(TB.x0, TB.x1, TB.z0, TB.z1, { a: .6, r: 30 });
    if (CAM.y < TB.y) hplane(CX.cloth, TB.x0, TB.x1, TB.z0, TB.z1, TB.y, { n: 12 });
    vplane(CX.clothSide, [TB.x0, TB.z0], [TB.x1, TB.z0], TB.y, TB.y + 54, { n: 1 });
    for (const [x, vis] of [[TB.x0, CAM.x < TB.x0], [TB.x1, CAM.x > TB.x1]]) if (vis) vplaneC(CX.clothSide, [x, TB.z0], [x, TB.z1], TB.y, TB.y + 54, { u1: .2 });
    const its = CX.items.slice().sort((a, b) => b.z - a.z);
    for (const it of its) { const [h, rot] = itemBounce(t, it, o.pass); bill(it.S, it.x, TB.y - h, it.z, rot ? { rot, px: 0, py: -6 } : {});
      if (it.k === 'candel5') { for (const [fx, fy] of it.S.flames) candleFlame(t, it.x + fx, TB.y - h + fy, it.z, it.seed + fx, (o.candles ?? 0) * (h > 4 ? .3 : 1), { r: 220 }); if (!o.ext) ulCharco(it.x, TB.y, it.z, 120, '255,190,110', parpadeo(t, it.seed, 'vela') * (o.candles ?? 0) * (h > 4 ? .3 : 1)); } }
    if (o.onTable) o.onTable(t);
  });
  /* sillas de delante (de espaldas) y las cabeceras */
  for (let k = 0; k < 5; k++) { const x = -330 + k * 165; put(TB.z0 - 40, () => { sombraContacto(x - 27, x + 27, TB.z0 - 58, TB.z0 - 22, { a: .45, r: 10 }); bill(CX.chairB, x, 0, TB.z0 - 40); }); }
  put(470, () => { for (const x of [TB.x0 - 50, TB.x1 + 50]) sombraContacto(x - 20, x + 20, 448, 492, { a: .45, r: 10 }); bill(CX.chairF, TB.x0 - 50, 0, 470, { sx: .7 }); bill(CX.chairF, TB.x1 + 50, 0, 470, { sx: .7 }); });
  /* la araña sobre la mesa */
  put(470, () => { const sw = Math.sin(t * .8) * .015, top = PJ(0, -R.h, 470), hang = -R.h + 120, p = PJ(Math.sin(sw) * 120, hang, 470); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(.8, 1.6 * PS(470)); ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(p[0], p[1] - 40 * PS(470)); ctx.stroke(); bill(CX.chand, Math.sin(sw) * 120, hang, 470, { rot: sw, px: 0, py: -40 }); });
  comCalidad(t, o);
  if (o.cast) o.cast(t);
}
/* la pasada de calidad: el rincón de las paredes, telarañas con volumen y la luna en el aire (haces, polvo y rebote) */
function comCalidad(t, o) {
  const R = COM;
  put(R.zb + .5, () => { rinconSombra([R.x0, R.zb], [R.x1, R.zb], { h: 22, d: 30, a: .4 }); rinconSombra([R.x0, 0], [R.x0, R.zb], { h: 18, d: 26, a: .35 }); rinconSombra([R.x1, 0], [R.x1, R.zb], { h: 18, d: 26, a: .35 }); });
  put(R.zb - 2, () => { ulTelarana(t, [R.x0, -R.h, R.zb], [1, 0, 0], [0, 1, 0], [0, 0, -1], 72, 31, { ext: o.ext }); ulTelarana(t, [R.x1, -R.h, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 64, 32, { ext: o.ext }); });
  if (o.ext) return;
  const L = { y: 0, zb: R.zb, x0: R.x0, x1: R.x1 }, dS = n3([-1, .5, .3]), dF = n3([-.2, .7, .9]), wins = R.sideW.map(([a, b]) => [{ x: R.x1, z0: a, z1: b, y0: -360, y1: -60, cols: 2, rows: 4 }, dS]).concat(R.win.map(w => [w, dF]));
  for (const [w, d] of wins) { ulHaz(w, d, L, .085); ulRebote(w, d, .05, L, 300); }
  ulPolvoLuz(t, wins, { x0: R.x0, x1: R.x1, y0: -400, y1: -6, z0: 10, z1: R.zb - 10 }, { n: 320, seed: 11 });
}
function comRecv() { return COM.recv || (COM.recv = roomRecv(COM, [{ x0: COM.T.x0, x1: COM.T.x1, y0: COM.T.y, y1: 0, z0: COM.T.z0, z1: COM.T.z1 }])); }
function comMoon() { const rc = [{ t: 'h', y: 0, x0: COM.x0, x1: COM.x1, z0: 0, z1: COM.T.z0 }, { t: 'h', y: COM.T.y, x0: COM.T.x0, x1: COM.T.x1, z0: COM.T.z0, z1: COM.T.z1 }, { t: 'vz', z: COM.zb, x0: COM.x0, x1: COM.x1, y0: -COM.h, y1: 0 }], M = [];
  for (const [a, b] of COM.sideW) M.push(...moonPanes({ x: COM.x1, z0: a, z1: b, y0: -360, y1: -60, cols: 2, rows: 4 }, n3([-1, .5, .3]), rc));
  for (const W_ of COM.win) M.push(...moonPanes(W_, n3([-.2, .7, .9]), rc)); return M; }
