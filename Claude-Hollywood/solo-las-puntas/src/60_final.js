/* =====================================================================
   SOLO LAS PUNTAS · EL EPÍLOGO (la calle Araucanía al atardecer, la cordillera rosa; Don Nack y su nube de pelo) Y EL CARTEL FINAL
   ===================================================================== */
const NKE = { A: 207.0, BIEN: 208.2, JUSTO: 212.4, NACK: 214.2, CUT: [215.6, 219.8], SECA: 216.4, SHADES: 220.6, BUS: [220.4, 223.0], SUBE: [223.4, 224.2], GO: [224.6, 228.0], WALK: [223.4, 224.2], FAROL: 222.4, END: 228.0 };
const NKF = { A: 228.0, END: 240.0 };
function sceneEpilogoN(t) {
  if (win(t, ...NKE.CUT)) {
    /* dentro: Don Nack amarrado a su silla, con la nube de pelo; los Rulos (vendados) lo peinan con peines diminutos */
    const C = NPL.CHAIR; camSet(cEnc(C.x + 20, C.z, 2.9, -110, 70, 0, -140));
    drawPelu(t, { luz: 'tarde', screen: (g, w, h, tt) => npMapa(g, 0, 0, w, h, tt, { prog: 0, style: 'nack', km: true }),
      items: put_ => {
        put_(C.z, () => npSilla(t, C.x, C.z, { strap: 1, after: () => { pxDraw('nack', { frizz: 2, blink: blinkAt(t, 5), talk: npHabla('nack', t), angry: !npHabla('nack', t) }, C.x, 40, C.z - 4); posMark('nack', C.x, 40, C.z, 110); npCapa(t, C.x, 106, C.z - 6, { w: 56, h: 50 }); } }));
        for (let i = 0; i < 2; i++) { const side = i ? 1 : -1, x = C.x + side * 62, y = 120 + Math.sin(t * 3 + i) * 6, z = C.z - 12;
          put_(z, () => { pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(t, 7 + i), happy: true }, x, y, z, { flip: i === 1 });
            const s = PS(z), p = PJ(x - side * 26, -(y + 40 + Math.sin(t * 9 + i) * 10), z - 1); ctx.fillStyle = 'rgb(40,36,44)'; ctx.fillRect(p[0] - 10 * s, p[1], 20 * s, 4 * s); for (let k = 0; k < 7; k++) ctx.fillRect(p[0] - 10 * s + k * 3 * s, p[1] + 4 * s, 1.2 * s, 6 * s); }); }
      } });
    postFx(t, { tone: [255, 226, 210], vig: .55 }); return;
  }
  const sube = seg(t, ...NKE.SUBE), R = { x: CALLE.PARADERO + 120, z: 900 }, mx = microX(t, NKE.BUS, NKE.GO);
  camSet(t < NKE.JUSTO - .4 ? camKeys(t, [[NKE.A, cEnc(-200, 1000, .7, -230, 30, 0, -180)], [NKE.JUSTO - .4, cEnc(-380, 880, 1.6, -150, 60, 0, -150)]]) : t < NKE.BUS[0] + 1 ? cEnc(CALLE.PARADERO + 120, 880, 3.6, -30, 60, 0, -60) : camKeys(t, [[NKE.BUS[0] + 1, cEnc(-450, 1000, .85, -200, 50, 0, -180)], [NKE.END, cEnc(300, 1000, .65, -250, 20, 0, -200)]]));
  drawCalleCN(t, { luz: 'tarde', farol: t > NKE.FAROL ? 1 : 0,
    items: put_ => { tortugaYPerros(put_, t, NKX.END, { pompon: t >= 219.8 }); if (t > NKE.A && !win(t, ...NKE.CUT)) cachupinJunto(put_, t, R, { dx: 60, dz: 12, a: 1 - sm(seg(t, NKE.SUBE[1] - .3, NKE.SUBE[1])), pompon: t >= 219.8 }); if (mx > -3300 && mx < 4000) put_(640, () => npMicro(t, mx, 640, { mov: t < NKE.BUS[1] || t > NKE.GO[0] ? 1 : 0, door: win(t, NKE.BUS[1] + .2, NKE.GO[0]) ? 1 : 0 }));
      if (sube < 1) actor(put_, 'ramiro', { ...RAM, shades: t > NKE.SHADES, blink: blinkAt(t, 1), quack: npHabla('ramiro', t), ...(sube > 0 ? waddle(t) : {}) }, R.x, 0, R.z, { a: 1 - sm(seg(t, NKE.SUBE[1] - .3, NKE.SUBE[1])) }); } });
  npGaviotas(t, 4, { col: 'rgba(60,40,50,.8)' });
  postFx(t, { tone: [255, 226, 200], vig: .55 });
  fadeTo('#000', 1 - seg(t, NKE.A, NKE.A + .8)); if (t > NKE.END - 1.6) fadeTo('#000', seg(t, NKE.END - 1.6, NKE.END));
}
function cartelFinN(t) {
  const k = insK(), u = t - NKF.A, out = 1 - sm(clamp((t - (NKF.END - 2.2)) / 2)); fill('#140f18');
  const a1 = sm(clamp((u - .3) / 1)), a2 = sm(clamp((u - 1.6) / 1)), a3 = sm(clamp((u - 3.2) / 1)), a4 = sm(clamp((u - 5) / 1));
  titleText('SOLO LAS PUNTAS', W / 2, H * .2, 110 * k, '#ff8cb4', { a: a1 * out, spacing: 10 * k });
  titleText('Ramiro Lagos volverá', W / 2, H * .33, 50 * k, '#f6ead6', { a: a2 * out, font: '"Caveat", cursive', weight: 600 });
  const c = Math.max(2, Math.round(H / 200)); [['rulo', {}], ['ramiro', { ...RAM, shades: true }], ['perro0', { sit: true }], ['nack', { frizz: 2, happy: true }], ['rulo', { tint: 'azul' }]].forEach(([id, f], i) => blitPx(elencoCanvas(id, f), W * (.34 + i * .08), H * .64, c * (id === 'nack' ? .55 : id === 'perro0' ? .75 : 1), { a: a3 * out }));
  titleText('Episodio especial, fuera de serie. Para un amigo de la serie: ¡gracias por tanto!', W / 2, H * .7, 34 * k, '#ffd0a0', { a: a4 * out, font: '"Caveat", cursive', weight: 600 });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a4 * out * .85;
  ['Ramiro Lagos · Don Nack · los Rulos · Rosa Mijares · la Tetera', 'Cachupín · la Tortuga del barrio · los diez quiltros · Lola', 'Almagre Studios'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.78 + i * .045), p, ['#f3e4d4', '#f3e4d4', '#ff8cb4'][i]));
  ctx.restore(); T0();
}
