/* =====================================================================
   CAPITÁN NIEBLA · LA TRAMPA (Plaza Mayor, 23:55) Y LA PELEA EN LA PLAZA: la cajita en el pretil de la fuente, las doce sin campana,
   los ojos sobre la fuente, el jirón que se alarga, «¡CUAC!», el rugido, las tres siluetas y las migas explosivas, «La niebla no se
   golpea», el jirón que se lleva la cajita y la carrera hasta el mar (la plaza, el paseo marítimo).
   ===================================================================== */
const TRP = { CAJA: { x: 0, y: 50, z: 765 }, RAM: { x: -780, z: 760 }, LINA: { x: -1450, y: 70, z: 1060 }, BAR: { x: 900, y: 60, z: 1620 }, SIL: { x: 0, z: 1260 },
  DOCE: 420.0, NIEBLA: [424, 436], OJOS: 436.0, MANO: [444.0, 450.0], SALTA: 450.4, AGARRA: 452.0, RUGE: 453.6, PARTE: 460.6, MIGAS: [463.4, 465.0, 466.6], SOMBRERO: [470.0, 472.0],
  LLEVA: [474.0, 476.0], HUYE: [475.6, 481.0], CARRERA: [482.0, 490.0], PASEO: [490.0, 500.0] };
const SIL3_X = [-520, 0, 520];
DLG.push(
  { t: 413.6, who: 'lina', mood: 'bajito', txt: 'Jefe... ¿y si no viene?', face: {}, hold: .1 },
  { t: 416.8, who: 'ramiro', mood: 'tecnico', txt: 'Shh.', face: { spy: true }, hold: .2 },
  { t: 421.0, who: 'lina', mood: 'bajito', txt: 'Las doce... y no suena nada.', face: {}, hold: .4 },
  { t: 439.0, who: 'capitan', mood: 'niebla', txt: 'Qué cajita tan... ruidosa.', face: false, hold: .4 },
  { t: TRP.SALTA + .1, who: 'ramiro', mood: 'grito', txt: '¡CUAC!', face: { spy: true, angry: true }, hold: .1 },
  { t: 456.8, who: 'capitan', mood: 'niebla', txt: 'Devuélvemela.', face: false, hold: .2 },
  { t: 459.0, who: 'ramiro', mood: 'tecnico', txt: 'No.', face: { spy: true, angry: true }, hold: .4 },
  { t: 468.4, who: 'lina', mood: 'prisa', txt: '¡Jefe! ¡El del medio!', face: { wide: true }, hold: .1 },
  { t: 472.2, who: 'capitan', mood: 'niebla', txt: 'La niebla no se golpea, patito.', face: false, hold: .2 },
  { t: 476.2, who: 'capitan', mood: 'niebla', txt: '¡Jo, jo, jo!', face: false, hold: .2 },
  { t: 477.8, who: 'ramiro', mood: 'grito', txt: '¡Lina! ¡Barón!', face: { spy: true, angry: true }, hold: .1 },
  { t: 479.8, who: 'lina', mood: 'prisa', txt: '¡Va hacia el mar!', face: { wide: true }, hold: .3 });
LABELS.push({ t0: TRAM.A + .6, t1: TRAM.A + 4.4, big: '23:55', small: 'PLAZA MAYOR', col: '#c8d4ff' });
/* una miga explosiva: vuela en arco de A a B (u 0…1) y revienta en un destello */
function migaCN(t, t0, A, B, z0, z1, dur = .5) { const u = (t - t0) / dur; if (u < 0 || u > 1.6) return; if (u <= 1) { const x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) + Math.sin(u * PI) * 90, z = lerp(z0, z1, u), p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(236,200,140)'; ctx.fillRect(p[0] - 3 * s, p[1] - 3 * s, 6 * s, 6 * s); return; }
  const a = (u - 1) / .6, p = PJ(B[0], -B[1], z1), s = PS(z1); blobCN(p[0], p[1], (40 + a * 160) * s, '255,240,190', .9 * (1 - a)); LGT(p[0], p[1], 300 * s, '255,220,150', .8 * (1 - a)); chispaGolpe(t, t0 + dur, B[0], B[1], z1, '255,250,220'); }
/* la plaza de noche con niebla (común a la trampa y a la pelea) */
function plazaNocheCN(t, items, k = 1) { plazaSinHorizonteTP(t, { ren: 1, hour: 23.95, lit: .5, night: 1, items: put_ => { items(put_); nieblaCapasCN(put_, t, { k, col: '190,198,228', alto: 2400, z: [CAM.z + 260, 1000, 1400, 1900, 2800, 4400, 8000, 30000], capa: (z, i) => i === 0 ? .1 : .8 }); }, fx: () => {} }); }
function sceneTrampa(t) { T_TP = t; T_CN = t; SOL.on = 0; const C = TRP.CAJA;
  const wide = frh(0, 1500, .5, -400, 40, -360, -400), med = cEnc(-260, 900, 1.15, -120, 70, 300, -150), caja = cEnc(C.x, C.z, 4.4, -C.y - 25, 40, C.z - 170, -C.y - 60), ram = cuTP('ramiro', TRP.RAM.x, TRP.RAM.z, .9, { d: 240 }),
    lina = cuTP('lina', TRP.LINA.x, TRP.LINA.z, .9, { y: TRP.LINA.y, d: 260 }), torre = frh(0, 1790, .55, -1100, 10, -300, 700), sil = frh(0, TRP.SIL.z, .62, -300, 90, -220, 200);
  camSet(planoTP(t, [[TRAM.A, t2 => camKeys(t2, [[TRAM.A, push(wide, .92)], [413.4, wide]])], [413.4, lina], [416.6, ram], [419.0, torre], [420.8, lina], [423.6, caja], [427.6, t2 => camKeys(t2, [[427.6, med], [TRP.OJOS, push(med, .9)]])], [TRP.OJOS, sil],
    [442.0, caja], [445.6, sil], [448.4, caja], [TRP.SALTA, cEnc(-180, 700, 4.0, -120, 230, 300, -70)]]));
  fill('#141a2c');
  const mano = seg(t, ...TRP.MANO), fogK = .55 + .4 * seg(t, ...TRP.NIEBLA), ojos = seg(t, TRP.OJOS, TRP.OJOS + .8), salta = seg(t, TRP.SALTA, TRAM.END);
  plazaNocheCN(t, put_ => {
    put_(C.z - 1, () => cajitaCN(t, C.x, C.y, C.z, { open: 1, play: 1, k: 1.3 }));
    if (ojos > .01) put_(TRP.SIL.z, () => siluetaCN(t, TRP.SIL.x, TRP.SIL.z, { k: ojos, h: 440, col: '40,44,70', eyes: ojos, mano: mano > .01 ? [C.x, C.y + 40, C.z, mano * .92] : null }));
    vecTP(put_, t, 'ramiro', ramTP(t, { angry: t > 444, ...(salta > 0 ? { kick: true } : {}) }), lerp(TRP.RAM.x, -80, sm(salta)), TRP.RAM.z - salta * 50, { y: Math.sin(salta * PI) * 120 + salta * 50, after: () => placaTP(TRP.RAM.x + 4, 20, TRP.RAM.z - 1, 1) });
    vecTP(put_, t, 'lina', { wide: t > TRP.OJOS }, TRP.LINA.x, TRP.LINA.z, { y: TRP.LINA.y });
    put_(TRP.BAR.z, () => baronDraw(t, TRP.BAR.x, TRP.BAR.y, TRP.BAR.z, { blink: blinkAt(t, 31), wide: t > TRP.OJOS }, { jet: .15, flip: true })); }, fogK);
  nieblaPantallaCN(t, .12, '150,160,200'); postFx(t, { tone: [206, 214, 255], vig: .62 });
  fadeTo('#000', 1 - seg(t, TRAM.A, TRAM.A + .8));
}
/* ---------- la pelea en la plaza y la carrera; a partir de PEL.MUELLE, el muelle (64_muelle.js) ---------- */
function ramPlazaCN(t) { if (t < TRP.RUGE) return { x: -80, y: 50, z: 770, f: { angry: true, wide: false } };
  const r = seg(t, TRP.RUGE, TRP.RUGE + .5); if (t < TRP.PARTE) return { x: lerp(-80, -460, sm(r)), y: 50 * (1 - r) + Math.sin(r * PI) * 30, z: lerp(770, 700, r), f: { wide: t < TRP.RUGE + 1.2, angry: t > TRP.RUGE + 1.2 }, rot: -.4 * Math.sin(r * PI) };
  const tiro = TRP.MIGAS.some(m => win(t, m - .1, m + .3)) || win(t, TRP.SOMBRERO[0] - .1, TRP.SOMBRERO[0] + .3); return { x: -460, y: 0, z: 700, f: { angry: true, chop: tiro, nohat: win(t, ...TRP.SOMBRERO), wide: win(t, TRP.LLEVA[0], TRP.LLEVA[0] + 1) } }; }
function scenePelea(t) { if (t >= PEL.MUELLE) return sceneMuelleCN(t); T_TP = t; T_CN = t; SOL.on = 0; const C = TRP.CAJA;
  if (t < TRP.CARRERA[0]) {
    const med = cEnc(-180, 700, 4.0, -120, 230, 300, -70), sil = frh(0, TRP.SIL.z, .62, -300, 90, -220, 200), ram = cuTP('ramiro', -460, 700, .9, { d: 240 }), lina = cuTP('lina', TRP.LINA.x, TRP.LINA.z, .9, { y: TRP.LINA.y, d: 260 }), wide = frh(300, 1400, .55, -300, 50, -340, -200);
    camSet(planoTP(t, [[PEL.A, med], [TRP.RUGE - .2, t2 => ({ ...med, zoom: med.zoom * (1 + .06 * Math.exp(-(t2 - TRP.RUGE) * 4) * (t2 > TRP.RUGE ? 1 : 0)), x: med.x + (t2 > TRP.RUGE && t2 < TRP.RUGE + 1 ? Math.sin(t2 * 60) * 8 : 0) })], [456.6, sil], [458.8, ram], [460.4, sil], [468.2, lina], [469.8, med], [472.0, sil], [477.6, ram], [479.6, lina], [481.0, wide]]));
    fill('#141a2c');
    const R = ramPlazaCN(t), ruge = Math.max(0, 1 - Math.abs(t - TRP.RUGE - .3) * 1.4), parte = seg(t, TRP.PARTE, TRP.PARTE + 1.2), lleva = seg(t, ...TRP.LLEVA), huye = seg(t, ...TRP.HUYE), suelta = t > TRP.RUGE;
    plazaNocheCN(t, put_ => {
      /* la cajita: Ramiro la agarra; con el rugido cae al pretil; el jirón se la lleva */
      if (t < TRP.LLEVA[0]) put_(C.z - 1, () => { if (!suelta) cajitaCN(t, R.x + 30, R.y + 36, R.z - 1, { open: 1, play: 1, k: 1.2 }); else cajitaCN(t, C.x, C.y, C.z, { open: 1, play: 1, k: 1.3 }); });
      /* las siluetas: una sola; con PARTE, tres; las migas revientan las falsas */
      const xs = parte > 0 ? SIL3_X.map(x => x * sm(parte)) : [0];
      xs.forEach((x0, i) => { const real = xs.length === 1 || i === 1, hit = parte > 0 && !real ? (i === 0 ? TRP.MIGAS[0] : TRP.MIGAS[1]) + .5 : 0, dis = hit ? seg(t, hit, hit + .8) : seg(t, TRP.HUYE[1] - 2, TRP.HUYE[1]); if (dis >= 1) return;
        const sx = x0 + (real ? huye * huye * 2600 : 0), z = TRP.SIL.z;
        put_(z + i * .1, () => siluetaCN(t, sx, z, { k: 1, h: 440, col: '40,44,70', eyes: 1, disuelve: dis, ruge: real ? ruge : 0, ph: i * 2.1, corte: real ? Math.max(0, 1 - Math.abs(t - TRP.SOMBRERO[0] - .9) * 1.6) : 0, fogCol: '150,160,196',
          mano: real && lleva > 0 && lleva < 1 ? [C.x, C.y + 40, C.z, Math.sin(lleva * PI)] : null })); });
      if (lleva > 0 && lleva < 1) put_(TRP.SIL.z - 2, () => { const u = sm(lleva); cajitaCN(t, lerp(C.x, 120, u), lerp(C.y, 260, u), lerp(C.z, TRP.SIL.z - 30, u), { open: 1, play: 1, k: 1.3 }); });
      if (lleva >= 1 && huye < 1) put_(TRP.SIL.z - 2, () => cajitaCN(t, 120 + huye * huye * 2600, 260, TRP.SIL.z - 30, { open: 1, play: 1, k: 1.3 }));
      /* la onda del rugido */ if (ruge > .01) put_(TRP.SIL.z - 5, () => { const p = PJ(0, -260, TRP.SIL.z), s = PS(TRP.SIL.z), a = t - TRP.RUGE; if (a > 0 && a < 1.2) { ctx.strokeStyle = `rgba(220,230,255,${.6 * (1 - a / 1.2)})`; ctx.lineWidth = Math.max(1, 10 * s * (1 - a / 1.2)); ctx.beginPath(); ctx.ellipse(p[0], p[1], a * 900 * s, a * 380 * s, 0, 0, TAU); ctx.stroke(); } });
      /* Ramiro */ vecTP(put_, t, 'ramiro', ramTP(t, R.f), R.x, R.z, { y: R.y, after: () => placaTP(R.x + 4, R.y + 20, R.z - 1, 1) });
      /* las migas y el sombrero */ put_(TRP.SIL.z - 3, () => { TRP.MIGAS.forEach((m, i) => migaCN(t, m, [R.x + 20, 40], [SIL3_X[[0, 2, 1][i]] * .98, 260], 700, TRP.SIL.z - 10));
        const st = seg(t, ...TRP.SOMBRERO); if (st > 0 && st < 1) { const u = st < .5 ? sm(st * 2) : 1 - sm((st - .5) * 2), zz = lerp(700, TRP.SIL.z, u); fedoraCN(lerp(R.x + 20, 0, u), lerp(50, 300, u) + Math.sin(u * PI) * 80, zz, t * 22, 2.4); } });
      vecTP(put_, t, 'lina', { wide: true }, TRP.LINA.x, TRP.LINA.z, { y: TRP.LINA.y });
      put_(TRP.BAR.z, () => baronDraw(t, TRP.BAR.x, TRP.BAR.y, TRP.BAR.z, { blink: blinkAt(t, 31), wide: true }, { jet: .15, flip: true })); }, .95 - .3 * huye);
    nieblaPantallaCN(t, .12, '150,160,200');
    for (const [i, m] of TRP.MIGAS.entries()) ono(i < 2 ? '¡PAF!' : '¡PAF?', t, m + .5, SIL3_X[[0, 2, 1][i]], 360, TRP.SIL.z, '#fff2c0');
    ono('¡BUUUOOO!', t, TRP.RUGE, 0, 520, TRP.SIL.z, '#d8e0ff', 1.2); lightsComp(1);
    postFx(t, { tone: [206, 214, 255], vig: .62 }); if (t > TRP.CARRERA[0] - .5) fadeTo('#000', seg(t, TRP.CARRERA[0] - .5, TRP.CARRERA[0])); return; }
  /* la carrera: cruzan la plaza hacia la derecha; luego, el paseo marítimo hacia la pasarela del muelle (izquierda) */
  if (t < TRP.PASEO[0]) { const u = seg(t, ...TRP.CARRERA), rx = lerp(-1200, 1800, u); camSet(frh(rx - 120, 700, 1.7, -60, 70, -110, 250)); fill('#141a2c');
    plazaNocheCN(t, put_ => { vecTP(put_, t, 'ramiro', ramTP(t, { angry: true, ...waddle(t, .1) }), rx, 700, {}); vecTP(put_, t, 'lina', { ...andarTP(t, .14), wide: true }, rx - 200, 680, {});
      put_(760, () => baronDraw(t, rx - 360, 70, 760, { blink: false }, { jet: .3, flip: false })); put_(699, () => lineasVel(t, rx, 0, 700, 1, 1)); }, .8);
    nieblaPantallaCN(t, .12, '150,160,200'); postFx(t, { tone: [206, 214, 255], vig: .6 }); fadeTo('#000', Math.max(1 - seg(t, TRP.CARRERA[0], TRP.CARRERA[0] + .4), seg(t, TRP.PASEO[0] - .4, TRP.PASEO[0]))); return; }
  { PYX.sinMuelle = true; const u = seg(t, ...TRP.PASEO), rx = lerp(-1200, -3000, u); camSet(frh(rx + 120, 300, 1.4, -70, 70, -130, -150)); fill('#0a0c18');
    drawPlaya(t, { ren: .25, sunset: 0, umbrellas: false, items: put_ => { muelleCN(put_, t, { ren: .1, lamps: [0, 0, 0, 0], night: 1 });
      vecTP(put_, t, 'ramiro', ramTP(t, { angry: true, ...waddle(t, .1) }), rx, 300, { y: 40, flip: true }); vecTP(put_, t, 'lina', { ...andarTP(t, .14), wide: true }, rx + 200, 290, { y: 40, flip: true });
      put_(320, () => baronDraw(t, rx + 380, 100, 320, {}, { jet: .3, flip: true })); put_(299, () => lineasVel(t, rx, 40, 300, -1, 1));
      nieblaCapasCN(put_, t, { k: .9, col: NIEBLA_NOCHE_CN, z: [700, 1200, 1800, 2600, 4000, 7000, 14000] }); }, fx: () => { nocheCN(1, NOCHE_CN); brumaNocheCN(t, .9); } });
    postFx(t, { tone: [214, 222, 255], vig: .62 }); fadeTo('#000', Math.max(1 - seg(t, TRP.PASEO[0], TRP.PASEO[0] + .4), seg(t, PEL.MUELLE - .4, PEL.MUELLE))); }
}
