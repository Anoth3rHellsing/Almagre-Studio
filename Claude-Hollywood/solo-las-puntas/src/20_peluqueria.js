/* =====================================================================
   SOLO LAS PUNTAS · LA PELUQUERÍA NACK (la guarida, en Araucanía 1271, Cerro Navia, Santiago de Chile)
   Planta en cm (la cámara entra desde la sala y mira hacia +z): suelo de damero de z 150 a 1000, paredes en x ±600, techo en y −420.
     · el ventanal sobre Santiago y la cordillera en la pared del fondo: x −560…100, y −380…−70 (tres hojas; las dos de la izquierda se abren)
     · la pantalla con el mapa en el fondo, a la derecha: x 180…540, y −360…−150
     · el tocador con espejo de bombillas en la pared izquierda (z 330…780); el lavacabezas en (−470, z 880)
     · la puerta con campanilla en la pared derecha (z 280…440); el poste de barbero junto al ventanal (x 150, z 975)
     · la silla-trampa en (−120, z 640) y la Gran Permanente en (420, z 700)
   drawPelu(t, o): o.luz ('noche' | 'dia' | 'tarde'), o.open (0…1 ventanal abierto), o.door (0…1), o.screen (función del mapa: (g, w, h, t)),
   o.peina (0…1: el viento de la máquina raya el cielo hacia la costa), o.niebla (0…1: la neblina sobre la ciudad y entrando), o.dark, o.items(put), o.fx(t)
   ===================================================================== */
const NPL = { X: 600, Z0: 150, ZB: 1000, CE: -420, WIN: { x0: -560, x1: 100, y0: -380, y1: -70 }, SCR: { x0: 180, x1: 540, y0: -360, y1: -150 }, DOOR: { z0: 280, z1: 440, h: 240 },
  CHAIR: { x: -120, z: 640 }, SINK: { x: -470, z: 880 }, MACH: { x: 520, z: 520 }, POLE: { x: 150, z: 975 }, MIRROR: { z0: 330, z1: 780 } };
/* Santiago desde Cerro Navia, mirando al oriente: la ciudad baja, la torre de cristal, el cerro con la virgen y la cordillera nevada
   (de día, al atardecer con el arrebol rosa en la nieve, y de noche con las luces). Se pinta una vez por luz. hz = la línea de la ciudad */
function npVista(luz) {
  const T = tex(1600, 700, 1), g = T.g, r = mulberry32(luz === 'noche' ? 11 : luz === 'tarde' ? 12 : 13), hz = 330, N = luz === 'noche', A = luz === 'tarde';
  { const gr = g.createLinearGradient(0, 0, 0, hz); for (const [k, c] of N ? [[0, '#0b1230'], [1, '#2a2f58']] : A ? [[0, '#5a4c8a'], [.6, '#e89a8a'], [1, '#ffd2a0']] : [[0, '#5fa6de'], [1, '#d8ecf4']]) gr.addColorStop(k, c); g.fillStyle = gr; g.fillRect(0, 0, 1600, hz); }
  if (N) { for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(255,255,240,${.3 + r() * .6})`; g.fillRect(r() * 1600, r() * hz * .5, 2, 2); } g.fillStyle = 'rgb(244,240,220)'; g.beginPath(); g.arc(1320, 70, 30, 0, TAU); g.fill(); }
  /* la cordillera: dos cadenas, la de atrás más alta y nevada */
  for (const [base, amp, col, snow, sd] of [[250, 170, N ? '#2a2f4a' : A ? '#a07a9a' : '#8a93a8', N ? 'rgba(200,210,240,.55)' : A ? 'rgba(255,200,214,.95)' : 'rgba(250,252,255,.95)', 1], [300, 110, N ? '#22263c' : A ? '#7a5a7c' : '#6f7a8e', null, 2]]) {
    const yAt = x => base - amp * (.55 + .45 * Math.abs(Math.sin(x * .0042 + sd))) - 28 * Math.sin(x * .021 + sd * 3) - 12 * Math.sin(x * .07 + sd);
    g.fillStyle = col; g.beginPath(); g.moveTo(0, hz); for (let x = 0; x <= 1600; x += 8) g.lineTo(x, yAt(x)); g.lineTo(1600, hz); g.fill();
    if (snow) { g.fillStyle = snow; g.beginPath(); g.moveTo(0, yAt(0)); for (let x = 0; x <= 1600; x += 8) g.lineTo(x, yAt(x)); for (let x = 1600; x >= 0; x -= 8) g.lineTo(x, yAt(x) + 22 + 16 * Math.sin(x * .05) + 10 * Math.sin(x * .17)); g.fill(); } }
  /* el cerro con la virgen blanca, la torre de cristal y la ciudad */
  g.fillStyle = N ? '#1c1f30' : A ? '#6a5466' : '#7c8a70'; g.beginPath(); g.moveTo(200, hz); g.quadraticCurveTo(330, hz - 120, 470, hz); g.fill(); g.fillStyle = N ? 'rgba(240,240,255,.9)' : '#f6f4f0'; g.fillRect(328, hz - 128, 5, 14); g.fillRect(325, hz - 124, 11, 3);
  { const x = 1080; g.fillStyle = N ? '#1a2238' : A ? '#8a8ab0' : '#6f8fb0'; g.beginPath(); g.moveTo(x, hz); g.lineTo(x, hz - 200); g.lineTo(x + 14, hz - 236); g.lineTo(x + 28, hz - 200); g.lineTo(x + 28, hz); g.fill();
    g.fillStyle = N ? 'rgba(255,220,150,.5)' : 'rgba(255,255,255,.35)'; for (let y = hz - 196; y < hz; y += 8) g.fillRect(x + 3, y, 22, 2); }
  for (let i = 0; i < 90; i++) { const x = r() * 1600, w = 14 + r() * 40, h = 10 + r() * (r() < .1 ? 90 : 34); g.fillStyle = N ? '#14182a' : A ? `rgb(${150 + r() * 40 | 0},${120 + r() * 30 | 0},${130 + r() * 30 | 0})` : `rgb(${170 + r() * 50 | 0},${170 + r() * 40 | 0},${160 + r() * 40 | 0})`; g.fillRect(x, hz - h, w, h);
    if (N) for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},130,${r() * .9})`; g.fillRect(x + r() * w, hz - r() * h, 2, 2); } }
  /* abajo, los techos de la comuna (lo que se ve desde la ventana) */
  { const gr = g.createLinearGradient(0, hz, 0, 700); gr.addColorStop(0, N ? '#121626' : A ? '#9a7a7a' : '#a8a296'); gr.addColorStop(1, N ? '#080a14' : A ? '#5a4448' : '#6a645a'); g.fillStyle = gr; g.fillRect(0, hz, 1600, 370);
    const C = [[214, 120, 100], [200, 190, 160], [150, 170, 190], [220, 200, 130], [190, 150, 170], [170, 190, 150]];
    for (let i = 0; i < 520; i++) { const y = hz + 4 + Math.pow(r(), 1.3) * 360, sc = .4 + (y - hz) / 360, x = r() * 1600, c = C[Math.floor(r() * C.length)];
      if (N) { if (r() < .4) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},120,${.4 + r() * .6})`; g.fillRect(x, y, 2 * sc + 1, 2 * sc + 1); } } else { g.fillStyle = `rgb(${c.map(v => v * (A ? .8 : .95) | 0)})`; g.fillRect(x, y, 16 * sc, 6 * sc); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, y + 6 * sc, 16 * sc, 2 * sc); } } }
  T.hz = hz / 700; return T;
}
function peluPaint() {
  NPX.vista = { noche: npVista('noche'), dia: npVista('dia'), tarde: npVista('tarde') };
  NPX.muro = matPlaster(1200, 420, { seed: 801, c: [170, 222, 204], cracks: 0 }); NPX.muroS = matPlaster(850, 420, { seed: 802, c: [156, 208, 192], cracks: 0 });
  for (const T of [NPX.muro, NPX.muroS]) { const g = T.g; g.fillStyle = 'rgba(255,190,210,.95)'; g.fillRect(0, T.h * .74, T.w, T.h * .26); g.fillStyle = 'rgba(255,255,255,.6)'; for (let x = 0; x < T.w; x += 30) g.fillRect(x, T.h * .74, 1.5, T.h * .26); for (let y = T.h * .74; y < T.h; y += 30) g.fillRect(0, y, T.w, 1.5); g.fillStyle = 'rgb(230,170,70)'; g.fillRect(0, T.h * .735, T.w, 6); texShade(T, '120,150,140', .18); }
  /* el suelo: la cerámica blanca con su brillo, el desgaste del paso (de la puerta a la silla), roces de las patas, pelos barridos a medias
     y la mugre en el rincón. Las baldosas negras del damero y las juntas van en vivo, en polígonos (npDamero): con la cámara rasante, los
     bordes de un damero pintado en la textura salían en dientes */
  NPX.suelo = (() => { const T = tex(1200, 850, 1), g = T.g, r = mulberry32(805); g.fillStyle = 'rgb(240,236,226)'; g.fillRect(0, 0, 1200, 850);
    for (let i = 0; i < 300; i++) { const x = r() * 1200, y = r() * 850, rr = 10 + r() * 40; g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '214,206,194'},${.25 + r() * .3})`; g.beginPath(); g.ellipse(x, y, rr, rr * .5, r() * 3, 0, TAU); g.fill(); }
    for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${r() < .6 ? '120,110,100' : '255,255,255'},${r() * .18})`; g.fillRect(r() * 1200, r() * 850, 1, 1); }
    { g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(150,136,120,.06)'; for (let k = 0; k < 5; k++) { g.lineWidth = 120 - k * 20; g.beginPath(); g.moveTo(1200, 850 - 360); g.quadraticCurveTo(820, 850 - 420, 480, 850 - 490); g.stroke(); } g.restore(); }   // el paso de la puerta a la silla
    for (let i = 0; i < 60; i++) { const x = 380 + r() * 200, y = 300 + r() * 120, L = 4 + r() * 16, a = r() * TAU; g.strokeStyle = `rgba(90,80,76,${.15 + r() * .2})`; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }   // roces bajo la silla
    for (let i = 0; i < 120; i++) { const x = r() * 1200, y = 650 + r() * 200, a = r() * TAU, L = 3 + r() * 6; g.strokeStyle = `rgba(${r() < .5 ? '60,44,36' : '200,180,150'},.45)`; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L, y - 2, x + Math.cos(a + 1) * L, y + Math.sin(a) * L); g.stroke(); }   // pelos
    texDesgaste(T, { seed: 806, ao: [40, 0, 40, 40], aoA: .35, manchas: 8, manchaR: 60, manchaCol: [150, 140, 120] }); return T; })();
  for (const [T, sd] of [[NPX.muro, 807], [NPX.muroS, 808]]) texDesgaste(T, { seed: sd, ao: [30, 0, 0, 0], aoA: .3, rozaduras: { y: T.h * .78, h: 40, n: 50 }, manchas: 6, manchaR: 40 });
  NPX.techo = matPlaster(1200, 850, { seed: 803, c: [246, 236, 226], cracks: 0 });
  NPX.puerta = matWood(160, 240, { seed: 804, c: [150, 96, 60] });
}
/* las letras de neón en la pared (en el plano z) */
function npNeon(s, x, y, z, size, col, k = 1) { const p = PJ(x, y, z), sz = size * PS(z); ctx.save(); ctx.font = `${sz}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = `rgba(${col},${.9 * k})`; ctx.shadowBlur = sz * .5;
  ctx.fillStyle = `rgba(${col},${.25 + .75 * k})`; ctx.fillText(s, p[0], p[1]); ctx.shadowBlur = 0; ctx.fillStyle = `rgba(255,255,255,${.6 * k})`; ctx.fillText(s, p[0], p[1]); ctx.restore(); if (k > .1) LGT(p[0], p[1], sz * 3, col, .35 * k); }
/* el brillo de un cristal o un espejo, barato: un solo relleno con el degradado del cielo y la banda de luz (reflejoVidrio recorta y rellena dos veces) */
function npReflejo(pts, sky, A = 1) { const P = poly3(pts); if (!P) return; const a = PJ(...pts[0]), b = PJ(...pts[2]), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
  g.addColorStop(0, cssc(sky, A * .3)); g.addColorStop(.3, cssc(sky, A * .12)); g.addColorStop(.36, `rgba(255,255,255,${A * .26})`); g.addColorStop(.42, cssc(sky, A * .1)); g.addColorStop(1, cssc(shc(sky, -.3), A * .1)); ctx.fillStyle = g; ctx.fill(P); }
/* el damero del suelo de la peluquería: las baldosas negras (50 cm) y las juntas, en polígonos sobre la cerámica blanca */
function npDamero(X, Z0, ZB, luz) { const P = new Path2D(), J = new Path2D(), zn = CAM.z + 12;
  for (let i = 0; i < 24; i++) for (let j = 0; j < 17; j++) { if (!((i + j) % 2)) continue; const xa = -X + i * 50, za = ZB - (j + 1) * 50, zb = ZB - j * 50; if (zb < zn) continue; const q = poly3([[xa, -.2, zb], [xa + 50, -.2, zb], [xa + 50, -.2, za], [xa, -.2, za]]); if (q) P.addPath(q); }
  ctx.fillStyle = 'rgba(26,24,30,.9)'; ctx.fill(P);
  const z0 = Math.max(Z0, zn); for (let i = 1; i < 24; i++) { const a = PJ(-X + i * 50, -.3, z0), b = PJ(-X + i * 50, -.3, ZB); J.moveTo(a[0], a[1]); J.lineTo(b[0], b[1]); }
  for (let j = 0; j < 17; j++) { const z = ZB - j * 50; if (z < zn) break; const a = PJ(-X, -.3, z), b = PJ(X, -.3, z); J.moveTo(a[0], a[1]); J.lineTo(b[0], b[1]); }
  ctx.strokeStyle = 'rgba(120,116,120,.35)'; ctx.lineWidth = Math.max(.6 / U, .9 * PS(600)); ctx.stroke(J); }
function drawPelu(t, o = {}) {
  lightsBegin(); T0(); const X = NPL.X, ZB = NPL.ZB, CE = NPL.CE, Wn = NPL.WIN, luz = o.luz || 'dia', open = clamp(o.open ?? 0), niebla = clamp(o.niebla ?? 0), zc = Math.max(NPL.Z0, CAM.z + 20), us = (zc - NPL.Z0) / (ZB - NPL.Z0);
  fill('#151215');
  /* Santiago por el ventanal (con un poco de paralaje), el viento de la máquina y la neblina que avanza */
  { const a = toPx(PJ(Wn.x0, Wn.y0, ZB)), b = toPx(PJ(Wn.x1, Wn.y1, ZB)), T = NPX.vista[luz], w = b[0] - a[0], h = b[1] - a[1];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip();
    const sw = Math.max(w, h * T.w / T.h) * 1.25, sh = sw * T.h / T.w, ox = a[0] + w / 2 - sw / 2 - CAM.x * .08 * U, oy = a[1] + h * .55 - sh * T.hz; ctx.drawImage(T.c, ox, oy, sw, sh);
    if ((o.peina ?? 0) > .01) for (let i = 0; i < 22; i++) { const y = a[1] + h * (.08 + i * .04), sp = 1.6 + hsh(i, 2), x = a[0] + w * (1.2 - ((t * sp * .4 + hsh(i, 1)) % 1) * 1.6), L = w * (.12 + hsh(i, 3) * .2); ctx.fillStyle = `rgba(255,255,255,${.4 * o.peina})`; ctx.fillRect(x, y, L, Math.max(1, 1.6 * U)); ctx.fillRect(x + L * 1.2, y, L * .3, Math.max(1, 1.6 * U)); }
    if (niebla > .01) { const yh = oy + sh * T.hz; for (let i = 0; i < 9; i++) { const ph = clamp(niebla * 1.4 - i * .05), x = a[0] + w * (1.1 - ph * 1.3) + Math.sin(t * .5 + i) * 20 * U, y = yh - 30 * U + i * 14 * U, rr = (80 + i * 18) * U; const gr = ctx.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(236,240,246,${.55 * Math.min(1, niebla * 2)})`); gr.addColorStop(1, 'rgba(244,246,250,0)'); ctx.fillStyle = gr; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }
    ctx.restore(); T0(); }
  /* techo, suelo, paredes (el fondo con el hueco del ventanal) */
  hplane(NPX.techo, -X, X, NPL.Z0, ZB, CE); hplane(NPX.suelo, -X, X, NPL.Z0, ZB, 0); npDamero(X, NPL.Z0, ZB, luz);
  vplaneC(NPX.muroS, [-X, zc], [-X, ZB], CE, 0, { u0: us }); vplaneC(NPX.muroS, [X, ZB], [X, zc], CE, 0, { u1: 1 - us });
  wallHoles(NPX.muro, [-X, ZB], [X, ZB], CE, 0, [[Wn.x0 + X, Wn.x1 + X, Wn.y0, Wn.y1]]);
  holeReveal('z', ZB - 30, Wn.x0, Wn.x1, Wn.y0, Wn.y1, 30, [214, 206, 196]);
  /* el ventanal: marco blanco, tres hojas; las dos de la izquierda se abren hacia dentro (se estrechan y se oscurecen) */
  { const s = PS(ZB), xm = [Wn.x0, Wn.x0 + 220, Wn.x0 + 440, Wn.x1];
    for (let i = 0; i < 3; i++) { const x0 = xm[i], x1 = xm[i + 1], k = i < 2 ? open : 0, hinge = i === 0 ? x0 : x1, dz = (x1 - x0) * Math.sin(k * 1.3), xx = (x1 - x0) * Math.cos(k * 1.3), xa = i === 0 ? x0 : x1 - xx, xb = i === 0 ? x0 + xx : x1, za = i === 0 ? ZB - 28 : ZB - 28 - dz, zb = i === 0 ? ZB - 28 - dz : ZB - 28;
      const P = poly3([[xa, Wn.y0 + 6, za], [xb, Wn.y0 + 6, zb], [xb, Wn.y1 - 6, zb], [xa, Wn.y1 - 6, za]]); if (P) { ctx.fillStyle = `rgba(200,230,240,${.12 + .1 * k})`; ctx.fill(P); ctx.strokeStyle = 'rgb(248,246,240)'; ctx.lineWidth = Math.max(2, 8 * s); ctx.stroke(P); }
      if (k < .5) { const p = PJ(lerp(xa, xb, .25), Wn.y0 + 40, lerp(za, zb, .25)), q = PJ(lerp(xa, xb, .55), Wn.y0 + 160, lerp(za, zb, .55)); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
    /* la cerradura de Sinergia (solo con la Gran Permanente en marcha): lector de tarjetas con su piloto */
    if (o.lock) { const p = PJ(Wn.x0 + 260, -210, ZB - 34); ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(p[0] - 12 * s, p[1] - 18 * s, 24 * s, 36 * s); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(p[0] - 8 * s, p[1] - 4 * s, 16 * s, 3 * s);
      const col = o.lock === 'green' ? '120,255,140' : (Math.floor(t * 3) % 2 ? '255,60,60' : '120,20,20'); ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(p[0], p[1] - 11 * s, 3.5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1] - 11 * s, 40 * s, col, .6); }
    /* el pestillo (en el centro de las hojas que se abren) */
    { const p = PJ(Wn.x0 + 220, -220, ZB - 30); ctx.fillStyle = 'rgb(220,180,80)'; ctx.fillRect(p[0] - 5 * s, p[1] - 10 * s * (1 - open), 10 * s, 20 * s); }
    const sill = PJ(Wn.x0 - 30, Wn.y1, ZB - 50), sill2 = PJ(Wn.x1 + 30, Wn.y1 + 14, ZB - 50); ctx.fillStyle = 'rgb(246,240,232)'; ctx.fillRect(sill[0], sill[1], sill2[0] - sill[0], sill2[1] - sill[1]);
    const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); LGT((a[0] + b[0]) / 2, b[1], 800 * s, luz === 'noche' ? '120,140,230' : luz === 'tarde' ? '255,170,120' : '255,240,220', luz === 'noche' ? .15 : .3); }
  /* el pie de las paredes y el reflejo del ventanal en la cerámica */
  rinconSombra([-X, zc], [-X, ZB], { h: 30, d: 40, a: .3 }); rinconSombra([X, ZB], [X, zc], { h: 30, d: 40, a: .3 }); rinconSombra([-X, ZB], [X, ZB], { h: 30, d: 50, a: .3 });
  { const P = poly3([[Wn.x0, -.4, ZB - 2], [Wn.x1, -.4, ZB - 2], [Wn.x1 + 60, -.4, 520], [Wn.x0 - 60, -.4, 520]]); if (P) { const a = PJ(0, 0, ZB), b = PJ(0, 0, 520), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, luz === 'noche' ? 'rgba(150,170,255,.12)' : 'rgba(255,250,240,.22)'); gr.addColorStop(1, 'rgba(255,250,240,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
  /* el letrero de neón y la pantalla del mapa */
  npNeon('Nack', -230, -405 + 0, ZB - 4, 30, '255,120,180', luz === 'noche' ? 1 : .7);
  { const S = NPL.SCR, a = PJ(S.x0, S.y0, ZB - 6), b = PJ(S.x1, S.y1, ZB - 6), s = PS(ZB); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, b[0] - a[0] + 16 * s, b[1] - a[1] + 16 * s);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.translate(a[0], a[1]); if (o.screen) o.screen(ctx, b[0] - a[0], b[1] - a[1], t); else { ctx.fillStyle = 'rgb(30,20,34)'; ctx.fillRect(0, 0, b[0] - a[0], b[1] - a[1]); } ctx.restore(); T0();
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]), '255,160,190', .25); }
  /* el tocador de la izquierda: encimera, espejo con bombillas, frascos */
  put(NPL.MIRROR.z1 + 10, () => { const x = -X + 2, z0 = NPL.MIRROR.z0, z1 = NPL.MIRROR.z1; sombraContacto(-X, -X + 60, z0, z1, { r: 18, a: .35 });
    box3({ x0: -X, x1: -X + 60, y0: -96, y1: -84, z0, z1 }, { top: [240, 236, 228], front: [200, 196, 190] }); box3({ x0: -X, x1: -X + 54, y0: -84, y1: 0, z0: z0 + 10, z1: z1 - 10 }, { front: [236, 150, 180], top: [236, 150, 180] });
    const P = poly3([[x, -330, z0 + 20], [x, -330, z1 - 20], [x, -120, z1 - 20], [x, -120, z0 + 20]]); if (P) { ctx.fillStyle = 'rgb(176,206,214)'; ctx.fill(P); npReflejo([[x + .5, -330, z0 + 20], [x + .5, -330, z1 - 20], [x + .5, -120, z1 - 20], [x + .5, -120, z0 + 20]], [236, 226, 236], .8); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = 4; ctx.stroke(P); }
    for (let z = z0 + 30; z <= z1 - 30; z += 45) for (const y of [-340, -110]) { const p = PJ(x + 2, y, z), s = PS(z); ctx.fillStyle = 'rgb(255,246,214)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 50 * s, '255,230,170', .4); }
    for (let i = 0; i < 7; i++) { const z = z0 + 60 + i * 60, p = PJ(-X + 30, -96, z), s = PS(z), c = [[236, 90, 120], [90, 170, 220], [240, 200, 80], [120, 200, 140]][i % 4]; ctx.fillStyle = cssc(c); ctx.fillRect(p[0] - 5 * s, p[1] - (18 + (i % 3) * 8) * s, 10 * s, (18 + (i % 3) * 8) * s); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(p[0] - 3 * s, p[1] - 14 * s, 2 * s, 8 * s); } });
  /* el lavacabezas */
  put(NPL.SINK.z, () => { const { x, z } = NPL.SINK; sombraContacto(x - 60, x + 60, z - 40, z + 40, { r: 16, a: .4 }); box3({ x0: x - 60, x1: x + 60, y0: -80, y1: 0, z0: z - 40, z1: z + 40 }, { front: [80, 70, 90], top: [80, 70, 90] }); const c = PJ(x, -84, z), s = PS(z); ctx.fillStyle = 'rgb(246,244,240)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 54 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,210,220)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 2 * s, 40 * s, 9 * s, 0, 0, TAU); ctx.fill();
    const g1 = PJ(x + 30, -84, z + 30), g2 = PJ(x + 30, -130, z + 30), g3 = PJ(x + 10, -134, z + 30); ctx.strokeStyle = 'rgb(200,200,210)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(g1[0], g1[1]); ctx.lineTo(g2[0], g2[1]); ctx.lineTo(g3[0], g3[1]); ctx.stroke(); });
  /* la puerta de la derecha (se abre hacia dentro) con su campanilla */
  put(NPL.DOOR.z1 + 5, () => { const D = NPL.DOOR, u = clamp(o.door ?? 0), x = X - 2;
    const P = poly3([[x, -D.h, D.z0], [x, -D.h, D.z1], [x, 0, D.z1], [x, 0, D.z0]]); if (P) { ctx.fillStyle = luz === 'noche' ? 'rgb(30,30,50)' : 'rgb(250,240,214)'; ctx.fill(P); }
    const ang = u * 1.3, zz = D.z0 + (D.z1 - D.z0) * Math.cos(ang), xx = x - (D.z1 - D.z0) * Math.sin(ang); quad3T(NPX.puerta, [x, -D.h, D.z0], [xx, -D.h, zz], [xx, 0, zz], [x, 0, D.z0]);
    const b = PJ(x - 4, -D.h - 10, D.z0 + 20), s = PS(D.z0), sw = u > 0 && u < 1 ? Math.sin(t * 30) * .4 : 0; ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(sw); ctx.fillStyle = 'rgb(230,190,80)'; ctx.beginPath(); ctx.arc(0, 6 * s, 6 * s, PI, TAU); ctx.lineTo(7 * s, 9 * s); ctx.lineTo(-7 * s, 9 * s); ctx.fill(); ctx.restore(); });
  /* el poste de barbero junto al ventanal */
  put(NPL.POLE.z, () => npPoste(t, NPL.POLE.x, -40, NPL.POLE.z, 170));
  /* el ventilador del techo */
  put(560, () => { const c = PJ(0, CE + 40, 560), s = PS(560); npLine3([0, CE, 560], [0, CE + 36, 560], 3, 'rgb(180,170,160)'); for (let k = 0; k < 4; k++) { const a = t * 6 + k * PI / 2; ctx.fillStyle = 'rgb(120,90,70)'; ctx.beginPath(); ctx.ellipse(c[0] + Math.cos(a) * 60 * s, c[1] + Math.sin(a) * 8 * s, 60 * s, 6 * s, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(220,200,150)'; ctx.beginPath(); ctx.arc(c[0], c[1], 9 * s, 0, TAU); ctx.fill(); });
  /* las lámparas colgantes */
  for (const [x, z] of [[-300, 500], [100, 500], [-300, 800], [100, 800]]) put(z, () => { const s = PS(z), c = PJ(x, -300, z); npLine3([x, CE, z], [x, -310, z], 2, 'rgb(60,50,50)'); ctx.fillStyle = 'rgb(236,140,170)'; ctx.beginPath(); ctx.moveTo(c[0] - 24 * s, c[1] + 16 * s); ctx.lineTo(c[0] - 10 * s, c[1]); ctx.lineTo(c[0] + 10 * s, c[1]); ctx.lineTo(c[0] + 24 * s, c[1] + 16 * s); ctx.fill(); ctx.fillStyle = 'rgb(255,246,214)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 16 * s, 16 * s, 4 * s, 0, 0, TAU); ctx.fill(); LGT(c[0], c[1] + 30 * s, 300 * s, '255,226,180', luz === 'noche' ? .5 : .25); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (luz === 'noche') tint('40,46,90', .32);
  if ((o.dark ?? 0) > .01) tint('40,30,50', o.dark);
  lightsComp(0); lightsComp(1);
}
