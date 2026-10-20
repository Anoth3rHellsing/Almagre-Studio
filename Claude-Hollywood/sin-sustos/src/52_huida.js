/* =====================================================================
   FERMÍN, SIN SUSTOS · LA HUIDA
   · el 4.º B (jueves, 23:40): tres cerrojos, la manta, la tele; el anuncio de Ciudad Rejilla; la maletita (el calcetín, el cepillo,
     la radio rosa, la manta de cuadros) y la foto de los amigos, que deja boca abajo;
   · el amanecer del viernes en la plaza: el autobús de la línea 7; «Adiós, Almagre»;
   · el viaje (la carretera pasa del verde al gris), el título que tiembla hasta quedarse quieto y la barrera de ENTRADA.
   ===================================================================== */
const DE = { A: 58.0, IN: [58.2, 59.4], LOCK: [59.8, 60.4, 61.0], SOFA: [61.4, 62.6], TVON: 67.0, AD: [68.0, 76.2], UP: 77.8, PACK: [78.6, 82.0], FOTO: [82.4, 86.2], DOWN: 85.6, OFF: 88.6, END: 92.0 };
const AM = { A: 92.0, WALK: [92.8, 98.2], BUS: [96.4, 100.2], DOOR: [100.6, 104.6], BYE: 101.8, IN: [103.4, 104.3], GO: [105.2, 108.0], END: 108.0 };
const VI = { A: 108.0, TIT: [110.4, 118.4], GRAY: [109.0, 121.0], STOP: [121.4, 122.8], UP: [123.0, 123.8], GO: 124.0, END: 126.0 };
/* el anuncio de la tele (inserto): una pantalla de tubo con el mueble alrededor */
function anuncioRejilla(t, t0) {
  fill('#100c10'); const k = insK(), u = t - t0, w = 940 * k, h = 640 * k, x0 = W / 2 - w / 2, y0 = H * .42 - h / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgb(96,64,44)'; ctx.beginPath(); ctx.roundRect(x0 - 60 * k, y0 - 50 * k, w + 120 * k, h + 100 * k, 40 * k); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 70 * k); ctx.clip();
  const sk = ctx.createLinearGradient(0, y0, 0, y0 + h); sk.addColorStop(0, 'rgb(176,180,190)'); sk.addColorStop(1, 'rgb(214,216,220)'); ctx.fillStyle = sk; ctx.fillRect(x0, y0, w, h); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (u < 2.6) { /* un flan asustado (un dibujo) y la pregunta */ ctx.fillStyle = 'rgb(70,72,78)'; ctx.font = `${86 * k}px "Bebas Neue", sans-serif`; ctx.fillText('¿CANSADO DE LOS', W / 2, y0 + h * .3); ctx.fillText('SOBRESALTOS?', W / 2, y0 + h * .44);
    for (let i = 0; i < 3; i++) { const cx = W / 2 + (i - 1) * 220 * k, j = Math.sin(t * 50 + i) * 4 * k; ctx.fillStyle = 'rgba(80,82,90,.35)'; ctx.font = `${120 * k}px "Bebas Neue", sans-serif`; ctx.fillText(['¡BU!', '¡CUAC!', '¡JA!'][i], cx + j, y0 + h * .72); } }
  else if (u < 5.4) { /* la ciudad cuadriculada que pasa despacio */
    for (let d = 6; d >= 1; d--) { const sc = 1 / d, by = y0 + h * .55 + h * .4 * sc, bh = h * .7 * sc, bw = w * .16 * sc, gap = bw * .25, off = (u * 40 * sc * k) % (bw + gap);
      for (let x = x0 - bw - off; x < x0 + w + bw; x += bw + gap) { const c = 116 + d * 12; ctx.fillStyle = `rgb(${c},${c + 2},${c + 6})`; ctx.fillRect(x, by - bh, bw, bh); ctx.fillStyle = 'rgba(230,232,236,.5)'; for (let wy = by - bh + bh * .08; wy < by - bh * .08; wy += bh * .12) for (let wx = x + bw * .14; wx < x + bw * .86; wx += bw * .24) ctx.fillRect(wx, wy, bw * .12, bh * .06); } }
    ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.font = `${120 * k}px "Bebas Neue", sans-serif`; ctx.fillText('CIUDAD REJILLA', W / 2, y0 + h * .2); ctx.fillStyle = 'rgb(60,62,68)'; ctx.font = `700 ${40 * k}px "Josefin Sans", sans-serif`; ctx.fillText('TODO EN SU SITIO.', W / 2, y0 + h * .33); }
  else { /* el becario que sonríe y la promesa */ ctx.fillStyle = 'rgb(206,208,212)'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgba(150,152,158,.4)'; for (let x = x0; x < x0 + w; x += 60 * k) ctx.fillRect(x, y0, 1.5 * k, h); for (let y = y0; y < y0 + h; y += 60 * k) ctx.fillRect(x0, y, w, 1.5 * k);
    const c = elencoCanvas('becario', { happy: true, blink: (u % 2.4) < .12 }), cell = Math.floor(h * .62 / c.height); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x0 + w * .27 - c.width * cell / 2, y0 + h - c.height * cell, c.width * cell, c.height * cell);
    ctx.fillStyle = 'rgb(60,62,68)'; ctx.font = `${92 * k}px "Bebas Neue", sans-serif`; ctx.fillText('NADA TE SORPRENDE.', x0 + w * .66, y0 + h * .36); ctx.font = `${130 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,40,46)'; if (u > 6.6) ctx.fillText('NUNCA.', x0 + w * .66, y0 + h * .56);
    ctx.fillStyle = 'rgb(90,92,98)'; ctx.font = `600 ${26 * k}px "Josefin Sans", sans-serif`; ctx.fillText('Sinergia S.A. busca empleados · Autobús 7', x0 + w * .66, y0 + h * .78); }
  /* líneas de barrido, curvatura y brillo del vidrio */
  ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let y = y0; y < y0 + h; y += 4 * k) ctx.fillRect(x0, y, w, 1.5 * k);
  const vg = ctx.createRadialGradient(W / 2, H / 2, h * .3, W / 2, H / 2, h * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = vg; ctx.fillRect(x0, y0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.beginPath(); ctx.ellipse(x0 + w * .3, y0 + h * .2, w * .3, h * .12, -.3, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore(); T0(); POS.becario = H * .2;
  fadeTo('#000', 1 - seg(t, t0, t0 + .25));
}
/* los cachivaches que vuelan a la maleta: [x0, y0, z0, color, forma] */
const PACK = [[-300, 130, 470, [236, 90, 120], 'calcetin'], [320, 60, 560, [120, 200, 240], 'cepillo'], [-120, 50, 560, [236, 120, 168], 'radio'], [100, 50, 560, [150, 40, 46], 'manta']];
function packItem(t, i, u, x, y, z) { const [x0, y0, z0, col, kind] = PACK[i], px = lerp(x0, x, u), pz = lerp(z0, z, u), py = lerp(y0, y, u) + hop(u, 90), p = PJ(px, -py, pz), s = PS(pz);
  if (u >= 1) return; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 6); ctx.fillStyle = cssc(col);
  if (kind === 'calcetin') { ctx.fillRect(-3 * s, -10 * s, 6 * s, 12 * s); ctx.fillRect(-3 * s, 0, 10 * s, 5 * s); } else if (kind === 'cepillo') { ctx.fillRect(-1.2 * s, -12 * s, 2.4 * s, 16 * s); ctx.fillStyle = 'rgb(250,250,250)'; ctx.fillRect(-2.5 * s, -14 * s, 5 * s, 4 * s); }
  else if (kind === 'radio') { ctx.beginPath(); ctx.roundRect(-11 * s, -8 * s, 22 * s, 15 * s, 3 * s); ctx.fill(); ctx.fillStyle = 'rgb(250,214,80)'; ctx.beginPath(); ctx.arc(5 * s, 0, 3 * s, 0, TAU); ctx.fill(); } else { ctx.fillRect(-14 * s, -8 * s, 28 * s, 14 * s); ctx.fillStyle = 'rgba(30,40,70,.5)'; for (let k = -12; k < 14; k += 6) ctx.fillRect(k * s, -8 * s, 2 * s, 14 * s); }
  ctx.restore(); }
function scenePiso(t) {
  if (t >= DE.AD[0] && t < DE.AD[1]) return anuncioRejilla(t, DE.AD[0]);
  const iu = seg(t, ...DE.IN), su = seg(t, ...DE.SOFA), up = t > DE.UP, locks = t < DE.LOCK[0] ? 0 : t < DE.LOCK[1] ? 1 : t < DE.LOCK[2] ? 2 : 3, talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  const seat = [-30, 42, 545], fx = up ? lerp(seat[0], 60, seg(t, DE.UP, DE.UP + .6)) : su > 0 ? lerp(-250, seat[0], sm(su)) : -250, fz = up ? lerp(seat[2], 450, seg(t, DE.UP, DE.UP + .6)) : su > 0 ? lerp(570, seat[2], sm(su)) : lerp(600, 570, iu), fy = up ? hop(seg(t, DE.UP, DE.UP + .6), 30) + 42 * (1 - seg(t, DE.UP, DE.UP + .6)) : su >= 1 ? 42 : su > 0 ? hop(su, 50) + 42 * su : 0;
  const foto = win(t, DE.FOTO[0], DE.DOWN), fotoX = lerp(-300, fx + 30, seg(t, DE.FOTO[0], DE.FOTO[0] + .6)), wide = ctEnc(-40, 520, 1.9, -90, 40, 0, 0), sofa = ctEnc(-20, 545, 3.2, -80, 40, 0, 80), mesa = ctEnc(40, 430, 3.0, -60, 40, 0, 60);
  let cam = t < DE.SOFA[1] ? camKeys(t, [[DE.A, push(wide, .96)], [DE.SOFA[1], wide]]) : t < DE.UP ? camKeys(t, [[DE.SOFA[1], wide], [64.8, sofa], [DE.TVON, sofa], [DE.AD[1], push(sofa, 1.12)]]) : t < DE.FOTO[0] ? mesa : t < DE.OFF ? camKeys(t, [[DE.FOTO[0], mesa], [DE.OFF, push(mesa, 1.15)]]) : camKeys(t, [[DE.OFF, push(mesa, 1.15)], [DE.END, wide]]);
  SOL.on = 0; camSet(cam); fill('#000');
  const tvOn = t > DE.TVON ? 1 : .45, lamp = t > DE.OFF ? 0 : 1;
  drawPiso(t, { tv: t > DE.OFF + .4 ? 0 : tvOn, lamp, locks, night: t > DE.OFF ? .72 : .5, blanketOn: t > DE.SOFA[1] && !up || (up && t < DE.PACK[0]), fotoHand: foto, fotoDown: t > DE.DOWN,
    items: put_ => {
      actor(put_, 'fermin', { ...(iu > 0 && iu < 1 || (su > 0 && su < 1) ? walk(t, .2) : {}), worry: t < 76.4, sad: win(t, 63, 67) || win(t, DE.FOTO[0], DE.OFF + 2), wide: win(t, 67.2, 68.0) || win(t, 76.2, 77.2), happy: win(t, 77.0, 82.4), sweat: t < 66, talk: talk(63.0, 65.2) || talk(65.4, 67.0) || talk(76.6, 77.4) || talk(79.2, 81.6) || talk(81.8, 82.4), blink: blinkAt(t, 1), arms: foto ? 'torch' : undefined }, fx + trem(t, t < 76 ? .7 : .3), fy, fz, { flip: (iu > 0 && iu < 1) ? false : su > 0 && su < 1 ? false : up && !foto ? false : true });
      /* la manta tapándolo en el sofá */
      if (t > DE.SOFA[1] && !up) put_(seat[2] - 2, () => { const a = PJ(seat[0] - 34, -seat[1] - 34, seat[2] - 2), b = PJ(seat[0] + 34, -seat[1] + 2, seat[2] - 2); ctx.fillStyle = 'rgb(150,40,46)'; ctx.beginPath(); ctx.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 8 * PS(seat[2])); ctx.fill(); ctx.fillStyle = 'rgba(30,40,70,.5)'; for (let k = 0; k < 6; k++) { ctx.fillRect(a[0] + k * (b[0] - a[0]) / 6, a[1], (b[0] - a[0]) / 22, b[1] - a[1]); ctx.fillRect(a[0], a[1] + k * (b[1] - a[1]) / 4, b[0] - a[0], (b[1] - a[1]) / 22); } });
      /* la maleta en la mesita y lo que vuela a ella */
      if (t > DE.UP) { put_(392, () => ssMaleta(0, 36, 392, { open: t < DE.OFF })); for (let i = 0; i < PACK.length; i++) { const u = seg(t, DE.PACK[0] + i * .7, DE.PACK[0] + i * .7 + .7); if (u > 0) put_(391, () => packItem(t, i, u, 0, 44, 392)); } }
      if (foto) put_(fz - 3, () => ssFoto(fotoX, 40 + fy * .3, fz - 3, { k: 1.4 }));
    } });
  postFx(t, { tone: [236, 226, 255], vig: .55 });
  fadeTo('#000', seg(t, DE.END - 1.4, DE.END));
}
/* ---------- el amanecer: la parada del 7 en la plaza ---------- */
function paradaPoste(x, z) { const b = PJ(x, 0, z), p = PJ(x, -250, z), s = PS(z); ctx.strokeStyle = 'rgb(70,74,80)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(232,150,56)'; ctx.beginPath(); ctx.arc(p[0], p[1], 22 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(255,246,226)'; ctx.font = `700 ${Math.max(4, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('7', p[0], p[1] + s);
  ctx.fillStyle = 'rgb(246,236,210)'; ctx.fillRect(p[0] - 30 * s, p[1] + 26 * s, 60 * s, 20 * s); ctx.fillStyle = 'rgb(120,60,40)'; ctx.font = `700 ${Math.max(3, 8 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('ALMAGRE ⇄', p[0], p[1] + 31 * s); ctx.fillText('REJILLA', p[0], p[1] + 40 * s); }
function sceneAmanecer(t) {
  const wu = seg(t, ...AM.WALK), fxw = lerp(-900, 380, wu), bu = seg(t, ...AM.BUS), gu = seg(t, ...AM.GO), bx = gu > 0 ? lerp(1100, -2600, gu * gu) : lerp(3200, 1100, 1 - Math.pow(1 - bu, 2)), door = clamp(seg(t, AM.DOOR[0], AM.DOOR[0] + .5) - seg(t, AM.DOOR[1], AM.DOOR[1] + .4)), iu = seg(t, ...AM.IN);
  const fx = iu > 0 ? lerp(380, 600, iu) : fxw, fz = iu > 0 ? lerp(640, 720, iu) : 640, a = 1 - seg(t, AM.IN[1] - .2, AM.IN[1]), wide = ctEnc(200, 700, 1.7, -110, 40, 0, 50), close = ctEnc(360, 640, 3.6, -50, 40, 0, 200);
  SOL.on = 1; camSet(t < AM.BYE - .4 ? camKeys(t, [[AM.A, ctEnc(-500, 700, 1.9, -90, 40, 0, 50)], [AM.WALK[1], wide]]) : t < AM.IN[0] ? close : camKeys(t, [[AM.IN[0], wide], [AM.END, push(wide, 1.04)]])); fill('#f0c8a8');
  drawPlaza(t, { ren: 1, water: 1, hour: 6.3, lit: .3,
    items: put_ => {
      put_(610, () => paradaPoste(560, 610));
      if (a > .02) actor(put_, 'fermin', { ...(wu > 0 && wu < 1 || iu > 0 && iu < 1 ? walk(t, .16) : {}), worry: t < AM.BYE - .4, sad: t > AM.BYE - .4, blink: blinkAt(t, 1) || win(t, 102.6, 103.0), talk: win(t, AM.BYE, AM.BYE + 1.2) && Math.floor(t * 7) % 2 === 0 }, fx, 0, fz, { flip: win(t, AM.BYE - .6, AM.IN[0]) ? true : false, a, after: () => ssMaleta(fx + 20, 2, fz - 1) });
      if (t > AM.BUS[0]) put_(760, () => ssBus(t, bx, 760, { dir: -1, door, v: bu < 1 || gu > 0 ? 600 : 0, lights: .5, inside: .6 }));
    } });
  postFx(t, { tone: [255, 236, 214], vig: .45 });
  fadeTo('#000', 1 - seg(t, AM.A, AM.A + .8));
}
/* ---------- el viaje: la carretera de Almagre a Rejilla ---------- */
function viajeT(t) { const T1 = VI.STOP[0], T2 = VI.STOP[1], T3 = VI.GO; if (t < T1) return t; if (t < T2) { const d = t - T1; return T1 + d - d * d / (2 * (T2 - T1)); } const stop = T1 + (T2 - T1) / 2; if (t < T3) return stop; const d = t - T3; return stop + d * d / 2.4; }
/* el título: las letras tiemblan (como Fermín) y se van quedando quietas */
function tituloSinSustos(t, t0, t1) { if (t < t0 || t > t1) return; const k = insK(), u = t - t0, a = clamp(u / .6) * clamp((t1 - t) / .7), str = 'FERMÍN, SIN SUSTOS', sz = 128 * k, tr = Math.max(0, 1 - u / 4.6);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `${sz}px "Bebas Neue", sans-serif`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const w = ctx.measureText(str).width; let x = W / 2 - w / 2; const y = H * .22;
  for (let i = 0; i < str.length; i++) { const ch = str[i], cw = ctx.measureText(ch).width, jx = (Math.sin(t * 61 + i * 7) * 1.4 + Math.sin(t * 37 + i)) * 3 * k * tr, jy = (Math.cos(t * 53 + i * 3) * 1.2) * 3 * k * tr;
    ctx.fillStyle = 'rgba(40,24,14,.6)'; ctx.fillText(ch, x + jx + 5 * k, y + jy + 6 * k); ctx.fillStyle = i < 7 ? 'rgb(250,214,128)' : 'rgb(250,246,236)'; ctx.fillText(ch, x + jx, y + jy); x += cw; }
  ctx.font = `600 ${30 * k}px "Josefin Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(250,246,236,.9)'; ctx.fillText('una película de Almagre', W / 2, y + 96 * k); ctx.restore(); T0(); }
/* la barrera de ENTRADA de Ciudad Rejilla (en pantalla): x de su poste; ang 0 cerrada … −1.35 abierta */
function barreraEntrada(x, by, k, ang) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(80,84,92)'; ctx.fillRect(x - 30 * k, by - 170 * k, 60 * k, 170 * k); ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(x - 200 * k, by - 380 * k, 400 * k, 110 * k); ctx.fillStyle = 'rgb(70,70,74)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${44 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ENTRADA · CIUDAD REJILLA', x, by - 348 * k); ctx.font = `600 ${20 * k}px "Josefin Sans", sans-serif`; ctx.fillText('Sinergia S.A. · Sin sustos desde siempre', x, by - 302 * k);
  ctx.fillStyle = 'rgb(70,74,80)'; ctx.fillRect(x - 6 * k, by - 270 * k, 12 * k, 100 * k);
  ctx.translate(x, by - 140 * k); ctx.rotate(-ang); for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? 'rgb(230,60,50)' : 'rgb(246,246,240)'; ctx.fillRect(-(i + 1) * 60 * k, -8 * k, 60 * k, 16 * k); } ctx.restore(); }
function sceneViaje(t) {
  const u = 1 - sm(seg(t, ...VI.GRAY)), rt = viajeT(t), k = H / 1000;
  ssBusVentana(rt, u, { f: { happy: u > .3 && t < VI.STOP[0], worry: t > VI.STOP[0], blink: blinkAt(t, 1), wide: win(t, VI.UP[0], VI.UP[1] + .6) } });
  if (t > VI.STOP[0] - 1.6) { const stopX = W * .5 + 760 * k, sx = stopX + (viajeT(VI.STOP[1]) - rt) * 990 * k, ang = -1.35 * sm(seg(t, ...VI.UP)); barreraEntrada(sx, H * .76, k, ang); }
  tituloSinSustos(t, ...VI.TIT);
  postFx(t, { tone: mixc([236, 238, 244], [255, 246, 230], u), vig: .35 });
  fadeTo('#000', 1 - seg(t, VI.A, VI.A + .6));
  if (t > VI.END - .8) fadeTo('#000', seg(t, VI.END - .8, VI.END));
}
