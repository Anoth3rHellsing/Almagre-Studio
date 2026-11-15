/* =====================================================================
   EL JURAMENTO ROTO · EL GRAN SALÓN DE CIRIAL (y sus variantes: la biblioteca)
   Una nave de piedra con techo de vigas, ventanales ojivales, el rosetón del fondo y, sobre la tarima, el GRAN FANAL:
   un farol de hierro y cristal de cinco metros donde cada alumno mete su llama para que diga su color verdadero.
   Planta (cm; la cámara mira hacia +z; el suelo está en y 0):
     · paredes en x ±1300, del fondo en z 3200; techo de vigas en y −1450; ventanales en las paredes laterales (z 700, 1500, 2300; y −380…−1000);
     · el rosetón en (0, −1050, z 3200), radio 300;
     · la tarima: z 2550…3200, en y −60 (escalones en z 2450…2550); el Gran Fanal en (0, z 2900): base en y −60, alto 520;
     · las mesas largas: x −760…−460 y 460…760, de z 500 a 2200 (tablero en y −75), con bancos;
     · la chimenea en la pared izquierda (x −1300, z 1100…1500), boca de 260 de ancho, fuego en (−1250, −40, 1300);
     · el tablón del Torneo en su caballete, de cara a la cámara (150, z 760; el pergamino entre y −200 y −70).
   drawSalon(t, o): o.mode ('gran' | 'biblioteca' | 'mansion': la Casa Lacre, con estanterías, alfombra verde y el atril del libro de los pactos, o.book = su luz),
     o.fireCol ('verde': el fuego verde de los Lacre), o.hour (para los ventanales), o.night (0…1, por defecto según la hora), o.fanal ({k, col: 'r,g,b', pulse}),
     o.fire (chimenea 0…1), o.candles (0…1 velas de las mesas y los candelabros), o.board ({names: [...], cross: [i…], k}), o.tables (true), o.banners (true),
     o.moon (rayos de luna por los ventanales 0…1), o.items(put, t), o.fx0(t), o.fx(t).
   Personajes: en el suelo y 0 (z 300…2400); en la tarima y 60 (z 2600…3100); en la biblioteca, entre las estanterías (z 600…2000).
   ===================================================================== */
const SA = { X: 1300, ZB: 3200, CEIL: -1450, WINZ: [700, 1500, 2300], ROSE: { y: -1050, r: 300 }, DAIS: { z0: 2550, y: -60 }, FANAL: { x: 0, z: 2900, h: 520 },
  TABLES: [[-760, -460], [460, 760]], TZ: [500, 2200], TY: -75, HEARTH: { z0: 1100, z1: 1500 }, BOARD: { x: 150, z: 760 } };
const SAX = {};
/* ---------- pintores (una vez) ---------- */
/* la piedra del suelo de la nave: una sola piedra con sus vetas, el grano, el pasillo del centro gastado y más claro, la oclusión al pie de las
   paredes y las manchas de cera y de siglos. El damero (losas oscuras y juntas) se dibuja en vivo con polígonos en drawSalon: la textura de un
   hplane no cae exacta sobre la planta y, con la cámara rasante, sus bordes salían en dientes */
function saFloor() { const T = tex(1300, 1300, .9), g = T.g, r = mulberry32(7401); g.fillStyle = 'rgb(150,140,128)'; g.fillRect(0, 0, 1300, 1300);
  for (let i = 0; i < 260; i++) { const x = r() * 1300, y = r() * 1300, rr = 20 + r() * 70; g.fillStyle = cssc(shc([150, 140, 128], (r() - .5) * .16), .5); g.beginPath(); g.ellipse(x, y, rr, rr * (.4 + r() * .5), r() * 3, 0, TAU); g.fill(); }
  g.lineWidth = .8; for (let k = 0; k < 160; k++) { let px = r() * 1300, py = r() * 1300; g.strokeStyle = cssc(shc([150, 140, 128], r() < .5 ? -.2 : .16), .28); g.beginPath(); g.moveTo(px, py); for (let m = 0; m < 6; m++) { px += (r() - .5) * 30; py += 14 + r() * 8; g.lineTo(px, py); } g.stroke(); }
  for (let i = 0; i < 14000; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,34,30' : '240,230,214'},${.08 + r() * .14})`; g.fillRect(r() * 1300, r() * 1300, 1.2, 1.2); }
  { const ga = g.createLinearGradient(380, 0, 920, 0); ga.addColorStop(0, 'rgba(255,240,220,0)'); ga.addColorStop(.5, 'rgba(255,240,220,.09)'); ga.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = ga; g.fillRect(380, 0, 540, 1300); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(244,236,214,${.2 + r() * .3})`; g.beginPath(); g.ellipse(r() * 1300, r() * 1300, 1 + r() * 2.5, .8 + r() * 1.5, r() * 3, 0, TAU); g.fill(); }   // gotas de cera
  texDesgaste(T, { seed: 7402, ao: [50, 0, 60, 60], aoA: .5, manchas: 14, manchaR: 90, manchaCol: [90, 80, 70] });
  wcTex(g, T.c.width, T.c.height, .3, .3); return T; }
/* la pared de sillería de la nave: oscura arriba (el humo de siglos bajo las vigas), la humedad que sube del suelo, manchas y, bajo cada ventanal
   (u en cm de la textura), los regueros de la lluvia que se cuela */
function saWall(seed, wins) { const T = ptAshlar(3400, 1500, seed, [150, 138, 122]); texShade(T, [50, 40, 50], .3);
  texDesgaste(T, { seed: seed + 1, ao: [180, 0, 0, 0], aoA: .5, mugre: 170, mugreA: .4, manchas: 18, manchaR: 140 });
  if (wins) { const g = T.g, r = mulberry32(seed + 2); g.save(); g.globalCompositeOperation = 'multiply'; for (const u of wins) for (let i = 0; i < 8; i++) { const x = u - 130 + r() * 260, y0 = 1112, L = 100 + r() * 300, gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, 'rgba(80,72,70,.45)'); gr.addColorStop(1, 'rgba(80,72,70,0)'); g.fillStyle = gr; g.fillRect(x, y0, 3 + r() * 8, L); } g.restore(); }
  return T; }
/* la alfombra del pasillo central: granate con cenefa de oro, rombos en el campo, el medallón con la llama y la huella de los pasos en medio */
function saRug() { const w = 600, h = 2250, T = tex(w, h, .5), g = T.g, r = mulberry32(7416); g.fillStyle = 'rgb(118,30,40)'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgb(176,134,62)'; g.fillRect(24, 24, w - 48, h - 48); g.fillStyle = 'rgb(96,22,32)'; g.fillRect(44, 44, w - 88, h - 88); g.fillStyle = 'rgb(130,36,46)'; g.fillRect(70, 70, w - 140, h - 140);
  g.strokeStyle = 'rgba(214,170,90,.45)'; g.lineWidth = 3; for (let y = 70; y < h - 70; y += 90) for (let x = 70; x < w - 70; x += 92) { g.beginPath(); g.moveTo(x + 46, y + 6); g.lineTo(x + 86, y + 45); g.lineTo(x + 46, y + 84); g.lineTo(x + 6, y + 45); g.closePath(); g.stroke(); }
  for (let y = 34; y < h - 30; y += 22) for (const x of [34, w - 34]) { g.fillStyle = 'rgb(110,26,36)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); }
  { const cx = w / 2, cy = h / 2; g.fillStyle = 'rgb(176,134,62)'; g.beginPath(); g.ellipse(cx, cy, 170, 230, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(96,22,32)'; g.beginPath(); g.ellipse(cx, cy, 150, 210, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(214,170,90)'; g.beginPath(); g.moveTo(cx, cy - 120); g.quadraticCurveTo(cx + 70, cy, cx + 30, cy + 90); g.quadraticCurveTo(cx, cy + 110, cx - 30, cy + 90); g.quadraticCurveTo(cx - 70, cy, cx, cy - 120); g.fill(); }
  const gw = g.createLinearGradient(w * .2, 0, w * .8, 0); gw.addColorStop(0, 'rgba(230,200,180,0)'); gw.addColorStop(.5, 'rgba(230,200,180,.16)'); gw.addColorStop(1, 'rgba(230,200,180,0)'); g.fillStyle = gw; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,10,16' : '220,170,150'},${r() * .2})`; g.fillRect(r() * w, r() * h, 2, 2); }
  wcTex(g, T.c.width, T.c.height, .3, .25); return T; }
function saBeams() { const T = tex(2600, 3400, .4), g = T.g; g.fillStyle = 'rgb(46,32,26)'; g.fillRect(0, 0, 2600, 3400); for (let y = 0; y < 3400; y += 280) { g.fillStyle = 'rgb(86,60,44)'; g.fillRect(0, y, 2600, 60); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, y + 60, 2600, 12); } for (let x = 0; x < 2600; x += 120) { g.fillStyle = 'rgba(90,64,48,.5)'; g.fillRect(x, 0, 10, 3400); } return T; }
/* los lomos de los libros de una estantería (tex de pared): baldas cada 46 cm */
function saShelves(w, h, seed) { const T = tex(w, h, 1), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(70,46,32)'; g.fillRect(0, 0, w, h);
  for (let y = 10; y < h - 20; y += 46) { g.fillStyle = 'rgb(40,26,20)'; g.fillRect(6, y, w - 12, 40); let x = 8; while (x < w - 10) { const bw = 5 + r() * 9, bh = 26 + r() * 12, c = pick3(r, [[150, 40, 40], [40, 80, 130], [50, 110, 70], [180, 140, 60], [110, 60, 110], [190, 170, 140], [90, 60, 40]]);
      if (r() < .06) { x += bw + 4; continue; } g.fillStyle = cssc(shc(c, (r() - .5) * .2)); g.fillRect(x, y + 40 - bh, bw, bh); g.fillStyle = 'rgba(255,230,160,.5)'; g.fillRect(x, y + 40 - bh + 4, bw, 1.4); g.fillRect(x, y + 36, bw, 1.4); x += bw + .6; }
    g.fillStyle = 'rgb(96,64,44)'; g.fillRect(0, y + 40, w, 6); }
  g.fillStyle = 'rgb(96,64,44)'; g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h); wcTex(g, T.c.width, T.c.height, .25, .25); return T; }
function salonPaint() {
  SAX.floor = saFloor(); SAX.wall = saWall(7411, [900, 1700, 2500]); SAX.back = saWall(7412); SAX.beams = saBeams(); SAX.wood = matWood(400, 1800, { seed: 7413, c: [120, 78, 50], plank: 30 });
  SAX.shelf = saShelves(1000, 600, 7414); SAX.shelf2 = saShelves(700, 600, 7415); SAX.rug = saRug();
}
/* ---------- piezas vivas ---------- */
/* el Gran Fanal: farol de hierro de cuatro caras con cristales; dentro, una llama del color que toque (o.col), k encendido, pulse 0…1 (estallido) */
function saFanal(t, F) {
  const x = SA.FANAL.x, z = SA.FANAL.z, y0 = SA.DAIS.y, hh = SA.FANAL.h, s = PS(z), k = F.k ?? 1, col = F.col || '255,236,190', pu = clamp(F.pulse ?? 0);
  const P = (dx, dy) => PJ(x + dx, y0 + dy, z), base = P(0, 0), top = P(0, -hh);
  /* el pie, el cuerpo de cristal y el remate */
  ctx.fillStyle = 'rgb(40,36,40)'; ctx.beginPath(); const b0 = P(-130, 0), b1 = P(130, -60); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b0[1]); ctx.lineTo(P(90, -60)[0], b1[1]); ctx.lineTo(P(-90, -60)[0], b1[1]); ctx.fill();
  const g0 = P(-120, -80), g1 = P(120, -hh + 110), w = g1[0] - g0[0], gh = g0[1] - g1[1];
  const glass = () => { const gr = ctx.createLinearGradient(0, g1[1], 0, g0[1]); gr.addColorStop(0, `rgba(${col},${.25 + .5 * k})`); gr.addColorStop(.6, `rgba(${col},${.35 + .6 * k})`); gr.addColorStop(1, `rgba(${col},${.2 + .4 * k})`); ctx.fillStyle = gr; ctx.fillRect(g0[0], g1[1], w, gh);
    /* la llama de dentro */
    const fc = P(0, -200), fh = (150 + 120 * pu + Math.sin(t * 7) * 8) * s, fw = (44 + 30 * pu) * s; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [sc, a] of [[1, .7], [.6, .9], [.3, 1]]) { ctx.fillStyle = sc < .4 ? `rgba(255,255,250,${a * k})` : `rgba(${col},${a * k})`; ctx.beginPath(); ctx.moveTo(fc[0] - fw * sc, fc[1]); ctx.quadraticCurveTo(fc[0] - fw * sc, fc[1] - fh * sc * .5, fc[0] + Math.sin(t * 3) * 6 * s, fc[1] - fh * sc); ctx.quadraticCurveTo(fc[0] + fw * sc, fc[1] - fh * sc * .5, fc[0] + fw * sc, fc[1]); ctx.quadraticCurveTo(fc[0], fc[1] + fw * sc * .6, fc[0] - fw * sc, fc[1]); ctx.fill(); } ctx.restore(); };
  glass(); if (k > .02) EMIT.push(glass);
  ctx.strokeStyle = 'rgb(36,32,36)'; ctx.lineWidth = Math.max(1, 8 * s); ctx.strokeRect(g0[0], g1[1], w, gh); for (const f of [.33, .66]) { ctx.beginPath(); ctx.moveTo(g0[0] + w * f, g1[1]); ctx.lineTo(g0[0] + w * f, g0[1]); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(g0[0], g1[1] + gh * .5); ctx.lineTo(g0[0] + w, g1[1] + gh * .5); ctx.stroke();
  ctx.fillStyle = 'rgb(40,36,40)'; const r0 = P(-150, -hh + 110), r1 = P(150, -hh + 110); ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(top[0], top[1] + 40 * s); ctx.lineTo(r1[0], r1[1]); ctx.fill(); ctx.beginPath(); ctx.arc(top[0], top[1] + 30 * s, 18 * s, 0, TAU); ctx.lineWidth = Math.max(1, 6 * s); ctx.stroke();
  for (const sx of [-1, 1]) { const a = P(sx * 120, -hh + 110), b = P(sx * 150, -hh + 70); ctx.fillRect(Math.min(a[0], b[0]), b[1], Math.abs(b[0] - a[0]) + 3 * s, a[1] - b[1]); }
  const c = P(0, -220); LGT(c[0], c[1], 900 * s * (1 + pu), col, (.55 + .5 * pu) * k); LGF(c[0], c[1], 200 * s * (1 + pu * 2), col, (.3 + .7 * pu) * k);
}
/* un ventanal ojival de la pared lateral (sx = −1 izquierda, 1 derecha): el cielo de la hora detrás; moon = rayo de luna */
function saWindow(t, sx, z, L, o) {
  const x = sx * (SA.X - 2), y0 = -1000, y1 = -380, hw = 140, pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * PI; pts.push([x, y0 + 120 - Math.sin(a) * 150, z - hw * Math.cos(a)]); }
  const P = poly3([[x, y1, z - hw], ...pts, [x, y1, z + hw]]); if (!P) return;
  const sky = () => { const a = PJ(x, y0 - 40, z), b = PJ(x, y1, z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, cssc(L.top)); gr.addColorStop(1, cssc(L.bot)); ctx.fillStyle = gr; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(30,26,34,.9)'; ctx.lineWidth = Math.max(1, 5 * PS(z)); for (let k = 1; k < 4; k++) { const q = PJ(x, y0, z - hw + k * hw / 2), q2 = PJ(x, y1, z - hw + k * hw / 2); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); }
    for (let k = 1; k < 6; k++) { const yy = lerp(y0 + 60, y1, k / 6), q = PJ(x, yy, z - hw), q2 = PJ(x, yy, z + hw); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke(); } ctx.restore(); };
  sky(); if (L.night < .4) EMIT.push(sky); ctx.strokeStyle = 'rgb(110,100,90)'; ctx.lineWidth = Math.max(1, 12 * PS(z)); ctx.stroke(P);
  const mk2 = o.moon ?? (L.night > .5 ? .6 : 0); if (mk2 > .02) { const A = PJ(x, -700, z), B = PJ(-sx * 200, 0, z + 300), Bw = 240 * PS(z + 300); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(A[0], A[1], B[0], B[1]); gr.addColorStop(0, `rgba(170,190,240,${.16 * mk2})`); gr.addColorStop(1, 'rgba(170,190,240,0)'); ctx.fillStyle = gr;
    ctx.beginPath(); ctx.moveTo(A[0], A[1] - 120 * PS(z)); ctx.lineTo(B[0] - Bw, B[1]); ctx.lineTo(B[0] + Bw, B[1]); ctx.lineTo(A[0], A[1] + 120 * PS(z)); ctx.fill(); ctx.restore(); }
}
/* un candelabro de pie con tres velas (k encendido) */
function saCandelabra(t, x, y, z, k, i) { const p = PJ(x, y, z), s = PS(z), top = PJ(x, y - 150, z); ctx.strokeStyle = 'rgb(176,140,70)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(top[0], top[1]); ctx.moveTo(top[0] - 34 * s, top[1] - 10 * s); ctx.quadraticCurveTo(top[0], top[1] + 12 * s, top[0] + 34 * s, top[1] - 10 * s); ctx.stroke();
  for (const dx of [-34, 0, 34]) { const q = [top[0] + dx * s, top[1] - (dx ? 10 : 2) * s]; ctx.fillStyle = 'rgb(244,236,220)'; ctx.fillRect(q[0] - 4 * s, q[1] - 22 * s, 8 * s, 22 * s);
    if (k > .02) { const fl = () => { ctx.fillStyle = `rgba(255,${200 + 40 * Math.sin(t * 13 + dx + i)},120,${k})`; ctx.beginPath(); ctx.ellipse(q[0], q[1] - 28 * s, 3.4 * s, 7 * s, 0, 0, TAU); ctx.fill(); }; EMIT.push(fl); LGT(q[0], q[1] - 30 * s, 140 * s, '255,190,110', .2 * k); } } }
/* el tablón del Torneo en su caballete (de cara a la cámara): pergamino con nombres; cross = índices tachados, k = cuánto del tachón */
function saBoard(t, B) {
  const x = B.x ?? SA.BOARD.x, z = B.z ?? SA.BOARD.z, s = PS(z), y0 = -200, y1 = -70, w = 90;
  for (const dx of [-70, 70]) { const a = PJ(x + dx, y1 + 20, z + 6), b = PJ(x + dx * 1.15, 0, z + 16); ctx.strokeStyle = 'rgb(90,60,40)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  { const a = PJ(x, y0 + 10, z + 8), b = PJ(x, 0, z + 60); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const a = PJ(x - w, y0, z), b = PJ(x + w, y1, z); ctx.fillStyle = 'rgb(110,74,48)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const p0 = PJ(x - w + 12, y0 + 12, z - 1), p1 = PJ(x + w - 12, y1 - 10, z - 1); ctx.fillStyle = 'rgb(236,222,190)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
  ctx.fillStyle = 'rgb(140,50,40)'; ctx.fillRect(p0[0] + (p1[0] - p0[0]) * .2, p0[1] + 4 * s, (p1[0] - p0[0]) * .6, 5 * s);
  const n = (B.names || []).length; for (let i = 0; i < n; i++) { const yy = lerp(y0 + 34, y1 - 18, (i + .5) / n), c = PJ(x - w + 24, yy, z - 2), d = PJ(x - w + 24 + 60 + 70 * hsh(i, 2), yy, z - 2); ctx.strokeStyle = 'rgba(50,40,40,.75)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
    if ((B.cross || []).includes(i)) { const u = clamp(B.k ?? 1), e = PJ(x - w + 18, yy, z - 3), f = PJ(lerp(x - w + 18, x + w - 16, u), yy, z - 3); ctx.strokeStyle = 'rgb(20,24,60)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); } }
  for (const dx of [-w + 8, w - 8]) { const p = PJ(x + dx, y0 + 8, z - 2); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * s, 0, TAU); ctx.fill(); }
}
/* ---------- el salón entero ---------- */
function drawSalon(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz;
  const mode = o.mode ?? 'gran', L = oriLight(o.hour ?? 21), night = o.night ?? L.night, ck = o.candles ?? 1, X = SA.X, ZB = SA.ZB, lib = mode === 'biblioteca', man = mode === 'mansion', FC = o.fireCol === 'verde' ? ['40,150,70', '110,230,120', '220,255,220', '110,240,140'] : ['255,110,30', '255,190,70', '255,245,200', '255,150,60'];
  GLOWK = clamp(.55 + night * .5);
  /* el techo, el suelo, las paredes */
  hplane(SAX.beams, -X, X, -200, ZB, SA.CEIL);
  hplane(man ? SAX.wood : SAX.floor, -X, X, -200, ZB, 0);
  /* el damero: las losas oscuras y las juntas, en polígonos (losas de 130 cm) */
  if (!man) { const P = new Path2D(), J = new Path2D(), nx = 20, nz = 26, dx = 2 * X / nx, dz = (ZB + 200) / nz, zn = CAM.z + 12;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if ((i + j) % 2) continue; const xa = -X + i * dx, za = ZB - (j + 1) * dz, zb = ZB - j * dz; if (zb < zn) continue; const q = poly3([[xa, -.2, zb], [xa + dx, -.2, zb], [xa + dx, -.2, za], [xa, -.2, za]]); if (q) P.addPath(q); }
    ctx.fillStyle = 'rgba(22,16,20,.4)'; ctx.fill(P);
    const z0 = Math.max(-200, zn); for (let i = 1; i < nx; i++) { const a = PJ(-X + i * dx, -.3, z0), b = PJ(-X + i * dx, -.3, ZB); J.moveTo(a[0], a[1]); J.lineTo(b[0], b[1]); }
    for (let j = 0; j < nz; j++) { const z = ZB - j * dz; if (z < zn) break; const a = PJ(-X, -.3, z), b = PJ(X, -.3, z); J.moveTo(a[0], a[1]); J.lineTo(b[0], b[1]); }
    ctx.strokeStyle = 'rgba(24,18,20,.45)'; ctx.lineWidth = Math.max(.7 / U, 1.2 * PS(1200)); ctx.stroke(J); }
  if (!lib && !man) { const P = poly3([[-300, -.4, 2450], [300, -.4, 2450], [300, -.4, 200], [-300, -.4, 200]]); if (P) { ctx.save(); ctx.clip(P); hplane(SAX.rug, -300, 300, 200, 2450, -.4); ctx.restore(); ctx.strokeStyle = 'rgba(214,170,80,.8)'; ctx.lineWidth = 2; ctx.stroke(P); } }
  vplane(SAX.wall, [-X, -200], [-X, ZB], SA.CEIL, 0); vplane(SAX.wall, [X, ZB], [X, -200], SA.CEIL, 0); vplane(SAX.back, [-X, ZB], [X, ZB], SA.CEIL, 0);
  /* el pie de las paredes: la sombra del rincón */
  rinconSombra([-X, -200], [-X, ZB], { h: 60, d: 80, a: .34 }); rinconSombra([X, ZB], [X, -200], { h: 60, d: 80, a: .34 }); rinconSombra([-X, ZB], [X, ZB], { h: 60, d: 80, a: .34 });
  /* el rosetón del fondo */
  { const c = PJ(0, SA.ROSE.y, ZB - 1), R = SA.ROSE.r * PS(ZB), rose = () => { const gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R); gr.addColorStop(0, cssc(mixc(L.bot, [255, 230, 180], .3))); gr.addColorStop(1, cssc(L.top)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
      const cols = ['rgba(200,40,50,.5)', 'rgba(50,90,200,.5)', 'rgba(40,150,80,.5)', 'rgba(240,190,50,.5)']; for (let k = 0; k < 12; k++) { const a0 = k / 12 * TAU; ctx.fillStyle = cols[k % 4]; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], R * .92, a0, a0 + TAU / 12); ctx.fill(); }
      ctx.strokeStyle = 'rgb(60,50,50)'; ctx.lineWidth = Math.max(1, 10 * PS(ZB)); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(c[0], c[1], R * .42, 0, TAU); ctx.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * R * .42, c[1] + Math.sin(a) * R * .42); ctx.lineTo(c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R); ctx.stroke(); } };
    if (!man) { rose(); if (night < .5) EMIT.push(rose); } }
  for (const z of SA.WINZ) for (const sx of [-1, 1]) { if ((lib || man) && z < 2000) continue; saWindow(t, sx, z, L, o); }
  /* la Casa Lacre: estanterías en las paredes, alfombra verde y el atril con el libro de los pactos */
  if (man) { vplane(SAX.shelf, [-X + 10, -100], [-X + 10, 1050], -700, 0); vplane(SAX.shelf, [-X + 10, 1550], [-X + 10, ZB], -700, 0); vplane(SAX.shelf, [X - 10, ZB], [X - 10, -100], -700, 0); vplane(SAX.shelf, [-X, ZB - 10], [X, ZB - 10], -700, 0);
    { const P = poly3(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [Math.cos(a) * 420, -.4, 1250 + Math.sin(a) * 260]; })); if (P) { ctx.fillStyle = 'rgb(30,80,56)'; ctx.fill(P); ctx.strokeStyle = 'rgba(200,206,214,.6)'; ctx.lineWidth = 2; ctx.stroke(P); } }
    put(1240, () => { const p = PJ(0, 0, 1240), q = PJ(0, -96, 1240), s = PS(1240); ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(p[0] - 6 * s, q[1], 12 * s, p[1] - q[1]); ctx.fillRect(p[0] - 30 * s, p[1] - 6 * s, 60 * s, 6 * s);
      ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(-.12); ctx.fillStyle = 'rgb(70,40,30)'; ctx.fillRect(-44 * s, -8 * s, 88 * s, 10 * s); ctx.fillStyle = 'rgb(236,226,196)'; ctx.fillRect(-40 * s, -12 * s, 38 * s, 8 * s); ctx.fillRect(2 * s, -12 * s, 38 * s, 8 * s); ctx.restore();
      const bk = o.book ?? 0; if (bk > .02) { LGT(q[0], q[1] - 20 * s, 220 * s, '255,214,160', .4 * bk); EMIT.push(() => { ctx.fillStyle = `rgba(255,236,190,${.6 * bk})`; ctx.fillRect(q[0] - 40 * s, q[1] - 14 * s, 80 * s, 6 * s); }); } }); }
  /* los estandartes de las casas (en las paredes, entre ventanales) */
  if (o.banners !== false && !lib && !man) for (let i = 0; i < 4; i++) { const sx = i < 2 ? -1 : 1, z = [1100, 1900][i % 2]; put(z, () => { const x = sx * (X - 4), top = PJ(x, -1050, z), s = PS(z), [, c1, c2] = PT_BANNERS[i], bot = PJ(x, -560, z), w = 140 * s;
    ctx.fillStyle = cssc(c1); ctx.beginPath(); const z0 = PJ(x, -1050, z - 80), z1 = PJ(x, -1050, z + 80), b0 = PJ(x, -560, z - 80), b1 = PJ(x, -560, z + 80), m = PJ(x, -620, z); ctx.moveTo(z0[0], z0[1]); ctx.lineTo(z1[0], z1[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(m[0], m[1]); ctx.lineTo(b0[0], b0[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = cssc(c2); const e = PJ(x, -820, z); ctx.beginPath(); ctx.ellipse(e[0], e[1], 30 * s * Math.abs(z1[0] - z0[0]) / (160 * s) * .5 + 4 * s, 60 * s, 0, 0, TAU); ctx.fill(); }); }
  /* la tarima con el Gran Fanal */
  if (!lib && !man) { put(SA.DAIS.z0, () => { rinconSombra([-X, SA.DAIS.z0 - 100], [X, SA.DAIS.z0 - 100], { h: 0, d: 50, a: .3 }); box3({ x0: -X, x1: X, y0: SA.DAIS.y, y1: 0, z0: SA.DAIS.z0, z1: ZB }, { front: [110, 90, 76] }); hplane(SAX.wood, -X, X, SA.DAIS.z0, ZB, SA.DAIS.y); box3({ x0: -400, x1: 400, y0: -30, y1: 0, z0: SA.DAIS.z0 - 100, z1: SA.DAIS.z0 }, { front: [120, 96, 80], top: [150, 124, 100] }); });
    put(SA.FANAL.z, () => saFanal(t, o.fanal || {})); for (const sx of [-1, 1]) put(2800, () => saCandelabra(t, sx * 600, SA.DAIS.y, 2800, ck, sx)); }
  /* la chimenea (pared izquierda) */
  put(SA.HEARTH.z1, () => { const x = -X + 2, z0 = SA.HEARTH.z0, z1 = SA.HEARTH.z1;
    /* el hollín sobre la campana, la losa del hogar y el resplandor en el suelo */
    { const P = poly3([[x + .5, -360, z0 - 90], [x + .5, -360, z1 + 90], [x + .5, -980, z1 + 30], [x + .5, -980, z0 - 30]]); if (P) { const a = PJ(x, -360, (z0 + z1) / 2), b = PJ(x, -980, (z0 + z1) / 2), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(24,18,18,.55)'); gr.addColorStop(1, 'rgba(24,18,18,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
    { const P = poly3([[-X, -.4, z0 - 100], [-X + 140, -.4, z0 - 100], [-X + 140, -.4, z1 + 100], [-X, -.4, z1 + 100]]); if (P) { ctx.fillStyle = 'rgb(84,76,70)'; ctx.fill(P); ctx.strokeStyle = 'rgba(30,24,24,.6)'; ctx.lineWidth = Math.max(1, 3 * PS(z1)); ctx.stroke(P); } }
    const F = poly3([[x, -330, z0 - 60], [x, -330, z1 + 60], [x, 0, z1 + 60], [x, 0, z0 - 60]]); if (F) { ctx.fillStyle = 'rgb(120,110,100)'; ctx.fill(F); }
    const M = poly3([[x + 1, -230, z0 + 40], [x + 1, -230, z1 - 40], [x + 1, 0, z1 - 40], [x + 1, 0, z0 + 40]]); if (M) { ctx.fillStyle = 'rgb(20,16,18)'; ctx.fill(M); }
    const sh = poly3([[x + 1, -340, z0 - 80], [x + 1, -340, z1 + 80], [x + 1, -360, z1 + 80], [x + 1, -360, z0 - 80]]); if (sh) { ctx.fillStyle = 'rgb(90,70,56)'; ctx.fill(sh); }
    const fk = clamp(o.fire ?? (night > .3 ? .8 : .4)); if (fk > .02) { const c = PJ(x + 40, -40, (z0 + z1) / 2), s = PS((z0 + z1) / 2); const fire = () => { ctx.fillStyle = 'rgb(70,44,30)'; for (const [dx, a] of [[-26, .3], [6, -.25], [-6, .05]]) { ctx.save(); ctx.translate(c[0] + dx * s, c[1] + 26 * s); ctx.rotate(a); ctx.fillRect(-34 * s, -6 * s, 68 * s, 12 * s); ctx.restore(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const ph = t * 5 + i * 2.1, hh = (34 + 22 * Math.sin(ph) + (i % 3) * 8) * s * (.4 + .6 * fk), dx = (i - 3) * 9 * s, w = (10 + (i % 2) * 4) * s; for (const [k, col] of [[1, FC[0]], [.6, FC[1]], [.3, FC[2]]]) { ctx.fillStyle = `rgba(${col},${.55})`; ctx.beginPath(); ctx.moveTo(c[0] + dx - w * k, c[1] + 24 * s); ctx.quadraticCurveTo(c[0] + dx - w * k * 1.1, c[1] + 24 * s - hh * k * .55, c[0] + dx + Math.sin(ph * 1.3) * 4 * s, c[1] + 24 * s - hh * k); ctx.quadraticCurveTo(c[0] + dx + w * k * 1.1, c[1] + 24 * s - hh * k * .55, c[0] + dx + w * k, c[1] + 24 * s); ctx.fill(); } } ctx.restore(); };
      fire(); EMIT.push(fire); LGT(c[0], c[1], 700 * s, FC[3], .7 * fk); LGF(c[0], c[1], 120 * s, FC[3], .35 * fk);
      EMIT.push(() => { const g0 = PJ(-X + 200, -.5, (z0 + z1) / 2), rx = 520 * s, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, (z0 + z1) / 2 - CAM.z), .08, .6); if (g0[0] - rx > SW / 2) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(g0[0], g0[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(${FC[3]},${.22 * fk * (.9 + .1 * Math.sin(t * 9))})`); gr.addColorStop(1, `rgba(${FC[3]},0)`); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }); } });
  /* el tablón del Torneo (pared derecha) */
  if (o.board && !lib) put(o.board.z ?? SA.BOARD.z, () => saBoard(t, o.board));
  /* las mesas largas con sus bancos y velas (gran salón) */
  if (o.tables !== false && !lib && !man) for (const [x0, x1] of SA.TABLES) { put(SA.TZ[1], () => { sombraContacto(x0 - 90, x1 + 90, SA.TZ[0], SA.TZ[1], { r: 50, a: .42 }); box3({ x0, x1, y0: SA.TY - 8, y1: SA.TY, z0: SA.TZ[0], z1: SA.TZ[1] }, { front: [110, 72, 46], top: [150, 104, 70], left: [96, 62, 40], right: [96, 62, 40] });
      for (const z of [SA.TZ[0] + 20, SA.TZ[1] - 20]) for (const x of [x0 + 20, x1 - 20]) { const a = PJ(x, SA.TY, z), b = PJ(x, 0, z); ctx.strokeStyle = 'rgb(80,52,34)'; ctx.lineWidth = Math.max(1, 8 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      for (let z = SA.TZ[0] + 150; z < SA.TZ[1]; z += 300) { const p = PJ((x0 + x1) / 2, SA.TY - 8, z), s = PS(z); ctx.fillStyle = 'rgb(244,236,220)'; ctx.fillRect(p[0] - 4 * s, p[1] - 26 * s, 8 * s, 26 * s); ctx.fillStyle = 'rgba(250,246,236,.9)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1], 9 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 3 * s, p[1] - 12 * s, 2 * s, 10 * s);
        if (ck > .02) { const fl = () => { ctx.fillStyle = `rgba(255,214,130,${ck})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 32 * s, 3.6 * s, 7.5 * s, 0, 0, TAU); ctx.fill(); }; EMIT.push(fl);
          EMIT.push(() => { const rx = 90 * s, ry = rx * .28; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(p[0], p[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(255,190,110,${.28 * ck})`); gr.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }); LGT(p[0], p[1] - 34 * s, 130 * s, '255,190,110', .18 * ck); } } });
    for (const dx of [-70, 70]) { const bx0 = dx < 0 ? x0 - 90 : x1 + 30, bx1 = dx < 0 ? x0 - 30 : x1 + 90; put(SA.TZ[1] + 1, () => mueble3D({ x0: bx0, x1: bx1, y0: -46, y1: -40, z0: SA.TZ[0] + 40, z1: SA.TZ[1] - 40 }, { front: [100, 66, 42], top: [130, 90, 58], left: [90, 60, 40], right: [90, 60, 40] }, { y: 0, r: 16, a: .35 })); } }
  /* la biblioteca: estanterías a lo largo de las paredes y en filas, el pupitre con su lámpara */
  if (lib) { for (const sx of [-1, 1]) put(sx < 0 ? 1 : 2, () => { vplane(SAX.shelf, sx < 0 ? [-X + 10, 0] : [X - 10, ZB - 600], sx < 0 ? [-X + 10, ZB - 600] : [X - 10, 0], -700, 0); });
    for (let i = 0; i < 3; i++) { const z = 1500 + i * 450; for (const sx of [-1, 1]) put(z, () => { box3({ x0: sx < 0 ? -X + 20 : 350, x1: sx < 0 ? -350 : X - 20, y0: -620, y1: 0, z0: z, z1: z + 60 }, { front: SAX.shelf2, top: [80, 54, 38], left: [70, 46, 32], right: [70, 46, 32] }); }); }
    put(1000, () => { box3({ x0: -180, x1: 180, y0: -82, y1: -74, z0: 900, z1: 1060 }, { front: [110, 72, 46], top: [150, 104, 70] }); for (const x of [-170, 170]) { const a = PJ(x, -74, 905), b = PJ(x, 0, 905); ctx.strokeStyle = 'rgb(80,52,34)'; ctx.lineWidth = Math.max(1, 7 * PS(905)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      const lp = PJ(120, -82, 1000), s = PS(1000); ctx.fillStyle = 'rgb(60,90,60)'; ctx.beginPath(); ctx.ellipse(lp[0], lp[1] - 40 * s, 22 * s, 10 * s, 0, PI, TAU); ctx.fill(); ctx.fillRect(lp[0] - 2 * s, lp[1] - 40 * s, 4 * s, 40 * s); const lk = o.lamp ?? 1; if (lk > .02) { LGT(lp[0], lp[1] - 30 * s, 300 * s, '255,214,140', .6 * lk); EMIT.push(() => { ctx.fillStyle = `rgba(255,230,170,${lk})`; ctx.beginPath(); ctx.ellipse(lp[0], lp[1] - 38 * s, 16 * s, 4 * s, 0, 0, TAU); ctx.fill(); }); } }); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  /* la luz: un velo cálido-oscuro (las velas y el fuego brillan encima) */
  velo(mixc([255, 255, 255], lib ? [120, 100, 110] : [110, 100, 130], clamp(.35 + night * .55)));
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}
