/* =====================================================================
   CAPITÁN NIEBLA · EL MOTIVO (el muelle al amanecer), EL EPÍLOGO (una semana después, al atardecer) Y EL CARTEL
   ===================================================================== */
const MOT_T = { CASETA: [574.2, 576.4], LAGRIMA: 586.4 }, EPI_T = { SUELDA: 605.8, SECA: 609.2, COPIA: 612.6, BOTON: 616.0, DEVUELVE: 619.2, SELLO: 622.4, PULSA: 629.0, VITORES: 633.2 };
DLG.push(
  { t: 552.0, who: 'lina', txt: '¿Por qué?', face: {}, hold: .3 },
  { t: 554.4, who: 'capitan', mood: 'lento', txt: 'Yo era la sirena del puerto.', face: { sad: true, dent: true }, hold: .1 },
  { t: 558.0, who: 'capitan', mood: 'lento', txt: 'Cuando había niebla, sonaba...', face: { sad: true, dent: true }, hold: .1 },
  { t: 561.4, who: 'capitan', mood: 'lento', txt: '...para que los barcos volvieran a casa.', face: { sad: true, dent: true }, hold: .3 },
  { t: 565.2, who: 'capitan', mood: 'lento', txt: 'Cerraron el puerto.', face: { sad: true, dent: true }, hold: .1 },
  { t: 567.8, who: 'capitan', mood: 'lento', txt: 'Nadie volvió a hacerme sonar.', face: { sad: true, dent: true }, hold: .2 },
  { t: 571.2, who: 'capitan', mood: 'lento', txt: 'Me quedé sin voz.', face: { sad: true, dent: true, blink: true }, hold: .5 },
  { t: 576.6, who: 'capitan', mood: 'lento', txt: 'En la niebla, todo suena más cerca.', face: { sad: true, dent: true }, hold: .2 },
  { t: 580.6, who: 'capitan', mood: 'lento', txt: 'Solo quería...', face: { sad: true, dent: true }, hold: .1 },
  { t: 583.2, who: 'capitan', mood: 'lento', txt: '...que el pueblo sonara cerca de mí.', face: { sad: true, dent: true }, hold: .5 },
  { t: 590.4, who: 'ramiro', mood: 'tecnico', txt: 'Agua pasada no mueve molino.', face: { spy: true }, hold: .3 },
  { t: 594.0, who: 'lina', txt: '¡Es el lema de A.L.M.A.!', face: { happy: true }, hold: .2 },
  { t: 596.8, who: 'ramiro', mood: 'tecnico', txt: 'Hay sitio.', face: { spy: true }, hold: .3 },
  { t: 599.0, who: 'capitan', mood: 'lento', txt: '...¿Para mí?', face: { wide: true, dent: true }, hold: .2 },
  { t: 601.2, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true }, hold: .4 },
  /* el epílogo */
  { t: EPI_T.SUELDA + .2, who: 'tetera', txt: 'Un poquito de estaño...', face: {}, hold: .1 },
  { t: EPI_T.SECA + .2, who: 'secamanos', txt: 'Aire caliente. Adiós, óxido.', face: { happy: true }, hold: .1 },
  { t: EPI_T.COPIA + .2, who: 'duplex', txt: 'Una válvula nueva. Copiada, querido.', face: { happy: true }, hold: .1 },
  { t: EPI_T.BOTON + .2, who: 'botones', mood: 'prisa', txt: '¡Su botón, monsieur!', face: { happy: true }, hold: .1 },
  { t: EPI_T.DEVUELVE + .2, who: 'caudal', mood: 'lento', txt: 'Lo custodiado... devuelto.', face: { happy: true }, hold: .1 },
  { t: EPI_T.SELLO + .4, who: 'beige', txt: 'Archivado.', face: { happy: true }, hold: .3 },
  { t: 625.8, who: 'capitan', txt: '¿Puedo...?', face: { rust: 0, shine: true }, hold: .2 },
  { t: 627.4, who: 'ramiro', mood: 'tecnico', txt: 'Adelante.', face: { spy: true }, hold: .2 },
  { t: 635.0, who: 'tito', mood: 'prisa', txt: '¡Otra vez!', face: { happy: true }, hold: .3 },
  { t: 639.0, who: 'lina', txt: '¿Y ahora qué hará, Capitán?', face: { happy: true }, hold: .2 },
  { t: 642.0, who: 'capitan', txt: 'Niebla para el teatro.', face: { rust: 0, happy: true }, hold: .2 },
  { t: 645.0, who: 'capitan', txt: 'Y cuando haya niebla de verdad...', face: { rust: 0 }, hold: .1 },
  { t: 648.0, who: 'capitan', txt: '...sonaré.', face: { rust: 0, happy: true }, hold: .3 },
  { t: 650.6, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true }, hold: .4 });
LABELS.push({ t0: MOT.A + .6, t1: MOT.A + 4.4, big: '5:40', small: 'EL MUELLE VIEJO', col: '#ffd8c0' }, { t0: EPI_CN.A + .6, t1: EPI_CN.A + 4.6, big: '19:30', small: 'UNA SEMANA DESPUÉS', col: '#ffe0a0' });
/* lo robado, en fila dentro de la caseta, como un público (la campana, el silbato, la campanilla del pase, el timbre, la del farolero) */
function tesoroCN(dx0, dx1, F) { const z = F + 20, y = MU.y, s = PS(z);
  const L = [[dx0 + 10, 'campana'], [dx0 + 30, 'silbato'], [dx0 + 46, 'campanilla'], [dx0 + 62, 'timbre'], [dx0 + 78, 'campanilla']];
  L.forEach(([x, k]) => { const p = PJ(x, y - 4, z);
    if (k === 'campana') { ctx.fillStyle = 'rgb(196,150,60)'; ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1] - 30 * s); ctx.quadraticCurveTo(p[0] - 9 * s, p[1] - 10 * s, p[0] - 16 * s, p[1]); ctx.lineTo(p[0] + 16 * s, p[1]); ctx.quadraticCurveTo(p[0] + 9 * s, p[1] - 10 * s, p[0] + 5 * s, p[1] - 30 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(240,200,110)'; ctx.fillRect(p[0] - 10 * s, p[1] - 18 * s, 3 * s, 14 * s); }
    else if (k === 'silbato') { ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillRect(p[0] - 6 * s, p[1] - 6 * s, 12 * s, 6 * s); ctx.fillStyle = 'rgb(230,80,80)'; ctx.fillRect(p[0] - 1 * s, p[1] - 10 * s, 2 * s, 4 * s); }
    else if (k === 'timbre') { ctx.fillStyle = 'rgb(214,40,40)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 5 * s, 5 * s, PI, 0); ctx.fill(); ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(p[0] - 7 * s, p[1] - 4 * s, 14 * s, 4 * s); }
    else campanillaCN(0, x, -y + 18, z, .9); }); T0(); }
/* las chispas del soldador */
function chispasCN(t, x, y, z, k = 1) { if (k <= .01) return; const s = PS(z); for (let i = 0; i < 12; i++) { const a = ((t * 3 + hsh(i, 1)) % 1), an = -PI / 2 + (hsh(i, 2) - .5) * 2.2, p = PJ(x + Math.cos(an) * a * 50, -(y + Math.sin(-an) * a * 50 - a * a * 40), z - 1); ctx.fillStyle = `rgba(255,${200 + 50 * hsh(i, 3) | 0},120,${k * (1 - a)})`; ctx.fillRect(p[0] - 1.5 * s, p[1] - 1.5 * s, 3 * s, 3 * s); } LGT(...PJ(x, -y, z), 90 * s, '255,210,140', .6 * k); }
/* el sello de CASO CERRADO (inserto) */
function insSelloCN(t, a, u) { const k = insK(); fill('#2a2420'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.04);
  ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-380 * k, -260 * k, 760 * k, 520 * k); ctx.fillStyle = 'rgb(60,60,80)'; ctx.font = `${44 * k}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('A.L.M.A. · EXPEDIENTE 001', -340 * k, -190 * k);
  ctx.font = `${30 * k}px "Space Mono", monospace`; ['Asunto: la niebla de Almagre', 'Sospechoso: la sirena del puerto (1952)', 'Lo robado: devuelto', 'Destino: A.L.M.A.'].forEach((s, i) => ctx.fillText(s, -340 * k, (-110 + i * 56) * k));
  if (u > 0) { const sc = 1 + 2 * (1 - sm(clamp(u * 3))); ctx.save(); ctx.translate(120 * k, 150 * k); ctx.rotate(-.18); ctx.scale(sc, sc); ctx.globalAlpha = a * Math.min(1, u * 4); ctx.strokeStyle = 'rgb(200,40,50)'; ctx.lineWidth = 8 * k; ctx.strokeRect(-200 * k, -56 * k, 400 * k, 112 * k); ctx.fillStyle = 'rgb(200,40,50)'; ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASO CERRADO', 0, 4 * k); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneMotivo(t) { T_TP = t; T_CN = t; SOL.on = 0; PYX.sinMuelle = true; const Z = 2520, CP = { x: 1510, z: 2490 };
  const wide = frh(400, Z, .7, -220, 90, -300, 1300), cap = cuTP('capitan', CP.x, CP.z, .85, { y: MU.PY, d: 300 }), lina = cuTP('lina', 1300, Z + 40, .9, { y: MU.PY, d: 300 }), ram = cuTP('ramiro', 1390, Z + 20, .9, { y: MU.PY, d: 300 }),
    dos = frh(1420, Z, 1.6, -170, 80, -200, 1950), caseta = frh(MU.CAS.x0 + 75, MU.CAS.z0, 2.2, -150, 120, -170, 2150);
  camSet(planoTP(t, [[MOT.A, t2 => camKeys(t2, [[MOT.A, push(wide, .92)], [551.8, wide]])], [551.8, lina], [554.2, cap], [565.0, dos], [567.6, cap], [MOT_T.CASETA[0], caseta], [MOT_T.CASETA[1], cap], [MOT_T.LAGRIMA, lina], [590.2, ram], [593.8, lina], [596.6, ram], [598.8, cap], [601.0, t2 => camKeys(t2, [[601, dos], [MOT.END, push(wide, 1.1)]])]]));
  fill('#000');
  drawPlaya(t, { ren: .25, sunset: .78, umbrellas: false, items: put_ => {
    muelleCN(put_, t, { ren: .1, lamps: [0, 0, 0, 0], caseta: 'tesoro', delante: false, dentro: tesoroCN, bolardos: false });
    put_(CP.z, () => { pxDraw('capitan', { rust: 1, dent: true, sad: t < 598.8, wide: t > 598.8, talk: hablaTP('capitan', t), blink: win(t, 571.2, 572.6) }, CP.x, MU.PY, CP.z, { flip: true }); posMark('capitan', CP.x, MU.PY, CP.z, ALTO.capitan); });
    const lf = { sad: win(t, MOT_T.LAGRIMA, 593.8), happy: win(t, 593.8, 596.6) }; vecTP(put_, t, 'lina', lf, 1300, Z + 40, { y: MU.PY, after: () => { cajitaCN(t, 1318, MU.PY + 22, Z + 38, { open: 0, k: .9 }); if (t > MOT_T.LAGRIMA) lagrimaTP('lina', lf, 1300, MU.PY, Z + 40, t - MOT_T.LAGRIMA, { vel: .3 }); } });
    vecTP(put_, t, 'ramiro', ramTP(t), 1390, Z + 20, { y: MU.PY, after: () => placaTP(1394, MU.PY + 20, Z + 19, 1) });
    put_(Z + 60, () => baronDraw(t, 1150, MU.PY + 70, Z + 60, { happy: t > 594 }, { jet: .12 })); },
    fx: () => { /* el alba: un velo rosado y frío */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(214,200,224)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } });
  postFx(t, { tone: [255, 236, 236], vig: .5 }); fadeTo('#000', 1 - seg(t, MOT.A, MOT.A + 1.2)); if (t > MOT.END - .8) fadeTo('#000', seg(t, MOT.END - .8, MOT.END));
}
/* ---------- el epílogo: una semana después, al atardecer ---------- */
const EPI_FILA = [['tetera', 1330, 2540], ['secamanos', 1210, 2580], ['duplex', 1080, 2550], ['botones', 950, 2580], ['caudal', 820, 2550], ['beige', 690, 2580], ['pipa', 560, 2530], ['tito', 470, 2560], ['anselmo', 360, 2530]];
function sceneEpilogoCN(t) { const a = t - EPI_T.SELLO; if (a > 0 && a < 2.6) { insSelloCN(t, Math.min(1, a * 4, (2.6 - a) * 4), a - .5); return; }
  T_TP = t; T_CN = t; SOL.on = 0; PYX.sinMuelle = true; const Z = 2520, CP = { x: MU.PEANA.x, z: MU.PEANA.z };
  const wide = frh(800, Z, .6, -260, 110, -320, 1200), cap = cuTP('capitan', CP.x, CP.z, .8, { y: MU.PY + 30, d: 300 }), at = id => { const [, x, z] = EPI_FILA.find(e => e[0] === id); return cuTP(id, x, z, .8, { y: MU.PY + (id === 'secamanos' ? 60 : id === 'tetera' ? 0 : 0), d: 320 }); },
    bahia = frh(1500, 2600, .42, -300, 150, -420, 1000), lina = cuTP('lina', 1640, Z + 60, .9, { y: MU.PY, d: 300 }), ram = cuTP('ramiro', 1750, Z + 60, .9, { y: MU.PY, d: 300 }), dos = frh(1560, Z, 1.4, -190, 90, -220, 1900), tito = cuTP('tito', 470, 2560, .85, { y: MU.PY, d: 300 });
  camSet(planoTP(t, [[EPI_CN.A, t2 => camKeys(t2, [[EPI_CN.A, push(wide, .92)], [EPI_T.SUELDA, wide]])], [EPI_T.SUELDA, at('tetera')], [EPI_T.SECA, at('secamanos')], [EPI_T.COPIA, at('duplex')], [EPI_T.BOTON, at('botones')], [EPI_T.DEVUELVE, at('caudal')],
    [EPI_T.SELLO + 2.6, cap], [627.2, ram], [EPI_T.PULSA - .4, cap], [EPI_T.PULSA + 1.0, t2 => camKeys(t2, [[EPI_T.PULSA + 1, bahia], [EPI_T.VITORES + 1.6, push(bahia, 1.08)]])], [634.8, tito], [638.8, lina], [641.8, cap], [650.4, ram], [652.4, t2 => camKeys(t2, [[652.4, dos], [EPI_CN.END, push(wide, .95)]])]]));
  fill('#000');
  const shine = seg(t, EPI_T.SELLO, EPI_T.SELLO + 2.6), rust = shine > .5 ? 0 : 1, pulsa = t > EPI_T.PULSA, sonando = win(t, EPI_T.PULSA, EPI_T.PULSA + 4) || win(t, 636.4, 637.6);
  drawPlaya(t, { ren: .8, sunset: 1, umbrellas: false, items: put_ => {
    muelleCN(put_, t, { ren: .7, lamps: [1, 1, 1, 1], caseta: 'cerrada', delante: false, bolardos: false });
    put_(CP.z - 1, () => { pxDraw('capitan', { rust, shine: rust === 0, happy: pulsa || win(t, 620, 625), talk: hablaTP('capitan', t) || sonando, wide: win(t, EPI_T.PULSA + .1, EPI_T.PULSA + 1) }, CP.x, MU.PY + 30, CP.z - 1, { flip: true }); posMark('capitan', CP.x, MU.PY + 30, CP.z, ALTO.capitan);
      if (sonando) vaporBocinaCN(t, CP.x - 50, MU.PY + 60, CP.z, -1, .5, '255,236,220');
      chispasCN(t, CP.x - 30, MU.PY + 50, CP.z, win(t, EPI_T.SUELDA, EPI_T.SECA) ? 1 : 0);
      if (win(t, EPI_T.SECA, EPI_T.COPIA)) hotJet(t, 1240, MU.PY + 60, 2560, .7, { ang: -PI / 2, len: 240, w: 40 }); });
    for (const [id, x, z] of EPI_FILA) {
      if (id === 'secamanos') { put_(z, () => baronDraw(t, x, MU.PY + 60, z, { happy: true, wide: win(t, EPI_T.SECA, EPI_T.SECA + .5) }, { jet: .15 })); continue; }
      const f = { happy: true, ...(id === 'duplex' ? { print: win(t, EPI_T.COPIA, EPI_T.COPIA + 2) } : {}), ...(id === 'botones' ? { disp: 'OK', arms: win(t, EPI_T.BOTON, EPI_T.BOTON + 3) ? 'point' : undefined } : {}), ...(id === 'caudal' ? { open: win(t, EPI_T.DEVUELVE, EPI_T.DEVUELVE + 3) } : {}) };
      vecTP(put_, t, id, f, x, z, { y: MU.PY, after: () => { if (id === 'pipa' && t > EPI_T.DEVUELVE + 1) cajitaCN(t, x + 16, MU.PY + 20, z - 2, { open: 1, play: 1, k: .8 }); if (id === 'anselmo') pertigaCN(t, x, MU.PY, z, .3, { flame: 0, bell: t > EPI_T.DEVUELVE + 1, ring: t > EPI_T.DEVUELVE + 1 ? .4 : 0 }); } }); }
    vecTP(put_, t, 'lina', { happy: true }, 1640, Z + 60, { y: MU.PY, flip: true }); vecTP(put_, t, 'ramiro', ramTP(t), 1750, Z + 60, { y: MU.PY, flip: true, after: () => placaTP(1746, MU.PY + 20, Z + 59, 1) });
    /* el sonido sobre la bahía: ondas en el agua */ if (sonando) put_(9000, () => { for (let j = 0; j < 4; j++) { const r = ((t - EPI_T.PULSA) * .7 + j / 4) % 1, c = PJ(CP.x, 0, 4000), s = PS(4000); ctx.strokeStyle = `rgba(255,236,210,${.45 * (1 - r)})`; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], r * 3000 * s, r * 400 * s, 0, 0, TAU); ctx.stroke(); } }); },
    fx: () => {} });
  if (win(t, EPI_T.PULSA, EPI_T.PULSA + 3.2)) ono('BUUUUOOOOO', t, EPI_T.PULSA, CP.x - 200, MU.PY + 260, CP.z, '#ffe6b0', 3.2);
  postFx(t, { tone: [255, 236, 214], vig: .45 }); fadeTo('#000', 1 - seg(t, EPI_CN.A, EPI_CN.A + 1)); if (t > EPI_CN.END - .8) fadeTo('#000', seg(t, EPI_CN.END - .8, EPI_CN.END));
}
/* ---------- el cartel: el título sobre la niebla y el próximo episodio, con burbujas ---------- */
function sceneCartelCN(t) { T_CN = t; const k = insK(), a = t - CAR_CN.A; fill('#0e1426');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const T = tintCN('120,136,180'); ctx.globalAlpha = .6; ctx.drawImage(T, -W * .2 - a * 20 * k, H * .45, W * 1.6, H * .7); ctx.globalAlpha = .4; ctx.drawImage(T, -W * .4 + a * 14 * k, H * .25, W * 1.8, H * .8);
  /* las burbujas del próximo villano */ ctx.globalAlpha = 1; for (let i = 0; i < 26; i++) { const u = ((a * .12 + hsh(i, 1)) % 1), x = W * hsh(i, 2) + Math.sin(a * 2 + i) * 14 * k, y = H * (1.05 - u * 1.2), r = (6 + hsh(i, 3) * 18) * k; ctx.strokeStyle = `rgba(190,230,255,${.6 * clamp((a - 6) / 1.5)})`; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,255,255,${.5 * clamp((a - 6) / 1.5)})`; ctx.fillRect(x - r * .4, y - r * .5, r * .25, r * .25); }
  ctx.restore(); T0();
  titleText('CAPITÁN NIEBLA', W / 2, H * .36, 150 * k, '#eef2ff', { a: clamp(a / 1) * (1 - .4 * clamp((a - 6) / 1)) });
  titleText('una aventura de Ramiro Lagos y A.L.M.A.', W / 2, H * .5, 44 * k, '#ffd28a', { a: clamp((a - 1.2) / .8), font: '"Caveat", cursive', weight: 700 });
  titleText('RAMIRO LAGOS VOLVERÁ EN', W / 2, H * .68, 42 * k, '#eef2ff', { a: clamp((a - 6.4) / .8), spacing: 4 * k });
  titleText('«EL CONDE BURBUJA»', W / 2, H * .78, 76 * k, '#bfe8ff', { a: clamp((a - 7.4) / .8) });
  fadeTo('#000', 1 - seg(t, CAR_CN.A, CAR_CN.A + .6)); if (t > CAR_CN.END - 1.4) fadeTo('#000', seg(t, CAR_CN.END - 1.4, CAR_CN.END));
}
