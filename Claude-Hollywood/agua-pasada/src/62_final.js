/* =====================================================================
   AGUA PASADA · EPÍLOGO (la comisaría de A.L.M.A. al sol) Y CARTEL
   El sol entra en rayas por las persianas, con el polvo en los haces. Cada antiguo villano en su mesa; la placa nueva;
   Rosa en el calabozo («Yo solo quería que nos necesitaran». «Ya no»); Lina pone una maceta; Lola: «Hoy, sol».
   Ramiro en su mesa con la luz de la persiana en la cara: «Lagos. Ramiro Lagos». «Cuac».
   CARTEL: el neón de A.L.M.A. sobre el ladrillo mojado al amanecer, AGUA PASADA.
   ===================================================================== */
function sceneEpilogo(t) { T_ = t; SOL.on = 1;
  if (win(t, 1024.0, 1030.0)) { insPlaca(t, clamp((t - 1024) / .4) * (1 - seg(t, 1029.6, 1030))); return; }
  const wide = cEnc(-120, 800, .82, -140, 80, 100, -160), desks = cEnc(-240, 620, 1.6, -90, 50, 200, -140), cell = cEnc(-580, 1060, 3.6, -70, 30, 760, -110), ram = cEnc(-40, 560, 3.4, -80, 30, 300, -110), win_ = cEnc(-650, 640, 2.2, -150, 40, 260, -170), tet = cEnc(80, 540, 2.6, -80, 40, 240, -120);
  camSet(plano(t, [[1010, t2 => camKeys(t2, [[1010, push(wide, .94)], [1016, wide]])], [1016, desks], [1020.6, tet], [1030, cell], [1040, win_], [1046, t2 => camKeys(t2, [[1046, desks], [1050, ram]])], [1050, ram]]));
  fill('#000'); const sit = t > 1046.6;
  drawAlma(t, { mode: 'dia', shaft: win(t, 1030, 1040) ? .07 : .17, board: 1, names: ['LINA', 'R. LAGOS', 'BEIGE', 'TÉMPANO'], hour: 9.1, items: put_ => {
    vecino(put_, t, 'beige', { party: true, happy: true }, -440, 860, { flip: true }); vecino(put_, t, 'tempano', { happy: true, blow: win(t, 1012, 1015) }, 40, 860, { flip: true });
    vecino(put_, t, 'botones', { happy: true, talk: epHabla('botones', t), disp: '--' }, -360, 620, {}); vecino(put_, t, 'caudal', { happy: true, spin: Math.floor(t) }, 300, 380, { flip: true });
    vecino(put_, t, 'tarifa', { smirk: true }, 620, 460, { flip: true }); vecino(put_, t, 'duplex', { happy: true, print: Math.floor(t * 2) % 2 === 0 }, 560, 640, { flip: true }); baronV(put_, t, 200, 60, 1000, { happy: true });
    vecino(put_, t, 'tetera', {}, AL.LAB.x, AL.LAB.z + 10, { y: 82 });
    vecino(put_, t, 'rosa', {}, -600, 1080, {}); /* tras los barrotes */
    const lu = seg(t, 1040, 1043); vecino(put_, t, 'lina', { happy: true, ...(lu > 0 && lu < 1 ? andar(t) : {}) }, lerp(-300, -640, lu), lerp(500, 640, lu), { flip: lu > 0, after: () => { if (t > 1042) { const p = PJ(-700, -120, 640), s = PS(640); ctx.fillStyle = 'rgb(176,96,60)'; ctx.fillRect(p[0] - 9 * s, p[1] - 14 * s, 18 * s, 14 * s); ctx.fillStyle = 'rgb(80,150,80)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 2.5) * 4 * s, p[1] - 22 * s - (i % 2) * 6 * s, 3 * s, 9 * s, (i - 2.5) * .3, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(240,90,120)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 34 * s, 3 * s, 0, TAU); ctx.fill(); } } });
    vecino(put_, t, 'ramiro', ramF(t, { shades: sit && t > 1053, quack: epHabla('ramiro', t) }), sit ? -40 : lerp(-200, -40, seg(t, 1030, 1046)), sit ? 600 : 520, { y: sit ? 30 : 0, flip: !sit }); } });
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
