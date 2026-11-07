/* =====================================================================
   ESCENARIOS · CALIDAD: el acabado que comparten todos los decorados (la pasada de calidad de noviembre de 2026)
   Lo que A.L.M.A. y el cuartel de «Agua pasada» hacían a mano, como kit para que cualquier mapa llegue al mismo nivel:
     · materiales nuevos pintados pieza a pieza: adoquín (matCobble), arena (matSand), tablones de paseo (matBoardwalk), teja árabe
       (matRoofTiles), papel pintado (matWallpaper), azulejo (matTile), chapa con remaches (matMetalPanel), terciopelo (matVelvet) y
       sillería (matAshlar);
     · texDesgaste: lo que le pasó a una textura ya pintada (oclusión en los bordes, mugre que sube del suelo, polvo arriba, regueros,
       rozaduras a la altura de los respaldos, manchas);
     · lo que pega las cosas al mundo, en vivo y barato: sombraContacto (bajo cada mueble), mueble3D (box3 con su sombra), rinconSombra
       (donde la pared toca el suelo), zocalo3D y cornisa3D (molduras con volumen);
     · luz con cuerpo: lamparaColgante (cable, pantalla, bombilla, charco de luz y polvo dentro), farola3D (de hierro, con polillas de
       noche), parpadeo (fluorescente, vela, bombilla, neón), reflejoVidrio (Fresnel y banda de brillo en un cristal);
     · vida: polvoSala, goteraCae (una gotera entera), hojasCaen/hojasPut, humoSube, hierbaViento, brumaSuelo;
     · el cielo de Almagre según la hora: cieloHora y cieloVivo (degradado, sol o luna, estrellas, nubes vivas).
   Todo es función de t (sin estado): se puede saltar a cualquier instante. Las texturas se pintan una vez, en la carga.
   Regla: ninguna de estas piezas mueve la planta de un mapa; solo añaden acabado, luz y vida sobre lo que ya está.
   ===================================================================== */
/* ---------- adoquín: piedras en hiladas corridas, junta de arena, el centro gastado por los pasos y musgo en las juntas de la sombra ---------- */
function matCobble(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.3), g = T.g, r = mulberry32(o.seed ?? 41), base = o.c ?? [150, 146, 138], SW_ = o.sw ?? 16, SH_ = o.sh ?? 12, J = o.j ?? 1.6, joint = o.joint ?? [96, 90, 80];
  const tonos = o.cols || [[160, 150, 136], [136, 134, 130], [170, 160, 148], [128, 120, 112], [156, 140, 124]];
  g.fillStyle = cssc(joint); g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 30; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,54,46' : '230,220,200'},${r() * .2})`; g.fillRect(r() * w, r() * h, .7, .7); }
  let row = 0;
  for (let y = 0; y < h + SH_; y += SH_ + J, row++) { const off = (row % 2) * (SW_ + J) / 2;
    for (let x = -off - SW_; x < w; x += SW_ + J) {
      const bw = SW_ + (r() - .5) * 2.5, bh = SH_ + (r() - .5) * 1.8, bx = x + (r() - .5) * .8, by = y + (r() - .5) * .6, c = shc(mixc(base, pick3(r, tonos), .5), (r() - .5) * .18);
      const k = () => 1 + r() * 2.2, P = pPolys([[[bx + k(), by], [bx + bw - k(), by], [bx + bw, by + k()], [bx + bw, by + bh - k()], [bx + bw - k(), by + bh], [bx + k(), by + bh], [bx, by + bh - k()], [bx, by + k()]]]);
      const gr = g.createRadialGradient(bx + bw * .4, by + bh * .35, 0, bx + bw / 2, by + bh / 2, bw * .7); gr.addColorStop(0, cssc(shc(c, .14))); gr.addColorStop(1, cssc(shc(c, -.16))); g.fillStyle = gr; g.fill(P);
      g.save(); g.clip(P); for (let m = 0; m < 3; m++) { g.fillStyle = cssc(shc(c, r() < .5 ? -.2 : .16), .25); g.beginPath(); g.ellipse(bx + r() * bw, by + r() * bh, 1 + r() * 3, .6 + r() * 1.5, r() * 3, 0, TAU); g.fill(); } g.restore();
      g.strokeStyle = 'rgba(255,250,240,.16)'; g.lineWidth = .5; g.beginPath(); g.moveTo(bx + 1.5, by + .4); g.lineTo(bx + bw - 1.5, by + .4); g.stroke();
      g.strokeStyle = 'rgba(30,24,20,.45)'; g.lineWidth = .9; g.beginPath(); g.moveTo(bx + 1, by + bh + .3); g.lineTo(bx + bw, by + bh + .3); g.lineTo(bx + bw + .3, by + 1); g.stroke();
    } }
  /* musgo en las juntas (donde no da el sol) y arena clara en otras */
  for (let i = 0; i < w * h / 900; i++) { g.fillStyle = cssc(pick3(r, [[96, 120, 60], [120, 140, 70], [200, 186, 150]]), .3 + r() * .3); g.beginPath(); g.ellipse(r() * w, r() * h, .8 + r() * 2.2, .5 + r() * 1.2, r() * 3, 0, TAU); g.fill(); }
  /* el camino gastado: más claro y liso por donde pasa la gente (o.path = [x0, y0, x1, y1, ancho]; false para no pintarlo) */
  if (o.path !== false) { const [px0, py0, px1, py1, pr] = o.path || [w * .5, 0, w * .5, h, Math.min(w, h) * .35]; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(236,228,212)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .035; g.lineWidth = pr * (1 - k * .16); g.beginPath(); g.moveTo(px0, py0); g.lineTo(px1, py1); g.stroke(); } g.restore(); }
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* ---------- arena: grano, ondas del viento, huellas por o.path, conchas y piedritas; o.wet oscurece y alisa (la orilla) ---------- */
function matSand(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.1), g = T.g, r = mulberry32(o.seed ?? 51), base = o.c ?? (o.wet ? [172, 150, 112] : [226, 206, 160]);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(base, .04))); gr.addColorStop(1, cssc(shc(base, -.05))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  /* ondas del viento: crestas suaves, claras arriba y oscuras abajo */
  if (!o.wet) for (let i = 0; i < h / 7; i++) { const y = r() * h, ph = r() * 9, A = .05 + r() * .06; g.lineWidth = 1.2 + r() * 1.6; g.strokeStyle = `rgba(255,246,226,${A})`; g.beginPath(); for (let x = 0; x <= w; x += 5) g.lineTo(x, y + N2(x * .02 + ph, i * .3) * 6); g.stroke(); g.strokeStyle = `rgba(140,110,70,${A})`; g.beginPath(); for (let x = 0; x <= w; x += 5) g.lineTo(x, y + 2 + N2(x * .02 + ph, i * .3) * 6); g.stroke(); }
  for (let i = 0; i < w * h / 9; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,96,60' : '255,250,236'},${r() * .22})`; g.fillRect(r() * w, r() * h, .6, .6); }   // el grano
  /* huellas (pares de óvalos) a lo largo de o.path = [x0, y0, x1, y1] */
  if (o.path) { const [x0, y0, x1, y1] = o.path, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.floor(L / 22)), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    for (let i = 0; i < n; i++) { const u = (i + .5) / n, sd = i % 2 ? 1 : -1, x = x0 + ux * L * u - uy * sd * 6 + (r() - .5) * 3, y = y0 + uy * L * u + ux * sd * 6; g.save(); g.translate(x, y); g.rotate(Math.atan2(uy, ux) + PI / 2); g.fillStyle = 'rgba(110,86,52,.26)'; g.beginPath(); g.ellipse(0, 0, 3.2, 5.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,246,226,.22)'; g.beginPath(); g.ellipse(-1.2, 1.5, 2.2, 3.6, 0, 0, TAU); g.fill(); g.restore(); } }
  /* conchas, piedritas y algas secas */
  for (let i = 0; i < (o.shells ?? w * h / 14000); i++) { const x = r() * w, y = r() * h, k = r();
    if (k < .5) { g.fillStyle = cssc(pick3(r, [[240, 230, 214], [236, 208, 196], [220, 200, 170]])); g.beginPath(); g.ellipse(x, y, 2 + r() * 2.5, 1.4 + r() * 1.6, r() * 3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(120,90,70,.4)'; g.lineWidth = .4; for (let s = 0; s < 4; s++) { g.beginPath(); g.moveTo(x, y + 1.5); g.lineTo(x + (s - 1.5) * 1.2, y - 2); g.stroke(); } }
    else if (k < .8) { g.fillStyle = cssc(pick3(r, [[120, 116, 110], [96, 90, 86], [150, 140, 128]])); g.beginPath(); g.ellipse(x, y, 1.2 + r() * 2, 1 + r() * 1.4, r() * 3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(x - .6, y - .6, .7, 0, TAU); g.fill(); }
    else { g.strokeStyle = 'rgba(70,60,40,.45)'; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 6, y - 4, x + 10, y + 5, x + 18, y + 1); g.stroke(); } }
  if (o.wet) { g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(120,100,70,.3)'); rg.addColorStop(1, 'rgba(120,100,70,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over'; }
  wcTex(g, T.c.width, T.c.height, .22, .2); return T;
}
/* ---------- tablones de paseo marítimo: madera blanqueada por el sol y la sal, rendijas oscuras con arena, clavos oxidados, algún nudo hueco.
   o.along 'y' (los tablones corren hacia el fondo, lo normal en un suelo) o 'x' ---------- */
function matBoardwalk(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.3), g = T.g, r = mulberry32(o.seed ?? 61), c = o.c ?? [176, 150, 112], pw = o.plank ?? 14, L = o.len ?? 180, gap = o.gap ?? 1.4, along = o.along ?? 'y';
  g.fillStyle = 'rgb(44,34,26)'; g.fillRect(0, 0, w, h);
  const plank = (x, y, ww, hh) => { const cc = shc(mixc(c, [214, 206, 190], r() * (o.bleach ?? .35)), (r() - .5) * .14);
    if (along === 'y') { g.save(); g.translate(x + ww, y); g.rotate(PI / 2); woodGrain(g, 0, 0, hh, ww, cc, r, { gap: 1.4, wave: 1.6, nk: 1 }); g.restore(); } else woodGrain(g, x, y, ww, hh, cc, r, { gap: 1.4, wave: 1.6, nk: 1 });
    g.fillStyle = 'rgba(255,248,232,.16)'; if (along === 'y') g.fillRect(x, y, .8, hh); else g.fillRect(x, y, ww, .8);   // el canto que recibe luz
    g.fillStyle = 'rgba(30,20,14,.35)'; if (along === 'y') g.fillRect(x + ww - .9, y, .9, hh); else g.fillRect(x, y + hh - .9, ww, .9);   // y el que queda en sombra
    for (const [nx, ny] of along === 'y' ? [[x + ww / 2, y + 4], [x + ww / 2, y + hh - 4]] : [[x + 4, y + hh / 2], [x + ww - 4, y + hh / 2]]) { g.fillStyle = 'rgb(70,50,40)'; g.beginPath(); g.arc(nx, ny, .9, 0, TAU); g.fill(); if (r() < .5) { g.fillStyle = 'rgba(150,80,40,.35)'; g.fillRect(nx - 1, ny, 2, 3 + r() * 4); } }
    if (r() < .08) { g.fillStyle = 'rgb(40,28,20)'; g.beginPath(); g.ellipse(x + r() * ww, y + r() * hh, 1.6, 1.1, r(), 0, TAU); g.fill(); } };
  if (along === 'y') for (let x = 0; x < w; x += pw + gap) { let y = -r() * L; while (y < h) { const hh = L * (.7 + r() * .6); plank(x, y, pw, hh - gap); y += hh; } }
  else for (let y = 0; y < h; y += pw + gap) { let x = -r() * L; while (x < w) { const ww = L * (.7 + r() * .6); plank(x, y, ww - gap, pw); x += ww; } }
  for (let i = 0; i < w * h / 600; i++) { g.fillStyle = `rgba(226,206,160,${.1 + r() * .25})`; g.fillRect(r() * w, r() * h, 1 + r() * 4, .6 + r()); }   // arena en las rendijas
  wcTex(g, T.c.width, T.c.height, .28, .22); return T;
}
/* ---------- teja árabe: canales y cobijas por hiladas (de abajo arriba), con su sombra, musgo y alguna teja rota ---------- */
function matRoofTiles(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.4), g = T.g, r = mulberry32(o.seed ?? 71), c = o.c ?? [184, 104, 72], tw = o.tw ?? 16, th = o.th ?? 22, tonos = o.cols || [[196, 120, 84], [170, 96, 70], [206, 140, 100], [150, 84, 64]];
  g.fillStyle = cssc(shc(c, -.45)); g.fillRect(0, 0, w, h);
  for (let y = h, row = 0; y > -th; y -= th * .78, row++) { const off = (row % 2) * tw / 2;
    for (let x = -tw; x < w + tw; x += tw) { const cc = shc(mixc(c, pick3(r, tonos), .5), (r() - .5) * .16), bx = x + off + (r() - .5) * 1.2, by = y + (r() - .5);
      const gr = g.createLinearGradient(bx, 0, bx + tw, 0); gr.addColorStop(0, cssc(shc(cc, -.3))); gr.addColorStop(.3, cssc(shc(cc, .16))); gr.addColorStop(.7, cssc(cc)); gr.addColorStop(1, cssc(shc(cc, -.35)));
      g.fillStyle = gr; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + tw, by); g.lineTo(bx + tw, by - th); g.quadraticCurveTo(bx + tw / 2, by - th - 2.5, bx, by - th); g.closePath(); g.fill();
      g.fillStyle = 'rgba(30,16,10,.35)'; g.beginPath(); g.moveTo(bx, by - th); g.quadraticCurveTo(bx + tw / 2, by - th - 2.5, bx + tw, by - th); g.lineTo(bx + tw, by - th + 3); g.quadraticCurveTo(bx + tw / 2, by - th + 1, bx, by - th + 3); g.fill();   // la sombra de la hilada de arriba
      if (r() < .05) { g.fillStyle = cssc(shc(c, -.5)); g.beginPath(); g.moveTo(bx + 2, by - th * .5); g.lineTo(bx + tw * .6, by - th * .7); g.lineTo(bx + tw * .5, by - th * .2); g.closePath(); g.fill(); }
    } }
  for (let i = 0; i < w * h / 1200; i++) { g.fillStyle = cssc(pick3(r, [[110, 130, 70], [150, 150, 90], [90, 110, 60]]), .4 + r() * .4); g.beginPath(); g.ellipse(r() * w, r() * h, 1.5 + r() * 4, 1 + r() * 2, r() * 3, 0, TAU); g.fill(); }
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* ---------- papel pintado: rollos con su junta, motivo repetido ('rombos' | 'rayas' | 'flores' | 'damasco' o una función (g, x, y, cell)),
   desvaído por el sol arriba y rozado abajo. o.c fondo, o.ink el motivo, o.cell el paso, o.roll el ancho del rollo ---------- */
function matWallpaper(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.4), g = T.g, r = mulberry32(o.seed ?? 81), c = o.c ?? [214, 186, 150], ink = o.ink ?? shc(c, -.25), cell = o.cell ?? 24, roll = o.roll ?? 53, m = o.motif ?? 'rombos';
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(c, .06))); gr.addColorStop(1, cssc(shc(c, -.06))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.globalAlpha = o.a ?? .55;
  for (let y = 0; y < h + cell; y += cell) for (let x = 0; x < w + cell; x += cell) { const cx = x + cell / 2, cy = y + cell / 2;
    if (typeof m === 'function') m(g, x, y, cell);
    else if (m === 'rombos') { g.strokeStyle = cssc(ink); g.lineWidth = .9; g.beginPath(); g.moveTo(cx, y); g.lineTo(x + cell, cy); g.lineTo(cx, y + cell); g.lineTo(x, cy); g.closePath(); g.stroke(); g.fillStyle = cssc(ink, .5); g.beginPath(); g.arc(cx, cy, cell * .07, 0, TAU); g.fill(); }
    else if (m === 'rayas') { if (y === 0) { g.fillStyle = cssc(ink, .5); g.fillRect(x, 0, cell * .32, h); g.fillStyle = cssc(shc(c, .14), .6); g.fillRect(x + cell * .5, 0, cell * .1, h); } }
    else if (m === 'flores') { g.fillStyle = cssc(ink, .55); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; g.beginPath(); g.ellipse(cx + Math.cos(a) * cell * .14, cy + Math.sin(a) * cell * .14, cell * .09, cell * .06, a, 0, TAU); g.fill(); } g.fillStyle = cssc(shc(c, .3)); g.beginPath(); g.arc(cx, cy, cell * .05, 0, TAU); g.fill(); g.strokeStyle = cssc(ink, .4); g.lineWidth = .6; g.beginPath(); g.moveTo(cx + cell * .2, cy + cell * .2); g.quadraticCurveTo(cx + cell * .4, cy + cell * .3, cx + cell * .5, cy + cell * .5); g.stroke(); }
    else { g.strokeStyle = cssc(ink); g.lineWidth = .9; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(cx, y + cell * .1); g.bezierCurveTo(cx + s * cell * .3, y + cell * .3, cx + s * cell * .3, y + cell * .62, cx, y + cell * .8); g.moveTo(cx, y + cell * .5); g.bezierCurveTo(cx + s * cell * .26, y + cell * .44, cx + s * cell * .44, y + cell * .62, cx + s * cell * .3, y + cell * .82); } g.stroke(); g.fillStyle = cssc(ink, .7); g.beginPath(); g.arc(cx, y + cell * .9, cell * .04, 0, TAU); g.fill(); } }   // damasco: una hoja lanceolada con dos volutas
  g.restore();
  for (let x = roll * .6; x < w; x += roll) { g.fillStyle = 'rgba(60,40,30,.12)'; g.fillRect(x, 0, .8, h); g.fillStyle = 'rgba(255,250,240,.18)'; g.fillRect(x + .8, 0, .6, h); }   // las juntas de los rollos
  const fd = g.createLinearGradient(0, 0, 0, h * .5); fd.addColorStop(0, 'rgba(255,250,236,.2)'); fd.addColorStop(1, 'rgba(255,250,236,0)'); g.fillStyle = fd; g.fillRect(0, 0, w, h * .5);   // el sol desvae arriba
  for (let i = 0; i < w / 10; i++) { g.strokeStyle = `rgba(80,60,46,${.06 + r() * .12})`; g.lineWidth = .5 + r(); const x = r() * w, y = h - 8 - r() * 50; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 + r() * 16, y + (r() - .5) * 3); g.stroke(); }   // roces abajo
  wcTex(g, T.c.width, T.c.height, .22, .2); return T;
}
/* ---------- azulejo cuadrado: junta, brillo de esmalte, cuarteado y desconchones; o.cols (i, j, r) → color para dameros o cenefas ---------- */
function matTile(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.5), g = T.g, r = mulberry32(o.seed ?? 91), c = o.c ?? [226, 230, 224], s = o.size ?? 15, J = o.j ?? 1.1, grout = o.grout ?? [160, 156, 146];
  g.fillStyle = cssc(grout); g.fillRect(0, 0, w, h);
  for (let j = 0, y = 0; y < h; y += s + J, j++) for (let i = 0, x = 0; x < w; x += s + J, i++) { const cc = shc(o.cols ? o.cols(i, j, r) : c, (r() - .5) * .06), gr = g.createLinearGradient(x, y, x + s, y + s); gr.addColorStop(0, cssc(shc(cc, .1))); gr.addColorStop(.5, cssc(cc)); gr.addColorStop(1, cssc(shc(cc, -.08))); g.fillStyle = gr; g.fillRect(x, y, s, s);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 1, y + 1, s * .5, .9); g.fillRect(x + 1, y + 1, .9, s * .4); g.fillStyle = 'rgba(40,40,40,.18)'; g.fillRect(x, y + s - .8, s, .8); g.fillRect(x + s - .8, y, .8, s);
    if (r() < .06) { g.fillStyle = cssc(grout); g.beginPath(); const px = x + r() * s, py = y + r() * s; g.moveTo(px, py); g.lineTo(px + 2 + r() * 3, py + r() * 2); g.lineTo(px + r() * 3, py + 2 + r() * 3); g.closePath(); g.fill(); }   // desconchón
    if (r() < .1) { g.strokeStyle = 'rgba(90,90,90,.25)'; g.lineWidth = .4; g.beginPath(); let px = x + r() * s, py = y + r() * s; g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - .5) * 6; py += (r() - .5) * 6; g.lineTo(clamp(px, x, x + s), clamp(py, y, y + s)); } g.stroke(); } }   // cuarteado
  const sd = g.createLinearGradient(0, h, 0, h - 30); sd.addColorStop(0, 'rgba(90,80,70,.22)'); sd.addColorStop(1, 'rgba(90,80,70,0)'); g.fillStyle = sd; g.fillRect(0, h - 30, w, 30);
  wcTex(g, T.c.width, T.c.height, .18, .15); return T;
}
/* ---------- chapa pintada: paneles con remaches, pintura desconchada que deja ver el metal, óxido que chorrea desde los tornillos ---------- */
function matMetalPanel(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.3), g = T.g, r = mulberry32(o.seed ?? 101), c = o.c ?? [96, 118, 112], pw = o.pw ?? 120, ph = o.ph ?? 90;
  g.fillStyle = cssc(c); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += ph) for (let x = 0; x < w; x += pw) { const cc = shc(c, (r() - .5) * .08), gr = g.createLinearGradient(x, y, x + pw, y + ph); gr.addColorStop(0, cssc(shc(cc, .08))); gr.addColorStop(1, cssc(shc(cc, -.08))); g.fillStyle = gr; g.fillRect(x + 1, y + 1, pw - 2, ph - 2);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x, y, pw, 1); g.fillRect(x, y, 1, ph); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x + 1, y + 1, pw - 2, .8);
    for (const [rx, ry] of [[x + 6, y + 6], [x + pw - 6, y + 6], [x + 6, y + ph - 6], [x + pw - 6, y + ph - 6]]) { g.fillStyle = cssc(shc(cc, -.3)); g.beginPath(); g.arc(rx, ry, 1.6, 0, TAU); g.fill(); g.fillStyle = cssc(shc(cc, .3)); g.beginPath(); g.arc(rx - .4, ry - .4, .8, 0, TAU); g.fill();
      if (r() < .35) { const L = 6 + r() * 30, rg = g.createLinearGradient(0, ry, 0, ry + L); rg.addColorStop(0, 'rgba(150,80,36,.55)'); rg.addColorStop(1, 'rgba(150,80,36,0)'); g.fillStyle = rg; g.fillRect(rx - 1.2, ry, 2.4, L); } } }
  for (let i = 0; i < (o.chips ?? w * h / 9000); i++) { const x = r() * w, y = r() * h, pts = []; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, q = 2 + r() * 7; pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q * .7]); } const P = pPolys([pts]); g.fillStyle = 'rgb(118,112,104)'; g.fill(P); g.strokeStyle = cssc(shc(c, .25), .6); g.lineWidth = .6; g.stroke(P); }   // desconchones
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < w * h / 6000; i++) { const x = r() * w, y = r() * h, rr = 12 + r() * 40, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(120,90,60,.22)'); rg.addColorStop(1, 'rgba(120,90,60,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalCompositeOperation = 'source-over';
  wcTex(g, T.c.width, T.c.height, .22, .2); return T;
}
/* ---------- terciopelo / tela gruesa: el pelo cambia de brillo por bandas, pliegues verticales (o.folds) y polvo ---------- */
function matVelvet(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.2), g = T.g, r = mulberry32(o.seed ?? 111), c = o.c ?? [140, 30, 40];
  g.fillStyle = cssc(c); g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { g.fillStyle = cssc(shc(c, N2(x * .05, 1) * .16), .9); g.fillRect(x, 0, 2.2, h); }
  for (let i = 0; i < (o.folds ?? Math.round(w / 40)); i++) { const x = r() * w, ww = 8 + r() * 24, gr = g.createLinearGradient(x - ww, 0, x + ww, 0); gr.addColorStop(0, cssc(shc(c, -.3), 0)); gr.addColorStop(.35, cssc(shc(c, -.3), .55)); gr.addColorStop(.5, cssc(shc(c, .25), .5)); gr.addColorStop(.65, cssc(shc(c, -.3), .55)); gr.addColorStop(1, cssc(shc(c, -.3), 0)); g.fillStyle = gr; g.fillRect(x - ww, 0, ww * 2, h); }
  for (let i = 0; i < w * h / 40; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,240,240' : '20,0,10'},${r() * .08})`; g.fillRect(r() * w, r() * h, .6, 1.4); }
  wcTex(g, T.c.width, T.c.height, .2, .2); return T;
}
/* ---------- sillería: bloques de piedra en hiladas, cada uno con su tono y su labra, juntas de mortero, líquenes y humedad abajo ---------- */
function matAshlar(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.2), g = T.g, r = mulberry32(o.seed ?? 121), c = o.c ?? [196, 184, 160], BW = o.bw ?? 60, BH = o.bh ?? 28, J = o.j ?? 1.4, tonos = o.cols || [[206, 192, 166], [186, 176, 158], [214, 200, 176], [176, 160, 136]];
  g.fillStyle = cssc(shc(c, -.35)); g.fillRect(0, 0, w, h);
  for (let y = h - BH, row = 0; y > -BH; y -= BH + J, row++) { const off = (row % 2) * BW * .5;
    for (let x = -off - BW; x < w; x += BW + J) { const bw = BW * (.8 + r() * .5), cc = shc(mixc(c, pick3(r, tonos), .5), (r() - .5) * .1), gr = g.createLinearGradient(x, y, x, y + BH); gr.addColorStop(0, cssc(shc(cc, .08))); gr.addColorStop(1, cssc(shc(cc, -.1))); g.fillStyle = gr; g.fillRect(x, y, bw, BH);
      g.save(); g.beginPath(); g.rect(x, y, bw, BH); g.clip();
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(${r() < .5 ? '255,250,240' : '90,80,70'},${.05 + r() * .08})`; g.lineWidth = .5; const sx = x + r() * bw, sy = y + r() * BH; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 2 + r() * 8, sy + (r() - .5) * 2); g.stroke(); }   // la labra
      for (let k = 0; k < 3; k++) { g.fillStyle = cssc(shc(cc, r() < .5 ? -.15 : .12), .25); g.beginPath(); g.ellipse(x + r() * bw, y + r() * BH, 2 + r() * 8, 1 + r() * 3, r() * 3, 0, TAU); g.fill(); } g.restore();
      g.fillStyle = 'rgba(255,250,240,.2)'; g.fillRect(x + 1, y + .4, bw - 2, .7); g.fillStyle = 'rgba(40,30,24,.4)'; g.fillRect(x + .5, y + BH - .9, bw, .9); g.fillRect(x + bw - .8, y + 1, .8, BH);
      x += bw - BW; } }
  for (let i = 0; i < w * h / 2500; i++) { g.fillStyle = cssc(pick3(r, [[150, 160, 90], [200, 190, 110], [120, 130, 80]]), .3 + r() * .3); g.beginPath(); g.ellipse(r() * w, r() * h, 1.5 + r() * 5, 1 + r() * 3, r() * 3, 0, TAU); g.fill(); }   // líquenes
  const ef = g.createLinearGradient(0, h, 0, h - 50); ef.addColorStop(0, 'rgba(60,56,50,.3)'); ef.addColorStop(1, 'rgba(60,56,50,0)'); g.fillStyle = ef; g.fillRect(0, h - 50, w, 50);
  wcTex(g, T.c.width, T.c.height, .3, .25); return T;
}
/* ---------- desgaste de una textura ya pintada (en cm de la textura): o.ao = [arriba, abajo, izquierda, derecha] oscurece los bordes (oclusión
   horneada), o.mugre la altura de la suciedad que sube del suelo, o.polvo la del polvo que aclara lo alto, o.regueros cuántos regueros de agua
   bajan desde o.regY, o.rozaduras = {y, h, n} la banda de roces (respaldos, hombros), o.manchas cuántas manchas, o.grano el grano final.
   o.col es el tono de la sombra (violeta por defecto). Devuelve la misma textura ---------- */
function texDesgaste(T, o = {}) {
  const g = T.g, w = T.w, h = T.h, r = mulberry32(o.seed ?? 5), col = o.col || [40, 34, 50], mc = o.mugreCol || [96, 84, 70], rc = o.regCol || [70, 60, 56]; g.save();
  if (o.ao) { const e = o.ao, a = o.aoA ?? .45; g.globalCompositeOperation = 'multiply';
    const band = (x0, y0, x1, y1, rx, ry, rw, rh) => { if (!rw || !rh) return; const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, cssc(col, a)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(rx, ry, rw, rh); };
    band(0, 0, 0, e[0], 0, 0, w, e[0]); band(0, h, 0, h - e[1], 0, h - e[1], w, e[1]); band(0, 0, e[2], 0, 0, 0, e[2], h); band(w, 0, w - e[3], 0, w - e[3], 0, e[3], h); }
  if (o.mugre) { g.globalCompositeOperation = 'multiply'; const H_ = o.mugre, A = o.mugreA ?? .5, gr = g.createLinearGradient(0, h, 0, h - H_); gr.addColorStop(0, cssc(mc, A)); gr.addColorStop(.5, cssc(mc, A * .3)); gr.addColorStop(1, cssc(mc, 0)); g.fillStyle = gr; g.fillRect(0, h - H_, w, H_);
    for (let i = 0; i < w / 6; i++) { g.fillStyle = `rgba(60,50,40,${.08 + r() * .18})`; g.beginPath(); g.ellipse(r() * w, h - r() * H_ * .6, 2 + r() * 8, 1 + r() * 3, 0, 0, TAU); g.fill(); } }
  if (o.polvo) { g.globalCompositeOperation = 'source-over'; const gr = g.createLinearGradient(0, 0, 0, o.polvo); gr.addColorStop(0, `rgba(236,230,214,${o.polvoA ?? .22})`); gr.addColorStop(1, 'rgba(236,230,214,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, o.polvo); }
  if (o.regueros) { g.globalCompositeOperation = 'multiply'; for (let i = 0; i < o.regueros; i++) { const x = r() * w, y0 = o.regY ?? 0, L = h * (.2 + r() * .6), ww = 1.5 + r() * 5, gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, cssc(rc, .4)); gr.addColorStop(1, cssc(rc, 0)); g.fillStyle = gr; g.fillRect(x, y0, ww, L); g.fillStyle = cssc(rc, .25); g.beginPath(); g.ellipse(x + ww / 2, y0 + 2, ww * 1.6, 2.5, 0, 0, TAU); g.fill(); } }
  if (o.rozaduras) { const R_ = o.rozaduras; g.globalCompositeOperation = 'source-over'; for (let i = 0; i < (R_.n ?? w / 8); i++) { const x = r() * w, y = R_.y + r() * (R_.h ?? 12), L = 3 + r() * 14, dk = r() < .6; g.strokeStyle = dk ? `rgba(60,48,40,${.1 + r() * .2})` : `rgba(255,250,240,${.15 + r() * .2})`; g.lineWidth = .5 + r() * .9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y + (r() - .5) * 2); g.stroke(); } }
  if (o.manchas) { g.globalCompositeOperation = 'multiply'; for (let i = 0; i < o.manchas; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * (o.manchaR ?? 60), rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, cssc(o.manchaCol || [110, 96, 80], .22 + r() * .14)); rg.addColorStop(1, cssc(o.manchaCol || [110, 96, 80], 0)); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }
  g.restore(); if (o.grano) wcTex(g, T.c.width, T.c.height, o.grano, o.grano * .8);
  return T;
}
/* ---------- la sombra de contacto bajo un mueble (lo que lo pega al suelo): el pie x0…x1 × z0…z1 a la altura o.y, difuminada o.r cm hacia fuera.
   o.round: pie redondo (una pata, un tronco, un bidón). Se llama con el suelo ya pintado y antes del mueble ---------- */
function sombraContacto(x0, x1, z0, z1, o = {}) {
  /* en una sola mezcla normal (source-over) y tres anillos: sin GPU, cada relleno en multiply lee el destino y decenas de muebles
     sumaban 15–25 ms. o.multiply: true vuelve al modo de antes (cuatro anillos multiplicados) */
  const y = (o.y ?? 0) - .25, R = o.r ?? 14, a = (o.a ?? .5) * (o.multiply ? 1 : .8), n = o.n ?? (o.multiply ? 4 : 3), col = o.col || [30, 24, 34];
  if (z1 - CAM.z < 14) return; ctx.save(); ctx.globalCompositeOperation = o.multiply ? 'multiply' : 'source-over';
  for (let i = n; i >= 1; i--) { const e = R * i / n, ez = e * .6; let pts;
    if (o.round) { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rx = (x1 - x0) / 2 + e, rz = (z1 - z0) / 2 + ez; pts = Array.from({ length: 14 }, (_, k) => { const an = k / 14 * TAU; return [cx + Math.cos(an) * rx, y, cz + Math.sin(an) * rz]; }); }
    else pts = [[x0 - e, y, z1 + ez], [x1 + e, y, z1 + ez], [x1 + e, y, z0 - ez], [x0 - e, y, z0 - ez]];
    const P = poly3(pts); if (!P) continue; ctx.fillStyle = cssc(col, a / n * (1.2 - .4 * i / n)); ctx.fill(P); }
  ctx.restore();
}
/* un mueble con su sombra de contacto: box3 y, antes, la sombra en el suelo (o.r difuminado, o.a fuerza, o.y el suelo si no es y1) */
function mueble3D(B, F, o = {}) { sombraContacto(B.x0, B.x1, B.z0, B.z1, { y: o.y ?? B.y1, r: o.r ?? 12, a: o.a ?? .45 }); box3(B, F); }
/* ---------- el rincón donde la pared toca el suelo: una sombra suave que sube o.h por la pared y entra o.d por el suelo, de a a b (puntos [x, z] del pie
   de la pared, en cualquier orientación). También vale bajo un alféizar o un mostrador (o.y es la altura del encuentro) ---------- */
function rinconSombra(a, b, o = {}) {
  const y = o.y ?? 0, h = o.h ?? 26, d = o.d ?? 22, al = o.a ?? .32, col = o.col || [30, 26, 40], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let nx = -dz / L, nz = dx / L;
  if ((CAM.x - a[0]) * nx + (CAM.z - a[1]) * nz < 0) { nx = -nx; nz = -nz; }   // la normal apunta hacia la sala (hacia la cámara)
  if (Math.max(a[1], b[1]) - CAM.z < 14) return;
  const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, g2 = (p0, p1, A) => { const P0 = PJ(...p0), P1 = PJ(...p1), gr = ctx.createLinearGradient(P0[0], P0[1], P1[0], P1[1]); gr.addColorStop(0, cssc(col, A)); gr.addColorStop(1, cssc(col, 0)); return gr; };
  ctx.save(); ctx.globalCompositeOperation = o.multiply ? 'multiply' : 'source-over';   /* mezcla normal: barata sin GPU (o.multiply, la de antes) */
  if (d > 0) { const P = poly3([[a[0], y, a[1]], [b[0], y, b[1]], [b[0] + nx * d, y, b[1] + nz * d], [a[0] + nx * d, y, a[1] + nz * d]]); if (P) { ctx.fillStyle = g2([mx, y, mz], [mx + nx * d, y, mz + nz * d], al); ctx.fill(P); } }
  if (h > 0) { const P = poly3([[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y - h, b[1]], [a[0], y - h, a[1]]]); if (P) { ctx.fillStyle = g2([mx, y, mz], [mx, y - h, mz], al * .8); ctx.fill(P); } }
  ctx.restore();
}
/* ---------- zócalo con volumen a lo largo de una pared (a → b, puntos [x, z] del pie): frente, canto superior, filete de luz y la sombra que deja en el suelo ---------- */
function zocalo3D(a, b, o = {}) {
  const y = o.y ?? 0, h = o.h ?? 9, d = o.d ?? 1.6, col = o.col || [96, 72, 52], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let nx = -dz / L, nz = dx / L;
  if ((CAM.x - a[0]) * nx + (CAM.z - a[1]) * nz < 0) { nx = -nx; nz = -nz; }
  if (Math.max(a[1], b[1]) - CAM.z < 14) return;
  const A = [a[0] + nx * d, a[1] + nz * d], B = [b[0] + nx * d, b[1] + nz * d], F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  F([[A[0], y - h, A[1]], [B[0], y - h, B[1]], [B[0], y, B[1]], [A[0], y, A[1]]], col);
  if (CAM.y < y - h) F([[a[0], y - h, a[1]], [b[0], y - h, b[1]], [B[0], y - h, B[1]], [A[0], y - h, A[1]]], shc(col, .22));
  const zm = Math.max(CAM.z + 14, Math.min(A[1], B[1])), p0 = PJ(A[0], y - h, A[1]), p1 = PJ(B[0], y - h, B[1]); if (A[1] > CAM.z + 12 && B[1] > CAM.z + 12) { ctx.strokeStyle = cssc(shc(col, .4), .6); ctx.lineWidth = Math.max(.6 / U, .9 * PS(zm)); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
  if (o.sombra !== false) rinconSombra(A, B, { y, h: 0, d: o.sd ?? 10, a: .22 });
}
/* ---------- cornisa o moldura al techo (yT es el techo): frente, cara de abajo y la sombra que echa sobre la pared ---------- */
function cornisa3D(a, b, yT, o = {}) {
  const h = o.h ?? 10, d = o.d ?? 6, sh = o.sh ?? 12, col = o.col || [226, 218, 200], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let nx = -dz / L, nz = dx / L;
  if ((CAM.x - a[0]) * nx + (CAM.z - a[1]) * nz < 0) { nx = -nx; nz = -nz; }
  if (Math.max(a[1], b[1]) - CAM.z < 14) return;
  const A = [a[0] + nx * d, a[1] + nz * d], B = [b[0] + nx * d, b[1] + nz * d], F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  F([[A[0], yT, A[1]], [B[0], yT, B[1]], [B[0], yT + h, B[1]], [A[0], yT + h, A[1]]], col);
  if (CAM.y > yT + h) F([[a[0], yT + h, a[1]], [b[0], yT + h, b[1]], [B[0], yT + h, B[1]], [A[0], yT + h, A[1]]], shc(col, -.35));
  const P = poly3([[a[0], yT + h, a[1]], [b[0], yT + h, b[1]], [b[0], yT + h + sh, b[1]], [a[0], yT + h + sh, a[1]]]);
  if (P) { const m = PJ((a[0] + b[0]) / 2, yT + h, (a[1] + b[1]) / 2), m2 = PJ((a[0] + b[0]) / 2, yT + h + sh, (a[1] + b[1]) / 2), gr = ctx.createLinearGradient(m[0], m[1], m2[0], m2[1]); gr.addColorStop(0, 'rgba(30,24,40,.3)'); gr.addColorStop(1, 'rgba(30,24,40,0)'); ctx.save(); ctx.fillStyle = gr; ctx.fill(P); ctx.restore(); }
}
/* ---------- lámpara colgada del techo, con cuerpo: el cable desde el techo (L.y0), la pantalla ('cono' | 'campana' | 'bombilla' | 'fluor'), la bombilla
   que brilla, el charco de luz en el suelo (conoLuz, que registra el volumen para el polvo) y el brillo en LGT.
   L = {x, y (la boca de la pantalla), z, y0 (el techo), kind, col, k (0…1), r (radio de la pantalla), rf (radio del charco), yf (el suelo), sway (se mece),
   shade (color de la pantalla), metal, glow, vol, w (largo del fluorescente)}. Se llama dentro de la lista de profundidad, con el suelo ya pintado ---------- */
function lamparaColgante(t, L) {
  const k = clamp(L.k ?? 1), col = L.col || [255, 226, 170], kind = L.kind || 'cono', R = L.r ?? 16, y0 = L.y0 ?? L.y - 100, sw = (L.sway ?? 0) * Math.sin(t * 1.1 + L.x * .01), x = L.x + sw * (L.y - y0) * .02, z = L.z, s = PS(z), met = L.metal || [60, 64, 70];
  if (z - CAM.z < 12) return;
  const top = PJ(L.x, y0, z), c = PJ(x, L.y, z);
  ctx.strokeStyle = cssc(shc(met, -.3)); ctx.lineWidth = Math.max(.7 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); ctx.fillStyle = cssc(met); ctx.beginPath(); ctx.arc(top[0], top[1], 4 * s, 0, TAU); ctx.fill();   // el cable y el florón
  if (kind === 'fluor') { const w = L.w ?? 110, a = PJ(x - w / 2, L.y, z), b = PJ(x + w / 2, L.y, z); ctx.fillStyle = cssc(met); ctx.fillRect(a[0], a[1] - 5 * s, b[0] - a[0], 5 * s); ctx.fillStyle = cssc(mixc([200, 200, 196], col, k * .9)); ctx.fillRect(a[0] + 2 * s, a[1], b[0] - a[0] - 4 * s, 4 * s);
    if (k > .02) { LGT(c[0], c[1] + 4 * s, w * s * .8, col.join(','), .22 * k); conoLuz({ x, y: L.y, z, r0: w / 2, rf: L.rf ?? w, yf: L.yf ?? 0, col, k: .45 * k, vol: L.vol ?? .12, glow: L.glow ?? 60 }); } return; }
  if (kind === 'bombilla') { ctx.fillStyle = cssc(met); ctx.fillRect(c[0] - 3 * s, c[1] - 8 * s, 6 * s, 8 * s); ctx.fillStyle = cssc(mixc([200, 196, 186], shc(col, .3), k)); ctx.beginPath(); ctx.arc(c[0], c[1] + 5 * s, 6 * s, 0, TAU); ctx.fill();
    if (k > .02) { ctx.fillStyle = cssc([255, 255, 240], .9 * k); ctx.beginPath(); ctx.arc(c[0], c[1] + 5 * s, 3 * s, 0, TAU); ctx.fill(); LGT(c[0], c[1] + 5 * s, (L.glow ?? 90) * s, col.join(','), .5 * k); conoLuz({ x, y: L.y + 5, z, r0: 6, rf: L.rf ?? 120, yf: L.yf ?? 0, col, k: .55 * k, vol: L.vol ?? .14, glow: L.glow ?? 90 }); } return; }
  /* cono o campana: la pantalla (chapa con brillo lateral, encendida por dentro) y la bombilla asomando por la boca */
  const H = kind === 'campana' ? R * .9 : R * .75, rt = kind === 'campana' ? R * .35 : R * .18, sc = L.shade || met, lit = mixc(shc(sc, -.1), mixc(col, [255, 255, 255], .3), k * .7);
  ctx.fillStyle = cssc(sc); ctx.beginPath(); ctx.moveTo(c[0] - rt * s, c[1]); ctx.lineTo(c[0] + rt * s, c[1]);
  if (kind === 'campana') { ctx.bezierCurveTo(c[0] + rt * s, c[1] + H * s * .5, c[0] + R * s, c[1] + H * s * .6, c[0] + R * s, c[1] + H * s); ctx.lineTo(c[0] - R * s, c[1] + H * s); ctx.bezierCurveTo(c[0] - R * s, c[1] + H * s * .6, c[0] - rt * s, c[1] + H * s * .5, c[0] - rt * s, c[1]); }
  else { ctx.lineTo(c[0] + R * s, c[1] + H * s); ctx.lineTo(c[0] - R * s, c[1] + H * s); }
  ctx.closePath(); ctx.fill();
  const gr = ctx.createLinearGradient(c[0] - R * s, 0, c[0] + R * s, 0); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(.3, 'rgba(255,255,255,.18)'); gr.addColorStop(.6, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = gr; ctx.fill();
  const ry = R * s * clamp((L.y + H - CAM.y) / Math.max(60, z - CAM.z) * 1.1, .08, .5); ctx.fillStyle = cssc(lit); ctx.beginPath(); ctx.ellipse(c[0], c[1] + H * s, R * s, ry, 0, 0, TAU); ctx.fill();
  if (k > .02) { ctx.fillStyle = cssc([255, 252, 236], .85 * k); ctx.beginPath(); ctx.ellipse(c[0], c[1] + H * s - ry * .3, R * s * .3, ry * .4, 0, 0, TAU); ctx.fill(); LGT(c[0], c[1] + H * s, (L.glow ?? 70) * s, col.join(','), .35 * k); conoLuz({ x, y: L.y + H, z, r0: R, rf: L.rf ?? R * 7, yf: L.yf ?? 0, col, k: .6 * k, vol: L.vol ?? .16, glow: L.glow ?? 70 }); }
}
/* ---------- farola de hierro con cuerpo (cil3): base, fuste, cuello y el farol de cuatro cristales con su techito; con o.k (0…1, la noche) la luz en LGT,
   el cono en el suelo y polillas alrededor. o.h alto, o.luz color, o.rf radio del charco ---------- */
function farola3D(t, x, z, o = {}) {
  const h = o.h ?? 360, col = o.col || [40, 42, 46], k = clamp(o.k ?? 0), luz = o.luz || [255, 214, 150], y = o.y ?? 0; if (z - CAM.z < 14) return;
  cil3([x, y, z], [x, y - 22, z], 9, col, { shine: .6 }); cil3([x, y - 22, z], [x, y - h + 40, z], 4.5, col, { shine: .8 }); cil3([x, y - h + 40, z], [x, y - h + 6, z], 6, col, { shine: .6 });
  const c = PJ(x, y - h, z), s = PS(z), w = 12 * s, hh = 22 * s;
  ctx.fillStyle = cssc(mixc([80, 90, 100], luz, k * .9), .9); ctx.fillRect(c[0] - w, c[1] + 4 * s, w * 2, hh);
  ctx.fillStyle = cssc(col); ctx.fillRect(c[0] - w - 2 * s, c[1] + 4 * s, 2 * s, hh); ctx.fillRect(c[0] + w, c[1] + 4 * s, 2 * s, hh); ctx.fillRect(c[0] - 1.2 * s, c[1] + 4 * s, 2.4 * s, hh);
  ctx.beginPath(); ctx.moveTo(c[0] - w - 6 * s, c[1] + 5 * s); ctx.lineTo(c[0], c[1] - 10 * s); ctx.lineTo(c[0] + w + 6 * s, c[1] + 5 * s); ctx.closePath(); ctx.fill(); ctx.fillRect(c[0] - w - 4 * s, c[1] + hh + 4 * s, w * 2 + 8 * s, 2 * s);
  if (k > .02) { ctx.fillStyle = cssc([255, 250, 230], .9 * k); ctx.beginPath(); ctx.ellipse(c[0], c[1] + 4 * s + hh / 2, w * .5, hh * .35, 0, 0, TAU); ctx.fill(); LGT(c[0], c[1] + 4 * s + hh / 2, (o.glow ?? 160) * s, luz.join(','), .55 * k); conoLuz({ x, y: y - h + 26, z, r0: 14, rf: o.rf ?? 170, yf: y, col: luz, k: .5 * k, vol: o.vol ?? .1, glow: 40 });
    for (let i = 0; i < 4; i++) { const a = t * (3 + i) + i * 2, p = PJ(x + Math.cos(a) * 18 + Math.sin(a * 1.7) * 8, y - h + 12 + Math.sin(a * 2.3) * 10, z + Math.sin(a) * 14); ctx.fillStyle = cssc([255, 240, 200], .7 * k); ctx.fillRect(p[0] - s, p[1] - s, 2 * s, 1.5 * s); } }   // polillas
}
/* ---------- parpadeo de una luz (0…1, función de t): 'fluor' (casi siempre encendida, con caídas breves), 'vela' (llama que tiembla), 'bombilla' (zumbido suave), 'neon' ---------- */
function parpadeo(t, seed = 1, tipo = 'fluor') {
  const h = hsh(Math.floor(t * 12) + seed * 31, seed), h2 = hsh(Math.floor(t * 3) + seed * 7, seed + 1);
  if (tipo === 'vela') return .78 + .22 * (.5 + .5 * Math.sin(t * 9 + seed)) * (.6 + .4 * N2(t * 2.3, seed));
  if (tipo === 'bombilla') return .94 + .06 * Math.sin(t * 7 + seed) * Math.sin(t * .9 + seed * 2);
  if (tipo === 'neon') return h2 < .05 ? .3 + h * .4 : .96 + .04 * Math.sin(t * 40 + seed);
  return h2 < .06 ? (h < .5 ? .25 : .7) : .97 + .03 * Math.sin(t * 60 + seed);
}
/* ---------- el vidrio de una ventana o una vitrina (polígono 3D de 4 puntos, en orden): el reflejo del cielo que sube cuanto más de lado se mira (Fresnel),
   la banda de brillo en diagonal (o.band 0…1) y el tono o.sky. o.nx/o.nz: la normal del cristal (por defecto mira a la cámara, −z) ---------- */
function reflejoVidrio(pts, o = {}) {
  const P = poly3(pts); if (!P) return; const c = pts.reduce((m, p) => [m[0] + p[0] / 4, m[1] + p[1] / 4, m[2] + p[2] / 4], [0, 0, 0]), nx = o.nx ?? 0, nz = o.nz ?? -1, vx = CAM.x - c[0], vz = CAM.z - c[2], L = Math.hypot(vx, vz) || 1, cosv = Math.abs((vx * nx + vz * nz) / L), fr = .08 + .5 * Math.pow(1 - cosv, 3), sky = o.sky || [200, 216, 232], A = o.a ?? 1;
  ctx.save(); ctx.clip(P); const a = PJ(...pts[0]), b = PJ(...pts[2]);
  const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, cssc(sky, A * (fr + .18))); g.addColorStop(.5, cssc(sky, A * fr)); g.addColorStop(1, cssc(shc(sky, -.3), A * fr * .8)); ctx.fillStyle = g; ctx.fill(P);
  const u = clamp(o.band ?? .32, .1, .88), g2 = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g2.addColorStop(u - .09, 'rgba(255,255,255,0)'); g2.addColorStop(u, `rgba(255,255,255,${A * .22})`); g2.addColorStop(u + .03, `rgba(255,255,255,${A * .1})`); g2.addColorStop(u + .12, 'rgba(255,255,255,0)'); ctx.fillStyle = g2; ctx.fill(P); ctx.restore();
}
/* ---------- el polvo de una sala, repartido en tres franjas de la lista de profundidad (brilla en los haces del sol y en los conos de las lámparas) ---------- */
function polvoSala(t, B, o = {}) {
  const n = o.n ?? Math.round(clamp((B.x1 - B.x0) * (B.z1 - B.z0) / 9000, 60, 320)), m = dustAmbient(t, B, n, o.seed ?? 1), k = (B.z1 - B.z0) / 3;
  dustPut(m, { bands: [[B.z0 - 50, B.z0 + k], [B.z0 + k, B.z0 + 2 * k], [B.z0 + 2 * k, B.z1 + 50]], dim: o.dim ?? .08, bright: o.bright ?? .8, size: o.size, lit: o.lit, dcol: o.dcol });
}
/* ---------- una gotera entera: la gota se hincha en el techo (x, yT, z), cae, y deja anillos en el suelo (yS); per segundos por ciclo, ph la fase ---------- */
function goteraCae(t, x, yT, yS, z, per = 3, ph = 0, o = {}) {
  if (z - CAM.z < 14) return; const a = (((t + ph) % per) + per) % per, fall = Math.min(per * .5, Math.sqrt(2 * (yS - yT) / 980)), grow = per - fall, s = PS(z), col = o.col || [200, 226, 236];
  if (a < grow) { const k = a / grow, p = PJ(x, yT, z), rr = (1 + 2.2 * k) * s; ctx.fillStyle = cssc(col, .85); ctx.beginPath(); ctx.ellipse(p[0], p[1] + rr * .9, rr * .8, rr * (1 + k * .4), 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(p[0] - rr * .25, p[1] + rr * .6, rr * .22, 0, TAU); ctx.fill(); }
  else { const f = a - grow, y = Math.min(yS, yT + 490 * f * f), p = PJ(x, y, z), rr = 2.6 * s; ctx.fillStyle = cssc(col, .8); ctx.beginPath(); ctx.ellipse(p[0], p[1], rr * .55, rr * 1.3, 0, 0, TAU); ctx.fill(); }
  if (a < grow && a < 1.1 && o.anillos !== false) for (let i = 0; i < 2; i++) { const u = a - i * .25; if (u < 0 || u > .9) continue; const R = 3 + u * 26, al = (1 - u / .9) * .5, P = poly3(Array.from({ length: 16 }, (_, k) => { const an = k / 16 * TAU; return [x + Math.cos(an) * R, yS - .3, z + Math.sin(an) * R * .9]; })); if (P) { ctx.strokeStyle = cssc([255, 255, 255], al); ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.stroke(P); } }   // los anillos del impacto anterior
}
/* ---------- hojas que caen en una caja B = {x0,x1,y0,y1,z0,z1}: cada hoja baja meciéndose y girando, en bucle. hojasCaen devuelve la lista; hojaDraw pinta una;
   hojasPut las reparte en la lista de profundidad. o.n, o.cols, o.vel (cm/s), o.wx (deriva), o.seed ---------- */
function hojasCaen(t, B, o = {}) {
  const n = o.n ?? 14, cols = o.cols || [[196, 140, 52], [176, 96, 40], [214, 176, 70], [150, 70, 40], [120, 140, 60]], H_ = B.y1 - B.y0, vel = o.vel ?? 28, out = [];
  for (let i = 0; i < n; i++) { const h = k => hsh(i + (o.seed ?? 3) * 53, k), per = H_ / (vel * (.7 + h(1) * .6)), u = (((t + h(2) * per) % per) + per) % per / per, y = B.y0 + u * H_, sw = Math.sin(t * (1.4 + h(3)) + h(4) * 9), x = B.x0 + h(5) * (B.x1 - B.x0) + sw * 26 + u * (o.wx ?? 40), z = B.z0 + h(6) * (B.z1 - B.z0);
    out.push({ x, y, z, rot: t * (2 + h(8) * 3) + h(9) * 6, c: cols[Math.floor(h(7) * cols.length)], k: .7 + h(10) * .6, sw }); }
  return out;
}
function hojaDraw(L) { if (L.z - CAM.z < 14) return; const p = PJ(L.x, L.y, L.z), s = PS(L.z) * L.k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(L.rot); ctx.scale(1, .4 + .6 * Math.abs(L.sw)); ctx.fillStyle = cssc(L.c, .92); ctx.beginPath(); ctx.ellipse(0, 0, 4.5 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = cssc(shc(L.c, -.35), .7); ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(-4 * s, 0); ctx.lineTo(4 * s, 0); ctx.stroke(); ctx.restore(); }
function hojasPut(t, B, o = {}) { for (const L of hojasCaen(t, B, o)) put(L.z - .5, () => hojaDraw(L)); }
/* ---------- humo de una chimenea (o de una olla, un cigarro, una alcantarilla): bocanadas que suben, crecen, se van con el viento y se deshacen.
   o.n, o.per (s por bocanada), o.h (alto), o.r (lo que crece), o.wx (deriva), o.col, o.a, o.k ---------- */
function humoSube(t, x, y, z, o = {}) {
  if (z - CAM.z < 14) return; const n = o.n ?? 9, per = o.per ?? 5, col = o.col || [230, 230, 226], A = (o.a ?? .3) * (o.k ?? 1), s = PS(z); if (A < .01) return;
  for (let i = 0; i < n; i++) { const h = k => hsh(i + (o.seed ?? 5) * 29, k), u = (((t + h(1) * per) % per) + per) % per / per, yy = y - u * (o.h ?? 140), xx = x + u * u * (o.wx ?? 60) + Math.sin(u * 7 + h(2) * 9) * 8, r = (6 + u * (o.r ?? 34)) * (.8 + h(3) * .4) * s, p = PJ(xx, yy, z);
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, cssc(col, A * (1 - u) * .8)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
}
/* ---------- matas de hierba al viento a lo largo de un borde (x0 → x1 en z): briznas que se doblan con VIENTO. o.n matas, o.h alto, o.cols, o.dz (lo que se reparten en z) ---------- */
function hierbaViento(t, x0, x1, z, o = {}) {
  if (z - CAM.z < 14) return; const n = o.n ?? Math.max(2, Math.round((x1 - x0) / 60)), cols = o.cols || [[96, 140, 58], [120, 160, 66], [80, 120, 50], [150, 176, 80]], hh = o.h ?? 22, y = o.y ?? 0; if (hh * PS(z) < .8) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const h = k => hsh(i + (o.seed ?? 9) * 17, k), x = x0 + (i + h(1)) / n * (x1 - x0), zz = z + (h(2) - .5) * (o.dz ?? 30), ss = PS(zz), w = vientoAt(t, x) * 6 + Math.sin(t * 2.2 + h(3) * 9) * 2.4, b = PJ(x, y, zz), nb = 3 + Math.floor(h(4) * 4);
    if (b[0] < -SW / 2 - 30 || b[0] > SW / 2 + 30) continue;
    for (let k = 0; k < nb; k++) { const dx = (k - nb / 2) * 3, H_ = hh * (.6 + h(10 + k) * .7) * ss, bend = (w + (h(20 + k) - .5) * 10) * ss * .9; ctx.strokeStyle = cssc(cols[Math.floor(h(30 + k) * cols.length)], .9); ctx.lineWidth = Math.max(.6 / U, 1.3 * ss); ctx.beginPath(); ctx.moveTo(b[0] + dx * ss, b[1]); ctx.quadraticCurveTo(b[0] + dx * ss + bend * .3, b[1] - H_ * .6, b[0] + dx * ss + bend, b[1] - H_); ctx.stroke(); } }
  ctx.restore();
}
/* ---------- bruma baja sobre el suelo (un prado al amanecer, el estanque, la calle de noche): manchas que derivan. R = {x0,x1,z0,z1}; o.a, o.col, o.n, o.y ---------- */
function brumaSuelo(t, R, o = {}) {
  const n = o.n ?? 10, A = o.a ?? .14, col = o.col || [230, 236, 240]; if (A < .01) return;
  for (let i = 0; i < n; i++) { const h = k => hsh(i + (o.seed ?? 11) * 41, k), sx = R.x1 - R.x0, x = R.x0 + ((h(1) * sx + t * (8 + h(2) * 10)) % sx + sx) % sx, z = R.z0 + h(3) * (R.z1 - R.z0); if (z - CAM.z < 40) continue;
    const p = PJ(x, (o.y ?? 0) - 10, z), s = PS(z), rx = (160 + h(4) * 220) * s, ry = (22 + h(5) * 18) * s, k = .6 + .4 * Math.sin(t * .4 + h(6) * 9); if (p[0] + rx < -SW / 2 || p[0] - rx > SW / 2) continue;
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rx); g.addColorStop(0, cssc(col, A * k)); g.addColorStop(1, cssc(col, 0)); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, ry / rx); ctx.translate(-p[0], -p[1]); ctx.fillStyle = g; ctx.fillRect(p[0] - rx, p[1] - rx, rx * 2, rx * 2); ctx.restore(); }
}
/* ---------- la luz de Almagre según la hora (0…24): cielo arriba y abajo, la noche (0…1), el sol (altura 0…1 y color) y el tono ambiente ---------- */
function cieloHora(h) {
  const K = [[0, [12, 14, 34], [30, 34, 60], 1], [5, [20, 26, 58], [70, 60, 80], 1], [6.5, [90, 110, 170], [250, 190, 140], .15], [8, [120, 170, 226], [230, 230, 220], 0], [13, [86, 150, 220], [204, 224, 236], 0], [17.5, [110, 150, 210], [240, 210, 170], 0], [19, [150, 110, 140], [255, 160, 100], .1], [20.5, [40, 40, 90], [150, 90, 100], .6], [22, [14, 16, 40], [40, 40, 70], 1], [24, [12, 14, 34], [30, 34, 60], 1]];
  h = ((h % 24) + 24) % 24; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++; const a = K[i], b = K[i + 1], u = sm((h - a[0]) / (b[0] - a[0]));
  const night = lerp(a[3], b[3], u), el = Math.max(0, Math.sin((h - 6.3) / 13.4 * PI));
  return { top: mixc(a[1], b[1], u), bot: mixc(a[2], b[2], u), night, sun: el, sunCol: mixc([255, 160, 90], [255, 250, 230], clamp(el * 2)), amb: mixc([255, 244, 230], [120, 130, 190], night) };
}
/* ---------- el cielo entero hasta el horizonte: el degradado de la hora, sol de día o luna de noche, estrellas que titilan y nubes vivas.
   o.hour, o.luz (una cieloHora ya calculada), o.sunX (0…1 de izquierda a derecha; por defecto, según la hora), o.rs (radio del sol), o.nubes (n; false para no pintarlas), o.hz (altura del horizonte) ---------- */
function cieloVivo(t, o = {}) {
  const L = o.luz || cieloHora(o.hour ?? 12), hz = PJ(0, o.hz ?? 0, 1e6)[1], top = toPx([0, hz])[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, top); g.addColorStop(0, cssc(L.top)); g.addColorStop(1, cssc(L.bot)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(1, top + 2));
  if (L.night > .3) { const r = mulberry32(o.seed ?? 77); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * top * .8, tw = .5 + .5 * Math.sin(t * (1 + r() * 2) + i); ctx.fillStyle = `rgba(255,255,240,${tw * (L.night - .3)})`; ctx.fillRect(x, y, 1.5 + r(), 1.5 + r()); } }
  ctx.restore(); T0();
  const h = o.hour ?? 12, sol = L.night < .5, sx = o.sunX ?? (sol ? clamp((h - 6) / 14) : clamp((((h + 6) % 24) - 6) / 14)), X = lerp(-SW * .45, SW * .45, sx), Y = hz - lerp(30, 420, sol ? L.sun : .7), rS = o.rs ?? 34;
  if (sol ? L.sun > .02 : true) { const cc = sol ? L.sunCol : [220, 226, 240], gr = ctx.createRadialGradient(X, Y, 0, X, Y, rS * 4); gr.addColorStop(0, cssc(cc, sol ? .9 : .5)); gr.addColorStop(1, cssc(cc, 0)); ctx.fillStyle = gr; ctx.fillRect(X - rS * 4, Y - rS * 4, rS * 8, rS * 8); ctx.fillStyle = cssc(sol ? mixc(cc, [255, 255, 255], .5) : [236, 238, 244]); ctx.beginPath(); ctx.arc(X, Y, rS * (sol ? .45 : .35), 0, TAU); ctx.fill();
    if (!sol) { ctx.fillStyle = cssc(mixc(L.top, [236, 238, 244], .2)); ctx.beginPath(); ctx.arc(X + rS * .14, Y - rS * .08, rS * .3, 0, TAU); ctx.fill(); } }   // la luna, en cuarto
  if (o.nubes !== false) nubesVivas(t, { n: o.nubes ?? 6, col: mixc([255, 255, 255], [60, 60, 90], L.night), a: .5 - L.night * .2, y0: .04, y1: .3, seed: o.seed ?? 1 });
  return L;
}
