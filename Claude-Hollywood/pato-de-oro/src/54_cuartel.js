/* =====================================================================
   EL PATO DE ORO · EL CUARTEL DE A.G.U.A. (domingo, 08:00) Y EL EQUIPO (Lina, Beige, Fermín) Y EL PLAN EN MOLIENDA
   ===================================================================== */
/* ---------- pantallas del cuartel ---------- */
function scrRecibo(t) { return (g, w, h) => { g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(-.04); g.fillStyle = 'rgb(250,246,230)'; g.fillRect(-150, -62, 300, 124); g.strokeStyle = 'rgb(180,150,80)'; g.lineWidth = 2; g.strokeRect(-140, -52, 280, 104);
  g.fillStyle = 'rgb(60,50,40)'; g.font = '20px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('BÓVEDA CAUDAL · DEPÓSITO Nº 1', 0, -24); g.font = '700 10px "Space Mono", monospace'; g.fillText('Objeto: estatua «El Pato de Oro»', 0, 0); g.fillText('Motivo: custodia', 0, 16); g.fillText('Devolución: no prevista', 0, 32);
  g.fillStyle = 'rgb(226,184,78)'; g.beginPath(); g.arc(112, 34, 14, 0, TAU); g.fill(); g.restore(); }; }
function scrCaudal(t) { return (g, w, h) => { g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h); const c = elencoCanvas('caudal', { angry: Math.floor(t * .7) % 2 === 0, spin: Math.floor(t), blink: blinkAt(t, 9) }), s = 3; g.imageSmoothingEnabled = false; g.drawImage(c, 18, 14, c.width * s, c.height * s);
  g.textAlign = 'left'; g.fillStyle = 'rgb(255,214,90)'; g.font = '700 24px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: DON CAUDAL', 132, 30);
  g.fillStyle = 'rgb(170,230,220)'; g.font = '700 11px "Space Mono", monospace'; ['Caja fuerte de Sinergia (1962)', '40 años de tesorería', 'Sustituido por «la nube»', 'Base: Bóveda Caudal, bajo Rejilla', 'Peligrosidad: 24 quilates'].forEach((s_, i) => { if (t > CTL.FICHA[0] + .4 + i * .5) g.fillText(s_, 132, 56 + i * 20); }); }; }
function scrPlano(t) { return (g, w, h) => { g.fillStyle = 'rgb(16,30,60)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(160,200,255,.25)'; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = 'rgb(220,236,255)'; g.lineWidth = 2; g.strokeRect(30, 40, 120, 90); g.strokeRect(150, 70, 160, 30); g.strokeRect(310, 40, 120, 90); g.beginPath(); g.arc(440, 85, 22, 0, TAU); g.stroke();
  g.strokeStyle = 'rgb(255,80,80)'; for (let i = 0; i < 5; i++) { const x = 165 + i * 30; g.beginPath(); g.moveTo(x, 72); g.lineTo(x + 14, 98); g.stroke(); } g.fillStyle = 'rgba(120,200,255,.6)'; g.fillRect(320, 76, 100, 18);
  g.fillStyle = 'rgb(220,236,255)'; g.font = '700 9px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('GALERÍA', 90, 140); g.fillText('LÁSERES', 230, 116); g.fillText('FOSO', 370, 140); g.fillText('PUERTA', 440, 120); g.font = '20px "Bebas Neue", sans-serif'; g.fillText('BÓVEDA CAUDAL · PLANO', w / 2, 24); }; }
const ROSA_E = { x: -150, z: 760 }, TET_E = { x: 360, z: 790 }, LAB_E = { x: 300, z: 600 };
function sceneCuartel(t) {
  if (win(t, ...CTL.RECIBO)) { fill('#0c1418'); insRecibo(t, clamp((t - CTL.RECIBO[0]) / .4) * (1 - seg(t, CTL.RECIBO[1] - .3, CTL.RECIBO[1]))); return; }
  if (win(t, ...CTL.POSTAL)) { fill('#0c1418'); insPostal(t, clamp((t - CTL.POSTAL[0]) / .4) * (1 - seg(t, CTL.POSTAL[1] - .3, CTL.POSTAL[1]))); return; }
  const tube = seg(t, ...CTL.TUBE), wk = seg(t, CTL.TUBE[1], CTL.TUBE[1] + 1.4), lab = seg(t, ...CTL.LAB);
  const rx = t < CTL.TUBE[1] ? CU.TUBE.x - 14 : t < CTL.LAB[0] ? lerp(CU.TUBE.x - 14, -330, sm(wk)) : lerp(-330, LAB_E.x, sm(lab)), rz = t < CTL.TUBE[1] ? CU.TUBE.z : t < CTL.LAB[0] ? lerp(CU.TUBE.z, 660, wk) : lerp(660, LAB_E.z, lab), ry = t < CTL.TUBE[1] ? lerp(300, 0, eio(tube)) : 0;
  const wide = ctEnc(-40, 700, 1.4, -120, 40, 0, 0), brief = ctEnc(-220, 720, 2.4, -90, 40, 0, 200), scr = ctEnc(-20, CU.ZB, 2.2, -200, 40, 0, 300), desk = cEnc(-60, 780, 4.0, -90, 60, 300, -100), labC = cEnc(380, 700, 2.4, -60, 60, 90, -90);
  SOL.on = 0; camSet(t < CTL.TUBE[1] + 1.4 ? wide : t < CTL.FICHA[0] + .2 ? brief : t < 190.4 ? camKeys(t, [[CTL.FICHA[0], scr], [190.4, push(scr, 1.06)]]) : t < 196.6 ? brief : t < CTL.LAB[0] ? desk : labC);
  const scrF = win(t, 164.0, CTL.FICHA[0]) ? scrRecibo(t) : win(t, CTL.FICHA[0], 181.4) ? scrCaudal(t) : win(t, 181.4, 192.0) ? scrPlano(t) : 'logo';
  drawCuartel(t, { screen: () => scrF, lab: { noJar: true },
    items: put_ => {
      actor(put_, 'rosa', { talk: epHabla('rosa', t), happy: t > 203, wide: win(t, 196.0, 198.0), blink: blinkAt(t, 7) }, ROSA_E.x, 0, ROSA_E.z, {});
      actor(put_, 'tetera', { talk: epHabla('tetera', t), happy: true, blink: blinkAt(t, 4) }, TET_E.x, 0, TET_E.z, { flip: true });
      actor(put_, 'ramiro', { ...SPY, wet: t < CTL.TUBE[1] + 2, shades: t > 192 && t < 197, quack: epHabla('ramiro', t), blink: blinkAt(t, 1), ...((wk > 0 && wk < 1) || (lab > 0 && lab < 1) ? waddle(t) : {}) }, rx, ry, rz, { shadow: ry < 5 });
      /* la mesita de Rosa con la postal de Santiago */
      put_(830, () => { box3({ x0: -100, x1: 20, y0: -70, y1: 0, z0: 800, z1: 860 }, { front: [70, 90, 96], top: [96, 120, 126], left: [60, 78, 84], right: [60, 78, 84] }); postal3(t, -40, 71, 806, { rot: .1 }); });
      /* el espray de oro en la mesa de la Tetera; la nube dorada de la prueba */
      put_(CU.LAB.z0 - 1, () => { if (t < CTL.SPRAY + 2) esprayOro(420, 42, CU.LAB.z0 + 20); nubeOro(t, 400, 90, CU.LAB.z0 + 10, seg(t, CTL.SPRAY, CTL.SPRAY + 1.6), { k: .8 }); });
    } });
  postFx(t, { tone: [220, 250, 246], vig: .5 });
  bigWord('¡PSSST!', t, CTL.SPRAY, CTL.SPRAY + .8, '#ffd84a', { y: .3, size: 54 });
  fadeTo('#000', 1 - seg(t, CTL.A, CTL.A + .5)); if (t > CTL.END - .7) fadeTo('#000', seg(t, CTL.END - .7, CTL.END));
}
/* ---------- el equipo: tres tarjetas de reclutamiento ---------- */
function tarjetaEquipo(t, t0, lab, sub, col) { const a = clamp((t - t0 - .3) / .4) * (1 - seg(t, t0 + 4.6, t0 + 5.2)); if (a <= 0) return; const k = insK();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const x = W * .06 + (1 - a) * -40 * k, y = H * .7; ctx.fillStyle = 'rgba(14,10,8,.82)'; ctx.fillRect(x, y, 470 * k, 120 * k); ctx.fillStyle = col; ctx.fillRect(x, y, 10 * k, 120 * k); ctx.restore();
  titleText(lab, W * .06 + 30 * k + (1 - a) * -40 * k, H * .7 + 52 * k, 70 * k, '#f6ead6', { a, align: 'left', spacing: 6 * k }); titleText(sub, W * .06 + 30 * k, H * .7 + 98 * k, 30 * k, col, { a, align: 'left', font: '"Caveat", cursive', weight: 700 }); }
function sceneEquipo(t) {
  if (t < EQU.LINA[1]) {   /* la Reserva: Lina hace equilibrio por la baranda del puente */
    const A = EQU.LINA[0], u = seg(t, A + .4, A + 7.4), jump = seg(t, A + 8.4, A + 9.2), lz = lerp(2000, 1700, u), lx = jump > 0 ? lerp(-160, -60, jump) : -160, ly = jump > 0 ? lerp(110, 30, jump) + hop(jump, 50) : 110;
    camSet(cEnc(-60, 1700, 2.6, -110, 50, 1150, -140));
    drawReserva(t, { items: put_ => {
      actor(put_, 'lina', { happy: true, talk: epHabla('lina', t), blink: blinkAt(t, 47), ...(u > 0 && u < 1 ? andar(t, .34) : {}) }, lx + Math.sin(t * 3) * 3 * (1 - jump), ly, lz, { flip: false, zs: 1340, rot: Math.sin(t * 2.6) * .08 * (1 - jump), after: () => paraguas(lx + 16, ly, lz - 1) });
      actor(put_, 'ramiro', { ...SPY, shades: true, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, 40, 30, 1660, { flip: true, zs: 1339 }); } });
    postFx(t, { tone: [246, 255, 240], vig: .4 }); tarjetaEquipo(t, A, 'LA AGENTE', 'Lina · el paraguas rosa', '#ff9ac0');
    fadeTo('#000', 1 - seg(t, A, A + .5)); return; }
  if (t < EQU.BEIGE[1]) {   /* la playa: Beige en su carrito de helados saca el plano del cajón */
    const A = EQU.BEIGE[0], dr = seg(t, A + 6.4, A + 7.2);
    camSet(cEnc(-40, 900, 2.6, -90, 50, 200, -100));
    drawPlaya(t, { sunset: .2, items: put_ => {
      put_(920, () => cartDraw(t, -250, 920));
      actor(put_, 'beige', { happy: true, talk: epHabla('beige', t), blink: blinkAt(t, 8), open: dr > 0 }, -60, 0, 900, { flip: true,
        after: () => { if (dr > 0) { const p = PJ(-60 + 30 * dr, -60 - 40 * dr, 898), s = PS(900); ctx.fillStyle = 'rgb(90,140,220)'; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.5); ctx.fillRect(-4 * s, -24 * s, 8 * s, 48 * s); ctx.fillStyle = 'rgb(220,236,255)'; ctx.fillRect(-4 * s, -26 * s, 8 * s, 4 * s); ctx.restore(); } } });
      actor(put_, 'ramiro', { ...SPY, shades: true, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, 170, 0, 880, { flip: true }); } });
    postFx(t, { tone: [255, 246, 230], vig: .4 }); tarjetaEquipo(t, A, 'EL ARCHIVO', 'El Doctor Beige · tercer cajón', '#ffd84a');
    fadeTo('#000', 1 - seg(t, A, A + .3)); return; }
  if (t < EQU.FERMIN[1]) {   /* el 4.º B: Fermín, con su taza, tiembla */
    const A = EQU.FERMIN[0], wi = seg(t, A + .6, A + 2.2), rx = lerp(-250, -110, sm(wi));
    camSet(cEnc(-40, 470, 2.6, -70, 50, -100, -90));
    drawPiso(t, { items: put_ => {
      actor(put_, 'fermin', { wide: win(t, 249.0, 251.0), happy: t > 253.0, talk: epHabla('fermin', t), blink: blinkAt(t, 7) }, 60, 0, 470, { flip: true, dx: trem(t, 1.6),
        after: () => { const p = PJ(40 + trem(t, 1.6), -30, 468), s = PS(470); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(p[0] - 6 * s, p[1] - 8 * s, 12 * s, 10 * s); for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(120,80,50,.8)'; ctx.fillRect(p[0] - 10 * s + hsh(i, Math.floor(t * 6)) * 20 * s, p[1] - 12 * s - hsh(i + 3, Math.floor(t * 6)) * 6 * s, 2 * s, 2 * s); } } });
      actor(put_, 'ramiro', { ...SPY, shades: true, quack: epHabla('ramiro', t), blink: blinkAt(t, 1), ...(wi > 0 && wi < 1 ? waddle(t) : {}) }, rx, 0, 480, {}); } });
    postFx(t, { tone: [255, 236, 210], vig: .5 }); tarjetaEquipo(t, A, 'LAS MANOS', 'Fermín · tiembla', '#7af0d0');
    fadeTo('#000', 1 - seg(t, A, A + .3)); return; }
  /* el plan, en la trastienda de Molienda: la maqueta de tazas y azucarillos */
  const A = EQU.PLAN[0], T0_ = { x0: -440, x1: -160, z0: 420, z1: 540, top: -62 };
  const mesa = cEnc(-300, 480, 3.0, -80, 50, 100, -100), maq = cEnc(-300, 480, 4.0, -70, 70, 200, -90), radio = cEnc(300, 680, 4.0, -150, 50, 300, -150);
  camSet(t < A + 6.4 ? mesa : t < A + 9.6 ? maq : t < EQU.RADIO[0] ? mesa : t < EQU.RADIO[1] + 1 ? radio : mesa);
  drawCafe(t, { noGrinder: true, items: put_ => {
    put_(T0_.z1, () => { box3({ x0: T0_.x0, x1: T0_.x1, y0: T0_.top, y1: T0_.top + 6, z0: T0_.z0, z1: T0_.z1 }, { top: [150, 100, 64], front: [120, 80, 50] }); for (const x of [T0_.x0 + 14, T0_.x1 - 14]) epLine([x, 0, T0_.z0 + 10], [x, T0_.top + 6, T0_.z0 + 10], 5, 'rgb(60,40,30)');
      /* la maqueta: tres tazas boca abajo (galería, foso, puerta), azucarillos en fila (los láseres) y una cucharilla de pasarela */
      const y = T0_.top, z = (T0_.z0 + T0_.z1) / 2; for (const [i, x] of [[0, -400], [1, -300], [2, -210]]) box3({ x0: x - 16, x1: x + 16, y0: y - 22, y1: y, z0: z - 14, z1: z + 14 }, { front: [246, 244, 238], top: [236, 234, 228], left: [220, 218, 212], right: [220, 218, 212] });
      for (let i = 0; i < 5; i++) box3({ x0: -376 + i * 12, x1: -370 + i * 12, y0: y - 6, y1: y, z0: z - 4, z1: z + 2 }, { front: [252, 252, 250], top: [255, 255, 255] }); epLine([-250, y - 1, z], [-232, y - 1, z], 2, 'rgb(200,200,210)');
      { const p = PJ(-400, y - 26, z - 15), s = PS(z); ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * s, 0, TAU); ctx.fill(); } });
    actor(put_, 'beige', { talk: epHabla('beige', t), happy: true, blink: blinkAt(t, 8) }, -520, 0, 470, {});
    actor(put_, 'fermin', { talk: epHabla('fermin', t), wide: win(t, 266.4, 268.6), blink: blinkAt(t, 7) }, -60, 0, 470, { flip: true, dx: trem(t, 1) });
    actor(put_, 'lina', { talk: epHabla('lina', t), happy: true, blink: blinkAt(t, 47) }, -150, 0, 400, { after: () => paraguas(-142, 0, 399) });
    actor(put_, 'ramiro', { ...SPY, shades: t > 285.6, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, -360, 0, 600, {});
    actor(put_, 'valeria', { happy: true, talk: epHabla('valeria', t), blink: blinkAt(t, 8) }, 120, 105, 700, { flip: true });
    /* Lola, la radio, en el mostrador */
    actor(put_, 'lola', { happy: true, talk: epHabla('lola', t), blink: blinkAt(t, 11) }, 300, 105, 680, { flip: true, k: .8, after: () => { if (epHabla('lola', t) || win(t, EQU.RADIO[0], EQU.RADIO[1])) { const p = PJ(330, -170, 678), s = PS(680); for (let i = 0; i < 3; i++) { const u = ((t * 1.5 + i / 3) % 1); ctx.strokeStyle = `rgba(255,220,140,${1 - u})`; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (6 + u * 26) * s, -.6, .6); ctx.stroke(); } } } });
  } });
  postFx(t, { tone: [255, 226, 190], vig: .5 });
  fadeTo('#000', 1 - seg(t, A, A + .4)); if (t > EQU.END - .7) fadeTo('#000', seg(t, EQU.END - .7, EQU.END));
}
