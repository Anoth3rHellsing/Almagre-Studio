/* =====================================================================
   HUMANOS · personajes humanos pixel (primera serie: «Blood Laces»)
   Cada personaje se describe con formas en «unidades de sprite» (1 = un píxel del sprite en el mundo) y se
   rasteriza a escala 1 para el cuerpo entero y a escala k (~2,6) para el retrato del diálogo: el mismo
   dibujo a dos resoluciones, así el retrato y el sprite siempre coinciden. Ojos, cejas, boca y lágrimas
   se estampan aparte con plantillas pensadas para cada resolución (a 1 px no se puede dibujar una curva).
   Todos comparten la misma densidad (HUM_CELL cm por píxel): un adulto alto tiene más filas, no píxeles
   más grandes. Se registran en ELENCO como cualquier otro personaje (pxDraw, elencoCanvas, dlgDraw).
   Opciones de cuadro: eyes ('open'|'blink'|'closed'|'happy'|'sad'|'wide'|'cold'|'down'), mouth ('neutral'|
   'smile'|'small'|'sad'|'open'|'o'|'flat'), brows ('up'|'sad'|'angry'), tears (0–2), blush, mask, look (−1|0|1),
   arms ('down'|'face'|'chest'|'carry'|'up'|'phone'|'ear'|'wheel'|'hips'), legs ('stand'|'kneel'|'crouch'), legL/legR
   (levantar 1–3), back (de espaldas), item ('cupcake'|'cupcakeOff'|'box'|'phone'|'note'|'keys'), sob (hombros arriba).
   ===================================================================== */
const HUM_CELL = 4;
const HUM_PAL = { K: PXK, T: [255, 255, 255], Q: [150, 206, 246], X: [120, 60, 66], e: [34, 24, 40],
  O: [176, 128, 84], o: [128, 88, 56], Y: [246, 166, 200], y: [240, 236, 226], Z: [255, 214, 120], z: [255, 250, 220],
  V: [40, 40, 50], v: [130, 200, 236], D: [34, 30, 40], d: [236, 170, 110], N: [246, 240, 226], n: [196, 186, 166], G: [214, 176, 84], j: [70, 70, 80],
  1: [228, 64, 64], 2: [244, 154, 60], 3: [244, 222, 80], 4: [92, 188, 96], 5: [76, 142, 222], 6: [150, 96, 200] };
/* ---------- rasterizador de formas ---------- */
function humInside(s, x, y) {
  switch (s.t) {
    case 'ell': { const a = (x - s.x) / s.rx, b = (y - s.y) / s.ry; return a * a + b * b <= 1; }
    case 'rect': return x >= s.x0 && x <= s.x1 && y >= s.y0 && y <= s.y1;
    case 'cap': { const dx = s.x1 - s.x0, dy = s.y1 - s.y0, L = dx * dx + dy * dy || 1, u = clamp(((x - s.x0) * dx + (y - s.y0) * dy) / L), px = s.x0 + dx * u, py = s.y0 + dy * u, r = lerp(s.r0, s.r1 ?? s.r0, u); return (x - px) ** 2 + (y - py) ** 2 <= r * r; }
    case 'poly': { let c = false; const P = s.p; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
    case 'fn': return s.f(x, y);
  }
  return false;
}
function humBox(s) {
  switch (s.t) {
    case 'ell': return [s.x - s.rx, s.y - s.ry, s.x + s.rx, s.y + s.ry];
    case 'rect': return [s.x0, s.y0, s.x1, s.y1];
    case 'cap': { const r = Math.max(s.r0, s.r1 ?? s.r0); return [Math.min(s.x0, s.x1) - r, Math.min(s.y0, s.y1) - r, Math.max(s.x0, s.x1) + r, Math.max(s.y0, s.y1) + r]; }
    case 'poly': { const xs = s.p.map(p => p[0]), ys = s.p.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
    default: return s.box || [-1e3, -1e3, 1e3, 1e3];
  }
}
/* W×H en unidades de sprite; k = píxeles por unidad; win = [x0, y0, x1, y1] para recortar (retratos) */
function humRaster(shapes, W, H, k, win, into) {
  const [wx0, wy0, wx1, wy1] = win || [0, 0, W, H], w = Math.ceil((wx1 - wx0) * k), h = Math.ceil((wy1 - wy0) * k);
  const col = into || Array.from({ length: h }, () => Array(w).fill('.')), part = Array.from({ length: h }, () => Array(w).fill(into ? -2 : -1));
  const S = shapes.map((s, i) => ({ ...s, i, z: s.z ?? 0 })).sort((a, b) => a.z - b.z || a.i - b.i);
  S.forEach((s, n) => {
    const [bx0, by0, bx1, by1] = humBox(s);
    const x0 = Math.max(0, Math.floor((bx0 - wx0) * k) - 1), x1 = Math.min(w - 1, Math.ceil((bx1 - wx0) * k) + 1), y0 = Math.max(0, Math.floor((by0 - wy0) * k) - 1), y1 = Math.min(h - 1, Math.ceil((by1 - wy0) * k) + 1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const ux = wx0 + (x + .5) / k, uy = wy0 + (y + .5) / k;
      if (!humInside(s, ux, uy) || (s.clip && !humInside(s.clip, ux, uy)) || (s.not && humInside(s.not, ux, uy))) continue;
      const c = s.cf ? s.cf(ux, uy, k) : s.c; if (!c) continue;
      col[y][x] = c; part[y][x] = n;
    }
  });
  /* borde interior: donde una forma con «edge» toca algo que está debajo */
  const out = col.map(r => r.slice());
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = part[y][x]; if (n < 0 || !S[n].edge) continue; const ec = typeof S[n].edge === 'function' ? S[n].edge(k) : S[n].edge; if (!ec) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = part[y + dy] && part[y + dy][x + dx]; return q !== undefined && ((q >= 0 && q !== n && S[q].z < S[n].z && !S[q].noEdge && !(S[n].grp && S[q].grp === S[n].grp)) || (q === -2 && col[y + dy][x + dx] !== '.')); })) out[y][x] = ec;
  }
  if (into) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) into[y][x] = out[y][x]; return into; }
  return out;
}
/* contorno exterior en K (todo vacío que toca algo pintado) */
function humOutline(g) {
  const h = g.length, w = g[0].length, o = g.map(r => r.slice());
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy] && g[y + dy][x + dx] && g[y + dy][x + dx] !== '.' && g[y + dy][x + dx] !== 'K')) o[y][x] = 'K';
  return o;
}
const humSet = (g, x, y, c) => { x = Math.round(x); y = Math.round(y); if (g[y] && g[y][x] !== undefined && c) g[y][x] = c; };

/* ---------- esqueleto: de la ficha y la pose a puntos en unidades de sprite ---------- */
function humSkel(P, o) {
  const R = Math.round(P.cm / HUM_CELL), W = 30, cx = W / 2, child = !!P.child;
  const hry = child ? 6.0 : 6.2, hrx = child ? 5.8 : P.man ? 5.7 : 5.75, top = 1.2;
  let hy = top + hry; const foot = R - .6;
  const sy0 = hy + hry + (child ? .7 : 1.0), torso = P.torso ?? (child ? 7.6 : P.man ? 11.4 : 10.4);
  let dy = 0;   // cuánto baja el cuerpo (arrodillarse, agacharse)
  const legLen = foot - (sy0 + torso);
  if (o.legs === 'kneel') dy = legLen * .5; else if (o.legs === 'crouch') dy = legLen * .5; else if (o.legs === 'sit') dy = 0;
  const sob = o.sob ? -.6 : 0;
  hy += dy; const sy = sy0 + dy + sob, hipY = sy0 + torso + dy;
  const sw = P.sw ?? (child ? 3.8 : P.man ? 6.0 : 4.9), ww = P.ww ?? (child ? 3.4 : P.man ? 5.0 : 3.8), hw = P.hw ?? (child ? 3.7 : P.man ? 5.0 : 4.7);
  const bow = o.legs === 'crouch' ? 1.4 : o.legs === 'kneel' && o.arms === 'face' ? .8 : 0;
  return { R, W, cx, hy: hy + bow, hrx, hry, top: top + dy + bow, foot, sy, hipY, waist: sy + torso * .58, sw, ww, hw, legLen, dy, child, eyeY: hy + bow + 1.0, mouthY: hy + bow + (child ? 3.4 : 3.8) };
}
/* brazos y manos según la pose; devuelve formas */
function humArms(P, K, o) {
  const out = [], { cx, sy, sw } = K, r0 = P.man ? 1.55 : K.child ? 1.2 : 1.3, r1 = P.man ? 1.25 : K.child ? 1.0 : 1.05, skin = 'S';
  const sleeve = o.pajamas ? 'N' : P.sleeve || 'B', cuff = o.pajamas ? null : P.cuff || null, handR = K.child ? 1.0 : 1.15;
  for (const side of [-1, 1]) {
    const J = [cx + side * (sw - .2), sy + 1.4]; let E, Wr, front = false;
    const mode = (side > 0 && o.armR) || (side < 0 && o.armL) || o.arms || 'down';
    if (mode === 'down') { const sw_ = o.swing ? o.swing * side : 0; E = [J[0] + side * .45, J[1] + 5.0]; Wr = [E[0] + side * .05 + sw_ * .3, E[1] + 4.4 - Math.abs(sw_) * .5]; }
    else if (mode === 'hips') { E = [J[0] + side * 2.6, J[1] + 3.8]; Wr = [cx + side * (K.ww + .4), K.waist + .6]; }
    else if (mode === 'face') { E = [J[0] + side * 1.3, J[1] + 4.6]; Wr = [cx + side * 2.4, K.eyeY + 1.2]; front = true; }
    else if (mode === 'chest') { E = [J[0] + side * 1.0, J[1] + 5.2]; Wr = [cx + side * 1.5, sy + 5.6]; front = true; }
    else if (mode === 'carry') { E = [J[0] + side * .9, J[1] + 5.0]; Wr = [cx + side * 3.6, sy + 7.6]; front = true; }
    else if (mode === 'chin') { E = [J[0] + side * 1.0, J[1] + 4.4]; Wr = [cx + side * 1.4, K.mouthY + 2.2]; front = true; }
    else if (mode === 'up') { E = [J[0] + side * 2.4, J[1] - 3.6]; Wr = [J[0] + side * 3.2, J[1] - 8.4]; }
    else if (mode === 'out') { E = [J[0] + side * 3.6, J[1] + 2.0]; Wr = [J[0] + side * 7.2, J[1] + 2.6]; }
    else if (mode === 'phone') { E = [J[0] + side * 1.0, J[1] + 5.0]; Wr = [cx + side * 1.0, sy + 4.6]; front = true; }
    else if (mode === 'ear') { E = [J[0] + side * 2.0, J[1] + 3.2]; Wr = [cx + side * (K.hrx + .2), K.eyeY + .8]; front = true; }
    else if (mode === 'wheel') { E = [J[0] + side * 1.2, J[1] + 4.6]; Wr = [cx + side * 3.0, sy + 5.2]; front = true; }
    else if (mode === 'feet') { E = [J[0] + side * 1.6, J[1] + 4.2]; Wr = [cx + side * 2.0, K.foot - 2.4]; front = true; }
    const z = front ? 50 : 24;
    const grp = 'arm' + side;
    out.push({ t: 'cap', x0: J[0], y0: J[1], x1: E[0], y1: E[1], r0, r1: (r0 + r1) / 2, c: sleeve, z, edge: P.armEdge || 'K', cf: P.sleeveCf, grp });
    out.push({ t: 'cap', x0: E[0], y0: E[1], x1: Wr[0], y1: Wr[1], r0: (r0 + r1) / 2, r1, c: sleeve, z: z + .1, edge: P.armEdge || 'K', cf: P.sleeveCf, grp });
    if (cuff) out.push({ t: 'ell', x: Wr[0], y: Wr[1], rx: r1 + .1, ry: r1 * .7, c: cuff, z: z + .2, grp });
    const hx = Wr[0] + (Wr[0] - E[0]) * .18, hy = Wr[1] + (Wr[1] - E[1]) * .18;
    out.push({ t: 'ell', x: hx, y: hy, rx: handR, ry: handR * 1.1, c: skin, z: z + .3, grp, edge: front ? (k => k > 1.6 ? 'K' : null) : null, cf: front ? (x, y, k) => k > 1.6 ? 'S' : 's' : null });
    if (side < 0) K.handL = [hx, hy]; else K.handR = [hx, hy];
  }
  return out;
}
/* piernas y zapatos */
function humLegs(P, K, o) {
  const out = [], { cx, hipY, foot } = K, rT = P.man ? 1.9 : K.child ? 1.35 : 1.75, rA = P.man ? 1.4 : K.child ? 1.05 : 1.15, leg = o.pajamas ? 'N' : P.legwear || 'L';
  for (const side of [-1, 1]) {
    const lift = side < 0 ? (o.legL || 0) : (o.legR || 0), Hj = [cx + side * (P.man ? 2.3 : 1.95), hipY - .4];
    if (o.legs === 'kneel') { const Kn = [cx + side * 2.3, foot - 1.2]; out.push({ t: 'cap', x0: Hj[0], y0: Hj[1], x1: Kn[0], y1: Kn[1], r0: rT, r1: rT * .85, c: leg, z: 4, cf: P.legCf }); out.push({ t: 'ell', x: Kn[0], y: Kn[1] + .2, rx: rT * .95, ry: 1.0, c: leg, z: 4.1, cf: P.legCf }); continue; }
    if (o.legs === 'crouch') { const Kn = [cx + side * 3.4, hipY + 1.2], A = [cx + side * 2.4, foot - 1.3]; out.push({ t: 'cap', x0: Hj[0], y0: Hj[1], x1: Kn[0], y1: Kn[1], r0: rT, r1: rT * .9, c: leg, z: 26, cf: P.legCf }); out.push({ t: 'cap', x0: Kn[0], y0: Kn[1], x1: A[0], y1: A[1], r0: rT * .9, r1: rA, c: leg, z: 26.1, cf: P.legCf }); out.push(...humShoe(P, A[0], foot, side, 26.2, o)); continue; }
    if (o.legs === 'sit') continue;
    const A = [cx + side * (P.man ? 2.3 : 2.05) + side * lift * .15, foot - 1.5 - lift], Kn = [lerp(Hj[0], A[0], .5) + side * lift * .3, lerp(Hj[1], A[1], .5)];
    out.push({ t: 'cap', x0: Hj[0], y0: Hj[1], x1: Kn[0], y1: Kn[1], r0: rT, r1: (rT + rA) / 2, c: leg, z: 4, cf: P.legCf, edge: P.legEdge });
    out.push({ t: 'cap', x0: Kn[0], y0: Kn[1], x1: A[0], y1: A[1], r0: (rT + rA) / 2, r1: rA, c: leg, z: 4.1, cf: P.legCf, edge: P.legEdge });
    out.push(...humShoe(P, A[0], foot - lift, side, 5, o));
  }
  return out;
}
function humShoe(P, x, foot, side, z, o = {}) {
  if (o.pajamas) return [{ t: 'ell', x: x + side * .25, y: foot - .7, rx: 1.4, ry: .8, c: 'S', z }];
  const S = [{ t: 'ell', x: x + side * .25, y: foot - .85, rx: P.man ? 2.1 : 1.85, ry: 1.0, c: 'F', z, cf: (ux, uy) => uy < foot - 1.3 ? 'f' : 'F' }];
  if (P.laces) S.push({ t: 'rect', x0: x - .6 + side * .2, y0: foot - 1.75, x1: x + .6 + side * .2, y1: foot - 1.05, c: P.laces, z: z + .1 });
  return S;
}
/* ---------- cabeza: cara, orejas y pelo (el pelo de cada ficha es una función que devuelve formas) ---------- */
function humHead(P, K, o) {
  const { cx, hy, hrx, hry } = K, out = [];
  if (!o.back) {
    out.push({ t: 'ell', x: cx, y: hy + .3, rx: hrx, ry: hry * .97, z: 40, c: 'S', cf: (x, y, k) => (x > cx + hrx * .62 && y > hy - 1) ? 's' : 'S' });
    out.push({ t: 'ell', x: cx - hrx + .2, y: hy + .9, rx: .9, ry: 1.3, c: 'S', z: 39 }, { t: 'ell', x: cx + hrx - .2, y: hy + .9, rx: .9, ry: 1.3, c: 's', z: 39 });
  } else out.push({ t: 'ell', x: cx, y: hy + .3, rx: hrx, ry: hry * .97, z: 40, c: 'S' });
  out.push({ t: 'rect', x0: cx - 1.5, y0: hy + hry - 1.2, x1: cx + 1.5, y1: K.sy + .8, c: 's', z: 12 });
  out.push(...P.hair(K, o));
  return out;
}
/* pelo: utilidades comunes (casquete, flequillo, mechones, melena de atrás) */
const humHairCf = (K, o = {}) => (x, y, k) => {
  const v = y - K.hy, band = Math.abs(v + K.hry * .62 + (x - K.cx) * .05) < (k > 1.5 ? .55 : .5) && Math.abs(x - K.cx + .8) < K.hrx * .6;
  if (band) return 'I';
  if (o.waves && Math.sin(v * 1.25 + x * .35) > .78) return 'h';
  if (o.strands && k > 1.5 && Math.sin(x * 2.3 + v * .2) > .86) return 'h';
  if (x > K.cx + K.hrx * .55 && !o.flatShade) return 'h';
  return 'H';
};
function humCap(K, o = {}) { return { t: 'ell', x: K.cx, y: K.hy - .15, rx: K.hrx + (o.vol ?? .55), ry: K.hry + (o.volY ?? .45), c: 'H', z: 41, cf: humHairCf(K, o), not: { t: 'fn', f: (x, y) => y > K.hy + (o.cut ?? -1.0) + (o.fringe ? o.fringe(x - K.cx) : 0) && Math.abs(x - K.cx) < K.hrx - (o.side ?? .9) } }; }

/* =====================================================================
   FICHAS
   ===================================================================== */
const HUMANOS = {};
function humDef(id, P) {
  HUMANOS[id] = P;
  ELENCO[id] = { nombre: P.nombre, rol: P.rol, pelicula: 'Blood Laces', humano: true, voz: P.voz, pal: { ...HUM_PAL, ...P.pal }, cell: HUM_CELL, foot: 15,
    frame(o = {}) { return humFrame(id, o, 1).g; }, portrait(o = {}) { return humFrame(id, o, P.pk ?? 2.6, true).g; } };
}
/* un cuadro: k = 1 cuerpo entero; portrait = recorte de cabeza y hombros a k px por unidad */
function humFrame(id, o, k, portrait) {
  const P = HUMANOS[id], K = humSkel(P, o), sh = [];
  sh.push(...humHead(P, K, o));
  sh.push(...P.body(K, o));
  sh.push(...humArms(P, K, o));
  if (!portrait) sh.push(...humLegs(P, K, o));
  if (o.item) sh.push(...humItem(o.item, K, o));
  const win = portrait ? [K.cx - 9.5, Math.max(0, K.top - 1.2), K.cx + 9.5, Math.max(0, K.top - 1.2) + 19] : [0, 0, K.W, K.R];
  let g = humRaster(sh.filter(s => (s.z ?? 0) < 50), K.W, K.R, k, win);
  if (!o.back) humFace(g, P, K, o, k, win);
  const over = sh.filter(s => (s.z ?? 0) >= 50); if (over.length) humRaster(over, K.W, K.R, k, win, g);   /* manos delante de la cara: después de la cara */
  if (P.after) P.after(g, K, o, k, win);
  if (o.sil) {   /* contraluz: todo en sombra y un filo de luz cálida del lado de la luz (o.sil = -1 izquierda, 1 derecha) */
    const h = g.length, w = g[0].length, src = g.map(r => r.slice());
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (src[y][x] !== '.') { const nx = x + o.sil; g[y][x] = (nx < 0 || nx >= w || src[y][nx] === '.') ? 'd' : 'D'; }
  }
  g = humOutline(g);
  return { g, K };
}
/* objetos en las manos */
function humItem(it, K, o) {
  const [lx, ly] = K.handL || [K.cx - 2, K.sy + 6], [rx, ry] = K.handR || [K.cx + 2, K.sy + 6], mx = (lx + rx) / 2, my = Math.min(ly, ry);
  if (it === 'cupcake' || it === 'cupcakeOff') {
    const S = [{ t: 'poly', p: [[mx - 1.6, my - .4], [mx + 1.6, my - .4], [mx + 1.2, my + 1.2], [mx - 1.2, my + 1.2]], c: 'y', z: 55, cf: (x) => Math.round(x * 2) % 2 ? 'n' : 'y' }, { t: 'ell', x: mx, y: my - 1.0, rx: 1.9, ry: 1.1, c: 'Y', z: 55.1 }, { t: 'rect', x0: mx - .2, y0: my - 3.0, x1: mx + .2, y1: my - 1.6, c: 'T', z: 55.2 }];
    if (it === 'cupcake') S.push({ t: 'ell', x: mx, y: my - 3.7, rx: .45, ry: .8, c: 'Z', z: 55.3, cf: (x, y) => y > my - 3.6 ? 'z' : 'Z' });
    return S;
  }
  if (it === 'box') return [{ t: 'rect', x0: mx - 3.6, y0: my - 3.4, x1: mx + 3.6, y1: my + 1.4, c: 'O', z: 49, cf: (x, y) => Math.abs(x - mx) < .35 ? 'o' : y < my - 2.8 ? 'o' : 'O' }];
  if (it === 'phone') return [{ t: 'rect', x0: mx - .9, y0: my - 2.3, x1: mx + .9, y1: my + .3, c: 'V', z: 55, cf: (x, y) => (Math.abs(x - mx) < .6 && y > my - 2.0 && y < my) ? 'v' : 'V' }];
  if (it === 'note') return [{ t: 'rect', x0: mx - 1.6, y0: my - 2.4, x1: mx + 1.6, y1: my + .2, c: 'N', z: 55, cf: (x, y) => (Math.round(y * 2) % 3 === 0 && Math.abs(x - mx) < 1.1) ? 'n' : 'N' }];
  if (it === 'keys') return [{ t: 'ell', x: rx + .6, y: ry + 1.2, rx: .7, ry: .9, c: 'G', z: 36 }];
  return [];
}
/* ---------- la cara: ojos, cejas, boca, mejillas, lágrimas, mascarilla ---------- */
function humFace(g, P, K, o, k, win) {
  const X = u => (u - win[0]) * k, Y = v => (v - win[1]) * k, big = k > 1.6, look = o.look || 0, eyes = o.eyes || 'open';
  const ex = [K.cx - (K.child ? 2.2 : 2.35) + look * .35, K.cx + (K.child ? 2.2 : 2.35) + look * .35], ey = K.eyeY + (eyes === 'down' ? .25 : 0);
  if (!big) {
    for (const [i, x] of ex.entries()) {
      const px = Math.round(X(x) - 1), py = Math.round(Y(ey) - 1.5), set = (dx, dy, c) => humSet(g, px + dx, py + dy, c);
      const hl = i === 0 ? 1 : 0;
      if (eyes === 'blink' || eyes === 'closed') { set(0, 2, 'K'); set(1, 2, 'K'); }
      else if (eyes === 'happy') { set(0, 1, 'K'); set(1, 1, 'K'); set(i === 0 ? -1 : 2, 2, null); }
      else if (eyes === 'sad' || eyes === 'down' || eyes === 'cold') { set(0, 1, 'K'); set(1, 1, 'K'); set(0, 2, 'E'); set(1, 2, 'E'); }
      else if (eyes === 'wide') { set(0, 0, 'K'); set(1, 0, 'K'); set(0, 1, 'T'); set(1, 1, 'E'); set(0, 2, 'E'); set(1, 2, 'T'); }
      else { set(0, 0, 'K'); set(1, 0, 'K'); set(hl, 1, 'T'); set(1 - hl, 1, 'E'); set(0, 2, 'E'); set(1, 2, 'E'); }
      if (P.lashes && eyes !== 'blink' && eyes !== 'closed') set(i === 0 ? -1 : 2, eyes === 'sad' || eyes === 'down' || eyes === 'cold' ? 1 : 0, 'K');
      /* cejas (1 px por encima): tristes = la de dentro sube; enfado/frío = la de dentro baja */
      const br = o.brows, inner = i === 0 ? 1 : 0, outer = 1 - inner, by = py - 1 - (eyes === 'wide' ? 1 : 0);
      if (br === 'sad') { set(inner, by - 1, 'h'); set(outer, by, 'h'); } else if (br === 'angry') { set(inner, by + 1, 'h'); set(outer, by, 'h'); } else if (br === 'up') { set(0, by - 1, 'h'); set(1, by - 1, 'h'); }
      if (o.tears) { for (let t = 0; t < 1 + o.tears; t++) set(i === 0 ? 0 : 1, py + 3 + t, 'Q'); }
      if (o.glasses) { for (let d = -1; d <= 2; d++) set(d, 0, 'K'); set(i === 0 ? -1 : 2, 1, 'K'); }
    }
    if (o.glasses) humSet(g, Math.round(X(K.cx) - .5), Math.round(Y(ey) - 1.5), 'K');
    if (o.blush || P.blush) { humSet(g, Math.round(X(ex[0]) - 1.5), Math.round(Y(ey) + 1.6), 'C'); humSet(g, Math.round(X(ex[1]) + .5), Math.round(Y(ey) + 1.6), 'C'); }
    if (P.mole && !o.mask) humSet(g, Math.round(X(ex[1]) + 1.2), Math.round(Y(ey) + 1.6), 'X');
    if (!o.mask) {
      const mx = Math.round(X(K.cx) - 1), my = Math.round(Y(K.mouthY) - .5), m = o.mouth || 'neutral', set = (dx, dy, c) => humSet(g, mx + dx, my + dy, c);
      if (P.mustache) { for (let d = -1; d <= 2; d++) set(d, -1, 'H'); set(-2, 0, 'H'); set(3, 0, 'H'); }
      if (m === 'smile') { set(-1, -1, 'X'); set(0, 0, 'X'); set(1, 0, 'X'); set(2, -1, 'X'); }
      else if (m === 'small') { set(0, 0, 'X'); set(1, 0, 'X'); set(-1, -1, P.mustache ? 'H' : null); }
      else if (m === 'sad') { set(-1, 1, 'X'); set(0, 0, 'X'); set(1, 0, 'X'); set(2, 1, 'X'); }
      else if (m === 'open') { set(0, 0, 'X'); set(1, 0, 'X'); set(0, 1, 'X'); set(1, 1, 'X'); }
      else if (m === 'o') { set(0, 0, 'X'); set(1, 0, 'X'); }
      else if (m === 'flat') { set(-1, 0, 'X'); set(0, 0, 'X'); set(1, 0, 'X'); set(2, 0, 'X'); }
      else if (m !== 'none') { set(0, 0, 'X'); set(1, 0, 'X'); }
      if (P.lips && m !== 'none') { set(0, 0, 'R'); set(1, 0, 'R'); }
    }
  } else {
    /* retrato: ojos grandes (pestañas, iris, pupila, brillo), cejas inclinadas, boca dibujada */
    const ew = 2.15 * k * (K.child ? 1.05 : 1), eh = 2.6 * k * (K.child ? 1.05 : 1);
    for (const [i, x] of ex.entries()) {
      const c0 = X(x), r0 = Y(ey), x0 = Math.round(c0 - ew / 2), y0 = Math.round(r0 - eh / 2), W_ = Math.round(ew), H_ = Math.round(eh), set = (dx, dy, c) => humSet(g, x0 + dx, y0 + dy, c);
      const lid = eyes === 'sad' || eyes === 'down' ? .42 : eyes === 'cold' ? .5 : 0;
      if (eyes === 'blink' || eyes === 'closed') { for (let d = 0; d < W_; d++) set(d, H_ - 2 - (d === 0 || d === W_ - 1 ? 0 : 1) * (eyes === 'closed' ? 0 : 0), 'K'); for (let d = 1; d < W_ - 1; d++) set(d, H_ - 1, 'K'); }
      else if (eyes === 'happy') { for (let d = 0; d < W_; d++) set(d, Math.round(H_ * .55 - Math.sin((d + .5) / W_ * PI) * H_ * .35), 'K'); for (let d = 1; d < W_ - 1; d++) set(d, Math.round(H_ * .55 - Math.sin((d + .5) / W_ * PI) * H_ * .35) + 1, 'K'); }
      else {
        for (let yy = 0; yy < H_; yy++) for (let xx = 0; xx < W_; xx++) {
          const u = (xx + .5) / W_ * 2 - 1, v = (yy + .5) / H_ * 2 - 1; if (u * u + v * v * .78 > 1.02) continue;
          let c = v < -.62 ? 'K' : 'E';
          if (v < -1 + lid * 2 + .2) c = (v < -1 + lid * 2 - .1) ? 'S' : 'K';
          if (c === 'E' && Math.abs(u - (look * .2)) < .42 && v > -.2 && v < .7) c = 'e';
          if (c === 'E' && v > .6) c = 'e';
          set(xx, yy, c);
        }
        const hx = i === 0 ? Math.round(W_ * .62) : Math.round(W_ * .2), hy = Math.round(H_ * (.22 + lid));
        if (eyes !== 'cold') { set(hx, hy, 'T'); set(hx + 1, hy, 'T'); set(hx, hy + 1, 'T'); set(hx + 1, hy + 1, 'T'); if (eyes === 'wide') { set(W_ - 1 - hx, H_ - 2, 'T'); } }
        if (P.lashes) { set(i === 0 ? -1 : W_, Math.round(H_ * lid), 'K'); set(i === 0 ? -1 : W_, Math.round(H_ * lid) - 1, 'K'); set(i === 0 ? -2 : W_ + 1, Math.round(H_ * lid) - 1, 'K'); }
      }
      /* ceja */
      const br = o.brows || (eyes === 'cold' ? 'angry' : null), bw = Math.round(W_ * 1.05), by = y0 - Math.round(k * .9) - (eyes === 'wide' || br === 'up' ? Math.round(k * .4) : 0);
      for (let d = 0; d < bw; d++) { const inner = i === 0 ? d / (bw - 1) : 1 - d / (bw - 1), tilt = br === 'sad' ? -inner : br === 'angry' ? inner : 0, yy = by + Math.round(tilt * k * .55); set(d - (i === 0 ? 1 : 0), yy - y0, P.browC || 'h'); if (k > 2.2) set(d - (i === 0 ? 1 : 0), yy - y0 + 1, P.browC || 'h'); }
      if (o.tears) for (let t = 0; t < Math.round(k * (1.2 + o.tears * 1.4)); t++) { const xx = i === 0 ? Math.round(W_ * .35) : Math.round(W_ * .65); set(xx, H_ + t, 'Q'); if (o.tears > 1 && t > 2) set(xx + (i === 0 ? -1 : 1), H_ + t, 'Q'); }
      if (o.glasses) { const gx0 = x0 - Math.round(k * .7), gy0 = y0 - Math.round(k * .3), gw = W_ + Math.round(k * 1.4), gh = H_ + Math.round(k * .5); for (let d = 0; d <= gw; d++) { humSet(g, gx0 + d, gy0, 'K'); humSet(g, gx0 + d, gy0 - 1, 'K'); humSet(g, gx0 + d, gy0 + gh, 'K'); } for (let d = 0; d <= gh; d++) { humSet(g, gx0, gy0 + d, 'K'); humSet(g, gx0 + gw, gy0 + d, 'K'); } }
    }
    if (o.glasses) { const y = Math.round(Y(ey) - k * .4); for (let x = Math.round(X(ex[0]) + ew / 2 + k * .5); x <= Math.round(X(ex[1]) - ew / 2 - k * .5); x++) humSet(g, x, y, 'K'); }
    if (o.blush || P.blush) for (const [i, x] of ex.entries()) for (let d = 0; d < Math.round(k * 1.4); d++) for (let e = 0; e < Math.max(1, Math.round(k * .5)); e++) humSet(g, Math.round(X(x) - k * .7) + d + (i ? 1 : -1) * Math.round(k * .4), Math.round(Y(ey) + eh / 2 + k * .9) + e, 'C');
    if (P.mole && !o.mask) humSet(g, Math.round(X(ex[1]) + ew * .55), Math.round(Y(ey) + eh / 2 + k * .9), 'X');
    if (!o.mask) {
      const m = o.mouth || 'neutral', cx_ = X(K.cx) - .5, my = Math.round(Y(K.mouthY)), mw = Math.round(k * (m === 'smile' ? 2.1 : m === 'flat' ? 1.8 : 1.3));
      const row = (y, x0, x1, c) => { for (let x = Math.round(x0); x <= Math.round(x1); x++) humSet(g, x, y, c); };
      if (P.mustache) { for (let d = -Math.round(k * 1.8); d <= Math.round(k * 1.8); d++) { const yy = my - Math.round(k * .75) - (Math.abs(d) < k * .5 ? 1 : 0); humSet(g, Math.round(cx_ + d), yy, 'H'); humSet(g, Math.round(cx_ + d), yy + 1, Math.abs(d) > k * 1.2 ? 'h' : 'H'); if (Math.abs(d) < k * 1.4) humSet(g, Math.round(cx_ + d), yy - 1, 'H'); } }
      if (m === 'smile') { row(my, cx_ - mw / 2 + 1, cx_ + mw / 2 - 1, 'X'); humSet(g, Math.round(cx_ - mw / 2), my - 1, 'X'); humSet(g, Math.round(cx_ + mw / 2), my - 1, 'X'); }
      else if (m === 'small') { row(my, cx_ - mw / 2 + 1, cx_ + mw / 2 - 1, 'X'); humSet(g, Math.round(cx_ + mw / 2), my - 1, 'X'); }
      else if (m === 'sad') { row(my - 1, cx_ - mw / 2 + 1, cx_ + mw / 2 - 1, 'X'); humSet(g, Math.round(cx_ - mw / 2), my, 'X'); humSet(g, Math.round(cx_ + mw / 2), my, 'X'); }
      else if (m === 'open') { for (let y = 0; y < Math.round(k * 1.1); y++) row(my + y - 1, cx_ - mw / 2 + (y ? 0 : 1), cx_ + mw / 2 - (y ? 0 : 1), y > k * .6 ? 'R' : 'X'); }
      else if (m === 'o') { const r = Math.max(1, Math.round(k * .45)); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + .5) humSet(g, Math.round(cx_ + x), my + y, Math.abs(x) < r - .5 && Math.abs(y) < r - .5 ? 'e' : 'X'); }
      else if (m === 'flat') row(my, cx_ - mw / 2, cx_ + mw / 2, 'X');
      else if (m !== 'none') row(my, cx_ - mw / 2 + 1, cx_ + mw / 2 - 1, 'X');
      if (P.lips && m !== 'none' && m !== 'o') row(my + 1, cx_ - mw / 2 + 1, cx_ + mw / 2 - 1, 'R');
      if (big && !P.mustache) humSet(g, Math.round(cx_ + k * .3), Math.round(Y(K.eyeY + (K.mouthY - K.eyeY) * .62)), 's');   // nariz
    }
  }
}
/* mascarilla de colores (Dot): franjas arcoíris sobre la mitad de abajo de la cara, con las gomas a las orejas */
const humMask = (K, cols = '123456') => [{ t: 'fn', box: [K.cx - K.hrx - 1, K.eyeY, K.cx + K.hrx + 1, K.hy + K.hry + .5], z: 44, f: (x, y) => { const a = (x - K.cx) / (K.hrx + .15), b = (y - (K.hy + .3)) / (K.hry * .97 + .1); return a * a + b * b <= 1 && y > K.eyeY + 1.35; },
  cf: (x, y, k) => { const i = Math.floor((y - K.eyeY - 1.35) / ((K.hy + K.hry - K.eyeY - 1.3) / cols.length)); return cols[clamp(i, 0, cols.length - 1)]; } },
  { t: 'rect', x0: K.cx - K.hrx - .3, y0: K.eyeY + 1.0, x1: K.cx - K.hrx + .3, y1: K.eyeY + 1.6, c: 'N', z: 44.5 }, { t: 'rect', x0: K.cx + K.hrx - .3, y0: K.eyeY + 1.0, x1: K.cx + K.hrx + .3, y1: K.eyeY + 1.6, c: 'N', z: 44.5 }];

/* ---------- cuerpos ---------- */
/* torso genérico: hombros redondeados, cintura, cadera; cf para sombrear el lado derecho */
function humTorso(K, c, cs, o = {}) {
  const { cx, sy, sw, ww, hw, waist, hipY } = K, bot = hipY + (o.drop ?? 1.2);
  return { t: 'poly', p: [[cx - 1.8, sy - .2], [cx - sw + .6, sy + .3], [cx - sw - .1, sy + 1.6], [cx - ww, waist], [cx - hw, hipY], [cx - hw + .2, bot], [cx + hw - .2, bot], [cx + hw, hipY], [cx + ww, waist], [cx + sw + .1, sy + 1.6], [cx + sw - .6, sy + .3], [cx + 1.8, sy - .2]], c, z: 20,
    cf: (x, y) => x > cx + (o.shade ?? ww * .55) ? cs : c };
}
/* Dot: blazer azul marino, camisa blanca, corbata roja, falda plisada, medias negras, zapatos con cordones rojos */
humDef('dot', {
  nombre: 'Dorothea «Dot» Blackwell', rol: 'Protagonista · 19 años · ingeniera júnior en Corvane', voz: { base: 622, paso: 1.05, onda: 'triangle' },
  cm: 168, lashes: true, mole: true, laces: 'R',
  pal: { S: [252, 226, 214], s: [234, 196, 186], C: [246, 162, 172], E: [214, 60, 150], H: [244, 150, 192], h: [214, 104, 156], I: [255, 210, 230], B: [42, 50, 86], b: [28, 32, 60], W: [244, 244, 246], w: [204, 206, 216], R: [200, 40, 52], r: [150, 26, 40], P: [46, 54, 92], p: [32, 36, 66], L: [34, 32, 40], l: [56, 52, 66], F: [74, 46, 36], f: [110, 72, 52] },
  hair(K, o) {
    const { cx, hy, hrx, hry } = K, cf = humHairCf(K, { waves: true });
    if (o.back) return [{ t: 'fn', box: [cx - hrx - 2, hy - hry - 1, cx + hrx + 2, hy + hry + 16], z: 46, f: (x, y) => { const v = y - hy; const wv = Math.sin(v * .9) * .5; return v < 17 + Math.sin(x * 1.4) * .7 && Math.abs(x - cx) < hrx + .6 + wv + Math.max(0, v - 4) * .06 && ((x - cx) ** 2 / (hrx + .6) ** 2 + (y - hy + .2) ** 2 / (hry + .5) ** 2 <= 1 || v > -1); }, cf }];
    return [
      { t: 'fn', box: [cx - hrx - 2, hy - 2, cx + hrx + 2, hy + hry + 16], z: 2, f: (x, y) => { const v = y - hy; return v > -2 && v < 16.5 + Math.sin(x * 1.4) * .8 && Math.abs(x - cx) < hrx + .7 + Math.sin(v * .9) * .55 + Math.max(0, v - 5) * .05; }, cf },
      humCap(K, { cut: -1.3, side: 1.0, fringe: d => .9 * Math.sin(d * .75 + .6) - (d < -2 ? .6 : 0), waves: true }),
      { t: 'fn', box: [cx - hrx - 1.5, hy - 3, cx + hrx + 1.5, hy + 10], z: 45, f: (x, y) => { const v = y - hy, d = Math.abs(x - cx), w = Math.sin(v * 1.0 + (x < cx ? 0 : 1.7)) * .45; return v > -3 && v < 9.5 && d > hrx - .55 + w * .4 && d < hrx + .8 + w; }, cf },
    ];
  },
  body(K, o) {
    const { cx, sy, hipY, hw } = K, S = [];
    const hem = hipY + 5.4, top = K.waist + .3;
    S.push({ t: 'poly', p: [[cx - K.ww - .2, top], [cx + K.ww + .2, top], [cx + hw + 1.7, hem], [cx - hw - 1.7, hem]], c: 'P', z: 18, cf: (x, y) => (Math.floor((x - cx) * .78 + 20) % 2 && y > top + 1) ? 'p' : 'P' });
    S.push(humTorso(K, 'B', 'b', { drop: .4 }));
    S.push({ t: 'poly', p: [[cx - 1.9, sy - .2], [cx + 1.9, sy - .2], [cx + .1, sy + 5.4], [cx - .1, sy + 5.4]], c: 'W', z: 21 });
    S.push({ t: 'poly', p: [[cx - .65, sy + .5], [cx + .65, sy + .5], [cx + .85, sy + 5.4], [cx, sy + 6.5], [cx - .85, sy + 5.4]], c: 'R', z: 22, cf: (x, y) => x > cx + .25 ? 'r' : 'R' });
    S.push({ t: 'ell', x: cx, y: sy + .6, rx: .9, ry: .6, c: 'r', z: 22.1 });
    S.push({ t: 'rect', x0: cx - .25, y0: K.waist + 1.2, x1: cx + .25, y1: K.waist + 1.7, c: 'G', z: 23 });
    S.push({ t: 'rect', x0: cx + 2.4, y0: sy + 2.0, x1: cx + 3.6, y1: sy + 2.7, z: 23, cf: (x) => '1356'[clamp(Math.floor((x - cx - 2.4) * 2.6), 0, 3)] });   // pin arcoíris en la solapa
    if (o.mask) S.push(...humMask(K));
    if (o.pajamas) return humPajamas(K, o);
    return S;
  },
  sleeve: 'B', cuff: 'W',
});
/* pijama (para la cama y el despertar): camiseta clara y pantalón de cuadros */
function humPajamas(K, o) {
  const { cx, sy, hipY } = K;
  return [humTorso(K, 'N', 'n', { drop: .6 }), { t: 'poly', p: [[cx - 1.4, sy - .2], [cx + 1.4, sy - .2], [cx, sy + 1.6]], c: 'S', z: 21 }];
}
/* Lisa: la misma cara, pelo rubio liso, ojos avellana, vestido lila con cinturón dorado */
humDef('lisa', {
  nombre: 'Lisa Blackwell', rol: 'Gemela de Dot · 19 años · la favorita', voz: { base: 698, paso: 1.06, onda: 'square' },
  cm: 168, lashes: true,
  pal: { S: [252, 228, 216], s: [234, 198, 188], C: [246, 170, 176], E: [168, 128, 70], H: [246, 222, 150], h: [214, 182, 106], I: [255, 246, 210], B: [196, 168, 226], b: [160, 130, 196], W: [244, 238, 250], R: [214, 120, 150], L: [246, 224, 214], l: [226, 200, 190], F: [230, 210, 230], f: [196, 170, 200], G: [226, 186, 90] },
  hair(K, o) {
    const { cx, hy, hrx, hry } = K, cf = humHairCf(K, { strands: true });
    if (o.back) return [{ t: 'fn', box: [cx - hrx - 2, hy - hry - 1, cx + hrx + 2, hy + hry + 16], z: 46, f: (x, y) => { const v = y - hy; return v < 17 && Math.abs(x - cx) < hrx + .5 && ((x - cx) ** 2 / (hrx + .5) ** 2 + (y - hy + .2) ** 2 / (hry + .45) ** 2 <= 1 || v > -1); }, cf }];
    return [
      { t: 'fn', box: [cx - hrx - 2, hy - 2, cx + hrx + 2, hy + hry + 16], z: 2, f: (x, y) => { const v = y - hy; return v > -2 && v < 17 - Math.abs(x - cx) * .12 && Math.abs(x - cx) < hrx + .5; }, cf },
      humCap(K, { cut: -1.7, side: .9, fringe: d => Math.abs(d) * .32 - .3, strands: true }),
      { t: 'fn', box: [cx - hrx - 1.5, hy - 3, cx + hrx + 1.5, hy + 12], z: 45, f: (x, y) => { const v = y - hy, d = Math.abs(x - cx); return v > -3 && v < 11 && d > hrx - .5 && d < hrx + .6; }, cf },
    ];
  },
  body(K, o) {
    const { cx, sy, hipY, hw } = K, hem = hipY + 6.6;
    return [{ t: 'poly', p: [[cx - K.ww - .1, K.waist], [cx + K.ww + .1, K.waist], [cx + hw + 2.0, hem], [cx - hw - 2.0, hem]], c: 'B', z: 18, cf: (x, y) => x > cx + 2.2 ? 'b' : 'B' },
      humTorso(K, 'B', 'b', { drop: -2.4 }), { t: 'rect', x0: cx - K.ww - .1, y0: K.waist - .4, x1: cx + K.ww + .1, y1: K.waist + .5, c: 'G', z: 23 },
      { t: 'poly', p: [[cx - 2.0, sy - .2], [cx + 2.0, sy - .2], [cx, sy + 2.2]], c: 'S', z: 21 }, { t: 'ell', x: cx, y: sy + 2.8, rx: .55, ry: .55, c: 'G', z: 22 }];
  },
  sleeve: 'S', legwear: 'L',
});
/* Nora: melena rubia con volumen, labios rojos, vestido de diseñador color vino, tacones */
humDef('nora', {
  nombre: 'Nora Blackwell', rol: 'Madre · 35 años', voz: { base: 466, paso: 1.04, onda: 'triangle' },
  cm: 166, lashes: true, lips: true,
  pal: { S: [250, 226, 210], s: [228, 194, 178], E: [158, 120, 66], H: [240, 208, 128], h: [204, 166, 86], I: [255, 240, 196], B: [124, 32, 52], b: [92, 20, 38], R: [196, 30, 48], L: [240, 214, 196], l: [222, 192, 176], F: [40, 24, 28], f: [96, 40, 50], G: [226, 196, 120] },
  hair(K, o) {
    const { cx, hy, hrx, hry } = K, cf = humHairCf(K, { waves: true });
    if (o.back) return [{ t: 'fn', box: [cx - hrx - 3, hy - hry - 2, cx + hrx + 3, hy + 11], z: 46, f: (x, y) => { const v = y - hy; return (x - cx) ** 2 / (hrx + 1.3) ** 2 + (y - hy + .2) ** 2 / (hry + .9) ** 2 <= 1 || (v > -1 && v < 9 + Math.sin(x * 1.6) * .7 && Math.abs(x - cx) < hrx + 1.4 + Math.sin(v * 1.1) * .5); }, cf }];
    return [
      { t: 'fn', box: [cx - hrx - 3, hy - 2, cx + hrx + 3, hy + 11], z: 2, f: (x, y) => { const v = y - hy; return v > -2 && v < 9.5 + Math.sin(x * 1.6) * .8 && Math.abs(x - cx) < hrx + 1.6 + Math.sin(v * 1.1) * .6; }, cf },
      humCap(K, { vol: 1.2, volY: .9, cut: -1.6, side: .8, fringe: d => d > 0 ? .3 - d * .1 : 1.4 + d * .45, waves: true }),
      { t: 'fn', box: [cx - hrx - 2.5, hy - 3, cx + hrx + 2.5, hy + 9], z: 45, f: (x, y) => { const v = y - hy, d = Math.abs(x - cx), w = Math.sin(v * 1.1 + (x < cx ? 0 : 1.4)) * .6; return v > -3 && v < 8.5 && d > hrx - .9 + w * .4 && d < hrx + 1.5 + w; }, cf },
    ];
  },
  body(K, o) {
    const { cx, sy, hipY, hw } = K, hem = hipY + 7.2;
    return [{ t: 'poly', p: [[cx - K.ww, K.waist], [cx + K.ww, K.waist], [cx + hw + .6, hipY], [cx + hw - .2, hem], [cx - hw + .2, hem], [cx - hw - .6, hipY]], c: 'B', z: 18, cf: (x) => x > cx + 2 ? 'b' : 'B' },
      humTorso(K, 'B', 'b', { drop: -2.4 }), { t: 'poly', p: [[cx - 2.4, sy - .3], [cx + 2.4, sy - .3], [cx, sy + 2.6]], c: 'S', z: 21 },
      { t: 'rect', x0: cx - 2.2, y0: sy + 2.6, x1: cx + 2.2, y1: sy + 3.0, c: 'G', z: 22, cf: (x) => Math.round(x * 2) % 2 ? 'G' : 'T' }];
  },
  sleeve: 'B', legwear: 'L',
});
/* Karl: alto, traje gris carbón, camisa blanca, corbata azul, pelo castaño peinado con canas en las sienes */
humDef('karl', {
  nombre: 'Karl Blackwell', rol: 'Padre · 37 años · director de Corvane Aeroespacial', voz: { base: 196, paso: 1.02, onda: 'square' },
  cm: 188, man: true, browC: 'H',
  pal: { S: [240, 210, 190], s: [214, 178, 158], E: [70, 130, 210], H: [92, 62, 44], h: [64, 42, 30], I: [130, 96, 72], g: [176, 172, 168], B: [62, 64, 72], b: [44, 46, 54], W: [246, 246, 248], R: [40, 64, 120], r: [28, 44, 90], L: [56, 58, 66], l: [42, 44, 50], F: [24, 20, 22], f: [70, 60, 60] },
  hair(K, o) {
    const { cx, hy, hrx, hry } = K, base = humHairCf(K, { flatShade: false }), cf = (x, y, k) => (Math.abs(x - cx) > hrx - .25 && y > hy - 2.2 && (k < 1.6 || Math.round(y * k) % 2)) ? 'g' : base(x, y, k);
    if (o.back) return [{ t: 'ell', x: cx, y: hy - .2, rx: hrx + .4, ry: hry + .3, z: 46, c: 'H', cf, not: { t: 'rect', x0: -99, y0: hy + 2.4, x1: 99, y1: 99 } }];
    return [{ ...humCap(K, { vol: .45, volY: .55, cut: -2.3, side: 1.3, fringe: d => d * .12, flatShade: false }), cf }];
  },
  body(K, o) {
    const { cx, sy, hipY } = K;
    return [humTorso(K, 'B', 'b', { drop: 1.0 }), { t: 'poly', p: [[cx - 2.0, sy - .3], [cx + 2.0, sy - .3], [cx + .2, sy + 6.0], [cx - .2, sy + 6.0]], c: 'W', z: 21 },
      { t: 'poly', p: [[cx - .7, sy + .4], [cx + .7, sy + .4], [cx + .9, sy + 6.6], [cx, sy + 7.6], [cx - .9, sy + 6.6]], c: 'R', z: 22, cf: (x) => x > cx + .25 ? 'r' : 'R' },
      { t: 'poly', p: [[cx - 2.1, sy + .2], [cx - .3, sy + 6.6], [cx - 1.1, sy + 6.8], [cx - 2.9, sy + 1.4]], c: 'b', z: 22.5 }, { t: 'poly', p: [[cx + 2.1, sy + .2], [cx + .3, sy + 6.6], [cx + 1.1, sy + 6.8], [cx + 2.9, sy + 1.4]], c: 'b', z: 22.5 },
      { t: 'rect', x0: cx - K.hw, y0: hipY + .4, x1: cx + K.hw, y1: hipY + 1.0, c: 'b', z: 19 }];
  },
  sleeve: 'B', cuff: 'W', legwear: 'L', legCf: (x, y) => x > 15.6 ? 'l' : 'L',
});
/* Hank Cliff: jefe de policía de Marina. Bigote espeso, gafas de pasta negra, uniforme blanco con placa, pantalón negro */
humDef('hank', {
  nombre: 'Hank Cliff', rol: 'Jefe de policía de Marina', voz: { base: 174, paso: 1.02, onda: 'triangle' },
  cm: 178, man: true, mustache: true, sw: 6.3, ww: 5.6, hw: 5.2, browC: 'H',
  pal: { S: [236, 196, 164], s: [206, 160, 128], E: [96, 70, 50], H: [112, 74, 46], h: [80, 52, 32], I: [150, 106, 70], B: [244, 244, 240], b: [206, 206, 204], W: [244, 244, 240], R: [40, 44, 56], G: [222, 184, 72], L: [34, 34, 40], l: [56, 56, 64], F: [22, 22, 26], f: [60, 60, 66], j: [64, 70, 64] },
  hair(K, o) {
    const { cx, hy, hrx } = K;
    if (o.back) return [{ t: 'ell', x: cx, y: hy - .2, rx: hrx + .35, ry: K.hry + .25, z: 46, c: 'H', cf: humHairCf(K), not: { t: 'rect', x0: -99, y0: hy + 2.0, x1: 99, y1: 99 } }];
    return [humCap(K, { vol: .35, volY: .35, cut: -2.4, side: 1.2, fringe: d => -d * .15 })];
  },
  body(K, o) {
    const { cx, sy, hipY } = K, S = [humTorso(K, 'B', 'b', { drop: -.2 }),
      { t: 'poly', p: [[cx - 1.9, sy - .3], [cx + 1.9, sy - .3], [cx, sy + 1.6]], c: 'S', z: 21 },
      { t: 'rect', x0: cx - .15, y0: sy + 1.6, x1: cx + .15, y1: hipY - .3, c: 'b', z: 21 },
      { t: 'ell', x: cx - 2.6, y: sy + 3.0, rx: .9, ry: 1.1, c: 'G', z: 22, cf: (x, y) => y < sy + 2.6 ? 'T' : 'G' },
      { t: 'rect', x0: cx + 1.4, y0: sy + 2.6, x1: cx + 3.4, y1: sy + 3.8, c: 'b', z: 22 },
      { t: 'rect', x0: cx - K.hw, y0: hipY - 1.0, x1: cx + K.hw, y1: hipY - .1, c: 'R', z: 23, cf: (x) => Math.abs(x - cx) < .6 ? 'G' : 'R' }];
    if (o.vest) S.push({ ...humTorso(K, 'j', 'j', { drop: -1.6 }), z: 24, not: { t: 'poly', p: [[cx - 2.0, sy - 1], [cx + 2.0, sy - 1], [cx + .6, sy + 3.4], [cx - .6, sy + 3.4]] } });
    return S;
  },
  sleeve: 'B', legwear: 'L',
  after(g, K, o, k, win) { },
});
/* Dot a los 7 años, en Marina: rubia natural (aún no se pinta el pelo), camiseta de verano, pantalón corto, zapatillas con cordones rojos */
humDef('dotnina', {
  nombre: 'Dot (7 años)', rol: 'Recuerdo · Marina', voz: { base: 784, paso: 1.06, onda: 'triangle' },
  cm: 122, child: true, lashes: false, blush: true, laces: 'R', torso: 7.4,
  pal: { S: [252, 226, 214], s: [234, 196, 186], C: [246, 162, 172], E: [214, 60, 150], H: [246, 222, 150], h: [214, 182, 106], I: [255, 246, 210], B: [120, 196, 214], b: [86, 160, 180], W: [244, 244, 246], P: [70, 90, 140], p: [52, 68, 110], L: [252, 226, 214], l: [234, 196, 186], F: [240, 240, 240], f: [190, 190, 196] },
  hair(K, o) {
    const { cx, hy, hrx } = K, cf = humHairCf(K);
    return [{ t: 'fn', box: [cx - hrx - 2, hy - 2, cx + hrx + 2, hy + 8], z: 2, f: (x, y) => { const v = y - hy; return v > -2 && v < 6.5 && Math.abs(x - cx) < hrx + .7; }, cf },
      humCap(K, { cut: -1.4, side: .9, fringe: d => .35 * Math.sin(d * 1.6), vol: .6 }),
      { t: 'ell', x: cx - hrx - 1.2, y: hy + 1.6, rx: 1.3, ry: 2.2, c: 'H', z: 45, cf }, { t: 'ell', x: cx + hrx + 1.2, y: hy + 1.6, rx: 1.3, ry: 2.2, c: 'h', z: 45 },
      { t: 'ell', x: cx - hrx - .3, y: hy - .4, rx: .55, ry: .55, c: 'R', z: 45.5 }, { t: 'ell', x: cx + hrx + .3, y: hy - .4, rx: .55, ry: .55, c: 'R', z: 45.5 }];
  },
  body(K, o) { const { cx, sy, hipY } = K; return [{ t: 'poly', p: [[cx - K.hw - .2, hipY - .8], [cx + K.hw + .2, hipY - .8], [cx + K.hw + .6, hipY + 2.6], [cx - K.hw - .6, hipY + 2.6]], c: 'P', z: 18, cf: (x) => x > cx + 1.5 ? 'p' : 'P' }, humTorso(K, 'B', 'b', { drop: -.2 }), { t: 'rect', x0: cx - 1.2, y0: sy + 2.4, x1: cx + 1.4, y1: sy + 3.4, c: 'W', z: 22, cf: (x) => '135'[clamp(Math.floor((x - cx + 1.2) * 1.2), 0, 2)] }]; },
  sleeve: 'S', legwear: 'L',
});
/* el repartidor (sin nombre): gorra, chaqueta de mensajería verde oscuro */
humDef('repartidor', {
  nombre: 'Repartidor', rol: 'Trae el cupcake', voz: { base: 330, paso: 1.03, onda: 'square' },
  cm: 176, man: true, browC: 'H',
  pal: { S: [214, 168, 132], s: [184, 138, 104], E: [60, 44, 36], H: [44, 34, 30], h: [30, 22, 20], I: [74, 60, 52], B: [52, 92, 74], b: [36, 66, 52], W: [236, 232, 220], L: [70, 76, 90], l: [54, 58, 70], F: [40, 36, 36], f: [80, 72, 70], G: [236, 196, 84] },
  hair(K, o) { const { cx, hy, hrx, hry } = K; return [humCap(K, { vol: .3, volY: .2, cut: -2.6, side: 1.4 }), { t: 'ell', x: cx, y: hy - 2.6, rx: hrx + .8, ry: hry * .62, c: 'B', z: 43, cf: (x, y) => x > cx + 2 ? 'b' : 'B', not: { t: 'rect', x0: -99, y0: hy - 2.0, x1: 99, y1: 99 } }, { t: 'rect', x0: cx - hrx - .2, y0: hy - 2.3, x1: cx + hrx + 2.6, y1: hy - 1.6, c: 'b', z: 43.5 }, { t: 'ell', x: cx, y: hy - 5.0, rx: .9, ry: .7, c: 'G', z: 43.6 }]; },
  body(K, o) { const { cx, sy } = K; return [humTorso(K, 'B', 'b', { drop: .4 }), { t: 'poly', p: [[cx - 1.6, sy - .3], [cx + 1.6, sy - .3], [cx, sy + 1.5]], c: 'W', z: 21 }, { t: 'rect', x0: cx - .15, y0: sy + 1.5, x1: cx + .15, y1: K.hipY, c: 'b', z: 21 }, { t: 'rect', x0: cx - 3.8, y0: sy + 2.2, x1: cx - 1.4, y1: sy + 3.0, c: 'G', z: 22 }]; },
  sleeve: 'B', legwear: 'L',
});
