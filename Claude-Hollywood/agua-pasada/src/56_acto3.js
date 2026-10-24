/* =====================================================================
   AGUA PASADA · ACTO III · LA DIRECCIÓN (medianoche) E INTERLUDIO
   Rosa: «Lo sé, agente. Lo he sabido siempre». La trampilla que nadie abría; el Gran Grifo a la luz y su plan; la jaula; la sala
   de interrogatorios; la Tetera los saca por el tubo de vapor; el cuartel se inunda y el letrero de A.G.U.A. se hunde; salen al
   estanque, que se traga la entrada. INTERLUDIO: Ramiro, sin gabardina, en un banco de la plaza; Lina le pone el paraguas.
   ===================================================================== */
/* la trampilla redonda de latón en el suelo del cuartel (op 0…1) */
function trampilla(t, x, z, op) { const R = 70, pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU; return [x + Math.cos(a) * R, -.6, z + Math.sin(a) * R * .9]; }); const P = poly3(pts); if (!P) return;
  ctx.fillStyle = op > .02 ? 'rgb(10,30,26)' : 'rgb(150,116,56)'; ctx.fill(P); ctx.strokeStyle = 'rgb(110,84,40)'; ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.stroke(P);
  if (op > .02) { const c = PJ(x, -2, z), s = PS(z); const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * s); g.addColorStop(0, 'rgba(110,255,200,.6)'); g.addColorStop(1, 'rgba(110,255,200,0)'); ctx.fillStyle = g; ctx.fill(P); LGT(c[0], c[1] - 40 * s, 200 * s, '110,255,200', .5 * op);
    const lid = poly3([[x - R, -.6, z - R * .9], [x + R, -.6, z - R * .9], [x + R, -R * 1.6 * op, z - R * .9 - R * .2 * op], [x - R, -R * 1.6 * op, z - R * .9 - R * .2 * op]]); if (lid) { ctx.fillStyle = 'rgb(170,134,66)'; ctx.fill(lid); } } }
/* la jaula que cae del techo (y0 = altura del borde de abajo) */
function jaula(x0, x1, z0, z1, y0) { const top = y0 - 260; for (const [z, sx] of [[z1, 1], [z0, 0]]) for (let x = x0; x <= x1; x += 18) { const a = PJ(x, top, z), b = PJ(x, y0, z), s = PS(z); ctx.strokeStyle = sx ? 'rgb(30,34,32)' : 'rgb(50,56,52)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (const z of [z0, z1]) for (const y of [top, y0]) { const a = PJ(x0, y, z), b = PJ(x1, y, z); ctx.strokeStyle = 'rgb(40,46,42)'; ctx.lineWidth = Math.max(1, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* el agua que sube en el cuartel (lv en cm) con su superficie que brilla */
function aguaSube(t, lv, X0, X1, Z0, Z1) { if (lv < 1) return; const P = poly3([[X0, -lv, Z0], [X1, -lv, Z0], [X1, -lv, Z1], [X0, -lv, Z1]]); if (P) { ctx.fillStyle = 'rgba(40,120,130,.6)'; ctx.fill(P); }
  const F = poly3([[X0, -lv, Z0 + 2], [X1, -lv, Z0 + 2], [X1, 0, Z0 + 2], [X0, 0, Z0 + 2]]); if (F) { ctx.fillStyle = 'rgba(30,100,110,.5)'; ctx.fill(F); }
  for (let i = 0; i < 12; i++) { const x = X0 + hsh(i, 1) * (X1 - X0), z = Z0 + hsh(i, 2) * (Z1 - Z0), p = PJ(x + Math.sin(t * 2 + i) * 20, -lv, z), s = PS(z); ctx.fillStyle = 'rgba(200,250,250,.3)'; ctx.fillRect(p[0] - 20 * s, p[1], 40 * s, Math.max(1, s)); } }
/* escombros que caen del techo (t0 = cuándo empiezan) */
function escombros(t, t0, B, n = 14) { for (let i = 0; i < n; i++) { const st = t0 + hsh(i, 1) * 6, a = t - st; if (a < 0 || a > 2) continue; const x = B.x0 + hsh(i, 2) * (B.x1 - B.x0), z = B.z0 + hsh(i, 3) * (B.z1 - B.z0), y = B.y0 + 490 * a * a, yy = Math.min(-4, y), p = PJ(x, yy, z), s = PS(z), w = (10 + hsh(i, 4) * 26) * s;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a * (hsh(i, 5) - .5) * 6); ctx.fillStyle = 'rgb(80,110,104)'; ctx.fillRect(-w / 2, -w / 3, w, w * .66); ctx.restore(); } }
/* el viaje por el tubo de vapor (a pantalla): anillos que vienen hacia la cámara y los tres que resbalan */
function tuboViaje(t, t0) { const a = t - t0, k = insK(); fill('#0e0a08'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2 + Math.sin(a * 3) * 40 * k, cy = H / 2 + Math.cos(a * 2.3) * 30 * k;
  for (let i = 0; i < 18; i++) { const d = ((i - a * 6) % 18 + 18) % 18, r = H * .9 / (1 + d * .45), al = 1 - d / 18; ctx.strokeStyle = `rgba(${186 - d * 5},${120 - d * 4},${70 - d * 2},${al})`; ctx.lineWidth = (8 + 40 / (1 + d)) * k; ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.2, r, 0, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const ph = (a * .8 + hsh(i, 1)) % 1, r = H * .4 * ph, an = hsh(i, 2) * TAU; ctx.fillStyle = `rgba(240,240,240,${.4 * (1 - ph)})`; ctx.beginPath(); ctx.arc(cx + Math.cos(an) * r * 1.6, cy + Math.sin(an) * r, 30 * k * ph + 4 * k, 0, TAU); ctx.fill(); }
  [['tetera', {}, -.12], ['lina', { wide: true }, 0], ['ramiro', { spy: true, feet: true, wide: true }, .12]].forEach(([id, f, dx], i) => { const c = elencoCanvas(id, f), cell = Math.round(H * .18 / c.height); ctx.imageSmoothingEnabled = false; ctx.save(); ctx.translate(cx + dx * W + Math.sin(a * 4 + i) * 10 * k, cy + Math.cos(a * 5 + i) * 10 * k); ctx.rotate(Math.sin(a * 2 + i) * .4); ctx.drawImage(c, -c.width * cell / 2, -c.height * cell / 2, c.width * cell, c.height * cell); ctx.restore(); });
  ctx.restore(); T0(); }
/* el remolino en el estanque (k fuerza) */
function remolino(t, x, z, R, k) { if (k < .02) return; for (let r = 1; r <= 7; r++) { const rr = R * r / 7, pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU + t * (3 - r * .3) * k; pts.push(PJ(x + Math.cos(a) * rr, -40, z + Math.sin(a) * rr * .5)); } ctx.strokeStyle = `rgba(220,240,250,${.35 * k * (1 - r / 9)})`; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  const c = PJ(x, -40, z); ctx.fillStyle = `rgba(10,20,26,${.6 * k})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], R * .25 * PS(z), R * .12 * PS(z), 0, 0, TAU); ctx.fill(); }
function sceneActo3(t) { T_ = t; SOL.on = 0;
  /* el cuartel a medianoche: los sobres; Rosa lo sabía; la trampilla */
  if (t < AC3.DIR[0]) { const wide = cEnc(-60, 600, 1.1, -140, 60, 0, -170), rosa = cEnc(-160, 560, 3.0, -70, 40, 260, -110), ram = cEnc(40, 560, 3.2, -30, 40, 260, -100), lina = cEnc(140, 580, 3.0, -50, 40, 280, -110), hatch = cEnc(-300, 400, 2.0, -40, 40, 60, -180);
    camSet(plano(t, [[420, wide], [424, ram], [426, rosa], [436.6, lina], [439.4, rosa], [441, hatch], [446, wide]]));
    fill('#000'); const op = seg(t, 441, 443), dn = seg(t, 446, 451);
    drawCuartel(t, { screen: () => t > 440 ? (g, w, h) => { const on = Math.floor(t * 3) % 2; g.fillStyle = on ? 'rgb(30,90,70)' : 'rgb(10,40,30)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(140,255,200)'; g.font = '54px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('DIRECCIÓN', w / 2, h / 2 + 18); } : 'logo', lab: { noJar: true },
      items: put_ => { cuartelGoteras(put_, t); put_(400, () => trampilla(t, -300, 400, op));
        put_(560, () => { for (let i = 0; i < 7; i++) sobreW(-60 + (i % 4) * 28, 44, 556, { k: .8, rot: (hsh(i, 2) - .5) * .4 }); box3({ x0: -110, x1: 70, y0: -44, y1: -38, z0: 530, z1: 590 }, { front: [70, 76, 80], top: [96, 104, 108] }); });
        vecino(put_, t, 'rosa', {}, -160 + dn * -140, 560 - dn * 160, { y: -dn * 120, a: 1 - dn });
        vecino(put_, t, 'ramiro', ramF(t, { ...(dn > 0 ? waddle(t) : {}) }), 40 + dn * -300, 560 - dn * 150, { flip: true, y: -dn * 100, a: 1 - dn }); vecino(put_, t, 'lina', { wide: win(t, 430, 440), ...(dn > 0 ? andar(t) : {}) }, 140 + dn * -400, 580 - dn * 170, { flip: true, y: -dn * 100, a: 1 - dn }); } });
    postFx(t, { tone: [200, 226, 220], vig: .6 }); fadeTo('#000', 1 - seg(t, 420, 421)); if (t > AC3.DIR[0] - 1) fadeTo('#000', seg(t, AC3.DIR[0] - 1, AC3.DIR[0])); return; }
  /* la Dirección: luces arriba, el Grifo, su plan, la jaula */
  if (t < AC3.INTL[0]) { const rv = sm(seg(t, ...AC3.REVEL)), wide = cEnc(0, 760, 1.0, -170, 60, 0, -180), grif = cEnc(0, 840, 2.0, -200, 30, 300, -160), gC = cEnc(10, 840, 3.4, -160, 20, 480, -150), ram = cEnc(-120, 600, 3.0, -30, 40, 300, -100), two = cEnc(-100, 600, 2.2, -50, 50, 240, -130), tank = cEnc(DR.TANK.x, DR.TANK.z, 2.4, -160, 40, 420, -160);
    camSet(plano(t, [[452, wide], [460.6, grif], [470, ram], [472, grif], [480, gC], [488, tank], [492.4, grif], [503.6, two], [512, t2 => shake(wide, t2, win(t2, 512, 512.6) ? .6 : 0)]]));
    fill('#000'); const cage = seg(t, AC3.JAULA, AC3.JAULA + .5);
    drawDireccion(t, { reveal: rv, hundir: .5 + seg(t, 488, 500) * .3, pres: .7, alarm: t > 505 ? .6 : 0, grifo: { f: { talk: epHabla('grifo', t), angry: win(t, 492, 501), drip: Math.floor(t * 3) % 4, look: -1, turn: win(t, 494, 498) ? Math.floor(t * 6) % 4 : 0 } },
      items: put_ => { vecino(put_, t, 'rosa', { }, 260, 700, { flip: true }); vecino(put_, t, 'ramiro', ramF(t, { angry: t > 470 }), -120, 600, {}); vecino(put_, t, 'lina', { wide: t > 503, angry: win(t, 503.6, 506) }, -220, 620, {});
        if (cage > 0) put_(560, () => jaula(-300, -40, 560, 680, lerp(-460, 0, cage * cage))); } });
    postFx(t, { tone: [200, 236, 226], vig: .65 }); fadeTo('#000', 1 - seg(t, 452, 453)); if (t > AC3.INTL[0] - .8) fadeTo('#000', seg(t, AC3.INTL[0] - .8, AC3.INTL[0])); return; }
  /* la sala de interrogatorios: la rejilla de vapor y la Tetera */
  if (t < AC3.TUBO[0]) { const wide = cEnc(60, 520, 2.3, -80, 40, 130, -140), grate = cEnc(260, 740, 3.0, -60, 30, 380, -80);
    camSet(plano(t, [[520, wide], [527, grate], [533.4, wide]]));
    fill('#000'); const gr = seg(t, ...AC3.REJ), go = seg(t, 541, 546);
    drawInterrogatorio(t, { grate: gr, steam: gr, swing: .12, items: put_ => { vecino(put_, t, 'lina', { sad: t < 528, wide: win(t, 528, 534), ...(go > 0 && go < 1 ? andar(t) : {}) }, lerp(-60, 240, go), lerp(560, 740, go), { a: 1 - seg(t, 545, 546) });
      vecino(put_, t, 'ramiro', ramF(t, { ...(go > 0 && go < 1 ? waddle(t) : {}) }), lerp(60, 270, go), lerp(470, 740, go), { flip: go === 0, a: 1 - seg(t, 544, 545) });
      if (gr > .5) vecino(put_, t, 'tetera', {}, 250, 760, { crop: 12, y: 10, a: 1 - seg(t, 546, 547) }); } });
    postFx(t, { tone: [210, 214, 220], vig: .7 }); fadeTo('#000', 1 - seg(t, 520, 521)); return; }
  if (t < AC3.RUINA[0]) { tuboViaje(t, AC3.TUBO[0]); fadeTo('#000', 1 - seg(t, AC3.TUBO[0], AC3.TUBO[0] + .3)); return; }
  /* el cuartel se inunda; el letrero de A.G.U.A. se hunde */
  if (t < AC3.SALEN[0]) { const lv = seg(t, 556, 584) * 360, logo = t > AC3.LOGO[0], wide = cEnc(0, 620, .95, -150, 60, 0, -170), lg = cEnc(-20, CU.ZB, 3.2, -300, 0, 560, -280);
    camSet(logo ? camKeys(t, [[AC3.LOGO[0], lg], [AC3.LOGO[1], push(lg, 1.1)]]) : shake(wide, t, .35));
    fill('#000');
    drawCuartel(t, { screen: () => (g, w, h) => { g.fillStyle = 'rgb(20,6,6)'; g.fillRect(0, 0, w, h); if (hsh(Math.floor(t * 12), 3) < .5) { g.strokeStyle = 'rgb(255,120,90)'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(w * hsh(i, 1), 0); g.lineTo(w * hsh(i, 2), h); g.stroke(); } } }, lab: { noJar: true }, lampAng: t2 => Math.sin(t2 * 3) * .4,
      items: put_ => { put_(CU.TUBE.z - CU.TUBE.r - 2, () => { if (t > 562) for (let i = 0; i < 18; i++) { const a = t - 562 - hsh(i, 1) * .3; if (a < 0) continue; const p = PJ(CU.TUBE.x + (hsh(i, 2) - .5) * 140 + (hsh(i, 3) - .5) * 300 * a, -260 + 400 * a * a, CU.TUBE.z - 50); if (p[1] > PJ(0, 0, CU.TUBE.z)[1]) continue; ctx.fillStyle = 'rgba(220,250,250,.7)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 6, p[1] + 3); ctx.lineTo(p[0] + 2, p[1] + 9); ctx.fill(); } }); } ,
      fx: () => { for (const [x, y, z, dx] of [[-620, -250, 860, 1], [620, -200, 700, -1], [-200, -320, 880, .3]]) { const A = toPx(PJ(x, y, z)), B = toPx(PJ(x + dx * 400, Math.min(-lv, 0), z - 200)); chorroAgua(t, A, B, Math.min(1, (t - 556) * 2), .7); }
        aguaSube(t, lv, CU.X0, CU.X1, CU.ZF + 30, CU.ZB); escombros(t, 560, { x0: CU.X0, x1: CU.X1, z0: 400, z1: 880, y0: CU.Y0 }, 18);
        if (logo) { const c = PJ(-20, -310, CU.ZB - 2); for (let i = 0; i < 20; i++) { const ph = (t * .6 + i / 20) % 1; ctx.fillStyle = 'rgba(210,250,250,.5)'; ctx.beginPath(); ctx.arc(c[0] + (hsh(i, 4) - .5) * 300 * PS(CU.ZB), c[1] + (1 - ph) * 200 * PS(CU.ZB), (1 + hsh(i, 5) * 3) * PS(CU.ZB), 0, TAU); ctx.fill(); } } } });
    if (logo) tint('20,80,100', .5 * seg(t, AC3.LOGO[0], AC3.LOGO[1]));
    postFx(t, { tone: [200, 226, 220], vig: .65 }); fadeTo('#000', 1 - seg(t, 556, 556.4)); if (t > AC3.SALEN[0] - .8) fadeTo('#000', seg(t, AC3.SALEN[0] - .8, AC3.SALEN[0])); return; }
  /* salen al estanque; el remolino se traga la entrada */
  camSet(camKeys(t, [[584, cEnc(380, 1700, 2.4, -30, 90, 1100, -340)], [600, cEnc(380, 1700, 2.8, -30, 80, 1200, -320)]]));
  drawReserva(t, { ren: 1, dusk: .95, items: put_ => { put_(1800, () => { const P = poly3([[170, -40, 1360], [560, -40, 1360], [560, -40, 2140], [170, -40, 2140]]); if (P) { ctx.fillStyle = 'rgba(60,100,110,.7)'; ctx.fill(P); } remolino(t, 380, 1800, 200, 1 - seg(t, 592, 600)); });
    const up = seg(t, 586, 589); for (const [id, x, f] of [['ramiro', 250, { feet: false }], ['lina', 380, { wide: true }], ['tetera', 500, {}]]) if (up > 0) put_(1650, () => { pxDraw(id, f, x, 40 - 40 + up * 26 + Math.sin(t * 2 + x) * 3, 1650, { crop: 14 }); posMark(id, x, 0, 1650, 30); }); } });
  tint('30,40,90', .6); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .65 }); fadeTo('#000', 1 - seg(t, 584, 585)); if (t > AC3.END - 1.5) fadeTo('#000', seg(t, AC3.END - 1.5, AC3.END));
}
/* ---------- INTERLUDIO: solo ---------- */
function sceneInterludio(t) { T_ = t; SOL.on = 0; const B = PZ.BENCHES[0], bx = B[0], bz = B[1];
  camSet(plano(t, [[600, t2 => camKeys(t2, [[600, cEnc(bx + 60, bz, 1.3, -60, 60, 120, -150)], [614, cEnc(bx + 40, bz, 1.9, -50, 50, 300, -130)]])], [614, cEnc(bx + 30, bz, 2.6, -40, 40, 420, -110)], [628, t2 => camKeys(t2, [[628, cEnc(bx + 30, bz, 2.6, -40, 40, 420, -110)], [640, cEnc(bx + 30, bz, 1.6, -60, 60, 200, -150)]])]]));
  const li = seg(t, 620, 624);
  plazaLluvia(t, { night: .95, lit: .8, rebosa: 1.3, items: put_ => { vecino(put_, t, 'ramiro', { feet: true, sad: true, blink: blinkAt(t, 1), wet: true }, bx + 20, bz - 10, { y: 44 });
    if (li > 0) vecino(put_, t, 'lina', { sad: true, ...(li < 1 ? andar(t) : {}) }, lerp(bx + 500, bx + 90, li), bz - 20, { flip: true, after: () => paraguasSobre(lerp(bx + 500, bx + 60, li), 110, bz - 24, [246, 120, 170]) }); } });
  postFx(t, { tone: [180, 190, 230], vig: .7 }); fadeTo('#000', 1 - seg(t, 600, 602)); if (t > INTL.END - 1) fadeTo('#000', seg(t, INTL.END - 1, INTL.END) * .6);
}
