/* =====================================================================
   DE MOLDE · LOS INSERTOS A PANTALLA COMPLETA (lo que solo se lee de cerca)
   · telefonoMO: la videollamada de los hijos (Titular y Portada en su pantalla partida) y la transferencia de los 5 almadólares;
   · componedorMO: el componedor de acero con los tipos de plomo. Cada letra está al revés (en espejo) y la línea, de derecha a
     izquierda: es la regla de la película. Con o.print, el papel de debajo la enseña al derecho;
   · portadaMO y hojaMO: la primera hoja del apagón y la portada del primer Eco nuevo;
   · monedasMO: los 5 almadólares (y la sexta moneda, la de Anselmo).
   Todo en unidades de pantalla (insK) y con setTransform propio; al salir, T0().
   ===================================================================== */
/* el retrato pixel en grande, en pantalla (sin suavizado) */
function pxPantallaMO(id, f, cx, by, alto) { const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, Math.round(cx - c.width * cell / 2), Math.round(by - c.height * cell), c.width * cell, c.height * cell); return cell; }
/* ---------- el móvil de Cícero con la videollamada ---------- */
function telefonoMO(t, a, o = {}) { if (a < .01) return; const k = insK(), pw = 420 * k, ph = 760 * k, cx = (o.x ?? .5) * W, cy = (o.y ?? .52) * H + (1 - a) * 60 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(o.rot ?? -.03);
  /* la mano de papel que lo sostiene */ ctx.fillStyle = 'rgb(234,224,200)'; ctx.fillRect(-pw * .62, ph * .12, pw * .3, ph * .3); ctx.fillStyle = 'rgb(200,190,170)'; for (let i = 0; i < 4; i++) ctx.fillRect(-pw * .56, ph * .14 + i * 30 * k, pw * .2, 3 * k);
  /* el aparato: viejo, con la funda rayada */ ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 40 * k); ctx.fill(); ctx.strokeStyle = 'rgb(90,90,100)'; ctx.lineWidth = 4 * k; ctx.stroke();
  const sx = -pw / 2 + 22 * k, sy = -ph / 2 + 60 * k, sw = pw - 44 * k, sh = ph - 130 * k; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
  if (o.modo === 'fin') { ctx.fillStyle = 'rgb(16,18,24)'; ctx.fillRect(sx, sy, sw, sh); ctx.fillStyle = 'rgb(200,204,214)'; ctx.font = `700 ${30 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('Llamada', 0, -20 * k); ctx.fillText('finalizada', 0, 20 * k); ctx.font = `${20 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(140,144,154)'; ctx.fillText(o.dur || '01:12', 0, 70 * k); }
  else { /* arriba, Titular con su fondo de piscina de hotel; abajo, Portada con el aro de luz y su habitación rosa */
    const hh = sh / 2;
    { const g = ctx.createLinearGradient(0, sy, 0, sy + hh); g.addColorStop(0, 'rgb(110,200,236)'); g.addColorStop(1, 'rgb(60,150,200)'); ctx.fillStyle = g; ctx.fillRect(sx, sy, sw, hh); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(sx + ((i * 77 + t * 30) % sw), sy + hh * (.62 + (i % 3) * .1), 40 * k, 3 * k); ctx.fillStyle = 'rgb(240,226,190)'; ctx.fillRect(sx, sy + hh * .82, sw, hh * .18);
      pxPantallaMO('titular', { talk: hablaTP('titular', t), blink: blinkAt(t, 7) }, sx + sw * .5, sy + hh + 4 * k, hh * .92); }
    { const g = ctx.createLinearGradient(0, sy + hh, 0, sy + sh); g.addColorStop(0, 'rgb(250,200,220)'); g.addColorStop(1, 'rgb(230,160,200)'); ctx.fillStyle = g; ctx.fillRect(sx, sy + hh, sw, hh); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.font = `${18 * k}px "Pacifico", cursive`; ctx.textAlign = 'right'; ctx.fillText('good vibes', sx + sw - 16 * k, sy + hh + 40 * k);
      pxPantallaMO('portada', { talk: hablaTP('portada', t), blink: blinkAt(t, 9) }, sx + sw * .5, sy + sh + 4 * k, hh * .9); }
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(sx + 10 * k, sy + 10 * k, 150 * k, 30 * k); ctx.fillRect(sx + 10 * k, sy + hh + 10 * k, 130 * k, 30 * k); ctx.fillStyle = '#fff'; ctx.font = `700 ${18 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('Headline', sx + 18 * k, sy + 31 * k); ctx.fillText('Cover', sx + 18 * k, sy + hh + 31 * k);
    /* la transferencia: «Tu parte · 5 almadólares» */
    if ((o.pago ?? 0) > .01) { const u = clamp(o.pago), bw = sw - 30 * k, by = sy + hh - 70 * k + (1 - u) * -40 * k; ctx.globalAlpha = a * u; ctx.fillStyle = 'rgba(250,250,252,.96)'; ctx.beginPath(); ctx.roundRect(sx + 15 * k, by, bw, 130 * k, 18 * k); ctx.fill();
      ctx.fillStyle = 'rgb(236,196,84)'; ctx.beginPath(); ctx.arc(sx + 70 * k, by + 65 * k, 36 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,110,40)'; ctx.font = `700 ${40 * k}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.fillText('A', sx + 70 * k, by + 79 * k);
      ctx.textAlign = 'left'; ctx.fillStyle = 'rgb(30,30,36)'; ctx.font = `700 ${24 * k}px "Space Mono", monospace`; ctx.fillText('+5 almadólares', sx + 122 * k, by + 56 * k); ctx.font = `${17 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(110,110,120)'; ctx.fillText('Tu parte ❤ · H&C', sx + 122 * k, by + 88 * k); ctx.globalAlpha = a; } }
  ctx.restore();
  /* la barra de la llamada: la hora, la cámara y el botón rojo */ ctx.fillStyle = 'rgb(220,220,228)'; ctx.font = `700 ${18 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(o.hora || '12:41', 0, -ph / 2 + 38 * k);
  ctx.fillStyle = 'rgb(220,50,50)'; ctx.beginPath(); ctx.arc(0, ph / 2 - 36 * k, 24 * k, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-12 * k, ph / 2 - 39 * k, 24 * k, 6 * k);
  ctx.restore(); T0(); }
/* ---------- un tipo de plomo visto desde arriba: la letra en relieve, al revés ---------- */
function tipoMO(ch, x, y, w, h, k, o = {}) { const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, 'rgb(150,154,164)'); g.addColorStop(1, 'rgb(96,100,110)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(30,30,36,.5)'; ctx.fillRect(x + w - 2 * k, y, 2 * k, h); ctx.fillStyle = 'rgba(230,234,240,.5)'; ctx.fillRect(x, y, 2 * k, h);
  /* la muesca (el cran) que dice al cajista hacia dónde va la letra */ ctx.fillStyle = 'rgba(40,40,46,.6)'; ctx.fillRect(x, y + h * .78, w, 3 * k);
  if (o.mal) { ctx.fillStyle = 'rgba(230,60,50,.45)'; ctx.fillRect(x, y, w, h); }
  if (ch && ch !== ' ') { ctx.save(); ctx.translate(x + w / 2, y + h * .42); if (!o.mal && !o.derecho) ctx.scale(-1, 1); ctx.font = `700 ${h * .62}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.ink ? 'rgb(20,18,22)' : 'rgb(214,218,226)'; ctx.fillText(ch, 0, 0);
    ctx.fillStyle = o.ink ? 'rgba(80,80,90,.4)' : 'rgba(60,62,70,.6)'; ctx.fillText(ch, 1.5 * k, 1.5 * k); ctx.restore(); } }
/* el componedor: una regla de acero con su tope; txt es la línea que se compone (sale al revés) y n cuántas letras van puestas */
function componedorMO(t, a, txt, o = {}) { if (a < .01) return; const k = insK(), n = Math.min(txt.length, Math.floor(o.n ?? txt.length)), tw = (o.tw ?? 54) * k, th = tw * 1.5, L = txt.length * tw + 120 * k, cx = (o.x ?? .5) * W, cy = (o.y ?? .44) * H;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  /* la mesa de mármol y la luz */ if (o.fondo !== false) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * .7); g.addColorStop(0, o.velas ? 'rgb(120,90,60)' : 'rgb(214,206,190)'); g.addColorStop(1, o.velas ? 'rgb(20,14,12)' : 'rgb(130,122,110)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { ctx.strokeStyle = `rgba(${o.velas ? '60,40,30' : '170,160,150'},.35)`; ctx.lineWidth = 2 * k; ctx.beginPath(); const y = hsh(i, 1) * H; ctx.moveTo(0, y); ctx.bezierCurveTo(W * .3, y + hsh(i, 2) * 80 * k, W * .7, y - 60 * k, W, y + 30 * k); ctx.stroke(); } }
  /* la regla: el fondo, el borde y el tope de la derecha (se compone de izquierda a derecha, la letra boca abajo) */
  const x0 = cx - L / 2, y0 = cy - th / 2 - 14 * k; ctx.fillStyle = 'rgb(176,180,188)'; ctx.fillRect(x0, y0, L, th + 28 * k); ctx.fillStyle = 'rgb(130,134,142)'; ctx.fillRect(x0, y0 + th + 14 * k, L, 14 * k); ctx.fillStyle = 'rgb(210,214,222)'; ctx.fillRect(x0, y0, L, 6 * k);
  ctx.fillStyle = 'rgb(110,114,122)'; ctx.fillRect(x0 + L - 40 * k, y0 - 10 * k, 40 * k, th + 48 * k); ctx.fillStyle = 'rgb(176,140,60)'; ctx.beginPath(); ctx.arc(x0 + L - 20 * k, y0 + th + 40 * k, 12 * k, 0, TAU); ctx.fill();
  /* los tipos: la línea se lee en espejo (de derecha a izquierda), así que la primera letra va pegada al tope */
  for (let i = 0; i < n; i++) { const ch = txt[i], x = o.derecho ? x0 + 20 * k + i * tw : x0 + L - 40 * k - (i + 1) * tw, drop = i === n - 1 && o.cae ? (1 - clamp(o.cae)) * -80 * k : 0; tipoMO(ch, x, y0 + 14 * k + drop, tw - 2 * k, th, k, { ink: o.ink, mal: i === o.mal, derecho: o.derecho }); }
  /* el papel de debajo: la misma línea, ya al derecho */
  if ((o.print ?? 0) > .01) { const u = clamp(o.print), py = cy + th * .9 + 40 * k, pwid = Math.max(L, 520 * k); ctx.globalAlpha = a * u; ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(cx - pwid / 2 - 20 * k, py, pwid + 40 * k, th * 1.2); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(cx - pwid / 2 - 20 * k, py + th * 1.2, pwid + 40 * k, 6 * k);
    ctx.fillStyle = 'rgb(24,22,26)'; ctx.font = `700 ${th * .62}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.derecho) { ctx.save(); ctx.translate(cx, 0); ctx.scale(-1, 1); ctx.fillText(txt.slice(0, n), 0, py + th * .6); ctx.restore(); } else ctx.fillText(txt.slice(0, n), cx, py + th * .6); }
  ctx.restore(); T0(); }
/* ---------- la hoja del apagón y la portada del primer Eco ---------- */
function papelMO(k, w, h, seed) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 18 * k, w, h); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  for (let i = 0; i < 200; i++) { ctx.fillStyle = `rgba(150,130,100,${hsh(i, seed) * .12})`; ctx.fillRect(-w / 2 + hsh(i, seed + 1) * w, -h / 2 + hsh(i, seed + 2) * h, 2 * k, 2 * k); } }
function cabeceraMO(k, w, h, linea) { ctx.fillStyle = 'rgb(30,26,26)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${58 * k}px "Playfair Display", serif`; ctx.fillText('El Eco de Almagre', 0, -h / 2 + 62 * k);
  ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 104 * k, w - 60 * k, 3 * k); ctx.font = `700 ${12 * k}px "Space Mono", monospace`; ctx.fillText(linea, 0, -h / 2 + 120 * k); ctx.fillRect(-w / 2 + 30 * k, -h / 2 + 132 * k, w - 60 * k, 1.5 * k); }
function columnasMO(k, x0, y0, w, h, cols, seed) { const cw = (w - (cols - 1) * 18 * k) / cols; ctx.fillStyle = 'rgb(60,56,52)'; for (let c = 0; c < cols; c++) for (let y = y0; y < y0 + h; y += 9 * k) { const r = hsh(y * .1 + c, seed); if (r < .06) continue; ctx.fillRect(x0 + c * (cw + 18 * k), y, cw * (r > .92 ? .55 : 1), 3.2 * k); } }
/* la hoja del apagón: cuatro líneas que entiende un niño (o.tinta: lo fresca que está) */
function hojaMO(t, a, o = {}) { if (a < .01) return; const k = insK(), w = 700 * k, h = 820 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W * (o.x ?? .5), H * (o.y ?? .5)); ctx.rotate(o.rot ?? .02);
  if (o.velas) { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, W * .6); g.addColorStop(0, 'rgba(255,170,90,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, W * 2, H * 2); }
  papelMO(k, w, h, 3); cabeceraMO(k, w, h, 'HOJA ESPECIAL · VIERNES 20 · NOCHE · GRATIS');
  ctx.fillStyle = 'rgb(24,22,24)'; ctx.font = `${86 * k}px "Bebas Neue", sans-serif`; ctx.fillText('NO ES SINERGIA.', 0, -h / 2 + 220 * k); ctx.fillText('ES LA TURBINA.', 0, -h / 2 + 310 * k);
  ctx.fillStyle = 'rgb(160,40,36)'; ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.fillText('LA LUZ VUELVE AL AMANECER.', 0, -h / 2 + 420 * k);
  ctx.fillStyle = 'rgb(40,36,34)'; ctx.font = `italic ${30 * k}px "Playfair Display", serif`; ctx.fillText('Quédense en casa o en la plaza.', 0, -h / 2 + 510 * k); ctx.fillText('Con una vela y con los vecinos.', 0, -h / 2 + 552 * k);
  ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(90,84,78)'; ctx.fillText('Compuesta a mano en la Calle de Molde, 1', 0, h / 2 - 50 * k);
  /* la tinta fresca: brillo en las letras grandes */ if ((o.tinta ?? 0) > .01) { ctx.globalAlpha = a * o.tinta * .35; ctx.fillStyle = 'rgb(255,255,255)'; ctx.fillRect(-w / 2 + 40 * k, -h / 2 + 180 * k, w - 80 * k, 4 * k); ctx.fillRect(-w / 2 + 40 * k, -h / 2 + 270 * k, w - 80 * k, 4 * k); }
  ctx.restore(); T0(); }
/* la portada del primer Eco nuevo: ALMAGRE SE ENCIENDE SOLA, con un grabado de la presa y una bombilla */
function portadaMO(t, a, o = {}) { if (a < .01) return; const k = insK(), w = 900 * k, h = 660 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2 + (1 - clamp(o.sube ?? 1)) * H * .6); ctx.rotate(-.02 + Math.sin(t * .6) * .005);
  papelMO(k, w, h, 7); cabeceraMO(k, w, h, 'SÁBADO 21 DE NOVIEMBRE · AÑO I · NÚMERO 1 · 1 MONEDA');
  ctx.font = `${74 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(24,22,24)'; ctx.fillText('¡ALMAGRE SE ENCIENDE SOLA!', 0, -h / 2 + 188 * k);
  /* el grabado: la presa en el cañón, rayada a buril, y una bombilla encima */ const fx = -w / 2 + 40 * k, fy = -h / 2 + 236 * k, fw = 430 * k, fh = 330 * k; ctx.fillStyle = 'rgb(236,228,208)'; ctx.fillRect(fx, fy, fw, fh); ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = 1.4 * k;
  for (let i = 0; i < 40; i++) { const y = fy + fh * .1 + i * fh * .012; ctx.beginPath(); ctx.moveTo(fx + 8 * k, y); ctx.lineTo(fx + fw - 8 * k, y); ctx.globalAlpha = a * .25; ctx.stroke(); } ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(70,64,60)'; ctx.beginPath(); ctx.moveTo(fx, fy + fh); ctx.lineTo(fx, fy + fh * .3); ctx.lineTo(fx + fw * .22, fy + fh * .42); ctx.lineTo(fx + fw * .22, fy + fh); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx + fw, fy + fh); ctx.lineTo(fx + fw, fy + fh * .32); ctx.lineTo(fx + fw * .78, fy + fh * .44); ctx.lineTo(fx + fw * .78, fy + fh); ctx.fill();
  ctx.fillStyle = 'rgb(200,192,176)'; ctx.beginPath(); ctx.moveTo(fx + fw * .22, fy + fh * .5); ctx.quadraticCurveTo(fx + fw * .5, fy + fh * .44, fx + fw * .78, fy + fh * .5); ctx.lineTo(fx + fw * .74, fy + fh); ctx.lineTo(fx + fw * .26, fy + fh); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(fx + fw * .22 + i * 5 * k, fy + fh * (.5 + i * .07)); ctx.lineTo(fx + fw * .78 - i * 5 * k, fy + fh * (.5 + i * .07)); ctx.stroke(); }
  /* la bombilla con sus rayos */ const bx = fx + fw * .5, by = fy + fh * .2; ctx.fillStyle = 'rgb(250,240,200)'; ctx.beginPath(); ctx.arc(bx, by, 34 * k, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgb(120,116,110)'; ctx.fillRect(bx - 14 * k, by + 30 * k, 28 * k, 20 * k);
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(bx + Math.cos(an) * 44 * k, by + Math.sin(an) * 44 * k); ctx.lineTo(bx + Math.cos(an) * 66 * k, by + Math.sin(an) * 66 * k); ctx.stroke(); }
  ctx.fillStyle = 'rgb(60,56,50)'; ctx.font = `italic 600 ${14 * k}px "Playfair Display", serif`; ctx.fillText('La turbina de la Presa del Norte, al alba. Grabado a buril.', fx + fw / 2, fy + fh + 22 * k);
  ctx.textAlign = 'left'; ctx.font = `700 ${18 * k}px "Playfair Display", serif`; ctx.fillStyle = 'rgb(30,28,26)'; ctx.fillText('A las siete en punto volvió la luz.', fx + fw + 30 * k, fy + 14 * k); ctx.fillText('Esta vez, la nuestra.', fx + fw + 30 * k, fy + 40 * k);
  columnasMO(k, fx + fw + 30 * k, fy + 62 * k, w / 2 - 70 * k, fh - 70 * k, 2, 11);
  ctx.textAlign = 'center'; ctx.font = `${13 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(90,84,78)'; ctx.fillText('Compuesto a mano, letra a letra, en la Calle de Molde, 1. Cajista: Cícero Plomo.', 0, h / 2 - 24 * k);
  ctx.restore(); T0(); }
/* ---------- las monedas: un almadólar es dorado, con la A y el sol de la bandera ---------- */
function monedaMO(x, y, r, k, o = {}) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x + 4 * k, y + 6 * k, r, r * .9, 0, 0, TAU); ctx.fill(); ctx.fillStyle = o.vieja ? 'rgb(206,170,80)' : 'rgb(236,198,86)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(170,130,50)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.arc(x, y, r * .84, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgb(160,120,44)'; ctx.font = `700 ${r * .9}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', x, y + r * .06);
  ctx.fillStyle = 'rgba(255,250,220,.6)'; ctx.beginPath(); ctx.arc(x - r * .4, y - r * .4, r * .18, 0, TAU); ctx.fill(); }
function monedasMO(t, a, n, o = {}) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * .6); g.addColorStop(0, 'rgb(150,110,70)'); g.addColorStop(1, 'rgb(50,34,24)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); woodGrain(ctx, 0, 0, W, H, [120, 80, 50], mulberry32(77), {}); ctx.fillStyle = 'rgba(40,24,14,.35)'; ctx.fillRect(0, 0, W, H);
  const P = [[-.18, -.06], [-.07, -.12], [.05, -.05], [-.12, .08], [.02, .1], [.16, .06]];
  for (let i = 0; i < Math.min(n, 6); i++) { const drop = i === 5 && o.cae != null ? (1 - clamp(o.cae)) * -H * .4 : 0; monedaMO(W / 2 + P[i][0] * W, H / 2 + P[i][1] * H + drop, 58 * k, k, { vieja: i < 5 }); }
  if (o.rotulo) { ctx.fillStyle = 'rgba(255,240,200,.9)'; ctx.font = `700 ${40 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText(o.rotulo, W / 2, H * .86); }
  ctx.restore(); T0(); }
/* el bocadillo de pensamiento de Cícero: una nube con el logo gris de Sinergia (la rejilla) */
function pensamientoMO(t, a, x, y, k = 1) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const r = 70 * k;
  ctx.fillStyle = 'rgba(244,244,250,.95)'; for (const [dx, dy, rr] of [[-r * .9, 0, r * .6], [-r * .3, -r * .3, r * .7], [r * .4, -r * .2, r * .66], [r * .9, r * .1, r * .5], [0, r * .25, r * .62]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, rr, 0, TAU); ctx.fill(); }
  for (const [dx, dy, rr] of [[-r * 1.1, r * 1.1, r * .2], [-r * 1.4, r * 1.6, r * .12]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, rr, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(120,126,140)'; const s = r * .9; ctx.fillRect(x - s / 2, y - s / 2.4, s, s * .8); ctx.fillStyle = 'rgb(244,244,250)'; for (let i = 1; i < 4; i++) { ctx.fillRect(x - s / 2 + i * s / 4 - 2 * k, y - s / 2.4, 4 * k, s * .8); ctx.fillRect(x - s / 2, y - s / 2.4 + i * s * .2 - 2 * k, s, 4 * k); }
  ctx.fillStyle = 'rgb(90,96,110)'; ctx.font = `700 ${14 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('SINERGIA', x, y + s * .55); ctx.restore(); T0(); }
