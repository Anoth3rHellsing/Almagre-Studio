/* =====================================================================
   ¡CORTEN! · EL CASTING (domingo en la plaza): la mesa de Pipa, la cámara de Tito, el micro de Bruno, la claqueta de Severino,
   el desfile de candidatos, la furgoneta de Sinergia Producciones y el guion de Pipa escrito con ceras
   ===================================================================== */
const CAS = { A: 40.0, TITO: [41.0, 43.4], BRUNO: [47.0, 48.6], SEV: [51.6, 52.8], CAST: 56.4, VAN: [76.6, 84.0], INS: [86.0, 92.0], END: 92.0 };
const CA_SPOT = [130, 470];
/* el desfile: [id, t llega, t se va, x de la cola, opciones] */
const CA_FILA = [['ramiro', 55.8, 59.8, 520, SPY_R], ['fermin', 59.8, 64.8, 640, { worry: true }], ['beige', 64.8, 68.4, 780, { party: true }], ['valeria', 68.4, 72.6, 900, {}], ['teo', 68.6, 72.6, 1010, {}], ['lola', 72.6, 74.4, 1120, {}], ['hortensia', 74.2, 76.4, 1240, {}]];
function caMesa(t) { const s = PS(560); box3({ x0: -170, x1: 170, y0: -32, y1: -26, z0: 560, z1: 620 }, { front: [200, 70, 60], top: [236, 226, 206] });
  for (const x of [-160, 160]) { const a = PJ(x, -26, 565), b = PJ(x, 0, 565); ctx.strokeStyle = 'rgb(80,70,66)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const a = PJ(-150, -24, 559), b = PJ(150, -2, 559); ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(200,50,50)'; ctx.font = `700 ${Math.max(4, 18 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASTING · LA PELÍCULA DE PIPA', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + s);
  const c = PJ(-90, -32, 590); ctx.fillStyle = 'rgb(240,236,220)'; ctx.fillRect(c[0] - 20 * s, c[1] - 4 * s, 40 * s, 4 * s); }
function caCam(t) {
  const wide = frz(0, 1300, .8, -330, 30), mesa = ctEnc(-140, 540, 2.2, -70, 60, 0, 80), two = ctEnc(30, 540, 3.0, -55, 60, 0, 220), van = frz(200, 1500, .9, -260, 40), pipa = ctEnc(-40, 640, 3.4, -60, 50, 0, 260);
  if (t < CAS.TITO[0] + .6) return camKeys(t, [[CAS.A, push(wide, .96)], [CAS.TITO[0] + .6, wide]]);
  if (t < CAS.CAST - .4) return camKeys(t, [[CAS.TITO[0] + .6, mesa], [CAS.CAST - .4, push(mesa, 1.05)]]);
  if (t < CAS.VAN[0]) return two;
  if (t < 80.8) { const vx = lerp(2600, -2600, seg(t, ...CAS.VAN)); return ctEnc(vx - 120, 1300, 1.5, -150, 60, 0, 200); }
  if (t < 83.2) return pipa;
  return camKeys(t, [[83.2, mesa], [CAS.INS[0], push(mesa, 1.04)]]);
}
function sceneCasting(t) {
  if (t >= CAS.INS[0]) return insertoGuion(t, CAS.INS[0]);
  SOL.on = 1; camSet(caCam(t)); fill('#a8c4d8');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, tu = seg(t, ...CAS.TITO), bu = seg(t, ...CAS.BRUNO), su = seg(t, ...CAS.SEV);
  drawPlaza(t, { ren: 1, water: 1, hour: 10.2, flag: true,
    items: put_ => {
      put_(560, () => caMesa(t));
      actor(put_, 'pipa', { happy: !win(t, 81, 83), wide: win(t, 77.6, 80.8), talk: talk(46.4, 47.4) || talk(49.6, 50.8) || talk(57.8, 59.6) || talk(62.6, 63.8) || talk(81.0, 83.0), blink: blinkAt(t, 9) }, -40, 0, 650, { h: 64 });
      /* Tito llega con la cámara; Bruno con la pértiga; Severino con la claqueta */
      const tx = lerp(-1400, -330, sm(tu)); actor(put_, 'tito', { ...titoWalk(t, tu > 0 && tu < 1), happy: true, talk: talk(42.6, 45.8) || talk(83.4, 84.8), blink: blinkAt(t, 1) }, tx, 0, 520, {}); put_(509, () => ctCamara(t, tx + 70, 0, 510, { roll: win(t, 44, 46) }));
      if (t > CAS.BRUNO[0]) { const bx = lerp(-1300, -500, sm(bu)); actor(put_, 'bruno', { ...(bu < 1 ? walk(t, .22) : {}), happy: true, talk: talk(48.0, 49.2) || talk(51.0, 52.2), blink: blinkAt(t, 5) }, bx, 0, 560, {}); put_(559, () => ctPertiga(t, [bx + 10, 46, 559], [bx + 120, 200, 590])); }
      if (t > CAS.SEV[0]) { const sx = lerp(1400, 330, sm(su)); actor(put_, 'severino', { ...(su < 1 ? walk(t, .2) : {}), happy: true, talk: talk(52.6, 55.8), blink: blinkAt(t, 3) }, sx, 0, 590, { flip: true }); put_(588, () => ctClaqueta(t, sx - 34, 64, 588, 55.4, ['CASTING', '', ''])); }
      /* la cola y el que pasa por la mesa */
      for (const [id, a, b, qx, f] of CA_FILA) { if (t > b + 1.6) continue; const inn = seg(t, a - 1, a), out = seg(t, b, b + 1.4), x = out > 0 ? lerp(CA_SPOT[0], -1400, sm(out)) : lerp(qx, CA_SPOT[0] + (id === 'teo' ? 110 : 0), sm(inn)), z = lerp(760, CA_SPOT[1], sm(inn));
        const moving = (inn > 0 && inn < 1) || (out > 0 && out < 1), lines = { ramiro: [[56.4, 57.4]], fermin: [[60.2, 62.2], [64.0, 64.6]], beige: [[65.4, 68.2]], valeria: [[68.8, 70.8]], teo: [[71.0, 72.4]], lola: [[73.0, 74.4]], hortensia: [[74.6, 76.4]] }[id];
        actor(put_, id, { ...f, ...(moving ? walk(t, .22) : {}), quack: id === 'ramiro' && win(t, 56.4, 57.0), blush: id === 'valeria' && win(t, 68.8, 72.6), mouthO: id === 'teo' && win(t, 71.0, 72.4), melt: id === 'fermin' && win(t, 63.8, 64.8), sweat: id === 'fermin', laugh: id === 'beige' && win(t, 65.4, 68.4), talk: lines.some(([p, q]) => talk(p, q)), blink: blinkAt(t, qx * .01) }, x + (id === 'fermin' ? trem(t, 1.2) : 0), 0, z, { flip: out > 0 || inn < 1 || x > -60 }); }
      /* la furgoneta de Sinergia Producciones cruza por detrás de la fuente */
      const vu = seg(t, ...CAS.VAN); if (vu > 0 && vu < 1) { const vx = lerp(2600, -2600, vu); put_(1300, () => { bill(PROPX.van, vx, 0, 1300); const p = PJ(vx, -260, 1298), s = PS(1298); ctx.fillStyle = 'rgb(90,92,98)'; ctx.fillRect(p[0] - 170 * s, p[1] - 28 * s, 340 * s, 40 * s); ctx.fillStyle = 'rgb(236,236,240)'; ctx.font = `${Math.max(4, 26 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA PRODUCCIONES', p[0], p[1] - 8 * s); });
        actor(put_, 'becario', { talk: talk(77.6, 80.6), blink: blinkAt(t, 2) }, vx - 60, 120, 1290, { flip: true, shadow: false, h: 90 }); }
    } });
  postFx(t, { tone: [255, 248, 236], vig: .45 });
}
/* el guion de Pipa: un cuaderno escrito con ceras de colores, con dibujitos */
function insertoGuion(t, t0) {
  insFondo([60, 44, 34]); const k = insK(), u = t - t0, w = 980 * k, h = 640 * k, rot = -.025;
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, [250, 246, 232], { lines: true });
  insLetra([['EL PATO ENMASCARADO', -400, -250, 64]], clamp(u / 1.2), rot, W / 2, H / 2, 'rgb(210,50,60)', '700 %px "Caveat", cursive');
  insLetra([['un guion de PIPA (directora)', -400, -190, 34]], clamp((u - .8) / 1), rot, W / 2, H / 2, 'rgb(60,90,180)', '700 %px "Caveat", cursive');
  const L = [['1. El héroe salta. ¡¡Muy alto!!', -400, -110, 40], ['2. El fantasma asusta. BUUU', -400, -40, 40], ['3. El beso en la playa (puaj)', -400, 30, 40], ['4. La risa del malo', -400, 100, 40], ['5. EL GRAN FINAL en el castillo', -400, 170, 40]];
  insLetra(L, clamp((u - 1.4) / 3.4), rot, W / 2, H / 2, 'rgb(40,40,50)', '700 %px "Caveat", cursive');
  /* dibujitos a la derecha: el pato con antifaz, el fantasma, el corazón, el castillo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.lineWidth = 4 * k; ctx.lineCap = 'round';
  const d = (i, f) => { if (u > 1.6 + i * .6) f(); };
  d(0, () => { ctx.strokeStyle = 'rgb(230,170,40)'; ctx.beginPath(); ctx.arc(300 * k, -160 * k, 26 * k, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgb(20,20,20)'; ctx.beginPath(); ctx.moveTo(280 * k, -168 * k); ctx.lineTo(320 * k, -168 * k); ctx.stroke(); ctx.strokeStyle = 'rgb(210,50,60)'; ctx.beginPath(); ctx.moveTo(276 * k, -140 * k); ctx.lineTo(250 * k, -100 * k); ctx.lineTo(300 * k, -110 * k); ctx.stroke(); });
  d(1, () => { ctx.strokeStyle = 'rgb(120,120,140)'; ctx.beginPath(); ctx.moveTo(380 * k, -10 * k); ctx.quadraticCurveTo(380 * k, -70 * k, 410 * k, -70 * k); ctx.quadraticCurveTo(440 * k, -70 * k, 440 * k, -10 * k); ctx.lineTo(425 * k, -20 * k); ctx.lineTo(410 * k, -10 * k); ctx.lineTo(395 * k, -20 * k); ctx.closePath(); ctx.stroke(); });
  d(2, () => { ctx.strokeStyle = 'rgb(230,80,120)'; ctx.beginPath(); ctx.moveTo(300 * k, 60 * k); ctx.bezierCurveTo(270 * k, 30 * k, 280 * k, 10 * k, 300 * k, 25 * k); ctx.bezierCurveTo(320 * k, 10 * k, 330 * k, 30 * k, 300 * k, 60 * k); ctx.stroke(); ctx.strokeStyle = 'rgb(60,140,220)'; ctx.beginPath(); for (let i = 0; i < 5; i++) ctx.arc(250 * k + i * 26 * k, 80 * k, 13 * k, PI, TAU); ctx.stroke(); });
  d(3, () => { ctx.strokeStyle = 'rgb(140,110,80)'; ctx.strokeRect(360 * k, 120 * k, 120 * k, 70 * k); for (const x of [360, 450]) { ctx.strokeRect(x * k, 90 * k, 30 * k, 30 * k); } ctx.strokeStyle = 'rgb(240,190,50)'; ctx.beginPath(); ctx.moveTo(375 * k, 90 * k); ctx.lineTo(375 * k, 60 * k); ctx.lineTo(400 * k, 68 * k); ctx.lineTo(375 * k, 76 * k); ctx.stroke(); });
  ctx.restore(); T0();
  if (u > 4.6) { const a = clamp((u - 4.6) / .4); insText('¡¡ESTA VA A SER LA MEJOR PELÍCULA DEL MUNDO!!', W / 2, H / 2 + 270 * k, 30 * k, '"Caveat", cursive', 'rgb(210,50,60)', { a, w: 700 }); }
  fadeTo('#000', seg(t, CAS.INS[1] - .4, CAS.INS[1]));
}
