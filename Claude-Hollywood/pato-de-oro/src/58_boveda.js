/* =====================================================================
   EL PATO DE ORO · DENTRO DE LA BÓVEDA (domingo, 23:52 → 00:00):
   la galería y el juego de las estatuas · el pasillo de los láseres · la puerta por fuera (Fermín y Beige) · el foso · bajo el agua
   ===================================================================== */
/* la cuenta atrás de la cerradura de tiempo (en segundos que quedan), de 3:00 a 0:03 entre la llegada de Fermín y el ¡CLAC! */
const remAt = t => t < LAS.FUERA[0] ? 180 : t < FOS.CLAC ? lerp(180, 3, (t - LAS.FUERA[0]) / (FOS.CLAC - LAS.FUERA[0])) : 3;
const remTxt = t => { const r = Math.ceil(remAt(t)); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; };
/* las poses de Ramiro-estatua (cambian cada vez que Caudal se da la vuelta) */
const POSES = [{ chop: true }, { kick: true }, { chop: true, flipP: true }, { chop: true, wide: true }];
function poseAt(t) { let k = 0; for (const [a, b] of BOV.TURN) if (t > (a + b) / 2) k++; return POSES[Math.min(k, POSES.length - 1)]; }
/* la estatua en brazos (delante del cuerpo) */
function estatuaEnBrazos(x, y, z, k = .55, rot = 0) { pxDraw('estatua', { spy: true, feet: true, chop: true }, x + 6, y + 6, z - 2, { k, rot }); }
/* ---------- la galería ---------- */
function sceneGaleria(t) {
  const [P1, P2] = BV.PED, bec = seg(t, ...BOV.BEC), off = seg(t, ...BOV.OFFICE), baja = seg(t, ...BOV.BAJA), coge = seg(t, ...BOV.COGE), sal = seg(t, BOV.COGE[1], BOV.END - .4);
  const turnW = BOV.TURN.find(([a, b]) => t >= a && t < b), away = !!turnW;
  /* Caudal: mira la colección; en cada vuelta da unos pasos hacia el despacho y se gira; al final entra en el despacho */
  let cx = -330, cz = 820, cf = {}, cflip = false; { let k = 0; for (const [a, b] of BOV.TURN) { const u = seg(t, a, b); cx -= (u < .6 ? sm(u / .6) : 1 - sm((u - .6) / .4)) * 120; if (t > b) k++; } if (t > BOV.OFFICE[0]) { cx = lerp(-330, -BV.X + 40, sm(off)); cz = lerp(820, 800, off); } cflip = away || (off > 0 && off < 1) ? false : false; cf = { ...(away && Math.sin((t - turnW[0]) * 4) > 0 ? andar(t, .3) : {}), ...(off > 0 && off < 1 ? andar(t, .3) : {}) }; }
  const pose = poseAt(t), rx = t < BOV.BAJA[0] ? P2[0] : t < BOV.COGE[0] ? lerp(P2[0], 0, baja) : lerp(0, BV.X - 60, sm(sal)), ry = t < BOV.BAJA[0] ? PED_TOP : lerp(PED_TOP, 0, baja) + hop(baja, 40), rz = t < BOV.BAJA[0] ? P2[1] - 2 : t < BOV.COGE[0] ? lerp(P2[1] - 2, 900, baja) : lerp(900, 730, sal);
  const wide = cEnc(0, 1000, 1.0, -200, 40, -200, -150), dos = cEnc(0, 960, 2.6, -160, 40, 200, -120), cau = cEnc(-240, 820, 3.0, -90, 50, 200, -100), ram = cEnc(P2[0], P2[1], 5.0, -170, 50, 500, -140), reloj = cEnc(-BV.X + 40, BV.CLOCK, 4.0, -300, 40, 500, -260), sale = cEnc(400, 820, 1.8, -90, 40, 0, -100);
  SOL.on = 0; camSet(t < BOV.BEC[1] ? wide : t < 374.0 ? dos : t < 383.6 ? cau : t < 384.4 ? reloj : t < 394.0 ? cau : t < BOV.OFFICE[0] ? (away ? ram : dos) : t < BOV.BAJA[0] ? wide : t < BOV.COGE[1] + .4 ? dos : sale);
  drawGaleria(t, { clock: t < 395 ? '23:52' : t < 412 ? '23:53' : '23:54', office: off < .5 ? sm(off * 2) : 1 - sm((off - .5) * 2) * .0, statue: t < BOV.COGE[0] + .4 ? { shine: 1 } : { statue: false },
    pareja: (x, z) => pedestal(t, x, z, { statue: false, plaque: 'LA PAREJA' }),
    items: put_ => {
      if (t < BOV.BAJA[0]) put_(P2[1] - 2, () => { pxDraw('ramiroOro', { spy: true, feet: true, shades: true, ...pose, wide: away && Math.floor(t * 3) % 2 === 0 }, rx, ry, rz, { flip: !!pose.flipP }); mosca(t, rx + 26, ry + 46, rz - 2, { land: away ? 0 : 1 }); });
      else actor(put_, 'ramiroOro', { spy: true, feet: true, shades: true, ...(sal > 0 && sal < 1 ? waddle(t, .26) : {}), quack: epHabla('ramiro', t) }, rx, ry, rz, { shadow: ry < 5, after: () => { if (t > BOV.COGE[0] + .4) estatuaEnBrazos(rx, ry, rz); mosca(t, rx + 30, ry + 60, rz - 3); } });
      if (t < BOV.OFFICE[1]) actor(put_, 'caudal', { ...cf, talk: epHabla('caudal', t), happy: win(t, 370, 374), sad: win(t, 375.6, 383.6), shine: true, wide: !away && BOV.TURN.some(([a, b]) => t > b && t < b + 1.6), spin: Math.floor(t * 1.2), blink: blinkAt(t, 9) }, cx, 0, cz, { flip: cflip, a: 1 - seg(t, BOV.OFFICE[1] - .6, BOV.OFFICE[1]) });
      for (const i of [0, 1]) if (bec < 1) actor(put_, 'becario', { blink: blinkAt(t, 3 + i), ...andar(t + i * .1, .22) }, lerp(300 + i * 80, BV.X - 30, bec), 0, 700 + i * 50, { flip: false });
    } });
  postFx(t, { tone: [255, 236, 210], vig: .55 });
  fadeTo('#000', 1 - seg(t, BOV.A, BOV.A + .6)); if (t > BOV.END - .5) fadeTo('#000', seg(t, BOV.END - .5, BOV.END));
}
/* ---------- el pasillo de los láseres ---------- */
const LZ = [1900, 1600, 1300, 1000, 700];
const LY = { 1900: [-14, -24], 1600: [-118, -100], 1300: [-26, -40], 1000: [-30, -64], 700: [-80, -20] };
const sensorOf = z => Math.round((z - 400) / 300);
const LOFF = { 1300: LAS.REB + .3, 1000: LAS.PIPS[0], 700: LAS.PIPS[1], 1600: LAS.PIPS[2], 1900: LAS.PIPS[3] };
function ramiroPasillo(t) {
  if (t < LAS.REB) { const u = seg(t, LAS.IN[0] + .4, LAS.REB - .2); const z = lerp(2250, 1370, u), hp = Math.max(0, 1 - Math.abs(z - 1910) / 70); return { x: 0, y: hop(hp, 26) * (hp > 0 ? 1 : 0), z, f: { ...(u > 0 && u < 1 ? waddle(t, .3) : {}) } }; }
  if (t < LAS.PIPS[3] + .8) { const k = LAS.PIPS.filter(p => t > p - .5).length; return { x: 0, y: 0, z: 1370, f: { chop: win(t, LAS.REB, LAS.REB + .6) || LAS.PIPS.some(p => win(t, p - .5, p + .3)), wide: win(t, LAS.REB, LAS.REB + 2.4) }, flip: k % 2 === 1 }; }
  if (t < LAS.FUERA[0]) { const u = seg(t, LAS.PIPS[3] + .8, LAS.VENT[0] + 1.2); return { x: lerp(0, -30, u), y: 0, z: lerp(1370, 1060, u), f: { ...(u > 0 && u < 1 ? waddle(t, .3) : {}), wide: win(t, LAS.VENT[0], LAS.VENT[1] + .6) } }; }
  const u = seg(t, ...LAS.RUN); return { x: lerp(-30, -50, u), y: 0, z: lerp(1060, 380, u), f: { ...(u > 0 && u < 1 ? waddle(t, .2) : {}), quack: t > LAS.MOSCA + 2.8 && Math.floor(t * 3) % 2 === 0 } };
}
function scenePasillo(t) {
  if (win(t, ...LAS.FUERA)) return scenePuertaFuera(t, LAS.FUERA[0], LAS.FUERA[1]);
  const R = ramiroPasillo(t), vent = seg(t, ...LAS.VENT), lx = 60, lz = t < LAS.FUERA[0] ? 1200 : lerp(1200, 460, seg(t, ...LAS.RUN)), ly = t < LAS.VENT[0] ? 330 : lerp(330, 0, Math.pow(vent, 2));
  const fondo = cEnc(0, 1700, 1.2, -150, 40, 300, -110), med = cEnc(0, R.z, 2.8, -60, 60, R.z - 700, -80), reb = cEnc(0, 1340, 2.0, -160, 40, 500, -150), lina = cEnc(20, 1130, 2.6, -70, 50, 400, -90), run = cEnc(-20, R.z, 2.2, -80, 50, R.z - 900, -90);
  SOL.on = 0; camSet(t < LAS.IN[0] + 6 ? fondo : t < LAS.REB ? med : t < LAS.PIPS[3] + .8 ? reb : t < LAS.FUERA[0] ? lina : run);
  drawPasillo(t, { lasers: LZ.map(z => ({ z, y0: LY[z][0], y1: LY[z][1], on: t < LOFF[z] ? 1 : 1 - seg(t, LOFF[z], LOFF[z] + .2) })), dead: i => { const z = LZ.find(zz => sensorOf(zz) === i); return z ? LOFF[z] : null; }, vent: sm(seg(t, LAS.VENT[0] - .6, LAS.VENT[0])),
    items: put_ => {
      actor(put_, 'ramiroOro', { spy: true, feet: true, shades: true, ...R.f, quack: R.f.quack || epHabla('ramiro', t) }, R.x, R.y, R.z, { flip: R.flip, after: () => { estatuaEnBrazos(R.x, R.y, R.z); mosca(t, R.x + 30, R.y + 60, R.z - 3, { land: t > LAS.MOSCA ? sm(seg(t, LAS.MOSCA, LAS.MOSCA + 1)) : 0 }); } });
      if (t > LAS.VENT[0] - .4) actor(put_, 'lina', { happy: t > 458, wide: vent < 1, talk: epHabla('lina', t), blink: blinkAt(t, 47), ...(t > LAS.RUN[0] && t < LAS.RUN[1] ? andar(t, .2) : {}) }, lx, ly, lz, { shadow: ly < 5, after: () => paraguas(lx + 8, ly, lz - 1) });
    },
    fx: () => { /* los rebotes: del ala dorada al sensor del techo */
      const hits = [[LAS.REB, 1300]].concat(LAS.PIPS.map((p, i) => [p, [1000, 700, 1600, 1900][i]]));
      for (const [th, z] of hits) if (win(t, th - .45, th + .05)) { const W_ = [R.x + (R.flip ? -18 : 18), -32, R.z - 4]; laser([LZ.includes(z) ? -PS2.X + 8 : 0, LY[z][0], z], W_, 1); laser(W_, [0, PS2.CE + 18, 400 + sensorOf(z) * 300], 1); const p = toPx(PJ(...W_)); estrellita(p[0], p[1], 12 * U * PS(W_[2]), 1); } } });
  postFx(t, { tone: [220, 226, 255], vig: .6 });
  for (const p of [LAS.REB + .3, ...LAS.PIPS]) bigWord('¡PIP!', t, p, p + .6, '#ff8a80', { y: .2, size: 44 });
  fadeTo('#000', 1 - seg(t, LAS.A, LAS.A + .5)); if (t > LAS.END - .3) fadeTo('#000', seg(t, LAS.END - .3, LAS.END) * .6);
}
/* ---------- la puerta por fuera: Fermín con el estetoscopio y Beige con el plano ---------- */
function scenePuertaFuera(t, a, b) {
  const done = t > FOS.CLAC, cerca = cEnc(400, 820, 4.2, -120, 50, 300, -110), dos = cEnc(260, 820, 2.4, -110, 40, 100, -110);
  SOL.on = 0; camSet(t - a < 3 || (t > FOS.CLAC - .2 && t < FOS.CLAC + 1.2) ? dos : cerca);
  const spin = done ? 0 : Math.floor(t * 9) * .157 * (Math.sin(t * 1.3) > 0 ? 1 : -1);
  drawPuertaFuera(t, { count: done ? 'ABIERTA' : remTxt(t), spin, green: done, door: 0,
    items: (put_, tt, C) => {
      actor(put_, 'fermin', { wide: done || win(t, 463, 465.4), happy: t > FOS.CLAC + 1.4, talk: epHabla('fermin', t), blink: blinkAt(t, 7) }, 330, 0, 820, { dx: trem(t, done ? .4 : 1.5),
        after: () => { if (t - a > 4) { const p = PJ(330 + trem(t, 1.5), -64, 818), s = PS(820); estetoscopio(330 + trem(t, 1.5), 62, 818, 412, 160, {}); } } });
      actor(put_, 'beige', { talk: epHabla('beige', t), happy: done, blink: blinkAt(t, 8) }, 140, 0, 790, { k: .9 });
    } });
  postFx(t, { tone: [230, 230, 255], vig: .6 });
  if (!done) { const k = Math.floor(t * 9); if (k % 3 === 0) bigWord('clic', t, k / 9, k / 9 + .2, '#fff6d0', { y: .22 + (k % 2) * .05, size: 26 }); }
  bigWord('¡CLAC!', t, FOS.CLAC, FOS.CLAC + .9, '#8aff9a', { y: .28, size: 70 });
  fadeTo('#000', 1 - seg(t, a, a + .3)); if (t > b - .3) fadeTo('#000', seg(t, b - .3, b));
}
/* ---------- bajo el agua (a pantalla: agua verde-azul, haces, burbujas, paredes de piedra y el fondo) ---------- */
function bajoAgua(t, o = {}) { const k = insK(), gold = clamp(o.gold ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([60, 150, 160], [220, 190, 90], gold * .5))); g.addColorStop(1, cssc(mixc([10, 40, 56], [90, 70, 20], gold * .4))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  /* la superficie con su brillo y los haces que bajan */ ctx.fillStyle = 'rgba(220,250,255,.5)'; for (let x = 0; x < W; x += 40 * k) ctx.fillRect(x, H * .04 + Math.sin(t * 2 + x * .02) * 4 * k, 24 * k, 3 * k);
  for (let i = 0; i < 6; i++) { const x = W * (.1 + i * .17) + Math.sin(t * .5 + i) * 30 * k, w = (40 + hsh(i, 2) * 60) * k; const gg = ctx.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, 'rgba(230,255,255,.22)'); gg.addColorStop(1, 'rgba(230,255,255,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w * 2.4, H); ctx.lineTo(x + w * 1.2, H); ctx.fill(); }
  /* las paredes de piedra del foso y el fondo */ ctx.fillStyle = 'rgba(40,60,60,.9)'; ctx.fillRect(0, 0, W * .08, H); ctx.fillRect(W * .92, 0, W * .08, H); ctx.fillStyle = 'rgba(70,96,92,.7)'; for (let y = 0; y < H; y += 46 * k) { ctx.fillRect(0, y, W * .08, 2 * k); ctx.fillRect(W * .92, y, W * .08, 2 * k); }
  ctx.fillStyle = 'rgb(40,56,50)'; ctx.fillRect(0, H * .9, W, H * .1); for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(${80 + hsh(i, 1) * 40 | 0},${100 + hsh(i, 2) * 30 | 0},${90 + hsh(i, 3) * 20 | 0},.9)`; ctx.beginPath(); ctx.ellipse(hsh(i, 4) * W, H * .91 + hsh(i, 5) * H * .05, (12 + hsh(i, 6) * 30) * k, (6 + hsh(i, 7) * 10) * k, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  const cell = Math.round(H / 70), at = (id, f, x, y, kk = 1, oo = {}) => { const c = elencoCanvas(id, f); pxBlit(c, x, y, Math.max(1, Math.round(cell * kk * ELENCO[id].cell / 2.6)), oo); };
  if (o.statue) at('estatua', { spy: true, feet: true, chop: true }, W * o.statue.x, H * o.statue.y, .9, { rot: o.statue.rot ?? 0 });
  if (o.caudal) at('caudal', { ...o.caudal.f, wet: true }, W * o.caudal.x, H * o.caudal.y, .9, { rot: o.caudal.rot ?? 0 });
  if (o.ramiro) { const R = o.ramiro, f = { spy: true, feet: true, ...R.f }; at('ramiro', f, W * R.x, H * R.y, 1, { rot: R.rot ?? 0 }); if ((R.paint ?? 0) > .01) at('ramiroOro', f, W * R.x, H * R.y, 1, { rot: R.rot ?? 0, a: R.paint });
    if (R.hold) at('estatua', { spy: true, feet: true, chop: true }, W * R.x + 4 * cell, H * R.y + 2 * cell, .5, { rot: R.rot ?? 0 }); }
  if (o.umbrella) { const U_ = o.umbrella; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(240,120,170)'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.moveTo(W * U_.x0, H * U_.y0); ctx.lineTo(W * U_.x1, H * U_.y1); ctx.stroke(); ctx.strokeStyle = 'rgb(60,50,56)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.arc(W * U_.x1 - 8 * k, H * U_.y1, 8 * k, 0, PI); ctx.stroke(); ctx.restore(); T0(); }
  /* la nube dorada de pintura y las burbujas */
  if (o.cloud) { const C = o.cloud; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 60; i++) { const a = hsh(i, 1) * TAU, r = (20 + C.u * 160 * hsh(i, 2)) * k, x = W * C.x + Math.cos(a) * r, y = H * C.y + Math.sin(a) * r * .8 - C.u * 60 * k * hsh(i, 3); ctx.globalAlpha = (1 - C.u) * .8; ctx.fillStyle = i % 3 ? 'rgb(255,214,90)' : 'rgb(255,244,170)'; ctx.fillRect(x, y, (3 + hsh(i, 4) * 5) * k, (3 + hsh(i, 4) * 5) * k); } ctx.restore(); T0(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [bx, by, n] of o.bubbles ?? []) for (let i = 0; i < n; i++) { const u = ((t * .7 + hsh(i, 3)) % 1), x = W * bx + Math.sin(t * 3 + i) * 10 * k + (hsh(i, 1) - .5) * 30 * k, y = H * by - u * H * by; ctx.strokeStyle = `rgba(230,255,255,${.8 * (1 - u)})`; ctx.lineWidth = 1.5 * k; ctx.beginPath(); ctx.arc(x, y, (3 + hsh(i, 2) * 6) * k, 0, TAU); ctx.stroke(); } ctx.restore(); T0();
}
/* ---------- el foso ---------- */
function sceneFoso(t) {
  if (win(t, ...FOS.FERMIN)) return scenePuertaFuera(t, FOS.FERMIN[0], FOS.FERMIN[1]);
  /* bajo el agua: Ramiro se hunde con la estatua, se le va la pintura, la suelta y sube */
  if (win(t, ...FOS.BAJO)) { const u = seg(t, ...FOS.BAJO), sink = sm(clamp(u / .55)), wash = seg(t, 510.0, 514.0), letgo = t > 514.2, up = seg(t, 514.4, 518.0);
    bajoAgua(t, { gold: wash * .6, ramiro: { x: .5, y: letgo ? lerp(.62, .12, sm(up)) : lerp(.18, .62, sink), paint: 1 - wash, hold: !letgo, f: { wide: true, wet: true, quack: win(t, 511, 512.5) } }, statue: letgo ? { x: .53, y: lerp(.66, .9, sm(seg(t, 514.2, 516.4))) } : null,
      cloud: wash > 0 && wash < 1 ? { x: .5, y: lerp(.18, .62, sink) - .1, u: wash } : null, bubbles: [[.5, letgo ? .6 : .5, 8]] });
    postFx(t, { vig: .7 }); fadeTo('#fff', 1 - seg(t, FOS.BAJO[0], FOS.BAJO[0] + .4)); return; }
  /* bajo el agua: Caudal se hunde y abraza la estatua; Ramiro se zambulle con el paraguas y lo engancha */
  if (win(t, FOS.CBAJO[0], FOS.GANCHO[1])) { const u = seg(t, FOS.CBAJO[0], FOS.CBAJO[0] + 2.4), hook = seg(t, ...FOS.GANCHO), dive = sm(seg(t, FOS.GANCHO[0], FOS.GANCHO[0] + 1.2));
    bajoAgua(t, { gold: .1, statue: { x: .5, y: .9 }, caudal: { x: .52, y: lerp(.3, .9, sm(u)), f: { happy: t > FOS.CBAJO[0] + 2.6, sad: t < FOS.CBAJO[0] + 2.6, talk: epHabla('caudal', t), open: t > FOS.CBAJO[0] + 3 } },
      ramiro: t > FOS.GANCHO[0] ? { x: .46, y: lerp(-.05, .32, dive), rot: PI, f: { wide: true, wet: true } } : null, umbrella: t > FOS.GANCHO[0] + .6 ? { x0: .46, y0: .34, x1: .5, y1: lerp(.34, .66, clamp(hook * 2)) } : null, bubbles: [[.52, .7, 10]] });
    postFx(t, { vig: .7 }); fadeTo('#fff', 1 - seg(t, FOS.CBAJO[0], FOS.CBAJO[0] + .4)); return; }
  const ach = t < FOS.SALTA, door = sm(seg(t, FOS.ABRE, FOS.ABRE + 2.0)), cIn = sm(seg(t, ...FOS.CAUDAL)), sub = seg(t, FOS.SUBE, FOS.SUBE + .8), tir = seg(t, ...FOS.TIRAN), sal = seg(t, ...FOS.SALEN);
  /* Ramiro: llega con la estatua, estornuda, salta; sale del agua sin pintura; al final todos salen por la puerta */
  let R; if (t < FOS.SALTA) R = { x: -40, y: 0, z: lerp(420, 760, sm(seg(t, FOS.A - .4, FOS.A + 1.4))), f: { spy: true, feet: true, shades: true, wide: win(t, FOS.ACHIS, FOS.ACHIS + 1.2), quack: epHabla('ramiro', t) || win(t, FOS.ACHIS, FOS.ACHIS + .4) }, gold: 1, hold: true };
    else if (t < FOS.SUBE) { const j = seg(t, FOS.SALTA, FOS.SALTA + .8); R = { x: lerp(-40, -80, j), y: hop(j, 60) - j * 60, z: lerp(760, 960, j), f: { spy: true, feet: true, wide: true }, gold: 1, hold: true, hide: j >= 1 }; }
    else if (t < FOS.TIRAN[1]) R = { x: -80, y: -FS.WY + 6, z: 960, f: { spy: true, wet: true, quack: epHabla('ramiro', t) }, crop: 9, swim: true };
    else if (t < FOS.SALEN[0]) R = { x: -120, y: 0, z: 860, f: { spy: true, feet: true, wet: true, shades: t > 556, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) } };
    else R = { x: lerp(-120, 0, sal), y: 0, z: lerp(860, 1900, sm(sal)), f: { spy: true, feet: true, shades: true, ...waddle(t, .26) } };
  /* Caudal: al otro lado de la pasarela; salta; lo sacan; sentado y empapado */
  let C; if (t < FOS.CSALTA) C = { x: lerp(-700, 0, cIn), y: 0, z: lerp(1500, 1360, cIn), f: { angry: t < 497, sad: win(t, 499.6, 503), talk: epHabla('caudal', t), ...(cIn > 0 && cIn < 1 ? andar(t, .3) : {}), spin: Math.floor(t * 3) } };
    else if (t < FOS.TIRAN[0]) { const j = seg(t, FOS.CSALTA, FOS.CSALTA + .7); C = { x: 0, y: hop(j, 40) - j * 160, z: lerp(1360, 1160, j), f: { wide: true }, hide: j >= 1 }; }
    else if (t < FOS.TIRAN[1]) C = { x: lerp(0, -10, tir), y: lerp(-180, 0, sm(tir)), z: lerp(1100, 880, sm(tir)), f: { wet: true, wide: true }, statue: true, crop: tir < .5 ? 20 : null };
    else if (t < FOS.SALEN[0]) C = { x: 120, y: 0, z: 870, f: { wet: true, sad: t < 553.6, happy: t > 556.4, talk: epHabla('caudal', t), blink: blinkAt(t, 9) }, statue: true };
    else C = { x: lerp(120, 60, sal), y: 0, z: lerp(870, 1960, sm(seg(t, FOS.SALEN[0] + .8, FOS.SALEN[1]))), f: { wet: true, happy: true, ...andar(t, .34) }, statue: true };
  const rings = [[FOS.SALTA + .8, -80, 960, .8], [FOS.SUBE, -80, 960, .6], [FOS.CSALTA + .7, 0, 1160, 1], [FOS.GANCHO[0], -60, 1000, .6]];
  const wide = cEnc(0, 1100, .9, -200, 40, -200, -320), ach_ = cEnc(-40, 760, 3.4, -70, 60, 200, -90), cau = cEnc(0, 1360, 2.6, -120, 50, 400, -110), duelo = cEnc(-20, 1050, 1.5, -100, 40, 200, -240), agua = cEnc(-40, 980, 2.2, -40, 60, 300, -200), final = cEnc(0, 880, 2.6, -90, 50, 200, -100), puerta = cEnc(0, 1800, 1.0, -230, 40, 200, -180);
  SOL.on = 0; camSet(t < FOS.ACHIS + 1.6 ? ach_ : t < 496.6 ? cau : t < 498.0 ? wide : t < 503.4 ? cau : t < FOS.SALTA ? ach_ : t < FOS.BAJO[0] ? duelo : t < FOS.CSALTA ? agua : t < FOS.CBAJO[0] ? duelo : t < FOS.ABRE ? agua : t < FOS.ABRE + 2 ? puerta : t < FOS.SALEN[0] ? final : puerta);
  const red = t > 496.6 && t < FOS.ABRE ? 1 : 0;
  drawFoso(t, { count: t > 496.6 ? (t > FOS.CLAC ? 'ABIERTA' : remTxt(t)) : null, door, gold: t > FOS.BAJO[1] ? .35 * (1 - seg(t, FOS.BAJO[1], FOS.BAJO[1] + 20)) : 0, rings, red,
    items: put_ => {
      if (!R.hide) { const id = R.gold ? 'ramiroOro' : 'ramiro'; put_(R.z - .3, () => { if (!R.swim) pxShadow(id, R.x, R.z, R.y); pxDraw(id, R.f, R.x, R.y, R.z, { crop: R.crop }); if (R.hold) estatuaEnBrazos(R.x, R.y, R.z); if (t < FOS.SALTA && t > FOS.A) mosca(t, R.x + 30, R.y + 60, R.z - 3, { land: t < FOS.ACHIS ? 1 : 0 }); posMark('ramiro', R.x, R.y, R.z, 60); }); }
      if (!C.hide) put_(C.z - .3, () => { if ((C.y ?? 0) >= 0) pxShadow('caudal', C.x, C.z, 0, { w: 26 }); pxDraw('caudal', C.f, C.x, C.y, C.z, { crop: C.crop }); if (C.statue) pxDraw('estatua', { spy: true, feet: true, chop: true }, C.x - 40, C.y, C.z - 4, { k: .55 }); posMark('caudal', C.x, C.y, C.z, 110); });
      /* Lina (y los becarios que llegan a tirar) */
      const lx = t < FOS.TIRAN[0] ? -160 : -150, lz = t < FOS.SALEN[0] ? 820 : lerp(820, 1900, sm(sal));
      actor(put_, 'lina', { wide: win(t, FOS.SALTA, FOS.SUBE + 2), happy: t > 555, talk: epHabla('lina', t), blink: blinkAt(t, 47), ...(sal > 0 ? andar(t, .26) : {}) }, lx + (sal > 0 ? sal * 100 : 0), 0, lz, { after: () => { if (!win(t, FOS.GANCHO[0], FOS.TIRAN[1])) paraguas(lx + 8, 0, lz - 1); else { const a = PJ(lx + 10, -30, lz - 1), b = PJ(-60, FS.WY - 10, 980), s = PS(900); ctx.strokeStyle = 'rgb(240,120,170)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } });
      if (t > FOS.TIRAN[0] - 1) for (const i of [0, 1]) { const bin = seg(t, FOS.TIRAN[0] - 1, FOS.TIRAN[0]); actor(put_, 'becario', { blink: blinkAt(t, 3 + i), ...(bin < 1 || sal > 0 ? andar(t + i * .1, .22) : {}), wide: t < FOS.TIRAN[1] }, lerp(-900, -260 - i * 70, bin) + (sal > 0 ? sal * 300 : 0), 0, lerp(840 + i * 30, 1900, sal > 0 ? sm(sal) : 0), {}); }
      /* Fermín y Beige se asoman por la puerta abierta */
      if (door > .5) for (const [id, x, f] of [['fermin', 120, { happy: true }], ['beige', -120, { happy: true }]]) actor(put_, id, { ...f, blink: blinkAt(t, 7) }, x, 0, 1900, { k: id === 'beige' ? .9 : 1, dx: id === 'fermin' ? trem(t, .6) : 0 });
    },
    fx: () => { if (t > FOS.SALTA + .7 && t < FOS.SALTA + 1.6) salpica(t - FOS.SALTA - .7, -80, 960); if (t > FOS.CSALTA + .6 && t < FOS.CSALTA + 1.6) salpica(t - FOS.CSALTA - .6, 0, 1160, 1.5); if (t > FOS.SUBE && t < FOS.SUBE + .8) salpica(t - FOS.SUBE, -80, 960, .5); } });
  postFx(t, { tone: [230, 236, 250], vig: .55 });
  bigWord('¡ACHÍS!', t, FOS.ACHIS, FOS.ACHIS + 1.0, '#ffffff', { y: .26, size: 74 }); bigWord('¡CHOF!', t, FOS.SALTA + .7, FOS.SALTA + 1.5, '#bfe6ff', { y: .3, size: 64 }); bigWord('¡PLOF!', t, FOS.CSALTA + .6, FOS.CSALTA + 1.4, '#bfe6ff', { y: .3, size: 64 });
  fadeTo('#000', 1 - seg(t, FOS.A, FOS.A + .3)); if (t > FOS.END - .7) fadeTo('#000', seg(t, FOS.END - .7, FOS.END));
}
/* salpicadura en el agua del foso */
function salpica(u, x, z, k = 1) { const c = PJ(x, FS.WY, z), s = PS(z) * k; for (let i = 0; i < 18; i++) { const a = -PI * (.1 + .8 * hsh(i, 1)), v = (60 + hsh(i, 2) * 120) * s, px = c[0] + Math.cos(a) * v * u, py = c[1] + Math.sin(a) * v * u + 200 * s * u * u; ctx.fillStyle = `rgba(220,246,255,${1 - u})`; ctx.fillRect(px, py, 4 * s, 4 * s); } ctx.strokeStyle = `rgba(240,250,255,${1 - u})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (20 + u * 80) * s, (5 + u * 16) * s, 0, 0, TAU); ctx.stroke(); }
