/* =====================================================================
   CAPITÁN NIEBLA · ACTO I · ALMAGRE EN BLANCO (Plaza Mayor, 8:00): la niebla, Lola en la radio, Fermín y el farol, la campana que
   no suena, el silbato de Tito, la cajita de Pipa, la campanilla del farolero y «¡A A.L.M.A.!»
   ===================================================================== */
const NIEBLA_DIA_CN = '226,230,234';
/* la niebla de día alrededor de alguien que está en zS: un velo suave delante y el resto detrás (el cielo, tapado) */
function nieblaDiaCN(put_, t, zS, k = 1, o = {}) { nieblaCapasCN(put_, t, { k, col: o.col || NIEBLA_DIA_CN, alto: o.alto ?? 2600, z: [Math.max(CAM.z + 200, zS - 260), zS + 300, zS + 700, zS + 1400, 4400, 8000, 30000], capa: (z, i) => i === 0 ? (o.delante ?? .5) : 1 }); }
const BLA_T = { LOLA: 58.6, FER: [63.6, 72.0], CHOCA: 68.0, PROS: 72.0, CUERDA: [76.4, 79.4], NINOS: [86.0, 99.0], ULT: 99.6, ANS: [104.0, 112.0], ALMA: 113.0, SALEN: [117.0, 124.0] };
DLG.push(
  { t: BLA_T.LOLA, who: 'lola', mood: 'prisa', txt: '¡Buenos días, Almagre!', face: { happy: true }, hold: .1 },
  { t: 61.2, who: 'lola', txt: 'Son las ocho y... no se ve nada.', face: {}, hold: .3 },
  { t: 68.3, who: 'fermin', mood: 'miedo', txt: '¡Ay!', face: { wide: true, mouthO: true }, hold: .1 },
  { t: 69.6, who: 'fermin', mood: 'miedo', txt: '¡Perdón, señor!', face: { worry: true, sweat: true }, hold: .2 },
  { t: 72.4, who: 'prospero', txt: 'Las ocho en punto.', face: {}, hold: .2 },
  { t: 74.6, who: 'prospero', txt: 'Severino: la campana.', face: { happy: true }, hold: .2 },
  { t: 79.8, who: 'prospero', txt: '...¿Y la campana?', face: { wide: true }, hold: .2 },
  { t: 82.2, who: 'severino', mood: 'lento', txt: 'Doy fe de que no ha sonado.', face: { card: true }, hold: .2 },
  { t: 85.0, who: 'prospero', mood: 'prisa', txt: '¡Se han llevado la campana del reloj!', face: { wide: true, mouthO: true }, hold: .2 },
  { t: 88.6, who: 'tito', mood: 'prisa', txt: '¡Alcalde! ¡Mi silbato tampoco está!', face: { wide: true }, hold: .1 },
  { t: 92.0, who: 'pipa', mood: 'prisa', txt: '¡Ni mi cajita de música!', face: { wide: true }, hold: .2 },
  { t: 95.2, who: 'severino', mood: 'lento', txt: 'Doy fe de que esto no es normal.', face: { card: true }, hold: .3 },
  { t: BLA_T.ULT, who: 'lola', mood: 'prisa', txt: 'Última hora:', face: {}, hold: .1 },
  { t: 101.2, who: 'lola', txt: 'esta noche han desaparecido una campana, un silbato, una cajita de música...', face: {}, hold: .1 },
  { t: 106.8, who: 'lola', txt: '...y la campanilla del farolero.', face: {}, hold: .3 },
  { t: 109.6, who: 'anselmo', mood: 'bajito', txt: 'Había ojos. En la niebla.', face: {}, hold: .2 },
  { t: BLA_T.ALMA, who: 'prospero', mood: 'prisa', txt: '¡Esto es un caso para...!', face: { happy: true }, hold: .1 },
  { t: 115.4, who: 'pipa', mood: 'prisa', txt: '¡A.L.M.A.!', face: { happy: true }, hold: .3 });
LABELS.push({ t0: BLA.A + .6, t1: BLA.A + 4.6, big: '8:00', small: 'PLAZA MAYOR', col: '#f4f6f8' });
/* la cuerda de la campana, que baja de la torre del reloj a la puerta del Ayuntamiento (tira = 0…1) */
function cuerdaCN(t, tira = 0) { const x0 = 330, z = 1792, sw = Math.sin(t * 1.4) * 6 + tira * 30; lineaCN([190, -1380, z], [x0 + sw * .5, -800, z], 3, 'rgb(170,140,96)'); lineaCN([x0 + sw * .5, -800, z], [x0 + sw, -260 + tira * 60, z], 3, 'rgb(170,140,96)');
  const p = PJ(x0 + sw, -250 + tira * 60, z), s = PS(z); ctx.fillStyle = 'rgb(196,60,50)'; ctx.fillRect(p[0] - 4 * s, p[1] - 6 * s, 8 * s, 18 * s); }
const PROS_CN = { x: 400, z: 1580 }, SEV_CN = { x: 560, z: 1590 }, FER_CN = [[63.6, 700], [68.0, -930], [72, -930]];
function sceneBlanco(t) { T_TP = t; T_CN = t; SOL.on = 0;
  const wide = frh(0, 1500, .5, -400, 40, -360, -400), fer = frh(-1000, 600, 1.9, -60, 40, -110, 180), pros = cEnc(480, 1580, 1.25, -100, 70, 1150, -150),
    torre = frh(0, 1790, .55, -1100, 10, -300, 700), cuP = cuTP('prospero', PROS_CN.x, PROS_CN.z, .9, { d: 190 }), cuS = cuTP('severino', SEV_CN.x, SEV_CN.z, .9, { d: 190 }), ninos = cEnc(140, 1520, 1.25, -90, 70, 1260, -130), ans = cuTP('anselmo', 650, 1250, .9);
  camSet(planoTP(t, [[BLA.A, t2 => camKeys(t2, [[BLA.A, push(wide, .92)], [63.4, wide]])], [63.4, t2 => camKeys(t2, [[63.4, push(fer, .8)], [68, fer]])], [72.0, pros], [76.0, torre], [79.6, cuP], [82.0, cuS], [84.8, cuP],
    [BLA_T.NINOS[0], ninos], [95.0, cuS], [BLA_T.ULT, t2 => camKeys(t2, [[BLA_T.ULT, push(wide, 1.15)], [104, push(wide, 1.25)]])], [104.0, ans], [112.8, ninos], [BLA_T.SALEN[0], t2 => camKeys(t2, [[BLA_T.SALEN[0], ninos], [BLA.END, push(wide, 1.1)]])]]));
  fill('#dfe3e7');
  const ferX = lerpK(FER_CN, t), choca = win(t, BLA_T.CHOCA, BLA_T.CHOCA + 3.6), tira = win(t, ...BLA_T.CUERDA) ? Math.abs(Math.sin((t - BLA_T.CUERDA[0]) * 3.2)) : 0,
    nu = seg(t, BLA_T.NINOS[0], BLA_T.NINOS[0] + 2.2), sale = seg(t, ...BLA_T.SALEN);
  plazaSinHorizonteTP(t, { ren: 1, hour: 8, lit: 0, night: 0, items: put_ => {
    put_(1793, () => cuerdaCN(t, tira));
    /* el Pato de Oro, entre la niebla */ put_(1300, () => patoDeOroTP(t, -520, 1300, { lit: 0, shine: .2 }));
    /* Fermín, perdido en la niebla: camina, choca con el farol y le pide perdón */
    if (t < 76) vecTP(put_, t, 'fermin', { ...(t < BLA_T.CHOCA ? andarTP(t) : {}), wide: choca, mouthO: win(t, BLA_T.CHOCA, BLA_T.CHOCA + 1), worry: t > 69, sweat: t > 69 }, ferX + (choca ? trem(t, 1.5) : 0), 600, { flip: true });
    /* Próspero y Severino en la puerta */ const pf = { wide: t > 79.6 && t < 88, mouthO: win(t, 85, 86.6), happy: win(t, 74.4, 76.4) };
    vecTP(put_, t, 'prospero', pf, PROS_CN.x - sale * 900, PROS_CN.z, { flip: tira > 0 || sale > 0 }); vecTP(put_, t, 'severino', { card: win(t, 82, 85) || win(t, 95, 99) }, SEV_CN.x - sale * 900, SEV_CN.z, { flip: true });
    /* Tito y Pipa llegan corriendo por la derecha */ if (t > BLA_T.NINOS[0]) { const kx = lerp(1300, 0, sm(nu)) - sale * 900, anda = nu < 1 || sale > 0;
      vecTP(put_, t, 'tito', { ...(anda ? andarTP(t, .18) : {}), wide: win(t, 88, 91), happy: t > 115 }, kx + 230, 1500, { flip: true }); vecTP(put_, t, 'pipa', { ...(anda ? andarTP(t, .16) : {}), wide: win(t, 91.8, 94.6), happy: t > 115 }, kx + 380, 1480, { flip: true }); }
    /* Anselmo, con la pértiga y sin campanilla */ if (t > BLA_T.ANS[0] - 1) { const ax = 650 - sale * 1500; vecTP(put_, t, 'anselmo', { blink: win(t, 108, 108.2), ...(sale > 0 ? andarTP(t) : {}) }, ax, 1250, { flip: true, after: () => pertigaCN(t, ax - 40, 0, 1250, -.35, { flame: 0, bell: false }) }); }
    nieblaDiaCN(put_, t, CAM.z < 500 ? 900 : 1500, 1, { delante: CAM.z > 600 ? .2 : .55 }); }, fx: () => {} });
  nieblaPantallaCN(t, .22, NIEBLA_DIA_CN); postFx(t, { tone: [246, 248, 250], vig: .4 });
  fadeTo('#000', 1 - seg(t, BLA.A, BLA.A + .8)); if (t > BLA.END - .6) fadeTo('#000', seg(t, BLA.END - .6, BLA.END));
}
