/* =====================================================================
   AGUA PASADA · UTILERÍA Y EFECTOS (todo función de t, sin estado)
   la lluvia que no para (intensidad por tiempo), salpicaduras y charcos con ondas, relámpagos,
   el sobre mojado con lacre de gota, los expedientes con el sello, la linterna de Lina, sacos de arena,
   monedas de Tarifa, folios de Dúplex, la llave maestra de la presa, chorros, y los insertos
   (el sello de la gota, el corcho con los siete sobres, el acta de A.L.M.A., la placa).
   ===================================================================== */
const GOTA_C = [60, 120, 200];
/* cuánto llueve en cada momento de la película (0…1): sube durante los actos y para cuando cae la última gota */
function lluviaK(t) { if (t < 100) return .25 + .25 * seg(t, 0, 100); if (t < LLU_FIN) return clamp(.5 + .5 * seg(t, 100, 860)); return 1 - seg(t, LLU_FIN, LLU_FIN + 2.5); }
/* lluvia en el mundo: rayas que caen en tres capas de profundidad delante de la cámara (con viento) */
function lluvia3D(t, k = 1, o = {}) { if (k < .02) return; const n = Math.round((o.n ?? 260) * k), wind = o.wind ?? .18, col = o.col || '200,214,236';
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const z = CAM.z + 60 + hsh(i, 1) * (o.depth ?? 1600), sp = 900 + hsh(i, 2) * 300, L = 30 + hsh(i, 3) * 30, span = 1400 * (z - CAM.z) / 600;
    const x = CAM.x + (hsh(i, 4) - .5) * span * 2, y0 = -((hsh(i, 5) * 1400 + t * sp) % 1400) + (CAM.y + 700) , p = PJ(x + wind * y0, y0, z), q = PJ(x + wind * (y0 - L), y0 - L, z), s = PS(z);
    ctx.strokeStyle = `rgba(${col},${(.18 + .3 * hsh(i, 6)) * Math.min(1, s * .8)})`; ctx.lineWidth = Math.max(.5, .7 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  ctx.restore(); }
/* salpicaduras en el suelo (y = 0) en una caja B {x0,x1,z0,z1}: coronitas que nacen y se abren */
function salpicaduras(t, B, k = 1, o = {}) { if (k < .02) return; const n = Math.round((o.n ?? 70) * k), y = o.y ?? 0;
  for (let i = 0; i < n; i++) { const per = .5 + hsh(i, 1) * .5, ph = ((t + hsh(i, 2) * per) % per) / per, cyc = Math.floor((t + hsh(i, 2) * per) / per), x = B.x0 + hsh(i + cyc * 13, 3) * (B.x1 - B.x0), z = B.z0 + hsh(i + cyc * 17, 4) * (B.z1 - B.z0);
    if (z - CAM.z < 30) continue; const p = PJ(x, y, z), s = PS(z), r = (2 + ph * 9) * s; ctx.strokeStyle = `rgba(220,232,250,${.55 * (1 - ph)})`; ctx.lineWidth = Math.max(.5, .7 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .3, 0, 0, TAU); ctx.stroke();
    if (ph < .3) { ctx.fillStyle = `rgba(230,240,255,${.6 * (1 - ph / .3)})`; for (let k2 = -1; k2 <= 1; k2++) ctx.fillRect(p[0] + k2 * 3 * s, p[1] - (4 + ph * 20) * s * (1 - Math.abs(k2) * .3), Math.max(.6, s), Math.max(.6, s)); } } }
/* un charco con reflejo de color (luz) y ondas de gotas */
function charcoLluvia(t, x, z, rx, rz, o = {}) { const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; pts.push([x + Math.cos(a) * rx * (1 + .1 * Math.sin(i * 2.1 + x)), -.5, z + Math.sin(a) * rz * (1 + .1 * Math.cos(i * 1.7))]); } const P = poly3(pts); if (!P) return;
  ctx.fillStyle = cssc(o.col || [40, 48, 66], o.a ?? .55); ctx.fill(P); if (o.glow) { ctx.save(); ctx.clip(P); const c = PJ(x + (o.gx ?? 0), -.5, z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rx * PS(z)); g.addColorStop(0, cssc(o.glow, .55)); g.addColorStop(1, cssc(o.glow, 0)); ctx.fillStyle = g; ctx.fillRect(c[0] - rx * PS(z), c[1] - rx * PS(z), 2 * rx * PS(z), 2 * rx * PS(z)); ctx.restore(); }
  ctx.save(); ctx.clip(P); const k = o.rain ?? 1; for (let i = 0; i < 6 * k; i++) { const per = .9, ph = ((t + hsh(i, x) * per) % per) / per, cyc = Math.floor((t + hsh(i, x) * per) / per), q = PJ(x + (hsh(i + cyc * 7, 2) - .5) * rx * 1.6, -.6, z + (hsh(i + cyc * 5, 3) - .5) * rz * 1.6), r = (2 + ph * 14) * PS(z);
    ctx.strokeStyle = `rgba(220,232,250,${.5 * (1 - ph)})`; ctx.lineWidth = Math.max(.5, .6 * PS(z)); ctx.beginPath(); ctx.ellipse(q[0], q[1], r, r * .3, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
/* relámpagos: destellos a ciertos tiempos (lista), con su doble parpadeo */
const relampago = (t, list) => { let a = 0; for (const t0 of list) { const d = t - t0; if (d < 0 || d > .7) continue; a = Math.max(a, d < .08 ? 1 : d < .16 ? .2 : d < .24 ? .8 : (1 - (d - .24) / .46) * .4); } return a; };
function flashRelampago(a, col = '230,236,255') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(${col},${.55 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* el rayo dibujado en el cielo (px), en zigzag con ramas */
function rayoCielo(t0, t, x0, k = 1) { const d = t - t0; if (d < 0 || d > .3) return; const a = d < .08 ? 1 : .5 * (1 - (d - .08) / .22); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(240,244,255,${a})`; ctx.lineWidth = 3 * U * k; ctx.shadowColor = 'rgba(180,200,255,.9)'; ctx.shadowBlur = 18 * U;
  let x = x0 * W, y = 0; ctx.beginPath(); ctx.moveTo(x, y); for (let i = 0; i < 9; i++) { x += (hsh(i, t0) - .5) * W * .06; y += H * .055; ctx.lineTo(x, y); if (i === 3) { ctx.moveTo(x, y); ctx.lineTo(x + W * .05, y + H * .1); ctx.moveTo(x, y); } } ctx.stroke(); ctx.restore(); T0(); }
/* ---------- el sobre mojado con el lacre de la gota ---------- */
function lacreGota(g, x, y, r, col = GOTA_C) { g.fillStyle = cssc(shc(col, -.2)); g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, rr = r * (1 + .12 * Math.sin(i * 3.1)); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); g.fillStyle = cssc(col); g.beginPath(); g.arc(x, y, r * .78, 0, TAU); g.fill();
  g.fillStyle = cssc(shc(col, .55)); g.beginPath(); g.moveTo(x, y - r * .55); g.bezierCurveTo(x + r * .35, y - r * .05, x + r * .3, y + r * .42, x, y + r * .42); g.bezierCurveTo(x - r * .3, y + r * .42, x - r * .35, y - r * .05, x, y - r * .55); g.fill(); }
function sobreW(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-13 * s, -8 * s, 26 * s, 16 * s); ctx.strokeStyle = 'rgba(120,100,80,.6)'; ctx.lineWidth = Math.max(.5, .5 * s); ctx.beginPath(); ctx.moveTo(-13 * s, -8 * s); ctx.lineTo(0, 2 * s); ctx.lineTo(13 * s, -8 * s); ctx.stroke();
  ctx.fillStyle = 'rgba(120,150,190,.25)'; ctx.beginPath(); ctx.ellipse(5 * s, 4 * s, 7 * s, 4 * s, .3, 0, TAU); ctx.fill(); lacreGota(ctx, 0, 2 * s, 3.4 * s); ctx.restore(); }
/* ---------- un expediente (carpeta con lomo de color y el sello de la gota) ---------- */
function expedienteW(x, y, z, col, o = {}) { const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0); ctx.fillStyle = cssc(col); ctx.fillRect(-15 * s, -11 * s, 30 * s, 22 * s); ctx.fillStyle = 'rgb(244,238,222)'; ctx.fillRect(-13 * s, -9 * s, 26 * s, 18 * s);
  ctx.fillStyle = 'rgba(60,60,70,.6)'; for (let k = 0; k < 4; k++) ctx.fillRect(-10 * s, -5 * s + k * 3 * s, 14 * s, .7 * s); if (o.sello) lacreGota(ctx, 7 * s, 4 * s, 3.6 * s); ctx.restore(); }
/* ---------- la linterna: cono de luz de A a B (px de dispositivo) y la mancha donde da ---------- */
function linterna(A, B, k = 1, wid = 1) { if (k < .02) return; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), w1 = L * .28 * wid;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.translate(A[0], A[1]); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(255,244,214,${.32 * k})`); g.addColorStop(1, `rgba(255,236,200,${.06 * k})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -3 * U); ctx.lineTo(L, -w1); ctx.lineTo(L, w1); ctx.lineTo(0, 3 * U); ctx.closePath(); ctx.fill();
  const rg = ctx.createRadialGradient(L, 0, 0, L, 0, w1 * 1.3); rg.addColorStop(0, `rgba(255,246,220,${.55 * k})`); rg.addColorStop(1, 'rgba(255,240,210,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(L, 0, w1 * .5, w1 * 1.3, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* ---------- sacos de arena (arpillera con su atadura) ---------- */
function saco(x, y, z, k = 1, rot = 0) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(176,150,104)'; ctx.beginPath(); ctx.ellipse(0, -8 * s, 24 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(206,182,134)'; ctx.beginPath(); ctx.ellipse(-4 * s, -11 * s, 18 * s, 5 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(110,90,60,.6)'; ctx.lineWidth = Math.max(.5, .6 * s); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 8 * s, -16 * s); ctx.lineTo(i * 8 * s, -1 * s); ctx.stroke(); } ctx.fillStyle = 'rgb(120,96,62)'; ctx.fillRect(20 * s, -11 * s, 4 * s, 6 * s); ctx.restore(); }
/* una fila de sacos apilados (dique) de A a B en el suelo; n0 = cuántos hay (crece) */
function filaSacos(put_, A, B, n0, filas = 2) { const N = Math.floor(n0); for (let i = 0; i < N; i++) { const f = Math.floor(i / 12), j = i % 12; if (f >= filas) break; const u = (j + (f % 2) * .5) / 12, x = lerp(A[0], B[0], u), z = lerp(A[1], B[1], u) - f * 2; put_(z, () => saco(x, f * 15, z, 1, (hsh(i, 3) - .5) * .12)); } }
/* ---------- monedas de Don Tarifa (salen a chorro) ---------- */
function monedasChorro(t, t0, A, B, k = 1, n = 30) { const a = t - t0; if (a < 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const st = hsh(i, 1) * 1.6, aa = (a - st); if (aa < 0) continue; const u = (aa * 1.4) % 1, x = lerp(A[0], B[0], u) + (hsh(i, 2) - .5) * 30 * U, y = lerp(A[1], B[1], u) - Math.sin(u * PI) * 80 * U * (.6 + hsh(i, 3) * .6), r = 5 * U * k, sq = Math.abs(Math.cos(aa * 9 + i));
    ctx.fillStyle = 'rgb(236,196,80)'; ctx.beginPath(); ctx.ellipse(x, y, r * sq + .5, r, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(180,140,40)'; ctx.fillRect(x - .5, y - r * .4, 1, r * .8); } ctx.restore(); T0(); }
/* ---------- la llave maestra: rueda de hierro de radios (vertical, mirando a cámara), girada ang ---------- */
function llaveMaestra(t, x, y, z, R, ang, o = {}) { const c = PJ(x, -y, z), s = PS(z), r = R * s;
  /* el pedestal */ const b0 = PJ(x, 0, z + 20); ctx.fillStyle = 'rgb(60,62,66)'; ctx.fillRect(b0[0] - 18 * s, c[1], 36 * s, b0[1] - c[1]); ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(b0[0] - 18 * s, c[1], 8 * s, b0[1] - c[1]);
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.strokeStyle = o.ice ? 'rgb(196,224,240)' : 'rgb(150,60,48)'; ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,180,.35)'; ctx.lineWidth = r * .03; ctx.beginPath(); ctx.arc(0, 0, r * 1.02, -2.4, -1.2); ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ctx.strokeStyle = 'rgb(46,46,50)'; ctx.lineWidth = r * .08; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .16, Math.sin(a) * r * .16); ctx.lineTo(Math.cos(a) * r * .95, Math.sin(a) * r * .95); ctx.stroke();
    ctx.fillStyle = 'rgb(120,48,40)'; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.1, Math.sin(a) * r * 1.1, r * .07, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(70,70,76)'; ctx.beginPath(); ctx.arc(0, 0, r * .2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,180,120)'; ctx.font = `700 ${Math.max(3, r * .1)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ABRIR ←  → CERRAR', 0, r * .55);
  ctx.restore(); }
/* ---------- un chorro de agua a presión de A a B (px), con espuma ---------- */
function chorroAgua(t, A, B, k = 1, wid = 1) { if (k < .02) return; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), w0 = 10 * U * wid, w1 = 40 * U * wid;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(A[0], A[1]); ctx.rotate(ang); const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(190,230,250,${.9 * k})`); g.addColorStop(1, `rgba(230,246,255,${.5 * k})`); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, -w0); for (let i = 0; i <= 12; i++) { const u = i / 12; ctx.lineTo(u * L, -lerp(w0, w1, u) + Math.sin(u * 20 - t * 30) * 3 * U); } for (let i = 12; i >= 0; i--) { const u = i / 12; ctx.lineTo(u * L, lerp(w0, w1, u) + Math.sin(u * 20 - t * 30 + 1) * 3 * U); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${.8 * k})`; for (let i = 0; i < 24; i++) { const u = ((t * 2.4 + hsh(i, 1)) % 1), y = (hsh(i, 2) - .5) * 2 * lerp(w0, w1, u); ctx.beginPath(); ctx.arc(u * L, y, (1.5 + hsh(i, 3) * 3) * U, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* ---------- la gota del Grifo cae en el cubo (reloj de la Dirección) ---------- */
function gotaCae(t, x, y0, y1, z, per = 1) { const ph = (t % per) / per, y = lerp(y0, y1, ph * ph), p = PJ(x, y, z), s = PS(z); ctx.fillStyle = 'rgba(170,220,240,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.2 * s, 3.2 * s, 0, 0, TAU); ctx.fill();
  if (ph > .9) { const q = PJ(x, y1, z), r = (ph - .9) * 10 * 8 * s; ctx.strokeStyle = 'rgba(190,230,250,.7)'; ctx.lineWidth = Math.max(.5, s * .6); ctx.beginPath(); ctx.ellipse(q[0], q[1], r, r * .3, 0, 0, TAU); ctx.stroke(); } }
/* ---------- insertos ---------- */
/* el expediente abierto con el sello: «visto: el día antes» */
function insSello(t, a, caso, fecha, ant, k0 = 0) { const k = insK(); fill('#14181e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.02 + k0 * .01); const w = 820 * k, h = 560 * k;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(206,170,110)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 30 * k, w - 60 * k, h - 60 * k);
  ctx.fillStyle = 'rgb(40,40,50)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.fillText('A.G.U.A. · EXPEDIENTE', -w / 2 + 70 * k, -h / 2 + 90 * k);
  ctx.font = `700 ${22 * k}px "Space Mono", monospace`; ctx.fillText('CASO: ' + caso, -w / 2 + 70 * k, -h / 2 + 150 * k); ctx.fillText('CRIMEN: ' + fecha, -w / 2 + 70 * k, -h / 2 + 194 * k);
  ctx.fillStyle = 'rgb(110,110,120)'; for (let i = 0; i < 6; i++) ctx.fillRect(-w / 2 + 70 * k, -h / 2 + (250 + i * 30) * k, (380 + hsh(i, 3) * 200) * k, 6 * k);
  /* el sello azul de la gota, con su fecha (un día antes) */ const sx = w / 2 - 190 * k, sy = h / 2 - 160 * k, sa = clamp((t - ant) / .4);
  if (sa > 0) { ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.2); ctx.globalAlpha = a * sa; ctx.strokeStyle = 'rgb(50,100,190)'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.arc(0, 0, 100 * k, 0, TAU); ctx.stroke(); ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(0, 0, 86 * k, 0, TAU); ctx.stroke(); lacreGota(ctx, 0, -10 * k, 40 * k, [50, 100, 190]);
    ctx.fillStyle = 'rgb(50,100,190)'; ctx.textAlign = 'center'; ctx.font = `700 ${17 * k}px "Space Mono", monospace`; ctx.fillText('VISTO · DIRECCIÓN', 0, 52 * k); ctx.font = `700 ${15 * k}px "Space Mono", monospace`; ctx.fillText(ant ? 'EL DÍA ANTES' : '', 0, 72 * k); ctx.restore(); }
  ctx.restore(); T0(); }
/* el corcho con los siete sobres unidos con hilo rojo a la gota del centro */
function insCorcho(t, a, n = 7) { const k = insK(); fill('#20160e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); const w = 1300 * k, h = 760 * k;
  ctx.fillStyle = 'rgb(176,128,80)'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 900; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '120,80,40' : '220,170,120'},.5)`; ctx.fillRect(-w / 2 + hsh(i, 2) * w, -h / 2 + hsh(i, 3) * h, 3 * k, 3 * k); }
  ctx.strokeStyle = 'rgb(90,60,40)'; ctx.lineWidth = 22 * k; ctx.strokeRect(-w / 2, -h / 2, w, h);
  const N = Math.min(n, Math.floor(clamp((t % 1000) * 0 + 1) * 7)), POS7 = [[-.36, -.3], [0, -.36], [.36, -.3], [-.4, .1], [.4, .1], [-.2, .36], [.2, .36]], NOM = ['GRAZNAR', 'SE NADA', 'TRAER', 'REJILLA', 'ESTANQUE', 'PLANTA 99', 'PATO DE ORO'];
  lacreGota(ctx, 0, 0, 46 * k, [50, 100, 190]);
  for (let i = 0; i < n; i++) { const [px, py] = POS7[i], x = px * w, y = py * h; ctx.strokeStyle = 'rgb(200,30,40)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(0, 0); ctx.stroke(); }
  for (let i = 0; i < n; i++) { const [px, py] = POS7[i], x = px * w, y = py * h; ctx.save(); ctx.translate(x, y); ctx.rotate((hsh(i, 9) - .5) * .2); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-90 * k, -56 * k, 180 * k, 112 * k); ctx.strokeStyle = 'rgba(120,100,80,.6)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.moveTo(-90 * k, -56 * k); ctx.lineTo(0, 10 * k); ctx.lineTo(90 * k, -56 * k); ctx.stroke(); lacreGota(ctx, 0, 14 * k, 22 * k);
    ctx.fillStyle = 'rgb(60,50,40)'; ctx.font = `700 ${15 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(NOM[i], 0, 46 * k); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.arc(0, -50 * k, 7 * k, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore(); T0(); }
/* el acta fundacional de A.L.M.A. que Beige escribe a máquina (u = cuánto está escrito; sello de Severino al final) */
function insActa(t, a, u, sello = 0) { const k = insK(); fill('#1e1812'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2 + 20 * k); ctx.rotate(.015); const w = 720 * k, h = 820 * k;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(248,244,232)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  const L = ['ACTA FUNDACIONAL', '', 'Se funda en Almagre la', 'A.L.M.A.', '(Alianza Local de Muebles y Aparatos)', '', 'para proteger el pueblo', 'sin cobrar a nadie.', '', 'Socios: Lagos, Lina, la Tetera,', 'Beige, Secamanos, Témpano, Tarifa,', 'Dúplex, Botones y Caudal.', '', 'Lema: Agua pasada no mueve molino.'];
  const tot = L.join('').length; let left = Math.floor(u * tot); ctx.fillStyle = 'rgb(40,36,40)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  L.forEach((s, i) => { if (left <= 0) return; const sh = s.slice(0, left); left -= s.length; ctx.font = i === 0 ? `${46 * k}px "Bebas Neue", sans-serif` : i === 3 ? `${70 * k}px "Bebas Neue", sans-serif` : `${19 * k}px "Space Mono", monospace`; ctx.fillText(sh, 0, -h / 2 + (70 + i * 48 + (i > 3 ? 20 : 0)) * k); });
  if (sello > 0) { ctx.save(); ctx.translate(w / 2 - 150 * k, h / 2 - 130 * k); ctx.rotate(-.25); ctx.globalAlpha = a * clamp(sello * 3); const sc = 1 + .4 * Math.exp(-sello * 12); ctx.scale(sc, sc); ctx.strokeStyle = 'rgb(190,40,50)'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.arc(0, 0, 90 * k, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgb(190,40,50)'; ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillText('SELLADO', 0, -8 * k); ctx.font = `700 ${13 * k}px "Space Mono", monospace`; ctx.fillText('S. MANSILLA · NOTARIO', 0, 26 * k); ctx.restore(); }
  ctx.restore(); T0(); }
/* la placa nueva: escudo de latón con un pato y A.L.M.A. */
function insPlaca(t, a, nombre = 'AGENTE LAGOS') { const k = insK(); fill('#1a1612'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(Math.sin(t * .8) * .03); const R = 230 * k;
  ctx.fillStyle = 'rgb(120,86,40)'; ctx.beginPath(); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU - PI / 2, r = i % 2 ? R * .82 : R; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill();
  const g = ctx.createLinearGradient(-R, -R, R, R); g.addColorStop(0, 'rgb(250,224,140)'); g.addColorStop(.5, 'rgb(214,170,70)'); g.addColorStop(1, 'rgb(150,110,40)'); ctx.fillStyle = g; ctx.beginPath(); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU - PI / 2, r = (i % 2 ? R * .82 : R) * .92; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(90,60,24)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.fillText('A.L.M.A.', 0, -40 * k); ctx.font = `700 ${20 * k}px "Space Mono", monospace`; ctx.fillText(nombre, 0, 30 * k); ctx.font = `700 ${14 * k}px "Space Mono", monospace`; ctx.fillText('ALMAGRE', 0, 64 * k);
  ctx.globalCompositeOperation = 'screen'; const sh = ((t * .5) % 1.6) - .3, sg = ctx.createLinearGradient((sh - .2) * R * 2 - R, 0, (sh + .2) * R * 2 - R, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,230,.5)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sg; ctx.fillRect(-R, -R, 2 * R, 2 * R);
  ctx.restore(); T0(); }
