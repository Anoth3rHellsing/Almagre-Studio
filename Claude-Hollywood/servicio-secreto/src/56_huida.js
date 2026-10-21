/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LA CÁMARA FRIGORÍFICA, LA PERSECUCIÓN LADERA ABAJO Y EL PLANEO
   ===================================================================== */
const CMF = { A: 364.0, DROP: [364.4, 368.0], PHOTO: [369.6, 375.6], DOOR: [376.4, 378.4], BEEP: [379.4, 397.0], MELT: [379.6, 389.0], FREE: 389.4, ALARM: 397.0, HATCH: [400.4, 404.6], END: 406.0 };
const PER = { A: 406.0, OUT: [406.0, 411.0], POUR: [431.6, 433.6], SLIP: 434.6, CRASH: 436.4, QUACK: 445.6, RUMBLE: 448.0, AV0: 449.0, ENGULF: [452.0, 456.0], JUMP: 461.6, UMB: 463.0, END: 470.0 };
const PLA = { A: 470.0, SLED: [478.0, 490.0], END: 490.0 };
/* ---------- la cámara frigorífica ---------- */
function sceneCamaraF(t) {
  if (t >= CMF.PHOTO[0] && t < CMF.PHOTO[1]) return fotoTempano(t, ...CMF.PHOTO);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, B = CFR.BLOCK, melt = seg(t, ...CMF.MELT), free = t > CMF.FREE, du = seg(t, ...CMF.DROP), op = t < CMF.DOOR[0] ? (win(t, 364.0, 367.0) ? 1 : 0) : clamp(seg(t, ...CMF.DOOR) * 1.3), D = CFR.DOOR;
  const wide = cEnc(0, 560, 1.5, -100, 40, -300, -130), blockC = cEnc(B.x, B.z, 3.6, -50, 70, 160, -80), door = cEnc((D.x0 + D.x1) / 2 - 60, CFR.ZB, 2.4, -110, 40, 200, -110), duo = cEnc(B.x + 60, B.z + 60, 2.6, -50, 70, 100, -90), run = cEnc(-160, 400, 1.6, -60, 40, -200, -110);
  SOL.on = 0; camSet(t < CMF.PHOTO[0] ? (t < 367 ? wide : push(blockC, 1 + seg(t, 367, CMF.PHOTO[0]) * .1)) : t < CMF.DOOR[1] + .6 ? door : t < 384.6 ? duo : t < CMF.FREE + .4 ? push(blockC, 1.08) : t < CMF.ALARM ? duo : run);
  const lina = t < CMF.DOOR[0] ? null : t < 381.0 ? { x: lerp(D.x0 + 100, D.x0 + 60, seg(t, CMF.DOOR[0], 379)), z: CFR.ZB - 30, f: { blink: blinkAt(t, 47), wide: win(t, 376.4, 378.4) } } : t < 383.0 ? { x: lerp(D.x0 + 60, B.x + 140, seg(t, 381, 383)), z: lerp(CFR.ZB - 30, B.z + 20, seg(t, 381, 383)), f: { ...walk(t, .26) } } : { x: B.x + 140, z: B.z + 20, f: { happy: win(t, 389.6, 392) || win(t, 395.0, 397), wide: t > CMF.ALARM, blink: blinkAt(t, 47) } };
  const hatchU = seg(t, ...CMF.HATCH);
  drawCamara(t, { open: op, beep: win(t, ...CMF.BEEP), glint: win(t, 367.0, 370.0) || win(t, 390.6, 396.0), fan: free ? 2 : 8,
    items: put_ => {
      /* los cubitos dejan el bloque y se van */
      if (t < 367.6) for (const dx of [-50, 50]) { const u = du, z = lerp(CFR.ZB - 40, B.z - 30, Math.min(1, u * 1.6)), x = B.x + dx + (u > .7 ? (u - .7) / .3 * (D.x0 + 100 - B.x) : 0); actor(put_, 'cubito', { ...walk(t, .2), blink: blinkAt(t, dx) }, x, 0, z, { flip: false }); }
      if (!free) put_(B.z - .3, () => { bloqueHielo(t, 'pinguino', PEN_F(t, { wide: true, quack: win(t, 383.6, 384.2) }), B.x, t < 366.2 ? 30 : 0, B.z, { w: 66, h: 78, melt, shake: melt > .7 ? 1 : 0 }); posMark('pinguino', B.x, 0, B.z, 46); });
      else { const ru = seg(t, ...CMF.HATCH); actor(put_, 'pinguino', PEN_F(t, { quack: win(t, 390.4, 391.0) || win(t, 393.2, 393.8), wide: win(t, CMF.ALARM, 400), ...(ru > 0 && ru < 1 ? waddle(t) : {}) }), lerp(B.x, -CFR.X + 60, ru), 0, lerp(B.z, 220, ru), { flip: ru > 0 });
        if (t < CMF.FREE + 1.2) put_(B.z - 1, () => { for (let i = 0; i < 10; i++) { const a = (t - CMF.FREE) * 2, p = PJ(B.x + (hsh(i, 1) - .5) * 60 + Math.cos(i) * a * 80, -40 + a * a * 120 - Math.sin(i) * a * 60, B.z), s = PS(B.z); ctx.fillStyle = 'rgba(214,240,255,.9)'; ctx.fillRect(p[0] - 5 * s, p[1] - 5 * s, 10 * s, 10 * s); } }); }
      if (melt > .1 && !free) put_(B.z + 40, () => { const P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return [B.x + Math.cos(a) * 70 * melt, -.6, B.z + Math.sin(a) * 40 * melt]; })); if (P) { ctx.fillStyle = 'rgba(160,210,244,.6)'; ctx.fill(P); } });
      if (lina) { const ru = seg(t, ...CMF.HATCH); actor(put_, 'linaI', { ...lina.f, ...(ru > 0 && ru < 1 ? walk(t, .26) : {}) }, ru > 0 ? lerp(lina.x, -CFR.X + 80, ru) : lina.x, 0, ru > 0 ? lerp(lina.z, 260, ru) : lina.z, { flip: ru > 0 || t < 383 }); }
      /* el paraguas que calza la puerta */
      if (t > CMF.DOOR[1]) put_(CFR.ZB - 10, () => paraguasCalza(D.x0 + 8, 0, CFR.ZB - 6, 1));
      if (t > CMF.DOOR[0] && t < CMF.DOOR[1]) put_(CFR.ZB - 10, () => paraguasC(D.x0 + 20, 40, CFR.ZB - 8, { rot: -1.2 }));
      /* la trampilla de mercancías en la pared izquierda; los dos se van por ella con una bandeja */
      put_(260, () => { const P = poly3([[-CFR.X + 1, -150, 180], [-CFR.X + 1, -150, 330], [-CFR.X + 1, -20, 330], [-CFR.X + 1, -20, 180]]); if (P) { ctx.fillStyle = hatchU > .1 ? 'rgb(250,220,190)' : 'rgb(110,120,134)'; ctx.fill(P); ctx.strokeStyle = 'rgb(70,78,90)'; ctx.lineWidth = 3; ctx.stroke(P); } const l = PJ(-CFR.X + 1, -170, 255), s = PS(255); ctx.fillStyle = 'rgb(246,236,214)'; ctx.font = `${Math.max(3, 14 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('MERCANCÍAS', l[0], l[1]); });
    },
    fx: () => { if (t > CMF.ALARM && Math.floor(t * 3) % 2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,40,40,.16)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } } });
  postFx(t, { tone: [226, 238, 255], vig: .55 }); fadeTo('#000', 1 - seg(t, CMF.A, CMF.A + .4)); if (t > CMF.END - .5) fadeTo('#fff', seg(t, CMF.END - .5, CMF.END));
}
/* ---------- la persecución ---------- */
const XR_K = [[406.0, -150], [411.0, 1300], [420.0, 5200], [432.0, 10400], [440.0, 13800], [452.0, 17000], [459.0, 18900], [461.6, 19800]];
const keyLerp = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (t - K[i][0]) / (K[i + 1][0] - K[i][0])); return K[K.length - 1][1]; };
const xr = t => keyLerp(t, XR_K);
function sceneHuida(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, X = xr(t), jumped = t > PER.JUMP, ju = t - PER.JUMP;
  const gap1 = lerp(1000, 420, seg(t, 412, 434)), gap2 = lerp(1300, 700, seg(t, 414, 452)), X1 = t < PER.SLIP ? X - gap1 : Math.min(LAD.SNOWMAN - 30, xr(PER.SLIP) - gap1 + (t - PER.SLIP) * 700), X2 = X - gap2, av = t < PER.AV0 ? null : Math.min(LAD.JUMP - 150, X - 2000 + seg(t, PER.AV0, PER.JUMP) ** .6 * 1600);
  const camX = jumped ? xr(PER.JUMP) + ju * 260 + 100 : X + (t < 412 ? -200 : -240), k = t < 412 ? 1.2 : t < 445 ? 1.5 : t < 449 ? 1.25 : 1.3;
  SHX = t > PER.RUMBLE && t < 458 ? (hsh(Math.floor(t * 30), 3) - .5) * 8 * insK() : 0;
  fill('#89a');
  laderaDraw(t, { cam: { x: camX, k, dy: jumped ? ladY(camX) - ladY(LAD.JUMP) + ju * 20 : 0 }, dusk: seg(t, PER.A, PER.END), av, spa: t < 414, trail: X, focus: (X - camX) * k, speed: jumped ? 0 : seg(t, 409, 413), snowmanHit: t > PER.CRASH ? t - PER.CRASH : -1,
    items: (S, kk) => {
      /* los cubitos esquiadores */
      for (let i = 0; i < 3; i++) { const Xs = X - lerp(1400, 900, seg(t, 414, 450)) - i * 200; if (av !== null && Xs < av + 120) continue; if (t < 413 + i * .4) continue; const p = S(Xs); ladSprite('cubito', { ski: true, wide: av !== null, legL: Math.floor(t * 6 + i) % 2 }, p[0], p[1], kk, { rot: ladAng(Xs) }); }
      /* las motos de nieve (la primera se estrella contra el muñeco) */
      const moto = (Xm, spin, rid) => { const p = S(Xm), a = ladAng(Xm) + spin, ks = kk; camPantalla(); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.scale(ks, ks); motoNieve(t, 0, 0, FOC, { riders: [], lights: true, spray: true }); ctx.restore(); T0();
        rid.forEach(([id, f], i) => { const lx = (-20 - i * 34) * ks, ly = -44 * ks; ladSprite(id, f, p[0] + lx * Math.cos(a) - ly * Math.sin(a), p[1] + lx * Math.sin(a) + ly * Math.cos(a), kk, { rot: a }); }); };
      if (t > 409 && t < PER.CRASH + .2) moto(X1, t > PER.SLIP ? (t - PER.SLIP) * 7 : 0, [['cubito', { wide: t > PER.SLIP }]]);
      if (t > PER.CRASH) { const p = S(LAD.SNOWMAN), a = t - PER.CRASH; if (a < 3) for (let i = 0; i < 2; i++) ladSprite('cubito', { wide: true }, p[0] + (i ? 1 : -1) * a * 60 * kk, p[1] - Math.max(0, 200 * a - 260 * a * a) * kk, kk, { rot: a * 6 * (i ? 1 : -1) }); }
      if (t > 410 && (av === null || X2 > av + 150)) moto(X2, 0, [['cubito', { angry: true, talk: talk(415.4, 417.6) }], ['cubito', { wide: av !== null }]]);
      if (av !== null && X2 < av + 150 && t < 457) { const p = S(av + 60); ladSprite('cubito', { happy: true }, p[0], p[1] - 180 * kk, kk, { rot: t * 3 }); }
      /* la bandeja con los dos; el salto y el paraguas */
      if (!jumped) { const p = S(X); bandejaDos(t, p[0], p[1] - 2, ladAng(X), kk, { quack: win(t, PER.QUACK, PER.QUACK + 1.2) || win(t, 459.4, 460.0), wide: win(t, PER.RUMBLE, 452) || t > 457, happy: win(t, 437.0, 440.0) });
        if (win(t, ...PER.POUR)) { const q = toPx([p[0] - 20 * kk, p[1] - 40 * kk]), r = toPx([p[0] - 260 * kk, p[1] - 80 * kk]); chorroChoco(t, q, r, 1); } }
      else { const sp = S(xr(PER.JUMP)), x = sp[0] + ju * 260 * kk, y = sp[1] - 40 * kk + (ju < 1.4 ? -Math.sin(ju / 1.4 * PI) * 80 * kk : (ju - 1.4) * 30 * kk), [px, py] = toPx([x, y]);
        if (t < PER.UMB) { bandejaDos(t, x, y, -.2 + ju * .3, kk, { wide: true, spray: false }); }
        else { const R = 110 * kk * U, fa = sm(seg(t, PER.UMB, PER.UMB + .5)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(px, py - 120 * kk * U); ctx.scale(fa, fa); ctx.fillStyle = 'rgb(246,120,170)'; ctx.beginPath(); ctx.moveTo(-R, 0); ctx.quadraticCurveTo(0, -R * .9, R, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgb(60,50,56)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -R * .4); ctx.lineTo(0, R * .8); ctx.stroke(); ctx.restore(); T0();
          ladSprite('linaI', { happy: true, legL: 1, blink: blinkAt(t, 47) }, x - 16 * kk, y, kk); ladSprite('pinguino', { feet: true, wide: t < 465 }, x + 18 * kk, y + 6 * kk, kk); } }
      POS.linaI = toPx(S(jumped ? xr(PER.JUMP) : X))[1] - 80 * kk * U; POS.pinguino = POS.linaI; POS.cubito = toPx(S(X2))[1] - 60 * kk * U;
    } });
  /* el eco del «cuac» (rótulos que se pierden) */
  for (let i = 0; i < 3; i++) { const a = t - (PER.QUACK + 1.2 + i * .7); if (a > 0 && a < 1.4) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = (1 - a / 1.4) * (1 - i * .25); ctx.fillStyle = 'rgb(246,250,255)'; ctx.font = `${(70 - i * 16) * insK()}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('cuac…', W * (.3 + i * .22), H * (.22 + i * .04)); ctx.restore(); T0(); } }
  nieve(t, .4, { speed: 1.4, wind: -1.2 });
  postFx(t, { tone: [246, 238, 240], vig: .5 }); fadeTo('#fff', 1 - seg(t, PER.A, PER.A + .5)); if (t > PER.END - .8) fadeTo('#000', seg(t, PER.END - .8, PER.END));
  SHX = 0;
}
/* ---------- el planeo ---------- */
function scenePlaneo(t) { planeoDraw(t, seg(t, PLA.A, PLA.END), { k: 1.7, sled: t > PLA.SLED[0] ? seg(t, ...PLA.SLED) : undefined, quack: win(t, 477.4, 478.0) || win(t, 484.6, 485.2) });
  postFx(t, { tone: [220, 226, 255], vig: .55 }); fadeTo('#000', 1 - seg(t, PLA.A, PLA.A + .6)); if (t > PLA.END - .6) fadeTo('#000', seg(t, PLA.END - .6, PLA.END)); }
