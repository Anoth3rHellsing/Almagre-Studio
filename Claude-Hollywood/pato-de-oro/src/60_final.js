/* =====================================================================
   EL PATO DE ORO · EL CARTEL FINAL: «Ramiro Lagos volverá en GRAZNA OTRO DÍA»
   ===================================================================== */
function sceneCartel(t) {
  const A = CAR.A, u = t - A, k = insK(), out = 1 - seg(t, CAR.END - 1.2, CAR.END);
  fill('#120e0c');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const sp = .05 + hsh(i, 1) * .06, p = (u * sp + hsh(i, 2)) % 1, x = hsh(i, 3) * W, y = H * (p * 1.3 - .15), r = (6 + hsh(i, 4) * 12) * k, sq = Math.abs(Math.cos(u * (2 + hsh(i, 5) * 3) + i)); ctx.fillStyle = 'rgba(255,214,90,.25)'; ctx.beginPath(); ctx.ellipse(x, y, r * sq + 1, r, 0, 0, TAU); ctx.fill(); } ctx.restore(); T0();
  const a1 = sm(clamp((u - .3) / 1)), a2 = sm(clamp((u - 1.4) / 1)), a3 = sm(clamp((u - 3) / 1)), a4 = sm(clamp((u - 4.6) / 1));
  titleText('RAMIRO LAGOS VOLVERÁ EN', W / 2, H * .2, 54 * k, '#f6ead6', { a: a1 * out, spacing: 8 * k });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.shadowColor = 'rgba(255,200,90,.8)'; ctx.shadowBlur = 20 * k; titleText('«GRAZNA OTRO DÍA»', W / 2, H * .34, 120 * k, '#ffd24a', { a: a2 * out, spacing: 10 * k }); ctx.restore(); T0();
  const c = Math.max(2, Math.round(H / 200)); [['lina', { happy: true }], ['beige', { happy: true }], ['ramiro', { spy: true, feet: true, shades: true }], ['caudal', { happy: true, shine: true }], ['fermin', { happy: true }]].forEach(([id, f], i) => blitPx(elencoCanvas(id, f), W * (.32 + i * .09), H * .64, c * (id === 'caudal' ? .6 : id === 'beige' ? .6 : 1), { a: a3 * out }));
  titleText('Sexta aventura de Ramiro Lagos · una misión de A.G.U.A.', W / 2, H * .71, 34 * k, '#ffd0a0', { a: a4 * out, font: '"Caveat", cursive', weight: 600 });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Ramiro Lagos · Lina · el Doctor Beige · Fermín · Don Caudal', 'Rosa Mijares · la Tetera · Don Próspero · Pipa · Tito · Valeria · Teo · Lola', 'Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.78 + i * .045), p, ['#f3e4d4', '#f3e4d4', '#ff8cb4'][i]));
  ctx.restore(); T0();
}
