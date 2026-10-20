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
/* ---------- el teleférico por fuera: u 0…1 del recorrido; o.pass (0…1 de la cabina que baja) ---------- */
function telefericoExt(t, u, o = {}) {
  fill('#bcd'); valleDraw(MTX.valle, .3 + u * .3, .62 - u * .35, 1.3);
  camPantalla(); const A = [-1100, 760], B = [1100, -760], P = v => [lerp(A[0], B[0], v), lerp(A[1], B[1], v) + Math.sin(v * PI) * 90];
  /* los dos cables y la torre que pasa */
  ctx.strokeStyle = 'rgba(40,40,50,.9)'; ctx.lineWidth = 2.4; for (const d of [0, 60]) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = P(i / 30); i ? ctx.lineTo(p[0] + d, p[1] + d * .4) : ctx.moveTo(p[0] + d, p[1] + d * .4); } ctx.stroke(); }
  const tw = ((.55 - u * 1.4) % 1 + 1) % 1 * 2400 - 1200; ctx.fillStyle = 'rgb(70,70,80)'; ctx.beginPath(); ctx.moveTo(tw - 20, 600); ctx.lineTo(tw - 8, -120); ctx.lineTo(tw + 8, -120); ctx.lineTo(tw + 20, 600); ctx.fill(); ctx.fillRect(tw - 60, -130, 120, 14);
  const cp = P(.42 + Math.sin(t * .3) * .01); cabinaRoja(t, cp[0], cp[1] + 110, FOC, 1.8, (cx, cy, s) => { const c1 = elencoCanvas('linaI', { happy: true, blink: blinkAt(t, 47) }), c2 = elencoCanvas('pinguino', { blink: blinkAt(t, 1) }); ctx.imageSmoothingEnabled = false; const cell = 2.2 * s; ctx.drawImage(c1, cx - 40 * s, cy - c1.height * cell * .8, c1.width * cell, c1.height * cell); ctx.drawImage(c2, cx + 2 * s, cy - c2.height * cell * .78, c2.width * cell, c2.height * cell); });
  if (o.pass !== undefined && o.pass > 0 && o.pass < 1) { const q = P(1 - o.pass); cabinaRoja(t, q[0] + 60, q[1] + 134, FOC, 1.4, (cx, cy, s) => { const c = elencoCanvas('cubito', {}), cell = 2.4 * s; ctx.imageSmoothingEnabled = false; for (const dx of [-36, 4]) ctx.drawImage(c, cx + dx * s, cy - c.height * cell * .7, c.width * cell, c.height * cell); }); }
  /* copas de pino que pasan por delante, de arriba abajo (se sube) */
  for (let i = 0; i < 5; i++) { const S = EQX.pines[i % 4], y = ((i * 260 + t * 120) % 1600) - 600, x = -900 + i * 430 + (i % 2) * 120; ctx.globalAlpha = .95; ctx.drawImage(S.c, x - 160, y, 320, 320 * S.c.height / S.c.width); ctx.globalAlpha = 1; }
  nieve(t, .35);
}
/* ---------- dentro de la cabina (inserto): el valle por la ventana, la otra cabina que se cruza, Lina y el pingüino ---------- */
function cabinaInt(t, t0, t1, o = {}) {
  const k = insK(), u = (t - t0) / (t1 - t0), wx = W * .1, wy = H * .12, ww = W * .8, wh = H * .5;
  fill('#2a1a1c'); valleDraw(MTX.valle, .25 + u * .5, .7 - u * .5, 1.5, [wx, wy, ww, wh]);
  if (o.pass !== undefined && o.pass > 0 && o.pass < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.restore(); T0(); camPantalla(); const x = lerp(700, -700, o.pass), y = lerp(-500, 200, o.pass); ctx.save(); ctx.beginPath(); ctx.rect((wx - W / 2) / U, (wy - H / 2) / U, ww / U, wh / U); ctx.clip();
    ctx.strokeStyle = 'rgba(40,40,50,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(900, -700); ctx.lineTo(-900, 500); ctx.stroke(); cabinaRoja(t, x, y, FOC, 2.4, (cx, cy, s) => { const c = elencoCanvas('cubito', { wide: o.pass > .4 }), cell = 2.6 * s; ctx.imageSmoothingEnabled = false; for (const dx of [-40, 4]) ctx.drawImage(c, cx + dx * s, cy - c.height * cell * .7, c.width * cell, c.height * cell); }); ctx.restore(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(214,236,255,.12)'; ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + ww * .2, wy); ctx.lineTo(wx, wy + wh * .6); ctx.fill();
  ctx.fillStyle = 'rgb(196,48,52)'; ctx.fillRect(0, 0, W, wy); ctx.fillRect(0, wy + wh, W, H - wy - wh); ctx.fillRect(0, 0, wx, H); ctx.fillRect(wx + ww, 0, W - wx - ww, H); ctx.fillStyle = 'rgb(150,30,36)'; ctx.fillRect(wx - 8 * k, wy - 8 * k, ww + 16 * k, 8 * k); ctx.fillRect(wx - 8 * k, wy + wh, ww + 16 * k, 8 * k); ctx.fillRect(W / 2 - 4 * k, wy, 8 * k, wh);
  ctx.fillStyle = 'rgb(90,64,50)'; ctx.fillRect(W * .08, H * .82, W * .84, H * .05); ctx.fillStyle = 'rgb(246,236,214)'; ctx.font = `600 ${18 * k}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('CAPACIDAD: 4 PERSONAS · NO ASOMARSE', W / 2, H * .095);
  const cell = Math.max(2, Math.round(H / 80)), base = H * .84, sw = Math.sin(t * 1.3) * 3 * k; ctx.imageSmoothingEnabled = false;
  const l = elencoCanvas('linaI', o.lina || {}), p = elencoCanvas('pinguino', o.pen || {}); ctx.drawImage(l, W * .36 - l.width * cell / 2 + sw, base - l.height * cell, l.width * cell, l.height * cell); ctx.save(); ctx.translate(W * .62 + sw, base); ctx.scale(-1, 1); ctx.drawImage(p, -p.width * cell / 2, -p.height * cell + (o.wave ? -Math.abs(Math.sin(t * 8)) * 2 * cell : 0), p.width * cell, p.height * cell); ctx.restore();
  ctx.restore(); T0(); POS.linaI = H * .86; POS.pinguino = H * .86; POS.lina = H * .86;
  fadeTo('#000', 1 - seg(t, t0, t0 + .3)); if (t > t1 - .3) fadeTo('#000', seg(t, t1 - .3, t1));
}
/* ---------- la ladera (de lado) ---------- */
const LAD = { K: 1.5, JUMP: 9800, SNOWMAN: 6200, END: 10400 };
const ladY = X => X < 0 ? 0 : X * .42 + Math.sin(X / 900) * 60 + Math.sin(X / 260) * 10 - (X > LAD.JUMP - 400 && X < LAD.JUMP ? Math.sin((X - LAD.JUMP + 400) / 400 * PI) * 50 : 0);
const ladAng = X => Math.atan2(ladY(X + 20) - ladY(X - 20), 40);
const LAD_TREES = Array.from({ length: 60 }, (_, i) => ({ X: -600 + i * 190 + hsh(i, 3) * 140, d: hsh(i, 4) < .45 ? -1 : 1, k: .7 + hsh(i, 5) * .5, s: i % 3 }));
/* o.cam = {x, k}; o.dusk 0…1; o.av (X del frente del alud o null); o.items(sx, sy) para lo que se dibuja encima; o.spa (el balneario al principio) */
function laderaDraw(t, o = {}) {
  const k = o.cam.k ?? LAD.K, cx = o.cam.x, cyW = ladY(cx) - (o.cam.dy ?? 0), dk = clamp(o.dusk ?? 0), S = X => [(X - cx) * k, (ladY(X) - cyW) * k + 120];
  /* el cielo del atardecer al anochecer */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([120, 140, 200], [24, 30, 70], dk))); g.addColorStop(.7, cssc(mixc([250, 190, 160], [120, 90, 140], dk))); g.addColorStop(1, cssc(mixc([255, 214, 180], [150, 110, 150], dk))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* la cordillera lejana y el bosque del medio, con paralaje */
  const cs = MTX.cord.c, cw = W * 1.6, ch = cw * cs.height / cs.width; ctx.globalAlpha = 1 - dk * .5; ctx.drawImage(cs, -((cx * k * .02) % (cw - W)) - W * .2, H * .5 - ch, cw, ch); ctx.globalAlpha = 1;
  ctx.fillStyle = cssc(mixc([150, 170, 200], [50, 60, 96], dk)); ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 8) { const X = x + cx * k * .25 * U; ctx.lineTo(x, H * .58 + Math.sin(X * .004) * 30 + Math.sin(X * .011) * 12 + (x / W) * H * .12); } ctx.lineTo(W, H); ctx.fill();
  ctx.fillStyle = cssc(mixc([60, 90, 96], [24, 34, 50], dk)); for (let i = 0; i < 60; i++) { const X = i * 90 - ((cx * k * .25 * U) % 90), x = X, y = H * .6 + Math.sin((x + cx * k * .25 * U) * .004) * 30 + (x / W) * H * .12; if (x < -20 || x > W + 20) continue; const h = 30 + hsh(i, 9) * 26; ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + h * .3, y + 6); ctx.lineTo(x - h * .3, y + 6); ctx.fill(); }
  if (o.lights) { ctx.fillStyle = 'rgba(255,214,140,.9)'; for (let i = 0; i < 40; i++) { const x = W * (.6 + hsh(i, 2) * .38), y = H * (.8 + hsh(i, 3) * .1); ctx.fillRect(x, y, 2.4, 2.4); } }
  ctx.restore(); T0();
  /* el balneario al principio (la trampilla de mercancías) */
  if (o.spa) { const a = S(-200); ctx.fillStyle = 'rgb(170,214,240)'; ctx.fillRect(a[0] - 900 * k, a[1] - 700 * k, 900 * k, 700 * k); ctx.fillStyle = 'rgb(130,180,220)'; for (let y = 0; y < 700; y += 46) ctx.fillRect(a[0] - 900 * k, a[1] - y * k, 900 * k, 1.5); ctx.fillStyle = 'rgb(60,90,130)'; ctx.fillRect(a[0] - 160 * k, a[1] - 150 * k, 130 * k, 110 * k); ctx.fillStyle = 'rgb(246,236,214)'; ctx.font = `${Math.max(3, 18 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('MERCANCÍAS', a[0] - 95 * k, a[1] - 160 * k); carambanos2(a[0] - 900 * k, a[0], a[1] - 700 * k, k); }
  /* pinos de detrás */
  for (const T of LAD_TREES) if (T.d < 0) { const p = S(T.X), sp = EQX.pines[T.s], h = 480 * T.k * k; if (p[0] < -1200 || p[0] > 1200) continue; ctx.globalAlpha = 1 - dk * .3; ctx.drawImage(sp.c, p[0] - h * .3, p[1] - h - 60 * k, h * .6, h); ctx.globalAlpha = 1; }
  /* la ladera: nieve con sombra azul y las huellas del trineo */
  const x0 = cx - 1200 / k, x1 = cx + 1200 / k; ctx.beginPath(); let p = S(x0); ctx.moveTo(p[0], 700); for (let X = x0; X <= x1; X += 30) { p = S(X); if (X > LAD.JUMP && X < LAD.JUMP + 100) ctx.lineTo(p[0], p[1]); else ctx.lineTo(p[0], X > LAD.JUMP + 100 ? 700 : p[1]); } ctx.lineTo(S(x1)[0], 700); ctx.closePath();
  const sg = ctx.createLinearGradient(0, -200, 0, 600); sg.addColorStop(0, cssc(mixc([250, 252, 255], [190, 200, 236], dk))); sg.addColorStop(1, cssc(mixc([196, 214, 240], [110, 120, 170], dk))); ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = cssc(mixc([170, 190, 226], [100, 110, 160], dk), .8); ctx.lineWidth = 2; for (const d of [-4, 4]) { ctx.beginPath(); for (let X = Math.max(0, x0); X <= Math.min(x1, o.trail ?? x1, LAD.JUMP); X += 40) { const q = S(X); X === Math.max(0, x0) ? ctx.moveTo(q[0], q[1] + d + 3) : ctx.lineTo(q[0], q[1] + d + 3); } ctx.stroke(); }
  /* rocas que asoman */ for (let i = 0; i < 30; i++) { const X = 300 + i * 360 + hsh(i, 7) * 200; if (X > LAD.JUMP - 200 && X < LAD.JUMP + 400) continue; const q = S(X); if (q[0] < -1100 || q[0] > 1100) continue; ctx.fillStyle = cssc(mixc([110, 110, 120], [60, 60, 80], dk)); ctx.beginPath(); ctx.ellipse(q[0], q[1] + 10 * k, 30 * k, 14 * k, ladAng(X), PI, TAU); ctx.fill(); ctx.fillStyle = 'rgba(250,252,255,.9)'; ctx.beginPath(); ctx.ellipse(q[0] - 4 * k, q[1] + 2 * k, 20 * k, 6 * k, ladAng(X), PI, TAU); ctx.fill(); }
  /* la cornisa: el borde con nieve colgando sobre el vacío */
  { const q = S(LAD.JUMP + 100); if (q[0] > -1200 && q[0] < 1200) { ctx.fillStyle = cssc(mixc([246, 250, 255], [180, 190, 230], dk)); ctx.beginPath(); ctx.moveTo(q[0] - 140 * k, q[1] - 6 * k); ctx.quadraticCurveTo(q[0] + 20 * k, q[1] - 30 * k, q[0] + 40 * k, q[1] + 10 * k); ctx.lineTo(q[0] - 10 * k, q[1] + 60 * k); ctx.lineTo(q[0] - 140 * k, q[1] + 40 * k); ctx.fill(); ctx.fillStyle = cssc(mixc([90, 96, 110], [40, 44, 60], dk)); ctx.beginPath(); ctx.moveTo(q[0] - 10 * k, q[1] + 50 * k); ctx.lineTo(q[0] + 10 * k, q[1] + 700); ctx.lineTo(q[0] - 300 * k, q[1] + 700); ctx.fill(); } }
  /* el muñeco de nieve contra el que se estrella una moto */
  if (o.snowman !== false) { const q = S(LAD.SNOWMAN), sm2 = o.snowmanHit ?? -1; if (q[0] > -1200 && q[0] < 1200) { camPantalla(); ctx.save(); ctx.translate(0, q[1]); munecoNieve(t, q[0], FOC, { k: k * .9, burst: sm2 > 0 ? sm2 : -1, hat: true }); ctx.restore(); } }
  if (o.items) o.items(S, k);
  /* pinos de delante */
  LAD_TREES.forEach((T, i) => { if (T.d < 0 || i % 4) return; const q = S(T.X), sp = EQX.pines[T.s], h = 640 * T.k * k; if (q[0] < -1300 || q[0] > 1300 || T.X > LAD.JUMP - 300 && T.X < LAD.JUMP + 300) return; ctx.drawImage(sp.c, q[0] - h * .3, q[1] - h + 330 * k, h * .6, h); });
  /* el alud: un frente de nieve que rueda y lo tapa todo detrás */
  if (o.av !== undefined && o.av !== null) { const q = S(o.av), R = 260 * k; ctx.fillStyle = cssc(mixc([246, 250, 255], [200, 210, 240], dk)); ctx.fillRect(-2000, -2000, q[0] + 2000 - R * .4, 4000);
    for (let i = 0; i < 9; i++) { const a = i / 8, cxp = q[0] - R * .4 + Math.sin(t * 6 + i) * 10 * k, cyp = q[1] - a * R * 3.6 + R * .4, rr = R * (.8 + .35 * Math.sin(t * 5 + i * 1.7)); const gq = toPx([cxp, cyp]); cartoonCloud(gq[0], gq[1], rr * U, { a: 1, n: 7, puff: true, t, grey: dk * .3 }); }
    for (let i = 0; i < 30; i++) { const u = ((t * 2 + i / 30) % 1), sx = q[0] + u * 160 * k * (hsh(i, 2) + .3), sy = q[1] - hsh(i, 3) * R * 3 - u * 60 * k; ctx.fillStyle = `rgba(250,252,255,${1 - u})`; ctx.beginPath(); ctx.arc(sx, sy, (4 + u * 10) * k, 0, TAU); ctx.fill(); } }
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
  const cell = Math.max(2, Math.round(3.6 * k * (o.k ?? 1))); ctx.imageSmoothingEnabled = false; const l = elencoCanvas('linaI', { happy: true, legL: 1, blink: blinkAt(t, 47) }), p = elencoCanvas('pinguino', { feet: true, quack: o.quack, blink: blinkAt(t, 1) });
  ctx.drawImage(l, -l.width * cell - 6 * k, R * .8, l.width * cell, l.height * cell); ctx.drawImage(p, 6 * k, R * .85, p.width * cell, p.height * cell); ctx.restore(); T0();
  POS.linaI = py + R * .8; POS.pinguino = POS.linaI;
  nieve(t, .3, { speed: .6 });
}
