/* =====================================================================
   ¿TRUCO O PATO? · ACTO II · LA TARDE
   · BRASA Y BRUMA: Teo no llega a los cuatrocientos buñuelos y le falta su segunda, que está en una jaula; le pide a Ramiro que se lo pregunte
   · LA PETICIÓN: Ramiro lleva la harina a la jaula; Rosa, sola y triste, se entera de que Teo la necesita, y por primera vez se levanta
   · EL AVANCE RÁPIDO: la cocina y la jaula a la vez (Teo fríe, Rosa amasa, Lina corre con las bandejas)
   · EL CORCHO: «Siempre pasa algo»
   ===================================================================== */
DLG.push(
  { t: 205.2, who: 'teo', mood: 'prisa', txt: '¡Cuatrocientos buñuelos!', face: { wide: true, sweat: true }, hold: .1 },
  { t: 208.0, who: 'valeria', txt: '¿Y cuántos llevamos?', face: {}, hold: .2 },
  { t: 210.6, who: 'teo', mood: 'lento', txt: '...Doce.', face: { flat: true, sweat: true }, hold: .3 },
  { t: 213.4, who: 'valeria', txt: 'Sin tu segunda no salen.', face: { sad: true }, hold: .2 },
  { t: 216.6, who: 'teo', mood: 'lento', txt: 'Mi segunda está en una jaula.', face: { flat: true }, hold: .6 },
  { t: 220.6, who: 'valeria', mood: 'bajito', txt: 'Pues pídeselo.', face: { sad: true }, hold: .3 },
  { t: 223.4, who: 'teo', mood: 'lento', txt: '¿Después de lo de la presa?', face: { flat: true }, hold: .3 },
  { t: 226.6, who: 'valeria', mood: 'bajito', txt: 'Justo por eso.', face: {}, hold: .4 },
  { t: 229.6, who: 'teo', txt: 'Ramiro... ¿se lo pides tú?', face: { flat: true }, hold: .3 },
  { t: 232.8, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: {}, hold: .4 },
  /* la petición */
  { t: 238.6, who: 'ramiro', mood: 'tecnico', txt: 'Teo no llega.', face: {}, hold: .2 },
  { t: 241.0, who: 'ramiro', mood: 'tecnico', txt: 'Cuatrocientos buñuelos.', face: {}, hold: .3 },
  { t: 243.8, who: 'rosa', mood: 'lento', txt: '¿Y qué quiere que haga yo, agente?', face: { sad: true }, hold: .4 },
  { t: 247.0, who: 'ramiro', mood: 'tecnico', txt: 'Dice que sin su segunda no salen.', face: {}, hold: .6 },
  { t: 251.0, who: 'rosa', mood: 'bajito', txt: '¿Teo... ha dicho eso?', face: { sad: true }, hold: .6 },
  { t: 254.4, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: {}, hold: .4 },
  { t: 256.6, who: 'rosa', txt: 'Necesito harina.', face: {}, hold: .2 },
  { t: 258.6, who: 'rosa', txt: 'Y un hornillo.', face: {}, hold: .1 },
  { t: 260.2, who: 'tetera', txt: 'Marchando, cielo.', face: { happy: true }, hold: .2 },
  { t: 262.6, who: 'rosa', txt: 'Y que nadie toque mi masa.', face: { happy: true }, hold: .4 },
  { t: 284.2, who: 'teo', mood: 'grito', txt: '¡CUATROCIENTOS!', face: { happy: true, mouthO: true }, hold: .3 },
  /* el corcho */
  { t: 288.6, who: 'lina', txt: 'Jefe, en una semana no ha pasado nada.', face: { happy: true }, hold: .2 },
  { t: 292.0, who: 'ramiro', mood: 'tecnico', txt: 'Por eso.', face: {}, hold: .3 },
  { t: 294.0, who: 'lina', txt: '¿Por eso qué?', face: { wide: true }, hold: .3 },
  { t: 296.2, who: 'ramiro', mood: 'lento', txt: 'Siempre pasa algo.', face: {}, hold: .8 },
  { t: 299.8, who: 'rosa', mood: 'prisa', txt: 'Lagos, que Botones suba al vestíbulo a las nueve.', face: { happy: true }, hold: .2 },
  { t: 302.4, who: 'ramiro', mood: 'tecnico', txt: '...Lo diré.', face: {}, hold: .3 });
LABELS.push({ t0: 204.6, t1: 208.0, big: '17:00', small: 'BRASA Y BRUMA', col: '#d8e8ff' }, { t0: 236.6, t1: 240.2, big: '18:00', small: 'A.L.M.A.', col: '#ffc890' });
/* la freidora de cobre sobre el pase, con el aceite que burbujea, y la montaña de buñuelos (n de 0 a 400) */
function freidoraTP(t, x, z, n) { const top = KI.PASS.top, p = PJ(x, top, z), s = PS(z);
  ctx.fillStyle = 'rgb(150,92,56)'; ctx.fillRect(p[0] - 34 * s, p[1] - 26 * s, 68 * s, 26 * s); ctx.fillStyle = 'rgb(196,128,80)'; ctx.fillRect(p[0] - 34 * s, p[1] - 26 * s, 68 * s, 4 * s);
  ctx.fillStyle = 'rgb(214,160,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 26 * s, 30 * s, 6 * s, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 10; i++) { const a = (t * 2 + hsh(i, 1)) % 1; ctx.fillStyle = `rgba(255,236,170,${.8 * (1 - a)})`; ctx.beginPath(); ctx.arc(p[0] + (hsh(i, 2) - .5) * 52 * s, p[1] - 26 * s - a * 2 * s, (1 + a * 2) * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgb(206,128,44)'; ctx.beginPath(); ctx.arc(p[0] + (i - 1.5) * 12 * s, p[1] - 27 * s + Math.sin(t * 6 + i) * s, 4 * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 4; i++) { const a = (t * .5 + i / 4) % 1; ctx.fillStyle = `rgba(240,240,250,${.18 * (1 - a)})`; ctx.beginPath(); ctx.ellipse(p[0] + (i - 1.5) * 14 * s + Math.sin(t + i) * 6 * s, p[1] - 34 * s - a * 70 * s, (8 + a * 12) * s, (5 + a * 6) * s, 0, 0, TAU); ctx.fill(); }
  const q = PJ(x + 110, top, z), rows = Math.min(14, Math.ceil(Math.sqrt(n / 2) + .01)), per = Math.max(1, Math.ceil(n / 40));
  let k = 0; for (let r = 0; r < rows && k < n; r++) for (let c = 0; c < rows - r && k < n; c++, k += per) { const bx = q[0] + (c - (rows - r - 1) / 2) * 7.6 * s, by = q[1] - 4 * s - r * 6.4 * s; ctx.fillStyle = (c + r) % 3 ? 'rgb(206,128,44)' : 'rgb(222,150,60)'; ctx.beginPath(); ctx.arc(bx, by, 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,252,240,.8)'; ctx.fillRect(bx - 1.6 * s, by - 2.6 * s, 1.8 * s, 1 * s); } }
function contadorTP(t, n, a) { if (a <= .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(30,36,34)'; ctx.fillRect(W - 300 * k, H - 150 * k, 260 * k, 104 * k);
  ctx.strokeStyle = 'rgb(150,110,70)'; ctx.lineWidth = 8 * k; ctx.strokeRect(W - 300 * k, H - 150 * k, 260 * k, 104 * k); ctx.fillStyle = 'rgb(240,240,232)'; ctx.font = `600 ${30 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('buñuelos', W - 170 * k, H - 112 * k);
  ctx.font = `${48 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = n >= 400 ? 'rgb(255,200,90)' : 'rgb(250,250,244)'; ctx.fillText(`${n} / 400`, W - 170 * k, H - 66 * k); ctx.restore(); T0(); }
const bunosTP = t => t < FFW.A ? 12 : t < FFW.END ? Math.round(lerp(12, 400, sm(seg(t, FFW.A + .6, FFW.END - 2.6)))) : 400;
/* un saco de harina (para la jaula) */
function sacoTP(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(236,226,200)'; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1]); ctx.lineTo(p[0] + 14 * s, p[1]); ctx.lineTo(p[0] + 12 * s, p[1] - 26 * s); ctx.quadraticCurveTo(p[0], p[1] - 34 * s, p[0] - 12 * s, p[1] - 26 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(160,110,60)'; ctx.font = `${Math.max(2, 6 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HARINA', p[0], p[1] - 12 * s); }
/* la cocina con Teo (momia, con su lágrima) y Valeria (bruja); ff = avance rápido con estelas */
function cocinaTP(t, put_, o = {}) { const ff = o.ff, teoX = ff ? -130 + Math.sin(t * 7) * 90 : -130, valX = ff ? 130 + Math.sin(t * 6 + 1) * 80 : 130;
  const est = (id, f) => { for (let k = 3; k >= 1; k--) { const tt = t - k * .06, xx = id === 'teo' ? -130 + Math.sin(tt * 7) * 90 : 130 + Math.sin(tt * 6 + 1) * 80; actor(put_, id, f, xx, 0, 395, { a: .22 * (4 - k) / 3, shadow: false, noMark: true }); } };
  if (ff) { est('teo', {}); est('valeria', {}); }
  const tf = { sweat: t < 220 || ff, flat: !ff && win(t, 210.4, 232), happy: t > 284, mouthO: win(t, 284.2, 285.6), ...(ff ? andarTP(t, .12) : {}) };
  vecTP(put_, t, 'teo', tf, teoX, 395, { flip: false, after: () => { gorroTP('cuernos', 'teo', tf, teoX, 0, 395, { dy: 2 }); if (win(t, 216.4, 232)) lagrimaTP('teo', tf, teoX, 0, 395, t - 216.4, { ex: .12 }); } });
  vecTP(put_, t, 'valeria', { sad: win(t, 213, 229), happy: ff || t > 284, ...(ff ? andarTP(t, .12) : {}) }, valX, 395, { flip: true, after: () => gorroTP('brujaV', 'valeria', {}, valX, 0, 395, { flip: true }) });
  if (o.ramiro) vecTP(put_, t, 'ramiro', ramTP(t), 520, 400, { flip: true, after: () => placaTP(516, 20, 399, 1) }); }
function sceneCocina(t) { T_TP = t; SOL.on = 0;
  const wide = { x: 40, y: -240, z: 0, zoom: .9, ty: -250 }, teo = cuTP('teo', -130, 395, .8, { d: 220 }), val = cuTP('valeria', 130, 395, .8, { d: 220 }), ram = cuTP('ramiro', 520, 400, .85, { d: 220 }), two = { x: 60, y: -180, z: 0, zoom: 1.4, ty: -316 };
  camSet(planoTP(t, [[COC.A, t2 => camKeys(t2, [[COC.A, push(wide, .94)], [206, wide]])], [207.6, val], [210.2, teo], [213.0, val], [216.2, push(teo, 1.1)], [220.2, val], [223.0, teo], [226.2, val], [229.2, t2 => camKeys(t2, [[229.2, two], [231, two]])], [232.4, ram], [234.4, push(wide, 1.03)]]));
  fill('#aab0b8'); const n = bunosTP(t);
  drawCocina(t, { burner: () => 1, clock: () => [17, 10 + (t - COC.A) * .5], onPass: t2 => freidoraTP(t2, -40, 470, n), items: (put_) => cocinaTP(t, put_, { ramiro: t > 228 }) });
  postFx(t, { tone: [236, 242, 255], vig: .5 }); fadeTo('#000', 1 - seg(t, COC.A, COC.A + .6)); if (t > COC.END - .6) fadeTo('#000', seg(t, COC.END - .6, COC.END));
}
/* ---------- la petición: Ramiro lleva la harina a la jaula ---------- */
function scenePide(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-260, 820, .9, -140, 80, 160, -160), rosa = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }), ram = cuTP('ramiro', -470, 900, .9, { d: 280 }), cage = cEnc(-520, 1000, 2.1, -80, 50, 560, -130), tet = cuTP('tetera', AL.LAB.x, AL.LAB.z + 10, .8, { y: 82, d: 300 });
  camSet(planoTP(t, [[PIDE.A, t2 => camKeys(t2, [[PIDE.A, push(wide, .93)], [238.2, cage]])], [238.2, ram], [243.4, rosa], [246.6, ram], [250.6, push(rosa, 1.12)], [254.0, ram], [256.2, t2 => camKeys(t2, [[256.2, cage], [258.4, cage]])], [259.8, tet], [262.2, rosa]]));
  fill('#000');
  const rw = seg(t, PIDE.A, 238.0), rx = lerp(-140, -470, rw), rz = lerp(600, 900, rw), saco = t > PIDE.SACO, levanta = t > 255.6, tw = seg(t, ...PIDE.HORN), tx = lerp(AL.LAB.x, -520, tw), tz = lerp(AL.LAB.z + 10, 920, tw);
  drawAlma(t, { mode: 'madrugada', lamps: .45, board: 1, hour: 6.0, items: put_ => {
    almaFiestaTP(put_, t, .5); jaulaCosasTP(put_, t, { horn: t > 262 ? 1 : 0, hornillo: t > PIDE.HORN[1], bandejas: 0, radio: false }); put_(AL.ZB - 2, () => cuadroTP(t, 300, -250, AL.ZB - 2));
    rosaTP(put_, t, { sad: t < 262, wide: win(t, 251, 252.4), happy: t > 262.4 }, levanta ? { at: { x: -630, z: 1030 }, y: 0, harina: t > 262 } : { harina: false, after: () => { if (win(t, 250.8, 256)) lagrimaTP('rosa', { sad: true }, ALMA_TP.ROSA.x, 30, ALMA_TP.ROSA.z, t - 250.8, { vel: .35 }); } });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(rw > 0 && rw < 1 ? waddle(t) : {}) }), rx, rz, { flip: true, after: () => { placaTP(rx - 4, 20, rz - 1, 1); if (!saco) sacoTP(rx - 18, 10, rz - 2, .9); } });
    if (saco) put_(948, () => sacoTP(-600, 0, 950, 1.1));
    vecTP(put_, t, 'tetera', { happy: true, ...(tw > 0 && tw < 1 ? andarTP(t) : {}) }, tx, tz, { y: tw > 0 ? 0 : 82, flip: tw > 0, after: () => { gorroTP('bruja', 'tetera', {}, tx, tw > 0 ? 0 : 82, tz, { flip: tw > 0 }); if (tw > 0 && tw < 1) hornilloTP(t, tx - 30, 20, tz - 2, .8, 0); } });
  } });
  postFx(t, { tone: [255, 222, 196], vig: .58 }); fadeTo('#000', 1 - seg(t, PIDE.A, PIDE.A + .6)); if (t > PIDE.END - .5) fadeTo('#000', seg(t, PIDE.END - .5, PIDE.END));
}
/* ---------- el avance rápido: la cocina y la jaula a la vez ---------- */
function sceneAvance(t) { T_TP = t; const n = bunosTP(t), lado = Math.floor((t - FFW.A) / 2.5) % 2; /* 0: cocina · 1: jaula */
  if (lado === 0 || t > 283.6) { SOL.on = 0; camSet({ x: 40, y: -240, z: 0, zoom: .9, ty: -250 }); fill('#aab0b8');
    drawCocina(t, { burner: () => 1, clock: () => [17 + Math.floor((t - FFW.A) / 10), (t - FFW.A) * 6 % 60], onPass: t2 => freidoraTP(t2, -40, 470, n), items: (put_) => cocinaTP(t, put_, { ff: t < 283.6 }) });
    postFx(t, { tone: [236, 242, 255], vig: .5 }); }
  else { SOL.on = 1; camSet(cEnc(-560, 1000, 2.2, -80, 50, 600, -130)); fill('#000');
    drawAlma(t, { mode: 'madrugada', lamps: .55, board: 1, hour: 6.5, items: put_ => {
      almaFiestaTP(put_, t, .6); jaulaCosasTP(put_, t, { horn: 1, bandejas: 1 + Math.floor(n / 140), radio: 1 }); put_(948, () => sacoTP(-600, 0, 950, 1.1));
      for (let k = 3; k >= 1; k--) { const tt = t - k * .05; actor(put_, 'rosa', { happy: true }, -630 + Math.sin(tt * 9) * 40, 0, 1030, { a: .22 * (4 - k) / 3, shadow: false, noMark: true }); }
      rosaTP(put_, t, { happy: true, ...andarTP(t, .12) }, { at: { x: -630 + Math.sin(t * 9) * 40, z: 1030 }, y: 0, harina: true });
      const lx = lerp(-420, 200, ((t - FFW.A) * .35) % 1); vecTP(put_, t, 'lina', { happy: true, ...andarTP(t, .12) }, lx, 880, { after: () => bandejaTP(lx + 22, 28, 878, .8, 12, t, { steam: true }) });
    } }); postFx(t, { tone: [255, 222, 196], vig: .58 }); }
  contadorTP(t, n, pulsoTP(t, FFW.A + .3, FFW.END - .1, .4, .4));
  fadeTo('#000', 1 - seg(t, FFW.A, FFW.A + .4)); if (t > FFW.END - .5) fadeTo('#000', seg(t, FFW.END - .5, FFW.END));
}
/* ---------- el corcho: «Siempre pasa algo» ---------- */
function sceneAtardecer(t) { T_TP = t; SOL.on = 1;
  const board = cEnc(40, 1190, 1.9, -220, 0, 760, -220), two = cEnc(-60, 940, 2.2, -70, 50, 520, -120), lina = cuTP('lina', -160, 930, .85, { d: 280 }), ramB = cuTP('ramiro', 30, 960, .85, { d: 300 }), cage = cEnc(-520, 1000, 2.1, -80, 50, 560, -130);
  camSet(planoTP(t, [[ATA.A, t2 => camKeys(t2, [[ATA.A, two], [288.2, board]])], [288.4, lina], [291.8, ramB], [293.8, lina], [296.0, t2 => camKeys(t2, [[296, ramB], [299.4, push(ramB, 1.15)]])], [299.6, cage], [302.2, push(ramB, 1.15)]]));
  fill('#000');
  drawAlma(t, { mode: 'madrugada', lamps: .55, board: 1, hour: 7.5, items: put_ => {
    almaFiestaTP(put_, t, .7); jaulaCosasTP(put_, t, { horn: 1, bandejas: 3, radio: 1 }); put_(AL.ZB - 2, () => cuadroTP(t, 300, -250, AL.ZB - 2));
    rosaTP(put_, t, { happy: true }, { at: { x: -630, z: 1030 }, y: 0, harina: true });
    vecTP(put_, t, 'ramiro', ramTP(t), 30, 960, { flip: false, after: () => placaTP(34, 20, 959, 1) });
    vecTP(put_, t, 'lina', { happy: win(t, 288, 292), wide: win(t, 294, 296) }, -160, 930, { flip: false });
    put_(AL.ZB - 2, () => fichaSinergiaTP(150, -150, AL.ZB - 3, 1.4));
  } });
  postFx(t, { tone: [255, 222, 190], vig: .58 }); fadeTo('#000', 1 - seg(t, ATA.A, ATA.A + .5)); if (t > ATA.END - 1) fadeTo('#000', seg(t, ATA.END - 1, ATA.END));
}
