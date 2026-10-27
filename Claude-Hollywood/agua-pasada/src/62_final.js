/* =====================================================================
   AGUA PASADA · EPÍLOGO (la comisaría de A.L.M.A. al sol) Y CARTEL
   El sol entra por las ventanas del almacén, con el polvo en los haces. A.L.M.A. sigue a medio montar; la placa de metal que
   hace la Tetera sustituye a la de cartón; v4: en la jaula de objetos perdidos, por fin, el motivo de Rosa (el cajón de cartas)
   y «Yo solo quería que nos necesitaran». «Ya no». En la pared, enmarcada, la placa vieja de A.G.U.A.; Lina pone una maceta.
   Ramiro en su mesa con la luz de la persiana en la cara: «Lagos. Ramiro Lagos». «Cuac».
   CARTEL: el neón de A.L.M.A. sobre el ladrillo mojado al amanecer, AGUA PASADA.
   ===================================================================== */
function sceneEpilogo(t) { T_ = t; SOL.on = 1;
  if (win(t, 1022.0, 1026.0)) { insPlaca(t, clamp((t - 1022) / .4) * (1 - seg(t, 1025.6, 1026))); return; }
  /* v4: la jaula de objetos perdidos; ahora sí, el motivo de Rosa (el cajón de cartas de Rejilla) y su última frase */
  if (win(t, 1033.4, 1036.6)) { insCartas(t - 1033.4, clamp((t - 1033.4) / .3) * (1 - seg(t, 1036.3, 1036.6))); return; }
  if (win(t, 1026, 1044)) { camSet(plano(t, [[1026, cEnc(-260, 760, 2.4, -60, 40, 300, -110)], [1036.6, cEnc(-240, 780, 3.2, -50, 40, 420, -100)], [1043.2, cEnc(80, 460, 3.0, -40, 40, 160, -100)]])); fill('#000');
    drawCalabozo(t, { mode: 'dia', items: put_ => { vecino(put_, t, 'rosa', { sad: true }, -260, 832, { y: 30 }); vecino(put_, t, 'ramiro', ramF(t, { quack: epHabla('ramiro', t) }), 90, 440, { flip: true, after: () => placaMetal(90 - 5, 20, 439, 1) }); } });
    postFx(t, { tone: [255, 236, 214], vig: .55 }); fadeTo('#000', 1 - seg(t, 1026, 1026.4)); return; }
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), desks = cEnc(-240, 620, 1.6, -90, 50, 200, -140), cell = cEnc(-580, 1060, 3.6, -70, 30, 760, -110), ram = cEnc(-40, 560, 3.4, -80, 30, 300, -110), win_ = cEnc(-650, 640, 2.2, -150, 40, 260, -170), tet = cEnc(80, 540, 2.6, -80, 40, 240, -120);
  camSet(plano(t, [[1010, t2 => camKeys(t2, [[1010, push(wide, .94)], [1016, wide]])], [1016, desks], [1020.6, tet], [1044, win_], [1047.4, t2 => camKeys(t2, [[1047.4, desks], [1050, ram]])], [1050, ram]]));
  fill('#000'); const sit = t > 1048;
  drawAlma(t, { mode: 'dia', shaft: .17, board: 1, names: ['LINA', 'R. LAGOS', 'BEIGE', 'TÉMPANO'], hour: 9.1, items: put_ => {
    vecino(put_, t, 'beige', { party: true, happy: true }, -440, 860, { flip: true }); vecino(put_, t, 'tempano', { happy: true, blow: win(t, 1012, 1015) }, 40, 860, { flip: true });
    vecino(put_, t, 'botones', { happy: true, talk: epHabla('botones', t), disp: '--' }, -360, 620, {}); vecino(put_, t, 'caudal', { happy: true, spin: Math.floor(t) }, 300, 380, { flip: true });
    vecino(put_, t, 'tarifa', { smirk: true }, 620, 460, { flip: true }); vecino(put_, t, 'duplex', { happy: true, print: Math.floor(t * 2) % 2 === 0 }, 560, 640, { flip: true }); baronV(put_, t, 200, 60, 1000, { happy: true });
    vecino(put_, t, 'tetera', {}, AL.LAB.x, AL.LAB.z + 10, { y: 82 }); put_(AL.ZB - 2, () => cuadroPlaca(t, 300, -250, AL.ZB - 2));
    vecino(put_, t, 'rosa', {}, -600, 1112, { y: 30 }); /* tras la malla, sentada en su cajón */
    const lu = seg(t, 1044, 1047); vecino(put_, t, 'lina', { happy: true, ...(lu > 0 && lu < 1 ? andar(t) : {}) }, lerp(-300, -640, lu), lerp(500, 640, lu), { flip: lu > 0, after: () => { if (t > 1046) { const p = PJ(-700, -120, 640), s = PS(640); ctx.fillStyle = 'rgb(176,96,60)'; ctx.fillRect(p[0] - 9 * s, p[1] - 14 * s, 18 * s, 14 * s); ctx.fillStyle = 'rgb(80,150,80)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 2.5) * 4 * s, p[1] - 22 * s - (i % 2) * 6 * s, 3 * s, 9 * s, (i - 2.5) * .3, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(240,90,120)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 34 * s, 3 * s, 0, TAU); ctx.fill(); } } });
    { const rx = sit ? -40 : lerp(-200, -40, seg(t, 1044, 1048)), rz = sit ? 600 : 520, ry = sit ? 42 : 0;
      vecino(put_, t, 'ramiro', ramF(t, { shades: sit && t > 1053, quack: epHabla('ramiro', t) }), rx, rz, { y: ry, flip: !sit, after: () => t < 1022 ? placaCarton(rx + (sit ? 5 : -5), 20 + ry, rz - 1.2, 1) : placaMetal(rx + (sit ? 5 : -5), 20 + ry, rz - 1.2, 1) }); } } });
  postFx(t, { tone: [255, 236, 214], vig: .5 }); fadeTo('#000', 1 - seg(t, 1010, 1011.4)); if (t > EPI.END - 1.2) fadeTo('#000', seg(t, EPI.END - 1.2, EPI.END));
}
function sceneCartel(t) { T_ = t; SOL.on = 0; const k = insK(), a = t - CAR.A;
  camSet(camKeys(t, [[CAR.A, cEnc(0, 1150, .72, -380, 60, -40, -170)], [CAR.END, cEnc(0, 1150, .8, -380, 60, 60, -170)]])); fill('#000');
  drawAlmaFuera(t, { neon: a > .8 ? 1 : 0, flick: a < 2 ? .6 : 0, lit: 1, rain: 0 }); tint('255,190,160', .18, 'screen');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, H * .55, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  titleText('AGUA PASADA', W / 2, H * .72, 130 * k, '#e8f4fa', { a: clamp((a - 2) / 1), spacing: 20 * k });
  titleText('Agua pasada no mueve molino.', W / 2, H * .83, 40 * k, '#9ec4d4', { a: clamp((a - 4) / 1), font: '"Caveat", cursive', weight: 700 });
  titleText('RAMIRO LAGOS VOLVERÁ… CON A.L.M.A.', W / 2, H * .92, 26 * k, '#ffb0c8', { a: clamp((a - 7) / 1), spacing: 6 * k });
  postFx(t, { tone: [230, 220, 240], vig: .55 }); fadeTo('#000', 1 - seg(t, CAR.A, CAR.A + 1.4));
}

/* la gabardina beige de A.G.U.A., seca y enmarcada en la pared de la comisaría */
function cuadroPlaca(t, x, y, z) { const s = PS(z), a = PJ(x - 46, y - 56, z), b = PJ(x + 46, y + 56, z); ctx.fillStyle = 'rgb(96,64,38)'; ctx.fillRect(a[0] - 7 * s, a[1] - 7 * s, b[0] - a[0] + 14 * s, b[1] - a[1] + 14 * s); ctx.fillStyle = 'rgb(40,58,56)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  /* la placa vieja de A.G.U.A.: escudo de latón con la gota, colgada de su cinta */ const c = PJ(x, y - 6, z - 1), k = s; ctx.save(); ctx.translate(c[0], c[1]);
  ctx.strokeStyle = 'rgb(60,110,120)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-14 * k, -42 * k); ctx.lineTo(0, -20 * k); ctx.lineTo(14 * k, -42 * k); ctx.stroke();
  const g = ctx.createLinearGradient(-22 * k, -22 * k, 22 * k, 22 * k); g.addColorStop(0, 'rgb(236,206,130)'); g.addColorStop(1, 'rgb(150,110,46)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -24 * k); ctx.lineTo(22 * k, -14 * k); ctx.lineTo(18 * k, 12 * k); ctx.lineTo(0, 26 * k); ctx.lineTo(-18 * k, 12 * k); ctx.lineTo(-22 * k, -14 * k); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(60,120,170)'; ctx.beginPath(); ctx.moveTo(0, -12 * k); ctx.bezierCurveTo(9 * k, 0, 8 * k, 9 * k, 0, 10 * k); ctx.bezierCurveTo(-8 * k, 9 * k, -9 * k, 0, 0, -12 * k); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * .45, a[1]); ctx.lineTo(a[0], a[1] + (b[1] - a[1]) * .45); ctx.fill();
  const l = PJ(x, y + 44, z - 1); ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(l[0] - 36 * s, l[1] - 5 * s, 72 * s, 10 * s); ctx.fillStyle = 'rgb(60,40,20)'; ctx.font = `700 ${Math.max(2, 6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A. · AGUA PASADA', l[0], l[1]); }
/* la placa de metal de A.L.M.A. (la que hace la Tetera) prendida en la solapa: una estrella dorada pequeña */
function placaMetal(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); const g = ctx.createLinearGradient(-5 * s, -5 * s, 5 * s, 5 * s); g.addColorStop(0, 'rgb(250,224,140)'); g.addColorStop(1, 'rgb(150,110,40)'); ctx.fillStyle = g; ctx.beginPath();
  for (let i = 0; i < 14; i++) { const an = i / 14 * TAU - PI / 2, r = (i % 2 ? 3.6 : 5) * s; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,240,.7)'; ctx.fillRect(-1.6 * s, -2.4 * s, 1.2 * s, 1.2 * s); ctx.restore(); }
