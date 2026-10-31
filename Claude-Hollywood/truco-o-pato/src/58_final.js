/* =====================================================================
   ¿TRUCO O PATO? · LA RIBERA (Lina y Ramiro; las barquitas), ACTO IV · LA JAULA (¿truco o trato?, el perdón, el abrazo),
   ACTO V · LAS DOCE (el corazón de oro, todos juntos, el susto de Pituca), EPÍLOGO, LA JUNTA Y EL CARTEL
   ===================================================================== */
DLG.push(
  /* la Ribera */
  { t: 459.0, who: 'lina', txt: '¿Se aburre, jefe?', face: {}, hold: .3 },
  { t: 461.8, who: 'ramiro', mood: 'tecnico', txt: 'No.', face: {}, hold: .6 },
  { t: 467.0, who: 'ramiro', mood: 'lento', txt: 'Una semana sin que pase nada.', face: {}, hold: .3 },
  { t: 470.8, who: 'lina', txt: '¿Y eso es malo?', face: {}, hold: .3 },
  { t: 473.6, who: 'ramiro', mood: 'lento', txt: 'Siempre pasa algo.', face: {}, hold: .2 },
  { t: 476.6, who: 'ramiro', mood: 'lento', txt: 'Sinergia sigue ahí.', face: {}, hold: .4 },
  { t: 480.4, who: 'lina', txt: 'Y nosotros también.', face: { happy: true }, hold: .8 },
  { t: 489.4, who: 'ramiro', mood: 'tecnico', txt: 'No llueve.', face: {}, hold: .3 },
  { t: 491.6, who: 'lina', txt: 'Por si acaso.', face: { happy: true }, hold: .6 },
  { t: 495.0, who: 'lina', mood: 'bajito', txt: 'Mire.', face: {}, hold: .4 },
  { t: 497.6, who: 'lina', txt: 'El doctor Beige vende helados.', face: {}, hold: .1 },
  { t: 500.4, who: 'lina', txt: 'El Barón asa castañas. Témpano hace granizados.', face: {}, hold: .1 },
  { t: 504.0, who: 'lina', txt: 'Botones sube a la gente al miedo. Fermín da sustos.', face: { happy: true }, hold: .2 },
  { t: 507.8, who: 'lina', txt: 'Hace un año, todos eran sus casos.', face: {}, hold: .6 },
  { t: 512.8, who: 'lina', txt: 'Eso lo empezó usted, jefe.', face: { happy: true }, hold: .4 },
  { t: 516.4, who: 'ramiro', mood: 'bajito', txt: 'Lo hicimos todos.', face: {}, hold: .3 },
  { t: 519.0, who: 'lina', txt: 'Empezó usted.', face: { happy: true }, hold: .6 },
  { t: 522.4, who: 'ramiro', mood: 'tecnico', txt: 'Tengo que hacer una visita.', face: {}, hold: .2 },
  { t: 525.2, who: 'lina', txt: 'Le guardo un buñuelo.', face: { happy: true }, hold: .3 },
  /* la jaula */
  { t: 535.6, who: 'rosa', mood: 'bajito', txt: '¿...Agente?', face: { wide: true }, hold: .3 },
  { t: 538.0, who: 'ramiro', mood: 'tecnico', txt: '¿Truco o trato?', face: {}, hold: .3 },
  { t: 540.6, who: 'rosa', txt: 'No tengo caramelos.', face: { happy: true }, hold: .1 },
  { t: 543.0, who: 'rosa', txt: 'Tengo buñuelos.', face: { happy: true }, hold: .3 },
  { t: 545.6, who: 'ramiro', mood: 'tecnico', txt: 'Me vale.', face: {}, hold: .2 },
  { t: 547.4, who: 'ramiro', mood: 'tecnico', txt: 'Ordenanza de mil ochocientos noventa.', face: {}, hold: .2 },
  { t: 551.6, who: 'rosa', txt: '¿Me va a soltar?', face: { wide: true }, hold: .2 },
  { t: 553.6, who: 'ramiro', mood: 'tecnico', txt: 'No.', face: {}, hold: .1 },
  { t: 555.0, who: 'ramiro', mood: 'tecnico', txt: 'Vengo a entrar.', face: {}, hold: .6 },
  { t: 564.4, who: 'rosa', mood: 'lento', txt: 'Lo de la presa...', face: { sad: true }, hold: .3 },
  { t: 567.4, who: 'ramiro', mood: 'tecnico', txt: 'Ya.', face: {}, hold: .4 },
  { t: 569.6, who: 'rosa', mood: 'lento', txt: 'Yo quería que nos necesitaran.', face: { sad: true }, hold: .3 },
  { t: 573.2, who: 'ramiro', mood: 'bajito', txt: 'Lo sé.', face: {}, hold: .3 },
  { t: 575.6, who: 'ramiro', mood: 'bajito', txt: 'Yo también tengo miedo de no servir.', face: {}, hold: .8 },
  { t: 581.6, who: 'rosa', txt: 'Usted no sirve, Lagos.', face: {}, hold: .4 },
  { t: 584.4, who: 'rosa', txt: 'Usted junta.', face: { happy: true }, hold: .3 },
  { t: 587.0, who: 'rosa', txt: 'Todo eso de ahí fuera lo empezó usted.', face: { happy: true }, hold: .4 },
  { t: 590.6, who: 'ramiro', mood: 'lento', txt: 'Le perdono, Rosa.', face: {}, hold: .8 },
  { t: 598.4, who: 'rosa', mood: 'bajito', txt: 'Gracias, Ramiro.', face: { happy: true }, hold: 1.2 },
  { t: 606.4, who: 'rosa', mood: 'prisa', txt: 'Y ahora llévese los buñuelos, que se enfrían.', face: { happy: true }, hold: .2 },
  { t: 610.0, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: {}, hold: .2 },
  { t: 612.0, who: 'rosa', txt: 'Desde aquí también se oye la fiesta.', face: { happy: true }, hold: .4 },
  /* las doce */
  { t: 619.0, who: 'teo', mood: 'prisa', txt: '¡Los buñuelos!', face: { happy: true }, hold: .1 },
  { t: 621.2, who: 'valeria', mood: 'prisa', txt: '¡Por fin!', face: { happy: true }, hold: .1 },
  { t: 623.2, who: 'bruno', mood: 'prisa', txt: '¡Masa de la jaula!', face: { happy: true }, hold: .3 },
  { t: 629.0, who: 'pipa', mood: 'prisa', txt: '¡Ramiro! ¡Para ti!', face: { happy: true }, hold: .2 },
  { t: 631.8, who: 'pipa', txt: 'Es de cartón dorado.', face: { happy: true }, hold: .3 },
  { t: 634.6, who: 'ramiro', mood: 'tecnico', txt: 'No soy de oro.', face: {}, hold: .4 },
  { t: 637.2, who: 'pipa', txt: 'El pato no.', face: {}, hold: .2 },
  { t: 639.4, who: 'pipa', txt: 'El corazón, sí.', face: { happy: true }, hold: .8 },
  { t: 642.6, who: 'ramiro', mood: 'bajito', txt: '...Cuac.', face: {}, hold: .6 },
  { t: 648.0, who: 'severino', mood: 'prisa', txt: '¡Las doce!', face: { happy: true }, hold: .2 },
  { t: 650.2, who: 'lola', mood: 'prisa', txt: '¡Y ahora, Almagre... todos juntos!', face: { happy: true }, hold: .3 },
  { t: 665.0, who: 'pituca', mood: 'grito', txt: '¡BUU!', face: { laugh: true }, hold: .2 },
  { t: 667.4, who: 'pituca', mood: 'prisa', txt: '¡Te asusté! ¡Te asusté!', face: { laugh: true }, hold: .2 },
  { t: 670.2, who: 'ramiro', mood: 'tecnico', txt: '...Cuac. Cuac, cuac.', face: { happy: true }, hold: .3 },
  { t: 673.0, who: 'severino', mood: 'lento', txt: 'Doy fe.', face: { happy: true }, hold: .5 },
  /* epílogo y Junta */
  { t: 688.0, who: 'rosa', mood: 'bajito', txt: 'Cuatrocientos uno... cuatrocientos dos...', face: { sleep: true }, hold: .3 },
  { t: 706.4, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: {}, hold: .6 },
  { t: 714.4, who: 'junta', mood: 'lento', txt: '¿Ha fallado ya?', face: {}, hold: .3 },
  { t: 717.0, who: 'junta', mood: 'lento', txt: 'No.', face: {}, hold: .2 },
  { t: 718.8, who: 'junta', mood: 'lento', txt: 'Ha abierto una jaula.', face: {}, hold: .6 },
  { t: 722.0, who: 'junta', mood: 'lento', txt: '...Busquen otro grifo.', face: {}, hold: .4 },
  { t: 724.6, who: 'junta', mood: 'lento', txt: 'Ya lo tenemos.', face: {}, hold: .8 });
LABELS.push({ t0: 448.6, t1: 452.4, big: '22:40', small: 'LA RIBERA', col: '#b8c8ff' }, { t0: 528.6, t1: 532.4, big: '23:30', small: 'A.L.M.A.', col: '#ffc890' },
  { t0: 616.6, t1: 620.0, big: '23:55', small: 'PLAZA MAYOR', col: '#ffa860' }, { t0: 680.6, t1: 684.4, big: '7:00', small: '1 DE NOVIEMBRE', col: '#ffd8b0' });
/* ---------- la Ribera ---------- */
function sceneRibera(t) { T_TP = t; SOL.on = 0; const R = RAM0_TP;
  const two = cEnc(-230, 1050, 3.3, -50, 70, 760, -100), ram = cuTP('ramiro', R.x, R.z, .8, { d: 320 }), lina = cuTP('lina', -290, 1060, .8, { d: 320 }), wide = frh(-160, 1700, .66, -280, 40, -420, -200),
    hills = frh(-160, 2600, .8, -400, 30, -380, 300), paraguas_ = cEnc(-225, 1055, 2.8, -70, 80, 700, -120);
  camSet(planoTP(t, [[RIB.A, t2 => camKeys(t2, [[RIB.A, push(wide, .94)], [457.6, wide]])], [457.6, two], [461.4, ram], [464.0, two], [470.4, lina], [473.2, ram], [480.0, lina], [482.8, t2 => camKeys(t2, [[482.8, two], [489, push(two, 1.08)]])],
    [489.0, paraguas_], [494.6, t2 => camKeys(t2, [[494.6, two], [497.4, hills]])], [497.4, t2 => camKeys(t2, [[497.4, hills], [507.6, push(hills, 1.12)]])], [507.6, lina], [512.4, lina], [516.0, ram], [518.6, lina], [522.0, t2 => camKeys(t2, [[522, two], [RIB.END, push(wide, .97)]])]]));
  fill('#0c1020');
  const lu = seg(t, RIB.A + 1, 457.4), lx = lerp(-620, -290, lu), par = seg(t, RIB.PARAG - .4, RIB.PARAG + .6), rGo = seg(t, 523.4, RIB.END), rx = R.x + rGo * 500;
  drawRibera(t, { hour: 22.6, mist: .4, fireflies: 1, smoke: .2, lit: .4, plums: .2, scarves: 0, birdhouses: 0, hung: 3, lanterns: { n: 13, k: 1, garland: true },
    items: put_ => {
      barcasTP(put_, t, 1);
      vecTP(put_, t, 'ramiro', ramTP(t, { ...(rGo > 0 ? waddle(t) : {}) }), rx, R.z, { flip: rGo > 0 ? false : false, after: () => placaTP(rx + 4, 20, R.z - 1, 1) });
      vecTP(put_, t, 'lina', { happy: win(t, 480, 483) || win(t, 491, 494) || t > 512, ...(lu > 0 && lu < 1 ? andarTP(t) : {}) }, lx, 1060, { flip: false, after: () => { gorroTP('fedora', 'lina', {}, lx, 0, 1060, { dy: 2 }); if (par > 0 && t < 523) { ctx.save(); ctx.globalAlpha = par; paraguas(-215, 0, 1056); ctx.restore(); } } });
    } });
  nieblaTP(t, .45, '140,150,200', .7);
  postFx(t, { tone: [226, 230, 255], vig: .58 }); fadeTo('#000', 1 - seg(t, RIB.A, RIB.A + 1)); if (t > RIB.END - 1) fadeTo('#000', seg(t, RIB.END - 1, RIB.END));
}
/* la placa vieja de A.G.U.A., enmarcada en la pared del fondo de A.L.M.A. (desde el epílogo de «Agua pasada») */
function cuadroTP(t, x, y, z) { const s = PS(z), a = PJ(x - 46, y - 56, z), b = PJ(x + 46, y + 56, z); ctx.fillStyle = 'rgb(96,64,38)'; ctx.fillRect(a[0] - 7 * s, a[1] - 7 * s, b[0] - a[0] + 14 * s, b[1] - a[1] + 14 * s); ctx.fillStyle = 'rgb(40,58,56)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const c = PJ(x, y - 6, z - 1), k = s; ctx.save(); ctx.translate(c[0], c[1]); ctx.strokeStyle = 'rgb(60,110,120)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-14 * k, -42 * k); ctx.lineTo(0, -20 * k); ctx.lineTo(14 * k, -42 * k); ctx.stroke();
  const g = ctx.createLinearGradient(-22 * k, -22 * k, 22 * k, 22 * k); g.addColorStop(0, 'rgb(236,206,130)'); g.addColorStop(1, 'rgb(150,110,46)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -24 * k); ctx.lineTo(22 * k, -14 * k); ctx.lineTo(18 * k, 12 * k); ctx.lineTo(0, 26 * k); ctx.lineTo(-18 * k, 12 * k); ctx.lineTo(-22 * k, -14 * k); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(60,120,170)'; ctx.beginPath(); ctx.moveTo(0, -12 * k); ctx.bezierCurveTo(9 * k, 0, 8 * k, 9 * k, 0, 10 * k); ctx.bezierCurveTo(-8 * k, 9 * k, -9 * k, 0, 0, -12 * k); ctx.fill(); ctx.restore();
  const l = PJ(x, y + 44, z - 1); ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(l[0] - 36 * s, l[1] - 5 * s, 72 * s, 10 * s); ctx.fillStyle = 'rgb(60,40,20)'; ctx.font = `700 ${Math.max(2, 6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A. · AGUA PASADA', l[0], l[1]); }
/* ---------- la jaula: ¿truco o trato? ---------- */
function sceneJaula(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-300, 860, 1.0, -140, 80, 240, -170), cage = cEnc(-560, 980, 2.0, -80, 50, 560, -130), out = cuTP('ramiro', -560, 900, .85, { d: 300 }), rosaO = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }),
    inA = cEnc(-600, 1040, 5.0, -50, 80, 972, -80), inR = cuTP('ramiro', -575, 1045, .9, { d: 72, dx: 10 }), inRo = cuTP('rosa', -630, 1035, .9, { y: 30, d: 62, dx: -10 }), hug = cEnc(-605, 1040, 6.2, -46, 80, 975, -70);
  camSet(planoTP(t, [[JAU.A, t2 => camKeys(t2, [[JAU.A, push(wide, .94)], [533, cage]])], [533.0, cage], [535.4, rosaO], [537.8, out], [540.4, rosaO], [545.4, out], [548.6, t2 => camKeys(t2, [[548.6, cage], [551.2, push(cage, 1.05)]])], [551.2, rosaO], [553.4, out],
    [555.6, t2 => camKeys(t2, [[555.6, cage], [560.6, inA]])], [560.6, inA], [564.2, inRo], [567.2, inR], [569.4, inRo], [573.0, inR], [579.4, inRo], [590.4, inR], [593.0, t2 => camKeys(t2, [[593, inA], [606, hug]])], [606.2, inRo], [609.8, inR], [611.8, t2 => camKeys(t2, [[611.8, inA], [JAU.END, push(wide, .97)]])]]));
  fill('#000');
  const open = seg(t, JAU.ABRE, JAU.ABRE + 2), walk = seg(t, 528.6, 532.8), into = seg(t, ...JAU.ENTRA), leave = seg(t, 612.4, JAU.END);
  let rx, rz; if (t < JAU.ENTRA[0]) { rx = lerp(-200, -560, walk); rz = lerp(560, 900, walk); } else if (t < 612.4) { rx = lerp(-560, -575, into); rz = lerp(900, 1045, into); } else { rx = lerp(-575, -420, leave); rz = lerp(1045, 820, leave); }
  const abr = win(t, ...JAU.ABRAZO), hx = abr ? -598 : rx, sway = abr ? Math.sin((t - JAU.ABRAZO[0]) * 1.4) * 2 : 0;
  drawAlma(t, { mode: 'noche', lamps: .35, board: 1, hour: 11.5, cellOpen: open, items: put_ => {
    almaFiestaTP(put_, t, 1); jaulaCosasTP(put_, t, { horn: t < 606 ? .6 : 0, bandejas: t > 612.4 ? 0 : 3, radio: 1 }); put_(AL.ZB - 2, () => cuadroTP(t, 300, -250, AL.ZB - 2));
    const rosaF = { happy: win(t, 540, 546) || win(t, 584, 590) || abr || t > 606, sad: win(t, 564, 573), wide: win(t, 535.4, 537.6) || win(t, 551.4, 553.4) || win(t, 579.4, 581.4), blink: abr && t < 603 };
    rosaTP(put_, t, rosaF, abr ? { at: { x: -630 + sway, z: 1040 }, y: 0, harina: false } : { harina: true });
    if (abr) put_(1041, () => { corazonesTP(t, -612, -110, 1041, JAU.ABRAZO[0] + 1.2, 1); });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...((walk > 0 && walk < 1) || (into > 0 && into < 1) || (leave > 0 && leave < 1) ? waddle(t) : {}), blink: abr && t < 603 }), hx + sway, abr ? 1045 : rz, { flip: t < 612.4, after: () => {
      placaTP(hx + sway - 4, 20, (abr ? 1045 : rz) - 1, 1); if (leave > 0) bandejaTP(rx + 18, 26, rz - 2, .8, 12, t, { steam: true });
      if (abr) { /* el ala de Ramiro alrededor de Rosa */ const p = PJ(hx + sway - 18, -26, 1043), s = PS(1043); ctx.fillStyle = 'rgb(196,164,112)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 12 * s, 6 * s, -.4, 0, TAU); ctx.fill(); ctx.strokeStyle = PXK.length ? `rgb(${PXK.join(',')})` : '#222'; ctx.lineWidth = Math.max(1, s); ctx.stroke(); } } });
    if (win(t, JAU.TOC, JAU.TOC + 1.2)) signoTP('ramiro', ramTP(t), rx, 0, rz, '♪', 1, '255,230,170');
  } });
  if (abr) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, H * .9); g.addColorStop(0, `rgba(255,200,140,${.18 * pulsoTP(t, ...JAU.ABRAZO, 1.5, 1.5)})`); g.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [255, 226, 196], vig: .6 }); fadeTo('#000', 1 - seg(t, JAU.A, JAU.A + 1)); if (t > JAU.END - 1) fadeTo('#000', seg(t, JAU.END - 1, JAU.END));
}
/* ---------- las doce: todos juntos ---------- */
function sceneMedianoche(t) { T_TP = t; SOL.on = 0;
  const N = NOCHE_TP, RX = 640, RZ = 520, wide = frh(0, 1300, .62, -300, 60, -300, -260), grp = frh(80, 900, 1.0, -160, 60, -220, 60), two = cEnc(680, 520, 2.6, -60, 60, 200, -110),
    ram = cuTP('ramiro', RX, RZ, .9), pipa = cuTP('pipa', RX - 70, RZ, .8), sev = cuTP('severino', N.severino[0], N.severino[1], .8), lola = cuTP('lola', N.lola[0], N.lola[1], .8, { y: 70 }), sky = frh(0, 2000, .55, -900, 0, -500, -300);
  camSet(planoTP(t, [[MED.A, t2 => camKeys(t2, [[MED.A, push(wide, .96)], [622, grp]])], [624.0, grp], [628.6, two], [631.4, pipa], [634.2, ram], [636.8, pipa], [642.2, push(ram, 1.1)], [645.0, grp], [647.6, sev], [649.8, lola],
    [MED.GRUPO[0] + 2, t2 => camKeys(t2, [[MED.GRUPO[0] + 2, grp], [658, wide], [664, sky]])], [663.6, two], [664.8, push(ram, 1.12)], [667.2, two], [669.8, push(ram, 1.15)], [672.6, sev], [674.8, t2 => camKeys(t2, [[674.8, grp], [MED.END, push(wide, .92)]])]]));
  fill('#0c0a18');
  const lle = seg(t, MED.A + .4, 622), rx = lerp(1100, RX, lle), pz = seg(t, 627.6, 629.4), px = lerp(N.pipaOro[0], RX - 70, pz), pzz = lerp(N.pipaOro[1], RZ, pz), jump = win(t, 665.2, 666.6) ? Math.sin((t - 665.2) / 1.4 * PI) * 40 : 0,
    hearts = t > 640.6, pa = pulsoTP(t, 663.6, 672, .3, .8), bun = t < 622 ? 12 : Math.max(0, 12 - Math.floor((t - 622) * 1.2));
  plazaAnimasTP(t, put_ => {
    genteNocheTP(put_, t, { ramiro: { ...(lle < 1 ? waddle(t) : {}), wide: win(t, 665.2, 667), happy: win(t, 669.8, 676) }, pipaOro: pz > 0 && pz < 1 ? andarTP(t) : { happy: true },
      teo: { mouthO: win(t, 619, 620.4) }, valeria: { mouthO: win(t, 621.2, 622.2) }, bruno: {} }, { ram: [rx, RZ, true, jump], corazon: hearts, sin: ['pituca'], buñuelos: bun, pipaAt: pz > 0 ? [px, pzz] : null, pipaCorazon: win(t, 628, 640.6) });
    if (lle < 1) put_(RZ - 1, () => bandejaTP(rx - 20, 26, RZ - 2, .8, 12, t, { steam: true }));
    if (pa > .01) actor(put_, 'pituca', { laugh: true, talk: hablaTP('pituca', t), ph: Math.floor(t * 6) % 4 }, RX - 60, 30 + Math.sin(t * 2) * 6, RZ + 30, { a: .85 * pa, shadow: false, flip: false });
  }, { farolillos: MED.FAROL, niebla: .18 });
  postFx(t, { tone: [255, 244, 255], vig: .45 }); fadeTo('#000', 1 - seg(t, MED.A, MED.A + .8)); if (t > MED.END - 1.4) fadeTo('#000', seg(t, MED.END - 1.4, MED.END));
}
/* ---------- epílogo: el amanecer del 1 de noviembre ---------- */
function sceneEpilogo(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), cage = cuTP('rosa', -630, 1030, 1.0, { y: 30, d: 260, sy: 60 }), wall = cEnc(300, 1150, 2.6, -250, 0, 800, -250), ram = cuTP('ramiro', 130, 1150, .75, { d: 260, sy: 40, dx: -40 });
  camSet(planoTP(t, [[EPI.A, t2 => camKeys(t2, [[EPI.A, push(wide, .94)], [686, wide]])], [686.0, cage], [691.0, t2 => camKeys(t2, [[691, wide], [694, ram]])], [694.0, ram], [697.4, wall], [702.6, ram], [706.0, t2 => camKeys(t2, [[706, ram], [EPI.END, push(wide, .97)]])]]));
  fill('#000');
  const w = seg(t, 690.6, 694), rx = lerp(-40, 130, w), rz = lerp(600, 1150, w), quita = t > 697.6, pon = t > 699.6;
  drawAlma(t, { mode: 'dia', shaft: .18, board: 1, hour: 7.0, cellOpen: 1, items: put_ => {
    almaFiestaTP(put_, t, 0); jaulaCosasTP(put_, t, { horn: 0, bandejas: 0, radio: .2 });
    rosaTP(put_, t, { sleep: true }, { harina: false, after: () => { const p = PJ(-630, -10, 1028), s = PS(1028); ctx.fillStyle = 'rgba(176,64,80,.92)'; ctx.fillRect(p[0] - 30 * s, p[1] - 10 * s, 60 * s, 18 * s); ctx.fillStyle = 'rgba(240,210,120,.9)'; for (let i = 0; i < 6; i++) ctx.fillRect(p[0] - 28 * s + i * 10 * s, p[1] - 10 * s, 4 * s, 18 * s); } });
    put_(AL.ZB - 2, () => { if (!quita) cuadroTP(t, 300, -250, AL.ZB - 2); if (pon) fotoTP(t, 300, -250, AL.ZB - 3, 1.5); });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(w > 0 && w < 1 ? waddle(t) : {}) }), rx, rz, { flip: false, after: () => { placaTP(rx + 4, 20, rz - 1, 1); corazonTP(rx + 4, 12, rz - 1.2, 1, t); if (win(t, 697.6, 699.6)) cuadroTP(t, rx + 40, -50, rz - 3); } });
  } });
  postFx(t, { tone: [255, 232, 220], vig: .5 }); fadeTo('#000', 1 - seg(t, EPI.A, EPI.A + 1)); if (t > EPI.END - 1.2) fadeTo('#000', seg(t, EPI.END - 1.2, EPI.END));
}
/* ---------- la Junta ---------- */
function sceneJunta(t) { T_TP = t; SOL.on = 0;
  camSet(camKeys(t, [[JUN.A, cEnc(0, 600, 1.5, -150, 40, -60, -170)], [JUN.END, cEnc(0, 600, 1.8, -150, 40, 60, -170)]])); fill('#000');
  drawJuntaAP(t, { items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); } });
  if (t > 726) { const k = insK(), g = seg(t, 726, 727.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,60,90,.95)'; ctx.beginPath(); ctx.ellipse(W / 2, H * (.3 + g * .5), 6 * k, 9 * k, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, JUN.A, JUN.A + .8)); if (t > JUN.END - .6) fadeTo('#000', seg(t, JUN.END - .6, JUN.END));
}
/* ---------- el cartel ---------- */
function sceneCartel(t) { T_TP = t; SOL.on = 0; const k = insK(), a = t - CAR.A;
  camSet(camKeys(t, [[CAR.A, cEnc(0, 1150, .72, -380, 60, -40, -170)], [CAR.END, cEnc(0, 1150, .8, -380, 60, 60, -170)]])); fill('#000');
  drawAlmaFuera(t, { neon: 0, flick: 0, lit: 1, rain: 0 });
  for (const [x, z, i] of [[-260, 1000, 0], [-120, 980, 1], [130, 980, 2], [270, 1000, 3], [-400, 1040, 4], [420, 1040, 5]]) calabazaTP(t, x, 0, z, 1.2, 1, i, { glow: false });
  tint('255,160,90', .12, 'screen');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, H * .5, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  titleText('¿TRUCO O PATO?', W / 2, H * .71, 120 * k, '#ffcf8a', { a: clamp((a - 2) / 1), font: '"Creepster", "Bebas Neue", cursive', spacing: 6 * k });
  titleText('Feliz Noche de Ánimas.', W / 2, H * .83, 42 * k, '#ffb070', { a: clamp((a - 4) / 1), font: '"Caveat", cursive', weight: 700 });
  titleText('RAMIRO LAGOS VOLVERÁ… CON A.L.M.A.', W / 2, H * .92, 26 * k, '#ffd0e0', { a: clamp((a - 7) / 1), spacing: 6 * k });
  postFx(t, { tone: [240, 226, 240], vig: .55 }); fadeTo('#000', 1 - seg(t, CAR.A, CAR.A + 1.4));
}
