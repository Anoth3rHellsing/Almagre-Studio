/* =====================================================================
   UN ALCALDE DE COPA · INSERTOS: la carta de Sinergia, la libreta de obras, la votación, el título y el cartel final
   ===================================================================== */
/* la resolución de Sinergia (u 0…1: aparece, se lee, cae el sello) */
function cartaSinergia(t, u) {
  const k = insK(); fill('#1a1c22');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2 + (1 - sm(clamp(u / .15))) * 60 * k); ctx.rotate(.025);
  ctx.fillStyle = 'rgb(236,234,226)'; ctx.fillRect(-420 * k, -400 * k, 840 * k, 800 * k); ctx.fillStyle = 'rgb(214,210,200)'; ctx.fillRect(-420 * k, -400 * k, 840 * k, 90 * k);
  ctx.fillStyle = 'rgb(70,70,74)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${Math.round(54 * k)}px "Bebas Neue", sans-serif`; ctx.fillText('SINERGIA S.A. · CIUDAD REJILLA', -390 * k, -355 * k);
  ctx.font = `700 ${Math.round(24 * k)}px "Space Mono", monospace`; ctx.fillText('RESOLUCIÓN Nº 4.096', -390 * k, -270 * k); ctx.fillText('ASUNTO: D. PRÓSPERO COPETE', -390 * k, -232 * k);
  ctx.font = `${Math.round(24 * k)}px "Space Mono", monospace`; ['Se le expulsa de Ciudad Rejilla', 'por EXCESO DE AMABILIDAD.', '', 'Motivos:', ' 1. Regalar paraguas.', ' 2. Plantar flores en horario laboral.', ' 3. Sonreír sin autorización.', ' 4. Saludar a los becarios por su nombre.']
    .forEach((s, i) => { if (u > .12 + i * .045) ctx.fillText(s, -390 * k, (-160 + i * 44) * k); });
  ctx.font = `600 ${Math.round(30 * k)}px "Caveat", cursive`; if (u > .55) ctx.fillText('La Dirección', 140 * k, 300 * k);
  if (u > .62) { const a = clamp((u - .62) / .06), sc = 1 + (1 - a) * .6; ctx.save(); ctx.translate(40 * k, 230 * k); ctx.rotate(-.18); ctx.scale(sc, sc); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(190,40,50,.9)'; ctx.lineWidth = 9 * k; ctx.strokeRect(-230 * k, -60 * k, 460 * k, 120 * k); ctx.fillStyle = 'rgba(190,40,50,.9)'; ctx.font = `${Math.round(92 * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('EXPULSADO', 0, 6 * k); ctx.restore(); }
  ctx.restore(); vignettePx(.6); T0();
}
/* la libreta de obras de Próspero: cinco tareas que se van tachando (done 0…5) */
const OBRAS = ['Los baches de la calle', 'La Plaza Mayor', 'El parque (¡columpios!)', 'La playa', '¿El invernadero?'];
function libretaObras(t, u, done = 0) {
  const k = insK(); fill('#2a201c');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(-.03);
  ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(-380 * k, -420 * k, 760 * k, 840 * k); ctx.strokeStyle = 'rgba(120,160,210,.5)'; ctx.lineWidth = 2 * k; for (let y = -300; y < 400; y += 70) { ctx.beginPath(); ctx.moveTo(-380 * k, y * k); ctx.lineTo(380 * k, y * k); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(220,90,90,.6)'; ctx.beginPath(); ctx.moveTo(-300 * k, -420 * k); ctx.lineTo(-300 * k, 420 * k); ctx.stroke();
  ctx.fillStyle = 'rgb(40,40,60)'; ctx.font = `700 ${Math.round(64 * k)}px "Caveat", cursive`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Cosas que arreglar', -270 * k, -330 * k);
  ctx.font = `700 ${Math.round(50 * k)}px "Caveat", cursive`;
  OBRAS.forEach((s, i) => { const a = clamp((u - .08 - i * .1) / .08); if (a <= 0) return; ctx.globalAlpha = a; const y = (-240 + i * 140) * k; ctx.fillText(`${i + 1}. ${s}`, -270 * k, y);
    if (i < done) { ctx.strokeStyle = 'rgba(30,120,60,.9)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.moveTo(-275 * k, y - 16 * k); ctx.lineTo(-275 * k + ctx.measureText(`${i + 1}. ${s}`).width + 10 * k, y - 20 * k); ctx.stroke(); } ctx.globalAlpha = 1; });
  /* el sombrero dibujado en la esquina, como firma */
  ctx.restore(); hatPx(W / 2 + 250 * k, H / 2 + 360 * k, 4 * k, -.15); vignettePx(.5); T0();
}
/* la votación en la plaza: el marcador sube a 1.204 a favor y 0 en contra */
function votosInserto(t, u) {
  const k = insK(); fill('#1e1612'); const n = Math.round(1204 * sm(clamp((u - .1) / .6)));
  titleText('VOTACIÓN · ALCALDÍA DE ALMAGRE', W / 2, H * .2, 54 * k, '#f3e4d4');
  titleText('PRÓSPERO COPETE', W / 2, H * .36, 70 * k, '#f9b04a');
  titleText(n.toLocaleString('es-ES'), W / 2, H * .55, 210 * k, '#fff4dc', { glow: 'rgba(250,176,74,.8)' });
  titleText('A FAVOR', W / 2, H * .69, 44 * k, '#c8b8a8');
  titleText('EN CONTRA: 0  ·  ABSTENCIONES: 1 PATO (NO SABE LEER)', W / 2, H * .8, 34 * k, '#a89c98', { a: clamp((u - .6) / .1) });
  vignettePx(.5); T0();
}
/* el título sobre la carretera */
function tituloCopa(t, a) {
  if (a <= 0) return; const k = insK();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .35; ctx.fillStyle = '#1a1210'; ctx.fillRect(0, 0, W, H); ctx.restore();
  titleText('UN ALCALDE', W / 2, H * .3, 120 * k, `rgba(255,244,220,${a})`, { glow: 'rgba(0,0,0,.6)' });
  titleText('de copa', W / 2, H * .44, 110 * k, `rgba(250,176,74,${a})`, { font: '"Pacifico", cursive', glow: 'rgba(0,0,0,.6)' });
}
/* el cartel final */
function cartelFinCopa(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2)); fill('#140f0c');
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 1.8) / 1.2)), a3 = sm(clamp((u - 3.2) / 1.2)), a4 = sm(clamp((u - 5) / 1.2));
  titleText('UN ALCALDE', W / 2, H * .2, 100 * k, `rgba(255,244,220,${a1 * out})`);
  titleText('de copa', W / 2, H * .32, 92 * k, `rgba(250,176,74,${a1 * out})`, { font: '"Pacifico", cursive' });
  titleText('Plaza Mayor de Almagre', W / 2, H * .43, 40 * k, '#c8b8a8', { a: a2 * out, font: '"Space Mono", monospace', weight: 700 });
  const c = Math.max(2, Math.round(H / 190)), y = H * .74; ['clemencia', 'prospero', 'pipa', 'bruno', 'hortensia'].forEach((id, i) => blitPx(elencoCanvas(id, id === 'prospero' ? { happy: true, sash: true, flower: true } : { happy: true }), W * (.36 + i * .07), y, c, { a: a3 * out }));
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Don Próspero · Doña Clemencia · Pipa · Bruno · Hortensia', 'y Almagre entero, con sombrero o sin él', 'Dibujo, voces y música hechos solo con código · Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.82 + i * .05), p, ['#f3e4d4', '#f9b04a', '#a89c98'][i]));
  ctx.restore(); T0();
}
