/* =====================================================================
   DE MOLDE · LA PLAYA RENOVADA (encima de la zona compartida, sin tocarla)
   · las olas: cinco series que nacen a 65 m, crecen (la cara oscura y la cresta blanca), rompen cerca de la orilla (el labio, la
     rociada) y llegan como un manto de espuma con agujeros; una puntilla de espuma en la orilla;
   · la vida: toallas, sombrillas, un castillo de arena con su cubo y su pala, una pelota que va y viene, una cometa, el carrito de
     helados del Doctor Beige, una nevera y huellas en la arena.
   Todo es función de t; se dibuja en la lista de profundidad de drawPlaya (o.items).
   ===================================================================== */
const OLAS_MO = { N: 6, PER: 8, Z0: 6800, ZB: 2150 };
function olaFaseMO(t, k) { return ((t / OLAS_MO.PER + k / OLAS_MO.N) % 1 + 1) % 1; }
function olasMO(put_, t, o = {}) { const X0 = CAM.x - 4200, X1 = CAM.x + 4200, step = 90, sun = o.sunset ?? 0;
  for (let k = 0; k < OLAS_MO.N; k++) { const ph = olaFaseMO(t, k), rompe = ph > .78, z = rompe ? lerp(OLAS_MO.ZB, PY.ZW + 140, sm((ph - .78) / .22)) : lerp(OLAS_MO.Z0, OLAS_MO.ZB, Math.pow(ph / .78, 1.3)), h = rompe ? 0 : lerp(14, 130, Math.pow(ph / .78, 2.0));
    const yAt = x => -h * (.75 + .25 * Math.sin(x * .0026 + k * 1.7 + t * .3)), zAt = x => z + Math.sin(x * .0018 + k) * 60;
    put_(zAt(CAM.x) + 30, () => {
      if (!rompe) { /* la cara de la ola (verdeazul, más clara arriba) y la cresta */
        const top = [], bot = []; for (let x = X0; x <= X1; x += step) { top.push(PJ(x, yAt(x), zAt(x))); bot.push(PJ(x, 0, zAt(x) + 70)); }
        ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath();
        const a = clamp(ph * 2) * .9, gy0 = Math.min(...top.map(p => p[1])), gy1 = Math.max(...bot.map(p => p[1])), gr = ctx.createLinearGradient(0, gy0, 0, gy1); gr.addColorStop(0, `rgba(${lerp(90, 120, sun) | 0},190,190,${a})`); gr.addColorStop(.35, `rgba(${lerp(30, 70, sun) | 0},${lerp(120, 100, sun) | 0},${lerp(140, 130, sun) | 0},${a})`); gr.addColorStop(1, `rgba(30,90,120,${a * .6})`); ctx.fillStyle = gr; ctx.fill();
        ctx.strokeStyle = `rgba(250,253,255,${clamp(ph * 1.6) * .9})`; ctx.lineWidth = Math.max(1.5, 7 * PS(z) * (h / 130 + .3)); ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        /* el labio que se curva antes de romper, y la rociada */
        if (ph > .6) { const u = (ph - .6) / .18; for (let x = X0; x <= X1; x += step * .5) { if (hsh(Math.floor(x / 45), k) < .35) continue; const p = PJ(x, yAt(x) - 6 * u, zAt(x) - 10), s = PS(z); ctx.fillStyle = `rgba(255,255,255,${.7 * u})`; ctx.fillRect(p[0], p[1] - 3 * s * u, 4 * s, 3 * s); }
          for (let i = 0; i < 30; i++) { const x = X0 + hsh(i, k + 9) * (X1 - X0), q = ((t * 1.3 + hsh(i, 3)) % 1), p = PJ(x, yAt(x) - q * 50 * u, zAt(x) - 20), s = PS(z); ctx.fillStyle = `rgba(255,255,255,${(1 - q) * .5 * u})`; ctx.beginPath(); ctx.arc(p[0], p[1], (2 + q * 4) * s, 0, TAU); ctx.fill(); } } }
      else { /* el manto de espuma que avanza hacia la orilla, con agujeros */
        const u = (ph - .78) / .22, a = (1 - u * .7); { ctx.strokeStyle = `rgba(255,255,255,${.95 * a})`; ctx.lineWidth = Math.max(2, 9 * PS(z)); ctx.beginPath(); let f = true; for (let x = X0; x <= X1; x += step) { const p = PJ(x, -2, zAt(x)); f ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); f = false; } ctx.stroke(); } for (let x = X0; x <= X1; x += step * .5) { const zz = zAt(x), w = 110 + 60 * Math.sin(x * .01 + k), p1 = PJ(x, -1, zz), p2 = PJ(x + step * .5, -1, zz + w); ctx.fillStyle = `rgba(250,252,255,${a * (.7 + .25 * hsh(Math.floor(x / 45), k + 3))})`; ctx.fillRect(p1[0], p1[1], p2[0] - p1[0] + 1, Math.max(1, p2[1] - p1[1])); }
        for (let i = 0; i < 70; i++) { const x = X0 + hsh(i, k + 5) * (X1 - X0), zz = zAt(x) + hsh(i, 6) * 120, p = PJ(x, -1.5, zz), s = PS(zz); ctx.fillStyle = `rgba(${lerp(70, 110, sun) | 0},150,170,${.5 * a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (5 + hsh(i, 7) * 12) * s, (2 + hsh(i, 8) * 3) * s, 0, 0, TAU); ctx.fill(); } } }); }
  /* la puntilla de la orilla: espuma fina que sube y baja con el agua */
  put_(PY.ZW - 60, () => { ctx.lineWidth = 1.4; for (let r = 0; r < 3; r++) { ctx.strokeStyle = `rgba(255,255,255,${.6 - r * .18})`; ctx.beginPath(); let first = true; for (let x = X0; x <= X1; x += 60) { const z = pyShore(x, t) + 30 + r * 40 + Math.sin(x * .02 + t * 2 + r) * 8, p = PJ(x, -1, z); first ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); first = false; } ctx.stroke(); } }); }
/* el carrito de helados del Doctor Beige (con su sombrilla y los sabores por orden) */
function carritoHeladosMO(t, x, z) { const s = PS(z); box3({ x0: x - 90, x1: x + 90, y0: -110, y1: -30, z0: z - 40, z1: z + 40 }, { front: [250, 244, 230], top: [236, 230, 214], left: [220, 214, 200], right: [220, 214, 200] });
  for (const dx of [-60, 60]) { const c = PJ(x + dx, -24, z - 41); ctx.fillStyle = 'rgb(40,40,44)'; ctx.beginPath(); ctx.arc(c[0], c[1], 22 * s, 0, TAU); ctx.fill(); }
  const a = PJ(x - 80, -100, z - 41); ctx.fillStyle = 'rgb(160,130,90)'; ctx.font = `700 ${Math.max(4, 16 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'left'; ctx.fillText('HELADOS BEIGE', a[0] + 6 * s, a[1] + 22 * s); for (let i = 0; i < 5; i++) { ctx.fillStyle = ['rgb(250,240,220)', 'rgb(240,200,150)', 'rgb(200,160,120)', 'rgb(250,180,190)', 'rgb(180,220,170)'][i]; ctx.fillRect(a[0] + (10 + i * 30) * s, a[1] + 34 * s, 22 * s, 14 * s); }
  sombrilla(t, x + 70, z + 10, { k: .8, col: ['rgb(200,180,140)', 'rgb(250,244,230)'] }); }
/* la cometa de Tito: un rombo de colores con su cola, y el hilo hasta la mano */
function cometaMO(t, hx, hy, hz) { const x = hx + 500 + Math.sin(t * .7) * 120, y = -900 - Math.sin(t * .5) * 100, z = hz + 900, p = PJ(x, y, z), h = PJ(hx, hy, hz), s = PS(z), r = Math.sin(t * 1.3) * .25;
  ctx.strokeStyle = 'rgba(250,250,250,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo((h[0] + p[0]) / 2, (h[1] + p[1]) / 2 + 40 * s, p[0], p[1]); ctx.stroke();
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(r); const w = 50 * s, H_ = 70 * s; [['rgb(240,80,80)', 0, -1, -1, 0], ['rgb(250,210,60)', 0, -1, 1, 0], ['rgb(70,140,240)', 0, 1, -1, 0], ['rgb(110,200,120)', 0, 1, 1, 0]].forEach(([c, , dy, dx]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx * w, 0); ctx.lineTo(0, dy * H_); ctx.closePath(); ctx.fill(); });
  ctx.strokeStyle = 'rgb(240,80,80)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(0, H_); for (let i = 1; i < 8; i++) ctx.lineTo(Math.sin(t * 4 + i) * 12 * s, H_ + i * 18 * s); ctx.stroke(); ctx.restore(); }
function playaVidaMO(put_, t) {
  for (const [x, z, c1, c2, r] of [[-1500, 1180, [90, 170, 230], [250, 250, 245], .2], [1300, 1260, [250, 200, 60], [240, 90, 80], -.3], [2100, 1040, [120, 200, 140], [250, 250, 245], .1], [-2600, 1240, [240, 130, 170], [250, 240, 230], -.2]]) put_(z + 80, () => toalla(x, z, c1, c2, { rot: r }));
  for (const [x, z, i] of [[-1400, 1300, 0], [2200, 1160, 1], [-2700, 1360, 2]]) put_(z, () => sombrilla(t, x, z, { col: [['rgb(90,170,230)', 'rgb(255,255,255)'], ['rgb(250,200,60)', 'rgb(240,90,80)'], ['rgb(240,130,170)', 'rgb(255,240,230)']][i] }));
  /* el castillo de Pipa y Tito, con su cubo y su pala */
  put_(1500, () => { castillo(t, 'tarta', -700, 1500, 1); cubo(-560, 0, 1470, 'rgb(240,90,90)', { full: true }); pala(-600, 0, 1440); });
  for (const [id, x, z, i] of [['pipa', -820, 1440, 0], ['tito', -560, 1420, 1]]) { const f = { happy: true, legL: Math.floor(t * 2 + i) % 2 }; vecTP(put_, t, id, f, x, z, { flip: i === 1, after: i === 1 ? () => cometaMO(t, x + 20, -50, z) : null }); }
  /* la pelota que va y viene entre Bruno y Clemencia */
  { const u = (t * .45) % 2, v = u < 1 ? u : 2 - u, x = lerp(1700, 2500, v), y = Math.sin(v * PI) * 160; put_(1300, () => pelota(t, x, y, 1300, 1.2)); vecTP(put_, t, 'bruno', { happy: true }, 1620, 1300, {}); vecTP(put_, t, 'clemencia', { happy: true }, 2580, 1300, { flip: true }); }
  /* el carrito de helados de Beige, en el paseo */
  put_(330, () => carritoHeladosMO(t, -2200, 330)); vecTP(put_, t, 'beige', { happy: true }, -2050, 300, { y: 40, flip: true });
  put_(1140, () => nevera(1350, 1140));
  /* huellas en la arena que van hacia el agua */
  put_(600, () => { for (let i = 0; i < 14; i++) { const z = 620 + i * 60, x = 380 + Math.sin(i * .9) * 30 + (i % 2) * 22, P = poly3([[x - 7, -.3, z - 10], [x + 7, -.3, z - 10], [x + 7, -.3, z + 10], [x - 7, -.3, z + 10]]); if (P) { ctx.fillStyle = 'rgba(190,160,120,.5)'; ctx.fill(P); } } }); }
