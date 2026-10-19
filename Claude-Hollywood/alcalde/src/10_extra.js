/* =====================================================================
   UN ALCALDE DE COPA · UTILERÍA: el coche de los Copete, el sombrero suelto, la carretera, el bache, el parque infantil,
   el cartel de SE BUSCA, el confeti y la gente de la plaza
   ===================================================================== */
const AX = {};
/* ---------- el sombrero de copa (el de Próspero: 12 × 36 celdas de copa, ala de 18), dibujado suelto para que pueda volar ---------- */
function hatPx(cx, by, cell, rot = 0, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, by); ctx.rotate(rot); const c = cell, sq = o.squash ?? 1;
  const crown = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(x * c), Math.round(y * c * sq), Math.ceil(w * c), Math.ceil(h * c * sq)); };
  crown(-7, -38, 14, 38, 'rgb(30,24,28)'); crown(-6, -37, 12, 36, 'rgb(40,36,44)'); crown(-5, -37, 1, 35, 'rgb(86,80,96)');
  crown(-6, -5, 12, 3, 'rgb(180,40,50)'); crown(-10, -2, 20, 3, 'rgb(30,24,28)'); crown(-9, -2, 18, 2, 'rgb(40,36,44)');
  if (o.flower) { crown(4, -6, 1, 1, 'rgb(255,140,190)'); crown(3, -5, 3, 1, 'rgb(255,140,190)'); crown(4, -4, 1, 1, 'rgb(255,140,190)'); crown(4, -5, 1, 1, 'rgb(250,214,80)'); }
  ctx.restore();
}
/* lo mismo en el mundo: (x, y del ala, z) */
function hatAt(x, y, z, rot = 0, o = {}) { const p = toPx(PJ(x, -y, z)); hatPx(p[0], p[1], pxCell('prospero', z) * (o.k ?? 1), rot, o); }
/* ---------- el coche familiar: ranchera verde menta con la baca llena de maletas; el sombrero asoma por el techo solar ---------- */
function paintCarFam() {
  const S = spr([-250, -250, 250, 4], 1.4), g = S.g;
  g.fillStyle = 'rgb(140,206,180)'; g.beginPath(); g.moveTo(-236, -30); g.lineTo(-240, -96); g.quadraticCurveTo(-236, -112, -210, -116); g.lineTo(-170, -118); g.lineTo(-140, -168); g.lineTo(150, -168); g.lineTo(186, -118); g.lineTo(220, -110); g.quadraticCurveTo(244, -104, 244, -80); g.lineTo(244, -30); g.closePath(); g.fill();
  g.fillStyle = 'rgb(110,176,150)'; g.fillRect(-240, -62, 484, 24); g.fillStyle = 'rgb(250,248,240)'; g.fillRect(-240, -70, 484, 6);
  g.fillStyle = 'rgb(60,80,96)'; for (const [x0, x1] of [[-130, -40], [-30, 60], [70, 140]]) { g.beginPath(); g.moveTo(x0, -122); g.lineTo(x0 + (x0 < -100 ? 18 : 0), -158); g.lineTo(x1 - (x1 > 120 ? 22 : 0), -158); g.lineTo(x1, -122); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(220,236,250,.3)'; g.fillRect(-120, -154, 16, 28); g.fillRect(-20, -154, 16, 28);
  for (const x of [-150, 150]) { g.fillStyle = 'rgb(24,24,28)'; g.beginPath(); g.arc(x, -30, 34, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,200,196)'; g.beginPath(); g.arc(x, -30, 14, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(250,240,170)'; g.fillRect(232, -96, 12, 14); g.fillStyle = 'rgb(220,60,60)'; g.fillRect(-242, -96, 8, 16);
  g.fillStyle = 'rgb(60,60,64)'; g.fillRect(-150, -176, 300, 6); for (const [x, w, h, c] of [[-140, 90, 40, 'rgb(170,110,70)'], [-44, 70, 52, 'rgb(90,110,170)'], [32, 100, 34, 'rgb(200,80,90)'], [-120, 60, 26, 'rgb(230,200,90)']]) { g.fillStyle = c; g.fillRect(x, -176 - h, w, h); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, -176 - h, w, 4); }
  return S;
}
/* las caras de la familia por las ventanillas (cabecitas de color: mandarina, limón, kumquat y pomelo) */
function carHeads(S) { const g = S.g; for (const [x, r, c] of [[-80, 22, 'rgb(244,140,40)'], [10, 20, 'rgb(250,222,80)'], [86, 15, 'rgb(255,160,40)'], [120, 21, 'rgb(246,164,140)']]) { g.fillStyle = c; g.beginPath(); g.arc(x, -124, r, PI, 0); g.fill(); } return S; }
/* el coche en el mundo: x, z; o.bounce (cm hacia arriba), o.hat (true: el sombrero por el techo), o.hatY (cuánto se levanta), o.hatRot */
function carFam(x, z, t, o = {}) {
  if (!AX.car) AX.car = carHeads(paintCarFam());
  const b = o.bounce ?? 0, rock = o.rock ?? 0; bill(AX.car, x, -b, z, { rot: rock, px: 0, py: -60, sx: o.flip ? -1 : 1 });
  if (o.hat !== false) hatAt(x + (o.flip ? 70 : -70), 168 + b + (o.hatY ?? 0), z - 1, o.hatRot ?? 0, { squash: o.squash });
}
/* ---------- la carretera de Rejilla a Almagre (en pantalla): u = 0 gris y lluvia … 1 verde y sol ---------- */
function carretera(t, u, o = {}) {
  const k = H / 1000, sp = o.speed ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sk = ctx.createLinearGradient(0, 0, 0, H * .62); sk.addColorStop(0, cssc(mixc([70, 76, 90], [110, 170, 230], u))); sk.addColorStop(1, cssc(mixc([130, 136, 148], [236, 236, 214], u))); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H);
  if (u > .4) { const a = (u - .4) / .6; ctx.fillStyle = `rgba(255,248,214,${a})`; ctx.beginPath(); ctx.arc(W * .8, H * .2, 40 * k, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,248,214,${a * .2})`; ctx.beginPath(); ctx.arc(W * .8, H * .2, 90 * k, 0, TAU); ctx.fill(); }
  /* colinas en tres capas (cada una más rápida) */
  [[.48, .06, .2, [100, 104, 112], [150, 190, 140]], [.55, .05, .45, [86, 90, 98], [110, 170, 100]], [.62, .04, .9, [70, 74, 82], [80, 140, 80]]].forEach(([y0, amp, par, c0, c1], L) => {
    ctx.fillStyle = cssc(mixc(c0, c1, u)); ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) { const X = x + t * 160 * par * sp * k; ctx.lineTo(x, H * (y0 - amp * (.5 + .5 * Math.sin(X * .004 / k + L * 2) * Math.sin(X * .0013 / k + L)))); } ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    if (L === 1 && u > .5) for (let i = 0; i < 14; i++) { const X = ((i * 260 * k - t * 160 * par * sp * k) % (W + 300)) + W + 300; const x = X % (W + 300) - 150, y = H * (y0 - .01); ctx.fillStyle = cssc(mixc([90, 140, 80], [60, 120, 60], i % 2), (u - .5) * 2); ctx.beginPath(); ctx.arc(x, y - 20 * k, 26 * k, 0, TAU); ctx.fill(); } });
  /* la carretera, la raya discontinua y los postes */
  ctx.fillStyle = cssc(mixc([60, 62, 68], [80, 80, 86], u)); ctx.fillRect(0, H * .7, W, H * .16); ctx.fillStyle = cssc(mixc([90, 96, 104], [120, 170, 90], u)); ctx.fillRect(0, H * .86, W, H * .14);
  ctx.fillStyle = 'rgba(240,236,200,.85)'; for (let x = -((t * 900 * sp * k) % (160 * k)); x < W; x += 160 * k) ctx.fillRect(x, H * .78, 80 * k, 6 * k);
  for (let x = -((t * 900 * sp * k) % (520 * k)); x < W + 40; x += 520 * k) { ctx.fillStyle = cssc(mixc([50, 52, 58], [110, 80, 60], u)); ctx.fillRect(x, H * .52, 8 * k, H * .18); }
  if (u < .6 && o.rain !== false) { ctx.strokeStyle = `rgba(200,214,236,${.4 * (1 - u / .6)})`; ctx.lineWidth = 1.4 * k; ctx.beginPath(); for (let i = 0; i < 110; i++) { const x = (hsh(i, 1) * W + t * 60 * k) % W, y = (hsh(i, 2) * H + t * 900 * k) % H; ctx.moveTo(x, y); ctx.lineTo(x - 6 * k, y + 22 * k); } ctx.stroke(); }
  ctx.restore(); T0();
}
/* el coche en la carretera (en pantalla): cx, cy de la base; el sombrero rebota con los baches del camino */
function carScreen(t, cx, by, cell, o = {}) {
  if (!AX.car) AX.car = carHeads(paintCarFam()); const S = AX.car, sc = cell / 3.1 * 1.0, w = (S.box[2] - S.box[0]) * sc, h = (S.box[3] - S.box[1]) * sc, b = Math.abs(Math.sin(t * 9)) * 3 * sc * (o.bump ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(S.c, cx + S.box[0] * sc, by + S.box[1] * sc - b, w, h); ctx.restore();
  hatPx(cx - 70 * sc, by - 168 * sc - b + (o.hatDy ?? 0) * sc, cell, o.hatRot ?? 0, { squash: o.squash });
}
/* ---------- la barrera de SALIDA de Ciudad Rejilla (en pantalla) ---------- */
function barreraRJ(t, x, by, k, ang) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(80,84,92)'; ctx.fillRect(x - 30 * k, by - 160 * k, 60 * k, 160 * k); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(x - 160 * k, by - 300 * k, 320 * k, 60 * k); ctx.fillStyle = 'rgb(70,70,74)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SALIDA · SINERGIA S.A.', x, by - 262 * k);
  ctx.translate(x, by - 130 * k); ctx.rotate(ang); for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgb(230,60,50)' : 'rgb(246,246,240)'; ctx.fillRect(-(i + 1) * 60 * k, -8 * k, 60 * k, 16 * k); } ctx.restore();   // la flecha apunta hacia el coche (izquierda) y sube poco
}
/* ---------- el bache de la calle Almagre: un agujero con el borde roto; fix 0…1 (relleno → parche → liso) ---------- */
const BACHE = { x: CA.END - 40, z: 960, r: 90 };   // entre dos parquímetros y lejos de los postes del primer plano
function bacheDraw(t, fix) {
  const B = BACHE, pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = B.r * (.85 + .25 * hsh(i, 5)); pts.push([B.x + Math.cos(a) * rr * 1.3, -1, B.z + Math.sin(a) * rr * .8]); }
  const P = poly3(pts); if (!P) return;
  if (fix < .5) { ctx.fillStyle = 'rgb(40,38,40)'; ctx.fill(P); ctx.strokeStyle = 'rgb(110,106,100)'; ctx.lineWidth = 2; ctx.stroke(P); const q = poly3(pts.map(p => [B.x + (p[0] - B.x) * .7, -1, B.z + (p[2] - B.z) * .7 + 10])); if (q) { ctx.fillStyle = 'rgba(80,90,110,.6)'; ctx.fill(q); } }
  ctx.fillStyle = `rgba(30,30,32,${clamp(fix * 2) * (1 - clamp((fix - .7) / .3)) * .9})`; ctx.fill(P);
}
/* la carretilla con asfalto y el rodillo de mano */
function carretilla(x, z, full) { const s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgb(200,60,50)'; ctx.beginPath(); ctx.moveTo(p[0] - 40 * s, p[1] - 44 * s); ctx.lineTo(p[0] + 40 * s, p[1] - 44 * s); ctx.lineTo(p[0] + 26 * s, p[1] - 16 * s); ctx.lineTo(p[0] - 30 * s, p[1] - 16 * s); ctx.closePath(); ctx.fill();
  if (full) { ctx.fillStyle = 'rgb(34,32,34)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 46 * s, 36 * s, 12 * s, 0, PI, 0); ctx.fill(); } ctx.fillStyle = 'rgb(30,30,30)'; ctx.beginPath(); ctx.arc(p[0] + 30 * s, p[1] - 10 * s, 10 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(110,80,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] - 36 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 80 * s, p[1] - 20 * s); ctx.stroke(); }
function rodillo(x, z) { const s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgb(250,200,40)'; ctx.fillRect(p[0] - 30 * s, p[1] - 40 * s, 60 * s, 40 * s); ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 14 * s, 30 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + 26 * s, p[1] - 36 * s); ctx.lineTo(p[0] + 60 * s, p[1] - 90 * s); ctx.stroke(); }
/* ---------- el parque infantil nuevo (en el césped del parque, x 1800…2700) ---------- */
const JUEGOS = { x: 2200, z: 520 };
function playground(t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const X = JUEGOS.x, Z = JUEGOS.z;
  /* columpios: pórtico en A y dos asientos que se mecen */
  const sw = (i) => Math.sin(t * 2.2 + i * 1.7) * .5;
  put(Z + 40, () => { ctx.globalAlpha = a; const s = PS(Z + 40), L = PJ(X - 520, -260, Z + 40), R = PJ(X - 220, -260, Z + 40); ctx.strokeStyle = 'rgb(220,70,60)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); for (const xx of [X - 520, X - 220]) { const b1 = PJ(xx - 50, 0, Z + 10), b2 = PJ(xx + 50, 0, Z + 70), tp = PJ(xx, -260, Z + 40); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(tp[0], tp[1]); ctx.lineTo(b2[0], b2[1]); } ctx.moveTo(L[0], L[1]); ctx.lineTo(R[0], R[1]); ctx.stroke();
    for (let i = 0; i < 2; i++) { const cx = X - 440 + i * 140, ang = sw(i), top = PJ(cx, -260, Z + 40), seat = [top[0] + Math.sin(ang) * 200 * s, top[1] + Math.cos(ang) * 200 * s]; ctx.strokeStyle = 'rgb(80,80,84)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(top[0] - 14 * s, top[1]); ctx.lineTo(seat[0] - 14 * s, seat[1]); ctx.moveTo(top[0] + 14 * s, top[1]); ctx.lineTo(seat[0] + 14 * s, seat[1]); ctx.stroke(); ctx.fillStyle = 'rgb(250,200,40)'; ctx.fillRect(seat[0] - 18 * s, seat[1] - 3 * s, 36 * s, 6 * s); } ctx.globalAlpha = 1; });
  /* tobogán: escalera, plataforma y la rampa azul */
  put(Z + 30, () => { ctx.globalAlpha = a; const x0 = X - 40, s = PS(Z + 30); box3({ x0: x0 - 10, x1: x0 + 60, y0: -170, y1: -160, z0: Z + 10, z1: Z + 60 }, { front: [250, 200, 40], top: [255, 220, 90] }); ctx.strokeStyle = 'rgb(60,140,220)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); for (const dz of [10, 60]) { const a1 = PJ(x0 - 10, 0, Z + dz), a2 = PJ(x0 - 10, -170, Z + dz); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); } for (let y = -30; y > -170; y -= 30) { const p = PJ(x0 - 10, y, Z + 10), q = PJ(x0 - 10, y, Z + 60); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
    const R = poly3([[x0 + 60, -165, Z + 15], [x0 + 60, -165, Z + 55], [x0 + 300, -10, Z + 55], [x0 + 300, -10, Z + 15]]); if (R) { ctx.fillStyle = 'rgb(60,140,220)'; ctx.fill(R); } const E = poly3([[x0 + 60, -175, Z + 15], [x0 + 300, -20, Z + 15], [x0 + 300, -10, Z + 15], [x0 + 60, -165, Z + 15]]); if (E) { ctx.fillStyle = 'rgb(40,110,190)'; ctx.fill(E); } ctx.globalAlpha = 1; });
  /* balancín */
  put(Z + 20, () => { ctx.globalAlpha = a; const x = X + 460, s = PS(Z + 20), ang = Math.sin(t * 1.6) * .25, c = PJ(x, -40, Z + 20); ctx.fillStyle = 'rgb(120,200,110)'; const b = PJ(x, 0, Z + 20); ctx.fillRect(b[0] - 10 * s, c[1], 20 * s, b[1] - c[1]); ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang); ctx.fillStyle = 'rgb(236,90,120)'; ctx.fillRect(-150 * s, -5 * s, 300 * s, 10 * s); ctx.restore(); ctx.globalAlpha = 1; });
  ctx.restore();
}
/* la posición de Pipa en el tobogán: sube por la escalera, se tira y vuelve a empezar (función de t) */
function pipaTobogan(t, t0) { const per = 4.2, u = ((t - t0) % per) / per, x0 = JUEGOS.x - 40; if (u < .4) { const v = u / .4; return { x: x0 - 30, y: v * 170, z: JUEGOS.z + 36, f: { happy: true, legL: Math.floor(t * 8) % 2 } }; } if (u < .5) return { x: x0 + 20, y: 172, z: JUEGOS.z + 36, f: { happy: true } }; const v = clamp((u - .5) / .25); return { x: lerp(x0 + 60, x0 + 300, v), y: lerp(170, 12, v), z: JUEGOS.z + 36, f: { wide: v > 0 && v < 1, happy: v >= 1 }, rot: v < 1 ? .55 : 0 }; }
/* ---------- el cartel de SE BUSCA en la puerta del Ayuntamiento ---------- */
function posterBusca(t, a = 1) { const z = PZ.ZA - 3, p0 = PJ(-150, -270, z), p1 = PJ(-40, -130, z), s = PS(z); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); ctx.rotate(-.04); const w = p1[0] - p0[0], h = p1[1] - p0[1];
  ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(176,64,44)'; ctx.font = `${Math.max(4, 22 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SE BUSCA', 0, -h * .22); ctx.fillText('ALCALDE/SA', 0, h * .02); ctx.fillStyle = 'rgb(60,50,46)'; ctx.font = `600 ${Math.max(3, 10 * s)}px "Caveat", cursive`; ctx.fillText('razón: aquí mismo', 0, h * .3); ctx.fillStyle = 'rgb(200,60,60)'; ctx.beginPath(); ctx.arc(0, -h * .44, 3 * s, 0, TAU); ctx.fill(); ctx.restore(); }
/* ---------- confeti (función de t: cada papelito cae desde t0 con su giro) ---------- */
function confeti(t, t0, o = {}) { const k = H / 1000, n = o.n ?? 140; if (t < t0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const st = t0 + hsh(i, 1) * (o.spread ?? 2.5), a = t - st; if (a < 0) continue; const x = hsh(i, 2) * W + Math.sin(a * 2 + i) * 30 * k, y = -20 * k + a * (120 + hsh(i, 3) * 120) * k; if (y > H + 20) continue; ctx.fillStyle = ['rgb(236,90,120)', 'rgb(250,200,70)', 'rgb(90,180,220)', 'rgb(120,200,110)', 'rgb(200,120,230)', 'rgb(250,140,40)'][i % 6]; ctx.save(); ctx.translate(x, y); ctx.rotate(a * 4 + i); ctx.fillRect(-5 * k, -3 * k * Math.abs(Math.sin(a * 6 + i)), 10 * k, 6 * k * Math.abs(Math.sin(a * 6 + i)) + 1); ctx.restore(); } ctx.restore(); }
/* ---------- la gente de la plaza: [id, x, z, opciones]; rebotan al ritmo si o.beat, parpadean solos ---------- */
function gente(put_, t, list, o = {}) { const beat = o.beat ? Math.floor(t * (o.bpm ?? 120) / 60) % 2 : 0; for (const [id, x, z, f = {}] of list) put_(z, () => { const ff = { blink: blinkAt(t, x * .01 + z), ...(o.f || {}), ...f }; const ph = ((beat + (x / 50 | 0)) % 2 + 2) % 2; if (o.beat) ff.legL = ph; pxDraw(id, ff, x, o.beat ? ph * 5 : (f.y ?? 0), z, { flip: f.flip ?? x > (o.cx ?? 0) }); if (f.mark) posMark(id, x, f.y ?? 0, z, f.mark); }); }
