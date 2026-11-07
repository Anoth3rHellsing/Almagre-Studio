/* =====================================================================
   SOLO SE NADA DOS VECES · EL MONTE TOALLA POR ARRIBA Y POR DENTRO
   EL BORDE DEL CRÁTER (drawRim) · planta (cm), la cámara en el borde mira al centro del cráter (+z):
     · la repisa de roca donde se asoman: y 0, z 300…900; el borde lejano en z 3500;
     · el cuenco: anillos a rayas de toalla que bajan desde r 1300 (y 0) hasta r 650 (y 700), centro en z 2200;
     · el «lago» del fondo: elipse de radio 650 en y 700… que es una tapa pintada de dos hojas (se abren en x).
   drawRim(t, o): o.reveal (0…1 se ven los remaches y la junta), o.open (0…1 las hojas se abren), o.items(put, t), o.fx(t)
   LA CUEVA (drawLair) · el volcán hueco, la cámara entra desde el sur (+z):
     · suelo y 0 de x −2600…2600, z 300…4200; pared del fondo en z 4200 (2600 de alto); paredes laterales en x ±2600;
     · el techo en y −2600 con la boca del cráter (elipse de radio 900 en (0, z 2400)) por donde entra el cielo;
     · el foso del cohete en (0, z 2600), radio 520; el Gran Secador encima (1400 de alto);
     · la montaña de toallas de papel en (−1350, z 1100); los depósitos de AGUA CONFISCADA en x −2200…−1500, z 3300;
     · la consola con la cuenta atrás en (1550, z 1350); la tribuna del Barón en x 1300…2300, y −420, z 2900;
     · los monitores de Almagre en la pared del fondo (y −1500…−1000).
   drawLair(t, o): o.rocketY (cuánto ha subido el cohete), o.fire (0…1 llama), o.count (texto de la cuenta), o.party (0…1 luces de fiesta),
     o.flood (0…1 el foso se llena de lluvia), o.rain (0…1 lluvia que entra por la boca), o.items(put, t), o.fx(t)
   ===================================================================== */
const TOWEL = [[250, 160, 180], [140, 200, 230], [250, 244, 230], [250, 214, 120], [160, 210, 170], [200, 170, 230]];
const CR = { ZC: 2200, R0: 1300, R1: 650, DEEP: 700, ZFAR: 3500, LEDGE: [300, 900] };
const LZ = { X0: -2600, X1: 2600, Z0: 300, ZB: 4200, TOP: -2600, MOUTH: { z: 2400, r: 900 }, PIT: { x: 0, z: 2600, r: 520 }, TOWELS: { x: -1350, z: 1100 },
  TANKS: [[-2150, 3300], [-1800, 3380], [-1450, 3300]], CON: { x: 1950, z: 1950 }, TRIB: { x0: 1300, x1: 2300, y: -420, z: 2900 } };
/* ---------- texturas y sprites (una vez) ---------- */
function paintRockTex(w, h, seed, base, o = {}) {
  const T = tex(w, h, o.d ?? .9), g = T.g, r = mulberry32(seed); g.fillStyle = cssc(base); g.fillRect(0, 0, w, h);
  /* estratos: franjas con el color apagado de las toallas */
  if (o.strata) for (let y = 0, i = 0; y < h; y += 90 + r() * 70, i++) { g.fillStyle = cssc(mixc(base, TOWEL[i % TOWEL.length], .22), .55); g.fillRect(0, y, w, 26 + r() * 30); }
  for (let i = 0; i < w * h / 900; i++) { const x = r() * w, y = r() * h, rr = 6 + r() * 40; g.fillStyle = cssc(shc(base, (r() - .5) * .5), .35); g.beginPath(); g.ellipse(x, y, rr * 1.6, rr, r() * PI, 0, TAU); g.fill(); }
  g.strokeStyle = cssc(shc(base, -.45), .5); g.lineWidth = 2; for (let i = 0; i < w * h / 30000; i++) { let x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 60; y += r() * 40; g.lineTo(x, y); } g.stroke(); }
  return T;
}
/* ---------- la roca del Monte Toalla con su historia (pintada una vez): estratos con canto (claro arriba, sombra abajo) que ondulan, grietas,
   regueros de salitre y la oclusión de abajo. o.strata (estratos color toalla), o.slabs (losas de basalto con juntas: el suelo de la cueva),
   o.ao [arriba, abajo, izq, der] ---------- */
function mtRoca(w, h, seed, base, o = {}) {
  const T = paintRockTex(w, h, seed, base, { d: o.d, strata: false }), g = T.g, r = mulberry32(seed + 7);
  if (o.strata) for (let y = 20 + r() * 40, i = 0; y < h; y += 70 + r() * 80, i++) { const th = 24 + r() * 36, ph = r() * 9, c = mixc(base, TOWEL[i % TOWEL.length], .26), k1 = 2 + (r() * 3 | 0), k2 = 7 + (r() * 5 | 0), wav = x => y + Math.sin(x / w * TAU * k1 + ph) * 7 + Math.sin(x / w * TAU * k2 + ph * 2) * 3.5 + Math.sin(x / w * TAU * (k2 * 2 + 1) + ph * 3) * 2;   /* periódica en w: la pared se pinta en tramos y los estratos casan */
    g.fillStyle = cssc(c, .62); g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, wav(x)); for (let x = w; x >= 0; x -= 16) g.lineTo(x, wav(x) + th); g.closePath(); g.fill();
    g.strokeStyle = cssc(shc(c, .35), .55); g.lineWidth = 2.4; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, wav(x)); g.stroke();   // el canto que recibe luz
    g.strokeStyle = cssc(shc(base, -.5), .5); g.lineWidth = 5; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, wav(x) + th + 2); g.stroke();   // y la sombra que echa
    for (let k = 0; k < w / 40; k++) { const x = r() * w, yy = wav(x) + r() * th; g.fillStyle = cssc(shc(c, (r() - .5) * .4), .35); g.fillRect(x, yy, 6 + r() * 30, 1.5); } }
  if (o.slabs) { g.strokeStyle = cssc(shc(base, -.55), .75); g.lineWidth = 2.2; for (let i = 0; i < w * h / 26000; i++) { let x = r() * w, y = r() * h; const L = 3 + (r() * 4 | 0); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < L; k++) { x += (r() - .5) * 110; y += (r() - .5) * 60; g.lineTo(x, y); } g.stroke(); }
    g.strokeStyle = cssc(shc(base, .3), .3); g.lineWidth = 1; for (let i = 0; i < w * h / 40000; i++) { let x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { x += (r() - .5) * 80; y += (r() - .5) * 40; g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < w * h / 60; i++) { g.fillStyle = `rgba(${r() < .5 ? '30,24,26' : '220,200,190'},${r() * .22})`; g.fillRect(r() * w, r() * h, 1.6, 1.6); }   // gravilla y polvo de toalla
    for (let i = 0; i < (o.oil ?? 0); i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 60, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(20,16,20,.35)'); rg.addColorStop(.7, 'rgba(60,50,70,.12)'); rg.addColorStop(1, 'rgba(20,16,20,0)'); g.fillStyle = rg; g.beginPath(); g.ellipse(x, y, rr, rr * .6, r(), 0, TAU); g.fill(); } }
  /* piedras sueltas con su luz y su sombra, y pelusa de toalla de colores que el viento deja en la repisa */
  for (let i = 0; i < (o.pebbles ?? 0); i++) { const x = r() * w, y = r() * h, rr = 3 + r() * 9, c = shc(base, (r() - .5) * .4); g.fillStyle = 'rgba(30,20,26,.35)'; g.beginPath(); g.ellipse(x + rr * .3, y + rr * .35, rr, rr * .55, 0, 0, TAU); g.fill(); g.fillStyle = cssc(c); g.beginPath(); g.ellipse(x, y, rr, rr * .6, r() * .6 - .3, 0, TAU); g.fill(); g.fillStyle = cssc(shc(c, .35), .7); g.beginPath(); g.ellipse(x - rr * .3, y - rr * .2, rr * .45, rr * .22, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < (o.lint ?? 0); i++) { const x = r() * w, y = r() * h, c = TOWEL[(r() * TOWEL.length) | 0]; g.strokeStyle = cssc(c, .55); g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) g.lineTo(x + (r() - .5) * 16, y + (r() - .5) * 8); g.stroke(); }
  /* grietas verticales y regueros de salitre (el vapor que suda la montaña) */
  if (o.strata) { for (let i = 0; i < w / 120; i++) { let x = r() * w, y = r() * h * .6; g.strokeStyle = cssc(shc(base, -.55), .6); g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .5) * 18; y += 20 + r() * 30; g.lineTo(x, y); } g.stroke(); }
    texDesgaste(T, { seed: seed + 9, regueros: Math.round(w / 90), regY: 0, regCol: [214, 206, 196], grano: .15 }); }
  if (o.ao) texDesgaste(T, { seed: seed + 11, ao: o.ao, aoA: .5, col: [24, 18, 26] });
  return T;
}
/* el cartel de Sinergia clavado en la repisa (lo que cuenta quién manda aquí) */
function mtCartel() {
  const S = spr([-90, -220, 90, 4], 2), g = S.g;
  for (const x of [-60, 60]) { g.fillStyle = 'rgb(110,104,98)'; g.fillRect(x - 4, -150, 8, 152); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 1, -150, 3, 152); }
  g.fillStyle = 'rgb(232,226,212)'; g.fillRect(-86, -216, 172, 84); g.strokeStyle = 'rgb(60,56,60)'; g.lineWidth = 3; g.strokeRect(-86, -216, 172, 84);
  g.fillStyle = 'rgb(176,40,40)'; g.fillRect(-86, -216, 172, 20); g.fillStyle = 'rgb(250,244,230)'; g.font = '17px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A. · PROPIEDAD PRIVADA', 0, -205);
  g.fillStyle = 'rgb(40,40,48)'; g.font = '30px "Bebas Neue", sans-serif'; g.fillText('PROHIBIDO EL BAÑO', 0, -174); g.font = '700 9px "Space Mono", monospace'; g.fillText('LAGO EN MANTENIMIENTO PERMANENTE', 0, -148);
  const rr = mulberry32(873); for (let i = 0; i < 6; i++) { const x = -86 + rr() * 172, L = 6 + rr() * 22, gr = g.createLinearGradient(0, -132, 0, -132 + L); gr.addColorStop(0, 'rgba(140,70,30,.55)'); gr.addColorStop(1, 'rgba(140,70,30,0)'); g.fillStyle = gr; g.fillRect(x, -132, 2, L); }   // óxido de los tornillos
  for (const [x, y] of [[-78, -208], [78, -208], [-78, -140], [78, -140]]) { g.fillStyle = 'rgb(90,86,84)'; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
  return S;
}
function paintTowelPile() {
  const S = spr([-420, -380, 420, 8], .9), g = S.g, r = mulberry32(851);
  for (let i = 0; i < 70; i++) { const u = r(), x = (r() - .5) * 760 * (1 - u * .6), y = -u * 340 - 10, w = 60 + r() * 50, h = 14 + r() * 10, a = (r() - .5) * .6;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cssc(shc([246, 246, 240], (r() - .5) * .08)); g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = 'rgba(160,160,170,.6)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = 'rgba(190,190,200,.5)'; g.beginPath(); for (let k = -w / 2 + 6; k < w / 2; k += 8) { g.moveTo(k, -h / 2); g.lineTo(k, h / 2); } g.stroke(); g.restore(); }
  g.fillStyle = 'rgba(80,80,100,.18)'; g.beginPath(); g.ellipse(0, 0, 400, 20, 0, PI, 0); g.fill();
  return S;
}
/* el Gran Secador: un cohete con forma de secamanos (blanco, boquilla cromada abajo, aletas, botón, piloto) */
function paintRocket() {
  const S = spr([-420, -1500, 420, 10], .55), g = S.g;
  /* aletas */
  g.fillStyle = 'rgb(200,60,60)'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 250, -520); g.lineTo(sx * 400, -180); g.lineTo(sx * 400, -60); g.lineTo(sx * 250, -260); g.closePath(); g.fill(); }
  /* la boquilla cromada */
  const ng = g.createLinearGradient(-130, 0, 130, 0); ng.addColorStop(0, 'rgb(120,128,140)'); ng.addColorStop(.35, 'rgb(236,240,246)'); ng.addColorStop(1, 'rgb(100,106,118)'); g.fillStyle = ng;
  g.beginPath(); g.moveTo(-150, -300); g.lineTo(150, -300); g.lineTo(110, -10); g.lineTo(-110, -10); g.closePath(); g.fill(); g.fillStyle = 'rgb(40,38,44)'; g.fillRect(-110, -26, 220, 18);
  /* el cuerpo: esmalte blanco con sombra a la derecha y punta redonda */
  const bg = g.createLinearGradient(-260, 0, 260, 0); bg.addColorStop(0, 'rgb(250,250,246)'); bg.addColorStop(.7, 'rgb(234,232,226)'); bg.addColorStop(1, 'rgb(180,178,172)'); g.fillStyle = bg;
  g.beginPath(); g.moveTo(-260, -300); g.lineTo(-260, -1200); g.quadraticCurveTo(-250, -1480, 0, -1490); g.quadraticCurveTo(250, -1480, 260, -1200); g.lineTo(260, -300); g.closePath(); g.fill();
  g.strokeStyle = 'rgb(40,36,40)'; g.lineWidth = 8; g.stroke();
  g.fillStyle = 'rgb(196,204,214)'; g.fillRect(-256, -1150, 512, 26); g.fillRect(-256, -340, 512, 30);
  /* el botón enorme y la pegatina de las manos */
  const bb = g.createRadialGradient(-30, -720, 10, 0, -700, 120); bb.addColorStop(0, 'rgb(255,255,255)'); bb.addColorStop(.5, 'rgb(190,198,210)'); bb.addColorStop(1, 'rgb(110,118,130)'); g.fillStyle = bb; g.beginPath(); g.arc(0, -700, 110, 0, TAU); g.fill(); g.strokeStyle = 'rgb(60,64,74)'; g.lineWidth = 6; g.stroke();
  g.fillStyle = 'rgb(80,140,210)'; g.fillRect(120, -560, 110, 110); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(140, -540); g.lineTo(175, -505); g.lineTo(210, -540); g.moveTo(150, -480); g.quadraticCurveTo(160, -465, 150, -455); g.moveTo(175, -480); g.quadraticCurveTo(185, -465, 175, -455); g.moveTo(200, -480); g.quadraticCurveTo(210, -465, 200, -455); g.stroke();
  /* el letrero y el piloto */
  g.fillStyle = 'rgb(214,176,96)'; g.fillRect(-200, -1010, 400, 70); g.fillStyle = 'rgb(60,40,30)'; g.font = '56px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GRAN SECADOR', 0, -973);
  g.fillStyle = 'rgb(220,40,40)'; g.beginPath(); g.arc(180, -1240, 22, 0, TAU); g.fill();
  /* ventanillas de remaches */
  g.fillStyle = 'rgb(150,150,160)'; for (let y = -1100; y < -360; y += 60) { g.beginPath(); g.arc(-236, y, 5, 0, TAU); g.arc(236, y, 5, 0, TAU); g.fill(); }
  return S;
}
function paintCrater() {
  NX.rock = mtRoca(1600, 900, 861, [64, 50, 54], { strata: true, ao: [70, 90, 0, 0] }); NX.rockS = mtRoca(1200, 900, 862, [52, 42, 48], { strata: true, ao: [70, 90, 60, 60] });
  NX.floor = mtRoca(1600, 1200, 863, [82, 72, 70], { slabs: true, oil: 8, ao: [60, 0, 50, 50] }); texShade(NX.floor, [60, 50, 60], .3);
  NX.ledge = mtRoca(2600, 600, 864, [130, 104, 96], { slabs: true, d: .5, pebbles: 260, lint: 60 });   // media escala en x (la repisa mide 5200): en tramos costaba el doble de tiras
  NX.cartel = mtCartel();
  NX.towels = paintTowelPile(); NX.rocket = paintRocket();
}
/* ---------- utilidades de elipses en el suelo ---------- */
const ellR = (cx, cz, rx, rz, y, n = 40) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [cx + Math.cos(a) * rx, y, cz + Math.sin(a) * rz]; });
/* =========================== EL BORDE DEL CRÁTER =========================== */
function drawRim(t, o = {}) {
  lightsBegin(); T0();
  sunsetSky(t);
  /* el borde lejano: una franja ondulada a rayas que asoma por encima del horizonte del cráter */
  { const pts = []; for (let x = -3200; x <= 3200; x += 200) pts.push([x, -40 - 50 * Math.sin(x * .002 + 1) - 30 * hsh(Math.round(x / 200), 3), CR.ZFAR]); const P = poly3(pts.concat([[3200, 300, CR.ZFAR], [-3200, 300, CR.ZFAR]])); if (P) { ctx.fillStyle = 'rgb(214,150,160)'; ctx.fill(P); } }
  /* el cuenco: anillos de arriba abajo, cada uno de un color de toalla, más oscuros cuanto más hondo */
  const n = 9; for (let k = 0; k < n; k++) { const u = k / n, u2 = (k + 1) / n, r = lerp(CR.R0, CR.R1, u), y = lerp(0, CR.DEEP, u * u * .2 + u * .8), P = poly3(ellR(0, CR.ZC, r * 1.25, r, y, 48));
    if (P) { const col = shc(mixc(TOWEL[k % TOWEL.length], [96, 70, 80], .45 + u * .3), -.1 - u * .35); ctx.fillStyle = cssc(col); ctx.fill(P);
      /* cada anillo es una toalla doblada: el canto de arriba coge luz y el pliegue de debajo echa sombra */
      const r2 = lerp(CR.R0, CR.R1, u2), y2 = lerp(0, CR.DEEP, u2 * u2 * .2 + u2 * .8), ring = (rr, yy) => ellR(0, CR.ZC, rr * 1.25, rr, yy, 32);
      /* (anillos rellenos par-impar en vez de trazos anchos: con la cámara del juego, 27 trazos de elipses enormes costaban más de 10 ms) */
      const band = (ra, ya, rb, yb, c) => { const A = poly3(ring(ra, ya)), B = poly3(ring(rb, yb)); if (!A || !B) return; const P2 = new Path2D(); P2.addPath(A); P2.addPath(B); ctx.fillStyle = c; ctx.fill(P2, 'evenodd'); };
      band(r, y, r - 9, y + 4, cssc(shc(col, .3), .6));   // el canto de arriba coge luz
      if (k < n - 1) band(r2 + 2, y2 - 1, r2 - 16, y2 + 7, cssc([40, 26, 40], .26));   // y el pliegue de debajo echa sombra
    } }
  /* el lago (la tapa pintada) y el agujero cuando se abre */
  const L = poly3(ellR(0, CR.ZC, CR.R1 * 1.25, CR.R1, CR.DEEP, 48)), op = clamp(o.open ?? 0);
  if (L) { ctx.fillStyle = 'rgb(20,14,18)'; ctx.fill(L);
    if (op > 0) { ctx.save(); ctx.clip(L); const c = PJ(0, CR.DEEP, CR.ZC), s = PS(CR.ZC); const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 500 * s); g.addColorStop(0, `rgba(255,170,90,${.6 * op})`); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 600 * s, c[1] - 300 * s, 1200 * s, 600 * s);
      for (let i = 0; i < 16; i++) { const p = PJ((hsh(i, 1) - .5) * 900, CR.DEEP + 300, CR.ZC + (hsh(i, 2) - .5) * 600); ctx.fillStyle = i % 3 ? 'rgba(255,220,150,.8)' : 'rgba(120,220,255,.8)'; ctx.fillRect(p[0], p[1], 3 * s, 3 * s); } ctx.restore(); }
    for (const side of [-1, 1]) { const dx = side * op * CR.R1 * 1.3; ctx.save(); const half = poly3([[0, CR.DEEP, CR.ZC - CR.R1 * 1.1], [side * CR.R1 * 1.4, CR.DEEP, CR.ZC - CR.R1 * 1.1], [side * CR.R1 * 1.4, CR.DEEP, CR.ZC + CR.R1 * 1.1], [0, CR.DEEP, CR.ZC + CR.R1 * 1.1]].map(([x, y, z]) => [x + dx, y, z]));
      ctx.clip(L); if (half) ctx.clip(half);
      lidFace(t, dx, clamp(o.reveal ?? 0)); ctx.restore(); } }
  /* respiraderos de vapor en las paredes del cuenco */
  for (const [x, z] of [[-900, 2900], [1000, 2800]]) { const p = toPx(PJ(x, 380, z)); steamPuffs(t, p[0], p[1], 60 * PS(z) * U, o.steam ?? .7, { n: 8, rise: 3 }); }
  /* la repisa de roca en primer plano */
  hplane(NX.ledge, -2600, 2600, CR.LEDGE[0], CR.LEDGE[1], 0);
  { const pts = []; for (let x = -2600; x <= 2600; x += 100) pts.push([x, 6 * Math.sin(x * .02), CR.LEDGE[1] + 20 * Math.sin(x * .006)]); const P = poly3(pts.concat([[2600, 400, CR.LEDGE[1] + 80], [-2600, 400, CR.LEDGE[1] + 80]])); if (P) { ctx.strokeStyle = 'rgba(40,30,30,.6)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  /* el labio del cráter: un canto claro y, por debajo, la sombra de la repisa sobre el cuenco */
  { const pts = []; for (let x = -2600; x <= 2600; x += 100) pts.push([x, 6 * Math.sin(x * .02), CR.LEDGE[1] + 20 * Math.sin(x * .006)]); const L_ = poly3(pts); if (L_) { ctx.strokeStyle = 'rgba(255,226,200,.35)'; ctx.lineWidth = Math.max(1, 6 * PS(CR.LEDGE[1])); ctx.stroke(L_); } }
  for (const [x, z, w, h] of [[-700, 420, 160, 120], [820, 380, 220, 170], [-1300, 600, 260, 200], [1500, 560, 300, 220]]) put(z, () => { sombraContacto(x - w * .9, x + w * .9, z - 30, z + 20, { r: 40, a: .45, round: true }); const P = poly3([[x - w, 0, z], [x - w * .7, -h * .8, z], [x - w * .1, -h, z], [x + w * .6, -h * .7, z], [x + w, 0, z]]); if (P) { ctx.fillStyle = 'rgb(110,86,80)'; ctx.fill(P); ctx.fillStyle = 'rgba(255,200,170,.25)'; const Q = poly3([[x - w * .7, -h * .8, z - 1], [x - w * .1, -h, z - 1], [x - w * .2, -h * .5, z - 1]]); if (Q) ctx.fill(Q);
      /* la cara en sombra, una grieta y una franja de toalla fosilizada */
      ctx.fillStyle = 'rgba(40,26,40,.35)'; const S_ = poly3([[x - w * .1, -h, z - 1], [x + w * .6, -h * .7, z - 1], [x + w, 0, z - 1], [x + w * .2, 0, z - 1], [x + w * .1, -h * .5, z - 1]]); if (S_) ctx.fill(S_);
      ctx.fillStyle = cssc(TOWEL[(x / 100 | 0) & 3 ? 1 : 3], .3); const B_ = poly3([[x - w * .85, -h * .45, z - 1], [x + w * .8, -h * .38, z - 1], [x + w * .82, -h * .28, z - 1], [x - w * .9, -h * .34, z - 1]]); if (B_) ctx.fill(B_);
      const a = PJ(x - w * .1, -h, z - 1), b = PJ(x - w * .05, -h * .3, z - 1), c = PJ(x + w * .1, 0, z - 1); ctx.strokeStyle = 'rgba(30,20,26,.5)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); } });
  /* el cartel de Sinergia en la repisa (fuera del paso: a la izquierda de donde se asoman) y las matas que crecen en el borde */
  put(840, () => { sombraContacto(-1000, -860, 836, 846, { r: 26, a: .35 }); bill(NX.cartel, -930, 0, 840); });
  /* matas en el borde, solo hacia los lados (en el centro, vistas desde arriba, se leían como juncos dentro del lago; y pocas: cada brizna es un trazo) */
  for (const [a, b, sd] of [[-2400, -1150, 4], [1150, 2400, 5]]) hierbaViento(t, a, b, CR.LEDGE[1] + 10, { n: 7, h: 30, dz: 16, cols: [[110, 140, 70], [150, 160, 80], [96, 120, 60], [180, 170, 100]], seed: sd });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* la cara de una hoja de la tapa: «agua» pintada (cielo, brillos) y, al revelarse, la chapa con remaches y la junta */
function lidFace(t, dx, rv) {
  const c = PJ(dx, CR.DEEP, CR.ZC), s = PS(CR.ZC), top = PJ(0, CR.DEEP, CR.ZC + CR.R1)[1], bot = PJ(0, CR.DEEP, CR.ZC - CR.R1)[1];
  const g = ctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgb(120,190,220)'); g.addColorStop(1, 'rgb(60,140,180)'); ctx.fillStyle = g; ctx.fillRect(c[0] - 1000 * s, top - 10, 2000 * s, bot - top + 20);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 9; i++) { const p = PJ(dx + (hsh(i, 1) - .5) * 1200, CR.DEEP, CR.ZC + (hsh(i, 2) - .5) * 1000); ctx.fillRect(p[0], p[1], (30 + hsh(i, 3) * 60) * s, Math.max(1, 3 * s)); }
  /* las ondas pintadas: no se mueven nunca (la pista) */
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(1, 3 * s); for (const [x, z] of [[-260, 2050], [300, 2350]]) for (let k = 1; k <= 3; k++) { const p = PJ(x + dx, CR.DEEP, z); ctx.beginPath(); ctx.ellipse(p[0], p[1], k * 40 * s * 1.25, k * 40 * s * .35, 0, 0, TAU); ctx.stroke(); }
  if (rv > 0) { ctx.globalAlpha = rv; ctx.fillStyle = 'rgba(70,80,96,.55)'; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, p = PJ(dx + Math.cos(a) * CR.R1 * 1.12, CR.DEEP, CR.ZC + Math.sin(a) * CR.R1 * .9); ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); }
    for (let z = CR.ZC - CR.R1; z < CR.ZC + CR.R1; z += 160) { const p = PJ(dx + (dx > 0 ? 18 : dx < 0 ? -18 : 18), CR.DEEP, z); ctx.beginPath(); ctx.arc(p[0], p[1], 4 * s, 0, TAU); ctx.fill(); }
    const a = PJ(dx, CR.DEEP, CR.ZC - CR.R1), b = PJ(dx, CR.DEEP, CR.ZC + CR.R1); ctx.strokeStyle = 'rgba(30,36,46,.8)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.globalAlpha = 1; }
}
/* =========================== LA CUEVA =========================== */
/* dos tuberías de hierro a lo largo de la pared del fondo (y −520 y −380), un codo que baja hacia los depósitos y una junta que pierde vapor */
function mtTuberias(t) {
  const z = LZ.ZB - 40, col = [96, 90, 92];
  for (const [y, r] of [[-520, 26], [-380, 18]]) { cil3([LZ.X0, y, z], [LZ.X1, y, z], r, col, { shine: .5 });
    for (let x = -2400; x <= 2400; x += 400) { const a = PJ(x - 6, y - r - 4, z - r), b = PJ(x + 6, y + r + 4, z - r); if (b[0] < -SW / 2 || a[0] > SW / 2) continue; ctx.fillStyle = 'rgb(60,56,58)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      const rg = PJ(x, y + r, z - r); ctx.fillStyle = 'rgba(150,80,36,.35)'; ctx.fillRect(rg[0] - 2 * PS(z), rg[1], 4 * PS(z), 60 * PS(z)); } }   // abrazaderas y su óxido
  cil3([-1800, -520, z], [-1800, 0, z], 26, col, { shine: .5 });
  const j = PJ(-600, -380, z - 18); if (j[0] > -SW / 2 && j[0] < SW / 2) humoSube(t, -600, -380, z - 20, { n: 6, per: 2.6, h: 260, r: 90, wx: 60, col: [236, 232, 228], a: .25, seed: 3 });
}
function drawLair(t, o = {}) {
  lightsBegin(); T0();
  /* el cielo que se ve por la boca del cráter (lo que no tape la roca) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, o.storm ? 'rgb(90,96,120)' : 'rgb(110,96,160)'); sk.addColorStop(1, o.storm ? 'rgb(150,156,176)' : 'rgb(250,170,130)'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* paredes, suelo y techo con la boca */
  const ZB = LZ.ZB, TOP = LZ.TOP;
  for (let k = Math.floor(LZ.X0 / 1300); k * 1300 < LZ.X1; k++) vplane(NX.rock, [k * 1300, ZB], [k * 1300 + 1300, ZB], TOP, 0);
  vplane(NX.rockS, [LZ.X0, LZ.Z0], [LZ.X0, ZB], TOP, 0); vplane(NX.rockS, [LZ.X1, ZB], [LZ.X1, LZ.Z0], TOP, 0);
  for (let k = Math.floor(LZ.X0 / 1300); k * 1300 < LZ.X1; k++) hplane(NX.floor, k * 1300, k * 1300 + 1300, LZ.Z0, ZB, 0);
  { const M = LZ.MOUTH, outer = [[LZ.X0, TOP, LZ.Z0], [LZ.X1, TOP, LZ.Z0], [LZ.X1, TOP, ZB], [LZ.X0, TOP, ZB]], hole = ellR(0, M.z, M.r * 1.3, M.r, TOP, 40);
    const P1 = poly3(outer), P2 = poly3(hole); if (P1) { const P = new Path2D(); P.addPath(P1); if (P2) P.addPath(P2); ctx.fillStyle = 'rgb(40,30,36)'; ctx.fill(P, 'evenodd'); } }
  /* los rincones: la roca se junta con el suelo */
  rinconSombra([LZ.X0, ZB], [LZ.X1, ZB], { h: 160, d: 220, a: .4 }); rinconSombra([LZ.X0, LZ.Z0], [LZ.X0, ZB], { h: 140, d: 200, a: .38 }); rinconSombra([LZ.X1, LZ.Z0], [LZ.X1, ZB], { h: 140, d: 200, a: .38 });
  /* las tuberías de la pared del fondo (del agua confiscada al foso) con sus abrazaderas, y el vapor que se escapa por una junta */
  mtTuberias(t);
  /* los rayos de luz que entran por la boca */
  { const M = LZ.MOUTH; ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 5; i++) { const x = (i - 2) * 300, a = PJ(x - 120, TOP, M.z), b = PJ(x + 120, TOP, M.z), c = PJ(x + 260 + i * 40, 0, M.z + 300), d = PJ(x - 60 + i * 40, 0, M.z + 300); ctx.fillStyle = o.storm ? 'rgba(170,190,230,.05)' : 'rgba(255,200,150,.07)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  /* los monitores de Almagre en la pared del fondo */
  ['FUENTE · 0 %', 'ESTANQUE · 41 %', 'PLAYA · −360 m', 'RESERVA · 22 %'].forEach((lab, i) => { const x0 = -1700 + i * 900, B = { x0, x1: x0 + 600, y0: -1600, y1: -1180, z0: ZB - 20, z1: ZB }; box3(B, { front: [30, 30, 36] }); const P = poly3([[x0 + 20, -1580, ZB - 21], [x0 + 580, -1580, ZB - 21], [x0 + 580, -1200, ZB - 21], [x0 + 20, -1200, ZB - 21]]);
    if (P) { ctx.fillStyle = o.storm ? 'rgb(30,60,90)' : 'rgb(60,24,20)'; ctx.fill(P); const c = PJ(x0 + 300, -1390, ZB - 22), s = PS(ZB); ctx.fillStyle = o.storm ? 'rgb(140,220,255)' : 'rgb(255,150,90)'; ctx.font = `700 ${Math.max(4, 44 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.storm ? lab.replace(/[\d−]+ ?(%|m)/, '¡LLUEVE!') : lab, c[0], c[1]); LGT(c[0], c[1], 300 * s, o.storm ? '120,200,255' : '255,120,80', .3); } });
  /* el cartel de la empresa */
  { const c = PJ(0, -2050, ZB - 5), s = PS(ZB); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(4, 150 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A. · DIVISIÓN DE SECADO', c[0], c[1]); }
  /* el foso del cohete (y el agua de lluvia que lo llena) */
  const PIT = LZ.PIT, fl = clamp(o.flood ?? 0);
  { const P = poly3(ellR(PIT.x, PIT.z, PIT.r * 1.2, PIT.r, -1, 40)); if (P) { ctx.fillStyle = 'rgb(24,18,22)'; ctx.fill(P); ctx.strokeStyle = 'rgb(250,200,60)'; ctx.lineWidth = Math.max(1, 10 * PS(PIT.z)); ctx.setLineDash([16 * PS(PIT.z), 16 * PS(PIT.z)]); ctx.stroke(P); ctx.setLineDash([]); }
    if (fl > .01) waterPlane(t, { pts: ellR(PIT.x, PIT.z, PIT.r * 1.2, PIT.r, 0, 40).map(p => [p[0], p[2]]), y: lerp(200, -2, sm(fl)), sky: [[150, 160, 190], [70, 80, 110]], tint: [60, 90, 120], tintA: .3, rings: o.rings || [], glitter: true, zg0: PIT.z - PIT.r, zg1: PIT.z + PIT.r, edge: false }); }
  /* el cohete */
  if (o.rocketY !== null) put(PIT.z, () => { const y = -(o.rocketY ?? 0), sh = o.shake ? (hsh(Math.floor(t * 30), 1) - .5) * o.shake * 30 : 0; bill(NX.rocket, PIT.x + sh, y, PIT.z);
    if ((o.fire ?? 0) > 0) { const p = toPx(PJ(PIT.x + sh, y, PIT.z)), s = PS(PIT.z) * U, f = o.fire, L = 600 * s * f * (1 + .15 * Math.sin(t * 40));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, p[1], 0, p[1] + L); g.addColorStop(0, 'rgba(255,250,220,.95)'); g.addColorStop(.3, 'rgba(255,170,70,.8)'); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(p[0] - 100 * s, p[1]); ctx.lineTo(p[0] + 100 * s, p[1]); ctx.lineTo(p[0] + 40 * s, p[1] + L); ctx.lineTo(p[0] - 40 * s, p[1] + L); ctx.closePath(); ctx.fill(); ctx.restore(); T0(); const q = PJ(PIT.x, y + 150, PIT.z); LGT(q[0], q[1], 1100 * PS(PIT.z), '255,170,90', .6 * f); } });
  /* la plataforma: andamio amarillo y negro a los lados del foso */
  for (const sx of [-1, 1]) put(PIT.z + 40, () => { const x = PIT.x + sx * (PIT.r * 1.2 + 60); sombraContacto(x - 40, x + 40, PIT.z - 40, PIT.z + 40, { r: 40, a: .45 }); box3({ x0: x - 40, x1: x + 40, y0: -900, y1: 0, z0: PIT.z - 40, z1: PIT.z + 40 }, { front: [70, 70, 76], left: [50, 50, 56], right: [50, 50, 56] });
    for (let y = -860; y < 0; y += 120) { const a = PJ(x - 40, y, PIT.z - 41), b = PJ(x + 40, y + 60, PIT.z - 41); ctx.fillStyle = 'rgb(250,200,60)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } });
  /* los depósitos de agua confiscada: cilindros de vidrio con el agua de Almagre */
  LZ.TANKS.forEach(([x, z], i) => put(z, () => { sombraContacto(x - 150, x + 150, z - 60, z + 60, { r: 60, a: .5, round: true }); const s = PS(z), b = PJ(x, 0, z), tp = PJ(x, -900, z), w = 150 * s, lvl = (o.tank ?? .8) - i * .1;
    ctx.fillStyle = 'rgba(200,230,240,.18)'; ctx.fillRect(b[0] - w, tp[1], 2 * w, b[1] - tp[1]); const wy = lerp(b[1], tp[1], lvl); const g = ctx.createLinearGradient(0, wy, 0, b[1]); g.addColorStop(0, 'rgba(110,190,220,.8)'); g.addColorStop(1, 'rgba(40,100,150,.85)'); ctx.fillStyle = g; ctx.fillRect(b[0] - w, wy, 2 * w, b[1] - wy);
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(b[0] - w, wy - 1.5 * s, 2 * w, 3 * s); for (let k = 0; k < 5; k++) { const ph = (t * .3 + k / 5 + i * .2) % 1; ctx.beginPath(); ctx.arc(b[0] + (hsh(k, i) - .5) * w * 1.4, lerp(b[1], wy, ph), 4 * s, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgb(90,94,104)'; ctx.fillRect(b[0] - w * 1.08, tp[1] - 12 * s, w * 2.16, 24 * s); ctx.fillRect(b[0] - w * 1.08, b[1] - 20 * s, w * 2.16, 20 * s);
    ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(b[0] - w * .8, lerp(b[1], tp[1], .45), w * 1.6, 56 * s); ctx.fillStyle = 'rgb(176,40,40)'; ctx.font = `${Math.max(4, 30 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AGUA CONFISCADA', b[0], lerp(b[1], tp[1], .45) + 18 * s); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `700 ${Math.max(3, 15 * s)}px "Space Mono", monospace`; ctx.fillText(['FUENTE PLAZA', 'ESTANQUE', 'PLAYA'][i], b[0], lerp(b[1], tp[1], .45) + 42 * s); }));
  /* la montaña de toallas de papel */
  put(LZ.TOWELS.z, () => { sombraContacto(LZ.TOWELS.x - 400, LZ.TOWELS.x + 400, LZ.TOWELS.z - 80, LZ.TOWELS.z + 40, { r: 90, a: .45, round: true }); bill(NX.towels, LZ.TOWELS.x, 0, LZ.TOWELS.z); });
  /* la tribuna del Barón (pasarela con barandilla) */
  { const T_ = LZ.TRIB; put(T_.z + 60, () => { box3({ x0: T_.x0, x1: T_.x1, y0: T_.y - 20, y1: T_.y, z0: T_.z - 80, z1: T_.z + 80 }, { front: [80, 82, 92], bottom: [50, 52, 60], top: [110, 112, 120] });
    for (const x of [T_.x0 + 40, T_.x1 - 40]) box3({ x0: x - 15, x1: x + 15, y0: T_.y, y1: 0, z0: T_.z - 15, z1: T_.z + 15 }, { front: [60, 62, 70] });
    const s = PS(T_.z - 80), a = PJ(T_.x0, T_.y - 20 - 100, T_.z - 80), b = PJ(T_.x1, T_.y - 20 - 100, T_.z - 80); ctx.strokeStyle = 'rgb(200,200,206)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); for (let x = T_.x0; x <= T_.x1; x += 100) { const p = PJ(x, T_.y - 20, T_.z - 80), q = PJ(x, T_.y - 120, T_.z - 80); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }); }
  /* la consola con la cuenta atrás y la palanca */
  { const C = LZ.CON; put(C.z, () => { sombraContacto(C.x - 260, C.x + 260, C.z, C.z + 120, { r: 40, a: .5 }); box3({ x0: C.x - 260, x1: C.x + 260, y0: -110, y1: 0, z0: C.z, z1: C.z + 120 }, { front: [70, 72, 82], top: [96, 98, 108], left: [56, 58, 66] });
    const s = PS(C.z), a = PJ(C.x - 200, -250, C.z + 100), b = PJ(C.x + 200, -120, C.z + 100); ctx.fillStyle = 'rgb(20,14,18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(120,120,130)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = o.count && o.count !== '--' && +o.count < 11 && Math.floor(t * 4) % 2 ? 'rgb(255,240,200)' : 'rgb(255,80,60)'; ctx.font = `700 ${Math.max(5, 90 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.count ?? '--', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4 * s);
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 260 * s, '255,90,70', .35);
    for (let i = 0; i < 8; i++) { const p = PJ(C.x - 220 + i * 60, -112, C.z + 30); ctx.fillStyle = ['rgb(250,80,70)', 'rgb(250,210,70)', 'rgb(90,200,120)', 'rgb(90,160,240)'][i % 4]; ctx.fillRect(p[0] - 8 * s, p[1] - 6 * s, 16 * s, 8 * s); } }); }
  /* las luces de fiesta de Beige: focos de colores que barren el suelo */
  if ((o.party ?? 0) > .01) for (let i = 0; i < 5; i++) { const x = Math.sin(t * (.9 + i * .2) + i * 2) * 1200, z = 1300 + Math.cos(t * (.7 + i * .15) + i) * 400, p = PJ(x, 0, z); LGT(p[0], p[1], 360 * PS(z), ['255,90,140', '90,200,255', '255,220,80', '120,255,140', '200,120,255'][i], .5 * o.party); }
  /* luz de trabajo general y el resplandor del cielo */
  for (const [x, z] of [[-1400, 1400], [1400, 1400], [0, 3200]]) { const p = PJ(x, -1500, z); LGT(p[0], p[1] + 900 * PS(z), 1400 * PS(z), '255,220,180', .22); }
  /* las lámparas de obra que cuelgan de la roca sobre la consola y los depósitos (de dónde sale esa luz) y el polvo de toalla en el aire */
  for (const [x, z, sd] of [[-1800, 3000, 1], [1950, 1700, 2], [-700, 1500, 3]]) put(z, () => lamparaColgante(t, { x, y: -760, z, y0: -2600, kind: 'campana', r: 46, rf: 360, col: [255, 224, 170], metal: [70, 74, 60], shade: [90, 96, 70], k: parpadeo(t, sd, 'bombilla'), sway: .3, glow: 160, vol: .05 }));
  polvoSala(t, { x0: -2000, x1: 2000, y0: -1600, y1: -10, z0: 900, z1: 3600 }, { n: 140, seed: 5, size: 3 });
  if (o.items) o.items(put, t);
  flush();
  /* la lluvia que entra por la boca del cráter */
  if ((o.rain ?? 0) > .01) { const M = LZ.MOUTH, A = toPx(PJ(-M.r * 1.2, TOP, M.z)), B = toPx(PJ(M.r * 1.2, TOP, M.z)), F = toPx(PJ(0, 0, M.z + 200)); rainUnder(t, A[0], B[0], Math.max(0, A[1]), F[1], o.rain); }
  if (o.fx) o.fx(t);
  lightsComp(0);
}
