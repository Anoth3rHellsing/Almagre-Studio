/* =====================================================================
   PLANTA 99 · LA SALA DE MÁQUINAS (arriba del todo, al atardecer)
   Planta en cm: suelo de chapa estriada (y = 0) de z 300 a 1200; pared del fondo en z 1200 (x ±520) con tres ventanales altos
   que dan a Rejilla desde arriba; paredes de los lados en x ±520.
     · las poleas de tracción: x −290 y 250, eje en y −190, radio 95, sobre su bancada; los cables bajan por los huecos del suelo (z 760).
     · Monsieur Botones, gigante, en (20, 0, 1040) (escala ×2,3: unos 290 cm).
     · la trampilla del hueco: x −420…−250, z 480…620, con franjas amarillas y negras (hatch 0…1 = abierta).
     · las puertas correderas de la sala (slam 0…1 = cerradas en el centro, en z 760).
   drawMaquinas(t, o): hatch, slam, spin (vueltas de las poleas), bell (0…1: ondas de la alarma desde Botones), sun (0…1 atardecer → noche),
   power (0…1: luces de la sala), items(put).
   ===================================================================== */
const SM = { Z: 1200, X: 520, Z0: 300, POL: [[-290, 760], [250, 760]], PR: 95, PY: -190, BOT: { x: 20, z: 1040, k: 2.3 }, HATCH: { x0: -420, x1: -250, z0: 480, z1: 620 } };
function maquinasPaint() {
  const r = mulberry32(5);
  /* lo que se ve por los ventanales: el cielo del atardecer y Rejilla desde arriba */
  P9.vista = (() => { const w = 1400, h = 900, T = tex(w, h, .8), g = T.g, sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, 'rgb(70,80,150)'); sky.addColorStop(.45, 'rgb(240,150,130)'); sky.addColorStop(.62, 'rgb(255,200,130)'); sky.addColorStop(1, 'rgb(120,90,110)'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,236,180,.95)'; g.beginPath(); g.arc(w * .62, h * .56, 46, 0, TAU); g.fill();
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,${190 + r() * 40},${170 + r() * 30},.35)`; g.beginPath(); g.ellipse(r() * w, 80 + r() * 300, 80 + r() * 160, 10 + r() * 14, 0, 0, TAU); g.fill(); }
    for (let k = 0; k < 40; k++) { const bw = 30 + r() * 70, bh = 60 + r() * 260, x = r() * w, y = h - bh; g.fillStyle = cssc(mixc([60, 56, 90], [110, 90, 120], r())); g.fillRect(x, y, bw, bh); g.fillStyle = 'rgb(255,220,150)'; for (let yy = y + 8; yy < h; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (r() < .25) g.fillRect(xx, yy, 4, 6); }
    return T; })();
  P9.smWall = (() => { const T = matConcrete(2 * SM.X, 700, { seed: 66, slab: 100, c: [120, 132, 128] }), g = T.g; g.globalCompositeOperation = 'destination-out'; for (const cx of [-330, 0, 330]) g.fillRect(SM.X + cx - 110, 90, 220, 470); g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgb(60,66,70)'; g.lineWidth = 10; for (const cx of [-330, 0, 330]) { g.strokeRect(SM.X + cx - 110, 90, 220, 470); g.lineWidth = 5; g.beginPath(); g.moveTo(SM.X + cx, 90); g.lineTo(SM.X + cx, 560); g.moveTo(SM.X + cx - 110, 320); g.lineTo(SM.X + cx + 110, 320); g.stroke(); g.lineWidth = 10; }
    g.fillStyle = 'rgba(240,200,40,.9)'; for (let x = 0; x < 2 * SM.X; x += 40) g.fillRect(x, 650, 20, 50); return T; })();
  /* la humedad que baja de cada ventanal, la mugre de aceite que sube del suelo y el polvo de arriba */
  texDesgaste(P9.smWall, { regueros: 14, regY: 560, regCol: [70, 76, 70], mugre: 60, mugreA: .4, mugreCol: [70, 64, 56], ao: [40, 0, 30, 30], aoA: .4, seed: 69 });
  P9.smSide = matConcrete(900, 700, { seed: 67, slab: 100, c: [112, 122, 120] }); texDesgaste(P9.smSide, { mugre: 70, mugreA: .4, mugreCol: [70, 64, 56], regueros: 6, ao: [40, 0, 0, 0], seed: 70 }); texShade(P9.smSide, '90,100,110', .4);
  P9.smFloor = (() => { const T = matSteel(1040, 900, { seed: 68, c: [120, 124, 130] }), g = T.g; g.fillStyle = 'rgba(60,62,68,.5)'; for (let y = 6; y < 900; y += 16) for (let x = (y / 16 % 2) * 8; x < 1040; x += 16) { g.save(); g.translate(x, y); g.rotate(y / 16 % 2 ? .6 : -.6); g.fillRect(-4, -1, 8, 2); g.restore(); }
    /* las chapas (junta y tornillos cada 120 cm), los charcos de aceite bajo las bancadas de las poleas (u = x + 520, v = 1200 − z) y el camino gastado y brillante */
    g.strokeStyle = 'rgba(30,30,36,.5)'; g.lineWidth = 1.4; for (let x = 0; x <= 1040; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 900); g.stroke(); } for (let y = 0; y <= 900; y += 150) { g.beginPath(); g.moveTo(0, y); g.lineTo(1040, y); g.stroke(); }
    for (const [x, y, rr] of [[230, 460, 60], [770, 460, 60], [400, 300, 34]]) { const rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(30,26,22,.55)'); rg.addColorStop(.7, 'rgba(30,26,22,.3)'); rg.addColorStop(1, 'rgba(30,26,22,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); g.fillStyle = 'rgba(160,140,200,.1)'; g.fillRect(x - rr * .4, y - rr * .2, rr * .5, 2); }
    g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(230,236,240,.07)'; g.lineWidth = 110; g.beginPath(); g.moveTo(520, 900); g.lineTo(520, 180); g.stroke(); g.restore();
    texDesgaste(T, { ao: [50, 0, 40, 40], aoA: .45, seed: 71 }); return T; })();
}
/* una polea: disco con radios que giran, garganta con los cables y la bancada con el motor */
function polea(x, y, z, R, rot, t) { const c = PJ(x, y, z), s = PS(z), r = R * s;
  box3({ x0: x - 70, x1: x + 70, y0: y + R * .4, y1: 0, z0: z - 60, z1: z + 60 }, { front: [64, 90, 80], top: [90, 120, 110], left: [44, 66, 58], right: [44, 66, 58] });
  box3({ x0: x + 70, x1: x + 160, y0: -110, y1: 0, z0: z - 50, z1: z + 50 }, { front: [52, 74, 66], top: [80, 106, 96], right: [40, 56, 50] });
  ctx.fillStyle = 'rgb(54,56,62)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,150,156)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * .9, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(70,72,80)'; ctx.lineWidth = Math.max(1, 10 * s); for (let k = 0; k < 6; k++) { const a = rot + k * PI / 3; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * r * .86, c[1] + Math.sin(a) * r * .86); ctx.stroke(); }
  ctx.fillStyle = 'rgb(200,60,50)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * .16, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(36,36,40)'; ctx.lineWidth = Math.max(1, 3 * s); for (const dx of [-R, R]) { const a = PJ(x + dx, y, z), b = PJ(x + dx, 300, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
}
function drawMaquinas(t, o = {}) {
  lightsBegin(); T0(); const Z = SM.Z, X = SM.X, pw = clamp(o.power ?? 1), sun = clamp(o.sun ?? 0);
  fill('#1a1c20');
  /* la vista detrás de los ventanales (lejos) y la pared con los huecos */
  vplane(P9.vista, [-1400, Z + 1600], [1400, Z + 1600], -1700, 100);
  if (sun > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [60, 60, 120], sun)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  vplane(P9.smWall, [-X, Z], [X, Z], -700, 0);
  vplane(P9.smSide, [-X, SM.Z0], [-X, Z], -700, 0, { n: 18 }); vplane(P9.smSide, [X, Z], [X, SM.Z0], -700, 0, { n: 18 });
  hplane(P9.smFloor, -X, X, SM.Z0, Z, 0);
  { const P = poly3([[-X, -700, SM.Z0], [X, -700, SM.Z0], [X, -700, Z], [-X, -700, Z]]); if (P) { ctx.fillStyle = 'rgb(46,50,54)'; ctx.fill(P); } }
  rinconSombra([-X, Z], [X, Z], { h: 36, d: 44, a: .42 }); rinconSombra([-X, SM.Z0], [-X, Z], { h: 30, d: 34, a: .38 }); rinconSombra([X, Z], [X, SM.Z0], { h: 30, d: 34, a: .38 });
  /* los rayos del sol por los ventanales */
  for (const cx of [-330, 0, 330]) { const a = PJ(cx - 100, -560, Z), b = PJ(cx + 100, -560, Z), c = PJ(cx + 40 - 300, 0, 600), d = PJ(cx + 240 - 300, 0, 600); ctx.fillStyle = `rgba(255,200,140,${.08 * (1 - sun)})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.fill(); }
  /* la trampilla del hueco, con franjas de peligro; abierta, se ve el vacío */
  { const Hh = SM.HATCH, P = poly3([[Hh.x0, -.5, Hh.z1], [Hh.x1, -.5, Hh.z1], [Hh.x1, -.5, Hh.z0], [Hh.x0, -.5, Hh.z0]]);
    if (P) { ctx.fillStyle = 'rgb(240,200,40)'; ctx.fill(P); const Q = poly3([[Hh.x0 + 10, -.6, Hh.z1 - 10], [Hh.x1 - 10, -.6, Hh.z1 - 10], [Hh.x1 - 10, -.6, Hh.z0 + 10], [Hh.x0 + 10, -.6, Hh.z0 + 10]]); if (Q) { ctx.fillStyle = (o.hatch ?? 0) > .05 ? 'rgb(6,6,8)' : 'rgb(110,112,118)'; ctx.fill(Q); } }
    if ((o.hatch ?? 0) > .05) { const hz = lerp(Hh.z1 - 10, Hh.z0 + 10, 1); box3({ x0: Hh.x0 + 10, x1: Hh.x1 - 10, y0: -(o.hatch ?? 0) * 140, y1: 0, z0: Hh.z0 + 4, z1: Hh.z0 + 10 }, { front: [110, 112, 118] }); } }
  /* las poleas y sus cables */
  SM.POL.forEach(([x, z], i) => put(z - 60, () => { sombraContacto(x - 70, x + 160, z - 60, z + 60, { r: 20, a: .55 }); polea(x, SM.PY, z, SM.PR, (o.spin ?? 0) * TAU * (i ? -1 : 1), t); }));
  /* el polvo que brilla en los rayos del sol (se apaga con la noche) */
  if (sun < .95) for (const cx of [-330, 0, 330]) for (let i = 0; i < 14; i++) { const h = k => hsh(i + cx, k), u = (h(1) + t * .012 * (h(2) - .3) + 1) % 1, v = h(3), x = lerp(cx - 100 + v * 200, cx - 260 + v * 200, u), y = lerp(-560, 0, u) + Math.sin(t * .5 + i) * 8, zz = lerp(Z, 600, u); if (zz - CAM.z < 20) continue;
    const p = PJ(x, y, zz), q = PS(zz); ctx.fillStyle = `rgba(255,226,180,${.55 * (1 - sun) * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.fillRect(p[0], p[1], 1.8 * q, 1.8 * q); }
  /* las puertas correderas de la sala que se cierran de golpe */
  if ((o.slam ?? 0) > .01) put(760, () => { const u = clamp(o.slam), xa = lerp(-X, -2, u), xb = lerp(X, 2, u); box3({ x0: -X, x1: xa, y0: -400, y1: 0, z0: 750, z1: 770 }, { front: P9.cabSide, right: [90, 94, 100] }); box3({ x0: xb, x1: X, y0: -400, y1: 0, z0: 750, z1: 770 }, { front: P9.cabSide, left: [90, 94, 100] });
    for (const x of [xa, xb]) line3([x, -400, 749], [x, 0, 749], 6, 'rgb(250,200,40)'); });
  /* las lámparas de la sala */
  for (const x of [-300, 0, 300]) put(600, () => { const p = PJ(x, -620, 600), s = PS(600); line3([x, -700, 600], [x, -630, 600], 1.5, 'rgb(40,40,44)'); ctx.fillStyle = 'rgb(40,44,40)'; ctx.beginPath(); ctx.moveTo(p[0] - 30 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 30 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 10 * s, p[1] - 6 * s); ctx.lineTo(p[0] - 10 * s, p[1] - 6 * s); ctx.fill();
    if (pw > .02) { ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(p[0] - 8 * s, p[1] + 8 * s, 16 * s, 4 * s); LGT(p[0], p[1] + 30 * s, 400 * s, '255,230,180', .35 * pw); } });
  if (o.items) o.items(put, t);
  flush();
  if (sun > .01) tint('80,80,130', .35 * sun);
  if ((o.bell ?? 0) > .01) { const B = SM.BOT, c = PJ(B.x, -130 * B.k, B.z); for (let k = 0; k < 4; k++) { const u = ((t * 1.8 + k / 4) % 1); ctx.strokeStyle = `rgba(255,220,120,${(1 - u) * .8 * o.bell})`; ctx.lineWidth = Math.max(2, (1 - u) * 14); ctx.beginPath(); ctx.ellipse(c[0], c[1], 30 + u * 520, 20 + u * 360, 0, 0, TAU); ctx.stroke(); } }
  lightsComp(0); lightsComp(1);
}
