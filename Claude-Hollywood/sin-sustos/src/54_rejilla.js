/* =====================================================================
   FERMÍN, SIN SUSTOS · CIUDAD REJILLA
   · la llegada (viernes, 8:00): el autobús en la marquesina, los becarios que cruzan a la vez, «¡Es perfecto!»;
   · la entrevista en la planta 30 («Experiencia» · «…Temblar») y el sello de CONTRATADO;
   · la rutina: despertador, café gris, sello, sello, sello; el temblor que se apaga día a día; el empleado del mes;
   · la soledad: los «buenos días» sin respuesta, el chiste en el comedor, el teléfono sin mensajes.
   ===================================================================== */
const LL = { A: 126.0, BUS: [126.0, 127.8], DOOR: 128.2, OUT: [128.8, 131.0], CROSS: [143.0, 149.0], END: 154.0 };
const EN = { A: 154.0, STAMP: [172.4, 175.8], END: 180.0 };
const RU = { A: 180.0, SHOTS: [[180.0, 'alarma'], [181.8, 'cafe'], [183.6, 'mesa', 'LUNES', .8], [190.4, 'alarma'], [192.0, 'mesa', 'MARTES', .45], [197.6, 'cafe'], [199.2, 'mesa', 'MIÉRCOLES', .18], [205.0, 'mesa', 'JUEVES', 0], [212.0, 'premio', 'VIERNES', 0]], EMP: 214.4, CLAP: [217.4, 218.8], END: 224.0 };
const SO = { A: 224.0, WALK: [224.4, 232.4], COM: 238.0, RISE: 255.2, CAP: 260.0, END: 274.0 };
/* el rótulo del día en el montaje (letra de Sinergia, en una caja gris arriba a la izquierda) */
function diaRotulo(t, t0, t1, txt) { if (t < t0 || t > t1) return; const k = insK(), a = clamp((t - t0) / .15) * clamp((t1 - t) / .2); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(70,72,78,.88)'; ctx.fillRect(40 * k, 40 * k, 300 * k, 76 * k); ctx.fillStyle = 'rgb(236,238,242)'; ctx.font = `${56 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 60 * k, 80 * k); ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(300 * k, 52 * k, 26 * k, 52 * k); ctx.restore(); T0(); }
/* ---------- la llegada ---------- */
function sceneLlegada(t) {
  const bu = seg(t, ...LL.BUS), bx = lerp(-1400, 1100, 1 - Math.pow(1 - bu, 2)), door = clamp(seg(t, LL.DOOR, LL.DOOR + .5) - seg(t, 132.0, 132.4)), ou = seg(t, ...LL.OUT), gone = seg(t, 133.0, 136.0);
  const cu = seg(t, ...LL.CROSS), fx = t < LL.CROSS[0] ? lerp(800, 560, ou) : lerp(560, -1200, cu), fz = t < LL.CROSS[0] ? lerp(800, 660, ou) : 660, hopP = win(t, 138.2, 139.4) ? hop(seg(t, 138.2, 138.8), 30) : 0;
  const wide = { x: 300, y: -40, z: -400, zoom: .45, ty: 400 }, mid = ctEnc(560, 660, 2.8, -55, 40, 0, 200), cross = ctEnc(-300, 680, 1.9, -80, 40, 0, 120);
  SOL.on = 0; camSet(t < 133.0 ? wide : t < LL.CROSS[0] ? camKeys(t, [[133.0, mid], [LL.CROSS[0], push(mid, 1.05)]]) : camKeys(t, [[LL.CROSS[0], ctEnc(400, 680, 2.2, -70, 40, 0, 120)], [LL.END, cross]]));
  drawRJ(t, { night: 0, walkers: true, cars: t > 133, bill1: 'sin',
    items: put_ => {
      if (gone < 1) put_(840, () => ssBus(t, gone > 0 ? lerp(1100, 3600, gone * gone) : bx, 840, { dir: 1, door, v: bu < 1 || gone > 0 ? 600 : 0, inside: .3 }));
      if (t > LL.OUT[0]) actor(put_, 'fermin', { ...(ou > 0 && ou < 1 || cu > 0 && cu < 1 ? walk(t, .4) : {}), happy: t > 134.4, wide: win(t, 130.4, 134.4), blink: blinkAt(t, 1), talk: (win(t, 131.6, 132.8) || win(t, 134.6, 136.8) || win(t, 138.4, 139.6)) && Math.floor(t * 7) % 2 === 0 }, fx + trem(t, .3), hopP, fz, { flip: t > LL.CROSS[0] || (ou > 0 && ou < 1), after: () => ssMaleta(fx + (t > LL.CROSS[0] ? -20 : 20), 2, fz - 1) });
      /* la formación que cruza con él: ocho becarios con el mismo paso */
      if (cu > 0) for (let i = 0; i < 8; i++) { const x = lerp(700 + (i % 4) * 90, -1100 + (i % 4) * 90, cu), z = 700 + Math.floor(i / 4) * 50; actor(put_, 'becario', { ...(cu < 1 ? walk(t, .4) : {}) }, x, 0, z, { flip: true, noMark: true }); }
    } });
  postFx(t, { tone: [228, 232, 240], vig: .4 });
  fadeTo('#000', 1 - seg(t, LL.A, LL.A + .6));
}
/* ---------- la entrevista ---------- */
function insertoContrato(t, t0, t1) {
  insFondo([60, 62, 70]); const k = insK(), u = t - t0, w = 820 * k, h = 600 * k, rot = -.02;
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, [246, 244, 236]);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(70,72,78)';
  ctx.font = `${52 * k}px "Bebas Neue", sans-serif`; ctx.fillText('SINERGIA S.A. · CONTRATO Nº 000.000.047', -360 * k, -230 * k); ctx.font = `600 ${28 * k}px "Josefin Sans", sans-serif`;
  [['Nombre:', 'Fermín Arrieta'], ['Puesto:', 'Sellador (planta 30)'], ['Horario:', '8:00 – 17:00 · todos los días iguales'], ['Sorpresas:', 'ninguna'], ['Sustos:', '0']].forEach(([a, b], i) => { ctx.fillStyle = 'rgb(120,122,128)'; ctx.fillText(a, -360 * k, (-140 + i * 56) * k); ctx.fillStyle = 'rgb(50,52,58)'; ctx.fillText(b, -150 * k, (-140 + i * 56) * k); });
  ctx.restore(); T0();
  if (u > .6) { const v = u - .6, sc = 1 + 2.4 * Math.exp(-v * 14); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2 + 170 * k, H / 2 + 170 * k); ctx.rotate(-.2); ctx.scale(sc, sc); ctx.globalAlpha = clamp(v / .05) * .9; ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = 7 * k; ctx.strokeRect(-200 * k, -50 * k, 400 * k, 100 * k); ctx.fillStyle = 'rgb(200,40,46)'; ctx.font = `${84 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CONTRATADO', 0, 6 * k); ctx.restore(); T0(); }
  fadeTo('#000', 1 - seg(t, t0, t0 + .2));
}
function sceneEntrevista(t) {
  if (t >= EN.STAMP[0] && t < EN.STAMP[1]) return insertoContrato(t, ...EN.STAMP);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, jump = seg(t, 176.0, 176.7), two = cEnc(0, 400, 3.6, -60, 40, 120, -85), bec = cEnc(-50, 440, 5.2, -70, 40, 180, -85), fer = cEnc(70, 330, 5.4, -40, 40, 140, -85);
  SOL.on = 0; camSet(t < 159.6 ? camKeys(t, [[EN.A, cEnc(0, 420, 2.4, -80, 40, 0, -85)], [159.6, two]]) : t < 163.6 ? two : t < 166.4 ? bec : t < 168.4 ? fer : t < 170.4 ? push(two, 1.1) : t < EN.STAMP[0] ? bec : camKeys(t, [[EN.STAMP[1], fer], [EN.END, push(fer, .8)]]));
  drawOficina(t, { hour: 8.6, skip: (x, z) => z > 700 && Math.abs(x) < 400,
    items: put_ => {
      actor(put_, 'becario', { talk: talk(156.4, 157.4) || talk(160.0, 161.0) || talk(164.2, 166.0) || talk(170.6, 171.8), blink: blinkAt(t, 2), happy: win(t, 170.6, 172.4) }, -50, 32, 440, { flip: false });
      actor(put_, 'fermin', { happy: t < 160 || t > EN.STAMP[1], worry: win(t, 160, 170.6), sweat: win(t, 161.6, 170.6), wide: win(t, 166.4, 168.4), mouthO: win(t, 166.6, 167.8), talk: talk(157.8, 159.4) || talk(161.8, 163.4) || talk(176.4, 177.6), arms: jump > 0 && jump < 1 ? 'up' : undefined, blink: blinkAt(t, 1) }, 70 + trem(t, t < EN.STAMP[1] ? .9 : .5), 30 + hop(jump, 40), 330, { flip: true });
      put_(331, () => { const p = PJ(70, -30, 331), s = PS(331); ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(p[0] - 18 * s, p[1], 36 * s, 5 * s); for (const dx of [-14, 14]) ctx.fillRect(p[0] + dx * s - 1.5 * s, p[1], 3 * s, 30 * s); });
      put_(398, () => { ssPapeles(-20, 56, 398, 6); ssSello(30, 56, 398, t > 171.8 && t < 172.4 ? seg(t, 171.8, 172.4) : 1); });
    } });
  postFx(t, { tone: [236, 240, 250], vig: .4 });
}
/* ---------- la rutina ---------- */
function rutinaShot(t) { let c = RU.SHOTS[0], i = 0; RU.SHOTS.forEach((s, j) => { if (t >= s[0]) { c = s; i = j; } }); return [c, i]; }
function sceneRutina(t) {
  const [S, idx] = rutinaShot(t), [t0, kind, dia, tr] = S, u = t - t0;
  if (kind === 'alarma') {
    SOL.on = 0; camSet(cEnc(40, 300, 3.0, -60, 40, 60, -85));
    drawCapsula(t, { night: .2, lamp: u > .6 ? 1 : 0, alarm: u < .7, clock: '07:00', items: put_ => { const up = seg(u, .5, .9); actor(put_, 'fermin', { blink: u < .5, wide: win(u, .5, 1.2), worry: u > 1.2 }, 130, 34 + hop(up, 20), 300, { flip: true }); } });
    postFx(t, { tone: [236, 240, 250], vig: .45 });
  } else if (kind === 'cafe') {
    SOL.on = 0; camSet(cEnc(-790, 880, 4.0, -80, 40, 400, -85));
    drawOficina(t, { hour: 8.1, pour: win(u, .3, 1.3) ? 1 : 0, items: put_ => actor(put_, 'fermin', { flat: true, blink: blinkAt(t, 1) }, -720, 0, 870, { flip: false }) });
    postFx(t, { tone: [236, 240, 250], vig: .4 });
  } else if (kind === 'mesa') {
    const per = .62, ph = (u % per) / per, n = Math.floor(u / per), cam = cEnc(0, 400, 4.4, -70, 40, 160, -85);
    SOL.on = 0; camSet(dia === 'JUEVES' ? camKeys(t, [[t0, cam], [t0 + 7, push(cam, 1.12)]]) : cam);
    drawOficina(t, { hour: 9 + u * .9 + idx * .2,
      items: put_ => {
        for (const [x, z] of [[-300, 400], [300, 400], [-300, 620], [0, 620], [300, 620]]) actor(put_, 'becario', { blink: blinkAt(t, x + z) }, x - 30, 32, z + 40, { shadow: false, noMark: true });
        actor(put_, 'fermin', { happy: dia === 'JUEVES' ? true : ph < .3, flat: dia !== 'JUEVES' && ph >= .3, blink: blinkAt(t, 1), talk: win(t, 207.6, 209.0) && Math.floor(t * 7) % 2 === 0 }, 0 + trem(t, tr), 40, 440, {});
        put_(399, () => { ssPapeles(-46, 56, 399, 14 - (n % 10)); ssPapeles(46, 56, 399, 2 + (n % 10), { mark: true }); ssSello(14, 56, 398, ph); ssCafe(-70, 56, 398, .6, t); });
      } });
    postFx(t, { tone: [236, 240, 250], vig: .4 });
    if (ph < .08 && u > .1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    diaRotulo(t, t0 + .1, t0 + 2.4, dia);
  } else {   /* el viernes: el cuadro del empleado del mes */
    const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, clap = win(t, ...RU.CLAP) && Math.floor((t - RU.CLAP[0]) / .45) % 2 === 0, wide = cEnc(-200, 700, 1.6, -110, 40, 100, -85), frame = cEnc(-520, OF.ZB, 4.0, -190, 40, 500, -85);
    SOL.on = 0; camSet(t < RU.EMP + 1.4 ? camKeys(t, [[t0, wide], [RU.EMP, push(wide, 1.05)]]) : t < RU.CLAP[0] ? frame : camKeys(t, [[RU.CLAP[0], wide], [RU.END, push(wide, 1.08)]]));
    drawOficina(t, { hour: 17.0, emp: t > RU.EMP ? 1 : 0, skip: (x, z) => z > 800 && x < 0,
      items: put_ => {
        actor(put_, 'becario', { happy: true, talk: talk(215.0, 217.2), blink: blinkAt(t, 7) }, -400, 32, 950, { flip: true });
        for (const [x, z] of [[-300, 400], [300, 400], [-600, 620], [-300, 620], [0, 620], [300, 620], [600, 620]]) actor(put_, 'becario', { happy: clap, legL: clap ? 1 : 0 }, x - 30, clap ? 35 : 32, z + 40, { shadow: false, noMark: true });
        actor(put_, 'fermin', { happy: true, wide: win(t, RU.EMP, RU.EMP + 1.6), talk: talk(219.6, 221.0), blink: blinkAt(t, 1), arms: t > 219.4 && t < 221.4 ? 'up' : undefined }, 0, 40, 440, {});
      } });
    postFx(t, { tone: [255, 244, 228], vig: .4 });
    diaRotulo(t, t0 + .1, t0 + 2.2, dia);
    sustoSello(t, 221.6, 0, 'SUSTOS ESTA SEMANA: 0');
  }
}
/* ---------- la soledad ---------- */
function sceneSoledad(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < SO.COM) {
    const wu = seg(t, ...SO.WALK), path = [[-760, 510], [-300, 510], [300, 510], [0, 470]], k = wu * 3, i = Math.min(2, Math.floor(k)), f = k - i, P0 = path[i], P1 = path[i + 1], fx = lerp(P0[0], P1[0], f), fz = lerp(P0[1], P1[1], f), sat = t > SO.WALK[1];
    const follow = cEnc(fx, 520, 3.2, -70, 40, 120, -85), desk = cEnc(150, 420, 4.0, -60, 40, 160, -85);
    SOL.on = 0; camSet(t < SO.WALK[1] ? follow : camKeys(t, [[SO.WALK[1], desk], [SO.COM, push(desk, 1.1)]]));
    drawOficina(t, { hour: 8.5, items: put_ => {
      for (const z of OF.ROWS) for (const x of OF.COLS) if (!(x === 0 && z === 400)) actor(put_, 'becario', { blink: blinkAt(t, x * .1 + z) }, x - 30, 32, z + 40, { shadow: false, noMark: !(x === 300 && z === 400) });
      actor(put_, 'fermin', { ...(wu > 0 && wu < 1 && f > .15 && f < .85 ? walk(t, .3) : {}), happy: t < 231.0, sad: t > 235.0, wide: win(t, 230.2, 231.4), talk: talk(225.2, 226.2) || talk(227.6, 228.6) || talk(230.2, 231.6) || talk(233.6, 234.8), arms: win(t, 225.0, 226.4) || win(t, 227.4, 228.8) ? 'up' : undefined, blink: blinkAt(t, 1) }, sat ? 0 : fx, sat ? 40 : 0, sat ? 440 : fz, { flip: sat ? true : P1[0] < P0[0] });
      if (sat) put_(399, () => { ssPapeles(-46, 56, 399, 9); ssSello(14, 56, 398, 1); });
    } });
    postFx(t, { tone: [232, 236, 246], vig: .45 });
  } else if (t < SO.CAP) {
    const ru = seg(t, SO.RISE, SO.RISE + 3.6), back = cEnc(420, 840, 2.6, -60, 40, 300, -85), close = cEnc(570, 830, 4.6, -50, 40, 500, -85), alone = cEnc(420, 840, 2.2, -70, 40, 200, -85);
    SOL.on = 0; camSet(t < 241.4 ? camKeys(t, [[SO.COM, cEnc(300, 840, 2.2, -70, 40, 200, -85)], [241.4, back]]) : t < 249.8 ? close : t < SO.RISE ? push(back, 1.04) : camKeys(t, [[SO.RISE, back], [SO.CAP, alone]]));
    drawOficina(t, { comedor: true, hour: 13.05, items: put_ => {
      for (let i = 0; i < 8; i++) { const x0 = -640 + i * 160, x = ru > 0 ? x0 + ru * 1800 : x0; if (x > 900) continue; put_(840, () => ofEspalda(x, ru > 0 ? hop(((t * 2.5) % 1), 4) : 22, 840)); }
      actor(put_, 'becario', { talk: talk(250.2, 252.4), blink: blinkAt(t, 3) }, 500, 0, 790, { flip: true, h: 60, a: ru > 0 ? 1 - ru : 1 });
      actor(put_, 'fermin', { happy: win(t, 241.6, 248.0), arms: win(t, 245.6, 247.6) ? 'up' : undefined, sad: t > 249.6, flat: win(t, 247.6, 249.6), talk: talk(241.8, 244.2) || talk(245.8, 246.8) || talk(253.6, 254.4), blink: blinkAt(t, 1) }, 640, 22, 840, { flip: true });
      put_(900, () => { const p = PJ(640, -58, 900), s = PS(OF.ZB); ctx.fillStyle = 'rgb(140,144,150)'; ctx.fillRect(p[0] - 22 * s, p[1] - 3 * s, 44 * s, 4 * s); ctx.fillStyle = 'rgb(170,166,156)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 9 * s, 3 * s, 0, 0, TAU); ctx.fill(); });
    } });
    postFx(t, { tone: [230, 234, 244], vig: .5 });
  } else {
    const cam = cEnc(110, 300, 3.6, -70, 40, 80, -85);
    SOL.on = 0; camSet(camKeys(t, [[SO.CAP, cam], [SO.END, push(cam, 1.12)]]));
    drawCapsula(t, { night: .8, lamp: 1, clock: '20:47', items: put_ => actor(put_, 'fermin', { sad: true, arms: 'phone', talk: talk(262.4, 263.6) || talk(265.4, 267.4) || talk(268.8, 271.6), blink: blinkAt(t, 1) }, 120, 34, 300, { flip: true }) });
    postFx(t, { tone: [226, 230, 250], vig: .55 });
    fadeTo('#000', seg(t, SO.END - 1.4, SO.END));
  }
}
