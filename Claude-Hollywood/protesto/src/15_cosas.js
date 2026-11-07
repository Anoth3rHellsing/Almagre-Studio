/* =====================================================================
   ¡PROTESTO! · LO DEL GÉNERO Y LA UTILERÍA (en pantalla, por encima del mundo)
   · bocadillos: el grito con bocadillo de pinchos que tiembla (BOC_PR). Tamaños: 'p' (Teo: pequeño, tiembla y se desinfla),
     'm' (Valeria: correcto pero bajito), 'f' (el fiscal: gris y afilado), 'xl' (Ramiro: a pantalla completa, con el cuadro congelado)
   · líneas de velocidad detrás de quien grita (solo por los bordes: el centro queda limpio)
   · las fichas de prueba con su sello (A: el presupuesto, B: las cartas de la gota, C: el memorándum del Grifo, D: el sobre de la Junta),
     las fichas de los expedientes de cuac-fu, la caja NO IMPORTANTE, la nota del coche en el puente
   ===================================================================== */
/* ---------- los bocadillos ---------- */
const BOC_PR = [
  { t0: QPT1.protesto, t1: QPT1.denegada + 1.6, des: QPT1.denegada + .2, txt: '¡Protesto!', tam: 'p', x: .32, y: .62 },
  { t0: QLIN.valeria, t1: QLIN.valeria + 2.2, txt: 'Protesto.', tam: 'm', x: .3, y: .64 },
  { t0: QPRT.protesto, t1: QPRT.protesto + 2.6, txt: '¡PROTESTO!', tam: 'xl', x: .5, y: .45 },
  { t0: QPRT.protT, t1: QPRT.denT + .6, des: QPRT.denT + .05, txt: '¡Protesto!', tam: 'f', x: .68, y: .62 },
];
function pinchosPR(cx, cy, rx, ry, n, seed, jit = .22) { const P = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, r = i % 2 ? 1 - jit - hsh(i, seed) * .1 : 1 + hsh(i, seed + 1) * .18; P.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); } return P; }
function bocadilloPR(t, B) { if (t < B.t0 || t > B.t1) return; const k = insK(), a = t - B.t0, pop = a < .14 ? lerp(.3, 1.18, a / .14) : a < .26 ? lerp(1.18, 1, (a - .14) / .12) : 1, out = clamp((B.t1 - t) / .2);
  const des = B.des && t > B.des ? sm(clamp((t - B.des) / .9)) : 0, size = { p: .62, m: .78, f: .9, xl: 1.55 }[B.tam] * (1 - des * .55), sh = (B.tam === 'xl' ? 9 : B.tam === 'p' ? 4 : 5) * k * (a < .5 ? 1 - a * 2 : B.tam === 'p' ? .35 : 0);
  const cx = W * B.x + Math.sin(t * 61) * sh, cy = H * B.y + Math.cos(t * 47) * sh + des * 60 * k, rx = 300 * k * size * pop, ry = 120 * k * size * pop;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out * (1 - des * .6);
  const fillC = B.tam === 'f' ? 'rgb(214,218,226)' : 'rgb(255,252,240)', ink = B.tam === 'f' ? 'rgb(40,44,52)' : B.tam === 'p' ? 'rgb(120,40,30)' : 'rgb(200,30,30)', P = pinchosPR(cx, cy, rx, ry, B.tam === 'xl' ? 16 : 11, B.tam === 'xl' ? 7 : 3, B.tam === 'f' ? .34 : .22);
  ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x + 8 * k, y + 8 * k) : ctx.moveTo(x + 8 * k, y + 8 * k)); ctx.closePath(); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill();
  ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = fillC; ctx.fill(); ctx.lineWidth = (B.tam === 'xl' ? 12 : 7) * k * size; ctx.strokeStyle = 'rgb(20,16,18)'; ctx.lineJoin = 'miter'; ctx.stroke();
  const fs = (B.tam === 'm' ? 70 : 96) * k * size * pop; ctx.font = `${fs}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const tilt = B.tam === 'xl' ? -.06 : B.tam === 'p' ? .05 + des * .25 : -.03; ctx.translate(cx, cy); ctx.rotate(tilt);
  ctx.lineWidth = 10 * k * size; ctx.strokeStyle = 'rgb(20,16,18)'; ctx.strokeText(B.txt, 0, 6 * k * size); ctx.fillStyle = ink; ctx.fillText(B.txt, 0, 6 * k * size);
  if (B.tam === 'xl') { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillText(B.txt, -3 * k, 3 * k); }
  ctx.restore(); T0(); }
function bocadillosPR(t) { for (const B of BOC_PR) bocadilloPR(t, B);
  /* el destello y el cuadro congelado del grito de Ramiro */ const a = t - QPRT.protesto; if (a > -.02 && a < .5) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(1 - a / .5) * .7; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
/* ---------- líneas de velocidad (manga): rayos desde el centro, solo en el borde ---------- */
function lineasPR(t, a = 1, col = '20,16,18', o = {}) { if (a < .01) return; const cx = W * (o.x ?? .5), cy = H * (o.y ?? .5), R0 = Math.hypot(W, H) * (o.r0 ?? .34), R1 = Math.hypot(W, H) * .8, n = o.n ?? 90, fr = Math.floor(t * 12);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = `rgb(${col})`;
  for (let i = 0; i < n; i++) { const an = (i + hsh(i, fr) * .8) / n * TAU, r0 = R0 * (1 + hsh(i, fr + 7) * .35), w = (.004 + hsh(i, fr + 3) * .01); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); ctx.lineTo(cx + Math.cos(an - w) * R1, cy + Math.sin(an - w) * R1); ctx.lineTo(cx + Math.cos(an + w) * R1, cy + Math.sin(an + w) * R1); ctx.fill(); }
  ctx.restore(); T0(); }
/* el fondo de «momento clave» detrás del primer plano: un degradado de color con las líneas (se pinta encima del decorado, debajo del personaje) */
function fondoGolpePR(t, a, c0 = [250, 210, 120], c1 = [200, 60, 40]) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) * .6); g.addColorStop(0, cssc(c0)); g.addColorStop(1, cssc(c1)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); lineasPR(t, a * .55, '255,250,230', { r0: .1, n: 70 }); }
/* ---------- las fichas en pantalla (cartas, sellos, expedientes) ---------- */
function papelPR(g, x, y, w, h, rot = 0, col = [246, 240, 224]) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); g.fillStyle = cssc(col); g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = 'rgba(120,100,70,.5)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h); }
function renglonesPR(g, x0, y0, w, n, gap, col = 'rgba(60,50,40,.5)', seed = 1) { g.fillStyle = col; for (let i = 0; i < n; i++) g.fillRect(x0, y0 + i * gap, w * (.6 + hsh(i, seed) * .4), gap * .28); }
function selloPR(g, x, y, txt, s = 1, col = 'rgb(200,36,40)', rot = -.14) { g.save(); g.translate(x, y); g.rotate(rot); g.font = `${30 * s}px "Bebas Neue", sans-serif`; const w = g.measureText(txt).width + 24 * s; g.strokeStyle = col; g.lineWidth = 4 * s; g.strokeRect(-w / 2, -22 * s, w, 44 * s); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 2 * s); g.restore(); }
function gotaSelloPR(g, x, y, s = 1) { g.fillStyle = 'rgb(60,120,190)'; g.beginPath(); g.moveTo(x, y - 14 * s); g.bezierCurveTo(x + 11 * s, y, x + 10 * s, y + 10 * s, x, y + 10 * s); g.bezierCurveTo(x - 10 * s, y + 10 * s, x - 11 * s, y, x, y - 14 * s); g.fill(); g.strokeStyle = 'rgb(60,120,190)'; g.lineWidth = 2 * s; g.beginPath(); g.arc(x, y, 20 * s, 0, TAU); g.stroke(); }
function juntaSelloPR(g, x, y, s = 1) { g.strokeStyle = 'rgb(150,30,40)'; g.lineWidth = 3 * s; g.beginPath(); g.arc(x, y, 30 * s, 0, TAU); g.stroke(); g.fillStyle = 'rgb(150,30,40)'; for (const dx of [-14, 0, 14]) { g.fillRect(x + dx * s - 5 * s, y - 13 * s, 10 * s, 24 * s); g.fillStyle = 'rgb(246,240,224)'; g.fillRect(x + dx * s - 3 * s, y - 8 * s, 6 * s, 2 * s); g.fillRect(x + dx * s - 3 * s, y, 6 * s, 2 * s); g.fillStyle = 'rgb(150,30,40)'; } }
/* una prueba: kind 'A'…'D', a = entrada 0…1 (desliza desde abajo con un giro), con la etiqueta PRUEBA X y su sello que cae */
function pruebaPR(t, kind, a, t0 = 0, o = {}) { if (a < .01) return; const k = insK(), g = ctx, e = 1 - Math.pow(1 - clamp(a), 3), cx = W * (o.x ?? .5), cy = H * (o.y ?? .5) + (1 - e) * H * .7, rot = (1 - e) * .4 + (o.rot ?? -.03);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = clamp(a * 2) * (o.alpha ?? 1); const s = k * (o.s ?? 1);
  if (kind === 'A') { papelPR(g, cx, cy, 420 * s, 520 * s, rot); g.fillStyle = 'rgb(70,74,84)'; g.font = `${26 * s}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('SINERGIA · CIUDAD REJILLA', 0, -210 * s); g.font = `${15 * s}px "Space Mono", monospace`; g.fillText('A la jefa de A.G.U.A., Almagre', 0, -176 * s);
    renglonesPR(g, -170 * s, -140 * s, 340 * s, 6, 22 * s); g.fillStyle = 'rgb(40,40,46)'; g.font = `700 ${22 * s}px "Space Mono", monospace`; g.fillText('CASOS DEL EJERCICIO: 0', 0, 30 * s); renglonesPR(g, -170 * s, 70 * s, 340 * s, 4, 22 * s, undefined, 4);
    const st = clamp((t - t0 - .5) / .2); if (st > 0) { g.globalAlpha *= st; selloPR(g, 10 * s, 190 * s, 'PRESUPUESTO EN REVISIÓN', s * (1.6 - .6 * st), 'rgb(200,36,40)', -.12); } }
  else if (kind === 'B') { const vill = [['BEIGE', '2 MAR'], ['BARÓN', '9 JUN'], ['DÚPLEX', '14 SEP'], ['TÉMPANO', '3 ENE'], ['BOTONES', '21 ABR'], ['CAUDAL', '30 JUL']];
    vill.forEach(([n, f], i) => { const u = clamp((t - t0) * 2.2 - i * .35); if (u <= 0 && i > 0) return; g.save(); g.translate(cx + (i - 2.5) * 70 * s * u, cy + (Math.abs(i - 2.5) * 12 - 10) * s * u); g.rotate(rot + (i - 2.5) * .09 * u); papelPR(g, 0, 0, 230 * s, 300 * s, 0);
      gotaSelloPR(g, 70 * s, -100 * s, s); g.fillStyle = 'rgb(50,46,40)'; g.font = `${24 * s}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText(n, -30 * s, -96 * s); g.font = `${14 * s}px "Space Mono", monospace`; g.fillText('llega el ' + f, -10 * s, -66 * s);
      renglonesPR(g, -90 * s, -30 * s, 180 * s, 6, 20 * s, undefined, i + 3); g.restore(); g.restore(); }); }
  else if (kind === 'C') { papelPR(g, cx, cy, 460 * s, 340 * s, rot, [236, 240, 246]); g.fillStyle = 'rgb(60,64,74)'; g.font = `${22 * s}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('MEMORÁNDUM · DIRECCIÓN DE A.G.U.A.', 0, -130 * s);
    g.fillStyle = 'rgb(30,30,36)'; g.font = `700 ${25 * s}px "Space Mono", monospace`; g.fillText('SIN CASOS, NO HAY AGENCIA.', 0, -60 * s); g.fillText('SIN AGENCIA, NO HAY ROSA.', 0, -20 * s);
    /* la firma: un grifo dibujado de un trazo y G. G. */ g.strokeStyle = 'rgb(150,110,40)'; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(60 * s, 90 * s); g.lineTo(60 * s, 60 * s); g.lineTo(120 * s, 60 * s); g.quadraticCurveTo(140 * s, 60 * s, 140 * s, 84 * s); g.moveTo(45 * s, 52 * s); g.lineTo(75 * s, 52 * s); g.stroke();
    g.fillStyle = 'rgb(60,120,190)'; g.beginPath(); g.ellipse(140 * s, 100 * s + ((t * 1.5) % 1) * 20 * s, 4 * s, 6 * s, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(80,70,60)'; g.font = `italic 700 ${22 * s}px "Playfair Display", serif`; g.fillText('G. G.', -60 * s, 90 * s); }
  else if (kind === 'D') { papelPR(g, cx, cy, 480 * s, 300 * s, rot, [232, 220, 190]); g.strokeStyle = 'rgba(150,120,80,.6)'; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(-240 * s, -150 * s); g.lineTo(0, 10 * s); g.lineTo(240 * s, -150 * s); g.stroke();
    g.fillStyle = 'rgb(60,50,40)'; g.font = `${20 * s}px "Space Mono", monospace`; g.textAlign = 'center'; g.fillText('Sra. Rosa Mijares · A.G.U.A. · Almagre', 0, 80 * s); g.font = `${14 * s}px "Space Mono", monospace`; g.fillText('PERSONAL Y CONFIDENCIAL · «una oferta»', 0, 108 * s);
    const st = clamp((t - t0 - .4) / .25); if (st > 0) { g.globalAlpha *= st; juntaSelloPR(g, 0, 10 * s, s * (1.8 - .8 * st)); g.fillStyle = 'rgb(150,30,40)'; g.font = `${16 * s}px "Bebas Neue", sans-serif`; g.fillText('JUNTA DE SINERGIA', 0, 58 * s); } }
  g.restore();
  /* la etiqueta PRUEBA X en la esquina, con el sello que cae */ if (o.etiqueta !== false) { const u = clamp((t - t0 - .15) / .25); if (u > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.min(u, clamp(a * 2)); g.translate(W * .16, H * .2); g.rotate(-.1); const sc = 1.6 - .6 * sm(u); g.scale(sc, sc);
    g.fillStyle = 'rgb(255,250,236)'; g.fillRect(-110 * k, -40 * k, 220 * k, 80 * k); g.strokeStyle = 'rgb(20,16,18)'; g.lineWidth = 5 * k; g.strokeRect(-110 * k, -40 * k, 220 * k, 80 * k); g.fillStyle = 'rgb(200,30,30)'; g.font = `${58 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PRUEBA ' + kind, 0, 4 * k); g.restore(); } }
  T0(); }
/* ---------- la caja de Botones: NO IMPORTANTE (en el mundo) ---------- */
function cajaBotonesPR(x, y, z, k = 1, abierta = 0) { const s = PS(z) * k, p = PJ(x, -y, z);
  /* (la llevan en brazos o en el regazo: sin sombra en el suelo) el costado en sombra y la tapa (cartón con volumen), el frente con su degradado, la cinta de embalar y un pico aplastado */
  ctx.fillStyle = 'rgb(126,94,58)'; ctx.beginPath(); ctx.moveTo(p[0] + 26 * s, p[1]); ctx.lineTo(p[0] + 34 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 34 * s, p[1] - 36 * s); ctx.lineTo(p[0] + 26 * s, p[1] - 30 * s); ctx.fill();
  if (abierta <= 0) { ctx.fillStyle = 'rgb(196,156,104)'; ctx.beginPath(); ctx.moveTo(p[0] - 26 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 26 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 34 * s, p[1] - 36 * s); ctx.lineTo(p[0] - 18 * s, p[1] - 36 * s); ctx.fill(); ctx.fillStyle = 'rgba(214,190,140,.9)'; ctx.fillRect(p[0] - 6 * s, p[1] - 36 * s, 10 * s, 6 * s); }
  { const g = ctx.createLinearGradient(0, p[1] - 30 * s, 0, p[1]); g.addColorStop(0, 'rgb(186,146,96)'); g.addColorStop(1, 'rgb(156,118,74)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 26 * s, p[1] - 30 * s, 52 * s, 30 * s); }
  ctx.fillStyle = 'rgba(214,190,140,.9)'; ctx.fillRect(p[0] - 5 * s, p[1] - 30 * s, 10 * s, 8 * s); ctx.fillStyle = 'rgba(90,60,30,.35)'; ctx.beginPath(); ctx.moveTo(p[0] - 26 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 20 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 26 * s, p[1] - 24 * s); ctx.fill();
  ctx.fillStyle = 'rgb(150,112,70)'; ctx.fillRect(p[0] - 26 * s, p[1] - 30 * s, 52 * s, 1.6 * s);
  if (abierta > 0) { ctx.fillStyle = 'rgb(130,96,58)'; ctx.beginPath(); ctx.moveTo(p[0] - 26 * s, p[1] - 30 * s); ctx.lineTo(p[0] - 34 * s, p[1] - 30 * s - 16 * s * abierta); ctx.lineTo(p[0] - 8 * s, p[1] - 30 * s - 18 * s * abierta); ctx.lineTo(p[0], p[1] - 30 * s); ctx.fill(); ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(p[0] - 18 * s, p[1] - 34 * s, 30 * s, 6 * s); }
  ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 18 * s, p[1] - 22 * s, 36 * s, 12 * s); ctx.fillStyle = 'rgb(40,36,40)'; ctx.font = `${Math.max(2, 7 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NO IMPORTANTE', p[0], p[1] - 16 * s); }
/* el inserto de la etiqueta (pantalla completa) */
function etiquetaInsertoPR(t, a) { if (a < .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(176,136,88)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(120,90,50,.4)'; for (let i = 0; i < 30; i++) ctx.fillRect(0, H * hsh(i, 2), W, 2 * k);
  ctx.fillStyle = 'rgb(250,246,236)'; ctx.translate(W / 2, H / 2); ctx.rotate(-.04); ctx.fillRect(-420 * k, -110 * k, 840 * k, 220 * k); ctx.fillStyle = 'rgb(30,26,30)'; ctx.font = `${160 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NO IMPORTANTE', 0, 10 * k); ctx.restore(); T0(); }
/* ---------- la nota del coche (en el mundo, enganchada a la malla) ---------- */
function notaCochePR(x, y, z, k = 1) { const s = PS(z) * k, p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.08); ctx.fillStyle = 'rgb(236,238,244)'; ctx.fillRect(-12 * s, -8 * s, 24 * s, 16 * s); ctx.fillStyle = 'rgb(60,64,74)'; ctx.fillRect(-9 * s, -5 * s, 18 * s, 1.4 * s); ctx.fillRect(-9 * s, -1 * s, 12 * s, 1.4 * s); ctx.fillRect(-9 * s, 3 * s, 15 * s, 1.4 * s); ctx.restore(); }
function notaCocheInsertoPR(t, a) { if (a < .01) return; const k = insK(), g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = 'rgba(10,12,20,.75)'; g.fillRect(0, 0, W, H); papelPR(g, W / 2, H / 2, 520 * k, 300 * k, -.04, [236, 238, 244]);
  g.fillStyle = 'rgb(60,64,74)'; g.font = `${22 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.fillText('SINERGIA · TRANSPORTE', 0, -100 * k); g.fillStyle = 'rgb(30,30,36)'; g.font = `700 ${34 * k}px "Space Mono", monospace`; g.fillText('PUENTE · 6:00', 0, -20 * k);
  g.font = `${20 * k}px "Space Mono", monospace`; g.fillText('Un coche gris. No pregunte.', 0, 30 * k); g.fillStyle = 'rgb(150,30,40)'; juntaSelloPR(g, 170 * k, 90 * k, k * .8); g.restore(); T0(); }
/* ---------- los expedientes de cuac-fu (la ficha del villano: la patada, el sello y el villano ya bueno) ---------- */
const EXPED_PR = [['beige', 'EXPEDIENTE BEIGE', '¡PAF!', 'Licencia para graznar'], ['secamanos', 'EXPEDIENTE BARÓN', '¡ZAS!', 'Solo se nada dos veces'], ['duplex', 'EXPEDIENTE DÚPLEX', '¡PLAF!', 'Desde Rejilla con amor'],
  ['tempano', 'EXPEDIENTE TÉMPANO', '¡CRAC!', 'Al servicio secreto del estanque'], ['botones', 'EXPEDIENTE BOTONES', '¡DING!', 'Planta 99'], ['caudal', 'EXPEDIENTE CAUDAL', '¡CLONC!', 'El Pato de Oro']];
function spriteEnPantallaPR(id, f, cx, by, cell, o = {}) { const c = elencoCanvas(id, f); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(cx), Math.round(by)); if (o.flip) ctx.scale(-1, 1); if (o.rot) ctx.rotate(o.rot);
  ctx.drawImage(c, -Math.round(c.width * cell / 2), -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
function expedientePR(t, i, u) { const k = insK(), [id, tit, ono, peli] = EXPED_PR[i], g = ctx, cx = W / 2, cy = H / 2, ent = sm(clamp(u / .12)), sal = clamp((1 - u) / .1), golpe = u > .32, bueno = u > .62;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.min(ent, sal); g.fillStyle = 'rgba(30,24,20,.82)'; g.fillRect(0, 0, W, H); papelPR(g, cx + (1 - ent) * W * .3, cy, 1100 * k, 640 * k, -.02 + i % 2 * .03, [236, 226, 196]);
  g.fillStyle = 'rgb(60,46,36)'; g.font = `${46 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'left'; g.fillText(tit, -500 * k, -250 * k); g.font = `${18 * k}px "Space Mono", monospace`; g.fillText('caso: «' + peli + '»', -500 * k, -214 * k);
  /* la foto: el villano y Ramiro (antes del golpe, encarados; en el golpe, la patada) */ g.fillStyle = 'rgb(250,248,240)'; g.fillRect(-500 * k, -180 * k, 560 * k, 400 * k); g.fillStyle = bueno ? 'rgb(214,236,214)' : 'rgb(196,206,220)'; g.fillRect(-484 * k, -164 * k, 528 * k, 330 * k); g.restore();
  const ox = cx + (1 - ent) * W * .3 - 220 * k, by = cy + 160 * k, cell = Math.max(2, Math.round(7 * k * (id === 'tempano' ? .55 : id === 'caudal' || id === 'botones' || id === 'beige' ? .8 : 1)));
  spriteEnPantallaPR(id, bueno ? { happy: true } : golpe ? { wide: true, hit: true } : { angry: true }, ox + 80 * k + (golpe && !bueno ? 30 * k : 0), by, cell, { rot: golpe && !bueno ? .25 : 0, flip: true });
  if (!bueno) spriteEnPantallaPR('ramiro', golpe ? { spy: true, kick: true, feet: true } : { spy: true, feet: true }, ox - 140 * k + (golpe ? 70 * k : 0), by, Math.max(2, Math.round(8 * k)));
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.min(ent, sal); g.translate(cx + (1 - ent) * W * .3, cy);
  if (golpe && !bueno) { const p = sm(clamp((u - .32) / .08)); g.save(); g.translate(-160 * k, -60 * k); g.rotate(-.12); g.scale(.6 + .4 * p, .6 + .4 * p); g.font = `${110 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.lineWidth = 10 * k; g.strokeStyle = 'rgb(20,16,18)'; g.strokeText(ono, 0, 0); g.fillStyle = 'rgb(255,214,60)'; g.fillText(ono, 0, 0); g.restore(); }
  if (u > .45) { const p = sm(clamp((u - .45) / .08)); g.globalAlpha *= p; selloPR(g, 300 * k, -40 * k, 'RESUELTO', k * (2.2 - 1.2 * p), 'rgb(200,36,40)', -.18); }
  if (bueno) { g.fillStyle = 'rgb(60,46,36)'; g.font = `700 ${30 * k}px "Caveat", cursive`; g.textAlign = 'center'; g.fillText('…y se volvió bueno.', 300 * k, 90 * k); }
  g.font = `${16 * k}px "Space Mono", monospace`; g.fillStyle = 'rgb(90,70,56)'; g.textAlign = 'left'; g.fillText('Juicio: no consta.', 120 * k, 200 * k); g.restore(); T0(); }
/* ---------- la nota de Botones: lo poco que había en la caja (sin copias de nada) ---------- */
function notaBotonesPR(t, a) { if (a < .01) return; const k = insK(), g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = 'rgba(10,12,20,.6)'; g.fillRect(0, 0, W, H);
  papelPR(g, W * .5, H * .54 + (1 - clamp(a * 2)) * 60 * k, 520 * k, 380 * k, -.03, [250, 236, 150]);
  g.fillStyle = 'rgb(60,50,40)'; g.font = `700 ${30 * k}px "Caveat", cursive`; g.textAlign = 'left'; g.fillText('Investigación de M. Botones', -230 * k, -130 * k);
  g.font = `600 ${24 * k}px "Caveat", cursive`; g.fillText('Planta 1: la gota.', -230 * k, -80 * k); g.fillText('Planta 2: ¿¿el grifo??', -230 * k, -44 * k); g.fillText('Planta 3: (no me acuerdo)', -230 * k, -8 * k);
  /* el dibujo del Grifo, a lápiz de cera */ g.strokeStyle = 'rgb(200,150,40)'; g.lineWidth = 6 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(80 * k, 120 * k); g.lineTo(80 * k, 50 * k); g.lineTo(180 * k, 50 * k); g.quadraticCurveTo(210 * k, 50 * k, 210 * k, 90 * k); g.moveTo(55 * k, 30 * k); g.lineTo(105 * k, 30 * k); g.stroke();
  g.fillStyle = 'rgb(60,120,200)'; g.beginPath(); g.arc(210 * k, 115 * k, 8 * k, 0, TAU); g.fill(); g.fillStyle = 'rgb(200,40,40)'; g.font = `700 ${22 * k}px "Caveat", cursive`; g.fillText('¡¡NO HICE COPIAS!!', -230 * k, 140 * k); g.lineCap = 'butt';
  g.restore(); T0(); }
