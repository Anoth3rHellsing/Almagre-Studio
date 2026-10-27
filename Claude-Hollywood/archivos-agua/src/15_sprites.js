/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS SPRITES DEL JUEGO (del arcade de «Agua pasada», sobre el motor de escenarios)
   Coordenadas del juego: x a lo ancho, y hacia ARRIBA (altura sobre el suelo), z profundidad: devAt(x, y, z) → píxeles.
   Los personajes son los del elenco, en píxeles enteros que solo cambian con la distancia (PS(z)).
   spritePose gira alrededor de lo pintado y, girado, apoya en el suelo lo más bajo del cuerpo (tumbado, rodando o de pie).
   ===================================================================== */
const devAt = (x, y, z) => toPx(PJ(x, -y, z));   // y hacia arriba (altura sobre el suelo), como pxDraw
const cellAt = (z, k = 1) => Math.max(1, Math.round(KFS.CELL * k * PS(z) * U));
/* ---------- cuadrícula → lienzo, con caché ---------- */
const GCACHE = new Map();
function gridCanvas(key, build, pal) {
  let c = GCACHE.get(key); if (c) return c;
  const g = build(), h = g.length, w = g[0].length; c = mk(w, h);
  const x = c.getContext('2d'), im = x.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const col = pal[g[y][i]]; if (!col) continue; const k = (y * w + i) * 4; im.data[k] = col[0]; im.data[k + 1] = col[1]; im.data[k + 2] = col[2]; im.data[k + 3] = col[3] ?? 255; }
  x.putImageData(im, 0, 0); c.grid = g; GCACHE.set(key, c); return c;
}
/* ---------- Ramiro: las poses de Cuac-fu sobre el sprite de siempre, con la gabardina clásica (beige y fedora) ----------
   f = { p: pose de KFPOSE, angry, quack, blink, wide, coat: 'beige' | 'none' | 'fedora', nohat, shades } · coat 'none': el pato del estanque, antes de A.G.U.A.
   (nohat: la gabardina sin la fedora; 'fedora': solo el sombrero; shades: gafas de sol. Para la escena del equipo.) */
const RAM_PAL = { ...KF_PAL_X };
function ramCanvas(f) {
  const key = 'ram' + JSON.stringify(f);
  return gridCanvas(key, () => kfBuild({ p: f.p || 'stand', angry: f.angry, quack: f.quack, blink: f.blink, wide: f.wide, spy: f.coat !== 'none' && f.coat !== 'fedora', nohat: f.nohat, fedora: f.coat === 'fedora', shades: f.shades }).g, RAM_PAL);
}
/* los patitos: el mismo cuadro con chick, a escala 0,55 (como en «Entre el Vapor y el Bit») */
function patitoCanvas(f) { return gridCanvas('pat' + JSON.stringify(f), () => kfBuild({ p: f.p || 'stand', chick: true, blink: f.blink, quack: f.quack, wide: f.wide }).g, RAM_PAL); }
/* ---------- las Gotas (y el Gotón, que es una gota grande) ---------- */
/* la familia: el barro (marrón), el chorro (verde agua) y el granizo (el cubito de hielo, pequeño) */
const GOTA_PAL = { barro: { A: [168, 122, 78], a: [132, 92, 56], d: [92, 62, 38], L: [214, 178, 134] }, chorro: { A: [112, 214, 206], a: [62, 164, 168], d: [32, 104, 118], L: [196, 246, 238] } };
function gotaCanvas(f, hielo = false, v = 'agua') { const E = hielo ? ELENCO.gotaHielo : ELENCO.gota, key = (hielo ? 'gh' : 'g') + v + JSON.stringify(f);
  return gridCanvas(key, () => E.frame(f), GOTA_PAL[v] && !hielo ? { ...E.pal, ...GOTA_PAL[v] } : E.pal); }
/* el nubarrón: una nube de cuatro bultos con la cara de las gotas (osc: cargada de lluvia, más oscura) */
const NUBE_PAL = { K: PXK, A: [214, 220, 232], a: [182, 190, 208], d: [138, 146, 168], L: [246, 248, 252], k: [24, 30, 50], W: [255, 255, 255], T: [255, 255, 255] };
const NUBE_OSC = { ...NUBE_PAL, A: [128, 136, 158], a: [104, 112, 136], d: [76, 82, 106], L: [170, 178, 198] };
function nubeCanvas(f) { return gridCanvas('nube' + JSON.stringify(f), () => {
  const W_ = 31, H_ = 20, g = gridBlank(W_, H_), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; }, ph = f.ph ? .5 : 0;
  const bultos = [[8, 11, 6 + ph], [15, 8, 7.4 - ph], [22, 11, 6 + ph], [15, 13, 6.4]];
  for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) for (const [cx, cy, r] of bultos) { const dx = x - cx, dy = (y - cy) * 1.15; if (dx * dx + dy * dy <= r * r && y <= 18) { set(x, y, y < 6 || dx < -r * .55 && y < 12 ? 'L' : y > 15 ? 'd' : dx > r * .5 ? 'a' : 'A'); break; } }
  const eye = ex => { if (f.hit) { set(ex - 1, 9, 'k'); set(ex + 1, 9, 'k'); set(ex, 10, 'k'); set(ex - 1, 11, 'k'); set(ex + 1, 11, 'k'); return; }
    for (let y = 9; y <= 11; y++) for (let x = ex - 1; x <= ex + 1; x++) set(x, y, 'W'); set(ex, 10, 'k'); if (!f.wide) { set(ex, 11, 'k'); set(ex - 1, 8, 'k'); set(ex, 8, 'k'); set(ex + 1, 8, 'k'); set(ex < 15 ? ex + 1 : ex - 1, 9, 'k'); } };
  eye(12); eye(18);
  if (f.talk || f.hit) { for (const x of [14, 15, 16]) set(x, 14, 'k'); set(15, 15, 'k'); } else { set(14, 14, 'k'); set(15, 13, 'k'); set(16, 14, 'k'); }
  return gridOutline(g); }, f.osc ? NUBE_OSC : NUBE_PAL); }
/* ---------- dibujar un sprite con los pies en (x, y, z) ----------
   Gira alrededor del centro de lo pintado (no del lienzo, que lleva márgenes) y, girado, apoya en el suelo lo más bajo
   del cuerpo: tumbado en el suelo, rodando o de pie, siempre toca el suelo. El aplastamiento sale de los pies.
   o: { k (escala), foot (columna del pie), flip, rot, sx, sy, a (alfa), white (destello blanco al recibir) } */
function gridBox(c) { if (c.bb) return c.bb; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; const g = c.grid;
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) if (g[y][x] !== '.') { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return (c.bb = { x0, y0, x1: x1 + 1, y1: y1 + 1 }); }
const WHITE = new Map();
function whiteOf(c) { let w = WHITE.get(c); if (w) return w; w = mk(c.width, c.height); const g = w.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, w.width, w.height); WHITE.set(c, w); return w; }
function spritePose(c, x, y, z, o = {}) {
  if (z - CAM.z < 40) return;
  const cell = cellAt(z, o.k ?? 1), [fx, fy] = devAt(x, y, z), bb = gridBox(c), foot = (o.foot ?? c.width / 2) + .5;
  const cx = (bb.x0 + bb.x1) / 2, cy = (bb.y0 + bb.y1) / 2, bw = bb.x1 - bb.x0, bh = bb.y1 - bb.y0, r = o.rot || 0;
  const hc = (Math.abs(Math.cos(r)) * bh + Math.abs(Math.sin(r)) * bw) / 2 + (c.height - bb.y1), fl = o.flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
  ctx.translate(Math.round(fx), Math.round(fy)); ctx.scale(o.sx ?? 1, o.sy ?? 1);
  ctx.translate(Math.round((cx - foot) * cell * fl), -Math.round(hc * cell)); if (r) ctx.rotate(r); ctx.scale(fl, 1);
  const dx = Math.round(-cx * cell), dy = Math.round(-cy * cell);
  ctx.drawImage(c, dx, dy, c.width * cell, c.height * cell);
  if (o.white) { ctx.globalAlpha = (o.a ?? 1) * o.white; ctx.drawImage(whiteOf(c), dx, dy, c.width * cell, c.height * cell); }
  ctx.restore(); T0();
}
/* un personaje del elenco (Témpano, el Barón, Don Tarifa…) a su escala */
function elencoAt(id, f, x, y, z, o = {}) { const E = ELENCO[id]; spritePose(elencoCanvas(id, f), x, y, z, { ...o, k: E.cell / KFS.CELL * (o.k ?? 1), foot: E.foot }); }
/* sombra cuadrada (en la cuadrícula del sprite) que se encoge al subir; la luz entra por la izquierda */
function sombraPx(x, z, y, ancho, k = 1) {
  if (z - CAM.z < 40) return;
  const cell = cellAt(z, k), lift = clamp(1 - y / 180), [fx, fy] = devAt(x, 0, z), w = Math.round(ancho * (.45 + .55 * lift)) * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(52,38,28,${.34 * lift})`;
  ctx.fillRect(Math.round(fx - w / 2 + 2 * cell), Math.round(fy - cell), w, cell * 2);
  ctx.fillStyle = `rgba(52,38,28,${.16 * lift})`; ctx.fillRect(Math.round(fx - w / 2 + cell), Math.round(fy - 2 * cell), w + 2 * cell, cell);
  ctx.restore(); T0();
}
/* reflejo pixelado en los charcos (se llama ya recortado a los charcos): fila a fila, invertido, con vaivén en la cuadrícula */
function reflejoSpr(c, x, y, z, o, t) {
  if (z - CAM.z < 40) return;
  const cell = cellAt(z, o.k ?? 1), [fx, fy] = devAt(x, 0, z), up = Math.round(y * PS(z) * U), foot = (o.foot ?? c.width / 2) + .5, rows = c.height;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .5 * (o.a ?? 1);
  for (let r = 0; r < rows; r++) { const off = Math.round(Math.sin(t * 5 + r * .9) * .6) * cell, dy = Math.round(fy + up + (rows - 1 - r) * cell);
    ctx.save(); ctx.translate(Math.round(fx) + off, dy); if (o.flip) ctx.scale(-1, 1); ctx.drawImage(c, 0, r, c.width, 1, -foot * cell, 0, c.width * cell, cell); ctx.restore(); }
  ctx.restore(); T0();
}
/* el parpadeo de los vecinos (el mismo de las películas): k desfasa a cada uno */
const blinkAt = (t, k = 0) => ((t + hsh(k, 7) * 3) % (3 + hsh(k, 8) * 1.2)) < .12;
