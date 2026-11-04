/* =====================================================================
   ¡PROTESTO! · EL PRÓLOGO (la Junta de Sinergia, de noche) Y LOS TÍTULOS (el mazo que cae y el bocadillo)
   ===================================================================== */
function sceneJuntaPR(t) { T_TP = t; SOL.on = 0; const S = QPRO;
  camSet(camKeys(t, [[S.A, cEnc(0, 600, 1.4, -150, 40, -80, -170)], [S.rrr, cEnc(0, 600, 1.75, -150, 40, 60, -170)], [S.END, cEnc(0, 600, 1.9, -150, 40, 90, -170)]])); fill('#000');
  const lamp = t < S.rrr ? 1 : t < S.rrr + .3 ? (Math.floor(t * 30) % 2 ? .3 : 1) : clamp(1 - (t - S.rrr - .3) / .5) * .15;
  drawJuntaAP(t, { lamp, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); } });
  /* en la oscuridad, a la derecha: dos pilotos verdes (LISTA) y la trituradora que suena */
  if (t > S.rrr) { const k = insK(), a = clamp((t - S.rrr) / .4) * (1 - clamp((t - S.cajon - 1.8) / .6)), x = W * .78, y = H * .46; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
    for (const dx of [-26, 26]) { const g = ctx.createRadialGradient(x + dx * k, y, 0, x + dx * k, y, 26 * k); g.addColorStop(0, 'rgba(110,255,140,.6)'); g.addColorStop(1, 'rgba(110,255,140,0)'); ctx.fillStyle = g; ctx.fillRect(x + dx * k - 26 * k, y - 26 * k, 52 * k, 52 * k); ctx.fillStyle = 'rgb(150,255,170)'; ctx.fillRect(x + dx * k - 8 * k, y - 4 * k, 16 * k, 8 * k); }
    /* tiras de papel que caen en la luz verde */ for (let i = 0; i < 10; i++) { const u = ((t - S.rrr) * .9 + hsh(i, 2)) % 1; ctx.fillStyle = `rgba(200,240,210,${.5 * (1 - u)})`; ctx.fillRect(x - 40 * k + hsh(i, 3) * 80 * k, y + 20 * k + u * 120 * k, 2 * k, 14 * k); } ctx.restore(); T0(); }
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.2)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
/* ---------- los títulos: en negro, un mazo cae a cámara lenta sobre su taco; al golpe, ¡PROTESTO! ---------- */
function mazoPantallaPR(cx, cy, k, rot) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(120,70,36)'; ctx.fillRect(-10 * k, -20 * k, 20 * k, 300 * k); ctx.fillStyle = 'rgb(90,50,26)'; ctx.fillRect(4 * k, -20 * k, 6 * k, 300 * k);
  const g = ctx.createLinearGradient(-110 * k, 0, 110 * k, 0); g.addColorStop(0, 'rgb(96,54,28)'); g.addColorStop(.4, 'rgb(160,96,50)'); g.addColorStop(1, 'rgb(80,44,22)'); ctx.fillStyle = g; ctx.fillRect(-110 * k, -80 * k, 220 * k, 90 * k);
  ctx.fillStyle = 'rgb(200,160,80)'; ctx.fillRect(-96 * k, -80 * k, 10 * k, 90 * k); ctx.fillRect(86 * k, -80 * k, 10 * k, 90 * k); ctx.restore(); }
function sceneTitulosPR(t) { T_TP = t; const k = insK(), S = QTTL, a = t - S.A, golpe = 3.2; fill('#0a0806');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el taco de madera y su brillo */ const tx = W / 2, ty = H * .78; ctx.fillStyle = 'rgb(70,40,22)'; ctx.beginPath(); ctx.ellipse(tx, ty + 18 * k, 180 * k, 40 * k, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(110,66,36)'; ctx.beginPath(); ctx.ellipse(tx, ty, 180 * k, 40 * k, 0, 0, TAU); ctx.fill();
  const sp = a < golpe ? a / golpe : 1, ang = lerp(-1.2, 0, Math.pow(sp, 2.2)), rb = a > golpe ? Math.max(0, Math.sin((a - golpe) * 9) * .18 * Math.exp(-(a - golpe) * 3)) : 0;
  mazoPantallaPR(tx + 220 * k, ty - 60 * k, k, -PI / 2 + ang - rb);
  /* el polvo del golpe */ if (a > golpe) { const u = clamp((a - golpe) / 1.2); for (let i = 0; i < 14; i++) { const an = PI + hsh(i, 1) * PI, r = u * (120 + hsh(i, 2) * 160) * k; ctx.fillStyle = `rgba(230,210,170,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(tx + Math.cos(an) * r, ty - 10 * k + Math.sin(an) * r * .4, (4 + hsh(i, 3) * 6) * k, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0();
  if (a > golpe) { lineasPR(t, clamp((a - golpe) / .2) * .8, '240,200,120', { r0: .22, n: 80 }); bocadilloPR(t, { t0: S.A + golpe, t1: S.END - .3, txt: '¡PROTESTO!', tam: 'xl', x: .5, y: .38 }); }
  titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .08, 40 * k, '#f4e6d0', { a: clamp(a / .6) * (1 - clamp((a - 2.8) / .4)), spacing: 6 * k });
  titleText('el primer juicio de Almagre', W / 2, H * .93, 46 * k, '#ffcf80', { a: clamp((a - 5.2) / .8), font: '"Caveat", cursive', weight: 700 });
  if (a < golpe) { const f = clamp((a - golpe + .3) / .3); if (f > 0) fadeTo('#fff', f * .3); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END));
}
