/* =====================================================================
   DESDE REJILLA CON AMOR · LA JUNTA, LOS TÍTULOS, LA CARTA EN LA FUENTE Y EL CUARTEL DE A.G.U.A.
   ===================================================================== */
const SJ = { A: 0, IN: [15.0, 17.8], TURN: [27.0, 27.6], FLASH: 31.0, END: 40.0 };
const TIT_D = { A: 40.0, END: 52.0 };
const PL = { A: 52.0, AV: [55.2, 59.0], CARTA: [62.4, 70.8], SHADES: 72.4, DIVE: [75.0, 76.2], END: 80.0 };
const QG = { A: 80.0, TUBE: [80.4, 83.0], FICHA: [86.0, 99.6], LAB: [99.8, 101.8], SCAN: [107.2, 108.4], JAM: [108.4, 110.6], GOMA: 115.2, CAJA: [125.4, 126.2], GO: [134.0, 137.6], END: 140.0 };
/* la pantalla de la Junta: la foto de la fiesta de Fermín en Rejilla y la gráfica de sonrisas */
function scrJunta(t) { return (g, w, h) => {
  g.fillStyle = 'rgb(14,18,28)'; g.fillRect(0, 0, w, h);
  /* la foto: la calle gris con farolillos y gente bailando (manchas de color) */
  g.fillStyle = 'rgb(60,66,84)'; g.fillRect(14, 14, 200, 128); g.fillStyle = 'rgb(40,44,58)'; for (let x = 20; x < 210; x += 34) g.fillRect(x, 20, 26, 70); g.fillStyle = 'rgb(90,94,104)'; g.fillRect(14, 104, 200, 38);
  for (let i = 0; i < 9; i++) { g.fillStyle = cssc(FAROL_COL[i % 6]); g.beginPath(); g.arc(30 + i * 21, 96 - (i % 2) * 6, 5, 0, TAU); g.fill(); } for (let i = 0; i < 7; i++) { g.fillStyle = ['rgb(250,214,128)', 'rgb(255,160,40)', 'rgb(236,90,120)', 'rgb(220,230,250)'][i % 4]; g.fillRect(30 + i * 26, 110 - (Math.floor(t * 3 + i) % 2) * 3, 12, 16); }
  g.fillStyle = 'rgb(255,200,120)'; g.font = '700 10px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('REJILLA · SÁBADO · 23:41', 18, 136);
  /* la gráfica */ g.strokeStyle = 'rgba(170,200,255,.5)'; g.strokeRect(232, 14, 232, 128); g.fillStyle = 'rgb(170,200,255)'; g.fillText('SONRISAS / SEMANA', 240, 28);
  const pts = [2, 2, 3, 2, 2, 3, 9]; g.strokeStyle = 'rgb(255,90,90)'; g.lineWidth = 2.5; g.beginPath(); pts.forEach((v, i) => { const x = 244 + i * 34, y = 132 - v * 11 * clamp((t - 2) / 3); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
  if (t > 5.4) { g.fillStyle = Math.floor(t * 3) % 2 ? 'rgb(255,90,90)' : 'rgb(255,200,200)'; g.font = '700 20px "Bebas Neue", sans-serif'; g.fillText('+300 %', 400, 46); } }; }
function sceneJunta(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, iu = seg(t, ...SJ.IN), back = t > SJ.TURN[0] + .3 && t < SJ.FLASH + 1.5;
  const wide = cEnc(0, 560, 1.4, -110, 40, -150, -120), scr = cEnc(0, JU.ZB - 40, 2.6, -185, 40, 300, -150), dux = cEnc(-60, 330, 5.4, -50, 40, 120, -70), junta = cEnc(0, 640, 3.0, -100, 40, 200, -110);
  SOL.on = 0; camSet(t < 9.2 ? camKeys(t, [[0, push(scr, .94)], [9.2, scr]]) : t < SJ.IN[0] ? junta : t < 25.0 ? camKeys(t, [[SJ.IN[0], wide], [18.0, dux], [25.0, push(dux, 1.06)]]) : t < 33.0 ? push(dux, 1.15) : camKeys(t, [[33.0, wide], [SJ.END, push(wide, 1.05)]])); fill('#000');
  drawJunta(t, { screen: scrJunta(t), flash: t > SJ.FLASH ? Math.exp(-(t - SJ.FLASH) * 5) : 0,
    items: put_ => {
      for (const [x, z, e] of [[-150, 600, 0], [0, 700, 1], [150, 600, 2]]) put_(z, () => juntaSil(x, 0, z, 1, .7 + .3 * Math.sin(t * 2 + e)));
      actor(put_, 'becario', { talk: talk(4.0, 5.6) || talk(6.6, 8.8), blink: blinkAt(t, 3) }, 260, 0, 420, { flip: true });
      if (t > SJ.IN[0]) actor(put_, 'duplex', { happy: !back && t > 18, laugh: win(t, 35.0, 38.0), back, angry: back && t > 28.0, scan: win(t, SJ.FLASH - .4, SJ.FLASH + .6), talk: talk(18.4, 20.4) || talk(21.0, 25.0) || talk(28.2, 30.6), blink: blinkAt(t, 8) }, lerp(-620, -60, sm(iu)) + (iu > 0 && iu < 1 ? Math.sin(t * 30) * .6 : 0), 0, 330, { flip: false });
    } });
  postFx(t, { tone: [214, 220, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, 0, 1.6)); if (t > SJ.END - 1.4) fadeTo('#000', seg(t, SJ.END - 1.4, SJ.END));
}
/* ---------- los títulos, como los del primer caso: cuatro fondos de color, siluetas en pose, aviones y folios que caen, y el tema de espías ---------- */
function sceneTitulos(t) {
  const k = insK(), A = TIT_D.A, D = (TIT_D.END - A) / 4, ph = Math.min(3, Math.floor((t - A) / D)), a = t - A - ph * D, cell = Math.round(H / 42);
  fill(['#f07aa8', '#8a909c', '#2f8f88', '#0c0e12'][ph]);
  /* folios que bajan girando en todas las fases */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 22; i++) { const sp = .07 + hsh(i, 1) * .08, p = ((t - A) * sp + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin((t - A) * 1.6 + i) * 30 * k, y = H * (p * 1.3 - .15), w = (26 + hsh(i, 4) * 26) * k;
    ctx.save(); ctx.translate(x, y); ctx.rotate((t - A) * (hsh(i, 5) - .5) * 2 + i); ctx.scale(1, Math.cos((t - A) * 2 + i)); ctx.fillStyle = ph === 3 ? 'rgba(246,120,170,.25)' : 'rgba(255,255,255,.35)'; ctx.fillRect(-w / 2, -w * .7, w, w * 1.4); ctx.restore(); } ctx.restore(); T0();
  if (ph === 0) { const x = lerp(-W * .15, W * .24, eio(clamp(a / 1.2)));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 5; i++) { const u = ((a * .35 + i / 5) % 1), px = lerp(-W * .1, W * 1.1, u), py = H * (.2 + i * .12) + Math.sin(u * 8 + i) * 20 * k; ctx.save(); ctx.translate(px, py); ctx.rotate(-.15 + Math.sin(u * 8 + i) * .1); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(40 * k, 0); ctx.lineTo(-30 * k, -18 * k); ctx.lineTo(-18 * k, 0); ctx.lineTo(-30 * k, 14 * k); ctx.closePath(); ctx.fill(); ctx.restore(); } ctx.restore(); T0();
    blitPx(silCanvas('ramiro', { spy: true, feet: true, step: Math.floor(a * 6) % 2 }, '#3a1020'), x, H * .86, cell); titleText('ALMAGRE STUDIOS PRESENTA', W * .66, H * .5, 64 * k, '#3a1020', { a: clamp((a - .5) / .5), spacing: 6 * k }); }
  if (ph === 1) { blitPx(silCanvas('duplex', { laugh: true }, '#2a2c34'), W * .84, H * .92, cell * .8, { a: clamp(a / .6) }); titleText('RAMIRO LAGOS', W * .38, H * .5, 150 * k, '#f6ead6', { a: clamp(a / .5), spacing: 10 * k }); }
  if (ph === 2) { const mx = W * .5;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(mx - 30 * k, 0, mx + 30 * k, 0); g.addColorStop(0, 'rgba(220,250,255,0)'); g.addColorStop(.5, `rgba(220,250,255,${.55 + .2 * Math.sin(a * 9)})`); g.addColorStop(1, 'rgba(220,250,255,0)'); ctx.fillStyle = g; ctx.fillRect(mx - 30 * k, 0, 60 * k, H); ctx.restore(); T0();
    blitPx(silCanvas('ramiro', { spy: true, chop: true, feet: true, kick: true }, '#0f2a2a'), W * .3, H * .9, cell, { rot: -.1 + Math.sin(a * 3) * .05 });
    blitPx(copiaCanvas({ chop: true, kick: true }), W * .7, H * .9, cell, { flip: true, rot: .1 - Math.sin(a * 3) * .05, a: clamp((a - .3) / .4) });
    titleText('EN', W * .5, H * .18, 110 * k, '#f6ead6', { a: clamp((a - .6) / .4), spacing: 8 * k }); }
  if (ph === 3) { const sweep = clamp(a / 1.4), by = H * .12 + sweep * H * .62;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, by); ctx.clip(); titleText('DESDE REJILLA', W / 2, H * .36, 130 * k, '#f6ead6', { spacing: 10 * k }); titleText('CON AMOR', W / 2, H * .52, 130 * k, '#f67aaa', { spacing: 10 * k }); ctx.restore();
    if (sweep < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(150,240,255,.9)'; ctx.fillRect(W * .08, by - 3 * k, W * .84, 6 * k); ctx.restore(); }
    titleText('una misión de A.G.U.A.', W / 2, H * .68, 52 * k, '#f6ead6', { a: clamp((a - 1.4) / .5), font: '"Caveat", cursive', weight: 600 });
    if (a > 2.1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((a - 2.1) / .4) * .8; ctx.translate(W * .72, H * .84); ctx.rotate(-.05); ctx.fillStyle = 'rgb(140,142,146)'; ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('(y su copia)', 0, 0); ctx.restore(); } T0(); }
  if (a < .18 && ph > 0) fadeTo('#fff', (1 - a / .18) * .6);
  fadeTo('#000', 1 - seg(t, A, A + .4)); if (t > TIT_D.END - .5) fadeTo('#000', seg(t, TIT_D.END - .5, TIT_D.END));
}
/* ---------- la plaza: Ramiro dormido en la fuente; el avión rosa ---------- */
const FUENTE_Y = 50;
function scenePlaza(t) {
  if (t >= PL.CARTA[0] && t < PL.CARTA[1]) return cartaLina(t, ...PL.CARTA);
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, au = seg(t, ...PL.AV), awake = t > PL.AV[1], dive = seg(t, ...PL.DIVE);
  const wide = ctEnc(0, 1000, 1.6, -110, 40, 0, 200), duck = ctEnc(0, 1000, 5.0, -40, 40, 0, 650), plane = ctEnc(-200, 900, 2.6, -120, 40, 0, 400);
  SOL.on = 1; camSet(t < PL.AV[0] ? camKeys(t, [[PL.A, push(wide, .95)], [PL.AV[0], wide]]) : t < PL.AV[1] - .6 ? camKeys(t, [[PL.AV[0], plane], [PL.AV[1] - .6, duck]]) : t < PL.CARTA[0] ? duck : camKeys(t, [[PL.CARTA[1], duck], [PL.DIVE[0], push(duck, 1.1)], [PL.END, wide]])); fill('#bcd2e0');
  drawPlaza(t, { ren: 1, water: 1, hour: 9.2, flag: true,
    items: put_ => {
      if (dive < 1) actor(put_, 'ramiro', { blink: !awake, quack: win(t, 59.6, 60.2) || win(t, 73.4, 74.0), spy: t > PL.CARTA[1], shades: t > PL.SHADES, wide: win(t, 59.2, 61.2) }, 0, FUENTE_Y - hop(dive, 30) * 0 - dive * 60 + Math.sin(t * 2) * 2, 1000, { shadow: false, rot: dive > 0 ? -dive * 1.4 : 0 });
      if (au > 0 && au < 1) put_(900, () => { const [x, y, z, r] = avionVuelo(au, [-900, 260, 640], [0, FUENTE_Y + 38, 990]); avionPapel(x, y, z, r); });
      if (t > PL.AV[1] && t < PL.CARTA[0]) put_(999, () => avionPapel(4, FUENTE_Y + 38, 999, -.3));
      if (dive > 0) put_(999, () => { const p = PJ(0, -FUENTE_Y, 1000), s = PS(1000); for (let i = 0; i < 10; i++) { const a = -PI * (.1 + .8 * hsh(i, 2)), r = dive * (30 + hsh(i, 3) * 50) * s; ctx.fillStyle = 'rgba(200,230,250,.8)'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * .8, 3 * s, 0, TAU); ctx.fill(); } });
    } });
  postFx(t, { tone: [255, 250, 240], vig: .4 });
  fadeTo('#000', 1 - seg(t, PL.A, PL.A + .5));
}
/* ---------- el cuartel: la ficha de Madame Dúplex, el espejo, la goma y el disfraz ---------- */
function scrDuplex(t) { return (g, w, h) => {
  const c = elencoCanvas('duplex', { happy: Math.floor(t * .6) % 2 === 0, back: Math.floor(t * .6) % 2 === 1 }), s = 4.0; g.imageSmoothingEnabled = false; g.drawImage(c, 26, 14, c.width * s, c.height * s);
  g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSA: MADAME DÚPLEX', 168, 30);
  g.fillStyle = 'rgb(170,230,220)'; g.font = '700 12px "Space Mono", monospace';
  ['Fotocopiadora, planta 50, Sinergia S.A.', 'Imprime a doble cara', 'Tiene dos caras', 'Plan: copiar Almagre en gris', 'Peligrosidad: TÓNER'].forEach((s_, i) => { if (t > QG.FICHA[0] + .4 + i * .5) g.fillText(s_, 168, 58 + i * 21); });
}; }
const ROSA_C = { x: -150, z: 760 }, TET_C = { x: 470, z: 744 }, LAB_R = { x: 330, z: 612 };
function ramiroQG(t) {
  const base = SPY;
  if (t < QG.TUBE[1]) return { x: CU.TUBE.x, y: lerp(300, 0, eio(seg(t, ...QG.TUBE))), z: CU.TUBE.z, f: { ...base, wet: true } };
  if (t < 84.2) { const u = seg(t, QG.TUBE[1], 84.2); return { x: lerp(CU.TUBE.x, -330, u), y: 0, z: lerp(CU.TUBE.z, 660, u), f: { ...base, ...waddle(t) } }; }
  if (t < QG.LAB[0]) return { x: -330, y: 0, z: 660, f: { ...base, shades: true, quack: win(t, 98.0, 98.6), blink: blinkAt(t, 1) } };
  if (t < QG.LAB[1]) { const u = seg(t, ...QG.LAB); return { x: lerp(-330, LAB_R.x, u), y: 0, z: lerp(660, LAB_R.z, u), f: { ...base, ...waddle(t) } }; }
  if (t < QG.GO[0]) return { x: LAB_R.x, y: 0, z: LAB_R.z, f: { ...base, shades: t > 112, wide: win(t, QG.JAM[0], QG.JAM[0] + 1.2), quack: win(t, 118.2, 119.0) || win(t, 127.6, 128.2), blink: blinkAt(t, 1) }, caja: t > QG.CAJA[1] };
  const u = seg(t, ...QG.GO); return { x: lerp(LAB_R.x, CU.TUBE.x, u), y: 0, z: lerp(LAB_R.z, CU.TUBE.z, u), f: { ...base }, caja: true, walk: u < 1 };
}
function sceneCuartel(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, R = ramiroQG(t), wide = ctEnc(40, 700, 1.4, -120, 40, 0, 0), brief = ctEnc(-200, 720, 2.6, -90, 40, 0, 200), scr = ctEnc(-20, CU.ZB, 2.2, -200, 40, 0, 300), lab = ctEnc(360, 660, 3.6, -60, 40, 0, 300), duo = ctEnc(130, 700, 2.4, -80, 40, 0, 200);
  SOL.on = 0; camSet(t < 84.2 ? wide : t < QG.FICHA[0] ? brief : t < 94.0 ? camKeys(t, [[QG.FICHA[0], scr], [94.0, push(scr, 1.06)]]) : t < QG.LAB[0] ? brief : t < 121.0 ? lab : t < QG.GO[0] ? duo : camKeys(t, [[QG.GO[0], wide], [QG.END, push(wide, 1.04)]]));
  drawCuartel(t, { screen: () => win(t, QG.FICHA[0], QG.FICHA[1]) ? scrDuplex(t) : 'logo', lab: { noJar: true },
    items: put_ => {
      actor(put_, 'rosa', { talk: talk(84.4, 86.4) || talk(87.0, 89.8) || talk(90.4, 93.6) || talk(94.0, 97.6) || talk(129.4, 131.6) || talk(132.0, 134.6), happy: t > 128, blink: blinkAt(t, 7) }, ROSA_C.x, 0, ROSA_C.z, { flip: false });
      actor(put_, 'tetera', { talk: talk(102.6, 104.6) || talk(105.0, 107.0) || talk(107.4, 110.6) || talk(111.0, 114.8) || talk(115.4, 117.8) || talk(119.6, 121.4) || talk(124.0, 125.4), happy: true, blink: blinkAt(t, 4) }, TET_C.x, 0, TET_C.z, { flip: true });
      put_(CU.LAB.z0 - 1, () => { copiadoraJuguete(t, 300, 42, CU.LAB.z0 + 20, { k: 2.4, scan: win(t, ...QG.SCAN), jam: seg(t, ...QG.JAM) }); if (t < 113.6) espejo(t, 220, 62, CU.LAB.z0 + 20, 2, win(t, QG.SCAN[0], QG.JAM[1]) ? 1 : 0); if (t < 121.0) goma(410, 42, CU.LAB.z0 + 20, 2.2); });
      if (R.caja) ramiroCaja(put_, t, R.x, R.y, R.z, { walk: R.walk, quack: R.f.quack });
      else actor(put_, 'ramiro', R.f, R.x, R.y, R.z, { flip: R.x > -330 && t < 99 ? false : t > QG.GO[0], shadow: R.y < 5 });
      /* la caja que cae del techo */ const cu = seg(t, ...QG.CAJA); if (cu > 0 && cu < 1) put_(LAB_R.z - 1, () => { const y = lerp(260, 0, cu * cu), s = PS(LAB_R.z); box3({ x0: LAB_R.x - 30, x1: LAB_R.x + 30, y0: -y - 52, y1: -y, z0: LAB_R.z - 26, z1: LAB_R.z + 26 }, { front: [196, 150, 96], top: [214, 172, 116], left: [160, 118, 72], right: [160, 118, 72] }); });
    } });
  postFx(t, { tone: [220, 255, 246], vig: .5 });
  fadeTo('#000', 1 - seg(t, QG.A, QG.A + .5)); if (t > QG.END - .6) fadeTo('#000', seg(t, QG.END - .6, QG.END));
}
