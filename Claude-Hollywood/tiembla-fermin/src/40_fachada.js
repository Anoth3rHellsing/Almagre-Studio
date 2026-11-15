/* =====================================================================
   EXTERIOR · LA MANSIÓN ULLOA DESDE FUERA (con las salas de verdad detrás de cada ventana)
   Mundo (cm): fachada en z = 0 (muro de 40 cm: z 0…40) · el suelo del jardín en y = 0 · planta baja a y = -80 (zócalo con
   respiraderos) · primer piso a y = -540 · cornisa a -980 · cubierta abuhardillada hasta -1240 · torre central (x -250…250)
   hasta -1560 con el reloj y la aguja hasta -1980.
     alas de 1200 cm (x -1650…-450 y 450…1650), cuatro ventanas por piso · cuerpo central (x -450…450) con el pórtico,
     la puerta, el ventanal en arco del vestíbulo y la torre
   Lo que se ve por cada ventana es la sala real (20_vestibulo … 26_sotano) dibujada con su propia lista de profundidad:
   la cámara se traslada al sistema de la sala (CAM − desplazamiento) y todo se recorta a los huecos de esa sala.
   Así, en el plano general, por la biblioteca se ve a Don Evaristo leyendo junto al fuego frío, el piano bajo su sábana
   en el salón de música, Pituca que cruza la galería, el agua del sótano por los respiraderos…
   Jardín: camino de grava desde la verja (z -1900) hasta el pórtico, setos, la fuente rota, las tres lápidas de la familia,
   árboles muertos, la verja de hierro con sus pilares y faroles.
   ===================================================================== */
const MAN = { GF: -80, FF: -540, COR: -980, ROOF: -1240, TW: 250, TWH: -1560, SPIRE: -1980, W1: 450, W2: 1650, GATE: -1900, wall: 40 };
const EX = {};
/* las salas y cómo se colocan detrás de la fachada (desplazamiento local → mundo) */
const MROOMS = [
  { id: 'bib', off: [-1050, MAN.GF, MAN.wall], wins: () => BIB.win },
  { id: 'com', off: [1050, MAN.GF, MAN.wall], wins: () => COM.win },
  { id: 'mus', off: [-1050, MAN.FF, MAN.wall], wins: () => MUS.win },
  { id: 'gal', off: [750, MAN.FF, MAN.wall], wins: () => GAL.win },
  { id: 'alc', off: [1350, MAN.FF, MAN.wall], wins: () => ALC.win },
  { id: 'ves', off: [0, MAN.GF, MAN.wall], wins: () => VES_FRONT },
  { id: 'pit', off: [0, -1020, MAN.wall], wins: () => PIT.win },
  { id: 'sot', off: [0, 360, MAN.wall], wins: () => SOT.win },
];
/* huecos del vestíbulo en la fachada: el ventanal en arco, las ventanas laterales y la puerta (solo cuando está abierta) */
const VES_FRONT = [{ x0: -150, x1: 150, y0: -760, y1: -440, z: 0, cols: 3, rows: 4, arch: true }, { x0: -330, x1: -230, y0: -330, y1: -90, z: 0, cols: 1, rows: 3 }, { x0: 230, x1: 330, y0: -330, y1: -90, z: 0, cols: 1, rows: 3 }];
/* ---------- pintar ---------- */
function facStone(w, h, o = {}) {
  const T = tex(w, h, o.d ?? .7), g = T.g, r = mulberry32(o.seed ?? 3), base = o.c || [150, 142, 132];
  g.fillStyle = cssc(shc(base, -.45)); g.fillRect(0, 0, w, h);
  const CH = o.course ?? 34;
  for (let y = 0; y < h; y += CH) for (let x = -r() * 80; x < w;) { const rus = y > h - 520, bw = (rus ? 90 : 56) + r() * 50, c = shc(base, (r() - .5) * .2 - (y > h - 120 ? .12 : 0));
    const gr = g.createLinearGradient(0, y, 0, y + CH); gr.addColorStop(0, cssc(shc(c, .08))); gr.addColorStop(1, cssc(shc(c, -.08))); g.fillStyle = gr; g.fillRect(x + (rus ? 2.4 : 1), y + (rus ? 2.4 : 1), bw - (rus ? 4.8 : 2), CH - (rus ? 4.8 : 2));
    for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(${r() < .5 ? '60,56,52' : '220,214,200'},${.08 + r() * .12})`; g.beginPath(); g.ellipse(x + r() * bw, y + r() * CH, 1 + r() * 5, .6 + r() * 2, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(255,250,236,.14)'; g.fillRect(x + 1.2, y + 1.2, bw - 2.4, 1.4); g.fillStyle = 'rgba(30,26,30,.28)'; g.fillRect(x + 1.2, y + CH - 3.4, bw - 2.4, 2.2); x += bw; }
  /* churretes de lluvia y hollín desde las cornisas, verdín abajo */
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < w / 10; i++) { const x = r() * w, y = r() * h * .85, L = 60 + r() * 260, ww = 2 + r() * 5, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(70,66,76,${.12 + r() * .18})`); gr.addColorStop(1, 'rgba(70,66,76,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.lineTo(x + ww, y); g.lineTo(x + ww * .5 + (r() - .5) * 4, y + L); g.closePath(); g.fill(); }
  for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 120, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(${r() < .5 ? '120,110,100' : '90,96,110'},.35)`); rg.addColorStop(1, 'rgba(120,110,100,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over';
  { const gr = g.createLinearGradient(0, h - 160, 0, h); gr.addColorStop(0, 'rgba(60,80,50,0)'); gr.addColorStop(1, 'rgba(60,80,50,.55)'); g.fillStyle = gr; g.fillRect(0, h - 160, w, 160); }
  /* hiedra: tallos que trepan y racimos de hojas */
  for (let k = 0; k < (o.ivy ?? 3); k++) { let x = r() * w, y = h; const top = h * (.2 + r() * .5), pts = [];
    while (y > top) { pts.push([x, y]); x += (r() - .5) * 30; y -= 10 + r() * 12; }
    for (let s = 0; s < 6; s++) { const off = (r() - .5) * 120; g.strokeStyle = 'rgba(50,40,30,.6)'; g.lineWidth = 1; g.beginPath(); pts.forEach(([px, py], i) => { const q = [px + off * (1 - py / h) + Math.sin(i * .7 + s) * 10, py]; i ? g.lineTo(...q) : g.moveTo(...q); }); g.stroke();
      for (const [px, py] of pts) { if (r() < .4) continue; const lx = px + off * (1 - py / h) + (r() - .5) * 26, ly = py + (r() - .5) * 14; for (let q = 0; q < 4; q++) { g.fillStyle = cssc(pick3(r, [[40, 70, 40], [56, 90, 48], [30, 54, 34], [70, 100, 56]]), .92); g.save(); g.translate(lx + (r() - .5) * 14, ly + (r() - .5) * 10); g.rotate(r() * TAU); g.beginPath(); g.moveTo(0, -5); g.lineTo(4, -1); g.lineTo(2.4, 4); g.lineTo(-2.4, 4); g.lineTo(-4, -1); g.closePath(); g.fill(); g.restore(); } } } }
  wcTex(g, T.c.width, T.c.height, .3, .3);
  return T;
}
function matSlate(w, h, o = {}) {
  const T = tex(w, h, o.d ?? .5), g = T.g, r = mulberry32(o.seed ?? 5); g.fillStyle = 'rgb(40,42,52)'; g.fillRect(0, 0, w, h);
  for (let y = 0, row = 0; y < h; y += 14, row++) for (let x = -(row % 2) * 12; x < w; x += 24) { if (r() < .03) continue; const c = shc([70, 74, 88], (r() - .5) * .3); g.fillStyle = cssc(c); g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 23, y); g.lineTo(x + 23, y + 10); g.quadraticCurveTo(x + 12, y + 16, x + 1, y + 10); g.fill(); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 2, y + 1, 20, 1.2); }
  for (let i = 0; i < 12; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 60, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(80,110,70,.3)'); rg.addColorStop(1, 'rgba(80,110,70,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  wcTex(g, T.c.width, T.c.height, .25, .3); return T;
}
/* huecos que se troquelan en la textura de un tramo de fachada (rectángulos en el mundo → px de la textura) */
function cutHoles(T, x0, yTop, holes) { const g = T.g; g.save(); g.globalCompositeOperation = 'destination-out'; for (const W_ of holes) { if (W_.round) { g.beginPath(); g.ellipse((W_.x0 + W_.x1) / 2 - x0, (W_.y0 + W_.y1) / 2 - yTop, (W_.x1 - W_.x0) / 2, (W_.y1 - W_.y0) / 2, 0, 0, TAU); g.fill(); } else if (W_.arch) { const cx = (W_.x0 + W_.x1) / 2 - x0, rw = (W_.x1 - W_.x0) / 2; g.beginPath(); g.moveTo(W_.x0 - x0, W_.y1 - yTop); g.lineTo(W_.x0 - x0, W_.y0 + rw - yTop); g.arc(cx, W_.y0 + rw - yTop, rw, PI, TAU); g.lineTo(W_.x1 - x0, W_.y1 - yTop); g.closePath(); g.fill(); } else g.fillRect(W_.x0 - x0, W_.y0 - yTop, W_.x1 - W_.x0, W_.y1 - W_.y0); } g.restore(); }
/* todos los huecos de la fachada en coordenadas del mundo, con la sala a la que pertenecen */
function manHoles() {
  if (EX.holes) return EX.holes; const L = [];
  for (const R of MROOMS) for (const w of R.wins()) L.push({ room: R.id, x0: w.x0 + R.off[0], x1: w.x1 + R.off[0], y0: w.y0 + R.off[1], y1: w.y1 + R.off[1], z: 0, arch: w.arch, round: w.round, cols: w.cols, rows: w.rows, seed: L.length * 7 + 3 });
  L.push({ room: 'ves', door: true, x0: -110, x1: 110, y0: MAN.GF - 300, y1: MAN.GF, z: 0 });
  return EX.holes = L;
}
function fachadaPaint() {
  const H = manHoles();
  EX.wingL = facStone(1200, 980, { seed: 31, ivy: 4 }); EX.wingR = facStone(1200, 980, { seed: 32, ivy: 3 }); EX.center = facStone(900, 980, { seed: 33, c: [184, 176, 164], ivy: 2 }); EX.tower = facStone(500, 600, { seed: 34, c: [180, 172, 160], ivy: 1 });
  cutHoles(EX.wingL, -1650, -980, H.filter(h => h.x1 <= -450 && h.y0 > -980)); cutHoles(EX.wingR, 450, -980, H.filter(h => h.x0 >= 450 && h.y0 > -980)); cutHoles(EX.center, -450, -980, H.filter(h => h.x0 >= -450 && h.x1 <= 450 && h.y0 > -980)); cutHoles(EX.tower, -250, -1580, H.filter(h => h.y1 < -980));
  EX.slate = matSlate(1700, 300, { seed: 35 }); EX.slateT = matSlate(500, 420, { seed: 36 });
  EX.doorL = sprDoorLeaf(110, 300, [60, 36, 26], 41); EX.doorR = sprDoorLeaf(110, 300, [60, 36, 26], 42);
  EX.lawn = matGrass(4400, 2600, { seed: 37, c: [52, 70, 46], d: .35 }); EX.path = matGravel(260, 1700, { seed: 38, c: [120, 110, 96], d: .5, leaves: 400 });
  /* cielo de tormenta (se pinta una vez; las nubes delante se mueven en vivo) */
  EX.sky = (() => { const T = tex(1600, 800, .7), g = T.g, r = mulberry32(9); const gr = g.createLinearGradient(0, 0, 0, 800); gr.addColorStop(0, 'rgb(14,16,32)'); gr.addColorStop(.6, 'rgb(36,40,70)'); gr.addColorStop(1, 'rgb(60,58,84)'); g.fillStyle = gr; g.fillRect(0, 0, 1600, 800);
    for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(230,236,255,${r() * .6})`; g.fillRect(r() * 1600, r() * 500, 1.2, 1.2); }
    for (let k = 0; k < 18; k++) wcWash(g, ellP(r() * 1600, 100 + r() * 500, 120 + r() * 220, 24 + r() * 40, 24), [40, 44, 70], .7, { reserve: false, mode: 'source-over', amt: 8, seed: k, edge: false });
    return T; })();
  EX.dawn = (() => { const T = tex(1600, 800, .7), g = T.g, r = mulberry32(10); const gr = g.createLinearGradient(0, 0, 0, 800); gr.addColorStop(0, 'rgb(90,110,170)'); gr.addColorStop(.55, 'rgb(240,170,160)'); gr.addColorStop(1, 'rgb(255,214,160)'); g.fillStyle = gr; g.fillRect(0, 0, 1600, 800);
    for (let k = 0; k < 14; k++) wcWash(g, ellP(r() * 1600, 120 + r() * 400, 120 + r() * 200, 16 + r() * 30, 24), [255, 200, 190], .55, { reserve: false, mode: 'source-over', amt: 8, seed: k + 20, edge: false }); return T; })();
  /* colinas y la ciudad de Almagre a lo lejos, con sus luces */
  EX.hills = (() => { const S = spr([-6000, -1400, 6000, 0], .12), g = S.g, r = mulberry32(12); g.fillStyle = 'rgb(24,26,40)'; g.beginPath(); g.moveTo(-6000, 0); for (let x = -6000; x <= 6000; x += 200) g.lineTo(x, -500 - Math.sin(x * .0007) * 300 - r() * 120); g.lineTo(6000, 0); g.fill();
    g.fillStyle = 'rgb(18,20,30)'; let x = -4000; while (x < 4000) { const w = 120 + r() * 260, h = 200 + r() * 700; g.fillRect(x, -h, w, h); for (let k = 0; k < h * w / 4000; k++) if (r() < .5) { g.fillStyle = `rgba(255,${200 + r() * 40},120,${.6 + r() * .4})`; g.fillRect(x + r() * w, -r() * h, 14, 18); g.fillStyle = 'rgb(18,20,30)'; } x += w + 40; } return S; })();
  /* árbol muerto (silueta grande) */
  EX.tree = (() => { const S = spr([-500, -1500, 500, 10], .35), g = S.g, r = mulberry32(14); g.strokeStyle = 'rgb(16,14,20)'; g.lineCap = 'round';
    const br = (x, y, a, L, w, d) => { if (d > 8 || L < 14) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (r() - .5) * L * .3, (y + y2) / 2, x2, y2); g.stroke(); const n = d < 2 ? 3 : 2; for (let k = 0; k < n; k++) br(x2, y2, a + (r() - .5) * 1.4 + (k - (n - 1) / 2) * .5, L * (.62 + r() * .2), w * .64, d + 1); };
    br(0, 0, -PI / 2, 520, 60, 0); g.fillStyle = 'rgb(16,14,20)'; g.beginPath(); g.ellipse(0, 0, 90, 14, 0, 0, TAU); g.fill(); return S; })();
  /* lápidas de la familia */
  EX.stones = ['ROSAURA', 'EVARISTO', 'PITUCA'].map((n, i) => { const S = spr([-50, -130, 50, 2], 1.2), g = S.g, h = i === 2 ? 80 : 120; g.fillStyle = 'rgb(120,120,126)'; g.beginPath(); g.moveTo(-40, 0); g.lineTo(-40, -h + 40); g.arc(0, -h + 40, 40, PI, TAU); g.lineTo(40, 0); g.fill(); g.fillStyle = 'rgba(60,90,50,.5)'; g.fillRect(-40, -24, 80, 24); g.fillStyle = 'rgba(30,30,36,.8)'; g.font = '700 10px Georgia, serif'; g.textAlign = 'center'; g.fillText('R.I.P.', 0, -h + 34); g.font = '700 9px Georgia, serif'; g.fillText(n, 0, -h + 54); g.font = '7px Georgia, serif'; g.fillText('1887', 0, -h + 66); g.strokeStyle = 'rgba(30,30,36,.5)'; g.lineWidth = .8; g.beginPath(); g.moveTo(-10, -h + 20); g.lineTo(-4, -h + 40); g.lineTo(-12, -h + 60); g.stroke(); return S; });
  /* la fuente rota con su estatua sin cabeza */
  EX.fountain = (() => { const S = spr([-170, -300, 170, 4], .9), g = S.g; g.fillStyle = 'rgb(130,128,124)'; g.beginPath(); g.ellipse(0, -20, 160, 30, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(20,30,34)'; g.beginPath(); g.ellipse(0, -24, 140, 22, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(110,108,104)'; g.fillRect(-160, -20, 320, 24);
    g.fillRect(-16, -150, 32, 130); g.beginPath(); g.ellipse(0, -150, 60, 12, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,138,132)'; g.beginPath(); g.moveTo(-18, -160); g.lineTo(18, -160); g.lineTo(14, -250); g.lineTo(26, -270); g.lineTo(6, -262); g.lineTo(-10, -262); g.lineTo(-16, -240); g.fill(); g.fillStyle = 'rgba(60,90,50,.6)'; g.fillRect(-160, -10, 320, 14); return S; })();
  /* farol de la verja (la luz es viva) */
  EX.lamp = (() => { const S = spr([-20, -70, 20, 2], 2), g = S.g; g.fillStyle = 'rgb(30,30,34)'; g.fillRect(-3, -14, 6, 14); g.beginPath(); g.moveTo(-14, -16); g.lineTo(14, -16); g.lineTo(10, -56); g.lineTo(-10, -56); g.fill(); g.fillStyle = 'rgba(255,200,120,.85)'; g.beginPath(); g.moveTo(-10, -20); g.lineTo(10, -20); g.lineTo(7, -52); g.lineTo(-7, -52); g.fill(); g.fillStyle = 'rgb(30,30,34)'; g.beginPath(); g.moveTo(-16, -56); g.lineTo(0, -70); g.lineTo(16, -56); g.fill(); return S; })();
  EX.hedge = (() => { const S = spr([-160, -150, 160, 4], .9), g = S.g, r = mulberry32(17); for (let k = 0; k < 140; k++) { const x = -150 + r() * 300, y = -10 - r() * 130; g.fillStyle = cssc(pick3(r, [[30, 46, 30], [40, 60, 38], [24, 36, 26], [50, 70, 44]])); g.beginPath(); g.arc(x, y, 12 + r() * 14, 0, TAU); g.fill(); } return S; })();
  EX.bat = null;
}
/* ---------- dibujar las salas a través de sus ventanas ---------- */
const ROOM_DRAW = { ves: drawVestibulo, bib: drawBiblioteca, com: drawComedor, mus: drawMusica, gal: drawGaleria, alc: drawAlcoba, pit: drawPituca, sot: drawSotano };
function holeScreen(h) { const a = PJ(h.x0, h.y0, h.z), b = PJ(h.x1, h.y1, h.z); return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] }; }
function holePath(P, h) { const R = holeScreen(h); if (h.round) P.ellipse(R.x + R.w / 2, R.y + R.h / 2, R.w / 2, R.h / 2, 0, 0, TAU); else if (h.arch) { const rw = R.w / 2; P.moveTo(R.x, R.y + R.h); P.lineTo(R.x, R.y + rw); P.arc(R.x + rw, R.y + rw, rw, PI, TAU); P.lineTo(R.x + R.w, R.y + R.h); P.closePath(); } else P.rect(R.x, R.y, R.w, R.h); return R; }
/* o.rooms = {id: opciones de esa sala (cast, door, piano, …)}; o.doorOpen = 0–1 (la puerta principal) */
function manInteriors(t, o) { for (const R of MROOMS) if (R.id !== 'pit') manRoom(t, o, R); }
/* una sala detrás de sus ventanas (la de la torre se dibuja dentro de la torre: el tejado de detrás la taparía) */
function manRoom(t, o, R) {
  {
    const hs = manHoles().filter(h => h.room === R.id && (!h.door || (o.doorOpen ?? 0) > .02)); if (!hs.length) return;
    const P = new Path2D(); let any = false; for (const h of hs) { const S = holeScreen(h); if (S.x + S.w < -SW / 2 || S.x > SW / 2 || S.y + S.h < -520 || S.y > 520) continue; holePath(P, h); any = true; }
    if (!any) return;
    ctx.save(); ctx.clip(P);
    ctx.fillStyle = 'rgb(16,14,20)'; ctx.fillRect(-SW, -600, SW * 2, 1200);
    const cx = CAM.x, cy = CAM.y, cz = CAM.z, D = DLIST; CAM.x -= R.off[0]; CAM.y -= R.off[1]; CAM.z -= R.off[2]; DLIST = [];
    try { ROOM_DRAW[R.id](t, { ...(o.rooms && o.rooms[R.id] || {}), ext: true }); flush(); } finally { DLIST = D; CAM.x = cx; CAM.y = cy; CAM.z = cz; T0(); }
    /* las salas están más oscuras que la fachada a la luz de la luna */
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(${o.dawn ? '170,160,176' : '120,120,160'},1)`; ctx.fillRect(-SW, -600, SW * 2, 1200); ctx.globalCompositeOperation = 'source-over';
    for (const h of hs) { const S = holeScreen(h); intReflect(S, h, h.seed, o.dawn ? 0 : 1, intFresnel(h)); }
    ctx.restore();
  }
}
/* el grosor del muro (40 cm) en cada hueco: solo las caras que mira la cámara */
function manReveals(o) {
  const n = o.dawn ? .2 : .55, D = MAN.wall, F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  for (const h of manHoles()) { if (h.round || (h.door && (o.doorOpen ?? 0) < .02)) continue; const top = h.arch ? h.y0 + (h.x1 - h.x0) / 2 : h.y0, c = shc([150, 142, 132], -n);
    if (CAM.x > h.x0) F([[h.x0, top, 0], [h.x0, top, D], [h.x0, h.y1, D], [h.x0, h.y1, 0]], shc(c, -.25));
    if (CAM.x < h.x1) F([[h.x1, top, 0], [h.x1, top, D], [h.x1, h.y1, D], [h.x1, h.y1, 0]], shc(c, -.15));
    if (CAM.y > h.y0 && !h.arch) F([[h.x0, h.y0, 0], [h.x1, h.y0, 0], [h.x1, h.y0, D], [h.x0, h.y0, D]], shc(c, -.4));
    if (CAM.y < h.y1) F([[h.x0, h.y1, 0], [h.x1, h.y1, 0], [h.x1, h.y1, D], [h.x0, h.y1, D]], shc(c, .1)); }
}
/* parteluces de las ventanas (delante de las salas, detrás de la fachada) */
function manMullions(only) {
  const P = new Path2D(), L = (x0, y0, x1, y1) => { const a = PJ(x0, y0, MAN.wall * .6), b = PJ(x1, y1, MAN.wall * .6); P.moveTo(...a); P.lineTo(...b); };
  for (const h of manHoles()) { if (h.door || (only && h.room !== only)) continue; const c = h.cols ?? 2, rw = h.rows ?? 3;
    if (h.round) { L(h.x0, (h.y0 + h.y1) / 2, h.x1, (h.y0 + h.y1) / 2); L((h.x0 + h.x1) / 2, h.y0, (h.x0 + h.x1) / 2, h.y1); continue; }
    for (let k = 1; k < c; k++) { const x = lerp(h.x0, h.x1, k / c); L(x, h.arch ? h.y0 + (h.x1 - h.x0) / 2 * 0 : h.y0, x, h.y1); } for (let k = 1; k < rw; k++) { const y = lerp(h.y0, h.y1, k / rw); L(h.x0, y, h.x1, y); } }
  ctx.save(); ctx.strokeStyle = 'rgb(46,40,36)'; ctx.lineWidth = Math.max(1, 3.4 * PS(0)); ctx.stroke(P); ctx.restore();
}
/* ---------- la fachada: muro troquelado, relieve, cubierta, torre, pórtico ---------- */
function drawFachada(t, o = {}) {
  const night = o.dawn ? .3 : 1, G = MAN;
  /* cubierta abuhardillada de las alas y del cuerpo central (faldón empinado + plano casi horizontal) */
  put(400, () => { for (const [x0, x1] of [[-G.W2, -G.W1], [-G.W1, G.W1], [G.W1, G.W2]]) { quad3T(EX.slate, [x0 + 30, G.ROOF, 90], [x1 - 30, G.ROOF, 90], [x1, G.COR, -10], [x0, G.COR, -10], { nu: 6, nv: 3, u1: (x1 - x0) / 1700 });
      if (CAM.y < G.ROOF) { const P = poly3([[x0 + 30, G.ROOF, 700], [x1 - 30, G.ROOF, 700], [x1 - 30, G.ROOF, 90], [x0 + 30, G.ROOF, 90]]); if (P) { ctx.fillStyle = 'rgb(44,46,58)'; ctx.fill(P); } }
      /* crestería de hierro */
      const C = new Path2D(); for (let x = x0 + 40; x < x1 - 30; x += 18) { const a = PJ(x, G.ROOF, 90), b = PJ(x, G.ROOF - 30, 90); C.moveTo(...a); C.lineTo(...b); } const a = PJ(x0 + 30, G.ROOF - 30, 90), b = PJ(x1 - 30, G.ROOF - 30, 90); C.moveTo(...a); C.lineTo(...b); ctx.strokeStyle = 'rgb(20,20,26)'; ctx.lineWidth = Math.max(.7, 1.6 * PS(90)); ctx.stroke(C); }
    /* chimeneas */
    for (const x of [-1400, -700, 700, 1400]) facBox(x - 40, x + 40, G.ROOF - 220, G.ROOF, 200, 280, [120, 90, 80], night);
    /* buhardillas: ventanita con frontón */
    for (const x of [-1500, -1200, -900, -600, 600, 900, 1200, 1500]) { const z = 40, y0 = G.COR - 230, y1 = G.COR - 60; facBox(x - 60, x + 60, y0, y1 + 40, z - 10, z + 60, [170, 160, 150], night); const P = poly3([[x - 70, y0, z - 12], [x, y0 - 60, z - 12], [x + 70, y0, z - 12]]); if (P) { ctx.fillStyle = cssc(shc([170, 160, 150], night ? -.4 : 0)); ctx.fill(P); }
      const W_ = poly3([[x - 36, y0 + 20, z - 11], [x + 36, y0 + 20, z - 11], [x + 36, y1 + 10, z - 11], [x - 36, y1 + 10, z - 11]]); if (W_) { ctx.fillStyle = 'rgb(20,20,30)'; ctx.fill(W_); ctx.strokeStyle = 'rgb(60,56,52)'; ctx.lineWidth = Math.max(.6, 2 * PS(z)); ctx.stroke(W_); }
      if (x === -900 || x === 1200) { ctx.strokeStyle = 'rgb(80,60,44)'; ctx.lineWidth = Math.max(.8, 5 * PS(z)); const a = PJ(x - 36, y0 + 24, z - 12), b = PJ(x + 36, y1 + 6, z - 12), c = PJ(x + 36, y0 + 24, z - 12), d = PJ(x - 36, y1 + 6, z - 12); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.moveTo(...c); ctx.lineTo(...d); ctx.stroke(); } } });   // tablones en dos
  /* la torre: muro, cornisa, reloj, aguja y veleta */
  put(30, () => { manRoom(t, o, MROOMS.find(R => R.id === 'pit')); manMullions('pit');
    vplane(EX.tower, [-G.TW, 0], [G.TW, 0], G.TWH - 20, G.COR + 0, { n: 1 });
    facBox(-G.TW - 14, G.TW + 14, G.TWH - 40, G.TWH, -26, 0, [190, 182, 170], night);
    const sp = [[-G.TW, G.TWH - 40, -20], [G.TW, G.TWH - 40, -20], [0, G.SPIRE, 260]]; quad3T(EX.slateT, [0, G.SPIRE, 240], [0, G.SPIRE, 240], [G.TW, G.TWH - 40, -20], [-G.TW, G.TWH - 40, -20], { nu: 4, nv: 4 });
    const v = PJ(0, G.SPIRE, 240), s = PS(240), wa = Math.sin(t * .7) * .4; ctx.strokeStyle = 'rgb(20,20,26)'; ctx.lineWidth = Math.max(.8, 2 * s); ctx.beginPath(); ctx.moveTo(...v); ctx.lineTo(v[0], v[1] - 90 * s); ctx.stroke(); ctx.fillStyle = 'rgb(20,20,26)'; ctx.save(); ctx.translate(v[0], v[1] - 80 * s); ctx.scale(Math.cos(wa), 1); ctx.beginPath(); ctx.moveTo(-40 * s, 0); ctx.lineTo(30 * s, -6 * s); ctx.lineTo(44 * s, 0); ctx.lineTo(30 * s, 6 * s); ctx.fill(); ctx.beginPath(); ctx.arc(-30 * s, -10 * s, 7 * s, 0, TAU); ctx.fill(); ctx.restore();   // veleta (gallo)
    /* el reloj de la torre: las agujas marcan la hora de la escena */
    const c = PJ(0, -1430, -4), R = 80 * PS(-4); ctx.fillStyle = 'rgb(226,218,196)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(1, 6 * PS(-4)); ctx.stroke(); ctx.lineWidth = Math.max(.6, 2 * PS(-4));
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.beginPath(); ctx.moveTo(c[0] + Math.sin(a) * R * .78, c[1] - Math.cos(a) * R * .78); ctx.lineTo(c[0] + Math.sin(a) * R * .9, c[1] - Math.cos(a) * R * .9); ctx.stroke(); }
    const [hh, mm] = o.time || [23, 58], ah = (hh % 12 + mm / 60) / 12 * TAU, am = mm / 60 * TAU; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, 5 * PS(-4)); ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(c[0] + Math.sin(ah) * R * .5, c[1] - Math.cos(ah) * R * .5); ctx.stroke(); ctx.lineWidth = Math.max(.8, 3 * PS(-4)); ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(c[0] + Math.sin(am) * R * .78, c[1] - Math.cos(am) * R * .78); ctx.stroke();
    noxCircle(c[0], c[1], R * 1.4, .35 * night, .4); });
  /* el muro de las alas y del centro (con los huecos) y sus sombras de relieve */
  put(G.wall / 2, () => { vplane(EX.wingL, [-G.W2, 0], [-G.W1, 0], G.COR, 0, { n: 1 }); vplane(EX.wingR, [G.W1, 0], [G.W2, 0], G.COR, 0, { n: 1 }); vplane(EX.center, [-G.W1, 0], [G.W1, 0], G.COR, 0, { n: 1 });
    /* las esquinas de las alas: el grueso del muro hacia atrás */
    for (const [x, vis] of [[-G.W2, CAM.x < -G.W2], [G.W2, CAM.x > G.W2]]) if (vis) { const P = poly3([[x, G.COR, 0], [x, G.COR, 900], [x, 0, 900], [x, 0, 0]]); if (P) { ctx.fillStyle = cssc(shc([150, 142, 130], night ? -.55 : -.2)); ctx.fill(P); } } });
  put(-2, () => {
    /* cornisa general, imposta entre pisos, zócalo, pilastras de las esquinas */
    facBox(-G.W2 - 20, G.W2 + 20, G.COR - 30, G.COR + 10, -40, 0, [196, 188, 176], night); facBox(-G.W2, G.W2, G.COR + 10, G.COR + 30, -22, 0, [180, 172, 160], night);
    for (let x = -G.W2 + 10; x < G.W2; x += 60) facBox(x, x + 14, G.COR + 30, G.COR + 54, -18, 0, [190, 182, 170], night);
    facBox(-G.W2, G.W2, G.FF + 20, G.FF + 44, -14, 0, [190, 182, 170], night);
    facBox(-G.W2 - 6, G.W2 + 6, -80, 0, -10, 0, [140, 134, 124], night);
    for (const x of [-G.W2, -G.W1, G.W1, G.W2]) facBox(x - 30, x + 30, G.COR, -80, -16, 0, [190, 182, 170], night);
    /* recercados de las ventanas: dintel con clave, alféizar, frontón en el primer piso */
    for (const h of manHoles()) { if (h.door || h.room === 'sot') continue; const mid = (h.x0 + h.x1) / 2;
      if (h.round) { const c = PJ(mid, (h.y0 + h.y1) / 2, -6), r = (h.x1 - h.x0) / 2 * PS(-6); ctx.strokeStyle = cssc(shc([200, 192, 178], night ? -.5 : 0)); ctx.lineWidth = 18 * PS(-6); ctx.beginPath(); ctx.arc(c[0], c[1], r + 9 * PS(-6), 0, TAU); ctx.stroke(); continue; }
      facBox(h.x0 - 14, h.x1 + 14, h.y1, h.y1 + 12, -14, 0, [196, 188, 176], night); for (const x of [h.x0 - 14, h.x1]) facBox(x, x + 14, h.y0, h.y1, -8, 0, [196, 188, 176], night);
      if (!h.arch) { facBox(h.x0 - 18, h.x1 + 18, h.y0 - 18, h.y0, -12, 0, [200, 192, 180], night); facBox(mid - 12, mid + 12, h.y0 - 24, h.y0 + 6, -16, 0, [210, 202, 190], night); }
      if (h.y0 < G.FF && !h.arch && h.room !== 'pit') { const P = poly3([[h.x0 - 24, h.y0 - 18, -14], [mid, h.y0 - 62, -14], [h.x1 + 24, h.y0 - 18, -14]]); if (P) { ctx.fillStyle = cssc(shc([200, 192, 180], night ? -.45 : 0)); ctx.fill(P); } } }
    /* contraventanas: verdes, de lamas; una cuelga torcida y otra golpea con el viento */
    for (const [i, h] of manHoles().filter(h => !h.door && !h.arch && !h.round && h.room !== 'sot').entries()) { if (hsh(i, 5) < .35) continue; const swing = i === 4 ? .5 + .45 * Math.sin(t * 1.7) * Math.sin(t * .37) : i === 9 ? .3 : 0;
      for (const [side, xA] of [[-1, h.x0 - 16], [1, h.x1 + 16]]) { if (hsh(i, side + 9) < .25) continue; const w = (h.x1 - h.x0) / 2 + 4, ang = (side < 0 && swing) ? swing : 0, xB = xA + side * w * Math.cos(ang), zB = -2 - w * Math.sin(ang), droop = i === 9 && side > 0 ? 40 : 0;
        const P = poly3([[xA, h.y0, -2], [xB, h.y0 + droop, zB], [xB, h.y1 + droop, zB], [xA, h.y1, -2]]); if (P) { ctx.fillStyle = cssc(shc([46, 74, 60], night ? -.5 : -.1)); ctx.fill(P); ctx.strokeStyle = 'rgba(10,20,14,.6)'; ctx.lineWidth = Math.max(.5, .9 * PS(0)); for (let k = 1; k < 12; k++) { const u = k / 12, a = PJ(xA, lerp(h.y0, h.y1, u), -2), b = PJ(xB, lerp(h.y0 + droop, h.y1 + droop, u), zB); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); } } } }
    /* rejas de los respiraderos del sótano */
    for (const h of manHoles().filter(h => h.room === 'sot')) { ctx.strokeStyle = 'rgb(26,24,28)'; ctx.lineWidth = Math.max(.8, 2.4 * PS(0)); ctx.beginPath(); for (let x = h.x0 + 8; x < h.x1; x += 12) { const a = PJ(x, h.y0, -1), b = PJ(x, h.y1, -1); ctx.moveTo(...a); ctx.lineTo(...b); } ctx.stroke(); }
  });
  /* la puerta principal: dos hojas que se abren hacia dentro; montante */
  put(4, () => { const a = (o.doorOpen ?? 0) * 1.4; if (a < .02) { vplane(EX.doorL, [-110, 1], [0, 1], G.GF - 300, G.GF, { n: 1 }); vplane(EX.doorR, [0, 1], [110, 1], G.GF - 300, G.GF, { n: 1 }); }
    else { holeReveal('z', 0, -110, 110, G.GF - 300, G.GF, G.wall, [150, 140, 130]); vplaneC(EX.doorL, [-110, G.wall], [-110 + Math.cos(a) * 110, G.wall + Math.sin(a) * 110], G.GF - 300, G.GF); vplaneC(EX.doorR, [110 - Math.cos(a) * 110, G.wall + Math.sin(a) * 110], [110, G.wall], G.GF - 300, G.GF); } });
  /* pórtico: escalinata, columnas, balcón con balaustrada */
  put(-60, () => { for (let s = 0; s < 4; s++) facBox(-260 + s * 0, 260, -(s + 1) * 20, -s * 20, -260 + s * 50, -210 + s * 50 + 210, [160, 154, 144], night); });
  put(-90, () => { for (const x of [-230, -90, 90, 230]) { const P = poly3([[x - 16, G.GF - 420, -80], [x + 16, G.GF - 420, -80], [x + 18, G.GF, -80], [x - 18, G.GF, -80]]); if (P) { const p0 = PJ(x - 18, 0, -80), p1 = PJ(x + 18, 0, -80), gr = ctx.createLinearGradient(p0[0], 0, p1[0], 0); gr.addColorStop(0, cssc(shc([210, 204, 192], night ? -.6 : -.2))); gr.addColorStop(.4, cssc(shc([230, 224, 212], night ? -.4 : .05))); gr.addColorStop(1, cssc(shc([180, 174, 164], night ? -.7 : -.3))); ctx.fillStyle = gr; ctx.fill(P); }
      facBox(x - 24, x + 24, G.GF - 440, G.GF - 420, -86, -74, [210, 204, 192], night); }
    facBox(-280, 280, G.GF - 480, G.GF - 440, -110, 0, [200, 194, 182], night);
    const B = new Path2D(); for (let x = -270; x <= 270; x += 18) { const a = PJ(x, G.GF - 480, -104), b = PJ(x, G.GF - 560, -104); B.moveTo(...a); B.lineTo(...b); } ctx.strokeStyle = cssc(shc([200, 194, 182], night ? -.5 : 0)); ctx.lineWidth = Math.max(1, 5 * PS(-104)); ctx.stroke(B); facBox(-280, 280, G.GF - 576, G.GF - 560, -110, -96, [210, 204, 192], night); });
}
/* ---------- el jardín: césped, camino, setos, fuente, lápidas, árboles, verja ---------- */
function drawJardin(t, o = {}) {
  const night = o.dawn ? .3 : 1, G = MAN;
  hplane(EX.lawn, -2600, 2600, -2700, 0, 0); hplane(EX.path, -130, 130, G.GATE, -260, -.5);
  for (const z of [-1700, -1350, -1000, -650]) for (const sx of [-1, 1]) put(z, () => { sombraContacto(sx * 330 - 150, sx * 330 + 150, z - 46, z + 46, { a: .5, r: 34 }); bill(EX.hedge, sx * 330, 0, z); });
  put(-1150, () => { sombraContacto(-1060, -740, -1190, -1110, { a: .5, r: 30, round: true }); bill(EX.fountain, -900, 0, -1150); }); put(-900, () => { EX.stones.forEach((S, i) => { const x = 860 + i * 140, z = -900 - i * 60; sombraContacto(x - 42, x + 42, z - 12, z + 14, { a: .5, r: 14 }); bill(S, x, 0, z, { rot: (i - 1) * .06, px: 0, py: 0 }); }); });
  for (const [x, z, k] of [[-2000, -500, 1], [1900, -800, .9], [-1500, -2300, 1.2], [2300, -2000, 1.1]]) put(z, () => { sombraContacto(x - 90 * k, x + 90 * k, z - 30 * k, z + 30 * k, { a: .5, r: 40 * k, round: true }); bill(EX.tree, x, 0, z, { k }); });
  /* el pie de la fachada: la sombra donde el muro toca el césped */
  put(-1, () => rinconSombra([-G.W2 - 10, -2], [G.W2 + 10, -2], { h: 46, d: 70, a: .45 }));
  jarBruma(t, o);
  /* verja de hierro con sus pilares y faroles */
  if (G.GATE - CAM.z > 40) put(G.GATE, () => {   /* la verja no se dibuja si queda detrás de la cámara (PS la agrandaría hasta tapar el cuadro) */
    /* el hierro con volumen: la sombra en el césped, cada barrote con su filo de luz de luna (la luna está a la izquierda), los travesaños
       como pletinas con su canto, un collarín bajo cada lanza y las lanzas */
    const F = new Path2D(), Hl = new Path2D(), C = new Path2D(), Z = G.GATE, op = (o.gateOpen ?? 1) > .5, s = PS(Z), spans = op ? [[-2400, -160], [160, 2400]] : [[-2400, 2400]];
    for (const [x0, x1] of spans) sombraContacto(x0, x1, Z - 5, Z + 5, { a: .55 * night, r: 26 });
    for (let x = -2400; x <= 2400; x += 16) { if (Math.abs(x) < 160 && op) continue; const a = PJ(x, 0, Z), b = PJ(x, -190, Z); F.moveTo(...a); F.lineTo(...b); const c = PJ(x - .9, -3, Z - 1), d = PJ(x - .9, -186, Z - 1); Hl.moveTo(...c); Hl.lineTo(...d); const e = PJ(x - 2.2, -181, Z - 1); C.rect(e[0], e[1], 4.4 * s, 3 * s); }
    ctx.strokeStyle = 'rgb(14,14,18)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.stroke(F); ctx.strokeStyle = cssc(night < 1 ? [120, 116, 120] : [62, 66, 84]); ctx.lineWidth = Math.max(.5, .7 * s); ctx.stroke(Hl);
    for (const y of [-20, -170]) for (const [x0, x1] of spans) { const P = poly3([[x0, y - 2.5, Z - 1.5], [x1, y - 2.5, Z - 1.5], [x1, y + 2.5, Z - 1.5], [x0, y + 2.5, Z - 1.5]]); if (P) { ctx.fillStyle = 'rgb(16,16,20)'; ctx.fill(P); } const a = PJ(x0, y - 2.5, Z - 1.6), b = PJ(x1, y - 2.5, Z - 1.6); ctx.strokeStyle = cssc(night < 1 ? [130, 126, 128] : [70, 74, 94]); ctx.lineWidth = Math.max(.5, .6 * s); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
    ctx.fillStyle = 'rgb(18,18,22)'; ctx.fill(C);
    ctx.fillStyle = 'rgb(14,14,18)'; for (let x = -2400; x <= 2400; x += 16) { if (Math.abs(x) < 160) continue; const p = PJ(x, -190, Z); ctx.beginPath(); ctx.moveTo(p[0] - 3 * s, p[1]); ctx.lineTo(p[0], p[1] - 10 * s); ctx.lineTo(p[0] + 3 * s, p[1]); ctx.fill(); }
    for (const x of [-190, 190]) { sombraContacto(x - 30, x + 30, Z - 30, Z + 30, { a: .55 * night, r: 22 }); facBox(x - 30, x + 30, -260, 0, Z - 30, Z + 30, [130, 124, 114], night); facBox(x - 36, x + 36, -276, -260, Z - 36, Z + 36, [150, 144, 134], night); bill(EX.lamp, x, -276, Z); const lp = PJ(x, -310, Z), lk = (o.lamps ?? 1) * parpadeo(t, x > 0 ? 3 : 4, 'vela'); if (lk > .01) { noxCircle(lp[0], lp[1], 260 * s, .75 * lk, .2); LGT(lp[0], lp[1], 240 * s, '255,190,110', .4 * lk); ulCharco(x, 0, Z - 80, 230, '255,190,110', lk * .9, .35); } }
    /* las hojas de la verja (abiertas hacia dentro) */
    const ga = (o.gateOpen ?? 1) * 1.2; for (const s of [-1, 1]) { const hx = s * 160, bx = hx - s * Math.cos(ga) * 160, bz = Z + Math.sin(ga) * 160, Q = new Path2D(), Q2 = new Path2D(), Q3 = new Path2D(); for (let k = 0; k <= 10; k++) { const u = k / 10, x = lerp(hx, bx, u), z = lerp(Z, bz, u), a = PJ(x, 0, z), b = PJ(x, -200, z); Q.moveTo(...a); Q.lineTo(...b); const c = PJ(x - .9, -3, z - .6), d = PJ(x - .9, -197, z - .6); Q2.moveTo(...c); Q2.lineTo(...d); }
      /* un roleo de forja entre los travesaños de arriba (se ve la hoja de lado cuando está abierta) */
      for (let k = 1; k < 10; k += 2) { const u = (k + .5) / 10, x = lerp(hx, bx, u), z = lerp(Z, bz, u), dx = (bx - hx) / 20, dz = (bz - Z) / 20; let first = true; for (let q = 0; q <= 10; q++) { const an = q / 10 * PI * 1.6, rr = 20 * (1 - q / 14), p = PJ(x + Math.cos(an) * dx * rr / 8, -155 + Math.sin(an) * rr, z + Math.cos(an) * dz * rr / 8); if (first) { Q3.moveTo(...p); first = false; } else Q3.lineTo(...p); } } for (const y of [-20, -110, -200]) { const a = PJ(hx, y, Z), b = PJ(bx, y, bz); Q.moveTo(...a); Q.lineTo(...b); } ctx.strokeStyle = 'rgb(14,14,18)'; ctx.lineWidth = Math.max(1, 2.4 * PS(Z)); ctx.stroke(Q); ctx.lineWidth = Math.max(.8, 1.3 * PS(Z)); ctx.stroke(Q3); ctx.strokeStyle = cssc(night < 1 ? [120, 116, 120] : [62, 66, 84]); ctx.lineWidth = Math.max(.5, .7 * PS(Z)); ctx.stroke(Q2); } });
}
/* niebla baja del jardín (pasada de calidad): bancos de bruma que derivan con el aire, cada uno en su sitio de la lista de profundidad (los
   personajes la cruzan), con un hueco suave en el velo para que brille a la luz de la luna (rosada y más fina al amanecer). Los bancos muy
   cerca de la cámara se desvanecen (llenarían la pantalla). o.bruma (0–1, 1 por defecto) */
function jarBruma(t, o) {
  const k = o.bruma ?? 1, dawn = clamp(o.dawn ?? 0); if (k < .01) return;
  const col = dawn > .5 ? [255, 226, 218] : [184, 198, 232], A = (dawn > .5 ? .3 : .5) * k;
  for (let i = 0; i < 22; i++) { const h = q => hsh(i + 17, q), sx = 5200, x = -2600 + ((h(1) * sx + t * (10 + h(2) * 12)) % sx + sx) % sx, z = -2650 + h(3) * 2450, near = clamp((z - CAM.z - 300) / 600); if (near < .02) continue;
    const p = PJ(x, -22, z), s = PS(z), rx = (260 + h(4) * 260) * s, ry = (36 + h(5) * 30) * s, kk = (.65 + .35 * Math.sin(t * .35 + h(6) * 9)) * near; if (p[0] + rx < -SW / 2 || p[0] - rx > SW / 2) continue;
    put(z + 1, () => { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rx); g.addColorStop(0, cssc(col, A * kk)); g.addColorStop(.6, cssc(col, A * kk * .45)); g.addColorStop(1, cssc(col, 0));
      ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, ry / rx); ctx.translate(-p[0], -p[1]); ctx.fillStyle = g; ctx.fillRect(p[0] - rx, p[1] - rx, rx * 2, rx * 2); ctx.restore(); });
    if (dawn < .9) noxPoly(Array.from({ length: 12 }, (_, q) => { const an = q / 12 * TAU; return [p[0] + Math.cos(an) * rx * .75, p[1] + Math.sin(an) * ry * .85]; }), .42 * k * kk * (1 - dawn), 1); }
}
/* ---------- cielo, luna, nubes, lluvia, murciélagos ---------- */
function drawCielo(t, o = {}) {
  const dawn = clamp(o.dawn ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(EX.sky.c, 0, 0, W, H); if (dawn > 0) { ctx.globalAlpha = dawn; ctx.drawImage(EX.dawn.c, 0, 0, W, H); } ctx.restore(); T0();
  /* luna llena con halo (compensada con la cámara para que no se esconda tras la torre) */
  if (dawn < .9) { const m = [-560 - CAM.x * .02, -330 - (CAM.y + 600) * .02], R = 46; ctx.save(); ctx.globalAlpha = 1 - dawn; const gr = ctx.createRadialGradient(m[0], m[1], R * .6, m[0], m[1], R * 5); gr.addColorStop(0, 'rgba(210,220,255,.5)'); gr.addColorStop(1, 'rgba(210,220,255,0)'); ctx.fillStyle = gr; ctx.fillRect(m[0] - R * 5, m[1] - R * 5, R * 10, R * 10);
    ctx.fillStyle = 'rgb(236,238,246)'; ctx.beginPath(); ctx.arc(m[0], m[1], R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(160,166,190,.5)'; for (const [dx, dy, r] of [[-12, -8, 10], [14, 6, 8], [-4, 16, 6], [10, -16, 5]]) { ctx.beginPath(); ctx.arc(m[0] + dx, m[1] + dy, r, 0, TAU); ctx.fill(); } ctx.restore();
    /* nubes que pasan por delante de la luna */
    ctx.save(); ctx.globalAlpha = .75 * (1 - dawn); for (let k = 0; k < 6; k++) { const x = ((k * 520 + t * (14 + k * 3)) % (SW + 1200)) - SW / 2 - 600, y = -440 + k * 50, w = 380 + k * 40; ctx.fillStyle = `rgba(${30 + k * 4},${34 + k * 4},${60 + k * 4},.85)`; ctx.beginPath(); ctx.ellipse(x, y, w / 2, 26 + k * 4, 0, 0, TAU); ctx.ellipse(x + w * .2, y - 18, w / 3, 22, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  /* colinas y la ciudad a lo lejos (paralaje mínimo) */
  bill(EX.hills, 0, 0, 12000);
  /* murciélagos cruzando la luna */
  if (dawn < .5) for (let k = 0; k < 7; k++) { const u = ((t * .08 + k * .137) % 1), x = -SW / 2 + u * SW * 1.2, y = -380 + Math.sin(u * 9 + k) * 60 + k * 14, f = Math.sin(t * 22 + k * 3), s = 1.4; ctx.fillStyle = 'rgb(12,10,16)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 8 * s, y - 6 * s * f, x - 14 * s, y + 2 * s * f); ctx.quadraticCurveTo(x - 7 * s, y + 1 * s, x, y + 3 * s); ctx.quadraticCurveTo(x + 7 * s, y + 1 * s, x + 14 * s, y + 2 * s * f); ctx.quadraticCurveTo(x + 8 * s, y - 6 * s * f, x, y); ctx.fill(); }
}
/* lluvia sin estado: trazos inclinados en tres capas de profundidad (delante de todo) */
function drawRain(t, k = 1) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (const [n, sp, len, a, w] of [[90, 900, 22, .18, .8], [60, 1300, 34, .26, 1.1], [26, 1800, 60, .32, 1.6]]) { ctx.strokeStyle = `rgba(200,210,236,${a * k})`; ctx.lineWidth = w * U * 1.4; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (hsh(i, sp) * W + t * sp * .12 * U) % (W + 100) - 50, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 80)) - 40; ctx.moveTo(x, y); ctx.lineTo(x - len * .2 * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
}
/* el plano completo de la mansión. o = {time, rooms, doorOpen, gateOpen, flash, dawn, rain, cast (personajes del jardín)} */
function drawMansionExt(t, o = {}) {
  const dawn = clamp(o.dawn ?? 0), fl = o.flash ?? 0;
  drawCielo(t, o);
  lightsBegin(); noxBegin();
  /* 1 · las salas detrás de sus ventanas, con el grosor del muro alrededor de cada hueco */
  manInteriors(t, o); manReveals(o); manMullions();
  /* 2 · la fachada y el jardín (lista de profundidad) */
  drawFachada(t, o); drawJardin(t, o);
  if (o.cast) o.cast(t);
  flush();
  /* 3 · noche: velo con huecos (la luna aclara la fachada; ventanas encendidas, faroles) */
  const fc = PJ(-900, -900, 0); noxCircle(fc[0], fc[1], 2600 * PS(0), .3 * (1 - dawn), .25);
  noxApply((o.night ?? .82) * (1 - dawn * .85) * (1 - .9 * fl), dawn > .5 ? [90, 80, 110] : NOX.col);
  lightsComp(0); lightsComp(1);
  drawRain(t, (o.rain ?? 1) * (1 - dawn));
  if (fl > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(200,210,255,${.35 * fl})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
}
