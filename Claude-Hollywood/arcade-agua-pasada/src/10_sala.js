/* =====================================================================
   AGUA PASADA · EL ARCADE · LA SALA DE PRUEBAS: el Invernadero de «Claude Hollywood 101» (día de otoño)
   El decorado es el de la película, sin tocar su código. Para pelear se despeja el centro de la nave:
   fuera las mesas, los helechos y los macizos que caían dentro de la franja donde se lucha.
   Coordenadas del juego: x a lo largo de la nave, y hacia ARRIBA (altura sobre el suelo), z profundidad.
   En pantalla: PJ(x, −y, z) (unidades de escena) y toDev(p) (píxeles de dispositivo).
   Los personajes son los sprites pixel del elenco, en píxeles enteros que solo cambian con la distancia.
   ===================================================================== */
const SALA = { X0: -1300, X1: 1300, Z0: 430, Z1: 720, CX0: -1060, CX1: 1060 };
/* lo que estorba en la franja de pelea se retira (las listas del decorado son arrays: se filtran en su sitio) */
function salaDespeja() {
  const fuera = (z, m = 70) => z > SALA.Z0 - m && z < SALA.Z1 + m;
  const keep = (A, f) => { const k = A.filter(f); A.length = 0; A.push(...k); };
  keep(FERNS, ([, z]) => !fuera(z, 110));
  keep(TABLE_AT, ([, z]) => !fuera(z, 110));
  keep(FLOWERS, F => !fuera(F.z, 90));
  keep(PUDDLES, P => P.z < SALA.Z0 - 20 || P.z > SALA.Z1 + 160 || (P.rx < 90 && P.z > SALA.Z0 + 30));
}
/* el reloj del decorado (viento, hojas, polvo) da la vuelta antes de que la película encienda sus pantallas (98,4 s)
   y mucho antes del derrumbe del muro (T_THROW); FILM es lo poco que los efectos prestados leen de la película */
const salaT = t => 2 + (t % 90);
const FILM = { DUR: 100, agNow: null };
/* hojas en el suelo: las aparta quien pasa cerca (las de la película se calculaban con la coreografía de Aguada; aquí, al vuelo) */
function hojasInit() { const r = mulberry32(77); FLEAVES.length = 0;
  for (let i = 0; i < 260; i++) FLEAVES.push({ x: -1350 + r() * 2700, z: 400 + r() * 1000, a: r() * TAU, c: Math.floor(r() * LEAFC.length), r: 6 + r() * 6, tp: 1e9, d: [0, 0] }); }
function hojasPisa(x, z, wt, fuerza = 1) {
  for (const L of FLEAVES) { if (L.tp < 1e9 && wt - L.tp < 3) continue; const ox = L.x + L.d[0], oz = L.z + L.d[1], dx = ox - x, dz = (oz - z) * 2.2; const d = Math.hypot(dx, dz);
    if (d < 40 * fuerza) { L.x = ox; L.z = oz; L.tp = wt; L.d = [dx / (d || 1) * (40 + 30 * hsh(L.x, 1)) * fuerza, dz / (d || 1) * 12]; } }
}
/* la cámara del juego: lateral, un poco picada y más atrás que en la película (menos perspectiva entre delante y detrás) */
const CAMJ = { y: -260, z: -400, zoom: 2.85, ty: -560 };
function camJuego(x, k = 0) { camSet({ x, y: CAMJ.y, z: CAMJ.z, zoom: CAMJ.zoom * (1 + k), ty: CAMJ.ty * (1 + k) }); }
/* de unidades de escena a píxeles de dispositivo */
const toDev = p => [p[0] * U + W / 2 + SHX, p[1] * U + H / 2 + SHY];
const devAt = (x, y, z) => toDev(PJ(x, -y, z));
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
/* ---------- Ramiro: las poses de Cuac-fu con la gabardina de A.L.M.A. de la v3 (ladrillo, cinta y cuello neón) ---------- */
const RAM_PAL = { ...KF_PAL_X };
function almaGrid(g) {
  let crown = -1, neck = -1;
  for (let y = 0; y < g.length; y++) { const row = g[y].join(''); if (crown < 0 && row.includes('KFFFFFFK')) crown = y; if (neck < 0 && crown >= 0 && y > crown + 2 && row.includes('c')) neck = y; }
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[y].length; x++) { const c = g[y][x];
    if (c === 'C') g[y][x] = 'L'; else if (c === 'c') g[y][x] = y === neck ? 'N' : 'l'; else if (c === 'F' && y === crown) g[y][x] = 'N'; }
  return g;
}
/* f = { p: pose de KFPOSE, angry, quack, blink, wide, coat: 'alma' | 'beige' | 'none', copy (gris: Ramiro Copia) } */
function ramCanvas(f) {
  const key = 'ram' + JSON.stringify(f);
  return gridCanvas(key, () => { const b = kfBuild({ p: f.p || 'stand', angry: f.angry, quack: f.quack, blink: f.blink, wide: f.wide, spy: f.coat !== 'none' }).g;
    return f.coat === 'alma' ? almaGrid(b) : b; }, f.copy ? COPIA_PAL : RAM_PAL);
}
const COPIA_PAL = Object.fromEntries(Object.entries(RAM_PAL).map(([k, c]) => { const l = c[0] * .3 + c[1] * .59 + c[2] * .11, v = l < 90 ? l * .7 : Math.min(235, 60 + l * .85); return [k, [v, v, v]]; }));
/* ---------- las Gotas (y el Gotón, que es una gota grande) ---------- */
function gotaCanvas(f, hielo = false) { const E = hielo ? ELENCO.gotaHielo : ELENCO.gota, key = (hielo ? 'gh' : 'g') + JSON.stringify(f); return gridCanvas(key, () => E.frame(f), E.pal); }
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
function reflejoPx(c, x, y, z, o, t) {
  if (z - CAM.z < 40) return;
  const cell = cellAt(z, o.k ?? 1), [fx, fy] = devAt(x, 0, z), up = Math.round(y * PS(z) * U), foot = (o.foot ?? c.width / 2) + .5, rows = c.height;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .5 * (o.a ?? 1);
  for (let r = 0; r < rows; r++) { const off = Math.round(Math.sin(t * 5 + r * .9) * .6) * cell, dy = Math.round(fy + up + (rows - 1 - r) * cell);
    ctx.save(); ctx.translate(Math.round(fx) + off, dy); if (o.flip) ctx.scale(-1, 1); ctx.drawImage(c, 0, r, c.width, 1, -foot * cell, 0, c.width * cell, cell); ctx.restore(); }
  ctx.restore(); T0();
}
/* el decorado con todo lo que vive en él: cada actor pone su sombra, su cuerpo y su reflejo */
function drawSala(t, actores, fxFront) {
  const wt = salaT(t);
  WIND.x = windAt(wt) * .8;
  drawSet(wt, {
    refl: { extra: () => { for (const A of actores) if (A.refl) A.refl(t); } },
    floorFx: t2 => floorLeaves(t2),
    items: put => { for (const A of actores) put(A.z, () => A.draw(t)); },
    fx: t2 => { sunRays(t2, .8); dustCloud(t2); leavesFall(t2, .7); if (fxFront) fxFront(t); },
  });
}
/* ---------- el suelo, con franjas a la medida de la cámara del juego ----------
   La película pintaba el suelo en 150 + 70 franjas y la luz del sol en 30, con un solape de 1,2 unidades. Con la cámara del juego
   (más cerca y más picada) se veían escalones, y la luz en modo «screen» se sumaba dos veces en cada solape: rayas brillantes.
   Aquí cada franja mide ~2,5 unidades de pantalla y la luz va sin solape. Se reasigna drawFloor (como hace el reproductor con resize). */
function franjasSuelo(F, zA, zB, alpha = 1, mode = 'source-over') {
  if (CAM.y >= 0) return;
  const za = Math.max(zA, F.z0, CAM.z + 30), zb = Math.min(zB, F.z1); if (zb <= za) return;
  const ya = Math.min(530, PJ(0, 0, za)[1]), yb = Math.max(-530, PJ(0, 0, zb)[1]); if (ya <= yb) return;
  const n = Math.ceil((ya - yb) / 2.5), solapa = mode === 'source-over' ? 1.2 : 0;
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = mode; ctx.imageSmoothingEnabled = true;
  for (let i = 0; i < n; i++) {
    const y0 = lerp(yb, ya, i / n), y1 = lerp(yb, ya, (i + 1) / n), z0 = floorZAt(y0), z1 = floorZAt(y1), s = PS(floorZAt((y0 + y1) / 2));
    const cl = Math.max(CAM.x + (-SW / 2 - 4 - CAM.tx) / s, F.x0), cr = Math.min(CAM.x + (SW / 2 + 4 - CAM.tx) / s, F.x1); if (cr <= cl) continue;
    const dx0 = (cl - CAM.x) * s + CAM.tx, dx1 = (cr - CAM.x) * s + CAM.tx;
    const sy = Math.max(0, (z1 - F.z0) * F.d), sh = Math.max(.5, Math.min((z0 - z1) * F.d, F.c.height - sy));
    ctx.drawImage(F.c, (cl - F.x0) * F.d, sy, (cr - cl) * F.d, sh, dx0, y0, dx1 - dx0, y1 - y0 + solapa);
  }
  ctx.restore();
}
drawFloor = function (t, refl) {
  franjasSuelo(FTN, 0, 720); franjasSuelo(FTF, 700, ZF);
  franjasSuelo(FTL, 820, ZF, .5 * WS.sun, 'screen');
  drawPuddles(t, refl);
};
