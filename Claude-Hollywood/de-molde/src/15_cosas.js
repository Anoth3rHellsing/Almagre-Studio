/* =====================================================================
   DE MOLDE · LAS COSAS DE LA PELÍCULA
   · el autobús de la línea 12 (Villapliego ⇄ Almagre): el de la línea 7 con otro rótulo;
   · el camión gris de Sinergia que se lleva la prensa de Cícero;
   · el quiosco de Anselmo (sin periódicos), los cascos amarillos de la obra, los sombreros de paja de los turistas;
   · la torre de alta tensión y el cable de la presa a Rejilla, que se corta.
   ===================================================================== */
const MCX = {};
function busLineaMOPaint() {
  const mk2 = right => { const S = paintVehicle('bus', [86, 130, 170], 778, null, !!right), g = S.g, un = (cx, f) => { g.save(); if (right) { g.translate(cx, 0); g.scale(-1, 1); g.translate(-cx, 0); } f(); g.restore(); };
    g.fillStyle = 'rgb(246,236,210)'; g.fillRect(60, -176, 1000, 30); g.fillStyle = 'rgb(200,160,60)'; g.fillRect(60, -150, 1000, 6);
    un(560, () => { g.fillStyle = 'rgb(40,60,90)'; g.font = '700 24px "Josefin Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LÍNEA 12 · VILLAPLIEGO ⇄ ALMAGRE (PLAYAS)', 560, -161); });
    g.fillStyle = 'rgb(30,26,24)'; g.fillRect(6, -296, 300, 26); un(156, () => { g.fillStyle = 'rgb(255,190,60)'; g.font = '700 20px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('12  ALMAGRE', 156, -283); });
    g.fillStyle = 'rgb(60,70,80)'; g.fillRect(56, -268, 60, 226); g.strokeStyle = 'rgb(40,40,46)'; g.lineWidth = 3; g.strokeRect(56, -268, 60, 226); g.beginPath(); g.moveTo(86, -268); g.lineTo(86, -42); g.stroke();
    return S; };
  MCX.busL = mk2(false); MCX.busR = mk2(true);
  /* el camión de Sinergia: furgón gris con la rejilla y el lema */
  MCX.camion = (() => { const S = paintVehicle('van', [150, 156, 166], 779, null, false), g = S.g; g.fillStyle = 'rgb(236,238,242)'; g.fillRect(190, -200, 300, 110);
    g.fillStyle = 'rgb(110,118,132)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.fillRect(212 + i * 22, -186 + j * 22, 18, 18);
    g.fillStyle = 'rgb(60,66,80)'; g.font = '700 30px "Josefin Sans", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('SINERGIA', 310, -166); g.font = '15px "Space Mono", monospace'; g.fillText('AHORA EN LA NUBE', 310, -128); return S; })();
}
LOAD_MO.push(['Llamando al autobús de la línea 12…', () => { ssBusPaint(); busLineaMOPaint(); }]);
/* el autobús de la línea 12 en el mundo (mismos parámetros que ssBus) */
function busLineaMO(t, x, z, o = {}) { const kL = SSX.busL, kR = SSX.busR; SSX.busL = MCX.busL; SSX.busR = MCX.busR; try { ssBus(t, x, z, o); } finally { SSX.busL = kL; SSX.busR = kR; } }
/* el camión en el mundo: x = centro; o.v para las ruedas; o.puerta (0…1, la trasera abierta) */
function camionMO(t, x, z, o = {}) { const S = MCX.camion, L = 520, x0 = x - L / 2, s = PS(z); const sh = poly3([[x0, 0, z - 20], [x0 + L, 0, z - 20], [x0 + L + 30, 0, z + 50], [x0 + 30, 0, z + 50]]); if (sh) { ctx.fillStyle = 'rgba(30,32,40,.35)'; ctx.fill(sh); }
  bill(S, x0, Math.sin(t * 9) * (o.v ? .8 : 0), z); for (const wx of [90, 420]) { const c = PJ(x0 + wx, -34, z), R_ = 34 * s, rot = (o.v ?? 0) * t / 34; ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,154,162)'; ctx.beginPath(); ctx.arc(c[0], c[1], R_ * .5, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,84,92)'; ctx.lineWidth = Math.max(1, R_ * .1); for (let k = 0; k < 4; k++) { const a = rot + k * PI / 2; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R_ * .5, c[1] + Math.sin(a) * R_ * .5); ctx.stroke(); } }
  if ((o.puerta ?? 0) > .01) { const a = PJ(x0 + L - 4, -210, z - 2), b = PJ(x0 + L + 60 * o.puerta, -40, z - 30); ctx.fillStyle = 'rgb(130,136,146)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } }
/* el quiosco de Anselmo: caseta verde con el toldo, las pinzas vacías y una pila de nada */
function quioscoMO(t, x, z, o = {}) { const s = PS(z); sombraContacto(x - 120, x + 120, z, z + 160, { r: 20, a: .5 });
  box3({ x0: x - 120, x1: x + 120, y0: -230, y1: 0, z0: z, z1: z + 160 }, { front: [46, 96, 70], left: [36, 76, 56], right: [36, 76, 56] });
  box3({ x0: x - 150, x1: x + 150, y0: -262, y1: -230, z0: z - 40, z1: z + 170 }, { front: [30, 66, 48], bottom: [24, 50, 36], top: [40, 86, 62] });
  { const a = PJ(x - 110, -220, z - 1), b = PJ(x + 110, -110, z - 1); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(236,230,214)'; ctx.font = `700 ${Math.max(4, 20 * s)}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PRENSA', (a[0] + b[0]) / 2, a[1] - 8 * s); }
  /* las pinzas del cordel, vacías (o con revistas viejas) */ const cuerda = PJ(x - 110, -200, z - 2), c2 = PJ(x + 110, -200, z - 2); ctx.strokeStyle = 'rgb(200,190,170)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(cuerda[0], cuerda[1]); ctx.lineTo(c2[0], c2[1]); ctx.stroke();
  for (let i = 0; i < 7; i++) { const p = PJ(x - 95 + i * 30, -200, z - 2); ctx.fillStyle = 'rgb(200,160,90)'; ctx.fillRect(p[0] - 2 * s, p[1] - 3 * s, 4 * s, 9 * s); if (i % 3 === 1) { ctx.fillStyle = ['rgb(220,80,90)', 'rgb(80,140,200)', 'rgb(240,200,80)'][i % 3]; ctx.fillRect(p[0] - 11 * s, p[1] + 6 * s, 22 * s, 30 * s); } }
  /* el mostrador y el cartel de la pizarra */ box3({ x0: x - 120, x1: x + 120, y0: -100, y1: -84, z0: z - 30, z1: z }, { front: [120, 82, 50], top: [150, 104, 64] });
  if (o.cartel) { const p = PJ(x + 170, 0, z - 30), q = s; ctx.fillStyle = 'rgb(40,30,24)'; ctx.fillRect(p[0] - 30 * q, p[1] - 90 * q, 60 * q, 80 * q); ctx.fillStyle = 'rgb(40,46,44)'; ctx.fillRect(p[0] - 26 * q, p[1] - 86 * q, 52 * q, 56 * q); ctx.fillStyle = 'rgba(240,240,230,.9)'; ctx.font = `600 ${Math.max(4, 12 * q)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText(o.cartel[0], p[0], p[1] - 66 * q); ctx.fillText(o.cartel[1], p[0], p[1] - 48 * q); } }
/* un casco de obra amarillo sobre la cabeza (sale de la caja del sprite) */
function cascoMO(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = Math.max(10, Math.round(C.w * .7)), x0 = Math.round(C.x - w * c / 2), y0 = Math.round(C.y - 3 * c);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(x0 - c, y0 - c, (w + 2) * c, 5 * c); ctx.fillStyle = 'rgb(246,200,40)'; ctx.fillRect(x0, y0, w * c, 3 * c); ctx.fillRect(x0 + c, y0 - c, (w - 2) * c, c); ctx.fillStyle = 'rgb(255,236,140)'; ctx.fillRect(x0 + c, y0, 2 * c, c);
  ctx.fillStyle = 'rgb(220,170,30)'; ctx.fillRect(x0 - 2 * c, y0 + 2 * c, (w + 4) * c, c); ctx.restore(); T0(); }
/* el sombrero de paja del turista */
function pajaMO(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = Math.max(12, Math.round(C.w * .9)), x0 = Math.round(C.x - w * c / 2), y0 = Math.round(C.y - 2 * c);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(x0 - 3 * c, y0 + c, (w + 6) * c, 3 * c); ctx.fillStyle = 'rgb(236,206,130)'; ctx.fillRect(x0 - 2 * c, y0 + 2 * c, (w + 4) * c, c); ctx.fillRect(x0 + 2 * c, y0 - 2 * c, (w - 4) * c, 4 * c);
  ctx.fillStyle = 'rgb(200,60,60)'; ctx.fillRect(x0 + 2 * c, y0 + c, (w - 4) * c, c); ctx.restore(); T0(); }
/* la torre de alta tensión (celosía de acero) y el cable que se va a Rejilla; o.cut (0…1): el cable cortado cae */
function torreMO(t, x, z, h, o = {}) { const s = PS(z), base = 140, top = 30; ctx.strokeStyle = 'rgb(110,114,124)'; ctx.lineWidth = Math.max(1, 5 * s);
  const P = (u, side) => PJ(x + side * lerp(base, top, u), -h * u, z);
  for (const sd of [-1, 1]) { const a = P(0, sd), b = P(1, sd); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.lineWidth = Math.max(1, 2.4 * s); for (let k = 0; k < 8; k++) { const u0 = k / 8, u1 = (k + 1) / 8, a = P(u0, -1), b = P(u1, 1), c = P(u0, 1), d = P(u1, -1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
  /* las crucetas y los aisladores */ ctx.lineWidth = Math.max(1, 5 * s); for (const yy of [h * .78, h]) { const a = PJ(x - 260, -yy, z), b = PJ(x + 260, -yy, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); for (const dx of [-240, 240]) { const q = PJ(x + dx, -yy, z); ctx.fillStyle = 'rgb(160,200,180)'; ctx.fillRect(q[0] - 3 * s, q[1], 6 * s, 22 * s); } }
  /* el letrero de Sinergia en la torre */ { const a = PJ(x - 70, -h * .4, z - 1); ctx.fillStyle = 'rgb(236,238,242)'; ctx.fillRect(a[0], a[1], 140 * s, 60 * s); ctx.fillStyle = 'rgb(60,66,80)'; ctx.font = `700 ${Math.max(4, 20 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA', a[0] + 70 * s, a[1] + 22 * s); ctx.font = `${Math.max(3, 10 * s)}px "Space Mono", monospace`; ctx.fillText('LÍNEA A REJILLA', a[0] + 70 * s, a[1] + 44 * s); } }
/* los cables entre dos puntos 3D, combados; cut: desde el corte, la mitad lejana cae colgando */
function cableMO(a, b, sag, cut = 0, t = 0) { const N = 24, pts = []; for (let i = 0; i <= N; i++) { const u = i / N; let x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(u * PI) * sag, z = lerp(a[2], b[2], u);
    if (cut > 0 && u < .5) { const d = (.5 - u) / .5; y += cut * d * (sag * 2 + 600) * (1 - d * .3) + Math.sin(t * 6 + u * 9) * 10 * cut * (1 - cut); } pts.push(PJ(x, y, z)); }
  ctx.strokeStyle = 'rgb(30,30,36)'; ctx.lineWidth = Math.max(1, 3 * PS(a[2])); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= N; i++) { if (cut > .02 && i === N / 2 + 1) { ctx.stroke(); ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); } else ctx.lineTo(pts[i][0], pts[i][1]); } ctx.stroke(); }
/* ---------- la maquinaria de las obras de la calle Almagre ---------- */
/* la excavadora: orugas, cabina con su ventanilla y el brazo con la cuchara (que cava con t) */
function excavadoraMO(t, x, z, o = {}) { sombraContacto(x - 150, x + 150, z - 60, z + 60, { r: 30, a: .5 }); const s = PS(z), ph = t * .9 + (o.ph ?? 0), sw = Math.sin(ph) * .35, P = (dx, dy) => PJ(x + dx, dy, z);
  /* orugas */ { const a = P(-150, -60), b = P(150, 0); ctx.fillStyle = 'rgb(40,40,44)'; ctx.beginPath(); ctx.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 24 * s); ctx.fill(); ctx.fillStyle = 'rgb(80,80,86)'; for (let k = 0; k < 9; k++) { const q = P(-132 + k * 33 + (t * 20 % 33), -30); ctx.beginPath(); ctx.arc(q[0], q[1], 9 * s, 0, TAU); ctx.fill(); } }
  /* cuerpo y cabina */ const yb = -60; { const a = P(-130, yb - 90), b = P(120, yb); ctx.fillStyle = 'rgb(236,176,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(200,140,30)'; ctx.fillRect(a[0], b[1] - 14 * s, b[0] - a[0], 14 * s);
    const c = P(-100, yb - 220), d = P(10, yb - 90); ctx.fillStyle = 'rgb(236,176,40)'; ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]); ctx.fillStyle = 'rgb(150,200,230)'; ctx.fillRect(c[0] + 12 * s, c[1] + 14 * s, d[0] - c[0] - 24 * s, (d[1] - c[1]) * .55); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(c[0] + 16 * s, c[1] + 16 * s, 10 * s, (d[1] - c[1]) * .5);
    ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(P(-128, yb - 112)[0], P(0, yb - 112)[1], 20 * s, 22 * s); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `700 ${Math.max(3, 16 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE', P(60, 0)[0], P(0, yb - 40)[1]); }
  /* el brazo (dos tramos) y la cuchara */ const j0 = P(100, yb - 80), a1 = -.9 + sw * .5, L1 = 190 * s, j1 = [j0[0] + Math.cos(a1) * L1, j0[1] + Math.sin(a1) * L1], a2 = .9 + sw, L2 = 150 * s, j2 = [j1[0] + Math.cos(a2) * L2, j1[1] + Math.sin(a2) * L2];
  ctx.strokeStyle = 'rgb(220,160,36)'; ctx.lineCap = 'round'; ctx.lineWidth = 20 * s; ctx.beginPath(); ctx.moveTo(j0[0], j0[1]); ctx.lineTo(j1[0], j1[1]); ctx.lineTo(j2[0], j2[1]); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(j0[0] + 6 * s, j0[1] + 10 * s); ctx.lineTo((j0[0] + j1[0]) / 2, (j0[1] + j1[1]) / 2 + 12 * s); ctx.stroke();
  ctx.save(); ctx.translate(j2[0], j2[1]); ctx.rotate(a2 + .4); ctx.fillStyle = 'rgb(70,70,74)'; ctx.beginPath(); ctx.moveTo(0, -14 * s); ctx.lineTo(44 * s, -10 * s); ctx.lineTo(40 * s, 22 * s); ctx.lineTo(0, 16 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(140,110,80)'; ctx.fillRect(6 * s, -10 * s, 30 * s, 10 * s * (.5 + .5 * Math.sin(ph))); ctx.restore(); }
/* la apisonadora: rodillo delantero, cabina con toldo; avanza y retrocede despacio */
function apisonadoraMO(t, x0, z, o = {}) { const s = PS(z), x = x0 + Math.sin(t * .25) * 160, P = (dx, dy) => PJ(x + dx, dy, z); sombraContacto(x - 140, x + 120, z - 50, z + 50, { r: 26, a: .5 });
  { const c = P(-90, -55); ctx.fillStyle = 'rgb(110,112,120)'; ctx.beginPath(); ctx.arc(c[0], c[1], 55 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(70,72,80)'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.arc(c[0], c[1], 40 * s, t * .8, t * .8 + 1.4); ctx.stroke(); }
  { const a = P(-50, -130), b = P(110, -30); ctx.fillStyle = 'rgb(230,90,50)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const c = P(40, -230), d = P(110, -130); ctx.fillStyle = 'rgb(50,50,56)'; ctx.fillRect(c[0], c[1], 4 * s, d[1] - c[1]); ctx.fillRect(d[0] - 4 * s, c[1], 4 * s, d[1] - c[1]); ctx.fillStyle = 'rgb(240,230,200)'; ctx.fillRect(c[0] - 10 * s, c[1] - 8 * s, d[0] - c[0] + 20 * s, 10 * s); }
  { const c = P(80, -36); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(c[0], c[1], 36 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(140,140,146)'; ctx.beginPath(); ctx.arc(c[0], c[1], 14 * s, 0, TAU); ctx.fill(); } }
/* chispas de una radial (soldador) */
function chispasMO(t, x, y, z, k = 1) { const s = PS(z), p = PJ(x, y, z); for (let i = 0; i < 14; i++) { const u = ((t * 3 + hsh(i, 1)) % 1), a = -.6 - hsh(i, 2) * 1.8, r = u * (40 + hsh(i, 3) * 60) * s; ctx.fillStyle = `rgba(255,${200 + hsh(i, 4) * 55},120,${(1 - u) * k})`; ctx.fillRect(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r + u * u * 30 * s, 2.5 * s, 2.5 * s); } LGT(p[0], p[1], 80 * s, '255,220,150', .5 * k); }
/* la zanja en la calzada: tierra removida, el borde de asfalto roto y un tubo nuevo dentro */
function zanjaMO(x0, x1, z0, z1) { const P = poly3([[x0, -1, z0], [x1, -1, z0], [x1, -1, z1], [x0, -1, z1]]); if (P) { ctx.fillStyle = 'rgb(110,84,60)'; ctx.fill(P); } const Q = poly3([[x0 + 20, -.5, z0 + 20], [x1 - 20, -.5, z0 + 20], [x1 - 20, -.5, z1 - 20], [x0 + 20, -.5, z1 - 20]]); if (Q) { ctx.fillStyle = 'rgb(60,44,32)'; ctx.fill(Q); }
  cil3([x0 + 40, -6, (z0 + z1) / 2], [x1 - 40, -6, (z0 + z1) / 2], 12, [70, 120, 170]); }
/* todo junto: la calle Almagre en obras (para el paseo) */
function obrasCalleMO(put_, t) { const Z = CA.ZF;
  put_(Z - 40, () => andamioMO(7280, 8280, Z - 40, 900)); put_(Z - 44, () => { const p = PJ(7780, -520, Z - 44), s = PS(Z); ctx.fillStyle = 'rgba(40,120,80,.55)'; ctx.fillRect(p[0] - 480 * s, p[1] - 380 * s, 960 * s, 380 * s); ctx.fillStyle = 'rgb(250,250,240)'; ctx.font = `700 ${Math.max(4, 38 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('ALMAGRE SE RENUEVA', p[0], p[1] - 180 * s); });
  put_(1000, () => zanjaMO(8200, 9500, 900, 1080)); for (const [x, z] of [[8150, 880], [9550, 880], [8150, 1100], [9550, 1100]]) put_(z, () => vallaMO(x, z)); for (const x of [8000, 8600, 9200, 9700]) put_(860, () => conoMO(x, 860));
  put_(990, () => excavadoraMO(t, 9900, 990)); put_(840, () => apisonadoraMO(t, 10700, 840)); put_(1280, () => hormigoneraMO(t, 7700, 1280)); put_(1240, () => adoquinesMO(10200, 1240, 4));
  for (const [id, x, z, i] of [['ivan', 8500, 990, 0], ['nora', 8900, 1010, 1], ['lucia', 9250, 980, 2]]) { const f = { happy: i !== 1, legL: Math.floor(t * 2 + i) % 2 }; vecTP(put_, t, id, f, x, z, { y: -20, flip: i === 1, after: () => { cascoMO(id, f, x, -20, z, { flip: i === 1 }); if (i === 1) chispasMO(t, x + 40, -10, z - 1, Math.floor(t * 1.5) % 2); } }); } }
