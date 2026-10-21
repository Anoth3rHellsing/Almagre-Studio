/* =====================================================================
   ¡TIC, TAC, TALENTO! · EL CARTEL FINAL (un telón rojo con el título en bombillas y el reparto entero)
   ===================================================================== */
function cartelFinTic(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2)); fill('#1a0408');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.drawImage(TEX.velvet.c, 0, 0, W, H); const g = ctx.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 28; i++) g.addColorStop(i / 28, i % 2 ? 'rgba(0,0,0,.45)' : 'rgba(255,140,150,.1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .45, H * .1, W / 2, H * .5, H * .9); v.addColorStop(0, 'rgba(255,220,170,.25)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 2) / 1.2)), a3 = sm(clamp((u - 3.4) / 1.2));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a1 * out; teBulbText(ctx, '¡TIC, TAC, TALENTO!', W / 2, H * .22, 58 * k, t); ctx.restore(); T0();
  titleText('Gran Gala Tic-Tac · Teatro Principal de Almagre', W / 2, H * .36, 30 * k, `rgba(255,224,170,${a2 * out})`, { font: '"Playfair Display", serif', weight: 700 });
  const ids = [['severino', { happy: true }], ['fermin', { happy: true }], ['teo', { happy: true }], ['valeria', { happy: true }], ['rosaura', { laugh: true }], ['evaristo', { laugh: true }], ['pituca', { laugh: true }], ['prospero', { happy: true, sash: true }], ['ramiro', { spy: true, feet: true, shades: true }], ['becario', { happy: true }], ['beige', { party: true, laugh: true }], ['secamanos', { happy: true }], ['hortensia', { happy: true }], ['lola', { happy: true }], ['rosa', { happy: true }], ['paz', { happy: true }], ['tetera', { happy: true }]];
  const c = Math.max(2, Math.round(H / 330)); ids.forEach(([id, f], i) => { const ai = sm(clamp((u - 3.4 - i * .12) / .6)); blitPx(elencoCanvas(id, f), W * (.1 + i * .8 / (ids.length - 1)), H * .66 + (i % 2) * 6 * k, c, { a: ai * out }); });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a3 * out * .9;
  ['Presenta: Severino Mansilla · Cierra la gala: Fermín Arrieta', 'Jurado: Rosa Mijares, Doña Paz y la Tetera · Y todo Almagre en el patio de butacas', 'Dibujo, voces y música hechos solo con código · Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.76 + i * .05), p, ['#ffe0aa', '#f3e4d4', '#c8a8a0'][i]));
  ctx.restore(); T0();
}
