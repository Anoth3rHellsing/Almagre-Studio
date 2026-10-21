/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LOS INTERIORES DE HIELO (al nivel de la mansión de «¡Tiembla, Fermín!»)
   Texturas pintadas una vez:
   · muroHielo: un hotel de hielo de verdad. Bloques grandes y translúcidos con luz dentro (el núcleo más claro y cian),
     burbujas, grietas finas y bisel; juntas de nieve blanca entre bloque y bloque; abajo un zócalo de bloques más oscuros
     y arriba un friso tallado con copos;
   · sueloPulido: hielo oscuro y pulido, en losas grandes con vetas; deja ver el reflejo de la sala (mirrorScene);
   · techoHielo: la bóveda azul con nervios.
   Piezas: pilastras de hielo con capitel, apliques con vela, alfombras de piel blanca, mesitas con cócteles azules.
   ===================================================================== */
function paintMuroHielo(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1), g = T.g, r = mulberry32(o.seed ?? 900), base = o.base ?? [40, 88, 140], zocalo = o.zocalo ?? 90, friso = o.friso ?? 60, bh = o.bh ?? 58;
  g.fillStyle = 'rgb(196,216,236)'; g.fillRect(0, 0, w, h);   // la nieve de las juntas
  for (let y = friso, row = 0; y < h - 1; y += bh, row++) { const low = y > h - zocalo - 4, hh = Math.min(bh, h - y); for (let x = row % 2 ? -50 : 0; x < w; ) { const bw = 90 + r() * 60, c = shc(base, (low ? -.28 : 0) + (r() - .5) * .14), x0 = x + 2.5, y0 = y + 2.5, ww = bw - 5, hb = hh - 5;
      const gr = g.createLinearGradient(x0, y0, x0, y0 + hb); gr.addColorStop(0, cssc(shc(c, .2))); gr.addColorStop(1, cssc(shc(c, -.15))); g.fillStyle = gr; g.fillRect(x0, y0, ww, hb);
      /* la luz de dentro: un núcleo cian que no toca los bordes */
      const cx = x0 + ww * (.3 + r() * .4), cy = y0 + hb * (.3 + r() * .4), rg = g.createRadialGradient(cx, cy, 0, cx, cy, ww * .55); rg.addColorStop(0, `rgba(170,236,255,${low ? .2 : .45})`); rg.addColorStop(1, 'rgba(200,240,255,0)'); g.fillStyle = rg; g.fillRect(x0, y0, ww, hb);
      /* bisel: arriba-izquierda claro, abajo-derecha oscuro */
      g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x0, y0, ww, 2); g.fillRect(x0, y0, 2, hb); g.fillStyle = 'rgba(10,30,60,.35)'; g.fillRect(x0 + 1, y0 + hb - 2, ww - 1, 2); g.fillRect(x0 + ww - 2, y0 + 1, 2, hb - 1);
      for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(255,255,255,${.25 + r() * .45})`; g.beginPath(); g.arc(x0 + 6 + r() * (ww - 12), y0 + 6 + r() * (hb - 12), .7 + r() * 1.5, 0, TAU); g.fill(); }
      if (r() < .35) { g.strokeStyle = 'rgba(235,250,255,.4)'; g.lineWidth = .8; g.beginPath(); let px = x0 + r() * ww, py = y0 + 3; g.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - .5) * 18; py += hb / 4; g.lineTo(px, py); } g.stroke(); }
      x += bw; } }
  /* el friso tallado: una banda de nieve compacta con copos en relieve */
  { const fg = g.createLinearGradient(0, 0, 0, friso); fg.addColorStop(0, 'rgb(190,214,236)'); fg.addColorStop(1, 'rgb(226,240,250)'); g.fillStyle = fg; g.fillRect(0, 0, w, friso);
    for (let x = 40; x < w; x += 120) { const cy = friso * .5, R = friso * .32; g.strokeStyle = 'rgba(120,160,200,.7)'; g.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.beginPath(); g.moveTo(x, cy); g.lineTo(x + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); g.beginPath(); g.moveTo(x + Math.cos(a) * R * .55, cy + Math.sin(a) * R * .55); g.lineTo(x + Math.cos(a + .5) * R * .75, cy + Math.sin(a + .5) * R * .75); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.beginPath(); g.moveTo(x - 1, cy - 1); g.lineTo(x - 1 + Math.cos(a) * R, cy - 1 + Math.sin(a) * R); g.stroke(); }
      g.fillStyle = 'rgba(120,160,200,.5)'; g.fillRect(x + 50, friso * .2, 2, friso * .6); }
    g.fillStyle = 'rgba(90,130,170,.6)'; g.fillRect(0, friso - 4, w, 4); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, friso - 6, w, 2); }
  /* la moldura del zócalo */ g.fillStyle = 'rgba(230,244,252,.95)'; g.fillRect(0, h - zocalo - 6, w, 6); g.fillStyle = 'rgba(40,80,120,.4)'; g.fillRect(0, h - zocalo, w, 2);
  if (o.shade) texShade(T, o.shade[0], o.shade[1]);
  return T;
}
function paintSueloPulido(w, h, seed = 910, o = {}) {
  const T = tex(w, h, o.d ?? .8), g = T.g, r = mulberry32(seed), c = o.c ?? [22, 40, 74], tile = o.tile ?? 160;
  g.fillStyle = cssc(c); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += tile) for (let x = 0; x < w; x += tile) { const k = (r() - .5) * .12; g.fillStyle = cssc(shc(c, k)); g.fillRect(x + 1, y + 1, tile - 2, tile - 2);
    for (let i = 0; i < 2; i++) { g.strokeStyle = `rgba(170,214,240,${.08 + r() * .1})`; g.lineWidth = .8 + r(); g.beginPath(); let px = x + r() * tile, py = y + r() * tile; g.moveTo(px, py); for (let s = 0; s < 5; s++) { px += (r() - .5) * 60; py += (r() - .5) * 60; g.lineTo(px, py); } g.stroke(); } }
  g.strokeStyle = 'rgba(190,226,246,.35)'; g.lineWidth = 1.4; for (let x = 0; x <= w; x += tile) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += tile) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = .6; const x = r() * w, y = r() * h, R = 30 + r() * 120, a = r() * TAU; g.beginPath(); g.ellipse(x, y, R, R * .3, 0, a, a + .5 + r()); g.stroke(); }
  return T;
}
function paintTechoHielo(w, h, seed = 920) {
  const T = tex(w, h, .7), g = T.g, r = mulberry32(seed), gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgb(40,66,104)'); gr.addColorStop(.5, 'rgb(70,104,146)'); gr.addColorStop(1, 'rgb(40,66,104)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 34) for (let x = (y / 34) % 2 ? -40 : 0; x < w; x += 80 + r() * 30) { g.fillStyle = `rgba(160,210,240,${.05 + r() * .08})`; g.fillRect(x + 2, y + 2, 76, 30); }
  g.fillStyle = 'rgba(220,240,252,.25)'; for (let x = 0; x < w; x += w / 6) g.fillRect(x - 6, 0, 12, h);
  return T;
}
/* ---------- piezas ---------- */
/* pilastra de hielo adosada a una pared lateral (x = ±X): fuste con luz dentro, basa y capitel de nieve */
function pilastraHielo(xw, z, ceil, side, o = {}) { const d = o.d ?? 34, w = o.w ?? 44, x0 = side < 0 ? xw : xw - d, x1 = side < 0 ? xw + d : xw;
  box3({ x0, x1, y0: ceil + 50, y1: -40, z0: z - w, z1: z + w }, { front: [120, 176, 214], left: [96, 150, 196], right: [96, 150, 196] });
  const a = PJ(side < 0 ? x1 : x0, ceil + 60, z - w - 1), b = PJ(side < 0 ? x1 : x0, -50, z - w - 1), c2 = PJ(side < 0 ? x1 : x0, -50, z + w), s = PS(z); const g = ctx.createLinearGradient(a[0], 0, c2[0], 0); g.addColorStop(0, 'rgba(220,246,255,0)'); g.addColorStop(.45, 'rgba(220,246,255,.35)'); g.addColorStop(1, 'rgba(220,246,255,0)'); ctx.fillStyle = g; const P = poly3([[side < 0 ? x1 : x0, ceil + 60, z - w], [side < 0 ? x1 : x0, ceil + 60, z + w], [side < 0 ? x1 : x0, -50, z + w], [side < 0 ? x1 : x0, -50, z - w]]); if (P) ctx.fill(P);
  for (const [y0, y1] of [[ceil, ceil + 50], [-40, 0]]) box3({ x0: x0 - (side < 0 ? 0 : 14), x1: x1 + (side < 0 ? 14 : 0), y0, y1, z0: z - w - 12, z1: z + w + 12 }, { front: [226, 240, 250], top: [246, 252, 255], bottom: [170, 200, 226], left: [196, 220, 240], right: [196, 220, 240] }); }
/* aplique: un vaso de hielo con una vela (luz cálida en la pared y en el suelo) */
function apliqueHielo(t, xw, z, y, side, on = 1) { const x = xw - side * 22, p = PJ(x, y, z), s = PS(z);
  ctx.fillStyle = 'rgba(200,236,255,.75)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 6 * s, p[1] + 6 * s); ctx.lineTo(p[0] - 6 * s, p[1] + 6 * s); ctx.fill(); ctx.fillStyle = 'rgb(246,240,226)'; ctx.fillRect(p[0] - 3 * s, p[1] - 10 * s, 6 * s, 10 * s);
  const fl = Math.sin(t * 9 + z) * .15 + Math.sin(t * 23 + z) * .08, f = [p[0], p[1] - 14 * s]; ctx.fillStyle = 'rgb(255,214,130)'; ctx.beginPath(); ctx.ellipse(f[0], f[1], 2.6 * s, (6 + fl * 6) * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); ctx.ellipse(f[0], f[1] + 1.5 * s, 1.2 * s, 3 * s, 0, 0, TAU); ctx.fill();
  LGF(f[0], f[1], 34 * s, '255,210,140', .85 * on); LGT(f[0], f[1], 300 * s * (1 + fl * .2), '255,170,100', .3 * on); }
/* alfombra de piel blanca (contorno orgánico en el suelo) con su sombra */
function alfombraPiel(x, z, rx, rz, seed = 1) { const pts = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU, k = 1 + .12 * Math.sin(a * 4 + seed) + .08 * Math.sin(a * 7 + seed * 2) + (Math.abs(Math.cos(a)) > .92 ? .18 : 0); return [x + Math.cos(a) * rx * k, -.3, z + Math.sin(a) * rz * k]; });
  const P = poly3(pts); if (!P) return; ctx.fillStyle = 'rgba(236,240,246,.97)'; ctx.fill(P); ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(190,200,220,.6)'; ctx.lineWidth = 1; for (let i = 0; i < 40; i++) { const a = hsh(i, seed) * TAU, d = hsh(i, seed + 1), q = PJ(x + Math.cos(a) * rx * d, -.3, z + Math.sin(a) * rz * d), s = PS(z); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 3 * s, q[1] + 2 * s); ctx.stroke(); } ctx.restore(); ctx.strokeStyle = 'rgba(150,170,200,.6)'; ctx.lineWidth = 1.5; ctx.stroke(P); }
/* mesita de hielo con dos cócteles azules */
function mesitaHielo(t, x, z) { box3({ x0: x - 22, x1: x + 22, y0: -50, y1: 0, z0: z - 22, z1: z + 22 }, { front: [150, 200, 232], top: [214, 238, 252], left: [120, 176, 214], right: [120, 176, 214] }); const s = PS(z);
  for (const dx of [-8, 9]) { const p = PJ(x + dx, -50, z), q = PJ(x + dx, -66, z); ctx.fillStyle = 'rgba(80,200,250,.85)'; ctx.beginPath(); ctx.moveTo(q[0] - 5 * s, q[1]); ctx.lineTo(q[0] + 5 * s, q[1]); ctx.lineTo(p[0] + 1 * s, p[1] - 8 * s); ctx.lineTo(p[0] - 1 * s, p[1] - 8 * s); ctx.fill(); ctx.fillStyle = 'rgba(240,250,255,.8)'; ctx.fillRect(p[0] - .8 * s, p[1] - 8 * s, 1.6 * s, 8 * s); ctx.fillStyle = 'rgb(250,120,140)'; ctx.beginPath(); ctx.arc(q[0] + 3 * s, q[1], 2 * s, 0, TAU); ctx.fill(); LGF(q[0], q[1] + 4 * s, 12 * s, '120,220,255', .35); } }
/* el suelo de espejo: mientras está encendido, cada personaje (actor) deja su reflejo debajo */
const SUELO_ESPEJO = { on: 0, t: 0, a: .3 };
{ const actor0 = actor; actor = function (put_, id, f, x, y, z, o = {}) { if (SUELO_ESPEJO.on && ELENCO[id] && o.a !== 0) { const T = SUELO_ESPEJO.t; put_((o.zs ?? z - .3) + .4, () => pxReflect(id, f, x + (o.dx ?? 0), y, z, T, { a: SUELO_ESPEJO.a, amp: .25, flip: o.flip })); } return actor0(put_, id, f, x, y, z, o); }; }
/* ---------- la cámara frigorífica: paneles aislantes escarchados, chapa estriada, estanterías de rejilla ---------- */
function paintPanelFrio(w, h, seed = 930, o = {}) {
  const T = tex(w, h, o.d ?? 1), g = T.g, r = mulberry32(seed), pw = 60, c = o.c ?? [108, 120, 140];
  for (let x = 0; x < w; x += pw) { const gr = g.createLinearGradient(x, 0, x + pw, 0), k = (r() - .5) * .06; gr.addColorStop(0, cssc(shc(c, .1 + k))); gr.addColorStop(.5, cssc(shc(c, k))); gr.addColorStop(1, cssc(shc(c, -.12 + k))); g.fillStyle = gr; g.fillRect(x, 0, pw, h);
    g.fillStyle = 'rgba(40,50,64,.55)'; g.fillRect(x, 0, 1.6, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 1.6, 0, 1, h);
    for (let y = 18; y < h; y += 18) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 3, y, pw - 6, 1); }
    for (const y of [12, h - 12]) for (const dx of [8, pw - 8]) { g.fillStyle = 'rgb(110,120,134)'; g.beginPath(); g.arc(x + dx, y, 1.6, 0, TAU); g.fill(); } }
  /* la escarcha: más espesa abajo y en las juntas, cristales en abanico */
  const fg = g.createLinearGradient(0, 0, 0, h); fg.addColorStop(0, 'rgba(240,248,255,.18)'); fg.addColorStop(.6, 'rgba(240,248,255,.03)'); fg.addColorStop(1, 'rgba(240,248,255,.4)'); g.fillStyle = fg; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(250,252,255,.4)'; g.lineWidth = .8; for (let i = 0; i < w * h / 900; i++) { const x = r() * w, y = h - Math.pow(r(), 2) * h, a = r() * TAU, L = 3 + r() * 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.moveTo(x, y); g.lineTo(x + Math.cos(a + 1) * L * .6, y + Math.sin(a + 1) * L * .6); g.stroke(); }
  for (let i = 0; i < w * h / 300; i++) { g.fillStyle = `rgba(255,255,255,${.2 + r() * .4})`; g.fillRect(r() * w, h - Math.pow(r(), 1.6) * h, 1.2, 1.2); }
  if (o.shade) texShade(T, o.shade[0], o.shade[1]); return T;
}
function paintChapaFrio(w, h, seed = 931) {
  const T = tex(w, h, .9), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(112,120,134)'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 14) for (let x = (y / 14) % 2 ? 7 : 0; x < w; x += 14) { g.save(); g.translate(x, y); g.rotate((y / 14) % 2 ? .6 : -.6); g.fillStyle = 'rgba(200,210,224,.55)'; g.fillRect(-4, -1, 8, 2); g.fillStyle = 'rgba(40,46,60,.45)'; g.fillRect(-4, 1, 8, 1); g.restore(); }
  g.strokeStyle = 'rgba(40,46,60,.6)'; g.lineWidth = 2; for (let x = 0; x < w; x += 240) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, R = 30 + r() * 110, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(236,246,255,.25)'); gr.addColorStop(1, 'rgba(236,246,255,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  return T;
}
/* estantería de rejilla de pie (frente en z, de x0 a x1, fondo d): cuatro patas, baldas de varilla con su escarcha y cajas encima */
function estanteRejilla(x0, x1, z, d, rows, fill) { const col = [176, 186, 198];
  for (const x of [x0, x1]) for (const zz of [z, z + d]) box3({ x0: x - 2.5, x1: x + 2.5, y0: -rows[rows.length - 1] - 30, y1: 0, z0: zz - 2.5, z1: zz + 2.5 }, { front: col, left: shc(col, -.2), right: shc(col, -.2) });
  for (const y of rows) { const P = poly3([[x0, -y, z], [x1, -y, z], [x1, -y, z + d], [x0, -y, z + d]]); if (P) { ctx.fillStyle = 'rgba(150,160,176,.35)'; ctx.fill(P); ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(200,210,224,.8)'; ctx.lineWidth = 1; for (let x = x0; x <= x1; x += 8) { const a = PJ(x, -y, z), b = PJ(x, -y, z + d); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
    box3({ x0, x1, y0: -y - 2, y1: -y + 1, z0: z - 1, z1: z + 1 }, { front: [210, 220, 232] }); }
  if (fill) fill(); }
/* la cortina de tiras de PVC de la puerta: tiras translúcidas que se mecen y se apartan al abrir */
function cortinaTiras(t, x0, x1, top, z, open = 0) { const n = 10, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const xc = x0 + (i + .5) * w, side = xc < (x0 + x1) / 2 ? -1 : 1, push = open * side * (40 + Math.abs(xc - (x0 + x1) / 2) * .5), sw = Math.sin(t * 2 + i * 1.3) * 3, P = poly3([[xc - w * .48, top, z], [xc + w * .48, top, z], [xc + w * .48 + push + sw, -2, z - open * 20], [xc - w * .48 + push + sw, -2, z - open * 20]]);
    if (P) { ctx.fillStyle = 'rgba(200,226,240,.32)'; ctx.fill(P); ctx.strokeStyle = 'rgba(240,250,255,.5)'; ctx.lineWidth = 1; ctx.stroke(P); } } }
/* luz de techo enjaulada con su cono de luz fría */
function luzJaula(t, x, z, ceil, on = 1) { const p = PJ(x, ceil + 18, z), s = PS(z); box3({ x0: x - 26, x1: x + 26, y0: ceil, y1: ceil + 10, z0: z - 14, z1: z + 14 }, { front: [120, 130, 144], bottom: [90, 100, 114] });
  ctx.fillStyle = `rgba(236,246,255,${.6 + .4 * on})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 24 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(70,78,92)'; ctx.lineWidth = Math.max(1, 1.5 * s); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(p[0] + k * 10 * s, p[1] - 7 * s); ctx.lineTo(p[0] + k * 10 * s, p[1] + 7 * s); ctx.stroke(); }
  LGF(p[0], p[1], 40 * s, '230,244,255', .6 * on); LGT(p[0], p[1] + 160 * s, 260 * s, '200,226,255', .12 * on);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const C = poly3([[x - 24, ceil + 20, z], [x + 24, ceil + 20, z], [x + 160, -1, z + 40], [x - 160, -1, z + 40]]); if (C) { const a = PJ(0, ceil, z), b = PJ(0, 0, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(200,226,255,${.1 * on})`); g.addColorStop(1, 'rgba(200,226,255,0)'); ctx.fillStyle = g; ctx.fill(C); } ctx.restore(); }
