/* =====================================================================
   PLANTA 99 · LA CABINA POR DENTRO (inserto a pantalla completa, en unidades de pantalla) Y LOS RÓTULOS DE CAPÍTULO
   cabinaDentro(t, o): paredes de acero, pasamanos, espejo, la botonera con la pantallita donde está Botones (cara amable),
   Ramiro (o.ramiro: opciones de cuadro), las puertas (o.doors 0…1 abiertas) y la planta (o.floor).
   ===================================================================== */
function cabinaDentro(t, o = {}) {
  const k = H / 1000, w = W, h = H; fill('#22242a'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la pared del fondo: acero cepillado en paneles, con el espejo y el pasamanos */
  const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgb(120,124,134)'); g.addColorStop(.5, 'rgb(186,190,198)'); g.addColorStop(1, 'rgb(112,116,126)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h * .84);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; for (let x = 0; x < w; x += 70 * k) ctx.fillRect(x, 0, 2 * k, h * .84);
  ctx.fillStyle = 'rgba(200,220,240,.35)'; ctx.fillRect(w * .12, h * .12, w * .76, h * .38); ctx.strokeStyle = 'rgb(160,130,70)'; ctx.lineWidth = 6 * k; ctx.strokeRect(w * .12, h * .12, w * .76, h * .38);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(w * .2, h * .12); ctx.lineTo(w * .32, h * .12); ctx.lineTo(w * .2, h * .5); ctx.lineTo(w * .12, h * .5); ctx.fill();
  ctx.fillStyle = 'rgb(200,160,80)'; ctx.fillRect(0, h * .6, w, 10 * k); ctx.fillStyle = 'rgb(240,206,120)'; ctx.fillRect(0, h * .6, w, 3 * k);
  /* el suelo de moqueta y la luz del techo */
  ctx.fillStyle = 'rgb(120,40,46)'; ctx.fillRect(0, h * .84, w, h * .16); ctx.fillStyle = 'rgba(240,200,90,.4)'; for (let x = 0; x < w; x += 30 * k) ctx.fillRect(x, h * .86, 14 * k, 4 * k);
  const lg = ctx.createRadialGradient(w / 2, 0, 0, w / 2, 0, h * .7); lg.addColorStop(0, 'rgba(255,240,200,.35)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, w, h);
  /* la botonera, a la derecha: placa de latón, la pantallita con Botones y los botones */
  const bx = w * .64, by = h * .2, bw = w * .3, bh = h * .5; ctx.fillStyle = 'rgb(176,138,64)'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = 'rgb(220,186,110)'; ctx.fillRect(bx, by, bw, 4 * k);
  const sw = bw * .8, sh = sw * .62, sx = bx + (bw - sw) / 2, sy = by + 14 * k; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); ctx.translate(sx, sy); botonesPantalla(ctx, sw, sh, t, o.face || { happy: true, disp: String(o.floor ?? 99) }, { k: .98 }); ctx.restore();
  for (let i = 0; i < 10; i++) { const cx = bx + bw * (i % 2 ? .68 : .32), cy = sy + sh + 30 * k + Math.floor(i / 2) * 34 * k, lit = (o.lit || []).includes(i); ctx.fillStyle = lit ? 'rgb(255,200,80)' : 'rgb(240,232,210)'; ctx.beginPath(); ctx.arc(cx, cy, 11 * k, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(110,84,40)'; ctx.lineWidth = 2 * k; ctx.stroke(); }
  ctx.restore(); T0();
  /* Ramiro, grande, de frente a las puertas (mira a la izquierda) */
  if (o.ramiro) { const c = elencoCanvas('ramiro', o.ramiro), cell = Math.max(2, Math.round(H / 95)); pxBlit(c, w * .36, h * .86, cell, { flip: !!o.flip }); POS.ramiro = h * .5; }
  POS.botones = h * .3;
  /* las puertas: dos hojas que se cierran desde los lados, delante de todo */
  const u = 1 - clamp(o.doors ?? 1); if (u > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const dw = w / 2 * u, dg = ctx.createLinearGradient(0, 0, w, 0); dg.addColorStop(0, 'rgb(200,170,110)'); dg.addColorStop(1, 'rgb(150,120,70)'); ctx.fillStyle = dg; ctx.fillRect(0, 0, dw, h); ctx.fillRect(w - dw, 0, dw, h); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(dw - 3 * k, 0, 3 * k, h); ctx.fillRect(w - dw, 0, 3 * k, h); ctx.restore(); T0(); }
}
/* ---------- rótulos de capítulo ---------- */
/* la etiqueta del principio de cada capítulo: «PLANTA 99 · n/4» y el nombre (arriba, como el gancho de un clip) */
const capP = (s, sz = 2) => Math.max(2, Math.min(Math.round(H / 260), Math.floor(W * .9 / (s.length * 6 * sz + 16))));
function capTag(t, t0, n, name) { const u = t - t0; if (u < 0 || u > 3.0) return; const L = ['PLANTA 99 · ' + n + '/4', name.toUpperCase()], p = Math.min(capP(L[0]), capP(L[1], 1)), a = clamp(u / .25) * clamp((3.0 - u) / .4);
  clipBox(L, 1, Math.round(H * .008), p, ['#ffd84a', '#ffffff'], a); }
/* el final de cada capítulo: la imagen congelada (la pinta la escena) con un destello y la tarjeta CONTINUARÁ */
function capCont(t, t0, t1, n, name) { if (t < t0) return; const u = t - t0, p = Math.min(capP('CONTINUARÁ'), capP(n + '/4 · ' + name, 1));
  if (u < .25) fadeTo('#fff', (1 - u / .25) * .7);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = .55 * clamp(u / .3); ctx.fillStyle = '#888'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  clipBox(['CONTINUARÁ', n + '/4 · ' + name.toUpperCase()], 1, Math.round(H * .62), p, ['#7af0d0', '#ffffff'], clamp((u - .15) / .25));
  if (t > t1 - .3) fadeTo('#000', (t - (t1 - .3)) / .3); }
