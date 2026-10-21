/* =====================================================================
   PLANTA 99 · LA TORRE VÉRTIGO POR FUERA (99 plantas, al atardecer o de noche)
   La fachada es un muro cortina de vidrio en z = TV.Z, de x −TV.X a +TV.X, con una franja de vidrio pintada por planta (cuatro variantes,
   con ventanas encendidas al azar). Arriba, la corona con la pantalla gigante (donde sale Botones) y la antena; abajo, la marquesina y
   la puerta giratoria. A los lados, torres de Rejilla más bajas. La cámara sube y baja moviendo CAM.y (grúa), sin girar.
   drawTorre(t, o): night (0…1), screen(g, w, h, t) pinta la pantalla de la azotea, lift (0…1: la luz de la cabina bajando por el centro),
   lit (0…1: ventanas encendidas), items(put) para la calle.
   ===================================================================== */
const TV = { Z: 4000, X: 900, TOP: -99 * 350, CROWN: 1400 };
function torrePaint() {
  /* la franja de una planta: montantes de aluminio, vidrio que refleja el cielo, alguna ventana encendida (de día y de noche) */
  P9.fac = [0, 1, 2, 3].map(v => { const w = 2 * TV.X, T = tex(w, 350, .5), g = T.g, r = mulberry32(40 + v), L = tex(w, 350, .5), gl = L.g;
    const sky = g.createLinearGradient(0, 0, w, 350); sky.addColorStop(0, 'rgb(96,110,150)'); sky.addColorStop(.6, 'rgb(150,130,150)'); sky.addColorStop(1, 'rgb(210,150,120)'); g.fillStyle = sky; g.fillRect(0, 0, w, 350);
    for (let x = 0; x < w; x += 120) { const lit = r() < .3, warm = r(); g.fillStyle = lit ? `rgba(255,${200 + warm * 30},${130 + warm * 40},.55)` : `rgba(30,34,52,${.15 + r() * .2})`; g.fillRect(x + 6, 40, 108, 280);
      if (lit) { gl.fillStyle = `rgb(255,${200 + warm * 30},${130 + warm * 40})`; gl.fillRect(x + 6, 40, 108, 280); if (r() < .4) { gl.fillStyle = 'rgba(40,30,30,.8)'; gl.fillRect(x + 30 + r() * 40, 200, 26, 120); } } }
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let k = 0; k < 3; k++) { g.save(); g.translate(r() * w, 0); g.rotate(.5); g.fillRect(0, -50, 40, 600); g.restore(); }
    g.fillStyle = 'rgb(70,74,86)'; for (let x = 0; x <= w; x += 120) g.fillRect(x - 3, 0, 6, 350); g.fillRect(0, 0, w, 40); g.fillStyle = 'rgb(110,114,126)'; g.fillRect(0, 0, w, 6);
    gl.fillStyle = 'rgb(60,64,74)'; for (let x = 0; x <= w; x += 120) gl.fillRect(x - 3, 0, 6, 350); gl.fillRect(0, 0, w, 40);
    T.night = L; return T; });
  /* las torres vecinas (siluetas con ventanas) y el cielo se pintan en vivo; la calle: acera y marquesina */
  P9.acera = matConcrete(2400, 600, { seed: 77, slab: 120, c: [150, 146, 140] });
}
function torreFloor(n) { return P9.fac[(n * 7 + (n >> 2)) % 4]; }
function drawTorre(t, o = {}) {
  lightsBegin(); T0();
  const nt = clamp(o.night ?? 0), Z = TV.Z, X = TV.X;
  /* el cielo del atardecer a la noche (fijo en pantalla) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, cssc(mixc([60, 80, 140], [10, 12, 30], nt))); g.addColorStop(.6, cssc(mixc([220, 140, 130], [40, 30, 60], nt))); g.addColorStop(1, cssc(mixc([250, 190, 120], [70, 50, 70], nt))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (nt > .3) for (let i = 0; i < 60; i++) { const x = (hsh(i, 1) - .5) * SW, y = -500 + hsh(i, 2) * 600; ctx.fillStyle = `rgba(255,255,240,${(nt - .3) * (.4 + .6 * hsh(i, 3)) * (.7 + .3 * Math.sin(t * 2 + i))})`; ctx.fillRect(x, y, 1.6, 1.6); }
  /* las torres de Rejilla de los lados (más bajas, en z más lejos) */
  for (let k = -4; k <= 4; k++) { if (k === 0) continue; const z = Z + 2500 + Math.abs(k) * 600, x0 = k * 1500 + (k > 0 ? 400 : -1400), w = 900 + hsh(k, 4) * 500, top = -6000 - hsh(k, 5) * 16000;
    const a = PJ(x0, top, z), b = PJ(x0 + w, 0, z); if (b[0] < -SW / 2 || a[0] > SW / 2) continue; ctx.fillStyle = cssc(mixc([90, 92, 120], [24, 26, 40], nt)); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const s = PS(z), cw = 120 * s, ch = 350 * s; if (cw > 1.5) for (let y = a[1] + 30 * s; y < b[1] && y < 520; y += ch) { if (y < -520) continue; for (let x = a[0] + 20 * s; x < b[0] - cw * .6; x += cw) { const on = hsh(Math.floor(x * 3.1 + k * 7), Math.floor(y)) < .25 + nt * .3; ctx.fillStyle = on ? `rgba(255,214,150,${.4 + nt * .5})` : 'rgba(20,22,34,.35)'; ctx.fillRect(x, y, cw * .7, ch * .6); } } }
  /* la fachada: una franja por planta visible */
  const yv = Y => CAM.y + (Y - CAM.ty) / PS(Z), n0 = Math.max(0, Math.floor(-yv(520) / 350) - 1), n1 = Math.min(98, Math.ceil(-yv(-520) / 350) + 1);
  for (let n = n0; n <= n1; n++) { const T = torreFloor(n); vplane(T, [-X, Z], [X, Z], -350 * (n + 1), -350 * n); if (nt > .02) vplane(T.night, [-X, Z], [X, Z], -350 * (n + 1), -350 * n, { a: nt * clamp(o.lit ?? 1) }); }
  /* el núcleo de ascensores: una franja más oscura en el centro con la luz de la cabina que baja */
  { const a = PJ(-60, TV.TOP, Z - 2), b = PJ(60, 0, Z - 2); ctx.fillStyle = `rgba(30,32,44,${.35 + nt * .3})`; ctx.fillRect(a[0], Math.max(-520, a[1]), b[0] - a[0], Math.min(520, b[1]) - Math.max(-520, a[1]));
    if (o.lift != null) { const y = lerp(TV.TOP + 300, -300, clamp(o.lift)), p = PJ(0, y, Z - 3); ctx.fillStyle = 'rgb(255,236,180)'; ctx.fillRect(p[0] - 50 * PS(Z), p[1] - 120 * PS(Z), 100 * PS(Z), 240 * PS(Z)); LGT(p[0], p[1], 300 * PS(Z) + 30, '255,220,150', .7); } }
  /* la corona: remate escalonado, la pantalla gigante de la azotea y la antena con su luz */
  { const y0 = TV.TOP; box3({ x0: -X - 20, x1: X + 20, y0: y0 - 60, y1: y0, z0: Z - 30, z1: Z + 10 }, { front: mixc([80, 84, 96], [30, 32, 40], nt) });
    box3({ x0: -X * .7, x1: X * .7, y0: y0 - 360, y1: y0 - 60, z0: Z - 10, z1: Z + 30 }, { front: mixc([70, 74, 86], [26, 28, 36], nt) });
    const s0 = PJ(-560, y0 - 1100, Z - 40), s1 = PJ(560, y0 - 420, Z - 40); ctx.fillStyle = 'rgb(24,24,30)'; ctx.fillRect(s0[0] - 8 * PS(Z), s0[1] - 8 * PS(Z), s1[0] - s0[0] + 16 * PS(Z), s1[1] - s0[1] + 16 * PS(Z));
    if (s1[1] > -560 && s0[1] < 560) { ctx.save(); ctx.beginPath(); ctx.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]); ctx.clip(); ctx.translate(s0[0], s0[1]);
      if (o.screen) o.screen(ctx, s1[0] - s0[0], s1[1] - s0[1], t); else { ctx.fillStyle = 'rgb(20,30,60)'; ctx.fillRect(0, 0, s1[0] - s0[0], s1[1] - s0[1]); }
      ctx.restore(); T0(); LGT((s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2, (s1[0] - s0[0]) * .9, '255,190,90', .35); }
    for (const x of [-X * .8, 0, X * .8]) { const p = PJ(x, y0 - 360, Z), q = PJ(x, y0 - 360 - (x ? 300 : 1200), Z); ctx.strokeStyle = 'rgb(50,52,60)'; ctx.lineWidth = Math.max(1, 14 * PS(Z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      if ((t + x * .001) % 1.4 < .7) { ctx.fillStyle = 'rgb(255,60,50)'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, 20 * PS(Z)), 0, TAU); ctx.fill(); LGT(q[0], q[1], 200 * PS(Z) + 8, '255,60,50', .6); } }
    wallText('VÉRTIGO', 0, y0 - 230, Z - 12, 150, nt > .3 ? 'rgb(255,214,120)' : 'rgb(240,226,190)'); if (nt > .3) { const p = PJ(0, y0 - 230, Z); LGT(p[0], p[1], 900 * PS(Z), '255,200,120', .35 * nt); } }
  /* la calle: acera, marquesina con el nombre, la puerta giratoria */
  hplane(P9.acera, -2400, 2400, Z - 900, Z, 0);
  put(Z - 2, () => { box3({ x0: -320, x1: 320, y0: -380, y1: -330, z0: Z - 160, z1: Z }, { front: [40, 36, 40], bottom: [255, 220, 160] }); wallText('TORRE VÉRTIGO', 0, -355, Z - 161, 34, 'rgb(250,206,90)');
    const p = PJ(0, -170, Z - 4), s = PS(Z); ctx.fillStyle = 'rgba(255,226,170,.85)'; ctx.fillRect(p[0] - 110 * s, p[1] - 160 * s, 220 * s, 330 * s); LGT(p[0], p[1], 400 * s, '255,214,150', .6);
    ctx.strokeStyle = 'rgb(60,56,50)'; ctx.lineWidth = Math.max(1, 6 * s); const ph = Math.sin(t * 1.5) * 60 * s; ctx.beginPath(); ctx.moveTo(p[0] + ph, p[1] - 160 * s); ctx.lineTo(p[0] + ph, p[1] + 170 * s); ctx.moveTo(p[0] - 110 * s, p[1] - 160 * s); ctx.lineTo(p[0] - 110 * s, p[1] + 170 * s); ctx.moveTo(p[0] + 110 * s, p[1] - 160 * s); ctx.lineTo(p[0] + 110 * s, p[1] + 170 * s); ctx.stroke(); });
  for (const x of [-700, 700]) put(Z - 600, () => { const b = PJ(x, 0, Z - 600), q = PJ(x, -420, Z - 600), s = PS(Z - 600); ctx.strokeStyle = 'rgb(40,42,48)'; ctx.lineWidth = Math.max(1, 8 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(255,226,160)'; ctx.beginPath(); ctx.arc(q[0], q[1], 14 * s, 0, TAU); ctx.fill(); LGT(q[0], q[1], 260 * s, '255,214,150', .5 + nt * .3); });
  if (o.items) o.items(put, t);
  flush();
  if (nt > .02) tint('70,70,120', .25 * nt);
  lightsComp(0); lightsComp(1);
}
/* la cara de Botones en una pantalla (para la azotea, los indicadores del vestíbulo y la cabina): g en px, w × h */
function botonesPantalla(g, w, h, t, f = {}, o = {}) {
  g.fillStyle = o.bg || 'rgb(26,14,16)'; g.fillRect(0, 0, w, h);
  const c = elencoFace('botones', f), k = Math.min(w / c.width, h / c.height) * (o.k ?? .95); g.imageSmoothingEnabled = false;
  g.drawImage(c, (w - c.width * k) / 2, (h - c.height * k) / 2 + (o.dy ?? 0) * h, c.width * k, c.height * k);
  /* líneas de barrido y un brillo, como una pantalla de verdad */
  g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = (t * 30) % 4; y < h; y += 4) g.fillRect(0, y, w, 1.4); g.fillStyle = 'rgba(255,200,120,.06)'; g.fillRect(0, 0, w, h);
}
