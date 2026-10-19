/* =====================================================================
   MAPAS DE ALMAGRE · LA RESERVA NATURAL DEL INVERNADERO (por dentro; zona compartida entre películas)
   Es el Invernadero de Cristal y Hierro del parque (vapor-y-bit/43_parque.js) visto desde dentro.
   Planta (cm, la cámara entra por la puerta y mira hacia +z):
     · la nave: x −900…900, de z 150 (puerta) a z 3300 (testero de vidrio); muros de vidrio de 520 de alto y bóveda
       de medio punto hasta y −1150; costillas de hierro cada 330;
     · la pasarela de madera por el centro (x −150…150) y parterres de tierra a los lados;
     · el estanque en x −560…560, z 1350…2150 (agua en y 4), con nenúfares, carpas y un puente de madera sobre la pasarela;
     · el rincón de Hortensia (x 520…860, z 500…800): macetas, regadera y semilleros; siempre vivo.
   drawReserva(t, o): o.ren (0 abandonada: vidrios rotos, plantas secas, estanque vacío … 1 reserva viva), o.dusk (0…1 atardecer),
     o.items(put, t), o.fx(t), o.sign (cartel de la entrada; por defecto si ren > .8).
   Personajes: en la pasarela y 0 (z 300…1300 y 2200…3000); sobre el puente y −30 (z 1350…2150).
   ===================================================================== */
const RSV = { X0: -900, X1: 900, Z0: 150, ZE: 3300, HW: 520, HV: 1150, RIB: 330, PATH: 150, POND: { x0: -560, x1: 560, z0: 1350, z1: 2150 }, CORNER: { x: 690, z: 650 } };
const RSVX = {};
/* la sección de la nave: muro recto hasta HW y luego medio arco hasta la clave */
const rsvArc = (k, n, side) => { const u = k / n, a = u * PI / 2, r = RSV.X1; return [side * r * Math.cos(a), -RSV.HW - (RSV.HV - RSV.HW) * Math.sin(a)]; };
/* pintar una planta y su versión seca (una vez): pinta en S y en D con otra paleta */
function rsvPlant(kind, seed, dry) {
  const r = mulberry32(seed), box = { palm: [-380, -900, 380, 4], monstera: [-200, -300, 200, 4], fern: [-180, -170, 180, 4], bird: [-140, -260, 140, 4], orchid: [-80, -120, 80, 4], bush: [-160, -180, 160, 4] }[kind], S = spr(box, .9), g = S.g;
  const G = dry ? [[150, 130, 80], [130, 110, 70], [170, 150, 96]] : [[56, 130, 70], [70, 150, 80], [40, 110, 60], [96, 170, 90]];
  const leaf = (x, y, a, L, w) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * .5, -w, L, 0); g.quadraticCurveTo(L * .5, w, 0, 0); g.fill(); g.strokeStyle = cssc(shc(G[0], dry ? -.2 : .3), .6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); };
  if (kind === 'palm') { g.strokeStyle = dry ? 'rgb(120,100,80)' : 'rgb(110,90,66)'; g.lineWidth = 24; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -360, 0, -700); g.stroke();
    for (let k = 0; k < (dry ? 5 : 11); k++) { const a = -PI / 2 + (k - 5) * .32, L = 300 + r() * 60; for (let q = 1; q < 16; q++) { const u = q / 16, x = Math.cos(a) * L * u, y = -700 + Math.sin(a) * L * u * .55 + u * u * 160; leaf(x, y, a + (dry ? 1.9 : 1.4), 70 * (1 - u * .4), 8); leaf(x, y, a - (dry ? 1.9 : 1.4) + PI, -70 * (1 - u * .4) * -1, 8); } } }
  else if (kind === 'monstera') for (let k = 0; k < (dry ? 4 : 9); k++) { const a = -PI / 2 + (k - 4) * .35, L = 160 + r() * 90, ex = Math.cos(a) * L, ey = -40 + Math.sin(a) * L; g.strokeStyle = 'rgb(60,110,60)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(ex * .3, ey * .6, ex, ey); g.stroke(); g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.ellipse(ex, ey, 56, 44, a, 0, TAU); g.fill(); if (!dry) { g.save(); g.globalCompositeOperation = 'destination-out'; for (let h = 0; h < 4; h++) { g.beginPath(); g.ellipse(ex + Math.cos(a + 1.6) * (h - 1.5) * 18, ey + Math.sin(a + 1.6) * (h - 1.5) * 18, 6, 14, a + .3, 0, TAU); g.fill(); } g.restore(); } }
  else if (kind === 'fern') for (let k = 0; k < (dry ? 5 : 12); k++) { const a = -PI / 2 + (k - 5.5) * .24, L = 120 + r() * 50; for (let q = 1; q < 12; q++) { const u = q / 12, x = Math.cos(a) * L * u, y = Math.sin(a) * L * u + u * u * 70; leaf(x, y, a + 1.2, 26 * (1 - u * .6), 5); leaf(x, y, a - 1.2, 26 * (1 - u * .6), 5); } }
  else if (kind === 'bird') { for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * .25; leaf(0, 0, a, 180 + r() * 60, 26); } if (!dry) for (let k = 0; k < 3; k++) { const x = (k - 1) * 50, y = -200 - k * 10; g.fillStyle = 'rgb(250,140,40)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y - 30); g.lineTo(x + 20, y - 4); g.closePath(); g.fill(); g.fillStyle = 'rgb(90,90,220)'; g.beginPath(); g.moveTo(x + 10, y - 6); g.lineTo(x + 30, y - 40); g.lineTo(x + 26, y - 6); g.closePath(); g.fill(); } }
  else if (kind === 'orchid') { leaf(0, 0, -2.6, 60, 14); leaf(0, 0, -.5, 60, 14); g.strokeStyle = 'rgb(80,120,70)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(30, -80, 50, -100); g.stroke(); if (!dry) for (let k = 0; k < 5; k++) { const x = 18 + k * 8, y = -50 - k * 11; g.fillStyle = k % 2 ? 'rgb(240,150,220)' : 'rgb(250,200,240)'; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,60,140)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } }
  else { for (let i = 0; i < (dry ? 10 : 26); i++) { const x = (r() - .5) * 260, y = -40 - r() * 120, rr = 24 + r() * 26; g.fillStyle = cssc(pick3(r, G)); g.beginPath(); g.ellipse(x, y, rr, rr * .8, 0, 0, TAU); g.fill(); } if (!dry) for (let i = 0; i < 18; i++) { g.fillStyle = pick3(r, ['rgb(250,120,150)', 'rgb(255,220,90)', 'rgb(250,250,240)', 'rgb(150,140,250)']); g.beginPath(); g.arc((r() - .5) * 240, -50 - r() * 110, 6, 0, TAU); g.fill(); } }
  wcTex(g, S.c.width, S.c.height, .2, .2); return S;
}
function reservaPaint() {
  RSVX.soil = matGravel(1200, 1600, { seed: 401, c: [90, 70, 52] });
  { const T = tex(900, 1600, .8), g = T.g, r = mulberry32(403); for (let i = 0; i < 900; i++) { const x = r() * 900, y = r() * 1600, rr = 10 + r() * 30; g.fillStyle = cssc(pick3(r, [[70, 140, 70], [90, 160, 80], [60, 120, 64], [110, 170, 90]]), .8); g.beginPath(); g.ellipse(x, y, rr, rr * .6, r() * 3, 0, TAU); g.fill(); }
    for (let i = 0; i < 500; i++) { g.fillStyle = pick3(r, ['rgb(255,240,120)', 'rgb(250,150,190)', 'rgb(250,250,240)', 'rgb(170,150,250)']); g.beginPath(); g.arc(r() * 900, r() * 1600, 2.4, 0, TAU); g.fill(); } RSVX.moss = T; } RSVX.deck = matWood(320, 1600, { seed: 402, c: [170, 126, 84], plank: 26 }); texShade(RSVX.deck, [190, 170, 150], .1);
  RSVX.kinds = ['palm', 'monstera', 'fern', 'bird', 'orchid', 'bush']; RSVX.live = {}; RSVX.dry = {};
  for (const k of RSVX.kinds) { RSVX.live[k] = [0, 1].map(i => rsvPlant(k, 410 + i * 7 + k.length, false)); RSVX.dry[k] = [0, 1].map(i => rsvPlant(k, 410 + i * 7 + k.length, true)); }
  /* qué planta va dónde: dos franjas a los lados de la pasarela, más una palmera grande bajo la bóveda */
  RSVX.spots = []; const r = mulberry32(420);
  for (let z = 260; z < RSV.ZE - 80; z += 70) for (const side of [-1, 1]) for (let q = 0; q < 2; q++) { const near = q === 0, x = side * (RSV.PATH + (near ? 50 + r() * 200 : 280 + r() * 480)), kind = near ? ['fern', 'orchid', 'bush', 'fern'][(r() * 4) | 0] : RSVX.kinds[1 + ((r() * 5) | 0)];
    if (z > RSV.POND.z0 - 60 && z < RSV.POND.z1 + 60 && Math.abs(x) < RSV.POND.x1 + 40) continue; if (side > 0 && z < 900 && x > 480) continue; RSVX.spots.push([x, z, kind, (r() * 2) | 0, r() < .18]); }
  for (const [x, z] of [[-620, 2500], [640, 2700], [-700, 1100], [700, 1250]]) RSVX.spots.push([x, z, 'palm', (r() * 2) | 0, false]);
}
/* mariposas: posición y aleteo en función de t */
function rsvButterflies(t, n, ren) { for (let i = 0; i < n; i++) { const bx = (hsh(i, 1) - .5) * 1400, bz = 400 + hsh(i, 2) * 2600, x = bx + Math.sin(t * .5 + i) * 220 + Math.sin(t * 1.3 + i * 2) * 60, y = -160 - hsh(i, 3) * 260 + Math.sin(t * 1.7 + i) * 50, z = bz + Math.cos(t * .4 + i) * 160, p = PJ(x, y, z), s = PS(z) * 14, f = Math.abs(Math.sin(t * 14 + i * 3));
  const col = ['255,150,60', '120,180,255', '255,220,90', '240,120,200'][i % 4]; put(z, () => { ctx.fillStyle = `rgba(${col},${.95 * ren})`; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(p[0] + d * s * .6 * f, p[1] - s * .2, s * .7 * f + s * .1, s * .55, d * .4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(p[0] + d * s * .45 * f, p[1] + s * .35, s * .45 * f + s * .08, s * .35, -d * .3, 0, TAU); ctx.fill(); } ctx.fillStyle = `rgba(40,30,30,${ren})`; ctx.fillRect(p[0] - s * .08, p[1] - s * .5, s * .16, s); }); } }
/* carpas bajo el agua */
function rsvKoi(t, ren) { const P = RSV.POND, cx = (P.x0 + P.x1) / 2, cz = (P.z0 + P.z1) / 2; for (let i = 0; i < 5; i++) { const a = t * (.3 + i * .05) + i * 1.3, x = cx + Math.cos(a) * (200 + i * 30), z = cz + Math.sin(a) * (220 + i * 20), p = PJ(x, 6, z), s = PS(z), d = -Math.sin(a), e = Math.cos(a) * .6;
  ctx.fillStyle = `rgba(${i % 2 ? '250,120,40' : '250,240,230'},${.7 * ren})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 24 * s, 7 * s, Math.atan2(e, d), 0, TAU); ctx.fill(); if (i % 2 === 0) { ctx.fillStyle = `rgba(230,70,40,${.6 * ren})`; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); } } }
function drawReserva(t, o = {}) {
  lightsBegin(); T0();
  const ren = clamp(o.ren ?? 1), D = clamp(o.dusk ?? 0), P = RSV.POND;
  /* lo que se ve a través del vidrio: cielo y copas del parque */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, cssc(mixc([170, 210, 230], [230, 150, 130], D))); sk.addColorStop(.7, cssc(mixc([200, 230, 210], [250, 200, 160], D))); sk.addColorStop(1, 'rgb(120,150,110)'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (typeof PKX !== 'undefined' && PKX.trees) for (let k = -2; k <= 2; k++) bill(PKX.trees[(k + 10) % PKX.trees.length], k * 1100, 0, RSV.ZE + 900, { a: .6 });
  /* el testero de vidrio del fondo */
  { const n = 12, pts = []; for (let k = 0; k <= n; k++) pts.push(rsvArc(k, n, 1)); for (let k = n; k >= 0; k--) pts.push(rsvArc(k, n, -1)); const Q = poly3([[RSV.X0, 0, RSV.ZE]].concat(pts.map(([x, y]) => [x, y, RSV.ZE]), [[RSV.X1, 0, RSV.ZE]])); if (Q) { ctx.fillStyle = `rgba(220,240,236,${.25 + (1 - ren) * .1})`; ctx.fill(Q); } }
  /* suelo: parterres de tierra y la pasarela */
  hplane(RSVX.soil, RSV.X0, RSV.X1, RSV.Z0, RSV.ZE, 0);
  if (ren > .02) for (const s of [-1, 1]) hplane(RSVX.moss, s < 0 ? RSV.X0 : RSV.PATH, s < 0 ? -RSV.PATH : RSV.X1, RSV.Z0, RSV.ZE, -.5, { a: ren });
  hplane(RSVX.deck, -RSV.PATH, RSV.PATH, RSV.Z0, RSV.ZE, -6);
  for (const x of [-RSV.PATH, RSV.PATH]) { const Q = poly3([[x, -6, RSV.ZE], [x, -6, RSV.Z0], [x, 0, RSV.Z0], [x, 0, RSV.ZE]]); if (Q) { ctx.fillStyle = 'rgb(110,80,54)'; ctx.fill(Q); } }
  /* el estanque */
  { const pts = []; for (let k = 0; k < 20; k++) { const a = k / 20 * TAU; pts.push([(P.x0 + P.x1) / 2 + Math.cos(a) * (P.x1 - P.x0) / 2, (P.z0 + P.z1) / 2 + Math.sin(a) * (P.z1 - P.z0) / 2]); }
    const water = clamp(ren * 1.6 - .4);
    if (water > .02) { waterPlane(t, { pts, y: 4, sky: [mixc([200, 230, 220], [240, 190, 160], D), [70, 120, 100]], tint: [60, 110, 90], tintA: .45, rings: [[Math.floor(t / 1.4) * 1.4, -200, 1700, .5], [Math.floor(t / 1.9) * 1.9 + .5, 260, 1900, .5]], glitter: true, zg0: P.z0, zg1: P.z1, edgeC: [70, 60, 40] }); rsvKoi(t, water);
      for (let i = 0; i < 14; i++) { const a = hsh(i, 81) * TAU, rr = .25 + hsh(i, 82) * .65, x = Math.cos(a) * rr * (P.x1 - P.x0) / 2, z = (P.z0 + P.z1) / 2 + Math.sin(a) * rr * (P.z1 - P.z0) / 2; if (Math.abs(x) < RSV.PATH + 30) continue; const p = PJ(x, 3, z), s = PS(z); ctx.fillStyle = `rgba(80,150,70,${water})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 10 * s, 0, .3, TAU - .1); ctx.lineTo(p[0], p[1]); ctx.fill(); if (i % 4 === 0) { ctx.fillStyle = `rgba(255,190,220,${water})`; ctx.beginPath(); ctx.arc(p[0] + 6 * s, p[1] - 4 * s, 7 * s, 0, TAU); ctx.fill(); } } }
    else { const Q = poly3(pts.map(([x, z]) => [x, 3, z])); if (Q) { ctx.fillStyle = 'rgb(90,74,56)'; ctx.fill(Q); ctx.save(); ctx.clip(Q); ctx.strokeStyle = 'rgba(50,40,30,.6)'; ctx.lineWidth = 1; for (let k = 0; k < 20; k++) { const a = PJ((hsh(k, 83) - .5) * 1000, 3, P.z0 + hsh(k, 84) * 800), b = PJ((hsh(k, 85) - .5) * 1000, 3, P.z0 + hsh(k, 86) * 800); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); } } }
  /* rocas alrededor del estanque */
  for (let k = 0; k < 22; k++) { const a = k / 22 * TAU, x = Math.cos(a) * ((P.x1 - P.x0) / 2 + 20), z = (P.z0 + P.z1) / 2 + Math.sin(a) * ((P.z1 - P.z0) / 2 + 20); if (Math.abs(x) < RSV.PATH + 20) continue; put(z, () => { const p = PJ(x, 0, z), s = PS(z), w = (26 + hsh(k, 87) * 26) * s; ctx.fillStyle = cssc(shc([140, 136, 126], (hsh(k, 88) - .5) * .3)); ctx.beginPath(); ctx.ellipse(p[0], p[1] - w * .3, w, w * .55, 0, PI, 0); ctx.fill(); if (ren > .5) { ctx.fillStyle = 'rgba(90,150,80,.7)'; ctx.beginPath(); ctx.ellipse(p[0] - w * .2, p[1] - w * .7, w * .4, w * .15, 0, PI, 0); ctx.fill(); } }); }
  /* el puente de madera sobre el estanque */
  put(P.z0 - 1, () => { box3({ x0: -RSV.PATH - 10, x1: RSV.PATH + 10, y0: -36, y1: -20, z0: P.z0 - 60, z1: P.z1 + 60 }, { front: [130, 90, 60], top: RSVX.deck, left: [110, 76, 50], right: [110, 76, 50] });
    for (const x of [-RSV.PATH - 10, RSV.PATH + 10]) { ctx.strokeStyle = 'rgb(110,76,50)'; ctx.lineWidth = Math.max(1, 4 * PS(P.z0)); ctx.beginPath(); for (let z = P.z0 - 60; z <= P.z1 + 60; z += 100) { const a = PJ(x, -36, z), b = PJ(x, -110, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } const a = PJ(x, -110, P.z0 - 60), b = PJ(x, -110, P.z1 + 60); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
  /* las plantas (secas o vivas, según ren) */
  for (const [x, z, kind, v, keep] of RSVX.spots) put(z, () => { const live = RSVX.live[kind][v], dry = RSVX.dry[kind][v], sx = x < 0 ? -1 : 1, a = keep ? 1 : ren; if (a < 1) bill(dry, x, 0, z, { sx, a: kind === 'palm' ? 1 : .9 }); if (a > 0) bill(live, x, 0, z, { sx, a }); });
  /* el rincón de Hortensia: macetas, regadera y semilleros (siempre vivo) */
  put(RSV.CORNER.z, () => { const C = RSV.CORNER; box3({ x0: C.x - 140, x1: C.x + 140, y0: -70, y1: -60, z0: C.z - 40, z1: C.z + 40 }, { front: [150, 110, 70], top: [176, 136, 92] }); for (const dx of [-120, 120]) box3({ x0: C.x + dx - 5, x1: C.x + dx + 5, y0: -60, y1: 0, z0: C.z - 36, z1: C.z - 26 }, { front: [120, 86, 56] });
    for (let i = 0; i < 6; i++) { const p = PJ(C.x - 110 + i * 44, -70, C.z - 10), s = PS(C.z); ctx.fillStyle = 'rgb(196,110,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 14 * s, p[1] - 22 * s); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.lineTo(p[0] - 10 * s, p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = ['rgb(80,160,80)', 'rgb(120,170,250)', 'rgb(250,140,180)'][i % 3]; ctx.beginPath(); ctx.arc(p[0], p[1] - 28 * s, 11 * s, 0, TAU); ctx.fill(); }
    const w = PJ(C.x + 60, 0, C.z - 70), s = PS(C.z); ctx.fillStyle = 'rgb(90,150,170)'; ctx.fillRect(w[0] - 18 * s, w[1] - 30 * s, 36 * s, 30 * s); ctx.strokeStyle = 'rgb(90,150,170)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(w[0] + 18 * s, w[1] - 24 * s); ctx.lineTo(w[0] + 44 * s, w[1] - 44 * s); ctx.stroke(); });
  /* costillas de hierro y vidrio de la bóveda (con huecos rotos si está abandonada) */
  const n = 10, nz = Math.ceil((RSV.ZE - RSV.Z0) / RSV.RIB);
  for (let iz = nz - 1; iz >= 0; iz--) { const za = RSV.Z0 + iz * RSV.RIB, zb = Math.min(RSV.ZE, za + RSV.RIB);
    put(za + RSV.RIB * .5 + 4000, () => { for (const side of [-1, 1]) {
      { const broken = (1 - ren) > .3 && hsh(iz, 91 + side) < (1 - ren) * .5; const Q = poly3([[side * RSV.X1, 0, za], [side * RSV.X1, 0, zb], [side * RSV.X1, -RSV.HW, zb], [side * RSV.X1, -RSV.HW, za]]); if (Q && !broken) { ctx.fillStyle = ren > .5 ? `rgba(236,250,246,${.2 + .08 * (iz % 2)})` : `rgba(176,166,130,${.42 - ren * .3})`; ctx.fill(Q); } }
      for (let k = 0; k < n; k++) { const [x0, y0] = rsvArc(k, n, side), [x1, y1] = rsvArc(k + 1, n, side), broken = (1 - ren) > .3 && hsh(iz * 31 + k, 92 + side) < (1 - ren) * .35; const Q = poly3([[x0, y0, za], [x0, y0, zb], [x1, y1, zb], [x1, y1, za]]); if (Q && !broken) { ctx.fillStyle = ren > .5 ? `rgba(240,252,250,${.16 + .07 * ((k + iz) % 2)})` : `rgba(176,166,130,${.38 - ren * .3})`; ctx.fill(Q); } else if (Q && broken) { ctx.strokeStyle = 'rgba(220,236,236,.6)'; ctx.lineWidth = 1; const c = PJ((x0 + x1) / 2, (y0 + y1) / 2, (za + zb) / 2), d = PJ(x0, y0, za); ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); } } } });
  }
  put(4000, () => { ctx.strokeStyle = cssc(mixc([86, 66, 54], [40, 70, 64], ren)); ctx.lineCap = 'round';
    for (let iz = 0; iz <= nz; iz++) { const z = Math.min(RSV.ZE, RSV.Z0 + iz * RSV.RIB); ctx.lineWidth = Math.max(1, 9 * PS(z)); ctx.beginPath(); const a = PJ(-RSV.X1, 0, z); ctx.moveTo(a[0], a[1]); const b = PJ(-RSV.X1, -RSV.HW, z); ctx.lineTo(b[0], b[1]); for (let k = 0; k <= 20; k++) { const u = k / 20, [x, y] = u < .5 ? rsvArc(k, 10, -1) : rsvArc(20 - k, 10, 1), p = PJ(x, y, z); ctx.lineTo(p[0], p[1]); } const c = PJ(RSV.X1, 0, z); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
    ctx.lineWidth = 2; for (const [x, y] of [[-RSV.X1, -RSV.HW], [RSV.X1, -RSV.HW], [0, -RSV.HV], ...[2, 4, 6, 8].map(k => rsvArc(k, 10, -1)), ...[2, 4, 6, 8].map(k => rsvArc(k, 10, 1))]) { const a = PJ(x, y, RSV.Z0), b = PJ(x, y, RSV.ZE); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.lineCap = 'butt'; });
  /* enredaderas que cuelgan de la bóveda */
  put(3990, () => { for (let i = 0; i < 18; i++) { const z = 300 + hsh(i, 95) * 2800, side = i % 2 ? 1 : -1, [x, y] = rsvArc(1 + (i % 4), 10, side), L = 120 + hsh(i, 96) * 260 * (ren * .7 + .3), a = PJ(x, y, z), b = PJ(x - side * 20, y + L, z), s = PS(z); ctx.strokeStyle = cssc(ren > .5 ? [60, 130, 70] : [130, 110, 70]); ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + Math.sin(t * .6 + i) * 6 * s, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke();
    ctx.fillStyle = cssc(ren > .5 ? [80, 150, 80] : [150, 130, 80]); for (let q = 1; q < 8; q++) { const u = q / 8; ctx.beginPath(); ctx.ellipse(lerp(a[0], b[0], u) + (q % 2 ? 5 : -5) * s, lerp(a[1], b[1], u), 6 * s, 3 * s, q, 0, TAU); ctx.fill(); } } });
  /* cestas de flores que cuelgan de las costillas (reserva viva) */
  if (ren > .4) for (let iz = 1; iz < nz; iz += 2) for (const side of [-1, 1]) { const z = RSV.Z0 + iz * RSV.RIB, [x, y] = rsvArc(3, 10, side); put(z - 2, () => { const a = PJ(x * .55, y + 160, z), top = PJ(x * .55, y + 40, z), s = PS(z); ctx.strokeStyle = 'rgb(60,56,50)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(a[0], a[1]); ctx.stroke(); ctx.globalAlpha = clamp((ren - .4) / .4);
    ctx.fillStyle = 'rgb(150,110,70)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 22 * s, 12 * s, 0, 0, PI); ctx.fill(); for (let q = 0; q < 9; q++) { ctx.fillStyle = q % 3 ? 'rgb(80,150,80)' : ['rgb(250,120,170)', 'rgb(250,220,90)', 'rgb(170,150,250)'][(iz + q) % 3]; ctx.beginPath(); ctx.arc(a[0] + (q - 4) * 5 * s, a[1] - 4 * s + (q % 2) * 6 * s + (Math.abs(q - 4) > 2 ? 14 * s : 0), 6 * s, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }); }
  /* pájaros que cruzan la nave */
  if (ren > .6) for (let i = 0; i < 3; i++) { const ph = ((t * .07 + i * .33) % 1), z = 900 + i * 700, x = lerp(-1000, 1000, i % 2 ? ph : 1 - ph), y = -620 - Math.sin(ph * PI) * 200 + Math.sin(t * 9 + i) * 8; put(z, () => { const p = PJ(x, y, z), s = PS(z) * 12, f = Math.sin(t * 16 + i); ctx.fillStyle = ['rgb(60,120,200)', 'rgb(230,90,60)', 'rgb(250,200,60)'][i]; ctx.beginPath(); ctx.ellipse(p[0], p[1], s, s * .5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(p[0] - s * .3, p[1]); ctx.lineTo(p[0], p[1] - s * 1.4 * f); ctx.lineTo(p[0] + s * .5, p[1]); ctx.closePath(); ctx.fill(); }); }
  /* cristales rotos en el suelo y hojas secas (abandonada) */
  if (ren < 1) for (let i = 0; i < 40; i++) { const x = (hsh(i, 97) - .5) * 1700, z = 300 + hsh(i, 98) * 2900; put(z, () => { const p = PJ(x, -1, z), s = PS(z); if (i % 3) { ctx.fillStyle = `rgba(150,110,60,${1 - ren})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 8 * s, 3 * s, i, 0, TAU); ctx.fill(); } else { ctx.fillStyle = `rgba(220,240,240,${(1 - ren) * .8})`; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 4 * s); ctx.lineTo(p[0] + 12 * s, p[1]); ctx.lineTo(p[0] - 4 * s, p[1] + 3 * s); ctx.closePath(); ctx.fill(); } }); }
  /* el cartel de la entrada */
  if (o.sign ?? ren > .8) put(420, () => { const x = 300, z = 420, s = PS(z), b = PJ(x, 0, z), a = PJ(x, -170, z); ctx.strokeStyle = 'rgb(110,76,50)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(b[0] - 50 * s, b[1]); ctx.lineTo(a[0] - 50 * s, a[1]); ctx.moveTo(b[0] + 50 * s, b[1]); ctx.lineTo(a[0] + 50 * s, a[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(150,104,64)'; ctx.fillRect(a[0] - 90 * s, a[1] - 20 * s, 180 * s, 70 * s); ctx.fillStyle = 'rgb(250,236,200)'; ctx.font = `700 ${Math.max(4, 14 * s)}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('RESERVA NATURAL', a[0], a[1] + 4 * s); ctx.fillText('DEL INVERNADERO', a[0], a[1] + 22 * s); ctx.font = `600 ${Math.max(3, 10 * s)}px "Caveat", cursive`; ctx.fillText('Guarda: Hortensia Verdejo', a[0], a[1] + 40 * s); });
  if (ren > .3) rsvButterflies(t, Math.round(10 * ren), clamp((ren - .3) / .5));
  if (o.items) o.items(put, t);
  flush();
  /* luz: rayos por la bóveda y bruma baja */
  godRays(t, [[-300, 900, 160, 0], [200, 1600, 200, 1.5], [-100, 2400, 180, 3], [400, 700, 120, 2]], { y0: -1100, dx: 240, a: .1 + .08 * ren, col: mixc([255, 244, 200], [255, 190, 140], D) });
  { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const y = toPx(PJ(0, 0, 2200))[1], gr = ctx.createLinearGradient(0, y - H * .12, 0, y + H * .05); gr.addColorStop(0, 'rgba(230,246,236,0)'); gr.addColorStop(1, `rgba(230,246,236,${.12 + .1 * ren})`); ctx.fillStyle = gr; ctx.fillRect(0, y - H * .12, W, H * .2); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  if (D > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mixc([255, 255, 255], [250, 200, 180], D)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}
