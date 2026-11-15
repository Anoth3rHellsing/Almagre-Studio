/* =====================================================================
   GOTEA OTRO DÍA · LOS INSERTOS: los dos Ecos, la lupa sobre la g, la g mellada, el corcho de Ramiro y la edición especial
   La regla: las g de Almagre son nuevas (fundidas de las tuberías) y perfectas; la de Villapliego se cayó en 1986 y tiene el rabito
   mellado. En el Eco falso sale esa g: así se sabe que lo imprimen con la prensa vieja de Cícero.
   ===================================================================== */
/* una g grande, de imprenta (Playfair), con el rabito mellado si se pide: se recorta un mordisco del rabito */
function gGrandeGO(cx, cy, size, o = {}) { ctx.save(); ctx.font = `700 ${size}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.col || 'rgb(24,22,26)'; ctx.fillText('g', cx, cy);
  if (o.mellada) { ctx.fillStyle = o.papel || 'rgb(244,238,220)'; ctx.beginPath(); ctx.moveTo(cx + size * .02, cy + size * .3); ctx.lineTo(cx + size * .2, cy + size * .22); ctx.lineTo(cx + size * .26, cy + size * .34); ctx.lineTo(cx + size * .1, cy + size * .44); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* una portada del Eco (de verdad o falsa): la falsa tiene el papel más blanco y la tinta gris de máquina */
function ecoGO(t, a, o = {}) { if (a < .01) return; const k = insK(), w = (o.w ?? 640) * k, h = (o.h ?? 820) * k, falso = !!o.falso, papel = falso ? 'rgb(252,252,250)' : 'rgb(244,238,220)', tinta = falso ? 'rgb(84,86,94)' : 'rgb(28,24,24)';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; if (o.fondo !== false) { ctx.fillStyle = o.fondo || 'rgb(60,56,54)'; ctx.fillRect(0, 0, W, H); } ctx.translate(W * (o.x ?? .5), H * (o.y ?? .5)); ctx.rotate(o.rot ?? .02);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = papel; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = tinta; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w * .085}px "Playfair Display", serif`; ctx.fillText('El Eco de Almagre', 0, -h / 2 + h * .08); ctx.fillRect(-w / 2 + w * .05, -h / 2 + h * .13, w * .9, 3 * k);
  ctx.font = `700 ${w * .02}px "Space Mono", monospace`; ctx.fillText(o.fecha || 'LUNES 30 DE NOVIEMBRE · AÑO I · 1 MONEDA', 0, -h / 2 + h * .15); ctx.fillRect(-w / 2 + w * .05, -h / 2 + h * .165, w * .9, 1.5 * k);
  ctx.font = `${w * .11}px "Bebas Neue", sans-serif`; (o.titular || 'LA PRESA NO AGUANTA').split('|').forEach((l, i) => ctx.fillText(l, 0, -h / 2 + h * (.25 + i * .11)));
  ctx.font = `italic ${w * .036}px "Playfair Display", serif`; ctx.fillText(o.sub || 'Según fuentes de toda confianza.', 0, -h / 2 + h * .47);
  /* las columnas, con alguna «g» visible */ ctx.textAlign = 'left'; ctx.font = `${w * .03}px "Playfair Display", serif`; const L = o.texto || ['Los ingenieros dicen que gotea', 'y que el agua sigue', 'llegando. Algunos vecinos', 'aseguran haber oído grietas.', 'Se ruega guardar la calma', 'y no fiarse de la radio.'];
  L.forEach((l, i) => ctx.fillText(l, -w / 2 + w * .07, -h / 2 + h * (.56 + i * .065)));
  ctx.restore(); T0(); }
/* la comparación: los dos Ecos lado a lado y la lupa de Pipa que va al falso; dentro, la g con el rabito roto. u: 0 los dos … 1 la lupa encima */
function comparaGO(t, a, u) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(120,82,50)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  ecoGO(t, a, { x: .27, rot: -.03, w: 520, h: 680, fondo: false, titular: 'ALMAGRE SE ENCIENDE|SOLA', sub: 'El de verdad. Compuesto a mano.', texto: ['La luz llegó a las siete en punto.', 'La turbina gira, los vecinos', 'aplaudieron en la plaza.', 'Gracias a todos los que', 'ayudaron a componer.'] });
  ecoGO(t, a, { x: .73, rot: .03, w: 520, h: 680, fondo: false, falso: true });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('EL DE VERDAD', W * .27, H * .06); ctx.fillText('EL FALSO', W * .73, H * .06);
  /* la lupa */ const lx = lerp(W * .5, W * .7, sm(u)), ly = lerp(H * .9, H * .64, sm(u)), R = 130 * k; ctx.fillStyle = 'rgb(252,252,250)'; ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.fill();
  if (u > .5) { gGrandeGO(lx, ly - R * .1, R * 1.3, { mellada: true, papel: 'rgb(252,252,250)', col: 'rgb(84,86,94)' }); ctx.strokeStyle = `rgba(220,40,40,${clamp((u - .7) / .3)})`; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(lx + R * .15, ly + R * .32, R * .22, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = 14 * k; ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.stroke(); ctx.lineWidth = 26 * k; ctx.beginPath(); ctx.moveTo(lx + R * .72, ly + R * .72); ctx.lineTo(lx + R * 1.5, ly + R * 1.5); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(lx - R * .35, ly - R * .35, R * .25, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* la g del ochenta y seis: el dibujo de Cícero, la g perfecta de las tuberías al lado de la de Villapliego */
function dosGGO(t, a, o = {}) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(214,206,190)'; ctx.fillRect(0, 0, W, H);
  for (const [cx, mel, lab] of [[.32, false, 'ALMAGRE · NUEVA'], [.68, true, 'VILLAPLIEGO · 1986']]) { const x = W * cx, y = H * .44, s = 300 * k; tipoMO('', x - s * .4, y - s * .6, s * .8, s * 1.15, k); ctx.save(); ctx.translate(x, y - s * .1); ctx.scale(-1, 1); gGrandeGO(0, 0, s * .8, { mellada: mel, col: 'rgb(214,218,226)', papel: 'rgb(120,124,134)' }); ctx.restore();
    ctx.fillStyle = 'rgb(40,36,34)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText(lab, x, y + s * .75); if (mel) { ctx.strokeStyle = 'rgb(210,40,40)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(x - s * .15, y + s * .2, s * .16, 0, TAU); ctx.stroke(); } }
  ctx.fillStyle = 'rgb(60,50,44)'; ctx.font = `italic ${30 * k}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.fillText('Cada imprenta deja su huella.', W / 2, H * .9); ctx.restore(); T0(); }
/* el corcho de Ramiro: lo que se dijo junto a los cubos, unido con hilo rojo a lo que salió en el falso */
function corchoGO(t, a, u) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(176,136,88)'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '140,100,60' : '200,160,110'},.5)`; ctx.fillRect(hsh(i, 2) * W, hsh(i, 3) * H, 3 * k, 3 * k); }
  const F = [['«Lo del cajón de Rosa»', 'ROSA MIJARES SE FUGA'], ['«La presa, revisada»', 'LA PRESA NO AGUANTA'], ['«El alcalde y su sombrero»', 'EL ALCALDE, DE COMPRAS']];
  F.forEach(([dicho, titular], i) => { const y = H * (.2 + i * .28), xa = W * .2, xb = W * .72; ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(xa - 170 * k, y - 50 * k, 340 * k, 100 * k); ctx.fillStyle = 'rgb(40,40,90)'; ctx.font = `600 ${30 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(dicho, xa, y - 10 * k); ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(90,90,100)'; ctx.fillText('dicho junto al cubo', xa, y + 28 * k);
    ctx.fillStyle = 'rgb(252,252,250)'; ctx.fillRect(xb - 180 * k, y - 50 * k, 360 * k, 100 * k); ctx.fillStyle = 'rgb(84,86,94)'; ctx.font = `${38 * k}px "Bebas Neue", sans-serif`; ctx.fillText(titular, xb, y);
    const v = clamp(u * 3 - i); if (v > 0) { ctx.strokeStyle = 'rgb(210,30,40)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(xa + 170 * k, y); ctx.lineTo(lerp(xa + 170 * k, xb - 180 * k, v), y); ctx.stroke(); }
    for (const x of [xa, xb]) { ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(x, y - 50 * k, 7 * k, 0, TAU); ctx.fill(); } });
  /* en el centro, un cubo de cinc dibujado a lápiz con un interrogante */ ctx.strokeStyle = 'rgb(60,60,70)'; ctx.lineWidth = 3 * k; const cx = W * .46, cy = H * .88; ctx.beginPath(); ctx.moveTo(cx - 50 * k, cy - 40 * k); ctx.lineTo(cx + 50 * k, cy - 40 * k); ctx.lineTo(cx + 40 * k, cy + 40 * k); ctx.lineTo(cx - 40 * k, cy + 40 * k); ctx.closePath(); ctx.stroke(); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `700 ${50 * k}px "Caveat", cursive`; ctx.fillText('?', cx + 90 * k, cy);
  ctx.restore(); T0(); }
/* la edición especial: LO QUE GOTEA NO ES VERDAD, con el grabado de las dos g */
function especialGO(t, a, o = {}) { if (a < .01) return; const k = insK(), w = 900 * k, h = 660 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2 + (1 - clamp(o.sube ?? 1)) * H * .6); ctx.rotate(-.02);
  papelMO(k, w, h, 9); cabeceraMO(k, w, h, 'EDICIÓN ESPECIAL · MARTES 1 DE DICIEMBRE · GRATIS');
  ctx.font = `${76 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(24,22,24)'; ctx.fillText('LO QUE GOTEA NO ES VERDAD', 0, -h / 2 + 188 * k);
  for (const [dx, mel, lab] of [[-200, false, 'ASÍ ES NUESTRA g'], [200, true, 'ASÍ ES LA DE SINERGIA']]) { gGrandeGO(dx * k, 30 * k, 220 * k, { mellada: mel }); ctx.fillStyle = 'rgb(40,36,34)'; ctx.font = `${28 * k}px "Bebas Neue", sans-serif`; ctx.fillText(lab, dx * k, 200 * k); if (mel) { ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(dx * k + 30 * k, 90 * k, 46 * k, 0, TAU); ctx.stroke(); } }
  ctx.fillStyle = 'rgb(90,84,78)'; ctx.font = `${14 * k}px "Space Mono", monospace`; ctx.fillText('Si la g tiene el rabito roto, ese periódico no es el nuestro. Compuesto a mano en la Calle de Molde, 1.', 0, h / 2 - 26 * k);
  ctx.restore(); T0(); }
