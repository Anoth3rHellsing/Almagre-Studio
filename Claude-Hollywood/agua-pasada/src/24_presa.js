/* =====================================================================
   AGUA PASADA v2 · LA PRESA DEL NORTE (de noche, en plena tormenta), encajada en un cañón
   Tres vistas del mismo sitio:
   DESDE EL VALLE (drawPresaFuera): el muro curvo de hormigón (x −2600…2600) entre dos paredes de roca, con la cara cóncava hacia
     la cámara (el centro más lejos, z 4300; los estribos en z 4000). Coronación a y −1900 con farolas, dos torres de compuertas
     (x ±1600), la llave maestra en el centro y la caseta de mandos (x 2000). Tres desagües a media altura (x −1600, 0, 1600) que,
     abiertos (o.gates 0…1), echan chorros en arco al cuenco; el aliviadero escalonado a la derecha; la regla de nivel pintada a
     la izquierda; el río que baja entre rocas hacia la cámara.
   LA CORONACIÓN (drawCorona): el escenario de la pelea. El paseo (x −2450…2450, z 150…760, y 0) con el pretil del lado del valle
     en z 760; en los extremos, las paredes de roca del cañón que caen hasta el río (y 2600). Las torres de compuertas en x ±1600
     (asomadas sobre el pretil), la llave maestra en (0, 600) con sus flechas ABRIR y CERRAR, la caseta de mandos en x 2050
     (Botones dentro), farolas y charcos. Más allá del pretil, el vacío: el río y, lejos, las luces de Almagre.
     o.open (desagües abiertos), o.level (nivel del embalse 0…1 en el indicador de la torre), o.ice, o.wheel (ángulo), o.alarm.
   EL EMBALSE (drawEmbalse): desde la orilla, el agua a rebosar con la lluvia, las paredes del cañón y la presa al fondo (z 6200).
     o.level (0…1, baja cuando el Barón seca), o.steam (vapor que sube), o.items.
   ===================================================================== */
const PR = { X0: -2600, X1: 2600, TOP: -1900, ZE: 4000, ZC: 4300, OUT: [-1600, 0, 1600], OY: -820, TOW: [-1600, 1600], HOUSE: 2050, CZ: 760, WX: 2450,
  WHEEL: { x: 0, z: 600, y: 170, R: 120 }, TOMA: { x: 380, z: 560 } };
const PRX = {};
/* z de la cara de la presa en x (arco: los estribos más cerca, el centro más lejos) */
const presaZ = x => PR.ZE + (PR.ZC - PR.ZE) * (1 - (x / PR.X1) ** 2);
/* una pared de roca: estratos inclinados, grietas, facetas, musgo, regueros de agua; el borde de arriba recortado en dientes */
function rocaTex(w, h, o = {}) { const T = tex(w, h, o.d ?? .22), g = T.g, r = mulberry32(o.seed ?? 31);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(62,60,66)'); gr.addColorStop(1, 'rgb(38,38,44)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  /* facetas: bloques claros arriba a la izquierda, oscuros abajo */
  for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, s = 60 + r() * 260, a = r() * .8 - .4; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = `rgba(${r() < .55 ? '110,106,112' : '20,20,26'},${.12 + r() * .18})`; g.beginPath(); g.moveTo(-s, -s * .3); g.lineTo(s * .8, -s * .5); g.lineTo(s, s * .2); g.lineTo(-s * .6, s * .5); g.closePath(); g.fill(); g.restore(); }
  /* estratos */ for (let i = 0; i < 70; i++) { const y = r() * h, tilt = (o.tilt ?? -.12) * w; g.strokeStyle = `rgba(${r() < .5 ? '14,14,18' : '120,116,120'},${.18 + r() * .2})`; g.lineWidth = 3 + r() * 10; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 120) g.lineTo(x, y + tilt * x / w + (r() - .5) * 30); g.stroke(); }
  /* grietas verticales */ for (let i = 0; i < 40; i++) { let x = r() * w, y = r() * h * .6; g.strokeStyle = 'rgba(8,8,12,.5)'; g.lineWidth = 3 + r() * 5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .5) * 60; y += 40 + r() * 80; g.lineTo(x, y); } g.stroke(); }
  /* musgo y matas en las repisas */ for (let i = 0; i < 120; i++) { const x = r() * w, y = r() * h; g.fillStyle = `rgba(${40 + r() * 20},${70 + r() * 30},${44 + r() * 10},${.25 + r() * .3})`; g.beginPath(); g.ellipse(x, y, 20 + r() * 70, 8 + r() * 18, (r() - .5) * .4, 0, TAU); g.fill(); }
  /* regueros de agua que brillan */ for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h * .5, L = 200 + r() * 900, q = g.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, 'rgba(170,190,220,.0)'); q.addColorStop(.3, 'rgba(170,190,220,.22)'); q.addColorStop(1, 'rgba(170,190,220,0)'); g.fillStyle = q; g.fillRect(x, y, 4 + r() * 6, L); }
  /* el borde de arriba en dientes (lo de encima, transparente) y pinos en la cresta */
  texShade(T, o.shade ?? [40, 50, 90], .5); if (o.dark) texShade(T, [10, 12, 24], o.dark);
  /* el canto de dentro (u = 1) recortado en entrantes, para que la pared no termine en una línea recta */
  if (o.ragged) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.moveTo(w, 0); for (let y = 0; y <= h + 60; y += 60 + r() * 140) g.lineTo(w - w * (.04 + r() * .22) * (.6 + .4 * Math.sin(y * .002)), y); g.lineTo(w, h); g.closePath(); g.fill(); g.restore(); }
  if (o.teeth !== false) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= w + 40; x += 50 + r() * 120) g.lineTo(x, h * (.03 + r() * .1 + .12 * (.5 + .5 * Math.sin(x * .0015 + 1.3)))); g.lineTo(w, 0); g.closePath(); g.fill(); g.restore(); }
  return T; }
function presaPaint() {
  /* la grava mojada del fondo del valle (antes, un color plano) */ PRX.grava = matAsphalt(2000, 2000, { seed: 958 }); { const g = PRX.grava.g, r = mulberry32(959); for (let i = 0; i < 900; i++) { const x = r() * 2000, y = r() * 2000, w = 6 + r() * 22; g.fillStyle = `rgba(${r() < .5 ? '150,146,140' : '40,38,36'},${.25 + r() * .3})`; g.beginPath(); g.ellipse(x, y, w, w * .6, r() * 3, 0, TAU); g.fill(); } texShade(PRX.grava, [40, 44, 60], .45); }
  /* la cara de la presa: hormigón con tongadas, juntas entre bloques, manchas, musgo abajo, la regla de nivel y el rótulo */
  const FW = PR.X1 - PR.X0, FH = -PR.TOP; PRX.face = matConcrete(FW, FH, { seed: 951, c: [132, 134, 138], slab: 160, d: .3 }); const g = PRX.face.g, r = mulberry32(952);
  for (let y = 150; y < FH; y += 150) { g.fillStyle = 'rgba(30,34,38,.35)'; g.fillRect(0, y, FW, 4); g.fillStyle = 'rgba(200,200,204,.12)'; g.fillRect(0, y + 4, FW, 3); }
  for (let x = 320; x < FW; x += 320) { g.fillStyle = 'rgba(30,34,38,.4)'; g.fillRect(x, 0, 5, FH); }
  for (let i = 0; i < 160; i++) { const x = r() * FW, y = r() * FH * .4, L = 300 + r() * 1300, q = g.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, 'rgba(36,40,44,.4)'); q.addColorStop(1, 'rgba(36,40,44,0)'); g.fillStyle = q; g.fillRect(x, y, 6 + r() * 16, L); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(52,84,58,${.15 + r() * .25})`; g.beginPath(); g.ellipse(r() * FW, FH - r() * 260, 30 + r() * 120, 10 + r() * 30, 0, 0, TAU); g.fill(); }
  /* los desagües: marco de acero y boca negra */ for (const ox of PR.OUT) { const cx = ox - PR.X0, cy = PR.OY - PR.TOP; g.fillStyle = 'rgb(70,72,78)'; g.fillRect(cx - 170, cy - 130, 340, 260); g.fillStyle = 'rgb(12,14,18)'; g.fillRect(cx - 130, cy - 100, 260, 200); g.fillStyle = 'rgba(160,90,60,.5)'; for (let k = 0; k < 6; k++) g.fillRect(cx - 170 + k * 66, cy + 130, 10, 120 + r() * 160); }
  /* la regla de nivel: franjas rojas y blancas con números */ { const rx = -1950 - PR.X0; for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? 'rgb(190,52,46)' : 'rgb(226,224,214)'; g.fillRect(rx, 120 + k * 100, 70, 100); g.fillStyle = 'rgb(226,224,214)'; g.font = '60px "Bebas Neue", sans-serif'; g.fillText(String(16 - k), rx + 90, 190 + k * 100); } }
  g.fillStyle = 'rgba(50,54,58,.9)'; g.font = '150px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('PRESA DEL NORTE · 1951', FW / 2, 420);
  /* v5 · la cal que sale por cada tongada, el agua que baja por la cara y la franja de la rociada al pie */
  prsCal(g, FW, FH, { seed: 971, step: 150, n: FW / 60, L: 260 }); texDesgaste(PRX.face, { seed: 972, mugre: 380, mugreCol: [40, 60, 66], mugreA: .55, manchas: 26, manchaR: 160, manchaCol: [70, 80, 90] });
  for (const ox of PR.OUT) { const cx = ox - PR.X0, cy = PR.OY - PR.TOP + 130; for (let k = 0; k < 14; k++) { const x = cx - 160 + r() * 320, L = 200 + r() * 700, q = g.createLinearGradient(0, cy, 0, cy + L); q.addColorStop(0, 'rgba(150,84,50,.42)'); q.addColorStop(1, 'rgba(150,84,50,0)'); g.fillStyle = q; g.fillRect(x, cy, 4 + r() * 10, L); } }
  texShade(PRX.face, [30, 40, 72], .5);
  PRX.rocaL = rocaTex(6000, 4200, { seed: 31, tilt: -.1, ragged: true }); PRX.rocaR = rocaTex(6000, 4200, { seed: 37, tilt: .12, ragged: true });
  PRX.capas = [[43, [36, 46, 86], .2], [47, [24, 30, 60], .32], [53, [14, 16, 34], .45]].map(([sd, sh, k]) => rocaTex(4200, 3200, { seed: sd, tilt: sd % 2 ? .1 : -.1, shade: sh, ragged: true, dark: k, d: .6 }));
  PRX.rocaC = rocaTex(9600, 4400, { seed: 41, tilt: .05, teeth: false });
  PRX.walk = matConcrete(4900, 620, { seed: 953, c: [118, 120, 124], slab: 140 }); prsPaseo(PRX.walk); texShade(PRX.walk, [30, 40, 72], .45);
  PRX.wall = matConcrete(4900, 120, { seed: 954, c: [128, 130, 134], slab: 60 }); prsPretil(PRX.wall); texShade(PRX.wall, [30, 40, 72], .4);
  PRX.tower = matConcrete(300, 700, { seed: 955, c: [124, 126, 130], slab: 70 }); { const q = PRX.tower.g; q.fillStyle = 'rgb(46,48,54)'; q.fillRect(100, 460, 100, 240); q.fillStyle = 'rgb(255,214,150)'; q.fillRect(118, 120, 64, 50); q.fillStyle = 'rgba(30,30,34,.7)'; q.fillRect(116, 118, 68, 4); for (let k = 0; k < 9; k++) { q.fillStyle = k % 2 ? 'rgb(190,52,46)' : 'rgb(226,224,214)'; q.fillRect(20, 220 + k * 24, 26, 24); }
    /* v5 · la cal bajo cada tongada, el óxido de las bisagras y la ventana, la placa esmaltada y la mugre que sube del paseo */
    prsCal(q, 300, 700, { seed: 956, step: 70, n: 6, L: 90 }); for (const [x, y] of [[104, 500], [104, 640], [190, 172]]) { const gr = q.createLinearGradient(0, y, 0, y + 90); gr.addColorStop(0, 'rgba(150,80,44,.5)'); gr.addColorStop(1, 'rgba(150,80,44,0)'); q.fillStyle = gr; q.fillRect(x - 3, y, 6, 90); }
    q.fillStyle = 'rgb(226,222,206)'; q.fillRect(206, 420, 70, 26); q.strokeStyle = 'rgb(40,60,110)'; q.lineWidth = 1.5; q.strokeRect(208, 422, 66, 22); q.fillStyle = 'rgb(30,40,80)'; q.font = '700 10px "Space Mono", monospace'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('TORRE', 241, 429); q.font = '700 8px "Space Mono", monospace'; q.fillText('COMPUERTAS', 241, 439);
    texDesgaste(PRX.tower, { seed: 957, mugre: 110, mugreCol: [50, 60, 60], ao: [0, 30, 26, 26], aoA: .35, manchas: 6 }); texShade(PRX.tower, [30, 40, 72], .35); }
  PRX.caseta = matConcrete(400, 320, { seed: 958, c: [116, 118, 122], slab: 80 }); prsCal(PRX.caseta.g, 400, 320, { seed: 959, step: 80, n: 7, L: 70 }); texDesgaste(PRX.caseta, { seed: 960, mugre: 70, mugreCol: [50, 58, 60], ao: [24, 20, 20, 20], aoA: .35, regueros: 10, regY: 0 }); texShade(PRX.caseta, [30, 40, 72], .4);
  PRX.mont = presaMontes(); }
function presaMontes() { const c = mk(1600, 400), g = c.getContext('2d'), r = mulberry32(961); for (const [col, y0, amp] of [['rgb(30,34,52)', 220, 140], ['rgb(18,22,34)', 300, 90]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 400); for (let x = 0; x <= 1600; x += 20) g.lineTo(x, y0 - Math.abs(Math.sin(x * .004 + y0)) * amp - r() * 12); g.lineTo(1600, 400); g.fill(); } return c; }
/* v5 · la cal y el agua en un hormigón (en la textura, cm): bajo cada junta de tongada (cada o.step) salen regueros finos, unos
   blancos de cal con su eflorescencia en la junta y otros oscuros de agua; o.n por junta, o.L su largo */
function prsCal(g, w, h, o = {}) { const r = mulberry32(o.seed ?? 1), st = o.step ?? 150, L0 = o.L ?? 200;
  for (let y = st; y < h; y += st) for (let i = 0; i < (o.n ?? w / 60); i++) { const x = r() * w, L = L0 * (.3 + r()), ww = 1.5 + r() * 5, wet = r() < .45, c = wet ? '24,30,36' : '232,234,224', q = g.createLinearGradient(0, y, 0, y + L);
    q.addColorStop(0, `rgba(${c},${wet ? .3 : .36})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.beginPath(); g.moveTo(x, y); g.lineTo(x + ww, y); g.lineTo(x + ww * .5 + (r() - .5) * 4, y + L); g.closePath(); g.fill();
    if (!wet && r() < .35) { g.fillStyle = 'rgba(236,238,228,.2)'; g.beginPath(); g.ellipse(x, y + 3, 6 + r() * 22, 2 + r() * 3, 0, 0, TAU); g.fill(); } } }
/* el paseo de la coronación (la fila de arriba de la textura es el pie del pretil): la canaleta con sus rejillas, la línea amarilla
   gastada, el camino más liso por el centro, manchas de agua que no se secan, verdín junto a la canaleta y la mancha de aceite de la caseta */
function prsPaseo(T) { const g = T.g, w = T.w, h = T.h, r = mulberry32(962);
  g.fillStyle = 'rgb(44,48,54)'; g.fillRect(0, 0, w, 16); g.fillStyle = 'rgba(200,206,214,.3)'; g.fillRect(0, 16, w, 1.5); g.fillStyle = 'rgba(10,12,16,.5)'; g.fillRect(0, 13, w, 3);
  for (let x = 100; x < w; x += 400) { g.fillStyle = 'rgb(24,26,30)'; g.fillRect(x, 2, 64, 12); g.fillStyle = 'rgb(110,114,120)'; for (let k = 0; k < 8; k++) g.fillRect(x + 3 + k * 8, 2, 2, 12); g.fillStyle = 'rgba(150,84,50,.35)'; g.fillRect(x - 6, 14, 76, 4); }
  for (let i = 0; i < w / 5; i++) { g.fillStyle = `rgba(${60 + r() * 40},${96 + r() * 40},${52 + r() * 20},${.2 + r() * .35})`; g.beginPath(); g.ellipse(r() * w, 18 + r() * 8, 2 + r() * 8, 1 + r() * 2.5, 0, 0, TAU); g.fill(); }
  for (let x = 0; x < w; x += 8) { const a = r() < .22 ? .12 : .5 + r() * .3; g.fillStyle = `rgba(222,184,62,${a})`; g.fillRect(x, 34, 8.2, 7); if (r() < .3) { g.fillStyle = 'rgba(60,60,64,.5)'; g.fillRect(x + r() * 6, 34 + r() * 5, 1 + r() * 3, 1 + r() * 2); } }
  const gp = g.createLinearGradient(0, 60, 0, h); gp.addColorStop(0, 'rgba(236,238,240,0)'); gp.addColorStop(.4, 'rgba(236,238,240,.09)'); gp.addColorStop(.8, 'rgba(236,238,240,.09)'); gp.addColorStop(1, 'rgba(236,238,240,0)'); g.fillStyle = gp; g.fillRect(0, 60, w, h - 60);
  g.save(); g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 60; i++) { const x = r() * w, y = 30 + r() * (h - 40), rx = 50 + r() * 180, k = .15 + r() * .25, q = g.createRadialGradient(x, y, 0, x, y, rx); q.addColorStop(0, `rgba(60,72,92,${.45})`); q.addColorStop(.6, 'rgba(60,72,92,.2)'); q.addColorStop(1, 'rgba(60,72,92,0)'); g.fillStyle = q; g.save(); g.translate(x, y); g.scale(1, k); g.translate(-x, -y); g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); }
  { const x = PR.HOUSE - 160 + PR.WX, y = 460, q = g.createRadialGradient(x, y, 0, x, y, 60); q.addColorStop(0, 'rgba(40,36,44,.55)'); q.addColorStop(.7, 'rgba(90,70,110,.2)'); q.addColorStop(1, 'rgba(40,36,44,0)'); g.fillStyle = q; g.save(); g.translate(x, y); g.scale(1, .4); g.translate(-x, -y); g.fillRect(x - 60, y - 60, 120, 120); g.restore(); }
  g.restore(); }
/* la cara del pretil hacia el paseo: albardilla con su canto, regueros de cal desde arriba, mechinales con su mancha y verdín al pie */
function prsPretil(T) { const g = T.g, w = T.w, h = T.h, r = mulberry32(963);
  g.fillStyle = 'rgba(220,222,226,.28)'; g.fillRect(0, 0, w, 7); g.fillStyle = 'rgba(10,12,18,.45)'; g.fillRect(0, 7, w, 2.5);
  prsCal(g, w, h, { seed: 964, step: 8, n: w / 140, L: 80 }); prsCal(g, w, h, { seed: 966, step: 60, n: w / 160, L: 50 });
  for (let x = 200; x < w; x += 400) { const y = h - 30; g.fillStyle = 'rgb(14,16,20)'; g.fillRect(x - 7, y - 5, 14, 10); g.fillStyle = 'rgba(200,204,210,.3)'; g.fillRect(x - 7, y + 5, 14, 1);
    const q = g.createLinearGradient(0, y + 5, 0, h); q.addColorStop(0, 'rgba(30,40,40,.6)'); q.addColorStop(1, 'rgba(40,70,50,.45)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - 6, y + 5); g.lineTo(x + 6, y + 5); g.lineTo(x + 14, h); g.lineTo(x - 14, h); g.closePath(); g.fill(); }
  for (let i = 0; i < w / 14; i++) { g.fillStyle = `rgba(${50 + r() * 30},${84 + r() * 30},${52 + r() * 16},${.12 + r() * .18})`; g.beginPath(); g.ellipse(r() * w, h - r() * 10, 6 + r() * 16, 2 + r() * 3, 0, 0, TAU); g.fill(); }
  texDesgaste(T, { seed: 965, mugre: 34, mugreCol: [50, 60, 64], mugreA: .5, manchas: 30, manchaR: 40 }); }
/* las luces de las farolas, para después del velo de la noche: un cono que baja hasta el suelo con la lluvia brillando dentro y el
   reflejo en el suelo mojado (una estela que tiembla). Cada farola deja aquí su luz al pintarse; la escena las pinta y vacía la lista */
const PRS_LUZ = [];
const prsNoche = () => cieloTormenta.name === 'cieloTormenta';   /* de día (gotea-otro-dia, de-molde cambian el cielo) las farolas apenas lucen */
function prsLuces(t, rain, o = {}) { const k0 = (o.k ?? 1) * (prsNoche() ? 1 : .2); if (k0 < .01) { PRS_LUZ.length = 0; return; } ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
  for (const L of PRS_LUZ) { const s = PS(L.z); if (L.z - CAM.z < 40) continue; const a = PJ(L.x, L.y, L.z), R = L.rf, bl = PJ(L.x - R, L.yf, L.z), br = PJ(L.x + R, L.yf, L.z), w0 = 9 * s, k = k0 * L.k;
    if (Math.max(a[0], br[0]) < -SW / 2 - 20 || Math.min(a[0], bl[0]) > SW / 2 + 20) continue;
    /* tres trapecios anidados (el borde se deshace en vez de cortar) */ const trap = f => { const P = new Path2D(), cx = (bl[0] + br[0]) / 2, hw = (br[0] - bl[0]) / 2 * f; P.moveTo(a[0] - w0 * f, a[1]); P.lineTo(a[0] + w0 * f, a[1]); P.lineTo(cx + hw, br[1]); P.lineTo(cx - hw, bl[1]); P.closePath(); return P; }, P = trap(1);
    const small = bl[1] - a[1] < 70; for (const [f, al] of small ? [[.8, 1]] : [[1, .3], [.7, .32], [.42, .38]]) { const g = ctx.createLinearGradient(0, a[1], 0, bl[1]); g.addColorStop(0, cssc(L.col, .3 * k * al)); g.addColorStop(.6, cssc(L.col, .1 * k * al)); g.addColorStop(1, cssc(L.col, .025 * k * al)); ctx.fillStyle = g; ctx.fill(f === 1 ? P : trap(f)); }
    /* la lluvia que brilla dentro del cono */ if (rain > .02 && !small) { ctx.save(); ctx.clip(P); const n = Math.round(26 * rain), Hh = bl[1] - a[1];
      for (let i = 0; i < n; i++) { const sp = 1.6 + hsh(i, 3) * .8, ph = (t * sp + hsh(i, 1 + L.x * .001)) % 1, x = lerp(bl[0], br[0], hsh(i, 2)), y = a[1] + ph * Hh * 1.1, ln = (14 + 10 * hsh(i, 4)) * s, al = .55 * k * (1 - ph * .6);
        ctx.strokeStyle = cssc(shc(L.col, .3), al); ctx.lineWidth = Math.max(.6, 1 * s); ctx.beginPath(); ctx.moveTo(x + ln * .18, y - ln); ctx.lineTo(x, y); ctx.stroke(); } ctx.restore(); }
    /* el reflejo en el suelo mojado: estela vertical bajo la farola, hacia la cámara */ if (o.wet !== false) { const f = PJ(L.x, L.yf, L.z), d = PJ(L.x, L.yf + (L.yf - L.y) * .45, L.z), hw = 10 * s, N = 14, dy = (d[1] - f[1]) / N;
      for (let j = 0; j < N; j++) { const u = j / N, y = f[1] + j * dy, x = f[0] + Math.sin(t * 4 + j * 1.3 + L.x) * 2.5 * s * (1 + u * 2), ww = hw * (1 - u * .5) * (.7 + .3 * Math.sin(t * 7 + j * 2.1)); ctx.fillStyle = cssc(L.col, .16 * k * (1 - u) * (1 - u)); ctx.fillRect(x - ww, y, ww * 2, dy + .6); } } }
  ctx.restore(); PRS_LUZ.length = 0; }
/* espuma que corre con el agua: manchas y vetas blancas que bajan hacia la cámara entre z1 y z0 (y = superficie), k la fuerza */
function prsEspuma(t, x0, x1, z0, z1, y, k = 1, o = {}) { if (k < .02) return; const n = Math.round((o.n ?? 40) * k), sp = o.sp ?? .12;
  for (let i = 0; i < n; i++) { const ph = (t * sp * (.7 + hsh(i, 2) * .6) + hsh(i, 1)) % 1, z = lerp(z1, z0, ph), x = lerp(x0, x1, hsh(i, 3)) + Math.sin(t * .7 + i) * 30; if (z - CAM.z < 40) continue;
    const p = PJ(x, y, z), s = PS(z), rx = (40 + hsh(i, 4) * 120) * s * (o.r ?? 1), fl = clamp(Math.abs(y - CAM.y) / Math.max(60, z - CAM.z), .05, .6), al = (o.a ?? .3) * k * Math.sin(ph * PI);
    ctx.fillStyle = `rgba(226,236,246,${al})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, Math.max(.6, rx * fl * .7), 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(240,246,252,${al * 1.3})`; ctx.lineWidth = Math.max(.5, 1.2 * s); ctx.beginPath(); ctx.ellipse(p[0] + rx * .2, p[1], rx * .7, Math.max(.5, rx * fl * .4), 0, PI * .1, PI * 1.2); ctx.stroke(); } }
/* la rociada: nubes de agua pulverizada que suben desde (x, y, z) y se van con el viento (función de t) */
function prsRocio(t, x, y, z, k = 1, o = {}) { if (k < .02 || z - CAM.z < 40) return; const n = o.n ?? 10, s = PS(z), H_ = o.h ?? 500, W_ = o.w ?? 400;
  for (let i = 0; i < n; i++) { const ph = (t * (o.sp ?? .35) + hsh(i, x + 3)) % 1, p = PJ(x + (hsh(i, 1) - .5) * W_ + ph * ph * (o.wx ?? 220), y - ph * H_, z + (hsh(i, 2) - .5) * 80), r = (40 + ph * (o.r ?? 200)) * s, al = (o.a ?? .2) * k * Math.sin(ph * PI);
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(220,232,246,${al})`); g.addColorStop(1, 'rgba(220,232,246,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } }
/* los montes negros sobre el horizonte (en px) */
function montesPx(c) { const hz = toPx(PJ(CAM.x, 0, 1e7))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(c, 0, hz - H * .3, W, H * .3); ctx.restore(); T0(); }
/* el cielo de tormenta con nubes que se mueven y el resplandor del relámpago */
function cieloTormenta(t, fl = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([12, 14, 26], [120, 130, 170], fl))); g.addColorStop(1, cssc(mixc([34, 34, 54], [160, 160, 200], fl))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { const x = ((hsh(i, 1) * W * 1.6 + t * 22 * (1 + hsh(i, 2))) % (W * 1.6)) - W * .3, y = H * (.03 + hsh(i, 3) * .32), w = W * (.18 + hsh(i, 4) * .3); ctx.fillStyle = `rgba(${fl > .2 ? '200,210,240' : '44,48,72'},${.35 + .25 * hsh(i, 5)})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * .16, 0, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* agua que corre: un polígono con su color y rayas que bajan (dir = sentido en z) */
function aguaCorre(t, pts, col, o = {}) { const P = poly3(pts); if (!P) return; ctx.save(); ctx.fillStyle = cssc(col); ctx.fill(P); ctx.clip(P);
  const [x0, x1, z0, z1] = [Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.min(...pts.map(p => p[2])), Math.max(...pts.map(p => p[2]))], y = pts[0][1];
  for (let i = 0; i < (o.n ?? 60); i++) { const x = lerp(x0, x1, hsh(i, 1)), ph = ((hsh(i, 2) + t * (o.sp ?? .25)) % 1), z = lerp(z1, z0, ph), a = PJ(x, y, z), b = PJ(x + (hsh(i, 3) - .5) * 40, y, z - (o.len ?? 220)); ctx.strokeStyle = `rgba(${o.streak ?? '190,214,236'},${(.12 + .22 * hsh(i, 4)) * (o.k ?? 1)})`; ctx.lineWidth = Math.max(.6, 3 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore(); }
/* un chorro en arco desde (x, y0, z0) hacia la cámara; k = fuerza 0…1 */
function chorroArco(t, x, y0, z0, k, o = {}) { if (k < .02) return; const L = (o.len ?? 1100) * (.4 + .6 * k), n = 18, pts = []; for (let i = 0; i <= n; i++) { const s = i / n; pts.push([x + Math.sin(s * 3 + t * 2) * 10, y0 + (-y0) * s * s, z0 - L * s]); }
  const P = pts.map(p => PJ(...p)); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [dx, wf, al] of [[-60, .5, .35], [60, .5, .35], [0, 1, .55]]) for (const [wd, col] of [[(o.w ?? 230) * wf, `rgba(170,206,236,${al * .6 * k})`], [(o.w ?? 230) * wf * .45, `rgba(225,242,252,${al * k})`]]) { ctx.strokeStyle = col; ctx.beginPath(); pts.forEach((q, i) => { const s = i / n, p = PJ(q[0] + dx * s * 3 + Math.sin(t * 7 + i + dx) * 16 * s, q[1], q[2]); ctx.lineWidth = Math.max(1, wd * (1 + s * 1.6) * PS(q[2])); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  /* gotas sueltas que salen del chorro */ for (let j = 0; j < 30; j++) { const s = (t * .9 + hsh(j, x)) % 1, i = Math.min(n - 1, Math.floor(s * n)), p = P[i], sc = PS(pts[i][2]); ctx.fillStyle = `rgba(240,248,255,${.55 * k * (1 - s * .5)})`; ctx.fillRect(p[0] + (hsh(j, 2) - .5) * 160 * s * sc, p[1] + (hsh(j, 5) - .5) * 60 * sc, 5 * sc, 9 * sc); }
  /* la espuma donde cae: nubes blandas que suben y se abren */ const e = pts[n]; for (let j = 0; j < 22; j++) { const ph = (t * .9 + hsh(j, x + 1)) % 1, q = PJ(e[0] + (hsh(j, 3) - .5) * 600 * (.5 + ph), -ph * 620 * k, e[2] + (hsh(j, 4) - .5) * 300), r = (90 + ph * 300) * PS(e[2]), gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gg.addColorStop(0, `rgba(232,240,252,${.38 * (1 - ph) * k})`); gg.addColorStop(1, 'rgba(232,240,252,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); }
  ctx.restore(); const m = PJ(e[0], -300, e[2]); LGT(m[0], m[1], 900 * PS(e[2]), '190,220,255', .3 * k); }
/* ---------- DESDE EL VALLE ---------- */
function drawPresaFuera(t, o = {}) { lightsBegin(); T0(); PRS_LUZ.length = 0; const fl = o.flash ?? 0, op = o.gates ?? 0, spill = o.spill ?? .5;
  cieloTormenta(t, fl); montesPx(PRX.mont);
  /* el embalse asomando sobre la coronación */ { const P = poly3([[-2600, PR.TOP + 30, PR.ZC + 200], [2600, PR.TOP + 30, PR.ZC + 200], [2600, PR.TOP + 30, 9000], [-2600, PR.TOP + 30, 9000]]); if (P) { ctx.fillStyle = 'rgb(30,44,62)'; ctx.fill(P); } }
  /* el suelo del valle y las orillas */ for (let k = -5; k < 5; k++) { hplane(PRX.grava, k * 2000, k * 2000 + 2000, 200, 2200, 0); hplane(PRX.grava, k * 2000, k * 2000 + 2000, 2200, PR.ZC + 100, 0); if (CAM.z + 12 < 200) hplane(PRX.grava, k * 2000, k * 2000 + 2000, -1800, 206, 0); }
  /* el cuenco y el río que baja hacia la cámara */
  aguaCorre(t, [[-1500, -2, PR.ZE + 120], [1500, -2, PR.ZE + 120], [1100, -2, 2800], [-1100, -2, 2800]], mixc([34, 52, 70], [70, 100, 130], op), { sp: .2 + op * .4, n: 50, len: 160 });
  aguaCorre(t, [[-1100, -1, 2800], [1100, -1, 2800], [1500, -1, 300], [o.road ? -700 : -1500, -1, 300]], mixc([36, 54, 72], [62, 92, 120], op), { sp: .25 + op * .5, n: 80 });
  /* v5 · la espuma: en el cuenco al pie de la presa (más si abren) y la que baja con el río */
  prsEspuma(t, -1400, 1400, 2900, PR.ZE + 60, -3, .45 + .55 * op, { n: 46, sp: .05 + op * .08, r: 1.2 }); prsEspuma(t, -1000, 1000, 400, 2800, -2, .3 + .7 * op, { n: 50, sp: .08 + op * .12, a: .22 });
  /* el camino de servicio por la orilla izquierda: losas, bordillo hacia el río y farolillos */
  if (o.road) { { const P = poly3([[-1500, -3, -600], [-800, -3, -600], [-1100, -3, 2800], [-1500, -3, 2800]]); if (P) { ctx.save(); ctx.clip(P); hplane(PRX.walk, -1600, -700, -600, 2800, -3); ctx.restore(); } }
    { const P = poly3([[-810, -18, -600], [-780, -18, -600], [-1090, -18, 2800], [-1120, -18, 2800]]); if (P) { ctx.fillStyle = 'rgb(120,122,128)'; ctx.fill(P); } }
    for (let z = 400; z < 3400; z += 700) put(z, () => { const a = PJ(-1520, -160, z), b = PJ(-1520, 0, z), s = PS(z); ctx.fillStyle = 'rgb(24,26,30)'; ctx.fillRect(a[0] - 3 * s, a[1], 6 * s, b[1] - a[1]); ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.fillRect(a[0] - 8 * s, a[1] - 10 * s, 16 * s, 10 * s); LGT(a[0], a[1], 260 * s, '255,200,130', .4); LGT(b[0], b[1], 240 * s, '255,200,130', .25); }); }
  /* la cara de la presa en arco */ const n = 16; for (let i = 0; i < n; i++) { const xa = lerp(PR.X0, PR.X1, i / n), xb = lerp(PR.X0, PR.X1, (i + 1) / n); vplane(PRX.face, [xa, presaZ(xa)], [xb, presaZ(xb)], PR.TOP, 0, { u0: i / n, u1: (i + 1) / n, n: 1 }); }
  /* la coronación: pretil, farolas, torres, la rueda y la caseta */
  { const pts = []; for (let i = 0; i <= n; i++) { const x = lerp(PR.X0, PR.X1, i / n); pts.push(PJ(x, PR.TOP, presaZ(x) - 10)); } ctx.strokeStyle = 'rgb(150,152,158)'; ctx.lineWidth = Math.max(2, 30 * PS(PR.ZC)); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
  for (let x = -2300; x <= 2300; x += 460) { const z = presaZ(x) - 20, a = PJ(x, PR.TOP - 260, z), b = PJ(x, PR.TOP, z), s = PS(z); ctx.fillStyle = 'rgb(20,22,26)'; ctx.fillRect(a[0] - 4 * s, a[1], 8 * s, b[1] - a[1]); ctx.fillStyle = 'rgba(255,220,160,.95)'; ctx.fillRect(a[0] - 16 * s, a[1] - 8 * s, 32 * s, 12 * s); LGT(a[0], a[1], 520 * s, '255,200,120', .45); const f = PJ(x, PR.TOP + 400, z); LGT(f[0], f[1], 600 * s, '255,200,120', .12); PRS_LUZ.push({ x, y: PR.TOP - 252, z, yf: PR.TOP + 160, rf: 130, col: [255, 204, 140], k: .8 }); }
  for (const tx of PR.TOW) { const z = presaZ(tx); box3({ x0: tx - 170, x1: tx + 170, y0: PR.TOP - 620, y1: PR.TOP, z0: z - 120, z1: z + 120 }, { front: PRX.tower, top: [90, 92, 98], left: [64, 66, 72], right: [64, 66, 72] });
    const c = PJ(tx, PR.TOP - 700, z - 121), s = PS(z); ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); for (let i = 0; i < 20; i++) { const an = t * op * .8 + i / 20 * TAU, r = (i % 2 ? 120 : 100) * s; ctx.lineTo(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(150,60,44)'; ctx.beginPath(); ctx.arc(c[0], c[1], 40 * s, 0, TAU); ctx.fill();
    const l = PJ(tx, PR.TOP - 420, z - 121); LGT(l[0], l[1], 380 * s, '255,210,150', .35); }
  { const z = presaZ(PR.HOUSE); box3({ x0: PR.HOUSE - 220, x1: PR.HOUSE + 120, y0: PR.TOP - 340, y1: PR.TOP, z0: z - 160, z1: z + 60 }, { front: [92, 94, 100], left: [66, 68, 74], top: [74, 76, 82] }); const w = PJ(PR.HOUSE - 160, PR.TOP - 260, z - 161), w2 = PJ(PR.HOUSE - 40, PR.TOP - 150, z - 161); ctx.fillStyle = o.alarm ? (Math.floor(t * 4) % 2 ? 'rgb(255,90,80)' : 'rgb(255,200,140)') : 'rgb(255,214,150)'; ctx.fillRect(w[0], w[1], w2[0] - w[0], w2[1] - w[1]); LGT((w[0] + w2[0]) / 2, (w[1] + w2[1]) / 2, 300 * PS(z), o.alarm ? '255,90,80' : '255,200,140', .45); }
  { const z = presaZ(0) - 20, c = PJ(0, PR.TOP - 190, z), s = PS(z); ctx.strokeStyle = 'rgb(26,26,30)'; ctx.lineWidth = Math.max(1, 14 * s); ctx.beginPath(); ctx.arc(c[0], c[1], 120 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = (o.wheel ?? 0) + k * PI / 3; ctx.lineWidth = Math.max(1, 8 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * 120 * s, c[1] + Math.sin(a) * 120 * s); ctx.stroke(); } }
  /* el aliviadero escalonado (derecha): escalones con agua blanca */
  for (let k = 0; k < 10; k++) { const y0 = PR.TOP + 120 + k * 178, x0 = 2120 + k * 14, z = presaZ(2300) - 60 - k * 70; box3({ x0, x1: x0 + 380, y0, y1: y0 + 178, z0: z - 70, z1: z }, { front: [k % 2 ? 92 : 104, 96, 104], top: [120, 124, 130] }); const a = PJ(x0, y0, z - 70), b = PJ(x0 + 380, y0 + 30, z - 70); ctx.fillStyle = `rgba(220,236,250,${.35 + .4 * spill})`; ctx.fillRect(a[0], a[1], b[0] - a[0], (b[1] - a[1])); for (let j = 0; j < 4; j++) { const ph = (t * 1.6 + j * .25 + k * .1) % 1; const p = PJ(x0 + 380 * hsh(j, k), y0 + ph * 178, z - 72); ctx.fillStyle = `rgba(255,255,255,${.4 * spill * (1 - ph)})`; ctx.fillRect(p[0], p[1], 40 * PS(z), 70 * PS(z)); } }
  /* los focos al pie que alumbran la cara */ for (const fx of [-1100, 1100]) { const f = PJ(fx, -40, PR.ZE - 200); LGT(f[0], f[1] - 300 * PS(PR.ZE), 1600 * PS(PR.ZE), '200,214,240', .22); }
  /* los chorros de los desagües */ for (const ox of PR.OUT) put(presaZ(ox) - 1, () => chorroArco(t, ox, PR.OY + 60, presaZ(ox) - 10, op, { len: 760, w: 170 }));
  /* v5 · la rociada donde caen los chorros y al pie del aliviadero */ for (const ox of PR.OUT) put(presaZ(ox) - 800, () => prsRocio(t, ox, -40, presaZ(ox) - 760, op, { n: 8, h: 900, w: 700, r: 420, a: .14 })); put(presaZ(2300) - 760, () => prsRocio(t, 2300, -20, presaZ(2300) - 740, spill, { n: 6, h: 600, w: 500, r: 300, a: .12 }));
  /* las paredes del cañón, delante de los estribos */
  /* tres capas por lado: lejos (pegada al estribo), en medio y cerca (enmarca); cada una con su borde dentado */
  const CAP = [[2450, PR.ZE + 700, 3300, 2600, -2900], [2800, 2800, 4300, 1300, -2300], [3400, 1500, 5600, 300, -1700]];
  CAP.forEach(([xa, za, xb, zb, top], i) => { put(Math.min(za, zb) + 1, () => { vplane(PRX.capas[i], [-xb, zb], [-xa, za], top, 300, { n: 24 }); vplane(PRX.capas[i], [xa, za], [xb, zb], top, 300, { n: 24, u0: 1, u1: 0 }); }); });
  /* niebla al pie de la presa y entre capas */ put(PR.ZE - 300, () => { for (const [y, a] of [[-200, .22], [-600, .12]]) { const p = PJ(0, y, PR.ZE - 300), g = ctx.createLinearGradient(0, p[1] - 200 * PS(PR.ZE), 0, p[1] + 260 * PS(PR.ZE)); g.addColorStop(0, 'rgba(120,130,160,0)'); g.addColorStop(.5, `rgba(120,130,160,${a})`); g.addColorStop(1, 'rgba(120,130,160,0)'); ctx.fillStyle = g; ctx.fillRect(-SW, p[1] - 200 * PS(PR.ZE), SW * 2, 460 * PS(PR.ZE)); } });
  /* rocas grandes en las orillas */ for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, z = 600 + hsh(i, 1) * 3000, x = side * (1500 + hsh(i, 2) * 700 + (3800 - z) * .15), R = 120 + hsh(i, 3) * 260; put(z, () => { const pts = []; for (let k = 0; k < 9; k++) { const a = PI + k / 8 * PI; pts.push([x + Math.cos(a) * R * (1 + .2 * hsh(i, k)), Math.sin(a) * R * .8 * (1 + .25 * hsh(k, i)), z]); } const P = poly3(pts); if (P) { ctx.fillStyle = cssc(mixc([30, 30, 36], [60, 60, 70], hsh(i, 5))); ctx.fill(P); ctx.strokeStyle = 'rgba(150,160,190,.25)'; ctx.lineWidth = 1; ctx.stroke(P); } }); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('70,80,130', .25); prsLuces(t, o.rain ?? 1, { wet: false, k: .7 }); if (fl > 0) tint('230,236,255', fl * .5, 'screen'); lightsComp(0); }
/* ---------- EN LA CORONACIÓN ---------- */
function presaFarola(t, x, z, fl) { if (z - CAM.z < 20) return; const s = PS(z), H_ = -380, ax = x + 26;
  /* v5 · de hierro, con volumen: basa, fuste, brazo y el farol con su sombrerete; la luz (cono con la lluvia dentro y el reflejo en el
     suelo mojado) se apunta en PRS_LUZ y la escena la pinta después del velo (prsLuces) */
  cil3([x, 0, z], [x, -18, z], 8, [36, 38, 42], { shine: .6 }); cil3([x, -18, z], [x, H_ + 8, z], 3.4, [32, 34, 38], { shine: .9 }); cil3([x, H_ + 10, z], [ax, H_ - 2, z], 2, [32, 34, 38]);
  const a = PJ(ax, H_, z); ctx.fillStyle = 'rgb(24,26,30)'; ctx.beginPath(); ctx.moveTo(a[0] - 15 * s, a[1] + 3 * s); ctx.lineTo(a[0], a[1] - 7 * s); ctx.lineTo(a[0] + 15 * s, a[1] + 3 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,224,170,.95)'; ctx.beginPath(); ctx.ellipse(a[0], a[1] + 8 * s, 11 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,250,236,.9)'; ctx.beginPath(); ctx.ellipse(a[0], a[1] + 9 * s, 5 * s, 2.6 * s, 0, 0, TAU); ctx.fill();
  LGT(a[0], a[1] + 14 * s, 460 * s, '255,196,120', .45 * (1 - fl * .5)); const f = PJ(ax, 0, z - 60); LGT(f[0], f[1], 320 * s, '255,196,120', .22);
  PRS_LUZ.push({ x: ax, y: H_ + 12, z, yf: 0, rf: 150, col: [255, 204, 140], k: 1 - fl * .5 }); if (PRS_LUZ.length > 64) PRS_LUZ.shift(); }
/* una torre de compuertas asomada sobre el pretil: hormigón, puerta, ventana, el engranaje arriba y la cadena; el indicador de nivel */
function presaTorre(t, x, op, lvl) { const z0 = PR.CZ - 80, z1 = PR.CZ + 180; box3({ x0: x - 150, x1: x + 150, y0: -700, y1: 0, z0, z1 }, { front: PRX.tower, top: [96, 98, 104], left: [66, 68, 74], right: [66, 68, 74] });
  const c = PJ(x, -760, z0 + 30), s = PS(z0); ctx.fillStyle = 'rgb(44,44,50)'; ctx.beginPath(); for (let i = 0; i < 24; i++) { const an = t * op * 1.2 + i / 24 * TAU, r = (i % 2 ? 110 : 92) * s; ctx.lineTo(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(150,60,44)'; ctx.beginPath(); ctx.arc(c[0], c[1], 34 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(70,70,76)'; ctx.beginPath(); ctx.arc(c[0], c[1], 12 * s, 0, TAU); ctx.fill();
  const ch0 = PJ(x + 70, -760, z0 + 30), ch1 = PJ(x + 70, -40, z0 - 2); ctx.strokeStyle = 'rgb(36,36,40)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.setLineDash([4 * s, 3 * s]); ctx.lineDashOffset = -t * op * 40 * s; ctx.beginPath(); ctx.moveTo(ch0[0], ch0[1]); ctx.lineTo(ch1[0], ch1[1]); ctx.stroke(); ctx.setLineDash([]);
  /* el indicador de nivel del embalse: una aguja roja que sube por las franjas */ if (lvl !== undefined) { const p = PJ(x - 117, -480 + lvl * 216 * -1 + 216, z0 - 1); ctx.fillStyle = 'rgb(255,70,60)'; ctx.fillRect(p[0] - 14 * s, p[1] - 3 * s, 34 * s, 6 * s); LGT(p[0], p[1], 60 * s, '255,80,60', .5); }
  const w = PJ(x, -580, z0 - 1); LGT(w[0], w[1], 260 * s, '255,214,150', .4); }
/* la llave maestra sobre su pedestal, con la chapa de las flechas fija detrás (ABRIR azul a la izquierda, CERRAR rojo a la derecha) */
function presaRueda(t, ang, o = {}) { const { x, z, y, R } = PR.WHEEL, c = PJ(x, -y, z), s = PS(z), r = R * s;
  /* la chapa */ ctx.fillStyle = 'rgb(56,58,64)'; ctx.fillRect(c[0] - r * 1.7, c[1] - r * 1.45, r * 3.4, r * 2.7); ctx.strokeStyle = 'rgb(120,122,128)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(c[0] - r * 1.7, c[1] - r * 1.45, r * 3.4, r * 2.7);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, r * .09);
  ctx.strokeStyle = 'rgb(90,170,240)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * 1.32, PI * .95, PI * 1.55); ctx.stroke(); { const a = PI * .95, p = [c[0] + Math.cos(a) * r * 1.32, c[1] + Math.sin(a) * r * 1.32]; ctx.fillStyle = 'rgb(90,170,240)'; ctx.beginPath(); ctx.moveTo(p[0] - r * .14, p[1] - r * .12); ctx.lineTo(p[0] + r * .14, p[1] - r * .12); ctx.lineTo(p[0], p[1] + r * .14); ctx.fill(); }
  ctx.strokeStyle = 'rgb(240,80,70)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * 1.32, -PI * .55, PI * .05); ctx.stroke(); { const a = PI * .05, p = [c[0] + Math.cos(a) * r * 1.32, c[1] + Math.sin(a) * r * 1.32]; ctx.fillStyle = 'rgb(240,80,70)'; ctx.beginPath(); ctx.moveTo(p[0] - r * .14, p[1] - r * .12); ctx.lineTo(p[0] + r * .14, p[1] - r * .12); ctx.lineTo(p[0], p[1] + r * .14); ctx.fill(); }
  ctx.font = `700 ${Math.max(4, r * .2)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgb(140,200,255)'; ctx.fillText('ABRIR', c[0] - r * 1.2, c[1] - r * 1.18); ctx.fillStyle = 'rgb(255,120,110)'; ctx.fillText('CERRAR', c[0] + r * 1.15, c[1] - r * 1.18); ctx.restore();
  if (o.glow) LGT(c[0] + r * 1.1, c[1] - r * .6, r * 2, '255,90,80', .4 * o.glow);
  llaveMaestra(t, x, y, z - 2, R, ang, o); }
function presaToma(t, x, z) { const a = PJ(x, -120, z), b = PJ(x, 0, z), s = PS(z), w = 70 * s, g = ctx.createLinearGradient(a[0] - w, 0, a[0] + w, 0); g.addColorStop(0, 'rgb(110,90,50)'); g.addColorStop(.3, 'rgb(200,160,80)'); g.addColorStop(1, 'rgb(60,44,24)'); ctx.fillStyle = g; ctx.fillRect(a[0] - w, a[1], 2 * w, b[1] - a[1]); ctx.fillStyle = 'rgb(90,70,36)'; ctx.fillRect(a[0] - w * 1.25, a[1] - 8 * s, w * 2.5, 16 * s); }
function presaCaseta(t, o = {}) { const X = PR.HOUSE, Z = 520; sombraContacto(X - 200, X + 200, Z - 130, Z + 130, { r: 34, a: .5 }); box3({ x0: X - 200, x1: X + 200, y0: -320, y1: 0, z0: Z - 130, z1: Z + 130 }, { front: PRX.caseta || [96, 98, 104], left: [70, 72, 78], top: [80, 82, 88] });
  /* v5 · el alero de hormigón y el agua que gotea de su canto */ box3({ x0: X - 214, x1: X + 214, y0: -334, y1: -320, z0: Z - 150, z1: Z + 140 }, { front: [104, 106, 112], bottom: [50, 52, 58], left: [76, 78, 84], top: [86, 88, 94] });
  if (prsNoche() && (o.rain ?? 1) > .05) for (let i = 0; i < 9; i++) { const ph = (t * 1.8 + hsh(i, 9)) % 1, x = X - 200 + hsh(i, 8) * 400, p = PJ(x, -320 + ph * 320, Z - 150), s = PS(Z); ctx.fillStyle = `rgba(200,220,240,${.55 * (1 - ph * .7)})`; ctx.fillRect(p[0] - .7 * s, p[1], Math.max(.8, 1.4 * s), 9 * s); }
  const w = poly3([[X - 170, -250, Z - 131], [X - 20, -250, Z - 131], [X - 20, -140, Z - 131], [X - 170, -140, Z - 131]]); if (w) { ctx.fillStyle = o.alarm ? (Math.floor(t * 4) % 2 ? 'rgb(255,90,80)' : 'rgb(255,200,140)') : 'rgb(255,214,150)'; ctx.fill(w); }
  /* el cuadro de mandos visto por la ventana: pilotos */ for (let k = 0; k < 12; k++) { const p = PJ(X - 160 + (k % 6) * 24, -225 + Math.floor(k / 6) * 26, Z - 130.5), on = (o.leds ?? 1) > hsh(k, 7); ctx.fillStyle = on ? ['rgb(80,240,120)', 'rgb(255,80,70)', 'rgb(255,214,90)'][k % 3] : 'rgb(40,40,44)'; ctx.fillRect(p[0], p[1], 8 * PS(Z), 8 * PS(Z)); }
  const c = PJ(X - 95, -195, Z - 131); LGT(c[0], c[1], 300 * PS(Z), o.alarm ? '255,90,80' : '255,200,140', .45); const d = poly3([[X + 50, -230, Z - 131], [X + 150, -230, Z - 131], [X + 150, 0, Z - 131], [X + 50, 0, Z - 131]]); if (d) { ctx.fillStyle = 'rgb(50,52,58)'; ctx.fill(d); }
  const p = PJ(X, -320, Z - 131), s = PS(Z); ctx.fillStyle = 'rgb(220,214,196)'; ctx.font = `${Math.max(3, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SALA DE MANDOS', p[0], p[1] - 8 * s); }
/* la barandilla de tubo sobre el pretil (de ella cuelga Ramiro): postes cada 200 y dos barras */
/* un bolardo de la coronación: base de hierro, cuerpo amarillo con dos franjas negras, sombrerete y un catadióptrico rojo */
function bolardoPresa(x, z) { if (z - CAM.z < 30) return; const ring = (y, r) => Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r]; }), Y = [236, 186, 40], s = PS(z);
  const sh = poly3(ring(-.4, 26)); if (sh) { ctx.fillStyle = 'rgba(8,10,16,.4)'; ctx.fill(sh); }
  cil3([x, 0, z], [x, -8, z], 21, [70, 72, 78]); cil3([x, -8, z], [x, -50, z], 16, Y);
  for (const [a, b] of [[-18, -25], [-33, -40]]) cil3([x, a, z], [x, b, z], 16.3, [32, 32, 36], { shine: .4 });
  cil3([x, -50, z], [x, -56, z], 18, shc(Y, -.12)); const top = poly3(ring(-56, 18)); if (top) { ctx.fillStyle = cssc(shc(Y, .12)); ctx.fill(top); }
  const dx = CAM.x - x, dz = CAM.z - z, dl = Math.hypot(dx, dz) || 1, r = PJ(x + dx / dl * 16.4, -45, z + dz / dl * 16.4); ctx.fillStyle = 'rgb(220,40,40)'; ctx.fillRect(r[0] - 3 * s, r[1] - 2 * s, 6 * s, 4 * s); ctx.fillStyle = 'rgba(255,200,190,.7)'; ctx.fillRect(r[0] - 2 * s, r[1] - 1.5 * s, 1.5 * s, 1.5 * s); }
function presaBaranda(t) { const z = PR.CZ + 5;
  /* v4: tubos con volumen (cil3): postes con su pie atornillado, pasamanos y barra media; solo lo que cae en pantalla */
  const xs = CAM.x - (SW / 2 + 200) / PS(z), xe = CAM.x + (SW / 2 + 200) / PS(z);
  for (let x = -PR.WX; x <= PR.WX; x += 200) { if (x < xs || x > xe) continue; cil3([x, -110, z], [x, -262, z], 3.2, [76, 80, 90], { shine: .8 }); cil3([x, -110, z], [x, -116, z], 6, [60, 62, 70]); }
  cil3([Math.max(-PR.WX, xs), -262, z], [Math.min(PR.WX, xe), -262, z], 4.2, [100, 104, 114], { shine: 1.1 }); cil3([Math.max(-PR.WX, xs), -190, z], [Math.min(PR.WX, xe), -190, z], 2.8, [84, 88, 98]); }
function drawCorona(t, o = {}) { lightsBegin(); T0(); PRS_LUZ.length = 0; const fl = o.flash ?? 0, op = o.open ?? 0;
  cieloTormenta(t, fl); montesPx(PRX.mont);
  /* el valle allá abajo: suelo, el río (crecido si abren) y las luces de Almagre a lo lejos */
  { const P = poly3([[-30000, 2600, 1200], [30000, 2600, 1200], [30000, 2600, 40000], [-30000, 2600, 40000]]); if (P) { ctx.fillStyle = 'rgb(16,18,24)'; ctx.fill(P); } }
  aguaCorre(t, [[-700 - op * 500, 2599, 1000], [700 + op * 500, 2599, 1000], [400 + op * 700, 2599, 40000], [-400 - op * 700, 2599, 40000]], mixc([36, 52, 68], [110, 150, 180], op), { sp: .05 + op * .1, n: 50, len: 1500, k: .6 });
  for (let i = 0; i < 90; i++) { const x = (hsh(i, 1) - .5) * 9000, z = 26000 + hsh(i, 2) * 8000, p = PJ(x, 2590, z), on = (o.townOff ?? 0) < hsh(i, 3); if (!on) continue; ctx.fillStyle = `rgba(255,${200 + (i % 3) * 15},140,${.6 + .4 * Math.sin(t * 2 + i)})`; ctx.fillRect(p[0], p[1], 2, 2); }
  /* las paredes del cañón que bajan hasta el río, a los lados del paseo y siguiendo valle abajo */
  vplane(PRX.rocaC, [-PR.WX, 12000], [-PR.WX, -400], -1600, 2600, { n: 40 }); vplane(PRX.rocaC, [PR.WX, -400], [PR.WX, 12000], -1600, 2600, { n: 40 });
  /* el agua de los desagües cayendo bajo el pretil y la espuma que sube */
  if (op > .02) for (const gx of PR.TOW.concat([0])) { const a = PJ(gx - 160, 60, PR.CZ + 80), b = PJ(gx + 160, 2600, PR.CZ + 500); ctx.save(); const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, `rgba(210,236,255,${.8 * op})`); gr.addColorStop(1, `rgba(230,246,255,${.12 * op})`); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
  /* el paseo, el pretil (y su canto) */
  hplane(PRX.walk, -PR.WX, PR.WX, 150, PR.CZ, 0); /* la cámara está de pie en la corona: el paseo sigue bajo ella */ if (CAM.z + 12 < 150) hplane(PRX.walk, -PR.WX, PR.WX, 150 - (PR.CZ - 150), 156, 0);
  vplane(PRX.wall, [-PR.WX, PR.CZ], [PR.WX, PR.CZ], -110, 0); rinconSombra([-PR.WX, PR.CZ], [PR.WX, PR.CZ], { h: 26, d: 46, a: .34 }); { const P = poly3([[-PR.WX, -110, PR.CZ], [PR.WX, -110, PR.CZ], [PR.WX, -110, PR.CZ + 30], [-PR.WX, -110, PR.CZ + 30]]); if (P) { ctx.fillStyle = 'rgb(150,152,156)'; ctx.fill(P); } }
  /* la junta entre losas y el canal de desagüe del paseo */ for (let x = -PR.WX + 400; x < PR.WX; x += 400) { const a = PJ(x, 0, Math.max(CAM.z + 14, 150 - (PR.CZ - 150))), b = PJ(x, 0, PR.CZ); ctx.strokeStyle = 'rgba(20,22,28,.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  if ((o.ice ?? 0) > 0) { const P = poly3([[-PR.WX, -1, 150 - (PR.CZ - 150)], [PR.WX, -1, 150 - (PR.CZ - 150)], [PR.WX, -1, PR.CZ], [-PR.WX, -1, PR.CZ]]); if (P) { ctx.fillStyle = `rgba(200,230,250,${.45 * o.ice})`; ctx.fill(P); } }
  if (op > .1) put(PR.CZ + 10, () => { for (let i = 0; i < 46; i++) { const gx = PR.TOW.concat([0])[i % 3], ph = (t * 1.2 + hsh(i, 1)) % 1, p = PJ(gx + (hsh(i, 2) - .5) * 400, -110 - ph * 340 * op, PR.CZ + 20), r = (10 + ph * 40) * PS(PR.CZ); ctx.fillStyle = `rgba(230,240,255,${.5 * (1 - ph) * op})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } });
  for (const x of [-2200, -800, 800, 2200]) put(PR.CZ - 10, () => presaFarola(t, x, PR.CZ - 10, fl));
  put(PR.CZ + 5, () => presaBaranda(t));
  /* v4: bolardos amarillos con franjas (antes, cubos lisos que desde la cámara lateral parecían un fallo) */ for (let x = -2100; x <= 2100; x += 600) if (Math.abs(x) > 300) put(PR.CZ - 40, () => bolardoPresa(x, PR.CZ - 38));
  for (const x of [-1150, 1150]) put(PR.CZ - 1, () => { const c = PJ(x, -160, PR.CZ - 1), s = PS(PR.CZ); ctx.lineWidth = 14 * s; ctx.strokeStyle = 'rgb(230,90,60)'; ctx.beginPath(); ctx.arc(c[0], c[1], 34 * s, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgb(236,232,222)'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(c[0], c[1], 34 * s, k * PI / 2 - .25, k * PI / 2 + .25); ctx.stroke(); } });
  put(PR.CZ - 2, () => { const a = PJ(830, -330, PR.CZ - 2), b = PJ(1050, -230, PR.CZ - 2), s = PS(PR.CZ); ctx.fillStyle = 'rgb(236,200,60)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `700 ${Math.max(3, 22 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('PELIGRO', (a[0] + b[0]) / 2, a[1] + 30 * s); ctx.font = `${Math.max(3, 14 * s)}px "Space Mono", monospace`; ctx.fillText('NO ASOMARSE', (a[0] + b[0]) / 2, a[1] + 60 * s); const q = PJ(940, 0, PR.CZ - 2); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(q[0] - 3 * s, b[1], 6 * s, q[1] - b[1]); });
  for (const x of PR.TOW) put(PR.CZ - 80, () => { sombraContacto(x - 150, x + 150, PR.CZ - 80, PR.CZ - 60, { r: 30, a: .5 }); presaTorre(t, x, op, x < 0 ? o.level : undefined); });
  /* v5 · la rociada de los desagües abiertos sube por encima del pretil y el viento se la lleva */ if (op > .05) put(PR.CZ + 30, () => { for (const gx of PR.TOW.concat([0])) prsRocio(t, gx, -60, PR.CZ + 60, op, { n: 9, h: 520, w: 420, r: 260, a: .16, wx: 300 }); });
  put(PR.TOMA.z, () => presaToma(t, PR.TOMA.x, PR.TOMA.z));
  put(390, () => presaCaseta(t, o));
  put(PR.WHEEL.z, () => presaRueda(t, o.wheel ?? 0, { ice: (o.ice ?? 0) > .5, glow: o.wheelGlow }));
  for (const [x, z, rx, rz] of [[-1500, 300, 200, 50], [-400, 420, 260, 50], [700, 260, 160, 40], [1500, 460, 200, 46]]) put(z + 50, () => charcoLluvia(t, x, z, rx, rz, { glow: [255, 196, 120], rain: o.rain ?? 1 }));
  if (o.items) o.items(put, t);
  flush();
  salpicaduras(t, { x0: -PR.WX, x1: PR.WX, z0: 200, z1: PR.CZ }, o.rain ?? 1, { n: 90 });
  if (o.fx) o.fx(t);
  tint('80,90,140', .28); prsLuces(t, o.rain ?? 1); if (fl > 0) tint('230,236,255', fl * .45, 'screen'); lightsComp(0); }
/* ---------- EL EMBALSE (desde la orilla) ---------- */
function drawEmbalse(t, o = {}) { lightsBegin(); T0(); const fl = o.flash ?? 0, lv = o.level ?? 1, wy = (1 - lv) * 120;
  cieloTormenta(t, fl); montesPx(PRX.mont);
  vplane(PRX.rocaL, [-4200, 9000], [-1800, 300], -2600, 400, { n: 30 }); vplane(PRX.rocaR, [1800, 300], [4200, 9000], -2600, 400, { n: 30, u0: 1, u1: 0 });
  /* la presa al fondo: el canto de la coronación, sus farolas y las torres vistas desde atrás */ { const z = 6200; const P = poly3([[-2600, -150, z], [2600, -150, z], [2600, 40, z], [-2600, 40, z]]); if (P) { ctx.fillStyle = 'rgb(70,72,80)'; ctx.fill(P); } for (let x = -2200; x <= 2200; x += 550) { const p = PJ(x, -420, z), s = PS(z); ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.fillRect(p[0] - 10 * s, p[1], 20 * s, 10 * s); LGT(p[0], p[1], 400 * s, '255,200,120', .4); }
    for (const tx of PR.TOW) box3({ x0: tx - 150, x1: tx + 150, y0: -760, y1: 40, z0: z - 40, z1: z + 200 }, { front: [80, 82, 90], top: [96, 98, 104] }); }
  /* el agua: superficie con lluvia (anillos), el reflejo de las farolas, la marca del nivel en las rocas */
  aguaCorre(t, [[-4200, wy, 260], [4200, wy, 260], [4200, wy, 6150], [-4200, wy, 6150]], [30, 44, 60], { sp: .02, n: 40, len: 400, k: .5 });
  for (let i = 0; i < 70; i++) { const ph = (t * 1.5 + hsh(i, 1)) % 1, x = (hsh(i, 2) - .5) * 4000, z = 400 + hsh(i, 3) * 3000, p = PJ(x, wy, z), s = PS(z); ctx.strokeStyle = `rgba(190,210,236,${.35 * (1 - ph)})`; ctx.lineWidth = Math.max(.5, 1.4 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], ph * 60 * s, ph * 16 * s, 0, 0, TAU); ctx.stroke(); }
  /* v5 · borreguillos: la espuma de las olas que levanta el viento */ prsEspuma(t, -3800, 3800, 500, 5000, wy - 1, .7, { n: 60, sp: .03, r: .8, a: .2 });
  for (let x = -2200; x <= 2200; x += 550) { const a = PJ(x, wy, 6000), b = PJ(x, wy, 2600); ctx.fillStyle = 'rgba(255,200,120,.12)'; ctx.fillRect(a[0] - 3, a[1], 6, b[1] - a[1]); }
  if (lv < .99) for (const sx of [-1, 1]) { const a = PJ(sx * 1850, 0, 400), b = PJ(sx * 1850, wy, 400); ctx.fillStyle = 'rgba(120,110,80,.5)'; ctx.fillRect(a[0] - 300 * PS(400) * (sx < 0 ? 0 : 1), a[1], 300 * PS(400), b[1] - a[1]); }
  /* la orilla de grava donde están (delante) */ { const P = poly3([[-4200, 1, 0], [4200, 1, 0], [4200, wy + 1, 330], [-4200, wy + 1, 330]]); if (P) { ctx.fillStyle = 'rgb(54,50,46)'; ctx.fill(P); } for (let i = 0; i < 120; i++) { const p = PJ((hsh(i, 1) - .5) * 4000, 0, 60 + hsh(i, 2) * 260); ctx.fillStyle = `rgba(${hsh(i, 3) < .5 ? '90,86,80' : '30,28,26'},.7)`; ctx.fillRect(p[0], p[1], 4 * PS(200), 3 * PS(200)); } }
  /* las boyas de la línea de seguridad */ for (let x = -1700; x <= 1700; x += 170) { const z = 2400 + Math.abs(x) * .3, p = PJ(x, wy - 10 + Math.sin(t * 2 + x) * 6, z), s = PS(z); ctx.fillStyle = (x / 170) % 2 ? 'rgb(220,90,60)' : 'rgb(230,226,214)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 14 * s, 9 * s, 0, 0, TAU); ctx.fill(); }
  if ((o.steam ?? 0) > 0) put(2000, () => { for (let i = 0; i < 90; i++) { const ph = (t * .2 + hsh(i, 1)) % 1, z = 900 + hsh(i, 3) * 3000, p = PJ((hsh(i, 2) - .5) * 3600 + Math.sin(t + i) * 60, wy - ph * 1400, z), r = (60 + ph * 300) * PS(z), a = .1 * o.steam * Math.sin(ph * PI), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(226,230,240,${a})`); g.addColorStop(1, 'rgba(226,230,240,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('70,80,130', .28); if (fl > 0) tint('230,236,255', fl * .45, 'screen'); lightsComp(0); }
