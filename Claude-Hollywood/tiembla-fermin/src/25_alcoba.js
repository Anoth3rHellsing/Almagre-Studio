/* =====================================================================
   SALA · LA ALCOBA (primer piso, ala derecha, segunda mitad) y EL CUARTO DE PITUCA (la torre)
   Alcoba (cm): x -350…350 · z 0 (fachada: 2 ventanas en x -150 y 150) … 800 · techo -380
     cama con dosel en el centro del fondo (x -130…130, z 520…780): columnas torneadas, cielo de terciopelo, cortinas
     recogidas, colcha, almohadas y faldón hasta el suelo (debajo se esconde Fermín) · tocador con espejo ovalado (x -260, z 600) ·
     mecedora que se mece sola (x 220, z 360) · baúl a los pies de la cama · repisa con muñecas · ventana en la pared derecha
   Cuarto de Pituca (torre): x -250…250 · z 0 (fachada: ventana redonda) … 500 · techo -320
     caballito de balancín, casa de muñecas, camita con colcha de retales, baúl de juguetes, móvil de estrellas, canicas
   ===================================================================== */
const ALC = { x0: -350, x1: 350, zb: 800, h: 380, win: [-150, 150].map(x => ({ x0: x - 70, x1: x + 70, y0: -310, y1: -60, z: 0, cols: 2, rows: 4 })), sideW: [[300, 440]], door: [220, 360, -250],
  bed: { x0: -130, x1: 130, z0: 520, z1: 780, top: -62 }, rock: { x: 220, z: 360 } };
const PIT = { x0: -250, x1: 250, zb: 500, h: 320, win: [{ x0: -60, x1: 60, y0: -250, y1: -130, z: 0, cols: 2, rows: 2, round: true }] };
const AX = {};
function sprDoll(seed) {
  const S = spr([-12, -42, 12, 2], 4), g = S.g, r = mulberry32(seed), dress = pick3(r, [[150, 60, 80], [60, 90, 140], [200, 180, 150], [90, 120, 80]]);
  g.fillStyle = cssc(dress); g.beginPath(); g.moveTo(-10, 0); g.lineTo(-6, -24); g.lineTo(6, -24); g.lineTo(10, 0); g.fill(); g.fillStyle = 'rgb(240,226,214)'; g.beginPath(); g.arc(0, -31, 7, 0, TAU); g.fill();
  g.fillStyle = cssc(pick3(r, [[90, 50, 30], [220, 190, 110], [30, 24, 20]])); g.beginPath(); g.arc(0, -33, 7.5, PI, TAU); g.fill(); g.fillRect(-7.5, -33, 2.4, 10); g.fillRect(5.1, -33, 2.4, 10);
  g.fillStyle = 'rgb(20,20,30)'; g.beginPath(); g.arc(-2.6, -31, 1.4, 0, TAU); g.arc(2.6, -31, 1.4, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,80,90,.6)'; g.beginPath(); g.arc(-4.4, -28.5, 1.2, 0, TAU); g.arc(4.4, -28.5, 1.2, 0, TAU); g.fill();
  if (r() < .4) { g.strokeStyle = 'rgba(40,30,30,.8)'; g.lineWidth = .5; g.beginPath(); g.moveTo(-1, -38); g.lineTo(2, -32); g.lineTo(0, -28); g.stroke(); }   // porcelana rajada
  return S;
}
function sprRocker() {
  const S = spr([-46, -120, 46, 6], 2), g = S.g, w = [96, 60, 38];
  g.strokeStyle = cssc(w); g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, -2); g.quadraticCurveTo(0, 10, 44, -2); g.stroke();
  for (const x of [-30, 26]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 2, -44); g.stroke(); }
  g.lineWidth = 5; g.beginPath(); g.moveTo(-32, -44); g.lineTo(32, -44); g.stroke(); g.beginPath(); g.moveTo(-28, -44); g.lineTo(-34, -116); g.moveTo(24, -44); g.lineTo(18, -116); g.stroke();
  g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-31 + k * 1, -60 - k * 12); g.lineTo(21 - k * 1, -60 - k * 12); g.stroke(); }
  g.fillStyle = 'rgba(200,190,170,.85)'; g.beginPath(); g.moveTo(-26, -50); g.lineTo(18, -50); g.lineTo(14, -100); g.lineTo(-30, -96); g.fill(); g.strokeStyle = 'rgba(150,120,100,.6)'; g.lineWidth = .6; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-24, -56 - k * 7); g.lineTo(14, -56 - k * 7); g.stroke(); }   // mantita tejida
  return S;
}
function alcPaint() {
  const P = [[206, 170, 170], [176, 120, 130]], wood = [214, 200, 186];
  AX.back = mansionWall(700, 380, { seed: 81, paper: P, motif: 'floral', wains: 80, wood, frames: [[60, 100, 60, 80]], peel: 3, water: 2 });
  AX.left = mansionWall(800, 380, { seed: 82, paper: P, motif: 'floral', wains: 80, wood }); AX.right = mansionWall(800, 380, { seed: 83, paper: P, motif: 'floral', wains: 80, wood, peel: 2 });
  AX.ceil = matWash(700, 800, [226, 214, 206], { seed: 84, d: .6 }); { const g = AX.ceil.g; for (let k = 0; k < 3; k++) wcWash(g, ellP(200 + k * 160, 200 + k * 140, 80, 60, 20), [170, 140, 110], .3, { reserve: false, amt: 6, seed: k }); cobweb(g, 0, 0, 60, 0, PI / 2, .5, 2); cobweb(g, 700, 0, 50, PI / 2, PI, .5, 3); }
  AX.floor = matBoards(700, 800, { seed: 85, c: [130, 90, 60] }); AX.rug = matRug(300, 220, { seed: 86, pal: [[200, 170, 150], [110, 60, 70], [90, 110, 120], [240, 230, 214], [140, 90, 90]] });
  AX.quilt = matLinen(260, 260, { seed: 87, c: [214, 196, 200] }); { const g = AX.quilt.g, r = mulberry32(3); for (let y = 0; y < 260; y += 26) for (let x = 0; x < 260; x += 26) { g.fillStyle = cssc(pick3(r, [[190, 120, 130], [160, 170, 190], [220, 200, 170], [150, 110, 120]]), .55); g.fillRect(x + 2, y + 2, 22, 22); g.strokeStyle = 'rgba(80,60,60,.5)'; g.setLineDash([2, 2]); g.strokeRect(x + 2, y + 2, 22, 22); g.setLineDash([]); } }
  AX.velvet = matWash(300, 40, [120, 40, 60], { seed: 88 }); AX.skirt = matLinen(260, 62, { seed: 89, c: [200, 180, 186], folds: 26 });
  AX.door = sprDoorLeaf(140, 250, [214, 206, 190], 15); AX.view = sprNightView(500, 400, 15);
  AX.curtain = sprCurtain(80, 330, [120, 40, 60], 12);
  AX.pillow = (() => { const S = spr([-36, -22, 36, 2], 2.4), g = S.g; g.fillStyle = 'rgb(240,234,226)'; g.beginPath(); g.ellipse(0, -10, 34, 11, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(150,130,130,.5)'; g.lineWidth = 1; g.stroke(); for (let k = 0; k < 18; k++) { g.fillStyle = 'rgba(200,190,190,.6)'; g.beginPath(); g.arc(-32 + k * 3.8, -1 + Math.sin(k) * 1, 1.6, 0, TAU); g.fill(); } return S; })();
  AX.vanity = (() => { const S = spr([-60, -200, 60, 2], 1.8), g = S.g, w = [200, 186, 170]; g.fillStyle = cssc(w); g.fillRect(-56, -80, 112, 10); for (const x of [-52, 44]) g.fillRect(x, -70, 8, 70); g.fillStyle = cssc(shc(w, -.15)); g.fillRect(-50, -70, 100, 26);
    g.fillStyle = 'rgb(196,156,70)'; g.beginPath(); g.ellipse(0, -138, 38, 52, 0, 0, TAU); g.fill(); const gr = g.createLinearGradient(-30, -180, 30, -100); gr.addColorStop(0, 'rgb(90,100,120)'); gr.addColorStop(1, 'rgb(40,46,60)'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -138, 32, 46, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.ellipse(-12, -152, 8, 22, -.3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(230,236,240,.6)'; g.lineWidth = .7; g.beginPath(); g.moveTo(8, -170); g.lineTo(16, -140); g.lineTo(6, -112); g.stroke();
    for (const [x, c] of [[-36, [120, 160, 140]], [-22, [200, 140, 160]], [30, [220, 200, 120]]]) { g.fillStyle = cssc(c, .8); g.fillRect(x - 3, -92, 6, 12); g.fillStyle = 'rgb(196,156,70)'; g.fillRect(x - 2, -95, 4, 3); }
    g.fillStyle = 'rgb(150,120,90)'; g.beginPath(); g.ellipse(10, -82, 10, 2.4, 0, 0, TAU); g.fill(); return S; })();
  AX.rocker = sprRocker(); AX.dolls = [1, 2, 3, 4].map(sprDoll);
  AX.cand = sprCandelabra(1, 19);
  AX.chest = matWood(120, 50, { seed: 90, c: [100, 64, 40], plank: 25 }); { const g = AX.chest.g; g.fillStyle = 'rgb(60,56,56)'; for (const x of [8, 108]) g.fillRect(x, 0, 4, 50); g.fillStyle = 'rgb(196,156,70)'; g.fillRect(56, 18, 8, 10); }
  /* cuarto de Pituca */
  AX.pitBack = mansionWall(500, 320, { seed: 91, paper: [[150, 180, 200], [236, 226, 160]], motif: 'floral', wains: 70, wood: [230, 220, 200], peel: 2 });
  AX.pitSide = mansionWall(500, 320, { seed: 92, paper: [[150, 180, 200], [236, 226, 160]], motif: 'floral', wains: 70, wood: [230, 220, 200] });
  AX.pitFloor = matBoards(500, 500, { seed: 93, c: [150, 110, 76] }); AX.pitCeil = matWash(500, 500, [214, 222, 236], { seed: 94, d: .6 }); { const g = AX.pitCeil.g; for (let k = 0; k < 40; k++) { const x = (k * 97) % 500, y = (k * 61) % 500; g.fillStyle = 'rgba(240,220,120,.8)'; g.beginPath(); for (let q = 0; q < 10; q++) { const a = q / 10 * TAU, rr = q % 2 ? 2 : 5; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); } }
  AX.horse = (() => { const S = spr([-60, -110, 60, 4], 2), g = S.g; g.strokeStyle = 'rgb(140,90,50)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-58, -4); g.quadraticCurveTo(0, 12, 58, -4); g.stroke();
    g.fillStyle = 'rgb(236,226,206)'; g.beginPath(); g.ellipse(0, -52, 36, 16, 0, 0, TAU); g.fill(); for (const x of [-26, -14, 14, 26]) g.fillRect(x - 3, -44, 6, 42); g.beginPath(); g.moveTo(26, -60); g.lineTo(42, -96); g.lineTo(58, -92); g.lineTo(54, -78); g.lineTo(38, -56); g.fill();
    g.fillStyle = 'rgb(120,40,40)'; for (let k = 0; k < 8; k++) { g.beginPath(); g.ellipse(32 + k * 1.5, -94 + k * 5, 4, 2.5, .8, 0, TAU); g.fill(); } g.fillStyle = 'rgb(60,30,30)'; g.beginPath(); g.moveTo(-36, -54); g.quadraticCurveTo(-56, -40, -50, -20); g.lineTo(-44, -38); g.fill();
    g.fillStyle = 'rgb(160,40,50)'; g.fillRect(-12, -70, 26, 10); g.fillStyle = '#000'; g.beginPath(); g.arc(48, -88, 1.8, 0, TAU); g.fill(); return S; })();
  AX.dollhouse = (() => { const S = spr([-60, -130, 60, 2], 2), g = S.g, r = mulberry32(5); g.fillStyle = 'rgb(214,200,176)'; g.fillRect(-56, -96, 112, 96); g.fillStyle = 'rgb(140,60,50)'; g.beginPath(); g.moveTo(-62, -94); g.lineTo(0, -130); g.lineTo(62, -94); g.fill();
    for (let fy = 0; fy < 2; fy++) for (let fx = 0; fx < 2; fx++) { const x = -50 + fx * 52, y = -88 + fy * 44; g.fillStyle = cssc(pick3(r, [[200, 150, 150], [150, 180, 200], [220, 210, 160]])); g.fillRect(x, y, 48, 38); g.fillStyle = 'rgb(120,80,50)'; g.fillRect(x, y + 34, 48, 4); g.fillStyle = cssc(pick3(r, [[90, 60, 40], [200, 60, 60], [60, 90, 140]])); g.fillRect(x + 8, y + 22, 14, 12); g.fillRect(x + 28, y + 14, 10, 20); }
    g.fillStyle = 'rgb(240,230,200)'; g.fillRect(-4, -122, 8, 10); return S; })();
  AX.bedP = (() => { const S = spr([-70, -70, 70, 2], 2), g = S.g; g.fillStyle = 'rgb(236,226,206)'; g.fillRect(-66, -70, 8, 70); g.fillRect(58, -50, 8, 50); g.fillRect(-66, -36, 132, 10);
    const r = mulberry32(7); for (let x = -58; x < 58; x += 12) for (let y = -38; y < -12; y += 12) { g.fillStyle = cssc(pick3(r, [[200, 120, 130], [150, 180, 210], [240, 210, 120], [140, 190, 140]])); g.fillRect(x, y, 12, 12); } g.fillStyle = 'rgb(250,246,236)'; g.beginPath(); g.ellipse(-40, -44, 16, 7, 0, 0, TAU); g.fill(); return S; })();
  AX.toys = (() => { const S = spr([-40, -60, 40, 2], 2), g = S.g; g.fillStyle = 'rgb(160,110,70)'; g.fillRect(-36, -40, 72, 40); g.fillStyle = 'rgb(130,86,54)'; g.save(); g.translate(-36, -40); g.rotate(-.5); g.fillRect(0, -4, 72, 6); g.restore();
    g.fillStyle = 'rgb(200,60,60)'; g.beginPath(); g.arc(-14, -44, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(240,220,120)'; g.fillRect(4, -54, 10, 14); g.fillStyle = 'rgb(140,100,60)'; g.beginPath(); g.arc(22, -46, 7, 0, TAU); g.fill(); g.beginPath(); g.arc(17, -52, 3, 0, TAU); g.arc(27, -52, 3, 0, TAU); g.fill(); return S; })();
}
/* la cama con dosel (columnas, cielo, cortinas, colcha, almohadas y faldón) */
function alcBed(t, o) {
  const B = ALC.bed, top = B.top, post = (x, z) => box3({ x0: x - 5, x1: x + 5, y0: -300, y1: 0, z0: z - 5, z1: z + 5 }, { front: [110, 70, 44], left: [80, 50, 32], right: [80, 50, 32] });
  post(B.x0, B.z1); post(B.x1, B.z1);
  vplane(AX.velvet, [B.x0, B.z1], [B.x1, B.z1], -300, -60, { n: 1 });   // cabecero de terciopelo
  box3({ x0: B.x0, x1: B.x1, y0: top, y1: -26, z0: B.z0, z1: B.z1 }, { top: AX.quilt, front: AX.skirt, left: [180, 150, 160], right: [180, 150, 160] });
  vplaneC(AX.skirt, [B.x0 - 2, B.z0 - 2], [B.x1 + 2, B.z0 - 2], -26, 0, { n: 1 });
  bill(AX.pillow, -50, top, B.z1 - 50); bill(AX.pillow, 50, top, B.z1 - 50);
  post(B.x0, B.z0); post(B.x1, B.z0);
  /* el cielo y las cortinas recogidas en las columnas de delante */
  box3({ x0: B.x0 - 8, x1: B.x1 + 8, y0: -320, y1: -296, z0: B.z0 - 8, z1: B.z1 }, { front: AX.velvet, bottom: [90, 30, 46], left: [100, 34, 50], right: [100, 34, 50] });
  for (const x of [B.x0, B.x1]) { const P = poly3([[x - 14, -296, B.z0 - 6], [x + 14, -296, B.z0 - 6], [x + 8, -100, B.z0 - 6], [x + 22, 0, B.z0 - 6], [x - 22, 0, B.z0 - 6], [x - 8, -100, B.z0 - 6]]); if (P) { ctx.fillStyle = 'rgb(120,40,60)'; ctx.fill(P); ctx.strokeStyle = 'rgba(40,10,20,.5)'; ctx.lineWidth = .8; ctx.stroke(P); } const k = PJ(x, -100, B.z0 - 7); ctx.fillStyle = 'rgb(200,160,70)'; ctx.fillRect(k[0] - 10 * PS(B.z0), k[1] - 2 * PS(B.z0), 20 * PS(B.z0), 4 * PS(B.z0)); }
}
/* o = {rock (ángulo de la mecedora), door, under: (dibuja lo que hay bajo la cama, p. ej. Fermín), cast} */
function drawAlcoba(t, o = {}) {
  const R = ALC;
  hplane(AX.ceil, R.x0, R.x1, 0, R.zb, -R.h); hplane(AX.floor, R.x0, R.x1, 0, R.zb, 0); hplane(AX.rug, -150, 150, 300, 500, -.6);
  put(R.zb + 2, () => { vplane(AX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, { n: 1 });
    box3({ x0: 200, x1: 340, y0: -170, y1: -164, z0: R.zb - 24, z1: R.zb }, { front: [200, 186, 170], bottom: [150, 140, 130] }); AX.dolls.forEach((S, i) => bill(S, 220 + i * 32, -170, R.zb - 12)); });
  put(R.zb + 1, () => {
    wallHoles(AX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, [[R.door[0], R.door[1], R.door[2], 0]]); doorX(AX.door, R.x0, R.door[0], R.door[1], R.door[2], o.door ?? 0); doorFrameX(R.x0, R.door[0], R.door[1], R.door[2], [214, 206, 190]);
    wallHoles(AX.right, [R.x1, 0], [R.x1, R.zb], -R.h, 0, R.sideW.map(([a, b]) => [a, b, -320, -60]));
    for (const [a, b] of R.sideW) sideWindow(R.x1, a, b, -320, -60, AX.view, { wall: [200, 170, 170], cols: 2, rows: 4 });
  });
  for (const [a, b] of R.sideW) for (const z of [a - 16, b + 16]) put(z, () => vplaneC({ c: AX.curtain.c }, [R.x1 - 12, z + 40], [R.x1 - 12, z - 40], -330, 2, { n: 6 }));
  if (o.under) put(R.bed.z0 + 4, () => o.under(t));
  put((R.bed.z0 + R.bed.z1) / 2, () => { sombraContacto(R.bed.x0 - 4, R.bed.x1 + 4, R.bed.z0 - 4, R.bed.z1, { a: .6, r: 22 }); alcBed(t, o); });
  put(600, () => { sombraContacto(-306, -194, 586, 616, { a: .5, r: 12 }); bill(AX.vanity, -250, 0, 600); bill(AX.cand, -282, -80, 597, { k: .55 }); ulLuzVelas(t, AX.cand, -282, -80, 597, 71, (o.velas ?? 1) * .8, { ext: o.ext, sc: .55, size: .8, r: 150, dy: 40, hk: .45, suelo: -80, rs: 50 }); });
  put(R.bed.z0 - 40, () => { sombraContacto(-70, 70, R.bed.z0 - 60, R.bed.z0 - 10, { a: .5, r: 12 }); box3({ x0: -70, x1: 70, y0: -50, y1: 0, z0: R.bed.z0 - 60, z1: R.bed.z0 - 10 }, { front: AX.chest, top: [110, 70, 44], left: [80, 50, 32], right: [80, 50, 32] }); });
  put(R.rock.z, () => { const a = o.rock ?? Math.sin(t * 1.6) * .12; sombraContacto(R.rock.x - 40 + a * 40, R.rock.x + 40 + a * 40, R.rock.z - 22, R.rock.z + 22, { a: .45, r: 12 }); bill(AX.rocker, R.rock.x, 0, R.rock.z, { rot: a, px: 0, py: 0 }); });
  alcCalidad(t, o);
  if (o.cast) o.cast(t);
}
/* la pasada de calidad: el rincón de las paredes, telarañas con volumen (también en el dosel) y la luna en el aire */
function alcCalidad(t, o) {
  const R = ALC, B = R.bed;
  put(R.zb + .5, () => { rinconSombra([R.x0, R.zb], [R.x1, R.zb], { h: 20, d: 26, a: .36 }); rinconSombra([R.x0, 0], [R.x0, R.zb], { h: 16, d: 24, a: .3 }); rinconSombra([R.x1, 0], [R.x1, R.zb], { h: 16, d: 24, a: .3 }); });
  put(R.zb - 2, () => { ulTelarana(t, [R.x0, -R.h, R.zb], [1, 0, 0], [0, 1, 0], [0, 0, -1], 62, 61, { ext: o.ext }); ulTelarana(t, [R.x1, -R.h, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 56, 62, { ext: o.ext }); });
  put(B.z0 - 9, () => ulTelarana(t, [B.x1 + 3, -296, B.z0 - 8], [-1, 0, 0], [0, 1, 0], [0, 0, 1], 38, 63, { ext: o.ext }));
  if (o.ext) return;
  const L = { y: 0, zb: R.zb, x0: R.x0, x1: R.x1 }, dF = n3([.1, .6, 1]), dS = n3([-1, .5, .25]), wins = R.win.map(w => [w, dF]).concat(R.sideW.map(([a, b]) => [{ x: R.x1, z0: a, z1: b, y0: -320, y1: -60, cols: 2, rows: 4 }, dS]));
  for (const [w, d] of wins) { ulHaz(w, d, L, .085); ulRebote(w, d, .05, L, 260); }
  ulPolvoLuz(t, wins, { x0: R.x0, x1: R.x1, y0: -370, y1: -6, z0: 10, z1: R.zb - 10 }, { n: 240, seed: 17 });
}
function alcRecv() { return ALC.recv || (ALC.recv = roomRecv(ALC, [{ x0: ALC.bed.x0, x1: ALC.bed.x1, y0: ALC.bed.top, y1: 0, z0: ALC.bed.z0, z1: ALC.bed.z1 }])); }
function alcMoon() { const rc = [{ t: 'h', y: 0, x0: ALC.x0, x1: ALC.x1, z0: 0, z1: ALC.zb }, { t: 'h', y: ALC.bed.top, x0: ALC.bed.x0, x1: ALC.bed.x1, z0: ALC.bed.z0, z1: ALC.bed.z1 }], M = []; for (const W_ of ALC.win) M.push(...moonPanes(W_, n3([.1, .6, 1]), rc)); for (const [a, b] of ALC.sideW) M.push(...moonPanes({ x: ALC.x1, z0: a, z1: b, y0: -320, y1: -60, cols: 2, rows: 4 }, n3([-1, .5, .25]), rc)); return M; }
/* el cuarto de Pituca (solo se ve desde fuera, por la ventana redonda de la torre) */
function drawPituca(t, o = {}) {
  const R = PIT;
  hplane(AX.pitCeil, R.x0, R.x1, 0, R.zb, -R.h); hplane(AX.pitFloor, R.x0, R.x1, 0, R.zb, 0);
  put(R.zb + 2, () => vplane(AX.pitBack, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, { n: 1 }));
  put(R.zb + 1, () => { vplaneC(AX.pitSide, [R.x0, 0], [R.x0, R.zb], -R.h, 0); vplaneC(AX.pitSide, [R.x1, 0], [R.x1, R.zb], -R.h, 0); });
  put(420, () => bill(AX.dollhouse, -140, 0, 440)); put(380, () => bill(AX.bedP, 130, 0, 420)); put(300, () => bill(AX.horse, -40, 0, 300, { rot: o.horse ?? Math.sin(t * 2.2) * .1, px: 0, py: 0 })); put(260, () => bill(AX.toys, 160, 0, 260));
  /* móvil de estrellas que gira despacio */
  put(250, () => { const c = PJ(0, -R.h + 80, 250), s = PS(250); ctx.strokeStyle = 'rgba(200,190,170,.7)'; ctx.lineWidth = Math.max(.5, .8 * s); for (let k = 0; k < 5; k++) { const a = t * .3 + k / 5 * TAU, x = c[0] + Math.cos(a) * 30 * s, y = c[1] + 20 * s + k % 2 * 10 * s; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(x, y - 6 * s); ctx.stroke(); ctx.fillStyle = 'rgb(240,220,120)'; ctx.beginPath(); for (let q = 0; q < 10; q++) { const b = q / 10 * TAU, rr = (q % 2 ? 2.4 : 6) * s; ctx.lineTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); } ctx.fill(); } });
  if (o.cast) o.cast(t);
}
