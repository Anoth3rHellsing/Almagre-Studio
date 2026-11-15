/* =====================================================================
   DE MOLDE · LA PLAYA Y LA LLAMADA, EL PASEO Y LA PREGUNTA
   ===================================================================== */
LOAD_MO.push(['Limpiando la playa para los turistas…', () => playaPaint()]);
const PLY_MO = { x: 260, z: 900 };
/* la toalla de rayas en la arena */
function toallaSueloMO(x, z) { const P = (dx, dz) => PJ(x + dx, -.5, z + dz); for (let i = 0; i < 6; i++) { const a = P(-90 + i * 30, -60), b = P(-60 + i * 30, -60), c = P(-60 + i * 30, 60), d = P(-90 + i * 30, 60); ctx.fillStyle = i % 2 ? 'rgb(246,240,230)' : 'rgb(210,64,52)'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.closePath(); ctx.fill(); } }
/* el gorro de papel que se lleva el viento hacia el mar */
function gorroVuelaMO(t, t0) { const u = clamp((t - t0) / 5), x = PLY_MO.x + u * 900 + Math.sin(u * 9) * 60, z = PLY_MO.z + u * 1300, y = -120 - Math.sin(u * PI) * 260, p = PJ(x, y, z), s = PS(z); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t * 5) * .6 + u * 4); ctx.fillStyle = 'rgb(250,248,240)'; ctx.beginPath(); ctx.moveTo(-26 * s, 8 * s); ctx.lineTo(0, -20 * s); ctx.lineTo(26 * s, 8 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(250,200,80)'; ctx.fillRect(-6 * s, -4 * s, 12 * s, 6 * s); ctx.restore(); }
function scenePlayaMO(t) { T_TP = t; SOL.on = 0; const S = QPLY, P = PLY_MO, gorro = t > S.gorro + 2.2 && t < S.silencio + 2.0;
  const wide = cEnc(200, 1300, .62, -120, 40, 460, -230), cic = cuTP('cicero', P.x, P.z, .9, { d: 330 }), cicCU = cuTP('cicero', P.x, P.z, 1.25, { d: 260, sy: 80 }), mar = cEnc(500, 2600, .5, -30, 80, 1560, -75), solo = cEnc(P.x + 300, 1200, .5, -80, 60, 470, -260);
  const tel = (win(t, S.hablar - .3, S.cinco) || win(t, S.cinco + 2.6, S.cuelgan + 1.6)) && !win(t, S.novuelvas + 1.6, S.vendido - .2) && !win(t, S.abuelo - .2, S.papel - .2);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.gorro, wide]])], [S.gorro, cic], [S.mar - .3, mar], [S.suena - .3, cic], [S.novuelvas + 1.6, cicCU], [S.vendido, cic], [S.abuelo, cicCU], [S.papel, cic], [S.cinco, cicCU], [S.silencio, solo], [S.silencio + 2.2, mar]]));
  fill('#000');
  drawPlaya(t, { ren: 1, sunset: .15, items: put_ => {
    put_(P.z + 40, () => toallaSueloMO(P.x, P.z));
    olasMO(put_, t, { sunset: .15 }); playaVidaMO(put_, t);
    const f = { visera: !(t > S.gorro + 2.2 && t < S.silencio + 2.0) ? true : true, gorro, happy: t < S.suena, wide: win(t, S.suena, S.hablar) || win(t, S.novuelvas, S.novuelvas + 2.4), sad: t > S.vendido, mano: win(t, S.suena, S.cuelgan) ? 'movil' : null };
    vecTP(put_, t, 'cicero', f, P.x, P.z, { flip: false, after: () => { if (t > S.cinco - .4 && t < S.silencio + 6) lagrimaTP('cicero', f, P.x, 0, P.z, t, { side: -1, ex: .24, ey: .3 }); } });
    /* turistas bajo las sombrillas, con su sombrero de paja */
    for (const [id, x, z, i] of [['nora', -300, 1040, 0], ['ivan', 1100, 960, 1], ['lucia', -1250, 1240, 2], ['mateo', 2900, 1240, 3], ['carmen', -2500, 1100, 4]]) { const ff = { happy: true, blink: blinkAt(t, i * 3) }; vecTP(put_, t, id, ff, x, z, { flip: i % 2 === 1, after: () => pajaMO(id, ff, x, 0, z, { flip: i % 2 === 1 }) }); }
    vecTP(put_, t, 'ines', { happy: true }, 900, 1180, { flip: true });
    if (t > S.silencio + 2.0) put_(P.z + 200, () => gorroVuelaMO(t, S.silencio + 2.0));
  } });
  postFx(t, { tone: [255, 236, 210], vig: .4 + clamp((t - S.silencio) / 3) * .2 });
  /* la videollamada */
  if (tel) { fadeTo('#102030', .4); telefonoMO(t, 1, { hora: '12:41', pago: win(t, S.clin, S.cuelgan + 1.6) ? seg(t, S.clin, S.clin + .4) : 0, modo: t > S.cuelgan ? 'fin' : null, dur: '01:12' }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- el paseo: todo el mundo tiene trabajo menos él ---------- */
/* el cartel de la obra: SE NECESITAN MANOS, con los nombres apuntados y COMPLETO */
function cartelManosMO(t, a) { if (a < .01) return; const k = insK(), w = 620 * k, h = 700 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(150,140,130)'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(${hsh(i, 1) < .5 ? '120,110,100' : '180,170,160'},.4)`; ctx.fillRect(hsh(i, 2) * W, hsh(i, 3) * H, 80 * k, 30 * k); }
  ctx.translate(W / 2, H / 2); ctx.rotate(-.02); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 14 * k, w, h); ctx.fillStyle = 'rgb(250,232,120)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = 'rgb(30,28,30)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${72 * k}px "Bebas Neue", sans-serif`; ctx.fillText('SE NECESITAN MANOS', 0, -h / 2 + 70 * k); ctx.font = `${24 * k}px "Space Mono", monospace`; ctx.fillText('AYUNTAMIENTO DE ALMAGRE', 0, -h / 2 + 118 * k);
  const L = [['Peón (calle nueva)', 'Fermín'], ['Socorrista', 'Inés'], ['Farolas', 'Mateo'], ['Guía de turistas', 'Carmen'], ['La presa', 'A.L.M.A.'], ['Chiringuito', 'Nora'], ['Placas', 'Iván']];
  ctx.textAlign = 'left'; L.forEach(([a_, b], i) => { const y = -h / 2 + 180 * k + i * 62 * k; ctx.fillStyle = 'rgb(40,36,34)'; ctx.font = `${26 * k}px "Space Mono", monospace`; ctx.fillText(a_, -w / 2 + 40 * k, y); ctx.fillStyle = 'rgb(30,60,140)'; ctx.font = `700 ${34 * k}px "Caveat", cursive`; ctx.fillText(b, w * .08, y); });
  const u = clamp((t - (QPAS.cartel + 1.6)) / .2); if (u > 0) { ctx.save(); ctx.rotate(-.22); ctx.scale(lerp(1.6, 1, u), lerp(1.6, 1, u)); ctx.globalAlpha = a * u * .9; ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = 8 * k; ctx.strokeRect(-200 * k, 40 * k, 400 * k, 110 * k); ctx.fillStyle = 'rgb(200,40,40)'; ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('COMPLETO', 0, 98 * k); ctx.restore(); }
  ctx.restore(); T0(); }
function scenePaseoMO(t) { T_TP = t; SOL.on = 0; const S = QPAS, enCalle = t < S.fuente;
  if (enCalle) { /* la calle Almagre: Cícero cruza de izquierda a derecha con la toalla al hombro */
    const u = seg(t, S.A, S.fuente), cx = lerp(7000, 12200, u), cz = 560;
    const track = { ...cEnc(cx + 200, 560, 1.0, -100, 70, -40, -120) }, fer = cuTP('fermin', 7900, 520, .8, { d: 300 }), ines = cEnc(8820, 620, 1.7, -80, 60, 260, -110);
    const vx = lerp(9500, 11700, seg(t, S.villanos - 3, S.cartel + 2)), trk = () => cEnc(cx + 90, 560, 2.6, -60, 80, 300, -90);
    camSet(planoTP(t, [[S.A, trk], [S.fermin - .2, fer], [S.fermin + 2.6, trk], [S.ines - .2, ines], [S.villanos - .2, () => cEnc(vx + 300, 680, 1.3, -90, 60, 100, -120)]]));
    fill('#000');
    calleSinVecinosMO(t, { sinTrafico: true, items: put_ => {
      vecTP(put_, t, 'cicero', { toalla: true, sad: true, ...andarTP(t, .42) }, cx, cz, {});
      /* Fermín con su casco y su pala; Inés de socorrista; Mateo pintando una farola; Carmen con su paraguas de guía */
      { const f = { happy: true, legL: Math.floor(t * 2) % 2 }; vecTP(put_, t, 'fermin', f, 7900, 520, { flip: true, after: () => cascoMO('fermin', f, 7900, 0, 520, { flip: true }) }); put_(519, () => { const p = PJ(7960, -60, 519), q = PJ(8000, 0, 519), s = PS(519); ctx.strokeStyle = 'rgb(120,80,50)'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.fillStyle = 'rgb(140,144,150)'; ctx.fillRect(q[0] - 10 * s, q[1] - 6 * s, 20 * s, 10 * s); }); }
      vecTP(put_, t, 'ines', { happy: true }, 8720, 600, { flip: true, after: () => { const C = coronaTP('ines', { happy: true }, 8720, 0, 600, { flip: true }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(220,40,40)'; ctx.fillRect(C.x - C.w * C.cell * .3, C.y + C.h * C.cell * .55, C.w * C.cell * .6, C.cell * 3); ctx.restore(); T0(); } });
      vecTP(put_, t, 'mateo', { happy: true }, 8920, 640, { flip: true, after: () => cascoMO('mateo', { happy: true }, 8920, 0, 640, { flip: true }) });
      obrasCalleMO(put_, t);
      /* los antiguos villanos, en fila hacia la presa, con casco */
      for (const [id, i] of [['beige', 0], ['tempano', 1], ['tarifa', 2]]) { const v = seg(t, S.villanos - 3 + i * .3, S.cartel + 2), x = lerp(9500 + i * 220, 11700 + i * 220, v), z = 680; const f = { happy: true, ...andarTP(t + i * .1) }; vecTP(put_, t, id, f, x, z, { after: () => cascoMO(id, f, x, 0, z, {}) }); }
      { const v = seg(t, S.villanos - 3 + .9, S.cartel + 2), x = lerp(10160, 12360, v); put_(680, () => baronDraw(t, x, 100, 680, { talk: hablaTP('secamanos', t) }, {})); }
    } });
    postFx(t, { tone: [255, 232, 206], vig: .5 });
    cartelManosMO(t, pulsoTP(t, S.cartel, S.fuente, .3, .3));
  } else { /* la plaza: se sienta en el pretil de la fuente y llora */
    const P = { x: -420, z: 860 }, wide = cEnc(-200, 900, .8, -140, 40, -200, -160), cu = cuTP('cicero', P.x, P.z, 1.15, { d: 280, sy: 80 });
    camSet(planoTP(t, [[S.fuente, wide], [S.llora - .6, cu]]));
    fill('#000');
    plazaSinHorizonteTP(t, { ren: 1, hour: 17, items: put_ => { const f = { toalla: true, sad: true, blink: t > S.llora + .4 && t < S.llora + 1.0 }; vecTP(put_, t, 'cicero', f, P.x, P.z, { after: () => { if (t > S.llora - .4) lagrimaTP('cicero', f, P.x, 0, P.z, t, { side: -1, ex: .24, ey: .3 }); if (t > S.llora + .6) lagrimaTP('cicero', f, P.x, 0, P.z, t + .9, { side: 1, ex: .24, ey: .3 }); } });
      for (const [id, x, z] of [['tetera', 500, 1120], ['lola', 700, 1180], ['pipa', 300, 1150], ['tito', 400, 1170], ['anselmo', 900, 1200], ['nora', -1300, 1200]]) vecTP(put_, t, id, { happy: true }, x, z, { flip: x > 0 }); vecTP(put_, t, 'prospero', { sash: true, happy: true }, PRS_MO.x + 200, PRS_MO.z, { y: PRS_MO.y, flip: true }); } });
    postFx(t, { tone: [255, 220, 196], vig: .55 }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.fuente - .5 && t < S.fuente + .5) fadeTo('#000', 1 - Math.abs(t - S.fuente) / .5); }
/* ---------- la pregunta ---------- */
function scenePreguntaMO(t) { T_TP = t; SOL.on = 0; const S = QPRE, P = { x: -420, z: 860 };
  const sube = win(t, S.levanta, S.sienta + .4) ? 1 : 0, yo = t > S.yo - .1, giran = t > S.giran - .6;
  const wide = cEnc(-200, 900, .8, -140, 40, -200, -160), pros = cuTP('prospero', PRS_MO.x, PRS_MO.z, .8, { d: 400, y: PRS_MO.y }), cic = cuTP('cicero', P.x, P.z, .95, { d: 300 }), cicCU = cuTP('cicero', P.x, P.z, 1.25, { d: 260, sy: 80 }),
    sev = cuTP('severino', -800, 760, .85, { d: 300 }), gente = cEnc(200, 760, .9, -100, 60, -200, -130), cle = cEnc(-60, 800, 1.6, -100, 60, 380, -120);
  camSet(planoTP(t, [[S.A, wide], [S.pros + .4, pros], [S.eco, pros], [S.levanta, cic], [S.piensa, cicCU], [S.rejilla, sev], [S.nongrata, pros], [S.oye, cicCU], [S.oye + 1.6, pros], [S.pregunta, pros], [S.silencio, gente], [S.yo - .2, cic],
    [S.giran, gente], [S.presenta, cic], [S.presenta + 3.0, pros], [S.vendida, cicCU], [S.otra, pros], [S.panuelo, cle]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 17, items: put_ => {
    const f = { toalla: true, sad: t < S.otra || win(t, S.vendida, S.otra + .6), wide: win(t, S.oye, S.oye + 1.6) || win(t, S.yo, S.giran + 1), happy: t > S.otra + .4, mano: yo && t < S.presenta ? 'arriba' : t > S.panuelo + .4 ? 'panuelo' : null };
    vecTP(put_, t, 'cicero', f, P.x, P.z - sube * 30, { after: () => { if (t > S.vendida && t < S.panuelo + .4) lagrimaTP('cicero', f, P.x, 0, P.z, t, { side: -1, ex: .24, ey: .3 }); } });
    vecTP(put_, t, 'prospero', { sash: true, happy: !win(t, S.ultimo, S.nongrata) && !win(t, S.vendida, S.otra) }, PRS_MO.x, PRS_MO.z, { y: PRS_MO.y, flip: giran });
    vecTP(put_, t, 'severino', { card: true }, -800, 760, {});
    vecTP(put_, t, 'clemencia', { happy: true }, lerp(240, P.x + 130, seg(t, S.otra + .6, S.panuelo)), lerp(700, P.z - 10, seg(t, S.otra + .6, S.panuelo)), { flip: true });
    for (const [id, x, z] of [['tetera', 280, 640], ['lola', 520, 600], ['hortensia', 680, 680], ['pipa', 400, 720], ['tito', 500, 740], ['teo', 760, 600], ['valeria', 880, 640], ['anselmo', 1000, 720], ['nora', -900, 1150], ['bruno', -700, 1180], ['fermin', 160, 700], ['ines', 1120, 660]]) vecTP(put_, t, id, { wide: win(t, S.yo, S.presenta) }, x, z, { flip: giran ? x > P.x : x > 0 });
  } });
  postFx(t, { tone: [255, 226, 200], vig: .45 });
  /* el bocadillo de pensamiento */ if (win(t, S.piensa - .2, S.sienta + .6)) { pensamientoMO(t, pulsoTP(t, S.piensa - .2, S.sienta + .6, .25, .3), W * .7, H * .3, insK() * 1.3); }
  fadeTo('#000', 0); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
