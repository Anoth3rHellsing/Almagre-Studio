/* =====================================================================
   CAPITÁN NIEBLA · EL CUARTEL (A.L.M.A., 9:00): llaman los vecinos con la niebla, «¿Jefe?», «Vamos», Rosa en la jaula abierta
   (las cartas y el expediente del puerto viejo), la Tetera y la libreta de Lina. También sirve para «El invento» (de noche).
   ===================================================================== */
const ALM_CN = { RAM: { x: -40, z: 600 }, LINA: { x: -230, z: 560 }, ROSA: { x: -630, z: 1030 }, VIL: { beige: [-170, 960, true], botones: [-30, 1010, false], tempano: [130, 950, true], duplex: [530, 950, true], caudal: [250, 1060, true] }, SEC: [300, 900] };
const CUA_T = { TOC: 126.6, LINA: [128.4, 131.0], ENTRAN: [131.0, 134.0], FEDORA: 143.0, JAULA: 145.6, TETERA: 175.0, SALEN: [184.0, 191.0] };
DLG.push(
  { t: 128.6, who: 'lina', mood: 'prisa', txt: '¡Voy!', face: { happy: true }, hold: .1 },
  { t: 133.0, who: 'prospero', mood: 'prisa', txt: '¡A.L.M.A.! ¡Nos están robando el pueblo!', face: { wide: true }, hold: .2 },
  { t: 136.6, who: 'anselmo', mood: 'bajito', txt: 'Ojos. En la niebla. Dos.', face: {}, hold: .3 },
  { t: 140.0, who: 'lina', txt: '¿Jefe?', face: {}, hold: .4 },
  { t: 143.6, who: 'ramiro', mood: 'tecnico', txt: 'Vamos.', face: { spy: true }, hold: .5 },
  { t: 146.4, who: 'rosa', mood: 'bajito', txt: 'Las del presupuesto las tengo aquí.', face: {}, hold: .1 },
  { t: 149.6, who: 'rosa', mood: 'bajito', txt: 'Las del Grifo se quedaron en mi cajón.', face: { sad: true }, hold: .2 },
  { t: 153.0, who: 'lina', txt: '¿Eh?', face: { wide: true }, hold: .1 },
  { t: 154.4, who: 'rosa', txt: 'Nada. Cosas mías.', face: {}, hold: .3 },
  { t: 157.4, who: 'rosa', txt: 'Lagos.', face: {}, hold: .2 },
  { t: 159.2, who: 'rosa', txt: 'Esa niebla ya la vi una vez.', face: {}, hold: .1 },
  { t: 162.0, who: 'rosa', txt: 'En un expediente del puerto viejo.', face: {}, hold: .3 },
  { t: 165.4, who: 'ramiro', mood: 'tecnico', txt: '¿El puerto?', face: { spy: true }, hold: .2 },
  { t: 167.6, who: 'rosa', txt: 'Cerró hace veinte años.', face: {}, hold: .1 },
  { t: 170.2, who: 'rosa', txt: 'Caso cerrado.', face: {}, hold: .4 },
  { t: 172.6, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: { spy: true }, hold: .4 },
  { t: 175.4, who: 'tetera', mood: 'prisa', txt: '¡Jefe! Yo voy pensando en algo.', face: {}, hold: .2 },
  { t: 178.8, who: 'ramiro', mood: 'tecnico', txt: 'Agente. Libreta.', face: { spy: true }, hold: .2 },
  { t: 181.0, who: 'lina', mood: 'prisa', txt: '¡Sí, jefe!', face: { happy: true }, hold: .3 });
LABELS.push({ t0: CUA.A + .6, t1: CUA.A + 4.4, big: '9:00', small: 'A.L.M.A.', col: '#ffe0b0' });
/* la caja de cartas de Rosa (cartón con sobres asomando) y la carta que tiene en la mano */
function cajaCartasCN(t, x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(176,140,96)'; ctx.fillRect(p[0] - 22 * s, p[1] - 18 * s, 44 * s, 18 * s); ctx.fillStyle = 'rgb(150,116,76)'; ctx.fillRect(p[0] - 22 * s, p[1] - 18 * s, 44 * s, 3 * s);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 3 ? 'rgb(240,234,220)' : 'rgb(226,210,180)'; ctx.fillRect(p[0] - 18 * s + i * 5.4 * s, p[1] - (24 + hsh(i, 9) * 6) * s, 4 * s, 10 * s); }
  if (o.mano) { const q = PJ(x + 30, -(y + 34 + Math.sin(t * 2) * 2), z - 2); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(-.2); ctx.fillStyle = 'rgb(244,238,224)'; ctx.fillRect(-8 * s, -5 * s, 16 * s, 10 * s); ctx.strokeStyle = 'rgba(120,90,60,.6)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(-8 * s, -5 * s); ctx.lineTo(0, 1 * s); ctx.lineTo(8 * s, -5 * s); ctx.stroke(); ctx.restore(); T0(); } }
/* la libreta de Lina */
function libretaCN(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(232,120,150)'; ctx.fillRect(p[0] - 6 * s, p[1] - 8 * s, 12 * s, 15 * s); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0] - 4 * s, p[1] - 6 * s, 9 * s, 11 * s); ctx.fillStyle = 'rgba(80,80,110,.6)'; for (let i = 0; i < 3; i++) ctx.fillRect(p[0] - 3 * s, p[1] - 4 * s + i * 3 * s, 7 * s, .8 * s); }
/* la niebla que entra por la puerta (mancha baja que avanza y se deshace) */
function nieblaPuertaCN(t, t0, x, z) { const a = t - t0; if (a < 0 || a > 7) return; const k = Math.sin(clamp(a / 7) * PI);
  for (let j = 0; j < 9; j++) { const px = x + a * 50 + hsh(j, 1) * 260, pz = z + (hsh(j, 2) - .5) * 300, p = PJ(px, -20 - hsh(j, 3) * 40, pz), s = PS(pz); blobCN(p[0], p[1], (50 + a * 12) * s, '228,232,236', .16 * k); } }
/* los antiguos villanos en el almacén */
function villanosCN(put_, t, f = {}) { const V = ALM_CN.VIL;
  for (const id of ['beige', 'tempano', 'duplex', 'caudal']) vecTP(put_, t, id, { happy: true, ...(id === 'duplex' ? { print: false } : {}), ...(id === 'caudal' ? { spin: Math.floor(t) } : {}), ...(f[id] || {}) }, V[id][0], V[id][1], { flip: V[id][2] });
  vecTP(put_, t, 'botones', { happy: true, disp: '9', ...(f.botones || {}) }, V.botones[0], V.botones[1], {});
  put_(ALM_CN.SEC[1], () => baronDraw(t, ALM_CN.SEC[0], 60, ALM_CN.SEC[1], { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), happy: true, ...(f.secamanos || {}) }, {}));
  vecTP(put_, t, 'tetera', { ...(f.tetera || {}) }, AL.LAB.x, AL.LAB.z + 10, { y: 82 }); }
function rosaCN(put_, t, f = {}, o = {}) { const R = ALM_CN.ROSA; put_(R.z + 12, () => box3({ x0: R.x - 24, x1: R.x + 24, y0: -30, y1: 0, z0: R.z - 14, z1: R.z + 22 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }));
  vecTP(put_, t, 'rosa', { ...f }, R.x, R.z, { y: 30, flip: o.flip, after: () => cajaCartasCN(t, R.x + 70, 0, R.z - 20, { mano: o.carta }) }); }
function sceneCuartel(t) { T_TP = t; T_CN = t; SOL.on = 1;
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), grupo = cEnc(-200, 660, 1.3, -80, 70, 200, -130), ram = cuTP('ramiro', ALM_CN.RAM.x, ALM_CN.RAM.z, .9, { y: 42 }), lina = cuTP('lina', 110, 600, .9),
    cell = cuTP('rosa', ALM_CN.ROSA.x + 30, ALM_CN.ROSA.z, .8, { y: 30, d: 78, sy: 60 }), cellW = cEnc(-600, 940, 2.2, -90, 60, 705, -130), tet = cuTP('tetera', AL.LAB.x, AL.LAB.z + 10, .9, { y: 82 }), pros = cuTP('prospero', -330, 640, .85), ans = cuTP('anselmo', -200, 690, .85), ramPie = cuTP('ramiro', -150, 600, .9), ramJ = cuTP('ramiro', -560, 900, .9, { d: 190 });
  camSet(planoTP(t, [[CUA.A, t2 => camKeys(t2, [[CUA.A, push(wide, .95)], [CUA_T.ENTRAN[0], wide]])], [CUA_T.ENTRAN[0] + .6, grupo], [132.8, pros], [136.4, ans], [139.8, lina], [141.8, ram], [143.3, ramPie],
    [CUA_T.JAULA, cellW], [148.0, cell], [152.8, cellW], [154.2, cell], [165.2, ramJ], [167.4, cell], [172.4, ramJ], [CUA_T.TETERA, tet], [178.6, grupo], [CUA_T.SALEN[0], t2 => camKeys(t2, [[CUA_T.SALEN[0], grupo], [CUA.END, push(wide, 1.05)]])]]));
  fill('#000');
  const lu = seg(t, ...CUA_T.LINA), en = seg(t, ...CUA_T.ENTRAN), sale = seg(t, ...CUA_T.SALEN), jaula = t > CUA_T.JAULA,
    baja = seg(t, CUA_T.FEDORA, CUA_T.FEDORA + .5), ramX = jaula ? lerp(-150, -620, seg(t, CUA_T.JAULA, CUA_T.JAULA + 1.6)) - sale * 700 : lerp(ALM_CN.RAM.x, -150, baja), ramY = jaula ? 0 : lerp(42, 0, baja) + 50 * Math.sin(baja * PI), ramZ = jaula ? lerp(600, 900, seg(t, CUA_T.JAULA, CUA_T.JAULA + 1.6)) : ALM_CN.RAM.z,
    linaX = t < CUA_T.LINA[1] ? lerp(ALM_CN.LINA.x, -680, lu) : t < CUA_T.JAULA ? lerp(-680, 110, seg(t, 131, 133.4)) : lerp(110, -490, seg(t, CUA_T.JAULA, CUA_T.JAULA + 1.8)) - sale * 700, linaZ = t < 131 ? ALM_CN.LINA.z : jaula ? lerp(600, 900, seg(t, CUA_T.JAULA, CUA_T.JAULA + 1.8)) : lerp(ALM_CN.LINA.z, 600, seg(t, 131, 133.4));
  drawAlma(t, { mode: 'dia', shaft: .07, board: 1, hour: 9.0, lamps: [0, .8, 0, .6, 0], cellOpen: 1, items: put_ => {
    villanosCN(put_, t, { tetera: { wide: win(t, 175, 177) } });
    rosaCN(put_, t, { sad: win(t, 149, 153), blink: win(t, 156, 156.2) }, { carta: win(t, 145, 157), flip: t > 156.6 });
    /* los vecinos, que entran con la niebla por la izquierda */
    if (t > CUA_T.ENTRAN[0]) { const gx = lerp(-1000, 0, sm(seg(t, CUA_T.ENTRAN[0], CUA_T.ENTRAN[1] + 1.4))) - sale * 900, anda = (t < CUA_T.ENTRAN[1] + 1.4) || sale > 0;
      vecTP(put_, t, 'prospero', { ...(anda ? andarTP(t) : {}), wide: win(t, 133, 136) }, gx - 330, 640, { flip: sale > 0 });
      vecTP(put_, t, 'anselmo', { ...(anda ? andarTP(t, .32) : {}) }, gx - 200, 690, { flip: sale > 0, after: () => pertigaCN(t, gx - 200, 0, 690, .35, { flame: 0, bell: false }) });
      vecTP(put_, t, 'tito', { ...(anda ? andarTP(t, .18) : {}) }, gx - 450, 620, { flip: sale > 0 }); vecTP(put_, t, 'pipa', { ...(anda ? andarTP(t, .16) : {}) }, gx - 560, 670, { flip: sale > 0 }); }
    /* Lina (con su libreta desde «¡Sí, jefe!») y Ramiro (sentado; de pie y con la fedora a partir de «Vamos») */
    const lAnda = (lu > 0 && lu < 1) || win(t, 131, 133.4) || win(t, CUA_T.JAULA, CUA_T.JAULA + 1.8) || sale > 0;
    vecTP(put_, t, 'lina', { ...(lAnda ? andarTP(t, .2) : {}), wide: win(t, 152.8, 154.4), happy: win(t, 180.6, 184) }, linaX, linaZ, { flip: lu > 0 && lu < 1 || sale > 0 || (jaula && t < 172) || win(t, CUA_T.JAULA, CUA_T.JAULA + 1.8), after: () => { if (t > 180.6) libretaCN(linaX + 16, 26, linaZ - 2); } });
    vecTP(put_, t, 'ramiro', ramTP(t, { nohat: t < CUA_T.FEDORA, ...(sale > 0 || win(t, CUA_T.JAULA, CUA_T.JAULA + 1.6) ? waddle(t) : {}) }), ramX, ramZ, { y: ramY, flip: jaula, after: () => placaTP(ramX + (jaula ? 5 : -5), ramY + 20, ramZ - 1.2, 1) });
    if (t < CUA_T.FEDORA + .1) put_(ALM_CN.RAM.z - 30, () => { /* la fedora sobre la mesa */ const p = PJ(ALM_CN.RAM.x + 40, -52, ALM_CN.RAM.z - 30), s = PS(ALM_CN.RAM.z); ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 13 * s, 3.5 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] - 7 * s, p[1] - 8 * s, 14 * s, 8 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(p[0] - 7 * s, p[1] - 3 * s, 14 * s, 2 * s); });
    put_(500, () => nieblaPuertaCN(t, CUA_T.ENTRAN[0] - .4, -820, 720));
  } });
  if (t > CUA_T.TOC && t < CUA_T.TOC + 1.2) { const k = insK(); titleText('¡TOC, TOC!', W * .14, H * .5, 46 * k, '#fff6e0', { a: 1 - seg(t, CUA_T.TOC + .8, CUA_T.TOC + 1.2) }); }
  postFx(t, { tone: [244, 240, 232], vig: .5 }); fadeTo('#000', 1 - seg(t, CUA.A, CUA.A + 1)); if (t > CUA.END - .6) fadeTo('#000', seg(t, CUA.END - .6, CUA.END));
}
