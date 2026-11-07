/* =====================================================================
   SALA · EL SALÓN DE MÚSICA (primer piso, ala izquierda)
   Planta (cm): x -600…600 · z 0 (fachada: 4 ventanales altos) … 900 · techo -380
     el piano de cola en el centro (x 0, z 430), tapado con una sábana · el arpa en el rincón (x -470, z 780)
     fondo: dos espejos dorados entre pilastras, un armario de partituras y un busto · pared izquierda (exterior): dos ventanales
     pared derecha: la puerta a la galería (z 560…700) · sillas doradas en filas, algunas volcadas · atriles · partituras por el suelo
   La luna entra a raudales por los ventanales de la fachada y dibuja los vidrios en el parqué.
   ===================================================================== */
const MUS = { x0: -600, x1: 600, zb: 900, h: 380, win: [-450, -150, 150, 450].map(x => ({ x0: x - 70, x1: x + 70, y0: -310, y1: -60, z: 0, cols: 2, rows: 4 })),
  sideW: [[230, 370], [560, 700]], door: [560, 700, -250], piano: { x: 0, z: 430 } };
const MX = {};
function sprHarp() {
  const S = spr([-50, -190, 40, 2], 1.6), g = S.g, gold = 'rgb(196,150,62)';
  g.strokeStyle = 'rgba(236,230,214,.75)'; g.lineWidth = .5; for (let k = 0; k < 28; k++) { const u = k / 27, x = lerp(-30, 26, u); g.beginPath(); g.moveTo(x, -16 - u * 8); g.lineTo(x, -150 + Math.pow(u, 1.4) * 70 - 10); g.stroke(); }
  g.strokeStyle = gold; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-34, -10); g.lineTo(-30, -176); g.stroke();   // columna
  g.lineWidth = 5; g.beginPath(); g.moveTo(-30, -170); g.bezierCurveTo(-10, -186, 10, -120, 30, -96); g.stroke();   // cuello
  g.lineWidth = 7; g.beginPath(); g.moveTo(-36, -12); g.lineTo(32, -26); g.lineTo(30, -96); g.stroke();   // caja
  g.fillStyle = gold; g.beginPath(); g.arc(-30, -180, 7, 0, TAU); g.fill(); g.fillRect(-44, -10, 30, 10);
  cobweb(g, -30, -174, 30, .3, 1.5, .55, 4);
  return S;
}
function sprGoldChair(fallen = false, seed = 1) {
  const S = spr([-26, -96, 26, 2], 2.2), g = S.g, gold = [196, 156, 70], vel = [150, 50, 60];
  g.fillStyle = cssc(gold); g.fillRect(-22, -96, 4, 96); g.fillRect(18, -96, 4, 96); g.beginPath(); g.ellipse(0, -96, 22, 6, 0, PI, TAU); g.fill();
  g.fillStyle = cssc(vel); g.beginPath(); g.ellipse(0, -74, 16, 18, 0, 0, TAU); g.fill(); g.strokeStyle = cssc(gold); g.lineWidth = 2; g.stroke();
  g.fillStyle = cssc(vel); g.fillRect(-24, -46, 48, 8); g.fillStyle = cssc(gold); g.fillRect(-24, -38, 48, 4); g.fillRect(-22, -38, 3, 38); g.fillRect(19, -38, 3, 38);
  g.fillStyle = 'rgba(255,240,200,.35)'; g.fillRect(-21, -94, 1.5, 90);
  return S;
}
function musPaint() {
  const P = [[150, 166, 180], [196, 206, 214]], wood = [214, 210, 200];
  MX.back = mansionWall(1200, 380, { seed: 61, paper: P, motif: 'stripe', pw: 22, wains: 90, wood, water: 3, peel: 3 });
  MX.left = mansionWall(900, 380, { seed: 62, paper: P, motif: 'stripe', pw: 22, wains: 90, wood, peel: 2 });
  MX.right = mansionWall(900, 380, { seed: 63, paper: P, motif: 'stripe', pw: 22, wains: 90, wood, peel: 2 });
  MX.ceil = matCoffer(1200, 900, { seed: 64, cell: 150, c: [226, 220, 206], medallion: [600, 430, 80] });
  MX.floor = matBoards(1200, 900, { seed: 65, c: [150, 104, 64] }); { const g = MX.floor.g; g.fillStyle = 'rgba(255,240,220,.06)'; for (let x = 0; x < 1200; x += 32) g.fillRect(x, 0, 14, 900); }   // parqué encerado
  MX.door = sprDoorLeaf(140, 250, [214, 206, 190], 11);
  MX.view = sprNightView(700, 420, 11); MX.curtain = sprCurtain(110, 320, [70, 90, 120], 9);
  MX.harp = sprHarp(); MX.chair = sprGoldChair(false, 1);
  MX.chand = sprChandelier(66, 200);
  /* espejo dorado: luna gastada (azogue picado), marco tallado */
  MX.mirror = (() => { const w = 150, h = 250, S = spr([-w / 2, -h, w / 2, 0], 1.2), g = S.g; giltFrame(g, -w / 2, -h, w, h, 14, 5); const r = mulberry32(6);
    const gr = g.createLinearGradient(-w / 2, -h, w / 2, 0); gr.addColorStop(0, 'rgb(70,80,96)'); gr.addColorStop(.5, 'rgb(40,46,60)'); gr.addColorStop(1, 'rgb(60,66,80)'); g.fillStyle = gr; g.fillRect(-w / 2 + 14, -h + 14, w - 28, h - 28);
    for (let k = 0; k < 80; k++) { g.fillStyle = `rgba(${r() < .5 ? '20,20,24' : '160,150,130'},${.2 + r() * .4})`; g.beginPath(); g.arc(-w / 2 + 14 + r() * (w - 28), -h + 14 + r() * (h - 28), .6 + r() * 2.4, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(-w / 2 + 20, -h + 30); g.lineTo(-w / 2 + 60, -h + 30); g.lineTo(-w / 2 + 20, -h + 140); g.fill();
    g.strokeStyle = 'rgba(230,236,240,.55)'; g.lineWidth = .7; g.beginPath(); g.moveTo(20, -h + 40); g.lineTo(34, -h + 110); g.lineTo(28, -h + 160); g.moveTo(34, -h + 110); g.lineTo(52, -h + 128); g.stroke();   // grieta
    return S; })();
  MX.bust = (() => { const S = spr([-30, -170, 30, 2], 2), g = S.g; g.fillStyle = 'rgb(214,206,190)'; g.fillRect(-20, -110, 40, 110); g.fillRect(-26, -116, 52, 8); g.fillRect(-24, -6, 48, 6);
    g.beginPath(); g.ellipse(0, -148, 14, 18, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-24, -116); g.quadraticCurveTo(0, -136, 24, -116); g.fill();
    for (let k = 0; k < 9; k++) { g.fillStyle = 'rgb(200,192,176)'; g.beginPath(); g.arc(-12 + k * 3, -162 + Math.sin(k) * 2, 5, 0, TAU); g.fill(); } g.fillStyle = 'rgba(60,50,40,.5)'; g.beginPath(); g.arc(-5, -150, 1.8, 0, TAU); g.arc(5, -150, 1.8, 0, TAU); g.fill(); return S; })();
  MX.stand = (() => { const S = spr([-22, -130, 22, 2], 2.2), g = S.g; g.strokeStyle = 'rgb(40,36,36)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -84); g.lineTo(0, -6); g.moveTo(0, -6); g.lineTo(-16, 0); g.moveTo(0, -6); g.lineTo(16, 0); g.stroke(); g.fillStyle = 'rgb(40,36,36)'; g.fillRect(-20, -128, 40, 44); g.fillStyle = 'rgb(232,224,200)'; g.fillRect(-17, -125, 16, 36); g.fillRect(1, -125, 16, 36);
    g.strokeStyle = 'rgba(40,30,30,.6)'; g.lineWidth = .4; for (const x0 of [-16, 2]) for (let k = 0; k < 5; k++) for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(x0, -122 + k * 7 + l * 1); g.lineTo(x0 + 14, -122 + k * 7 + l * 1); g.stroke(); } return S; })();
  MX.cab = matWood(140, 200, { seed: 67, c: [80, 52, 34], plank: 200 });
  /* partituras por el suelo (vistas desde arriba) */
  MX.sheets = (() => { const T = tex(60, 44, 3), g = T.g; g.fillStyle = 'rgb(232,224,200)'; g.fillRect(0, 0, 60, 44); g.strokeStyle = 'rgba(40,30,30,.6)'; g.lineWidth = .3; for (let k = 0; k < 5; k++) for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(3, 5 + k * 8 + l * 1); g.lineTo(57, 5 + k * 8 + l * 1); g.stroke(); }
    const r = mulberry32(4); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgb(30,24,24)'; g.beginPath(); g.ellipse(4 + r() * 52, 5 + ((r() * 5) | 0) * 8 + r() * 4, .9, .7, -.4, 0, TAU); g.fill(); } return T; })();
  pianoPaint();
}
/* o = {piano: estado del piano (41_piano.js), door, chairsDown, cast} */
function drawMusica(t, o = {}) {
  const R = MUS;
  hplane(MX.ceil, R.x0, R.x1, 0, R.zb, -R.h); hplane(MX.floor, R.x0, R.x1, 0, R.zb, 0);
  /* partituras desparramadas */
  for (const [x, z, a] of [[-260, 300, .3], [180, 260, -.5], [-90, 640, 1.2], [320, 560, .2], [-380, 520, -.8], [60, 210, .7]]) { const c = Math.cos(a), s = Math.sin(a), P = [[-30, -22], [30, -22], [30, 22], [-30, 22]].map(([u, v]) => [x + u * c - v * s, -.8, z + u * s + v * c]);
    if (z - CAM.z > 20) quad3T(MX.sheets, P[3], P[2], P[1], P[0], { nu: 1, nv: 1 }); }
  put(R.zb + 2, () => { vplane(MX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, { n: 1 });
    for (const x of [-250, 250]) bill(MX.mirror, x, -50, R.zb - 3);
    for (const x of [-420, -80, 80, 420]) { box3({ x0: x - 16, x1: x + 16, y0: -R.h + 22, y1: 0, z0: R.zb - 14, z1: R.zb }, { front: [214, 208, 196], left: [180, 174, 162], right: [180, 174, 162] }); box3({ x0: x - 22, x1: x + 22, y0: -R.h + 22, y1: -R.h + 40, z0: R.zb - 20, z1: R.zb }, { front: [200, 170, 100], bottom: [150, 120, 60] }); }
    sombraContacto(-60, 60, R.zb - 50, R.zb - 4, { a: .45, r: 14 }); box3({ x0: -60, x1: 60, y0: -190, y1: 0, z0: R.zb - 50, z1: R.zb - 4 }, { front: MX.cab, top: [96, 66, 44], left: [60, 40, 26], right: [60, 40, 26] }); });
  put(R.zb + 1, () => {
    wallHoles(MX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, R.sideW.map(([a, b]) => [a, b, -330, -50]));
    for (const [a, b] of R.sideW) sideWindow(R.x0, a, b, -330, -50, MX.view, { wall: [170, 180, 190], cols: 2, rows: 4 });
    wallHoles(MX.right, [R.x1, 0], [R.x1, R.zb], -R.h, 0, [[R.door[0], R.door[1], R.door[2], 0]]); doorX(MX.door, R.x1, R.door[0], R.door[1], R.door[2], o.door ?? 0); doorFrameX(R.x1, R.door[0], R.door[1], R.door[2], [214, 206, 190]);
  });
  for (const [a, b] of R.sideW) for (const z of [a - 20, b + 20]) put(z, () => vplaneC({ c: MX.curtain.c }, [R.x0 + 14, z - 55], [R.x0 + 14, z + 55], -334, 2, { n: 8 }));
  put(780, () => { sombraContacto(-510, -430, 765, 795, { a: .5, r: 14 }); bill(MX.harp, -470, 0, 780); }); put(800, () => { sombraContacto(448, 492, 786, 814, { a: .5, r: 12 }); bill(MX.bust, 470, 0, 800); });
  /* sillas doradas en filas (algunas volcadas) y atriles */
  const chairs = [[-300, 650, 0], [-220, 650, 0], [-140, 660, .9], [140, 650, 0], [220, 650, -1.4], [300, 650, 0], [-310, 250, 0], [330, 300, 1.57]];
  for (const [x, z, rot] of chairs) put(z, () => { sombraContacto(x - 22, x + 22, z - 16, z + 16, { a: .42, r: 10 }); bill(MX.chair, x, 0, z, rot ? { rot, px: 0, py: -30 } : {}); });
  for (const [x, z] of [[-200, 520], [210, 500]]) put(z, () => { sombraContacto(x - 16, x + 16, z - 10, z + 10, { a: .4, r: 8, round: true }); bill(MX.stand, x, 0, z); });
  /* el piano */
  const PS_ = o.piano || { x: R.piano.x, z: R.piano.z, yaw: 0, lid: 0, sheet: 1 }; put(PS_.z + 120, () => { musPianoSombra(PS_); drawPiano(t, PS_); });
  /* la araña */
  put(430, () => { const sw = Math.sin(t * .7) * .01, top = PJ(0, -R.h, 430), hang = -R.h + 110, p = PJ(Math.sin(sw) * 110, hang, 430); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(.8, 1.6 * PS(430)); ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(p[0], p[1] - 40 * PS(430)); ctx.stroke(); bill(MX.chand, Math.sin(sw) * 110, hang, 430, { rot: sw, px: 0, py: -40 }); });
  musCalidad(t, o);
  if (o.cast) o.cast(t);
}
/* la sombra del piano en el parqué: su contorno de cola y las tres patas (se aclara si salta) */
function musPianoSombra(P) { const k = clamp(1 + (P.y || 0) / 150); if (k < .05) return; const yaw = P.yaw || 0, c = Math.cos(yaw), s = Math.sin(yaw), W_ = (lx, lz) => [P.x + lx * c + lz * s, P.z - lx * s + lz * c];
  ulSombraPoly(PIANO_OUT.map(([lx, lz]) => W_(lx, lz)), { a: .5 * k, r: 26 }); for (const [lx, lz] of PIANO_LEGS) { const [x, z] = W_(lx, lz); sombraContacto(x - 8, x + 8, z - 6, z + 6, { a: .5 * k, r: 8, round: true }); } }
/* la pasada de calidad: el rincón de las paredes, telarañas con volumen y la luna que entra a raudales (haces, polvo y rebote) */
function musCalidad(t, o) {
  const R = MUS;
  put(R.zb + .5, () => { rinconSombra([R.x0, R.zb], [R.x1, R.zb], { h: 20, d: 28, a: .38 }); rinconSombra([R.x0, 0], [R.x0, R.zb], { h: 18, d: 26, a: .32 }); rinconSombra([R.x1, 0], [R.x1, R.zb], { h: 18, d: 26, a: .32 }); });
  put(R.zb - 2, () => { ulTelarana(t, [R.x0, -R.h, R.zb], [1, 0, 0], [0, 1, 0], [0, 0, -1], 76, 41, { ext: o.ext }); ulTelarana(t, [R.x1, -R.h, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 66, 42, { ext: o.ext }); });
  if (o.ext) return;
  const L = { y: 0, zb: R.zb, x0: R.x0, x1: R.x1 }, dS = n3([1, .5, .2]), wins = R.win.map(w => [w, MUS_MOON]).concat(R.sideW.map(([a, b]) => [{ x: R.x0, z0: a, z1: b, y0: -330, y1: -50, cols: 2, rows: 4 }, dS]));
  for (const [w, d] of wins) { ulHaz(w, d, L, .085); ulRebote(w, d, .05, L, 300); }
  ulPolvoLuz(t, wins, { x0: R.x0, x1: R.x1, y0: -370, y1: -6, z0: 10, z1: R.zb - 10 }, { n: 340, seed: 13 });
}
function musRecv() { return MUS.recv || (MUS.recv = roomRecv(MUS)); }
const MUS_MOON = n3([.18, .62, 1]);
function musMoon() { const rc = [{ t: 'h', y: 0, x0: MUS.x0, x1: MUS.x1, z0: 0, z1: MUS.zb }, { t: 'vz', z: MUS.zb, x0: MUS.x0, x1: MUS.x1, y0: -MUS.h, y1: 0 }], M = [];
  for (const W_ of MUS.win) M.push(...moonPanes(W_, MUS_MOON, rc));
  for (const [a, b] of MUS.sideW) M.push(...moonPanes({ x: MUS.x0, z0: a, z1: b, y0: -330, y1: -50, cols: 2, rows: 4 }, n3([1, .5, .2]), rc)); return M; }
