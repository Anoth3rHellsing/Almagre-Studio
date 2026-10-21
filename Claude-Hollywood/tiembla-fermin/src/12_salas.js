/* =====================================================================
   ¡TIEMBLA, FERMÍN! · SALAS: el armazón común de todas las habitaciones de la mansión
   Contrato de una sala (coordenadas propias, 1 unidad = 1 cm):
     x de R.x0 a R.x1 · z = 0 es la pared de la FACHADA (sus ventanas dan a la calle) y R.zb la del fondo ·
     y = 0 el suelo, y = -R.h el techo.
   Desde dentro la cámara mira hacia el fondo (la pared de la fachada queda detrás, sin dibujar: es un decorado de
   teatro). Desde fuera, la misma sala se dibuja detrás de la fachada y se recorta a sus ventanas (40_fachada.js):
   así lo que se ve por la ventana es la sala de verdad, con quien esté dentro en ese instante.
   ===================================================================== */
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
