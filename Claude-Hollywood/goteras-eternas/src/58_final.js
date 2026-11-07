/* =====================================================================
   LAS GOTERAS SON ETERNAS · ACTO III (Mejor: el viernes en la plaza; De guardia: la vigilancia, los dos y la gota negra; el cartel)
   ===================================================================== */
/* los andamios delante de la esquina quemada (el chaflán y el arranque de las dos fachadas) */
function andamiosGE(t) { const Z = ALF.Z - 70, col = [150, 156, 160];
  for (let x = ALF.X0 - 40; x <= ALF.X1 + 40; x += 150) cil3([x, 0, Z], [x, -900, Z], 3.5, col, { shine: .8 });
  for (let y = -150; y >= -900; y -= 250) { cil3([ALF.X0 - 40, y, Z], [ALF.X1 + 40, y, Z], 3, col); box3({ x0: ALF.X0 - 40, x1: ALF.X1 + 40, y0: y - 4, y1: y, z0: Z - 30, z1: Z + 4 }, { front: [140, 110, 70], top: [176, 140, 90] }); }
  for (let i = 0; i < 4; i++) { const x0 = ALF.X0 - 40 + i * 150, a = PJ(x0, -150 - (i % 2) * 250, Z), b = PJ(x0 + 150, -400 - (i % 2) * 250, Z); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(1, 2.4 * PS(Z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* el hollín sobre las ventanas y el chaflán */
function hollinGE() { for (const [u0, u1] of ALF.HALL) { const p = PJ(...alfP(-1, (u0 + u1) / 2, -480, 0)), s = PS(alfP(-1, u0, 0)[2]), r = 340 * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, 'rgba(14,10,10,.75)'); g.addColorStop(1, 'rgba(14,10,10,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r * 1.4, 2 * r, 2 * r); } }
/* ---------- MEJOR: el viernes en la plaza ---------- */
const VIE_GE = { pro: { x: 60, z: 600 }, mesa: { x: -40, z: 660 }, rosa: { x: -110, z: 700 }, ram: { x: -250, z: 690 }, lina: { x: 210, z: 690 }, sev: { x: 320, z: 640 } };
function sceneViernesGE(t) { T_TP = t; const S = QVIE, V = VIE_GE, enAlma = t < S.escalinata - .2;
  if (enAlma) { SOL.on = 0; camSet(camKeys(t, [[S.A, cEnc(-200, 1050, .6, -400, 80, -350, -240)], [S.escalinata, cEnc(-100, 1050, .75, -380, 80, -250, -240)]])); fill('#000');
    drawAlmaFuera(t, { neon: 0, lit: 0, rain: 0, dawn: 1, items: put_ => { put_(ALF.Z - 70, () => andamiosGE(t)); const u = (t * .12) % 1; vecTP(put_, t, 'tarifa', { happy: true, ...andarTP(t) }, lerp(-900, -100, u), 980, { flip: false, after: () => { const p = PJ(lerp(-900, -100, u) + 24, -60, 978), s = PS(980); ctx.fillStyle = 'rgb(170,80,60)'; ctx.fillRect(p[0] - 10 * s, p[1] - 6 * s, 20 * s, 12 * s); } });
      vecTP(put_, t, 'pipa', { happy: true }, 300, 960, { flip: true }); vecTP(put_, t, 'anselmo', {}, 480, 1000, { flip: true }); }, fx: () => { hollinGE(); gotaQuemadaGE(-190, -170, ALF.Z - 2, 22, .8, {}); } });
    postFx(t, { tone: [255, 240, 224], vig: .4 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', corteGE(t, S.escalinata - .2)); return; }
  SOL.on = 0; const pluma = sm(seg(t, S.pluma, S.pluma + 1.2)), ins = t >= S.linea + .6 && t < S.prometi - .2;
  const wide = cEnc(0, 680, .8, -160, 40, -250, -180), pro = cuTP('prospero', V.pro.x, V.pro.z, .8, { d: 300 }), sev = cuTP('severino', V.sev.x, V.sev.z, .9, { d: 280 }), mesa = cEnc(-60, 660, 2.0, -60, 60, 330, -120), ros = cuTP('rosa', V.rosa.x, V.rosa.z, 1.15, { d: 220 }), ram = cuTP('ramiro', V.ram.x, V.ram.z, 1.0, { d: 230 }), lin = cuTP('lina', V.lina.x, V.lina.z, 1.0, { d: 240 }), dos = cEnc(-180, 690, 1.8, -60, 60, 350, -120);
  camSet(planoTP(t, [[S.escalinata - .2, t2 => camKeys(t2, [[S.escalinata, wide], [S.policia, push(wide, 1.06)]])], [S.policia, pro], [S.aplauso, wide], [S.fe, sev], [S.pluma, mesa], [S.ultima, ros], [S.pueblo, pro], [S.falta, ros], [S.mejor, t2 => camKeys(t2, [[S.mejor, ram], [S.mira, push(ram, 1.12)]])], [S.mira, dos], [S.linea, pro], [S.prometi, lin], [S.metal, pro], [S.cuac, ram]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 11, items: put_ => {
    put_(V.mesa.z + 30, () => { box3({ x0: V.mesa.x - 70, x1: V.mesa.x + 70, y0: -56, y1: -50, z0: V.mesa.z - 30, z1: V.mesa.z + 30 }, { front: [120, 84, 50], top: [150, 108, 66] }); for (const [dx, dz] of [[-64, -24], [64, -24], [-64, 24], [64, 24]]) box3({ x0: V.mesa.x + dx - 3, x1: V.mesa.x + dx + 3, y0: -50, y1: 0, z0: V.mesa.z + dz - 3, z1: V.mesa.z + dz + 3 }, { front: [90, 60, 36] });
      const p = PJ(V.mesa.x, -57, V.mesa.z), s = PS(V.mesa.z); ctx.fillStyle = 'rgb(246,242,230)'; ctx.fillRect(p[0] - 20 * s, p[1] - 3 * s, 40 * s, 6 * s); });
    vecTP(put_, t, 'prospero', { sash: true, happy: !win(t, S.duda, S.mira), talk: hablaTP('prospero', t) }, V.pro.x, V.pro.z, { flip: true });
    vecTP(put_, t, 'rosa', { sad: win(t, S.falta, S.mira), tired: win(t, S.ultima, S.falta), happy: t > S.mira + .6, wide: win(t, S.mejor + .4, S.mira + .6) }, V.rosa.x, V.rosa.z, { flip: false, after: () => { if (pluma > .5) { const p = PJ(V.rosa.x + 22, -36, V.rosa.z - 2), s = PS(V.rosa.z); ctx.strokeStyle = 'rgb(30,40,90)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 8 * s, p[1] - 14 * s); ctx.stroke(); } } });
    const fR = ramTP(t, {}); vecTP(put_, t, 'ramiro', fR, V.ram.x, V.ram.z, { flip: false, after: () => { vendaGE('ramiro', fR, V.ram.x, 0, V.ram.z, {}); placaTP(V.ram.x + 4, 20, V.ram.z - 1, t > S.placa ? 1.3 : 1); } });
    vecTP(put_, t, 'lina', { happy: true }, V.lina.x, V.lina.z, { flip: true }); vecTP(put_, t, 'severino', { card: true }, V.sev.x, V.sev.z, { flip: true });
    for (const [id, x, z, f] of GENTE_PQ) if (id !== 'tetera' && Math.abs(x) > 300) vecTP(put_, t, id, { happy: win(t, S.aplauso, S.fe) || t > S.firma + 1, ...(f || {}) }, x, z, { flip: x > 0, y: win(t, S.aplauso, S.aplauso + 1.6) ? Math.max(0, Math.sin(t * 9 + x)) * 10 : 0 });
  } });
  if (ins) { const a = pulsoTP(t, S.linea + .6, S.prometi - .2, .3, .3); if (t < S.placa) contratoInsertoGE(t, a, seg(t, S.linea + .8, S.feria + 2.2), seg(t, S.firma + .3, S.firma + 1.8)); else placaNuevaInsertoGE(t, a); }
  postFx(t, { tone: [255, 238, 218], vig: .42 }); fadeTo('#000', corteGE(t, S.escalinata - .2)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- DE GUARDIA: la vigilancia, los dos y la gota negra ---------- */
const VIG_GE = { corcho: { x: 60, z: 680 }, clv: { x: -470, z: 820 }, bar: { x: 300, z: 560 }, tem: { x: 440, z: 520 }, fer: { x: -300, z: 520 }, lina: { x: -170, z: 520 }, rosa: { x: -60, z: 470 }, ram: { x: 60, z: 470 }, cubo: [-200, 560] };
function sceneVigilanciaGE(t) { T_TP = t; SOL.on = 1; const S = QVIG, V = VIG_GE, osc = sm(seg(t, S.oscuro, S.oscuro + 1.6)), verdes = seg(t, S.mapa, S.chincheta + 1.2), cerca = t > S.gota - .2;
  const wide = cEnc(-20, 700, .8, -130, 80, -150, -170), cor = cEnc(V.corcho.x, V.corcho.z, 2.0, -170, 40, 360, -180), clv = cuTP('clavija', V.clv.x, V.clv.z, .85, { d: 300 }), bar = cEnc(370, 540, 3.0, -50, 60, 280, -110), fer = cuTP('fermin', V.fer.x, V.fer.z, 1.0, { d: 240 }), lin = cEnc(-235, 520, 3.4, -45, 60, 300, -100), dos = cEnc(0, 470, 3.8, -45, 60, 260, -100), cubo = cEnc(V.cubo[0], V.cubo[1], 11, -30, 40, V.cubo[1] - 120, -80);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.mapa, wide]])], [S.mapa + 1.2, cor], [S.oigo, clv], [S.seco, bar], [S.yo, fer], [S.chincheta, cor], [S.guardia, fer], [S.cafe, lin], [S.venda, dos], [S.oscuro, t2 => camKeys(t2, [[S.oscuro, dos], [S.gota, push(wide, 1.0)]])], [S.gota - .2, cubo]]));
  fill('#000');
  drawCuartelAP(t, { night: 1, lamps: lerp(.95, .12, osc), placa: true, lab: { noJar: true }, screen: () => (g, w, h) => { g.fillStyle = 'rgb(16,54,60)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(240,236,222)'; g.fillRect(w * .2, h * .22, w * .6, h * .52); g.fillStyle = 'rgb(220,60,110)'; g.font = `700 ${h * .26}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A.L.M.A.', w / 2, h * .48); }, items: (put_, tt) => {
    mesaRosa(t, 0, 0); cuartelGoteras(put_, t); put_(V.corcho.z + 6, () => corchoGE(t, V.corcho.x, V.corcho.z, { mapa: true, verdes }));
    const a = 1 - osc;
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), happy: true }, V.clv.x, V.clv.z, { flip: false, a: Math.max(.25, a) });
    if (a > .05) { vecTP(put_, t, 'secamanos', { happy: true }, V.bar.x, V.bar.z, { flip: true, a }); vecTP(put_, t, 'tempano', { happy: t > S.igual }, V.tem.x, V.tem.z, { flip: true, a });
      vecTP(put_, t, 'fermin', { worry: t < S.chincheta, happy: t > S.guardia }, V.fer.x, V.fer.z, { flip: false, a, after: () => { if (t > S.cafe) tazaGE(t, V.fer.x + 20, -46, V.fer.z - 2, .8, 2, .6); } });
      vecTP(put_, t, 'linaI', { blush: t > S.segundo, happy: t > S.cafe }, V.lina.x, V.lina.z, { flip: true, a, after: () => { if (t > S.cafe) tazaGE(t, V.lina.x - 22, -46, V.lina.z - 2, .8, 3, .6); } }); }
    vecTP(put_, t, 'rosa', { happy: win(t, S.ya, S.END), tired: win(t, S.avisa, S.ya) }, V.rosa.x, V.rosa.z, { flip: false });
    const fR = ramTP(t, {}); vecTP(put_, t, 'ramiro', fR, V.ram.x, V.ram.z, { flip: true, after: () => { if (t < S.venda + 1.2) vendaGE('ramiro', fR, V.ram.x, 0, V.ram.z, { flip: true }); placaTP(V.ram.x - 4, 20, V.ram.z - 1, 1.3); } });
    /* la gota negra: cae del techo al cubo y hace tssss */ put_(V.cubo[1] - .5, () => { const u = seg(t, S.tsss - .3, S.tsss), [x, z] = V.cubo; if (u > 0 && u < 1) { const p = PJ(x, lerp(-75, -24, u * u), z), s = PS(z); ctx.fillStyle = 'rgb(14,10,10)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.6 * s, 4.2 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,120,40,.85)'; ctx.lineWidth = Math.max(.6, .8 * s); ctx.stroke(); }
      if (t > S.tsss) { { const p = PJ(x, -23, z), s = PS(z); ctx.fillStyle = `rgba(12,8,8,${.8 * clamp(1 - (t - S.tsss) / 4)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); } const p = PJ(x, -24, z), s = PS(z); brilloGE(p[0], p[1], 30 * s, '255,120,40', .5 * clamp(1 - (t - S.tsss) / 1.6)); } });
    put_(645, () => termometroGE(-120, -48, 642, .62 + seg(t, S.gota, S.tsss + 1) * .3, 1));
  }, fx: () => { if (t > S.tsss) humoGE(t, V.cubo[0], -26, V.cubo[1], 26, 150, 1.4 * clamp(1 - (t - S.tsss) / 3.8), 9, [40, 34, 38], 10); } });
  if (t > S.tsss && cerca) { const c = toPx(PJ(V.cubo[0], -26, V.cubo[1])), k = clamp(1 - (t - S.tsss) / 3.8), sc = H / 360; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    for (let i = 0; i < 9; i++) { const ph = ((t - S.tsss) * .45 + i / 9) % 1, x = c[0] + Math.sin(ph * 7 + i) * 14 * sc * ph, y = c[1] - ph * 160 * sc, r = (6 + ph * 26) * sc, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(30,24,28,${(.6 * k * Math.sin(ph * PI)).toFixed(3)})`); g.addColorStop(1, 'rgba(30,24,28,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
    ctx.restore(); T0(); }
  if (t > S.tsss - .05 && t < S.tsss + 1.4) onomaGO(t, S.tsss - .05, 'tssss', .5, .4, '255,150,80');
  postFx(t, { tone: [210, 230, 246], vig: .6 }); fadesGE(t, S, .8, 1.4); fadeTo('#000', corteGE(t, S.gota - .2)); }
/* ---------- EL CARTEL ---------- */
function sceneCartelGE(t) { T_TP = t; const S = QCAR, a = t - S.A, k = insK(); fill('#0b0a10');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .8); ctx.fillStyle = 'rgb(214,236,244)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${108 * k}px "Bebas Neue", sans-serif`; ctx.fillText('LAS GOTERAS SON ETERNAS', W / 2, H * .3);
  ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(236,140,176)'; ctx.fillText('«¿Y si un año no pasa nada?» «Mejor.»', W / 2, H * .46);
  pxPantallaMO('ramiro', { spy: true, feet: true }, W * .44, H * .86, H * .22); pxPantallaMO('rosa', { happy: true }, W * .55, H * .86, H * .34); pxPantallaMO('lina', { happy: true }, W * .32, H * .86, H * .2); pxPantallaMO('fermin', { happy: true }, W * .22, H * .86, H * .18); pxPantallaMO('caudal', { happy: true }, W * .7, H * .86, H * .26);
  ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillText('RAMIRO LAGOS VOLVERÁ…', W / 2, H * .94);
  /* la gota quemada, pequeña, en la esquina */ ctx.restore(); { const cx = W * .92, cy = H * .9, R = 18 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((a - 6) / 2); ctx.fillStyle = 'rgb(16,10,10)'; ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.25); ctx.bezierCurveTo(cx + R * .45, cy - R * .45, cx + R * .95, cy, cx + R * .95, cy + R * .42); ctx.arc(cx, cy + R * .42, R * .95, 0, PI); ctx.bezierCurveTo(cx - R * .95, cy, cx - R * .45, cy - R * .45, cx, cy - R * 1.25); ctx.closePath(); ctx.fill(); ctx.strokeStyle = `rgba(255,120,40,${.6 + .4 * Math.sin(t * 4)})`; ctx.lineWidth = 2 * k; ctx.stroke(); ctx.restore(); }
  T0(); if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
