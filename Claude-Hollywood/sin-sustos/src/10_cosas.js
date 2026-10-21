/* =====================================================================
   FERMÍN, SIN SUSTOS · UTILERÍA (la bolsa de naranjas, la maletita, el libro, el helado, la magdalena con su vela, el sello,
   el café gris, los farolillos, el autobús de la línea 7 y la ventanilla con Fermín) + alturas para los diálogos
   ===================================================================== */
const SSX = {};
/* encuadre con la cámara a la altura de los personajes (cy) en vez de a 1,5 m: en la oficina, si no, las mesas tapan a todos */
const cEnc = (x, z, ps, yc, sy = 40, cz = 0, cy = -80) => ({ x, y: cy, z: cz, zoom: ps * (z - cz) / FOC, ty: sy - (yc - cy) * ps });
Object.assign(ALTO, { fermin: 60, becario: 90, rosaura: 80, evaristo: 80, pituca: 60, bruno: 60 });
/* la bolsa de papel (con naranjas asomando); se le caen al asustarse */
function ssBolsa(x, y, z, full = 1) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(196,160,110)'; ctx.fillRect(p[0] - 10 * s, p[1] - 22 * s, 20 * s, 22 * s); ctx.fillStyle = 'rgb(170,134,90)'; ctx.fillRect(p[0] - 10 * s, p[1] - 22 * s, 20 * s, 3 * s);
  if (full > 0) for (const [dx, dy] of [[-5, -24], [4, -25], [0, -27]]) { ctx.fillStyle = 'rgb(246,140,40)'; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1] + dy * s, 5 * s, 0, TAU); ctx.fill(); } }
/* las naranjas que salen volando en t0 y ruedan por el adoquín (función de t) */
const NARANJAS = Array.from({ length: 6 }, (_, i) => ({ vx: (hsh(i, 1) - .5) * 260, vz: (hsh(i, 2) - .3) * 140, vy: 160 + hsh(i, 3) * 120, roll: 40 + hsh(i, 4) * 70 }));
function ssNaranjas(t, t0, x, y0, z, o = {}) {
  const a = t - t0; if (a < 0) return;
  NARANJAS.forEach((N, i) => { if (o.keep && i < o.keep) return; const fl = Math.min(a, .7), yy = y0 + N.vy * fl - 490 * fl * fl, land = a > .7, rx = land ? N.roll * (1 - Math.exp(-(a - .7) * 1.6)) * Math.sign(N.vx) : 0;
    const px = x + N.vx * fl + rx, pz = z + N.vz * fl, py = Math.max(0, land ? 0 : yy), p = PJ(px, -py - 5, pz), s = PS(pz);
    put(pz, () => { ctx.fillStyle = 'rgb(246,140,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,160,.6)'; ctx.beginPath(); ctx.arc(p[0] - 1.5 * s, p[1] - 1.5 * s, 1.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(80,140,60)'; ctx.fillRect(p[0] - .8 * s, p[1] - 6 * s, 1.6 * s, 2 * s); }); });
}
/* una naranja suelta (en la mano: el flashback) */
function ssNaranja(x, y, z) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(246,140,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(80,140,60)'; ctx.fillRect(p[0] - .8 * s, p[1] - 6 * s, 1.6 * s, 2 * s); }
/* la maletita de Fermín: cartón marrón con cinchas y pegatinas */
function ssMaleta(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), w = 30 * s, h = 22 * s;
  ctx.fillStyle = 'rgb(150,96,56)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - h, w, h, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(110,66,36)'; for (const dx of [-8, 8]) ctx.fillRect(p[0] + dx * s - 1.5 * s, p[1] - h, 3 * s, h);
  ctx.fillStyle = 'rgb(236,90,120)'; ctx.beginPath(); ctx.arc(p[0] - 3 * s, p[1] - h * .5, 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,214,80)'; ctx.fillRect(p[0] + 2 * s, p[1] - h * .7, 5 * s, 4 * s);
  ctx.strokeStyle = 'rgb(80,50,30)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - h - 2 * s, 4 * s, PI, TAU); ctx.stroke();
  if (o.open) { ctx.fillStyle = 'rgb(120,74,40)'; ctx.fillRect(p[0] - w / 2, p[1] - h - w * .55, w, w * .55); ctx.fillStyle = 'rgb(236,226,206)'; ctx.fillRect(p[0] - w / 2 + 2 * s, p[1] - h - 2 * s, w - 4 * s, 3 * s); } }
/* un libro abierto (la Ribera) */
function ssLibro(x, y, z, open = 1) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(160,60,60)'; ctx.fillRect(p[0] - 10 * s, p[1] - 8 * s, 20 * s, 9 * s); if (open) { ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(p[0] - 9 * s, p[1] - 9 * s, 8.6 * s, 8 * s); ctx.fillRect(p[0] + .4 * s, p[1] - 9 * s, 8.6 * s, 8 * s); ctx.fillStyle = 'rgba(80,70,60,.5)'; for (let k = 0; k < 3; k++) { ctx.fillRect(p[0] - 8 * s, p[1] - 7.5 * s + k * 2 * s, 6 * s, .7 * s); ctx.fillRect(p[0] + 1.5 * s, p[1] - 7.5 * s + k * 2 * s, 6 * s, .7 * s); } } }
/* un cucurucho de helado (el de Pipa) */
function ssHelado(x, y, z) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(214,160,90)'; ctx.beginPath(); ctx.moveTo(p[0] - 4 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 4 * s, p[1] - 10 * s); ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(250,170,200)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 12 * s, 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,240,210)'; ctx.beginPath(); ctx.arc(p[0] + 1.5 * s, p[1] - 17 * s, 3.4 * s, 0, TAU); ctx.fill(); }
/* la magdalena con una vela: o.lit (llama 0…1), o.smoke (humo tras soplar, segundos) */
function ssMagdalena(t, x, y, z, o = {}) {
  const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1); ctx.fillStyle = 'rgb(200,120,160)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - 9 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 9 * s); ctx.lineTo(p[0] + 7 * s, p[1]); ctx.lineTo(p[0] - 7 * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,60,90,.5)'; ctx.lineWidth = Math.max(.5, s * .8); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(p[0] + k * 3.2 * s, p[1] - 9 * s); ctx.lineTo(p[0] + k * 2.6 * s, p[1]); ctx.stroke(); }
  ctx.fillStyle = 'rgb(250,240,230)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 10 * s, 10 * s, 5 * s, 0, PI, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0], p[1] - 13 * s, 5 * s, PI, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(236,80,90)'; ctx.beginPath(); ctx.arc(p[0] + 2 * s, p[1] - 17 * s, 2 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(120,180,240)'; ctx.fillRect(p[0] - 1 * s, p[1] - 27 * s, 2 * s, 10 * s); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(p[0] - 1 * s, p[1] - 25 * s, 2 * s, 1.4 * s); ctx.fillRect(p[0] - 1 * s, p[1] - 21 * s, 2 * s, 1.4 * s);
  const L = clamp(o.lit ?? 0); if (L > .02) { const fl = 1 + Math.sin(t * 23) * .12 + Math.sin(t * 9) * .08, f = PJ(x, -y - 31 * (o.k ?? 1), z); ctx.fillStyle = `rgba(255,200,90,${L})`; ctx.beginPath(); ctx.ellipse(f[0], f[1], 2.2 * s, 4 * s * fl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,220,${L})`; ctx.beginPath(); ctx.ellipse(f[0], f[1] + 1 * s, 1 * s, 2 * s * fl, 0, 0, TAU); ctx.fill(); LGT(f[0], f[1], 90 * s * fl, '255,190,110', .55 * L); LGF(f[0], f[1], 16 * s, '255,210,140', .6 * L); }
  if (o.smoke !== undefined && o.smoke >= 0 && o.smoke < 3) { const a = o.smoke; for (let k = 0; k < 5; k++) { const u = a - k * .25; if (u < 0) continue; const f = PJ(x + Math.sin(u * 3 + k) * 4, -y - 32 - u * 30, z); ctx.fillStyle = `rgba(200,200,210,${.35 * (1 - u / 3)})`; ctx.beginPath(); ctx.arc(f[0], f[1], (2 + u * 3) * s, 0, TAU); ctx.fill(); } }
}
/* el sello de Sinergia (golpea en ph 0…1) y la pila de papeles */
function ssSello(x, y, z, ph) { const p = PJ(x, -y, z), s = PS(z), up = ph < .5 ? (1 - ph / .5) * 14 : (ph - .5) / .5 * 14; ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 5 * s, p[1] - (12 + up) * s, 10 * s, 4 * s); ctx.fillStyle = 'rgb(120,40,40)'; ctx.fillRect(p[0] - 2 * s, p[1] - (22 + up) * s, 4 * s, 10 * s); ctx.fillStyle = 'rgb(160,60,56)'; ctx.beginPath(); ctx.arc(p[0], p[1] - (23 + up) * s, 3.5 * s, 0, TAU); ctx.fill(); }
function ssPapeles(x, y, z, n, o = {}) { const p = PJ(x, -y, z), s = PS(z); for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? 'rgb(236,234,226)' : 'rgb(246,244,236)'; ctx.fillRect(p[0] - 10 * s + hsh(k, 1) * 1.5 * s, p[1] - (k + 1) * 1.1 * s, 20 * s, 1.1 * s); } if (o.mark) { ctx.fillStyle = 'rgba(190,40,40,.75)'; ctx.fillRect(p[0] - 5 * s, p[1] - n * 1.1 * s - 1 * s, 10 * s, 1 * s); } }
/* el vaso de café gris (el único que hay) */
function ssCafe(x, y, z, steam = 0, t = 0) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(220,220,224)'; ctx.beginPath(); ctx.moveTo(p[0] - 4 * s, p[1] - 9 * s); ctx.lineTo(p[0] + 4 * s, p[1] - 9 * s); ctx.lineTo(p[0] + 3 * s, p[1]); ctx.lineTo(p[0] - 3 * s, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(120,116,110)'; ctx.fillRect(p[0] - 3.6 * s, p[1] - 8.6 * s, 7.2 * s, 1.4 * s);
  ctx.fillStyle = 'rgb(140,140,146)'; ctx.font = `700 ${Math.max(3, 2.6 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('S.A.', p[0], p[1] - 3.4 * s);
  if (steam > .02) for (let k = 0; k < 3; k++) { const u = ((t * .6 + k / 3) % 1), q = PJ(x + Math.sin(u * 6 + k) * 2, -y - 10 - u * 14, z); ctx.fillStyle = `rgba(230,230,236,${steam * .35 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (1.4 + u * 2) * s, 0, TAU); ctx.fill(); } }
/* un farolillo de papel en la mano (o colgado): col = color del papel, on = encendido 0…1 */
function ssFarolillo(t, x, y, z, col, on = 1, seed = 0) { const sw = Math.sin(t * 2.2 + seed) * .12, top = PJ(x, -y - 20, z), s = PS(z), cx = top[0] + Math.sin(sw) * 12 * s, cy = top[1] + 14 * s;
  ctx.strokeStyle = 'rgb(60,50,44)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(cx, cy - 7 * s); ctx.stroke();
  ctx.fillStyle = cssc(on > .5 ? shc(col, .2) : shc(col, -.3)); ctx.beginPath(); ctx.ellipse(cx, cy, 7 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = cssc(shc(col, -.35)); ctx.lineWidth = Math.max(.5, .8 * s); for (const k of [-3, 0, 3]) { ctx.beginPath(); ctx.ellipse(cx, cy, 7 * s, (8 - Math.abs(k)) * s, 0, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = 'rgb(60,50,44)'; ctx.fillRect(cx - 3 * s, cy - 9 * s, 6 * s, 2 * s); ctx.fillRect(cx - 2.5 * s, cy + 7.5 * s, 5 * s, 1.6 * s);
  if (on > .02) { LGT(cx, cy, 80 * s, `${col[0]},${col[1]},${col[2]}`, .35 * on); LGF(cx, cy, 14 * s, '255,230,180', .5 * on); } }
const FAROL_COL = [[236, 90, 120], [250, 200, 70], [90, 180, 220], [120, 200, 110], [200, 120, 230], [250, 140, 40]];
/* ---------- el autobús de la línea 7 (Almagre ⇄ Ciudad Rejilla): naranja y crema, con su rótulo ---------- */
function ssBusPaint() {
  const mk2 = right => { const S = paintVehicle('bus', [232, 150, 56], 777, null, !!right), g = S.g, L = S.L, un = (cx, f) => { g.save(); if (right) { g.translate(cx, 0); g.scale(-1, 1); g.translate(-cx, 0); } f(); g.restore(); };
    g.fillStyle = 'rgb(246,236,210)'; g.fillRect(60, -176, 1000, 30); g.fillStyle = 'rgb(200,70,60)'; g.fillRect(60, -150, 1000, 6);
    un(560, () => { g.fillStyle = 'rgb(120,60,40)'; g.font = '700 24px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LÍNEA 7 · ALMAGRE ⇄ CIUDAD REJILLA', 560, -161); });
    g.fillStyle = 'rgb(30,26,24)'; g.fillRect(6, -296, 300, 26); un(156, () => { g.fillStyle = 'rgb(255,190,60)'; g.font = '700 20px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7  REJILLA', 156, -283); });
    /* la puerta delantera (dos hojas de vidrio) */
    g.fillStyle = 'rgb(60,70,80)'; g.fillRect(56, -268, 60, 226); g.strokeStyle = 'rgb(40,40,46)'; g.lineWidth = 3; g.strokeRect(56, -268, 60, 226); g.beginPath(); g.moveTo(86, -268); g.lineTo(86, -42); g.stroke();
    return S; };
  SSX.busL = mk2(false); SSX.busR = mk2(true);
}
/* el autobús en el mundo: x = centro, mira hacia dir (−1 izquierda, 1 derecha); o.door 0…1, o.lights (faros), o.v (cm/s, para las ruedas), o.inside (luz interior) */
function ssBus(t, x, z, o = {}) {
  const dir = o.dir ?? -1, S = dir < 0 ? SSX.busL : SSX.busR, x0 = x - S.L / 2, s = PS(z), bob = o.v ? Math.sin(t * 9) * .8 : 0;
  const sh = poly3([[x0, 0, z - 20], [x0 + S.L, 0, z - 20], [x0 + S.L + 30, 0, z + 60], [x0 + 30, 0, z + 60]]); if (sh) { ctx.fillStyle = 'rgba(30,32,40,.35)'; ctx.fill(sh); }
  bill(S, x0, bob, z);
  if ((o.inside ?? 0) > .02) for (let k = 0; k < 8; k++) { const xx = dir < 0 ? x0 + 60 + k * 125 : x0 + S.L - 170 - k * 125, a = PJ(xx, -270 + bob, z - 1), b = PJ(xx + 110, -190 + bob, z - 1); ctx.fillStyle = `rgba(255,226,170,${.5 * o.inside})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  const d = clamp(o.door ?? 0); if (d > .01) { const dx = dir < 0 ? x0 + 56 : x0 + S.L - 116, a = PJ(dx + 2, -266, z - 1), b = PJ(dx + 58, -44, z - 1), w = (b[0] - a[0]) * .5 * d; ctx.fillStyle = o.night ? 'rgb(40,36,34)' : 'rgb(70,64,58)'; ctx.fillRect((a[0] + b[0]) / 2 - w, a[1], 2 * w, b[1] - a[1]); if ((o.inside ?? 0) > .02) { ctx.fillStyle = `rgba(255,220,160,${.6 * o.inside})`; ctx.fillRect((a[0] + b[0]) / 2 - w, a[1], 2 * w, b[1] - a[1]); } }
  const rot = (o.v ?? 0) * t / S.wr * -dir;
  for (const wx of S.wx) { const c = PJ(x0 + wx, -S.wr + bob * 0, z), R_ = S.wr * s; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,154,162)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_ * .55, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,84,92)'; ctx.lineWidth = Math.max(1, R_ * .12); for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R_ * .5, c[1] + Math.sin(a) * R_ * .5); ctx.stroke(); } }
  if (o.lights) { const fx = dir < 0 ? x0 + 8 : x0 + S.L - 8, h = PJ(fx, -103, z - 2); LGT(h[0], h[1], 220 * s, '255,240,200', .8 * o.lights); LGF(h[0], h[1], 30 * s, '255,250,220', .9 * o.lights); const g0 = PJ(fx + dir * 500, 0, z - 40); LGT(g0[0], g0[1], 420 * s, '255,236,190', .4 * o.lights); const r = PJ(dir < 0 ? x0 + S.L - 6 : x0 + 6, -103, z - 2); LGT(r[0], r[1], 70 * s, '255,60,50', .5 * o.lights); }
}
/* la ventanilla del autobús en pantalla, con Fermín de perfil y la maletita en las rodillas: u = 1 Almagre (verde) … 0 Rejilla (gris) */
function ssBusVentana(t, u, o = {}) {
  carretera(t, u, { speed: 1.1, rain: false });
  const k = H / 1000, cell = Math.max(2, Math.round(H / 150)), bx = W * .5 - 520 * k, by = H * .74, S = SSX.busR, sc = k * .95, b = Math.abs(Math.sin(t * 7)) * 2 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const shy = by + 6 * k; ctx.fillStyle = 'rgba(20,20,26,.35)'; ctx.beginPath(); ctx.ellipse(bx + 520 * sc, shy, 560 * sc, 16 * k, 0, 0, TAU); ctx.fill();
  ctx.drawImage(S.c, bx + S.box[0] * sc, by + S.box[1] * sc - b, (S.box[2] - S.box[0]) * sc, (S.box[3] - S.box[1]) * sc);
  for (const wx of S.wx) { const cx = bx + wx * sc, cy = by - S.wr * sc, R = S.wr * sc; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,154,162)'; ctx.beginPath(); ctx.arc(cx, cy, R * .55, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,84,92)'; ctx.lineWidth = R * .12; for (let q = 0; q < 5; q++) { const a = -t * 14 + q * TAU / 5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R * .5, cy + Math.sin(a) * R * .5); ctx.stroke(); } }
  ctx.restore(); T0();
  /* Fermín, asomado a la tercera ventanilla desde delante (el autobús mira a la derecha: la carretera corre hacia la izquierda) */
  const wx0 = bx + (S.L - 60 - 2 * 125 - 110) * sc, wy1 = by - 190 * sc - b, wy0 = by - 270 * sc - b, c = elencoCanvas('fermin', o.f || {});
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(wx0, wy0, 110 * sc, wy1 - wy0); ctx.clip(); ctx.fillStyle = 'rgba(40,40,50,.5)'; ctx.fillRect(wx0, wy0, 110 * sc, wy1 - wy0);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(c, wx0 + 55 * sc - c.width * cell / 2, wy1 + 6 * cell - c.height * cell * .62, c.width * cell, c.height * cell);
  ctx.fillStyle = 'rgba(220,236,250,.16)'; ctx.fillRect(wx0, wy0, 110 * sc, wy1 - wy0); ctx.restore(); T0();
  POS.fermin = wy0 + 10 * k;
}
/* el folleto de Sinergia (lo encuentra Tito en la puerta del 4.º B): inserto a pantalla completa */
function ssFolleto(t, t0, t1) {
  insFondo([70, 50, 40]); const k = insK(), u = t - t0, rot = .03, w = 560 * k, h = 760 * k, out = clamp((t1 - t) / .4);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.translate(W / 2, H / 2 + (1 - sm(clamp(u / .6))) * 60 * k); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(214,210,200)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  /* la cuadrícula gris y las torres */
  ctx.fillStyle = 'rgb(120,124,132)'; ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 30 * k, w - 60 * k, h * .42); ctx.fillStyle = 'rgb(96,100,110)';
  for (let i = 0; i < 7; i++) { const tw = 50 * k, th = (120 + hsh(i, 2) * 120) * k, x = -w / 2 + 50 * k + i * 66 * k; ctx.fillRect(x, -h / 2 + 30 * k + h * .42 - th, tw, th); ctx.fillStyle = 'rgb(160,164,172)'; for (let r = 0; r < th / (16 * k) - 1; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x + 6 * k + c * 14 * k, -h / 2 + 30 * k + h * .42 - th + 8 * k + r * 16 * k, 8 * k, 8 * k); ctx.fillStyle = 'rgb(96,100,110)'; }
  ctx.fillStyle = 'rgb(80,78,74)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.fillText('CIUDAD REJILLA', 0, h * .06);
  ctx.font = `700 ${30 * k}px "Josefin Sans", sans-serif`; ctx.fillText('SIN SUSTOS. SIN SORPRESAS.', 0, h * .15); ctx.font = `600 ${22 * k}px "Josefin Sans", sans-serif`; ctx.fillStyle = 'rgb(110,108,104)'; ctx.fillText('Todo en su sitio · Plazas libres · Autobús 7', 0, h * .22);
  ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(-w / 2 + 30 * k, h * .34, w - 60 * k, 3 * k); ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillText('SINERGIA S.A.', 0, h * .4);
  /* la huella de Ramiro (lupa): un círculo de tinta en la esquina */
  ctx.restore(); T0();
}
