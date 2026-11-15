/* =====================================================================
   DE MOLDE · EL PRÓLOGO (Villapliego, lunes 16 por la mañana) Y LOS TÍTULOS
   Cícero abre su imprenta, saluda a sus letras y recibe la videollamada: un viaje a Almagre, «sol y playa». Coge el autobús de
   la línea 12 con la toalla al hombro. En cuanto el autobús arranca, el camión gris de Sinergia se lleva su prensa: VENDIDO.
   ===================================================================== */
const PRO_MO = { BUS: { x: 980, z: 980 }, CAM: { x: 700, z: 920 } };
function scenePrologoMO(t) { T_TP = t; SOL.on = 0; const S = QPRO;
  /* Cícero: sale por la puerta, se queda en la acera; va a la parada y sube */
  const sale = seg(t, S.abre - 1.4, S.abre + .6), alBus = seg(t, S.bus + 2.8, S.hasta - .2), sube = seg(t, S.hasta + 2.0, S.hasta + 3.0);
  const cx = lerp(lerp(-20, 60, sale), PRO_MO.BUS.x - 470, alBus), cz = lerp(lerp(1440, 1250, sale), PRO_MO.BUS.z + 90, alBus), andaC = (sale > 0 && sale < 1) || (alBus > 0 && alBus < 1);
  /* el autobús llega de la derecha, para, abre y se va por la izquierda */
  const llega = seg(t, S.cuelgan + .6, S.bus + 2.4), va = seg(t, S.arranca, S.arranca + 3.6), bx = lerp(lerp(3600, PRO_MO.BUS.x, 1 - Math.pow(1 - llega, 3)), -3600, va * va), door = seg(t, S.bus + 2.4, S.bus + 3.0) * (1 - seg(t, S.hasta + 3.0, S.hasta + 3.6));
  /* el camión de Sinergia y los dos becarios con la prensa tapada */
  const cam = seg(t, S.camion - 1.0, S.camion + 1.6), kx = lerp(3600, PRO_MO.CAM.x, 1 - Math.pow(1 - cam, 3)), carga = seg(t, S.camion + 1.4, S.vendido - .6);
  const wide = cEnc(300, 1250, 1.05, -130, 70, 250, -140), puerta = cuTP('cicero', 40, 1260, .72, { d: 420 }), cu = cuTP('cicero', 60, 1250, 1.0, { d: 330 }), parada = cEnc(520, 1100, 1.5, -110, 60, 450, -130),
    camC = cEnc(500, 1150, 1.25, -130, 60, 300, -140), vend = cEnc(0, 1500, 1.9, -150, 10, 900, -150);
  const tel = win(t, S.llamada - .4, S.cuelgan + .6) && !win(t, S.imprenta - .1, S.imprenta + 1.6) && !win(t, S.headline - 1.6, S.headline - .2);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.abre + 1, wide]])], [S.buenos, puerta], [S.suena, cu], [S.cuelgan + .6, wide], [S.bus + 3.0, parada], [S.hasta + 3.4, wide], [S.camion + 1.6, camC], [S.vendido, vend]]));
  fill('#000');
  drawCalleMO(t, { lugar: 'villa', items: put_ => {
    if (!(sube >= 1)) vecTP(put_, t, 'cicero', { toalla: true, happy: win(t, S.buenos, S.suena) || t > S.hasta - .2, wide: win(t, S.suena, S.llamada) || win(t, S.imprenta, S.imprenta + 1.6), mano: win(t, S.suena, S.cuelgan) ? 'movil' : null, ...(andaC ? andarTP(t) : {}) }, cx, cz, { flip: alBus > 0 && alBus < 1 ? false : cx > 300, a: 1 - sube });
    put_(PRO_MO.BUS.z, () => busLineaMO(t, bx, PRO_MO.BUS.z, { dir: -1, door, v: (llega > 0 && llega < 1) || va > 0 ? 600 : 0, inside: .2 }));
    if (cam > 0) put_(PRO_MO.CAM.z, () => camionMO(t, kx, PRO_MO.CAM.z, { v: cam < 1 ? 600 : 0, puerta: seg(t, S.camion + 1.2, S.camion + 1.8) }));
    if (carga > 0 && carga < 1) { const u = carga, px = lerp(0, PRO_MO.CAM.x + 300, u), pz = lerp(1300, PRO_MO.CAM.z + 40, u);
      put_(pz + 1, () => box3({ x0: px - 90, x1: px + 90, y0: -170, y1: -60, z0: pz - 50, z1: pz + 50 }, { front: [110, 112, 120], top: [140, 142, 150], left: [90, 92, 100], right: [90, 92, 100] }));
      for (const [dx, i] of [[-140, 0], [140, 1]]) vecTP(put_, t, 'becario', { ...andarTP(t + i * .15), talk: hablaTP('becario', t) && i === 0 }, px + dx, pz, { flip: true }); }
    if (t > S.vendido - .6) for (const [dx, i] of [[-120, 0], [80, 1]]) vecTP(put_, t, 'becario', { talk: hablaTP('becario', t) && i === 0 }, PRO_MO.CAM.x + 360 + dx, PRO_MO.CAM.z + 60, { flip: true });
    /* el cartel de VENDIDO en el escaparate */
    if (t > S.vendido) put_(CM.ZF - 6, () => { const u = clamp((t - S.vendido) / .25), a = PJ(-150, -230, CM.ZF - 6), b = PJ(150, -120, CM.ZF - 6); ctx.save(); const cx_ = (a[0] + b[0]) / 2, cy_ = (a[1] + b[1]) / 2; ctx.translate(cx_, cy_); ctx.rotate(-.08); ctx.scale(lerp(1.4, 1, u), lerp(1.4, 1, u));
      ctx.fillStyle = 'rgb(246,236,210)'; ctx.fillRect(a[0] - cx_, a[1] - cy_, b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(200,40,36)'; ctx.font = `${(b[1] - a[1]) * .62}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('VENDIDO', 0, 4); ctx.restore(); });
  } });
  postFx(t, { tone: [255, 226, 190], vig: .55 });
  /* la videollamada a pantalla completa */
  if (tel) { fadeTo('#1a1612', .55); telefonoMO(t, 1, { hora: '8:02' }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + 1.2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- los títulos: el componedor se llena con DE MOLDE (al revés) y luego se imprime al derecho ---------- */
function sceneTitulosMO(t) { T_TP = t; const S = QTTL, a = t - S.A, k = insK();
  const n = Math.min(8, Math.floor(a / .42) + 1), cae = ((a / .42) % 1) * 2, pr = seg(t, S.A + 5.2, S.A + 6.2);
  componedorMO(t, 1, 'DE MOLDE', { n, cae: n < 8 ? cae : 1, print: 0, tw: 110, y: lerp(.5, .3, sm(pr)), ink: a > 4.4 });
  /* el golpe de la prensa: un pliego que sale con el título bien grande */
  if (pr > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const u = sm(pr), w = W * .66, h = H * .34, x = W / 2 - w / 2, y = H * .58 - h / 2 + (1 - u) * H * .5; ctx.globalAlpha = u; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x + 12 * k, y + 16 * k, w, h); ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgb(24,22,26)'; ctx.font = `700 ${h * .5}px "Playfair Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('De molde', W / 2, y + h * .46);
    ctx.font = `${h * .1}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(110,100,90)'; ctx.fillText('una historia de Almagre, compuesta a mano', W / 2, y + h * .82); ctx.restore(); T0(); }
  titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .08, 34 * k, '#3a3028', { a: clamp(a / .6) * (1 - clamp((a - 3.6) / .5)), spacing: 6 * k });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
