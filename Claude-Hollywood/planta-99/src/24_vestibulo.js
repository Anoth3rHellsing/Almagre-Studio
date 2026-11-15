/* =====================================================================
   PLANTA 99 · EL VESTÍBULO DE LA TORRE VÉRTIGO (pensado en vertical: alto, de doble altura)
   Planta en cm: suelo de mármol de z 300 a 1000; pared del fondo en z 1000, de x −420 a 420.
     · tres ascensores en x −170, 0, 170 (puertas de 100 × 220, marco de latón); encima de cada uno, una pantalla de 110 × 70 en y −300.
     · entre las puertas, las botoneras de llamada (x ±85, y −115): ▲ y ▼.
     · la entreplanta en y −470 (baranda de latón) y, arriba, el rótulo TORRE VÉRTIGO y el reloj de plantas en y −760.
     · la lámpara de araña en (0, −640, 640).
   drawVestibulo(t, o): screens(i, g, w, h, t) pinta cada pantalla, doors(i) → 0…1 abiertas, call(i) → botón de llamada encendido,
   dark (0…1), items(put).
   ===================================================================== */
const VT = { Z: 1000, X: 420, Z0: 300, DOORS: [-170, 0, 170], DW: 100, DH: 220, SCR: { w: 110, h: 70, y: -300 } };
function vestibuloPaint() {
  /* la pared del fondo: losas de mármol de 105 × 200 casadas en libro (la veta se refleja de una a otra) con su junta, el zócalo de mármol negro
     de un metro con la franja de latón, y el polvo y la oclusión arriba y en las esquinas */
  P9.vMarble = matMarble(840, 1000, { seed: 21 });
  { const g = P9.vMarble.g, r = mulberry32(26);
    for (let y = 0; y < 900; y += 200) for (let x = 0; x < 840; x += 105) { const k = ((x / 105) + (y / 200)) % 2; g.fillStyle = k ? 'rgba(255,250,240,.07)' : 'rgba(120,100,80,.06)'; g.fillRect(x, y, 105, 200);
      for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(150,130,110,${.15 + r() * .15})`; g.lineWidth = .6 + r(); g.beginPath(); const y0 = y + r() * 200; g.moveTo(x + (k ? 105 : 0), y0); g.bezierCurveTo(x + 40, y0 + (r() - .5) * 80, x + 70, y0 + (r() - .5) * 80, x + (k ? 0 : 105), y0 + (r() - .5) * 60); g.stroke(); }
      g.fillStyle = 'rgba(90,76,64,.4)'; g.fillRect(x, y, 105, .9); g.fillRect(x, y, .9, 200); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + .9, y + .9, 104, .6); }
    const dg = g.createLinearGradient(0, 900, 0, 1000); dg.addColorStop(0, 'rgb(44,40,42)'); dg.addColorStop(1, 'rgb(28,26,28)'); g.fillStyle = dg; g.fillRect(0, 900, 840, 100);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(220,214,206,${.08 + r() * .14})`; g.lineWidth = .5 + r(); g.beginPath(); let x = r() * 840, y = 900 + r() * 100; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += 6 + r() * 10; y += (r() - .5) * 10; g.lineTo(x, clamp(y, 900, 1000)); } g.stroke(); }
    g.fillStyle = 'rgb(200,160,80)'; g.fillRect(0, 896, 840, 4); g.fillStyle = 'rgba(255,240,200,.6)'; g.fillRect(0, 896, 840, 1);
    texDesgaste(P9.vMarble, { ao: [60, 10, 30, 30], aoA: .35, polvo: 40, polvoA: .08, rozaduras: { y: 930, h: 50, n: 60 }, seed: 27 }); }
  texShade(P9.vMarble, '210,200,190', .25);
  /* el suelo: damero de mármol crema y verde oscuro con su junta, la alfombra roja con la cenefa de oro, el pelo gastado delante de los ascensores
     y las marcas de los carros de maletas (u = x + 420, v = 1000 − z) */
  P9.vFloor = (() => { const T = matMarble(840, 700, { seed: 23 }), g = T.g, r = mulberry32(24);
    for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) { if ((i + j) % 2) { g.fillStyle = 'rgba(40,70,60,.82)'; g.fillRect(i * 70, j * 70, 70, 70); for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(200,220,210,${.08 + r() * .12})`; g.lineWidth = .6; g.beginPath(); g.moveTo(i * 70 + r() * 70, j * 70); g.quadraticCurveTo(i * 70 + r() * 70, j * 70 + 35, i * 70 + r() * 70, j * 70 + 70); g.stroke(); } } }
    g.strokeStyle = 'rgba(60,50,40,.4)'; g.lineWidth = 1.4; for (let x = 0; x <= 840; x += 70) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 700); g.stroke(); } for (let y = 0; y <= 700; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(840, y); g.stroke(); }
    g.fillStyle = 'rgb(150,40,46)'; g.fillRect(320, 0, 200, 700); for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,20,24' : '220,120,120'},${r() * .14})`; g.fillRect(320 + r() * 200, r() * 700, .8, 2.2); }
    g.fillStyle = 'rgb(220,180,90)'; g.fillRect(320, 0, 8, 700); g.fillRect(512, 0, 8, 700); g.fillStyle = 'rgba(240,200,90,.55)'; g.fillRect(334, 0, 2.4, 700); g.fillRect(504, 0, 2.4, 700);
    const wg = g.createLinearGradient(0, 0, 0, 260); wg.addColorStop(0, 'rgba(236,200,190,.0)'); wg.addColorStop(.3, 'rgba(236,200,190,.16)'); wg.addColorStop(1, 'rgba(236,200,190,0)'); g.fillStyle = wg; g.fillRect(336, 0, 168, 260);
    for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(40,30,30,.12)'; g.lineWidth = 1.4; const x = 120 + r() * 600; g.beginPath(); g.moveTo(x, 700); g.bezierCurveTo(x + (r() - .5) * 80, 450, x + (r() - .5) * 120, 250, x + (r() - .5) * 60, 40); g.stroke(); }
    texDesgaste(T, { ao: [40, 0, 30, 30], aoA: .45, seed: 28 }); return T; })();   // la alfombra roja hasta los ascensores
  P9.vDoor = matSteel(50, 220, { seed: 31, c: [200, 170, 110], vert: true, bands: [[.3, .1, .5]] });
  { const g = P9.vDoor.g; g.fillStyle = 'rgba(120,90,40,.45)'; g.fillRect(0, 196, 50, 24); g.fillStyle = 'rgba(255,240,200,.35)'; g.fillRect(0, 196, 50, 1); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(120,96,60,.12)'; g.beginPath(); g.ellipse(36 + k % 3 * 3, 100 + k * 4, 2, 3, 0, 0, TAU); g.fill(); } }   // la placa de patadas y las huellas de dedos
  P9.vSide = matMarble(700, 1000, { seed: 25 }); texShade(P9.vSide, '170,160,150', .4); texDesgaste(P9.vSide, { ao: [60, 0, 20, 20], aoA: .35, mugre: 80, mugreA: .3, seed: 29 });
  /* el directorio de la torre (pared izquierda): planta por planta, en letras de latón sobre fieltro negro */
  P9.vDir = (() => { const T = tex(150, 140, 4), g = T.g; g.fillStyle = 'rgb(176,138,64)'; g.fillRect(0, 0, 150, 140); g.fillStyle = 'rgb(28,26,30)'; g.fillRect(5, 5, 140, 130);
    g.fillStyle = 'rgb(230,196,110)'; g.font = '700 11px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('TORRE VÉRTIGO · DIRECTORIO', 75, 20);
    g.font = '700 6.4px "Space Mono", monospace'; g.textAlign = 'left'; [['0', 'VESTÍBULO · RECEPCIÓN'], ['1–33', 'HOTEL'], ['34–40', 'INSTALACIONES'], ['41–65', 'PISCINA · SPA'], ['66–98', 'OFICINAS · EXPRÉS'], ['99', 'SALA DE MÁQUINAS'], ['', 'PROHIBIDO EL PASO']].forEach(([a, b], i) => { g.fillStyle = 'rgb(220,214,200)'; g.fillText(a, 12, 38 + i * 14); g.fillText(b, 54, 38 + i * 14); });
    texDesgaste(T, { ao: [4, 4, 4, 4], aoA: .4, seed: 30 }); return T; })();
}
function drawVestibulo(t, o = {}) {
  lightsBegin(); T0(); const Z = VT.Z, X = VT.X, dark = clamp(o.dark ?? 0);
  fill('#1a1614');
  vplane(P9.vMarble, [-X, Z], [X, Z], -1000, 0);
  vplane(P9.vSide, [-X, VT.Z0], [-X, Z], -1000, 0, { n: 20 }); vplane(P9.vSide, [X, Z], [X, VT.Z0], -1000, 0, { n: 20 });
  hplane(P9.vFloor, -X, X, VT.Z0, Z, 0);
  /* el techo artesonado */
  { const P = poly3([[-X, -1000, VT.Z0], [X, -1000, VT.Z0], [X, -1000, Z], [-X, -1000, Z]]); if (P) { ctx.fillStyle = 'rgb(60,44,36)'; ctx.fill(P); } }
  /* la sombra de la entreplanta en el mármol, los rincones, el directorio de la pared izquierda */
  { const P = poly3([[-X, -456, Z - 1], [X, -456, Z - 1], [X, -370, Z - 1], [-X, -370, Z - 1]]); if (P) { const a = PJ(0, -456, Z), b = PJ(0, -370, Z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(40,26,20,.45)'); g.addColorStop(1, 'rgba(40,26,20,0)'); ctx.fillStyle = g; ctx.fill(P); } }
  rinconSombra([-X, Z], [X, Z], { h: 30, d: 40, a: .4 });   /* la de los lados va horneada en el suelo y en el mármol de las paredes */
  if (P9.vDir) vplane(P9.vDir, [-X + 1, 700], [-X + 1, 860], -270, -130);
  /* los ascensores: marco de latón, puertas, pantalla encima y botonera al lado */
  VT.DOORS.forEach((x, i) => {
    const u = o.doors ? o.doors(i) : 0, x0 = x - VT.DW / 2, x1 = x + VT.DW / 2, h = VT.DW / 2 * u;
    /* el reflejo del latón en el suelo pulido, delante de cada puerta */
    { const P = poly3([[x0 - 10, -.3, Z - 9], [x1 + 10, -.3, Z - 9], [x1 + 10, -.3, Z - 150], [x0 - 10, -.3, Z - 150]]); if (P) { const a = PJ(x, 0, Z - 9), b = PJ(x, 0, Z - 150), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(230,190,110,${.32 * (1 - dark)})`); g.addColorStop(1, 'rgba(230,190,110,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
    box3({ x0: x0 - 14, x1: x1 + 14, y0: -VT.DH - 16, y1: 0, z0: Z - 8, z1: Z }, { front: [170, 130, 60], left: [120, 88, 40], right: [120, 88, 40], top: [210, 170, 90] });
    box3({ x0: x0 - 4, x1: x1 + 4, y0: -VT.DH - 6, y1: -VT.DH, z0: Z - 10, z1: Z - 8 }, { front: [214, 176, 96], bottom: [110, 80, 36] });
    if (u > .02) { const P = poly3([[x0, -VT.DH, Z - 9], [x1, -VT.DH, Z - 9], [x1, 0, Z - 9], [x0, 0, Z - 9]]); if (P) { ctx.fillStyle = 'rgb(14,14,18)'; ctx.fill(P); } }
    vplane(P9.vDoor, [x0 - h, Z - 9], [x - h, Z - 9], -VT.DH, 0); vplane(P9.vDoor, [x + h, Z - 9], [x1 + h, Z - 9], -VT.DH, 0);
    /* el latón pulido refleja la sala: la banda de brillo y la araña encendida */
    /* (un degradado por hoja, sin recorte: seis reflejoVidrio costaban más que el resto del vestíbulo) */
    for (const [a, b] of [[x0 - h, x - h], [x + h, x1 + h]]) { const P = poly3([[a, -VT.DH, Z - 9.5], [b, -VT.DH, Z - 9.5], [b, 0, Z - 9.5], [a, 0, Z - 9.5]]); if (!P) continue; const p0 = PJ(a, -VT.DH, Z), p1 = PJ(b, 0, Z), u0 = .22 + i * .06, A = 1 - dark, g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
      g.addColorStop(0, `rgba(255,236,190,${.16 * A})`); g.addColorStop(u0, `rgba(255,236,190,${.04 * A})`); g.addColorStop(u0 + .05, `rgba(255,255,240,${.26 * A})`); g.addColorStop(u0 + .1, `rgba(255,236,190,${.03 * A})`); g.addColorStop(1, `rgba(120,80,30,${.12 * A})`); ctx.fillStyle = g; ctx.fill(P); }
    if (u < .98) { const a = PJ(x, -VT.DH, Z - 9.6), b = PJ(x, 0, Z - 9.6); ctx.fillStyle = 'rgba(60,40,10,.6)'; ctx.fillRect(a[0] - .6, a[1], 1.2, b[1] - a[1]); }
    /* la pantalla */
    const s0 = PJ(x - VT.SCR.w / 2, VT.SCR.y - VT.SCR.h / 2, Z - 10), s1 = PJ(x + VT.SCR.w / 2, VT.SCR.y + VT.SCR.h / 2, Z - 10);
    ctx.fillStyle = 'rgb(120,92,40)'; ctx.fillRect(s0[0] - 6 * PS(Z), s0[1] - 6 * PS(Z), s1[0] - s0[0] + 12 * PS(Z), s1[1] - s0[1] + 12 * PS(Z));
    ctx.save(); ctx.beginPath(); ctx.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]); ctx.clip(); ctx.translate(s0[0], s0[1]);
    if (o.screens) o.screens(i, ctx, s1[0] - s0[0], s1[1] - s0[1], t); else { ctx.fillStyle = 'rgb(20,8,8)'; ctx.fillRect(0, 0, s1[0] - s0[0], s1[1] - s0[1]); ctx.fillStyle = 'rgb(255,70,50)'; ctx.font = `700 ${(s1[1] - s0[1]) * .7}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('--', (s1[0] - s0[0]) / 2, (s1[1] - s0[1]) / 2); }
    ctx.restore(); T0(); LGT((s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2, (s1[0] - s0[0]) * 1.2, '255,150,80', .3);
    /* la botonera de llamada */
    if (i < 2) { const bx = x + 85, p = PJ(bx, -115, Z - 9), s = PS(Z); ctx.fillStyle = 'rgb(176,138,64)'; ctx.fillRect(p[0] - 9 * s, p[1] - 18 * s, 18 * s, 36 * s);
      const on = o.call ? o.call(i) : 0; for (const [dy, c] of [[-8, on & 1], [8, on & 2]]) { ctx.fillStyle = c ? 'rgb(255,200,80)' : 'rgb(240,232,210)'; ctx.beginPath(); ctx.arc(p[0], p[1] + dy * s, 4.5 * s, 0, TAU); ctx.fill(); if (c) LGT(p[0], p[1] + dy * s, 20 * s, '255,190,70', .6); } }
  });
  /* la entreplanta con su baranda y el rótulo de arriba */
  put(Z - 140, () => { box3({ x0: -X, x1: X, y0: -480, y1: -456, z0: Z - 160, z1: Z }, { front: [120, 90, 60], bottom: [90, 70, 50] });
    for (let x = -X + 10; x <= X - 10; x += 22) line3([x, -480, Z - 158], [x, -560, Z - 158], 2, 'rgb(200,160,70)'); line3([-X, -560, Z - 158], [X, -560, Z - 158], 5, 'rgb(220,180,80)'); });
  wallText('TORRE VÉRTIGO', 0, -760, Z - 2, 90, 'rgb(220,180,90)'); wallText('ASCENSORES · 1 — 99', 0, -680, Z - 2, 26, 'rgb(200,160,80)', 'Space Mono');
  /* el reloj de plantas: una media luna con la aguja (de 0 a 99) */
  { const c = PJ(0, -860, Z - 2), s = PS(Z), r = 60 * s, n = o.dial ?? 0; ctx.fillStyle = 'rgb(160,120,56)'; ctx.beginPath(); ctx.arc(c[0], c[1], r + 6 * s, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,240,214)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, PI, TAU); ctx.fill();
    const a = PI + clamp(n / 99) * PI; ctx.strokeStyle = 'rgb(40,30,24)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * r * .9, c[1] + Math.sin(a) * r * .9); ctx.stroke(); }
  /* la lámpara de araña */
  put(640, () => { const c = PJ(0, -660, 640), s = PS(640), sw = Math.sin(t * .8) * 3 * s; line3([0, -1000, 640], [0, -720, 640], 2, 'rgb(150,120,60)');
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + t * .1, x = c[0] + Math.cos(a) * 60 * s + sw, y = c[1] + Math.sin(a) * 14 * s; ctx.fillStyle = 'rgb(255,240,200)'; ctx.beginPath(); ctx.arc(x, y, 4 * s, 0, TAU); ctx.fill(); LGT(x, y, 60 * s, '255,226,170', .5); }
    ctx.fillStyle = 'rgba(255,236,200,.6)'; for (let k = 0; k < 14; k++) ctx.fillRect(c[0] - 60 * s + k * 9 * s + sw, c[1] + 8 * s, 2 * s, (10 + (k % 3) * 8) * s); LGT(c[0], c[1], 500 * s, '255,214,160', .35); });
  /* las dos palmeras en sus jardineras de latón, a los lados de los ascensores */
  for (const px of [-360, 360]) put(950, () => { const z = 950, q = PS(z); sombraContacto(px - 26, px + 26, z - 26, z + 26, { round: true, r: 10, a: .5 });
    cil3([px, 0, z], [px, -56, z], 24, [190, 150, 70], { shine: 1.2 }); cil3([px, -56, z], [px, -62, z], 27, [214, 176, 96], { shine: 1 }); cil3([px, -60, z], [px, -150, z], 3.4, [110, 84, 60], { shine: .5 });
    /* las hojas en dos trazos por color (un trazo por hoja costaba más que el resto del plano) */
    const top = PJ(px, -150, z), F = [new Path2D(), new Path2D()], Lf = [new Path2D(), new Path2D()];
    for (let k = 0; k < 9; k++) { const a = -PI / 2 + (k - 4) * .38 + Math.sin(t * .6 + k) * .03, L = (60 + (k % 3) * 14) * q, ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * .7 + L * .45, P = F[k % 2], Q = Lf[k % 2];
      P.moveTo(top[0], top[1]); P.quadraticCurveTo(top[0] + Math.cos(a) * L * .6, top[1] + Math.sin(a) * L * .6 - 10 * q, ex, ey);
      for (let j = 1; j < 6; j++) { const u = j / 6, mx = lerp(top[0], ex, u), my = lerp(top[1], ey, u) - Math.sin(u * PI) * 10 * q; Q.moveTo(mx, my); Q.lineTo(mx + Math.cos(a + 1.2) * 9 * q, my + 9 * q); Q.moveTo(mx, my); Q.lineTo(mx + Math.cos(a - 1.2) * 9 * q, my + 9 * q); } }
    for (const i of [0, 1]) { ctx.strokeStyle = i ? 'rgb(60,110,64)' : 'rgb(74,128,74)'; ctx.lineWidth = Math.max(1, 3 * q); ctx.stroke(F[i]); ctx.lineWidth = Math.max(1, 1.2 * q); ctx.stroke(Lf[i]); } });
  if (o.items) o.items(put, t);
  flush();
  if (dark > .01) tint('60,50,70', dark);
  lightsComp(0); lightsComp(1);
}
