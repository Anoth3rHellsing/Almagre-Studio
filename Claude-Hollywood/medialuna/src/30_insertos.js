/* =====================================================================
   FRECUENCIA MEDIALUNA · INSERTOS a pantalla completa (en px de dispositivo, k = H / 1000)
   · contadorBig   OYENTES: 0, en LED rojo
   · monedas       Lola cuenta lo que le queda: 3,40
   · billete       «Hasta donde llegue»
   · kitInserto    el kit de radioaficionado en el contenedor
   · tituloNeon    FRECUENCIA MEDIALUNA, en neón sobre el autobús
   · cartelFin
   ===================================================================== */
const insK = () => H / 1000;
function blitPx(c, cx, by, cell, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(cx), Math.round(by)); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -1 : 1, 1); ctx.drawImage(c, -c.width * cell / 2, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
function titleText(s, x, y, size, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle'; ctx.font = `${o.weight ?? ''} ${Math.round(size)}px ${o.font ?? '"Bebas Neue", sans-serif'}`; if (o.glow) { ctx.shadowBlur = size * .4; ctx.shadowColor = o.glow; } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
function vignettePx(a = .55, col = '0,0,0') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, Math.hypot(W, H) * .55); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
/* ---------- OYENTES: 0 ---------- */
function contadorBig(t, n, o = {}) {
  const k = insK(); fill('#0a0608');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(20,12,16)'; ctx.fillRect(W / 2 - 520 * k, H / 2 - 260 * k, 1040 * k, 520 * k); ctx.strokeStyle = 'rgb(60,40,50)'; ctx.lineWidth = 10 * k; ctx.strokeRect(W / 2 - 520 * k, H / 2 - 260 * k, 1040 * k, 520 * k);
  const on = n > 0 || Math.floor(t * 1.4) % 2 === 0, col = n > 0 ? 'rgb(255,130,180)' : on ? 'rgb(255,60,80)' : 'rgb(90,20,30)';
  titleText('OYENTES', W / 2, H / 2 - 170 * k, 70 * k, 'rgb(180,130,150)', { font: '"Space Mono", monospace', weight: 700 });
  titleText(n.toLocaleString('es-ES'), W / 2, H / 2 + 40 * k, 330 * k, col, { font: '"Space Mono", monospace', weight: 700, glow: on ? col : null });
  ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < H; y += 4 * k) ctx.fillRect(0, y, W, 1.5 * k);
  ctx.restore(); vignettePx(.6); T0();
}
/* ---------- las monedas en el banco de la parada ---------- */
const COINS = [[1, 'rgb(220,190,90)'], [1, 'rgb(220,190,90)'], [1, 'rgb(220,190,90)'], [.2, 'rgb(200,140,90)'], [.2, 'rgb(200,140,90)']];
function monedas(t, u) {
  const k = insK(); fill('#2b2e36');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? 'rgb(62,66,74)' : 'rgb(70,74,82)'; ctx.fillRect(0, H * (.1 + i * .14), W, H * .12); }   // el banco de metal
  ctx.strokeStyle = 'rgba(200,214,236,.25)'; ctx.lineWidth = 2 * k; for (let i = 0; i < 30; i++) { const x = hsh(i, 1) * W, y = ((hsh(i, 2) * H + t * 400 * k) % H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4 * k, y + 20 * k); ctx.stroke(); }
  let sum = 0; COINS.forEach(([v, c], i) => { const ui = clamp((u - i * .16) / .2); if (ui <= 0) return; sum += v; const x = W * .2 + i * 150 * k, y = H * .48 - (1 - eio(ui)) * 60 * k, r = (v === 1 ? 62 : 44) * k;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x + 8 * k, y + 10 * k, r, r * .9, 0, 0, TAU); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.arc(x, y, r * .8, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(80,60,30,.8)'; ctx.font = `700 ${Math.round(r * .7)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(v === 1 ? '1' : '20', x, y + 2 * k); });
  if (u > .9) titleText(sum.toFixed(2).replace('.', ',') + ' $', W * .5, H * .78, 110 * k, '#f3ead6', { font: '"Caveat", cursive', weight: 700, a: clamp((u - .9) / .1) });
  ctx.restore(); vignettePx(.6); T0();
}
/* ---------- el billete ---------- */
function billete(t, u) {
  const k = insK(); fill('#1c1e26');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(-.04);
  ctx.fillStyle = 'rgb(240,232,212)'; ctx.fillRect(-460 * k, -230 * k, 920 * k, 460 * k); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(-460 * k, -230 * k, 920 * k, 80 * k);
  ctx.fillStyle = 'rgb(80,78,74)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${Math.round(52 * k)}px "Bebas Neue", sans-serif`; ctx.fillText('AUTOBUSES NOCTURNOS · REJILLA', -430 * k, -190 * k);
  ctx.font = `700 ${Math.round(30 * k)}px "Space Mono", monospace`; ctx.fillText('BILLETE SENCILLO', -430 * k, -100 * k); ctx.fillText('SALIDA:  00:47', -430 * k, -50 * k); ctx.fillText('DESTINO:', -430 * k, 20 * k);
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.font = `700 ${Math.round(66 * k)}px "Caveat", cursive`; ctx.fillText('hasta donde llegue', -200 * k, 24 * k);
  ctx.font = `700 ${Math.round(30 * k)}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(80,78,74)'; ctx.fillText('IMPORTE:  3,40', -430 * k, 110 * k);
  for (let i = 0; i < 18; i++) { ctx.fillStyle = 'rgb(28,30,36)'; ctx.beginPath(); ctx.arc(-460 * k + i * 54 * k, 230 * k, 12 * k, PI, 0); ctx.fill(); }
  if (u > .5) { const a = clamp((u - .5) / .1); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(180,40,60,.85)'; ctx.lineWidth = 8 * k; ctx.beginPath(); ctx.arc(300 * k, 90 * k, 80 * k, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(180,40,60,.85)'; ctx.font = `${Math.round(40 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('USADO', 300 * k, 92 * k); ctx.globalAlpha = 1; }
  ctx.restore(); vignettePx(.55); T0();
}
/* ---------- el kit en el contenedor ---------- */
function kitInserto(t, u) {
  const k = insK(); fill('#1a2a22');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 20; i++) { ctx.fillStyle = `rgba(${40 + hsh(i, 1) * 60 | 0},${50 + hsh(i, 2) * 60 | 0},${40 + hsh(i, 3) * 50 | 0},.9)`; ctx.beginPath(); ctx.ellipse(hsh(i, 4) * W, H * (.6 + hsh(i, 5) * .4), (60 + hsh(i, 6) * 120) * k, (40 + hsh(i, 7) * 60) * k, hsh(i, 8) * 3, 0, TAU); ctx.fill(); }   // bolsas de basura
  const lift = eio(clamp(u / .4)), cx = W / 2, cy = H * .55;
  ctx.fillStyle = 'rgb(176,140,90)'; ctx.fillRect(cx - 420 * k, cy - 160 * k, 840 * k, 320 * k);
  ctx.fillStyle = 'rgb(70,74,66)'; ctx.fillRect(cx - 360 * k, cy - 110 * k - lift * 30 * k, 520 * k, 220 * k); for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgb(220,214,190)'; ctx.beginPath(); ctx.arc(cx - 300 * k + i * 80 * k, cy - lift * 30 * k, 26 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,40,40)'; ctx.fillRect(cx - 302 * k + i * 80 * k, cy - 22 * k - lift * 30 * k, 4 * k, 20 * k); }
  ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(cx - 320 * k, cy - 90 * k - lift * 30 * k, 200 * k, 40 * k); ctx.fillStyle = 'rgb(40,30,30)'; ctx.fillRect(cx - 320 * k, cy - 90 * k - lift * 30 * k, 200 * k, 3 * k);
  ctx.strokeStyle = 'rgb(190,196,206)'; ctx.lineWidth = 8 * k; ctx.beginPath(); ctx.moveTo(cx + 120 * k, cy - 110 * k - lift * 30 * k); ctx.lineTo(cx + 260 * k, cy - 380 * k - lift * 30 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.roundRect(cx + 200 * k, cy - 40 * k, 120 * k, 70 * k, 20 * k); ctx.fill();   // micrófono de mano
  ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(cx - 380 * k, cy + 110 * k, 520 * k, 46 * k); ctx.fillStyle = 'rgb(40,40,46)'; ctx.font = `${Math.round(34 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('KIT DE RADIOAFICIONADO · PARA PIEZAS', cx - 370 * k, cy + 134 * k);
  ctx.fillStyle = 'rgb(200,40,40)'; ctx.font = `700 ${Math.round(48 * k)}px "Caveat", cursive`; ctx.save(); ctx.translate(cx + 260 * k, cy + 120 * k); ctx.rotate(-.15); ctx.fillText('no funciona', 0, 0); ctx.restore();
  ctx.restore(); vignettePx(.6); T0();
}
/* ---------- el título en neón ---------- */
function tituloNeon(t, a) {
  if (a <= 0) return; const k = insK(), fl = .85 + .15 * Math.sin(t * 23) * (hsh(Math.floor(t * 8), 3) > .8 ? 1 : 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .55; ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, W, H); ctx.restore();
  titleText('Frecuencia', W / 2, H * .38, 120 * k, `rgba(255,190,220,${a * fl})`, { font: '"Pacifico", cursive', glow: 'rgba(255,90,170,1)' });
  titleText('MEDIALUNA', W / 2, H * .56, 150 * k, `rgba(190,255,255,${a * fl})`, { glow: 'rgba(80,255,255,1)' });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; ctx.strokeStyle = `rgba(255,140,200,${(1 - ph) * .7})`; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.arc(W / 2, H * .7, (40 + ph * 260) * k, -PI * .8, -PI * .2); ctx.stroke(); } ctx.restore(); T0();
}
/* ---------- el cartel final ---------- */
function cartelFin(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2));
  fill('#0b0a12');
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 1.8) / 1.2)), a3 = sm(clamp((u - 3.4) / 1.2)), a4 = sm(clamp((u - 5) / 1.2));
  titleText('Frecuencia', W / 2, H * .26, 100 * k, `rgba(255,190,220,${a1 * out})`, { font: '"Pacifico", cursive', glow: 'rgba(255,90,170,1)' });
  titleText('MEDIALUNA', W / 2, H * .4, 120 * k, `rgba(190,255,255,${a1 * out})`, { glow: 'rgba(80,255,255,1)' });
  titleText('88.8 · Almagre', W / 2, H * .51, 50 * k, '#f3ead6', { a: a2 * out, font: '"Space Mono", monospace', weight: 700 });
  const c = Math.max(2, Math.round(H / 170)); blitPx(elencoCanvas('lola', { happy: true, phones: true }), W * .45, H * .72, c, { a: a3 * out }); blitPx(elencoCanvas('paz', { happy: true }), W * .56, H * .72, c, { a: a3 * out, flip: true });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Lola Frecuencia · Doña Paz · y Almagre entero', 'Dibujo, voces y música hechos solo con código', 'Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.8 + i * .05), p, ['#f3e4d4', '#a89c98', '#ec78a8'][i]));
  ctx.restore(); T0();
}
