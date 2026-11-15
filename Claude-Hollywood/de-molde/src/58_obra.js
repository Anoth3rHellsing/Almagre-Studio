/* =====================================================================
   DE MOLDE · DESDE CERO: TRES DÍAS PARA HACER UNA IMPRENTA A MANO
   Día 1: la Tetera trae la prensa de uvas del abuelo de Hortensia; el Barón funde las tuberías viejas de A.G.U.A. y salen tipos.
   Día 2: Beige ordena las cajas (caja alta, caja baja); Pipa aprende la regla con su nombre.
   Día 3: en la calle, la placa: CALLE DE MOLDE.
   ===================================================================== */
/* el crisol del plomo sobre su hornillo: brilla naranja mientras el Barón sopla */
function crisolMO(t, x, z, calor = 1) { const s = PS(z), p = PJ(x, -40, z); box3({ x0: x - 40, x1: x + 40, y0: -40, y1: 0, z0: z - 30, z1: z + 30 }, { front: [60, 56, 58], top: [80, 76, 78], left: [50, 48, 50], right: [50, 48, 50] });
  ctx.fillStyle = 'rgb(70,66,68)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 22 * s, 34 * s, 12 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] - 34 * s, p[1] - 22 * s, 68 * s, 22 * s);
  ctx.fillStyle = `rgb(${lerp(140, 255, calor)},${lerp(140, 170, calor)},${lerp(150, 60, calor)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 22 * s, 28 * s, 9 * s, 0, 0, TAU); ctx.fill();
  if (calor > .05) { LGT(p[0], p[1] - 20 * s, 220 * s, '255,140,60', .5 * calor); for (let i = 0; i < 5; i++) { const u = (t * .8 + i / 5) % 1, q = PJ(x + Math.sin(i * 3 + t) * 14, -60 - u * 90, z); ctx.fillStyle = `rgba(230,220,210,${.25 * (1 - u) * calor})`; ctx.beginPath(); ctx.arc(q[0], q[1], (6 + u * 14) * s, 0, TAU); ctx.fill(); } } }
/* las tuberías viejas de A.G.U.A. (plomo gris, con la gota estampada) apiladas junto al crisol */
function tuberiasMO(x, z, n = 4) { for (let i = 0; i < n; i++) { cil3([x - 80, -10 - i * 14, z + i * 6], [x + 80, -10 - i * 14, z + i * 6 + 10], 9, [120, 124, 132]); const p = PJ(x - 50, -10 - i * 14, z + i * 6), s = PS(z); ctx.fillStyle = 'rgb(80,140,200)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3.5 * s, 0, TAU); ctx.fill(); } }
function sceneObraMO(t) { T_TP = t; SOL.on = 0; const S = QOBR, d1 = t < S.dia2, d2 = t >= S.dia2 && t < S.dia3;
  if (t < S.dia3) {
    const traer = seg(t, S.obra - 1.0, S.prensa + .4), chib = d1 ? 0 : seg(t, S.dia2 + .4, S.caja + 1.0), calor = d1 ? clamp((t - S.plomo) / .8) : 0;
    const wide = cEnc(0, 900, .62, -170, 30, -300, -190), tet = cuIM('tetera', 260, 760, .7, { d: 520 }), cic = cuIM('cicero', -60, 700, .78, { d: 470 }), bar = cEnc(-120, 560, 1.4, -120, 60, 100, -150),
      chibC = cEnc(-330, 1150, 1.5, -170, 40, 880, -200), pip = cuIM('pipa', -160, 1080, .62, { d: 210 }), cicB = cuIM('cicero', -440, 1100, .55, { d: 230 });
    const comp = win(t, S.compone, S.reves + .2) || win(t, S.sello, S.derecho + 2.6);
    camSet(planoTP(t, [[S.A, wide], [S.prensa - .4, tet], [S.prensa + 2.6, cic], [S.plomo - .2, bar], [S.cuela + 1.4, wide], [S.dia2, wide], [S.beige - .2, chibC], [S.caja, cicB], [S.pipa, pip], [S.reves, pip], [S.regla, cicB], [S.derecho + 2.6, pip]]));
    fill('#000');
    drawImprentaMO(t, { luz: 'dia', obra: d1 ? 1 - seg(t, S.cuela, S.cuela + 1.4) * .6 : 0, prensa: 1, prensaX: lerp(900, 0, sm(traer)), chib, forma: 0, pliegos: 0, items: put_ => {
      if (d1) { vecIM(put_, t, 'tetera', { happy: true, ...(traer > 0 && traer < 1 ? andarTP(t) : {}) }, lerp(860, 520, sm(traer)), 760, { flip: true });
        vecIM(put_, t, 'cicero', { happy: t > S.prensa + 2.6, wide: win(t, S.obra, S.prensa) }, -60, 700, { flip: false });
        put_(560, () => { crisolMO(t, -160, 560, calor); tuberiasMO(-420, 520, Math.round(4 * (1 - seg(t, S.fuu, S.cuela + 1.2)))); });
        put_(600, () => baronIM(t, -10, 600, { talk: hablaTP('secamanos', t) }, { jet: win(t, S.fuu, S.fuu + 2.6) ? 1 : .35, rot: win(t, S.fuu, S.fuu + 2.6) ? -.5 : 0 }));
        /* los tipos recién fundidos, en su bandeja (salen al colar) */ if (t > S.cuela) put_(500, () => { const n = Math.floor(clamp((t - S.cuela) / 1.2) * 24); for (let i = 0; i < n; i++) { const p = PJ(-300 + (i % 8) * 10, -2, 470 + Math.floor(i / 8) * 10), s = PS(480); ctx.fillStyle = 'rgb(170,174,184)'; ctx.fillRect(p[0], p[1] - 3 * s, 6 * s, 3 * s); } }); }
      if (d2) { vecIM(put_, t, 'beige', { happy: true, talk: hablaTP('beige', t) }, -150, 1150, { flip: true }); vecIM(put_, t, 'cicero', { happy: true, mano: t > S.compone ? 'comp' : null }, -440, 1100, {}); vecIM(put_, t, 'pipa', { happy: !win(t, S.reves, S.regla), wide: win(t, S.reves, S.regla) }, -160, 1080, { flip: true }); }
    } });
    /* el componedor con el nombre de Pipa (al revés) y, con el sello, el papel donde sale al derecho */
    if (comp) componedorMO(t, pulsoTP(t, t < S.sello ? S.compone : S.sello, t < S.sello ? S.reves + .2 : S.derecho + 2.6, .3, .3), 'PIPA', { n: t < S.sello ? 1 + (t - S.compone) / .5 : 4, print: t > S.sello ? seg(t, S.sello + .4, S.sello + 1.0) : 0, tw: 120, ink: t > S.sello });
  } else { /* día 3: la Calle de Molde casi terminada; el nombre y la placa */
    const placa = seg(t, S.placa, S.placa + .6), wide = cEnc(0, 1250, 1.25, -110, 60, 300, -130), pros = cuTP('prospero', 300, 1180, .8, { d: 380 }), pip = cuTP('pipa', -120, 1150, 1.0, { d: 320 }), plC = cEnc(-600, 1497, 2.4, -330, 40, 1000, -320), cic = cuTP('cicero', -40, 1300, .8, { d: 420 });
    camSet(planoTP(t, [[S.dia3, wide], [S.nombre, pros], [S.molde, pip], [S.molde + 2.4, wide], [S.placa, plC], [S.placa + 1.8, cic]]));
    fill('#000');
    drawCalleMO(t, { lugar: 'molde', obra: .25, placa, items: put_ => {
      vecTP(put_, t, 'cicero', { happy: true }, -40, 1300, {}); vecTP(put_, t, 'prospero', { sash: true, happy: true }, 300, 1180, { flip: true });
      vecTP(put_, t, 'pipa', { happy: true, wide: win(t, S.molde, S.molde + 1.6) }, -120, 1150, { y: win(t, S.molde, S.molde + 1.2) ? Math.abs(Math.sin((t - S.molde) * 9)) * 20 : 0 });
      vecTP(put_, t, 'severino', { card: true }, 520, 1240, { flip: true });
      for (const [id, x, z] of [['tetera', -400, 1200], ['beige', -700, 1260], ['tito', 120, 1220], ['fermin', 800, 1150], ['clemencia', 650, 1300], ['anselmo', -950, 1280], ['hortensia', 980, 1280]]) { const f = { happy: true }; vecTP(put_, t, id, f, x, z, { flip: x > 0, after: id === 'fermin' ? () => cascoMO(id, f, x, 0, z, { flip: true }) : null }); }
      put_(1240, () => baronDraw(t, -1150, 100, 1240, { talk: false }, {}));
    } });
    if (placa > 0 && placa < 1) fadeTo('#fff', (1 - placa) * .25); }
  postFx(t, { tone: [255, 238, 214], vig: .45 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.dia2 - .3 && t < S.dia2 + .3) fadeTo('#000', 1 - Math.abs(t - S.dia2) / .3); if (t > S.dia3 - .3 && t < S.dia3 + .3) fadeTo('#000', 1 - Math.abs(t - S.dia3) / .3);
  if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
