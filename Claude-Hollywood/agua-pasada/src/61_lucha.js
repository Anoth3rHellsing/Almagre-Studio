/* =====================================================================
   AGUA PASADA v2 · LA PELEA: ayudas para el beat 'em up (aplastar y estirar sprites, golpes, onomatopeyas, la barra de vida)
   ===================================================================== */
/* un sprite aplastado o estirado desde los pies (sx, sy), con giro (o.rot) y volteo (o.flip) */
function flanAplasta(id, f, x, y, z, sx, sy, o = {}) { if (z - CAM.z < 15) return; const c = elencoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx * (o.flip ? -1 : 1), sy); ctx.drawImage(c, -cx * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* un luchador en la lista de profundidad: sombra, sprite aplastado/estirado/girado y su marca para el diálogo */
function luchador(put_, id, f, x, y, z, o = {}) { put_(z - .3, () => { if (o.shadow !== false) pxShadow(id, x, z, Math.max(0, y)); flanAplasta(id, f, x, y, z, o.sx ?? 1, o.sy ?? 1, { flip: o.flip, rot: o.rot, k: o.k }); if (!o.noMark) posMark(id, x, y, z, o.h ?? ALTO[id] ?? 70); if (o.after) o.after(); }); }
/* una onomatopeya pegada al mundo (¡PLOC!, ¡POW!…): salta, crece y se va; t0 = cuándo */
function ono(s, t, t0, x, y, z, col = '#ffffff', dur = .7) { const a = t - t0; if (a < 0 || a > dur) return; const p = toPx(PJ(x, -y, z)), k = 1 + .5 * Math.exp(-a * 10), px = Math.max(3, Math.round(H / 110 * k)), w = s.length * 6 * px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .2); const xx = Math.round(p[0] - w / 2), yy = Math.round(p[1] - 60 * H / 1000 - a * 40 * H / 1000);
  pxText(ctx, s, xx + px, yy + px, px, '#000'); pxText(ctx, s, xx, yy, px, col, { shake: Math.floor(t * 18) }); ctx.restore(); T0(); }
/* el destello de un golpe: estrella de rayos */
function chispaGolpe(t, t0, x, y, z, col = '255,255,230') { const a = t - t0; if (a < 0 || a > .25) return; const p = PJ(x, -y, z), s = PS(z), r = (30 + a * 200) * s; ctx.save(); ctx.strokeStyle = `rgba(${col},${1 - a / .25})`; ctx.lineWidth = Math.max(1, 4 * s); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + t0; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r * .3, p[1] + Math.sin(an) * r * .3); ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); }
/* salpicadura de agua al partirse una gota o al evaporarse (vapor) */
function salpica(t, t0, x, y, z, k = 1, vapor = false) { const a = t - t0; if (a < 0 || a > .8) return; const s = PS(z); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU, v = (60 + hsh(i, t0) * 80) * k, p = PJ(x + Math.cos(an) * v * a * 2, -y - Math.sin(an) * v * a * 2 + 300 * a * a * (vapor ? -1 : 1), z), r = (vapor ? 12 + a * 40 : 5) * s * k;
  ctx.fillStyle = vapor ? `rgba(230,230,240,${.5 * (1 - a / .8)})` : `rgba(170,214,244,${1 - a / .8})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
/* HUD de recreativa: la barra del jefe arriba y la del jugador abajo a la izquierda (frac 0…1) */
function hudBarra(t, nombre, frac, o = {}) { const k = insK(), px = Math.max(3, Math.round(H / 260)), x0 = o.x ?? W * .2, y0 = o.y ?? H * .1, w = o.w ?? W * .6, h = (o.h ?? 26) * k, a = o.a ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  pxText(ctx, nombre, x0 + px, y0 - 9 * px + px, px, '#000'); pxText(ctx, nombre, x0, y0 - 9 * px, px, o.col ?? '#ffd84a');
  ctx.fillStyle = '#000'; ctx.fillRect(x0 - 4 * k, y0 - 4 * k, w + 8 * k, h + 8 * k); ctx.fillStyle = 'rgb(70,20,20)'; ctx.fillRect(x0, y0, w, h);
  const ghost = o.ghost ?? frac; ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(x0, y0, w * clamp(ghost), h); const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, o.c1 ?? 'rgb(255,120,90)'); g.addColorStop(1, o.c2 ?? 'rgb(200,40,30)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w * clamp(frac), h);
  for (let i = 1; i < 10; i++) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x0 + w * i / 10, y0, 2 * k, h); } ctx.restore(); T0(); }
/* «CONTINUE? 9…» sobre la imagen oscurecida (t0 = cuándo empieza la cuenta) */
function hudContinue(t, t0) { const a = t - t0; if (a < 0) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${Math.min(.6, a * 2)})`; ctx.fillRect(0, 0, W, H);
  const p1 = Math.round(H / 90), s1 = 'CONTINUE?', w1 = s1.length * 6 * p1; pxText(ctx, s1, W / 2 - w1 / 2, H * .3, p1, Math.floor(t * 3) % 2 ? '#ffffff' : '#ffd84a');
  const n = String(Math.max(0, 9 - Math.floor(a * 1.25))), p2 = Math.round(H / 30), w2 = n.length * 6 * p2; pxText(ctx, n, W / 2 - w2 / 2 + p2 * .5, H * .44 + p2 * .5, p2, '#000'); pxText(ctx, n, W / 2 - w2 / 2, H * .44, p2, '#ff5a4a'); ctx.restore(); T0(); }
/* «INSERT COIN» y luego «PLAYER 2… 8 JOIN!» */
function hudMoneda(t, t0) { const a = t - t0; if (a < 0 || a > 3.4) return; const px = Math.round(H / 100); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const s = a < 1 ? 'INSERT COIN' : `PLAYER ${Math.min(8, 2 + Math.floor((a - 1) * 4))} ` + (a > 2.6 ? 'JOIN!' : '...'), w = s.length * 6 * px; if (a > 1 || Math.floor(t * 6) % 2) { pxText(ctx, s, W / 2 - w / 2 + px, H * .2 + px, px, '#000'); pxText(ctx, s, W / 2 - w / 2, H * .2, px, a > 2.6 ? '#7dff9a' : '#ffffff'); }
  ctx.restore(); T0(); }
/* ---------- v4 · efectos de la pelea con el Grifo ---------- */
/* chispas de latón: un abanico de rayas doradas que suben, caen con la gravedad y se apagan (sin estado) */
function chispasLaton(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > .6) return; const s = PS(z); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const an = -PI / 2 + (hsh(i, t0) - .5) * 2.8, v = (220 + hsh(i, t0 + 1) * 420) * k, vx = Math.cos(an) * v, vy = Math.sin(an) * v, px = x + vx * a, py = -y + vy * a + 490 * a * a, ex = px - vx * .035, ey = py - (vy + 980 * a) * .035;
    const p = PJ(px, py, z), q = PJ(ex, ey, z), al = 1 - a / .6; ctx.strokeStyle = `rgba(255,${200 - 120 * a | 0},${90 - 80 * a | 0},${al})`; ctx.lineWidth = Math.max(.8, 2.4 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  ctx.restore(); const c = PJ(x, -y, z); LGT(c[0], c[1], 160 * s, '255,200,110', .5 * (1 - a / .6)); }
/* cascotes y polvo del pisotón: trozos de hormigón que saltan girando y una nube que se abre (sin estado) */
function cascotesPresa(t, t0, x, z) { const a = t - t0; if (a < 0 || a > 1.6) return; const s = PS(z);
  for (let i = 0; i < 22; i++) { const h = j => hsh(i, t0 * 3 + j), vx = (h(1) - .5) * 700, vy = -(260 + h(2) * 520), vz = (h(3) - .5) * 240, tt = Math.min(a, 1.4), yy = Math.min(0, vy * tt + 490 * tt * tt), p = PJ(x + vx * tt, yy, z + vz * tt), r = (4 + h(4) * 10) * PS(z + vz * tt);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a * (h(5) - .5) * 18); ctx.fillStyle = `rgba(${120 + h(6) * 40 | 0},${118 + h(6) * 36 | 0},${112 + h(6) * 30 | 0},${1 - seg(a, 1.2, 1.6)})`; ctx.fillRect(-r, -r * .6, r * 2, r * 1.2); ctx.restore(); }
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, R = (40 + a * 260) * (1 + .2 * hsh(i, t0)), p = PJ(x + Math.cos(an) * R, -20 - a * 40, z + Math.sin(an) * R * .4), r = (30 + a * 70) * s, al = .35 * (1 - a / 1.6);
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(200,206,214,${al})`); g.addColorStop(1, 'rgba(200,206,214,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } }
/* un punto del cuerpo del Grifo (dx hacia su espalda, altura h) con su giro alrededor del pie */
function grifoPunto(gx, gy, z, dx, h, rot) { const f = PJ(gx, -gy, z), p = PJ(gx + dx, -(gy + h), z), vx = p[0] - f[0], vy = p[1] - f[1], c = Math.cos(rot), sn = Math.sin(rot); return [f[0] + vx * c - vy * sn, f[1] + vx * sn + vy * c]; }
/* las abolladuras que le van quedando al Grifo, y el vapor que se escapa por ellas */
function abolladuras(t, gx, gy, z, rot) { const s = PS(z);
  for (const [t0, dx, h, k] of ABOLL) { if (t < t0) continue; const a = t - t0, p = grifoPunto(gx, gy, z, dx, h, rot), r = 13 * k * s * clamp(a / .08);
    ctx.fillStyle = 'rgba(70,46,16,.75)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .7, -.4, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,236,170,.8)'; ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .7, -.4, PI * .9, PI * 1.6); ctx.stroke();
    if (a > .15) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const q = grifoPunto(gx, gy, z, dx * 1.1, h + 6, rot); steamCols(t, { x: gx + (q[0] - PJ(gx, 0, z)[0]) / s, y: (q[1] - PJ(0, 0, z)[1]) / s, z: z - 1 }, { n: 2, h: 80 + 20 * k, w: 2.2, col: [236, 244, 240], a: .32 * Math.min(1, (a - .15) * 3), sway: 10, drift: 1.4 }); ctx.restore(); } } }
/* la cámara lenta del gancho: franjas de cine que entran, viñeta fría y un pulso */
function ralentiPantalla(t) { if (t < RALENTI[0] - .05 || t > RALENTI[1]) return; const a = clamp((t - RALENTI[0]) / .15) * (1 - seg(t, RALENTI[1] - .1, RALENTI[1])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(160,178,214,${.35 * a})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(0,0,0,${a})`; const b = H * .09 * a; ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b); ctx.restore(); T0(); }
