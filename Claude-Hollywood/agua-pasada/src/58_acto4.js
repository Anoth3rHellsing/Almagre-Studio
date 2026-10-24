/* =====================================================================
   AGUA PASADA · ACTO IV · A.L.M.A.
   Beige con su carrito tapado: «En la playa aprendí que el orden sirve para algo más». «Necesito ayuda». Silbido.
   Llegan, uno a uno, bajo la lluvia: el Barón, Témpano, Tarifa, Dúplex, Botones y Caudal («Tengo un almacén»).
   El almacén de ladrillo: se abren las puertas y el neón chisporrotea hasta encenderse. Dentro, las lámparas una a una,
   el acta a máquina y el sello de Severino. De madrugada, el plan en el corcho con hilo rojo. Llega el pueblo.
   ===================================================================== */
/* la fila de antiguos villanos que llegan a la plaza: [id, x, z, t de llegada, desde x] */
const LLEGAN = [['secamanos', 120, 700, 661.0, 900], ['tempano', 260, 760, 666.4, 1200], ['tarifa', 400, 720, 671.8, 1400], ['duplex', -620, 780, 677.2, -1500], ['botones', -760, 720, 682.6, -1700], ['caudal', -480, 640, 688.0, -1500]];
function llegada(put_, t, id, x, z, t0, x0, f = {}) { const u = seg(t, t0 - 1.6, t0); if (t < t0 - 1.6) return; const xx = lerp(x0, x, sm(u)), flip = x0 > x;
  if (id === 'secamanos') { baronV(put_, t, xx, 50, z, { happy: true, ...f }, { flip }); return; }
  vecino(put_, t, id, { ...(u < 1 ? andar(t, .26) : {}), ...f }, xx, z, { flip }); }
function sceneActo4(t) { T_ = t; SOL.on = 0; const B = PZ.BENCHES[0], bx = B[0], bz = B[1];
  /* la plaza: Beige y los que llegan */
  if (t < AC4.FUERA[0]) { const two = cEnc(bx + 60, bz, 2.4, -60, 40, 360, -120), beige = cEnc(-140, 700, 2.8, -80, 40, 360, -120), wide = cEnc(-160, 760, 1.0, -80, 80, 0, -170), arr = i => cEnc(LLEGAN[i][1], LLEGAN[i][2], 2.6, -60, 40, LLEGAN[i][2] - 380, -120);
    camSet(plano(t, [[640, wide], [643.4, beige], [652.6, two], [658.4, wide], ...LLEGAN.map((L, i) => [L[3] - .6, arr(i)]), [690.0, arr(5)], [697.0, wide]]));
    plazaLluvia(t, { night: .95, lit: .85, rebosa: 1.3, items: put_ => {
      vecino(put_, t, 'ramiro', { feet: true, sad: t < 656, blink: blinkAt(t, 1), wet: true }, bx + 20, bz - 10, { y: 44 }); vecino(put_, t, 'lina', {}, bx + 90, bz - 20, { flip: true, after: () => paraguasSobre(bx + 60, 110, bz - 24, [246, 120, 170]) });
      const bu = seg(t, 640, 643); put_(CARRO_AP.z, () => { cartDraw(t, lerp(CARRO_AP.x - 400, CARRO_AP.x, bu), CARRO_AP.z, {}); lonaCarro(lerp(CARRO_AP.x - 400, CARRO_AP.x, bu), CARRO_AP.z, 1); });
      vecino(put_, t, 'beige', { party: true, happy: t > 656, point: win(t, 658.2, 660.2), ...(bu < 1 ? andar(t) : {}) }, lerp(-540, -140, bu), 700, { after: () => paraguasSobre(lerp(-540, -140, bu), 124, 698, [236, 92, 124]) });
      for (const [id, x, z, t0, x0] of LLEGAN) llegada(put_, t, id, x, z, t0, x0, id === 'caudal' ? { happy: true, spin: Math.floor(t * 2) } : id === 'botones' ? { happy: true, disp: '--' } : { happy: true });
      if (t > 660) put_(780, () => paraguasSobre(400, 140, 716, [70, 80, 100], .9)); },
      fx: () => { if (win(t, 658.4, 660)) bigWord('¡FIIIU!', t, 658.4, 660, '#ffffff', { y: .3, size: 60 }); } });
    postFx(t, { tone: [180, 190, 230], vig: .65 }); return; }
  /* el almacén por fuera: las puertas y el neón */
  if (t < AC4.DENTRO[0]) { const nf = seg(t, ...AC4.NEON), flick = nf > 0 && nf < 1 ? .7 : 0;
    camSet(camKeys(t, [[700, cEnc(0, 1150, .55, -400, 100, -200, -180)], [722, cEnc(0, 1150, .75, -330, 90, 0, -170)]]));
    fill('#000'); drawAlmaFuera(t, { neon: t > AC4.NEON[0] ? 1 : 0, flick: nf < 1 ? flick : 0, lit: seg(t, 705, 707), items: put_ => { const ws = seg(t, 700, 706);
      const grupo = [['caudal', -40, {}], ['ramiro', 60, { feet: true }], ['lina', 150, {}], ['beige', -170, { party: true }], ['tempano', 260, {}], ['tarifa', -300, {}], ['duplex', 360, {}], ['botones', -420, { disp: '--' }]];
      grupo.forEach(([id, x, f], i) => { const z = lerp(400, 1000 - (i % 3) * 30, ws); vecino(put_, t, id, { ...f, ...(ws < 1 ? andar(t + i * .1) : {}) }, x, z, {}); }); baronV(put_, t, 480, 60, lerp(420, 980, ws), {}); } });
    lluvia3D(t, lluviaK(t)); postFx(t, { tone: [200, 190, 220], vig: .6 }); fadeTo('#000', 1 - seg(t, 700, 701)); return; }
  /* dentro: las lámparas una a una, el acta y el sello */
  if (t < AC4.PLAN[0]) {
    if (win(t, ...AC4.ACTA)) { insActa(t, clamp((t - AC4.ACTA[0]) / .3), seg(t, AC4.ACTA[0] + .4, 742.6), t > AC4.SELLO ? (t - AC4.SELLO) : 0); return; }
    const LA = AL.LAMPS.map((_, i) => seg(t, 724 + i * 1.6, 724.4 + i * 1.6) * (1 - (hsh(Math.floor(t * 10), i) < .08 && t < 734 ? .6 : 0)));
    camSet(camKeys(t, [[722, cEnc(-100, 800, .85, -140, 80, 100, -160)], [734, cEnc(-60, 760, 1.1, -120, 70, 200, -150)]]));
    fill('#000'); drawAlma(t, { mode: 'noche', lamps: LA, board: 0, hour: 11.1, names: ['', '', '', ''], items: put_ => {
      vecino(put_, t, 'beige', { party: true, happy: true }, -440, 600, { flip: true }); vecino(put_, t, 'caudal', { happy: true, spin: Math.floor(t * 3) }, 120, 420, {}); vecino(put_, t, 'tempano', {}, 260, 760, { flip: true }); vecino(put_, t, 'tarifa', { smirk: true }, -620, 420, {});
      vecino(put_, t, 'duplex', {}, 580, 420, { flip: true }); vecino(put_, t, 'botones', { disp: '--', happy: true }, 640, 980, { flip: true }); baronV(put_, t, -200, 60, 900, {}); vecino(put_, t, 'lina', { happy: true }, 0, 360, {}); vecino(put_, t, 'ramiro', { feet: true, wet: true }, 90, 340, { flip: true }); vecino(put_, t, 'tetera', {}, AL.LAB.x, AL.LAB.z + 10, { y: 82 }); } });
    postFx(t, { tone: [220, 200, 180], vig: .6 }); fadeTo('#000', 1 - seg(t, 722, 722.6)); if (t > AC4.ACTA[1] && t < AC4.ACTA[1] + .4) fadeTo('#000', 1 - seg(t, AC4.ACTA[1], AC4.ACTA[1] + .4)); return; }
  /* de madrugada: el plan en el corcho; luego llega el pueblo */
  const board = cEnc(0, AL.ZB, 2.1, -220, 30, 700, -210), grp = cEnc(-60, 800, 1.3, -110, 60, 250, -150), beigeC = cEnc(-170, 960, 2.8, -90, 40, 640, -130), door = cEnc(0, 400, 1.5, -80, 60, 0, -150), ram = cEnc(80, 400, 3.0, -40, 40, 270, -100);
  camSet(plano(t, [[746, grp], [749.4, board], [771, beigeC], [780.8, grp], [790, door], [803.4, ram], [810, grp]]));
  fill('#000'); const pz = seg(t, 790, 798);
  drawAlma(t, { mode: 'madrugada', lamps: .8, board: seg(t, 750, 772), names: ['LINA', 'R. LAGOS', 'BEIGE', 'TÉMPANO'], hour: 11.35, items: put_ => {
    vecino(put_, t, 'beige', { party: true, point: win(t, 750, 778), happy: t > 774 }, -170, 960, {}); vecino(put_, t, 'caudal', { happy: true }, 160, 900, { flip: true }); vecino(put_, t, 'tempano', {}, 300, 860, { flip: true }); vecino(put_, t, 'tarifa', { smirk: true }, -380, 880, {});
    vecino(put_, t, 'duplex', {}, 440, 960, { flip: true }); vecino(put_, t, 'botones', { disp: '--' }, -500, 980, {}); baronV(put_, t, 560, 60, 820, {}, { flip: true }); vecino(put_, t, 'lina', { happy: t > 795 }, -60, 600, {}); vecino(put_, t, 'tetera', {}, AL.LAB.x, AL.LAB.z + 10, { y: 82 });
    const coat = seg(t, 806, 809); vecino(put_, t, 'ramiro', { ...(t > 807.6 ? { spy: true } : {}), feet: true, blink: blinkAt(t, 1), quack: epHabla('ramiro', t) }, lerp(80, 120, coat), 400, { flip: true });
    if (pz > 0) [['pipa', -120, 520], ['tito', -20, 500], ['prospero', 230, 480], ['clemencia', 330, 510], ['teo', -260, 490], ['valeria', 430, 470], ['fermin', -380, 470], ['severino', 520, 500]].forEach(([id, x, z], i) => { const u = clamp(pz * 1.6 - i * .08); if (u <= 0) return; vecino(put_, t, id, { wet: true, happy: true, ...(u < 1 ? andar(t + i * .1) : {}) }, x, lerp(140, z, u), {}); }); } });
  postFx(t, { tone: [200, 210, 240], vig: .6 }); fadeTo('#000', 1 - seg(t, 746, 746.6)); if (t > AC4.END - 1) fadeTo('#000', seg(t, AC4.END - 1, AC4.END));
}
