/* =====================================================================
   CAPITÁN NIEBLA · PRIMER ENCUENTRO (la calle al anochecer, 19:00): el timbre que se corta, la silueta al fondo de la calle, el
   paraguas de Lina, «A.L.M.A. Queda detenido», el sombrero bumerán que la atraviesa, «Jo, jo, jo…», el charco y el nudo marinero
   ===================================================================== */
const ENC_T = { RING: [297.8, 299.4], BUU: 302.0, SUBE: [303.6, 306.0], OJOS: 306.0, PARAG: 306.8, TIRA: [321.6, 324.6], CORTE: 322.9, RISA: 325.8, DISUELVE: [327.0, 330.4], CHARCO: [333.0, 347.0], END: ENC.END };
DLG.push(
  { t: 294.4, who: 'lina', txt: 'Ya es de noche, jefe. Y nada...', face: {}, hold: .2 },
  { t: 300.2, who: 'ramiro', mood: 'tecnico', txt: '...Ahí.', face: { spy: true }, hold: .2 },
  { t: 307.2, who: 'lina', mood: 'miedo', txt: 'J-jefe...', face: { wide: true }, hold: .2 },
  { t: 309.6, who: 'capitan', mood: 'niebla', txt: 'Qué bonito suena Almagre...', face: false, hold: .3 },
  { t: 314.2, who: 'capitan', mood: 'niebla', txt: '...de cerca.', face: false, hold: .4 },
  { t: 317.4, who: 'ramiro', mood: 'tecnico', txt: 'A.L.M.A.', face: { spy: true, angry: true }, hold: .1 },
  { t: 319.2, who: 'ramiro', mood: 'tecnico', txt: 'Queda detenido.', face: { spy: true, angry: true }, hold: .2 },
  { t: ENC_T.RISA, who: 'capitan', mood: 'niebla', txt: 'Jo, jo, jo...', face: false, hold: .4 },
  { t: 336.4, who: 'lina', txt: 'Un nudo marinero.', face: {}, hold: .2 },
  { t: 339.4, who: 'ramiro', mood: 'tecnico', txt: 'Huele a mar.', face: { spy: true }, hold: .2 },
  { t: 342.0, who: 'lina', mood: 'prisa', txt: '¿A mar? ¿En la calle Almagre?', face: { wide: true }, hold: .2 },
  { t: 345.6, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: { spy: true }, hold: .3 },
  { t: 348.4, who: 'lina', txt: 'Jefe, ¿y si vuelve esta noche?', face: {}, hold: .2 },
  { t: 351.6, who: 'ramiro', mood: 'tecnico', txt: 'Volverá.', face: { spy: true }, hold: .1 },
  { t: 353.6, who: 'ramiro', mood: 'tecnico', txt: 'Y lo estaremos esperando.', face: { spy: true }, hold: .4 });
LABELS.push({ t0: ENC.A + .6, t1: ENC.A + 4.4, big: '19:00', small: 'CALLE ALMAGRE', col: '#d8dcff' });
/* la fedora de Ramiro, suelta (vuela girando como un bumerán) */
function fedoraCN(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 0, 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(-8 * s, -9 * s, 16 * s, 9 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-8 * s, -4 * s, 16 * s, 2.4 * s); ctx.restore(); T0(); }
/* la estela del sombrero (líneas de velocidad) */
function estelaCN(t, A, B, u, z) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; for (let j = 1; j < 6; j++) { const v = Math.max(0, u - j * .03), p = PJ(lerp(A[0], B[0], v), -(lerp(A[1], B[1], v) + Math.sin(v * PI) * 60), z), s = PS(z); ctx.lineWidth = Math.max(1, (4 - j * .5) * s); ctx.beginPath(); ctx.arc(p[0], p[1], 10 * s, 0, PI); ctx.stroke(); } }
/* el paraguas rosa de Lina, abierto (x, z de Lina; y = altura del puño) */
function paraguasCN(t, x, y, z, k = 1) { if (k <= .01) return; const p = PJ(x, -y, z), s = PS(z), R = 46 * s * k, top = p[1] - 50 * s * k;
  ctx.strokeStyle = 'rgb(60,50,60)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], top); ctx.stroke();
  ctx.fillStyle = 'rgb(236,120,160)'; ctx.beginPath(); ctx.moveTo(p[0] - R, top + 14 * s * k); for (let i = 0; i <= 6; i++) { const a = PI + i / 6 * PI; ctx.lineTo(p[0] + Math.cos(a) * R, top + 14 * s * k + Math.sin(a) * R * .55); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(200,84,124)'; for (let i = 0; i < 6; i += 2) { const a0 = PI + i / 6 * PI, a1 = PI + (i + 1) / 6 * PI; ctx.beginPath(); ctx.moveTo(p[0], top + 14 * s * k); ctx.lineTo(p[0] + Math.cos(a0) * R, top + 14 * s * k + Math.sin(a0) * R * .55); ctx.lineTo(p[0] + Math.cos(a1) * R, top + 14 * s * k + Math.sin(a1) * R * .55); ctx.fill(); } }
/* una farola de la calle: poste y farol con su luz (la luz se pinta después del velo de anochecer: ver luzFarolasCN) */
function farolaCalleCN(x, z) { lineaCN([x, 0, z], [x, -340, z], 6, 'rgb(40,44,50)'); lineaCN([x, -340, z], [x + 40, -350, z], 4, 'rgb(40,44,50)'); const p = PJ(x + 44, -346, z), s = PS(z); ctx.fillStyle = 'rgb(255,226,160)'; ctx.fillRect(p[0] - 8 * s, p[1], 16 * s, 8 * s); }
function luzFarolasCN(t, L, z, k = 1) { for (const x of L) { const p = PJ(x + 44, -340, z), s = PS(z), fl = k * (.9 + .1 * Math.sin(t * 7 + x)); LGT(p[0], p[1], 380 * s, '255,200,130', .45 * fl); LGT(p[0], p[1], 90 * s, '255,236,190', .7 * fl); const g = PJ(x + 44, 0, z - 30); LGT(g[0], g[1], 200 * s, '255,190,120', .28 * fl); } }
/* el charco de agua de mar y el nudo marinero */
function charcoNudoCN(t, x, z, k = 1) { if (k <= .01) return; const c = PJ(x, -.5, z), s = PS(z); ctx.fillStyle = `rgba(70,90,120,${.7 * k})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], 70 * s, 12 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = `rgba(200,220,240,${.25 * k})`; ctx.beginPath(); ctx.ellipse(c[0] - 20 * s, c[1] - 2 * s, 30 * s, 4 * s, 0, 0, TAU); ctx.fill();
  /* el nudo: dos lazadas de cabo trenzado */ ctx.lineWidth = Math.max(1, 4 * s); for (const [dx, r, c2] of [[-10, 9, 'rgb(196,170,120)'], [8, 8, 'rgb(170,146,100)']]) { ctx.strokeStyle = c2; ctx.beginPath(); ctx.ellipse(c[0] + dx * s, c[1] - 4 * s, r * s, r * .55 * s, .3, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgb(196,170,120)'; ctx.beginPath(); ctx.moveTo(c[0] + 14 * s, c[1] - 2 * s); ctx.quadraticCurveTo(c[0] + 30 * s, c[1] + 2 * s, c[0] + 40 * s, c[1] - 3 * s); ctx.stroke(); }
const ENC_X = CA.END - 2600, SIL_ENC = { x: ENC_X + 820, z: 960 };
function sceneEncuentro(t) { T_TP = t; T_CN = t; SOL.on = 0;
  const camina = t < 300, rx = ENC_X + (camina ? (t - 292) * 40 - 320 : 0) + (t > ENC_T.CHARCO[0] ? lerp(0, 560, seg(t, ENC_T.CHARCO[0], ENC_T.CHARCO[0] + 3)) : 0), lx = rx - 130,
    trk = frh(rx + 120, 560, 1.4, -60, 60, -120, 0), wide = frh(ENC_X + 380, 900, .95, -140, 40, -140, 0), sil = frh(SIL_ENC.x - 200, SIL_ENC.z, .8, -260, 70, -180, 0), ram = cuTP('ramiro', ENC_X, 560, .9, { d: 225 }), lina = cuTP('lina', ENC_X - 130, 540, .9, { d: 210 }),
    charco = frh(SIL_ENC.x - 110, 600, 3.0, -20, 30, -70, 320), dos2 = frh(SIL_ENC.x - 340, 560, 1.5, -60, 60, -120, 0);
  camSet(planoTP(t, [[ENC.A, trk], [ENC_T.BUU - .2, wide], [ENC_T.SUBE[0], t2 => camKeys(t2, [[ENC_T.SUBE[0], wide], [ENC_T.OJOS + .6, sil]])], [307.0, lina], [309.4, sil], [317.2, ram], [321.4, wide], [ENC_T.RISA, sil], [331.0, t2 => frh(rx + 120, 560, 1.4, -60, 60, -120, 0)],
    [335.6, charco], [339.2, dos2], [348.2, t2 => camKeys(t2, [[348.2, dos2], [ENC.END, push(dos2, .9)]])]]));
  fill('#4a4e66');
  const fogK = .7 + .3 * seg(t, ENC_T.BUU, ENC_T.BUU + 3) - .35 * seg(t, ENC_T.DISUELVE[0], ENC_T.DISUELVE[1] + 2), sub = seg(t, ...ENC_T.SUBE), dis = seg(t, ...ENC_T.DISUELVE),
    tira = seg(t, ...ENC_T.TIRA), vuela = tira > 0 && tira < 1, parag = seg(t, ENC_T.PARAG, ENC_T.PARAG + .4) * (1 - seg(t, 331, 331.6)), FAR = [ENC_X - 1200, ENC_X - 300, ENC_X + 600, ENC_X + 1500],
    flick = win(t, ENC_T.BUU, ENC_T.BUU + 1.6) ? (Math.sin(t * 50) > 0 ? .3 : 1) : 1;
  drawCalle(t, { teoX: () => -1e5, items: put_ => {
    for (const x of FAR) put_(640, () => farolaCalleCN(x, 640));
    if (sub > .01) put_(SIL_ENC.z, () => siluetaCN(t, SIL_ENC.x, SIL_ENC.z, { k: sub, h: 420 * (.5 + .5 * sm(sub)), col: '34,38,58', eyes: seg(t, ENC_T.OJOS, ENC_T.OJOS + .5), disuelve: dis, corte: Math.max(0, 1 - Math.abs(t - ENC_T.CORTE) * 1.4), fogCol: '150,156,186' }));
    if (t > ENC_T.CHARCO[0] - 3) put_(600, () => charcoNudoCN(t, SIL_ENC.x - 110, 600, seg(t, ENC_T.CHARCO[0] - 3, ENC_T.CHARCO[0] - 2)));
    vecTP(put_, t, 'ramiro', ramTP(t, { nohat: vuela, angry: win(t, 317, 325), chop: win(t, ENC_T.TIRA[0], ENC_T.TIRA[0] + .4), ...(camina || win(t, ENC_T.CHARCO[0], ENC_T.CHARCO[0] + 3) ? waddle(t) : {}) }), rx, 560, { after: () => placaTP(rx + 4, 20, 559, 1) });
    vecTP(put_, t, 'lina', { ...(camina || win(t, ENC_T.CHARCO[0], ENC_T.CHARCO[0] + 3) ? andarTP(t, .2) : {}), wide: win(t, ENC_T.BUU, 331) }, lx + (parag > .5 ? trem(t, .6) : 0), 540, { after: () => { paraguasCN(t, lx + 6, 26, 538, parag); if (t < 306) libretaCN(lx + 18, 26, 538); } });
    if (vuela) { const A = [rx + 20, 50], B = [SIL_ENC.x, 260], u = tira < .5 ? sm(tira * 2) : 1 - sm((tira - .5) * 2), zz = lerp(560, SIL_ENC.z, u); put_(zz - 1, () => { estelaCN(t, A, B, u, zz); fedoraCN(lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * PI) * 60, zz, t * 22, 2.4); }); }
    nieblaCapasCN(put_, t, { k: fogK, col: '178,184,214', alto: 1600, z: [700, 1300, 1700, 2600, 5000, 9000], capa: (z, i) => i === 0 ? .5 : 1 }); },
    fx: () => { nocheCN(1, [118, 120, 168]); luzFarolasCN(t, FAR, 640, flick); } });
  nieblaPantallaCN(t, .16, '150,156,190'); lightsComp(1); postFx(t, { tone: [224, 226, 255], vig: .55 });
  if (win(t, ...ENC_T.RING)) { const k = insK(); titleText('¡RING, RING!', W * .82, H * .3, 40 * k, '#fff2c0', { a: 1 - seg(t, ENC_T.RING[1] - .3, ENC_T.RING[1]) }); }
  fadeTo('#000', 1 - seg(t, ENC.A, ENC.A + .8)); if (t > ENC.END - .6) fadeTo('#000', seg(t, ENC.END - .6, ENC.END));
}
