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
  /* la carrocería tiene volumen: luz arriba, sombra abajo, las puertas, los tiradores, los pasos de rueda y los cromados */
  { const gr = g.createLinearGradient(0, -168, 0, -30); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(.75, 'rgba(0,40,30,0)'); gr.addColorStop(1, 'rgba(0,40,30,.28)'); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(-250, -180, 500, 160); g.restore();
    g.strokeStyle = 'rgba(40,90,70,.55)'; g.lineWidth = 2; g.beginPath(); for (const x of [-46, 64]) { g.moveTo(x, -120); g.lineTo(x, -40); } g.moveTo(-160, -120); g.lineTo(-160, -72); g.stroke(); g.fillStyle = 'rgb(220,226,224)'; for (const x of [-70, 40]) g.fillRect(x, -100, 14, 4);
    for (const x of [-150, 150]) { g.fillStyle = 'rgb(40,60,52)'; g.beginPath(); g.arc(x, -30, 40, PI, TAU); g.fill(); }
    g.fillStyle = 'rgb(214,218,220)'; g.fillRect(-246, -40, 30, 8); g.fillRect(218, -40, 30, 8); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(-246, -40, 30, 2); g.fillRect(218, -40, 30, 2);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(-136, -160); g.lineTo(140, -160); g.lineTo(140, -164); g.lineTo(-136, -164); g.fill(); }
  g.fillStyle = 'rgb(60,80,96)'; for (const [x0, x1] of [[-130, -40], [-30, 60], [70, 140]]) { g.beginPath(); g.moveTo(x0, -122); g.lineTo(x0 + (x0 < -100 ? 18 : 0), -158); g.lineTo(x1 - (x1 > 120 ? 22 : 0), -158); g.lineTo(x1, -122); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(220,236,250,.3)'; g.fillRect(-120, -154, 16, 28); g.fillRect(-20, -154, 16, 28); g.fillRect(80, -154, 10, 28);
  /* tapacubos con brillo y cubiertas con su dibujo (se pintan con las ruedas, más abajo) */
  for (const x of [-150, 150]) { g.fillStyle = 'rgb(24,24,28)'; g.beginPath(); g.arc(x, -30, 34, 0, TAU); g.fill(); g.strokeStyle = 'rgba(80,80,86,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(x, -30, 28, 0, TAU); g.stroke();
    const hg = g.createRadialGradient(x - 4, -34, 2, x, -30, 15); hg.addColorStop(0, 'rgb(250,250,246)'); hg.addColorStop(1, 'rgb(150,150,150)'); g.fillStyle = hg; g.beginPath(); g.arc(x, -30, 14, 0, TAU); g.fill(); g.fillStyle = 'rgb(110,110,110)'; g.beginPath(); g.arc(x, -30, 4, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(250,240,170)'; g.fillRect(232, -96, 12, 14); g.fillStyle = 'rgb(220,60,60)'; g.fillRect(-242, -96, 8, 16);
  g.fillStyle = 'rgb(60,60,64)'; g.fillRect(-150, -176, 300, 6); for (const [x, w, h, c] of [[-140, 90, 40, 'rgb(170,110,70)'], [-44, 70, 52, 'rgb(90,110,170)'], [32, 100, 34, 'rgb(200,80,90)'], [-120, 60, 26, 'rgb(230,200,90)']]) { g.fillStyle = c; g.fillRect(x, -176 - h, w, h); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, -176 - h, w, 4); }
  return S;
}
/* las caras de la familia por las ventanillas (cabecitas de color: mandarina, limón, kumquat y pomelo) */
function carHeads(S) { const g = S.g; for (const [x, r, c] of [[-80, 22, 'rgb(244,140,40)'], [10, 20, 'rgb(250,222,80)'], [86, 15, 'rgb(255,160,40)'], [120, 21, 'rgb(246,164,140)']]) { g.fillStyle = c; g.beginPath(); g.arc(x, -124, r, PI, 0); g.fill(); } return S; }
/* el coche en el mundo: x, z; o.bounce (cm hacia arriba), o.hat (true: el sombrero por el techo), o.hatY (cuánto se levanta), o.hatRot */
function carFam(x, z, t, o = {}) {
  if (!AX.car) AX.car = carHeads(paintCarFam());
  const b = o.bounce ?? 0, rock = o.rock ?? 0; sombraContacto(x - 225, x + 225, z - 40, z + 50, { r: 30, a: .42 * (1 - clamp(b / 60)) }); bill(AX.car, x, -b, z, { rot: rock, px: 0, py: -60, sx: o.flip ? -1 : 1 });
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
  /* el asfalto: parches, grava y grietas que pasan a la velocidad del coche; las rayas de los bordes; mojado, el cielo reflejado */
  { const off = t * 900 * sp * k, L = W + 400 * k; for (let i = 0; i < 40; i++) { const x = ((hsh(i, 1) * L - off) % L + L) % L - 200 * k, y = H * (.71 + hsh(i, 2) * .135), c = hsh(i, 3);
      if (c < .2) { ctx.fillStyle = cssc(mixc([48, 50, 56], [64, 64, 70], u)); ctx.fillRect(x, y, (60 + hsh(i, 4) * 120) * k, (8 + hsh(i, 5) * 10) * k); }
      else if (c < .45) { ctx.strokeStyle = 'rgba(30,30,34,.6)'; ctx.lineWidth = 1.4 * k; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20 * k, y + 4 * k); ctx.lineTo(x + 34 * k, y + 1 * k); ctx.lineTo(x + 52 * k, y + 6 * k); ctx.stroke(); }
      else { ctx.fillStyle = c < .75 ? 'rgba(20,20,24,.35)' : 'rgba(200,200,200,.18)'; ctx.fillRect(x, y, 3 * k, 2 * k); } }
    ctx.fillStyle = 'rgba(236,234,222,.75)'; ctx.fillRect(0, H * .708, W, 3 * k); ctx.fillRect(0, H * .848, W, 3 * k);
    if (u < .6 && o.rain !== false) { const a = .16 * (1 - u / .6), g = ctx.createLinearGradient(0, H * .7, 0, H * .86); g.addColorStop(0, `rgba(190,200,220,${a})`); g.addColorStop(.5, `rgba(190,200,220,${a * .3})`); g.addColorStop(1, `rgba(190,200,220,${a})`); ctx.fillStyle = g; ctx.fillRect(0, H * .7, W, H * .16);
      ctx.fillStyle = `rgba(210,220,236,${a * 1.4})`; for (let i = 0; i < 10; i++) { const x = ((hsh(i, 8) * L - off) % L + L) % L - 200 * k; ctx.fillRect(x, H * (.74 + hsh(i, 9) * .09), (40 + hsh(i, 10) * 90) * k, 2 * k); } } }
  ctx.fillStyle = 'rgba(240,236,200,.85)'; for (let x = -((t * 900 * sp * k) % (160 * k)); x < W; x += 160 * k) ctx.fillRect(x, H * .78, 80 * k, 6 * k);
  /* los postes del tendido, con sus dos cables combados; y el quitamiedos de chapa al borde */
  { const P = []; for (let x = -((t * 900 * sp * k) % (520 * k)); x < W + 40; x += 520 * k) P.push(x); const pc = mixc([50, 52, 58], [110, 80, 60], u);
    ctx.strokeStyle = cssc(mixc([30, 32, 38], [60, 50, 44], u), .8); ctx.lineWidth = 1.2 * k; ctx.beginPath(); for (const [dy, sag] of [[.525, .02], [.545, .022]]) { const xs = [P[0] - 520 * k, ...P, P[P.length - 1] + 520 * k]; for (let j = 0; j < xs.length - 1; j++) { ctx.moveTo(xs[j] + 4 * k, H * dy); ctx.quadraticCurveTo((xs[j] + xs[j + 1]) / 2 + 4 * k, H * (dy + sag * 2), xs[j + 1] + 4 * k, H * dy); } } ctx.stroke();
    for (const x of P) { ctx.fillStyle = cssc(pc); ctx.fillRect(x, H * .52, 8 * k, H * .18); ctx.fillStyle = cssc(shc(pc, .25)); ctx.fillRect(x, H * .52, 2.4 * k, H * .18); ctx.fillStyle = cssc(shc(pc, -.2)); ctx.fillRect(x - 10 * k, H * .528, 28 * k, 4 * k); } }
  { const g = ctx.createLinearGradient(0, H * .675, 0, H * .69), c = mixc([120, 126, 134], [176, 182, 188], u); g.addColorStop(0, cssc(shc(c, .3))); g.addColorStop(.5, cssc(c)); g.addColorStop(1, cssc(shc(c, -.3))); ctx.fillStyle = g; ctx.fillRect(0, H * .675, W, H * .015);
    ctx.fillStyle = cssc(shc(c, -.35)); for (let x = -((t * 900 * sp * k) % (130 * k)); x < W; x += 130 * k) ctx.fillRect(x, H * .675, 5 * k, H * .028); }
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
  if (fix < .5) { ctx.fillStyle = 'rgb(40,38,40)'; ctx.fill(P); ctx.strokeStyle = 'rgb(110,106,100)'; ctx.lineWidth = 2; ctx.stroke(P); const q = poly3(pts.map(p => [B.x + (p[0] - B.x) * .7, -1, B.z + (p[2] - B.z) * .7 + 10])); if (q) { ctx.fillStyle = 'rgba(80,90,110,.6)'; ctx.fill(q); }
    /* las grietas que salen del borde, la grava suelta y el cielo en el charco del fondo */
    ctx.strokeStyle = 'rgba(30,28,30,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = hsh(i, 21) * TAU, r0 = B.r * 1.05, L = 40 + hsh(i, 22) * 70; let px = B.x + Math.cos(a) * r0 * 1.3, pz = B.z + Math.sin(a) * r0 * .8; const p0 = PJ(px, -1, pz); ctx.moveTo(p0[0], p0[1]); for (let k = 1; k <= 3; k++) { px += Math.cos(a + (hsh(i, k) - .5) * .9) * L / 3 * 1.3; pz += Math.sin(a + (hsh(i, k) - .5) * .9) * L / 3 * .8; const pk = PJ(px, -1, pz); ctx.lineTo(pk[0], pk[1]); } } ctx.stroke();
    ctx.fillStyle = 'rgb(120,116,110)'; for (let i = 0; i < 18; i++) { const a = hsh(i, 31) * TAU, rr = B.r * (1.1 + hsh(i, 32) * .5), c = PJ(B.x + Math.cos(a) * rr * 1.3, -1, B.z + Math.sin(a) * rr * .8); const k = (1.2 + hsh(i, 33) * 2.4) * PS(B.z); ctx.fillRect(c[0] - k / 2, c[1] - k / 2, k, k * .7); }
    if (q) { ctx.save(); ctx.clip(q); ctx.fillStyle = 'rgba(200,214,236,.35)'; const c = PJ(B.x - 20, -1, B.z + 16); ctx.fillRect(c[0] - 40 * PS(B.z), c[1] - 2 * PS(B.z), 50 * PS(B.z), 2 * PS(B.z)); ctx.restore(); } }
  ctx.fillStyle = `rgba(30,30,32,${clamp(fix * 2) * (1 - clamp((fix - .7) / .3)) * .9})`; ctx.fill(P);
}
/* la carretilla con asfalto y el rodillo de mano */
function carretilla(x, z, full) { const s = PS(z), p = PJ(x, 0, z);
  sombraContacto(x - 80, x + 44, z - 18, z + 18, { r: 14, a: .4 });
  /* las patas y los brazos de tubo, la rueda (cubierta, llanta y buje) y la cuba roja con su borde enrollado y sus golpes */
  ctx.strokeStyle = 'rgb(70,70,76)'; ctx.lineWidth = Math.max(1, 2.6 * s); ctx.beginPath(); ctx.moveTo(p[0] - 26 * s, p[1] - 18 * s); ctx.lineTo(p[0] - 30 * s, p[1]); ctx.moveTo(p[0] + 30 * s, p[1] - 10 * s); ctx.lineTo(p[0] - 30 * s, p[1] - 18 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(30,30,30)'; ctx.beginPath(); ctx.arc(p[0] + 30 * s, p[1] - 10 * s, 10 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,170,176)'; ctx.beginPath(); ctx.arc(p[0] + 30 * s, p[1] - 10 * s, 4.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.arc(p[0] + 30 * s, p[1] - 10 * s, 1.6 * s, 0, TAU); ctx.fill();
  const tray = new Path2D(); tray.moveTo(p[0] - 40 * s, p[1] - 44 * s); tray.lineTo(p[0] + 40 * s, p[1] - 44 * s); tray.lineTo(p[0] + 26 * s, p[1] - 16 * s); tray.lineTo(p[0] - 30 * s, p[1] - 16 * s); tray.closePath();
  const g = ctx.createLinearGradient(0, p[1] - 44 * s, 0, p[1] - 16 * s); g.addColorStop(0, 'rgb(226,80,64)'); g.addColorStop(1, 'rgb(150,40,34)'); ctx.fillStyle = g; ctx.fill(tray);
  ctx.fillStyle = 'rgba(40,20,20,.35)'; ctx.beginPath(); ctx.arc(p[0] + 8 * s, p[1] - 30 * s, 4 * s, 0, TAU); ctx.arc(p[0] - 18 * s, p[1] - 24 * s, 2.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(150,110,90,.6)'; ctx.fillRect(p[0] - 12 * s, p[1] - 40 * s, 3 * s, 2 * s); ctx.fillRect(p[0] + 18 * s, p[1] - 22 * s, 4 * s, 1.6 * s);
  ctx.fillStyle = 'rgb(240,110,90)'; ctx.fillRect(p[0] - 41 * s, p[1] - 46 * s, 82 * s, 3 * s);
  if (full) { ctx.fillStyle = 'rgb(34,32,34)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 46 * s, 36 * s, 12 * s, 0, PI, 0); ctx.fill(); ctx.fillStyle = 'rgba(160,160,170,.35)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(p[0] + (hsh(k, 1) - .5) * 50 * s, p[1] - 48 * s - hsh(k, 2) * 8 * s, 1.2 * s, 0, TAU); ctx.fill(); } }
  ctx.strokeStyle = 'rgb(110,80,50)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] - 36 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 80 * s, p[1] - 20 * s); ctx.stroke(); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(p[0] - 86 * s, p[1] - 23 * s, 10 * s, 5 * s); }
function rodillo(x, z) { const s = PS(z), p = PJ(x, 0, z); sombraContacto(x - 34, x + 34, z - 16, z + 16, { r: 12, a: .45 });
  /* la máquina amarilla con su luz, la chapa con aviso, el rodillo de hierro con el asfalto pegado y la barra de empuje */
  const g = ctx.createLinearGradient(p[0] - 30 * s, 0, p[0] + 30 * s, 0); g.addColorStop(0, 'rgb(255,226,90)'); g.addColorStop(.6, 'rgb(250,200,40)'); g.addColorStop(1, 'rgb(190,140,20)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 30 * s, p[1] - 40 * s, 60 * s, 40 * s);
  ctx.fillStyle = 'rgba(255,255,230,.6)'; ctx.fillRect(p[0] - 30 * s, p[1] - 40 * s, 60 * s, 1.6 * s); for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? 'rgb(30,30,30)' : 'rgb(250,200,40)'; ctx.fillRect(p[0] - 26 * s + k * 6 * s, p[1] - 36 * s, 6 * s, 4 * s); }
  const rg = ctx.createLinearGradient(0, p[1] - 28 * s, 0, p[1]); rg.addColorStop(0, 'rgb(130,130,136)'); rg.addColorStop(.35, 'rgb(90,90,96)'); rg.addColorStop(1, 'rgb(40,40,44)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 14 * s, 30 * s, 14 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(20,20,22,.7)'; ctx.fillRect(p[0] - 22 * s, p[1] - 6 * s, 10 * s, 3 * s); ctx.fillRect(p[0] + 6 * s, p[1] - 4 * s, 12 * s, 2.4 * s);
  ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + 26 * s, p[1] - 36 * s); ctx.lineTo(p[0] + 60 * s, p[1] - 90 * s); ctx.stroke(); ctx.fillStyle = 'rgb(30,30,30)'; ctx.fillRect(p[0] + 54 * s, p[1] - 94 * s, 14 * s, 5 * s); }
/* ---------- el parque infantil nuevo (en el césped del parque, x 1800…2700) ---------- */
const JUEGOS = { x: 2200, z: 520 };
function playground(t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const X = JUEGOS.x, Z = JUEGOS.z;
  /* tubos de acero pintado con su luz (cil3 deja el alfa a 1: se repone) */
  const tubo = (A, B, r, col) => { cil3(A, B, r, col, { a }); ctx.globalAlpha = a; };
  /* columpios: pórtico en A de tubo rojo y dos asientos que se mecen; debajo, la tierra pelada por los pies */
  const sw = (i) => Math.sin(t * 2.2 + i * 1.7) * .5;
  put(Z + 72, () => { ctx.globalAlpha = a; for (let i = 0; i < 2; i++) { const cx = X - 440 + i * 140, P = poly3(Array.from({ length: 12 }, (_, k) => { const an = k / 12 * TAU; return [cx + Math.cos(an) * 70, -.3, Z + 40 + Math.sin(an) * 26]; })); if (P) { ctx.fillStyle = 'rgba(120,92,60,.4)'; ctx.fill(P); } }
    for (const xx of [X - 520, X - 220]) for (const [dx, dz] of [[-50, 10], [50, 70]]) sombraContacto(xx + dx - 6, xx + dx + 6, Z + dz - 6, Z + dz + 6, { round: true, r: 10, a: .45 });
    ctx.globalAlpha = 1; });
  put(Z + 40, () => { ctx.globalAlpha = a; const s = PS(Z + 40);
    for (const xx of [X - 520, X - 220]) { tubo([xx - 50, 0, Z + 10], [xx, -260, Z + 40], 4, [214, 70, 60]); tubo([xx + 50, 0, Z + 70], [xx, -260, Z + 40], 4, [214, 70, 60]); }
    tubo([X - 524, -262, Z + 40], [X - 216, -262, Z + 40], 4.5, [214, 70, 60]);
    for (let i = 0; i < 2; i++) { const cx = X - 440 + i * 140, ang = sw(i), top = PJ(cx, -260, Z + 40), seat = [top[0] + Math.sin(ang) * 200 * s, top[1] + Math.cos(ang) * 200 * s];
      ctx.strokeStyle = 'rgb(80,80,84)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.setLineDash([2.4 * s, 1.2 * s]); ctx.beginPath(); ctx.moveTo(top[0] - 14 * s, top[1]); ctx.lineTo(seat[0] - 14 * s, seat[1]); ctx.moveTo(top[0] + 14 * s, top[1]); ctx.lineTo(seat[0] + 14 * s, seat[1]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgb(60,60,64)'; for (const sx of [-14, 14]) ctx.fillRect(top[0] + sx * s - 2 * s, top[1] - 1 * s, 4 * s, 4 * s);
      ctx.fillStyle = 'rgb(250,200,40)'; ctx.fillRect(seat[0] - 18 * s, seat[1] - 3 * s, 36 * s, 6 * s); ctx.fillStyle = 'rgba(255,255,220,.6)'; ctx.fillRect(seat[0] - 18 * s, seat[1] - 3 * s, 36 * s, 1.2 * s); ctx.fillStyle = 'rgba(120,80,0,.5)'; ctx.fillRect(seat[0] - 18 * s, seat[1] + 1.6 * s, 36 * s, 1.4 * s); }
    ctx.globalAlpha = 1; });
  /* tobogán: postes y escalera de tubo azul, plataforma, la rampa con su brillo y sus bordes, y su sombra en la hierba */
  put(Z + 30, () => { ctx.globalAlpha = a; const x0 = X - 40, s = PS(Z + 30);
    const SH = poly3([[x0 + 60, -.3, Z + 15], [x0 + 300, -.3, Z + 15], [x0 + 300, -.3, Z + 75], [x0 + 60, -.3, Z + 75]]); if (SH) { const A = PJ(x0 + 60, 0, Z + 40), B = PJ(x0 + 300, 0, Z + 40), g = ctx.createLinearGradient(A[0], 0, B[0], 0); g.addColorStop(0, 'rgba(30,40,30,.3)'); g.addColorStop(1, 'rgba(30,40,30,.1)'); ctx.fillStyle = g; ctx.fill(SH); }
    for (const [xx, zz] of [[x0 - 10, Z + 10], [x0 - 10, Z + 60], [x0 + 60, Z + 10], [x0 + 60, Z + 60]]) sombraContacto(xx - 5, xx + 5, zz - 5, zz + 5, { round: true, r: 8, a: .45 });
    for (const dz of [10, 60]) { tubo([x0 - 10, 0, Z + dz], [x0 - 10, -176, Z + dz], 3.2, [60, 140, 220]); tubo([x0 + 60, 0, Z + dz], [x0 + 60, -176, Z + dz], 3.2, [60, 140, 220]); }
    for (let y = -30; y > -170; y -= 30) tubo([x0 - 10, y, Z + 10], [x0 - 10, y, Z + 60], 2, [190, 196, 204]);
    box3({ x0: x0 - 10, x1: x0 + 60, y0: -170, y1: -160, z0: Z + 10, z1: Z + 60 }, { front: [250, 200, 40], top: [255, 220, 90], right: [214, 166, 30] });
    tubo([x0 + 300, 0, Z + 18], [x0 + 300, -12, Z + 18], 2.6, [60, 140, 220]);
    const R = poly3([[x0 + 60, -165, Z + 15], [x0 + 60, -165, Z + 55], [x0 + 300, -10, Z + 55], [x0 + 300, -10, Z + 15]]); if (R) { const A = PJ(x0 + 60, -165, Z + 15), B = PJ(x0 + 60, -165, Z + 55), g = ctx.createLinearGradient(A[0], A[1], B[0], B[1]); g.addColorStop(0, 'rgb(70,150,226)'); g.addColorStop(.45, 'rgb(150,206,250)'); g.addColorStop(.6, 'rgb(70,150,226)'); g.addColorStop(1, 'rgb(40,110,190)'); ctx.fillStyle = g; ctx.fill(R); }
    const E = poly3([[x0 + 60, -175, Z + 15], [x0 + 300, -20, Z + 15], [x0 + 300, -10, Z + 15], [x0 + 60, -165, Z + 15]]); if (E) { ctx.fillStyle = 'rgb(40,110,190)'; ctx.fill(E); }
    const e1 = PJ(x0 + 60, -175, Z + 15), e2 = PJ(x0 + 300, -20, Z + 15); ctx.strokeStyle = 'rgba(200,236,255,.8)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(e1[0], e1[1]); ctx.lineTo(e2[0], e2[1]); ctx.stroke();
    ctx.globalAlpha = 1; });
  /* balancín: el eje sobre su pie, la tabla con asientos y asas, y su sombra */
  put(Z + 20, () => { ctx.globalAlpha = a; const x = X + 460, s = PS(Z + 20), ang = Math.sin(t * 1.6) * .25, c = PJ(x, -40, Z + 20);
    sombraContacto(x - 150, x + 150, Z + 10, Z + 30, { r: 16, a: .3 }); sombraContacto(x - 14, x + 14, Z + 10, Z + 30, { r: 8, a: .45 });
    box3({ x0: x - 10, x1: x + 10, y0: -40, y1: 0, z0: Z + 12, z1: Z + 28 }, { front: [120, 200, 110], top: [160, 226, 150], left: [90, 160, 84], right: [90, 160, 84] });
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang); ctx.fillStyle = 'rgb(236,90,120)'; ctx.fillRect(-150 * s, -5 * s, 300 * s, 10 * s); ctx.fillStyle = 'rgba(255,220,230,.6)'; ctx.fillRect(-150 * s, -5 * s, 300 * s, 1.6 * s); ctx.fillStyle = 'rgba(120,30,50,.5)'; ctx.fillRect(-150 * s, 3 * s, 300 * s, 2 * s);
    ctx.fillStyle = 'rgb(250,200,40)'; for (const sx of [-1, 1]) { ctx.fillRect(sx * 130 * s - 16 * s, -9 * s, 32 * s, 5 * s); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(sx * 104 * s - 2 * s, -24 * s, 4 * s, 20 * s); ctx.fillRect(sx * 104 * s - 8 * s, -26 * s, 16 * s, 4 * s); ctx.fillStyle = 'rgb(250,200,40)'; } ctx.restore();
    ctx.fillStyle = 'rgb(70,70,76)'; ctx.beginPath(); ctx.arc(c[0], c[1], 5 * s, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; });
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
