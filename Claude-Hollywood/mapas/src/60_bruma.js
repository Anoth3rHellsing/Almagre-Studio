/* =====================================================================
   MAPAS DE ALMAGRE · EL PASEO DE LA BRUMA Y BRASA Y BRUMA (zona compartida entre películas)
   El paseo de tablas que baja del parque del Invernadero al mar. A un lado, Brasa y Bruma (dos estrellas en la Guía Brújula):
   tejado de cobre, chimenea, el rótulo con sus dos estrellas y la sala a la vista por los ventanales; al otro, su terraza
   sobre el agua, con farolillos. Por la mañana sube la bruma del mar (de ahí el nombre).
   Planta del paseo (cm, la cámara mira hacia +z):
     · el paseo de tablas: x −2400…2400, z 250…1000 (se anda en z 450…850), y 0; farolas en z 960;
     · Brasa y Bruma: fachada en z 1100, de x −1100 a 300, dos plantas (alero en y −560, cumbrera del tejado de cobre en −780),
       chimenea en x −850; la puerta en x −420…−220 bajo el toldo; ventanales de la sala a los dos lados;
     · la terraza: tarima en x 420…1900, z 1080…1420, a 30 cm, con barandilla al mar, cuatro mesas y cuerdas de farolillos;
     · el mar: desde z 1500 hasta el horizonte, con la bruma por encima.
   drawBruma(t, o): o.hour (6…24), o.mist (0…1 la bruma; por defecto, de mañana), o.items(put, t), o.fx(t).
   LA SALA (drawBrasaSala): el comedor, x −600…600, z 150…900, techo y −340; boiserie oscura y papel de damasco, suelo de
   espiga, ventanales al mar en la pared del fondo (x −520…80), la puerta de vaivén de la cocina con su ojo de buey a la derecha
   del fondo (x 300…440), seis mesas con mantel, velas y copas, la lámpara de araña en el centro y el atril del maître.
   drawBrasaSala(t, o): o.hour, o.items(put, t), o.fx(t).
   Personajes: en el paseo y 0 (z 450…850); en la sala y 0 (z 300…620).
   ===================================================================== */
const BRU = { ZF: 1100, X0: -1100, X1: 300, EAVE: -560, RIDGE: -780, DOOR: [-420, -220], CHIM: -850, TER: { x0: 420, x1: 1900, z0: 1080, z1: 1420, y: -30 }, SEA: 1500,
  LAMPS: [-1700, -500, 700, 1900], MESAS: [[620, 1200], [980, 1300], [1340, 1190], [1700, 1300]] };
const SALA_B = { X0: -600, X1: 600, ZF: 150, ZB: 900, Y0: -340, WIN: [-520, 80], PUERTA: [300, 440], MESAS: [[-380, 420], [0, 400], [380, 440], [-300, 680], [80, 700], [-520, 560]] };
const BRX = {};
/* ---------- pintar una vez ---------- */
/* el papel de la sala: damasco dorado sobre granate, la moldura de latón y, abajo, la boiserie de nogal con sus cuarterones; rozado a la altura de los respaldos */
function bruPapel(w, seed) {
  const T = matWallpaper(w, 340, { seed, c: [104, 32, 40], ink: [196, 140, 90], motif: 'damasco', cell: 30, roll: 54, a: .5, d: 1.1 }), g = T.g, r = mulberry32(seed + 1);
  const Wd = matWood(w, 130, { seed: seed + 2, c: [74, 42, 28], plank: 130, d: 1.1 }); g.drawImage(Wd.c, 0, 210, w, 130);
  for (let x = 14; x < w - 40; x += 92) { const pw = 78, y0 = 226, ph = 98;   // los cuarterones: marco claro arriba-izquierda, oscuro abajo-derecha
    g.fillStyle = 'rgba(20,10,6,.35)'; g.fillRect(x, y0, pw, 3); g.fillRect(x, y0, 3, ph); g.fillStyle = 'rgba(255,220,180,.16)'; g.fillRect(x, y0 + ph - 3, pw, 3); g.fillRect(x + pw - 3, y0, 3, ph);
    g.fillStyle = 'rgba(255,220,180,.07)'; g.fillRect(x + 8, y0 + 8, pw - 16, 3); }
  g.fillStyle = 'rgb(196,150,74)'; g.fillRect(0, 205, w, 6); g.fillStyle = 'rgba(255,240,200,.45)'; g.fillRect(0, 205, w, 1.5); g.fillStyle = 'rgba(30,14,10,.5)'; g.fillRect(0, 211, w, 3);
  return texDesgaste(T, { seed, ao: [34, 0, 0, 0], aoA: .5, mugre: 26, mugreA: .4, rozaduras: { y: 232, h: 18, n: w / 10 }, manchas: 3, manchaR: 40 });
}
/* tablones de paseo corridos a lo largo de x, que casan por los dos lados (la textura se repite cada w sin costura: cada tablón que sale por un
   borde entra por el otro). Con hplane, los tablones que corren hacia el fondo se tuercen por tramos (cada tira es un paralelogramo), así que
   el paseo los lleva a lo ancho, como antes */
function bruTablones(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.1), g = T.g, r = mulberry32(o.seed ?? 1), c = o.c ?? [160, 124, 90], pw = o.plank ?? 24, L = o.len ?? 300, gap = 1.4;
  g.fillStyle = 'rgb(44,34,26)'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += pw + gap) { const x0 = -r() * L; let x = x0;
    while (x < x0 + w - 1) { const len = Math.min(L * (.7 + r() * .6), x0 + w - x), sd = (r() * 1e9) | 0, cc = shc(mixc(c, [214, 206, 190], r() * (o.bleach ?? .3)), (r() - .5) * .14);
      for (const ox of [-w, 0, w]) { const xx = x + ox; if (xx > w || xx + len < 0) continue; const rr = mulberry32(sd);
        woodGrain(g, xx, y, len - gap, pw, cc, rr, { gap: 1.4, wave: 1.6, nk: 1 }); g.fillStyle = 'rgba(255,248,232,.16)'; g.fillRect(xx, y, len - gap, .8); g.fillStyle = 'rgba(30,20,14,.35)'; g.fillRect(xx, y + pw - .9, len - gap, .9);
        for (const nx of [xx + 4, xx + len - gap - 4]) for (const ny of [y + 5, y + pw - 5]) { g.fillStyle = 'rgb(70,50,40)'; g.beginPath(); g.arc(nx, ny, .9, 0, TAU); g.fill(); if (rr() < .4) { g.fillStyle = 'rgba(150,80,40,.3)'; g.fillRect(nx - .8, ny, 1.6, 3 + rr() * 4); } } }
      x += len; } }
  for (let i = 0; i < w * h / 600; i++) { g.fillStyle = `rgba(226,206,160,${.1 + r() * .25})`; g.fillRect(r() * w, r() * h, 1 + r() * 4, .6 + r()); }   // arena en las rendijas
  wcTex(g, T.c.width, T.c.height, .28, .22); return T;
}
function brumaPaint() {
  /* el paseo: tablones blanqueados por la sal, con el camino gastado por donde pasa la gente y la arena en las rendijas */
  BRX.deck = bruTablones(1200, 760, { seed: 961, c: [158, 124, 90], plank: 24, len: 300, bleach: .3, d: 1.1 });
  { const T = BRX.deck, g = T.g; g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(236,226,206)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .04; g.lineWidth = 360 - k * 60; g.beginPath(); g.moveTo(-200, 350); g.lineTo(1400, 350); g.stroke(); } g.restore();
    texDesgaste(T, { seed: 9, ao: [60, 0, 0, 0], aoA: .4 }); texShade(T, [190, 160, 130], .12); }
  /* la fachada: ladrillo con la sal subiendo desde abajo, los regueros bajo las ventanas de arriba y la sombra del alero */
  BRX.brick = matBrick(1400, 560, { seed: 962, soot: 4, wash: .2 }); texDesgaste(BRX.brick, { seed: 12, ao: [30, 0, 0, 0], aoA: .5, mugre: 50, mugreA: .3, regueros: 10, regY: 182, manchas: 6, manchaR: 60 }); texShade(BRX.brick, [170, 120, 100], .12);
  BRX.terr = matBoardwalk(1500, 340, { seed: 963, along: 'x', c: [176, 140, 100], plank: 22, len: 300, bleach: .2, d: 1 }); texDesgaste(BRX.terr, { seed: 13, ao: [20, 20, 20, 20], aoA: .35, manchas: 6, manchaR: 40 });
  /* el tejado de cobre: chapa con juntas alzadas, el verdín que escurre desde cada junta y el cobre que aún brilla arriba */
  { const T = tex(1480, 320, .8), g = T.g, r = mulberry32(967), gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, 'rgb(170,110,70)'); gr.addColorStop(.35, 'rgb(150,150,110)'); gr.addColorStop(1, 'rgb(110,170,146)'); g.fillStyle = gr; g.fillRect(0, 0, 1480, 320);
    for (let x = 0; x < 1480; x += 46) { for (let k = 0; k < 3; k++) { const xx = x + 4 + r() * 38, L = 60 + r() * 240, y0 = r() * 80, gg = g.createLinearGradient(0, y0, 0, y0 + L); gg.addColorStop(0, 'rgba(120,200,170,0)'); gg.addColorStop(.3, `rgba(120,200,170,${.3 + r() * .3})`); gg.addColorStop(1, 'rgba(120,200,170,0)'); g.fillStyle = gg; g.fillRect(xx, y0, 3 + r() * 8, L); }
      g.fillStyle = 'rgba(255,240,220,.35)'; g.fillRect(x, 0, 2, 320); g.fillStyle = 'rgba(30,40,36,.4)'; g.fillRect(x + 2, 0, 2.5, 320); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,90,80' : '220,240,220'},${r() * .2})`; g.fillRect(r() * 1480, r() * 320, 3, 3); }
    g.fillStyle = 'rgba(30,30,30,.25)'; g.fillRect(0, 300, 1480, 20); wcTex(g, T.c.width, T.c.height, .25, .2); BRX.cobre = T; }
  /* el muelle de piedra (entre el paseo y el pretil) y el pretil de sillería */
  BRX.muelle = matCobble(1400, 460, { seed: 968, sw: 34, sh: 24, d: .55, path: false, c: [150, 144, 132] }); texShade(BRX.muelle, [180, 170, 170], .15);
  BRX.pretil = matAshlar(1400, 30, { seed: 969, bw: 60, bh: 14, d: 1 });
  /* el rótulo: Brasa y Bruma con sus dos estrellas, en latón sobre verde botella (las letras con relieve: sombra abajo, luz arriba) */
  { const T = tex(520, 110, 1.6), g = T.g; g.fillStyle = 'rgb(28,52,44)'; g.fillRect(0, 0, 520, 110); const vg = g.createLinearGradient(0, 0, 0, 110); vg.addColorStop(0, 'rgba(255,255,255,.08)'); vg.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = vg; g.fillRect(0, 0, 520, 110);
    g.strokeStyle = 'rgb(206,170,96)'; g.lineWidth = 5; g.strokeRect(6, 6, 508, 98); g.strokeStyle = 'rgba(255,240,200,.5)'; g.lineWidth = 1; g.strokeRect(4, 4, 512, 102);
    g.font = 'italic 700 50px "Playfair Display", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillText('Brasa y Bruma', 262, 51, 470); g.fillStyle = 'rgb(255,236,180)'; g.fillText('Brasa y Bruma', 259, 47, 470); g.fillStyle = 'rgb(226,192,120)'; g.fillText('Brasa y Bruma', 260, 48, 470);
    const star = (x, c, dx, dy) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + k * PI / 5, rr = k % 2 ? 6 : 14; g.lineTo(x + dx + Math.cos(a) * rr, 90 + dy + Math.sin(a) * rr); } g.closePath(); g.fill(); };
    for (const x of [236, 284]) { star(x, 'rgba(0,0,0,.5)', 2, 2); star(x, 'rgb(226,192,120)', 0, 0); } BRX.sign = T; }
  /* la sala por dentro, tal como se ve por los ventanales: luz cálida, papel granate, manteles, velas y una lámpara */
  { const T = tex(400, 260, 1), g = T.g, L = g.createLinearGradient(0, 0, 0, 260); L.addColorStop(0, 'rgb(110,48,40)'); L.addColorStop(.62, 'rgb(150,70,50)'); L.addColorStop(.63, 'rgb(90,54,36)'); L.addColorStop(1, 'rgb(200,140,90)'); g.fillStyle = L; g.fillRect(0, 0, 400, 260);
    for (let y = 10; y < 150; y += 20) for (let x = (y / 20 % 2) * 10; x < 400; x += 20) { g.fillStyle = 'rgba(220,160,100,.25)'; g.beginPath(); g.ellipse(x, y, 3, 6, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,248,230,.9)'; g.fillRect(20 + i * 96, 170, 70, 24); g.fillStyle = 'rgba(220,210,190,.9)'; g.fillRect(20 + i * 96, 190, 70, 6); g.fillStyle = 'rgba(70,40,30,.6)'; g.fillRect(28 + i * 96, 194, 6, 50); g.fillRect(76 + i * 96, 194, 6, 50); g.fillStyle = 'rgb(255,220,140)'; g.fillRect(52 + i * 96, 156, 4, 14);
      const vg = g.createRadialGradient(54 + i * 96, 156, 0, 54 + i * 96, 156, 26); vg.addColorStop(0, 'rgba(255,220,150,.5)'); vg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = vg; g.fillRect(28 + i * 96, 130, 52, 52); }
    const lg = g.createRadialGradient(200, 40, 0, 200, 40, 70); lg.addColorStop(0, 'rgba(255,236,170,.95)'); lg.addColorStop(.3, 'rgba(255,220,150,.5)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = lg; g.fillRect(130, 0, 140, 110); BRX.salaVista = T; }
  /* la sala de verdad: parqué gastado por los camareros, papel y boiserie, techo de yeso */
  BRX.suelo = matParquet(1200, 750, { seed: 964, path: [600, 750, 900, 0, 260] }); texDesgaste(BRX.suelo, { seed: 14, ao: [50, 0, 50, 50], aoA: .45, manchas: 6, manchaR: 50 }); texShade(BRX.suelo, [150, 100, 70], .16);
  BRX.papel = bruPapel(1200, 970); BRX.papelL = bruPapel(750, 973);
  BRX.techo = matPlaster(1200, 750, { seed: 966, c: [236, 222, 200] }); texDesgaste(BRX.techo, { seed: 15, ao: [40, 40, 40, 40], aoA: .35 });
  { const g = BRX.techo.g; for (let k = 4; k > 0; k--) { g.strokeStyle = `rgba(${k % 2 ? '255,250,240' : '150,130,110'},.5)`; g.lineWidth = 2; g.beginPath(); g.arc(600, 750 - 560 + 150, k * 14, 0, TAU); g.stroke(); } }   // el florón de la araña
  BRX.cortina = matVelvet(80, 290, { seed: 971, c: [110, 24, 34], folds: 4 }); texDesgaste(BRX.cortina, { seed: 16, ao: [16, 0, 8, 8], aoA: .4 });
  /* el cuadro de la sala: el muelle viejo con la bruma */
  { const T = tex(120, 80, 2), g = T.g, gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, 'rgb(200,206,214)'); gr.addColorStop(.55, 'rgb(236,226,210)'); gr.addColorStop(.56, 'rgb(90,120,140)'); gr.addColorStop(1, 'rgb(60,90,110)'); g.fillStyle = gr; g.fillRect(0, 0, 120, 80);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 40, 120, 6); g.fillStyle = 'rgb(70,56,46)'; g.fillRect(10, 44, 50, 4); for (let x = 12; x < 60; x += 9) g.fillRect(x, 44, 2, 14);   // el muelle
    g.fillStyle = 'rgb(176,60,50)'; g.beginPath(); g.moveTo(74, 52); g.lineTo(100, 52); g.lineTo(96, 58); g.lineTo(78, 58); g.closePath(); g.fill(); g.fillStyle = 'rgb(240,236,226)'; g.beginPath(); g.moveTo(86, 30); g.lineTo(86, 51); g.lineTo(98, 51); g.closePath(); g.fill();   // la barca
    g.strokeStyle = 'rgb(176,136,64)'; g.lineWidth = 6; g.strokeRect(3, 3, 114, 74); g.strokeStyle = 'rgba(255,240,200,.6)'; g.lineWidth = 1; g.strokeRect(1, 1, 118, 78); wcTex(g, T.c.width, T.c.height, .2, .2); BRX.cuadro = T; }
}
/* una sombra multiplicada sobre un polígono 3D */
function bruMul(pts, col) { const P = poly3(pts); if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = col; ctx.fill(P); ctx.restore(); }
/* un palo con volumen (cil3) si se ve grueso; si no, una línea */
function bruVara(a, b, r, col, o = {}) { const s = PS(Math.min(a[2], b[2])); if (r * s * U > 2.2) cil3(a, b, r, col, { shine: o.shine ?? .6 }); else bruLinea(a, b, r * 2, col); }
/* una línea en el mundo, con su grosor en cm */
function bruLinea(a, b, w, c) { const p = PJ(...a), q = PJ(...b); ctx.strokeStyle = typeof c === 'string' ? c : cssc(c); ctx.lineWidth = Math.max(1, w * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
const bruPoly = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = typeof c === 'string' ? c : cssc(c); ctx.fill(P); } return P; };
/* la luz de la hora: [hora, cielo arriba, cielo abajo, mar, noche 0…1] */
const BRU_SKY = [[6, [120, 140, 190], [250, 200, 170], [90, 120, 150], .3], [9, [120, 178, 228], [214, 232, 240], [70, 130, 170], 0], [17, [110, 170, 226], [230, 236, 240], [70, 130, 170], 0],
  [19.5, [90, 90, 150], [250, 170, 130], [80, 90, 130], .2], [21, [20, 26, 60], [60, 60, 110], [24, 34, 60], .8], [25, [12, 16, 40], [30, 36, 70], [14, 20, 40], .9]];
function bruLuz(h) { let i = 0; while (i < BRU_SKY.length - 2 && h > BRU_SKY[i + 1][0]) i++; const A = BRU_SKY[i], B = BRU_SKY[i + 1], u = sm(clamp((h - A[0]) / (B[0] - A[0])));
  return { top: mixc(A[1], B[1], u), bot: mixc(A[2], B[2], u), mar: mixc(A[3], B[3], u), noche: lerp(A[4], B[4], u) }; }
/* ---------- el paseo ---------- */
function drawBruma(t, o = {}) {
  lightsBegin(); T0();
  const h = o.hour ?? 10, L = bruLuz(h), N = L.noche, mist = o.mist ?? clamp(1 - (h - 6) / 4) * .9 + .15, hz = PJ(0, 0, 1e6)[1];
  /* cielo y mar */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = toPx([0, hz])[1], sk = ctx.createLinearGradient(0, 0, 0, top); sk.addColorStop(0, cssc(L.top)); sk.addColorStop(1, cssc(L.bot)); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, top + 2);
  const shore = toPx(PJ(0, 0, BRU.SEA))[1], ms = ctx.createLinearGradient(0, top, 0, shore); ms.addColorStop(0, cssc(shc(L.mar, .15))); ms.addColorStop(1, cssc(shc(L.mar, -.15))); ctx.fillStyle = ms; ctx.fillRect(0, top, W, Math.max(1, shore - top + 2));
  /* el muelle de piedra, entre el paseo de tablas (z 1000) y el mar: antes no se pintaba, y en esa franja quedaba lo del cuadro anterior (negra tras un fundido) */
  const dk = toPx(PJ(0, 0, 1000))[1], mg = ctx.createLinearGradient(0, shore, 0, dk); mg.addColorStop(0, cssc(shc(mixc([168, 160, 146], L.bot, .3), -.45 * N))); mg.addColorStop(1, cssc(shc(mixc([122, 112, 100], L.bot, .15), -.45 * N)));
  ctx.fillStyle = mg; ctx.fillRect(0, shore - 1, W, Math.max(1, dk - shore + 4));
  /* el sol que se pone en el mar (y, de noche, la luna): el disco y su reguero de destellos sobre el agua, que se mecen con t */
  const ss = clamp(1 - Math.abs(h - 19.2) / 1.7), lu = clamp((N - .5) * 2.5), sx = toPx(PJ(1600, 0, 40000))[0];
  for (const [a, col, r, y0, x] of [[ss, '255,196,120', 40, top - 24 * U * (1 - ss), sx], [lu, '236,240,255', 24, top - 150 * U, sx - 260 * U]]) { if (a < .02) continue;
    const ry = y0 - r * U * .3, gl = ctx.createRadialGradient(x, ry, 0, x, ry, r * U * 5); gl.addColorStop(0, `rgba(${col},${.45 * a})`); gl.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gl; ctx.fillRect(x - r * U * 5, ry - r * U * 5, r * U * 10, r * U * 10);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip(); ctx.fillStyle = `rgba(${col},${.95 * a})`; ctx.beginPath(); ctx.arc(x, ry, r * U * .8, 0, TAU); ctx.fill(); ctx.restore();
    for (let i = 0; i < 16; i++) { const u = i / 15, y = lerp(top + 2, shore - 4, u * u), w = (6 + u * 60) * U * (.5 + .5 * Math.sin(t * 1.7 + i * 2.3)); ctx.fillStyle = `rgba(${col},${a * (.55 - u * .3)})`; ctx.fillRect(x - w / 2 + Math.sin(t * .9 + i) * 6 * U * u, y, w, Math.max(1, (1 + u * 2) * U * .6)); } }
  ctx.restore(); T0();
  /* el muelle empedrado (si se ve), la espuma donde el mar rompe contra la escollera y el pretil de sillería con sus norays */
  if (BRX.muelle) for (let k = Math.floor((CAM.x - 6000) / 1400); k * 1400 < CAM.x + 6000; k++) hplane(BRX.muelle, k * 1400, k * 1400 + 1400, 1000, BRU.SEA - 40, 0, { a: 1 - N * .3 });
  { const fa = (.4 + .25 * Math.sin(t * .9)) * (1 - N * .5); ctx.strokeStyle = cssc([250, 252, 255], fa); for (let k = 0; k < 3; k++) { const z = BRU.SEA + 8 + k * 26 + ((t * 18 + k * 9) % 26); ctx.lineWidth = Math.max(1, (3 - k) * 1.4 * PS(z)); ctx.beginPath();
      for (let x = CAM.x - 6000; x <= CAM.x + 6000; x += 120) { const p = PJ(x, -1, z + Math.sin(x * .004 + t * 1.3 + k) * 8); x === CAM.x - 6000 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
    for (let i = 0; i < 26; i++) { const per = 3 + hsh(i, 5) * 3, u = (((t + hsh(i, 6) * per) % per) + per) % per / per; if (u > .45) continue; const x = CAM.x + (hsh(i, 7) - .5) * 7000, p = PJ(x, -u * 60, BRU.SEA + 4), s = PS(BRU.SEA), r = (6 + u * 40) * s; ctx.fillStyle = cssc([250, 252, 255], (.5 - u) * fa * 1.4); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.4, r * .8, 0, 0, TAU); ctx.fill(); } }   // los rociones contra el muelle
  if (BRX.pretil) for (let k = Math.floor((CAM.x - 6000) / 1400); k * 1400 < CAM.x + 6000; k++) vplane(BRX.pretil, [k * 1400, BRU.SEA - 40], [k * 1400 + 1400, BRU.SEA - 40], -30, 0);
  else bruPoly([[-6000, -24, BRU.SEA - 40], [6000, -24, BRU.SEA - 40], [6000, 0, BRU.SEA - 40], [-6000, 0, BRU.SEA - 40]], mixc([200, 194, 180], L.bot, .25));
  bruPoly([[CAM.x - 6000, -30, BRU.SEA - 40], [CAM.x + 6000, -30, BRU.SEA - 40], [CAM.x + 6000, -30, BRU.SEA - 52], [CAM.x - 6000, -30, BRU.SEA - 52]], mixc([214, 206, 190], L.bot, .2));   // la albardilla
  if (N > .05) bruMul([[CAM.x - 6000, -30, BRU.SEA - 40], [CAM.x + 6000, -30, BRU.SEA - 40], [CAM.x + 6000, 0, BRU.SEA - 40], [CAM.x - 6000, 0, BRU.SEA - 40]], cssc(mixc([255, 255, 255], [120, 120, 160], N * .6)));
  for (let x = Math.floor((CAM.x - 4000) / 700) * 700; x < CAM.x + 4000; x += 700) { const p = PJ(x, -30, BRU.SEA - 80), s = PS(BRU.SEA - 80); ctx.fillStyle = 'rgba(30,26,30,.35)'; ctx.beginPath(); ctx.ellipse(p[0] + 4 * s, p[1] + 30 * s, 16 * s, 5 * s, 0, 0, TAU); ctx.fill(); cil3([x, 0, BRU.SEA - 80], [x, -30, BRU.SEA - 80], 9, [46, 48, 52], { shine: .7 }); ctx.fillStyle = 'rgb(56,58,62)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 13 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
  if (N > .4) for (let i = 0; i < 40; i++) { const p = [(hsh(i, 1) - .5) * SW, hsh(i, 2) * (hz + 500) - 500]; if (p[1] > hz - 10) continue; ctx.fillStyle = `rgba(255,255,240,${(N - .4) * (.4 + .6 * Math.abs(Math.sin(t + i)))})`; ctx.fillRect(p[0], p[1], 2, 2); }
  for (let k = 0; k < 5; k++) { const z = lerp(9000, BRU.SEA + 200, ((t / 8 + k / 5) % 1)), a = .25 * Math.sin(((t / 8 + k / 5) % 1) * PI); ctx.strokeStyle = `rgba(250,252,255,${a})`; ctx.lineWidth = Math.max(.8, 2 * PS(z)); ctx.beginPath(); for (let x = CAM.x - 6000; x <= CAM.x + 6000; x += 300) { const p = PJ(x, 0, z + Math.sin(x * .002 + t) * 30); x === CAM.x - 6000 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } ctx.stroke(); }
  /* una barca de pesca fondeada, meciéndose en la bruma */
  { const z = 5200, x = 2600, p = PJ(x, 0, z), s = PS(z), rk = Math.sin(t * .9) * .05; if (p[0] > -SW / 2 - 100 && p[0] < SW / 2 + 100) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rk); ctx.fillStyle = cssc(mixc([176, 60, 50], L.mar, .3 + mist * .3)); ctx.beginPath(); ctx.moveTo(-160 * s, -30 * s); ctx.lineTo(160 * s, -30 * s); ctx.lineTo(120 * s, 6 * s); ctx.lineTo(-130 * s, 6 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = cssc(mixc([240, 236, 226], L.mar, .3 + mist * .3)); ctx.fillRect(-40 * s, -80 * s, 70 * s, 50 * s); ctx.fillRect(-4 * s, -200 * s, 6 * s, 120 * s); ctx.restore(); } }
  /* los árboles del parque, a la izquierda, al fondo */
  if (typeof PKX !== 'undefined' && PKX.trees) for (let k = 0; k < 4; k++) bill(PKX.trees[k % PKX.trees.length], -2600 - k * 520, 0, 1400 + k * 140, { a: .9 });
  /* el paseo de tablas, su canto (con su sombra) y las farolas de hierro (de noche, con su cono y sus polillas) */
  for (let k = Math.floor((CAM.x - 4800) / 1200); k * 1200 < CAM.x + 4800; k++) hplane(BRX.deck, k * 1200, k * 1200 + 1200, 250, 1000, 0);
  bruPoly([[-6000, 0, 1000], [6000, 0, 1000], [6000, 14, 1000], [-6000, 14, 1000]], [96, 72, 52]); bruPoly([[-6000, 0, 1000], [6000, 0, 1000], [6000, 2, 1000], [-6000, 2, 1000]], [190, 166, 130]);
  const kF = clamp((N - .15) * 1.6), FAR = [];
  BRU.LAMPS.forEach(x => put(960, () => { if (typeof farola3D === 'function') { sombraContacto(x - 10, x + 10, 950, 970, { y: 0, r: 14, a: .45, round: true, n: 2 }); farola3D(t, x, 960, { h: 372, k: kF * parpadeo(t, x * .01, 'bombilla'), rf: 200, glow: 200, vol: .1 }); if (kF > .02) FAR.push(x); return; }
    bruLinea([x, 0, 960], [x, -360, 960], 8, [40, 46, 50]); bruLinea([x, -360, 960], [x + 40, -380, 960], 5, [40, 46, 50]); const p = PJ(x + 46, -372, 960), s = PS(960);
    ctx.fillStyle = N > .3 ? 'rgb(255,226,160)' : 'rgb(220,214,190)'; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * s, 0, TAU); ctx.fill(); if (N > .2) LGT(p[0], p[1] + 120 * s, 300 * s, '255,214,150', N * .9); }));
  /* Brasa y Bruma */
  put(BRU.ZF + 300, () => bruFachada(t, N, L));
  /* la terraza, con su barandilla al mar, las mesas y los farolillos */
  put(BRU.TER.z0, () => bruTerraza(t, N));
  /* la bruma del mar: bandas blancas que se arrastran despacio, más espesas lejos (cada una en su profundidad: detrás del restaurante) */
  if (mist > .02) for (let i = 0; i < 6; i++) { const z = lerp(BRU.SEA + 200, 4000, i / 5); put(z, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const y = toPx(PJ(0, -40, z))[1], h_ = 40 * U * (1 + i * .2);
    const g = ctx.createLinearGradient(0, y - h_, 0, y + h_); g.addColorStop(0, 'rgba(240,244,248,0)'); g.addColorStop(.5, `rgba(240,244,248,${mist * .3})`); g.addColorStop(1, 'rgba(240,244,248,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - h_, W, 2 * h_); ctx.restore(); T0(); }); }
  /* y la bruma baja que se arrastra sobre el agua junto al muelle (manchas que derivan) */
  if (mist > .25) put(BRU.SEA + 120, () => brumaSuelo(t, { x0: CAM.x - 4000, x1: CAM.x + 4000, z0: BRU.SEA + 60, z1: 3400 }, { a: mist * .22, n: 9, y: -10, seed: 21 }));
  if (o.items) o.items(put, t);
  flush();
  /* los conos de las farolas en el aire */
  if (typeof conoVol === 'function') for (const L_ of VOLS) conoVol(L_);
  if (o.fx) o.fx(t);
  if (N > .05) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [90, 100, 160], N * .8)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
/* la fachada: ladrillo, cornisa blanca, tejado de cobre con su verdín, chimenea con humo, ventanales de la sala, la puerta bajo el toldo y el rótulo */
function bruFachada(t, N, L = bruLuz(12)) {
  const { ZF, X0, X1, EAVE, RIDGE, DOOR, CHIM } = BRU, D = 420, sky = mixc(L.top, L.bot, .6);
  /* el costado que se ve (si la cámara está a la derecha), con la sombra de la esquina */
  if (CAM.x > X1) { bruPoly([[X1, EAVE, ZF], [X1, EAVE, ZF + D], [X1, 0, ZF + D], [X1, 0, ZF]], [120, 70, 56]); bruMul([[X1, EAVE, ZF], [X1, EAVE, ZF + D], [X1, 0, ZF + D], [X1, 0, ZF]], 'rgba(180,170,200,.6)'); }
  vplane(BRX.brick, [X0, ZF], [X1, ZF], EAVE, 0);
  /* el pie de la fachada: zócalo de piedra con su sombra en las tablas */
  if (typeof zocalo3D === 'function') { zocalo3D([X0, ZF - 1], [X1, ZF - 1], { h: 36, d: 6, col: [176, 170, 156] }); rinconSombra([X0, ZF - 7], [X1, ZF - 7], { h: 0, d: 40, a: .3 }); }
  /* tejado de cobre: el faldón delantero (chapa con juntas y verdín) */
  const RA = [X0 - 40, RIDGE, ZF + D / 2], RB = [X1 + 40, RIDGE, ZF + D / 2], RC = [X1 + 40, EAVE - 6, ZF - 30], RD = [X0 - 40, EAVE - 6, ZF - 30];
  if (BRX.cobre) { quad3T(BRX.cobre, RA, RB, RC, RD, { nu: 4, nv: 2 }); if (N > .05) bruMul([RA, RB, RC, RD], cssc(mixc([255, 255, 255], [150, 150, 180], N * .5))); }
  else { const R = bruPoly([RD, RC, RB, RA], [184, 104, 60]); if (R) { ctx.save(); ctx.clip(R); for (let x = X0 - 40; x < X1 + 40; x += 46) bruLinea([x, EAVE - 6, ZF - 30], [x, RIDGE, ZF + D / 2], 3, [150, 80, 46]); ctx.restore(); } }
  /* la cornisa con volumen (y la sombra que echa en el ladrillo) bajo el canalón */
  if (typeof cornisa3D === 'function') cornisa3D([X0 - 20, ZF], [X1 + 20, ZF], EAVE, { h: 22, d: 16, sh: 26, col: [236, 230, 214] });
  bruPoly([[X0 - 46, EAVE - 14, ZF - 34], [X1 + 46, EAVE - 14, ZF - 34], [X1 + 46, EAVE + 6, ZF - 34], [X0 - 46, EAVE + 6, ZF - 34]], [236, 230, 214]);
  bruVara([X1 + 30, EAVE + 2, ZF - 24], [X1 + 30, 0, ZF - 24], 4, [120, 140, 130]);   // la bajante de cobre
  /* la chimenea y su humo (el binchotan) */
  box3({ x0: CHIM - 50, x1: CHIM + 50, y0: RIDGE - 120, y1: EAVE, z0: ZF + 80, z1: ZF + 160 }, { front: [130, 70, 54], right: [100, 54, 42], left: [100, 54, 42], top: [60, 40, 36] });
  box3({ x0: CHIM - 58, x1: CHIM + 58, y0: RIDGE - 132, y1: RIDGE - 120, z0: ZF + 72, z1: ZF + 168 }, { front: [150, 140, 126], right: [120, 110, 100], left: [120, 110, 100], top: [90, 84, 80] });
  if (typeof humoSube === 'function') humoSube(t, CHIM, RIDGE - 140, ZF + 120, { n: 9, per: 5, h: 520, r: 90, wx: 160, a: .32, col: [206, 206, 212], seed: 7 });
  else for (let i = 0; i < 6; i++) { const u = ((t * .25 + i / 6) % 1), p = PJ(CHIM + Math.sin(u * 5 + i) * 40 + u * 120, RIDGE - 140 - u * 500, ZF + 120), s = PS(ZF + 120); ctx.fillStyle = `rgba(200,200,205,${.35 * (1 - u)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (30 + u * 70) * s, 0, TAU); ctx.fill(); }
  /* la brasa de la chimenea: un resplandor naranja en la boca y unas pavesas que suben (se ven más al caer la tarde) */
  { const b = PJ(CHIM, RIDGE - 124, ZF + 120), s = PS(ZF + 120), k = .25 + .75 * N; LGT(b[0], b[1], 150 * s, '255,120,50', k * (.5 + .12 * Math.sin(t * 7) + .08 * Math.sin(t * 11.3)));
    for (let i = 0; i < 7; i++) { const u = (t * .4 + hsh(i, 41)) % 1, p = PJ(CHIM + (hsh(i, 42) - .5) * 70 + Math.sin(u * 9 + i) * 20, RIDGE - 130 - u * 360, ZF + 120); ctx.fillStyle = `rgba(255,${150 + 60 * hsh(i, 43) | 0},70,${k * (1 - u)})`; ctx.fillRect(p[0], p[1], Math.max(1, 3 * s), Math.max(1, 3 * s)); } }
  /* los ventanales de la sala (planta baja): la sala detrás del cristal, el reflejo del cielo, la carpintería con volumen y el alféizar de piedra */
  for (const [a, b] of [[X0 + 80, X0 + 420], [DOOR[1] + 80, X1 - 80]]) { vplane(BRX.salaVista, [a, ZF - 1], [b, ZF - 1], -300, -60, { n: 1 }); bruPoly([[a, -300, ZF - 2], [b, -300, ZF - 2], [b, -60, ZF - 2], [a, -60, ZF - 2]], 'rgba(255,240,210,.12)');
    if (typeof reflejoVidrio === 'function') reflejoVidrio([[a, -300, ZF - 2], [b, -300, ZF - 2], [b, -60, ZF - 2], [a, -60, ZF - 2]], { sky, band: .3 + (a > 0 ? .25 : 0), a: 1 - N * .85 });
    bruMul([[a, -300, ZF - 2], [b, -300, ZF - 2], [b, -276, ZF - 2], [a, -276, ZF - 2]], 'rgba(60,50,60,.45)');   // la sombra del dintel en el cristal
    for (const x of [a, (a + b) / 2, b]) bruVara([x, -300, ZF - 4], [x, -60, ZF - 4], 3.5, [40, 60, 50]); bruVara([a, -300, ZF - 4], [b, -300, ZF - 4], 4, [40, 60, 50]);
    box3({ x0: a - 14, x1: b + 14, y0: -60, y1: -50, z0: ZF - 16, z1: ZF }, { front: [222, 216, 200], top: [240, 236, 222], left: [200, 194, 180], right: [200, 194, 180] }); if (typeof rinconSombra === 'function') rinconSombra([a - 14, ZF - .5], [b + 14, ZF - .5], { y: -50, h: 24, d: 0, a: .35 });
    box3({ x0: a - 10, x1: b + 10, y0: -318, y1: -300, z0: ZF - 6, z1: ZF }, { front: [196, 120, 96], bottom: [120, 70, 56] });   // el dintel de ladrillo a sardinel
    const c = PJ((a + b) / 2, -180, ZF), s = PS(ZF); LGT(c[0], c[1], 240 * s, '255,200,130', .35 + N * .4); }
  /* las ventanas de arriba: de día oscuras y con el cielo, de noche alguna encendida; con su alféizar y su reguero */
  for (let x = X0 + 120, i = 0; x < X1 - 60; x += 220, i++) { const lit = N > .4 && hsh(i, 3) < .6, P = [[x, -500, ZF - 1], [x + 110, -500, ZF - 1], [x + 110, -380, ZF - 1], [x, -380, ZF - 1]];
    bruPoly(P, lit ? 'rgb(240,200,130)' : cssc(mixc([60, 74, 84], [30, 34, 50], N))); if (!lit && typeof reflejoVidrio === 'function') reflejoVidrio(P, { sky, band: .25 + (i % 3) * .2, a: 1 - N * .8 });
    if (lit) { const c = PJ(x + 55, -440, ZF), s = PS(ZF); LGT(c[0], c[1], 160 * s, '255,200,130', .4 * N); }
    bruVara([x + 55, -500, ZF - 2], [x + 55, -380, ZF - 2], 2.5, [236, 230, 214]); bruVara([x, -440, ZF - 2], [x + 110, -440, ZF - 2], 2.5, [236, 230, 214]);
    box3({ x0: x - 8, x1: x + 118, y0: -380, y1: -372, z0: ZF - 12, z1: ZF }, { front: [222, 216, 200], top: [240, 236, 222] }); }
  /* la puerta (madera verde botella con cristales), el toldo con su sombra y el rótulo en relieve */
  bruPoly([[DOOR[0], -250, ZF - 2], [DOOR[1], -250, ZF - 2], [DOOR[1], 0, ZF - 2], [DOOR[0], 0, ZF - 2]], [40, 60, 50]);
  for (const [xa, xb] of [[DOOR[0] + 14, (DOOR[0] + DOOR[1]) / 2 - 6], [(DOOR[0] + DOOR[1]) / 2 + 6, DOOR[1] - 14]]) { const P = [[xa, -236, ZF - 3], [xb, -236, ZF - 3], [xb, -70, ZF - 3], [xa, -70, ZF - 3]]; bruPoly(P, N > .3 ? 'rgb(240,190,120)' : 'rgb(160,120,80)'); if (typeof reflejoVidrio === 'function') reflejoVidrio(P, { sky, band: .4, a: 1 - N * .85 }); bruPoly([[xa, -60, ZF - 3], [xb, -60, ZF - 3], [xb, -10, ZF - 3], [xa, -10, ZF - 3]], [32, 50, 42]); }
  for (const xx of [(DOOR[0] + DOOR[1]) / 2 - 18, (DOOR[0] + DOOR[1]) / 2 + 18]) bruVara([xx, -150, ZF - 8], [xx, -100, ZF - 8], 1.6, [206, 170, 96]);   // los tiradores de latón
  bruMul([[DOOR[0] - 60, -270, ZF - 2.5], [DOOR[1] + 60, -270, ZF - 2.5], [DOOR[1] + 60, -190, ZF - 2.5], [DOOR[0] - 60, -190, ZF - 2.5]], 'rgba(60,50,70,.42)');   // la sombra del toldo en la fachada
  bruPoly([[DOOR[0] - 50, -270, ZF - 2], [DOOR[1] + 50, -270, ZF - 2], [DOOR[1] + 70, -230, ZF - 110], [DOOR[0] - 70, -230, ZF - 110]], [28, 52, 44]);
  for (let x = DOOR[0] - 50; x < DOOR[1] + 50; x += 30) bruLinea([x, -270, ZF - 3], [x + (x - (DOOR[0] + DOOR[1]) / 2) * .1, -230, ZF - 110], 2, [20, 40, 34]);   // las costuras de la lona
  for (let x = DOOR[0] - 70; x < DOOR[1] + 70; x += 30) { const sw = Math.sin(t * 2.2 + x * .05) * 2 * (typeof vientoAt === 'function' ? vientoAt(t, x) : .5); bruLinea([x, -230, ZF - 110], [x + sw, -212, ZF - 112], 5, [206, 170, 96]); }   // el flequillo del toldo, al viento
  box3({ x0: DOOR[0] - 150, x1: DOOR[1] + 150, y0: -420, y1: -330, z0: ZF - 10, z1: ZF - 1 }, { top: [40, 66, 56], bottom: [16, 30, 26], left: [22, 40, 34], right: [22, 40, 34] });
  bruMul([[DOOR[0] - 144, -414, ZF - 1], [DOOR[1] + 156, -414, ZF - 1], [DOOR[1] + 156, -318, ZF - 1], [DOOR[0] - 144, -318, ZF - 1]], 'rgba(50,40,50,.45)');   // la sombra del rótulo en el ladrillo
  vplane(BRX.sign, [DOOR[0] - 150, ZF - 10], [DOOR[1] + 150, ZF - 10], -420, -330, { n: 1 });
  /* de noche, dos focos de latón sobre el rótulo y su luz cálida en el ladrillo */
  for (const x of [DOOR[0] - 90, DOOR[1] + 90]) { bruVara([x, -440, ZF - 4], [x, -460, ZF - 40], 2, [196, 150, 74]); const p = PJ(x, -460, ZF - 40), s = PS(ZF); ctx.fillStyle = N > .3 ? 'rgb(255,236,180)' : 'rgb(150,120,70)'; ctx.fillRect(p[0] - 5 * s, p[1] - 3 * s, 10 * s, 6 * s); }
  if (N > .15) { const c = PJ((DOOR[0] + DOOR[1]) / 2, -390, ZF), s = PS(ZF); LGT(c[0], c[1], 320 * s, '255,206,140', N * .55); }
  /* la pizarra del menú junto a la puerta, con lo que hay hoy */
  { const x0 = DOOR[1] + 104, z = ZF - 26, P = [[x0, -150, z], [x0 + 56, -150, z], [x0 + 60, -6, z], [x0 - 4, -6, z]]; sombraContacto(x0 - 6, x0 + 62, z - 14, z + 6, { y: 0, r: 10, a: .35 }); bruPoly(P, [110, 80, 54]); bruPoly([[x0 + 5, -144, z - .5], [x0 + 51, -144, z - .5], [x0 + 53, -60, z - .5], [x0 + 3, -60, z - .5]], [38, 44, 42]);
    const s = PS(z), a = PJ(x0 + 28, -134, z - 1); if (s * U > .35) { ctx.fillStyle = 'rgba(240,236,226,.85)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ['HOY', 'Lubina', 'a la brasa', 'Tarta de', 'ciruela'].forEach((l, k) => ctx.fillText(l, a[0], a[1] + k * 13 * s)); } }
  /* macetas con boj a los lados de la puerta: tiesto con volumen y la bola de boj con su luz */
  for (const x of [DOOR[0] - 60, DOOR[1] + 60]) { sombraContacto(x - 22, x + 22, ZF - 50, ZF - 10, { y: 0, r: 16, a: .45 }); box3({ x0: x - 22, x1: x + 22, y0: -50, y1: 0, z0: ZF - 50, z1: ZF - 10 }, { front: [80, 80, 84], top: [60, 60, 64], left: [64, 64, 68], right: [64, 64, 68] });
    const p = PJ(x, -80, ZF - 30), s = PS(ZF), g = ctx.createRadialGradient(p[0] - 12 * s, p[1] - 12 * s, 2 * s, p[0], p[1], 36 * s); g.addColorStop(0, 'rgb(110,160,90)'); g.addColorStop(.6, 'rgb(60,110,60)'); g.addColorStop(1, 'rgb(36,70,40)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 34 * s, 0, TAU); ctx.fill();
    for (let k = 0; k < 18; k++) { const a = hsh(k, x) * TAU, rr = hsh(k, x + 1) * 30 * s; ctx.fillStyle = `rgba(${k % 2 ? '160,200,120' : '30,60,34'},.5)`; ctx.fillRect(p[0] + Math.cos(a) * rr, p[1] + Math.sin(a) * rr, 2.4 * s, 2.4 * s); } }
}
/* la terraza: tarima, barandilla, mesas con mantel y las cuerdas de farolillos */
function bruTerraza(t, N) {
  const T = BRU.TER, y = T.y;
  sombraContacto(T.x0, T.x1, T.z0, T.z1, { y: 0, r: 30, a: .35 });
  box3({ x0: T.x0, x1: T.x1, y0: y, y1: 0, z0: T.z0, z1: T.z1 }, { front: [120, 92, 64], left: [100, 76, 54], right: [100, 76, 54] }); hplane(BRX.terr, T.x0, T.x1, T.z0, T.z1, y);
  { const e = poly3([[T.x0, y, T.z0], [T.x1, y, T.z0], [T.x1, y + 3, T.z0], [T.x0, y + 3, T.z0]]); if (e) { ctx.fillStyle = 'rgba(255,240,220,.3)'; ctx.fill(e); } }   // el canto de la tarima
  for (let x = T.x0 + 40; x < T.x1; x += 120) { const p = poly3([[x, y + 6, T.z0 - .5], [x + 8, y + 6, T.z0 - .5], [x + 8, 0, T.z0 - .5], [x, 0, T.z0 - .5]]); if (p) { ctx.fillStyle = 'rgba(60,40,28,.35)'; ctx.fill(p); } }   // las juntas del faldón
  /* la barandilla blanca al mar (balaustres, pasamanos con volumen) y la sombra que echa sobre las tablas */
  bruMul([[T.x0, y, T.z1 - 2], [T.x1, y, T.z1 - 2], [T.x1, y, T.z1 - 30], [T.x0, y, T.z1 - 30]], 'rgba(120,110,130,.4)');
  for (let x = T.x0; x <= T.x1; x += 100) bruVara([x, y, T.z1], [x, y - 100, T.z1], 2.6, [236, 232, 220]); bruVara([T.x0, y - 100, T.z1], [T.x1, y - 100, T.z1], 3.4, [240, 236, 226]); bruVara([T.x0, y - 50, T.z1], [T.x1, y - 50, T.z1], 1.6, [226, 222, 210]);
  const postes = [[T.x0 + 20, T.z0 + 20], [T.x1 - 20, T.z0 + 20], [T.x0 + 20, T.z1 - 20], [T.x1 - 20, T.z1 - 20]];
  for (const [x, z] of postes) { sombraContacto(x - 6, x + 6, z - 6, z + 6, { y, r: 10, a: .4, round: true, n: 2 }); bruVara([x, y, z], [x, y - 300, z], 3, [60, 56, 52]); }
  BRU.MESAS.forEach(([x, z], i) => { bruMesa(x, z, y, t, i); });
  /* farolillos: dos cuerdas en arco, de poste a poste */
  for (const [A, B] of [[postes[0], postes[1]], [postes[2], postes[3]]]) { const P = []; for (let k = 0; k <= 12; k++) { const u = k / 12; P.push([lerp(A[0], B[0], u), y - 300 + Math.sin(u * PI) * 60, lerp(A[1], B[1], u)]); }
    ctx.strokeStyle = 'rgba(40,40,40,.7)'; ctx.lineWidth = 1; ctx.beginPath(); P.forEach((q, k) => { const p = PJ(...q); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    P.forEach((q, k) => { if (k % 2) return; const sw = Math.sin(t * 1.3 + k * .9 + q[2] * .01) * 4, p = PJ(q[0] + sw, q[1] + 14, q[2]), s = PS(q[2]), c = ['255,214,120', '255,150,120', '255,236,180'][k % 3], fk = .65 + .35 * N * parpadeo(t, k + q[2] * .01, 'bombilla');
      ctx.strokeStyle = 'rgba(40,40,40,.6)'; ctx.lineWidth = 1; ctx.beginPath(); const a = PJ(...q); ctx.moveTo(a[0], a[1]); ctx.lineTo(p[0], p[1] - 8 * s); ctx.stroke();
      ctx.fillStyle = `rgba(${c},${fk})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(p[0] - 2.5 * s, p[1] - 3 * s, 1.6 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(60,40,30,.5)'; ctx.fillRect(p[0] - 4 * s, p[1] - 10 * s, 8 * s, 2 * s);
      if (N > .2) LGT(p[0], p[1], 64 * s, c, N * .5); }); }
}
/* una mesa redonda con mantel, dos sillas de forja, una vela y dos copas (y su sombra en el suelo; las servilletas se mueven con el viento fuera) */
function bruMesa(x, z, y = 0, t = 0, i = -1) {
  const out = y < 0, s = PS(z);
  if (typeof sombraContacto === 'function') sombraContacto(x - 80, x + 80, z - 24, z + 24, { y, r: 26, a: .42, round: true, n: 2 });   // la mesa y sus dos sillas, en una sola mancha
  for (const dx of [-60, 60]) { const sx = x + dx + (dx > 0 ? 16 : -16); bruVara([sx, y - 46, z + 10], [sx, y - 96, z + 14], 1.6, [50, 50, 54]); bruVara([sx, y - 96, z + 14], [sx, y - 96, z - 10], 1.4, [50, 50, 54]);   // el respaldo
    box3({ x0: x + dx - 18, x1: x + dx + 18, y0: y - 46, y1: y - 40, z0: z - 14, z1: z + 18 }, { front: [50, 50, 54], top: [70, 70, 74] }); for (const ox of [-14, 14]) bruVara([x + dx + ox, y - 40, z - 10], [x + dx + ox * 1.1, y, z - 12], 1.4, [50, 50, 54]); }
  /* el pie de hierro, el faldón del mantel (con sus pliegues y la sombra del sobre) y el sobre */
  bruVara([x, y - 58, z], [x, y, z], 3, [46, 44, 48]); { const b = PJ(x, y, z); ctx.fillStyle = 'rgb(46,44,48)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 22 * s, 6 * s, 0, 0, TAU); ctx.fill(); }
  const F = bruPoly([[x - 46, y - 76, z], [x + 46, y - 76, z], [x + 44, y - 56, z], [x - 44, y - 56, z]], [222, 216, 202]);
  if (F) { ctx.save(); ctx.clip(F); const a = PJ(x - 46, y - 76, z), b = PJ(x + 46, y - 56, z), g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(120,110,120,.35)'); g.addColorStop(.35, 'rgba(255,255,255,.15)'); g.addColorStop(1, 'rgba(110,100,110,.4)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeStyle = 'rgba(150,140,140,.45)'; ctx.lineWidth = Math.max(.6, s); for (let k = 1; k < 7; k++) { const q = PJ(x - 46 + k * 92 / 7, y - 72, z), q2 = PJ(x - 44 + k * 88 / 7, y - 56, z); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); } ctx.restore(); }
  const c = PJ(x, y - 76, z); ctx.fillStyle = 'rgb(248,245,236)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 46 * s, 16 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(160,150,130,.5)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 46 * s, 16 * s, 0, 0, PI); ctx.stroke();
  /* la vela en su vaso: la llama tiembla (parpadeo) y alumbra el mantel */
  const fk = typeof parpadeo === 'function' ? parpadeo(t, x * .013 + z * .007, 'vela') : 1, v = PJ(x, y - 90, z);
  ctx.fillStyle = 'rgba(220,236,240,.35)'; ctx.fillRect(v[0] - 5 * s, v[1] - 2 * s, 10 * s, 16 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(v[0] - 2 * s, v[1], 4 * s, 12 * s);
  ctx.fillStyle = `rgba(255,214,120,${.7 + .3 * fk})`; ctx.beginPath(); ctx.ellipse(v[0] + Math.sin(t * 5 + x) * .6 * s, v[1] - 3 * s, 1.8 * s, (2.8 + fk * 1.2) * s, 0, 0, TAU); ctx.fill();
  { const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 36 * s); g.addColorStop(0, `rgba(255,220,150,${.22 * fk})`); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(c[0], c[1], 46 * s, 16 * s, 0, 0, TAU); ctx.fill(); }
  LGT(v[0], v[1], 60 * s, '255,200,130', (.34 + .1 * fk));
  /* la terraza, servida (i = la mesa): una botella en la cubitera, dos platos con su cena humeante y la cuenta con su piedra */
  if (i >= 0) { if (i % 2 === 0) { const b = PJ(x + 30, y - 76, z + 2); ctx.fillStyle = 'rgb(176,180,186)'; ctx.fillRect(b[0] - 6 * s, b[1] - 10 * s, 12 * s, 10 * s); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(b[0] - 4 * s, b[1] - 9 * s, 2 * s, 8 * s); ctx.fillStyle = 'rgb(40,74,52)'; ctx.fillRect(b[0] - 3 * s, b[1] - 30 * s, 6 * s, 22 * s); ctx.fillRect(b[0] - 1.5 * s, b[1] - 38 * s, 3 * s, 9 * s); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(b[0] - 2 * s, b[1] - 28 * s, 1.2 * s, 16 * s); }
    for (const dx of [-22, 18]) { const q = PJ(x + dx, y - 77, z + 6); ctx.fillStyle = 'rgba(120,110,110,.25)'; ctx.beginPath(); ctx.ellipse(q[0] + 1.5 * s, q[1] + 1.5 * s, 13 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,255,252)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 13 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = i % 2 ? 'rgb(196,96,60)' : 'rgb(220,170,80)'; ctx.beginPath(); ctx.ellipse(q[0], q[1] - s, 7 * s, 2.4 * s, 0, 0, TAU); ctx.fill();
      for (let k = 0; k < 2; k++) { const u = (t * .5 + k * .5 + dx * .01 + i * .3) % 1; ctx.fillStyle = `rgba(250,250,250,${.4 * Math.sin(u * PI)})`; ctx.beginPath(); ctx.arc(q[0] + Math.sin(u * 6 + k) * 3 * s, q[1] - (6 + u * 26) * s, (2 + u * 4) * s, 0, TAU); ctx.fill(); } } }
  for (const dx of [-24, 24]) { const q = PJ(x + dx, y - 86, z - 4); ctx.strokeStyle = 'rgba(220,236,240,.8)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], q[1] + 10 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], 4 * s, 2 * s, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(q[0] - 2.5 * s, q[1] + s, 1.2 * s, 4 * s); }
  /* las servilletas dobladas sobre el borde del mantel: fuera, el viento les levanta la punta */
  for (const dx of [-38, 38]) { const w = out && typeof vientoAt === 'function' ? vientoAt(t, x + dx) : 0, fl = Math.sin(t * (4 + w * 3) + x + dx) * w, a = PJ(x + dx - 6, y - 76, z - 13), b = PJ(x + dx + 6, y - 76, z - 13), tip = PJ(x + dx + fl * 6, y - 64 - w * 8 - fl * 5, z - 15 - w * 6);
    ctx.fillStyle = 'rgb(236,232,222)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(tip[0], tip[1]); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = Math.max(.5, .6 * s); ctx.stroke(); }
}
/* ---------- la sala ---------- */
function drawBrasaSala(t, o = {}) {
  lightsBegin(); T0();
  const S = SALA_B, h = o.hour ?? 13, L = bruLuz(h), N = L.noche, ARA = { x: 0, y: -250, z: 560 }, fa = typeof parpadeo === 'function' ? parpadeo(t, 3, 'vela') : 1;
  hplane(BRX.techo, S.X0, S.X1, S.ZF, S.ZB, S.Y0); hplane(BRX.suelo, S.X0, S.X1, S.ZF, S.ZB, 0);
  vplane(BRX.papel, [S.X0, S.ZB], [S.X1, S.ZB], S.Y0, 0); vplane(BRX.papelL || BRX.papel, [S.X0, S.ZF], [S.X0, S.ZB], S.Y0, 0); vplane(BRX.papelL || BRX.papel, [S.X1, S.ZB], [S.X1, S.ZF], S.Y0, 0);
  /* molduras: la cornisa de escayola al techo, el zócalo y la sombra de los rincones */
  const WALLS = [[[S.X0, S.ZF], [S.X0, S.ZB]], [[S.X0, S.ZB], [S.X1, S.ZB]], [[S.X1, S.ZB], [S.X1, S.ZF]]];
  if (typeof cornisa3D === 'function') for (const [a, b] of WALLS) { cornisa3D(a, b, S.Y0, { h: 16, d: 12, sh: 24, col: [232, 222, 200] }); rinconSombra(a, b, { h: 26, d: 30, a: .38 }); zocalo3D(a, b, { h: 12, d: 2, col: [60, 34, 24], sombra: false }); }
  /* los ventanales del fondo: el mar, el cielo de la hora y una barca; el reflejo del cristal; la carpintería, el alféizar y las cortinas de terciopelo con su galería */
  { const [a, b] = S.WIN, z = S.ZB - 1, P = bruPoly([[a, -290, z], [b, -290, z], [b, -70, z], [a, -70, z]], L.bot); if (P) { ctx.save(); ctx.clip(P); const sea = PJ(0, -150, z)[1], s = PS(z); ctx.fillStyle = cssc(L.mar); ctx.fillRect(-SW, sea, SW * 2, 1000); ctx.fillStyle = 'rgba(240,244,248,.25)'; ctx.fillRect(-SW, sea - 12, SW * 2, 24);
      for (let k = 0; k < 6; k++) { const y = sea + (8 + k * k * 4) * s, xx = PJ(a + ((hsh(k, 2) * (b - a) + t * 6) % (b - a)), 0, z)[0]; ctx.fillStyle = `rgba(255,255,255,${.22 - k * .025})`; ctx.fillRect(xx, y, (30 + k * 10) * s, Math.max(1, s)); }
      const bp = PJ(-260 + Math.sin(t * .05) * 30, -160, z), rk = Math.sin(t * .8) * .04; ctx.save(); ctx.translate(bp[0], bp[1]); ctx.rotate(rk); ctx.fillStyle = cssc(mixc([176, 60, 50], L.mar, .4)); ctx.fillRect(-16 * s, -3 * s, 32 * s, 5 * s); ctx.fillStyle = cssc(mixc([240, 236, 226], L.mar, .4)); ctx.beginPath(); ctx.moveTo(0, -4 * s); ctx.lineTo(0, -22 * s); ctx.lineTo(12 * s, -4 * s); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.restore(); }
    if (typeof reflejoVidrio === 'function') reflejoVidrio([[a, -290, z - .5], [b, -290, z - .5], [b, -70, z - .5], [a, -70, z - .5]], { sky: N > .5 ? [255, 220, 170] : [236, 240, 244], band: .3, a: N > .5 ? .35 : .55 });
    if (N > .5) { const q = PJ(0, -250, z - .5), s = PS(z), g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 70 * s); g.addColorStop(0, 'rgba(255,226,170,.35)'); g.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - 70 * s, q[1] - 70 * s, 140 * s, 140 * s); }   // la araña reflejada de noche
    for (let x = a; x <= b + .1; x += (b - a) / 4) bruVara([x, -290, z - 2], [x, -70, z - 2], 3.5, [60, 40, 30]); bruVara([a, -180, z - 2], [b, -180, z - 2], 2.5, [60, 40, 30]);
    box3({ x0: a - 10, x1: b + 10, y0: -70, y1: -62, z0: z - 16, z1: z }, { front: [90, 56, 38], top: [120, 80, 54] }); rinconSombra([a - 10, z - .5], [b + 10, z - .5], { y: -62, h: 20, d: 0, a: .4 });
    for (const [xa, xb] of [[a - 60, a + 20], [b - 20, b + 60]]) { if (BRX.cortina) { vplane(BRX.cortina, [xa, z - 3], [xb, z - 3], -320, -40); bruMul([[xb, -320, z - 2], [xb + 18, -320, z - 2], [xb + 18, -40, z - 2], [xb, -40, z - 2]], 'rgba(40,20,30,.35)'); } else bruPoly([[xa, -320, z - 3], [xb, -320, z - 3], [xb, -40, z - 3], [xa, -40, z - 3]], [110, 24, 34]);
      const m = (xa + xb) / 2; bruVara([m - 34, -150, z - 6], [m + 34, -150, z - 6], 2.2, [196, 150, 74]); }   // los alzapaños
    box3({ x0: a - 70, x1: b + 70, y0: -334, y1: -318, z0: z - 14, z1: z }, { front: [110, 24, 34], bottom: [70, 14, 22] }); bruVara([a - 70, -318, z - 15], [b + 70, -318, z - 15], 1.4, [196, 150, 74]);   // la galería
    const c = PJ((a + b) / 2, -180, z), s = PS(z); LGT(c[0], c[1], 400 * s, L.bot.map(Math.round).join(','), .25 * (1 - N)); }
  /* el cuadro de la pared izquierda y los apliques de latón con su tulipa (encendidos de noche) */
  if (BRX.cuadro) { quad3T(BRX.cuadro, [S.X0 + 1, -270, 380], [S.X0 + 1, -270, 560], [S.X0 + 1, -150, 560], [S.X0 + 1, -150, 380], { nu: 2, nv: 1 });   /* (quad3T: vplane en escorzo iría por vplaneSW, que cuesta lo que una pared entera) */ bruMul([[S.X0 + .6, -150, 384], [S.X0 + .6, -150, 566], [S.X0 + .6, -140, 566], [S.X0 + .6, -140, 384]], 'rgba(40,20,20,.4)'); }
  const kA = (.25 + .75 * N) * (typeof parpadeo === 'function' ? parpadeo(t, 11, 'bombilla') : 1);
  for (const [x, sd] of [[S.X0, 1], [S.X1, -1]]) for (const z of [300, 760]) { if (z - CAM.z < 20) continue; bruVara([x, -210, z], [x + sd * 16, -214, z], 1.6, [196, 150, 74]); const p = PJ(x + sd * 18, -222, z), s = PS(z);
    ctx.fillStyle = 'rgb(246,226,190)'; ctx.beginPath(); ctx.moveTo(p[0] - 6 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 6 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 9 * s, p[1] + 4 * s); ctx.lineTo(p[0] - 9 * s, p[1] + 4 * s); ctx.closePath(); ctx.fill();
    const w = PJ(x, -230, z), g = ctx.createRadialGradient(w[0], w[1], 0, w[0], w[1], 70 * s); g.addColorStop(0, `rgba(255,214,150,${.3 * kA})`); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(w[0] - 70 * s, w[1] - 70 * s, 140 * s, 140 * s);   // el abanico de luz en el papel
    LGT(p[0], p[1], 120 * s, '255,206,140', .3 * kA); }
  /* la puerta de vaivén de la cocina, con su ojo de buey y la luz de los fogones */
  { const [a, b] = S.PUERTA, z = S.ZB - 1; bruPoly([[a - 10, -250, z], [b + 10, -250, z], [b + 10, 0, z], [a - 10, 0, z]], [60, 40, 30]); for (const [xa, xb] of [[a, (a + b) / 2 - 2], [(a + b) / 2 + 2, b]]) { bruPoly([[xa, -236, z - 1], [xb, -236, z - 1], [xb, -4, z - 1], [xa, -4, z - 1]], [150, 154, 160]); bruPoly([[xa + 4, -40, z - 1.5], [xb - 4, -40, z - 1.5], [xb - 4, -6, z - 1.5], [xa + 4, -6, z - 1.5]], [176, 160, 120]); }   // las hojas y su placa de latón para empujar con el pie
    for (const xc of [(a * 3 + b) / 4, (a + b * 3) / 4]) { const c = PJ(xc, -160, z - 2), s = PS(z); ctx.fillStyle = 'rgb(255,214,150)'; ctx.beginPath(); ctx.arc(c[0], c[1], 14 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(c[0] - 4 * s, c[1] - 4 * s, 4 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(196,150,74)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.stroke(); LGT(c[0], c[1], 120 * s, '255,190,120', .5); }
    rinconSombra([a - 10, z - .5], [b + 10, z - .5], { h: 0, d: 30, a: .3 });
    const r = PJ((a + b) / 2, -270, z - 2), s = PS(z); ctx.fillStyle = 'rgb(28,52,44)'; ctx.fillRect(r[0] - 46 * s, r[1] - 12 * s, 92 * s, 24 * s); ctx.strokeStyle = 'rgb(196,150,74)'; ctx.lineWidth = Math.max(.6, 1.5 * s); ctx.strokeRect(r[0] - 44 * s, r[1] - 10 * s, 88 * s, 20 * s); ctx.fillStyle = 'rgb(226,192,120)'; ctx.font = `700 ${Math.max(6, Math.round(16 * s))}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('COCINA', r[0], r[1]); }
  /* la lámpara de araña del centro: dos coronas de latón, brazos, velas que tiemblan y lágrimas de cristal; su charco de luz (conoLuz) y, tras la lista, el cono */
  const ARL = { x: ARA.x, y: ARA.y, z: ARA.z, r0: 60, rf: 360, yf: 0, col: [255, 214, 150], k: .55 * fa * (.6 + .4 * N), vol: .12, glow: 160 };
  put(600, () => { const c = PJ(ARA.x, ARA.y, ARA.z), s = PS(ARA.z); bruVara([0, S.Y0, ARA.z], [0, ARA.y - 20, ARA.z], 1.2, [196, 150, 74]); cil3([0, ARA.y - 22, ARA.z], [0, ARA.y + 14, ARA.z], 6, [196, 150, 74], { shine: 1 });
    ctx.strokeStyle = 'rgb(196,150,74)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 60 * s, 14 * s, 0, 0, TAU); ctx.stroke(); const c2 = PJ(0, ARA.y - 30, ARA.z); ctx.beginPath(); ctx.ellipse(c2[0], c2[1], 30 * s, 7 * s, 0, 0, TAU); ctx.stroke();
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, p = PJ(Math.cos(a) * 60, -262, ARA.z + Math.sin(a) * 60), q = PJ(Math.cos(a) * 60, ARA.y, ARA.z + Math.sin(a) * 60), fk = parpadeo ? parpadeo(t, k + 1, 'vela') : 1;
      ctx.strokeStyle = 'rgba(196,150,74,.8)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1] + 6 * s); ctx.quadraticCurveTo(q[0], q[1] + 8 * s, q[0], q[1]); ctx.stroke();
      ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 1.6 * s, p[1], 3.2 * s, 10 * s); ctx.fillStyle = `rgba(255,236,180,${.8 + .2 * fk})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 2 * s, (3 + fk) * s, 0, 0, TAU); ctx.fill();
      const d = PJ(Math.cos(a + .4) * 54, ARA.y + 16 + (k % 2) * 6, ARA.z + Math.sin(a + .4) * 54); ctx.fillStyle = `rgba(230,240,255,${.5 + .4 * Math.sin(t * 2 + k)})`; ctx.beginPath(); ctx.ellipse(d[0], d[1], 1.6 * s, 3.2 * s, 0, 0, TAU); ctx.fill(); }   // las lágrimas
    LGT(c[0], c[1], 520 * s, '255,214,150', .55 * fa); if (typeof conoLuz === 'function') conoLuz(ARL); });
  /* las mesas */
  S.MESAS.forEach(([x, z], i) => put(z, () => bruMesa(x, z, 0, t, i)));
  /* el atril del maître, junto a la entrada: la reserva abierta y su lamparita */
  put(260, () => { if (typeof sombraContacto === 'function') sombraContacto(380, 440, 240, 270, { y: 0, r: 14, a: .45 }); box3({ x0: 380, x1: 440, y0: -110, y1: 0, z0: 240, z1: 270 }, { front: [80, 46, 32], top: [110, 64, 42], left: [64, 38, 26] }); const p = PJ(410, -112, 255), s = PS(255); ctx.fillStyle = 'rgb(246,240,226)'; ctx.fillRect(p[0] - 18 * s, p[1] - 4 * s, 36 * s, 6 * s); ctx.strokeStyle = 'rgba(80,70,60,.6)'; ctx.lineWidth = Math.max(.5, .6 * s); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(p[0] - 15 * s, p[1] - 2 * s + k * 1.5 * s); ctx.lineTo(p[0] - 3 * s, p[1] - 2 * s + k * 1.5 * s); ctx.stroke(); }
    const lp = PJ(432, -112, 262); ctx.fillStyle = 'rgb(28,52,44)'; ctx.beginPath(); ctx.moveTo(lp[0] - 6 * s, lp[1] - 18 * s); ctx.lineTo(lp[0] + 6 * s, lp[1] - 18 * s); ctx.lineTo(lp[0] + 8 * s, lp[1] - 12 * s); ctx.lineTo(lp[0] - 8 * s, lp[1] - 12 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(196,150,74)'; ctx.fillRect(lp[0] - .8 * s, lp[1] - 12 * s, 1.6 * s, 12 * s); LGT(lp[0], lp[1] - 8 * s, 50 * s, '255,214,150', .35); });
  if (o.items) o.items(put, t);
  flush();
  if (typeof conoVol === 'function') conoVol(ARL);
  /* el polvo que brilla solo dentro del cono de la araña (volIn; no se usa polvoSala porque su prueba del sol leería la ventana de SOL de otra escena) */
  if (typeof dustAmbient === 'function' && typeof volIn === 'function') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    for (const m of dustAmbient(t, { x0: -320, x1: 320, y0: -250, y1: -10, z0: 300, z1: 820 }, 110, 4)) { if (m.z - CAM.z < 30) continue; const v = volIn([m.x, m.y, m.z]); if (!v || v.k < .05) continue; const p = toPx(PJ(m.x, m.y, m.z)), r = Math.max(.6, m.r * PS(m.z) * U); ctx.fillStyle = cssc(v.col, clamp(v.k * 1.4 * (.6 + .4 * Math.sin(t * 3 + m.tw * 30)))); ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
    ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  if (N > .3) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(210,196,200)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
