/* =====================================================================
   AGUA PASADA · ACTO II · EL ARCHIVO (medianoche) Y LA RONDA BAJO LA LLUVIA
   Lina y Ramiro en el archivo con la linterna: todos los expedientes llevan el sello de la gota, con fecha del día antes.
   La ronda: Beige, el Barón, Tarifa, Témpano (y en montaje Caudal, Botones y Dúplex) recibieron el mismo sobre mojado.
   El corcho con los siete sobres; «alguien de dentro»; un trueno y se va la luz. Camino del estanque.
   ===================================================================== */
const CASOS = [['LICENCIA PARA GRAZNAR', 'SÁBADO 7, 09:00'], ['SOLO SE NADA DOS VECES', 'LUNES 3, 11:30'], ['DESDE REJILLA CON AMOR', 'JUEVES 12, 18:00'], ['EL PATO DE ORO', 'DOMINGO 3, 03:00']];
function sceneActo2(t) { T_ = t; SOL.on = 1;
  /* el archivo */
  if (t < AC2.RONDA[0]) {
    const si = AC2.SELLOS.findIndex(([a, b]) => t >= a && t < b); if (si === 3) { const [a, b] = AC2.SELLOS[si]; insFactura(t, clamp((t - a) / .3) * (1 - seg(t, b - .2, b)), seg(t, a + 1, a + 1.4)); return; }
    if (si >= 0) { const [a, b] = AC2.SELLOS[si], [caso, fecha] = CASOS[si]; insSello(t, clamp((t - a) / .3) * (1 - seg(t, b - .2, b)), caso, fecha, si ? a + .3 : a + 3.4, si); return; }
    const walk = seg(t, 240, 252), lx = -50, lz = lerp(500, 1900, sm(walk)), rz = lz + 40, wide = cEnc(0, 1300, .9, -160, 60, 0, -170), near = cEnc(0, 1960, 2.4, -60, 40, 1420, -120), lina = cEnc(-40, 1940, 3.4, -50, 30, 1560, -100);
    camSet(plano(t, [[240, t2 => camKeys(t2, [[240, wide], [252, push(wide, 1.15)]])], [252, near], [255.6, lina], [266.4, near], [282, lina], [288.6, near]]));
    fill('#000');
    drawArchivo(t, { drawer: seg(t, 253, 255), dyn: [pxOcc('lina', lx, 0, lz), pxOcc('ramiro', 50, 0, rz)], items: put_ => { vecino(put_, t, 'lina', { wide: win(t, 256, 260) || win(t, 266.4, 270), ...(walk < 1 ? andar(t) : {}) }, lx, lz, { after: () => { if (t > 255) expedienteW(lx + 22, 44, lz - 4, [60, 90, 150], { k: .8, sello: true }); } });
      vecino(put_, t, 'ramiro', ramF(t, { ...(walk < 1 ? waddle(t) : {}) }), 50, rz, { flip: true }); },
      fx: () => { const A = toPx(PJ(lx + 18, -40, lz - 6)), B = t > 253 ? toPx(PJ(0, -150, AV.ZB - 80)) : toPx(PJ(lx + 60, -10, lz + 500)); linterna(A, B, 1, .9); } });
    postFx(t, { tone: [180, 196, 236], vig: .65 }); fadeTo('#000', 1 - seg(t, AC2.A, AC2.A + 1)); return; }
  SOL.on = 0;
  /* la ronda: Beige junto a su carrito tapado */
  if (t < 308) { camSet(plano(t, [[290, cEnc(-200, 700, 1.6, -80, 60, 200, -160)], [293.6, cEnc(-140, 690, 3.0, -80, 40, 360, -120)], [302, cEnc(-200, 700, 1.9, -80, 60, 250, -150)]]));
    plazaLluvia(t, { night: .85, lit: .9, rebosa: 1.1, items: put_ => { put_(CARRO_AP.z, () => { cartDraw(t, CARRO_AP.x, CARRO_AP.z, {}); lonaCarro(CARRO_AP.x, CARRO_AP.z, 1); });
      vecino(put_, t, 'beige', { party: true, wide: win(t, 293, 296), sad: t > 304 }, -120, 690, { flip: true, after: () => paraguasSobre(-120, 124, 688, [236, 92, 124]) });
      vecino(put_, t, 'ramiro', ramF(t), 40, 680, { flip: true, after: () => sobreW(10, 30, 676, { k: 1 }) }); vecino(put_, t, 'lina', {}, 160, 700, { flip: true, after: () => paraguas(186, 0, 698) }); } });
    postFx(t, { tone: [190, 200, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 290, 290.6)); return; }
  /* el Barón, en el paseo de la playa, de noche */
  if (t < 322) { camSet(plano(t, [[308, cEnc(200, 300, 2.2, -100, 50, -40, -150)], [315.6, cEnc(260, 300, 3.2, -110, 40, 60, -140)]]));
    drawPlaya(t, { ren: 1, sunset: .8, umbrellas: false, items: put_ => { baronV(put_, t, 200, 60, 300, { happy: !win(t, 315, 322), wide: win(t, 315, 322) }); vecino(put_, t, 'ramiro', ramF(t), 400, 300, { y: 40, flip: true, after: () => sobreW(370, 70, 296) }); } });
    tint('40,50,100', .55); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [190, 200, 236], vig: .6 }); return; }
  /* Tarifa (AGUA GRATIS) y Témpano (REFRESCOS) en sus puestos */
  if (t < 352) { const tar = t < 336, x = tar ? -1100 : 1100; camSet(cEnc(x + 60, 880, 2.4, -100, 50, 420, -150));
    plazaLluvia(t, { night: .85, lit: .9, rebosa: 1.1, items: put_ => { put_(930, () => puestoCalle(x, 930, tar ? 'AGUA GRATIS · DON TARIFA' : 'REFRESCOS TÉMPANO · A 4 °C', tar ? [90, 110, 150] : [120, 190, 230]));
      vecino(put_, t, tar ? 'tarifa' : 'tempano', tar ? { smirk: true } : { sad: true }, x + 80, 890, { flip: true }); vecino(put_, t, 'ramiro', ramF(t), x - 100, 860, { after: () => sobreW(x - 70, 30, 856) }); } });
    postFx(t, { tone: [190, 200, 236], vig: .6 }); return; }
  /* montaje: Caudal, Botones y Dúplex enseñan su sobre (cada uno sobre fondo de lluvia) */
  if (t < AC2.CORCHO[0]) { const i = Math.min(2, Math.floor((t - 352) / 4.7)), id = ['caudal', 'botones', 'duplex'][i], k = insK(); fill('#0c1018');
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, H * .7); g.addColorStop(0, 'rgba(60,80,120,.6)'); g.addColorStop(1, 'rgba(10,14,22,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const c = elencoCanvas(id, { happy: false, talk: epHabla(id, t) }), cell = Math.round(H * .5 / c.height); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, W * .36 - c.width * cell / 2, H * .9 - c.height * cell, c.width * cell, c.height * cell); POS[id] = H * .6;
    ctx.translate(W * .66, H * .5); ctx.rotate(-.08 + Math.sin(t) * .02); const sc = 9 * k; ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-13 * sc, -8 * sc, 26 * sc, 16 * sc); ctx.strokeStyle = 'rgba(120,100,80,.6)'; ctx.lineWidth = sc * .4; ctx.beginPath(); ctx.moveTo(-13 * sc, -8 * sc); ctx.lineTo(0, 2 * sc); ctx.lineTo(13 * sc, -8 * sc); ctx.stroke(); lacreGota(ctx, 0, 2 * sc, 3.4 * sc); ctx.restore(); T0();
    rainScreen(t, .8, '150,170,210'); fadeTo('#000', 1 - clamp((t - 352 - i * 4.7) / .25)); return; }
  /* el corcho con los siete sobres; trueno; se va la luz */
  if (t < AC2.APAGON) { insCorcho(t, clamp((t - AC2.CORCHO[0]) / .5), Math.min(7, 1 + Math.floor((t - AC2.CORCHO[0]) / 1.4))); const fl = relampago(t, [387.8]); flashRelampago(fl, '255,255,255'); return; }
  if (t < 391) { fill('#000'); return; }
  /* camino del estanque, bajo la lluvia, con los sobres */
  camSet(camKeys(t, [[391, cEnc(-60, 900, 2.2, -60, 60, 400, -140)], [AC2.END, cEnc(0, 1150, 2.4, -60, 60, 640, -140)]]));
  drawReserva(t, { ren: 1, dusk: .9, items: put_ => { const u = seg(t, 392, 414); vecino(put_, t, 'ramiro', ramF(t, u < 1 ? waddle(t) : {}), lerp(-140, 20, u), lerp(700, 1250, u), { after: () => sobreW(lerp(-140, 20, u) + 20, 30, lerp(700, 1250, u) - 4, { k: .8 }) }); vecino(put_, t, 'lina', { ...(u < 1 ? andar(t) : {}) }, lerp(-280, -120, u), lerp(660, 1200, u), { after: () => paraguas(lerp(-280, -120, u) + 26, 0, lerp(660, 1200, u) - 2) }); } });
  tint('30,40,90', .6); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .65 }); fadeTo('#000', 1 - seg(t, 391, 392.5)); if (t > AC2.END - 1) fadeTo('#000', seg(t, AC2.END - 1, AC2.END));
}
