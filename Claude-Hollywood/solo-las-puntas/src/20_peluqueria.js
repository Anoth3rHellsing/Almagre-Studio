/* =====================================================================
   SOLO LAS PUNTAS · LA PELUQUERÍA NACK (la guarida, en lo alto del Cerro Alegre de Valparaíso)
   Planta en cm (la cámara entra desde la sala y mira hacia +z): suelo de damero de z 150 a 1000, paredes en x ±600, techo en y −420.
     · el ventanal sobre la bahía en la pared del fondo: x −560…100, y −380…−70 (tres hojas; las dos de la izquierda se abren)
     · la pantalla con el mapa en el fondo, a la derecha: x 180…540, y −360…−150
     · el tocador con espejo de bombillas en la pared izquierda (z 330…780); el lavacabezas en (−470, z 880)
     · la puerta con campanilla en la pared derecha (z 280…440); el poste de barbero junto al ventanal (x 150, z 975)
     · la silla-trampa en (−120, z 640) y la Gran Permanente en (420, z 700)
   drawPelu(t, o): o.luz ('noche' | 'dia' | 'tarde'), o.open (0…1 ventanal abierto), o.door (0…1), o.screen (función del mapa: (g, w, h, t)),
   o.peina (0…1: el peine raya el mar), o.niebla (0…1: la camanchaca en la bahía y entrando), o.dark, o.items(put), o.fx(t)
   ===================================================================== */
const NPL = { X: 600, Z0: 150, ZB: 1000, CE: -420, WIN: { x0: -560, x1: 100, y0: -380, y1: -70 }, SCR: { x0: 180, x1: 540, y0: -360, y1: -150 }, DOOR: { z0: 280, z1: 440, h: 240 },
  CHAIR: { x: -120, z: 640 }, SINK: { x: -470, z: 880 }, MACH: { x: 520, z: 520 }, POLE: { x: 150, z: 975 }, MIRROR: { z0: 330, z1: 780 } };
/* la bahía de Valparaíso vista desde el cerro (se pinta una vez por luz) */
function npBahia(luz) {
  const T = tex(1600, 700, 1), g = T.g, r = mulberry32(luz === 'noche' ? 11 : luz === 'tarde' ? 12 : 13), hz = 300;
  const sky = luz === 'noche' ? [[0, '#0b1230'], [1, '#26305a']] : luz === 'tarde' ? [[0, '#3c3a78'], [.55, '#e08a7a'], [1, '#ffcf8a']] : [[0, '#6fb2e6'], [1, '#d6ecf6']];
  { const gr = g.createLinearGradient(0, 0, 0, hz); for (const [k, c] of sky) gr.addColorStop(k, c); g.fillStyle = gr; g.fillRect(0, 0, 1600, hz); }
  if (luz === 'noche') { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,240,${.3 + r() * .6})`; g.fillRect(r() * 1600, r() * hz * .9, 2, 2); } g.fillStyle = 'rgb(244,240,220)'; g.beginPath(); g.arc(1180, 80, 34, 0, TAU); g.fill(); }
  else if (luz === 'tarde') { const gr = g.createRadialGradient(560, hz - 10, 0, 560, hz - 10, 220); gr.addColorStop(0, 'rgba(255,240,180,1)'); gr.addColorStop(.25, 'rgba(255,200,120,.7)'); gr.addColorStop(1, 'rgba(255,160,100,0)'); g.fillStyle = gr; g.fillRect(300, 60, 520, 260); g.fillStyle = 'rgb(255,236,170)'; g.beginPath(); g.arc(560, hz - 4, 30, PI, TAU); g.fill(); }
  else for (let i = 0; i < 6; i++) { const x = r() * 1600, y = 40 + r() * 140; g.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 26, y + Math.sin(k) * 6, 40, 16, 0, 0, TAU); g.fill(); } }
  /* el mar */
  { const gr = g.createLinearGradient(0, hz, 0, 700); const C = luz === 'noche' ? ['#141c3a', '#070b18'] : luz === 'tarde' ? ['#c47a7a', '#3c3a6a'] : ['#3d86b8', '#1d4f7c']; gr.addColorStop(0, C[0]); gr.addColorStop(1, C[1]); g.fillStyle = gr; g.fillRect(0, hz, 1600, 400);
    for (let i = 0; i < 260; i++) { const y = hz + 4 + Math.pow(r(), 1.6) * 400, w = 6 + r() * 30 * (y - hz) / 400; g.fillStyle = luz === 'noche' ? 'rgba(200,210,255,.12)' : luz === 'tarde' ? 'rgba(255,220,170,.35)' : 'rgba(255,255,255,.3)'; g.fillRect(r() * 1600, y, w, 1.5); }
    if (luz === 'tarde') { g.fillStyle = 'rgba(255,230,160,.5)'; for (let y = hz + 4; y < 520; y += 6) g.fillRect(560 - (y - hz) * .5 - r() * 20, y, (y - hz) + 40 * r(), 2); } }
  /* los cerros de la derecha con sus casas de colores, y el puerto con sus grúas a la izquierda */
  const HC = [[214, 70, 60], [240, 196, 70], [70, 150, 200], [120, 190, 110], [230, 120, 160], [250, 240, 220], [150, 100, 190], [240, 140, 60]];
  for (const [x0, x1, top, sd] of [[700, 1600, 150, 1], [980, 1600, 210, 2], [1250, 1600, 120, 3]]) {
    g.fillStyle = luz === 'noche' ? '#1a1a2e' : luz === 'tarde' ? '#6a4a6a' : '#7f9a7a'; g.beginPath(); g.moveTo(x0, hz + 20); for (let x = x0; x <= x1; x += 20) g.lineTo(x, hz + 20 - (top + 30 * Math.sin(x * .01 + sd)) * Math.min(1, (x - x0) / 260)); g.lineTo(x1, hz + 20); g.fill();
    for (let i = 0; i < 260; i++) { const x = x0 + 30 + r() * (x1 - x0 - 30), ytop = hz + 20 - (top + 30 * Math.sin(x * .01 + sd)) * Math.min(1, (x - x0) / 260), y = ytop + r() * (hz + 20 - ytop); const c = HC[Math.floor(r() * HC.length)];
      if (luz === 'noche') { if (r() < .5) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},120,${.5 + r() * .5})`; g.fillRect(x, y, 2, 2); } } else { g.fillStyle = `rgb(${c.map(v => v * (luz === 'tarde' ? .8 : 1) | 0)})`; g.fillRect(x, y, 6 + r() * 6, 5 + r() * 4); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y, 6, 1.5); } } }
  g.fillStyle = luz === 'noche' ? '#141420' : '#4a4a5a'; g.fillRect(0, hz + 14, 520, 10); for (const x of [80, 170, 300, 420]) { g.fillRect(x, hz - 70, 6, 84); g.fillRect(x - 30, hz - 70, 70, 5); g.fillRect(x + 34, hz - 70, 3, 40); }
  for (const [x, c] of [[200, '#c84040'], [470, '#305090'], [640, '#e0e0e0']]) { g.fillStyle = luz === 'noche' ? '#202030' : c; g.fillRect(x, hz + 30, 70, 10); g.fillRect(x + 10, hz + 20, 36, 10); if (luz === 'noche') { g.fillStyle = 'rgba(255,220,140,.9)'; g.fillRect(x + 14, hz + 24, 3, 2); g.fillRect(x + 30, hz + 24, 3, 2); } }
  T.hz = hz / 700; return T;
}
function peluPaint() {
  NPX.bahia = { noche: npBahia('noche'), dia: npBahia('dia'), tarde: npBahia('tarde') };
  NPX.muro = matPlaster(1200, 420, { seed: 801, c: [170, 222, 204], cracks: 0 }); NPX.muroS = matPlaster(850, 420, { seed: 802, c: [156, 208, 192], cracks: 0 });
  for (const T of [NPX.muro, NPX.muroS]) { const g = T.g; g.fillStyle = 'rgba(255,190,210,.95)'; g.fillRect(0, T.h * .74, T.w, T.h * .26); g.fillStyle = 'rgba(255,255,255,.6)'; for (let x = 0; x < T.w; x += 30) g.fillRect(x, T.h * .74, 1.5, T.h * .26); for (let y = T.h * .74; y < T.h; y += 30) g.fillRect(0, y, T.w, 1.5); g.fillStyle = 'rgb(230,170,70)'; g.fillRect(0, T.h * .735, T.w, 6); texShade(T, '120,150,140', .18); }
  NPX.suelo = (() => { const T = tex(1200, 850, 1), g = T.g; for (let y = 0; y < 850; y += 50) for (let x = 0; x < 1200; x += 50) { g.fillStyle = ((x + y) / 50) % 2 ? 'rgb(30,28,34)' : 'rgb(240,236,226)'; g.fillRect(x, y, 50, 50); } texShade(T, '40,40,50', .12); return T; })();
  NPX.techo = matPlaster(1200, 850, { seed: 803, c: [246, 236, 226], cracks: 0 });
  NPX.puerta = matWood(160, 240, { seed: 804, c: [150, 96, 60] });
}
/* las letras de neón en la pared (en el plano z) */
function npNeon(s, x, y, z, size, col, k = 1) { const p = PJ(x, y, z), sz = size * PS(z); ctx.save(); ctx.font = `${sz}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = `rgba(${col},${.9 * k})`; ctx.shadowBlur = sz * .5;
  ctx.fillStyle = `rgba(${col},${.25 + .75 * k})`; ctx.fillText(s, p[0], p[1]); ctx.shadowBlur = 0; ctx.fillStyle = `rgba(255,255,255,${.6 * k})`; ctx.fillText(s, p[0], p[1]); ctx.restore(); if (k > .1) LGT(p[0], p[1], sz * 3, col, .35 * k); }
function drawPelu(t, o = {}) {
  lightsBegin(); T0(); const X = NPL.X, ZB = NPL.ZB, CE = NPL.CE, Wn = NPL.WIN, luz = o.luz || 'dia', open = clamp(o.open ?? 0), niebla = clamp(o.niebla ?? 0), zc = Math.max(NPL.Z0, CAM.z + 20), us = (zc - NPL.Z0) / (ZB - NPL.Z0);
  fill('#151215');
  /* la bahía por el ventanal (con un poco de paralaje), la raya del peine en el mar y la niebla que avanza */
  { const a = toPx(PJ(Wn.x0, Wn.y0, ZB)), b = toPx(PJ(Wn.x1, Wn.y1, ZB)), T = NPX.bahia[luz], w = b[0] - a[0], h = b[1] - a[1];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip();
    const sw = Math.max(w, h * T.w / T.h) * 1.25, sh = sw * T.h / T.w, ox = a[0] + w / 2 - sw / 2 - CAM.x * .08 * U, oy = a[1] + h * .55 - sh * T.hz; ctx.drawImage(T.c, ox, oy, sw, sh);
    if ((o.peina ?? 0) > .01) { const yh = oy + sh * T.hz; for (let i = 0; i < 26; i++) { const y = yh + 6 * U + i * i * .9 * U, ph = (t * 1.4 + i * .13) % 1; ctx.fillStyle = `rgba(255,255,255,${.35 * o.peina * (1 - ph)})`; ctx.fillRect(a[0], y, w, Math.max(1, (1 + i * .15) * U)); } }
    if (niebla > .01) { const yh = oy + sh * T.hz; for (let i = 0; i < 9; i++) { const ph = clamp(niebla * 1.4 - i * .05), x = a[0] + w * (1.1 - ph * 1.3) + Math.sin(t * .5 + i) * 20 * U, y = yh - 30 * U + i * 14 * U, rr = (80 + i * 18) * U; const gr = ctx.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(236,240,246,${.55 * Math.min(1, niebla * 2)})`); gr.addColorStop(1, 'rgba(244,246,250,0)'); ctx.fillStyle = gr; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }
    ctx.restore(); T0(); }
  /* techo, suelo, paredes (el fondo con el hueco del ventanal) */
  hplane(NPX.techo, -X, X, NPL.Z0, ZB, CE); hplane(NPX.suelo, -X, X, NPL.Z0, ZB, 0);
  vplaneC(NPX.muroS, [-X, zc], [-X, ZB], CE, 0, { u0: us }); vplaneC(NPX.muroS, [X, ZB], [X, zc], CE, 0, { u1: 1 - us });
  wallHoles(NPX.muro, [-X, ZB], [X, ZB], CE, 0, [[Wn.x0 + X, Wn.x1 + X, Wn.y0, Wn.y1]]);
  holeReveal('z', ZB - 30, Wn.x0, Wn.x1, Wn.y0, Wn.y1, 30, [214, 206, 196]);
  /* el ventanal: marco blanco, tres hojas; las dos de la izquierda se abren hacia dentro (se estrechan y se oscurecen) */
  { const s = PS(ZB), xm = [Wn.x0, Wn.x0 + 220, Wn.x0 + 440, Wn.x1];
    for (let i = 0; i < 3; i++) { const x0 = xm[i], x1 = xm[i + 1], k = i < 2 ? open : 0, hinge = i === 0 ? x0 : x1, dz = (x1 - x0) * Math.sin(k * 1.3), xx = (x1 - x0) * Math.cos(k * 1.3), xa = i === 0 ? x0 : x1 - xx, xb = i === 0 ? x0 + xx : x1, za = i === 0 ? ZB - 28 : ZB - 28 - dz, zb = i === 0 ? ZB - 28 - dz : ZB - 28;
      const P = poly3([[xa, Wn.y0 + 6, za], [xb, Wn.y0 + 6, zb], [xb, Wn.y1 - 6, zb], [xa, Wn.y1 - 6, za]]); if (P) { ctx.fillStyle = `rgba(200,230,240,${.12 + .1 * k})`; ctx.fill(P); ctx.strokeStyle = 'rgb(248,246,240)'; ctx.lineWidth = Math.max(2, 8 * s); ctx.stroke(P); }
      if (k < .5) { const p = PJ(lerp(xa, xb, .25), Wn.y0 + 40, lerp(za, zb, .25)), q = PJ(lerp(xa, xb, .55), Wn.y0 + 160, lerp(za, zb, .55)); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
    /* el pestillo (en el centro de las hojas que se abren) */
    { const p = PJ(Wn.x0 + 220, -220, ZB - 30); ctx.fillStyle = 'rgb(220,180,80)'; ctx.fillRect(p[0] - 5 * s, p[1] - 10 * s * (1 - open), 10 * s, 20 * s); }
    const sill = PJ(Wn.x0 - 30, Wn.y1, ZB - 50), sill2 = PJ(Wn.x1 + 30, Wn.y1 + 14, ZB - 50); ctx.fillStyle = 'rgb(246,240,232)'; ctx.fillRect(sill[0], sill[1], sill2[0] - sill[0], sill2[1] - sill[1]);
    const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); LGT((a[0] + b[0]) / 2, b[1], 800 * s, luz === 'noche' ? '120,140,230' : luz === 'tarde' ? '255,170,120' : '255,240,220', luz === 'noche' ? .15 : .3); }
  /* el letrero de neón y la pantalla del mapa */
  npNeon('Nack', -230, -405 + 0, ZB - 4, 30, '255,120,180', luz === 'noche' ? 1 : .7);
  { const S = NPL.SCR, a = PJ(S.x0, S.y0, ZB - 6), b = PJ(S.x1, S.y1, ZB - 6), s = PS(ZB); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, b[0] - a[0] + 16 * s, b[1] - a[1] + 16 * s);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); ctx.translate(a[0], a[1]); if (o.screen) o.screen(ctx, b[0] - a[0], b[1] - a[1], t); else { ctx.fillStyle = 'rgb(30,20,34)'; ctx.fillRect(0, 0, b[0] - a[0], b[1] - a[1]); } ctx.restore(); T0();
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]), '255,160,190', .25); }
  /* el tocador de la izquierda: encimera, espejo con bombillas, frascos */
  put(NPL.MIRROR.z1 + 10, () => { const x = -X + 2, z0 = NPL.MIRROR.z0, z1 = NPL.MIRROR.z1;
    box3({ x0: -X, x1: -X + 60, y0: -96, y1: -84, z0, z1 }, { top: [240, 236, 228], front: [200, 196, 190] }); box3({ x0: -X, x1: -X + 54, y0: -84, y1: 0, z0: z0 + 10, z1: z1 - 10 }, { front: [236, 150, 180], top: [236, 150, 180] });
    const P = poly3([[x, -330, z0 + 20], [x, -330, z1 - 20], [x, -120, z1 - 20], [x, -120, z0 + 20]]); if (P) { ctx.fillStyle = 'rgb(176,206,214)'; ctx.fill(P); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = 4; ctx.stroke(P); }
    for (let z = z0 + 30; z <= z1 - 30; z += 45) for (const y of [-340, -110]) { const p = PJ(x + 2, y, z), s = PS(z); ctx.fillStyle = 'rgb(255,246,214)'; ctx.beginPath(); ctx.arc(p[0], p[1], 5 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 50 * s, '255,230,170', .4); }
    for (let i = 0; i < 7; i++) { const z = z0 + 60 + i * 60, p = PJ(-X + 30, -96, z), s = PS(z), c = [[236, 90, 120], [90, 170, 220], [240, 200, 80], [120, 200, 140]][i % 4]; ctx.fillStyle = cssc(c); ctx.fillRect(p[0] - 5 * s, p[1] - (18 + (i % 3) * 8) * s, 10 * s, (18 + (i % 3) * 8) * s); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(p[0] - 3 * s, p[1] - 14 * s, 2 * s, 8 * s); } });
  /* el lavacabezas */
  put(NPL.SINK.z, () => { const { x, z } = NPL.SINK; box3({ x0: x - 60, x1: x + 60, y0: -80, y1: 0, z0: z - 40, z1: z + 40 }, { front: [80, 70, 90], top: [80, 70, 90] }); const c = PJ(x, -84, z), s = PS(z); ctx.fillStyle = 'rgb(246,244,240)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 54 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,210,220)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 2 * s, 40 * s, 9 * s, 0, 0, TAU); ctx.fill();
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
