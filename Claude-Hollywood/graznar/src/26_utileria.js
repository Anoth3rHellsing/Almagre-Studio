/* =====================================================================
   LICENCIA PARA GRAZNAR · UTILERÍA: la furgoneta de Sinergia, el periódico con agujeros, la fedora bumerán,
   la caja-disfraz con patas, la pistola de rayos de los becarios y la miga explosiva
   ===================================================================== */
const PROPX = {};
function paintVan() {   /* furgoneta de reparto beige, de lado, mirando a la derecha (360 × 200 cm) */
  const S = spr([-190, -210, 190, 4], 2.2), g = S.g;
  g.fillStyle = 'rgb(206,196,170)'; g.beginPath(); g.roundRect(-180, -190, 290, 170, 10); g.fill();
  g.beginPath(); g.moveTo(110, -150); g.lineTo(150, -150); g.lineTo(184, -90); g.lineTo(184, -24); g.lineTo(110, -24); g.closePath(); g.fill();
  g.fillStyle = 'rgb(60,74,96)'; g.beginPath(); g.moveTo(118, -142); g.lineTo(146, -142); g.lineTo(172, -96); g.lineTo(118, -96); g.closePath(); g.fill();
  g.fillStyle = 'rgb(160,150,126)'; g.fillRect(-180, -40, 364, 16);
  g.fillStyle = 'rgb(90,90,96)'; g.font = '700 46px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SINERGIA S.A.', -36, -110, 214);   /* con ancho máximo: si la fuente aún no ha cargado, la de repuesto se salía del recuadro */
  g.font = '600 15px "Josefin Sans", sans-serif'; g.fillText('Soluciones grises para un mundo gris', -36, -84, 214);
  g.strokeStyle = 'rgba(90,90,96,.5)'; g.lineWidth = 2; g.strokeRect(-150, -170, 228, 108);
  for (const x of [-120, 120]) { g.fillStyle = 'rgb(30,30,34)'; g.beginPath(); g.arc(x, -22, 26, 0, TAU); g.fill(); g.fillStyle = 'rgb(150,150,156)'; g.beginPath(); g.arc(x, -22, 11, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(255,240,180)'; g.fillRect(176, -70, 8, 14); g.fillStyle = 'rgb(220,60,50)'; g.fillRect(-184, -70, 6, 18);
  return S;
}
function utileriaGPaint() { PROPX.van = paintVan(); }
/* el periódico con dos agujeros: Ramiro detrás (se ven la fedora y las patas); look = hacia dónde miran los ojos (−1…1); low = cuánto lo baja (0–1) */
function newspaper(t, x, z, o = {}) {
  const s = PS(z), low = o.low ?? 0, yb = -6 + low * 6, top = yb - lerp(46, 12, low), p0 = PJ(x - 30, top, z), p1 = PJ(x + 30, yb, z);
  ctx.fillStyle = 'rgb(236,232,218)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
  ctx.fillStyle = 'rgb(40,40,44)'; ctx.font = `700 ${Math.max(5, 7 * s)}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.fillText('EL ALMAGRE', (p0[0] + p1[0]) / 2, p0[1] + 8 * s);
  ctx.fillRect(p0[0] + 3 * s, p0[1] + 10 * s, (p1[0] - p0[0]) - 6 * s, .8 * s);
  for (let i = 0; i < 9; i++) { const yy = p0[1] + (14 + i * 3.4) * s; ctx.fillStyle = 'rgba(80,80,86,.55)'; ctx.fillRect(p0[0] + 3 * s, yy, (p1[0] - p0[0]) * (i % 4 === 3 ? .4 : .42), 1.1 * s); ctx.fillRect(p0[0] + (p1[0] - p0[0]) * .52, yy, (p1[0] - p0[0]) * .42, 1.1 * s); }
  ctx.fillStyle = 'rgb(40,40,44)'; ctx.font = `700 ${Math.max(4, 3.6 * s)}px "Space Mono", monospace`; ctx.fillText('¿DÓNDE ESTÁN LOS VECINOS?', (p0[0] + p1[0]) / 2, p0[1] + 47 * s);
  if (low < .5) { const lk = o.look ?? 0; for (const dx of [-7, 7]) { const e = PJ(x + dx, top + 20, z); ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.arc(e[0], e[1], 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e[0], e[1], 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(e[0] + lk * 1.6 * s, e[1], 1.5 * s, 0, TAU); ctx.fill(); } }
  if (low > .3) return;   /* bajado del todo: solo queda el periódico doblado delante de las patas */
  /* la fedora asoma por arriba y las patas por abajo */
  const h = PJ(x, top + 2 - (low > .5 ? 0 : 0), z); ctx.fillStyle = 'rgb(74,64,60)'; ctx.fillRect(h[0] - 16 * s, h[1] - 3 * s, 32 * s, 3 * s); ctx.fillRect(h[0] - 9 * s, h[1] - 11 * s, 18 * s, 8 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(h[0] - 9 * s, h[1] - 5 * s, 18 * s, 2 * s);
  const f = PJ(x, 0, z); ctx.fillStyle = 'rgb(236,196,60)'; ctx.fillRect(f[0] - 10 * s, f[1] - 3 * s, 7 * s, 3 * s); ctx.fillRect(f[0] + 3 * s, f[1] - 3 * s, 7 * s, 3 * s);
}
/* la fedora bumerán (en px): ala elíptica y copa, girando */
function fedoraPx(px, py, size, rot) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(px, py); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 0, size, size * .34, 0, 0, TAU); ctx.fill(); ctx.fillRect(-size * .52, -size * .55, size * 1.04, size * .55); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-size * .52, -size * .18, size * 1.04, size * .16);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(1, size * .06); ctx.beginPath(); ctx.arc(0, 0, size * 1.25, rot % 1, rot % 1 + 1.2); ctx.stroke();
  ctx.restore(); T0();
}
/* vuelo del bumerán: de (x0, y0) a (x1, y1) y vuelta, con un arco lateral; u 0 → 1 */
function boomerang(u, A, B, lift = 60) { const k = Math.sin(clamp(u) * PI), x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k) - Math.sin(clamp(u) * TAU) * lift, z = lerp(A[2], B[2], k); return [x, y, z]; }
/* la caja-disfraz: caja de cartón de Sinergia con dos ranuras para los ojos y las patas de Ramiro por debajo */
function boxDisguise(t, x, z, o = {}) {
  const y = o.y ?? 0, h = 46, w = 44, d = 40, lift = o.lift ?? 0;
  const st = o.walking ? Math.floor(t / .14) % 2 : 0, s = PS(z), f = PJ(x, y, z);
  if (lift < .7) { ctx.fillStyle = 'rgb(236,196,60)'; ctx.fillRect(f[0] - 12 * s, f[1] - (3 + (st ? 2 : 0)) * s, 8 * s, 3 * s); ctx.fillRect(f[0] + 4 * s, f[1] - (3 + (st ? 0 : 2)) * s, 8 * s, 3 * s); }
  const by = y - 4 - lift * 80;
  box3({ x0: x - w / 2, x1: x + w / 2, y0: by - h, y1: by, z0: z - d / 2, z1: z + d / 2 }, { front: [196, 150, 96], top: [214, 172, 116], left: [166, 120, 74], right: [166, 120, 74] });
  const c = PJ(x, by - h / 2, z - d / 2); ctx.fillStyle = 'rgb(228,210,160)'; ctx.fillRect(c[0] - 1.5 * s, c[1] - h / 2 * s, 3 * s, h * s);
  ctx.fillStyle = 'rgb(90,70,50)'; ctx.font = `700 ${Math.max(4, 6 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SINERGIA', c[0], c[1] + 14 * s); ctx.fillText('↑ ESTE LADO ↑', c[0], c[1] + 20 * s);
  if (!o.empty) { const e = PJ(x, by - h + 13, z - d / 2); ctx.fillStyle = 'rgb(20,18,20)'; ctx.fillRect(e[0] - 12 * s, e[1] - 2 * s, 24 * s, 4 * s); ctx.fillStyle = '#fff'; const lk = Math.sin(t * 1.3) * 3 * s; ctx.fillRect(e[0] - 8 * s + lk, e[1] - 1.4 * s, 2.6 * s, 2.6 * s); ctx.fillRect(e[0] + 5 * s + lk, e[1] - 1.4 * s, 2.6 * s, 2.6 * s); }
}
/* la pistola de rayos de los becarios (un secador de pelo gris con antena), en la mano derecha */
function rayGun(x, y, z, flip, glow) {
  const p = PJ(x, -y, z), s = PS(z), d = flip ? -1 : 1; ctx.fillStyle = 'rgb(150,150,156)'; ctx.fillRect(p[0] - (d < 0 ? 26 : 0) * s, p[1] - 6 * s, 26 * s, 9 * s); ctx.fillRect(p[0] + 2 * d * s - 2 * s, p[1], 6 * s, 12 * s);
  ctx.fillStyle = glow ? 'rgb(170,240,255)' : 'rgb(90,90,96)'; ctx.beginPath(); ctx.arc(p[0] + 27 * d * s, p[1] - 1.5 * s, 4 * s, 0, TAU); ctx.fill(); if (glow) LGF(p[0] + 27 * d * s, p[1], 30 * s, '170,240,255', .8);
}
/* el disparo de la pistola: un zigzag de luz de (a) a (b), en el mundo */
function zapBolt(t, A, B, k = 1, rainbow) {
  if (k <= 0) return; const a = PJ(...A), b = PJ(...B); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
  for (const [w, al] of [[12, .25], [5, .6], [2, 1]]) { ctx.strokeStyle = rainbow ? `hsla(${t * 500 % 360},100%,65%,${al * k})` : `rgba(160,230,255,${al * k})`; ctx.lineWidth = w * PS(A[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 1; i < 8; i++) { const u = i / 8; ctx.lineTo(lerp(a[0], b[0], u) + (hsh(i, Math.floor(t * 30)) - .5) * 14 * PS(A[2]), lerp(a[1], b[1], u) + (hsh(i + 9, Math.floor(t * 30)) - .5) * 14 * PS(A[2])); } ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
}
/* puff de humo de la miga explosiva (a = segundos desde el ¡pum!) */
function crumbPuff(t, x, y, z, a) {
  if (a < 0 || a > 2) return; const s = PS(z);
  for (let i = 0; i < 9; i++) { const ang = i / 9 * TAU, d = (10 + 30 * sm(a / .6)) * s, p = PJ(x, -y, z), r = (10 + 8 * hsh(i, 1)) * s * (1 + a); ctx.fillStyle = `rgba(${a < .15 ? '255,220,140' : '70,66,64'},${.7 * (1 - a / 2)})`; ctx.beginPath(); ctx.arc(p[0] + Math.cos(ang) * d, p[1] - 20 * s + Math.sin(ang) * d * .6 - a * 20 * s, r, 0, TAU); ctx.fill(); }
  if (a < .3) { const p = PJ(x, -y - 20, z); LGF(p[0], p[1], 90 * s, '255,210,120', 1 - a / .3); }
}
