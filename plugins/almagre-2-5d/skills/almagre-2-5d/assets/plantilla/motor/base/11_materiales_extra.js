/* COPIA parcial de Claude-Hollywood/escenarios/src/27_calidad.js (la hace sync.py; no se edita aquí) */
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
/* ---------- la luz de Almagre según la hora (0…24): cielo arriba y abajo, la noche (0…1), el sol (altura 0…1 y color) y el tono ambiente ---------- */
function cieloHora(h) {
  const K = [[0, [12, 14, 34], [30, 34, 60], 1], [5, [20, 26, 58], [70, 60, 80], 1], [6.5, [90, 110, 170], [250, 190, 140], .15], [8, [120, 170, 226], [230, 230, 220], 0], [13, [86, 150, 220], [204, 224, 236], 0], [17.5, [110, 150, 210], [240, 210, 170], 0], [19, [150, 110, 140], [255, 160, 100], .1], [20.5, [40, 40, 90], [150, 90, 100], .6], [22, [14, 16, 40], [40, 40, 70], 1], [24, [12, 14, 34], [30, 34, 60], 1]];
  h = ((h % 24) + 24) % 24; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++; const a = K[i], b = K[i + 1], u = sm((h - a[0]) / (b[0] - a[0]));
  const night = lerp(a[3], b[3], u), el = Math.max(0, Math.sin((h - 6.3) / 13.4 * PI));
  return { top: mixc(a[1], b[1], u), bot: mixc(a[2], b[2], u), night, sun: el, sunCol: mixc([255, 160, 90], [255, 250, 230], clamp(el * 2)), amb: mixc([255, 244, 230], [120, 130, 190], night) };
}
