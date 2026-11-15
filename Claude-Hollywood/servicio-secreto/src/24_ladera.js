/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · EL TELEFÉRICO, LA LADERA DE LA PERSECUCIÓN Y EL PLANEO
   Planos en pantalla (unidades: alto 1000, origen en el centro), sin la cámara 3D:
   · telefericoExt: el valle de tarde, el cable en diagonal, la torre que pasa, la cabina que sube y la que baja;
   · cabinaInt: dentro de la cabina, el valle por la ventana, Lina y el pingüino en el banco;
   · laderaDraw: la ladera vista de lado (x a lo largo de la pendiente, en cm), pinos, rocas, la cornisa, el alud y lo que baja;
   · planeoDraw: de noche, el paraguas con los dos colgados y Almagre abajo con el estanque rodeado de farolillos.
   ===================================================================== */
/* una cámara falsa para usar los dibujos «del mundo» (cabinaRoja, motoNieve) en coordenadas de pantalla: PS = 1 en z = FOC */
function camPantalla() { camSet({ x: 0, y: 0, z: 0, zoom: 1, tx: 0, ty: 0 }); }
/* ---------- el teleférico por fuera: u 0…1 del recorrido; o.pass (0…1 de la cabina que baja) ----------
   La cámara viaja con la cabina a lo largo del cable, así que el mundo se desplaza en esa dirección (S = u · TELE.L · dir) y
   el cable (una recta del mundo en esa misma dirección) se queda quieto en pantalla. Las torres se plantan en la ladera:
   su base en el suelo y su cabeza justo en el cable, que se comba entre torre y torre (y la cabina sube y baja al pasar). */
const TELE = { L: 2600, K: -.62, C0: -60, CAB: -140, TOWER: 1100, SAG: 34, END: 2700, GROUND: 380 };
const teleLine = x => TELE.K * x + TELE.C0;
const teleGround = x => teleLine(x) + TELE.GROUND + Math.sin(x * .003) * 40 + Math.sin(x * .011) * 14;
/* el cable con su catenaria: torres en x = 300 + n·TOWER, hasta la estación */
function teleCable(x, d = 0) { const n = Math.floor((x - 300) / TELE.TOWER), xa = 300 + n * TELE.TOWER, xb = Math.min(xa + TELE.TOWER, TELE.END - 120), f = clamp((x - xa) / Math.max(1, xb - xa)); return teleLine(x) + d * .4 + TELE.SAG * 4 * f * (1 - f) * (x < TELE.END - 120 ? 1 : 0); }
/* una torre de celosía (en pantalla: base bx, by; cabeza hx, hy) con el travesaño, las dos poleas y la escalerilla */
function torreTele(bx, by, hx, hy, k = 1) {
  const H = by - hy, wb = 46 * k, wt = 14 * k, col = 'rgb(70,74,86)', lite = 'rgb(130,136,150)';
  ctx.fillStyle = 'rgba(120,130,170,.35)'; ctx.beginPath(); ctx.ellipse(bx - 40 * k, by + 6 * k, 70 * k, 10 * k, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = col; ctx.lineCap = 'round';
  const L = v => [lerp(bx - wb, hx - wt, v), lerp(by, hy + 24 * k, v)], R = v => [lerp(bx + wb, hx + wt, v), lerp(by, hy + 24 * k, v)];
  ctx.lineWidth = 6 * k; for (const F of [L, R]) { const a = F(0), b = F(1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.lineWidth = 2.2 * k; const n = Math.max(4, Math.round(H / (60 * k))); for (let i = 0; i < n; i++) { const a = L(i / n), b = R(i / n), c = L((i + 1) / n), d = R((i + 1) / n); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.moveTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }
  /* la cara al sol, más clara */ ctx.strokeStyle = lite; ctx.lineWidth = 2 * k; const a = R(0), b = R(1); ctx.beginPath(); ctx.moveTo(a[0] + 2 * k, a[1]); ctx.lineTo(b[0] + 2 * k, b[1]); ctx.stroke();
  /* nieve en los travesaños */ ctx.strokeStyle = 'rgba(250,252,255,.85)'; ctx.lineWidth = 1.6 * k; for (let i = 1; i < n; i++) { const a = L(i / n), b = R(i / n); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1.5 * k); ctx.lineTo(b[0], b[1] - 1.5 * k); ctx.stroke(); }
  /* el travesaño de arriba (lleva los dos cables) y las poleas */
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(hx - 30 * k, hy + 24 * k); ctx.lineTo(hx + 90 * k, hy + 24 * k + 30 * k); ctx.lineTo(hx + 90 * k, hy + 34 * k + 30 * k); ctx.lineTo(hx - 30 * k, hy + 34 * k); ctx.fill();
  ctx.fillStyle = 'rgba(250,252,255,.9)'; ctx.beginPath(); ctx.moveTo(hx - 30 * k, hy + 22 * k); ctx.lineTo(hx + 90 * k, hy + 52 * k); ctx.lineTo(hx + 90 * k, hy + 56 * k); ctx.lineTo(hx - 30 * k, hy + 26 * k); ctx.fill();
  for (const [dx, dy] of [[0, 0], [70 * k, 28 * k]]) { ctx.fillStyle = 'rgb(46,48,58)'; ctx.fillRect(hx + dx - 18 * k, hy + dy + 2 * k, 36 * k, 9 * k); for (const ox of [-12, 12]) { ctx.fillStyle = 'rgb(160,166,180)'; ctx.beginPath(); ctx.arc(hx + dx + ox * k, hy + dy + 4 * k, 5 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(46,48,58)'; ctx.beginPath(); ctx.arc(hx + dx + ox * k, hy + dy + 4 * k, 1.6 * k, 0, TAU); ctx.fill(); } }
  /* la luz roja de aviso */ ctx.fillStyle = 'rgb(255,70,60)'; ctx.beginPath(); ctx.arc(hx, hy - 6 * k, 3 * k, 0, TAU); ctx.fill();
}
/* la estación de arriba (en pantalla: la esquina de abajo-izquierda del edificio en x, y): hormigón, la gran rueda, el andén y el rótulo */
function estacionArriba(t, x, y) { const w = 460, h = 300;
  ctx.fillStyle = 'rgb(150,146,150)'; ctx.fillRect(x, y - h, w, h); ctx.fillStyle = 'rgb(120,116,124)'; ctx.fillRect(x, y - h, 18, h);
  ctx.fillStyle = 'rgba(250,252,255,.97)'; ctx.beginPath(); ctx.moveTo(x - 30, y - h); ctx.quadraticCurveTo(x + w / 2, y - h - 46, x + w + 30, y - h); ctx.lineTo(x + w + 30, y - h + 16); ctx.lineTo(x - 30, y - h + 16); ctx.fill();
  carambanos2(x - 20, x + w + 20, y - h + 16, 1.4);
  ctx.fillStyle = 'rgb(40,40,52)'; ctx.fillRect(x - 4, y - 190, 150, 150); const cx = x + 70, cy = y - 118; ctx.strokeStyle = 'rgb(180,186,196)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, 58, 0, TAU); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = t * 1.4 + k * PI / 3; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58); ctx.stroke(); }
  ctx.fillStyle = 'rgb(250,226,170)'; for (let k = 0; k < 3; k++) ctx.fillRect(x + 190 + k * 80, y - 210, 52, 70); ctx.fillStyle = 'rgba(255,220,160,.25)'; ctx.fillRect(x + 180, y - 140, 240, 140);
  ctx.fillStyle = 'rgb(206,52,56)'; ctx.fillRect(x + 160, y - h + 40, 280, 44); ctx.fillStyle = 'rgb(250,244,230)'; ctx.font = '700 26px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PICO NEVADO · 2.418 m', x + 300, y - h + 63);
  ctx.fillStyle = 'rgb(110,104,110)'; ctx.fillRect(x - 40, y - 40, w + 60, 40); ctx.fillStyle = 'rgba(250,252,255,.95)'; ctx.fillRect(x - 40, y - 44, w + 60, 6); }
/* el carro que rueda por el cable: dos ruedas encima del cable, el cuerpo debajo y el brazo que baja a la cabina */
function carroCable(x, y, ang, k) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = 'rgb(46,48,58)'; ctx.beginPath(); ctx.roundRect(-24 * k, 2 * k, 48 * k, 10 * k, 3 * k); ctx.fill(); ctx.fillStyle = 'rgb(206,52,56)'; ctx.fillRect(-20 * k, 5 * k, 40 * k, 3 * k);
  for (const dx of [-14, 14]) { ctx.fillStyle = 'rgb(60,62,74)'; ctx.fillRect(dx * k - 1.5 * k, -4 * k, 3 * k, 8 * k); ctx.fillStyle = 'rgb(150,156,170)'; ctx.beginPath(); ctx.arc(dx * k, -5 * k, 6 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(46,48,58)'; ctx.beginPath(); ctx.arc(dx * k, -5 * k, 2 * k, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(250,252,255,.9)'; ctx.fillRect(-22 * k, 1 * k, 44 * k, 2 * k); ctx.restore();
  ctx.strokeStyle = 'rgb(50,50,60)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(x, y + 10 * k); ctx.lineTo(x, y + 80 * k); ctx.stroke(); }
function telefericoExt(t, u, o = {}) {
  fill('#bcd'); valleDraw(MTX.valle, .3 + u * .3, .5 - u * .3, 1.3);
  camPantalla(); const dl = Math.hypot(1, TELE.K), dir = [1 / dl, TELE.K / dl], S = [u * TELE.L * dir[0], u * TELE.L * dir[1]];
  /* la ladera de enfrente (más lejos, paralaje 0,55) con sus pinos */
  { const par = .55, Sx = S[0] * par, Sy = S[1] * par, gy = x => teleLine(x + Sx) * .7 + 140 - Sy + Math.sin((x + Sx) * .004 + 3) * 30;
    ctx.fillStyle = 'rgb(222,228,240)'; ctx.beginPath(); ctx.moveTo(-1000, 700); for (let x = -1000; x <= 1000; x += 20) ctx.lineTo(x, gy(x)); ctx.lineTo(1000, 700); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -1000; x <= 1000; x += 20) x === -1000 ? ctx.moveTo(x, gy(x)) : ctx.lineTo(x, gy(x)); ctx.stroke();
    const i0 = Math.floor((-1100 + Sx) / 60); for (let i = i0; i < i0 + 40; i++) { const xw = i * 60 + hsh(i, 3) * 40, x = xw - Sx, b = gy(x) + 8 + hsh(i, 4) * 60, sp = EQX.pines[i & 3], h = 70 + hsh(i, 5) * 50; if (x < -1000 || x > 1000 || b - h > 720) continue; ctx.globalAlpha = .85; ctx.drawImage(sp.c, x - h * .29, b - h, h * .58, h); ctx.globalAlpha = 1; } }
  /* la ladera de debajo del cable */
  const Sx = S[0], Sy = S[1], gy = x => teleGround(x + Sx) - Sy;
  { const P = new Path2D(); P.moveTo(-1000, 720); for (let x = -1000; x <= 1000; x += 16) P.lineTo(x, gy(x)); P.lineTo(1000, 720); P.closePath(); const sg = ctx.createLinearGradient(0, -200, 0, 600); sg.addColorStop(0, 'rgb(252,246,242)'); sg.addColorStop(1, 'rgb(200,212,240)'); ctx.fillStyle = sg; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(170,184,224,.45)'; ctx.lineWidth = 2; for (let i = -6; i < 30; i++) { const xw = i * 240 + 60, x = xw - Sx; if (x < -1200 || x > 1200) continue; const y = gy(x) + 60 + hsh(i, 2) * 200; ctx.beginPath(); ctx.moveTo(x - 140, y + 60); ctx.quadraticCurveTo(x, y - 20, x + 160, y - 80); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = -1000; x <= 1000; x += 16) x === -1000 ? ctx.moveTo(x, gy(x)) : ctx.lineTo(x, gy(x)); ctx.stroke(); }
  /* pinos y rocas plantados en la ladera (ordenados de atrás adelante) y las torres en la cresta */
  const items = []; const i0 = Math.floor((-1200 + Sx) / 110);
  for (let i = i0; i < i0 + 24; i++) { const xw = i * 110 + hsh(i, 7) * 80, x = xw - Sx, dj = hsh(i, 8) * 320, k = .75 + dj / 320 * .9; if (Math.abs(((xw - 300) % TELE.TOWER + TELE.TOWER) % TELE.TOWER) < 90 && dj < 80) continue; items.push({ y: gy(x) + dj, f: () => { const b = gy(x) + dj, sp = EQX.pines[i & 3], h = 200 * k * (.8 + hsh(i, 9) * .5); ctx.fillStyle = 'rgba(140,156,206,.35)'; ctx.beginPath(); ctx.ellipse(x - h * .35, b + 4, h * .45, h * .05, -.1, 0, TAU); ctx.fill(); ctx.drawImage(sp.c, x - h * .29, b - h, h * .58, h); } }); }
  for (let i = i0; i < i0 + 10; i++) { const xw = i * 270 + hsh(i, 11) * 120, x = xw - Sx, dj = 40 + hsh(i, 12) * 260, k = .6 + dj / 300; items.push({ y: gy(x) + dj, f: () => { const b = gy(x) + dj; ctx.fillStyle = 'rgb(110,108,122)'; ctx.beginPath(); ctx.ellipse(x, b, 28 * k, 13 * k, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(250,252,255,.96)'; ctx.beginPath(); ctx.ellipse(x - 4 * k, b - 9 * k, 22 * k, 6 * k, 0, PI, TAU); ctx.fill(); } }); }
  for (let n = 0; n < 4; n++) { const xw = 300 + n * TELE.TOWER, x = xw - Sx; if (x < -1100 || x > 1100 || xw > TELE.END - 200) continue; items.push({ y: gy(x) + 1, f: () => torreTele(x, gy(x) + 8, x, teleLine(xw) - Sy - 6, 1) }); }
  items.sort((a, b) => a.y - b.y).forEach(it => it.y < gy(-2000) + 10000 && it.f());
  /* la estación de arriba al llegar */ { const x = TELE.END - Sx; if (x < 1100) estacionArriba(t, x - 60, teleGround(TELE.END) - Sy + 30); }
  /* los dos cables (el de bajada, detrás y desplazado), combados entre torres */
  ctx.strokeStyle = 'rgba(36,36,46,.95)'; ctx.lineWidth = 2.6; for (const [dx, dy] of [[70, 28], [0, 0]]) { ctx.beginPath(); let first = true; for (let x = -1000; x <= Math.min(1000, TELE.END - Sx - 40); x += 10) { const y = teleCable(x + Sx) - Sy; first ? ctx.moveTo(x + dx, y + dy) : ctx.lineTo(x + dx, y + dy); first = false; } ctx.stroke(); }
  /* la cabina que sube (con Lina y el pingüino) y la que baja con los dos cubitos */
  const cx = TELE.CAB, cy = teleCable(cx + Sx) - Sy;
  cabinaRoja(t, cx, cy + 158, FOC, 1.8, (x, y, s) => { const c1 = elencoCanvas('linaI', { happy: true, blink: blinkAt(t, 47) }), c2 = elencoCanvas('pinguino', { blink: blinkAt(t, 1) }); ctx.imageSmoothingEnabled = false; const cell = 2.2 * s; ctx.drawImage(c1, x - 40 * s, y - c1.height * cell * .8, c1.width * cell, c1.height * cell); ctx.drawImage(c2, x + 2 * s, y - c2.height * cell * .78, c2.width * cell, c2.height * cell); });
  carroCable(cx, cy, Math.atan2(teleCable(cx + Sx + 10) - teleCable(cx + Sx - 10), 20), 1.8);
  if (o.pass !== undefined && o.pass > 0 && o.pass < 1) { const qx = lerp(900, -1000, o.pass), qy = teleCable(qx + Sx) - Sy + 28; cabinaRoja(t, qx + 70, qy + 140, FOC, 1.4, (x, y, s) => { const c = elencoCanvas('cubito', {}), cell = 2.4 * s; ctx.imageSmoothingEnabled = false; for (const dx of [-36, 4]) ctx.drawImage(c, x + dx * s, y - c.height * cell * .7, c.width * cell, c.height * cell); }); carroCable(qx + 70, qy, Math.atan(TELE.K), 1.4); }
  nieve(t, .35);
}
/* ---------- dentro de la cabina (inserto): la cabina tiene fondo (paredes laterales, techo con su lámpara, barra cromada,
   banco de listones, alfombrilla), la ventana con su goma, escarcha en las esquinas y reflejos; fuera, el valle y los pinos
   que pasan cerca; el sol entra a contraluz y deja una mancha cálida en el banco ---------- */
function cabinaInt(t, t0, t1, o = {}) {
  const k = insK(), u = (t - t0) / (t1 - t0), sw = Math.sin(t * 1.3) * 3 * k, wx = W * .14, wy = H * .14, ww = W * .72, wh = H * .44, rr = 26 * k;
  const winPath = () => { ctx.beginPath(); ctx.roundRect(wx + sw, wy, ww, wh, rr); };
  fill('#2a1a1c');
  /* fuera: el valle y los pinos que pasan (el teleférico sube: bajan hacia la izquierda) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); winPath(); ctx.clip(); ctx.restore(); T0();
  valleDraw(MTX.valle, .3 + u * .4, .66 - u * .3, 1.05, [wx + sw, wy, ww, wh]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); winPath(); ctx.clip();
  for (let i = 0; i < 4; i++) { const ph = ((t * .09 + i / 4) % 1), x = wx + ww * (1.25 - ph * 1.6), y = wy + wh * (1.55 - ph * .45 + hsh(i, 3) * .2), h = H * (.42 + hsh(i, 4) * .25), sp = EQX.pines[i & 3]; ctx.globalAlpha = .95; ctx.drawImage(sp.c, x - h * .29, y - h, h * .58, h); }
  ctx.globalAlpha = 1;
  if (o.pass !== undefined && o.pass > 0 && o.pass < 1) { T0(); camPantalla(); const x = lerp(700, -700, o.pass), y = lerp(-500, 200, o.pass);
    ctx.strokeStyle = 'rgba(40,40,50,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(900, -700); ctx.lineTo(-900, 500); ctx.stroke(); cabinaRoja(t, x, y, FOC, 2.4, (cx, cy, s) => { const c = elencoCanvas('cubito', { wide: o.pass > .4 }), cell = 2.6 * s; ctx.imageSmoothingEnabled = false; for (const dx of [-40, 4]) ctx.drawImage(c, cx + dx * s, cy - c.height * cell * .7, c.width * cell, c.height * cell); }); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  /* el cristal: escarcha en las esquinas, reflejos, y la luz del sol de cara */
  for (const [cx, cy] of [[wx, wy], [wx + ww, wy], [wx, wy + wh], [wx + ww, wy + wh]]) { const gr = ctx.createRadialGradient(cx + sw, cy, 0, cx + sw, cy, 140 * k); gr.addColorStop(0, 'rgba(246,250,255,.85)'); gr.addColorStop(.5, 'rgba(236,246,255,.3)'); gr.addColorStop(1, 'rgba(236,246,255,0)'); ctx.fillStyle = gr; ctx.fillRect(cx + sw - 140 * k, cy - 140 * k, 280 * k, 280 * k); }
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; for (let i = 0; i < 40; i++) { const a = hsh(i, 2) * TAU, cx = (i % 2 ? wx : wx + ww) + sw, cy = i % 4 < 2 ? wy : wy + wh, L = (10 + hsh(i, 3) * 40) * k; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.moveTo(wx + ww * .08 + sw, wy); ctx.lineTo(wx + ww * .22 + sw, wy); ctx.lineTo(wx + ww * .02 + sw, wy + wh); ctx.lineTo(wx - ww * .1 + sw, wy + wh); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.moveTo(wx + ww * .3 + sw, wy); ctx.lineTo(wx + ww * .34 + sw, wy); ctx.lineTo(wx + ww * .2 + sw, wy + wh); ctx.lineTo(wx + ww * .16 + sw, wy + wh); ctx.fill();
  ctx.restore(); T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la pared del fondo (con la ventana recortada), con luz cálida que entra alrededor del hueco */
  const wall = new Path2D(); wall.rect(0, 0, W, H); wall.roundRect(wx + sw, wy, ww, wh, rr); const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, 'rgb(150,30,36)'); wg.addColorStop(.5, 'rgb(196,48,52)'); wg.addColorStop(1, 'rgb(130,26,32)'); ctx.fillStyle = wg; ctx.fill(wall, 'evenodd');
  ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let x = 0; x < W; x += 90 * k) ctx.fillRect(x + sw, wy + wh + 40 * k, 2 * k, H);   // juntas del panel bajo la ventana
  ctx.strokeStyle = 'rgb(36,30,34)'; ctx.lineWidth = 10 * k; ctx.beginPath(); ctx.roundRect(wx + sw, wy, ww, wh, rr); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.roundRect(wx + sw - 6 * k, wy - 6 * k, ww + 12 * k, wh + 12 * k, rr + 6 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(36,30,34)'; ctx.fillRect(W / 2 - 5 * k + sw, wy, 10 * k, wh);   // el parteluz
  ctx.fillStyle = 'rgb(44,36,40)'; ctx.fillRect(wx + ww * .55 + sw, wy + 8 * k, ww * .4, 7 * k);   // la trampilla de ventilación
  /* las paredes laterales y el techo (en perspectiva) */
  const side = (x0, x1, dir) => { const g2 = ctx.createLinearGradient(x0, 0, x1, 0); g2.addColorStop(0, 'rgb(96,18,24)'); g2.addColorStop(1, 'rgb(160,36,42)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x1, H * .08); ctx.lineTo(x1, H * .9); ctx.lineTo(x0, H); ctx.fill(); };
  side(0, W * .06, 1); side(W, W * .94, -1);
  ctx.fillStyle = 'rgb(70,16,22)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W * .94, H * .08); ctx.lineTo(W * .06, H * .08); ctx.fill();
  const lp = ctx.createRadialGradient(W / 2, H * .04, 0, W / 2, H * .04, 120 * k); lp.addColorStop(0, 'rgba(255,240,200,.9)'); lp.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = lp; ctx.fillRect(W / 2 - 120 * k, 0, 240 * k, 120 * k); ctx.fillStyle = 'rgb(255,246,220)'; ctx.fillRect(W / 2 - 40 * k, H * .03, 80 * k, 8 * k);
  /* la barra cromada y la placa */
  ctx.strokeStyle = 'rgb(200,206,216)'; ctx.lineWidth = 7 * k; ctx.beginPath(); ctx.moveTo(W * .07, wy - 26 * k); ctx.lineTo(W * .93, wy - 26 * k); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.moveTo(W * .07, wy - 28 * k); ctx.lineTo(W * .93, wy - 28 * k); ctx.stroke();
  for (const x of [W * .1, W * .9]) { ctx.fillStyle = 'rgb(160,166,176)'; ctx.fillRect(x - 4 * k, wy - 34 * k, 8 * k, 16 * k); }
  ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(W / 2 - 190 * k, H * .095, 380 * k, 28 * k); ctx.fillStyle = 'rgb(60,40,40)'; ctx.font = `600 ${15 * k}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAPACIDAD: 4 PERSONAS · NO ASOMARSE', W / 2, H * .095 + 14 * k);
  /* el banco de listones y la alfombrilla */
  const by = H * .82; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(W * .07, by + H * .05, W * .86, H * .05);
  for (let i = 0; i < 3; i++) { const y = by + i * H * .018; ctx.fillStyle = i === 0 ? 'rgb(150,104,70)' : 'rgb(120,82,56)'; ctx.fillRect(W * .07, y, W * .86, H * .015); ctx.fillStyle = 'rgba(255,230,190,.25)'; ctx.fillRect(W * .07, y, W * .86, 2 * k); }
  ctx.fillStyle = 'rgb(46,38,40)'; ctx.fillRect(W * .06, H * .93, W * .88, H * .07); ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = W * .06; x < W * .94; x += 14 * k) ctx.fillRect(x, H * .93, 3 * k, H * .07);
  /* la mancha de sol en el banco (el sol entra de cara) */ ctx.globalCompositeOperation = 'lighter'; const sp = ctx.createRadialGradient(W * .62, by, 0, W * .62, by, W * .3); sp.addColorStop(0, 'rgba(255,190,130,.28)'); sp.addColorStop(1, 'rgba(255,190,130,0)'); ctx.fillStyle = sp; ctx.fillRect(0, by - W * .3, W, W * .6); ctx.globalCompositeOperation = 'source-over';
  /* los dos, sentados (con borde de contraluz) */
  const cell = Math.max(2, Math.round(H / 80)), base = by + 2 * k; ctx.imageSmoothingEnabled = false;
  const l = elencoCanvas('linaI', o.lina || {}), p = elencoCanvas('pinguino', o.pen || {});
  ctx.drawImage(l, W * .36 - l.width * cell / 2 + sw, base - l.height * cell, l.width * cell, l.height * cell);
  ctx.save(); ctx.translate(W * .62 + sw, base); ctx.scale(-1, 1); ctx.drawImage(p, -p.width * cell / 2, -p.height * cell + (o.wave ? -Math.abs(Math.sin(t * 8)) * 2 * cell : 0), p.width * cell, p.height * cell); ctx.restore();
  /* la viñeta de la cabina */ const vg = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,0,6,.45)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0(); POS.linaI = base / H * 1000 - 500 > 0 ? H * .86 : H * .86; POS.pinguino = H * .86; POS.lina = H * .86;
  fadeTo('#000', 1 - seg(t, t0, t0 + .3)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
/* ---------- la ladera (de lado) ---------- */
const LAD = { K: 1.5, JUMP: 19600, SNOWMAN: 12400, END: 20800 };
const ladY = X => X < 0 ? 0 : X * .42 + Math.sin(X / 900) * 60 + Math.sin(X / 260) * 10 - (X > LAD.JUMP - 400 && X < LAD.JUMP ? Math.sin((X - LAD.JUMP + 400) / 400 * PI) * 50 : 0);
const ladAng = X => Math.atan2(ladY(X + 20) - ladY(X - 20), 40);
const LAD_TREES = Array.from({ length: 124 }, (_, i) => ({ X: -600 + i * 175 + hsh(i, 3) * 130, d: hsh(i, 4) < .45 ? -1 : 1, k: .7 + hsh(i, 5) * .5, s: i % 3 }));
/* o.cam = {x, k}; o.dusk 0…1; o.av (X del frente del alud o null); o.items(sx, sy) para lo que se dibuja encima; o.spa (el balneario al principio) */
function laderaDraw(t, o = {}) {
  /* en vertical (móvil) la cámara se desliza hacia el trineo (o.focus, en pantalla) sin salir del encuadre 16:9 */
  if (vertOn() && o.focus != null) { const lim = Math.max(0, 1000 * 8 / 9 - SW / 2), d = clamp(o.focus, -lim, lim); o = { ...o, cam: { ...o.cam, x: o.cam.x + d / (o.cam.k ?? LAD.K) }, focus: o.focus - d }; }
  const k = o.cam.k ?? LAD.K, cx = o.cam.x, cyW = ladY(cx) - (o.cam.dy ?? 0), dk = clamp(o.dusk ?? 0), S = X => [(X - cx) * k, (ladY(X) - cyW) * k + 120];
  /* el cielo del atardecer al anochecer */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([120, 140, 200], [24, 30, 70], dk))); g.addColorStop(.7, cssc(mixc([250, 190, 160], [120, 90, 140], dk))); g.addColorStop(1, cssc(mixc([255, 214, 180], [150, 110, 150], dk))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* las cumbres (de tarde a noche, fundidas) y el monte del medio con su bosque, con paralaje */
  const cw = W * 1.5, cl = MTX.cordL, ch = cw * cl.height / cl.width, cxp = -(((cx * k * .02 * U) % (cw - W)) + (cw - W)) % (cw - W);
  { const hz = ctx.createLinearGradient(0, H * .35, 0, H * .7); hz.addColorStop(0, cssc(mixc([236, 210, 214], [70, 70, 116], dk), 0)); hz.addColorStop(.4, cssc(mixc([226, 210, 222], [64, 66, 112], dk))); hz.addColorStop(1, cssc(mixc([204, 210, 236], [56, 62, 106], dk))); ctx.fillStyle = hz; ctx.fillRect(0, H * .35, W, H * .65); }
  ctx.drawImage(cl, cxp, H * .62 - ch, cw, ch); if (dk > .01) { ctx.globalAlpha = dk; ctx.drawImage(MTX.cordLN, cxp, H * .62 - ch, cw, ch); ctx.globalAlpha = 1; }
  { const B = dk > .5 ? MTX.bosqueN : MTX.bosque, bw = B.width * H / 1200, bh = B.height * H / 1200, off = ((cx * k * .25 * U) % bw + bw) % bw; ctx.globalAlpha = 1; const fb = ctx.createLinearGradient(0, H * .46 + bh * .8, 0, H); fb.addColorStop(0, cssc(mixc([190, 200, 230], [60, 66, 110], dk))); fb.addColorStop(1, cssc(mixc([170, 180, 220], [36, 40, 76], dk))); ctx.fillStyle = fb; ctx.fillRect(0, H * .46 + bh * .8, W, H); for (let x = -off; x < W; x += bw) ctx.drawImage(B, x, H * .46, bw, bh); if (dk > .02 && dk < .98) { ctx.globalAlpha = dk > .5 ? 1 - dk : dk; ctx.drawImage(dk > .5 ? MTX.bosque : MTX.bosqueN, -off, H * .46, bw, bh); ctx.drawImage(dk > .5 ? MTX.bosque : MTX.bosqueN, -off + bw, H * .46, bw, bh); ctx.globalAlpha = 1; } }
  if (o.lights) { ctx.fillStyle = 'rgba(255,214,140,.9)'; for (let i = 0; i < 40; i++) { const x = W * (.6 + hsh(i, 2) * .38), y = H * (.8 + hsh(i, 3) * .1); ctx.fillRect(x, y, 2.4, 2.4); } }
  ctx.restore(); T0();
  /* el balneario al principio (la trampilla de mercancías) */
  if (o.spa) { const a = S(-200); ctx.fillStyle = 'rgb(170,214,240)'; ctx.fillRect(a[0] - 900 * k, a[1] - 700 * k, 900 * k, 700 * k); ctx.fillStyle = 'rgb(130,180,220)'; for (let y = 0; y < 700; y += 46) ctx.fillRect(a[0] - 900 * k, a[1] - y * k, 900 * k, 1.5); ctx.fillStyle = 'rgb(60,90,130)'; ctx.fillRect(a[0] - 160 * k, a[1] - 150 * k, 130 * k, 110 * k); ctx.fillStyle = 'rgb(246,236,214)'; ctx.font = `${Math.max(3, 18 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('MERCANCÍAS', a[0] - 95 * k, a[1] - 160 * k); carambanos2(a[0] - 900 * k, a[0], a[1] - 700 * k, k); }
  /* la ladera de detrás de la pista (la montaña sigue subiendo): una franja de nieve más azul con su cresta, donde se plantan los pinos de detrás */
  { const x0 = cx - 1300 / k, x1 = cx + 1300 / k, crest = X => ladY(X) - (250 + Math.sin(X / 700) * 60 + Math.sin(X / 230) * 20); ctx.beginPath(); let q = S(x0); ctx.moveTo(q[0], q[1]); for (let X = x0; X <= x1; X += 40) { q = S(X); ctx.lineTo(q[0], X > LAD.JUMP + 100 ? 700 : q[1]); } for (let X = x1; X >= x0; X -= 40) { const p2 = [(X - cx) * k, (crest(X) - cyW) * k + 120]; ctx.lineTo(p2[0], X > LAD.JUMP + 100 ? 700 : p2[1]); } ctx.closePath();
    const bg = ctx.createLinearGradient(0, -400, 0, 400); bg.addColorStop(0, cssc(mixc([206, 214, 240], [104, 114, 172], dk))); bg.addColorStop(1, cssc(mixc([188, 200, 236], [84, 96, 156], dk))); ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = cssc(mixc([250, 252, 255], [180, 190, 230], dk), .9); ctx.lineWidth = 3; ctx.beginPath(); for (let X = x0; X <= Math.min(x1, LAD.JUMP + 100); X += 40) { const p2 = [(X - cx) * k, (crest(X) - cyW) * k + 120]; X === x0 ? ctx.moveTo(p2[0], p2[1]) : ctx.lineTo(p2[0], p2[1]); } ctx.stroke();
    /* pinos de detrás: cada uno con su base en la franja (dj = lo arriba que está en la ladera) y su sombra azul */
    for (const T of LAD_TREES) if (T.d < 0) { const dj = 30 + hsh(T.X, 7) * 190, cr = ladY(T.X) - crest(T.X); if (dj > cr - 20 || T.X > LAD.JUMP - 200) continue; const p2 = S(T.X), by = p2[1] - dj * k, sp = EQX.pines[T.s], h = 420 * T.k * k * (1 - dj / 900); if (p2[0] < -1200 || p2[0] > 1200) continue;
      ctx.fillStyle = cssc(mixc([150, 166, 214], [60, 70, 120], dk), .4); ctx.beginPath(); ctx.ellipse(p2[0] - h * .3, by + 3 * k, h * .4, h * .045, -.2, 0, TAU); ctx.fill(); ctx.globalAlpha = 1 - dk * .3; ctx.drawImage(sp.c, p2[0] - h * .3, by - h * .97, h * .6, h); ctx.globalAlpha = 1; } }
  /* la ladera: nieve con sombra azul y las huellas del trineo */
  const x0 = cx - 1200 / k, x1 = cx + 1200 / k; ctx.beginPath(); let p = S(x0); ctx.moveTo(p[0], 700); for (let X = x0; X <= x1; X += 30) { p = S(X); if (X > LAD.JUMP && X < LAD.JUMP + 100) ctx.lineTo(p[0], p[1]); else ctx.lineTo(p[0], X > LAD.JUMP + 100 ? 700 : p[1]); } ctx.lineTo(S(x1)[0], 700); ctx.closePath();
  const sg = ctx.createLinearGradient(0, -200, 0, 600); sg.addColorStop(0, cssc(mixc([250, 252, 255], [190, 200, 236], dk))); sg.addColorStop(1, cssc(mixc([196, 214, 240], [110, 120, 170], dk))); ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = cssc(mixc([170, 190, 226], [100, 110, 160], dk), .8); ctx.lineWidth = 2; for (const d of [-4, 4]) { ctx.beginPath(); for (let X = Math.max(0, x0); X <= Math.min(x1, o.trail ?? x1, LAD.JUMP); X += 40) { const q = S(X); X === Math.max(0, x0) ? ctx.moveTo(q[0], q[1] + d + 3) : ctx.lineTo(q[0], q[1] + d + 3); } ctx.stroke(); }
  /* rocas que asoman */ for (let i = 0; i < 60; i++) { const X = 300 + i * 360 + hsh(i, 7) * 200; if (X > LAD.JUMP - 200 && X < LAD.JUMP + 400) continue; const q = S(X); if (q[0] < -1100 || q[0] > 1100) continue; ctx.fillStyle = cssc(mixc([110, 110, 120], [60, 60, 80], dk)); ctx.beginPath(); ctx.ellipse(q[0], q[1] + 10 * k, 30 * k, 14 * k, ladAng(X), PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(250,252,255,.9)'; ctx.beginPath(); ctx.ellipse(q[0] - 4 * k, q[1] + 2 * k, 20 * k, 6 * k, ladAng(X), PI, TAU); ctx.fill(); }
  /* la cornisa: el borde con nieve colgando sobre el vacío */
  { const q = S(LAD.JUMP + 100); if (q[0] > -1200 && q[0] < 1200) { ctx.fillStyle = cssc(mixc([246, 250, 255], [180, 190, 230], dk)); ctx.beginPath(); ctx.moveTo(q[0] - 140 * k, q[1] - 6 * k); ctx.quadraticCurveTo(q[0] + 20 * k, q[1] - 30 * k, q[0] + 40 * k, q[1] + 10 * k); ctx.lineTo(q[0] - 10 * k, q[1] + 60 * k); ctx.lineTo(q[0] - 140 * k, q[1] + 40 * k); ctx.fill(); ctx.fillStyle = cssc(mixc([90, 96, 110], [40, 44, 60], dk)); ctx.beginPath(); ctx.moveTo(q[0] - 10 * k, q[1] + 50 * k); ctx.lineTo(q[0] + 10 * k, q[1] + 700); ctx.lineTo(q[0] - 300 * k, q[1] + 700); ctx.fill(); } }
  /* el muñeco de nieve contra el que se estrella una moto */
  if (o.snowman !== false) { const q = S(LAD.SNOWMAN), sm2 = o.snowmanHit ?? -1; if (q[0] > -1200 && q[0] < 1200) { camPantalla(); ctx.save(); ctx.translate(0, q[1]); munecoNieve(t, q[0], FOC, { k: k * .9, burst: sm2 > 0 ? sm2 : -1, hat: true }); ctx.restore(); } }
  if (o.items) o.items(S, k);
  /* pinos de delante */
  LAD_TREES.forEach((T, i) => { if (T.d < 0 || i % 4) return; const q = S(T.X), sp = EQX.pines[T.s], h = 640 * T.k * k; if (q[0] < -1300 || q[0] > 1300 || Math.abs(q[0] - (o.focus ?? 0)) < 300 || T.X > LAD.JUMP - 300 && T.X < LAD.JUMP + 300) return; ctx.drawImage(sp.c, q[0] - h * .3, q[1] - h + 330 * k, h * .6, h); });
  /* el alud: un frente de nieve que rueda y lo tapa todo detrás */
  if (o.av !== undefined && o.av !== null) { const q = S(o.av), R = 260 * k; ctx.fillStyle = cssc(mixc([246, 250, 255], [200, 210, 240], dk)); ctx.fillRect(-2000, -2000, q[0] + 2000 - R * .4, 4000);
    for (let i = 0; i < 9; i++) { const a = i / 8, cxp = q[0] - R * .4 + Math.sin(t * 6 + i) * 10 * k, cyp = q[1] - a * R * 3.6 + R * .4, rr = R * (.8 + .35 * Math.sin(t * 5 + i * 1.7)); const gq = toPx([cxp, cyp]); cartoonCloud(gq[0], gq[1], rr * U, { a: 1, n: 7, puff: true, t, grey: dk * .3 }); }
    for (let i = 0; i < 30; i++) { const u = ((t * 2 + i / 30) % 1), sx = q[0] + u * 160 * k * (hsh(i, 2) + .3), sy = q[1] - hsh(i, 3) * R * 3 - u * 60 * k; ctx.fillStyle = `rgba(250,252,255,${1 - u})`; ctx.beginPath(); ctx.arc(sx, sy, (4 + u * 10) * k, 0, TAU); ctx.fill(); } }
  /* lo que pasa rapidísimo por delante: pinos desenfocados (paralaje 1,9) y líneas de velocidad */
  if (o.speed) { const sp = clamp(o.speed), B = MTX.pineBlur; for (let i = 0; i < 6; i++) { const step = 1500, X = Math.floor(cx * 1.9 / step) * step + (i - 2) * step + hsh(Math.floor(cx * 1.9 / step) + i, 9) * 600, x = (X - cx * 1.9) * k, h = (900 + hsh(i, 4) * 400) * k; if (x < -1400 || x > 1400) continue; ctx.globalAlpha = .9 * sp; ctx.drawImage(B.c, x - h * .32, 520 - h * .55, h * .64, h); } ctx.globalAlpha = 1;
    const a = ladAng(cx), ca = Math.cos(a), sa = Math.sin(a); ctx.strokeStyle = `rgba(255,255,255,${.35 * sp})`; ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const L = (90 + hsh(i, 2) * 220), per = 1900, u = ((hsh(i, 1) * per - t * 2400) % per + per) % per - per / 2, y0 = (hsh(i, 3) - .5) * 900, x = u * ca - y0 * sa * .2, y = u * sa + y0; ctx.lineWidth = 1 + hsh(i, 5) * 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L * ca, y + L * sa); ctx.stroke(); } }
}
function carambanos2(x0, x1, y, k) { for (let i = 0; i < 20; i++) { const x = lerp(x0, x1, (i + .5) / 20), l = (20 + hsh(i, 4) * 30) * k; ctx.fillStyle = 'rgba(220,240,255,.9)'; ctx.beginPath(); ctx.moveTo(x - 3 * k, y); ctx.lineTo(x + 3 * k, y); ctx.lineTo(x, y + l); ctx.fill(); } }
/* un sprite pixel apoyado en la ladera (en unidades de pantalla): rot = ángulo de la pendiente */
function ladSprite(id, f, sx, sy, k, o = {}) { const c = o.canvas || elencoCanvas(id, f), cell = Math.max(1, Math.round(ELENCO[id].cell * k * U * (o.kk ?? 1))), [fx, fy] = toPx([sx, sy]); pxBlit(c, fx, fy, cell, { rot: o.rot, flip: o.flip, a: o.a, crop: o.crop }); }
/* la bandeja-trineo con los dos encima */
function bandejaDos(t, sx, sy, ang, k, o = {}) { ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang); ctx.fillStyle = 'rgb(196,204,214)'; ctx.beginPath(); ctx.ellipse(0, 0, 70 * k, 9 * k, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-60 * k, -6 * k, 50 * k, 2 * k); ctx.restore();
  const dx = Math.cos(ang), dy = Math.sin(ang); ladSprite('linaI', { wide: o.wide, happy: o.happy, blink: blinkAt(t, 47) }, sx - dx * 30 * k, sy - dy * 30 * k - 4 * k, k, { rot: ang }); ladSprite('pinguino', { quack: o.quack, wide: o.wide, blink: blinkAt(t, 1) }, sx + dx * 26 * k, sy + dy * 26 * k - 4 * k, k, { rot: ang });
  if (o.spray !== false) for (let i = 0; i < 14; i++) { const u = ((t * 3 + i / 14) % 1), q = [sx - dx * (70 + u * 140) * k, sy - dy * (70 + u * 140) * k - Math.sin(u * PI) * 40 * k * hsh(i, 2)]; ctx.fillStyle = `rgba(250,252,255,${.85 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (3 + u * 9) * k, 0, TAU); ctx.fill(); } }
/* ---------- el planeo de noche: Almagre abajo, el paraguas rosa con los dos colgados ---------- */
function planeoDraw(t, u, o = {}) {
  fill('#0c1020'); const V = valleDraw(MTX.valleN, .2 + u * .5, .85 - u * .25, 1.6), pond = [V.x + MTX.pond[0] * V.sc, V.y + MTX.pond[1] * V.sc];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, x = pond[0] + Math.cos(a) * 80 * V.sc * 1.1, y = pond[1] + Math.sin(a) * 22 * V.sc * 1.1, c = FAROL_COL[i % 6]; ctx.fillStyle = cssc(shc(c, .3)); ctx.beginPath(); ctx.arc(x, y, 2.6 * V.sc, 0, TAU); ctx.fill(); const gl = ctx.createRadialGradient(x, y, 0, x, y, 14 * V.sc); gl.addColorStop(0, cssc(c, .5)); gl.addColorStop(1, cssc(c, 0)); ctx.fillStyle = gl; ctx.fillRect(x - 14 * V.sc, y - 14 * V.sc, 28 * V.sc, 28 * V.sc); }
  if (o.sled !== undefined) { const x = W * (.92 - o.sled * .25), y = H * (.12 + o.sled * .4); ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); const gl = ctx.createRadialGradient(x, y, 0, x, y, 40); gl.addColorStop(0, 'rgba(200,236,255,.7)'); gl.addColorStop(1, 'rgba(200,236,255,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 40, y - 40, 80, 80); }
  ctx.restore(); T0();
  /* el paraguas con los dos */ const k = insK(), px = W * (.25 + u * .4), py = H * (.3 + Math.sin(t * 1.2) * .02 + u * .15), sw = Math.sin(t * 1.6) * .08;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(px, py); ctx.rotate(sw); const R = 150 * k * (o.k ?? 1);
  ctx.fillStyle = 'rgb(246,120,170)'; ctx.beginPath(); ctx.moveTo(-R, 0); ctx.quadraticCurveTo(0, -R * .9, R, 0); for (let i = 5; i >= 0; i--) ctx.quadraticCurveTo(-R + (i + .5) * R / 3, -R * .12, -R + i * R / 3, 0); ctx.fill(); ctx.fillStyle = 'rgb(200,80,130)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, -R * .45); ctx.lineTo(-R + i * R / 3 + 6 * k, 0); ctx.lineTo(-R + i * R / 3 + 14 * k, 0); ctx.fill(); }
  ctx.strokeStyle = 'rgb(60,50,56)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(0, -R * .45); ctx.lineTo(0, R * .9); ctx.stroke();
  const cell = Math.max(2, Math.round(3.6 * k * (o.k ?? 1))); ctx.imageSmoothingEnabled = false; const l = elencoCanvas('linaI', { happy: true, legL: 1, blink: blinkAt(t, 47) }), p = elencoCanvas('pinguino', { feet: true, quack: o.quack || hablaPico('pinguino', t), blink: blinkAt(t, 1) });
  ctx.drawImage(l, -l.width * cell - 6 * k, R * .8, l.width * cell, l.height * cell); ctx.drawImage(p, 6 * k, R * .85, p.width * cell, p.height * cell); ctx.restore(); T0();
  POS.linaI = py + R * .8; POS.pinguino = POS.linaI;
  nieve(t, .3, { speed: .6 });
}
