/* =====================================================================
   EL PATO DE ORO · EL CAMINO A REJILLA (domingo, 23:35): el camión blindado por la avenida, Ramiro dentro, y el tándem detrás
   Avenida de Rejilla (sin-sustos/20_sets.js, drawRJ de noche): el camión va por el carril de delante (z 850), el tándem por el de detrás (z 1010).
   ===================================================================== */
function dentroCamion(t, a = 1) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(18,24,22)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(28,40,34)'; for (let x = 0; x < W; x += 120 * k) ctx.fillRect(x, 0, 4 * k, H); ctx.fillStyle = 'rgb(40,56,48)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) ctx.fillRect(60 * k + i * 120 * k, 90 * k + j * 220 * k, 5 * k, 5 * k);
  /* la rendija de la puerta de atrás: pasan las farolas */ const sl = W * .86, ph = (t * .9) % 1, br = Math.exp(-Math.pow((ph - .5) * 6, 2)); ctx.fillStyle = `rgba(255,220,150,${.15 + .7 * br})`; ctx.fillRect(sl, H * .1, 6 * k, H * .8);
  const g = ctx.createLinearGradient(sl, 0, sl - W * .6, 0); g.addColorStop(0, `rgba(255,214,140,${.35 * br + .05})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sl, H * .1); ctx.lineTo(sl - W * .6, H * .02); ctx.lineTo(sl - W * .6, H); ctx.lineTo(sl, H * .9); ctx.fill();
  /* Ramiro dorado, quieto, con la mosca que le da vueltas */ const cell = Math.round(H / 60), bob = Math.round(Math.sin(t * 18) * 1.4); const c = elencoCanvas('ramiroOro', { spy: true, feet: true, chop: true, shades: true, quack: epHabla('ramiro', t) });
  ctx.imageSmoothingEnabled = false; ctx.drawImage(c, W * .44 - c.width * cell / 2, H * .82 - c.height * cell + bob, c.width * cell, c.height * cell); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(W * .44 - 9 * cell, H * .82 + bob, 18 * cell, cell);
  const fx = W * .5 + Math.sin(t * 5.3) * 60 * k + Math.sin(t * 13) * 14 * k, fy = H * .32 + Math.cos(t * 4.1) * 40 * k, fc = Math.max(2, Math.round(2 * k)); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(fx, fy, fc * 2, fc * 2); ctx.fillStyle = 'rgba(220,236,255,.7)'; if (Math.floor(t * 30) % 2) ctx.fillRect(fx - fc, fy - fc * 2, fc * 4, fc);
  ctx.restore(); T0(); }
function sceneCamino(t) {
  const A = CAM_.A;
  if (win(t, ...CAM_.DENTRO)) { dentroCamion(t, clamp((t - CAM_.DENTRO[0]) / .4) * (1 - seg(t, CAM_.DENTRO[1] - .3, CAM_.DENTRO[1]))); postFx(t, { vig: .7 }); return; }
  const tx = lerp(-2600, 2600, (t - A) / (CAM_.END - A)), tdx = tx - 1500 + Math.sin(t * .8) * 80, tandemOn = t > CAM_.TANDEM[0];
  const sigue = cEnc(tx - 200, 860, 1.1, -170, 40, 0, -130), tand = cEnc(tdx + 40, 1010, 2.2, -90, 50, 300, -100);
  SOL.on = 0; camSet(tandemOn ? tand : sigue);
  drawRJ(t, { night: 1, power: 1, cars: false, walkers: false, wet: .4,
    items: put_ => {
      put_(850, () => camion(t, tx, 850, { mov: 1, night: 1, lights: true }));
      put_(1010, () => tandem(t, tdx, 1010, { mov: 1.4, riders: [['lina', { ...andar(t, .2), happy: true, talk: epHabla('lina', t), blink: blinkAt(t, 47) }, -50, 66], ['beige', { talk: epHabla('beige', t), happy: true, blink: blinkAt(t, 8) }, 40, 66, { k: .62 }], ['fermin', { wide: true, talk: epHabla('fermin', t), blink: blinkAt(t, 7) }, 132, 92, { crop: 11 }]] }));
    } });
  postFx(t, { tone: [180, 196, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, A, A + .5)); if (t > CAM_.END - .6) fadeTo('#000', seg(t, CAM_.END - .6, CAM_.END));
}
