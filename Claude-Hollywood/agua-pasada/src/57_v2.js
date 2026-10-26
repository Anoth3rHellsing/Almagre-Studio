/* =====================================================================
   AGUA PASADA v2 · ESCENAS NUEVAS DE LOS ACTOS III Y IV (tiempo de película nuevo)
   sceneMotivo  (336,4–354,4) · el cuartel: Rosa abre el cajón de las cartas de Rejilla. El bombero pirómano.
   sceneDuda    (418,6–428,6) · la Dirección: «Nadie dijo nada de inundar el pueblo». Duda… y aun así cierra.
   sceneLaguna  (481–497)     · salen al estanque de noche por el tubo; el Grifo por la radio.
   sceneBanco   (497–551)     · el puente entre las dos mitades: la plaza vacía, el charco, «Necesito ayuda», el silbido.
   sceneLlegadas(551–588)     · los antiguos villanos llegan bajo la lluvia, cada vez más deprisa.
   scenePlan    (634–684)     · Próspero entra, reconoce el papel y monta el plan por horas en el corcho.
   sceneJunta   (1060–1075)   · la sala de la Junta en Rejilla, en sombra: «Ha vuelto a no fallar».
   Insertos: la carta de presupuesto (insCartas), la factura de Sinergia (insFactura), el plan por horas (insPlan).
   ===================================================================== */
/* ---------- insertos ---------- */
/* el membrete gris de Sinergia: una rejilla de 3×3 y el nombre */
function membrete(x, y, k, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgb(110,112,120)'; ctx.lineWidth = 2 * k; for (let i = 0; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * 12 * k, y); ctx.lineTo(x + i * 12 * k, y + 36 * k); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + i * 12 * k); ctx.lineTo(x + 36 * k, y + i * 12 * k); ctx.stroke(); }
  ctx.fillStyle = 'rgb(110,112,120)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A.', x + 48 * k, y + 12 * k); ctx.font = `700 ${11 * k}px "Space Mono", monospace`; ctx.fillText('JUNTA · CIUDAD REJILLA', x + 48 * k, y + 32 * k); ctx.restore(); }
/* un sello rojo rectangular, torcido */
function selloRojo(x, y, k, txt, rot = -.12, a = 1, sz = 30) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgb(196,40,46)'; ctx.fillStyle = 'rgb(196,40,46)'; ctx.lineWidth = 4 * k; ctx.font = `${sz * k}px "Bebas Neue", sans-serif`; const w = ctx.measureText(txt).width + 30 * k; ctx.strokeRect(-w / 2, -sz * .75 * k, w, sz * 1.5 * k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2 * k); ctx.restore(); }
/* las cartas de Rejilla del cajón de Rosa: muchas, en abanico, todas con PRESUPUESTO EN REVISIÓN */
function insCartas(t, a, n = 9) { const k = insK(); fill('#16120e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2 + 40 * k);
  for (let i = 0; i < n; i++) { const u = i / (n - 1) - .5, show = clamp((t - i * .12) * 4 % 100); ctx.save(); ctx.translate(u * 640 * k, Math.abs(u) * 80 * k - i * 4 * k); ctx.rotate(u * .5 + (hsh(i, 2) - .5) * .08); const w = 340 * k, h = 440 * k;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 8 * k, -h / 2 + 10 * k, w, h); ctx.fillStyle = cssc(mixc([240, 236, 224], [220, 210, 186], hsh(i, 3))); ctx.fillRect(-w / 2, -h / 2, w, h);
    membrete(-w / 2 + 24 * k, -h / 2 + 24 * k, k * .8); ctx.fillStyle = 'rgba(60,60,70,.55)'; for (let l = 0; l < 9; l++) ctx.fillRect(-w / 2 + 24 * k, -h / 2 + (110 + l * 22) * k, (w - 48 * k) * (.6 + .4 * hsh(l, i)), 5 * k);
    ctx.fillStyle = 'rgb(70,70,80)'; ctx.font = `700 ${12 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText(`A.G.U.A. · EXPEDIENTE ${41 + i}`, -w / 2 + 24 * k, -h / 2 + 96 * k);
    selloRojo(0, h / 2 - 90 * k, k * .8, 'PRESUPUESTO EN REVISIÓN', -.18 + hsh(i, 4) * .1); ctx.restore(); }
  ctx.restore(); T0(); }
/* la factura de Sinergia grapada en el expediente: CONCEPTO, IMPORTE y el sello PAGADO */
function insFactura(t, a, st) { const k = insK(); fill('#14181e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(.03); const w = 760 * k, h = 820 * k;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(236,232,218)'; ctx.fillRect(-w / 2, -h / 2, w, h); membrete(-w / 2 + 40 * k, -h / 2 + 40 * k, k * 1.2);
  ctx.fillStyle = 'rgb(50,50,58)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.fillText('FACTURA', -w / 2 + 40 * k, -h / 2 + 150 * k);
  const L = [['CLIENTE', 'A.G.U.A. (AGENCIA DE ALMAGRE)'], ['CONCEPTO', 'MANTENIMIENTO ANUAL'], ['', 'DE LA AGENCIA'], ['ATT.', 'SR. DIRECTOR (G.)'], ['IMPORTE', '■■■■■■ ¤']];
  L.forEach(([l, v], i) => { ctx.font = `700 ${16 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(120,120,130)'; ctx.fillText(l, -w / 2 + 40 * k, -h / 2 + (230 + i * 60) * k); ctx.fillStyle = 'rgb(40,40,48)'; ctx.font = `${17 * k}px "Space Mono", monospace`; ctx.fillText(v, -w / 2 + 210 * k, -h / 2 + (230 + i * 60) * k); });
  /* la grapa que la sujeta al expediente y el sello de la gota que asoma debajo */ ctx.fillStyle = 'rgb(150,150,160)'; ctx.fillRect(-w / 2 + 30 * k, -h / 2 - 6 * k, 60 * k, 8 * k); lacreGota(ctx, w / 2 - 70 * k, -h / 2 + 80 * k, 26 * k);
  if (st > 0) { const sc = 1 + .5 * Math.exp(-st * 10); ctx.save(); ctx.translate(120 * k, 230 * k); ctx.scale(sc, sc); selloRojo(0, 0, k * 1.6, 'PAGADO', -.2, clamp(st * 4)); ctx.restore(); }
  ctx.restore(); T0(); }
/* v4 · el dorso de la factura de Rejilla: una orden de trabajo a máquina. Aquí se entiende por fin qué pasa a medianoche */
function insFacturaDorso(t, a) { const k = insK(); fill('#14181e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.025 + Math.sin(t * .9) * .006); const w = 760 * k, h = 820 * k;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(230,226,210)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  /* lo de delante se transparenta del revés */ ctx.save(); ctx.globalAlpha *= .08; ctx.scale(-1, 1); membrete(-w / 2 + 40 * k, -h / 2 + 40 * k, k * 1.2); ctx.restore();
  ctx.fillStyle = 'rgb(46,46,54)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ORDEN DE TRABAJO Nº 7', -w / 2 + 50 * k, -h / 2 + 80 * k);
  const L = ['OBRA ....... PRESA DEL NORTE', 'TAREA ...... APERTURA TOTAL', '             DE COMPUERTAS', 'DÍA ........ HOY', 'HORA ....... 00:00', 'AVISO ...... NINGUNO'], n = Math.min(L.length, Math.floor(t * 3.2) + 1);
  ctx.font = `${21 * k}px "Space Mono", monospace`; for (let i = 0; i < n; i++) { ctx.fillStyle = i === 4 ? 'rgb(170,30,36)' : 'rgb(40,40,48)'; ctx.fillText(L[i], -w / 2 + 50 * k, -h / 2 + (170 + i * 58) * k); }
  ctx.strokeStyle = 'rgba(170,30,36,.8)'; ctx.lineWidth = 4 * k; if (t > 1.8) { const u = clamp((t - 1.8) * 2); ctx.beginPath(); ctx.ellipse(-w / 2 + 300 * k, -h / 2 + 402 * k, 150 * k * u, 30 * k * u, -.04, 0, TAU); ctx.stroke(); }
  lacreGota(ctx, w / 2 - 90 * k, h / 2 - 110 * k, 34 * k); ctx.restore(); T0(); }
/* el plan por horas en el corcho: cinco fichas con su hora, su tarea y quién; el hilo rojo las une hasta la foto de la presa */
const PLAN_F = [['23:15', 'VACIAR EL CUARTEL', 'LAGOS'], ['23:20', 'EL DIQUE', 'BEIGE · DÚPLEX · EL PUEBLO'], ['23:30', 'SECAR EL EMBALSE', 'SECAMANOS'], ['23:40', 'EVACUAR LA RIBERA', 'CAUDAL · ALCALDE · LOLA'], ['00:00', 'LA PRESA', 'TÉMPANO · TARIFA · BOTONES · LAGOS']];
function insPlan(t, a, n, ocultas = []) { const k = insK(); fill('#20160e'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); const w = 1500 * k, h = 820 * k;
  ctx.fillStyle = 'rgb(176,128,80)'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 400; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '120,80,40' : '210,160,110'},.35)`; ctx.fillRect(-w / 2 + hsh(i, 2) * w, -h / 2 + hsh(i, 3) * h, 3 * k, 3 * k); } ctx.strokeStyle = 'rgb(90,60,36)'; ctx.lineWidth = 18 * k; ctx.strokeRect(-w / 2, -h / 2, w, h);
  /* la foto de la presa en el centro, arriba */ const px = 0, py = -h / 2 + 150 * k; ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(px - 120 * k, py - 90 * k, 240 * k, 180 * k); ctx.fillStyle = 'rgb(60,70,90)'; ctx.fillRect(px - 106 * k, py - 76 * k, 212 * k, 130 * k); ctx.fillStyle = 'rgb(150,154,160)'; ctx.fillRect(px - 80 * k, py - 50 * k, 160 * k, 80 * k); ctx.fillStyle = 'rgb(200,220,240)'; for (const dx of [-40, 0, 40]) ctx.fillRect(px + dx * k - 6 * k, py - 10 * k, 12 * k, 40 * k); ctx.fillStyle = 'rgb(40,40,50)'; ctx.font = `700 ${12 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('PRESA DEL NORTE', px, py + 74 * k);
  PLAN_F.forEach(([hora, que, quien], i) => { if (i >= n) return; const fx = -w / 2 + (170 + i * 290) * k, fy = h / 2 - 260 * k + (i % 2) * 60 * k, ap = clamp((n - i) * 2);
    ctx.save(); ctx.globalAlpha = a * ap; ctx.strokeStyle = 'rgb(200,30,30)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(px, py + 60 * k); ctx.quadraticCurveTo((px + fx) / 2, fy - 200 * k, fx, fy - 70 * k); ctx.stroke();
    ctx.translate(fx, fy); ctx.rotate((hsh(i, 5) - .5) * .12); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-114 * k, -74 * k, 236 * k, 170 * k); ctx.fillStyle = 'rgb(244,240,222)'; ctx.fillRect(-120 * k, -80 * k, 236 * k, 170 * k);
    if (ocultas.includes(i)) { /* boca abajo: el dorso de la ficha, con un interrogante a lápiz */ ctx.fillStyle = 'rgb(214,196,160)'; ctx.fillRect(-120 * k, -80 * k, 236 * k, 170 * k); ctx.strokeStyle = 'rgba(120,90,60,.5)'; ctx.lineWidth = 2 * k; for (let l = 0; l < 6; l++) { ctx.beginPath(); ctx.moveTo(-110 * k, (-60 + l * 26) * k); ctx.lineTo(106 * k, (-60 + l * 26) * k); ctx.stroke(); }
      ctx.fillStyle = 'rgb(90,70,50)'; ctx.font = `${70 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('?', -2 * k, 30 * k); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.arc(-2 * k, -70 * k, 8 * k, 0, TAU); ctx.fill(); ctx.restore(); return; }
    ctx.fillStyle = 'rgb(200,30,30)'; ctx.font = `${50 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText(hora, -2 * k, -26 * k); ctx.fillStyle = 'rgb(40,40,48)'; ctx.font = `${24 * k}px "Bebas Neue", sans-serif`; ctx.fillText(que, -2 * k, 18 * k); ctx.font = `700 ${10 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(90,90,100)'; ctx.fillText(quien, -2 * k, 52 * k);
    ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.arc(-2 * k, -70 * k, 8 * k, 0, TAU); ctx.fill(); ctx.restore(); });
  ctx.restore(); T0(); }
/* la carta de presupuesto en la mesa de Rosa (en el mundo) */
function cartaMesa(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.transform(1, 0, -.4, .35, 0, 0); ctx.fillStyle = 'rgb(236,232,218)'; ctx.fillRect(-20 * s, -26 * s, 40 * s, 52 * s); ctx.fillStyle = 'rgb(190,40,46)'; ctx.fillRect(-14 * s, 8 * s, 28 * s, 8 * s); ctx.fillStyle = 'rgb(110,112,120)'; ctx.fillRect(-16 * s, -22 * s, 10 * s, 10 * s); ctx.restore(); }
/* la mesa de Rosa en el cuartel, con su cajón (op 0…1) */
/* ---------- sceneMotivo (v4): Rosa no se explica. Entreabre el cajón (cartas con un sello rojo que no se lee), lo cierra, pulsa el timbre
   de debajo de la mesa y mira la puerta que nadie abre: «Él se lo explicará». El porqué se guarda para el epílogo. ---------- */
function sceneMotivo(t) { T_ = t; SOL.on = 0;
  const rosa = cEnc(-90, 640, 3.0, -70, 40, 340, -120), two = cEnc(-60, 600, 1.9, -90, 50, 200, -140), ram = cEnc(40, 560, 3.4, -30, 40, 280, -100), desk = cEnc(-128, 600, 4.6, -36, 40, 410, -100), cajon = cEnc(-150, 600, 6.4, -50, 30, 470, -110), lina = cEnc(-330, 520, 3.2, -40, 40, 260, -100);
  camSet(plano(t, [[MOT.A, rosa], [339.6, lina], [341.4, cajon], [344.6, desk], [346.0, rosa], [348.6, two], [349.8, ram]])); fill('#000');
  const op = seg(t, 341.6, 342.4) * (1 - seg(t, 343.4, 343.9)), buzz = t > 344.6 && t < 347.4;
  drawCuartelAP(t, { screen: () => 'logo', lab: { noJar: true }, items: put_ => { cuartelGoteras(put_, t); put_(660, () => mesaRosa(t, op, 1)); put_(598, () => timbreMesa(t, -96, 38, 599, buzz));
    vecino(put_, t, 'rosa', { sad: t > 347.6, look: win(t, 346, 348.6) ? 1 : 0 }, -62, 640, { flip: win(t, 341, 344.4) }); vecino(put_, t, 'ramiro', ramF(t, { angry: t > 349.6, wide: win(t, 349.6, 351.4) }), 60, 560, { flip: true }); vecino(put_, t, 'lina', { angry: win(t, 340.6, 343) }, -330, 520, {}); } });
  tint('60,80,110', .25); postFx(t, { tone: [200, 226, 220], vig: .62 }); }
/* el timbre de debajo de la mesa de Rosa: una luz roja que parpadea mientras suena */
function timbreMesa(t, x, y, z, on) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(40,36,34)'; ctx.fillRect(p[0] - 5 * s, p[1] - 3 * s, 10 * s, 6 * s); const lit = on && Math.floor(t * 8) % 2 === 0;
  ctx.fillStyle = lit ? 'rgb(255,70,60)' : 'rgb(110,30,30)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * s, 2.6 * s, 0, TAU); ctx.fill(); if (lit) LGT(p[0], p[1] - 4 * s, 60 * s, '255,70,60', .45); }
/* ---------- sceneDuda: Rosa duda un segundo ---------- */
function sceneDuda(t) { T_ = t; SOL.on = 0; const rosa = cEnc(240, 700, 3.2, -70, 40, 420, -110), grif = cEnc(0, 840, 2.0, -200, 30, 300, -160), two = cEnc(120, 760, 1.7, -120, 50, 260, -150);
  camSet(plano(t, [[DUDA.A, rosa], [422.2, grif], [425.6, two]])); fill('#000');
  drawDireccion(t, { reveal: 1, hundir: .8, pres: .7, alarm: .6, grifo: { f: { talk: epHabla('grifo', t), angry: t > 422, drip: Math.floor(t * 3) % 4, look: 1 } },
    items: put_ => { vecino(put_, t, 'rosa', { sad: t > 425.6, wide: win(t, 419, 421) }, 260, 700, { flip: true }); vecino(put_, t, 'ramiro', ramF(t, { angry: true }), -120, 600, {}); vecino(put_, t, 'lina', { wide: true }, -220, 620, {}); } });
  postFx(t, { tone: [200, 236, 226], vig: .68 }); }
/* ---------- sceneLaguna: salen al estanque ---------- */
function sceneLaguna(t) { T_ = t; const wide = cEnc(0, 1500, .75, -120, 80, -200, -70), near = cEnc(0, 900, 2.2, -30, 40, 320, -50);
  camSet(plano(t, [[LAG.A, t2 => camKeys(t2, [[LAG.A, wide], [488, push(wide, 1.12)]])], [488, near]])); fill('#000');
  drawLaguna(t, { flash: relampago(t, [486.4]), heads: [['ramiro', -130, 900, seg(t, 483, 485), ramF(t, { feet: false })], ['lina', 0, 930, seg(t, 483.8, 485.8), { wide: true }], ['tetera', 130, 900, seg(t, 484.6, 486.6), {}]] });
  lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .65 }); fadeTo('#000', 1 - seg(t, LAG.A, LAG.A + 1.2)); if (t > LAG.END - 1) fadeTo('#000', seg(t, LAG.END - 1, LAG.END)); }
/* ---------- sceneBanco: el puente entre las dos mitades ---------- */
/* el charco con el reflejo de Ramiro (a pantalla): una gota lo rompe en tb */
function charcoReflejo(t, tb) { const k = insK(); fill('#0c0f16'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '40,44,54' : '20,22,30'},.6)`; ctx.fillRect(hsh(i, 2) * W, hsh(i, 3) * H, 40 * k, 14 * k); }
  const cx = W / 2, cy = H * .55, rx = W * .38, ry = H * .3; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fillStyle = 'rgb(18,24,36)'; ctx.fill(); ctx.save(); ctx.clip();
  const g = ctx.createRadialGradient(cx + rx * .3, cy - ry * .6, 0, cx, cy, rx); g.addColorStop(0, 'rgba(255,200,130,.35)'); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  const c = elencoCanvas('ramiro', { spy: true, feet: true, sad: true, blink: blinkAt(t, 1) }), cell = Math.round(H * .42 / c.height), dw = c.width * cell, dh = c.height * cell, ph = t - tb, amp = ph > 0 ? 26 * k * Math.exp(-ph * 1.6) : 2 * k;
  ctx.globalAlpha = .7; ctx.imageSmoothingEnabled = false; for (let row = 0; row < dh; row += 4 * k) { const off = Math.sin(row * .05 - t * 8) * amp; ctx.save(); ctx.translate(cx - dw / 2 + off, cy - ry * .2); ctx.scale(1, -1); ctx.drawImage(c, 0, (dh - row - 4 * k) / cell, c.width, 4 * k / cell, 0, -row - 4 * k, dw, 4 * k); ctx.restore(); } ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const r = ((t * 120 + i * 47) % 180) * k; ctx.strokeStyle = `rgba(190,210,236,${.4 * (1 - r / (180 * k))})`; ctx.lineWidth = 1.5 * k; ctx.beginPath(); ctx.ellipse(cx + (hsh(i, 7) - .5) * rx, cy + (hsh(i, 8) - .5) * ry, r, r * .35, 0, 0, TAU); ctx.stroke(); }
  if (ph > -.4 && ph < 2) { if (ph < 0) { const y = lerp(-20, cy, (ph + .4) / .4); ctx.fillStyle = 'rgba(200,226,246,.9)'; ctx.beginPath(); ctx.ellipse(cx, y, 6 * k, 10 * k, 0, 0, TAU); ctx.fill(); } else for (let i = 0; i < 4; i++) { const r = (ph * 260 - i * 50) * k; if (r <= 0) continue; ctx.strokeStyle = `rgba(220,236,250,${.7 * (1 - ph / 2)})`; ctx.lineWidth = 2.5 * k; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .34, 0, 0, TAU); ctx.stroke(); } }
  ctx.restore(); ctx.restore(); T0(); }
function sceneBanco(t) { T_ = t; SOL.on = 0; const B = PZ.BENCHES[0], bx = B[0], bz = B[1];
  if (win(t, 507, 513)) { charcoReflejo(t, 510.4); rainScreen(t, .5, '150,170,210'); fadeTo('#000', 1 - seg(t, 507, 507.5)); return; }
  const wide = cEnc(bx + 40, bz, .5, -120, 100, -400, -260), med = cEnc(bx + 40, bz, 1.5, -60, 60, 160, -140), close = cEnc(bx + 30, bz, 3.4, -50, 40, 480, -100), two = cEnc(bx + 60, bz, 2.4, -60, 40, 400, -110), beige = cEnc(bx - 120, bz, 1.4, -80, 60, 120, -150);
  camSet(plano(t, [[BAN.A, wide], [513, med], [521.6, close], [526.4, two], [532, beige], [538.6, two], [544.6, beige]]));
  const li = seg(t, 513.4, 518), bu = seg(t, 532, 536.4), whistle = t > BAN.SILBA;
  plazaLluvia(t, { night: .95, lit: .8, rebosa: 1.3, items: put_ => { vecino(put_, t, 'ramiro', ramF(t, { sad: t < 541, wet: true }), bx + 20, bz - 10, { y: 44 });
    if (li > 0) vecino(put_, t, 'lina', { sad: t < 541, ...(li < 1 ? andar(t) : {}) }, lerp(bx + 600, bx + 90, li), bz - 20, { flip: true, y: li >= 1 ? 44 : 0, after: () => paraguasSobre(lerp(bx + 600, bx + 60, li), li >= 1 ? 150 : 110, bz - 24, [246, 120, 170]) });
    if (bu > 0) { const x = lerp(bx - 900, bx - 230, sm(bu)); put_(bz + 40, () => { cartDraw(t, x - 140, bz + 40, {}); lonaCarro(x - 140, bz + 40, 1); }); vecino(put_, t, 'beige', { party: true, happy: t > 541, ...(bu < 1 ? andar(t) : {}) }, x, bz - 30, { after: () => paraguasSobre(x, 124, bz - 32, [236, 92, 124]) }); } } });
  if (whistle) bigWord('¡FIIIU!', t, BAN.SILBA, BAN.SILBA + 1.6, '#ffffff', { y: .3, size: 60 });
  postFx(t, { tone: [180, 190, 230], vig: .7 }); fadeTo('#000', 1 - seg(t, BAN.A, BAN.A + 2)); }
/* ---------- sceneLlegadas: cada vez más deprisa ---------- */
const LLE2 = [['secamanos', 551.0, 9, 140, 700, 1100], ['tempano', 560.0, 7, 300, 760, 1400], ['tarifa', 567.0, 6, 430, 720, 1500], ['duplex', 573.0, 5, -560, 780, -1500], ['botones', 578.0, 4, -720, 720, -1600], ['caudal', 582.0, 6, -440, 650, -1500]];
function sceneLlegadas(t) { T_ = t; SOL.on = 0; const B = PZ.BENCHES[0], bx = B[0], bz = B[1];
  const cur = LLE2.filter(L => t >= L[1]).pop() || LLE2[0], [id, t0, , x, z] = cur, ax = bx + x * .6, group = cEnc(bx, bz - 40, .9, -110, 70, -260, -170);
  camSet(t > 586 ? group : camKeys(t, [[t0, cEnc(ax + (x > 0 ? 260 : -260), bz - 40, 1.6, -90, 60, 80, -150)], [t0 + 2, cEnc(ax, bz - 40, 2.2, -90, 50, 260, -130)]]));
  plazaLluvia(t, { night: .9, lit: .85, rebosa: 1.2, items: put_ => { vecino(put_, t, 'ramiro', ramF(t, { wet: true }), bx + 20, bz - 10, { y: 0 }); vecino(put_, t, 'lina', {}, bx + 100, bz - 20, { flip: true, after: () => paraguasSobre(bx + 70, 110, bz - 24, [246, 120, 170]) });
    vecino(put_, t, 'beige', { party: true, happy: true }, bx - 160, bz - 30, { after: () => paraguasSobre(bx - 160, 124, bz - 32, [236, 92, 124]) }); put_(bz + 40, () => { cartDraw(t, bx - 300, bz + 40, {}); lonaCarro(bx - 300, bz + 40, 1); });
    for (const [lid, l0, , lx, lz, lx0] of LLE2) { if (t < l0 - 1.6) continue; llegada(put_, t, lid, bx + lx * .6, bz - 40 + (lz - 700) * .5, l0 + .6, bx + lx0, lid === 'caudal' ? { happy: true, spin: Math.floor(t * 2) } : lid === 'botones' ? { happy: true, disp: '--' } : { happy: true }); } } });
  lluvia3D(t, lluviaK(t) * .6); postFx(t, { tone: [180, 190, 230], vig: .65 }); }
/* ---------- scenePlan: Próspero y el plan por horas ---------- */
function scenePlan(t) { T_ = t; SOL.on = 1;
  /* v4: el dorso de la factura: la orden de abrir la presa a medianoche (lo que el Grifo no llegó a decir) */
  if (win(t, 646.6, 650.2)) { insFacturaDorso(t - 646.6, clamp((t - 646.6) / .3) * (1 - seg(t, 649.9, 650.2))); return; }
  /* el plan: la ficha de las 23:15 (la de Ramiro) se queda boca abajo */
  if (win(t, 655, 673.4)) { insPlan(t, clamp((t - 655) / .4) * (1 - seg(t, 673, 673.4)), 1 + Math.floor((t - 655.6) / 3.2), [0]); return; }
  const door = cEnc(0, 420, 1.4, -100, 60, -60, -160), pro = cEnc(0, 400, 3.2, -90, 40, 160, -120), grp = cEnc(-60, 760, 1.3, -110, 60, 250, -150), beigeC = cEnc(-170, 960, 2.8, -90, 40, 640, -130), ram = cEnc(80, 560, 3.2, -40, 40, 300, -100);
  camSet(plano(t, [[PLAN.A, door], [640.2, pro], [646.4, grp], [650.2, cEnc(-60, 620, 3.2, -50, 40, 300, -110)], [652.8, pro], [673.4, ram], [674.6, beigeC], [680.4, grp]])); fill('#000');
  const pe = seg(t, PLAN.ENTRA, PLAN.ENTRA + 2.4);
  drawAlma(t, { mode: 'madrugada', lamps: .8, board: 1, names: ['LINA', 'R. LAGOS', 'BEIGE', 'TÉMPANO'], hour: 11.25, items: put_ => {
    vecino(put_, t, 'beige', { party: true, point: win(t, 674, 680) }, -170, 960, {}); vecino(put_, t, 'caudal', { happy: true }, 160, 900, { flip: true }); vecino(put_, t, 'tempano', {}, 300, 860, { flip: true }); vecino(put_, t, 'tarifa', { smirk: true }, -380, 880, {});
    vecino(put_, t, 'duplex', {}, 440, 960, { flip: true }); vecino(put_, t, 'botones', { disp: '--' }, -500, 980, {}); baronV(put_, t, 560, 60, 820, {}, { flip: true }); vecino(put_, t, 'lina', {}, -60, 620, {}); vecino(put_, t, 'tetera', {}, AL.LAB.x, AL.LAB.z + 10, { y: 82 });
    vecino(put_, t, 'ramiro', ramF(t, { angry: win(t, 673.4, 675) }), 100, 560, { flip: true });
    if (pe > 0) vecino(put_, t, 'prospero', { wet: true, noHat: t > 646.4, ...(pe < 1 ? andar(t) : {}) }, 0, lerp(160, 400, pe), { after: () => { if (t > 646.4 && t < 655) { const p = PJ(40, -40, 398), s = PS(398); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p[0], p[1] - 40 * s, 30 * s, 40 * s); ctx.fillRect(p[0] - 8 * s, p[1], 46 * s, 5 * s); } } }); } });
  postFx(t, { tone: [200, 210, 240], vig: .6 }); }
/* ---------- sceneJunta: la sala en sombra ---------- */
function sceneJunta(t) { T_ = t; SOL.on = 0; const a = t - JUN.A;
  camSet(camKeys(t, [[JUN.A, cEnc(0, 500, 1.0, -120, 60, -200, -150)], [JUN.END, cEnc(0, 500, 1.35, -120, 60, -60, -150)]])); fill('#000');
  drawJunta(t, { items: put_ => { for (const [x, i] of [[-180, 0], [0, 1], [180, 2]]) vecino(put_, t, 'junta', { talk: i === 1 && epHabla('junta', t) }, x, 600, { y: 52 });
    put_(380, () => { const p = PJ(0, -60, 380), s = PS(380), ring = win(t, 1061, 1064) && Math.floor(t * 8) % 2; ctx.fillStyle = 'rgb(20,20,22)'; ctx.fillRect(p[0] - 26 * s, p[1] - 14 * s, 52 * s, 14 * s); ctx.fillRect(p[0] - 30 * s, p[1] - 24 * s, 60 * s, 10 * s); if (ring) { ctx.fillStyle = 'rgba(255,60,50,.9)'; ctx.beginPath(); ctx.arc(p[0] + 22 * s, p[1] - 30 * s, 4 * s, 0, TAU); ctx.fill(); } });
    if (t > 1070) put_(560, () => { const sh = Math.exp(-(t - 1070) * 6) * 6; const p = PJ(180 + sh, -50, 560), s = PS(560); ctx.fillStyle = 'rgb(16,16,20)'; ctx.fillRect(p[0] - 30 * s, p[1], 60 * s, 18 * s); }); } });
  tint('70,80,120', .22, 'screen'); { const c = toPx(PJ(0, -160, JU.ZB)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], H * .7); g.addColorStop(0, 'rgba(120,140,190,.45)'); g.addColorStop(1, 'rgba(120,140,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } postFx(t, { tone: [190, 190, 210], vig: .65 }); fadeTo('#000', 1 - seg(t, JUN.A, JUN.A + 1.4)); if (t > JUN.END - 1.4) fadeTo('#000', seg(t, JUN.END - 1.4, JUN.END)); }
