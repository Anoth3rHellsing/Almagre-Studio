/* =====================================================================
   ¿TRUCO O PATO? · ACTO II · LA TARDE: BRASA Y BRUMA (los cuatrocientos buñuelos, la masa de la jaula, el avance rápido)
   Y A.L.M.A. AL ATARDECER (Ramiro lleva la bandeja a la jaula; Rosa coordina la fiesta; «Siempre pasa algo»)
   ===================================================================== */
DLG.push(
  { t: 205.2, who: 'teo', mood: 'prisa', txt: '¡Cuatrocientos buñuelos!', face: { wide: true, sweat: true }, hold: .1 },
  { t: 208.0, who: 'valeria', txt: '¿Y cuántos llevamos?', face: {}, hold: .2 },
  { t: 210.6, who: 'teo', mood: 'lento', txt: '...Doce.', face: { flat: true, sweat: true }, hold: .3 },
  { t: 213.4, who: 'valeria', txt: 'Sin tu segunda no salen.', face: { sad: true }, hold: .2 },
  { t: 216.6, who: 'teo', mood: 'lento', txt: 'Mi segunda está en una jaula.', face: { flat: true }, hold: .5 },
  { t: 221.0, who: 'lina', mood: 'prisa', txt: '¡Masa de la jaula! ¡Recién hecha!', face: { happy: true }, hold: .2 },
  { t: 226.4, who: 'teo', mood: 'lento', txt: 'Es su masa. La de siempre.', face: { love: true }, hold: .2 },
  { t: 229.6, who: 'valeria', txt: 'La mejor de Almagre.', face: { wink: true }, hold: .2 },
  { t: 232.6, who: 'teo', mood: 'prisa', txt: 'Ramiro, ¿llevas tú la siguiente bandeja?', face: { happy: true }, hold: .2 },
  { t: 235.8, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: {}, hold: .3 },
  { t: 252.0, who: 'teo', mood: 'grito', txt: '¡CUATROCIENTOS!', face: { happy: true, mouthO: true }, hold: .3 },
  { t: 263.4, who: 'rosa', mood: 'prisa', txt: '¡Agente! ¿Qué ha dicho Teo?', face: { happy: true }, hold: .1 },
  { t: 266.6, who: 'ramiro', mood: 'tecnico', txt: 'Que es su masa.', face: {}, hold: .2 },
  { t: 269.2, who: 'rosa', txt: 'Es que es mi masa.', face: { happy: true }, hold: .3 },
  { t: 272.4, who: 'rosa', mood: 'prisa', txt: 'Llévese estas dos. Y que Botones suba al vestíbulo a las nueve.', face: {}, hold: .1 },
  { t: 276.8, who: 'rosa', mood: 'prisa', txt: 'Que Caudal abra a las ocho. Y que nadie toque mi hornillo.', face: { happy: true }, hold: .2 },
  { t: 281.0, who: 'ramiro', mood: 'tecnico', txt: '...Lo diré.', face: {}, hold: .4 },
  { t: 284.0, who: 'ramiro', mood: 'bajito', txt: 'Rosa...', face: {}, hold: .4 },
  { t: 286.0, who: 'rosa', txt: '¿Sí, agente?', face: { wide: true }, hold: .3 },
  { t: 288.0, who: 'ramiro', mood: 'tecnico', txt: 'Nada.', face: {}, hold: .4 },
  { t: 291.2, who: 'lina', txt: 'Jefe, en una semana no ha pasado nada.', face: { happy: true }, hold: .2 },
  { t: 294.6, who: 'ramiro', mood: 'tecnico', txt: 'Por eso.', face: {}, hold: .3 },
  { t: 296.6, who: 'lina', txt: '¿Por eso qué?', face: { wide: true }, hold: .3 },
  { t: 298.8, who: 'ramiro', mood: 'lento', txt: 'Siempre pasa algo.', face: {}, hold: .8 });
LABELS.push({ t0: 204.6, t1: 208.0, big: '17:00', small: 'BRASA Y BRUMA', col: '#d8e8ff' }, { t0: 255.6, t1: 259.4, big: '19:30', small: 'A.L.M.A.', col: '#ffc890' });
/* la freidora de cobre sobre el pase, con el aceite que burbujea, y la montaña de buñuelos (n de 0 a 400) */
function freidoraTP(t, x, z, n) { const top = KI.PASS.top, p = PJ(x, top, z), s = PS(z);
  ctx.fillStyle = 'rgb(150,92,56)'; ctx.fillRect(p[0] - 34 * s, p[1] - 26 * s, 68 * s, 26 * s); ctx.fillStyle = 'rgb(196,128,80)'; ctx.fillRect(p[0] - 34 * s, p[1] - 26 * s, 68 * s, 4 * s);
  ctx.fillStyle = 'rgb(214,160,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 26 * s, 30 * s, 6 * s, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 10; i++) { const a = (t * 2 + hsh(i, 1)) % 1; ctx.fillStyle = `rgba(255,236,170,${.8 * (1 - a)})`; ctx.beginPath(); ctx.arc(p[0] + (hsh(i, 2) - .5) * 52 * s, p[1] - 26 * s - a * 2 * s, (1 + a * 2) * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgb(206,128,44)'; ctx.beginPath(); ctx.arc(p[0] + (i - 1.5) * 12 * s, p[1] - 27 * s + Math.sin(t * 6 + i) * s, 4 * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 4; i++) { const a = (t * .5 + i / 4) % 1; ctx.fillStyle = `rgba(240,240,250,${.18 * (1 - a)})`; ctx.beginPath(); ctx.ellipse(p[0] + (i - 1.5) * 14 * s + Math.sin(t + i) * 6 * s, p[1] - 34 * s - a * 70 * s, (8 + a * 12) * s, (5 + a * 6) * s, 0, 0, TAU); ctx.fill(); }
  /* la montaña de buñuelos, al lado */ const q = PJ(x + 110, top, z), rows = Math.min(14, Math.ceil(Math.sqrt(n / 2) + .01)), per = Math.max(1, Math.ceil(n / 40));
  let k = 0; for (let r = 0; r < rows && k < n; r++) for (let c = 0; c < rows - r && k < n; c++, k += per) { const bx = q[0] + (c - (rows - r - 1) / 2) * 7.6 * s, by = q[1] - 4 * s - r * 6.4 * s; ctx.fillStyle = (c + r) % 3 ? 'rgb(206,128,44)' : 'rgb(222,150,60)'; ctx.beginPath(); ctx.arc(bx, by, 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,252,240,.8)'; ctx.fillRect(bx - 1.6 * s, by - 2.6 * s, 1.8 * s, 1 * s); } }
/* el contador de buñuelos (un letrero de pizarra en pantalla durante el avance rápido) */
function contadorTP(t, n, a) { if (a <= .01) return; const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(30,36,34)'; ctx.fillRect(W - 300 * k, H - 150 * k, 260 * k, 104 * k);
  ctx.strokeStyle = 'rgb(150,110,70)'; ctx.lineWidth = 8 * k; ctx.strokeRect(W - 300 * k, H - 150 * k, 260 * k, 104 * k); ctx.fillStyle = 'rgb(240,240,232)'; ctx.font = `600 ${30 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('buñuelos', W - 170 * k, H - 112 * k);
  ctx.font = `${48 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = n >= 400 ? 'rgb(255,200,90)' : 'rgb(250,250,244)'; ctx.fillText(`${n} / 400`, W - 170 * k, H - 66 * k); ctx.restore(); T0(); }
const bunosTP = t => t < COC.FF[0] ? 12 : t < COC.FF[1] ? Math.round(lerp(12, 400, sm(seg(t, COC.FF[0] + .6, COC.FF[1] - 2.4)))) : 400;
function sceneCocina(t) { T_TP = t; SOL.on = 0;
  const wide = { x: 40, y: -240, z: 0, zoom: .9, ty: -250 }, teo = cuTP('teo', -130, 395, .8, { d: 220 }), val = cuTP('valeria', 130, 395, .8, { d: 220 }), lina = cuTP('lina', 300, 400, .8, { d: 220 }), ram = cuTP('ramiro', 520, 400, .85, { d: 220 }), two = { x: 60, y: -180, z: 0, zoom: 1.4, ty: -316 };
  camSet(planoTP(t, [[COC.A, t2 => camKeys(t2, [[COC.A, push(wide, .94)], [206, wide]])], [207.6, val], [210.2, teo], [213.0, val], [216.2, teo], [219.4, t2 => camKeys(t2, [[219.4, two], [221, wide]])], [224.0, teo], [229.2, val], [232.2, teo], [235.4, ram],
    [COC.FF[0], t2 => camKeys(t2, [[COC.FF[0], wide], [COC.FF[1], push(wide, 1.06)]])]]));
  fill('#aab0b8');
  const ff = win(t, COC.FF[0] + .6, COC.FF[1] - 2), lu = seg(t, 219.4, 221.6), lx = lerp(820, 300, lu), n = bunosTP(t), hora = t < COC.FF[0] ? 17.2 : lerp(17.3, 19.3, seg(t, ...COC.FF));
  const teoX = ff ? -130 + Math.sin(t * 7) * 90 : -130, valX = ff ? 130 + Math.sin(t * 6 + 1) * 80 : 130;
  drawCocina(t, { burner: () => 1, clock: () => [Math.floor(hora), (hora % 1) * 60],
    onPass: t2 => { freidoraTP(t2, -40, 470, n); if (t > 223 && t < 238) bandejaTP(240, -KI.PASS.top, 450, 1, 12, t2, { steam: true }); },
    items: (put_, t2) => {
      const est = (id, X, f, cape) => { for (let k = 3; k >= 1; k--) { const tt = t - k * .06, xx = ff ? (id === 'teo' ? -130 + Math.sin(tt * 7) * 90 : 130 + Math.sin(tt * 6 + 1) * 80) : X; actor(put_, id, f, xx, 0, 395, { a: .22 * (4 - k) / 3, shadow: false, noMark: true }); } };
      if (ff) { est('teo', teoX, { happy: true }); est('valeria', valX, { happy: true }); }
      vecTP(put_, t, 'teo', { sweat: t < 219 || ff, flat: win(t, 210.4, 219), love: win(t, 225.6, 229.4), happy: win(t, 232, 236) || t > 251.6, mouthO: win(t, 252, 253.4), ...(ff ? andarTP(t, .12) : {}) }, teoX, 395, { flip: false, after: () => capaTP('teo', {}, teoX, 0, 395) });
      vecTP(put_, t, 'valeria', { sad: win(t, 213, 216.4), wink: win(t, 229.6, 231.6), happy: ff || t > 251.6, ...(ff ? andarTP(t, .12) : {}) }, valX, 395, { flip: true, after: () => gorroTP('brujaV', 'valeria', {}, valX, 0, 395, { flip: true }) });
      if (lu > 0 && t < COC.FF[0]) vecTP(put_, t, 'lina', { happy: true, ...(lu < 1 ? andarTP(t) : {}) }, lx, 400, { flip: true, after: () => { if (t < 223) bandejaTP(lx - 26, 30, 398, .9, 12, t, { steam: true }); } });
      if (win(t, 230, COC.FF[0])) vecTP(put_, t, 'ramiro', ramTP(t), 520, 400, { flip: true, after: () => placaTP(516, 20, 399, 1) });
    } });
  contadorTP(t, n, pulsoTP(t, COC.FF[0] + .4, COC.END - .2, .4, .4));
  postFx(t, { tone: [236, 242, 255], vig: .5 }); fadeTo('#000', 1 - seg(t, COC.A, COC.A + .6)); if (t > COC.END - .6) fadeTo('#000', seg(t, COC.END - .6, COC.END));
}
/* ---------- A.L.M.A. al atardecer ---------- */
function sceneAtardecer(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-260, 820, .9, -140, 80, 160, -160), cage = cEnc(-520, 1000, 2.1, -80, 50, 560, -130), rosa = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }), ram = cuTP('ramiro', -470, 900, .9, { d: 280 }),
    board = cEnc(40, 1190, 1.9, -220, 0, 760, -220), two = cEnc(-60, 940, 2.2, -70, 50, 520, -120), lina = cuTP('lina', -160, 930, .85, { d: 280 }), ramB = cuTP('ramiro', 30, 960, .85, { d: 300 });
  camSet(planoTP(t, [[ATA.A, t2 => camKeys(t2, [[ATA.A, push(wide, .93)], [262.6, cage]])], [263.0, rosa], [266.2, ram], [268.8, rosa], [280.6, ram], [283.6, t2 => camKeys(t2, [[283.6, ram], [285.6, push(ram, 1.12)]])], [285.6, rosa], [287.6, push(ram, 1.12)],
    [289.4, t2 => camKeys(t2, [[289.4, two], [291, board]])], [291.0, lina], [294.2, ramB], [296.2, lina], [298.4, t2 => camKeys(t2, [[298.4, ramB], [ATA.END, push(ramB, 1.15)]])]]));
  fill('#000');
  const rw = seg(t, ATA.A, 262.8), rx = t < 289 ? lerp(-140, -470, rw) : lerp(-470, 30, seg(t, 289, 292)), rz = t < 289 ? lerp(600, 900, rw) : lerp(900, 960, seg(t, 289, 292)), carry = t < 271.6, lleva2 = win(t, 273.6, 289);
  drawAlma(t, { mode: 'madrugada', lamps: .55, board: 1, hour: 7.5, items: put_ => {
    almaFiestaTP(put_, t, .7); jaulaCosasTP(put_, t, { horn: 1, bandejas: 3, radio: 1 });
    rosaTP(put_, t, { happy: win(t, 263, 272) || win(t, 276.8, 281), wide: win(t, 285.8, 288) }, { harina: true });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(rw > 0 && rw < 1 || win(t, 289, 292) ? waddle(t) : {}) }), rx, rz, { flip: t < 289 ? true : false, after: () => { placaTP(rx - 4, 20, rz - 1, 1); if (carry || lleva2) bandejaTP(rx - 18, 26, rz - 2, .8, carry ? 12 : 10, t, { steam: true }); } });
    if (t > 289) vecTP(put_, t, 'lina', { happy: win(t, 290, 294), wide: win(t, 296.4, 298) }, -160, 930, { flip: false });
    put_(AL.ZB - 2, () => fichaSinergiaTP(150, -150, AL.ZB - 3, 1.4));
  } });
  postFx(t, { tone: [255, 222, 190], vig: .58 }); fadeTo('#000', 1 - seg(t, ATA.A, ATA.A + .6)); if (t > ATA.END - 1) fadeTo('#000', seg(t, ATA.END - 1, ATA.END));
}
