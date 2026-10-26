/* =====================================================================
   AGUA PASADA v2 · ACTO V · EN PARALELO (23:15 – 23:58)
   Montaje cruzado con el reloj en cada corte. La marcha de A.L.M.A. va sumando los temas.
     710 · el cuartel de A.G.U.A., a oscuras: Ramiro baja solo, con la gabardina beige, por última vez.
     722 · la ribera: el dique empieza (Beige con el megáfono, la copiadora escupe sacos, la cadena).
     734 · la sala de válvulas: ESTANQUE y RÍO. El agua entra en arco.
     746 · el embalse: el Barón monta su máquina de secar con los planos del cohete. No arranca: solo se enciende cuando te vas.
     760 · las válvulas: DESAGÜE. El agua le llega al pecho. Cuelga la gabardina en el perchero (V.CUELGA) y la mira.
     772 · la bóveda Caudal: la evacuación de la ribera; Lola por la radio, Próspero en la puerta.
     784 · el cuartel se inunda por dentro: pantallas que se apagan, la silla y el perchero flotando, el letrero que se hunde.
     800 · la ribera: la regla del río baja dos rayas. «Hemos ganado veinte minutos».
     808 · A.L.M.A. por fuera: Lina le da la gabardina nueva, cosida con la lona del toldo (V.NUEVA).
     826 · 23:58, camino de la presa.
   ===================================================================== */
/* la máquina de secar del Barón: un secamanos gigante en un trípode, con su tobera apuntando al agua y los planos clavados */
function maquinaSecado(t, x, z, on) { const s = PS(z), b = PJ(x, 0, z), top = PJ(x, -260, z);
  ctx.strokeStyle = 'rgb(50,50,56)'; ctx.lineWidth = Math.max(1, 8 * s); for (const dx of [-90, 0, 90]) { ctx.beginPath(); ctx.moveTo(top[0], top[1] + 40 * s); ctx.lineTo(b[0] + dx * s, b[1]); ctx.stroke(); }
  ctx.save(); ctx.translate(top[0], top[1]); ctx.rotate(-.12); const g = ctx.createLinearGradient(0, -70 * s, 0, 70 * s); g.addColorStop(0, 'rgb(236,236,232)'); g.addColorStop(1, 'rgb(160,160,166)'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-150 * s, -70 * s, 300 * s, 140 * s, 30 * s); ctx.fill();
  ctx.fillStyle = 'rgb(120,120,128)'; ctx.fillRect(140 * s, -36 * s, 110 * s, 72 * s); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(244 * s, -40 * s, 20 * s, 80 * s);
  for (let k = 0; k < 6; k++) { ctx.fillStyle = 'rgb(110,110,118)'; ctx.fillRect(-120 * s + k * 30 * s, -50 * s, 16 * s, 100 * s); }
  ctx.fillStyle = on ? 'rgb(80,240,120)' : 'rgb(200,50,40)'; ctx.beginPath(); ctx.arc(-120 * s, -46 * s, 9 * s, 0, TAU); ctx.fill(); ctx.restore();
  /* los planos del cohete (papel azul) clavados en un poste */ const pl = PJ(x - 260, -150, z - 10); ctx.fillStyle = 'rgb(60,110,190)'; ctx.fillRect(pl[0] - 50 * s, pl[1] - 36 * s, 100 * s, 72 * s); ctx.strokeStyle = 'rgba(220,236,255,.8)'; ctx.lineWidth = Math.max(.5, 1.4 * s); ctx.beginPath(); ctx.moveTo(pl[0] - 30 * s, pl[1] + 20 * s); ctx.lineTo(pl[0], pl[1] - 24 * s); ctx.lineTo(pl[0] + 30 * s, pl[1] + 20 * s); ctx.closePath(); ctx.stroke(); ctx.strokeRect(pl[0] - 40 * s, pl[1] - 28 * s, 80 * s, 56 * s);
  const pp = PJ(x - 260, 0, z - 10); ctx.fillStyle = 'rgb(80,60,40)'; ctx.fillRect(pp[0] - 3 * s, pl[1], 6 * s, pp[1] - pl[1]);
  if (on > 0) { /* el chorro de aire caliente: ondas que tiemblan hacia el agua */ ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 18; i++) { const ph = (t * 1.6 + i / 18) % 1, p = PJ(x + 270 + ph * 1600, -230 + ph * 200, z + ph * 900), r = (40 + ph * 260) * PS(z + ph * 900); ctx.strokeStyle = `rgba(255,200,150,${.3 * on * (1 - ph)})`; ctx.lineWidth = Math.max(1, 4 * PS(z)); ctx.beginPath(); ctx.arc(p[0], p[1], r, -.8, .8); ctx.stroke(); } ctx.restore(); const n = PJ(x + 260, -230, z); LGT(n[0], n[1], 500 * s, '255,170,110', .45 * on); } }
/* el cuartel a oscuras o inundándose (lv en cm), con las pantallas que se apagan una a una (off 0…1) */
/* el letrero de A.G.U.A. que se hunde (a pantalla) */
function letreroHunde(t, u) { const k = insK(); fill('#06141a'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const y = lerp(H * .42, H * .75, sm(u));
  ctx.fillStyle = 'rgb(232,226,200)'; ctx.font = `${150 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(u * .12); ctx.fillText('A . G . U . A .', 0, 0); ctx.restore();
  const wy = H * .55, g = ctx.createLinearGradient(0, wy, 0, H); g.addColorStop(0, 'rgba(20,90,100,.92)'); g.addColorStop(1, 'rgba(6,30,40,.98)'); ctx.fillStyle = g; ctx.fillRect(0, wy, W, H - wy); ctx.strokeStyle = 'rgba(200,240,240,.6)'; ctx.lineWidth = 3 * k; ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, wy + Math.sin(x * .02 + t * 3) * 5 * k); ctx.stroke();
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + hsh(i, 1)) % 1; ctx.fillStyle = `rgba(200,240,250,${.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(W * hsh(i, 2), lerp(H, wy, ph), (2 + hsh(i, 3) * 4) * k, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
function sceneParalelo(t) { T_ = t; SOL.on = 0; const fl = relampago(t, [730.4, 756.2, 803.0]);
  /* 710 · el cuartel a oscuras */
  if (t < 722) { camSet(plano(t, [[710, t2 => camKeys(t2, [[710, cEnc(0, 640, .95, -150, 60, -80, -170)], [716, cEnc(-60, 620, 1.3, -120, 60, 80, -160)]])], [716, cEnc(-100, 560, 3.0, -40, 40, 300, -100)]])); fill('#000');
    const u = seg(t, 711, 721); cuartelV2(t, { off: 1, items: put_ => vecino(put_, t, 'ramiro', ramF(t, { sad: true, ...(u < 1 ? waddle(t) : {}) }), lerp(-480, -100, u), lerp(420, 560, u), {}) });
    postFx(t, { tone: [170, 200, 200], vig: .75 }); fadeTo('#000', 1 - seg(t, 710, 711.4)); return; }
  /* 722 · el dique empieza */
  if (t < 734) { camSet(plano(t, [[722, cEnc(-2400, 420, 1.1, -140, 80, -500, -300)], [727, cEnc(-3600, 330, 2.4, -80, 50, 40, -140)], [731, cEnc(-560, 320, 2.4, -70, 50, 30, -130)]])); fill('#000');
    drawDique(t, { dique: lerp(.08, .3, seg(t, 722, 734)), high: 60, flash: fl, items: put_ => dqGente(put_, t, 'inicio') }); postFx(t, { tone: [190, 200, 236], vig: .62 }); return; }
  /* 734 · las válvulas: ESTANQUE y RÍO */
  if (t < 746) { camSet(plano(t, [[734, cEnc(0, 560, 1.1, -150, 60, -40, -170)], [738, cEnc(-400, 700, 3.2, -110, 30, 420, -110)], [742, cEnc(-240, 700, 2.6, -110, 40, 380, -120)]])); fill('#000');
    const op = [seg(t, 738, 741), seg(t, 742, 745), 0, 0, 0, 0], lv = seg(t, 739, 760) * 40; drawValvulas(t, { open: op, lv, items: put_ => { vecino(put_, t, 'ramiro', ramF(t, { angry: true }), t < 742 ? -400 : -240, 650, { flip: false }); put_(560, () => perchero(t, 470, 560, { placa: false })); } });
    postFx(t, { tone: [220, 200, 200], vig: .6 }); tarjetaVuelta(t, 738.6, ['23:15', 'VACIAR EL CUARTEL', 'DE A.G.U.A. · LAGOS']); return; }
  /* 746 · el embalse: la máquina del Barón */
  if (t < 760) { const turn = seg(t, 756.4, 757.6), on = seg(t, 758, 759); camSet(plano(t, [[746, cEnc(-200, 700, .9, -200, 80, -300, -220)], [750, cEnc(-500, 520, 2.2, -120, 50, 160, -150)], [754, cEnc(-300, 520, 1.4, -150, 60, 0, -170)], [758, cEnc(400, 1600, .6, -400, 80, -400, -500)]])); fill('#000');
    drawEmbalse(t, { level: 1 - on * .1, steam: on, flash: fl, items: put_ => { put_(600, () => maquinaSecado(t, -300, 600, on));
      baronV(put_, t, -620, 40, 500, { happy: on > 0, wide: win(t, 751, 754), angry: win(t, 754, 756) }, { flip: turn > .5 }); vecino(put_, t, 'fermin', { worry: true }, -820, 460, { flip: turn > .5 }); vecino(put_, t, 'teo', {}, -460, 420, { flip: turn > .5 }); } });
    bigWord('¡FUUUM!', t, 758, 759.8, '#ffb070', { y: .3, size: 60 }); postFx(t, { tone: [190, 196, 236], vig: .62 }); return; }
  /* 760 · las válvulas: DESAGÜE; cuelga su placa de A.G.U.A. en el perchero */
  if (t < 772) { camSet(plano(t, [[760, cEnc(-80, 700, 2.6, -110, 40, 380, -120)], [764, cEnc(0, 560, 1.1, -150, 60, -40, -170)], [767, cEnc(300, 600, 2.8, -110, 40, 360, -120)]])); fill('#000');
    const op = [1, 1, seg(t, 761, 764), 0, 0, 0], lv = 40 + seg(t, 760, 772) * 30, hang = t > V.CUELGA - .2; drawValvulas(t, { open: op, lv, items: put_ => { const w = seg(t, 765, 768.6); vecino(put_, t, 'ramiro', ramF(t, { sad: t > V.CUELGA, ...(w > 0 && w < 1 ? waddle(t) : {}) }), lerp(-80, 360, w), lerp(650, 540, w), { flip: w >= 1 }); put_(570, () => perchero(t, 470, 570, { placa: hang })); } });
    postFx(t, { tone: [220, 200, 200], vig: .62 }); return; }
  /* 772 · la evacuación: la bóveda Caudal */
  if (t < 784) { camSet(plano(t, [[772, cEnc(0, 760, .9, -150, 60, -40, -170)], [777, cEnc(-200, 700, 2.4, -80, 40, 300, -120)], [780.4, cEnc(200, 700, 2.4, -80, 40, 300, -120)]])); fill('#000');
    drawPuertaFuera(t, { door: seg(t, 773, 777), green: 1, count: 'ABIERTA', items: put_ => { vecino(put_, t, 'caudal', { open: seg(t, 773, 777), happy: true }, -260, 760, {}); vecino(put_, t, 'prospero', { wet: true }, 260, 700, { flip: true });
      ['hortensia', 'severino', 'evaristo', 'bruno', 'clemencia'].forEach((id, i) => { if (!ELENCO[id]) return; const u = clamp(seg(t, 776 + i * 1.2, 780 + i * 1.2)); if (u >= 1) return; vecino(put_, t, id, { wet: true, ...(u > 0 ? andar(t + i * .1) : {}) }, lerp(500 + i * 60, 0, u), lerp(560, 900, u), { flip: true, a: 1 - seg(u, .85, 1) }); }); } });
    postFx(t, { tone: [220, 214, 200], vig: .6 }); return; }
  /* 784 · el cuartel se inunda por dentro */
  if (t < 800) { if (win(t, 795, 800)) { letreroHunde(t, seg(t, 795, 799.6)); fadeTo('#000', 1 - seg(t, 795, 795.3)); return; }
    camSet(plano(t, [[784, cEnc(0, 640, .95, -150, 60, -80, -170)], [788, cEnc(-20, CU.ZB, 1.6, -200, 30, 400, -200)], [791, cEnc(300, 620, 2.4, -100, 40, 320, -120)]])); fill('#000');
    const lv = 70 + seg(t, 784, 795) * 240; cuartelV2(t, { lv, arcs: 1, off: seg(t, 787, 791), placa: true, items: put_ => { if (t < 790) { const y = lv - 50; put_(560, () => { const p = PJ(-200 + (t - 784) * 40, -lv, 560); pxDraw('ramiro', ramF(t, { feet: false }), -200 + (t - 784) * 40, Math.max(-60, lv - 70), 560, {}); }); } } });
    if (Math.floor(t * 7) % 9 === 0 && win(t, 787, 791)) tint('200,240,255', .25, 'screen'); postFx(t, { tone: [180, 220, 220], vig: .66 }); return; }
  /* 800 · la ribera: la regla baja dos rayas */
  if (t < 808) { camSet(plano(t, [[800, cEnc(DQ.GAUGE.x, DQ.GAUGE.z, 3.0, -120, 30, 60, -140)], [803.6, cEnc(-900, 330, 2.2, -80, 50, -40, -140)]])); fill('#000');
    drawDique(t, { dique: .62, high: lerp(100, 60, sm(seg(t, 800, 803))), flash: fl, items: put_ => { dqGente(put_, t, 'medio'); vecino(put_, t, 'prospero', { wet: true, happy: t > 803 }, -900, 300, {}); } });
    postFx(t, { tone: [190, 200, 236], vig: .62 }); return; }
  /* 808 · la placa de cartón: Lina se la recorta de su propia caja y se la prende en la gabardina (la de siempre) */
  if (t < 826) { const r0 = seg(t, 808, 813); camSet(plano(t, [[808, cEnc(0, 1150, .55, -400, 100, -200, -180)], [813, cEnc(30, 1000, 2.2, -90, 40, 600, -130)], [818.6, cEnc(60, 1000, 3.6, -60, 30, 760, -100)], [823.6, cEnc(30, 1000, 2.2, -90, 40, 600, -130)]])); fill('#000');
    drawAlmaFuera(t, { neon: 1, lit: 1, rain: lluviaK(t), items: put_ => { vecino(put_, t, 'ramiro', ramF(t, { wet: true, sad: t < 818, ...(r0 < 1 ? waddle(t) : {}) }), lerp(-600, 60, r0), lerp(500, 1000, r0), {});
      if (t > V.NUEVA) put_(1000 - 1.2, () => placaCarton(lerp(-600, 60, r0) + 5, 20, 998.8, 1));
      vecino(put_, t, 'lina', { happy: t > 821 }, -90, 1010, { after: () => { paraguasSobre(-84, 96, 1006, [246, 120, 170]); if (t < V.NUEVA) placaCarton(-58, 30, 1004, 1.6); } }); },
      fx: () => { if (t > V.NUEVA && t < V.NUEVA + 1.4) { const p = toPx(PJ(60, -40, 1000)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const r = 40 * insK() * (1 - (t - V.NUEVA) / 1.4), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 3); g.addColorStop(0, 'rgba(255,140,200,.9)'); g.addColorStop(1, 'rgba(255,140,200,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r * 3, p[1] - r * 3, r * 6, r * 6); ctx.restore(); T0(); } } });
    lluvia3D(t, lluviaK(t)); postFx(t, { tone: [200, 190, 220], vig: .6 }); return; }
  /* 826 · camino de la presa */
  camSet(camKeys(t, [[826, cEnc(-350, 2600, .36, -800, 120, -900, -70)], [840, cEnc(-300, 2600, .42, -800, 120, -700, -80)]])); fill('#000');
  drawPresaFuera(t, { gates: 0, spill: .6, flash: fl, road: true, items: put_ => { const u = seg(t, 827, 839); ['ramiro', 'lina', 'tempano', 'tarifa', 'botones', 'duplex', 'caudal'].forEach((id, i) => { const z = lerp(1300, 2300, u) - i * 90, x = -1240 - (i % 2) * 110; vecino(put_, t, id, { ...andar(t + i * .13), ...(id === 'ramiro' ? ramF(t) : {}) }, x, z, {}); }); } });
  lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .6 }); if (t > V.END - .8) fadeTo('#000', seg(t, V.END - .8, V.END)); }
/* la gente del dique: Beige con el megáfono, la cadena de vecinos pasando sacos, Dúplex imprimiéndolos */
function dqGente(put_, t, fase) { const chain = ['tito', 'pipa', 'bruno', 'clemencia', 'fermin', 'valeria', 'teo', 'severino', 'hortensia', 'evaristo'];
  chain.forEach((id, i) => { if (!ELENCO[id]) return; const x = -3300 + i * 260, z = 380 + (i % 2) * 40, ph = (t * 1.4 + i * .5) % 2, carry = ph < 1; vecino(put_, t, id, { wet: true, happy: fase !== 'inicio' }, x, z, { flip: ph > 1, after: () => { if (carry) saco(x + (ph < .5 ? -20 : 20), 46, z - 4, .9, .1); } }); });
  vecino(put_, t, 'beige', { party: true, talk: epHabla('beige', t), point: true }, -3700, 300, {}); put_(300, () => { const p = PJ(-3660, -60, 298), s = PS(298); ctx.fillStyle = 'rgb(220,220,214)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 6 * s); ctx.lineTo(p[0] + 34 * s, p[1] - 16 * s); ctx.lineTo(p[0] + 34 * s, p[1] + 14 * s); ctx.lineTo(p[0], p[1] + 6 * s); ctx.closePath(); ctx.fill(); });
  vecino(put_, t, 'duplex', { print: Math.floor(t * 3) % 2 === 0 }, -500, 300, {}); put_(300, () => { for (let k = 0; k < 4; k++) { const ph = (t * .8 + k / 4) % 1; saco(-420 + ph * 200, 30 - ph * 30, 300 - k, .9, ph); } }); }
/* la placa de A.L.M.A. que Lina recorta de su caja: cartón con el borde rasgado, A.L.M.A. a rotulador rosa y un imperdible */
function placaCarton(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.12);
  ctx.fillStyle = 'rgb(176,136,88)'; ctx.beginPath(); ctx.moveTo(-6 * s, -4.5 * s); for (let i = 0; i <= 6; i++) ctx.lineTo(-6 * s + i * 2 * s, -4.5 * s + (i % 2 ? .6 : 0) * s); ctx.lineTo(6 * s, 4.5 * s); ctx.lineTo(-6 * s, 4.5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(130,96,58)'; ctx.fillRect(-6 * s, 3.4 * s, 12 * s, 1.1 * s); ctx.fillStyle = 'rgb(240,90,150)'; ctx.fillRect(-4.6 * s, -1.4 * s, 9.2 * s, 1.3 * s); ctx.fillRect(-4.6 * s, .8 * s, 6 * s, 1 * s);
  ctx.strokeStyle = 'rgb(200,204,210)'; ctx.lineWidth = Math.max(.5, .5 * s); ctx.beginPath(); ctx.moveTo(-5 * s, -5.6 * s); ctx.lineTo(3 * s, -5.6 * s); ctx.stroke(); ctx.restore(); }
/* v4 · la ficha del plan que estaba boca abajo se da la vuelta en una esquina del cuadro: ahora se sabe qué iba a hacer Ramiro solo */
function tarjetaVuelta(t, t0, L) { const a = t - t0; if (a < 0 || a > 3.4) return; const k = insK(), sc = Math.cos(Math.min(1, a / .5) * PI), fl = a < .25 ? -1 : 1, al = clamp(a / .2) * (1 - seg(a, 3, 3.4));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.translate(W * .8, H * .26); ctx.rotate(-.06); ctx.scale(Math.max(.02, Math.abs(sc)), 1); const w = 300 * k, h = 200 * k;
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 8 * k, -h / 2 + 10 * k, w, h);
  if (sc > 0 && a < .5) { ctx.fillStyle = 'rgb(214,196,160)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(90,70,50)'; ctx.font = `${80 * k}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 0); }
  else { ctx.fillStyle = 'rgb(244,240,222)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(200,30,30)'; ctx.font = `${60 * k}px "Bebas Neue", sans-serif`; ctx.fillText(L[0], 0, -46 * k);
    ctx.fillStyle = 'rgb(40,40,48)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText(L[1], 0, 8 * k); ctx.font = `700 ${14 * k}px "Space Mono", monospace`; ctx.fillText(L[2], 0, 52 * k); }
  ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.arc(0, -h / 2 + 12 * k, 9 * k, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
