/* =====================================================================
   LICENCIA PARA GRAZNAR · INSERTOS a pantalla completa
   · titulos(t)      la secuencia de títulos: campos de color, siluetas, cubos grises, gelatina, burbujas
   · diapo(t, n)     el plan del Doctor Beige en diapositivas de empresa
   · consolaTop(t, o) la consola vista desde arriba: la palanca y el botón NO PULSAR
   · cartelFin(t)    el cartel final
   En px de dispositivo, con k = H / 1000.
   ===================================================================== */
const insK = () => H / 1000;
const SIL = new Map();
function silCanvas(id, f, col = '#000') { const key = id + JSON.stringify(f) + col; let s = SIL.get(key); if (s) return s; const c = elencoCanvas(id, f); s = mk(c.width, c.height); const g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, s.width, s.height); s.foot = c.foot; SIL.set(key, s); return s; }
function blitPx(c, cx, by, cell, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(cx), Math.round(by)); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -1 : 1, 1); ctx.drawImage(c, -c.width * cell / 2, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
function titleText(s, x, y, size, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle'; ctx.font = `${o.weight ?? ''} ${Math.round(size)}px ${o.font ?? '"Bebas Neue", sans-serif'}`; if (o.spacing) ctx.letterSpacing = o.spacing + 'px'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }   // sin T0: se usa dentro de otros dibujos en px
/* ---------- la secuencia de títulos ---------- */
const TIT = { A: 32.0, B: 36.0, C: 40.0, D: 44.0, END: 52.0 };
function titulos(t) {
  const k = insK(), u = t - TIT.A;
  const phase = t < TIT.B ? 0 : t < TIT.C ? 1 : t < TIT.D ? 2 : 3, bg = ['#e8a33c', '#2f8f88', '#c8467a', '#0d0d12'][phase];
  fill(bg);
  /* burbujas que suben en todas las fases */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 40; i++) { const ph = (u * (.08 + hsh(i, 1) * .1) + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin(u * 2 + i) * 20 * k, y = H * (1.1 - ph * 1.3), r = (6 + hsh(i, 4) * 30) * k; ctx.strokeStyle = phase === 3 ? 'rgba(232,163,60,.35)' : 'rgba(255,255,255,.35)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); } ctx.restore(); T0();
  const cell = Math.round(H / 32);
  if (phase === 0) { const a = t - TIT.A, x = lerp(-W * .2, W * .3, eio(clamp(a / 1.4)));
    blitPx(silCanvas('ramiro', { spy: true, feet: true }), x, H * .86, cell); titleText('ALMAGRE STUDIOS PRESENTA', W * .66, H * .5, 70 * k, '#1a1214', { a: clamp((a - .6) / .5), spacing: 6 * k }); }
  if (phase === 1) { const a = t - TIT.B;
    for (let i = 0; i < 9; i++) { const y = ((a * (300 + hsh(i, 1) * 200) + hsh(i, 2) * 900) % (H * 1.4)) - H * .2, x = W * (.05 + i * .11), s = (60 + hsh(i, 3) * 60) * k; ctx.save(); ctx.translate(x, y); ctx.rotate(a * (1 + hsh(i, 4))); const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); g.addColorStop(0, 'rgb(220,220,214)'); g.addColorStop(1, 'rgb(110,110,116)'); ctx.fillStyle = g; ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore(); }
    blitPx(silCanvas('beige', { laugh: true }), W * .84, H * .9, cell * .48, { a: clamp(a / .6) }); titleText('RAMIRO LAGOS', W * .38, H * .5, 150 * k, '#f6ead6', { a: clamp(a / .5), spacing: 10 * k }); }
  if (phase === 2) { const a = t - TIT.C, wob = Math.sin(a * 9) * .06;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W * .7, H * .62); ctx.scale(1 + wob, 1 - wob); ctx.fillStyle = 'rgba(120,220,90,.85)'; ctx.beginPath(); ctx.roundRect(-160 * k, -160 * k, 320 * k, 300 * k, 40 * k); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-130 * k, -140 * k, 26 * k, 220 * k); ctx.restore(); T0();
    blitPx(silCanvas('ramiro', { spy: true, chop: true, feet: true, kick: true }), W * .3, H * .9, cell, { rot: -.1 + Math.sin(a * 3) * .05 }); titleText('EN', W * .7, H * .2, 90 * k, '#f6ead6', { a: clamp(a / .4), spacing: 8 * k }); }
  if (phase === 3) { const a = t - TIT.D;
    for (let i = 0; i < 4; i++) { const r = ((a * .5 + i / 4) % 1) * H * .9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(232,163,60,${.4 * (1 - r / (H * .9))})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(W / 2, H * .5, r * 1.6, r * .5, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    const s = 1 + .08 * Math.exp(-a * 3); titleText('LICENCIA PARA GRAZNAR', W / 2, H * .45, 150 * k * s, '#e8a33c', { a: clamp(a / .5), spacing: 12 * k });
    titleText('una misión de A.G.U.A.', W / 2, H * .6, 52 * k, '#f6ead6', { a: clamp((a - 1) / .6), font: '"Caveat", cursive', weight: 600 });
    T0(); }
}
/* ---------- el plan en diapositivas ---------- */
const SLIDES = [
  { title: 'PLAN TRIMESTRAL', sub: 'Sinergia S.A. · Confidencial · v27_final_FINAL', art: 'logo' },
  { title: '1. TODOS EN 3D', sub: 'Vecinos → objetos inanimados. Quietos. Ordenables.', art: 'cubes' },
  { title: '2. TODO GRIS', sub: 'Sin colores. Sin bleeps. Sin «buenos días».', art: 'grey' },
  { title: '3. REUNIONES', sub: 'A las 7:00. También los domingos. Sin galletas.', art: 'clock' },
  { title: '4. ¿?   5. BENEFICIOS', sub: 'Fuente: yo.', art: 'chart' },
];
function diapo(t, n, t0) {
  const k = insK(), S = SLIDES[n], a = t - t0;
  fill('#0b0b0d');
  const sw = W * .82, sh = sw * 9 / 16 > H * .86 ? H * .86 : sw * 9 / 16, x0 = (W - sw) / 2, y0 = (H - sh) / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(246,244,238)'; ctx.fillRect(x0, y0, sw, sh);
  ctx.fillStyle = 'rgb(206,194,166)'; ctx.fillRect(x0, y0, sw, sh * .16); ctx.fillStyle = 'rgb(120,116,104)'; ctx.fillRect(x0, y0 + sh * .16, sw, 4 * k);
  ctx.fillStyle = 'rgb(60,58,56)'; ctx.font = `${Math.round(sh * .1)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(S.title, x0 + sw * .04, y0 + sh * .085);
  ctx.font = `600 ${Math.round(sh * .055)}px "Josefin Sans", sans-serif`; ctx.fillStyle = 'rgb(90,88,84)'; ctx.fillText(S.sub, x0 + sw * .04, y0 + sh * .26);
  const ax = x0 + sw * .5, ay = y0 + sh * .62, r = sh * .26;
  if (S.art === 'logo') { ctx.fillStyle = 'rgb(206,194,166)'; ctx.fillRect(ax - r * 1.4, ay - r * .45, r * 2.8, r * .9); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.round(r * .55)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SINERGIA', ax, ay + r * .05); }
  if (S.art === 'cubes') { ['iván', 'anselmo', 'mateo'].forEach((_, i) => { const P = plasticCanvas(['ivan', 'anselmo', 'mateo'][i], {}), sc = r * 1.1 / P.c.height; ctx.drawImage(P.c, ax - r * 1.6 + i * r * 1.1 - P.c.width * sc / 2 + r * .5, ay - r * .6, P.c.width * sc, P.c.height * sc); }); }
  if (S.art === 'grey') { for (let i = 0; i < 6; i++) { const v = 230 - i * 24; ctx.fillStyle = `rgb(${v},${v},${v + 2})`; ctx.fillRect(ax - r * 1.5 + i * r * .5, ay - r * .4, r * .46, r * .8); } ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 8 * k; ctx.beginPath(); ctx.arc(ax + r * 1.9, ay, r * .3, 0, TAU); ctx.moveTo(ax + r * 1.7, ay - r * .2); ctx.lineTo(ax + r * 2.1, ay + r * .2); ctx.stroke(); ctx.fillStyle = 'rgb(236,92,124)'; ctx.beginPath(); ctx.arc(ax + r * 1.9, ay, r * .14, 0, TAU); ctx.fill(); }
  if (S.art === 'clock') { ctx.strokeStyle = 'rgb(80,78,74)'; ctx.lineWidth = 7 * k; ctx.beginPath(); ctx.arc(ax, ay, r * .7, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay - r * .55); ctx.moveTo(ax, ay); ctx.lineTo(ax + r * .35 * Math.cos(-PI / 2 + a * 2), ay + r * .35 * Math.sin(-PI / 2 + a * 2)); ctx.stroke(); ctx.fillStyle = 'rgb(80,78,74)'; ctx.font = `${Math.round(r * .3)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('7:00', ax, ay + r * .95); }
  if (S.art === 'chart') { const bars = [.2, .25, .22, .3, 1.0], bw = r * .42; bars.forEach((v, i) => { const hb = r * 1.5 * v * clamp((a - i * .15) / .5); ctx.fillStyle = i === 4 ? 'rgb(206,170,80)' : 'rgb(150,148,144)'; ctx.fillRect(ax - r * 1.4 + i * bw * 1.4, ay + r * .7 - hb, bw, hb); });
    ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.moveTo(ax - r * 1.4, ay + r * .5); ctx.lineTo(ax + r * 1.6, ay - r * .9 * clamp(a / 1.2)); ctx.stroke(); }
  ctx.fillStyle = 'rgb(150,146,140)'; ctx.font = `${Math.round(sh * .035)}px "Space Mono", monospace`; ctx.textAlign = 'right'; ctx.fillText(`${n + 1} / ${SLIDES.length}`, x0 + sw * .97, y0 + sh * .94);
  /* el haz del proyector: polvo y viñeta */
  const pg = ctx.createRadialGradient(W / 2, H / 2, H * .2, W / 2, H / 2, H * .9); pg.addColorStop(0, 'rgba(0,0,0,0)'); pg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = pg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,240,.25)'; ctx.fillRect(((hsh(i, 1) * W + t * 12 * (1 + hsh(i, 2))) % W), (hsh(i, 3) * H + Math.sin(t + i) * 10), 2 * k, 2 * k); }
  ctx.restore(); T0();
}
/* ---------- la consola desde arriba ---------- */
function consolaTop(t, o = {}) {
  const k = insK(), cx = W / 2, cy = H / 2;
  fill('#2b2e35');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(70,74,84)'; ctx.fillRect(cx - 820 * k, cy - 360 * k, 1640 * k, 720 * k);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = ['rgb(255,80,70)', 'rgb(120,240,120)', 'rgb(250,220,80)'][i % 3]; ctx.globalAlpha = .4 + .6 * (Math.sin(t * (2 + i * .3) + i) > 0 ? 1 : .2); ctx.fillRect(cx - 760 * k + i * 110 * k, cy - 320 * k, 40 * k, 24 * k); } ctx.globalAlpha = 1;
  /* la palanca */
  const lx = cx - 380 * k, ly = cy + 80 * k, lv = o.lev ?? 0; ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(lx - 30 * k, ly - 160 * k, 60 * k, 320 * k); ctx.fillStyle = 'rgb(240,200,60)'; ctx.beginPath(); ctx.arc(lx, ly - 120 * k + lv * 240 * k, 60 * k, 0, TAU); ctx.fill();
  titleText('INVERTIR SINERGIA', lx, cy + 290 * k, 64 * k, '#f3ead6'); titleText('▲ NORMAL · ▼ ARCOÍRIS', lx, cy - 240 * k, 34 * k, '#a8a4a0', { font: '"Space Mono", monospace' });
  /* el botón rojo con su tapa de cristal */
  const bx = cx + 380 * k, by = cy + 60 * k, pr = o.press ? 14 * k : 0; ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(bx, by, 170 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(140,20,24)'; ctx.beginPath(); ctx.arc(bx, by + 18 * k, 130 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(222,40,40)'; ctx.beginPath(); ctx.arc(bx, by + pr, 130 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(bx - 40 * k, by - 40 * k + pr, 50 * k, 26 * k, -.5, 0, TAU); ctx.fill();
  const cap = o.cap ?? 0; ctx.save(); ctx.translate(bx, by - 170 * k); ctx.scale(1, 1 - cap * 1.6); ctx.fillStyle = 'rgba(200,230,240,.3)'; ctx.fillRect(-180 * k, 0, 360 * k, 340 * k); ctx.strokeStyle = 'rgba(230,250,255,.6)'; ctx.lineWidth = 4 * k; ctx.strokeRect(-180 * k, 0, 360 * k, 340 * k); ctx.restore();
  titleText('AUTODESTRUCCIÓN', bx, cy + 290 * k, 64 * k, '#ff7a6e'); titleText('NO PULSAR (salvo en reunión)', bx, cy - 240 * k, 34 * k, '#ff9f90', { font: '"Space Mono", monospace' });
  /* la cuenta atrás */
  titleText(o.txt ?? '00:07', cx, cy - 300 * k, 70 * k, Math.floor(t * 3) % 2 ? '#ff5a4a' : '#ffd84a', { font: '"Space Mono", monospace', weight: 700 });
  /* el ala de Ramiro que entra por un lado */
  if (o.wing !== undefined) { const wx = lerp(W + 100 * k, o.wing > .5 ? bx + 40 * k : lx + 120 * k, sm(clamp(o.wingIn ?? 1))), wy = (o.wing > .5 ? by : ly - 120 * k + lv * 240 * k); ctx.fillStyle = 'rgb(196,164,112)'; ctx.beginPath(); ctx.ellipse(wx + 120 * k, wy, 160 * k, 60 * k, -.2, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(30,24,28)'; ctx.lineWidth = 8 * k; ctx.stroke(); }
  ctx.restore(); T0();
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(${o.alarm ? '120,0,0' : '0,0,0'},.6)`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
}
/* ---------- el cartel final ---------- */
function cartelFin(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2));
  fill('#0d0d12');
  const a1 = sm(clamp((u - .3) / 1.2)), a2 = sm(clamp((u - 2) / 1.2)), a3 = sm(clamp((u - 4) / 1.2)), a4 = sm(clamp((u - 5.6) / 1.2));
  titleText('LICENCIA PARA GRAZNAR', W / 2, H * .3, 120 * k, '#e8a33c', { a: a1 * out, spacing: 10 * k });
  titleText('Ramiro Lagos volverá en', W / 2, H * .44, 46 * k, '#f6ead6', { a: a2 * out, font: '"Caveat", cursive', weight: 600 });
  titleText('«Solo se nada dos veces»', W / 2, H * .52, 66 * k, '#f6ead6', { a: a2 * out, font: '"Playfair Display", serif', weight: 700 });
  const c = Math.max(2, Math.round(H / 170)); blitPx(elencoCanvas('ramiro', { spy: true, shades: true, feet: true }), W / 2, H * .7, c, { a: a3 * out });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Ramiro Lagos · Doctor Beige · Rosa Mijares · la Tetera · Iván Salcedo', 'Dibujo, voces y música hechos solo con código', 'Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.8 + i * .05), p, ['#f3e4d4', '#a89c98', '#e8a33c'][i]));
  ctx.restore(); T0();
}
