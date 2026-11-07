/* =====================================================================
   ¡CORTEN! · LO QUE SE PROYECTA: el anuncio de Sinergia Producciones («Rejilla: vive cuadriculado»), el cartel del festival
   y la película en siluetas que Tito proyecta en la pared de su casita (MINI: un lienzo pequeño que se pega en el mundo)
   ===================================================================== */
/* el logo de Sinergia: tres por tres cuadrados grises, uno más oscuro */
function sinLogo(g, cx, cy, s) { for (let i = 0; i < 9; i++) { const x = cx + ((i % 3) - 1.5) * s * 1.1, y = cy + (Math.floor(i / 3) - 1.5) * s * 1.1; g.fillStyle = i === 4 ? 'rgb(60,62,68)' : 'rgb(150,152,158)'; g.fillRect(x, y, s, s); } }
/* el cartel del festival en la pantalla */
function scrFestival(g, w, h, t) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(70,20,30)'); gr.addColorStop(1, 'rgb(30,10,16)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgb(220,176,90)'; g.lineWidth = 4; g.strokeRect(24, 20, w - 48, h - 40); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgb(250,226,160)'; g.font = `700 ${h * .1}px "Cinzel", serif`; g.fillText('I FESTIVAL DE CORTOS', w / 2, h * .38); g.font = `700 ${h * .16}px "Cinzel", serif`; g.fillText('DE ALMAGRE', w / 2, h * .58);
  ctClaquetaG(g, w * .14, h * .5, h * .22, .4); ctClaquetaG(g, w * .86, h * .5, h * .22, .4); }
/* una claqueta pequeña dibujada en otro lienzo */
function ctClaquetaG(g, cx, cy, w, open) { g.save(); g.translate(cx, cy); g.fillStyle = 'rgb(24,24,28)'; g.fillRect(-w / 2, -w * .36, w, w * .72); g.save(); g.translate(-w / 2, -w * .36); g.rotate(-open * .5); g.fillStyle = 'rgb(244,244,236)'; g.fillRect(0, -w * .14, w, w * .14); g.fillStyle = 'rgb(24,24,28)'; for (let x = 0; x < w; x += w * .2) g.fillRect(x, -w * .14, w * .1, w * .14); g.restore(); g.restore(); }
/* el anuncio de Sinergia (t0 = cuando empieza) */
function scrSinergia(t0) { return (g, w, h, t) => {
  const u = t - t0; g.fillStyle = 'rgb(196,198,202)'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (u < 3.2) { sinLogo(g, w / 2 + 10, h * .34, h * .07); g.fillStyle = 'rgb(70,72,78)'; g.font = `${h * .1}px "Bebas Neue", sans-serif`; g.fillText('SINERGIA PRODUCCIONES', w / 2, h * .7); g.font = `${h * .06}px "Josefin Sans", sans-serif`; g.fillText('presenta', w / 2, h * .82); return; }
  if (u < 12.4) { /* la ciudad cuadriculada: filas de bloques iguales que pasan despacio */
    const sky = g.createLinearGradient(0, 0, 0, h * .5); sky.addColorStop(0, 'rgb(170,174,182)'); sky.addColorStop(1, 'rgb(214,216,220)'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let d = 7; d >= 1; d--) { const sc = 1 / d, by = h * .5 + h * .45 * sc, bh = h * .7 * sc, bw = w * .16 * sc, gap = bw * .25, off = ((u - 3.2) * 40 * sc) % (bw + gap);
      for (let x = -bw - off; x < w + bw; x += bw + gap) { const c = 120 + d * 12; g.fillStyle = `rgb(${c},${c + 2},${c + 6})`; g.fillRect(x, by - bh, bw, bh); g.fillStyle = `rgba(230,232,236,${.5})`; for (let wy = by - bh + bh * .08; wy < by - bh * .08; wy += bh * .1) for (let wx = x + bw * .12; wx < x + bw * .88; wx += bw * .2) g.fillRect(wx, wy, bw * .1, bh * .05); } }
    g.fillStyle = 'rgb(150,152,158)'; g.fillRect(0, h * .92, w, h * .08);
    const tx = u < 6.4 ? 'REJILLA.' : u < 9.6 ? 'VIVE CUADRICULADO.' : 'TODO EN SU SITIO.'; g.fillStyle = 'rgba(255,255,255,.95)'; g.font = `${h * .16}px "Bebas Neue", sans-serif`; g.fillText(tx, w / 2, h * .24);
    g.fillStyle = 'rgb(60,62,68)'; g.font = `${h * .045}px "Josefin Sans", sans-serif`; const tick = 'EFICIENCIA · ORDEN · CUADRÍCULA · PRODUCTIVIDAD · EFICIENCIA · ORDEN · CUADRÍCULA · '; g.textAlign = 'left'; g.fillText(tick, w - ((u - 3.2) * 90) % (w * 2.2), h * .96); g.textAlign = 'center'; return; }
  if (u < 15.6) { /* un becario sonríe a cámara */ g.fillStyle = 'rgb(206,208,212)'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += h * .1) { g.fillStyle = 'rgba(150,152,158,.4)'; g.fillRect(x, 0, 1, h); } for (let y = 0; y < h; y += h * .1) { g.fillStyle = 'rgba(150,152,158,.4)'; g.fillRect(0, y, w, 1); }
    const c = elencoCanvas('becario', { happy: true, blink: (u % 2.4) < .12 }), cell = Math.floor(h * .7 / c.height); g.imageSmoothingEnabled = false; g.drawImage(c, w * .3 - c.width * cell / 2, h - c.height * cell, c.width * cell, c.height * cell);
    g.fillStyle = 'rgb(60,62,68)'; g.font = `${h * .1}px "Bebas Neue", sans-serif`; g.fillText('SONRÍA.', w * .66, h * .4); g.font = `${h * .07}px "Bebas Neue", sans-serif`; g.fillText('ESTÁ USTED EN REJILLA.', w * .66, h * .56); return; }
  sinLogo(g, w / 2 + 10, h * .36, h * .06); g.fillStyle = 'rgb(70,72,78)'; g.font = `${h * .12}px "Bebas Neue", sans-serif`; g.fillText('SINERGIA', w / 2, h * .66); g.font = `${h * .05}px "Josefin Sans", sans-serif`; g.fillText('Todo en su sitio. Siempre.', w / 2, h * .78);
}; }
/* ---------- la película en siluetas, en la pared de la casita ---------- */
const MINI = { c: null, g: null, W: 240, H: 180 };
function miniPaint() { MINI.c = mk(MINI.W, MINI.H); MINI.g = MINI.c.getContext('2d'); if (typeof ctCartonPaint === 'function') ctCartonPaint(); }   /* de paso, el cartón del castillo (10_cosas.js): en la carga y no en el primer cuadro */
/* dibuja la escena n (0 fuente · 1 fantasma · 2 ola · 3 castillo) en el instante u (0…1 del bucle) */
function miniClip(n, u, t) {
  const g = MINI.g, w = MINI.W, h = MINI.H; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false;
  const fl = 205 + 25 * hsh(Math.floor(t * 16), 1); g.fillStyle = `rgb(${fl},${fl - 4},${fl - 12})`; g.fillRect(0, 0, w, h);
  const sil = (id, f, x, y, cell, col = '#2a2826', o = {}) => { const c = silCanvas(id, f, col); g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.flip) g.scale(-1, 1); g.drawImage(c, -c.width * cell / 2, -c.height * cell, c.width * cell, c.height * cell); g.restore(); };
  g.fillStyle = 'rgb(150,146,140)'; g.fillRect(0, h * .78, w, h * .22);
  if (n === 0) { g.fillStyle = 'rgb(110,106,100)'; g.fillRect(w * .5 - 8, h * .38, 16, h * .4); g.fillRect(w * .5 - 30, h * .36, 60, 8); g.beginPath(); g.ellipse(w * .5, h * .8, 70, 14, 0, 0, TAU); g.fill();
    const j = clamp(u * 2.2), x = lerp(w * .5, w * .4, j), y = lerp(h * .36, h * .78, j) - Math.sin(j * PI) * 30; sil('ramiro', SPY_R, x, u > .46 ? h * .8 + 6 : y, 2, '#2a2826', { rot: j * 1.2 });
    if (u > .45) for (let i = 0; i < 14; i++) { const a = u - .45, an = -PI / 2 + (hsh(i, 1) - .5) * 2, v = 60 + hsh(i, 2) * 80; g.fillStyle = 'rgba(60,60,60,.8)'; g.fillRect(w * .4 + Math.cos(an) * v * a * 2, h * .78 + Math.sin(an) * v * a * 3 + 200 * a * a * 4, 2, 2); } }
  if (n === 1) { const fall = clamp((u - .6) * 4); if (u < .6) { g.fillStyle = 'rgb(245,243,236)'; g.beginPath(); g.moveTo(w * .4 - 14, h * .78); g.quadraticCurveTo(w * .4 - 14, h * .5, w * .4, h * .5); g.quadraticCurveTo(w * .4 + 14, h * .5, w * .4 + 14, h * .78); g.fill(); }
    else sil('fermin', { mouthO: true }, w * .4, h * .78, 2, '#2a2826', { rot: fall * PI / 2 });
    if (u > .3) for (const [id, x, y] of [['rosaura', .62, .55], ['evaristo', .74, .5], ['pituca', .86, .58]]) sil(id, { arms: 'up', mouthO: true }, w * x, h * y + Math.sin(t * 3 + x * 9) * 3, 1.6, 'rgba(250,250,246,.9)'); }
  if (n === 2) { sil('valeria', {}, w * .42, h * .78, 1.8); sil('teo', {}, w * .58, h * .78, 1.8, '#2a2826', { flip: true }); const wv = clamp((u - .45) * 3) * (1 - clamp((u - .8) * 5)); g.fillStyle = 'rgba(90,90,92,.85)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, h - wv * h * .5 - Math.sin(x * .1 + t * 6) * 6); g.lineTo(w, h); g.fill(); }
  if (n === 3) { const fly = clamp((u - .3) * 1.6); g.fillStyle = 'rgb(130,110,90)'; g.save(); g.translate(w * .5 + fly * 60, h * .78 - fly * 30); g.rotate(fly * .4); g.fillRect(-60, -40, 120, 40); g.restore(); for (const [sx, d] of [[-1, 1], [1, .7]]) { g.save(); g.translate(w * .5 + sx * 56 + fly * fly * 160 * d, h * .78 - 70 - fly * 110 * d); g.rotate(fly * 3 * d * sx); g.fillRect(-12, 0, 24, 70); g.beginPath(); g.moveTo(-16, 0); g.lineTo(0, -24); g.lineTo(16, 0); g.fill(); if (sx < 0) sil('ramiro', SPY_R, 0, -24, 1.4); g.restore(); } }
  /* rayas y grano */
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(30,30,30,${hsh(i, Math.floor(t * 18)) * .35})`; g.fillRect(hsh(i, Math.floor(t * 18) + 3) * w, hsh(i, Math.floor(t * 18) + 5) * h, 1, 1 + hsh(i, 9) * 3); }
  const vg = g.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, w * .62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
  g.restore();
}
/* pega el lienzo en el mundo, en el rectángulo (x0, y0)–(x1, y1) de la pared en z; k = brillo */
function miniPared(x0, y0, x1, y1, z, k = 1) { const a = PJ(x0, y0, z), b = PJ(x1, y1, z); ctx.save(); ctx.globalAlpha = .5 + .5 * k; ctx.imageSmoothingEnabled = false; ctx.drawImage(MINI.c, a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
