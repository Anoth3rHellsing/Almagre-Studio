/* =====================================================================
   DE MOLDE · LA NOCHE DEL APAGÓN Y EL AMANECER
   La plaza a oscuras (sin farolas, sin radio, con rumores); la imprenta a la luz de las velas (una letra cada uno, la palanca
   entre todos, el primer pliego); el reparto por las calles a oscuras; la luz de Almagre al amanecer.
   ===================================================================== */
/* la plaza sin luz: las farolas están, pero apagadas (se quitan de la lista mientras se dibuja y se pintan a mano) */
function plazaApagadaMO(t, o, luz = 0) { const keep = PZ.LAMPS.slice(); PZ.LAMPS.length = 0; const items = o.items;
  try { plazaSinHorizonteTP(t, { ...o, items: (put_, tt) => { keep.forEach(([x, z]) => put_(z, () => { bill(PZX.farol, x, 0, z); if (luz > .01) { const p = PJ(x, -390, z), s = PS(z); LGT(p[0], p[1], 300 * s, '255,214,150', .55 * luz); LGT(p[0], PJ(x, 0, z)[1], 240 * s, '255,214,150', .35 * luz); } })); if (items) items(put_, tt); } }); }
  finally { PZ.LAMPS.push(...keep); } }
/* una vela en la mano de alguien (encima de su cabeza, a un lado) */
function velaManoMO(t, id, f, x, z, i = 0, o = {}) { const C = coronaTP(id, f, x, 0, z, o), c = C.cell, px = C.x + (o.flip ? -1 : 1) * C.w * c * .55, py = C.y + C.h * c * .45;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(px - c, py - 5 * c, 2 * c, 5 * c); const fl = 1 + Math.sin(t * 13 + i * 2) * .1; ctx.fillStyle = 'rgba(255,200,110,.95)'; ctx.beginPath(); ctx.ellipse(px, py - 7 * c * fl, 1.2 * c, 2.4 * c * fl, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  const s = PS(z), p = PJ(x + (o.flip ? -1 : 1) * 30, -(ALTO[id] ?? 70) * .55, z); LGT(p[0], p[1], 220 * s, '255,170,90', .4); }
function sceneApagonMO(t) { T_TP = t; SOL.on = 0; const S = QAPA, CI = { x: -620, z: 820 };
  const wide = cEnc(0, 900, .72, -200, 40, -300, -200), lola = cEnc(PZ.KI.x, PZ.KI.z, 1.3, -160, 40, PZ.KI.z - 520, -180), gente = cEnc(200, 700, 1.1, -90, 60, 200, -120), pros = cuTP('prospero', PRS_MO.x, PRS_MO.z, .8, { d: 400, y: PRS_MO.y }), cic = cuTP('cicero', CI.x, CI.z, 1.0, { d: 300 });
  camSet(planoTP(t, [[S.A, wide], [S.radio - .2, lola], [S.ataque, gente], [S.calma, pros], [S.enchufa, cic]]));
  fill('#000');
  const MANO = [['fermin', 160, 640], ['carmen', 330, 600], ['mateo', 470, 660], ['tetera', -300, 620], ['teo', 620, 700], ['valeria', 740, 660], ['pipa', -120, 700], ['tito', -20, 720], ['hortensia', 900, 720], ['anselmo', -880, 700]];
  plazaApagadaMO(t, { ren: 1, night: .8, lit: 0, hour: 21, kiosco: () => { const f = { talk: hablaTP('lola', t) }; pxDraw('lola', f, PZ.KI.x, PZ.KI.h, PZ.KI.z, {}); posMark('lola', PZ.KI.x, PZ.KI.h, PZ.KI.z, 84); }, items: put_ => {
    vecTP(put_, t, 'prospero', { sash: true, wide: win(t, S.ataque, S.calma) }, PRS_MO.x, PRS_MO.z, { y: PRS_MO.y });
    vecTP(put_, t, 'cicero', { wide: win(t, S.calma + 2, S.enchufa) }, CI.x, CI.z, {});
    MANO.forEach(([id, x, z], i) => { const f = { wide: win(t, S.ataque - .4, S.calma + 1.4) }; vecTP(put_, t, id, f, x, z, { flip: x > 0, after: i % 2 === 0 ? () => velaManoMO(t, id, f, x, z, i, { flip: x > 0 }) : null }); });
  } });
  postFx(t, { tone: [220, 220, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + 1.4)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- la imprenta a la luz de las velas ---------- */
const CADENA_MO = [['pipa', -470, 1000], ['fermin', -300, 940], ['tito', -150, 900], ['teo', 10, 870]];
function sceneImprentaMO(t) { T_TP = t; SOL.on = 0; const S = QIMP, press = win(t, S.tiran, S.pliego + .4) ? sm(seg(t, S.tiran + .3, S.pliego - .2)) * (1 - seg(t, S.pliego, S.pliego + .4)) : 0, tend = Math.floor(clamp((t - S.tendido) / 3.6) * 14);
  const wide = cEnc(0, 860, .95, -150, 40, 0, -170), cic = cuIM('cicero', 70, 660, .72, { d: 330 }), cad = cEnc(-240, 950, 1.05, -150, 40, 380, -190), pip = cuIM('pipa', -470, 1000, .6, { d: 260 }), fer = cuIM('fermin', -300, 940, .62, { d: 270 }),
    tet = cuIM('tetera', 450, 760, .7, { d: 360 }), pre = cEnc(300, 880, .95, -200, 40, 300, -210);
  const comp = win(t, S.fermin - .1, S.pipa + 2.8), hoja = win(t, S.pliego + .3, S.tendido);
  camSet(planoTP(t, [[S.A, wide], [S.lineas, cic], [S.cadena + 2.4, cad], [S.fermin - .1, fer], [S.pipa, pip], [S.pipa + 2.8, fer], [S.tinta, cic], [S.palanca, tet], [S.tiran, pre], [S.seleee, cic], [S.tendido, wide]]));
  fill('#000');
  drawImprentaMO(t, { luz: 'velas', velas: 1, lamp: 0, press, forma: clamp((t - S.cadena) / 8), pliegos: tend, items: put_ => {
    vecIM(put_, t, 'cicero', { mano: t < S.tinta ? 'comp' : t < S.palanca ? null : 'palanca', happy: t > S.seleee, wide: win(t, S.pipa, S.pipa + 1.4) }, 70, 660, { flip: true });
    CADENA_MO.forEach(([id, x, z], i) => vecIM(put_, t, id, { happy: !(id === 'fermin' && win(t, S.pipa, S.pipa + 2.4)), sad: id === 'fermin' && win(t, S.pipa, S.pipa + 2.4), wide: id === 'pipa' && win(t, S.pipa, S.pipa + 1.6) }, x, z, { flip: true }));
    /* la letra que va de mano en mano (un brillo de plomo que salta) */ if (win(t, S.cadena + .6, S.tinta)) { const ph = ((t - S.cadena) * 1.4) % 1, seg_ = Math.floor(((t - S.cadena) * 1.4) % CADENA_MO.length), A = CADENA_MO[seg_], B = CADENA_MO[seg_ + 1] || [0, 60, 680]; put_(800, () => { const p = PJ(lerp(A[1], B[1], ph), -80 * IMK - Math.sin(ph * PI) * 30, lerp(A[2], B[2], ph)), s = PS(800); ctx.fillStyle = 'rgb(230,230,240)'; ctx.fillRect(p[0] - 3 * s, p[1] - 4 * s, 6 * s, 8 * s); }); }
    vecIM(put_, t, 'tetera', { happy: t > S.seleee }, 450, 760, { flip: true });
    for (const [id, x, z] of [['valeria', 620, 1000], ['beige', 560, 1150], ['carmen', -620, 640]]) vecIM(put_, t, id, { happy: t > S.seleee }, x, z, { flip: x > 0 });
  } });
  postFx(t, { tone: [255, 210, 170], vig: .65 });
  /* el componedor a la luz de las velas: Fermín pone una letra al derecho (en rojo) y Pipa le corrige */
  if (comp) { const mal = t < S.pipa + 1.2; componedorMO(t, pulsoTP(t, S.fermin - .1, S.pipa + 2.8, .25, .3), 'NO ES SINERGIA', { n: 4 + Math.min(10, (t - S.fermin) / .35), tw: 96, velas: true, mal: mal ? 3 : -1 }); }
  hojaMO(t, pulsoTP(t, S.pliego + .3, S.tendido, .4, .4), { velas: true, tinta: 1, rot: .015 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- el reparto: los niños salen corriendo con las hojas; la plaza se queda junta, con velas ---------- */
function sceneRepartoMO(t) { T_TP = t; SOL.on = 0; const S = QREP;
  if (t < S.lee - .4) { const u = seg(t, S.corren, S.lee - .4);
    camSet(cEnc(lerp(-100, 900, u), 1250, 1.5, -100, 60, 500, -120)); fill('#000');
    drawCalleMO(t, { lugar: 'molde', night: .75, apagon: 1, vela: 1.4, items: put_ => {
      for (const [id, i] of [['pipa', 0], ['tito', 1], ['fermin', 2], ['bruno', 3]]) { const v = seg(t, S.corren + i * .5, S.corren + i * .5 + 2.6), x = lerp(0, 2600, v), z = 1250 - i * 70; if (v > 0 && v < 1) { const f = { happy: true, ...andarTP(t + i * .1, .18) }; vecTP(put_, t, id, f, x, z, { after: () => { const C = coronaTP(id, f, x, 0, z, {}); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(244,238,220)'; ctx.fillRect(C.x + C.w * C.cell * .3, C.y + C.h * C.cell * .3, C.cell * 6, C.cell * 8); ctx.restore(); T0(); } }); } }
      vecTP(put_, t, 'cicero', { happy: true }, -60, 1380, {});
    } });
    postFx(t, { tone: [200, 210, 255], vig: .65 }); }
  else { const P = { x: 0, z: 860 }, wide = cEnc(0, 900, .8, -160, 40, -250, -180), ans = cuTP('anselmo', -300, 700, .9, { d: 300 });
    camSet(planoTP(t, [[S.lee - .4, ans], [S.juntos, wide]])); fill('#000');
    const SENT = [['anselmo', -300, 700], ['carmen', -160, 720], ['mateo', 200, 700], ['nora', 340, 740], ['tetera', -520, 760], ['lola', 520, 760], ['hortensia', -680, 800], ['teo', 700, 820], ['valeria', 820, 790], ['clemencia', -60, 1260], ['prospero', 60, 1270], ['severino', 240, 1250], ['pipa', -900, 900], ['tito', -800, 920]];
    plazaApagadaMO(t, { ren: 1, night: .8, lit: 0, hour: 23, items: put_ => {
      SENT.forEach(([id, x, z], i) => { const f = { happy: t > S.lee + 1.6, ...(id === 'prospero' ? { sash: true } : {}) }; vecTP(put_, t, id, f, x, z, { flip: x > 0, after: i % 2 === 0 ? () => velaManoMO(t, id, f, x, z, i, { flip: x > 0 }) : null }); });
      /* velas en el pretil de la fuente */ for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, x = PZ.FU.x + Math.cos(a) * 236, z = PZ.FU.z + Math.sin(a) * 236; put_(z, () => imVela(t, x, -50, z, .3, i)); }
    } });
    postFx(t, { tone: [220, 200, 255], vig: .6 });
    hojaMO(t, pulsoTP(t, S.lee + .2, S.juntos - .4, .3, .3), { velas: true, x: .5 }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); if (t > S.lee - .7 && t < S.lee - .1) fadeTo('#000', 1 - Math.abs(t - S.lee + .4) / .3); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- el amanecer: la turbina, y la luz que vuelve casa por casa ---------- */
function cieloAlbaMO(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H * .8); g.addColorStop(0, 'rgb(60,70,130)'); g.addColorStop(.6, 'rgb(220,150,170)'); g.addColorStop(1, 'rgb(255,210,170)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sceneAmanecerMO(t) { T_TP = t; SOL.on = 0; const S = QAMA;
  if (t < S.luces) { const on = seg(t, S.turbina + 1.4, S.luces - .4); camSet(camKeys(t, [[S.A, cEnc(1900, 400, 1.3, -200, 40, -100, -200)], [S.luces, cEnc(1900, 400, 1.0, -260, 40, -300, -220)]])); fill('#000');
    const keep = cieloTormenta; cieloTormenta = cieloAlbaMO; try { drawCorona(t, { rain: 0, open: 0, level: .6, townOff: 1 - on, leds: on, items: put_ => vecTP(put_, t, 'botones', { disp: on > .1 ? 'ON' : '...', happy: on > .5 }, 1820, 300, { flip: true }) }); } finally { cieloTormenta = keep; }
    postFx(t, { tone: [255, 220, 210], vig: .5 }); }
  else { const luz = seg(t, S.luces, S.luz + .2), wide = cEnc(0, 900, .72, -220, 40, -300, -220), pros = cuTP('prospero', PRS_MO.x, PRS_MO.z, .8, { d: 400, y: PRS_MO.y });
    camSet(planoTP(t, [[S.luces, wide], [S.luz, pros], [S.luz + 3.6, wide]])); fill('#000');
    plazaApagadaMO(t, { ren: 1, night: .8 - luz * .5, lit: luz * .5, hour: 7, items: put_ => {
      vecTP(put_, t, 'prospero', { sash: true, happy: true }, PRS_MO.x, PRS_MO.z, { y: PRS_MO.y });
      for (const [id, x, z] of [['anselmo', -300, 700], ['carmen', -160, 720], ['mateo', 200, 700], ['tetera', -520, 760], ['lola', 520, 760], ['teo', 700, 820], ['valeria', 820, 790], ['severino', 300, 900], ['pipa', -900, 900], ['tito', -800, 920], ['cicero', -640, 980], ['fermin', 940, 760]])
        vecTP(put_, t, id, { happy: luz > .3, blink: luz < .1, ...(id === 'severino' ? { card: true } : {}) }, x, z, { flip: x > 0, y: luz > .3 && luz < 1 ? Math.max(0, Math.sin(t * 8 + x)) * 14 : 0 });
    } }, luz);
    postFx(t, { tone: [255, 226, 210], vig: .45 });
    portadaMO(t, pulsoTP(t, S.portada, S.END, .2, .4), { sube: seg(t, S.portada, S.portada + 1.0) }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.luces - .4 && t < S.luces + .4) fadeTo('#000', 1 - Math.abs(t - S.luces) / .4); }
