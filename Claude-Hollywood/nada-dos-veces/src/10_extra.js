/* =====================================================================
   SOLO SE NADA DOS VECES · UTILERÍA: el Barón y su chorro, el vapor, la lluvia, el carrito de helados de Beige,
   el patín de pedales con forma de pato, el Monte Toalla, la Nube de bolsillo y el flotador
   ===================================================================== */
const NX = {};
/* encuadre como fr() pero con la cámara adelantada a z = cz (para ponerla dentro de la playa, pasada la barandilla) */
const frz = (x, z, zoom, yc, sy = 30, dx = 0, cz = 0) => ({ x: x + dx, y: -150, z: cz, zoom, ty: sy - (yc + 150) * FOC * zoom / (z - cz) });
/* parpadeo propio de cada personaje (k = semilla) y lluvia en pantalla (las mismas de «Frecuencia Medialuna») */
const blinkAt = (t, k = 0) => ((t + hsh(k, 7) * 3) % (3 + hsh(k, 8) * 1.2)) < .12;
function rainScreen(t, k = 1, col = '200,210,236') {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (const [n, sp, len, a, w] of [[90, 900, 22, .18, .8], [60, 1300, 34, .26, 1.1], [26, 1800, 60, .32, 1.6]]) { ctx.strokeStyle = `rgba(${col},${a * k})`; ctx.lineWidth = w * U * 1.4; ctx.beginPath();
    for (let i = 0; i < n * clamp(k * 1.5); i++) { const x = (hsh(i, sp) * W + t * sp * .06 * U) % (W + 100) - 50, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 80)) - 40; ctx.moveTo(x, y); ctx.lineTo(x - len * .1 * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
}
/* ---------- el Barón: flota sobre su chorro (bob suave) ---------- */
const baronBob = t => Math.sin(t * 3.1) * 4;
/* el aire caliente que sale de la boquilla: ondas transparentes que bajan y se abren (k = fuerza 0…1; ang = inclinación) */
function hotJet(t, x, y, z, k = .5, o = {}) {
  if (k < .02) return; const s = PS(z), base = toPx(PJ(x, -y, z)), L = (o.len ?? 160) * s * U * (.5 + k), ang = o.ang ?? 0, wd = (o.w ?? 28) * s * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(base[0], base[1]); ctx.rotate(ang); ctx.lineCap = 'round';
  const g = ctx.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(255,170,90,${.32 * k})`); g.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-wd * .4, 0); ctx.lineTo(wd * .4, 0); ctx.lineTo(wd * (1 + k), L); ctx.lineTo(-wd * (1 + k), L); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 7; i++) { const ph = (t * (2.2 + k * 2) + i / 7) % 1, yy = ph * L, ww = wd * (.4 + ph * (1 + k)); ctx.strokeStyle = `rgba(255,240,220,${.5 * k * (1 - ph)})`; ctx.lineWidth = Math.max(1, 1.6 * s * U);
    ctx.beginPath(); for (let q = -6; q <= 6; q++) { const xx = q / 6 * ww, w2 = Math.sin(q * 1.3 + t * 18 + i) * 2.4 * s * U; q === -6 ? ctx.moveTo(xx, yy + w2) : ctx.lineTo(xx, yy + w2); } ctx.stroke(); }
  ctx.restore(); T0();
}
/* el Barón entero: cuerpo pixel + chorro debajo; o.rot lo inclina (para apuntar), o.jet = fuerza del chorro de flotar */
function baronDraw(t, x, y, z, f = {}, o = {}) {
  const yy = y + (o.still ? 0 : baronBob(t)), c = elencoCanvas('secamanos', f), cell = pxCell('secamanos', z), [fx, fy] = pxFoot(x, yy, z);
  if (o.shadow !== false) pxShadow('secamanos', x, z, yy, { w: 18, a: .25 });
  if ((o.jet ?? .35) > 0) hotJet(t, x, yy, z, o.jet ?? .35, { ang: o.rot ?? 0, len: Math.min(o.jetLen ?? 140, yy + 30), w: 22 });
  pxBlit(c, fx, fy, cell, { rot: o.rot, flip: o.flip, a: o.a });
  posMark('secamanos', x, yy, z, 90);
}
/* el chorro grande (el que seca): un cono de aire caliente de A a B en px de dispositivo, con ondas que corren */
function blastPx(t, A, B, k = 1, wid = 1) {
  if (k < .02) return; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), w0 = 20 * U * wid, w1 = 140 * U * wid;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(A[0], A[1]); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(255,190,110,${.55 * k})`); g.addColorStop(.6, `rgba(255,220,170,${.3 * k})`); g.addColorStop(1, 'rgba(255,236,210,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -w0); ctx.lineTo(L, -w1); ctx.lineTo(L, w1); ctx.lineTo(0, w0); ctx.closePath(); ctx.fill();
  ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const ph = (t * 3.4 + i / 14) % 1, xx = ph * L, hw = lerp(w0, w1, ph) * (.3 + hsh(i, 3) * .7) * (hsh(i, 4) < .5 ? -1 : 1);
    ctx.strokeStyle = `rgba(255,248,236,${.7 * k * Math.sin(ph * PI)})`; ctx.lineWidth = 2 * U; ctx.beginPath(); ctx.moveTo(xx, hw); ctx.quadraticCurveTo(xx + 30 * U, hw + Math.sin(t * 20 + i) * 8 * U, xx + 70 * U, hw); ctx.stroke(); }
  ctx.restore(); T0();
}
/* ---------- vapor: bocanadas blancas que suben y se abren (en px; a = 0…1 de intensidad, u = tiempo propio) ---------- */
function steamPuffs(t, cx, cy, R, a, o = {}) {
  if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = o.n ?? 26;
  for (let i = 0; i < n; i++) { const per = 1.6 + hsh(i, 1) * 1.6, ph = ((t + hsh(i, 2) * per) % per) / per, x = cx + (hsh(i, 3) - .5) * R * 2 + Math.sin(t + i) * R * .1, y = cy - ph * R * (o.rise ?? 2.4), r = R * (.18 + ph * .5) * (.6 + hsh(i, 4) * .6);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${o.col || '250,250,252'},${.5 * a * Math.sin(ph * PI)})`); g.addColorStop(1, `rgba(${o.col || '250,250,252'},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.restore(); T0();
}
/* una nube de dibujo animado (en px): bolas blancas con sombra abajo; grey 0…1 la oscurece (nube de lluvia) */
function cartoonCloud(cx, cy, R, o = {}) {
  const gr = o.grey ?? 0, top = mixc([255, 255, 255], [170, 176, 196], gr), bot = mixc([206, 214, 232], [110, 116, 140], gr), n = o.n ?? 9;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  const balls = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), x = cx + (u - .5) * R * 2.2, y = cy - Math.sin(u * PI) * R * .5 + (hsh(i, 9) - .5) * R * .2, r = R * (.42 + Math.sin(u * PI) * .38) * (o.puff ? 1 + .06 * Math.sin((o.t ?? 0) * 3 + i) : 1); balls.push([x, y, r]); }
  ctx.fillStyle = cssc(bot); for (const [x, y, r] of balls) { ctx.beginPath(); ctx.arc(x, y + r * .12, r, 0, TAU); ctx.fill(); }
  ctx.fillStyle = cssc(top); for (const [x, y, r] of balls) { ctx.beginPath(); ctx.arc(x - r * .06, y - r * .04, r * .92, 0, TAU); ctx.fill(); }
  ctx.fillStyle = cssc(bot); ctx.beginPath(); ctx.roundRect(cx - R * 1.05, cy + R * .05, R * 2.1, R * .34, R * .17); ctx.fill();
  ctx.restore(); T0();
}
/* lluvia que cae de una nube (px): rayitas entre y0 e y1, de x0 a x1 */
function rainUnder(t, x0, x1, y0, y1, k = 1) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(190,210,240,${.6 * k})`; ctx.lineWidth = Math.max(1, 1.4 * U); ctx.beginPath();
  const n = Math.round((x1 - x0) / (6 * U) * k); for (let i = 0; i < n; i++) { const x = x0 + hsh(i, 1) * (x1 - x0), L = (y1 - y0), y = y0 + ((hsh(i, 2) * L + t * 900 * U) % L); ctx.moveTo(x, y); ctx.lineTo(x - 2 * U, y + 14 * U); }
  ctx.stroke(); ctx.restore(); T0();
}
/* ---------- la Nube de bolsillo: una nube pequeña con su lluvia, en el mundo (s = tamaño en cm) ---------- */
function pocketCloud(t, x, y, z, s = 40, o = {}) {
  const p = toPx(PJ(x, -y, z)), R = s * PS(z) * U;
  if (o.rain) rainUnder(t, p[0] - R * 1.1, p[0] + R * 1.1, p[1] + R * .3, p[1] + R * .3 + (o.rainLen ?? s * 1.4) * PS(z) * U, o.rain);
  cartoonCloud(p[0], p[1], R, { grey: o.grey ?? .1, t, puff: true, a: o.a });
}
/* el tarro de la Nube (en la mesa del laboratorio): vidrio, tapa de latón, la nubecita dentro */
function cloudJar(t, x, y, z, o = {}) {
  const p = PJ(x, y, z), s = PS(z); ctx.fillStyle = 'rgba(210,240,250,.28)'; ctx.beginPath(); ctx.roundRect(p[0] - 14 * s, p[1] - 34 * s, 28 * s, 34 * s, 5 * s); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = Math.max(1, s); ctx.stroke();
  ctx.fillStyle = 'rgb(196,150,70)'; ctx.fillRect(p[0] - 15 * s, p[1] - 38 * s, 30 * s, 6 * s);
  if (!o.empty) { const c = toPx([p[0], p[1] - 18 * s]); cartoonCloud(c[0], c[1], 8 * s * U, { grey: .05, t, puff: true }); }
  ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(p[0] - 11 * s, p[1] - 10 * s, 22 * s, 7 * s); ctx.fillStyle = 'rgb(40,90,140)'; ctx.font = `700 ${Math.max(3, 3.6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(o.label || 'NUBE · 1 CARGA', p[0], p[1] - 5 * s);
}
/* el flotador de bolsillo: cápsula → aro amarillo con cabeza de pato (u 0…1 inflado) */
function flotador(x, y, z, u, o = {}) {
  const p = PJ(x, y, z), s = PS(z) * (o.k ?? 1);
  if (u <= 0) { ctx.fillStyle = 'rgb(250,200,60)'; ctx.beginPath(); ctx.roundRect(p[0] - 6 * s, p[1] - 10 * s, 12 * s, 10 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(200,60,50)'; ctx.fillRect(p[0] - 6 * s, p[1] - 6 * s, 12 * s, 2 * s); return; }
  const k = sm(clamp(u)) * (1 + .15 * Math.sin(clamp(u) * PI * 3) * (1 - clamp(u))), R = 34 * s * k;
  ctx.save(); ctx.translate(p[0], p[1] - R * .5); ctx.fillStyle = 'rgb(250,206,60)'; ctx.beginPath(); ctx.ellipse(0, 0, R, R * .42, 0, 0, TAU); ctx.ellipse(0, 0, R * .55, R * .2, 0, 0, TAU, true); ctx.fill('evenodd');
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-R * .45, -R * .18, R * .2, R * .06, -.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(250,206,60)'; ctx.beginPath(); ctx.ellipse(R * .8, -R * .45, R * .2, R * .26, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(244,140,40)'; ctx.beginPath(); ctx.moveTo(R * .98, -R * .5); ctx.lineTo(R * 1.18, -R * .44); ctx.lineTo(R * .98, -R * .38); ctx.fill(); ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(R * .82, -R * .56, R * .06, R * .06);
  ctx.restore();
}
/* ---------- el carrito de helados de Beige (pintado una vez) ---------- */
function paintCart() {
  const S = spr([-140, -330, 140, 6], 1.2), g = S.g;
  /* las ruedas */
  for (const x of [-80, 80]) { g.fillStyle = 'rgb(50,46,50)'; g.beginPath(); g.arc(x, -24, 24, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,200,206)'; g.beginPath(); g.arc(x, -24, 9, 0, TAU); g.fill(); }
  /* la caja: rayas de colores como el propio Beige */
  const cols = ['rgb(236,92,124)', 'rgb(252,214,80)', 'rgb(96,196,120)', 'rgb(96,150,236)'];
  for (let i = 0; i < 4; i++) { g.fillStyle = cols[i]; g.fillRect(-120, -150 + i * 27, 240, 27); }
  g.strokeStyle = 'rgb(40,36,40)'; g.lineWidth = 4; g.strokeRect(-120, -150, 240, 108);
  g.fillStyle = 'rgb(250,246,236)'; g.fillRect(-104, -138, 208, 40); g.strokeRect(-104, -138, 208, 40);
  g.fillStyle = 'rgb(200,60,100)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HELADOS BEIGE', 0, -124); g.fillStyle = 'rgb(60,60,70)'; g.font = '700 12px "Space Mono", monospace'; g.fillText('0 % SINERGIA', 0, -105);
  /* la tapa de la nevera y el mástil */
  g.fillStyle = 'rgb(220,226,232)'; g.fillRect(-124, -160, 248, 12); g.fillStyle = 'rgb(120,120,130)'; g.fillRect(-4, -310, 8, 152);
  /* la sombrilla a rayas */
  for (let i = 0; i < 8; i++) { const a0 = PI + i / 8 * PI, a1 = PI + (i + 1) / 8 * PI; g.fillStyle = i % 2 ? 'rgb(250,248,240)' : 'rgb(236,92,124)'; g.beginPath(); g.moveTo(0, -300); g.lineTo(Math.cos(a0) * 150, -250 + Math.sin(a0) * 4); g.lineTo(Math.cos(a1) * 150, -250 + Math.sin(a1) * 4); g.closePath(); g.fill(); }
  g.fillStyle = 'rgb(252,214,80)'; g.beginPath(); g.arc(0, -304, 6, 0, TAU); g.fill();
  /* el manillar */
  g.strokeStyle = 'rgb(120,120,130)'; g.lineWidth = 6; g.beginPath(); g.moveTo(120, -110); g.lineTo(150, -150); g.stroke();
  return S;
}
/* los cucuruchos sobre la tapa (melt 0…1: se derriten y gotean) y la carita de la sombrilla */
const SCOOPS = [[-90, 'rgb(250,160,190)'], [-50, 'rgb(250,240,200)'], [-10, 'rgb(120,200,140)'], [30, 'rgb(150,110,80)'], [70, 'rgb(250,220,90)']];
function cartDraw(t, x, z, o = {}) {
  bill(NX.cart, x, 0, z);
  const s = PS(z), m = clamp(o.melt ?? 0);
  for (const [dx, col] of SCOOPS) { const b = PJ(x + dx, -160, z - 2);
    ctx.fillStyle = 'rgb(214,160,90)'; ctx.beginPath(); ctx.moveTo(b[0] - 9 * s, b[1] - 16 * s); ctx.lineTo(b[0] + 9 * s, b[1] - 16 * s); ctx.lineTo(b[0], b[1]); ctx.closePath(); ctx.fill();
    const r = 10 * s * (1 - m * .7), cy = b[1] - 18 * s - r * .6 + m * 10 * s; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(b[0], cy, r, 0, TAU); ctx.fill();
    if (m > .05) { ctx.beginPath(); ctx.ellipse(b[0], b[1] - 14 * s, 11 * s * (.6 + m), 4 * s, 0, 0, TAU); ctx.fill(); for (let k = 0; k < 2; k++) { const dl = m * (20 + k * 16) * s * (.6 + .4 * Math.sin(t * 2 + dx + k)); ctx.fillRect(b[0] - 6 * s + k * 9 * s, b[1] - 14 * s, 2.4 * s, dl); }
      ctx.beginPath(); ctx.ellipse(b[0], PJ(x + dx, 0, z - 4)[1], 16 * s * m, 4 * s * m, 0, 0, TAU); ctx.fill(); } }
}
/* ---------- el patín de pedales con forma de pato (pintado una vez; 360 × 220 cm, mira a la derecha) ---------- */
function paintPedalo() {
  const S = spr([-200, -260, 220, 10], 1), g = S.g;
  /* los flotadores (dos cascos) */
  g.fillStyle = 'rgb(236,238,240)'; g.beginPath(); g.moveTo(-190, -40); g.quadraticCurveTo(-200, 6, -150, 8); g.lineTo(170, 8); g.quadraticCurveTo(214, 4, 200, -40); g.closePath(); g.fill();
  g.fillStyle = 'rgb(200,204,210)'; g.fillRect(-180, -14, 370, 14);
  /* el cuerpo del pato: amarillo, con el ala */
  g.fillStyle = 'rgb(252,214,80)'; g.beginPath(); g.moveTo(-200, -60); g.quadraticCurveTo(-220, -140, -150, -120); g.quadraticCurveTo(-60, -90, 60, -92); g.lineTo(150, -100); g.quadraticCurveTo(190, -80, 180, -40); g.lineTo(-190, -40); g.closePath(); g.fill();
  g.fillStyle = 'rgb(240,190,60)'; g.beginPath(); g.ellipse(-60, -66, 70, 20, -.1, 0, TAU); g.fill();
  /* el cuello y la cabeza */
  g.fillStyle = 'rgb(252,214,80)'; g.beginPath(); g.moveTo(120, -90); g.quadraticCurveTo(130, -200, 150, -226); g.quadraticCurveTo(196, -258, 206, -210); g.quadraticCurveTo(204, -170, 170, -150); g.quadraticCurveTo(162, -110, 176, -90); g.closePath(); g.fill();
  g.fillStyle = 'rgb(244,140,40)'; g.beginPath(); g.moveTo(198, -218); g.quadraticCurveTo(236, -214, 236, -202); g.quadraticCurveTo(220, -194, 196, -198); g.closePath(); g.fill();
  g.fillStyle = 'rgb(30,24,28)'; g.beginPath(); g.arc(178, -222, 6, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(176, -224, 2, 0, TAU); g.fill();
  /* los dos asientos de plástico azul */
  g.fillStyle = 'rgb(70,140,210)'; for (const x of [-120, 0]) { g.fillRect(x - 30, -100, 60, 12); g.fillRect(x - 30, -150, 12, 50); }
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-190, -40); g.lineTo(180, -40); g.stroke();
  return S;
}
function pedaloDraw(t, x, z, o = {}) { const bob = Math.sin(t * 2.2) * 3 + (o.bob ?? 0), tilt = Math.sin(t * 1.7) * .02; bill(NX.pedalo, x, bob, z, { rot: tilt, px: 0, py: 0 });
  /* las palas de la rueda (giran con el pedaleo) */
  const c = PJ(x - 40, bob - 10, z - 2), s = PS(z), a = (o.pedal ?? 0) * 6; ctx.strokeStyle = 'rgb(70,140,210)'; ctx.lineWidth = Math.max(1, 5 * s); for (let k = 0; k < 4; k++) { const an = a + k * PI / 2; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(an) * 26 * s, c[1] + Math.sin(an) * 26 * s); ctx.stroke(); }
  if (o.wake) for (let k = 1; k <= 6; k++) { const d = k * 50, a1 = PJ(x - 200 - d, 0, z - d * .3), b1 = PJ(x - 200 - d, 0, z + d * .3), o0 = PJ(x - 190, 0, z); ctx.strokeStyle = `rgba(240,240,255,${.5 - k * .07})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(a1[0], a1[1]); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); }
}
/* ---------- el Monte Toalla: un volcán a rayas como una pila de toallas dobladas, con playa y palmeras al pie ---------- */
function paintMonte() {
  const S = spr([-2200, -1700, 2200, 80], .32), g = S.g, r = mulberry32(811);
  const prof = x => { const u = Math.abs(x) / 2000; return u > 1 ? 0 : (u < .17 ? 1350 + u * 400 : 1420 * Math.pow(1 - (u - .17) / .83, 1.25)); };
  /* las toallas: bandas de colores pastel que siguen el perfil, con el canto doblado */
  const BANDS = [[250, 160, 180], [140, 200, 230], [250, 244, 230], [250, 214, 120], [160, 210, 170], [200, 170, 230], [250, 244, 230], [250, 160, 180]];
  g.save(); g.beginPath(); g.moveTo(-2000, 0); for (let x = -2000; x <= 2000; x += 20) g.lineTo(x, -prof(x) + (Math.abs(x) < 340 ? 40 : 0)); g.lineTo(2000, 0); g.closePath(); g.clip();
  for (let i = 0; i < 9; i++) { const y0 = -i * 170, c = BANDS[i % BANDS.length]; g.fillStyle = cssc(c); g.fillRect(-2100, y0 - 172, 4200, 172);
    g.fillStyle = cssc(shc(c, -.18)); g.fillRect(-2100, y0 - 26, 4200, 26); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-2100, y0 - 170, 4200, 10);
    g.strokeStyle = cssc(shc(c, -.1), .5); g.lineWidth = 3; for (let k = 0; k < 40; k++) { const x = -2000 + r() * 4000; g.beginPath(); g.moveTo(x, y0 - 160); g.lineTo(x + 6, y0 - 30); g.stroke(); }
    /* el rizo (bucles de felpa), el dobladillo cosido y los flecos que cuelgan sobre la toalla de debajo */
    for (let k = 0; k < 900; k++) { const x = -2000 + r() * 4000, y = y0 - 8 - r() * 160; g.strokeStyle = r() < .5 ? cssc(shc(c, .2), .35) : cssc(shc(c, -.25), .3); g.lineWidth = 2.4; g.beginPath(); g.arc(x, y, 3 + r() * 4, 0, TAU * (.4 + r() * .5)); g.stroke(); }
    g.strokeStyle = cssc(shc(c, -.3), .55); g.lineWidth = 3.4; g.setLineDash([22, 14]); g.beginPath(); g.moveTo(-2100, y0 - 40); g.lineTo(2100, y0 - 40); g.stroke(); g.setLineDash([]);
    if (i > 0) { g.strokeStyle = cssc(shc(c, -.05), .9); g.lineWidth = 4; for (let x = -2000; x < 2000; x += 14 + r() * 6) { g.beginPath(); g.moveTo(x, y0 + 2); g.lineTo(x + (r() - .5) * 6, y0 + 16 + r() * 14); g.stroke(); } } }
  /* luz y sombra de volumen: el lado derecho más oscuro */
  const sh = g.createLinearGradient(-1800, 0, 1800, 0); sh.addColorStop(0, 'rgba(255,240,220,.25)'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(60,40,80,.35)'); g.fillStyle = sh; g.fillRect(-2100, -1700, 4200, 1800);
  g.restore();
  /* el cráter: el borde de arriba, oscuro por dentro */
  g.fillStyle = 'rgb(70,56,70)'; g.beginPath(); g.ellipse(0, -1384, 300, 34, 0, 0, TAU); g.fill();
  /* el vapor que tiñe el borde del cráter (el hollín del secador) */
  { const sg = g.createRadialGradient(0, -1384, 120, 0, -1384, 520); sg.addColorStop(0, 'rgba(70,50,70,.35)'); sg.addColorStop(1, 'rgba(70,50,70,0)'); g.fillStyle = sg; g.fillRect(-520, -1700, 1040, 700); }
  /* la playa del pie y las palmeras */
  g.fillStyle = 'rgb(240,214,160)'; g.beginPath(); g.ellipse(0, -10, 2150, 70, 0, PI, 0); g.fill();
  g.fillStyle = 'rgba(190,160,110,.6)'; g.beginPath(); g.ellipse(0, -6, 2150, 40, 0, PI, 0); g.ellipse(0, -6, 2000, 18, 0, 0, PI, true); g.fill();   // la arena mojada
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 7; g.beginPath(); for (let x = -2100; x <= 2100; x += 30) g.lineTo(x, 2 + Math.sin(x * .02) * 4); g.stroke();   // la espuma de la orilla
  for (const [x, w] of [[-1700, 90], [-900, 60], [1050, 120], [1700, 70]]) { g.fillStyle = 'rgb(110,96,96)'; g.beginPath(); g.ellipse(x, -18, w, w * .35, 0, PI, 0); g.fill(); g.fillStyle = 'rgba(255,230,210,.3)'; g.beginPath(); g.ellipse(x - w * .25, -24, w * .5, w * .15, 0, PI, 0); g.fill(); }   // rocas al pie
  for (const [x, h] of [[-1500, 260], [-1350, 210], [1250, 240], [1450, 280], [-600, 200]]) { g.strokeStyle = 'rgb(130,100,70)'; g.lineWidth = 16; g.beginPath(); g.moveTo(x, -20); g.quadraticCurveTo(x + 30, -h / 2, x + 10, -h); g.stroke();
    g.fillStyle = 'rgb(60,130,70)'; for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * .5; g.beginPath(); g.ellipse(x + 10 + Math.cos(a) * 60, -h + Math.sin(a) * 30 + 20, 70, 14, a, 0, TAU); g.fill(); } }
  /* el embarcadero gris de Sinergia */
  g.fillStyle = 'rgb(150,150,156)'; g.fillRect(700, -40, 500, 22); for (let x = 720; x < 1200; x += 60) g.fillRect(x, -18, 10, 26);
  return S;
}
/* la columna de vapor del cráter (en el mundo, sobre el monte en (x, z)); k = intensidad */
function monteSteam(t, x, z, k = 1, kScale = 1) { const p = toPx(PJ(x, -1420 * kScale, z)), R = 260 * PS(z) * U * kScale; steamPuffs(t, p[0], p[1], R, k, { n: 22, rise: 3.2 }); }
/* ---------- Grapita, en pixel suelto sobre el carrito (sin depender de la guarida) ---------- */
function grapitaPx(t, x, y, z, open) { const p = PJ(x, -y, z), s = PS(z), a = open ? .35 + .25 * Math.sin(t * 10) : .05; ctx.fillStyle = 'rgb(236,92,124)'; ctx.fillRect(p[0] - 14 * s, p[1] - 6 * s, 28 * s, 6 * s);
  ctx.save(); ctx.translate(p[0] + 12 * s, p[1] - 6 * s); ctx.rotate(-a); ctx.fillStyle = 'rgb(250,200,70)'; ctx.fillRect(-26 * s, -6 * s, 28 * s, 6 * s); ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(-20 * s, -5 * s, 2 * s, 2 * s); ctx.restore(); }
