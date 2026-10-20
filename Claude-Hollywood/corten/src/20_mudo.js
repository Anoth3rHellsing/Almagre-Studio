/* =====================================================================
   ¡CORTEN! · EL CINE MUDO: la película de Pipa se ve en blanco y negro, en 4:3, con grano, rayas, polvo, parpadeo,
   viñeta, temblor de ventanilla, iris y rótulos ornamentados (todo encima de un cuadro ya dibujado; nada de ctx.filter).
     · mudoPaint(): el grano (una vez, en la carga);
     · mudoT(t, fps): el tiempo a saltos (12–16 cuadros por segundo, como una cámara de manivela);
     · mudoPost(t, o): pasa el cuadro a B/N y le pone la película encima (o.iris 0…1 cerrado, o.ix/o.iy centro del iris en 0…1,
       o.sepia 0…1, o.box = 4:3 con bandas, o.k = cuánto);
     · mudoRotulo(t, t0, t1, lines, o): rótulo negro con marco blanco de doble línea y esquinas de volutas.
   ===================================================================== */
const MUDO = { noise: null };
function mudoPaint() { const c = mk(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256), r = mulberry32(9101);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.floor(128 + (r() - .5) * 255 * (r() < .5 ? .5 : 1)); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); MUDO.noise = c; }
const mudoT = (t, fps = 14) => Math.floor(t * fps) / fps;
/* el ancho del cuadro 4:3 en px (centrado) */
const mudoBox = () => { const w = Math.min(W, H * 4 / 3); return [(W - w) / 2, w]; };
function mudoPost(t, o = {}) {
  const k = o.k ?? 1; if (k < .01) return; const f = Math.floor(t * 18);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* blanco y negro: quita la saturación (y un toque de sepia, si se pide) */
  ctx.globalAlpha = k; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [236, 222, 196], o.sepia ?? .35)); ctx.fillRect(0, 0, W, H);
  /* el parpadeo del proyector */
  const fl = (hsh(f, 3) - .5) * .12; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = fl > 0 ? `rgba(255,252,240,${fl * k})` : `rgba(0,0,0,${-fl * k})`; ctx.fillRect(0, 0, W, H);
  /* el grano */
  if (MUDO.noise) { ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .32 * k; const pat = ctx.createPattern(MUDO.noise, 'repeat'), ox = hsh(f, 5) * 256, oy = hsh(f, 6) * 256; ctx.translate(-ox, -oy); ctx.fillStyle = pat; const sc = Math.max(1, Math.round(H / 500)); ctx.scale(sc, sc); ctx.fillRect(0, 0, (W + 512) / sc, (H + 512) / sc); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  /* rayas y polvo */
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = k;
  for (let i = 0; i < 3; i++) { if (hsh(i, f) > .45) continue; const x = hsh(i + 3, f) * W, light = hsh(i + 7, f) > .5; ctx.fillStyle = light ? 'rgba(255,255,250,.35)' : 'rgba(20,18,16,.4)'; ctx.fillRect(x, 0, Math.max(1, U * (.6 + hsh(i, 2))), H); }
  for (let i = 0; i < 8; i++) { if (hsh(i, f + 11) > .5) continue; const x = hsh(i + 13, f) * W, y = hsh(i + 17, f) * H, r = (1 + hsh(i + 19, f) * 4) * U; ctx.fillStyle = hsh(i, f + 1) > .4 ? 'rgba(10,10,10,.6)' : 'rgba(255,255,250,.6)'; ctx.beginPath(); ctx.ellipse(x, y, r, r * (.3 + hsh(i, 23)), hsh(i, 29) * 3, 0, TAU); ctx.fill(); }
  /* la viñeta */
  const v = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .82); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${.6 * k})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* el iris (círculo negro que se cierra) */
  if ((o.iris ?? 0) > .001) { const cx = W * (o.ix ?? .5), cy = H * (o.iy ?? .5), R = lerp(Math.hypot(W, H) * .6, 0, clamp(o.iris)); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(cx, cy, Math.max(0, R), 0, TAU, true); ctx.fill('evenodd'); }
  /* el formato 4:3 con bandas negras a los lados */
  if (o.box !== false) { const [x0, w] = mudoBox(); ctx.fillStyle = '#000'; ctx.globalAlpha = 1; ctx.fillRect(0, 0, x0 + 1, H); ctx.fillRect(x0 + w - 1, 0, W - x0 - w + 1, H);
    /* el borde del fotograma tiembla un poco (la ventanilla del proyector) */
    const j = (hsh(f, 31) - .5) * 2 * U; ctx.fillRect(0, 0, W, Math.max(0, j)); }
  ctx.restore(); T0();
}
/* un rótulo de cine mudo (pantalla completa, en el cuadro 4:3): lines = [[texto, tamaño relativo (1 = normal), cursiva?]] */
function mudoRotulo(t, t0, t1, lines, o = {}) {
  const [x0, w] = mudoBox(), k = H / 1000, a = clamp((t - t0) / .25) * clamp((t1 - t) / .2);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0c0b0a'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = a;
  /* el marco: doble línea, esquinas de volutas y un rombo arriba y abajo */
  const m = 60 * k, X0 = x0 + m, Y0 = m, X1 = x0 + w - m, Y1 = H - m; ctx.strokeStyle = 'rgb(236,232,222)'; ctx.lineWidth = 3 * k; ctx.strokeRect(X0, Y0, X1 - X0, Y1 - Y0); ctx.lineWidth = 1.2 * k; ctx.strokeRect(X0 + 12 * k, Y0 + 12 * k, X1 - X0 - 24 * k, Y1 - Y0 - 24 * k);
  for (const [cx, cy, sx, sy] of [[X0, Y0, 1, 1], [X1, Y0, -1, 1], [X0, Y1, 1, -1], [X1, Y1, -1, -1]]) { ctx.beginPath(); ctx.arc(cx + sx * 28 * k, cy + sy * 28 * k, 16 * k, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx + sx * 12 * k, cy + sy * 50 * k); ctx.quadraticCurveTo(cx + sx * 50 * k, cy + sy * 50 * k, cx + sx * 50 * k, cy + sy * 12 * k); ctx.stroke(); }
  for (const yy of [Y0, Y1]) { ctx.fillStyle = 'rgb(236,232,222)'; ctx.beginPath(); ctx.moveTo(W / 2, yy - 9 * k); ctx.lineTo(W / 2 + 9 * k, yy); ctx.lineTo(W / 2, yy + 9 * k); ctx.lineTo(W / 2 - 9 * k, yy); ctx.fill(); ctx.fillRect(W / 2 - 120 * k, yy - .7 * k, 100 * k, 1.4 * k); ctx.fillRect(W / 2 + 20 * k, yy - .7 * k, 100 * k, 1.4 * k); }
  /* el texto */
  const n = lines.length, gap = 84 * k; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(240,236,226)';
  lines.forEach(([s, sz = 1, it = true], i) => { ctx.font = `${it ? 'italic ' : ''}${sz > 1.2 ? 700 : 400} ${Math.round(58 * sz * k)}px "Playfair Display", Georgia, serif`; const y = H / 2 + (i - (n - 1) / 2) * gap * (n > 2 ? 1.25 : 1.1); ctx.fillText(s, W / 2, y); });
  ctx.restore(); T0();
  mudoPost(t, { k: 1, sepia: .2 });
}
/* el piano del cine mudo, si hace falta un rótulo sin escena: nada; todo el sonido está en la partitura */
