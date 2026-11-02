/* =====================================================================
   ¡PROTESTO! · ACTO I · ALMAGRE NUNCA TUVO JUICIO: la plaza (los expedientes de cuac-fu y la Carta), la obra de la sala en tres días,
   el autobús de Rejilla (Su Señoría Fiel y el Fiscal Trizas) y A.L.M.A. (la defensa)
   ===================================================================== */
/* ---------- la plaza por la mañana ---------- */
const PLAZA_PR = { prospero: [-110, 1640], severino: [120, 1630], lola: [-560, 720], hortensia: [-400, 780], tetera: [-250, 700], pipa: [-120, 660], tito: [-40, 668], ramiro: [110, 650], lina: [220, 664],
  fermin: [330, 770], clemencia: [440, 700], beige: [580, 760], duplex: [720, 830], tempano: [-720, 840], tarifa: [-880, 800], botones: [860, 790], caudal: [1000, 850] };
function plazaGentePR(put_, t, f = {}, o = {}) { for (const id in PLAZA_PR) { if ((o.fuera || []).includes(id)) continue; const [x, z] = (o.pos && o.pos[id]) || PLAZA_PR[id], F = { ...(f[id] || {}) };
    if (id === 'ramiro') { vecTP(put_, t, 'ramiro', ramTP(t, F), x, z, { flip: true, after: () => placaTP(x + 4, 20, z - 1, 1) }); continue; }
    vecTP(put_, t, id, { ...(id === 'severino' ? { card: true } : {}), ...(id === 'botones' ? { disp: 'PB' } : {}), ...F }, x, z, { flip: x > 0 }); }
  put_(860, () => baronDraw(t, -1000, 60, 860, { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: true, ...(f.secamanos || {}) }, {})); }
function scenePlazaPR(t) { T_TP = t; SOL.on = 0; const S = QPZA;
  const wide = frh(0, 1500, .5, -400, 40, -360, -400), pros = cuTP('prospero', -110, 1640, .7, { d: 560 }), sev = cuTP('severino', 120, 1630, .85, { d: 420 }), dos = cEnc(0, 1630, 1.5, -100, 40, 900, -140),
    cu = id => cuTP(id, PLAZA_PR[id][0], PLAZA_PR[id][1], id === 'tetera' ? .95 : .82), crowd = cEnc(0, 720, 1.4, -80, 70, 60, -140);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.pros, wide]])], [S.pros, pros], [S.murmullo, crowd], [S.murmullo + 1.4, cu('lola')], [S.murmullo + 2.65, cu('hortensia')], [S.expedientes, sev],
    [S.doyfe, sev], [S.beige, cu('beige')], [S.carta, dos], [S.art1, sev], [S.art12 + 2.2, crowd], [S.juez, cu('tetera')], [S.juez + 1.7, sev], [S.juez + 5.2, cu('clemencia')], [S.rejilla, sev], [S.murmullo2, crowd],
    [S.sala, pros], [S.tres, t2 => camKeys(t2, [[S.tres, pros], [S.tres + .5, push(pros, 1.25)]])], [S.tres + 1.6, push(wide, 1.05)]]));
  fill('#9ec0dc');
  plazaSinHorizonteTP(t, { ren: 1, flag: true, hour: 10, lit: 0, night: 0, items: put_ => {
    plazaGentePR(put_, t, { lola: { wide: win(t, S.murmullo, S.murmullo + 3) }, beige: { happy: true, blush: win(t, S.beige, S.carta) }, prospero: { happy: true, arms: win(t, S.tres, S.tres + 2) ? 'up' : undefined },
      ramiro: { blink: blinkAt(t, 1) }, lina: { happy: true } });
    if (win(t, S.murmullo, S.murmullo + 1.4) || win(t, S.murmullo2, S.murmullo2 + 1.2)) for (const id of ['lola', 'hortensia', 'fermin', 'clemencia']) signoTP(id, {}, PLAZA_PR[id][0], 0, PLAZA_PR[id][1], '?', .9, '255,240,120');
  } });
  postFx(t, { tone: [255, 246, 232], vig: .45 });
  /* los expedientes: seis fichas, una tras otra */ if (win(t, S.montaje, S.montaje + 12.6)) { const u = (t - S.montaje) / 2.1, i = Math.min(5, Math.floor(u)); expedientePR(t, i, u - i); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END));
}
/* ---------- la obra: tres días en la sala ---------- */
function sceneObraPR(t) { T_TP = t; SOL.on = 1; const S = QOBR, d1 = t < S.dia2, d2 = !d1 && t < S.dia3;
  const galW = cEnc(0, 860, 1.12, -90, 40, 40, -150), beigeC = cuTP('beige', 0, 590, .78, { d: 340 }), dupC = cuTP('duplex', 320, 590, .8, { d: 320 }), barC = cEnc(-300, 600, 2.2, -120, 40, 300, -140),
    tempC = cuTP('tempano', 0, 680, .7, { d: 420 }), tarC = cEnc(330, 1230, 2.0, -100, 40, 840, -150), botC = cuTP('botones', SP.SEV.x, SP.SEV.z, .75, { y: SP.SILLA_Y, d: 360 }), cauC = CAMS_PR.caudal(),
    cartel = cEnc(0, SP.ZB, 1.7, -470, -60, 700, -260), pros = cEnc(0, 1150, 1.3, -170, 0, 300, -170);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(galW, .95)], [S.beige, galW]])], [S.beige + .6, beigeC], [S.duplex, dupC], [S.baron, barC], [S.dia2, tempC], [S.tarifa, tarC], [S.dia3, botC], [S.caudal, cauC],
    [S.cartel, t2 => camKeys(t2, [[S.cartel, cartel], [S.cartel + 1.6, cartel]])], [S.cartel + 1.7, pros]]));
  fill('#000');
  if (d1) { const nb = Math.min(8, Math.floor((t - S.A) / .7)); drawGaleriaPR(t, { hour: 11, bancos: nb, torniquete: false, items: put_ => {
      vecTP(put_, t, 'beige', { party: true, happy: true, arms: win(t, S.beige, S.duplex) ? 'point' : undefined }, 0, 590, {}); vecTP(put_, t, 'duplex', { happy: true, print: Math.floor(t * 3) % 2 === 0 }, 320, 590, { flip: true });
      put_(600, () => baronDraw(t, -300, 60, 600, { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: true, blow: win(t, S.baron, S.dia2) }, {}));
      if (win(t, S.baron, S.dia2)) put_(560, () => { for (let i = 0; i < 12; i++) { const u = ((t - S.baron) * 1.4 + i / 12) % 1, p = PJ(-300 + (hsh(i, 1) - .5) * 60, -40 + u * 40, 600 - u * 60), s = PS(600); ctx.strokeStyle = `rgba(255,255,255,${.5 * (1 - u)})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + (hsh(i, 2) - .5) * 30 * s, p[1] + 10 * s); ctx.stroke(); } }); } }); }
  else if (d2 && t < S.tarifa) { drawSalaPR(t, { hour: 12, carpeta: false, items: put_ => { vecTP(put_, t, 'tempano', { happy: true }, 0, 680, {});
      put_(640, () => { for (let i = 0; i < 26; i++) { const u = ((t - S.dia2) * .35 + hsh(i, 1)) % 1, p = PJ(-240 + hsh(i, 2) * 480 + Math.sin(t + i) * 20, -300 + u * 300, 600 + hsh(i, 3) * 200), s = PS(700); ctx.fillStyle = `rgba(230,244,255,${.8 * Math.sin(u * PI)})`; ctx.fillRect(p[0], p[1], 3 * s, 3 * s); } }); } }); }
  else if (d2) { drawGaleriaPR(t, { hour: 15, giro: t * 2.2, items: put_ => { vecTP(put_, t, 'tarifa', {}, 220, 1230, {}); } }); }
  else drawSalaPR(t, { hour: 17, carpeta: false, items: put_ => {
    vecTP(put_, t, 'botones', { happy: !win(t, S.hilo, S.hilo + 2.6), disp: 'PB', arms: win(t, S.timbre, S.timbre + 2) ? 'point' : undefined, wide: win(t, S.hilo, S.hilo + 2.6) }, SP.SEV.x, SP.SEV.z, { flip: true, y: SP.SILLA_Y }); put_(SP.SEV.z + 14, () => sillitaPR(SP.SEV.x, SP.SEV.z));
    if (win(t, S.hilo, S.hilo + 2.6)) put_(1200, () => { for (let i = 0; i < 5; i++) { const u = ((t - S.hilo) * .7 + i / 5) % 1, p = PJ(SP.SEC.x1 - 30 + Math.sin(u * 6 + i) * 30, SP.SEC.top - 10 - u * 160, SP.SEC.z0), s = PS(SP.SEC.z0); ctx.fillStyle = `rgba(255,230,140,${Math.sin(u * PI)})`; ctx.font = `${16 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText(i % 2 ? '♪' : '♫', p[0], p[1]); } });
    caudalDibPR(put_, t, { happy: true });
    if (t > S.cartel - .4) { vecTP(put_, t, 'prospero', { happy: true, arms: win(t, S.cartel, S.cartel + 1.6) ? 'up' : undefined }, -120, 1100, {}); vecTP(put_, t, 'severino', { card: true }, 110, 1100, { flip: true }); }
  } });
  postFx(t, { tone: [255, 244, 228], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); for (const m of [S.dia2, S.dia3]) if (win(t, m - .3, m + .3)) fadeTo('#000', 1 - Math.abs(t - m) / .3);
  if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END));
}
/* ---------- el autobús de Rejilla: domingo a las seis ---------- */
const BUS_PR = { x: 640, z: 1380, door: 0 };
function sceneBusPR(t) { T_TP = t; SOL.on = 0; const S = QBUS, llega = seg(t, S.A + .4, S.bus + 2.8), bx = lerp(2600, BUS_PR.x, 1 - Math.pow(1 - llega, 3)), door = seg(t, S.bus + 3.0, S.bus + 3.6) * (1 - seg(t, S.END - 3, S.END - 2.4)),
    L = SSX.busL ? SSX.busL.L : 1100, dX = bx - L / 2 + 86, fW = seg(t, S.baja - .6, S.fiel - .2), fx = lerp(dX, 380, fW), fz = lerp(1360, 1080, fW), tW = seg(t, S.trizas, S.folleto), tx = lerp(dX, 350, tW), tz = lerp(1360, 1150, tW);
  const wide = frh(200, 1300, .62, -300, 40, -200, -360), fielC = cuTP('fiel', 380, 1080, .62, { d: 360 }), gente = cEnc(-100, 760, 1.5, -80, 70, 120, -140), trizC = cuTP('trizas', 350, 1150, .7, { d: 330 }), ferC = cEnc(300, 1120, 1.8, -90, 60, 760, -140),
    linaC = cuTP('lina', 120, 700, .9), ramC = cuTP('ramiro', 30, 690, .9);
  camSet(planoTP(t, [[S.A, wide], [S.baja, gente], [S.fiel, fielC], [S.trizas, wide], [S.folleto, ferC], [S.frase, trizC], [S.frase + 2.4, ferC], [S.lina, linaC], [S.lina + 3.6, ramC]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 18, lit: .4, night: .12, items: put_ => {
    put_(BUS_PR.z, () => ssBus(t, bx, BUS_PR.z, { dir: -1, door, v: llega < 1 ? 600 : 0, lights: 1, inside: .6 }));
    if (t > S.baja - .6) vecTP(put_, t, 'fiel', { fiel: 0, ...(fW > 0 && fW < 1 ? andarTP(t) : {}), serio: true, talk: hablaTP('fiel', t) }, fx, fz, { shadow: true });
    if (t > S.trizas) vecTP(put_, t, 'trizas', { smug: win(t, S.frase, S.frase + 2.4), tritura: win(t, S.tritura, S.frase) ? seg(t, S.tritura, S.frase) : 0, talk: hablaTP('trizas', t) }, tx, tz, { flip: true });
    for (const [id, x, z, f] of [['lola', -300, 760, {}], ['hortensia', -160, 800, {}], ['fermin', 230, 1110, { happy: win(t, S.folleto, S.tritura), sad: t > S.frase }], ['lina', 120, 700, { wide: win(t, S.lina, S.lina + 1.6) }], ['tetera', -440, 820, {}]])
      vecTP(put_, t, id, f, x, z, { flip: x > 300 });
    vecTP(put_, t, 'ramiro', ramTP(t), 30, 690, { flip: true, after: () => placaTP(34, 20, 689, 1) });
    /* el folleto: de Fermín a Trizas, y triturado */ if (win(t, S.folleto, S.frase)) put_(1121, () => { const u = seg(t, S.folleto + .6, S.tritura), p = PJ(lerp(260, 330, u), -70 - u * 60, 1120), s = PS(1001); ctx.fillStyle = 'rgb(250,230,140)'; ctx.fillRect(p[0] - 9 * s, p[1] - 6 * s, 18 * s, 12 * s); });
    if (win(t, S.tritura, S.frase + 1)) put_(1149, () => { for (let i = 0; i < 10; i++) { const u = ((t - S.tritura) * 1.2 + i / 10) % 1, p = PJ(350 + (hsh(i, 1) - .5) * 40, -20 + u * 20, 1149), s = PS(1149); ctx.fillStyle = 'rgba(250,230,140,.9)'; ctx.fillRect(p[0], p[1], 1.5 * s, 5 * s); } });
  } });
  postFx(t, { tone: [255, 226, 196], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- A.L.M.A., el domingo por la noche: la defensa ---------- */
function sceneAlmaPR(t) { T_TP = t; SOL.on = 1; const S = QALM, bot = seg(t, S.botones - 1.2, S.botones + .4), bx = lerp(520, -260, bot), bz = lerp(620, 860, bot);
  const wide = cEnc(-160, 860, .9, -140, 70, 120, -160), cage = cEnc(-500, 960, 1.9, -80, 50, 520, -130), rosa = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 }), teo = cuTP('teo', -460, 880, .85, { d: 300 }), val = cuTP('valeria', -360, 850, .85, { d: 290 }),
    botC = cuTP('botones', -260, 860, .7, { d: 360 }), ram = cuTP('ramiro', 120, 1110, .95, { d: 260 }), lina = cuTP('lina', 470, 760, .95, { d: 260 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.teo, wide]])], [S.teo, cage], [S.teo + 2.3, rosa], [S.teo + 3.8, val], [S.teo + 5.3, teo], [S.teo + 7.9, val], [S.condicion, rosa], [S.condicion + 2.9, teo],
    [S.botones, botC], [S.botones + 2.1, val], [S.botones + 3.8, botC], [S.miradas, rosa], [S.miradas + 1.8, ram], [S.miradas + 3.6, lina]]));
  fill('#000');
  drawAlma(t, { mode: 'noche', lamps: .9, board: 1, hour: 9, cellOpen: 0, items: put_ => {
    jaulaCosasPR(put_, t); put_(AL.ZB - 3, () => corchoPR(t, 0));
    rosaPR(put_, t, { sad: t < S.condicion, happy: win(t, S.condicion + 2.9, S.botones) });
    vecTP(put_, t, 'teo', { happy: win(t, S.teo + 5.3, S.condicion) || win(t, S.condicion + 2.9, S.botones) }, -460, 880, { flip: true }); vecTP(put_, t, 'valeria', { happy: win(t, S.teo + 3.8, S.condicion) }, -360, 850, { flip: true });
    for (const [x, z] of [[-460, 900], [-360, 870]]) put_(z + 10, () => almaSillaPleg(x, z + 6, [150, 70, 50]));
    if (t > S.botones - 1.2) vecTP(put_, t, 'botones', { happy: true, disp: 'JEFE', ...(bot > 0 && bot < 1 ? andarTP(t) : {}) }, bx, bz, { flip: true, after: () => { const p = PJ(bx + 30, -60, bz - 2), s = PS(bz); ctx.fillStyle = 'rgb(176,136,88)'; ctx.fillRect(p[0] - 14 * s, p[1] - 20 * s, 28 * s, 30 * s); ctx.fillStyle = 'rgb(246,240,224)'; ctx.fillRect(p[0] - 11 * s, p[1] - 17 * s, 22 * s, 18 * s); } });
    vecTP(put_, t, 'ramiro', ramTP(t, { blink: blinkAt(t, 3) }), 120, 1110, { flip: true, after: () => placaTP(116, 20, 1109, 1) });
    vecTP(put_, t, 'lina', { sad: t > S.miradas + 3 }, 470, 760, { flip: true });
  } });
  postFx(t, { tone: [220, 214, 255], vig: .6 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
