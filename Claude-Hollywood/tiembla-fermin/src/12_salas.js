/* =====================================================================
   ¡TIEMBLA, FERMÍN! · SALAS: el armazón común de todas las habitaciones de la mansión
   Contrato de una sala (coordenadas propias, 1 unidad = 1 cm):
     x de R.x0 a R.x1 · z = 0 es la pared de la FACHADA (sus ventanas dan a la calle) y R.zb la del fondo ·
     y = 0 el suelo, y = -R.h el techo.
   Desde dentro la cámara mira hacia el fondo (la pared de la fachada queda detrás, sin dibujar: es un decorado de
   teatro). Desde fuera, la misma sala se dibuja detrás de la fachada y se recorta a sus ventanas (40_fachada.js):
   así lo que se ve por la ventana es la sala de verdad, con quien esté dentro en ese instante.
   ===================================================================== */
/* un triángulo de textura: (s, t) en px de la imagen → (x, y) en pantalla, con un pelo de margen para que no se vean costuras */
function texTri(img, s0, t0, s1, t1, s2, t2, x0, y0, x1, y1, x2, y2, quad) {
  const den = (s1 - s0) * (t2 - t0) - (s2 - s0) * (t1 - t0); if (Math.abs(den) < 1e-6) return;
  const a = ((x1 - x0) * (t2 - t0) - (x2 - x0) * (t1 - t0)) / den, c = ((x2 - x0) * (s1 - s0) - (x1 - x0) * (s2 - s0)) / den;
  const b = ((y1 - y0) * (t2 - t0) - (y2 - y0) * (t1 - t0)) / den, d = ((y2 - y0) * (s1 - s0) - (y1 - y0) * (s2 - s0)) / den;
  const e = x0 - a * s0 - c * t0, f = y0 - b * s0 - d * t0, cx = (x0 + x1 + x2) / 3, cy = (y0 + y1 + y2) / 3, g = .9 / U, grow = (x, y) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1; return [x + dx / l * g, y + dy / l * g]; };
  const A = grow(x0, y0), B = grow(x1, y1), C = grow(x2, y2);
  ctx.save(); ctx.beginPath(); if (quad) { ctx.moveTo(quad[0][0], quad[0][1]); for (let k = 1; k < quad.length; k++) ctx.lineTo(quad[k][0], quad[k][1]); } else { ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); } ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, d, e, f);
  const sx = Math.max(0, Math.floor(Math.min(s0, s1, s2)) - 1), sy = Math.max(0, Math.floor(Math.min(t0, t1, t2)) - 1), sw = Math.min(img.width, Math.ceil(Math.max(s0, s1, s2)) + 2) - sx, sh = Math.min(img.height, Math.ceil(Math.max(t0, t1, t2)) + 2) - sy;
  if (sw > 0 && sh > 0) ctx.drawImage(img, sx, sy, sw, sh, sx, sy, sw, sh);
  ctx.restore();
}
/* pared en perspectiva sin dientes: cada tira son dos triángulos con su mapeo exacto (filas de la textura continuas entre tiras) */
function vplaneC(T, a, b, y0, y1, o = {}) {
  const flat = Math.abs(a[1] - b[1]) < .5; if (flat) { vplane(T, a, b, y0, y1, o); return; }
  const u0 = o.u0 ?? 0, u1 = o.u1 ?? 1, v0 = o.v0 ?? 0, v1 = o.v1 ?? 1, iw = T.c.width, ih = T.c.height;
  const za = Math.max(CAM.z + 10, a[1]), zb = Math.max(CAM.z + 10, b[1]), n = o.n ?? clamp(Math.ceil(Math.abs(PJ(a[0], 0, za)[0] - PJ(b[0], 0, zb)[0]) / 26), 2, 80);
  if (o.a !== undefined) ctx.globalAlpha = o.a;
  /* tiras del mismo ancho en PANTALLA (no en el mundo): s es la fracción en pantalla y f la del mundo, f = s·za / (zb − s·(zb − za)) */
  const dA = za - CAM.z, dB = zb - CAM.z, fw = s => s * dA / (dB - s * (dB - dA));
  const ov = .3 / n;   // las tiras se solapan un poco: sin costuras
  for (let i = 0; i < n; i++) {
    const f0 = fw(Math.max(0, i / n - ov)), f1 = fw(Math.min(1, (i + 1) / n + ov)), xa = lerp(a[0], b[0], f0), zA = lerp(a[1], b[1], f0), xb = lerp(a[0], b[0], f1), zB = lerp(a[1], b[1], f1);
    if (Math.min(zA, zB) - CAM.z < 8) continue;
    const p0 = PJ(xa, y0, zA), p1 = PJ(xb, y0, zB), p2 = PJ(xa, y1, zA), p3 = PJ(xb, y1, zB);
    if (Math.max(p0[0], p1[0]) < -SW / 2 - 2 || Math.min(p0[0], p1[0]) > SW / 2 + 2) continue;
    const s0 = lerp(u0, u1, f0) * iw, s1 = lerp(u0, u1, f1) * iw, t0 = v0 * ih, t1 = v1 * ih;
    /* primero la tira entera con el mapeo del triángulo de abajo, luego el de arriba encima (su borde diagonal mezcla colores casi iguales) */
    texTri(T.c, s1, t0, s1, t1, s0, t1, p1[0], p1[1], p3[0], p3[1], p2[0], p2[1], [p0, p1, p3, p2]);
    texTri(T.c, s0, t0, s1, t0, s0, t1, p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
  }
  ctx.globalAlpha = 1;
}
/* pared vertical de a a b con huecos rectangulares: holes = [[u0, u1, yTop, yBot]] en cm desde a (u) */
function wallHoles(T, a, b, y0, y1, holes = [], o = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), at = u => [lerp(a[0], b[0], u / L), lerp(a[1], b[1], u / L)], v = y => (y - y0) / (y1 - y0), flat = Math.abs(a[1] - b[1]) < .5;
  const piece = (u0, u1, ya, yb) => { if (u1 - u0 < .5 || yb - ya < .5) return; vplaneC(T, at(u0), at(u1), ya, yb, { u0: u0 / L, u1: u1 / L, v0: v(ya), v1: v(yb), n: o.n }); };
  let u = 0; for (const [h0, h1, ht, hb] of holes.slice().sort((p, q) => p[0] - q[0])) { piece(u, h0, y0, y1); piece(h0, h1, y0, ht); piece(h0, h1, hb, y1); u = h1; }
  piece(u, L, y0, y1);
}
/* jamba (grosor del muro) de un hueco en una pared x = const o z = const */
function holeReveal(kind, c, h0, h1, ht, hb, depth, col) {
  const F = (pts, k) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(shc(col, k)); ctx.fill(P); } };
  if (kind === 'z') { const z = c, z2 = c + depth; F([[h0, ht, z], [h0, ht, z2], [h0, hb, z2], [h0, hb, z]], -.35); F([[h1, ht, z], [h1, ht, z2], [h1, hb, z2], [h1, hb, z]], -.2); F([[h0, ht, z], [h1, ht, z], [h1, ht, z2], [h0, ht, z2]], -.5); }
  else { const x = c, x2 = c + depth; F([[x, ht, h0], [x2, ht, h0], [x2, hb, h0], [x, hb, h0]], -.3); F([[x, ht, h1], [x2, ht, h1], [x2, hb, h1], [x, hb, h1]], -.15); F([[x, ht, h0], [x2, ht, h0], [x2, ht, h1], [x, ht, h1]], -.45); }
}
/* lo que hay detrás de una puerta abierta: un pasillo en penumbra (caja oscura con suelo y pared del fondo) */
function voidBehind(x0, x1, yT, z, depth, col = [30, 26, 30], yB = 0) {
  const F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  F([[x0 - 60, yT - 40, z + depth], [x1 + 60, yT - 40, z + depth], [x1 + 60, yB, z + depth], [x0 - 60, yB, z + depth]], col);
  F([[x0 - 60, yB, z], [x1 + 60, yB, z], [x1 + 60, yB, z + depth], [x0 - 60, yB, z + depth]], shc(col, .08));
}
/* hoja de puerta pintada (cuarterones de nogal, pomo de latón) */
function sprDoorLeaf(w, h, wood = [92, 56, 36], seed = 1) {
  const T = tex(w, h, 1.2), g = T.g, r = mulberry32(seed);
  woodGrain(g, 0, 0, w, h, wood, r, { gap: 2.4, knots: true, nk: 2 });
  const m = w * .14, pw = (w - m * 3) / 2, ph = (h - m * 4) / 3;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = m + i * (pw + m), y = m + j * (ph + m), hh = j === 0 ? ph * .7 : j === 1 ? ph * 1.3 : ph;
    const yy = j === 0 ? y : j === 1 ? y - ph * .3 + m * .0 : y; g.fillStyle = cssc(shc(wood, -.2)); g.fillRect(x, yy, pw, hh); woodGrain(g, x + 3, yy + 3, pw - 6, hh - 6, shc(wood, .05), r, { gap: 1.6 });
    g.fillStyle = 'rgba(255,226,190,.25)'; g.fillRect(x, yy, pw, 1.2); g.fillRect(x, yy, 1.2, hh); g.fillStyle = 'rgba(20,10,6,.5)'; g.fillRect(x, yy + hh - 1.4, pw, 1.4); g.fillRect(x + pw - 1.4, yy, 1.4, hh); }
  g.fillStyle = 'rgb(196,150,70)'; g.beginPath(); g.arc(w - m * .9, h * .52, 3.2, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,100,40)'; g.fillRect(w - m * .9 - 1.6, h * .52 + 6, 3.2, 8);
  wcTex(g, T.c.width, T.c.height, .25, .2);
  return T;
}
/* una puerta en la pared del fondo (z) que gira sobre su bisagra izquierda hacia dentro de la habitación de atrás */
function doorZ(T, x0, x1, yT, z, ang, o = {}) {
  const w = x1 - x0, b = [x0 + Math.cos(ang) * w, z + Math.sin(ang) * w], yB = o.yB ?? 0;
  if (ang > .02) { ctx.save(); clip3([[x0, yT, z], [x1, yT, z], [x1, yB, z], [x0, yB, z]]); voidBehind(x0, x1, yT, z, o.depth ?? 260, o.void, yB); ctx.restore(); ctx.save(); clip3([[x0, yT, z], [x1, yT, z], [x1, yB, z], [x0, yB, z]]); vplane(T, [x0, z + .5], b, yT, yB, { n: 16 }); ctx.restore(); }
  else vplane(T, [x0, z - .5], [x1, z - .5], yT, yB, { n: 1 });
}
/* una puerta en una pared lateral (x = const), abre hacia fuera de la sala */
function doorX(T, x, z0, z1, yT, ang, o = {}) {
  const w = z1 - z0, s = x < 0 ? -1 : 1, b = [x + s * Math.sin(ang) * w, z0 + Math.cos(ang) * w];
  if (ang > .02) { const F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } }; ctx.save(); clip3([[x, yT, z0], [x, yT, z1], [x, 0, z1], [x, 0, z0]]); F([[x + s * 300, yT - 30, z0 - 60], [x + s * 300, yT - 30, z1 + 60], [x + s * 300, 0, z1 + 60], [x + s * 300, 0, z0 - 60]], o.void || [30, 26, 30]); F([[x, 0, z0], [x + s * 300, 0, z0], [x + s * 300, 0, z1], [x, 0, z1]], shc(o.void || [30, 26, 30], .08)); ctx.restore();
    vplaneC(T, [x, z0], b, yT, 0); }
  else vplaneC(T, [x + s * .5, z0], [x + s * .5, z1], yT, 0);
}
/* marco de puerta (moldura) en z o en x */
function doorFrameZ(x0, x1, yT, z, col = [70, 44, 30]) { const F = q => { const P = poly3(q); if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); ctx.strokeStyle = 'rgba(255,220,180,.18)'; ctx.lineWidth = .6; ctx.stroke(P); } };
  F([[x0 - 12, yT - 14, z - 1], [x1 + 12, yT - 14, z - 1], [x1 + 12, yT, z - 1], [x0 - 12, yT, z - 1]]); F([[x0 - 12, yT, z - 1], [x0, yT, z - 1], [x0, 0, z - 1], [x0 - 12, 0, z - 1]]); F([[x1, yT, z - 1], [x1 + 12, yT, z - 1], [x1 + 12, 0, z - 1], [x1, 0, z - 1]]);
  F([[x0 - 18, yT - 22, z - 2], [x1 + 18, yT - 22, z - 2], [x1 + 18, yT - 14, z - 2], [x0 - 18, yT - 14, z - 2]]); }
function doorFrameX(x, z0, z1, yT, col = [70, 44, 30]) { const s = x < 0 ? 1 : -1, F = q => { const P = poly3(q); if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); } };
  F([[x + s, yT - 14, z0 - 12], [x + s, yT - 14, z1 + 12], [x + s, yT, z1 + 12], [x + s, yT, z0 - 12]]); F([[x + s, yT, z0 - 12], [x + s, yT, z0], [x + s, 0, z0], [x + s, 0, z0 - 12]]); F([[x + s, yT, z1], [x + s, yT, z1 + 12], [x + s, 0, z1 + 12], [x + s, 0, z1]]); }
/* el cielo de noche que se ve por una ventana lateral (se pinta una vez; noche de tormenta con luna) */
function sprNightView(w, h, seed = 3, dawn = false) {
  const T = tex(w, h, .8), g = T.g, r = mulberry32(seed);
  const sk = g.createLinearGradient(0, 0, 0, h); if (dawn) { sk.addColorStop(0, 'rgb(120,130,180)'); sk.addColorStop(.6, 'rgb(250,190,170)'); sk.addColorStop(1, 'rgb(255,214,170)'); } else { sk.addColorStop(0, 'rgb(22,26,48)'); sk.addColorStop(.6, 'rgb(46,52,86)'); sk.addColorStop(1, 'rgb(30,30,46)'); } g.fillStyle = sk; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) wcWash(g, ellP(r() * w, h * (.1 + r() * .5), 60 + r() * 120, 12 + r() * 20, 20), dawn ? [255, 220, 210] : [70, 76, 110], .5, { reserve: false, mode: 'source-over', amt: 5, seed: i, edge: false });
  /* árboles desnudos y la tapia del jardín */
  for (let k = 0; k < 5; k++) { const x = r() * w, y0 = h, ht = h * (.4 + r() * .4); g.strokeStyle = dawn ? 'rgb(70,60,70)' : 'rgb(14,14,22)'; g.lineCap = 'round';
    const br = (x1, y1, a, L, wd, d) => { if (d > 6 || L < 6) return; const x2 = x1 + Math.cos(a) * L, y2 = y1 + Math.sin(a) * L; g.lineWidth = wd; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); br(x2, y2, a - .3 - r() * .4, L * .72, wd * .68, d + 1); br(x2, y2, a + .3 + r() * .4, L * .7, wd * .68, d + 1); };
    br(x, y0, -PI / 2 + (r() - .5) * .2, ht * .35, 6, 0); }
  g.fillStyle = dawn ? 'rgb(96,80,84)' : 'rgb(18,18,26)'; g.fillRect(0, h * .86, w, h * .14);
  return T;
}
/* ventana en una pared lateral (x = const): hueco, la noche detrás, parteluces y cortinas de terciopelo */
function sideWindow(x, z0, z1, y0, y1, view, o = {}) {
  const s = x < 0 ? -1 : 1, d = o.depth ?? 36;
  ctx.save(); if (clip3([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]])) vplaneC(view, [x + s * 300, z0 - 120], [x + s * 300, z1 + 120], y0 - 60, y1 + 60); ctx.restore();
  holeReveal('x', x, z0, z1, y0, y1, s * d, o.wall || [150, 130, 116]);
  const P = poly3([[x + s * d, y0, z0], [x + s * d, y0, z1], [x + s * d, y1, z1], [x + s * d, y1, z0]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(120,140,190,.12)'; ctx.fill(P); ctx.restore(); }
  /* parteluces */
  ctx.strokeStyle = 'rgb(40,34,34)'; ctx.lineWidth = Math.max(1, 3.2 * PS((z0 + z1) / 2)); ctx.beginPath();
  for (let k = 1; k < (o.cols ?? 2); k++) { const z = lerp(z0, z1, k / (o.cols ?? 2)), a = PJ(x + s * d * .5, y0, z), b = PJ(x + s * d * .5, y1, z); ctx.moveTo(...a); ctx.lineTo(...b); }
  for (let k = 1; k < (o.rows ?? 3); k++) { const y = lerp(y0, y1, k / (o.rows ?? 3)), a = PJ(x + s * d * .5, y, z0), b = PJ(x + s * d * .5, y, z1); ctx.moveTo(...a); ctx.lineTo(...b); }
  ctx.stroke();
  if (o.broken) { const c = PJ(x + s * d * .5, lerp(y0, y1, .3), lerp(z0, z1, .7)); ctx.strokeStyle = 'rgba(220,230,255,.5)'; ctx.lineWidth = .8; ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * 14 * PS(z1), c[1] + Math.sin(a) * 14 * PS(z1)); } ctx.stroke(); }
}
/* cortina de terciopelo (sprite de pie en el mundo; base en y = 0) */
function sprCurtain(w, h, c = [120, 24, 36], seed = 1) {
  const S = spr([-w / 2, -h - 14, w / 2, 2], 1.1), g = S.g, r = mulberry32(seed), n = Math.round(w / 9);
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / n, ww = w / n + .6, gr = g.createLinearGradient(x, 0, x + ww, 0), k = (r() - .5) * .1; gr.addColorStop(0, cssc(shc(c, -.35 + k))); gr.addColorStop(.45, cssc(shc(c, .12 + k))); gr.addColorStop(1, cssc(shc(c, -.4 + k))); g.fillStyle = gr;
    g.beginPath(); g.moveTo(x, -h); g.lineTo(x + ww, -h); g.lineTo(x + ww + Math.sin(i) * 2, 0); g.lineTo(x + Math.sin(i + 1) * 2, 0); g.fill(); }
  g.fillStyle = cssc(shc(c, -.2)); g.fillRect(-w / 2 - 4, -h - 14, w + 8, 18); for (let x = -w / 2; x < w / 2; x += 12) { g.fillStyle = 'rgb(200,160,70)'; g.beginPath(); g.moveTo(x, -h + 4); g.lineTo(x + 6, -h + 14); g.lineTo(x + 12, -h + 4); g.fill(); }   // galería con flecos dorados
  g.fillStyle = 'rgba(160,150,140,.25)'; g.fillRect(-w / 2, -h, w, h * .3);   // polvo arriba
  wcTex(g, S.c.width, S.c.height, .25, .25);
  return S;
}
/* reloj de pie (caja de nogal; el péndulo y las agujas son vivos) */
function sprClockCase() {
  const S = spr([-32, -236, 32, 2], 1.6), g = S.g, r = mulberry32(17), wood = [88, 54, 34];
  woodGrain(g, -28, -200, 56, 200, wood, r, { gap: 2.2 }); woodGrain(g, -32, -236, 64, 40, shc(wood, .05), r, { gap: 2 });
  g.fillStyle = cssc(shc(wood, -.3)); g.beginPath(); g.moveTo(-34, -236); g.quadraticCurveTo(0, -262, 34, -236); g.fill();   // copete
  g.fillStyle = 'rgb(236,226,200)'; g.beginPath(); g.arc(0, -214, 17, 0, TAU); g.fill(); g.strokeStyle = 'rgb(176,130,60)'; g.lineWidth = 3; g.stroke();
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.fillStyle = 'rgb(40,30,24)'; g.fillRect(Math.sin(a) * 14 - .6, -214 - Math.cos(a) * 14 - .6, 1.2, 1.2); }
  g.fillStyle = 'rgb(20,16,14)'; g.fillRect(-16, -186, 32, 140);   // vidrio del péndulo (oscuro)
  g.strokeStyle = 'rgb(176,130,60)'; g.lineWidth = 2; g.strokeRect(-16, -186, 32, 140); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(-14, -184, 6, 136);
  g.fillStyle = cssc(shc(wood, -.35)); g.fillRect(-30, -8, 60, 8);
  S.face = [0, -214, 15]; S.pend = [0, -182, 116];
  return S;
}
function clockHands(S, x, z, hh, mm, swing) {
  const s = PS(z), p = PJ(x, 0, z), c = [p[0] + S.face[0] * s, p[1] + S.face[1] * s], R = S.face[2] * s;
  ctx.strokeStyle = 'rgb(30,24,20)'; ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(c[0] + Math.sin((hh % 12 + mm / 60) / 12 * TAU) * R * .55, c[1] - Math.cos((hh % 12 + mm / 60) / 12 * TAU) * R * .55); ctx.stroke();
  ctx.lineWidth = Math.max(.8, 1 * s); ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(c[0] + Math.sin(mm / 60 * TAU) * R * .85, c[1] - Math.cos(mm / 60 * TAU) * R * .85); ctx.stroke();
  /* péndulo de latón que oscila detrás del vidrio */
  const [px, py, L] = S.pend, a = Math.sin(swing) * .16, top = [p[0] + px * s, p[1] + py * s], bob = [top[0] + Math.sin(a) * L * s, top[1] + Math.cos(a) * L * s];
  ctx.strokeStyle = 'rgb(150,110,50)'; ctx.lineWidth = Math.max(.8, 1.2 * s); ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(...bob); ctx.stroke(); ctx.fillStyle = 'rgb(200,156,70)'; ctx.beginPath(); ctx.arc(bob[0], bob[1], 7 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,190,.5)'; ctx.beginPath(); ctx.arc(bob[0] - 2 * s, bob[1] - 2 * s, 2.4 * s, 0, TAU); ctx.fill();
}
/* cuadrilátero 3D con textura (A arriba-izq, B arriba-der, C abajo-der, D abajo-izq): rejilla de triángulos con mapeo exacto
   en cada uno (bóvedas, superficies inclinadas). nu × nv según su tamaño en pantalla */
function quad3T(T, A, B, C, D, o = {}) {
  const iw = T.c.width, ih = T.c.height, P = (u, v) => { const top = [lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u)], bot = [lerp(D[0], C[0], u), lerp(D[1], C[1], u), lerp(D[2], C[2], u)]; return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v), lerp(top[2], bot[2], v)]; };
  const nu = o.nu ?? 8, nv = o.nv ?? 8, u0 = o.u0 ?? 0, u1 = o.u1 ?? 1, v0 = o.v0 ?? 0, v1 = o.v1 ?? 1;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = P(i / nu, j / nv), b = P((i + 1) / nu, j / nv), c = P((i + 1) / nu, (j + 1) / nv), d = P(i / nu, (j + 1) / nv);
    if (Math.min(a[2], b[2], c[2], d[2]) - CAM.z < 10) continue;
    const pa = PJ(...a), pb = PJ(...b), pc = PJ(...c), pd = PJ(...d);
    if (Math.max(pa[0], pb[0], pc[0], pd[0]) < -SW / 2 || Math.min(pa[0], pb[0], pc[0], pd[0]) > SW / 2 || Math.max(pa[1], pb[1], pc[1], pd[1]) < -520 || Math.min(pa[1], pb[1], pc[1], pd[1]) > 520) continue;
    const s0 = lerp(u0, u1, i / nu) * iw, s1 = lerp(u0, u1, (i + 1) / nu) * iw, t0 = lerp(v0, v1, j / nv) * ih, t1 = lerp(v0, v1, (j + 1) / nv) * ih;
    texTri(T.c, s1, t0, s1, t1, s0, t1, pb[0], pb[1], pc[0], pc[1], pd[0], pd[1], [pa, pb, pc, pd]);
    texTri(T.c, s0, t0, s1, t0, s0, t1, pa[0], pa[1], pb[0], pb[1], pd[0], pd[1]);
  }
}
/* ---------- espejo de agua: la sala se vuelve a dibujar reflejada en el plano y = yP ----------
   La cámara se refleja (CAM.y → 2·yP − CAM.y) y la imagen se voltea alrededor de su horizonte (ty): así cada punto cae
   donde caería su reflejo con la perspectiva correcta. Solo vale para lo que se dibuja con la transformación del lienzo
   (paredes, suelos, bóvedas, sprites con bill); los personajes pixel se reflejan aparte (pxReflect). */
const MIR = { on: 0 };
const T0base = T0;
T0 = function (g = ctx) { if (MIR.on && g === ctx) g.setTransform(U, 0, 0, -U, W / 2 + SHX, H / 2 + SHY + 2 * CAM.ty * U); else T0base(g); };
function mirrorScene(yP, fn) { const cy = CAM.y, D = DLIST; CAM.y = 2 * yP - cy; MIR.on = 1; T0(); DLIST = []; try { fn(); flush(); } finally { DLIST = D; MIR.on = 0; CAM.y = cy; T0(); } }
