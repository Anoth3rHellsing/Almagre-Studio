/* =====================================================================
   LAS GOTERAS SON ETERNAS · ACTO II EN REJILLA (el simulacro y el vestíbulo; la planta 60 vacía y el montacargas; la puerta del búnker)
   ===================================================================== */
/* el equipo de A.L.M.A. que entra en la Torre (id, dx en la fila) */
const EQ_GE = [['ramiro', 0], ['rosa', -110], ['linaI', 110], ['beige', -230], ['secamanos', 230], ['tempano', -350], ['caudal', 350], ['duplex', -470], ['tarifa', 470], ['botones', -590]];
/* ---------- PROTOCOLO 7: el simulacro en Rejilla y el vestíbulo ---------- */
function sceneSimulacroGE(t) { T_TP = t; SOL.on = 0; const S = QSIM, bus = sm(seg(t, S.A, S.bus + 2.2)), bx = lerp(-3600, -2000, bus), alarma = t > S.alarma, enVest = t >= S.arco - .3;
  if (enVest) { /* el vestíbulo: Madame Dúplex entra la primera en el arco escáner; el escáner la copia… y una copiadora copiándose se atasca. Luego pasan todos */
    const A = VE.ARCO, entra = sm(seg(t, S.arco - .3, S.escanea)), dx = lerp(-520, A.x, entra), sc = seg(t, S.escanea, S.copia + .6), atasco = t > S.atasco, aparta = sm(seg(t, S.atasco + .6, S.pasan)), ddx = lerp(dx, A.x + 230, aparta), ddz = lerp(A.z, A.z - 60, aparta), pasa = sm(seg(t, S.pasan, S.END - .2));
    camSet(planoTP(t, [[S.arco - .3, cEnc(-100, 560, 1.0, -120, 70, -60, -170)], [S.escanea, cEnc(A.x, A.z, 2.0, -100, 60, A.z - 420, -140)], [S.copia, cuTP('duplex', A.x, A.z, .9, { d: 300 })], [S.atasco, cEnc(A.x, A.z, 1.7, -130, 60, A.z - 460, -150)], [S.pasan, cEnc(0, 560, 1.0, -120, 70, -60, -170)]])); fill('#000');
    drawVestibuloDR(t, { lift: 0, floor: '0', arco: { scan: atasco ? 0 : (sc > 0 && sc < 1 ? (sc * 3) % 1 : 0), done: false }, items: put_ => {
      vecTP(put_, t, 'duplex', { talk: hablaTP('duplex', t), wide: win(t, S.escanea, S.copia), happy: atasco, ...(entra > 0 && entra < 1 || (aparta > 0 && aparta < 1) ? andarTP(t) : {}) }, ddx, ddz, { flip: aparta > 0 });
      EQ_GE.forEach(([id, dx2], i) => { if (id === 'duplex') return; const fila = i % 3, x0 = -760 + dx2 * .3, x = lerp(x0, lerp(A.x - 20 + fila * 20, 900, clamp(pasa * 1.6 - i * .08)), pasa), z = pasa > 0 && Math.abs(x - A.x) < 120 ? A.z : 360 + fila * 40; vecTP(put_, t, id, { ...(pasa > 0 && pasa < 1 ? andarTP(t + i * .07) : {}), wide: win(t, S.escanea, S.atasco + 1) }, x, z, { flip: false }); });
      for (let i = 0; i < 6; i++) { const u = ((t * .35 + i / 6) % 1), x = lerp(500, -900, u), z = 700 + (i % 2) * 40; vecTP(put_, t, 'becario', { ...andarTP(t), happy: false }, x, z, { flip: true }); } } });
    if (atasco) { const p = toPx(PJ(A.x, -A.h - 13, A.z - 14)), k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (Math.floor(t * 5) % 2 === 0) { ctx.fillStyle = 'rgba(255,60,50,.9)'; ctx.font = `700 ${22 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ATASCO · BANDEJA 2', p[0], p[1] - 10 * k); } ctx.restore(); T0();
      onomaGO(t, S.atasco, 'ATASCO DE PAPEL', .5, .3, '255,210,90'); const a = t - S.atasco; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const x = W * (.5 + (hsh(i, 1) - .5) * Math.min(a, 2.5) * .9), y = H * (.45 - Math.min(a, 2.5) * .25 + hsh(i, 2) * .3 + Math.min(a, 2.5) ** 2 * .15), r = Math.sin(t * 3 + i); if (y > H * 1.1) continue; ctx.fillStyle = 'rgba(250,250,244,.95)'; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillRect(-12 * k, -16 * k, 24 * k, 32 * k); ctx.restore(); } ctx.restore(); T0(); }
    if (sc > 0 && sc < 1 && !atasco) { /* las copias que salen por la ranura: Dúplex en gris, una tras otra */ const k = insK(), p = toPx(PJ(VE.SLOT.x, -80, VE.SLOT.z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < Math.floor(sc * 6); i++) { ctx.fillStyle = 'rgba(236,236,230,.95)'; ctx.fillRect(p[0] - 20 * k + i * 3 * k, p[1] - 40 * k - i * 8 * k, 40 * k, 30 * k); ctx.fillStyle = 'rgba(80,80,90,.6)'; ctx.fillRect(p[0] - 10 * k + i * 3 * k, p[1] - 34 * k - i * 8 * k, 20 * k, 14 * k); } ctx.restore(); T0(); }
    postFx(t, { tone: [230, 232, 236], vig: .4 }); fadeTo('#000', corteGE(t, S.arco - .3)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); return; }
  const wide = cEnc(-300, 1150, .62, -250, 100, -300, -200), cafe = cEnc(-560, 1160, 1.5, -80, 60, 640, -130), val = cuTP('valeria', -470, 1120, 1.0, { d: 260 }), teo = cuTP('teo', -770, 1120, 1.0, { d: 260 }), cont = cEnc(-900, 1000, 1.0, -90, 70, 300, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, wide], [S.alarma, push(wide, 1.06)]])], [S.fila, cafe], [S.gratis, val], [S.saben, teo], [S.lola, cafe], [S.contra, cont]]));
  fill('#000');
  drawRJ(t, { night: .25, power: 1, red: alarma ? .8 : 0, items: put_ => {
    put_(980, () => ssBus(t, bx, 980, { dir: 1, v: bus < 1 ? 600 : 0, door: seg(t, S.contra - .8, S.contra) }));
    put_(1186, () => puestoCafeGE(t, -600, 1186));
    vecTP(put_, t, 'teo', { happy: true, talk: hablaTP('teo', t) }, -770, 1120, { flip: false, after: () => tazaGE(t, -740, -44, 1118, 1, 5, .7) }); vecTP(put_, t, 'valeria', { happy: true, talk: hablaTP('valeria', t) }, -470, 1120, { flip: true, after: () => tazaGE(t, -500, -44, 1118, 1, 6, .7) });
    /* los becarios: salen en fila con el mismo paso; luego hacen cola en el puesto sin saber qué hacer */ if (alarma) for (let i = 0; i < 12; i++) { const u = clamp((t - S.alarma) * .32 - i * .09), x = lerp(1500, -330 + i * 72, sm(u)), z = 1110 - (i % 2) * 10; if (u <= 0) continue; vecTP(put_, t, 'becario', { ...(u < 1 ? andarTP(t) : {}), wide: u >= 1 && t > S.gratis }, x, z, { flip: true }); }
    /* el equipo baja del autobús y va contra la corriente */ if (t > S.contra - .2) { const c = sm(seg(t, S.contra - .2, S.arco - .3)); EQ_GE.forEach(([id, dx], i) => { const x = lerp(bx + 300 + dx * .3, bx + 1500 + dx * .5, c), z = 900 + (i % 2) * 30; vecTP(put_, t, id, { ...andarTP(t + i * .07) }, x, z, { flip: false }); }); }
  } });
  if (alarma) { const ph = (t - S.alarma) % .8 < .4; if (ph) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,60,50,.06)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
  postFx(t, { tone: [226, 230, 236], vig: .4 }); fadesGE(t, S, .8, 0); }
/* ---------- LA PLANTA 60, VACÍA; el montacargas ---------- */
function scenePlanta60GE(t) { T_TP = t; SOL.on = 0; const S = QP60, enSot = t >= S.sotano - .2;
  if (enSot) { const baja = sm(seg(t, S.baja, S.END - .2)), y = -baja * 330;
    camSet(planoTP(t, [[S.sotano - .2, cEnc(0, 900, .9, -120, 80, 100, -170)], [S.bajaron, cuTP('caudal', 120, 960, .85, { d: 330 })], [S.baja, t2 => camKeys(t2, [[S.baja, cEnc(0, 1000, 1.2, -100, 80, 500, -200)], [S.END, cEnc(0, 1000, 1.2, 140, 80, 500, -60)]])]])); fill('#000');
    drawSotano(t, { lift: 1 + baja, gate: seg(t, S.baja - .6, S.baja), items: put0 => { const yl = PJ(0, 0, 1040)[1], put_ = (z, fn) => put0(z, () => { if (baja <= 0) return fn(); ctx.save(); ctx.beginPath(); ctx.rect(-SW * 4, -99999, SW * 8, 99999 + yl); ctx.clip(); fn(); ctx.restore(); }); EQ_GE.slice(0, 7).forEach(([id, dx], i) => { const sube = sm(seg(t, S.sotano, S.bajaron)), x = lerp(dx * .6, (i - 3) * 42, sube), z = lerp(600, 1050 + (i % 3) * 14, sube); vecTP(put_, t, id, { wide: t > S.baja, ...(sube < 1 ? andarTP(t + i * .1) : {}), sad: id === 'caudal' }, x, z, { y, flip: false }); }); } });
    postFx(t, { tone: [220, 214, 200], vig: .6 }); fadeTo('#000', corteGE(t, S.sotano - .2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); return; }
  const wide = cEnc(0, 500, .95, -120, 80, -200, -170), mesa = cEnc(0, 620, 2.4, -60, 60, 300, -130), bei = cuTP('beige', -150, 200, .95, { d: 260 }), lin = cuTP('linaI', 120, 220, 1.1, { d: 230 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, wide], [S.vacia, push(wide, 1.05)]])], [S.vacia + 1.4, mesa], [S.nopuede, bei], [S.oigo, lin], [S.muy, t2 => camKeys(t2, [[S.muy, lin], [S.sotano, push(lin, 1.15)]])]]));
  fill('#000');
  drawJunta(t, { screen: (g, w, h) => { g.fillStyle = 'rgb(20,22,30)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,80,60,.8)'; g.font = `${h * .18}px "Space Mono", monospace`; g.textAlign = 'center'; g.fillText('SIMULACRO EN CURSO', w / 2, h / 2); }, items: put_ => {
    put_(641, () => { for (const x of [-60, 0, 60]) tazaGE(t, x, JU.TABLE.top, 640, 1.1, x, 1); });
    EQ_GE.slice(0, 7).forEach(([id, dx], i) => { const x = [0, -150, 120, -280, 260, -400, 380][i], z = [260, 200, 220, 160, 180, 120, 140][i]; vecTP(put_, t, id, { wide: win(t, S.nopuede, S.oigo) }, x, z, { flip: x > 0, after: id === 'linaI' && t > S.oigo - .4 ? () => auricularManoPQ('linaI', {}, x, 0, z, { flip: true }) : null }); });
  } });
  postFx(t, { tone: [214, 216, 230], vig: .55 }); fadesGE(t, S, .8, 0); }
/* ---------- LA PUERTA DEL BÚNKER: las tarjetas, el Protocolo 7 y Fermín ---------- */
const PUE_GE = { ram: [0, 1560], rosa: [-130, 1560], bar: [245, 1500], bei: [-200, 1420], lina: [-40, 1420], cau: [110, 1420], tem: [230, 1440] };
function scenePuertaGE(t) { T_TP = t; SOL.on = 0; const S = QPUE, P = PUE_GE, fer = sm(seg(t, S.montacargas, S.toca - .2)), fz = lerp(600, 1480, fer), fx = lerp(0, 60, fer), ap = sm(seg(t, S.aparta, S.aparta + 1.2)), aRx = lerp(P.ram[0], -255, ap), aRz = lerp(P.ram[1], 1640, ap);
  const va = sm(seg(t, S.tiembla - .4, S.tiembla + .6)), ferX = lerp(fx, 160, va), ferZ = lerp(fz, 1660, va), tiembla = t > S.tiembla && t < S.nohesido, abre = sm(seg(t, S.nohesido - .1, S.nohesido + 1.6));
  const msg = win(t, S.rosa, S.baron) ? ['DENEGADO', [255, 70, 60]] : win(t, S.baron, S.cero) ? ['DE BAJA', [255, 70, 60]] : win(t, S.cero, S.protocolo) ? ['ERROR', [255, 70, 60]] : t > S.nohesido ? ['ABIERTO', [80, 240, 120]] : ['', [255, 70, 60]];
  const wide = cEnc(0, 1500, 1.0, -120, 80, 250, -170), puerta = cEnc(60, 1760, 1.7, -150, 60, 1150, -160), bei = cuTP('beige', ...P.bei, .95, { d: 260 }), lin = cuTP('linaI', ...P.lina, 1.0, { d: 230 }), cau = cuTP('caudal', ...P.cau, .85, { d: 330 }), ram = cuTP('ramiro', aRx, aRz, 1.0, { d: 230 }), fe = cuTP('fermin', ferX, ferZ, 1.0, { d: 240 }), cart = cEnc(0, 1450, .9, -120, 80, 300, -170);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.pasillo, wide]])], [S.noexiste, bei], [S.existe, lin], [S.tarjetas, puerta], [S.cero, cau], [S.protocolo, puerta], [S.nadie, bei], [S.tiempo, lin], [S.duda, ram], [S.montacargas, cart], [S.toca, fe], [S.salto, fe], [S.aparta, ram], [S.tiembla, puerta], [S.nohesido, fe], [S.sido, lin], [S.cuac, ram], [S.gracias, fe], [S.esgracias, t2 => camKeys(t2, [[S.esgracias, wide], [S.END, push(wide, 1.08)]])]]));
  fill('#000');
  drawBunkerGE(t, { fin: 'redonda', open: abre, wheel: tiembla ? t * 4 : abre * 6, red: 1 - abre * .5, lector: { msg: msg[0], col: msg[1] }, items: put_ => {
    const fR = ramTP(t, { sad: win(t, S.duda, S.montacargas), ...(ap > 0 && ap < 1 ? waddle(t, .12) : {}) }); vecTP(put_, t, 'ramiro', fR, aRx, aRz, { flip: false, after: () => vendaGE('ramiro', fR, aRx, 0, aRz, {}) });
    vecTP(put_, t, 'rosa', { worry: t > S.tarjetas && t < S.nohesido }, ...P.rosa, { flip: false }); vecTP(put_, t, 'secamanos', { sad: win(t, S.baron, S.protocolo) }, ...P.bar, { flip: true });
    vecTP(put_, t, 'beige', { sad: win(t, S.nadie, S.montacargas) }, ...P.bei, { flip: false }); vecTP(put_, t, 'linaI', { happy: t > S.sido }, ...P.lina, { flip: true }); vecTP(put_, t, 'caudal', {}, ...P.cau, { flip: true }); vecTP(put_, t, 'tempano', {}, ...P.tem, { flip: true });
    if (fer > 0) vecTP(put_, t, 'fermin', { worry: t < S.nohesido, sweat: t < S.nohesido, wide: win(t, S.nohesido, S.sido), happy: t > S.gracias, ...((fer < 1 || (va > 0 && va < 1)) ? andarTP(t) : {}) }, ferX + (tiembla ? Math.sin(t * 70) * 3 : 0), ferZ, { flip: false });
  } });
  /* las tarjetas en el lector, en inserto */ if (win(t, S.rosa + .2, S.baron)) lectorInsertoGE(t, pulsoTP(t, S.rosa + .2, S.baron, .2, .2), ['ACCESO DENEGADO', 'ORGANISMO DISUELTO'], 'A.G.U.A. · ROSA MIJARES · JEFA');
  if (win(t, S.baron + .2, S.cero)) lectorInsertoGE(t, pulsoTP(t, S.baron + .2, S.cero, .2, .2), ['ACCESO DENEGADO', 'EMPLEADO DADO DE BAJA'], 'SINERGIA · PLANTA 40 · B. SECAMANOS');
  if (win(t, S.ceroE - .4, S.protocolo)) lectorInsertoGE(t, pulsoTP(t, S.ceroE - .4, S.protocolo, .2, .2), ['ERROR', 'COMBINACIÓN 0-0-0 NO VÁLIDA'], 'TECLADO · SIN TARJETA');
  if (tiembla && t > S.tiembla + 1.2) onomaGO(t, S.tiembla + 1.2 + Math.floor((t - S.tiembla - 1.2) / .5) * .5, 'tic', .6, .45, '255,240,200');
  if (t > S.nohesido - .2 && t < S.nohesido + .8) onomaGO(t, S.nohesido - .2, '¡CLAC!', .5, .32, '120,255,160');
  postFx(t, { tone: [236, 214, 214], vig: .6 }); fadesGE(t, S); }
