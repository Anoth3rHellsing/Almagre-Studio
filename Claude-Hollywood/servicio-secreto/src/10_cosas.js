/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · UTILERÍA
   La nieve que cae, la escarcha que entra por los bordes, el aliento del Profesor, el bloque de hielo, los personajes helados,
   la barrena y la sonda del cubito, el muñeco de nieve (y el que es Ramiro), la moto de nieve, el termo y su chorro de chocolate,
   la nevera de la Tetera, el paraguas cerrado de Lina, el Trineo Glaciar, los farolillos en hilo, la tarjeta y la foto de 1994.
   ===================================================================== */
const SVX = {};
Object.assign(ALTO, { tempano: 150, cubito: 44, pinguino: 46, linaI: 66, ramiro: 46, lina: 56, rosa: 96, tetera: 67, valeria: 80, tito: 72, pipa: 64, fermin: 60, teo: 96, prospero: 120 });
const SPYW = { spy: true, feet: true, scarf: true };
/* el pico se mueve mientras su diálogo se escribe (DLG con sus tiempos de dlgPrep) */
function hablaPico(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
/* los becarios del balneario, en albornoz blanco con cinturón azul */
ELENCO.becarioA = { ...ELENCO.becario, nombre: 'Becario en albornoz', rol: 'Huésped del Balneario Témpano', pal: { ...ELENCO.becario.pal, C: [244, 244, 240], c: [212, 214, 214], A: [230, 232, 232], R: [120, 170, 220] } };   // Ramiro de invierno: gabardina, fedora, patas y bufanda roja
/* ---------- la nieve que cae (en px, sin estado): tres capas de profundidad; o.wind empuja; o.k densidad ---------- */
function nieve(t, k = 1, o = {}) {
  if (k < .02) return; const n = Math.round(220 * k), sc = H / 1000, wind = o.wind ?? .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) {
    const lay = i % 3, sp = [38, 70, 120][lay] * (o.speed ?? 1), r = [1.2, 2.0, 3.4][lay] * sc * (o.big ?? 1), per = (H + 40 * sc) / (sp * sc);
    const ph = ((t + hsh(i, 1) * per) % per) / per, y = -20 * sc + ph * (H + 40 * sc), x = ((hsh(i, 2) * W + t * wind * sp * sc * 1.4 + Math.sin(t * (.6 + hsh(i, 3)) + i) * 18 * sc - (o.camx ?? 0) * [.2, .5, 1][lay]) % (W + 40) + W + 40) % (W + 40) - 20;
    ctx.fillStyle = `rgba(${o.col || '250,252,255'},${[.45, .7, .9][lay] * (o.a ?? 1)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  ctx.restore(); T0();
}
/* ---------- escarcha que entra por los bordes de la pantalla (cristales pintados una vez) ---------- */
function paintEscarcha() {
  const c = mk(1600, 900), g = c.getContext('2d'), r = mulberry32(611);
  const branch = (x, y, a, L, w, d) => { if (d > 5 || L < 6) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    for (let k = 1; k <= 3; k++) { const u = k / 4, bx = lerp(x, x2, u), by = lerp(y, y2, u); branch(bx, by, a + .9, L * .38, w * .6, d + 1); branch(bx, by, a - .9, L * .38, w * .6, d + 1); } branch(x2, y2, a + (r() - .5) * .5, L * .7, w * .8, d + 1); };
  g.strokeStyle = 'rgba(240,248,255,.5)'; g.lineCap = 'round';
  for (let i = 0; i < 44; i++) { const side = i % 4, u = r(); let x, y, a; if (side === 0) { x = u * 1600; y = 0; a = PI / 2 + (r() - .5); } else if (side === 1) { x = u * 1600; y = 900; a = -PI / 2 + (r() - .5); } else if (side === 2) { x = 0; y = u * 900; a = (r() - .5); } else { x = 1600; y = u * 900; a = PI + (r() - .5); }
    branch(x, y, a, 50 + r() * 90, 1.6, 0); }
  const gr = g.createRadialGradient(800, 450, 300, 800, 450, 900); gr.addColorStop(0, 'rgba(230,244,255,0)'); gr.addColorStop(1, 'rgba(236,246,255,.55)'); g.globalCompositeOperation = 'source-over'; g.fillStyle = gr; g.fillRect(0, 0, 1600, 900);
  SVX.frost = c;
}
function escarcha(k) { if (k < .02 || !SVX.frost) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(k); ctx.drawImage(SVX.frost, 0, 0, W, H); ctx.restore(); T0(); }
/* ---------- personajes helados (azul hielo con brillos) y el bloque de hielo ---------- */
const HELADO_CACHE = new Map();
function heladoCanvas(id, f = {}) {
  const key = id + JSON.stringify(f); let c = HELADO_CACHE.get(key); if (c) return c;
  const src = elencoCanvas(id, f), w = src.width, h = src.height; c = mk(w, h); const g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4; if (!d[k + 3]) continue; const l = d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11, v = 70 + l * .72; d[k] = v * .74; d[k + 1] = v * .9; d[k + 2] = Math.min(255, v * 1.12 + 20); if ((x * 5 + y * 3) % 13 === 0) { d[k] = d[k + 1] = 240; d[k + 2] = 255; } }
  g.putImageData(im, 0, 0); c.foot = src.foot; HELADO_CACHE.set(key, c); return c;
}
function heladoDraw(id, f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const c = heladoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, o); }
/* un personaje que se va helando (u 0…1): primero el sprite normal, encima el helado con alfa u */
function congelaDraw(id, f, x, y, z, u, o = {}) { if (u < 1) pxDraw(id, f, x, y, z, o); if (u > 0) heladoDraw(id, f, x, y, z, { ...o, a: (o.a ?? 1) * clamp(u) }); }
/* el bloque de hielo: el personaje helado dentro, la caja translúcida, aristas brillantes; o.melt 0…1 (gotea, se raja, se encoge) */
function bloqueHielo(t, id, f, x, y, z, o = {}) {
  const m = clamp(o.melt ?? 0), w = (o.w ?? 70) * (1 - m * .25), hgt = (o.h ?? 90) * (1 - m * .35), d = 50 * (1 - m * .25), sh = (o.shake ?? 0) * Math.sin(t * 50) * 2;
  heladoDraw(id, f, x + sh, y, z, { flip: o.flip, k: o.k });
  const B = { x0: x - w / 2 + sh, x1: x + w / 2 + sh, y0: -y - hgt, y1: -y, z0: z - d / 2, z1: z + d / 2 };
  ctx.save(); ctx.globalAlpha = .55; box3(B, { front: [170, 214, 240], top: [214, 238, 252], left: [140, 190, 226], right: [140, 190, 226] }); ctx.restore();
  const a = PJ(B.x0, B.y0, B.z0), b = PJ(B.x1, B.y1, B.z0), s = PS(z); ctx.strokeStyle = 'rgba(250,254,255,.9)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(a[0] + 6 * s, a[1] + 4 * s); ctx.lineTo(a[0] + 16 * s, a[1] + 4 * s); ctx.lineTo(a[0] + 6 * s, a[1] + 40 * s); ctx.closePath(); ctx.fill();
  if (m > .15) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); const cx = (a[0] + b[0]) / 2; ctx.moveTo(cx, a[1]); ctx.lineTo(cx - 6 * s, a[1] + (b[1] - a[1]) * .3); ctx.lineTo(cx + 4 * s, a[1] + (b[1] - a[1]) * .55 * Math.min(1, m * 2)); ctx.stroke(); }
  if (m > .02) for (let i = 0; i < 5; i++) { const u = ((t * (1.2 + i * .2) + i * .37) % 1), px = lerp(a[0], b[0], .15 + i * .17), py = b[1] - 4 * s + u * 30 * s; ctx.fillStyle = `rgba(200,236,255,${.8 * (1 - u)})`; ctx.beginPath(); ctx.ellipse(px, py, 1.6 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
  if (m > .05) { const P = poly3([[x - w * .7, -.4, z - d], [x + w * .7, -.4, z - d], [x + w * .8, -.4, z + d * .6], [x - w * .8, -.4, z + d * .6]]); if (P) { ctx.fillStyle = `rgba(150,200,236,${.35 * m})`; ctx.fill(P); } }
}
/* ---------- el aliento de escarcha (en pantalla, de A a B en px): cono de copos y niebla ---------- */
function aliento(t, A, B, k = 1, o = {}) {
  if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, sc = H / 1000, wid = (o.w ?? 1) * 90 * sc;
  const g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]); g.addColorStop(0, `rgba(220,240,255,${.55 * k})`); g.addColorStop(1, `rgba(220,240,255,${.12 * k})`); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(A[0] - uy * 10 * sc, A[1] + ux * 10 * sc); ctx.lineTo(B[0] - uy * wid, B[1] + ux * wid); ctx.lineTo(B[0] + uy * wid, B[1] - ux * wid); ctx.lineTo(A[0] + uy * 10 * sc, A[1] - ux * 10 * sc); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 70; i++) { const u = ((t * (1.6 + hsh(i, 1)) + hsh(i, 2)) % 1), off = (hsh(i, 3) - .5) * 2 * wid * u, x = A[0] + dx * u - uy * off, y = A[1] + dy * u + ux * off, r = (1 + hsh(i, 4) * 3) * sc * (.5 + u);
    ctx.fillStyle = `rgba(250,254,255,${k * (1 - u * .6)})`; if (i % 3) { ctx.fillRect(x - r, y - r * .2, r * 2, r * .4); ctx.fillRect(x - r * .2, y - r, r * .4, r * 2); } else { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0();
}
/* ---------- la barrena de hielo del cubito y la sonda con su pantallita ---------- */
function barrena(t, x, y, z, spin = 0, depth = 0) { const p = PJ(x, -y, z), s = PS(z), q = PJ(x, -y - 70 + depth, z); ctx.strokeStyle = 'rgb(120,126,136)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1] + depth * s); ctx.stroke();
  const a = spin * t * 14; ctx.strokeStyle = 'rgb(60,62,70)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(q[0] - Math.cos(a) * 20 * s, q[1]); ctx.lineTo(q[0] + Math.cos(a) * 20 * s, q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(220,60,60)'; for (const sg of [-1, 1]) { ctx.fillRect(q[0] + sg * Math.cos(a) * 20 * s - 3 * s, q[1] - 3 * s, 6 * s, 6 * s); }
  if (spin) for (let i = 0; i < 8; i++) { const u = ((t * 3 + i / 8) % 1), b = (hsh(i, 2) - .5) * 2; ctx.fillStyle = `rgba(240,250,255,${1 - u})`; ctx.fillRect(p[0] + b * 30 * s * u, p[1] - 20 * s * Math.sin(u * PI), 2.4 * s, 2.4 * s); } }
function sonda(t, x, z, temp, o = {}) { const p = PJ(x, 0, z), s = PS(z), top = PJ(x, -46, z); ctx.strokeStyle = 'rgb(170,176,186)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(40,46,60)'; ctx.fillRect(top[0] - 13 * s, top[1] - 12 * s, 26 * s, 12 * s); ctx.fillStyle = temp <= 0 ? (Math.floor(t * 4) % 2 ? 'rgb(120,210,255)' : 'rgb(60,120,200)') : 'rgb(140,255,180)';
  ctx.font = `700 ${Math.max(3, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText((temp > 0 ? '+' : '') + Math.round(temp) + ' °C', top[0], top[1] - 6 * s); if (o.glow !== false) LGF(top[0], top[1] - 6 * s, 30 * s, '140,220,255', .4);
  const h = PJ(x, -.5, z); ctx.fillStyle = 'rgba(30,50,70,.7)'; ctx.beginPath(); ctx.ellipse(h[0], h[1], 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
/* las grietas del hielo que corren desde un punto (u 0…1) */
function grietas(x, z, u, n = 5, L = 300, seed = 1) { if (u <= 0) return; ctx.strokeStyle = 'rgba(250,254,255,.9)'; for (let i = 0; i < n; i++) { let px = x, pz = z, a = hsh(i, seed) * TAU; const seg = 6, len = L * u * (.6 + hsh(i, seed + 1) * .6) / seg; ctx.beginPath(); let p = PJ(px, -.6, pz); ctx.moveTo(p[0], p[1]);
  for (let k = 0; k < seg; k++) { a += (hsh(i * 9 + k, seed + 2) - .5) * .9; px += Math.cos(a) * len; pz += Math.sin(a) * len * .7; p = PJ(px, -.6, pz); ctx.lineTo(p[0], p[1]); } ctx.lineWidth = Math.max(1, 1.4 * PS(z)); ctx.stroke(); } }
/* ---------- el muñeco de nieve: o.k escala, o.build 0…1 (se va haciendo), o.burst (segundos desde que Ramiro sale de dentro), o.hat, o.scarf, o.nose ---------- */
function munecoNieve(t, x, z, o = {}) {
  const k = o.k ?? 1, s = PS(z) * k, bu = o.burst ?? -1, bd = clamp(o.build ?? 1), sh = (o.shake ?? 0) * Math.sin(t * 30) * 2;
  if (bu > 0) { for (let i = 0; i < 16; i++) { const a = -PI * hsh(i, 4), v = 80 + hsh(i, 5) * 160, u = Math.min(bu, 1.2), px = x + Math.cos(a) * v * u * (i % 2 ? 1 : -1), py = Math.max(0, 60 + Math.sin(-a) * v * u - 300 * u * u), p = PJ(px, -py, z + (hsh(i, 6) - .5) * 60), r = (6 + hsh(i, 7) * 10) * PS(z);
    ctx.fillStyle = 'rgb(246,250,255)'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(170,200,226,.6)'; ctx.beginPath(); ctx.arc(p[0] + r * .2, p[1] + r * .3, r * .6, 0, TAU); ctx.fill(); } return; }
  const balls = [[0, 28, 30], [0, 76, 22], [0, 112, 16]], nb = bd < .34 ? 1 : bd < .67 ? 2 : 3;
  for (let i = 0; i < nb; i++) { const [dx, cy, r] = balls[i], p = PJ(x + dx + sh, -cy * k, z), gr = ctx.createRadialGradient(p[0] - r * .35 * s, p[1] - r * .4 * s, r * .1 * s, p[0], p[1], r * s); gr.addColorStop(0, 'rgb(255,255,255)'); gr.addColorStop(1, 'rgb(186,206,228)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p[0], p[1], r * s, 0, TAU); ctx.fill(); }
  if (nb < 3) return;
  const hd = PJ(x + sh, -112 * k, z); ctx.fillStyle = 'rgb(30,30,36)'; for (const dx of [-5, 5]) { ctx.beginPath(); ctx.arc(hd[0] + dx * s, hd[1] - 4 * s, 2.2 * s, 0, TAU); ctx.fill(); } for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(hd[0] + (i - 2) * 3.4 * s, hd[1] + 6 * s + Math.abs(i - 2) * -1.2 * s, 1.3 * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 3; i++) { const b = PJ(x + sh, -(76 - 10 + i * 10) * k, z); ctx.beginPath(); ctx.arc(b[0], b[1], 2 * s, 0, TAU); ctx.fill(); }
  if (o.nose !== false) { ctx.fillStyle = 'rgb(240,130,40)'; ctx.beginPath(); ctx.moveTo(hd[0] + 1 * s, hd[1] - 1 * s); ctx.lineTo(hd[0] + 18 * s, hd[1] + 1 * s); ctx.lineTo(hd[0] + 1 * s, hd[1] + 3 * s); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgb(90,64,44)'; ctx.lineWidth = Math.max(1, 2 * s); for (const sg of [-1, 1]) { const a = PJ(x + sh + sg * 18 * k, -84 * k, z), b = PJ(x + sh + sg * 46 * k, -104 * k, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0] + sg * 6 * s, b[1] - 8 * s); ctx.moveTo(lerp(a[0], b[0], .6), lerp(a[1], b[1], .6)); ctx.lineTo(lerp(a[0], b[0], .6) + sg * 2 * s, lerp(a[1], b[1], .6) - 10 * s); ctx.stroke(); }
  if (o.scarf !== false) { const n = PJ(x + sh, -96 * k, z); ctx.fillStyle = o.scarfCol || 'rgb(60,120,200)'; ctx.fillRect(n[0] - 16 * s, n[1] - 3 * s, 32 * s, 6 * s); ctx.fillRect(n[0] + 6 * s, n[1], 6 * s, 18 * s); }
  if (o.hat) { ctx.fillStyle = 'rgb(36,34,40)'; ctx.fillRect(hd[0] - 16 * s, hd[1] - 16 * s, 32 * s, 4 * s); ctx.fillRect(hd[0] - 10 * s, hd[1] - 34 * s, 20 * s, 18 * s); }
}
/* ---------- la moto de nieve de los cubitos (o.flip mira a la izquierda; o.riders [[id, f]]; o.lights) ---------- */
function motoNieve(t, x, y, z, o = {}) {
  const s = PS(z), d = o.flip ? -1 : 1, P = (dx, dy) => PJ(x + dx * d, -y - dy, z), bob = Math.sin(t * 22) * 1.2, rid = o.riders || [];
  ctx.strokeStyle = 'rgb(40,44,56)'; ctx.lineWidth = Math.max(1, 3 * s); const a = P(-60, 4), b = P(56, 4), c = P(74, 16); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.quadraticCurveTo(c[0], b[1], c[0], c[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(40,42,52)'; ctx.beginPath(); const t0 = P(-62, 8), t1 = P(-10, 8), t2 = P(-10, 26), t3 = P(-66, 26); ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.lineTo(t2[0], t2[1]); ctx.lineTo(t3[0], t3[1]); ctx.fill();
  for (let i = 0; i < 6; i++) { const u = ((i / 6 + t * 3) % 1), q = P(-62 + u * 52, 8); ctx.fillStyle = 'rgb(90,94,110)'; ctx.fillRect(q[0] - 2 * s, q[1] - 3 * s, 4 * s, 3 * s); }
  ctx.fillStyle = o.col || 'rgb(70,130,200)'; ctx.beginPath(); const pts = [[-70, 22 + bob], [40, 22 + bob], [70, 30 + bob], [60, 46 + bob], [10, 54 + bob], [-40, 50 + bob], [-72, 40 + bob]].map(([u, v]) => P(u, v)); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(236,240,246)'; const st = [[-30, 50 + bob], [10, 52 + bob], [8, 46 + bob], [-30, 44 + bob]].map(([u, v]) => P(u, v)); ctx.beginPath(); ctx.moveTo(st[0][0], st[0][1]); for (const q of st) ctx.lineTo(q[0], q[1]); ctx.fill();
  ctx.fillStyle = 'rgba(190,226,250,.7)'; const ws = [[34, 52 + bob], [46, 76 + bob], [56, 74 + bob], [52, 48 + bob]].map(([u, v]) => P(u, v)); ctx.beginPath(); ctx.moveTo(ws[0][0], ws[0][1]); for (const q of ws) ctx.lineTo(q[0], q[1]); ctx.fill();
  const hl = P(68, 34 + bob); ctx.fillStyle = 'rgb(255,250,214)'; ctx.beginPath(); ctx.arc(hl[0], hl[1], 4 * s, 0, TAU); ctx.fill(); if (o.lights) { LGT(hl[0], hl[1], 160 * s, '255,240,200', .5); LGF(hl[0], hl[1], 16 * s, '255,250,220', .6); }
  rid.forEach(([id, f], i) => pxDraw(id, f, x + d * (-20 - i * 34), y + 44 + bob, z - 1 - i * .1, { flip: !!o.flip }));
  if (o.spray) for (let i = 0; i < 12; i++) { const u = ((t * 2.4 + i / 12) % 1), q = P(-70 - u * 90, 6 + Math.sin(u * PI) * 40 * hsh(i, 3)); ctx.fillStyle = `rgba(246,250,255,${.8 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (3 + u * 8) * s, 0, TAU); ctx.fill(); }
}
/* ---------- el termo de la Tetera y el chorro de chocolate caliente ---------- */
function termo(x, y, z, k = 1, o = {}) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.fillStyle = 'rgb(200,60,64)'; ctx.beginPath(); ctx.roundRect(-6 * s, -26 * s, 12 * s, 26 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(220,224,230)'; ctx.fillRect(-6 * s, -30 * s, 12 * s, 5 * s); ctx.fillRect(-6 * s, -12 * s, 12 * s, 2 * s);
  ctx.fillStyle = 'rgb(250,240,220)'; ctx.font = `700 ${Math.max(3, 3 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('90°', 0, -18 * s); ctx.restore(); }
function chorroChoco(t, A, B, k = 1) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sc = H / 1000; ctx.strokeStyle = `rgba(110,60,34,${k})`; ctx.lineWidth = 8 * sc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo((A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 60 * sc, B[0], B[1]); ctx.stroke();
  for (let i = 0; i < 10; i++) { const u = ((t * 1.3 + i / 10) % 1), x = lerp(A[0], B[0], hsh(i, 2)), y = lerp(A[1], B[1], hsh(i, 2)) - 40 * sc - u * 80 * sc; ctx.fillStyle = `rgba(250,250,252,${.4 * k * (1 - u)})`; ctx.beginPath(); ctx.arc(x + Math.sin(u * 6 + i) * 10 * sc, y, (6 + u * 14) * sc, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* ---------- el paraguas rosa cerrado (con mango en J): o.rot, o.k; el mango arriba ---------- */
function paraguasC(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = 'rgb(246,120,170)'; ctx.beginPath(); ctx.moveTo(-5 * s, -10 * s); ctx.lineTo(5 * s, -10 * s); ctx.lineTo(1 * s, -62 * s); ctx.lineTo(-1 * s, -62 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(200,80,130)'; ctx.fillRect(-1 * s, -60 * s, 2 * s, 50 * s);
  ctx.strokeStyle = 'rgb(60,50,56)'; ctx.lineWidth = Math.max(1, 1.8 * s); ctx.beginPath(); ctx.moveTo(0, -10 * s); ctx.lineTo(0, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -62 * s); ctx.lineTo(0, -68 * s); ctx.stroke();
  ctx.strokeStyle = 'rgb(120,70,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 6 * s); ctx.arc(-6 * s, 6 * s, 6 * s, 0, PI); ctx.stroke(); ctx.restore(); }
/* el paraguas abierto que calza una puerta (de canto, en la rendija) */
function paraguasCalza(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(246,120,170)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 40 * s); ctx.quadraticCurveTo(p[0] + 30 * s, p[1] - 30 * s, p[0] + 34 * s, p[1]); ctx.lineTo(p[0] - 34 * s, p[1]); ctx.quadraticCurveTo(p[0] - 30 * s, p[1] - 30 * s, p[0], p[1] - 40 * s); ctx.fill();
  ctx.fillStyle = 'rgb(200,80,130)'; for (const dx of [-17, 0, 17]) { ctx.beginPath(); ctx.moveTo(p[0], p[1] - 40 * s); ctx.lineTo(p[0] + dx * s - 2 * s, p[1]); ctx.lineTo(p[0] + dx * s + 2 * s, p[1]); ctx.fill(); } }
/* ---------- la nevera del laboratorio de la Tetera: o.open 0…1, o.beep (parpadeo del piloto y el cartel PUERTA ABIERTA) ---------- */
function neveraLab(t, x, z, o = {}) { const s = PS(z), op = clamp(o.open ?? 0), W2 = 36, H2 = 110;
  box3({ x0: x - W2, x1: x + W2, y0: -H2, y1: 0, z0: z - 30, z1: z + 30 }, { front: [236, 238, 232], top: [246, 248, 244], left: [200, 204, 200], right: [200, 204, 200] });
  if (op > .02) { const a = PJ(x - W2 + 3, -H2 + 3, z - 31), b = PJ(x + W2 - 3, -3, z - 31); ctx.fillStyle = 'rgb(214,236,250)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(160,180,196)'; for (const yy of [-80, -50, -24]) { const q = PJ(x - W2 + 3, yy, z - 31); ctx.fillRect(a[0], q[1], b[0] - a[0], 1.5 * s); }
    for (const [dx, yy, c] of [[-18, -84, 'rgb(250,200,90)'], [6, -84, 'rgb(120,200,140)'], [-10, -54, 'rgb(240,120,120)'], [14, -28, 'rgb(250,250,246)']]) { const q = PJ(x + dx, yy, z - 32); ctx.fillStyle = c; ctx.fillRect(q[0] - 5 * s, q[1] - 12 * s, 10 * s, 12 * s); }
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 160 * s, '220,240,255', .45 * op);
    const hx = x - W2, dw = lerp(W2 * 2, 8, op), da = PJ(hx, -H2, z - 31), db = PJ(hx - dw * .6, -H2 + 4, z - 31 - dw * .8), dc = PJ(hx - dw * .6, -4, z - 31 - dw * .8), dd = PJ(hx, 0, z - 31); ctx.fillStyle = 'rgb(226,228,222)'; ctx.beginPath(); ctx.moveTo(da[0], da[1]); ctx.lineTo(db[0], db[1]); ctx.lineTo(dc[0], dc[1]); ctx.lineTo(dd[0], dd[1]); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 6; i++) { const u = ((t * .6 + i / 6) % 1), q = PJ(x + (hsh(i, 2) - .5) * 50, -20 - u * 10, z - 40 - u * 60); ctx.fillStyle = `rgba(236,246,255,${.45 * (1 - u) * op})`; ctx.beginPath(); ctx.arc(q[0], q[1], (6 + u * 16) * s, 0, TAU); ctx.fill(); } }
  else { const h = PJ(x + W2 - 8, -70, z - 31); ctx.fillStyle = 'rgb(170,174,180)'; ctx.fillRect(h[0] - 1.5 * s, h[1], 3 * s, 30 * s); }
  const led = PJ(x + W2 - 10, -H2 + 8, z - 31); ctx.fillStyle = o.beep && Math.floor(t * 4) % 2 ? 'rgb(255,60,60)' : 'rgb(90,200,120)'; ctx.beginPath(); ctx.arc(led[0], led[1], 2.4 * s, 0, TAU); ctx.fill(); if (o.beep) LGF(led[0], led[1], 14 * s, '255,60,60', .6 * (Math.floor(t * 4) % 2));
  if (o.beep && Math.floor(t * 4) % 2) { const q = PJ(x, -H2 - 26, z - 31); ctx.fillStyle = 'rgb(255,70,70)'; ctx.font = `700 ${Math.max(3, 10 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PUERTA ABIERTA', q[0], q[1]); } }
/* ---------- la bufanda de escalada (se estira de A a B en pantalla, en px) ---------- */
function bufandaCuerda(A, B, k = 1, t = 0) { if (k < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = 24, sc = H / 1000; for (let i = 0; i < n; i++) { const u0 = i / n * k, u1 = (i + 1) / n * k, sag = Math.sin(u0 * PI) * 30 * sc + Math.sin(t * 6 + i) * 2 * sc;
  ctx.strokeStyle = i % 2 ? 'rgb(206,46,54)' : 'rgb(246,236,230)'; ctx.lineWidth = 7 * sc; ctx.beginPath(); ctx.moveTo(lerp(A[0], B[0], u0), lerp(A[1], B[1], u0) + sag); ctx.lineTo(lerp(A[0], B[0], u1), lerp(A[1], B[1], u1) + Math.sin(u1 * PI) * 30 * sc); ctx.stroke(); } ctx.restore(); T0(); }
/* ---------- farolillos en un hilo entre dos postes: o.on 0…1, o.cold 0…1 (helados: azules y apagados) ---------- */
function farolillosHilo(t, A, B, y, n, o = {}) { const on = o.on ?? 1, cold = clamp(o.cold ?? 0), pts = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24, x = lerp(A[0], B[0], u), z = lerp(A[1], B[1], u), sag = Math.sin(u * PI) * (o.sag ?? 60); pts.push(PJ(x, y + sag, z)); }
  ctx.strokeStyle = 'rgba(40,36,40,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 1; i < n; i++) { const u = i / n, x = lerp(A[0], B[0], u), z = lerp(A[1], B[1], u), sag = Math.sin(u * PI) * (o.sag ?? 60), p = PJ(x, y + sag + 18, z), s = PS(z), sw = Math.sin(t * 1.6 + i) * 2 * s, col = mixc(FAROL_COL[i % 6], [170, 200, 230], cold), lit = on * (1 - cold);
    ctx.fillStyle = cssc(lit > .3 ? shc(col, .25) : shc(col, -.2)); ctx.beginPath(); ctx.ellipse(p[0] + sw, p[1], 9 * s, 11 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(40,36,40,.8)'; ctx.fillRect(p[0] + sw - 4 * s, p[1] - 13 * s, 8 * s, 3 * s);
    if (cold > .3) { ctx.fillStyle = `rgba(240,250,255,${cold})`; ctx.fillRect(p[0] + sw - 9 * s, p[1] - 11 * s, 18 * s, 3 * s); }
    if (lit > .02) { LGT(p[0], p[1], 90 * s, `${col[0]},${col[1]},${col[2]}`, .4 * lit); LGF(p[0], p[1], 16 * s, '255,236,190', .55 * lit); } } }
/* ---------- el Trineo Glaciar del Profesor: patines curvos, plataforma de hielo, el cañón de nieve con su hélice ----------
   o.blast 0…1 (sopla), o.melt 0…1 (el chocolate le derrite la boca: vapor y goteo), o.lights, o.rider (función que dibuja a Témpano encima) */
function trineoGlaciar(t, x, z, o = {}) {
  const s = PS(z), P = (dx, dy, dz = 0) => PJ(x + dx, -dy, z + dz), bl = clamp(o.blast ?? 0), ml = clamp(o.melt ?? 0);
  ctx.strokeStyle = 'rgb(150,170,190)'; ctx.lineWidth = Math.max(1, 6 * s); for (const dz of [-60, 60]) { const a = P(-220, 8, dz), b = P(200, 8, dz), c = P(250, 50, dz); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.quadraticCurveTo(c[0] + 10 * s, b[1], c[0], c[1]); ctx.stroke(); for (const u of [-150, -40, 70, 170]) { const q = P(u, 8, dz), r = P(u, 40, dz); ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); ctx.lineWidth = Math.max(1, 6 * s); } }
  box3({ x0: x - 230, x1: x + 210, y0: -64, y1: -40, z0: z - 80, z1: z + 80 }, { front: [170, 210, 236], top: [214, 236, 250], left: [140, 180, 214], right: [140, 180, 214] });
  { const a = P(-230, 52, -81), b = P(210, 52, -81); ctx.fillStyle = 'rgb(60,90,130)'; ctx.font = `${Math.max(4, 14 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TRINEO GLACIAR · −18 °C', (a[0] + b[0]) / 2, a[1]); }
  /* el cañón: un tambor con rejilla y una boca que apunta adelante */
  box3({ x0: x + 40, x1: x + 190, y0: -180, y1: -64, z0: z - 56, z1: z + 56 }, { front: [226, 232, 238], top: [240, 244, 248], left: [190, 200, 212], right: [190, 200, 212] });
  const mz = P(260, 122, -57), r0 = 40 * s; ctx.fillStyle = ml > .3 ? 'rgb(150,120,100)' : 'rgb(80,96,120)'; ctx.beginPath(); ctx.moveTo(P(190, 170, -57)[0], P(190, 170, -57)[1]); ctx.lineTo(mz[0], mz[1] - r0); ctx.lineTo(mz[0], mz[1] + r0); ctx.lineTo(P(190, 74, -57)[0], P(190, 74, -57)[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(30,40,56)'; ctx.beginPath(); ctx.ellipse(mz[0], mz[1], 10 * s, r0, 0, 0, TAU); ctx.fill();
  const hc = P(115, 122, -57), rot = t * (2 + bl * 30); ctx.strokeStyle = 'rgb(90,100,120)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(hc[0], hc[1], 44 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 4; k++) { const a = rot + k * PI / 2; ctx.fillStyle = 'rgb(120,134,156)'; ctx.beginPath(); ctx.ellipse(hc[0] + Math.cos(a) * 22 * s, hc[1] + Math.sin(a) * 22 * s, 20 * s, 7 * s, a, 0, TAU); ctx.fill(); }
  for (let k = -3; k <= 3; k++) { ctx.strokeStyle = 'rgba(60,70,90,.6)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(hc[0] - 44 * s, hc[1] + k * 12 * s); ctx.lineTo(hc[0] + 44 * s, hc[1] + k * 12 * s); ctx.stroke(); }
  if (o.lights) for (const dz of [-50, 50]) { const h = P(212, 52, dz); ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); ctx.arc(h[0], h[1], 6 * s, 0, TAU); ctx.fill(); LGT(h[0], h[1], 260 * s, '220,240,255', .5); LGF(h[0], h[1], 24 * s, '255,255,240', .7); }
  if (ml > .02) { steamPuffs(t, toPx(mz)[0], toPx(mz)[1], 40 * s * U, ml, { n: 14, col: '240,236,230' }); for (let i = 0; i < 4; i++) { const u = ((t * 1.5 + i / 4) % 1), q = [mz[0] - 6 * s + i * 4 * s, mz[1] + r0 + u * 30 * s]; ctx.fillStyle = `rgba(120,80,50,${ml * (1 - u)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], 2 * s, 3 * s, 0, 0, TAU); ctx.fill(); } }
  if (o.rider) o.rider(P(-110, 64, 0));
  return { muzzle: mz };
}
/* ---------- inserto: la tarjeta escarchada del balneario ---------- */
function tarjetaTempano(t, t0, t1) {
  insFondo([20, 30, 44]); const k = insK(), u = t - t0, w = 820 * k, h = 470 * k, rot = -.03; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, 'rgb(236,246,255)'); g.addColorStop(1, 'rgb(196,222,244)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgb(90,140,190)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-w / 2 + 18 * k, -h / 2 + 18 * k, w - 36 * k, h - 36 * k);
  /* un copo grande como escudo */ ctx.strokeStyle = 'rgb(70,120,180)'; ctx.lineWidth = 4 * k; for (let i = 0; i < 6; i++) { const a = i * PI / 3; ctx.beginPath(); ctx.moveTo(0, -120 * k); ctx.lineTo(Math.cos(a) * 46 * k, -120 * k + Math.sin(a) * 46 * k); ctx.stroke(); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(40,80,130)'; ctx.font = `${74 * k}px "Bebas Neue", sans-serif`; ctx.fillText('BALNEARIO TÉMPANO', 0, -10 * k);
  ctx.font = `600 ${30 * k}px "Josefin Sans", sans-serif`; ctx.fillText('Pico Nevado · Descanso a −18 °C', 0, 52 * k); ctx.font = `italic 600 ${26 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(90,130,170)'; ctx.fillText('«Aquí nada se derrite. Nada cambia.»', 0, 104 * k);
  ctx.restore(); T0(); escarcha(.5 + .3 * clamp(u / 3)); fadeTo('#000', 1 - seg(t, t0, t0 + .25)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
/* ---------- inserto: la foto de 1994 en el hielo (Témpano nuevo, con lazo, y la tarta) ---------- */
function fotoTempano(t, t0, t1, o = {}) {
  insFondo([16, 26, 40]); const k = insK(), u = t - t0, w = 760 * k, h = 560 * k, rot = .025, cell = Math.max(2, Math.round(5 * k)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(246,242,232)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(232,206,160)'; ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 30 * k, w - 60 * k, h - 140 * k);
  /* la cafetería de 1994: azulejos, una guirnalda, el personal y Témpano brillante con lazo rojo */
  ctx.fillStyle = 'rgb(214,186,140)'; for (let x = -w / 2 + 30 * k; x < w / 2 - 30 * k; x += 34 * k) for (let y = -h / 2 + 30 * k; y < h / 2 - 110 * k; y += 34 * k) if (((x + y) / (34 * k) | 0) % 2) ctx.fillRect(x, y, 32 * k, 32 * k);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = cssc(FAROL_COL[i % 6]); ctx.beginPath(); ctx.moveTo(-w / 2 + 60 * k + i * 76 * k, -h / 2 + 46 * k); ctx.lineTo(-w / 2 + 96 * k + i * 76 * k, -h / 2 + 46 * k); ctx.lineTo(-w / 2 + 78 * k + i * 76 * k, -h / 2 + 80 * k); ctx.fill(); }
  ctx.imageSmoothingEnabled = false; const tp = elencoCanvas('tempano', { happy: true }), by = h / 2 - 116 * k; ctx.drawImage(tp, -40 * k - tp.width * cell / 2, by - tp.height * cell, tp.width * cell, tp.height * cell);
  ctx.fillStyle = 'rgb(214,40,50)'; const bx = -40 * k, bw = by - tp.height * cell + 20 * cell; ctx.beginPath(); ctx.moveTo(bx, bw); ctx.lineTo(bx - 26 * k, bw - 16 * k); ctx.lineTo(bx - 26 * k, bw + 16 * k); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx, bw); ctx.lineTo(bx + 26 * k, bw - 16 * k); ctx.lineTo(bx + 26 * k, bw + 16 * k); ctx.closePath(); ctx.fill();
  for (const [id, dx] of [['mateo', -240], ['nora', -150], ['ivan', 150], ['ines', 240]]) { const c = elencoCanvas(id, { happy: true }); ctx.drawImage(c, dx * k - c.width * cell / 2, by - c.height * cell, c.width * cell, c.height * cell); }
  /* la tarta */ const tx = 100 * k, ty = by - 6 * k; ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(tx - 40 * k, ty - 50 * k, 80 * k, 18 * k); ctx.fillStyle = 'rgb(246,160,190)'; ctx.fillRect(tx - 40 * k, ty - 32 * k, 80 * k, 26 * k); ctx.fillStyle = 'rgb(180,170,160)'; ctx.fillRect(tx - 50 * k, ty - 6 * k, 100 * k, 6 * k); ctx.fillStyle = 'rgb(120,190,240)'; ctx.fillRect(tx - 2 * k, ty - 70 * k, 4 * k, 20 * k); ctx.fillStyle = 'rgb(255,210,110)'; ctx.beginPath(); ctx.ellipse(tx, ty - 76 * k, 4 * k, 7 * k, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(200,60,90)'; ctx.font = `700 ${12 * k}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('BIENVENIDO, TÉMPANO', tx, ty - 40 * k);
  ctx.fillStyle = 'rgb(60,50,50)'; ctx.font = `700 ${40 * k}px "Caveat", cursive`; ctx.fillText('Cafetería Sinergia · inauguración · 1994', 0, h / 2 - 56 * k);
  ctx.restore(); T0(); escarcha(o.frost ?? .75); fadeTo('#000', 1 - seg(t, t0, t0 + .25)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
