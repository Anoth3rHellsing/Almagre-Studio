/* =====================================================================
   PLANTA 99 · LA CABINA POR DENTRO (inserto a pantalla completa, en unidades de pantalla) Y LOS RÓTULOS DE CAPÍTULO
   cabinaDentro(t, o): paredes de acero, pasamanos, espejo, la botonera con la pantallita donde está Botones (cara amable),
   Ramiro (o.ramiro: opciones de cuadro), las puertas (o.doors 0…1 abiertas) y la planta (o.floor).
   ===================================================================== */
function cabinaDentro(t, o = {}) {
  const k = H / 1000, w = W, h = H; fill('#22242a'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* lo que no se mueve (la pared de acero, el espejo, el pasamanos, la moqueta y la luz del techo) se pinta una vez por tamaño de pantalla y se calca */
  if (!cabinaDentro.capa || cabinaDentro.capa.key !== w + 'x' + h) { const cc = mk(w, h), cx_ = cc.getContext('2d');
  /* la pared del fondo: acero cepillado en paneles, con el espejo y el pasamanos */
  const g = cx_.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgb(120,124,134)'); g.addColorStop(.5, 'rgb(186,190,198)'); g.addColorStop(1, 'rgb(112,116,126)'); cx_.fillStyle = g; cx_.fillRect(0, 0, w, h * .84);
  /* los paneles de acero: junta oscura con su filo de luz, tornillos en las esquinas y las huellas de manos a la altura del pasamanos */
  for (let x = 70 * k; x < w; x += 140 * k) { cx_.fillStyle = 'rgba(40,42,50,.4)'; cx_.fillRect(x - 1.5 * k, 0, 2 * k, h * .84); cx_.fillStyle = 'rgba(255,255,255,.18)'; cx_.fillRect(x + .5 * k, 0, 1.2 * k, h * .84);
    for (const y of [h * .04, h * .56, h * .8]) { cx_.fillStyle = 'rgb(90,94,104)'; cx_.beginPath(); cx_.arc(x - 8 * k, y, 2.4 * k, 0, TAU); cx_.arc(x + 9 * k, y, 2.4 * k, 0, TAU); cx_.fill(); } }
  for (let i = 0; i < 9; i++) { const x = w * hsh(i, 41), y = h * (.62 + hsh(i, 42) * .12); cx_.fillStyle = 'rgba(90,96,110,.12)'; cx_.beginPath(); cx_.ellipse(x, y, 16 * k, 22 * k, hsh(i, 43) - .5, 0, TAU); cx_.fill(); }
  const ao = cx_.createLinearGradient(0, 0, w, 0); ao.addColorStop(0, 'rgba(20,20,26,.45)'); ao.addColorStop(.12, 'rgba(20,20,26,0)'); ao.addColorStop(.88, 'rgba(20,20,26,0)'); ao.addColorStop(1, 'rgba(20,20,26,.45)'); cx_.fillStyle = ao; cx_.fillRect(0, 0, w, h);
  cx_.fillStyle = 'rgba(200,220,240,.35)'; cx_.fillRect(w * .12, h * .12, w * .76, h * .38); cx_.strokeStyle = 'rgb(160,130,70)'; cx_.lineWidth = 6 * k; cx_.strokeRect(w * .12, h * .12, w * .76, h * .38);
  cx_.fillStyle = 'rgba(255,255,255,.18)'; cx_.beginPath(); cx_.moveTo(w * .2, h * .12); cx_.lineTo(w * .32, h * .12); cx_.lineTo(w * .2, h * .5); cx_.lineTo(w * .12, h * .5); cx_.fill();
  /* el espejo: la cabina reflejada más oscura, el pasamanos al revés y algún rayón */
  cx_.fillStyle = 'rgba(40,46,60,.22)'; cx_.fillRect(w * .12, h * .38, w * .76, h * .12); cx_.fillStyle = 'rgba(200,160,80,.35)'; cx_.fillRect(w * .12, h * .47, w * .76, 4 * k);
  cx_.strokeStyle = 'rgba(255,255,255,.22)'; cx_.lineWidth = 1; for (let i = 0; i < 5; i++) { const x = w * (.2 + hsh(i, 44) * .6), y = h * (.16 + hsh(i, 45) * .3); cx_.beginPath(); cx_.moveTo(x, y); cx_.lineTo(x + 20 * k * hsh(i, 46), y + 6 * k); cx_.stroke(); }
  /* el pasamanos de latón: tubo con su brillo, los soportes y la sombra en la pared */
  cx_.fillStyle = 'rgba(30,30,40,.25)'; cx_.fillRect(0, h * .6 + 12 * k, w, 10 * k);
  for (const x of [w * .08, w * .5, w * .92]) { cx_.fillStyle = 'rgb(150,116,56)'; cx_.fillRect(x - 3 * k, h * .6 + 6 * k, 6 * k, 14 * k); }
  { const hg = cx_.createLinearGradient(0, h * .6, 0, h * .6 + 12 * k); hg.addColorStop(0, 'rgb(250,226,150)'); hg.addColorStop(.35, 'rgb(214,170,90)'); hg.addColorStop(1, 'rgb(120,86,36)'); cx_.fillStyle = hg; cx_.fillRect(0, h * .6, w, 12 * k); }
  /* el suelo de moqueta y la luz del techo */
  cx_.fillStyle = 'rgb(120,40,46)'; cx_.fillRect(0, h * .84, w, h * .16); cx_.fillStyle = 'rgba(240,200,90,.4)'; for (let x = 0; x < w; x += 30 * k) cx_.fillRect(x, h * .86, 14 * k, 4 * k);
  for (let i = 0; i < 300; i++) { cx_.fillStyle = `rgba(${hsh(i, 47) < .5 ? '70,16,20' : '200,110,110'},.2)`; cx_.fillRect(w * hsh(i, 48), h * (.88 + hsh(i, 49) * .12), 2 * k, 1 * k); }
  { const wg = cx_.createRadialGradient(w * .4, h * .95, 0, w * .4, h * .95, w * .3); wg.addColorStop(0, 'rgba(230,170,160,.16)'); wg.addColorStop(1, 'rgba(230,170,160,0)'); cx_.fillStyle = wg; cx_.fillRect(0, h * .84, w, h * .16);
    const sg = cx_.createLinearGradient(0, h * .84, 0, h * .9); sg.addColorStop(0, 'rgba(20,10,14,.5)'); sg.addColorStop(1, 'rgba(20,10,14,0)'); cx_.fillStyle = sg; cx_.fillRect(0, h * .84, w, h * .06); }
  cx_.fillStyle = 'rgb(150,154,164)'; cx_.fillRect(0, h * .835, w, 6 * k); cx_.fillStyle = 'rgba(255,255,255,.35)'; cx_.fillRect(0, h * .835, w, 1.4 * k);
  /* el plafón del techo, que es de donde viene la luz */
  cx_.fillStyle = 'rgb(250,244,226)'; cx_.fillRect(w * .3, 0, w * .4, 8 * k); cx_.fillStyle = 'rgba(255,240,200,.25)'; cx_.fillRect(w * .28, 8 * k, w * .44, 4 * k);
  const lg = cx_.createRadialGradient(w / 2, 0, 0, w / 2, 0, h * .7); lg.addColorStop(0, 'rgba(255,240,200,.35)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); cx_.fillStyle = lg; cx_.fillRect(0, 0, w, h);
    cabinaDentro.capa = { key: w + 'x' + h, c: cc }; }
  ctx.drawImage(cabinaDentro.capa.c, 0, 0);
  /* la botonera, a la derecha: placa de latón, la pantallita con Botones y los botones */
  const bx = w * .64, by = h * .2, bw = w * .3, bh = h * .5; ctx.fillStyle = 'rgb(176,138,64)'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = 'rgb(220,186,110)'; ctx.fillRect(bx, by, bw, 4 * k);
  const sw = bw * .8, sh = sw * .62, sx = bx + (bw - sw) / 2, sy = by + 14 * k; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); ctx.translate(sx, sy); botonesPantalla(ctx, sw, sh, t, o.face || { happy: true, disp: String(o.floor ?? 99) }, { k: .98 }); ctx.restore();
  ctx.fillStyle = 'rgba(255,240,200,.35)'; ctx.fillRect(bx, by, 3 * k, bh); ctx.fillStyle = 'rgba(60,40,10,.4)'; ctx.fillRect(bx + bw - 3 * k, by, 3 * k, bh); ctx.fillRect(bx, by + bh - 3 * k, bw, 3 * k);
  for (const [sx_, sy_] of [[bx + 8 * k, by + 8 * k], [bx + bw - 8 * k, by + 8 * k], [bx + 8 * k, by + bh - 8 * k], [bx + bw - 8 * k, by + bh - 8 * k]]) { ctx.fillStyle = 'rgb(120,90,40)'; ctx.beginPath(); ctx.arc(sx_, sy_, 3 * k, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(220,190,120)'; ctx.lineWidth = k; ctx.beginPath(); ctx.moveTo(sx_ - 2 * k, sy_); ctx.lineTo(sx_ + 2 * k, sy_); ctx.stroke(); }
  const LBL = ['99', '66', '65', '40', '34', '33', '16', '1', '0', '!'];
  for (let i = 0; i < 10; i++) { const cx = bx + bw * (i % 2 ? .68 : .32), cy = sy + sh + 30 * k + Math.floor(i / 2) * 34 * k, lit = (o.lit || []).includes(i); ctx.fillStyle = 'rgba(60,40,10,.35)'; ctx.beginPath(); ctx.arc(cx + 1.5 * k, cy + 2 * k, 11 * k, 0, TAU); ctx.fill(); ctx.fillStyle = lit ? 'rgb(255,200,80)' : 'rgb(240,232,210)'; ctx.beginPath(); ctx.arc(cx, cy, 11 * k, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(110,84,40)'; ctx.lineWidth = 2 * k; ctx.stroke();
    ctx.fillStyle = lit ? 'rgb(120,60,10)' : 'rgb(120,100,70)'; ctx.font = `700 ${9 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(LBL[i], cx, cy + .5 * k); if (lit) LGT(cx, cy, 30 * k, '255,200,80', .4); }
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
