/* =====================================================================
   DE MOLDE · LA PRESA AL ATARDECER: EL CORTE (el cameo de Ramiro)
   La coronación de «Agua pasada», sin tormenta y con el cielo del atardecer. Todos en posiciones, como si fuera a haber una
   batalla por la presa. Botones corta el cable de Sinergia: ¡CLONC!, el cable cae al cañón… y no pasa nada. Pasa un pájaro.
   ===================================================================== */
LOAD_MO.push(['Subiendo a la Presa del Norte…', () => presaPaint()]);
const TORRE_MO = { x: 2260, z: 260, h: 900 };
/* el cielo del atardecer, en lugar de la tormenta (cieloTormenta se cambia solo mientras se dibuja esta escena) */
function cieloAtardecerMO(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .8); g.addColorStop(0, 'rgb(70,80,140)'); g.addColorStop(.55, 'rgb(236,150,110)'); g.addColorStop(1, 'rgb(255,214,150)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = W * .78, sy = H * .44, sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, H * .3); sg.addColorStop(0, 'rgba(255,240,200,.95)'); sg.addColorStop(.12, 'rgba(255,220,150,.7)'); sg.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { const x = ((hsh(i, 1) * W * 1.6 + t * 8) % (W * 1.6)) - W * .3, y = H * (.08 + hsh(i, 3) * .26), w = W * (.16 + hsh(i, 4) * .22); ctx.fillStyle = `rgba(255,${170 + hsh(i, 5) * 40},${150 + hsh(i, 6) * 40},.35)`; ctx.beginPath(); ctx.ellipse(x, y, w / 2, H * .018, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
function coronaAtardecerMO(t, o) { const keep = cieloTormenta; cieloTormenta = cieloAtardecerMO; try { drawCorona(t, { rain: 0, ...o }); } finally { cieloTormenta = keep; } }
function scenePresaMO(t) { T_TP = t; SOL.on = 0; const S = QPRS, cut = seg(t, S.clonc + .1, S.clonc + 1.4), seVa = seg(t, S.se_va, S.se_va + 3.0);
  const wide = cEnc(-100, 460, 1.2, -100, 80, -100, -140), ram = cuTP('ramiro', -500, 420, 1.0, { d: 230 }), tar = cuTP('tarifa', -150, 380, .7, { d: 340 }), bot = cEnc(1900, 400, 1.2, -200, 40, -100, -200), torre = cEnc(1900, 300, .55, -520, 60, -800, -450),
    bei = cuTP('beige', 350, 380, .8, { d: 330 }), lin = cEnc(300, 560, 1.0, -110, 50, -150, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .9)], [S.posic, wide]])], [S.posic, ram], [S.toman, lin], [S.factura, tar], [S.canon, ram], [S.tension, wide], [S.tension + 1.2, ram], [S.corto, bot], [S.corta, ram], [S.clonc, torre], [S.nada, wide], [S.ya, bei], [S.ya + 1.3, ram], [S.turbina, bot], [S.turbina + 3.0, tar], [S.dormir, ram], [S.se_va, wide]]));
  fill('#000');
  const pos = seg(t, S.posic + .4, S.toman + 2.0);
  coronaAtardecerMO(t, { open: 0, level: .6, wheel: 0, townOff: t > S.clonc + .6 ? 1 : 0, items: put_ => {
    /* la torre de alta tensión de Sinergia y el cable que se va a Rejilla por encima del cañón */
    put_(TORRE_MO.z, () => { torreMO(t, TORRE_MO.x, TORRE_MO.z, TORRE_MO.h); for (const [dy, dz] of [[0, 0], [-.22, 30]]) cableMO([TORRE_MO.x + 240, -TORRE_MO.h * (1 + dy), TORRE_MO.z + dz], [9000, -2600, 6000 + dz * 20], 300, cut, t);
      /* el cable que baja a la caseta */ cableMO([TORRE_MO.x - 240, -TORRE_MO.h * .78, TORRE_MO.z], [PR.HOUSE - 100, -320, 400], 60, 0, t);
      if (win(t, S.clonc, S.clonc + .8)) { const p = PJ(TORRE_MO.x + 300, -TORRE_MO.h, TORRE_MO.z), s = PS(TORRE_MO.z), u = (t - S.clonc) / .8; for (let i = 0; i < 18; i++) { const a = hsh(i, 1) * TAU, r = u * (40 + hsh(i, 2) * 120) * s; ctx.fillStyle = `rgba(255,${200 + hsh(i, 3) * 55},120,${1 - u})`; ctx.fillRect(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r + u * u * 60 * s, 3 * s, 3 * s); } LGT(p[0], p[1], Math.min(400 * s, 240), '255,230,150', (1 - u) * .5); } });
    /* las posiciones: cada uno en su sitio, como para una batalla */
    const rx = lerp(-500, -2600, seVa);
    vecTP(put_, t, 'ramiro', ramTP(t, { tired: true, ...(seVa > 0 && seVa < 1 ? andarTP(t) : {}) }), rx, 420, { flip: seVa > 0, after: () => placaTP(rx + 4, 20, 419, 1) });
    vecTP(put_, t, 'tarifa', { serio: true }, lerp(-300, -150, pos), 380, {});
    vecTP(put_, t, 'beige', { wide: win(t, S.clonc, S.ya) }, lerp(150, 350, pos), 380, { flip: true });
    vecTP(put_, t, 'tempano', {}, lerp(450, 700, pos), 600, { flip: true });
    vecTP(put_, t, 'botones', { disp: win(t, S.corto, S.nada) ? '!!' : 'PB' }, 1820, 300, { flip: true });
    put_(560, () => baronDraw(t, lerp(-700, -850, pos), 140, 560, {}, { jet: .2 }));
    vecTP(put_, t, 'duplex', {}, lerp(-900, -1150, pos), 520, {});
  } });
  /* el pájaro que pasa en el silencio */ if (win(t, S.nada + 1.0, S.nada + 5.0)) bandada(t, S.nada + 1.0, 4, { y: .3, n: 1, a: .9 });
  postFx(t, { tone: [255, 220, 190], vig: .5 });
  if (win(t, S.clonc, S.clonc + .12)) fadeTo('#fff', .25);
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
