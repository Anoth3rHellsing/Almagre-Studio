/* =====================================================================
   SALA · LA GALERÍA DE RETRATOS (primer piso, ala derecha, primera mitad)
   Planta (cm): x -650…650 · z 0 (fachada: 2 ventanas en x -150 y 150) … 520 · techo -380
     fondo: siete retratos de los Ulloa y sus antepasados (los ojos siguen a quien pase) sobre boiserie ·
     armario ropero de nogal (x 380…540, z 410…500), con la aspiradora Torbellino 3000 dentro ·
     armadura con alabarda (x -420, z 470) · pedestales con bustos y jarrones · alfombra larga de pasillo (z 160…330)
     puertas: al vestíbulo (pared izquierda, z 200…340) y a la alcoba (pared derecha, z 200…340)
   ===================================================================== */
const GAL = { x0: -650, x1: 650, zb: 520, h: 380, win: [-150, 150].map(x => ({ x0: x - 70, x1: x + 70, y0: -310, y1: -60, z: 0, cols: 2, rows: 4 })),
  doorL: [200, 340, -250], doorR: [200, 340, -250], ward: { x0: 380, x1: 540, z0: 410, z1: 500, h: 230 }, armor: { x: -430, z: 470 },
  portraits: [['abuela', -540, 120, 160], ['evaristo', -360, 130, 180], ['caballo', -170, 180, 130], ['rosaura', 0, 140, 190], ['pituca', 170, 110, 150], ['mar', 330, 150, 110], ['abuela', 540, 100, 140]] };
const GX = {};
function sprArmor() {
  const S = spr([-50, -230, 50, 2], 1.8), g = S.g, st = [150, 156, 166], P = (pts, k) => { const p = pPolys([pts]), b = bbx(pts), gr = g.createLinearGradient(b[0], 0, b[2], 0); gr.addColorStop(0, cssc(shc(st, -.3 + k))); gr.addColorStop(.4, cssc(shc(st, .35 + k))); gr.addColorStop(1, cssc(shc(st, -.45 + k))); g.fillStyle = gr; g.fill(p); g.strokeStyle = 'rgba(30,30,40,.6)'; g.lineWidth = .7; g.stroke(p); };
  g.fillStyle = 'rgb(60,46,36)'; g.fillRect(-36, -8, 72, 10);   // peana
  for (const sx of [-1, 1]) { P([[sx * 4, -100], [sx * 18, -100], [sx * 16, -46], [sx * 6, -46]], 0); P([[sx * 6, -46], [sx * 16, -46], [sx * 16, -10], [sx * 4, -10]], -.05); P([[sx * 2, -12], [sx * 22, -12], [sx * 24, -2], [sx * 2, -2]], -.1); }
  P([[-24, -170], [24, -170], [20, -100], [-20, -100]], .05); P([[-22, -104], [22, -104], [26, -84], [-26, -84]], 0);
  for (const sx of [-1, 1]) { P([[sx * 24, -170], [sx * 40, -164], [sx * 38, -120], [sx * 28, -120]], 0); P([[sx * 30, -122], [sx * 38, -122], [sx * 36, -90], [sx * 30, -90]], -.1); }
  P([[-16, -210], [16, -210], [18, -176], [-18, -176]], .1); g.fillStyle = 'rgb(20,20,26)'; for (let k = 0; k < 3; k++) g.fillRect(-12, -196 + k * 5, 24, 2);   // visera
  g.fillStyle = 'rgb(160,30,40)'; g.beginPath(); g.moveTo(0, -210); g.quadraticCurveTo(8, -230, 22, -226); g.quadraticCurveTo(10, -222, 4, -208); g.fill();   // penacho
  g.strokeStyle = 'rgb(90,64,40)'; g.lineWidth = 3; g.beginPath(); g.moveTo(38, -220); g.lineTo(36, -4); g.stroke(); g.fillStyle = 'rgb(170,176,186)'; g.beginPath(); g.moveTo(38, -232); g.lineTo(46, -214); g.lineTo(38, -206); g.lineTo(30, -214); g.fill(); g.beginPath(); g.moveTo(38, -212); g.quadraticCurveTo(54, -204, 50, -186); g.lineTo(38, -194); g.fill();
  S.visor = [0, -192]; return S;
}
function sprPedestal(kind, seed) {
  const S = spr([-26, -190, 26, 2], 2), g = S.g, r = mulberry32(seed); g.fillStyle = 'rgb(176,170,160)'; g.fillRect(-16, -110, 32, 110); g.fillRect(-22, -116, 44, 8); g.fillRect(-20, -6, 40, 6); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-14, -108, 4, 100);
  if (kind === 'jarron') { g.fillStyle = 'rgb(60,90,140)'; g.beginPath(); g.moveTo(-8, -116); g.quadraticCurveTo(-22, -140, -8, -164); g.lineTo(-6, -176); g.lineTo(6, -176); g.lineTo(8, -164); g.quadraticCurveTo(22, -140, 8, -116); g.fill(); g.strokeStyle = 'rgba(240,236,220,.7)'; g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(0, -140 + k * 4, 10 - k, .4, PI - .4); g.stroke(); }
    for (let k = 0; k < 4; k++) { g.strokeStyle = 'rgb(90,80,60)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -176); g.quadraticCurveTo(-6 + k * 4, -186, -10 + k * 7, -184 - r() * 6); g.stroke(); } }
  else { g.fillStyle = 'rgb(220,214,200)'; g.beginPath(); g.ellipse(0, -150, 12, 16, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-20, -116); g.quadraticCurveTo(0, -136, 20, -116); g.fill(); g.fillStyle = 'rgba(60,50,40,.45)'; g.beginPath(); g.arc(-4, -152, 1.6, 0, TAU); g.arc(4, -152, 1.6, 0, TAU); g.fill(); }
  cobweb(g, -16, -110, 16, PI * .55, PI * 1.1, .5, seed); return S;
}
/* la aspiradora Torbellino 3000 (cilindro rojo con ruedas, manguera y bolsa de tela) */
function sprVacuum() {
  const S = spr([-40, -70, 40, 2], 3), g = S.g; g.fillStyle = 'rgb(30,30,34)'; for (const x of [-26, 26]) { g.beginPath(); g.arc(x, -7, 7, 0, TAU); g.fill(); }
  const gr = g.createLinearGradient(0, -48, 0, -10); gr.addColorStop(0, 'rgb(220,70,56)'); gr.addColorStop(.5, 'rgb(176,40,36)'); gr.addColorStop(1, 'rgb(110,24,24)'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -28, 34, 18, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgb(200,200,206)'; g.fillRect(-34, -30, 68, 4); g.fillStyle = 'rgb(240,230,200)'; g.font = '700 7px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('TORBELLINO 3000', 0, -36);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-10, -40, 16, 4, -.1, 0, TAU); g.fill();
  g.fillStyle = 'rgb(176,170,150)'; g.beginPath(); g.ellipse(0, -52, 16, 10, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(90,80,60,.5)'; g.lineWidth = .8; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 5, -60); g.lineTo(k * 4, -44); g.stroke(); }   // bolsa
  S.bag = [0, -52]; S.hose = [30, -28]; return S;
}
function galPaint() {
  const P = [[110, 32, 40], [150, 70, 70]], wood = [70, 40, 26];
  GX.back = mansionWall(1300, 380, { seed: 71, paper: P, wains: 110, wood, frames: [[60, 120, 70, 100]], peel: 2, water: 2 });
  GX.left = mansionWall(520, 380, { seed: 72, paper: P, wains: 110, wood, webs: true }); GX.right = mansionWall(520, 380, { seed: 73, paper: P, wains: 110, wood });
  GX.ceil = matCoffer(1300, 520, { seed: 74, cell: 130, c: [206, 196, 176] });
  GX.floor = matBoards(1300, 520, { seed: 75, c: [110, 70, 44] }); GX.runner = matRug(1200, 170, { seed: 76, pal: [[30, 50, 46], [120, 30, 36], [190, 150, 80], [220, 206, 176], [20, 34, 30]] });
  GX.door = sprDoorLeaf(140, 250, [86, 52, 34], 13);
  GX.pt = GAL.portraits.map(([who, x, w, h], i) => sprPortrait(who, w, h, 90 + i));
  GX.armor = sprArmor(); GX.jarron = sprPedestal('jarron', 3); GX.busto = sprPedestal('busto', 4);
  GX.ward = matWood(160, 230, { seed: 77, c: [86, 54, 34], plank: 230 }); { const g = GX.ward.g; for (const x of [6, 82]) { g.fillStyle = 'rgba(20,10,6,.45)'; g.fillRect(x, 10, 72, 170); g.fillStyle = 'rgba(255,226,190,.15)'; g.fillRect(x + 4, 14, 64, 162); } g.fillStyle = 'rgb(20,12,8)'; g.fillRect(79, 0, 2, 230); g.fillStyle = 'rgb(196,150,70)'; g.fillRect(72, 110, 3, 12); g.fillRect(85, 110, 3, 12); }
  GX.wardIn = matWood(150, 220, { seed: 78, c: [50, 30, 20], plank: 220 });
  GX.vac = sprVacuum();
  GX.marble = (() => { const S = spr([-2, -2, 2, 2], 6), g = S.g; return S; })();
  GX.apl = ulSprAplique(27);
}
/* el armario: puertas que giran sobre sus bisagras (ward = 0 cerrado … 1 abierto); dentro, la aspiradora y abrigos */
function galWardrobe(t, o) {
  const W_ = GAL.ward, open = clamp(o.ward ?? 0), a = open * 1.7, half = (W_.x1 - W_.x0) / 2;
  box3({ x0: W_.x0, x1: W_.x1, y0: -W_.h - 20, y1: -W_.h, z0: W_.z0 - 6, z1: W_.z1 }, { front: [76, 46, 30], bottom: [50, 30, 20], left: [60, 36, 24] });   // cornisa
  box3({ x0: W_.x0, x1: W_.x1, y0: -W_.h, y1: 0, z0: W_.z0, z1: W_.z1 }, { left: [56, 34, 22], right: [56, 34, 22], top: [70, 44, 28] });
  if (open > .01) { vplane(GX.wardIn, [W_.x0 + 4, W_.z1 - 4], [W_.x1 - 4, W_.z1 - 4], -W_.h + 4, 0, { n: 1 });
    for (let k = 0; k < 3; k++) { const x = W_.x0 + 30 + k * 40, P = poly3([[x - 16, -W_.h + 30, W_.z1 - 30], [x + 16, -W_.h + 30, W_.z1 - 30], [x + 20, -60, W_.z1 - 30], [x - 20, -60, W_.z1 - 30]]); if (P) { ctx.fillStyle = cssc(pick3(mulberry32(k + 3), [[60, 50, 60], [80, 60, 40], [40, 50, 70]])); ctx.fill(P); } }   // abrigos colgados
    if (o.vacIn !== false) bill(GX.vac, W_.x0 + 110, 0, W_.z1 - 40); }
  /* las dos hojas */
  for (const [hx, s] of [[W_.x0, 1], [W_.x1, -1]]) { const b = [hx + s * Math.cos(a) * half, W_.z0 - Math.sin(a) * half]; vplaneC({ c: GX.ward.c }, s > 0 ? [hx, W_.z0] : b, s > 0 ? b : [hx, W_.z0], -W_.h, 0, { u0: s > 0 ? 0 : .5, u1: s > 0 ? .5 : 1, n: 6 }); }
}
/* o = {doorL, doorR, ward, vacIn, look: [x, y], marbles: [[x, z]], cast} */
function drawGaleria(t, o = {}) {
  const R = GAL, look = o.look || [0, -60];
  hplane(GX.ceil, R.x0, R.x1, 0, R.zb, -R.h); hplane(GX.floor, R.x0, R.x1, 0, R.zb, 0); hplane(GX.runner, -600, 600, 160, 330, -.6);
  put(R.zb + 2, () => { vplane(GX.back, [R.x0, R.zb], [R.x1, R.zb], -R.h, 0, { n: 1 });
    R.portraits.forEach(([who, x, w, h], i) => { const S = GX.pt[i], y = -130 - (h > 170 ? 0 : 10); bill(S, x, y, R.zb - 3); portraitEyes(S, x, y, R.zb - 3, look[0], look[1]); }); });
  put(R.zb + 1, () => {
    wallHoles(GX.left, [R.x0, 0], [R.x0, R.zb], -R.h, 0, [[R.doorL[0], R.doorL[1], R.doorL[2], 0]]); doorX(GX.door, R.x0, R.doorL[0], R.doorL[1], R.doorL[2], o.doorL ?? 0); doorFrameX(R.x0, R.doorL[0], R.doorL[1], R.doorL[2]);
    wallHoles(GX.right, [R.x1, 0], [R.x1, R.zb], -R.h, 0, [[R.doorR[0], R.doorR[1], R.doorR[2], 0]]); doorX(GX.door, R.x1, R.doorR[0], R.doorR[1], R.doorR[2], o.doorR ?? 0); doorFrameX(R.x1, R.doorR[0], R.doorR[1], R.doorR[2]);
  });
  put(R.armor.z, () => { sombraContacto(R.armor.x - 40, R.armor.x + 40, R.armor.z - 18, R.armor.z + 18, { a: .55, r: 14 }); bill(GX.armor, R.armor.x, 0, R.armor.z); const v = PJ(R.armor.x + GX.armor.visor[0], GX.armor.visor[1], R.armor.z), k = o.armorEyes ?? 0; if (k > .01) { ctx.fillStyle = `rgba(255,80,60,${k})`; const s = PS(R.armor.z); ctx.fillRect(v[0] - 7 * s, v[1] - 1.4 * s, 4 * s, 2.4 * s); ctx.fillRect(v[0] + 3 * s, v[1] - 1.4 * s, 4 * s, 2.4 * s); } });
  for (const [S, x, z] of [[GX.busto, -250, 480], [GX.jarron, 250, 480], [GX.jarron, -600, 420]]) put(z, () => { sombraContacto(x - 22, x + 22, z - 14, z + 14, { a: .5, r: 10 }); bill(S, x, 0, z); });
  put((R.ward.z0 + R.ward.z1) / 2, () => { sombraContacto(R.ward.x0, R.ward.x1, R.ward.z0, R.ward.z1, { a: .5, r: 18 }); galWardrobe(t, o); });
  /* canicas de Pituca (cristal con espiral de color) */
  for (const [x, z, c] of o.marbles || []) put(z, () => { const p = PJ(x, -2.4, z), s = PS(z), rr = 2.6 * s; ctx.fillStyle = cssc(c || [120, 180, 240], .85); ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(p[0] - rr * .3, p[1] - rr * .35, rr * .3, 0, TAU); ctx.fill(); });
  galCalidad(t, o);
  if (o.cast) o.cast(t);
}
/* la pasada de calidad: el rincón de las paredes, dos apliques con sus velas (o.velas, 1 por defecto), telarañas con volumen y la luna en el aire */
function galCalidad(t, o) {
  const R = GAL;
  put(R.zb + .5, () => { rinconSombra([R.x0, R.zb], [R.x1, R.zb], { h: 22, d: 28, a: .4 }); rinconSombra([R.x0, 0], [R.x0, R.zb], { h: 18, d: 24, a: .32 }); rinconSombra([R.x1, 0], [R.x1, R.zb], { h: 18, d: 24, a: .32 }); });
  for (const [x, sd] of [[R.x0 + 7, 1], [R.x1 - 7, 2]]) put(430, () => ulAplique(t, GX.apl, x, -186, 430, 60 + sd, (o.velas ?? 1) * .75, { ext: o.ext }));
  put(R.zb - 2, () => { ulTelarana(t, [R.x0, -R.h, R.zb], [1, 0, 0], [0, 1, 0], [0, 0, -1], 70, 51, { ext: o.ext }); ulTelarana(t, [R.x1, -R.h, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 62, 52, { ext: o.ext }); });
  if (o.ext) return;
  const L = { y: 0, zb: R.zb, x0: R.x0, x1: R.x1 }, d = n3([-.1, .62, 1]), wins = R.win.map(w => [w, d]);
  for (const [w] of wins) { ulHaz(w, d, L, .085); ulRebote(w, d, .06, L, 300); }
  ulPolvoLuz(t, wins, { x0: -400, x1: 400, y0: -370, y1: -6, z0: 10, z1: R.zb - 10 }, { n: 260, seed: 15 });
}
function galRecv() { return GAL.recv || (GAL.recv = roomRecv(GAL, [{ x0: GAL.ward.x0, x1: GAL.ward.x1, y0: -GAL.ward.h, y1: 0, z0: GAL.ward.z0, z1: GAL.ward.z1 }])); }
function galMoon() { const rc = [{ t: 'h', y: 0, x0: GAL.x0, x1: GAL.x1, z0: 0, z1: GAL.zb }, { t: 'vz', z: GAL.zb, x0: GAL.x0, x1: GAL.x1, y0: -GAL.h, y1: 0 }], M = []; for (const W_ of GAL.win) M.push(...moonPanes(W_, n3([-.1, .62, 1]), rc)); return M; }
