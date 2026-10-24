/* =====================================================================
   AGUA PASADA · ACTO V · LA PRESA (medianoche, tormenta)
   El Grifo abre las compuertas; la ola baja por el valle. En la plaza: Témpano congela la ola en un muro de hielo, Dúplex imprime
   sacos y el pueblo los pasa en cadena (Beige con megáfono, por orden alfabético), el Barón evapora, Caudal custodia a los niños,
   Fermín tapa el hueco («Ya sé hacerlo»), Botones aguanta PARAR. En la coronación: el duelo, Ramiro cae y el Barón lo sube,
   Tarifa atasca la toma con monedas, Témpano congela el caño, Lina para a Rosa con el paraguas, y la llave maestra la giran todos.
   ===================================================================== */
/* Fermín se aplasta y se ensancha como un flan (sx, sy), con el pie en su sitio */
function flanAplasta(id, f, x, y, z, sx, sy, o = {}) { if (z - CAM.z < 15) return; const c = elencoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx * (o.flip ? -1 : 1), sy); ctx.drawImage(c, -cx * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* el agua de la riada en la plaza: entra por la izquierda (xf = x del frente), con su altura lv */
function riada(t, xf, lv, o = {}) { if (xf < -4700) return; const X0 = -4800, z0 = 250, z1 = 1750, P = poly3([[X0, -lv, z0], [xf, -lv, z0], [xf, -lv, z1], [X0, -lv, z1]]); if (P) { ctx.fillStyle = 'rgba(60,96,120,.92)'; ctx.fill(P); }
  const F = poly3([[xf, -lv, z0], [xf, -lv, z1], [xf, 0, z1], [xf, 0, z0]]); if (F) { ctx.fillStyle = 'rgba(80,130,150,.95)'; ctx.fill(F); }
  ctx.strokeStyle = 'rgba(240,250,255,.85)'; ctx.lineWidth = Math.max(2, 4 * PS(800)); ctx.beginPath(); for (let z = z0; z <= z1; z += 50) { const p = PJ(xf + Math.sin(z * .02 + t * 6) * 16, -lv - Math.abs(Math.sin(z * .03 + t * 4)) * 14, z); z === z0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); } ctx.stroke();
  for (let i = 0; i < 30; i++) { const x = X0 + hsh(i, 1) * (xf - X0), z = z0 + hsh(i, 2) * (z1 - z0), p = PJ(x + ((t * 120 + i * 50) % 300), -lv, z), s = PS(z); ctx.fillStyle = 'rgba(220,240,250,.35)'; ctx.fillRect(p[0], p[1], 30 * s, Math.max(1, s)); } }
/* el muro de hielo de Témpano (x, de z0 a z1, alto h); crack 0…1 grietas; rot 0…1 se rompe */
function muroHielo(t, x, z0, z1, h, crack = 0, rot = 0) { if (rot >= 1) return; const P = poly3([[x, -h * (1 - rot), z0], [x, -h * (1 - rot), z1], [x, 0, z1], [x, 0, z0]]); if (!P) return; ctx.fillStyle = 'rgba(200,236,252,.78)'; ctx.fill(P); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, 3 * PS(z0 + 400)); ctx.stroke(P);
  for (let i = 0; i < 9; i++) { const z = lerp(z0, z1, (i + .5) / 9), a = PJ(x, -h * (1 - rot) * .9, z), b = PJ(x, -h * .2, z + 30); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  if (crack > 0) { ctx.strokeStyle = 'rgba(40,70,100,.8)'; ctx.lineWidth = Math.max(1, 1.6 * PS(z0 + 400)); for (let i = 0; i < Math.floor(crack * 10); i++) { let z = lerp(z0, z1, hsh(i, 1)), y = -h * hsh(i, 2); const p0 = PJ(x, y, z); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); for (let k = 0; k < 5; k++) { z += (hsh(i, k + 3) - .5) * 120; y += 30; const p = PJ(x, Math.min(0, y), z); ctx.lineTo(p[0], p[1]); } ctx.stroke(); } } }
/* el panel de la sala de mandos con Botones aguantando PARAR (a pantalla) */
function insBotonera(t, a = 1) { const k = insK(); fill('#0e1014'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const x0 = W * .08, y0 = H * .12, w = W * .84, h = H * .76;
  ctx.fillStyle = 'rgb(70,74,80)'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgb(50,54,60)'; ctx.fillRect(x0 + 10 * k, y0 + 10 * k, w - 20 * k, h - 20 * k);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) { const bx = x0 + 60 * k + c * 70 * k, by = y0 + 60 * k + r * 66 * k, on = hsh(c + r * 10, Math.floor(t * 6)) < .5; ctx.fillStyle = on ? ['rgb(255,90,80)', 'rgb(250,210,80)', 'rgb(110,230,140)'][(c + r) % 3] : 'rgb(40,40,44)'; ctx.beginPath(); ctx.arc(bx, by, 16 * k, 0, TAU); ctx.fill(); if (on) { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(bx - 5 * k, by - 5 * k, 5 * k, 0, TAU); ctx.fill(); } }
  /* PARAR: el botón gordo, hundido por Botones */ const px = x0 + w * .78, py = y0 + h * .7; ctx.fillStyle = 'rgb(140,20,20)'; ctx.beginPath(); ctx.arc(px, py, 70 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.arc(px, py + 6 * k, 58 * k, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,240,220)'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PARAR', px, py + 6 * k);
  const c = elencoCanvas('botones', { happy: false, angry: true, arms: 'up', talk: epHabla('botones', t), disp: '^' }), cell = Math.round(H * .42 / c.height); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, px - c.width * cell * .9, py + 40 * k - c.height * cell + Math.sin(t * 30) * 2 * k, c.width * cell, c.height * cell); POS.botones = py - c.height * cell * .5;
  for (let i = 0; i < 8; i++) { const ph = (t * 3 + hsh(i, 1)) % 1; if (ph > .3) continue; const sx = x0 + hsh(i, 2) * w, sy = y0 + hsh(i, 3) * h * .5; ctx.strokeStyle = `rgba(255,240,180,${1 - ph / .3})`; ctx.lineWidth = 2 * k; for (let r = 0; r < 4; r++) { const an = r / 4 * TAU + i; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(an) * 20 * k, sy + Math.sin(an) * 20 * k); ctx.stroke(); } }
  ctx.restore(); T0(); }
/* posición de Ramiro en la coronación (incluye la caída y el Barón que lo sube) */
function ramCorona(t) { if (t < 934) return { x: lerp(-1600, -80, seg(t, 930, 934)), y: 0, z: 420, walk: t < 934 };
  if (t < AC5.CAE) return { x: -80, y: 0, z: 420 };
  if (t < AC5.SUBE[0]) { const u = seg(t, AC5.CAE, AC5.CAE + 2), x = lerp(-80, -320, u), z = lerp(420, 900, u), y = u < .4 ? lerp(0, 120, u / .4) : lerp(120, -1400, (u - .4) / .6); return { x, y, z, rot: u * 6 }; }
  if (t < AC5.SUBE[1]) { const u = seg(t, ...AC5.SUBE); return { x: lerp(-320, -200, u), y: lerp(-1400, 110, sm(u)), z: lerp(900, 520, u), baron: true }; }
  if (t < AC5.RUEDA[0]) return { x: -200, y: 0, z: 500 };
  return { x: -380, y: 0, z: 540, push: true }; }
const RUEDA_EQ = [['beige', -480, 600, 978.0], ['tempano', -540, 520, 981.0], ['tarifa', -120, 610, 983.0], ['duplex', -620, 620, 984.6], ['botones', -80, 520, 986.0], ['caudal', -440, 470, 987.4], ['lina', -300, 450, 988.6]];
function sceneActo5(t) { T_ = t; SOL.on = 0; const fl = relampago(t, [822.6, 838.4, 857.2, 869.6, 914.0, 944.8, 962.4]);
  /* desde el valle: la presa en la tormenta */
  if (t < AC5.CORONA1[0]) { camSet(camKeys(t, [[820, { x: 0, y: -300, z: 0, zoom: .7, ty: 160 }], [836, { x: 0, y: -340, z: 300, zoom: .8, ty: 160 }]])); fill('#000');
    drawPresaFuera(t, { gates: 0, flash: fl }); rayoCielo(822.6, t, .3); flashRelampago(fl); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 190, 230], vig: .65 }); fadeTo('#000', 1 - seg(t, 820, 821.5)); return; }
  /* la coronación: el Grifo abre */
  if (t < AC5.VALLE[0]) { const wide = cEnc(0, 600, .85, -150, 80, -100, -180), grif = cEnc(PR.TOMA.x, PR.TOMA.z, 2.2, -260, 30, 160, -200), rosa = cEnc(700, 420, 2.8, -60, 40, 160, -120);
    camSet(plano(t, [[836, wide], [837.6, grif], [846, rosa], [849, wide]])); fill('#000'); const op = sm(seg(t, AC5.ABREN, 852));
    drawCorona(t, { open: op, flash: fl, wheel: -op * 3, items: put_ => { actor(put_, 'grifo', { talk: epHabla('grifo', t), angry: true, drip: Math.floor(t * 3) % 4, look: -1, turn: win(t, 840, 846) ? Math.floor(t * 6) % 4 : 0 }, PR.TOMA.x, 120, PR.TOMA.z, { flip: true }); vecino(put_, t, 'rosa', {}, 700, 420, { flip: true }); } });
    flashRelampago(fl); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 190, 230], vig: .65 }); fadeTo('#000', 1 - seg(t, 836, 836.6)); return; }
  /* la ola baja por el valle */
  if (t < AC5.PLAZA[0]) { camSet(camKeys(t, [[856, { x: 0, y: -300, z: 300, zoom: .8, ty: 160 }], [868, { x: 0, y: -200, z: 1200, zoom: 1, ty: 140 }]])); fill('#000');
    drawPresaFuera(t, { gates: 1, wave: lerp(4300, 1300, seg(t, 857, 868)), flash: fl }); flashRelampago(fl); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 190, 230], vig: .65 }); return; }
  /* la batalla en la plaza */
  if (t < AC5.DUELO[0]) {
    if (win(t, 918, 926)) { insBotonera(t, clamp((t - 918) / .3)); flashRelampago(fl); return; }
    const xf = t < AC5.HIELO ? lerp(-4700, -2350, seg(t, 868, AC5.HIELO)) : t < AC5.GRIETA + 1 ? -2300 : lerp(-2300, -1560, seg(t, AC5.GRIETA + 1, 916)), lv = t < AC5.GRIETA + 1 ? 140 : lerp(140, 70, seg(t, 913, 920)) - (win(t, 890, 900) ? seg(t, 890, 900) * 30 : 0);
    const wide = cEnc(-1500, 900, .6, -100, 100, -200, -300), tem = cEnc(-2000, 800, 2.0, -100, 40, 300, -140), cadena = cEnc(-1100, 800, 1.3, -60, 60, 100, -160), bei = cEnc(-900, 640, 2.6, -90, 40, 280, -130), bar = cEnc(-2000, 900, 1.4, -160, 60, 200, -200), cau = cEnc(-600, 1100, 2.4, -60, 40, 640, -130), fer = cEnc(-1500, 900, 2.8, -40, 40, 500, -120);
    camSet(plano(t, [[868, wide], [869, tem], [874, t2 => shake(wide, t2, .2)], [879.6, bei], [884, cadena], [890, bar], [895, cau], [900.4, fer], [907, cadena], [912, t2 => shake(wide, t2, .5)], [916, fer], [926, wide]]));
    const ns = Math.min(24, Math.max(0, (t - 878) * 1.2)), crack = seg(t, 905, AC5.GRIETA), brk = seg(t, AC5.GRIETA, AC5.GRIETA + 1.2), gapF = t > 902;
    plazaLluvia(t, { night: .97, lit: .7, rebosa: 1.4, items: put_ => {
      put_(1000, () => riada(t, xf, lv)); if (t > AC5.HIELO - .4) put_(1000, () => muroHielo(t, -2300, 250, 1750, 220 * clamp((t - AC5.HIELO + .4) * 2.5), crack, brk));
      filaSacos(put_, [-1500, 300], [-1500, 1600], ns, 2);
      vecino(put_, t, 'tempano', { angry: t < 878, happy: win(t, 878, 905), wide: t > 905, blow: win(t, 869, 873) }, -2050, 760, { flip: true });
      vecino(put_, t, 'duplex', { print: Math.floor(t * 4) % 2 === 0, happy: true }, -900, 520, { flip: true, after: () => { for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i / 3) % 1); if (t > 880) saco(lerp(-950, -1300, u), 40 + Math.sin(u * PI) * 40, lerp(520, 700, u), .8); } } });
      vecino(put_, t, 'beige', { party: true, point: true, angry: win(t, 879.6, 884) }, -900, 640, { flip: true, after: () => megafono(-930, 84, 636, true) });
      [['bruno', -1200, 720], ['clemencia', -1320, 800], ['evaristo', -1240, 900], ['lina', -1360, 1000], ['prospero', -1260, 1120], ['teo', -1380, 1240], ['tito', -1280, 1360], ['valeria', -1400, 1480]].forEach(([id, x, z], i) => { if (t < 880) return; vecino(put_, t, id, { happy: true, legL: Math.floor(t * 2 + i) % 2 }, x, z, { flip: i % 2 === 0 }); });
      baronV(put_, t, -1900, 80, 1100, { blow: win(t, 890, 900), happy: true }, { flip: true });
      vecino(put_, t, 'caudal', { open: 1, happy: true, spin: Math.floor(t * 2) }, -600, 1100, {}); for (const [id, dx] of [['pipa', 90], ['pituca', 150], ['severino', -110]]) vecino(put_, t, id, { wide: true }, -600 + dx, 1130, { flip: dx < 0 });
      if (gapF) put_(900, () => { const b = t > 916 ? Math.exp(-(t - 916) * 1.4) : 0, w = Math.sin((t - 916) * 24) * .35 * b; flanAplasta('fermin', { worry: t < 916, wide: win(t, 915.6, 917.6), happy: t > 920, wet: t > 916 }, -1500, 0, 900, 1.5 * (1 + w), .78 * (1 - w * .8)); posMark('fermin', -1500, 0, 900, 50); }); },
      fx: tt => { if (win(t, 890, 902)) { const p = toPx(PJ(-2000, -lv - 40, 1000)); steamPuffs(t, p[0], p[1], W * .14, Math.min(1, (t - 890) * 2, (902 - t) * 2), { n: 24, rise: 1.6 }); const A = toPx(PJ(-1940, -100, 1100)), B = toPx(PJ(-2300, -lv, 1000)); blastPx(t, A, B, .8, .9); }
        if (win(t, 869, 873)) { const A = toPx(PJ(-2080, -80, 760)), B = toPx(PJ(-2300, -120, 900)); chorroAgua(t, A, B, .8, .5); } } });
    flashRelampago(fl);
    bigWord('¡CRAC!', t, AC5.HIELO, AC5.HIELO + 1.4, '#cfefff', { y: .3, size: 50 }); bigWord('¡BOING!', t, 916.1, 917.8, '#ffd24a', { y: .3, size: 50 });
    postFx(t, { tone: [180, 190, 230], vig: .62 }); fadeTo('#000', 1 - seg(t, 868, 868.4)); return; }
  /* el duelo en la coronación y la llave maestra */
  const R = ramCorona(t), gid = t > 962.4 ? (t > 1004 ? 'grifoOxido' : 'grifoHelado') : 'grifo', ang = t < AC5.GIRA[0] ? Math.sin(t * 20) * .01 * (t > 972 ? 1 : 0) : (eio(seg(t, AC5.GIRA[0], 996)) * 2.5 + eio(seg(t, 997.6, AC5.GIRA[1]))) * TAU;
  const wide = cEnc(-100, 560, .9, -140, 80, -100, -180), duo = cEnc(100, 520, 1.6, -100, 60, 100, -160), gC = cEnc(PR.TOMA.x, PR.TOMA.z, 2.4, -260, 30, 200, -200), ramC = cEnc(-80, 420, 3.2, -40, 40, 160, -100), fall = cEnc(-300, 860, 1.0, 200, 40, 200, -160), rosa = cEnc(900, 420, 2.2, -60, 40, 140, -130), rue = cEnc(-300, 560, 1.7, -120, 60, 160, -160), drop = cEnc(PR.TOMA.x - 160, PR.TOMA.z, 6.0, -170, 40, 470, -170);
  camSet(plano(t, [[930, wide], [934, gC], [939.4, ramC], [941.6, duo], [945, fall], [950, t2 => camKeys(t2, [[950, fall], [956, duo]])], [956, gC], [960, duo], [964, rosa], [972, rue], [990, t2 => shake(rue, t2, .15)], [999.6, rue], [1000, drop], [1006, wide]]));
  fill('#000'); const op = t < 990 ? 1 : 1 - seg(t, 990, 999.6), jet = win(t, 942, 945.6), ice = seg(t, 958, 962.4), coins = win(t, 956, 962);
  drawCorona(t, { open: op, flash: fl, wheel: ang, ice: t > 960 ? 1 : 0, rain: lluviaK(t), townOff: 0, alarm: win(t, 964, 972), items: put_ => {
    actor(put_, gid, { talk: epHabla('grifo', t), angry: t < 1004, drip: t < 1002 ? Math.floor(t * 3) % 4 : 0, look: -1, blink: t > 1004 && blinkAt(t, 5) }, PR.TOMA.x, 120, PR.TOMA.z, { flip: true });
    /* Ramiro */ if (!R.baron) vecino(put_, t, 'ramiro', ramF(t, { angry: t > 936, ...(R.walk ? waddle(t) : {}), kick: R.push && Math.floor(t * 3) % 2 }), R.x, R.z, { y: R.y, rot: R.rot });
    else { put_(R.z, () => { baronDraw(t, R.x, R.y - 40, R.z, { happy: true, blow: true }, { jet: 1, jetLen: 300 }); pxDraw('ramiro', ramF(t), R.x, R.y + 50, R.z - 2); posMark('ramiro', R.x, R.y + 50, R.z, 40); }); }
    if (t > 954) baronV(put_, t, -40, 70, 480, { happy: true });
    vecino(put_, t, 'rosa', { ...(win(t, 964, 967) ? andar(t, .2) : {}) }, t < 964 ? 700 : lerp(700, 1000, seg(t, 964, 967)), 420, { flip: t < 964, rot: t > 968 ? -PI / 2 : 0 });
    if (t > 955) vecino(put_, t, 'tarifa', { smirk: true, talk: epHabla('tarifa', t) }, 560, 560, { flip: true }); if (t > 957) vecino(put_, t, 'tempano', { blow: win(t, 958, 962.4), happy: t > 962.4 }, 80, 520, {});
    if (t > 964) vecino(put_, t, 'lina', { angry: win(t, 966, 972) }, t < 972 ? 880 : -300, t < 972 ? 430 : 450, { after: () => { if (t < 972) paraguas(910, 0, 428); } });
    /* el equipo llega a la rueda */ for (const [id, x, z, t0] of RUEDA_EQ) { if (t < t0 || id === 'lina') continue; const u = seg(t, t0, t0 + 1.2); vecino(put_, t, id, { ...(id === 'beige' ? { party: true } : {}), angry: true, ...(u < 1 ? andar(t, .2) : { legL: Math.floor(t * 3) % 2 }) }, lerp(x - 300, x, u), z, { flip: x > -260 }); }
    if (t > 979.6) baronV(put_, t, -160, 70, 470, { happy: false, angry: true }, { flip: true }); },
    fx: () => { if (jet) { const g = pxFoot(PR.TOMA.x - 160, 120 + 48, PR.TOMA.z), A = g, B = toPx(PJ(R.x, -30, R.z)); chorroAgua(t, A, B, 1, 1.2); }
      if (coins) { const A = toPx(PJ(560, -60, 560)), B = toPx(PJ(PR.TOMA.x, -60, PR.TOMA.z)); monedasChorro(t, 956, A, B, 1, 40); }
      if (ice > 0 && ice < 1) { const A = toPx(PJ(110, -70, 520)), B = pxFoot(PR.TOMA.x - 160, 120 + 48, PR.TOMA.z); aliento(t, A, B, 1); } } });
  flashRelampago(fl); if (t < LLU_FIN + 2) lluvia3D(t, lluviaK(t));
  bigWord('¡CLONC!', t, 956.6, 958, '#ffd24a', { y: .25, size: 56 });
  postFx(t, { tone: t > 1004 ? [200, 210, 240] : [180, 190, 230], vig: .62 }); fadeTo('#000', 1 - seg(t, 930, 930.4)); if (t > AC5.END - 1.5) fadeTo('#fff', seg(t, AC5.END - 1.5, AC5.END) * .8);
}
