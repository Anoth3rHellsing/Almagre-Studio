/* =====================================================================
   EL JURAMENTO ROTO · INSERTOS A PANTALLA COMPLETA (en px, sin cámara 3D)
   Las gotas del juramento cayendo en el dedal, el cuaderno de Pábilo, las cartas (medio quemadas o enteras), el libro de los pactos,
   y los rótulos de la película (frase final, «Continuará…»). Todo en función de t; u = avance 0…1.
   ===================================================================== */
/* fondo de inserto: negro cálido con viñeta */
function insFondo(col = [10, 8, 12]) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = cssc(col); ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(W / 2, H * .5, H * .1, W / 2, H / 2, H * .9); g.addColorStop(0, 'rgba(60,40,30,.35)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* texto en px con una fuente cualquiera (sin cámara) */
function insText(s, x, y, px, font, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.w ?? ''} ${px}px ${font}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = px * .6; } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); T0(); }
/* LAS GOTAS DEL JURAMENTO: cols = colores de las gotas (por orden), drops = [t de cada una relativos a t0], thread (t del hilo), title = [texto, subtítulo] (t de aparición) */
function insertoGotas(t, t0, o = {}) {
  insFondo(); const k = insK() * (o.big ?? 1), u = t - t0, cx = W / 2, by = H * .78, cols = o.cols || [[214, 50, 50], [80, 120, 220], [236, 226, 200]], times = o.drops || [.6, 1.5, 2.4], th = o.thread ?? 3.6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la luna que sale detrás (o.moon = [t de salida, color]) */
  if (o.moon && u > o.moon[0]) { const v = sm(clamp((u - o.moon[0]) / 2.6)), my = lerp(H * 1.15, H * .5, v), R = 110 * insK(), col = o.moon[1] || [244, 242, 226]; const g0 = ctx.createRadialGradient(cx, my, R * .8, cx, my, R * 4); g0.addColorStop(0, cssc(col, .35)); g0.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g0; ctx.fillRect(cx - R * 4, my - R * 4, R * 8, R * 8); ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.arc(cx, my, R, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(col, -.12), .5); for (const [dx, dy, rr] of [[-.3, -.2, .22], [.25, .1, .16], [-.05, .35, .12]]) { ctx.beginPath(); ctx.arc(cx + dx * R, my + dy * R, rr * R, 0, TAU); ctx.fill(); } }
  /* el dedal de plata con sus hoyuelos */
  const dw = 70 * k, dh = 86 * k; const g = ctx.createLinearGradient(cx - dw, 0, cx + dw, 0); g.addColorStop(0, 'rgb(120,124,136)'); g.addColorStop(.35, 'rgb(236,240,248)'); g.addColorStop(1, 'rgb(96,100,112)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(cx - dw, by - dh); ctx.lineTo(cx + dw, by - dh); ctx.lineTo(cx + dw * .86, by); ctx.lineTo(cx - dw * .86, by); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(40,40,50,.35)'; for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(cx - dw * .75 + i * dw * .21 + (r % 2) * dw * .1, by - dh * .78 + r * dh * .2, 3 * k, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(200,204,214)'; ctx.beginPath(); ctx.ellipse(cx, by - dh, dw, 12 * k, 0, 0, TAU); ctx.fill();
  /* la cera que va llenando el dedal y se mezcla en remolino */
  const n = times.filter(a => u > a + .5).length; if (n > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, by - dh, dw * .9, 10 * k, 0, 0, TAU); ctx.clip();
    for (let i = 0; i < n; i++) { const a = u * 1.6 + i * TAU / 3; ctx.fillStyle = cssc(cols[i]); ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * dw * .25, by - dh, dw * (.45 + .25 * Math.min(1, (u - times[i] - .5))), 9 * k, a * .3, 0, TAU); ctx.fill(); } ctx.restore(); }
  /* las gotas que caen (cada una con su estela y su salpicadura) */
  times.forEach((a, i) => { const f = u - a; if (f < -1 || f > .6) return; const y0 = -40 * k, y = f < 0 ? lerp(y0, by - dh, 1 + f) : by - dh, c = cols[i];
    if (f < 0) { ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(cx, y - 26 * k); ctx.quadraticCurveTo(cx + 14 * k, y - 4 * k, cx, y + 8 * k); ctx.quadraticCurveTo(cx - 14 * k, y - 4 * k, cx, y - 26 * k); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(cx - 4 * k, y - 6 * k, 3 * k, 0, TAU); ctx.fill(); }
    else for (let j = 0; j < 8; j++) { const an = -PI * (.15 + .7 * (j / 7)), d = f * 120 * k; ctx.fillStyle = cssc(c, 1 - f / .6); ctx.beginPath(); ctx.arc(cx + Math.cos(an) * d, by - dh + Math.sin(an) * d * .6 + f * f * 200 * k, 4 * k, 0, TAU); ctx.fill(); } });
  ctx.restore(); T0();
  /* el hilo rojo que sale del dedal y se abre en tres */
  if (u > th) { const v = clamp((u - th) / 1.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.globalCompositeOperation = 'lighter';
    const tight = o.tight ? sm(clamp((u - o.tight) / 1.2)) : 0, fl = o.tight && u > o.tight ? .7 + .3 * Math.sin(u * 14) : 1;
    for (const [dx, dy] of [[-1, -.7], [1, -.7], [0, -1]]) { const ex = cx + dx * W * .32 * v, ey = by - dh - (H * .45) * v * -dy; for (const [w, a] of [[12 + 8 * tight, .15], [5 + 2 * tight, .5], [2, 1]]) { ctx.strokeStyle = `rgba(230,${40 + 30 * tight},60,${a * fl})`; ctx.lineWidth = w * k; ctx.beginPath(); ctx.moveTo(cx, by - dh); ctx.quadraticCurveTo(cx + dx * W * .1 * v * (1 - tight), by - dh - H * .25 * v * (1 - tight * .6), ex, ey); ctx.stroke(); } }
    ctx.restore(); T0(); }
  if (o.text && u > o.text[1] && u < o.text[2]) { const a = clamp((u - o.text[1]) / .8) * (1 - clamp((u - (o.text[2] - .8)) / .8)); o.text[0].forEach((s, i) => insText(s, cx, H * (.14 + i * .07), 30 * insK(), '"Cinzel", serif', 'rgb(240,232,214)', { a })); }
  if (o.title && u > o.title[2]) { const a = clamp((u - o.title[2]) / 1.2) * (1 - clamp((u - (o.title[3] ?? 99)) / .8)); insText(o.title[0], cx, H * .3, 64 * k, '"Cinzel", serif', 'rgb(236,196,110)', { a, w: 700, glow: 'rgba(255,160,60,.6)' }); if (o.title[1]) insText(o.title[1], cx, H * .4, 26 * k, '"Cinzel", serif', 'rgb(240,232,214)', { a }); }
}
/* papel pautado o pergamino a pantalla completa, con un clip que revela las líneas de letra (Caveat) */
function insPapel(x0, y0, w, h, rot, col, o = {}) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 10 * k, -h / 2 + 14 * k, w, h);
  ctx.fillStyle = cssc(col); if (o.burnt) { ctx.beginPath(); const n = 60; for (let i = 0; i <= n; i++) { const a = i / n, bite = (hsh(i, 3) - .5) * 26 * k + (a > .55 && a < .95 ? Math.sin(a * 30) * 30 * k + 40 * k : 0); ctx.lineTo(-w / 2 + a * w, h / 2 - Math.max(0, bite)); }
      ctx.lineTo(w / 2, -h / 2 + 20 * k); ctx.lineTo(w / 2 - 40 * k, -h / 2); ctx.lineTo(-w / 2, -h / 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(60,30,10,.8)'; ctx.lineWidth = 10 * k; ctx.stroke(); ctx.strokeStyle = 'rgba(255,140,40,.25)'; ctx.lineWidth = 3 * k; ctx.stroke(); }
  else ctx.fillRect(-w / 2, -h / 2, w, h);
  if (o.lines) { ctx.strokeStyle = 'rgba(90,120,170,.35)'; ctx.lineWidth = 1.2 * k; for (let y = -h / 2 + 60 * k; y < h / 2 - 20 * k; y += 34 * k) { ctx.beginPath(); ctx.moveTo(-w / 2 + 20 * k, y); ctx.lineTo(w / 2 - 20 * k, y); ctx.stroke(); } ctx.strokeStyle = 'rgba(220,80,80,.4)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 70 * k, -h / 2); ctx.lineTo(-w / 2 + 70 * k, h / 2); ctx.stroke(); }
  ctx.restore(); T0(); }
/* letra manuscrita que se escribe sola: lines = [[texto, x, y, px]], u = avance */
function insLetra(lines, u, rot, cx, cy, col = 'rgb(40,36,60)', font = '700 %px "Caveat", cursive') {
  const k = insK(), total = lines.reduce((s, l) => s + l[0].length, 0); let left = u * total; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = col; ctx.textBaseline = 'middle';
  for (const [s, x, y, px, align] of lines) { if (left <= 0) break; ctx.font = font.replace('%', px * k); ctx.textAlign = align ?? 'left'; const n = Math.min(s.length, Math.floor(left)); ctx.fillText(s.slice(0, n), x * k, y * k); left -= s.length; }
  ctx.restore(); T0(); }
/* EL CUADERNO DE PÁBILO: «Candela» escrito una y otra vez, con llamitas; spy (0…1) = la luz azul de Lucio que cae sobre la página */
function insertoCuaderno(t, t0, o = {}) {
  insFondo([30, 24, 20]); const k = insK(), u = t - t0, w = 820 * k, h = 600 * k, x0 = W / 2 - w / 2, y0 = H / 2 - h / 2 + 20 * k, rot = -.04;
  insPapel(x0, y0, w, h, rot, [246, 242, 228], { lines: true });
  const L = []; for (let i = 0; i < 12; i++) L.push(['Candela', -300 + (i % 3) * 210, -230 + Math.floor(i / 3) * 102 + (i % 2) * 34, 44]);
  insLetra(L, clamp(u / 4.5), rot, W / 2, H / 2 + 20 * k, 'rgb(150,40,50)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2 + 20 * k); ctx.rotate(rot); for (let i = 0; i < 6; i++) { if (u < .8 + i * .6) continue; const x = (-250 + (i % 3) * 210 + 150) * k, y = (-190 + Math.floor(i / 2) * 140) * k; ctx.fillStyle = 'rgba(230,90,40,.85)'; ctx.beginPath(); ctx.moveTo(x - 7 * k, y); ctx.quadraticCurveTo(x - 7 * k, y - 12 * k, x, y - 20 * k); ctx.quadraticCurveTo(x + 7 * k, y - 12 * k, x + 7 * k, y); ctx.fill(); }
  ctx.restore(); T0();
  if ((o.spy ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(W * .78, H * .1, 0, W * .78, H * .1, H * .9); g.addColorStop(0, `rgba(90,140,255,${.45 * o.spy})`); g.addColorStop(1, 'rgba(90,140,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
}
/* UNA CARTA (entera o medio quemada): lines como en insLetra; o.burnt; o.glow (un borde de brasa) */
function insertoCarta(t, t0, lines, o = {}) {
  insFondo(o.bg || [24, 16, 14]); const k = insK(), u = t - t0, w = 700 * k, h = 520 * k, rot = o.rot ?? .03;
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, o.col || [238, 226, 196], { burnt: o.burnt });
  insLetra(lines, clamp((u - (o.delay ?? .4)) / (o.dur ?? 3)), rot, W / 2, H / 2, o.ink || 'rgb(50,40,60)');
  if (o.burnt) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const ph = (t * .5 + hsh(i, 1)) % 1, x = W / 2 + (hsh(i, 2) - .2) * w * .7, y = H / 2 + h * .4 - ph * h * .5; ctx.fillStyle = `rgba(255,${120 + hsh(i, 3) * 80},40,${(1 - ph) * .6})`; ctx.fillRect(x, y, 2 * k, 2 * k); } ctx.restore(); T0(); }
}
/* rótulo de frase: líneas en Cinzel sobre negro, que aparecen y se van */
function cartelFrase(t, t0, t1, lines, o = {}) {
  insFondo(); const k = insK(), a = clamp((t - t0) / 1.2) * (1 - clamp((t - (t1 - 1)) / 1)), n = lines.length;
  lines.forEach((s, i) => insText(s, W / 2, H / 2 + (i - (n - 1) / 2) * 52 * k, (o.px ?? 34) * k, '"Cinzel", serif', o.col || 'rgb(236,226,206)', { a, w: o.w ?? 400 }));
  if (o.thread) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.strokeStyle = 'rgb(220,40,56)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(W * .3, H / 2 + (n / 2 + .6) * 52 * k); ctx.quadraticCurveTo(W / 2, H / 2 + (n / 2 + 1.3) * 52 * k, W * .7, H / 2 + (n / 2 + .6) * 52 * k); ctx.stroke(); ctx.restore(); T0(); }
}
/* «Continuará…» con el título del siguiente episodio */
function cartelContinuara(t, t0, t1, next) {
  insFondo(); const k = insK(), a = clamp((t - t0) / 1) * (1 - clamp((t - (t1 - .6)) / .6)), b = clamp((t - t0 - 1.6) / 1) * (1 - clamp((t - (t1 - .6)) / .6));
  insText('Continuará…', W / 2, H * .42, 58 * k, '"Cinzel", serif', 'rgb(236,196,110)', { a, w: 700, glow: 'rgba(255,160,60,.5)' });
  insText(next, W / 2, H * .56, 28 * k, '"Cinzel", serif', 'rgb(240,232,214)', { a: b });
}
/* ---------- en el mundo ---------- */
/* una carta pequeña en el mundo (sobre con «Para Candela»), con giro; burn 0…1 la consume */
function cartaMundo(t, x, y, z, rot, burn = 0, o = {}) { if (burn >= 1) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = o.col || 'rgb(244,236,214)'; ctx.fillRect(-22 * s, -14 * s * (1 - burn), 44 * s, 28 * s * (1 - burn)); ctx.strokeStyle = 'rgba(120,100,80,.6)'; ctx.lineWidth = Math.max(.6, s); ctx.beginPath(); ctx.moveTo(-22 * s, -14 * s * (1 - burn)); ctx.lineTo(0, 2 * s); ctx.lineTo(22 * s, -14 * s * (1 - burn)); ctx.stroke();
  if (burn > 0) { ctx.fillStyle = 'rgba(60,30,10,.9)'; ctx.fillRect(-22 * s, 14 * s * (1 - burn) - 4 * s, 44 * s, 4 * s); ctx.fillStyle = 'rgba(255,150,40,.9)'; ctx.fillRect(-22 * s, 14 * s * (1 - burn) - 2 * s, 44 * s, 2 * s); }
  if (o.seal) { ctx.fillStyle = 'rgb(180,30,40)'; ctx.beginPath(); ctx.arc(0, 2 * s, 4 * s, 0, TAU); ctx.fill(); } ctx.restore(); }
