/* =====================================================================
   AGUA PASADA v2 · EL DIQUE DEL RÍO (la ribera compartida, de noche, en plena tormenta)
   Sobre drawRibera (mapas/src/50_ribera.js): el río crecido llega a la orilla y, al otro lado de la muralla de sacos, sube más
   que el prado. La muralla corre a lo largo de la orilla en z ≈ 1300 (x −5200…600) con DQ.ROWS filas que se apilan por orden
   (o.dique 0…1 = cuánto está hecha, de izquierda a derecha y de abajo arriba). Detrás, el agua alta (o.high, en cm sobre el prado)
   con espuma donde choca y troncos que bajan. La regla del río en x −700 (z 1480): franjas cada 20 cm.
   Delante: dos focos en postes con su cono de luz, montones de sacos, carretillas, barro y charcos.
   drawDique(t, { dique, high, flash, items, fx })
   ===================================================================== */
const DQ = { Z: 520, X0: -5200, X1: 2200, ROWS: 7, K: 1.5, GAUGE: { x: -700, z: 640 }, LAMPS: [[-3000, 260], [-1800, 230], [1100, 260]] };
/* un saco de arpillera: cuerpo con tono propio, costura, nudo, contorno oscuro y brillo de mojado */
function dqSaco(x, y, z, k, rot, seed, wet = 0) { const p = PJ(x, -y, z), s = PS(z) * k, tn = hsh(seed, 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  /* v5 · wet: los de abajo, empapados (más oscuros, con barro) */ ctx.fillStyle = cssc(mixc(mixc([150, 124, 84], [196, 170, 120], tn), [70, 56, 40], wet * .55)); ctx.strokeStyle = 'rgba(52,40,26,.85)'; ctx.lineWidth = Math.max(.6, 1.6 * s); ctx.beginPath(); ctx.ellipse(0, -8 * s, 23 * s, 9.5 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = cssc(mixc(mixc([186, 160, 112], [222, 198, 150], tn), [96, 78, 54], wet * .5)); ctx.beginPath(); ctx.ellipse(-5 * s, -12 * s, 15 * s, 4 * s, 0, 0, TAU); ctx.fill();
  if (wet > .3) { ctx.fillStyle = `rgba(60,44,28,${.35 * wet})`; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse((hsh(seed, i + 4) - .5) * 30 * s, -3 * s, (3 + hsh(seed, i + 7) * 5) * s, 2 * s, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = `rgba(210,226,240,${.22 * wet})`; ctx.fillRect(-16 * s, -4 * s, 26 * s, 1.2 * s); }
  ctx.strokeStyle = 'rgba(90,70,44,.7)'; ctx.lineWidth = Math.max(.5, 1 * s); ctx.beginPath(); ctx.moveTo(-16 * s, -6 * s); ctx.lineTo(14 * s, -6 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(110,86,56)'; ctx.beginPath(); ctx.ellipse(20 * s, -9 * s, 4 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(200,220,240,.18)'; ctx.fillRect(-14 * s, -15 * s, 18 * s, 1.5 * s); ctx.restore(); }
/* la muralla: filas de sacos al tresbolillo (d = 0…1 hecha), estacas cada tanto y tramos tapados con lona azul */
function dqMuralla(put_, t, d) { const k = DQ.K, step = 32 * k, perRow = Math.ceil((DQ.X1 - DQ.X0) / step), tot = perRow * DQ.ROWS, n = Math.floor(d * tot);
  for (let f = 0; f < DQ.ROWS; f++) { const z = DQ.Z - f * 3; put_(z - 1 - f * .01, () => { /* la sombra entre filas */ if (f > 0 && n > f * perRow) { const a = PJ(DQ.X0, -f * 13 * k + 2, z), b = PJ(DQ.X1, -f * 13 * k + 2, z); ctx.strokeStyle = 'rgba(30,22,14,.5)'; ctx.lineWidth = Math.max(1, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      for (let i = 0; i < perRow; i++) { const idx = f * perRow + i; if (idx >= n) break; const x = DQ.X0 + (i + (f % 2) * .5) * step + (hsh(i, f) - .5) * 8; dqSaco(x, f * 13 * k + (hsh(i, f + 3) - .5) * 3, z, k, (hsh(i, f + 7) - .5) * .16, idx, f < 2 ? 1 - f * .45 : 0); } }); }
  const done = d >= .98; put_(DQ.Z - 30, () => { for (let x = DQ.X0 + 300; x < DQ.X1; x += 700) { const a = PJ(x, -170, DQ.Z - 26), b = PJ(x, 20, DQ.Z - 26), s = PS(DQ.Z); ctx.strokeStyle = 'rgb(90,64,40)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (done) for (const [x0, x1] of [[-4600, -3900], [-1600, -900], [300, 900]]) dqLona(t, x0, x1);
    /* v5 · faroles de mano colgados de algunas estacas (luz cálida que se mece) y la pizarra de la cuadrilla */
    for (const x of [DQ.X0 + 1000, DQ.X0 + 3100, DQ.X0 + 4500]) dqvFarol(t, x, -150, DQ.Z - 30);
    dqvPizarra(DQ.X0 + 3800, DQ.Z - 30); }); }
/* v5 · un farol de mano colgado del gancho de una estaca: el asa, el cristal encendido que se mece y su resplandor */
function dqvFarol(t, x, y, z) { if (z - CAM.z < 30) return; const sw = Math.sin(t * 1.7 + x * .01) * .18, s = PS(z), h = PJ(x, y, z), L = 22 * s, c = [h[0] + Math.sin(sw) * L, h[1] + Math.cos(sw) * L];
  ctx.strokeStyle = 'rgb(40,36,30)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(c[0], c[1] - 6 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(40,44,40)'; ctx.fillRect(c[0] - 6 * s, c[1] - 7 * s, 12 * s, 3 * s); ctx.fillRect(c[0] - 6 * s, c[1] + 11 * s, 12 * s, 3 * s);
  const fl = parpadeo(t, x * .01, 'vela'); ctx.fillStyle = `rgba(255,${200 + 30 * fl | 0},120,.95)`; ctx.fillRect(c[0] - 5 * s, c[1] - 4 * s, 10 * s, 15 * s); ctx.fillStyle = 'rgba(255,250,220,.9)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 4 * s, 1.8 * s, 3.4 * s * fl, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(40,44,40)'; ctx.lineWidth = Math.max(.5, .8 * s); ctx.strokeRect(c[0] - 5 * s, c[1] - 4 * s, 10 * s, 15 * s);
  LGT(c[0], c[1] + 4 * s, 170 * s, '255,190,110', .5 * fl); const f = PJ(x, 0, z - 30); LGT(f[0], f[1], 160 * s, '255,190,110', .18 * fl); }
/* la pizarra de la cuadrilla clavada en una estaca: las filas que faltan, apuntadas con tiza */
function dqvPizarra(x, z) { if (z - CAM.z < 30) return; const s = PS(z), a = PJ(x - 50, -200, z - 2), b = PJ(x + 50, -130, z - 2);
  ctx.fillStyle = 'rgb(70,50,32)'; ctx.fillRect(a[0] - 3 * s, a[1] - 3 * s, b[0] - a[0] + 6 * s, b[1] - a[1] + 6 * s); ctx.fillStyle = 'rgb(34,44,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.fillStyle = 'rgba(236,236,226,.85)'; ctx.font = `600 ${Math.max(3, 13 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DIQUE · 7 FILAS', (a[0] + b[0]) / 2, a[1] + 16 * s); ctx.fillText('¡NADIE SE VA!', (a[0] + b[0]) / 2, a[1] + 40 * s);
  ctx.strokeStyle = 'rgba(236,236,226,.7)'; ctx.lineWidth = Math.max(.5, 1 * s); for (let i = 0; i < 6; i++) { const p = PJ(x - 40 + i * 7, -146, z - 2); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + (i === 4 ? -30 * s : 0), p[1] - 10 * s); ctx.stroke(); } }
/* v4 · una lona azul echada sobre los sacos: borde de arriba que cuelga entre ojales, pliegues, brillo de mojado y cuerdas a las estacas
   (antes, un cuadrilátero liso que en el plano final parecía un rectángulo azul pegado) */
function dqLona(t, x0, x1) { const z = DQ.Z - 25, n = 22, top = [], bot = [], s = PS(z), oj = [];
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), k = i % 4 === 0; if (k) oj.push(x);
    top.push([x, -150 + (k ? 0 : 7 * Math.sin((i % 4) / 4 * PI)) + Math.sin(t * 2 + i) * 1.2, z]); bot.push([x + (hsh(i, 31) - .5) * 30, -46 - hsh(i, 32) * 22 + Math.sin(t * 1.4 + i * .7) * 2, z - 3]); }
  const P = poly3(top.concat(bot.slice().reverse())); if (!P) return;
  const a = PJ(x0, -150, z), b = PJ(x0, -40, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(70,118,178)'); g.addColorStop(.55, 'rgb(46,84,140)'); g.addColorStop(1, 'rgb(30,56,96)'); ctx.fillStyle = g; ctx.fill(P);
  ctx.save(); ctx.clip(P);
  /* los pliegues: caen desde cada ojal y se abren hacia abajo */ for (let i = 0; i < n; i++) { const xa = lerp(x0, x1, i / n), xb = lerp(x0, x1, (i + 1) / n), q = poly3([[xa, -152, z], [xb, -152, z], [xb + 12, -30, z - 3], [xa + 12, -30, z - 3]]); if (!q) continue; ctx.fillStyle = i % 2 ? 'rgba(10,20,40,.22)' : 'rgba(170,210,255,.10)'; ctx.fill(q); }
  /* el brillo de mojado: una banda clara que tiembla y gotas que resbalan */ for (let i = 0; i < 3; i++) { const u = (hsh(i, 41) + t * .02) % 1, x = lerp(x0, x1, .15 + u * .7), q = poly3([[x - 30, -146, z], [x + 10, -146, z], [x + 40, -60, z - 3], [x, -60, z - 3]]); if (q) { ctx.fillStyle = 'rgba(200,230,255,.10)'; ctx.fill(q); } }
  for (let i = 0; i < 14; i++) { const ph = (t * .5 + hsh(i, 43)) % 1, p = PJ(lerp(x0, x1, hsh(i, 44)), -145 + ph * 95, z - 1); ctx.fillStyle = `rgba(220,240,255,${.5 * (1 - ph)})`; ctx.fillRect(p[0], p[1], Math.max(.8, 1.4 * s), Math.max(1.5, 4 * s)); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(160,200,240,.45)'; ctx.lineWidth = Math.max(.8, 1.6 * s); ctx.beginPath(); pj3(top).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  ctx.strokeStyle = 'rgba(14,26,48,.7)'; ctx.beginPath(); pj3(bot).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  /* ojales de latón y cuerdas tensas hasta el suelo, delante de la muralla */ for (const x of oj) { const p = PJ(x, -148, z), q = PJ(x + 14, 0, z - 60); ctx.strokeStyle = 'rgb(170,150,110)'; ctx.lineWidth = Math.max(.6, 1.1 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(206,180,110)'; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1, 2.6 * s), 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(70,50,30)'; ctx.fillRect(q[0] - 2 * s, q[1] - 10 * s, 4 * s, 10 * s); } }
/* el agua alta detrás de la muralla (y = −h), con la espuma contra los sacos y troncos que bajan */
function dqAguaAlta(t, h) { if (h < 1) return; const y = -h, P = poly3([[CAM.x - 9000, y, ORI.FAR], [CAM.x + 9000, y, ORI.FAR], [CAM.x + 9000, y, DQ.Z + 30], [CAM.x - 9000, y, DQ.Z + 30]]); if (!P) return;
  ctx.save(); const ga = PJ(0, y, ORI.FAR), gb = PJ(0, y, DQ.Z + 30), gg = ctx.createLinearGradient(0, ga[1], 0, gb[1]); gg.addColorStop(0, 'rgb(34,36,40)'); gg.addColorStop(1, 'rgb(78,64,46)'); ctx.fillStyle = gg; ctx.fill(P); ctx.clip(P);
  for (let i = 0; i < 90; i++) { const ph = (t * (.3 + hsh(i, 2) * .3) + hsh(i, 1)) % 1, x = CAM.x - 5000 + ph * 10000, z = DQ.Z + 60 + hsh(i, 3) * (ORI.FAR - DQ.Z - 60), a = PJ(x, y, z), b = PJ(x + 180, y, z); ctx.strokeStyle = `rgba(200,180,140,${.15 + .2 * hsh(i, 4)})`; ctx.lineWidth = Math.max(.6, 2.4 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
  /* los focos se reflejan en el agua alta: columnas temblorosas */ ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [lx] of DQ.LAMPS) for (let i = 0; i < 26; i++) { const z = DQ.Z + 80 + i * 40, p = PJ(lx + Math.sin(t * 3 + i) * 30, y, z), s = PS(z), w = (40 + i * 2) * s * (.6 + .4 * Math.sin(t * 5 + i * 1.7)); ctx.fillStyle = `rgba(255,240,200,${.22 * (1 - i / 26)})`; ctx.fillRect(p[0] - w / 2, p[1], w, Math.max(1, 6 * s)); } ctx.restore();
  /* v5 · manchas de espuma que el río arrastra (de izquierda a derecha) */ ctx.save(); ctx.clip(P); for (let i = 0; i < 26; i++) { const ph = (t * (.02 + hsh(i, 21) * .02) + hsh(i, 22)) % 1, x = CAM.x - 5000 + ph * 10000, z = DQ.Z + 50 + hsh(i, 23) * 700, p = PJ(x, y, z), s = PS(z), rx = (60 + hsh(i, 24) * 140) * s; ctx.fillStyle = `rgba(230,224,206,${.16 + .12 * hsh(i, 25)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, Math.max(.6, rx * .12), 0, 0, TAU); ctx.fill(); } ctx.restore();
  /* espuma donde choca con la muralla */ for (let i = 0; i < 70; i++) { const x = DQ.X0 + hsh(i, 5) * (DQ.X1 - DQ.X0), ph = (t * 2 + hsh(i, 6)) % 1, p = PJ(x, y - Math.sin(ph * PI) * 18, DQ.Z + 40), r = (8 + ph * 18) * PS(DQ.Z); ctx.fillStyle = `rgba(236,232,220,${.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); }
  /* troncos y ramas que bajan */ for (let i = 0; i < 5; i++) { const ph = (t * .05 + hsh(i, 9)) % 1, x = CAM.x - 4000 + ph * 8000, z = DQ.Z + 300 + hsh(i, 10) * 600, p = PJ(x, y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t + i) * .1); ctx.fillStyle = 'rgb(70,48,30)'; ctx.fillRect(-90 * s, -10 * s, 180 * s, 16 * s); ctx.fillStyle = 'rgb(110,80,50)'; ctx.beginPath(); ctx.ellipse(90 * s, -2 * s, 6 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,42,28)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(-30 * s, -8 * s); ctx.lineTo(-60 * s, -40 * s); ctx.stroke(); ctx.restore(); } }
/* la regla del río: un poste con franjas rojas y blancas cada 20 cm y números; el agua marca el nivel */
function dqRegla(t, h) { const { x, z } = DQ.GAUGE, s = PS(z); for (let k = 0; k < 12; k++) { const a = PJ(x - 14, -k * 20 - 20, z), b = PJ(x + 14, -k * 20, z); ctx.fillStyle = k % 2 ? 'rgb(200,52,46)' : 'rgb(232,228,216)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); if (k % 2 === 0) { ctx.fillStyle = 'rgb(232,228,216)'; ctx.font = `${Math.max(3, 14 * s)}px "Space Mono", monospace`; ctx.fillText(String(k / 2 * .4 + .4).slice(0, 3), b[0] + 4 * s, a[1] + 14 * s); } }
  const lg = PJ(x - 60, -200, z - 20); LGT(lg[0], lg[1], 220 * s, '255,240,200', .35); const tp = PJ(x, -260, z); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(tp[0] - 3 * s, tp[1], 6 * s, 20 * s); const w = PJ(x, -h, z); ctx.strokeStyle = 'rgba(240,236,220,.8)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(w[0] - 30 * s, w[1]); ctx.lineTo(w[0] + 30 * s, w[1]); ctx.stroke(); }
/* un foco en su poste, con el cono de luz que baja hacia la muralla */
function dqFoco(t, x, z) { const top = PJ(x, -620, z), bot = PJ(x, 0, z), s = PS(z); sombraContacto(x - 10, x + 10, z - 10, z + 10, { r: 16, a: .5, round: true }); cil3([x, 0, z], [x, -620, z], 4.5, [40, 40, 44], { shine: .7 }); cil3([x - 40, -623, z], [x + 40, -623, z], 3, [34, 34, 38]);
  for (let k = 0; k < 4; k++) { const a = PJ(x + 4, -140 - k * 120, z - 4), b = PJ(x + 4, -260 - k * 120, z - 4); ctx.strokeStyle = 'rgba(20,20,22,.8)'; ctx.lineWidth = Math.max(.5, 1 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 5 * s, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); }
  PRS_LUZ.push({ x, y: -620, z, yf: 0, rf: 340, col: [255, 248, 220], k: .9 });
  for (const dx of [-28, 28]) { const h = PJ(x + dx, -630, z); ctx.fillStyle = 'rgb(250,246,220)'; ctx.fillRect(h[0] - 12 * s, h[1] - 10 * s, 24 * s, 16 * s); LGT(h[0], h[1], 120 * s, '255,250,220', .35); }
  /* (el cono de antes, un triángulo hacia la muralla, ahora es el de prsLuces: vertical, con la lluvia dentro, después del velo) */
  const f = PJ(x + 100, 0, DQ.Z - 60); LGT(f[0], f[1], 600 * PS(DQ.Z), '255,250,220', .22); }
/* una carretilla con sacos */
function dqCarretilla(x, z, n = 2) { const s = PS(z), p = PJ(x, 0, z); ctx.fillStyle = 'rgb(70,96,120)'; ctx.beginPath(); ctx.moveTo(p[0] - 50 * s, p[1] - 44 * s); ctx.lineTo(p[0] + 40 * s, p[1] - 44 * s); ctx.lineTo(p[0] + 26 * s, p[1] - 18 * s); ctx.lineTo(p[0] - 40 * s, p[1] - 18 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(26,26,30)'; ctx.beginPath(); ctx.arc(p[0] + 34 * s, p[1] - 12 * s, 12 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] - 50 * s, p[1] - 40 * s); ctx.lineTo(p[0] - 90 * s, p[1] - 30 * s); ctx.moveTo(p[0] - 36 * s, p[1] - 18 * s); ctx.lineTo(p[0] - 40 * s, p[1]); ctx.stroke(); for (let k = 0; k < n; k++) saco(x - 10 + k * 20, 44 + k * 8, z - 2, .8, (k - .5) * .2); }
/* v5 · los rociones: golpes de agua que saltan por encima de la muralla aquí y allá (cada uno con su penacho y sus gotas) */
function dqvRociones(t, h) { const k = clamp((h - 20) / 100); if (k < .05) return; const top = DQ.ROWS * 13 * DQ.K, z = DQ.Z + 20;
  for (let i = 0; i < 7; i++) { const per = 2.2 + hsh(i, 1) * 1.6, u = (t + hsh(i, 2) * per) / per, cyc = Math.floor(u), ph = u - cyc, x = DQ.X0 + 300 + hsh(i * 7 + cyc, 3) * (DQ.X1 - DQ.X0 - 600); if (ph > .7) continue; const q = ph / .7, s = PS(z);
    const m = PJ(x, -top - q * 120 * k, z), r = (30 + q * 110) * s, g = ctx.createRadialGradient(m[0], m[1], 0, m[0], m[1], r); g.addColorStop(0, `rgba(226,232,240,${.32 * k * (1 - q)})`); g.addColorStop(1, 'rgba(226,232,240,0)'); ctx.fillStyle = g; ctx.fillRect(m[0] - r, m[1] - r, r * 2, r * 2);
    for (let j = 0; j < 10; j++) { const a = (hsh(j, i + cyc) - .5) * 1.6, v = 160 + hsh(j, 5) * 140, px = x + Math.sin(a) * v * q * 1.2, py = -top - (Math.cos(a) * v * q - 300 * q * q) * k, p = PJ(px, Math.min(0, py), z - q * 40); ctx.fillStyle = `rgba(236,242,250,${.7 * (1 - q)})`; ctx.fillRect(p[0] - s, p[1] - 1.5 * s, Math.max(1, 2 * s), Math.max(1.4, 3.4 * s)); } } }
function drawDique(t, o = {}) { const d = o.dique ?? 1, h = o.high ?? 60, fl = o.flash ?? 0; PRS_LUZ.length = 0;
  drawRibera(t, { hour: 23.6, storm: .85, mist: 0, rain: 1, flood: .3, debris: 1, lit: 1, house: 'ok', mud: 1, flash: fl,
    items: (put_, tt) => {
      put_(165, () => { for (let i = 0; i < 40; i++) { const z = Math.max(CAM.z + 60, -200) + hsh(i, 1) * Math.max(10, 300 - Math.max(CAM.z + 60, -200)), p = PJ(CAM.x + (hsh(i, 2) - .5) * 4000, 0, z), s2 = PS(z); ctx.fillStyle = 'rgba(80,64,44,.5)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 60 * s2, 10 * s2, 0, 0, TAU); ctx.fill(); } });
      put_(DQ.Z + 40, () => dqAguaAlta(t, h));
      dqMuralla(put_, t, d); put_(DQ.Z - 31, () => rinconSombra([DQ.X0, DQ.Z - 34], [DQ.X1, DQ.Z - 34], { h: 0, d: 70, a: .4 })); if (d > .9) put_(DQ.Z - 2, () => dqvRociones(t, h));
      put_(DQ.GAUGE.z, () => dqRegla(t, h));
      for (const [x, z] of DQ.LAMPS) put_(z, () => dqFoco(t, x, z));
      /* montones de sacos llenos esperando, carretillas y palas clavadas en la arena */
      for (const [x, z, n] of [[-2400, 330, 9], [-1300, 300, 7], [-200, 340, 6]]) put_(z, () => { sombraContacto(x - 90, x + 100, z - 18, z + 10, { r: 26, a: .5 }); for (let i = 0; i < n; i++) saco(x + (i % 4) * 40 - 60, Math.floor(i / 4) * 16, z - Math.floor(i / 4) * 4, 1.1, (hsh(i, x) - .5) * .3); });
      for (const [x, z] of [[-1900, 260], [-500, 280]]) put_(z, () => { sombraContacto(x - 60, x + 50, z - 14, z + 14, { r: 18, a: .45 }); dqCarretilla(x, z, 2); });
      for (const [x, z] of [[-2700, 360], [-1100, 380]]) put_(z, () => { const a = PJ(x, -120, z), b = PJ(x + 10, 0, z), s = PS(z); ctx.strokeStyle = 'rgb(110,80,50)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(120,124,130)'; ctx.fillRect(b[0] - 8 * s, b[1] - 6 * s, 16 * s, 20 * s); });
      for (const [x, z, rx, rz] of [[-2200, 200, 220, 50], [-600, 260, 260, 50], [-3400, 320, 180, 40], [600, 300, 240, 50]]) put_(z + 50, () => charcoLluvia(t, x, z, rx, rz, { glow: [255, 250, 220], rain: 1 }));
      if (o.items) o.items(put_, tt); },
    fx: () => { tint('30,34,70', .32); prsLuces(t, 1, { wet: false, k: .8 }); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [x, z] of DQ.LAMPS) { const p = PJ(x, -630, z), r = 110 * PS(z), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, 'rgba(255,250,220,.55)'); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } ctx.restore(); if (o.fx) o.fx(t); } }); }
