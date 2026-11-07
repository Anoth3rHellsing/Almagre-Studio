/* =====================================================================
   SALA · LA BIBLIOTECA (planta baja, ala izquierda)
   Planta (cm): x -600…600 · z 0 (fachada: 4 ventanas) … 900 · techo -420
     fondo: estanterías hasta el techo (z 865…900) con la escalera rodante; chimenea de mármol en el centro (x -110…110)
     pared izquierda (exterior): dos ventanales con cortinas de terciopelo (z 230…370 y 560…700); Fermín se esconde
       tras la cortina del segundo · pared derecha: estanterías y la puerta al vestíbulo (z 180…320)
     muebles: butaca de Don Evaristo junto al fuego (x 190, z 690), butaca tapada con sábana (x -260, z 520),
       escritorio con lámpara (x 330, z 360), globo terráqueo (x -380, z 330), alfombra persa grande
   ===================================================================== */
const BIB = { x0: -600, x1: 600, zb: 900, h: 420, shelf: 36, win: [-450, -150, 150, 450].map(x => ({ x0: x - 70, x1: x + 70, y0: -330, y1: -90, z: 0, cols: 2, rows: 3 })),
  sideW: [[230, 370], [560, 700]], door: [180, 320, -270], fire: { x0: -110, x1: 110 }, chair: { x: 190, z: 690 }, sheet: { x: -260, z: 520 }, desk: { x: 300, z: 360 }, globe: { x: -400, z: 320 } };
const BX = {};
/* ---------- lomos de libros, uno a uno ---------- */
function matBooks(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.3), g = T.g, r = mulberry32(o.seed ?? 41), wood = o.wood || [70, 42, 28], SH = o.sh ?? 38;
  woodGrain(g, 0, 0, w, h, shc(wood, -.15), r, { gap: 2.6, knots: false });
  const LEATHER = [[110, 30, 32], [42, 54, 92], [40, 72, 50], [150, 104, 60], [36, 30, 30], [120, 70, 40], [90, 40, 70], [176, 150, 110], [70, 60, 40], [150, 60, 40]];
  for (let y = 8; y < h - 4; y += SH) {
    const yb = y + SH - 4;
    /* fondo del estante en sombra y la tabla */
    g.fillStyle = 'rgb(26,16,12)'; g.fillRect(4, y, w - 8, SH - 4);
    for (let x = 6; x < w - 8;) {
      const k = r();
      if (k < .05) { x += 4 + r() * 16; continue; }   // hueco
      if (k < .1) {   /* libros acostados en pila */
        const bw = 18 + r() * 10; let yy = yb; for (let q = 0; q < 2 + (r() * 4 | 0); q++) { const bh = 3 + r() * 2.5, c = pick3(r, LEATHER); g.fillStyle = cssc(c); g.fillRect(x + r() * 3, yy - bh, bw - r() * 4, bh); g.fillStyle = 'rgba(220,190,120,.5)'; g.fillRect(x + 2, yy - bh * .6, bw * .2, .6); yy -= bh; } x += bw + 1; continue; }
      if (k < .115 && o.props !== false) {   /* un objeto: reloj de arena, calavera, vela, búho disecado */
        const kind = r() < .45 ? 2 : r() < .5 ? 0 : r() < .6 ? 3 : 1, cx = x + 8;
        if (kind === 0) { g.fillStyle = 'rgb(150,110,60)'; g.fillRect(cx - 6, yb - 2, 12, 2); g.fillRect(cx - 6, yb - 20, 12, 2); g.fillStyle = 'rgba(220,230,236,.6)'; g.beginPath(); g.moveTo(cx - 5, yb - 18); g.lineTo(cx + 5, yb - 18); g.lineTo(cx, yb - 10); g.lineTo(cx + 5, yb - 2); g.lineTo(cx - 5, yb - 2); g.lineTo(cx, yb - 10); g.fill(); g.fillStyle = 'rgb(220,190,120)'; g.fillRect(cx - 3, yb - 6, 6, 4); }
        else if (kind === 1) { g.fillStyle = 'rgb(226,218,196)'; g.beginPath(); g.ellipse(cx, yb - 9, 7, 8, 0, 0, TAU); g.fill(); g.fillRect(cx - 4, yb - 4, 8, 4); g.fillStyle = 'rgb(30,24,20)'; g.beginPath(); g.ellipse(cx - 2.6, yb - 9, 1.8, 2.2, 0, 0, TAU); g.ellipse(cx + 2.6, yb - 9, 1.8, 2.2, 0, 0, TAU); g.fill(); }
        else if (kind === 2) { g.fillStyle = 'rgb(150,110,50)'; g.fillRect(cx - 5, yb - 3, 10, 3); g.fillStyle = 'rgb(236,230,210)'; g.fillRect(cx - 2, yb - 16, 4, 13); }
        else { g.fillStyle = 'rgb(110,84,60)'; g.beginPath(); g.ellipse(cx, yb - 12, 7, 11, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(240,200,80)'; g.beginPath(); g.arc(cx - 2.6, yb - 17, 2, 0, TAU); g.arc(cx + 2.6, yb - 17, 2, 0, TAU); g.fill(); g.fillStyle = '#000'; g.fillRect(cx - 3, yb - 17.5, 1, 1); g.fillRect(cx + 2, yb - 17.5, 1, 1); }
        x += 18; continue; }
      const bw = 2.2 + r() * 4.6, bh = (SH - 6) * (.62 + r() * .36), c = shc(pick3(r, LEATHER), (r() - .5) * .25), lean = r() < .06 ? (r() - .5) * .5 : 0;
      g.save(); g.translate(x, yb); g.rotate(lean);
      const gr = g.createLinearGradient(0, 0, bw, 0); gr.addColorStop(0, cssc(shc(c, -.3))); gr.addColorStop(.35, cssc(shc(c, .12))); gr.addColorStop(1, cssc(shc(c, -.35))); g.fillStyle = gr; g.fillRect(0, -bh, bw, bh);
      if (bw > 3) { g.fillStyle = 'rgba(226,190,110,.7)'; g.fillRect(0, -bh + 3, bw, .5); g.fillRect(0, -bh + 4.4, bw, .3); g.fillRect(0, -4, bw, .5); if (r() < .6) { g.fillStyle = 'rgba(236,210,150,.55)'; g.fillRect(bw * .25, -bh * .7, bw * .5, bh * .25); } }
      g.fillStyle = 'rgba(160,150,130,.25)'; g.fillRect(0, -bh, bw, 1);   // polvo arriba
      g.restore();
      x += bw + .3 + (lean ? 2 : 0);
    }
    /* la tabla del estante y su canto */
    woodGrain(g, 0, yb, w, 4, wood, r, { gap: 1.2, knots: false }); g.fillStyle = 'rgba(255,226,190,.2)'; g.fillRect(0, yb, w, .7); g.fillStyle = 'rgba(160,150,130,.4)'; g.fillRect(0, yb - .6, w, .6);
    if (r() < .35) cobweb(g, 4 + r() * (w - 40), y, 14 + r() * 10, 0, PI * (.3 + r() * .4), .45, y + 3);
  }
  /* montantes cada 120 cm y la cornisa de arriba */
  for (let x = 0; x <= w; x += o.bay ?? 120) { woodGrain(g, x - 3, 0, 6, h, wood, r, { gap: 2, knots: false }); g.fillStyle = 'rgba(255,226,190,.18)'; g.fillRect(x - 3, 0, 1, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 2, 0, 1, h); }
  g.fillStyle = cssc(shc(wood, -.2)); g.fillRect(0, 0, w, 8);
  wcTex(g, T.c.width, T.c.height, .22, .22);
  return T;
}
/* butaca Chesterfield de cuero (botones capitoné) vista de tres cuartos */
function sprChester(c = [104, 40, 30], seed = 1, flip = false) {
  const S = spr([-60, -100, 60, 2], 1.6), g = S.g, r = mulberry32(seed);
  const leather = (pts, k) => { const P = pPolys([pts]), b = bbx(pts), gr = g.createLinearGradient(b[0], b[1], b[2], b[3]); gr.addColorStop(0, cssc(shc(c, .15 + k))); gr.addColorStop(1, cssc(shc(c, -.3 + k))); g.fillStyle = gr; g.fill(P); g.strokeStyle = cssc(shc(c, -.5), .6); g.lineWidth = .8; g.stroke(P); return P; };
  leather([[-50, -96], [50, -96], [54, -40], [-54, -40]], 0);   // respaldo
  const back = [[-50, -96], [50, -96], [54, -40], [-54, -40]]; g.save(); g.clip(pPolys([back])); for (let y = -88; y < -40; y += 9) for (let x = -48 + (y / 9 % 2) * 5; x < 52; x += 10) { g.fillStyle = 'rgba(30,10,8,.6)'; g.beginPath(); g.arc(x, y, 1.1, 0, TAU); g.fill(); g.strokeStyle = 'rgba(30,10,8,.25)'; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + 4.5); g.moveTo(x, y); g.lineTo(x - 5, y + 4.5); g.stroke(); } g.restore();
  leather([[-48, -46], [48, -46], [52, -18], [-52, -18]], .1);   // asiento
  for (const sx of [-1, 1]) { leather([[sx * 44, -70], [sx * 60, -72], [sx * 62, -8], [sx * 44, -8]].map(p => [p[0], p[1]]), -.05); g.fillStyle = cssc(shc(c, .05)); g.beginPath(); g.ellipse(sx * 52, -71, 9, 6, 0, 0, TAU); g.fill(); }   // brazos enrollados
  leather([[-52, -18], [52, -18], [50, -6], [-50, -6]], -.15);
  g.fillStyle = 'rgb(40,24,16)'; for (const x of [-46, 42]) g.fillRect(x, -6, 5, 8);
  g.fillStyle = 'rgba(255,240,220,.12)'; g.beginPath(); g.ellipse(-20, -84, 22, 6, -.2, 0, TAU); g.fill();
  wcTex(g, S.c.width, S.c.height, .2, .2);
  return S;
}
function sprGlobe() {
  const S = spr([-40, -130, 40, 2], 1.6), g = S.g; g.strokeStyle = 'rgb(80,52,34)'; g.lineWidth = 4; for (const a of [-1, 0, 1]) { g.beginPath(); g.moveTo(0, -46); g.lineTo(a * 30, 0); g.stroke(); }
  g.fillStyle = 'rgb(96,62,40)'; g.fillRect(-4, -60, 8, 18);
  const gr = g.createRadialGradient(-10, -100, 4, 0, -92, 34); gr.addColorStop(0, 'rgb(236,214,160)'); gr.addColorStop(1, 'rgb(150,120,70)'); g.fillStyle = gr; g.beginPath(); g.arc(0, -92, 32, 0, TAU); g.fill();
  const r = mulberry32(5); for (let k = 0; k < 7; k++) wcWash(g, ellP(-20 + r() * 40, -110 + r() * 40, 6 + r() * 10, 4 + r() * 8, 12), [120, 140, 90], .8, { reserve: false, mode: 'source-over', amt: 2, seed: k, edge: false });
  g.strokeStyle = 'rgba(80,60,30,.5)'; g.lineWidth = .6; for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(0, -92, 32, Math.abs(k) * 8 + 1, 0, 0, TAU); g.stroke(); }
  g.strokeStyle = 'rgb(176,130,60)'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, -92, 36, -PI * .95, PI * .05); g.stroke();
  return S;
}
function bibPaint() {
  const wood = [72, 44, 30];
  BX.books = matBooks(1200, 420, { seed: 41 }); BX.booksR = matBooks(900, 420, { seed: 42 });
  BX.left = mansionWall(900, 420, { seed: 43, paper: [[70, 30, 34], [120, 60, 56]], wains: 110, wood, peel: 2, water: 2 });
  BX.ceil = matCoffer(1200, 900, { seed: 44, cell: 100, c: [150, 110, 80], medallion: [600, 400, 50] });
  BX.floor = matBoards(1200, 900, { seed: 45, c: [104, 66, 42] });
  BX.rug = matRug(560, 380, { seed: 46 });
  BX.marble = matMarble(260, 200, { seed: 47, c: [210, 206, 196], veins: 20 });
  BX.door = sprDoorLeaf(140, 270, [86, 52, 34], 7);
  BX.chair = sprChester([104, 40, 30], 3); BX.chair2 = sprChester([60, 70, 50], 4);
  BX.sheet = sprSheet('sillon', 9); BX.globe = sprGlobe();
  BX.curtain = sprCurtain(110, 340, [110, 20, 34], 5); BX.curtainB = sprCurtain(110, 340, [110, 20, 34], 6);
  BX.view = sprNightView(700, 420, 7);
  BX.desk = matWood(160, 76, { seed: 48, c: [80, 48, 30], plank: 76 });
  BX.candel = sprCandelabra(3, 8); BX.pMar = sprPortrait('mar', 170, 120, 49);
  BX.lamp = (() => { const S = spr([-14, -42, 14, 2], 3), g = S.g; g.fillStyle = 'rgb(176,130,60)'; g.fillRect(-1.5, -30, 3, 30); g.fillRect(-8, -3, 16, 3); g.fillStyle = 'rgb(40,110,70)'; g.beginPath(); g.moveTo(-13, -30); g.lineTo(13, -30); g.lineTo(9, -40); g.lineTo(-9, -40); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-9, -39, 4, 8); return S; })();
  BX.papers = (() => { const S = spr([-50, -20, 50, 2], 2), g = S.g, r = mulberry32(3); for (let k = 0; k < 6; k++) { g.save(); g.translate(-30 + r() * 60, -6 - r() * 8); g.rotate((r() - .5) * .8); g.fillStyle = 'rgb(236,226,200)'; g.fillRect(-10, -7, 20, 14); g.fillStyle = 'rgba(60,50,40,.4)'; for (let l = 0; l < 5; l++) g.fillRect(-8, -5 + l * 2.4, 16 - r() * 5, .5); g.restore(); } g.fillStyle = 'rgb(30,30,40)'; g.fillRect(14, -10, 6, 8); g.fillStyle = 'rgb(240,236,220)'; g.beginPath(); g.moveTo(17, -10); g.lineTo(26, -26); g.lineTo(19, -10); g.fill(); return S; })();
}
/* el fuego frío del fantasma: lenguas azules que no calientan (función de t) */
function ghostFire(t, x, z, k = 1) {
  if (k < .01) return; const p = PJ(x, -6, z), s = PS(z);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const ph = hsh(i, 3) * 9, sp = .8 + hsh(i, 4) * .8, u = ((t * sp * .9 + ph) % 1), h = (28 + hsh(i, 5) * 34) * (1 - u * .5) * s, xo = (hsh(i, 6) - .5) * 120 * s + Math.sin(t * 3 + ph) * 6 * s, w = (5 + hsh(i, 7) * 6) * s * (1 - u * .4);
    const col = hsh(i, 8) < .5 ? '140,200,255' : '120,255,220', a = .26 * k * (1 - u);
    ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.moveTo(p[0] + xo - w, p[1]); ctx.quadraticCurveTo(p[0] + xo - w * .3, p[1] - h * .6, p[0] + xo + Math.sin(t * 6 + ph) * w, p[1] - h); ctx.quadraticCurveTo(p[0] + xo + w * .3, p[1] - h * .5, p[0] + xo + w, p[1]); ctx.fill(); }
  ctx.restore();
  noxCircle(p[0], p[1] - 30 * s, 260 * s, .6 * k, .15); LGF(p[0], p[1] - 30 * s, 300 * s, '130,200,255', .22 * k);
}
/* o = {door, fire, curtain: (z, temblor), evaristo: {x, z, f}, sheetOn, look, cast} */
function drawBiblioteca(t, o = {}) {
  const R = BIB, ZS = R.zb - R.shelf;
  hplane(BX.ceil, R.x0, R.x1, 0, R.zb, -R.h);
  hplane(BX.floor, R.x0, R.x1, 0, R.zb, 0);
  hplane(BX.rug, -300, 260, 300, 680, -.6);
  /* fondo: estanterías hasta el techo (frente a z 864) con la chimenea en medio */
  put(R.zb, () => {
    const u = x => (x - R.x0) / (R.x1 - R.x0);
    vplane(BX.books, [R.x0, ZS], [R.fire.x0 - 30, ZS], -R.h, 0, { u1: u(R.fire.x0 - 30) });
    vplane(BX.books, [R.fire.x1 + 30, ZS], [R.x1, ZS], -R.h, 0, { u0: u(R.fire.x1 + 30) });
    vplane(BX.books, [R.fire.x0 - 30, ZS], [R.fire.x1 + 30, ZS], -R.h, -240, { u0: u(R.fire.x0 - 30), u1: u(R.fire.x1 + 30), v1: 180 / 420 });
    /* pared de yeso detrás de la repisa con el cuadro del mar */
    const P = poly3([[R.fire.x0 - 30, -240, ZS], [R.fire.x1 + 30, -240, ZS], [R.fire.x1 + 30, 0, ZS], [R.fire.x0 - 30, 0, ZS]]); if (P) { ctx.fillStyle = 'rgb(70,34,36)'; ctx.fill(P); }
    bill(BX.pMar, 0, -130, ZS - 2);
    /* costados de los montantes: dan profundidad a la estantería cuando la cámara está de lado */
    for (let x = R.x0 + 120; x < R.x1; x += 120) { if (x > R.fire.x0 - 40 && x < R.fire.x1 + 40) continue; const vis = CAM.x < x ? -1 : 1, P2 = poly3([[x + vis * 3, -R.h, ZS], [x + vis * 3, -R.h, R.zb], [x + vis * 3, 0, R.zb], [x + vis * 3, 0, ZS]]); if (P2) { ctx.fillStyle = 'rgb(46,28,20)'; ctx.fill(P2); } }
  });
  /* chimenea de mármol: jambas, dintel, repisa, hogar y el fuego frío */
  put(R.zb - 40, () => {
    const F = R.fire, zf = ZS - 30;
    box3({ x0: F.x0 - 30, x1: F.x0, y0: -160, y1: 0, z0: zf, z1: ZS }, { front: BX.marble, right: [170, 166, 156] }); box3({ x0: F.x1, x1: F.x1 + 30, y0: -160, y1: 0, z0: zf, z1: ZS }, { front: BX.marble, left: [170, 166, 156] });
    box3({ x0: F.x0 - 30, x1: F.x1 + 30, y0: -190, y1: -160, z0: zf, z1: ZS }, { front: BX.marble, bottom: [150, 146, 136] });
    box3({ x0: F.x0 - 44, x1: F.x1 + 44, y0: -200, y1: -190, z0: zf - 14, z1: ZS }, { front: [190, 186, 176], top: [214, 210, 200], bottom: [120, 116, 110] });
    const H = poly3([[F.x0, -160, ZS], [F.x1, -160, ZS], [F.x1, 0, ZS], [F.x0, 0, ZS]]); if (H) { ctx.fillStyle = 'rgb(20,16,16)'; ctx.fill(H); }
    hplane(BX.marble, F.x0 - 50, F.x1 + 50, zf - 50, zf, -1.2);
    /* morillos y ceniza */
    for (const x of [F.x0 + 40, F.x1 - 40]) box3({ x0: x - 3, x1: x + 3, y0: -30, y1: 0, z0: ZS - 30, z1: ZS - 4 }, { front: [40, 36, 36], left: [30, 28, 28] });
    ghostFire(t, 0, ZS - 18, o.fire ?? 1);
    bill(BX.candel, F.x0 - 10, -200, zf - 6); candleFlame(t, F.x0 - 10 + BX.candel.flames[1][0], -200 + BX.candel.flames[1][1], zf - 6, 3, o.candle ?? 0);
  });
  /* escalera rodante apoyada en la estantería de la derecha del fondo */
  put(ZS - 30, () => { const x0 = 360, P = new Path2D(), L = (p, q) => { const a = PJ(...p), b = PJ(...q); P.moveTo(...a); P.lineTo(...b); };
    for (const dx of [0, 46]) L([x0 + dx, -R.h + 30, ZS - 6], [x0 + dx + 70, 0, ZS - 150]);
    for (let k = 1; k < 12; k++) { const u = k / 12; L([x0 + u * 70, lerp(-R.h + 30, 0, u), lerp(ZS - 6, ZS - 150, u)], [x0 + 46 + u * 70, lerp(-R.h + 30, 0, u), lerp(ZS - 6, ZS - 150, u)]); }
    L([R.x0 + 10, -R.h + 30, ZS - 6], [R.x1 - 10, -R.h + 30, ZS - 6]);
    ctx.strokeStyle = 'rgb(132,92,56)'; ctx.lineWidth = Math.max(1, 3.4 * PS(ZS - 60)); ctx.lineCap = 'round'; ctx.stroke(P); });
  /* pared izquierda (exterior) con los dos ventanales; derecha: estanterías y la puerta */
  put(R.zb + 1, () => {
    wallHoles(BX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, R.sideW.map(([a, b]) => [a, b, -360, -60]));
    for (const [a, b] of R.sideW) sideWindow(R.x0, a, b, -360, -60, BX.view, { wall: [110, 60, 56], cols: 2, rows: 4, broken: a > 400 });
    const uR = z => z / R.zb, D = R.door;
    vplaneC(BX.booksR, [R.x1 - R.shelf, 0], [R.x1 - R.shelf, D[0] - 20], -R.h, 0, { u0: 0, u1: uR(D[0] - 20) });
    vplaneC(BX.booksR, [R.x1 - R.shelf, D[1] + 20], [R.x1 - R.shelf, R.zb], -R.h, 0, { u0: uR(D[1] + 20), u1: 1 });
    vplaneC(BX.booksR, [R.x1 - R.shelf, D[0] - 20], [R.x1 - R.shelf, D[1] + 20], -R.h, D[2] - 20, { u0: uR(D[0] - 20), u1: uR(D[1] + 20), v1: (R.h + D[2] - 20) / R.h });
    holeReveal('x', R.x1 - R.shelf, D[0] - 20, D[1] + 20, D[2] - 20, 0, R.shelf, [70, 44, 30]);
    doorX(BX.door, R.x1, D[0], D[1], D[2], o.door ?? 0);
  });
  /* cortinas de terciopelo junto a los ventanales (la segunda tiembla si Fermín está detrás) */
  for (const [i, [a, b]] of R.sideW.entries()) for (const [k, z] of [[0, a - 20], [1, b + 20]]) put(z, () => { const sh = i === 1 && k === 0 && o.curtainShake ? Math.sin(t * 40) * o.curtainShake * 2 : 0;
    const P = PJ(R.x0 + 14, 0, z), s = PS(z), S = k ? BX.curtainB : BX.curtain; const w = S.box[2] - S.box[0], hh = S.box[3] - S.box[1];
    ctx.save(); const a0 = PJ(R.x0 + 14, -380, z - 55), a1 = PJ(R.x0 + 14, -380, z + 55), b0 = PJ(R.x0 + 14, 0, z - 55);
    vplaneC({ c: S.c }, [R.x0 + 14 + sh, z - 55], [R.x0 + 14 - sh, z + 55], -354, 2, { n: 8 }); ctx.restore(); });
  /* muebles */
  put(R.chair.z, () => { sombraContacto(R.chair.x - 56, R.chair.x + 56, R.chair.z - 26, R.chair.z + 22, { a: .55, r: 16 }); bill(BX.chair, R.chair.x, 0, R.chair.z); if (o.evaristo) o.evaristo(); });
  put(R.chair.z + 60, () => { sombraContacto(60, 110, 700, 750, { a: .4, r: 10 }); box3({ x0: 60, x1: 110, y0: -60, y1: -56, z0: 700, z1: 750 }, { front: [80, 50, 32], top: [96, 62, 40] }); box3({ x0: 82, x1: 88, y0: -56, y1: 0, z0: 722, z1: 728 }, { front: [60, 38, 24] }); });
  put(R.sheet.z, () => { sombraContacto(R.sheet.x - 56, R.sheet.x + 56, R.sheet.z - 26, R.sheet.z + 22, { a: .55, r: 16 }); bill(o.sheetOn !== false ? BX.sheet : BX.chair2, R.sheet.x, 0, R.sheet.z); });
  put(R.globe.z, () => { sombraContacto(R.globe.x - 30, R.globe.x + 30, R.globe.z - 18, R.globe.z + 18, { a: .45, r: 10, round: true }); bill(BX.globe, R.globe.x, 0, R.globe.z); });
  put(R.desk.z, () => { const D = R.desk; sombraContacto(D.x - 80, D.x + 80, D.z, D.z + 80, { a: .45, r: 14 }); box3({ x0: D.x - 80, x1: D.x + 80, y0: -78, y1: -72, z0: D.z, z1: D.z + 80 }, { front: [70, 42, 28], top: [44, 70, 50], left: [60, 36, 24] });
    for (const x of [D.x - 74, D.x + 60]) box3({ x0: x, x1: x + 14, y0: -72, y1: 0, z0: D.z + 4, z1: D.z + 76 }, { front: BX.desk, left: [56, 34, 22], right: [56, 34, 22] });
    bill(BX.papers, D.x - 10, -78, D.z + 40); bill(BX.lamp, D.x + 50, -78, D.z + 50); });
  bibCalidad(t, o);
  if (o.cast) o.cast(t);
}
/* la pasada de calidad: el rincón de las paredes, telarañas con volumen, el fuego frío que alumbra el suelo y la luna en el aire */
function bibCalidad(t, o) {
  const R = BIB, ZS = R.zb - R.shelf;
  put(R.zb - 1, () => { rinconSombra([R.x0, ZS], [R.x1 - R.shelf, ZS], { h: 22, d: 30, a: .4 }); rinconSombra([R.x0, 0], [R.x0, ZS], { h: 18, d: 26, a: .35 }); rinconSombra([R.x1 - R.shelf, 0], [R.x1 - R.shelf, ZS], { h: 18, d: 26, a: .35 }); });
  put(ZS - 2, () => { ulTelarana(t, [R.x0, -R.h, ZS], [1, 0, 0], [0, 1, 0], [0, 0, -1], 70, 21, { ext: o.ext }); ulTelarana(t, [R.x1 - R.shelf, -R.h, ZS], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 60, 22, { ext: o.ext }); });
  if (o.ext) return;
  const fire = o.fire ?? 1; if (fire > .01) { const f = flick(t, 7) * fire; ulCharco(0, 0, ZS - 100, 220, '130,200,255', 1.4 * f, .35); ulCharco(0, 0, ZS - 45, 100, '150,230,255', 1.2 * f, .35); }
  const L = { y: 0, zb: ZS, x0: R.x0, x1: R.x1 - R.shelf }, dS = n3([1, .55, .25]), W = R.sideW.map(([a, b]) => ({ x: R.x0, z0: a, z1: b, y0: -360, y1: -60, cols: 2, rows: 4 })), wins = W.map(w => [w, dS]).concat(R.win.map(w => [w, BIB_MOON]));
  for (const [w, d] of wins) { ulHaz(w, d, L, .085); ulRebote(w, d, .05, L, 300); }
  ulPolvoLuz(t, wins, { x0: R.x0, x1: R.x1 - R.shelf, y0: -400, y1: -6, z0: 10, z1: ZS - 10 }, { n: 320, seed: 9 });
}
function bibRecv() { return BIB.recv || (BIB.recv = roomRecv({ ...BIB, zb: BIB.zb - BIB.shelf }, [{ x0: 110, x1: 270, y0: -100, y1: 0, z0: 650, z1: 730 }])); }
const BIB_MOON = n3([.25, .7, .9]);
/* la luna entra por los ventanales de la pared izquierda (de lado) y por los de la fachada (detrás de la cámara) */
function bibMoon() { const rc = [{ t: 'h', y: 0, x0: BIB.x0, x1: BIB.x1, z0: 0, z1: BIB.zb - BIB.shelf }, { t: 'vz', z: BIB.zb - BIB.shelf, x0: BIB.x0, x1: BIB.x1, y0: -BIB.h, y1: 0 }], M = [];
  for (const [a, b] of BIB.sideW) M.push(...moonPanes({ x: BIB.x0, z0: a, z1: b, y0: -360, y1: -60, cols: 2, rows: 4 }, n3([1, .55, .25]), rc));
  for (const W_ of BIB.win) M.push(...moonPanes(W_, BIB_MOON, rc));
  return M; }
