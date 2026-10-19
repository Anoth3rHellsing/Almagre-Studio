/* =====================================================================
   SOLO SE NADA DOS VECES · INSERTOS: los títulos (la gota que recorre la pantalla y el agua que sube) y el cartel final
   En px de dispositivo, con k = H / 1000.
   ===================================================================== */
const TN = { A: 30.0, STOP: 31.6, WALK: [31.4, 32.9], CHOP: 33.3, FILL: [34.0, 35.0], T1: 35.2, T2: 37.4, T3: 39.6, T4: 40.6, VIL: 42.6, END: 46.0 };
/* el agua que sube desde abajo (u 0…1) con su ola y burbujas */
function waterRise(t, u, col = [40, 130, 200]) {
  if (u <= 0) return; const k = insK(), y0 = H * (1 - u * 1.05);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, cssc(shc(col, .25))); g.addColorStop(1, cssc(shc(col, -.35))); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 16 * k) ctx.lineTo(x, y0 + Math.sin(x * .012 + t * 5) * 14 * k + Math.sin(x * .03 - t * 3) * 6 * k); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4 * k; ctx.beginPath(); for (let x = 0; x <= W; x += 16 * k) { const y = y0 + Math.sin(x * .012 + t * 5) * 14 * k + Math.sin(x * .03 - t * 3) * 6 * k; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  for (let i = 0; i < 50; i++) { const ph = (t * (.12 + hsh(i, 1) * .2) + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin(t * 2 + i) * 14 * k, y = H - ph * (H - y0), r = (3 + hsh(i, 4) * 12) * k; if (y < y0 + 10 * k) continue; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0();
}
function titulosNada(t) {
  const k = insK(), cell = Math.max(2, Math.round(H / 190)); fill('#0a0c12');
  /* la gota: un círculo de agua que cruza la pantalla y se para en el centro */
  const fillU = sm(seg(t, TN.FILL[0], TN.FILL[1]));
  if (fillU < 1) { const cx = lerp(W * 1.15, W * .5, eio(seg(t, TN.A, TN.STOP))), cy = H * .5, R = H * .26 * (1 + fillU * 3);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R); g.addColorStop(0, 'rgb(150,220,250)'); g.addColorStop(1, 'rgb(30,110,180)'); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(cx, cy + R * .55, R * (.2 + i * .14) * (1 + .05 * Math.sin(t * 3 + i)), R * (.05 + i * .035), 0, 0, TAU); ctx.stroke(); }
    ctx.restore(); T0();
    if (t > TN.WALK[0]) { const u = seg(t, TN.WALK[0], TN.WALK[1]), x = lerp(cx - R * 1.1, cx - R * .1, u), chop = t > TN.CHOP, st = Math.floor(t / .16) % 2;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip(); blitPx(silCanvas('ramiro', { spy: true, feet: true, step: u < 1 ? st : 0, chop, kick: chop }), x, cy + R * .62, cell); ctx.restore(); T0(); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.arc(cx, cy, R, -2.3, -1.4); ctx.stroke(); ctx.restore(); T0(); }
  waterRise(t, fillU * .62 + (fillU >= 1 ? .03 * Math.sin(t) : 0));
  /* los rótulos */
  const a1 = clamp((t - TN.T1) / .5) * clamp((TN.T2 - .2 - t) / .4), a2 = clamp((t - TN.T2) / .5) * clamp((TN.T3 - .2 - t) / .4), a3 = clamp((t - TN.T3) / .5) * clamp((TN.END - .3 - t) / .5), a4 = clamp((t - TN.T4) / .5) * clamp((TN.END - .3 - t) / .5);
  titleText('A . G . U . A .  PRESENTA', W / 2, H * .3, 64 * k, '#e8f4ff', { a: a1, spacing: 10 * k });
  titleText('RAMIRO LAGOS', W / 2, H * .3, 150 * k, '#f6ead6', { a: a2, spacing: 12 * k });
  if (a2 > 0) blitPx(silCanvas('ramiro', { spy: true, feet: true, shades: true }, '#0a0c12'), W * .5, H * .68, cell * 1.6, { a: a2 });
  titleText('SOLO SE NADA', W / 2, H * .17 - (1 - sm(clamp((t - TN.T3) / .6))) * 40 * k, 150 * k, '#f6ead6', { a: a3, spacing: 10 * k });
  titleText('dos veces', W / 2, H * .31, 120 * k, '#7fd8ff', { a: a4, font: '"Pacifico", cursive' });
  if (t > TN.VIL) { const u = seg(t, TN.VIL, TN.END), cy = H * .78; blitPx(silCanvas('secamanos', { angry: true }, '#0a2440'), lerp(-W * .1, W * 1.1, u), cy - Math.sin(u * 12) * 10 * k, cell * 1.3);
    blitPx(silCanvas('beige', { party: true }, '#0a2440'), lerp(W * 1.1, -W * .1, u), cy + 30 * k, cell * 1.1); }
}
/* el cartel final */
function cartelFinNada(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2)); fill('#0b1220');
  waterRise(t, .07);
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 1.8) / 1.2)), a3 = sm(clamp((u - 3.2) / 1.2)), a4 = sm(clamp((u - 5) / 1.2));
  titleText('SOLO SE NADA', W / 2, H * .18, 100 * k, `rgba(246,234,214,${a1 * out})`, { spacing: 8 * k });
  titleText('dos veces', W / 2, H * .3, 90 * k, `rgba(127,216,255,${a1 * out})`, { font: '"Pacifico", cursive' });
  titleText('Ramiro Lagos volverá en', W / 2, H * .43, 34 * k, '#c8d4e0', { a: a2 * out, font: '"Space Mono", monospace', weight: 700 });
  titleText('Desde el estanque con amor', W / 2, H * .51, 64 * k, '#ffd84a', { a: a2 * out, font: '"Playfair Display", serif', weight: 700 });
  const c = Math.max(2, Math.round(H / 340)), y = H * .71; [['ramiro', { spy: true, feet: true, shades: true }], ['beige', { party: true, laugh: true }], ['secamanos', { happy: true }], ['rosa', { happy: true }], ['tetera', { happy: true }], ['prospero', { happy: true, sash: true }]]
    .forEach(([id, f], i) => blitPx(elencoCanvas(id, f), W * (.35 + i * .06), y, c, { a: a3 * out }));
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Ramiro Lagos · el Doctor Beige · el Barón Secamanos', 'Rosa Mijares · la Tetera · Don Próspero y Almagre entero', 'Dibujo, voces y música hechos solo con código · Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.76 + i * .045), p, ['#f3ead6', '#7fd8ff', '#a8b4c0'][i]));
  ctx.restore(); T0();
}
