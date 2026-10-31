/* =====================================================================
   ¿TRUCO O PATO? · LA RIBERA (lo que siente Ramiro), ACTO IV · LA JAULA (¿truco o trato?, el perdón, el abrazo, las esposas),
   ACTO V · LAS DOCE (Rosa en la fiesta: la tensión, el abrazo de Teo, A.L.M.A. la acoge; el corazón de oro; todos juntos; el susto),
   EPÍLOGO (la vuelta a la celda; el amanecer), LA JUNTA Y EL CARTEL
   ===================================================================== */
DLG.push(
  /* la Ribera */
  { t: 459.0, who: 'lina', txt: '¿Se aburre, jefe?', face: {}, hold: .3 },
  { t: 461.8, who: 'ramiro', mood: 'tecnico', txt: 'No.', face: {}, hold: .6 },
  { t: 466.0, who: 'ramiro', mood: 'lento', txt: 'Una semana sin que pase nada.', face: {}, hold: .3 },
  { t: 469.6, who: 'lina', txt: '¿Y eso es malo?', face: {}, hold: .3 },
  { t: 472.4, who: 'ramiro', mood: 'lento', txt: 'Siempre pasa algo.', face: {}, hold: .2 },
  { t: 475.4, who: 'ramiro', mood: 'lento', txt: 'Sinergia sigue ahí.', face: {}, hold: .4 },
  { t: 479.0, who: 'lina', txt: 'Y nosotros también.', face: {}, hold: .8 },
  { t: 486.4, who: 'ramiro', mood: 'tecnico', txt: 'No llueve.', face: {}, hold: .3 },
  { t: 488.6, who: 'lina', txt: 'Por si acaso.', face: { happy: true }, hold: 1.0 },
  { t: 493.0, who: 'ramiro', mood: 'lento', txt: 'Casi lo perdemos todo, Lina.', face: {}, hold: .6 },
  { t: 497.0, who: 'lina', mood: 'bajito', txt: 'Pero no.', face: {}, hold: .6 },
  { t: 500.0, who: 'ramiro', mood: 'lento', txt: 'Mi agencia era mentira.', face: {}, hold: .6 },
  { t: 503.8, who: 'ramiro', mood: 'bajito', txt: 'Y mi jefa...', face: {}, hold: .8 },
  { t: 507.4, who: 'ramiro', mood: 'bajito', txt: '...La echo de menos.', face: {}, hold: 1.0 },
  { t: 511.6, who: 'lina', mood: 'bajito', txt: 'Pues vaya a verla.', face: {}, hold: .4 },
  { t: 514.6, who: 'lina', txt: 'Es Noche de Ánimas, jefe. Ninguna puerta cerrada.', face: { happy: true }, hold: .4 },
  { t: 519.2, who: 'ramiro', mood: 'tecnico', txt: 'Tengo que hacer una visita.', face: {}, hold: .2 },
  { t: 522.0, who: 'lina', txt: 'Le guardo un buñuelo.', face: { happy: true }, hold: .3 },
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
  { t: 584.4, who: 'rosa', txt: 'Usted junta.', face: {}, hold: .3 },
  { t: 587.0, who: 'rosa', mood: 'bajito', txt: 'Y yo le mentí.', face: { sad: true }, hold: .6 },
  { t: 590.6, who: 'ramiro', mood: 'lento', txt: 'Le perdono, Rosa.', face: {}, hold: .8 },
  { t: 598.4, who: 'rosa', mood: 'bajito', txt: 'Gracias, Ramiro.', face: { happy: true }, hold: 1.2 },
  { t: 606.4, who: 'ramiro', mood: 'tecnico', txt: 'Vámonos.', face: {}, hold: .2 },
  { t: 608.0, who: 'rosa', txt: '¿A dónde?', face: { wide: true }, hold: .1 },
  { t: 609.6, who: 'ramiro', mood: 'tecnico', txt: 'A la fiesta.', face: {}, hold: .1 },
  { t: 611.2, who: 'rosa', mood: 'bajito', txt: 'Soy una presa, Lagos.', face: { sad: true }, hold: .1 },
  { t: 612.8, who: 'ramiro', mood: 'tecnico', txt: 'Ordenanza de mil ochocientos noventa. Hasta que acabe la fiesta.', face: {}, hold: .1 },
  { t: 616.6, who: 'rosa', mood: 'bajito', txt: '...Hasta que acabe.', face: { happy: true }, hold: .4 },
  /* las doce */
  { t: 627.0, who: 'bruno', mood: 'prisa', txt: '¡Ya llegan los buñ...!', face: { happy: true }, hold: 0 },
  { t: 631.0, who: 'pipa', mood: 'bajito', txt: '...Es la de A.G.U.A.', face: { wide: true }, hold: .3 },
  { t: 633.6, who: 'fermin', mood: 'miedo', txt: '¿Viene... a por nosotros?', face: { worry: true }, hold: .4 },
  { t: 636.6, who: 'rosa', mood: 'bajito', txt: 'Solo traigo buñuelos.', face: { sad: true }, hold: .6 },
  { t: 639.4, who: 'teo', mood: 'grito', txt: '¡CHEF!', face: { wide: true }, hold: .3 },
  { t: 643.4, who: 'teo', mood: 'bajito', txt: 'Sin ti no salían.', face: { flat: true }, hold: .4 },
  { t: 646.4, who: 'rosa', mood: 'bajito', txt: '...Cazorla.', face: { happy: true }, hold: .6 },
  { t: 650.4, who: 'beige', txt: 'Doctor Beige. Antiguo villano.', face: { party: true }, hold: .2 },
  { t: 653.0, who: 'beige', txt: 'Bienvenida a A.L.M.A.', face: { party: true, happy: true }, hold: .2 },
  { t: 655.6, who: 'tarifa', txt: 'La primera, gratis.', face: { laugh: true }, hold: .2 },
  { t: 658.0, who: 'tempano', txt: 'A cuatro grados. Para el disgusto.', face: { happy: true }, hold: .2 },
  { t: 660.6, who: 'secamanos', txt: 'Castañas. Calentitas.', face: { happy: true }, hold: .2 },
  { t: 663.0, who: 'caudal', mood: 'lento', txt: 'Su abrigo. Custodiado.', face: { happy: true }, hold: .2 },
  { t: 665.4, who: 'rosa', txt: 'En A.G.U.A. nunca nadie...', face: { wide: true }, hold: 0 },
  { t: 668.0, who: 'beige', txt: 'A.L.M.A.', face: { party: true, point: true }, hold: .3 },
  { t: 669.8, who: 'rosa', mood: 'bajito', txt: '...A.L.M.A.', face: { happy: true }, hold: .2 },
  { t: 671.6, who: 'prospero', mood: 'prisa', txt: '¡Pues venga, vecinos! ¡Que se enfrían!', face: { happy: true }, hold: .3 },
  { t: 676.0, who: 'rosa', mood: 'lento', txt: 'Beige vende helados. El Barón asa castañas.', face: {}, hold: .2 },
  { t: 679.6, who: 'rosa', mood: 'lento', txt: 'Hace un año eran nuestros casos.', face: {}, hold: .4 },
  { t: 683.0, who: 'ramiro', mood: 'tecnico', txt: 'Ahora son A.L.M.A.', face: {}, hold: .3 },
  { t: 685.6, who: 'rosa', txt: 'Lo hizo usted, Lagos.', face: {}, hold: .3 },
  { t: 688.0, who: 'ramiro', mood: 'bajito', txt: 'Lo hicimos todos.', face: {}, hold: .3 },
  { t: 690.4, who: 'rosa', mood: 'bajito', txt: 'Conmigo también.', face: { happy: true }, hold: .6 },
  { t: 693.4, who: 'pipa', mood: 'prisa', txt: '¡Ramiro! ¡Para ti!', face: { happy: true }, hold: .2 },
  { t: 696.0, who: 'pipa', txt: 'Es de cartón dorado.', face: { happy: true }, hold: .3 },
  { t: 698.6, who: 'ramiro', mood: 'tecnico', txt: 'No soy de oro.', face: {}, hold: .4 },
  { t: 701.0, who: 'pipa', txt: 'El pato no.', face: {}, hold: .2 },
  { t: 703.0, who: 'pipa', txt: 'El corazón, sí.', face: { happy: true }, hold: .6 },
  { t: 705.6, who: 'ramiro', mood: 'bajito', txt: '...Cuac.', face: {}, hold: .2 },
  { t: 707.4, who: 'severino', mood: 'prisa', txt: '¡Las doce!', face: { happy: true }, hold: .2 },
  { t: 709.6, who: 'lola', mood: 'prisa', txt: '¡Y ahora, Almagre... todos juntos!', face: { happy: true }, hold: .3 },
  { t: 717.0, who: 'pituca', mood: 'grito', txt: '¡BUU!', face: { laugh: true }, hold: .2 },
  { t: 719.4, who: 'pituca', mood: 'prisa', txt: '¡Te asusté! ¡Te asusté!', face: { laugh: true }, hold: .2 },
  { t: 722.2, who: 'ramiro', mood: 'tecnico', txt: '...Cuac. Cuac, cuac.', face: { happy: true }, hold: .3 },
  { t: 724.8, who: 'severino', mood: 'lento', txt: 'Doy fe.', face: { happy: true }, hold: .5 },
  /* la vuelta a la celda, el amanecer y la Junta */
  { t: 734.4, who: 'rosa', mood: 'bajito', txt: 'Gracias por esta noche, Ramiro.', face: { happy: true }, hold: .4 },
  { t: 737.6, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: {}, hold: .3 },
  { t: 740.0, who: 'rosa', mood: 'bajito', txt: 'Hasta mañana, Lagos.', face: { happy: true }, hold: .6 },
  { t: 752.0, who: 'rosa', mood: 'bajito', txt: 'Cuatrocientos uno... cuatrocientos dos...', face: { sleep: true }, hold: .3 },
  { t: 770.4, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: {}, hold: .6 },
  { t: 778.4, who: 'junta', mood: 'lento', txt: '¿Ha fallado ya?', face: {}, hold: .3 },
  { t: 781.0, who: 'junta', mood: 'lento', txt: 'No.', face: {}, hold: .2 },
  { t: 782.8, who: 'junta', mood: 'lento', txt: 'Ha abierto una jaula.', face: {}, hold: .6 },
  { t: 786.0, who: 'junta', mood: 'lento', txt: '...Busquen otro grifo.', face: {}, hold: .4 },
  { t: 788.6, who: 'junta', mood: 'lento', txt: 'Ya lo tenemos.', face: {}, hold: .8 });
LABELS.push({ t0: 448.6, t1: 452.4, big: '22:40', small: 'LA RIBERA', col: '#b8c8ff' }, { t0: 528.6, t1: 532.4, big: '23:30', small: 'A.L.M.A.', col: '#b8c8ff' },
  { t0: 620.6, t1: 624.0, big: '23:50', small: 'PLAZA MAYOR', col: '#ffa860' }, { t0: 728.6, t1: 732.4, big: '1:00', small: 'A.L.M.A.', col: '#b8c8ff' }, { t0: 744.6, t1: 748.4, big: '7:00', small: '1 DE NOVIEMBRE', col: '#ffd8b0' });
/* ---------- la Ribera: lo que siente Ramiro ---------- */
function sceneRibera(t) { T_TP = t; SOL.on = 0; const R = RAM0_TP;
  const two = cEnc(-230, 1050, 3.3, -50, 70, 760, -100), ram = cuTP('ramiro', R.x, R.z, .8, { d: 320 }), lina = cuTP('lina', -290, 1060, .8, { d: 320 }), wide = frh(-160, 1700, .66, -280, 40, -420, -200),
    hills = frh(-160, 2600, .8, -400, 30, -380, 300), paraguas_ = cEnc(-225, 1055, 2.8, -70, 80, 700, -120);
  camSet(planoTP(t, [[RIB.A, t2 => camKeys(t2, [[RIB.A, push(wide, .94)], [457.6, wide]])], [457.6, two], [461.4, ram], [464.0, two], [465.8, ram], [469.4, lina], [472.2, ram], [478.8, lina], [481.6, t2 => camKeys(t2, [[481.6, hills], [484, push(hills, 1.04)]])],
    [484.0, paraguas_], [492.8, t2 => camKeys(t2, [[492.8, ram], [496.6, push(ram, 1.08)]])], [496.8, lina], [499.8, t2 => camKeys(t2, [[499.8, ram], [511, push(ram, 1.25)]])], [511.2, lina], [518.8, ram], [521.8, lina], [523.4, t2 => camKeys(t2, [[523.4, two], [RIB.END, push(wide, .97)]])]]));
  fill('#0c1020');
  const lu = seg(t, RIB.A + 1, 457.4), lx = lerp(-620, -290, lu), par = seg(t, RIB.PARAG - .4, RIB.PARAG + .6), rGo = seg(t, 523.4, RIB.END), rx = R.x + rGo * 500;
  drawRibera(t, { hour: 22.6, mist: .4, fireflies: 1, smoke: .2, lit: .4, plums: .2, scarves: 0, birdhouses: 0, hung: 3, lanterns: { n: 13, k: 1, garland: true },
    items: put_ => {
      barcasTP(put_, t, 1);
      vecTP(put_, t, 'ramiro', ramTP(t, { ...(rGo > 0 ? waddle(t) : {}) }), rx, R.z, { flip: false, after: () => { placaTP(rx + 4, 20, R.z - 1, 1); if (win(t, 507.2, 519)) lagrimaTP('ramiro', ramTP(t), rx, 0, R.z, t - 507.2, { side: 1, ex: .14, ey: .2, vel: .3 }); } });
      vecTP(put_, t, 'lina', { happy: win(t, 488.6, 491) || win(t, 514.6, 518) || t > 521.8, sad: win(t, 493, 512), ...(lu > 0 && lu < 1 ? andarTP(t) : {}) }, lx, 1060, { flip: false, after: () => { gorroTP('fedora', 'lina', {}, lx, 0, 1060, { dy: 2 }); if (par > 0 && t < 523) { ctx.save(); ctx.globalAlpha = par; paraguas(-215, 0, 1056); ctx.restore(); } } });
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
/* ---------- la jaula: ¿truco o trato? (de noche, con luz de luna) ---------- */
function sceneJaula(t) { T_TP = t; SOL.on = 1;
  const wide = cEnc(-300, 860, 1.0, -140, 80, 240, -170), cage = cEnc(-560, 980, 2.0, -80, 50, 560, -130), out = cuTP('ramiro', -560, 900, .85, { d: 300 }), rosaO = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }),
    inA = cEnc(-600, 1040, 5.0, -50, 80, 972, -80), inR = cuTP('ramiro', -575, 1045, .9, { d: 72, dx: 10 }), inRo = cuTP('rosa', -630, 1035, .9, { y: 30, d: 62, dx: -10 }), hug = cEnc(-605, 1040, 6.2, -46, 80, 975, -70),
    cuffs = cEnc(-596, 1042, 9.0, -24, 40, 995, -40);
  camSet(planoTP(t, [[JAU.A, t2 => camKeys(t2, [[JAU.A, push(wide, .94)], [533, cage]])], [533.0, cage], [535.4, rosaO], [537.8, out], [540.4, rosaO], [545.4, out], [548.6, t2 => camKeys(t2, [[548.6, cage], [551.2, push(cage, 1.05)]])], [551.2, rosaO], [553.4, out],
    [555.6, t2 => camKeys(t2, [[555.6, cage], [560.6, inA]])], [560.6, inA], [564.2, inRo], [567.2, inR], [569.4, inRo], [573.0, inR], [579.4, inRo], [590.4, inR], [593.0, t2 => camKeys(t2, [[593, inA], [606, hug]])],
    [606.2, inR], [607.8, inRo], [609.4, inR], [611.0, inRo], [612.6, cuffs], [615.0, inRo], [JAU.SALEN[0] + .6, t2 => camKeys(t2, [[JAU.SALEN[0] + .6, cage], [JAU.END, push(wide, .97)]])]]));
  fill('#000');
  const open = seg(t, JAU.ABRE, JAU.ABRE + 2), walk = seg(t, 528.6, 532.8), into = seg(t, ...JAU.ENTRA), leave = seg(t, ...JAU.SALEN);
  let rx, rz; if (t < JAU.ENTRA[0]) { rx = lerp(-200, -560, walk); rz = lerp(560, 900, walk); } else if (t < JAU.SALEN[0]) { rx = lerp(-560, -575, into); rz = lerp(900, 1045, into); } else { rx = lerp(-575, -380, leave); rz = lerp(1045, 820, leave); }
  const abr = win(t, ...JAU.ABRAZO), de_pie = t > JAU.ABRAZO[0], hx = abr ? -598 : rx, sway = abr ? Math.sin((t - JAU.ABRAZO[0]) * 1.4) * 2 : 0, rosaX = t < JAU.SALEN[0] ? -630 + sway : rx - 52, rosaZ = t < JAU.SALEN[0] ? 1040 : rz + 6, esp = t > JAU.ESPOSAS;
  NOCHE_AZUL_TP = 1;
  drawAlma(t, { mode: 'noche', lamps: .18, board: 1, hour: 11.5, cellOpen: open, items: put_ => {
    almaFiestaTP(put_, t, 1); jaulaCosasTP(put_, t, { horn: t < 606 ? .6 : 0, bandejas: t > 615 ? 0 : 3, radio: 1 }); put_(AL.ZB - 2, () => cuadroTP(t, 300, -250, AL.ZB - 2));
    const rosaF = { happy: win(t, 540, 546) || abr || win(t, 616, 620), sad: win(t, 564, 573) || win(t, 587, 590.4) || win(t, 611, 612.6), wide: win(t, 535.4, 537.6) || win(t, 551.4, 553.4) || win(t, 579.4, 581.4) || win(t, 608, 609.4), blink: abr && t < 603, ...(leave > 0 && leave < 1 ? andarTP(t) : {}) };
    rosaTP(put_, t, rosaF, de_pie ? { at: { x: rosaX, z: rosaZ }, y: 0, harina: false, flip: leave > 0 ? true : false, after: () => { if (win(t, 593, 606)) lagrimaTP('rosa', rosaF, rosaX, 0, rosaZ, t - 593, { vel: .4 }); } } : { harina: true, after: () => { if (win(t, 587, 593)) lagrimaTP('rosa', rosaF, ALMA_TP.ROSA.x, 30, ALMA_TP.ROSA.z, t - 587, { vel: .4 }); } });
    if (abr) put_(1041, () => { corazonesTP(t, -612, -110, 1041, JAU.ABRAZO[0] + 1.2, 1); });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...((walk > 0 && walk < 1) || (into > 0 && into < 1) || (leave > 0 && leave < 1) ? waddle(t) : {}), blink: abr && t < 603 }), hx + sway, abr ? 1045 : rz, { flip: t < JAU.SALEN[0], after: () => {
      placaTP(hx + sway - 4, 20, (abr ? 1045 : rz) - 1, 1); if (leave > 0) bandejaTP(rx + 18, 26, rz - 2, .8, 12, t, { steam: true });
      if (esp) esposasTP([rx + (leave > 0 ? -8 : -12), 22, rz - 1], [rosaX + (leave > 0 ? 12 : 14), 26, rosaZ - 1], t);
      if (abr) { /* el ala de Ramiro alrededor de Rosa */ const p = PJ(hx + sway - 18, -26, 1043), s = PS(1043); ctx.fillStyle = 'rgb(196,164,112)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 12 * s, 6 * s, -.4, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgb(${PXK.join(',')})`; ctx.lineWidth = Math.max(1, s); ctx.stroke(); } } });
    if (win(t, JAU.TOC, JAU.TOC + 1.2)) signoTP('ramiro', ramTP(t), rx, 0, rz, '♪', 1, '255,230,170');
  } });
  NOCHE_AZUL_TP = 0;
  if (abr) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, H * .9); g.addColorStop(0, `rgba(255,200,140,${.16 * pulsoTP(t, ...JAU.ABRAZO, 1.5, 1.5)})`); g.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [206, 214, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, JAU.A, JAU.A + 1)); if (t > JAU.END - .8) fadeTo('#000', seg(t, JAU.END - .8, JAU.END));
}
/* ---------- las doce: Rosa en la fiesta ---------- */
const RX_TP = 300, RZ_TP = 520, ROX_TP = 380;
/* los antiguos villanos se acercan a Rosa (desde su puesto hasta el corro) */
const CORRO_TP = { tempano: [90, 610], beige: [200, 650], secamanos: [560, 610], tarifa: [660, 720], caudal: [470, 730], duplex: [310, 760] };
function sceneMedianoche(t) { T_TP = t; SOL.on = 0;
  const N = NOCHE_TP, wide = frh(0, 1300, .62, -300, 60, -300, -260), grp = frh(300, 900, 1.0, -160, 60, -220, 60), two = cEnc(340, 520, 2.6, -60, 60, 200, -110),
    ram = cuTP('ramiro', RX_TP, RZ_TP, .9), rosa = cuTP('rosa', ROX_TP, RZ_TP, .9), pipa = cuTP('pipa', RX_TP - 70, RZ_TP, .8), sev = cuTP('severino', N.severino[0], N.severino[1], .8), lola = cuTP('lola', N.lola[0], N.lola[1], .8, { y: 70 }), sky = frh(0, 2000, .55, -900, 0, -500, -300),
    recibe = cEnc(440, 530, 2.3, -85, 80, 230, -130), crowd = frh(250, 760, 1.3, -120, 60, -160, 260),
    cuN = id => cuTP(id, N[id][0], N[id][1], .8), teoHug = cEnc(400, 525, 3.0, -60, 70, 250, -110);
  camSet(planoTP(t, [[MED.A, t2 => camKeys(t2, [[MED.A, push(wide, .96)], [626, grp]])], [626.0, grp], [628.4, crowd], [630.6, cuTP('pipaOro', 120, 700, .7)], [633.2, cuN('fermin')], [636.2, rosa], [639.0, t2 => camKeys(t2, [[639, grp], [641.6, teoHug]])], [641.6, teoHug],
    [650.0, t2 => camKeys(t2, [[650, grp], [651.6, recibe]])], [651.6, t2 => push(recibe, 1 + (t2 - 651.6) * .004)], [665.2, rosa], [667.6, recibe], [669.6, rosa], [671.4, t2 => camKeys(t2, [[671.4, crowd], [675, grp]])],
    [675.8, t2 => camKeys(t2, [[675.8, grp], [682, push(wide, 1.05)]])], [682.8, ram], [685.4, rosa], [687.8, ram], [690.2, push(rosa, 1.12)], [693.0, two], [695.8, pipa], [698.4, ram], [700.8, pipa], [705.4, push(ram, 1.1)], [707.0, sev], [709.4, lola],
    [MED.GRUPO[0] + 1, t2 => camKeys(t2, [[MED.GRUPO[0] + 1, grp], [713, wide], [716, sky]])], [716.0, two], [717.2, push(ram, 1.12)], [719.2, two], [722.0, push(ram, 1.15)], [724.6, sev], [726.4, t2 => camKeys(t2, [[726.4, grp], [MED.END, push(wide, .92)]])]]));
  fill('#0c0a18');
  const lle = seg(t, MED.A + .4, 628), rx = lerp(1200, RX_TP, lle), rox = rx + (ROX_TP - RX_TP), silencio = win(t, 628.4, 650), pz = seg(t, 691.6, 693.2), px = lerp(120, RX_TP - 70, pz),
    tu = seg(t, 639.2, 641.6), teoX = lerp(N.teo[0], ROX_TP + 40, tu), teoZ = lerp(N.teo[1], RZ_TP + 6, tu), abrTeo = win(t, 641.6, 649.4), vu = seg(t, 650, 652.6),
    jump = win(t, 717.2, 718.6) ? Math.sin((t - 717.2) / 1.4 * PI) * 40 : 0, hearts = t > 704.6, pa = pulsoTP(t, 715.6, 724, .3, .8);
  const pos = { teo: t < 639.2 ? N.teo : [teoX + (abrTeo ? Math.sin(t * 1.4) * 2 : 0), teoZ], pipaOro: t < 628.4 ? N.pipaOro : t < 691.6 ? [120, 700] : [px, RZ_TP], titoOro: [150, 610] };
  /* cada antiguo villano se adelanta hasta Rosa para darle la bienvenida y vuelve al corro */
  const TURNO = { beige: [[650.0, 655.2], [667.6, 669.8]], tarifa: [[655.2, 657.8]], tempano: [[657.8, 660.4]], secamanos: [[660.4, 662.8]], caudal: [[662.8, 665.4]] }, FRENTE = [478, 532];
  for (const id in CORRO_TP) { const C = CORRO_TP[id]; let x = lerp(N[id][0], C[0], vu), z = lerp(N[id][1], C[1], vu), ad = 0;
    for (const [a, b] of TURNO[id] || []) ad = Math.max(ad, pulsoTP(t, a, b, .6, .6)); pos[id] = [lerp(x, FRENTE[0], sm(ad)), lerp(z, FRENTE[1], sm(ad))]; }
  if (t > 649.4) pos.teo = [lerp(ROX_TP + 40, 450, seg(t, 649.4, 651)), lerp(RZ_TP + 6, 650, seg(t, 649.4, 651))];
  const f = { ramiro: { ...(lle < 1 ? waddle(t) : {}), wide: win(t, 717.2, 719), happy: win(t, 721.8, 728) }, pipaOro: { wide: silencio, happy: !silencio, ...(pz > 0 && pz < 1 ? andarTP(t) : {}) },
    teo: { wide: win(t, 639, 641.6), flat: abrTeo, happy: t > 650, ...(tu > 0 && tu < 1 ? andarTP(t, .14) : {}) }, prospero: { wide: silencio, happy: !silencio }, clemencia: { wide: silencio, happy: !silencio },
    fermin: { worry: silencio, sheet: !silencio }, bruno: { wide: silencio, happy: !silencio }, hortensia: { wide: silencio, happy: !silencio }, valeria: { sad: silencio && t < 641, happy: !silencio || t > 641 }, lina: { happy: true } };
  for (const id in CORRO_TP) f[id] = { ...(vu > 0 && vu < 1 ? andarTP(t) : {}), happy: t > 652.6 };
  f.beige = { ...f.beige, party: true, point: win(t, 668, 669.6) }; f.tarifa = { ...f.tarifa, laugh: win(t, 655.6, 657.6) };
  plazaAnimasTP(t, put_ => {
    genteNocheTP(put_, t, f, { ram: [rx, RZ_TP, true, jump], corazon: hearts, sin: ['pituca'], buñuelos: t < 639 ? 12 : 6, pipaAt: pos.pipaOro, pipaFlip: false, pos, linaAt: [-20, 560], linaFlip: false });
    /* Rosa, esposada a Ramiro */ const rf = { sad: win(t, 628.4, 641.6) || win(t, 665, 667.8), happy: win(t, 646.2, 650) || win(t, 669.6, 676) || t > 690.2, wide: win(t, 665.4, 668), ...(lle < 1 ? andarTP(t) : {}) };
    vecTP(put_, t, 'rosa', rf, rox, RZ_TP + 6, { flip: true, after: () => { esposasTP([rx + 10, 22 + jump, RZ_TP - 1], [rox - 12, 26, RZ_TP + 5], t); if (win(t, 641.6, 652) || win(t, 690.2, 700)) lagrimaTP('rosa', rf, rox, 0, RZ_TP + 6, t - 641.6, { vel: .4, flip: true }); } });
    if (abrTeo) put_(RZ_TP + 5, () => { lagrimaTP('teo', f.teo, teoX, 0, teoZ, t - 641.6, { vel: .45 }); corazonesTP(t, ROX_TP + 20, -100, RZ_TP + 4, 642.4, .7); });
    if (lle < 1) put_(RZ_TP - 1, () => bandejaTP(rx - 20, 26, RZ_TP - 2, .8, 12, t, { steam: true }));
    if (pa > .01) actor(put_, 'pituca', { laugh: true, talk: hablaTP('pituca', t), ph: Math.floor(t * 6) % 4 }, RX_TP - 60, 30 + Math.sin(t * 2) * 6, RZ_TP + 30, { a: .85 * pa, shadow: false, flip: false });
  }, { farolillos: MED.FAROL, niebla: .08, lit: silencio ? .8 : 1 });
  postFx(t, { tone: silencio ? [240, 236, 255] : [255, 246, 255], vig: silencio ? .55 : .42 }); fadeTo('#000', 1 - seg(t, MED.A, MED.A + .8)); if (t > MED.END - 1.4) fadeTo('#000', seg(t, MED.END - 1.4, MED.END));
}
/* ---------- epílogo: la vuelta a la celda (1:00) y el amanecer del 1 de noviembre ---------- */
function sceneEpilogo(t) { T_TP = t; SOL.on = 1;
  if (t < EPI.AMANECER) { /* la vuelta: de noche, con luna; Ramiro le quita las esposas, Rosa entra y la puerta se cierra */
    const cage = cEnc(-560, 980, 2.0, -80, 50, 560, -130), rosaO = cuTP('rosa', -630, 1030, 1.1, { y: 30, d: 220, sy: 60 }), out = cuTP('ramiro', -560, 900, .85, { d: 300 });
    camSet(planoTP(t, [[EPI.A, t2 => camKeys(t2, [[EPI.A, push(cage, .9)], [733, cage]])], [734.2, rosaO], [737.4, out], [739.8, t2 => camKeys(t2, [[739.8, rosaO], [EPI.AMANECER, push(rosaO, 1.06)]])]]));
    fill('#000');
    const w = seg(t, EPI.A + .3, 732.6), rx = lerp(-260, -540, w), rz = lerp(700, 900, w), ri = seg(t, 732.6, 734.0), rosX = t < 732.6 ? rx - 52 : lerp(-592, -630, ri), rosZ = t < 732.6 ? rz + 6 : lerp(906, 1030, ri), cierra = 1 - seg(t, 740.6, 742.4), esp = t < 732.6, sienta = t > 734;
    NOCHE_AZUL_TP = 1;
    drawAlma(t, { mode: 'noche', lamps: .12, board: 1, hour: 1, cellOpen: cierra, items: put_ => {
      almaFiestaTP(put_, t, .5); jaulaCosasTP(put_, t, { horn: 0, bandejas: 0, radio: .3 }); put_(AL.ZB - 2, () => cuadroTP(t, 300, -250, AL.ZB - 2));
      rosaTP(put_, t, { happy: t > 734, ...(w > 0 && w < 1 || (ri > 0 && ri < 1) ? andarTP(t) : {}) }, sienta ? { harina: false } : { at: { x: rosX, z: rosZ }, y: 0, harina: false, flip: true });
      vecTP(put_, t, 'ramiro', ramTP(t, { ...(w > 0 && w < 1 ? waddle(t) : {}) }), rx, rz, { flip: true, after: () => { placaTP(rx - 4, 20, rz - 1, 1); corazonTP(rx - 4, 12, rz - 1.2, 1, t); if (esp) esposasTP([rx - 10, 22, rz - 1], [rosX + 12, 26, rosZ - 1], t); } });
    } }); NOCHE_AZUL_TP = 0;
    postFx(t, { tone: [206, 214, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, EPI.A, EPI.A + 1)); if (t > EPI.AMANECER - 1) fadeTo('#000', seg(t, EPI.AMANECER - 1, EPI.AMANECER)); return; }
  const A = EPI.AMANECER, wide = cEnc(-120, 800, .82, -140, 80, 100, -160), cage = cuTP('rosa', -630, 1030, 1.0, { y: 30, d: 260, sy: 60 }), wall = cEnc(300, 1150, 2.6, -250, 0, 800, -250), ram = cuTP('ramiro', 130, 1150, .75, { d: 260, sy: 40, dx: -40 });
  camSet(planoTP(t, [[A, t2 => camKeys(t2, [[A, push(wide, .94)], [A + 6, wide]])], [A + 6, cage], [A + 11, t2 => camKeys(t2, [[A + 11, wide], [A + 14, ram]])], [A + 14, ram], [A + 17.4, wall], [A + 22.6, ram], [A + 26, t2 => camKeys(t2, [[A + 26, ram], [EPI.END, push(wide, .97)]])]]));
  fill('#000');
  const w = seg(t, A + 10.6, A + 14), rx = lerp(-40, 130, w), rz = lerp(600, 1150, w), quita = t > A + 17.6, pon = t > A + 19.6;
  drawAlma(t, { mode: 'dia', shaft: .18, board: 1, hour: 7.0, cellOpen: 0, items: put_ => {
    almaFiestaTP(put_, t, 0); jaulaCosasTP(put_, t, { horn: 0, bandejas: 0, radio: .2 });
    rosaTP(put_, t, { sleep: true }, { harina: false, after: () => { const p = PJ(-630, -10, 1028), s = PS(1028); ctx.fillStyle = 'rgba(176,64,80,.92)'; ctx.fillRect(p[0] - 30 * s, p[1] - 10 * s, 60 * s, 18 * s); ctx.fillStyle = 'rgba(240,210,120,.9)'; for (let i = 0; i < 6; i++) ctx.fillRect(p[0] - 28 * s + i * 10 * s, p[1] - 10 * s, 4 * s, 18 * s); } });
    put_(AL.ZB - 2, () => { if (!quita) cuadroTP(t, 300, -250, AL.ZB - 2); if (pon) fotoTP(t, 300, -250, AL.ZB - 3, 1.5); });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(w > 0 && w < 1 ? waddle(t) : {}) }), rx, rz, { flip: false, after: () => { placaTP(rx + 4, 20, rz - 1, 1); corazonTP(rx + 4, 12, rz - 1.2, 1, t); if (win(t, A + 17.6, A + 19.6)) cuadroTP(t, rx + 40, -50, rz - 3); } });
  } });
  postFx(t, { tone: [255, 232, 220], vig: .5 }); fadeTo('#000', 1 - seg(t, A, A + 1)); if (t > EPI.END - 1.2) fadeTo('#000', seg(t, EPI.END - 1.2, EPI.END));
}

function sceneJunta(t) { T_TP = t; SOL.on = 0;
  camSet(camKeys(t, [[JUN.A, cEnc(0, 600, 1.5, -150, 40, -60, -170)], [JUN.END, cEnc(0, 600, 1.8, -150, 40, 60, -170)]])); fill('#000');
  drawJuntaAP(t, { items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); } });
  if (t > JUN.A + 14) { const k = insK(), g = seg(t, JUN.A + 14, JUN.A + 15.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,60,90,.95)'; ctx.beginPath(); ctx.ellipse(W / 2, H * (.3 + g * .5), 6 * k, 9 * k, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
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

